/* eslint-disable @typescript-eslint/no-explicit-any -- test builds loose project/model shapes */
import { DEFAULT_BUILDING_CONFIG, BuildingConfig } from '../structuralCalculationService';
import { calculateProject, computePlinthMasonry, groundFloorWallRuns, DEFAULT_RCC_SLAB, DEFAULT_RCC_RING_BEAM } from '../brickCalculator';
import { buildFoundation3DModel, findBoxOverlaps } from './geometry3d';

/**
 * The 1st RCC ring beam (ground level) and the raised brick wall on it in the whole chain: walls -> runs -> levels -> 3D boxes -> bricks, mortar,
 * concrete and steel of the BOQ. Below the 1st beam there is earth / sand: no brickwork. Project: 4 pillars (9 in) at (10,8) (30,8) (30,22) (10,22) ft joined by 9 in walls.
 */
const FT = 0.3048;
const wall = (id: string, sx: number, sy: number, ex: number, ey: number, len: number) => ({
  id, name: id, floorId: 'floor-0', start: { x: sx, y: sy }, end: { x: ex, y: ey },
  dimensions: { length: len, height: 10, thickness: 9, unit: 'ft', thicknessUnit: 'in' }, openings: [],
});
const project = (cfg: Partial<BuildingConfig> = {}) => {
  const config: BuildingConfig = {
    ...DEFAULT_BUILDING_CONFIG, floorCount: 1, concreteGrade: 'M25', steelGrade: 'Fe500', allowableSoilBearingPressureKnM2: 200, foundationDepthM: 1.5,
    autoSizeBeamsAndSlabs: true, beamSizingMode: 'auto_span', slabSizingMode: 'auto_occupancy',
    foundationDetails: { selectionMode: 'manual', columnLoadSource: 'tributary', groundwaterDepthM: 8 } as any, ...cfg,
  };
  const pts: Array<[number, number]> = [[10, 8], [30, 8], [30, 22], [10, 22]];
  const pillars = pts.map(([x, y], i) => ({ id: `c${i + 1}`, name: `C${i + 1}`, x, y, position: { x, y }, floorId: 'floor-0', width: 9, depth: 9, height: 10, count: 1, unit: 'in', heightUnit: 'ft' }));
  const floor = {
    id: 'floor-0', level: 0, name: 'GF', height: 10, unit: 'ft', slab: { ...DEFAULT_RCC_SLAB, enabled: true }, ringBeam: { ...DEFAULT_RCC_RING_BEAM, enabled: true },
    externalWalls: [wall('w1', 10, 8, 30, 8, 20), wall('w2', 30, 8, 30, 22, 14), wall('w3', 30, 22, 10, 22, 20), wall('w4', 10, 22, 10, 8, 14)],
    internalWalls: [], pillars,
  };
  return {
    walls: [], pillars,
    buildingModel: { buildingConfig: config, buildingLength: 40, buildingWidth: 30, buildingUnit: 'ft', floors: [floor], pillars, roofSlab: { ...DEFAULT_RCC_SLAB, enabled: true } } as any,
  } as any;
};
/** calculateProject fills the model it is given; the result carries it for the helpers below */
const proj = (cfg: Partial<BuildingConfig> = {}) => { const p = project(cfg); const r: any = calculateProject(p); r.buildingModel = p.buildingModel; return r; };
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
