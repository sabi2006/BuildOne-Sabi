/* eslint-disable @typescript-eslint/no-explicit-any -- test builds loose project/model shapes */
import { DEFAULT_BUILDING_CONFIG, BuildingConfig } from '../structuralCalculationService';
import { calculateProject, DEFAULT_RCC_SLAB, DEFAULT_RCC_RING_BEAM } from '../brickCalculator';
import { buildMaterialBudget } from '../materialBudget';
import { buildFoundation3DModel, findBoxOverlaps, FLOOR_CONCRETE_M, FLOOR_FINISH_M, FLOOR_WALL_INSET_M } from './geometry3d';
import { pccMix } from '../concreteMix';

/**
 * The ground floor on the plinth filling: 75 mm plain concrete (the P.C.C. mix, no steel) + 25 mm cement finish over the plan inside the walls.
 * Drawn in 3D, counted in the BOQ (concrete, cement, sand, mortar, water) and listed on the budget page.
 */
const FT = 0.3048, L = 40 * FT, W = 30 * FT;
const project = (cfg: Partial<BuildingConfig> = {}) => {
  const config: BuildingConfig = {
    ...DEFAULT_BUILDING_CONFIG, floorCount: 2, concreteGrade: 'M25', steelGrade: 'Fe500', allowableSoilBearingPressureKnM2: 200, foundationDepthM: 1.5,
    autoSizeBeamsAndSlabs: true, beamSizingMode: 'auto_span', slabSizingMode: 'auto_occupancy',
    foundationDetails: { selectionMode: 'manual', columnLoadSource: 'tributary', groundwaterDepthM: 8 } as any, ...cfg,
  };
  const floors = [0, 1].map(i => ({ id: `floor-${i}`, level: i, name: `F${i}`, height: 10, unit: 'ft', slab: { ...DEFAULT_RCC_SLAB, enabled: true }, ringBeam: { ...DEFAULT_RCC_RING_BEAM, enabled: true }, externalWalls: [], internalWalls: [], pillars: [] }));
  const pts: Array<[number, number]> = [[10, 8], [30, 8], [30, 22], [10, 22]];
  return {
    walls: [], pillars: pts.map(([x, y], i) => ({ id: `c${i + 1}`, name: `C${i + 1}`, x, y, position: { x, y }, floorId: 'floor-0' })),
    buildingModel: { buildingConfig: config, buildingLength: 40, buildingWidth: 30, buildingUnit: 'ft', floors, roofSlab: { ...DEFAULT_RCC_SLAB, enabled: true } } as any,
  } as any;
};
const area = (L - 2 * FLOOR_WALL_INSET_M) * (W - 2 * FLOOR_WALL_INSET_M);

describe('Ground floor: 3D', () => {
  const r = calculateProject(project());
  const d = r.foundationBasementDesign!;
  const g = buildFoundation3DModel({ design: d, buildingLengthM: L, buildingWidthM: W });
  it('a concrete layer and a cement finish layer cover the plan inside the walls, finish on top at the plinth level', () => {
    const c = g.boxes.find(b => b.kind === 'floor')!, f = g.boxes.find(b => b.kind === 'floor_finish')!;
    expect(c.size[0] * c.size[2]).toBeCloseTo(area, 2);
    expect(f.size[0] * f.size[2]).toBeCloseTo(area, 2);
    expect(f.center[1] + f.size[1] / 2).toBeCloseTo(0, 4);
    expect(f.size[1]).toBeCloseTo(FLOOR_FINISH_M, 4);
    expect(c.size[1]).toBeCloseTo(FLOOR_CONCRETE_M, 4);
    expect(c.center[1] + c.size[1] / 2).toBeCloseTo(f.center[1] - f.size[1] / 2, 4); // touching, no gap
  });
  it('the floor rests on the sand filling and the pedestals end under it (no overlap)', () => {
    const fill = g.boxes.find(b => b.kind === 'fill')!;
    const c = g.boxes.find(b => b.kind === 'floor')!;
    expect(fill.center[1] + fill.size[1] / 2).toBeCloseTo(c.center[1] - c.size[1] / 2, 4);
    expect(findBoxOverlaps(g.boxes)).toEqual([]);
  });
  it('it is not an engineered element (never PASS)', () => {
    expect(g.boxes.filter(b => b.kind === 'floor' || b.kind === 'floor_finish').every(b => b.status === 'NOT_VERIFIED')).toBe(true);
  });
  it('with a basement there is no ground floor layer (the base slab is the floor)', () => {
    const b = calculateProject(project({ foundationDetails: { selectionMode: 'manual', columnLoadSource: 'tributary', groundwaterDepthM: 8 } as any, basement: { enabled: true, levels: 1, depthM: 3, clearHeightM: 2.7, frictionAngleDeg: 30, soilUnitWeightKnM3: 18, backfillHeightM: 3, surchargeKnM2: 10 } as any })).foundationBasementDesign!;
    const gb = buildFoundation3DModel({ design: b, buildingLengthM: L, buildingWidthM: W });
    expect(gb.boxes.some(x => x.kind === 'floor' || x.kind === 'floor_finish')).toBe(false);
  });
});

describe('Ground floor: BOQ and budget (hand derivations)', () => {
  const r = calculateProject(project());
  const boq = r.buildingBOQ!;
  const prod = (id: string) => boq.products.find(p => p.id === id)!;
  const pcc = pccMix('M7.5');

  it('floor concrete = area × 75 mm, in the concrete product as its own source', () => {
    expect(prod('concrete').sourceBreakdown!.groundFloor).toBeCloseTo(area * 0.075, 1);
  });
  it('finish mortar: wet = area × 25 mm; cement = wet × 1.33 × 1/5 × 1440 / 50 bags for 1:4 (hand derivation); sand = wet × 1.33 × 4/5 in cft', () => {
    const wet = area * 0.025;
    expect(prod('mortar').sourceBreakdown!.floorFinish).toBeCloseTo(wet, 1);
    expect(prod('cement').sourceBreakdown!.floorFinish).toBeCloseTo((wet * 1.33 * (1 / 5) * 1440) / 50, 0);
    expect(prod('sand').sourceBreakdown!.floorFinish).toBeCloseTo(wet * 1.33 * (4 / 5) * 35.3147, 0);
  });
  it('the finish ratio from the Structural Config changes the cement and sand (1:3 needs more cement than 1:6)', () => {
    const a = calculateProject(project({ groundFloorFinishRatio: '1:3' })).buildingBOQ!, b = calculateProject(project({ groundFloorFinishRatio: '1:6' })).buildingBOQ!;
    const c = (x: typeof a) => x.products.find(p => p.id === 'cement')!.sourceBreakdown!.floorFinish!;
    expect(c(a)).toBeGreaterThan(c(b));
  });
  it('the floor concrete uses the P.C.C. mix and is in the cement total', () => {
    const budget = buildMaterialBudget({ boq, structural: r.structuralSummary, floorFinishRatio: '1:4' });
    const cem = budget.products.find(p => p.id === 'cement')!;
    const gf = cem.uses.find(u => u.place === 'Ground floor concrete')!;
    expect(gf.quantity).toBeCloseTo((area * 0.075 * pcc.cementKg) / 50, 0);
    expect(cem.uses.some(u => u.place === 'Ground floor cement finish')).toBe(true);
    expect(Math.abs(cem.uses.reduce((a, u) => a + u.quantity, 0) - cem.quantity)).toBeLessThanOrEqual(2);
  });
  it('the mix table lists both floor rows; no steel in the floor', () => {
    const budget = buildMaterialBudget({ boq, structural: r.structuralSummary });
    const fl = budget.mixPlaces.find(m => m.place === 'Ground floor concrete')!, ff = budget.mixPlaces.find(m => m.place === 'Ground floor cement finish')!;
    expect(fl.steelKg).toBe(0);
    expect(fl.mix).toContain('no steel');
    expect(ff.mix).toContain('1:4');
    expect(ff.waterL).toBeGreaterThan(0);
  });
});
