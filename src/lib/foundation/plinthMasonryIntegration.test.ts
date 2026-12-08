/* eslint-disable @typescript-eslint/no-explicit-any -- test builds loose project/model shapes */
import { DEFAULT_BUILDING_CONFIG, BuildingConfig } from '../structuralCalculationService';
import { calculateProject, computePlinthMasonry, groundFloorWallRuns, groundFloorBeamRuns, DEFAULT_RCC_SLAB, DEFAULT_RCC_RING_BEAM } from '../brickCalculator';
import { buildFoundation3DModel, findBoxOverlaps } from './geometry3d';
import { buildMaterialBudget } from '../materialBudget';
import { resolveFoundationDetails } from './types';

/**
 * The 1st RCC ring beam (ground level) and the raised brick wall on it in the whole chain: walls -> runs -> levels -> 3D boxes -> bricks, mortar,
 * concrete and steel of the BOQ. Below the 1st beam there is earth / sand: no brickwork. Project: 4 pillars (9 in) at (10,8) (30,8) (30,22) (10,22) ft joined by 9 in walls.
 */
const FT = 0.3048;
const wall = (id: string, sx: number, sy: number, ex: number, ey: number, len: number, fl = 0) => ({
  id, name: id, floorId: `floor-${fl}`, start: { x: sx, y: sy }, end: { x: ex, y: ey },
  dimensions: { length: len, height: 10, thickness: 9, unit: 'ft', thicknessUnit: 'in' }, openings: [],
});
const FOUR: Array<[number, number]> = [[10, 8], [30, 8], [30, 22], [10, 22]];
const project = (cfg: Partial<BuildingConfig> = {}, pts: Array<[number, number]> = FOUR, floorsN = 1) => {
  const config: BuildingConfig = {
    ...DEFAULT_BUILDING_CONFIG, floorCount: 1, concreteGrade: 'M25', steelGrade: 'Fe500', allowableSoilBearingPressureKnM2: 200, foundationDepthM: 1.5,
    autoSizeBeamsAndSlabs: true, beamSizingMode: 'auto_span', slabSizingMode: 'auto_occupancy',
    foundationDetails: { selectionMode: 'manual', columnLoadSource: 'tributary', groundwaterDepthM: 8 } as any, ...cfg,
  };
  const mkPillars = (fl: number) => pts.map(([x, y], i) => ({ id: `c${i + 1}${fl ? `-f${fl}` : ''}`, name: `C${i + 1}`, x, y, position: { x, y }, floorId: `floor-${fl}`, width: 9, depth: 9, height: 10, count: 1, unit: 'in', heightUnit: 'ft' }));
  const floors = Array.from({ length: floorsN }, (_, fl) => ({
    id: `floor-${fl}`, level: fl, name: fl === 0 ? 'GF' : `F${fl}`, height: 10, unit: 'ft', slab: { ...DEFAULT_RCC_SLAB, enabled: true }, ringBeam: { ...DEFAULT_RCC_RING_BEAM, enabled: true },
    externalWalls: [wall('w1', 10, 8, 30, 8, 20, fl), wall('w2', 30, 8, 30, 22, 14, fl), wall('w3', 30, 22, 10, 22, 20, fl), wall('w4', 10, 22, 10, 8, 14, fl)],
    internalWalls: [], pillars: mkPillars(fl),
  }));
  const pillars = floors.flatMap(f => f.pillars);
  return {
    walls: [], pillars,
    buildingModel: { buildingConfig: config, buildingLength: 40, buildingWidth: 30, buildingUnit: 'ft', floors, pillars, roofSlab: { ...DEFAULT_RCC_SLAB, enabled: true } } as any,
  } as any;
};
/** calculateProject fills the model it is given; the result carries it for the helpers below */
const proj = (cfg: Partial<BuildingConfig> = {}, pts?: Array<[number, number]>, floorsN = 1) => { const p = project(cfg, pts, floorsN); const r: any = calculateProject(p); r.buildingModel = p.buildingModel; return r; };
const bricks = (r: any) => r.buildingBOQ.products.find((p: any) => p.id === 'bricks').quantity as number;
const prod = (r: any, id: string) => r.buildingBOQ.products.find((p: any) => p.id === id);

describe('wall runs', () => {
  it('each wall is cut at the pillar faces: 20 ft - 9 in and 14 ft - 9 in (hand derivation), total 19.81 m', () => {
    const runs = groundFloorWallRuns(project().buildingModel);
    expect(runs.length).toBe(4);
    const total = runs.reduce((s, r) => s + r.lengthM, 0);
    expect(total).toBeCloseTo(2 * (20 * FT - 0.2286) + 2 * (14 * FT - 0.2286), 2);
  });
});

describe('runs under every frame beam (pillar to pillar), not only under the walls', () => {
  // 6 pillars: the 4 corners + (20,8) and (20,22): the walls are the 4 outer sides, the middle beam (20,8)-(20,22) has NO wall under it
  const SIX: Array<[number, number]> = [[10, 8], [20, 8], [30, 8], [30, 22], [20, 22], [10, 22]];
  const m6 = project({}, SIX).buildingModel;
  it('4 pillars: the 4 beam runs equal the 4 wall runs (20 ft - 9 in twice, 14 ft - 9 in twice)', () => {
    const b = groundFloorBeamRuns(project().buildingModel);
    expect(b.length).toBe(4);
    expect(b.reduce((t, r) => t + r.lengthM, 0)).toBeCloseTo(2 * (20 * FT - 0.2286) + 2 * (14 * FT - 0.2286), 3);
  });
  it('6 pillars: 7 beam runs (4 horizontal of 10 ft - 9 in = 2.819 m, 3 vertical of 14 ft - 9 in = 4.039 m), total 23.39 m; the walls alone give only 6', () => {
    const b = groundFloorBeamRuns(m6);
    expect(b.length).toBe(7);
    expect(b.reduce((t, r) => t + r.lengthM, 0)).toBeCloseTo(4 * (10 * FT - 0.2286) + 3 * (14 * FT - 0.2286), 3);
    expect(groundFloorWallRuns(m6).length).toBe(6);
  });
  it('each run is cut at the pillar faces (centre distance less 9 in) and lies on the beam line, so it touches the pillars and never goes inside one', () => {
    const r = groundFloorBeamRuns(m6).find(x => Math.abs(x.y0 - x.y1) < 1e-6 && x.lengthM < 3)!;
    expect(Math.abs(r.x1 - r.x0)).toBeCloseTo(10 * FT - 0.2286, 3);
    expect(r.lengthM).toBeCloseTo(10 * FT - 0.2286, 3);
  });
  it('a column shifted by its alignment (custom offset 3 in along x): the run starts at the DRAWN face, 10 ft + 3 in + 4.5 in = 3.2385 m, not at the beam end point', () => {
    const m: any = project().buildingModel;
    m.pillars[0] = { ...m.pillars[0], alignment: 'custom_offset', customOffsetX: 3 };
    const top = groundFloorBeamRuns(m).filter(r => Math.abs(r.y0 - 8 * FT) < 1e-3);
    const startX = Math.min(...top.map(r => Math.min(r.x0, r.x1)));
    expect(startX).toBeCloseTo(10 * FT + 0.0762 + 0.1143, 3);
    // and the clear length follows: the far column is not shifted, so the run is 3.0480 * ... = (30 ft - 9 in / 2) - 3.2385
    const run = top[0];
    expect(run.lengthM).toBeCloseTo(30 * FT - 0.1143 - (10 * FT + 0.0762 + 0.1143), 3);
  });
  it('3D: a first beam box and a raised wall box under every beam, each as long as the clear run less 2 mm at each pillar face', () => {
    const r = proj({}, SIX);
    const pm = computePlinthMasonry(r.buildingModel as any, r.foundationBasementDesign)!;
    expect(pm.runs.length).toBe(7);
    const g = buildFoundation3DModel({
      design: r.foundationBasementDesign!, buildingLengthM: 40 * FT, buildingWidthM: 30 * FT,
      plinthMasonry: { runs: pm.runs.map(x => ({ x0: x.x0, z0: -x.y0, x1: x.x1, z1: -x.y1 })), wallThicknessM: pm.spec.thicknessM, beamWidthM: pm.beam!.widthMm / 1000, levels: pm.levels },
    });
    const fb = g.boxes.filter(b => b.kind === 'first_beam'), rw = g.boxes.filter(b => b.kind === 'raised_wall');
    expect(fb.length).toBe(7);
    expect(rw.length).toBe(7);
    const lens = fb.map(b => Math.max(b.size[0], b.size[2])).sort((a, c) => a - c);
    expect(lens.slice(0, 4).every(l => Math.abs(l - (10 * FT - 0.2286 - 0.004)) < 1e-4)).toBe(true);
    expect(lens.slice(4).every(l => Math.abs(l - (14 * FT - 0.2286 - 0.004)) < 1e-4)).toBe(true);
    // none of them reaches into a pillar: each box ends at least at a pillar face (9 in pillars at the beam ends)
    const xs = [10, 20, 30].map(v => v * FT);
    for (const b of rw.filter(b => b.size[0] > b.size[2])) {
      const x0 = b.center[0] - b.size[0] / 2, x1 = b.center[0] + b.size[0] / 2;
      for (const px of xs) expect(!(x0 < px - 0.1143 + 1e-3 && x1 > px + 0.1143 - 1e-3 && x0 < px && x1 > px)).toBe(true);
    }
  });
  it('more beams mean more bricks and a beam concrete / steel total that follows the clear lengths', () => {
    const a = proj({}, FOUR), b = proj({}, SIX);
    const off = { plinthMasonry: { enabled: false } };
    // the raised wall's own bricks (with / without it, same pillars): more beams, more of them
    expect(bricks(b) - bricks(proj(off, SIX))).toBeGreaterThan(bricks(a) - bricks(proj(off, FOUR)));
    const pm = computePlinthMasonry(b.buildingModel as any, b.foundationBasementDesign)!;
    expect(pm.quantities.runLengthM).toBeCloseTo(4 * (10 * FT - 0.2286) + 3 * (14 * FT - 0.2286), 3);
    expect(pm.quantities.beamConcreteM3).toBeCloseTo(pm.quantities.runLengthM * pm.beam!.widthMm / 1000 * pm.levels.firstBeam!.depthM, 4);
  });
});

describe('computePlinthMasonry', () => {
  const r = proj();
  const pm = computePlinthMasonry(r.buildingModel as any, r.foundationBasementDesign)!;
  it('has the levels of the site sequence: 1st beam top at G.L., raised wall above it up to the plinth beam, nothing brick below the beam', () => {
    expect(pm).toBeDefined();
    const gl = -0.45;
    expect(pm.levels.firstBeam!.topY).toBeCloseTo(gl, 4);
    expect(pm.levels.raisedWall!.bottomY).toBeCloseTo(gl, 4);
    expect(pm.levels.raisedWall!.topY).toBeCloseTo(-FT, 4); // the plinth beam is 1 ft deep
    expect(pm.levels).not.toHaveProperty('foundWall');
    expect(pm.quantities).not.toHaveProperty('foundWallM3');
  });
  it('the raised wall is 0.45 - 0.3048 = 0.145 m high', () => {
    expect(pm.levels.raisedWall!.heightM).toBeCloseTo(0.1452, 3);
  });
  it('the beam is 230 mm wide (the wall) and sized from the 6.1 m clear span: d = 5867 / 20 = 293 mm -> D = ceil25(337) = 350 mm; designed for its weight and the raised wall', () => {
    expect(pm.beam!.widthMm).toBe(230);
    expect(pm.beam!.depthMm).toBe(350);
    expect(pm.beam!.wallLoadKnM).toBeCloseTo(19 * 0.23 * pm.levels.raisedWall!.heightM, 3);
    expect(pm.beam!.selfWeightKnM).toBeCloseTo(25 * 0.23 * 0.35, 3);
    expect(pm.beam!.checks.every(c => c.ok)).toBe(true);
  });
  it('is off with the switch, without a plinth and with a basement', () => {
    expect(computePlinthMasonry(proj({ plinthMasonry: { enabled: false } }).buildingModel as any, r.foundationBasementDesign)).toBeUndefined();
    const nb = proj({ foundationDetails: { selectionMode: 'manual', columnLoadSource: 'tributary', groundwaterDepthM: 8, plinthHeightM: 0 } as any });
    expect(computePlinthMasonry(nb.buildingModel as any, nb.foundationBasementDesign)).toBeUndefined();
  });
  it('a taller plinth gives a taller raised wall and a heavier-loaded beam', () => {
    const tall = proj({ foundationDetails: { selectionMode: 'manual', columnLoadSource: 'tributary', groundwaterDepthM: 8, plinthHeightM: 0.9 } as any });
    const t = computePlinthMasonry(tall.buildingModel as any, tall.foundationBasementDesign)!;
    expect(t.levels.raisedWall!.heightM).toBeCloseTo(0.9 - FT, 3);
    expect(t.beam!.wallLoadKnM).toBeGreaterThan(pm.beam!.wallLoadKnM);
    expect(t.beam!.muKnM).toBeGreaterThan(pm.beam!.muKnM);
  });
  it('a size entered in the Structural Config is used and checked', () => {
    const u = proj({ plinthMasonry: { firstBeam: { widthMm: 230, depthMm: 300 } } });
    const x = computePlinthMasonry(u.buildingModel as any, u.foundationBasementDesign)!;
    expect(x.beam!.depthMm).toBe(300);
    expect(x.beam!.sizedBy.depth).toBe('user');
    expect(x.levels.firstBeam!.depthM).toBeCloseTo(0.3, 4);
  });
});

describe('sand filling between the 1st ring beam (G.L.) and the plinth beam level', () => {
  // 4 pillars, 9 in beams: floor plan (40 ft - 2 × 0.115 m) × (30 ft - 2 × 0.115 m) = 11.962 × 8.914 = 106.63 m²;
  // beam strips (union of 2 × (20 ft + 9 in) × 9 in and 2 × (14 ft + 9 in) × 9 in less the 4 corner squares 9 in × 9 in) = 4.738 m²; net 101.89 m²
  const r = proj();
  const q = r.buildingBOQ!.foundationBasement!.quantities;
  it('net area = floor area between the beams (hand 101.89 m²), height = plinth height - 0.10 m floor = 0.35 m', () => {
    expect(q.floorBeamAreaM2).toBeCloseTo(4.738, 1);
    expect(q.plinthFillAreaM2).toBeCloseTo(106.63 - 4.738, 1);
    expect(q.plinthFillAreaM2).toBeCloseTo(q.floorAreaM2, 6);
    expect(q.plinthFillHeightM).toBeCloseTo(0.35, 6);
  });
  it('compacted volume = area × height = 35.66 m³ (less than the old gross 40 ft × 30 ft × 0.35 = 39.0 m³), loose = × 1.15 = 41.01 m³', () => {
    expect(q.plinthFillM3).toBeCloseTo(101.89 * 0.35, 1);
    expect(q.plinthFillM3).toBeLessThan(40 * FT * 30 * FT * 0.35);
    expect(q.plinthFillFactor).toBe(1.15);
    expect(q.plinthFillLooseM3).toBeCloseTo(q.plinthFillM3 * 1.15, 2);
    expect(prod(r, 'sand').sourceBreakdown.plinthFill).toBeCloseTo(q.plinthFillLooseM3 * 35.3147, 0);
  });
  it('the factor is an input: 1.25 gives 25 % on the compacted volume; below 1 or above 2 is clamped', () => {
    const f = proj({ foundationDetails: { selectionMode: 'manual', columnLoadSource: 'tributary', groundwaterDepthM: 8, plinthFillFactor: 1.25 } as any });
    const fq = f.buildingBOQ!.foundationBasement!.quantities;
    expect(fq.plinthFillFactor).toBe(1.25);
    expect(fq.plinthFillLooseM3).toBeCloseTo(fq.plinthFillM3 * 1.25, 2);
    expect(prod(f, 'sand').sourceBreakdown.plinthFill).toBeGreaterThan(prod(r, 'sand').sourceBreakdown.plinthFill);
    expect(resolveFoundationDetails({ plinthFillFactor: 0.5 }).plinthFillFactor).toBe(1);
    expect(resolveFoundationDetails({ plinthFillFactor: 3 }).plinthFillFactor).toBe(2);
    expect(resolveFoundationDetails({}).plinthFillFactor).toBe(1.15);
  });
  it('a taller raised wall (2 ft) raises the plinth, so the fill height is 0.6096 + 0.3048 - 0.10 = 0.8144 m', () => {
    const t = proj({ plinthMasonry: { heightMm: 609.6 } });
    const tq = t.buildingBOQ!.foundationBasement!.quantities;
    expect(tq.plinthFillHeightM).toBeCloseTo(0.6096 + 0.3048 - 0.1, 3);
    expect(tq.plinthFillM3).toBeCloseTo(tq.plinthFillAreaM2 * 0.8144, 1);
  });
  it('the sand filling does not depend on the beam / wall switches (it is the fill, not the masonry)', () => {
    const off = proj({ plinthMasonry: { enabled: false } }).buildingBOQ!.foundationBasement!.quantities;
    expect(off.plinthFillM3).toBeCloseTo(q.plinthFillM3, 6);
  });
  it('states it in the assumptions, with the factor labelled as practice (not a code value), and nothing with a basement', () => {
    const a = r.buildingBOQ!.assumptions.join(' ');
    expect(a).toContain('Sand filling between the 1st RCC ring beam');
    expect(a).toContain('NOT a code value');
    const b = proj({ basement: { enabled: true } as any });
    expect(b.buildingBOQ!.foundationBasement!.quantities.plinthFillM3).toBe(0);
    expect(b.buildingBOQ!.assumptions.join(' ')).toContain('No plinth sand filling is counted');
  });
  it('the products & budget list shows the same filling with the factor used (not a fixed 1.15)', () => {
    const f = proj({ foundationDetails: { selectionMode: 'manual', columnLoadSource: 'tributary', groundwaterDepthM: 8, plinthFillFactor: 1.25 } as any });
    const bud = buildMaterialBudget({ boq: f.buildingBOQ!, structural: f.structuralSummary });
    const use = bud.products.find(p => p.id === 'sand')!.uses.find(u => u.place === 'Sand filling of the plinth')!;
    expect(use.note).toContain('1.25');
    const fq = f.buildingBOQ!.foundationBasement!.quantities;
    const mix = bud.mixPlaces.find(m => m.place === 'Sand filling of the plinth')!;
    expect(mix.volumeM3).toBeCloseTo(fq.plinthFillM3, 1); // the compacted volume is recovered with the same factor
  });
});

describe('1st ring beam follows the floors (tie force from the column loads)', () => {
  const beam = (floors: number, extra: any = {}) => { const r = proj({ floorCount: floors, ...extra }, undefined, floors); return computePlinthMasonry(r.buildingModel, r.foundationBasementDesign)!.beam!; };
  const maxCol = (floors: number) => Math.max(...proj({ floorCount: floors }, undefined, floors).foundationBasementDesign.loadPath.columns.map((c: any) => c.factoredKn));
  it('tie force = 5 % of the larger factored ground column load, taken from the load path of the design', () => {
    const b = beam(3);
    expect(b.tieForceKn).toBeCloseTo(0.05 * maxCol(3), 6);
    expect(b.astTieMm2).toBe(Math.round((b.tieForceKn * 1000) / (0.87 * 500)));
  });
  it('more floors -> larger column loads -> larger tie force and tie steel', () => {
    const f1 = beam(1), f3 = beam(3), f6 = beam(6);
    expect(f3.tieForceKn).toBeGreaterThan(f1.tieForceKn);
    expect(f6.tieForceKn).toBeGreaterThan(f3.tieForceKn);
    expect(f6.astTieMm2).toBeGreaterThan(f1.astTieMm2);
  });
  it('load from above on the governing run = 2 % x (end column loads, each split over the beams meeting at it) / clear span, taken from the design', () => {
    const r = proj({ floorCount: 6 }, undefined, 6);
    const pm = computePlinthMasonry(r.buildingModel, r.foundationBasementDesign)!;
    const cols = r.foundationBasementDesign.loadPath.columns;
    // 4 equal corner columns, each on 2 beams: both end columns give Pu / 2, so w = 0.02 x Pu / L
    const pu = cols[0].factoredKn;
    expect(cols.every((c: any) => Math.abs(c.factoredKn - pu) < 1e-6)).toBe(true);
    expect(pm.beam!.aboveLoadKnM).toBeCloseTo(0.02 * pu / pm.beam!.maxClearSpanM, 6);
    expect(beam(6).aboveLoadKnM).toBeGreaterThan(beam(1).aboveLoadKnM);
    expect(beam(6).factoredLoadKnM).toBeGreaterThan(beam(1).factoredLoadKnM);
    expect(beam(6).depthMm).toBeGreaterThan(beam(1).depthMm);
  });
  it('a bigger plan (pillars 20 ft x 14 ft apart instead of 10 ft x 7 ft) gives a deeper beam and more moment: the span is longer', () => {
    const small: Array<[number, number]> = [[10, 8], [20, 8], [20, 15], [10, 15]];
    const big = FOUR; // 20 ft x 14 ft
    const bm = (pts: Array<[number, number]>) => { const r = proj({ floorCount: 3 }, pts, 3); return computePlinthMasonry(r.buildingModel, r.foundationBasementDesign)!.beam!; };
    const s = bm(small), b = bm(big);
    expect(b.maxClearSpanM).toBeGreaterThan(s.maxClearSpanM);
    expect(b.depthMm).toBeGreaterThan(s.depthMm);
    expect(b.muKnM).toBeGreaterThan(s.muKnM);
  });
  it('the entered tie force percentage is used', () => {
    const b = beam(3, { plinthMasonry: { firstBeam: { tieForcePct: 10 } } });
    expect(b.tieForcePct).toBe(10);
    expect(b.tieForceKn).toBeCloseTo(0.10 * maxCol(3), 6);
  });
});

describe('1st ring beam steel in 3D (reinforcement view)', () => {
  const r = proj();
  const pm = computePlinthMasonry(r.buildingModel as any, r.foundationBasementDesign)!;
  const bm = pm.beam!;
  const g = buildFoundation3DModel({
    design: r.foundationBasementDesign!, buildingLengthM: 40 * FT, buildingWidthM: 30 * FT,
    plinthMasonry: {
      runs: pm.runs.map(x => ({ x0: x.x0, z0: -x.y0, x1: x.x1, z1: -x.y1 })), wallThicknessM: pm.spec.thicknessM, beamWidthM: bm.widthMm / 1000, levels: pm.levels,
      beamRebar: { bottom: bm.bottomBars, top: bm.topBars, stirrupDiaMm: bm.stirrup.diaMm, stirrupSpacingMm: bm.stirrup.spacingMm, coverMm: bm.coverMm },
    },
  });
  const main = g.bars.filter(b => b.kind === 'beam_main'), stir = g.bars.filter(b => b.kind === 'beam_stirrup');
  const beams = g.boxes.filter(b => b.kind === 'first_beam');
  it('every run has its bottom and top bars: runs × (bottom + top) of the design (the tie force and the load from above add to the 2-12 of the weight alone)', () => {
    expect(bm.bottomBars.n).toBeGreaterThanOrEqual(2);
    expect(bm.topBars.n).toBeGreaterThanOrEqual(2);
    expect(main.length).toBe(4 * (bm.bottomBars.n + bm.topBars.n));
  });
  it('the bottom bars lie at bottom + cover + stirrup + half bar = D - ... (30 + 8 + 6 mm above the beam soffit), the top bars the same below the top', () => {
    const b0 = beams[0];
    const bottomY = b0.center[1] - b0.size[1] / 2, topY = b0.center[1] + b0.size[1] / 2;
    const ys = main.filter(b => b.elementId === 'first-beam-0').map(b => b.from[1]).sort((a, c) => a - c);
    const nb = bm.bottomBars.n;
    for (let i = 0; i < nb; i++) expect(ys[i]).toBeCloseTo(bottomY + 0.03 + 0.008 + bm.bottomBars.diaMm / 2000, 3);
    expect(ys[ys.length - 1]).toBeCloseTo(topY - 0.03 - 0.008 - bm.topBars.diaMm / 2000, 3);
  });
  it('stirrups: a closed rectangle (4 bars) every 100 mm along each run: (floor((run - 2 × 30 mm) / spacing) + 1) per run', () => {
    let expected = 0;
    for (const b of beams) {
      const len = Math.max(b.size[0], b.size[2]);
      expected += Math.floor((len - 0.06) / (bm.stirrup.spacingMm / 1000) + 1e-9) + 1;
    }
    expect(stir.length).toBe(expected * 4);
  });
  it('all the steel is inside its beam box (cover respected): no bar leaves the concrete', () => {
    for (const b of [...main, ...stir]) {
      const box = beams.find(x => x.id === b.elementId)!;
      const lo = [box.center[0] - box.size[0] / 2, box.center[1] - box.size[1] / 2, box.center[2] - box.size[2] / 2];
      const hi = [box.center[0] + box.size[0] / 2, box.center[1] + box.size[1] / 2, box.center[2] + box.size[2] / 2];
      for (const p of [b.from, b.to]) for (let i = 0; i < 3; i++) { expect(p[i]).toBeGreaterThanOrEqual(lo[i] - 1e-6); expect(p[i]).toBeLessThanOrEqual(hi[i] + 1e-6); }
    }
  });
  it('no steel without the design (beam switched off) and none in the geometry when not asked', () => {
    const none = buildFoundation3DModel({ design: r.foundationBasementDesign!, buildingLengthM: 40 * FT, buildingWidthM: 30 * FT,
      plinthMasonry: { runs: pm.runs.map(x => ({ x0: x.x0, z0: -x.y0, x1: x.x1, z1: -x.y1 })), wallThicknessM: pm.spec.thicknessM, levels: pm.levels } });
    expect(none.bars.some(b => b.kind === 'beam_main' || b.kind === 'beam_stirrup')).toBe(false);
  });
});

describe('wall and 1st beam on / off', () => {
  const auto = proj();
  const bAuto = computePlinthMasonry(auto.buildingModel as any, auto.foundationBasementDesign)!;
  it('wall off: no wall boxes / bricks / volume, the beam stays and carries only its own weight', () => {
    const w = proj({ plinthMasonry: { wallEnabled: false } });
    const pm = computePlinthMasonry(w.buildingModel as any, w.foundationBasementDesign)!;
    expect(pm.levels.raisedWall).toBeUndefined();
    expect(pm.quantities.raisedWallM3).toBe(0);
    expect(pm.beam!.wallLoadKnM).toBe(0);
    expect(pm.beam!.muKnM).toBeLessThan(bAuto.beam!.muKnM);
    expect(bricks(w)).toBeLessThan(bricks(auto));
    expect(w.floorMasonryEstimates!.some(f => f.floorId === 'plinth-brickwork')).toBe(false);
    expect(prod(w, 'concrete').sourceBreakdown.beams).toBeGreaterThan(0);
    expect(w.buildingBOQ!.assumptions.join(' ')).toContain('raised wall switched off');
  });
  it('beam off: the wall stays, no beam concrete / steel', () => {
    const b = proj({ plinthMasonry: { firstBeam: { enabled: false } } });
    const pm = computePlinthMasonry(b.buildingModel as any, b.foundationBasementDesign)!;
    expect(pm.levels.firstBeam).toBeUndefined();
    expect(pm.beam).toBeUndefined();
    expect(pm.quantities.raisedWallM3).toBeCloseTo(bAuto.quantities.raisedWallM3, 6);
  });
  it('both off: nothing at all, same bricks as the master off', () => {
    const o = proj({ plinthMasonry: { wallEnabled: false, firstBeam: { enabled: false } } });
    expect(computePlinthMasonry(o.buildingModel as any, o.foundationBasementDesign)).toBeUndefined();
    expect(bricks(o)).toBe(bricks(proj({ plinthMasonry: { enabled: false } })));
  });
  it('an entered height does not change the plinth height while the wall is off', () => {
    const w = proj({ plinthMasonry: { wallEnabled: false, heightMm: 900 } });
    expect(w.foundationBasementDesign!.summary.plinthHeightM).toBeCloseTo(0.45, 4);
  });
});

describe('raised wall height from the Structural Config', () => {
  const FT2 = 0.3048;
  const h = proj({ plinthMasonry: { heightMm: 600 } });
  const pm = computePlinthMasonry(h.buildingModel as any, h.foundationBasementDesign)!;
  it('the wall is 600 mm high and the plinth height becomes 0.60 + 0.3048 = 0.9048 m (G.L. moves down, one value for the whole foundation)', () => {
    expect(pm.levels.raisedWall!.heightM).toBeCloseTo(0.6, 3);
    expect(h.foundationBasementDesign!.summary.plinthHeightM).toBeCloseTo(0.6 + FT2, 3);
    expect(pm.levels.firstBeam!.topY).toBeCloseTo(-(0.6 + FT2), 3);
  });
  it('the beam carries the wall of that height: 19 × 0.23 × 0.6 = 2.62 kN/m, and the bricks follow the volume', () => {
    expect(pm.beam!.wallLoadKnM).toBeCloseTo(2.622, 2);
    const auto = proj();
    const a = computePlinthMasonry(auto.buildingModel as any, auto.foundationBasementDesign)!;
    expect(pm.quantities.raisedWallM3 / a.quantities.raisedWallM3).toBeCloseTo(0.6 / a.levels.raisedWall!.heightM, 3);
    expect(bricks(h)).toBeGreaterThan(bricks(auto));
  });
  it('a basement ignores it (the plinth height is not applied there)', () => {
    const b = proj({ plinthMasonry: { heightMm: 600 }, basement: { enabled: true } as any });
    expect(computePlinthMasonry(b.buildingModel as any, b.foundationBasementDesign)).toBeUndefined();
  });
});

describe('3D boxes', () => {
  const r = proj();
  const pm = computePlinthMasonry(r.buildingModel as any, r.foundationBasementDesign)!;
  const g = buildFoundation3DModel({
    design: r.foundationBasementDesign!, buildingLengthM: 40 * FT, buildingWidthM: 30 * FT,
    plinthMasonry: { runs: pm.runs.map(x => ({ x0: x.x0, z0: -x.y0, x1: x.x1, z1: -x.y1 })), wallThicknessM: pm.spec.thicknessM, beamWidthM: pm.beam!.widthMm / 1000, levels: pm.levels },
  });
  const of = (k: string) => g.boxes.filter(b => b.kind === k);
  it('one 1st beam and one raised wall box per run, at the levels, none engineered (never PASS); no foundation wall box at all', () => {
    expect(of('first_beam').length).toBe(4);
    expect(of('raised_wall').length).toBe(4);
    expect(g.boxes.some(b => (b.kind as string) === 'found_wall' || (b.kind as string) === 'found_beam')).toBe(false);
    const fb = of('first_beam')[0], rw = of('raised_wall')[0];
    expect(fb.center[1] + fb.size[1] / 2).toBeCloseTo(-0.45, 3);
    expect(fb.center[1] - fb.size[1] / 2).toBeCloseTo(-0.45 - 0.35, 3);
    expect(rw.center[1] + rw.size[1] / 2).toBeCloseTo(-FT, 3);
    expect([...of('first_beam'), ...of('raised_wall')].every(b => b.status === 'NOT_VERIFIED')).toBe(true);
  });
  it('the layers stack without a gap: 1st beam top = raised wall bottom', () => {
    const fb = of('first_beam')[0], rw = of('raised_wall')[0];
    expect(fb.center[1] + fb.size[1] / 2).toBeCloseTo(rw.center[1] - rw.size[1] / 2, 3);
  });
  it('adds no overlap to the foundation (the layers are excluded like the sand filling)', () => {
    expect(findBoxOverlaps(g.boxes)).toEqual([]);
  });
});

describe('BOQ', () => {
  const on = proj();
  const off = proj({ plinthMasonry: { enabled: false } });
  const noBeam = proj({ plinthMasonry: { firstBeam: { enabled: false } } });
  const pm = computePlinthMasonry(on.buildingModel as any, on.foundationBasementDesign)!;

  it('adds bricks: the raised wall volume / the volume of one brick with its joints (230 × 75 × 115 mm + 10 mm joints), plus the wastage of the project (hand derivation)', () => {
    const vol = pm.quantities.raisedWallM3;
    const eff = (0.23 + 0.01) * (0.075 + 0.01) * (0.115 + 0.01);
    const expected = Math.ceil((vol / eff) * (1 + on.wastagePercentage / 100));
    expect(bricks(on) - bricks(off)).toBeGreaterThanOrEqual(expected - 1);
    expect(bricks(on) - bricks(off)).toBeLessThanOrEqual(expected + 1);
  });
  it('adds mortar, cement and sand with the bricks', () => {
    expect(prod(on, 'mortar').quantity).toBeGreaterThan(prod(off, 'mortar').quantity);
    expect(prod(on, 'cement').quantity).toBeGreaterThan(prod(off, 'cement').quantity);
    expect(prod(on, 'sand').quantity).toBeGreaterThan(prod(off, 'sand').quantity);
  });
  it('the 1st ring beam adds concrete and steel to the beams: 0.0 without the beam', () => {
    const dc = prod(on, 'concrete').sourceBreakdown.beams - prod(off, 'concrete').sourceBreakdown.beams;
    expect(dc).toBeCloseTo(pm.quantities.beamConcreteM3, 1);
    const ds = prod(on, 'tmt_steel').sourceBreakdown.beams - prod(off, 'tmt_steel').sourceBreakdown.beams;
    expect(ds).toBeCloseTo(pm.quantities.beamSteelKg * 1.03, 0); // the app's 3 % cutting loss on beam steel
    expect(prod(noBeam, 'concrete').sourceBreakdown.beams).toBeCloseTo(prod(off, 'concrete').sourceBreakdown.beams, 2);
    expect(prod(noBeam, 'tmt_steel').sourceBreakdown.beams).toBeCloseTo(prod(off, 'tmt_steel').sourceBreakdown.beams, 1);
    expect(bricks(noBeam)).toBeGreaterThan(bricks(off)); // the walls are still there
  });
  it('the totals of the result include the new brickwork (bricks, cost)', () => {
    expect(on.totalBricks).toBe(bricks(on));
    expect(on.totalCost!).toBeGreaterThan(off.totalCost!);
    expect(on.floorMasonryEstimates!.some(f => f.floorId === 'plinth-brickwork')).toBe(true);
    expect(off.floorMasonryEstimates!.some(f => f.floorId === 'plinth-brickwork')).toBe(false);
  });
  it('a 115 mm wall needs half the brickwork of a 230 mm wall (same height)', () => {
    const thin = proj({ plinthMasonry: { thicknessMm: 115, firstBeam: { enabled: false } } });
    const thick = proj({ plinthMasonry: { thicknessMm: 230, firstBeam: { enabled: false } } });
    const v = (x: any) => computePlinthMasonry(x.buildingModel, x.foundationBasementDesign)!.quantities.raisedWallM3;
    expect(v(thin)).toBeCloseTo(v(thick) / 2, 3);
  });
  it('states what is counted in the assumptions: the raised wall, the designed 1st beam with its checks, and that below the beam is earth / sand', () => {
    const a = on.buildingBOQ!.assumptions.join(' ');
    expect(a).toContain('Raised brick wall');
    expect(a).toContain('Below the 1st ring beam there is earth / sand, no brickwork');
    expect(a).toContain('1st RCC ring beam');
    expect(a).toContain('Checks done: flexure, shear, span / depth');
    expect(a).not.toContain('Brick foundation wall');
    expect(off.buildingBOQ!.assumptions.join(' ')).toContain('No raised brick wall is counted');
  });
});
