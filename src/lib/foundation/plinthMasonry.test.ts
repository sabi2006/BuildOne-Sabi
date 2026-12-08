import {
  resolvePlinthMasonry, plinthHeightForRaisedWall, plinthMasonryLevels, designFirstRingBeam, plinthMasonryQuantities,
  UNIT_WEIGHT_CONCRETE, UNIT_WEIGHT_BRICK_MASONRY, FIRST_BEAM_LAP_FACTOR,
} from './plinthMasonry';

/**
 * 1st RCC ring beam (G.L.) + raised brick wall (G.L. to the plinth beam). Below the 1st beam: earth / sand, no brickwork.
 * Every number is derived by hand in the comments.
 */
describe('resolvePlinthMasonry', () => {
  it('defaults: on, 230 mm wall, 1st beam on with an automatic size', () => {
    const s = resolvePlinthMasonry();
    expect(s).toEqual({ enabled: true, wallEnabled: true, thicknessM: 0.23, firstBeamEnabled: true, userBeamWidthMm: undefined, userBeamDepthMm: undefined });
  });
  it('takes the entered values; a nonsense thickness or size falls back to automatic', () => {
    const s = resolvePlinthMasonry({ enabled: false, thicknessMm: 115, firstBeam: { enabled: false, widthMm: 200, depthMm: 300 } });
    expect(s).toMatchObject({ enabled: false, thicknessM: 0.115, firstBeamEnabled: false, userBeamWidthMm: 200, userBeamDepthMm: 300 });
    const bad = resolvePlinthMasonry({ thicknessMm: 20, firstBeam: { widthMm: -5, depthMm: 0 } });
    expect(bad.thicknessM).toBe(0.23);
    expect(bad.userBeamWidthMm).toBeUndefined();
    expect(bad.userBeamDepthMm).toBeUndefined();
  });
});

describe('separate on / off switches', () => {
  it('the wall and the 1st beam switch independently; the section is off only when both are off', () => {
    expect(resolvePlinthMasonry({ wallEnabled: false })).toMatchObject({ enabled: true, wallEnabled: false, firstBeamEnabled: true });
    expect(resolvePlinthMasonry({ firstBeam: { enabled: false } })).toMatchObject({ enabled: true, wallEnabled: true, firstBeamEnabled: false });
    expect(resolvePlinthMasonry({ wallEnabled: false, firstBeam: { enabled: false } }).enabled).toBe(false);
  });
  it('the old master switch (saved projects) turns both off', () => {
    expect(resolvePlinthMasonry({ enabled: false })).toMatchObject({ enabled: false, wallEnabled: false, firstBeamEnabled: false });
  });
  it('an entered height is ignored while the wall is off', () => {
    expect(resolvePlinthMasonry({ wallEnabled: false, heightMm: 600 }).userHeightM).toBeUndefined();
  });
});

describe('raised wall height input', () => {
  it('an entered height is kept (mm -> m); blank, zero or below 50 mm means automatic', () => {
    expect(resolvePlinthMasonry({ heightMm: 600 }).userHeightM).toBe(0.6);
    expect(resolvePlinthMasonry().userHeightM).toBeUndefined();
    expect(resolvePlinthMasonry({ heightMm: 0 }).userHeightM).toBeUndefined();
    expect(resolvePlinthMasonry({ heightMm: 30 }).userHeightM).toBeUndefined();
  });
  it('the plinth height for an entered wall is wall + plinth beam depth: 0.60 + 0.3048 = 0.9048 m', () => {
    expect(plinthHeightForRaisedWall(0.6, 0.3048)).toBeCloseTo(0.9048, 4);
  });
  it('and the levels then give back exactly that wall height (G.L. -0.9048, wall top -0.3048)', () => {
    const ph = plinthHeightForRaisedWall(0.6, 0.3048);
    const l = plinthMasonryLevels({ plinthHeightM: ph, plinthBeamDepthM: 0.3048 });
    expect(l.raisedWall!.heightM).toBeCloseTo(0.6, 3);
    expect(l.raisedWall!.bottomY).toBeCloseTo(-0.9048, 3);
    expect(l.raisedWall!.topY).toBeCloseTo(-0.3048, 3);
  });
});

describe('plinthMasonryLevels (relative to the plinth level, up positive)', () => {
  it('plinth 0.45 m, plinth beam 0.30 m, 1st beam 0.25 m: G.L. = -0.45; 1st beam -0.45 .. -0.70; raised wall -0.45 .. -0.30 (0.15 m)', () => {
    const l = plinthMasonryLevels({ plinthHeightM: 0.45, firstBeamDepthM: 0.25, plinthBeamDepthM: 0.30 });
    expect(l.firstBeam).toEqual({ topY: -0.45, bottomY: -0.7, depthM: 0.25 });
    expect(l.raisedWall).toEqual({ bottomY: -0.45, topY: -0.3, heightM: 0.15 });
  });
  it('there is no foundation wall level: nothing between the footing and the 1st beam but earth / sand', () => {
    const l = plinthMasonryLevels({ plinthHeightM: 0.6, firstBeamDepthM: 0.3, plinthBeamDepthM: 0.3 });
    expect(Object.keys(l).sort()).toEqual(['firstBeam', 'raisedWall']);
  });
  it('the raised wall is the plinth height minus the plinth beam depth: 0.9 - 0.3 = 0.6 m', () => {
    expect(plinthMasonryLevels({ plinthHeightM: 0.9, plinthBeamDepthM: 0.3 }).raisedWall!.heightM).toBeCloseTo(0.6, 4);
  });
  it('no raised wall when it would be lower than 50 mm (plinth 0.33, beam 0.30 -> 30 mm); no 1st beam without a depth', () => {
    const l = plinthMasonryLevels({ plinthHeightM: 0.33, plinthBeamDepthM: 0.30 });
    expect(l.raisedWall).toBeUndefined();
    expect(l.firstBeam).toBeUndefined();
  });
  it('nothing without a plinth', () => {
    expect(plinthMasonryLevels({ plinthHeightM: 0, firstBeamDepthM: 0.3, plinthBeamDepthM: 0.3 })).toEqual({});
  });
});

describe('designFirstRingBeam: hand derivation, 4.0 m clear span, 230 wall, 0.6 m raised wall, M25 / Fe500', () => {
  const d = designFirstRingBeam({ maxClearSpanM: 4, wallThicknessMm: 230, raisedWallHeightM: 0.6, fckMpa: 25, fyMpa: 500 });
  // wall load = 19 × 0.23 × 0.6 = 2.622 kN/m.  D = ceil25(4000/20 + 30 + 8 + 6 = 244) = 250, d = 250 - 44 = 206.
  // self = 25 × 0.23 × 0.25 = 1.4375.  wu = 1.5 (1.4375 + 2.622) = 6.0893.  Leff = 4 + 0.206 = 4.206.  Mu = 6.0893 × 4.206² / 8 = 13.46 kNm.
  // Mu,lim = 0.133 × 25 × 230 × 206² / 1e6 = 32.45 kNm.  Vu = 6.0893 × 4 / 2 = 12.18 kN.
  it('width = wall thickness; depth from span / 20 (250 mm), effective depth 206 mm', () => {
    expect(d.widthMm).toBe(230);
    expect(d.depthMm).toBe(250);
    expect(d.effectiveDepthMm).toBe(206);
    expect(d.sizedBy).toEqual({ width: 'wall thickness', depth: 'IS 456 (span / 20 and flexure)' });
  });
  it('loads: wall 2.622, self 1.4375, factored 6.089 kN/m', () => {
    expect(d.wallLoadKnM).toBeCloseTo(2.622, 3);
    expect(d.selfWeightKnM).toBeCloseTo(1.4375, 4);
    expect(d.factoredLoadKnM).toBeCloseTo(6.0893, 3);
  });
  it('Mu 13.46 kNm, Mu,lim 32.45 kNm, Vu 12.18 kN', () => {
    expect(d.muKnM).toBeCloseTo(13.46, 1);
    expect(d.muLimKnM).toBeCloseTo(32.45, 1);
    expect(d.vuKn).toBeCloseTo(12.18, 1);
  });
  it('Ast: calc 161 mm² (Annex G-1.1), minimum 0.85 × 230 × 206 / 500 = 80.6 mm²; 2 - 12 mm = 226 mm² provided, 2 - 10 mm top', () => {
    expect(d.astRequiredMm2).toBeGreaterThan(155);
    expect(d.astRequiredMm2).toBeLessThan(168);
    expect(d.astMinMm2).toBe(81);
    expect(d.bottomBars).toEqual({ n: 2, diaMm: 12 });
    expect(d.astProvidedMm2).toBe(226);
    expect(d.topBars).toEqual({ n: 2, diaMm: 10 });
  });
  it('shear: tau_v = 12180 / (230 × 206) = 0.257 MPa < tau_c (about 0.47): minimum stirrups, 8 mm @ 0.75 d = 154 -> 150 mm', () => {
    expect(d.tauVMpa).toBeCloseTo(0.257, 2);
    expect(d.tauVMpa).toBeLessThan(d.tauCMpa);
    expect(d.stirrup).toEqual({ diaMm: 8, spacingMm: 150 });
  });
  it('flexure, shear, span / depth and bar-fit checks are done and passed (4000 / 206 = 19.4 <= 20); the checks list never claims more than that', () => {
    expect(d.checks.map(c => c.ok)).toEqual([true, true, true, true]);
    expect(d.checks.length).toBe(4);
    expect(d.notes.join(' ')).toContain('Not checked: cracking, bearing on the pedestal');
  });
});

describe('designFirstRingBeam: heavier cases', () => {
  it('a high / heavy wall on a long span makes the depth grow beyond span / 20 until Mu <= Mu,lim (7 m, 2 m wall -> 450 mm, hand derivation)', () => {
    // D = 400 gives Mu 112.0 > Mu,lim 96.9 kNm; 425 gives 114.2 > 111.0; 450 gives 116.5 <= 126.1.
    const d = designFirstRingBeam({ maxClearSpanM: 7, wallThicknessMm: 230, raisedWallHeightM: 2, fckMpa: 25, fyMpa: 500 });
    expect(d.depthMm).toBe(450);
    expect(d.muKnM).toBeLessThanOrEqual(d.muLimKnM);
    expect(d.muKnM).toBeCloseTo(116.5, 0);
  });
  it('more wall on the beam -> more moment and more steel', () => {
    const lo = designFirstRingBeam({ maxClearSpanM: 5, wallThicknessMm: 230, raisedWallHeightM: 0.2, fckMpa: 25, fyMpa: 500 });
    const hi = designFirstRingBeam({ maxClearSpanM: 5, wallThicknessMm: 230, raisedWallHeightM: 1.5, fckMpa: 25, fyMpa: 500 });
    expect(hi.muKnM).toBeGreaterThan(lo.muKnM);
    expect(hi.astProvidedMm2).toBeGreaterThanOrEqual(lo.astProvidedMm2);
  });
  it('a size entered by the user is used as given and checked: 230 × 150 over 6 m fails span / depth and flexure, and says so', () => {
    const d = designFirstRingBeam({ maxClearSpanM: 6, wallThicknessMm: 230, raisedWallHeightM: 1, fckMpa: 25, fyMpa: 500, userWidthMm: 230, userDepthMm: 150 });
    expect(d.depthMm).toBe(150);
    expect(d.sizedBy).toEqual({ width: 'user', depth: 'user' });
    expect(d.checks.some(c => !c.ok)).toBe(true);
    expect(d.notes.join(' ')).toContain('CHECK FAILED');
  });
  it('a user width wider than the wall is used as the beam width', () => {
    const d = designFirstRingBeam({ maxClearSpanM: 4, wallThicknessMm: 230, raisedWallHeightM: 0.3, fckMpa: 25, fyMpa: 500, userWidthMm: 300 });
    expect(d.widthMm).toBe(300);
    expect(d.sizedBy.width).toBe('user');
  });
  it('unit weights are the rounded IS 875 Part 1 values', () => {
    expect(UNIT_WEIGHT_CONCRETE).toBe(25);
    expect(UNIT_WEIGHT_BRICK_MASONRY).toBe(19);
  });
});

describe('plinthMasonryQuantities: two 5 m runs, 230 wall, raised wall 0.6 m, 1st beam 230 × 250 (3-12 bottom, 2-10 top, 8 mm @ 150)', () => {
  const beam = designFirstRingBeam({ maxClearSpanM: 5, wallThicknessMm: 230, raisedWallHeightM: 0.6, fckMpa: 25, fyMpa: 500, userWidthMm: 230, userDepthMm: 250 });
  const levels = plinthMasonryLevels({ plinthHeightM: 0.9, firstBeamDepthM: 0.25, plinthBeamDepthM: 0.3 });
  const q = plinthMasonryQuantities({ runLengthsM: [5, 5], wallThicknessM: 0.23, levels, beam });
  it('raised wall = 10 × 0.23 × 0.6 = 1.38 m³; no foundation wall volume exists', () => {
    expect(q.raisedWallM3).toBeCloseTo(1.38, 4);
    expect(q).not.toHaveProperty('foundWallM3');
  });
  it('1st beam concrete = 10 × 0.23 × 0.25 = 0.575 m³', () => {
    expect(q.beamConcreteM3).toBeCloseTo(0.575, 4);
  });
  it('bars: Mu = 20.6 kNm over 5 m needs Ast 258 mm² > 226 (2-12), so 3-12; 10 × 1.10 × (3 × 0.8889 + 2 × 0.6173) = 42.91 kg (d² / 162 kg/m)', () => {
    expect(beam.astRequiredMm2).toBeGreaterThan(250);
    expect(beam.bottomBars).toEqual({ n: 3, diaMm: 12 });
    expect(q.beamBarsKg).toBeCloseTo(10 * FIRST_BEAM_LAP_FACTOR * (3 * 144 / 162 + 2 * 100 / 162), 3);
    expect(q.beamBarsKg).toBeCloseTo(42.91, 1);
  });
  it('stirrups: (floor(5000 / 150) + 1) = 34 per run, 68 in all, cut length 2 (170 + 190) + 160 = 880 mm -> 68 × 0.88 × 0.395 = 23.6 kg', () => {
    expect(q.stirrupCount).toBe(68);
    expect(q.beamStirrupsKg).toBeCloseTo(68 * 0.88 * (64 / 162), 2);
    expect(q.beamStirrupsKg).toBeCloseTo(23.64, 1);
    expect(q.beamSteelKg).toBeCloseTo(q.beamBarsKg + q.beamStirrupsKg, 6);
  });
  it('without the beam: only the raised wall; without a raised wall (low plinth): only the beam', () => {
    const noBeam = plinthMasonryQuantities({ runLengthsM: [5, 5], wallThicknessM: 0.23, levels: plinthMasonryLevels({ plinthHeightM: 0.9, plinthBeamDepthM: 0.3 }) });
    expect(noBeam.beamConcreteM3).toBe(0);
    expect(noBeam.beamSteelKg).toBe(0);
    expect(noBeam.raisedWallM3).toBeCloseTo(1.38, 4);
    const lowL = plinthMasonryLevels({ plinthHeightM: 0.33, firstBeamDepthM: 0.25, plinthBeamDepthM: 0.3 });
    const onlyBeam = plinthMasonryQuantities({ runLengthsM: [5, 5], wallThicknessM: 0.23, levels: lowL, beam });
    expect(onlyBeam.raisedWallM3).toBe(0);
    expect(onlyBeam.beamConcreteM3).toBeCloseTo(0.575, 4);
  });
  it('runs shorter than 10 mm are ignored', () => {
    const x = plinthMasonryQuantities({ runLengthsM: [5, 0.005], wallThicknessM: 0.23, levels, beam });
    expect(x.runCount).toBe(1);
    expect(x.runLengthM).toBe(5);
  });
});

describe('designFirstRingBeam: tie force from the column loads (floors above), 4.0 m, 230 wall, 0.6 m, M25 / Fe500', () => {
  const base = { maxClearSpanM: 4, wallThicknessMm: 230, raisedWallHeightM: 0.6, fckMpa: 25, fyMpa: 500 };
  it('no column load given: no tie force and the section / steel are as before', () => {
    const d = designFirstRingBeam(base);
    expect(d.tieForceKn).toBe(0);
    expect(d.astTieMm2).toBe(0);
    expect(d.bottomBars).toEqual({ n: 2, diaMm: 12 });
  });
  it('600 kN column, 5 %: T = 30 kN, tie steel 30000 / (0.87 × 500) = 69 mm²; half (34.5) added to the 161 mm² of flexure = 196 < 226, still 2-12', () => {
    const d = designFirstRingBeam({ ...base, maxColumnFactoredKn: 600 });
    expect(d.tieForceKn).toBeCloseTo(30, 6);
    expect(d.tieForcePct).toBe(5);
    expect(d.tieForceFromUser).toBe(false);
    expect(d.astTieMm2).toBe(69);
    expect(d.bottomBars).toEqual({ n: 2, diaMm: 12 });
  });
  it('4000 kN column, 5 %: T = 200 kN, tie steel 200000 / 435 = 460 mm²; bottom 161 + 230 = 391 mm² needs 2-16 (402), top 230 mm² needs 3-12 (339)', () => {
    const d = designFirstRingBeam({ ...base, maxColumnFactoredKn: 4000 });
    expect(d.tieForceKn).toBeCloseTo(200, 6);
    expect(d.astTieMm2).toBe(460);
    expect(d.astRequiredMm2).toBeGreaterThan(385);
    expect(d.astRequiredMm2).toBeLessThan(400);
    expect(d.bottomBars).toEqual({ n: 2, diaMm: 16 });
    expect(d.topBars).toEqual({ n: 3, diaMm: 12 });
    expect(d.checks.every(c => c.ok)).toBe(true);
    expect(d.notes.join(' ')).toContain('Tie force T = 5 %');
    expect(d.notes.join(' ')).toContain('practice value, NOT a clause value');
  });
  it('an entered percentage is used and labelled as entered: 10 % of 600 kN = 60 kN', () => {
    const d = designFirstRingBeam({ ...base, maxColumnFactoredKn: 600, tieForcePct: 10 });
    expect(d.tieForceKn).toBeCloseTo(60, 6);
    expect(d.tieForceFromUser).toBe(true);
    expect(d.notes.join(' ')).toContain('was entered by the user');
  });
  it('more column load never gives less steel', () => {
    let prev = 0;
    for (const kn of [0, 300, 600, 1200, 2400, 4000, 8000]) {
      const d = designFirstRingBeam({ ...base, maxColumnFactoredKn: kn });
      const total = d.bottomBars.n * (Math.PI * d.bottomBars.diaMm ** 2) / 4 + d.topBars.n * (Math.PI * d.topBars.diaMm ** 2) / 4;
      expect(total).toBeGreaterThanOrEqual(prev - 1e-9);
      prev = total;
    }
  });
  it('a very large tie force grows the depth until the bars fit the 230 mm width and the steel stays within 4 %', () => {
    const d = designFirstRingBeam({ ...base, maxColumnFactoredKn: 60000 });
    expect(d.checks.find(c => c.name.startsWith('Bars fit'))!.ok || d.depthMm >= 750).toBe(true);
    expect(d.depthMm).toBeGreaterThan(250);
  });
});

describe('designFirstRingBeam: load from the floors above (size grows with the floors), 4.0 m, 230 wall, 0.6 m, M25 / Fe500', () => {
  const base = { maxClearSpanM: 4, wallThicknessMm: 230, raisedWallHeightM: 0.6, fckMpa: 25, fyMpa: 500 };
  it('no building load given: no load from above', () => {
    const d = designFirstRingBeam(base);
    expect(d.aboveLoadKnM).toBe(0);
    expect(d.factoredLoadKnM).toBeCloseTo(6.0893, 3);
  });
  it('10000 kN of columns on 40 m of beam, 2 %: 0.02 x 10000 / 40 = 5 kN/m; wu = 6.0893 + 5 = 11.089; Mu = 11.089 x 4.206² / 8 = 24.5 kNm <= 32.45, D stays 250', () => {
    const d = designFirstRingBeam({ ...base, totalColumnFactoredKn: 10000, totalRunLengthM: 40 });
    expect(d.aboveLoadKnM).toBeCloseTo(5, 6);
    expect(d.aboveSharePct).toBe(2);
    expect(d.aboveShareFromUser).toBe(false);
    expect(d.factoredLoadKnM).toBeCloseTo(11.0893, 3);
    expect(d.muKnM).toBeCloseTo(24.52, 1);
    expect(d.depthMm).toBe(250);
    expect(d.notes.join(' ')).toContain('NOT a clause value');
  });
  it('100000 kN on 40 m, 2 %: 50 kN/m, the depth grows until Mu <= Mu,lim', () => {
    const d = designFirstRingBeam({ ...base, totalColumnFactoredKn: 100000, totalRunLengthM: 40 });
    expect(d.depthMm).toBeGreaterThan(250);
    expect(d.muKnM).toBeLessThanOrEqual(d.muLimKnM);
    expect(d.checks.every(c => c.ok)).toBe(true);
  });
  it('the entered share is used: 4 % doubles the line load (10 kN/m)', () => {
    const d = designFirstRingBeam({ ...base, totalColumnFactoredKn: 10000, totalRunLengthM: 40, loadSharePct: 4 });
    expect(d.aboveLoadKnM).toBeCloseTo(10, 6);
    expect(d.aboveShareFromUser).toBe(true);
  });
  it('more building load never gives a shallower beam', () => {
    let prev = 0;
    for (const kn of [0, 5000, 20000, 50000, 100000, 200000]) {
      const d = designFirstRingBeam({ ...base, totalColumnFactoredKn: kn, totalRunLengthM: 40 });
      expect(d.depthMm).toBeGreaterThanOrEqual(prev);
      prev = d.depthMm;
    }
  });
});

describe('designFirstRingBeam: automatic width grows when the 750 mm depth limit is reached', () => {
  const heavy = { maxClearSpanM: 5, wallThicknessMm: 230, raisedWallHeightM: 0.6, fckMpa: 25, fyMpa: 500, aboveLoadKnM: 120 };
  it('230 mm wall, 5 m, 120 kN/m from above: 230 wide fails even at 750 deep, so the width grows in 25 mm steps until every check passes', () => {
    const narrow = designFirstRingBeam({ ...heavy, userWidthMm: 230 });
    expect(narrow.checks.every(c => c.ok)).toBe(false);
    const d = designFirstRingBeam(heavy);
    expect(d.widthMm).toBeGreaterThan(230);
    expect((d.widthMm - 230) % 25).toBe(0);
    expect(d.checks.every(c => c.ok)).toBe(true);
    expect(d.sizedBy.width).toBe('IS 456 (widened for the load)');
    expect(d.notes.join(' ')).toContain('automatic width was increased');
  });
  it('a light load is never widened: width = wall thickness', () => {
    const d = designFirstRingBeam({ ...heavy, aboveLoadKnM: 2 });
    expect(d.widthMm).toBe(230);
    expect(d.sizedBy.width).toBe('wall thickness');
  });
  it('an entered width is never changed', () => {
    expect(designFirstRingBeam({ ...heavy, userWidthMm: 300 }).widthMm).toBe(300);
  });
});
