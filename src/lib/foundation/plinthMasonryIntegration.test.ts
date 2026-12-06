/* eslint-disable @typescript-eslint/no-explicit-any -- test builds loose project/model shapes */
import { DEFAULT_BUILDING_CONFIG, BuildingConfig } from '../structuralCalculationService';
import { calculateProject, computePlinthMasonry, groundFloorWallRuns, DEFAULT_RCC_SLAB, DEFAULT_RCC_RING_BEAM } from '../brickCalculator';
import { buildFoundation3DModel, findBoxOverlaps } from './geometry3d';

/**
 * The brick foundation wall, the 1st RCC ring beam and the raised wall in the whole chain: walls -> runs -> levels -> 3D boxes -> bricks, mortar,
 * concrete and steel of the BOQ. Project: 4 pillars (9 in) at (10,8) (30,8) (30,22) (10,22) ft joined by 9 in walls.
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
  it('has the levels of the site sequence: 1st beam top at G.L., foundation wall below it, raised wall above up to the plinth beam', () => {
    expect(pm).toBeDefined();
    const gl = -0.45;
    expect(pm.levels.firstBeam!.topY).toBeCloseTo(gl, 4);
    expect(pm.levels.foundWall!.topY).toBeCloseTo(pm.levels.firstBeam!.bottomY, 4);
    expect(pm.levels.raisedWall!.bottomY).toBeCloseTo(gl, 4);
    expect(pm.levels.raisedWall!.topY).toBeCloseTo(-FT, 4); // the plinth beam is 1 ft deep
    expect(pm.levels.foundWall!.bottomY).toBeLessThan(pm.levels.firstBeam!.bottomY);
  });
  it('the beam is 230 mm wide (the wall) and sized from the 6.1 m clear span: d = 5867 / 20 = 293 mm -> D = ceil25(337) = 350 mm', () => {
    expect(pm.beam!.widthMm).toBe(230);
    expect(pm.beam!.depthMm).toBe(350);
  });
  it('is off with the switch, without a plinth and with a basement', () => {
    expect(computePlinthMasonry(proj({ foundationWall: { enabled: false } }).buildingModel as any, r.foundationBasementDesign)).toBeUndefined();
    const nb = proj({ foundationDetails: { selectionMode: 'manual', columnLoadSource: 'tributary', groundwaterDepthM: 8, plinthHeightM: 0 } as any });
    expect(computePlinthMasonry(nb.buildingModel as any, nb.foundationBasementDesign)).toBeUndefined();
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
  it('one foundation wall, one 1st beam and one raised wall box per run, at the levels, none engineered (never PASS)', () => {
    expect(of('found_wall').length).toBe(4);
    expect(of('found_beam').length).toBe(4);
    expect(of('raised_wall').length).toBe(4);
    const fw = of('found_wall')[0], fb = of('found_beam')[0], rw = of('raised_wall')[0];
    expect(fw.center[1] - fw.size[1] / 2).toBeCloseTo(pm.levels.foundWall!.bottomY, 3);
    expect(fb.center[1] + fb.size[1] / 2).toBeCloseTo(-0.45, 3);
    expect(rw.center[1] + rw.size[1] / 2).toBeCloseTo(-FT, 3);
    expect([...of('found_wall'), ...of('found_beam'), ...of('raised_wall')].every(b => b.status === 'NOT_VERIFIED')).toBe(true);
  });
  it('the layers stack without a gap: wall top = beam bottom, beam top = raised wall bottom', () => {
    const fw = of('found_wall')[0], fb = of('found_beam')[0], rw = of('raised_wall')[0];
    expect(fw.center[1] + fw.size[1] / 2).toBeCloseTo(fb.center[1] - fb.size[1] / 2, 3);
    expect(fb.center[1] + fb.size[1] / 2).toBeCloseTo(rw.center[1] - rw.size[1] / 2, 3);
  });
  it('adds no overlap to the foundation (the layers are excluded like the sand filling)', () => {
    expect(findBoxOverlaps(g.boxes)).toEqual([]);
  });
});

describe('BOQ', () => {
  const on = proj();
  const off = proj({ foundationWall: { enabled: false } });
  const noBeam = proj({ foundationWall: { firstBeam: { enabled: false } } });
  const pm = computePlinthMasonry(on.buildingModel as any, on.foundationBasementDesign)!;

  it('adds bricks: the wall volumes / the volume of one brick with its joints (230 × 75 × 115 mm + 10 mm joints), plus the wastage of the project (hand derivation)', () => {
    const vol = pm.quantities.foundWallM3 + pm.quantities.raisedWallM3;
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
    expect(on.floorMasonryEstimates!.some(f => f.floorId === 'foundation-brickwork')).toBe(true);
    expect(off.floorMasonryEstimates!.some(f => f.floorId === 'foundation-brickwork')).toBe(false);
  });
  it('a 115 mm wall needs half the foundation brickwork of a 230 mm wall (same height)', () => {
    const thin = proj({ foundationWall: { thicknessMm: 115, firstBeam: { enabled: false } } });
    const thick = proj({ foundationWall: { thicknessMm: 230, firstBeam: { enabled: false } } });
    const v = (x: any) => { const q = computePlinthMasonry(x.buildingModel, x.foundationBasementDesign)!.quantities; return q.foundWallM3 + q.raisedWallM3; };
    expect(v(thin)).toBeCloseTo(v(thick) / 2, 3);
  });
  it('states what is counted in the assumptions', () => {
    const a = on.buildingBOQ!.assumptions.join(' ');
    expect(a).toContain('Brick foundation wall');
    expect(a).toContain('1st RCC ring beam');
    expect(a).toContain('not checked for loads');
    expect(off.buildingBOQ!.assumptions.join(' ')).toContain('No brick foundation wall is counted');
  });
});
