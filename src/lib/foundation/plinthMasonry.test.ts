import { resolvePlinthMasonry, plinthMasonryLevels, designFirstRingBeam, plinthMasonryQuantities, foundationWallBottomY } from './plinthMasonry';

/** Brick foundation wall, 1st RCC ring beam and raised wall: levels, IS 456 sizing and quantities (hand-derived) */
describe('resolvePlinthMasonry', () => {
  it('is on by default with a 230 mm wall and an automatic 1st beam', () => {
    const r = resolvePlinthMasonry();
    expect(r).toMatchObject({ enabled: true, thicknessM: 0.23, firstBeamEnabled: true });
    expect(r.userBeamWidthMm).toBeUndefined();
  });
  it('takes the entered values and the off switches; a nonsense thickness falls back to 230', () => {
    expect(resolvePlinthMasonry({ enabled: false }).enabled).toBe(false);
    expect(resolvePlinthMasonry({ thicknessMm: 115, firstBeam: { enabled: false, widthMm: 300, depthMm: 350 } })).toMatchObject({ thicknessM: 0.115, firstBeamEnabled: false, userBeamWidthMm: 300, userBeamDepthMm: 350 });
    expect(resolvePlinthMasonry({ thicknessMm: 10 }).thicknessM).toBe(0.23);
  });
});

describe('plinthMasonryLevels', () => {
  // plinth level 0, G.L. -0.45, footing top -1.20, 1st beam 0.25 deep, plinth beam 0.3048 deep
  const lv = plinthMasonryLevels({ plinthHeightM: 0.45, wallBottomY: -1.2, firstBeamDepthM: 0.25, plinthBeamDepthM: 0.3048 });
  it('the 1st ring beam top is at ground level and it is 0.25 m deep', () => {
    expect(lv.firstBeam).toEqual({ topY: -0.45, bottomY: -0.7, depthM: 0.25 });
  });
  it('the foundation wall goes from the footing top up to the underside of the 1st beam', () => {
    expect(lv.foundWall).toEqual({ bottomY: -1.2, topY: -0.7, heightM: 0.5 });
  });
  it('the raised wall goes from G.L. up to the underside of the plinth beam: 0.45 - 0.3048 = 0.1452 m', () => {
    expect(lv.raisedWall).toEqual({ bottomY: -0.45, topY: -0.3048, heightM: 0.1452 });
  });
  it('without the 1st beam the foundation wall goes up to G.L.', () => {
    const l = plinthMasonryLevels({ plinthHeightM: 0.45, wallBottomY: -1.2, plinthBeamDepthM: 0.3048 });
    expect(l.firstBeam).toBeUndefined();
    expect(l.foundWall).toEqual({ bottomY: -1.2, topY: -0.45, heightM: 0.75 });
  });
  it('a wall lower than 50 mm is not drawn or counted; no footing = no foundation wall; no plinth = nothing', () => {
    expect(plinthMasonryLevels({ plinthHeightM: 0.33, wallBottomY: -1.2, plinthBeamDepthM: 0.3048 }).raisedWall).toBeUndefined();
    expect(plinthMasonryLevels({ plinthHeightM: 0.45, firstBeamDepthM: 0.25, plinthBeamDepthM: 0.3048 }).foundWall).toBeUndefined();
    expect(plinthMasonryLevels({ plinthHeightM: 0, wallBottomY: -1.2, firstBeamDepthM: 0.25, plinthBeamDepthM: 0.3048 })).toEqual({});
  });
  it('a taller plinth gives the 2 ft raised wall of the site sketch: 0.9 - 0.3048 = 0.5952 m', () => {
    expect(plinthMasonryLevels({ plinthHeightM: 0.9, plinthBeamDepthM: 0.3048 }).raisedWall!.heightM).toBeCloseTo(0.5952, 4);
  });
});

describe('designFirstRingBeam (IS 456)', () => {
  // clear span 3.0 m, wall 230 mm, Fe500: d = 3000 / 20 = 150 (Cl. 23.2.1); D = ceil25(150 + 30 + 8 + 6 = 194) = 200
  const b = designFirstRingBeam({ maxClearSpanM: 3, wallThicknessMm: 230, fyMpa: 500 });
  it('width = wall thickness, depth from the span / 20 rounded up to 25 mm', () => {
    expect(b.widthMm).toBe(230);
    expect(b.depthMm).toBe(200);
    expect(b.effectiveDepthMm).toBe(156); // 200 - 30 cover - 8 stirrup - 6 half bar
    expect(b.sizedBy).toEqual({ width: 'wall thickness', depth: 'span / 20 (IS 456 Cl. 23.2.1)' });
  });
  it('minimum tension steel Ast,min = 0.85 b d / fy = 0.85 × 230 × 156 / 500 = 61 mm² (Cl. 26.5.1.1): 2 bars of 12 mm bottom, 2 top', () => {
    expect(b.astMinMm2).toBe(61);
    expect(b.bottomBars).toEqual({ n: 2, diaMm: 12 });
    expect(b.topBars).toEqual({ n: 2, diaMm: 12 });
  });
  it('stirrups 8 mm at the least of 0.75 d = 117, 300 and the Cl. 26.5.1.6 spacing 475, down to 25 mm: 100 mm', () => {
    expect(b.stirrup).toEqual({ diaMm: 8, spacingMm: 100 });
  });
  it('a short span still gets at least 150 mm depth (practice minimum)', () => {
    expect(designFirstRingBeam({ maxClearSpanM: 1, wallThicknessMm: 230, fyMpa: 500 }).depthMm).toBe(150);
  });
  it('a longer span gives a deeper beam: 5 m -> d = 250, D = ceil25(294) = 300', () => {
    expect(designFirstRingBeam({ maxClearSpanM: 5, wallThicknessMm: 230, fyMpa: 500 }).depthMm).toBe(300);
  });
  it('an entered size is used as given and its steel follows: 450 × 450 -> d = 406, Ast,min = 311 mm² -> 3 bars of 12 mm', () => {
    const u = designFirstRingBeam({ maxClearSpanM: 3, wallThicknessMm: 230, fyMpa: 500, userWidthMm: 450, userDepthMm: 450 });
    expect([u.widthMm, u.depthMm, u.effectiveDepthMm, u.astMinMm2, u.bottomBars.n]).toEqual([450, 450, 406, 311, 3]);
    expect(u.sizedBy).toEqual({ width: 'user', depth: 'user' });
  });
  it('is a nominal design and says so', () => {
    expect(b.notes.join(' ')).toContain('NOT checked for loads');
  });
});

describe('plinthMasonryQuantities', () => {
  const beam = designFirstRingBeam({ maxClearSpanM: 3, wallThicknessMm: 230, fyMpa: 500 }); // 230 × 200, 2-12 + 2-12, 8 mm @ 100
  const levels = plinthMasonryLevels({ plinthHeightM: 0.45, wallBottomY: -1.2, firstBeamDepthM: 0.2, plinthBeamDepthM: 0.3048 });
  const q = plinthMasonryQuantities({ runLengthsM: [3, 3], wallThicknessM: 0.23, levels, beam });
  it('wall volumes = run length × thickness × height', () => {
    // foundation wall: -1.2 up to -0.65 = 0.55 m; raised wall 0.1452 m
    expect(q.runLengthM).toBe(6);
    expect(q.foundWallM3).toBeCloseTo(6 * 0.23 * 0.55, 6);
    expect(q.raisedWallM3).toBeCloseTo(6 * 0.23 * 0.1452, 6);
  });
  it('beam concrete = run length × width × depth = 6 × 0.23 × 0.2', () => {
    expect(q.beamConcreteM3).toBeCloseTo(0.276, 6);
  });
  it('bars: 4 bars of 12 mm × 6 m × 1.10 lap × (144 / 162 kg/m) = 23.47 kg', () => {
    expect(q.beamBarsKg).toBeCloseTo(4 * 6 * 1.1 * (144 / 162), 4);
  });
  it('stirrups: 31 per 3 m run at 100 mm = 62; cut length 2 × (170 + 140) + 160 = 780 mm; 62 × 0.78 × (64 / 162) = 19.10 kg', () => {
    expect(q.stirrupCount).toBe(62);
    expect(q.beamStirrupsKg).toBeCloseTo(62 * 0.78 * (64 / 162), 4);
    expect(q.beamSteelKg).toBeCloseTo(q.beamBarsKg + q.beamStirrupsKg, 6);
  });
  it('no beam and no walls give zero; tiny runs are ignored', () => {
    const z = plinthMasonryQuantities({ runLengthsM: [0.005], wallThicknessM: 0.23, levels: {} });
    expect([z.runLengthM, z.foundWallM3, z.beamConcreteM3, z.beamSteelKg]).toEqual([0, 0, 0, 0]);
  });
});

describe('foundationWallBottomY', () => {
  const base = { foundationDepthM: 1.5, plinthHeightM: 0.45, pccM: 0.15 };
  it('is the top of the highest footing: -(1.5 + 0.45) + 0.15 + 0.5 = -1.30 m', () => {
    expect(foundationWallBottomY({ ...base, elements: [{ depthMm: 400, system: 'isolated' }, { depthMm: 500, system: 'isolated' }] })).toBeCloseTo(-1.3, 6);
  });
  it('ignores piles and elements without a depth; undefined when there is no footing', () => {
    expect(foundationWallBottomY({ ...base, elements: [{ depthMm: 600, system: 'pile' }, { system: 'isolated' }] })).toBeUndefined();
  });
});
