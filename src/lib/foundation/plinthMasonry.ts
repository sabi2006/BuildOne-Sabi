// -------------------------------------------------------------
// 1st RCC RING BEAM AND RAISED BRICK WALL (between G.L. and the plinth beam)
//
// Site sequence (from the footing up):
//   footing -> pedestal (earth / sand filling between the pedestals) -> 1st RCC ring beam at ground level (G.L.), spanning pedestal to pedestal
//   -> raised brick wall on it, up to the underside of the plinth beam -> plinth beam = 2nd RCC ring beam at the plinth level (the existing frame beam).
// Below the 1st beam there is earth / sand, NOT brickwork.
//
// Pure: levels, the IS 456 design of the 1st ring beam and the quantities. Levels are in metres relative to the plinth level (0.00, up positive),
// the frame of the 3D view, the BOQ and the BBS. The raised wall is a drawing and estimate convention, NOT a designed element (no stability
// check). The 1st ring beam is designed for its own weight and the raised wall on it (flexure, shear and span / depth are checked), not for
// the loads above the plinth beam (those go through the plinth beam to the columns).
// -------------------------------------------------------------

/** Structural Config inputs (all optional: blank = automatic) */
export interface PlinthMasonryConfig {
  /** Master switch (false = both off; kept for saved projects). Default on. */
  enabled?: boolean;
  /** Raised brick wall on its own switch. Default on. */
  wallEnabled?: boolean;
  /** Raised wall thickness, mm (default 230 = 9 in) */
  thicknessMm?: number;
  /**
   * Raised wall height, mm: the gap between the top of the 1st ring beam (G.L.) and the underside of the plinth beam (2nd ring beam).
   * Blank = automatic: plinth height minus the plinth beam depth. When entered it sets the plinth height (G.L. to plinth level) = this + the plinth beam depth.
   */
  heightMm?: number;
  /** 1st RCC ring beam at ground level. Size blank = automatic (IS 456 design). */
  firstBeam?: { enabled?: boolean; widthMm?: number; depthMm?: number; /** tie force as % of the larger factored column load (blank = 5 %, a practice value) */ tieForcePct?: number; /** share of the building load (spread along the beam runs) carried by the 1st beam, % (blank = 2 %, a practice value) */ loadSharePct?: number };
}

export const RAISED_WALL_DEFAULT_MM = 230;

export interface PlinthMasonrySpec {
  /** at least one of the raised wall and the 1st ring beam is on */
  enabled: boolean;
  wallEnabled: boolean;
  thicknessM: number;
  /** Entered raised wall height, m (undefined = automatic from the plinth height) */
  userHeightM?: number;
  firstBeamEnabled: boolean;
  userBeamWidthMm?: number;
  userBeamDepthMm?: number;
  /** Entered tie force %, undefined = default (5 %) */
  userTieForcePct?: number;
  /** Entered load share %, undefined = default (2 %) */
  userLoadSharePct?: number;
}

export function resolvePlinthMasonry(c?: PlinthMasonryConfig): PlinthMasonrySpec {
  const t = c?.thicknessMm && c.thicknessMm >= 100 ? c.thicknessMm : RAISED_WALL_DEFAULT_MM;
  const w = c?.firstBeam?.widthMm, d = c?.firstBeam?.depthMm;
  const master = c?.enabled !== false;
  const wallEnabled = master && c?.wallEnabled !== false;
  const firstBeamEnabled = master && c?.firstBeam?.enabled !== false;
  return {
    enabled: wallEnabled || firstBeamEnabled,
    wallEnabled,
    thicknessM: t / 1000,
    userHeightM: wallEnabled && c?.heightMm && c.heightMm >= 50 ? c.heightMm / 1000 : undefined,
    firstBeamEnabled,
    userBeamWidthMm: w && w > 0 ? w : undefined,
    userBeamDepthMm: d && d > 0 ? d : undefined,
    userLoadSharePct: c?.firstBeam?.loadSharePct !== undefined && c.firstBeam.loadSharePct >= 0 ? c.firstBeam.loadSharePct : undefined,
    userTieForcePct: c?.firstBeam?.tieForcePct !== undefined && c.firstBeam.tieForcePct >= 0 ? c.firstBeam.tieForcePct : undefined,
  };
}

export interface PlinthMasonryLevels {
  /** 1st RCC ring beam: its top is at ground level */
  firstBeam?: { topY: number; bottomY: number; depthM: number };
  /** Raised brick wall: from G.L. up to the underside of the plinth beam */
  raisedWall?: { bottomY: number; topY: number; heightM: number };
}

const MIN_WALL_HEIGHT_M = 0.05;

/** Plinth height (G.L. to plinth level) that gives an entered raised wall height: wall + the plinth beam depth (the 2nd ring beam sits on the wall) */
export function plinthHeightForRaisedWall(raisedWallHeightM: number, plinthBeamDepthM: number): number {
  return Math.round((raisedWallHeightM + Math.max(0, plinthBeamDepthM)) * 1e4) / 1e4;
}
const r4 = (v: number) => Math.round(v * 1e4) / 1e4;

/**
 * @param plinthHeightM      plinth level above G.L.
 * @param firstBeamDepthM    depth of the 1st ring beam (0 / undefined = no beam)
 * @param plinthBeamDepthM   depth of the plinth beam (2nd ring beam), whose top is at the plinth level
 */
export function plinthMasonryLevels(a: { plinthHeightM: number; firstBeamDepthM?: number; plinthBeamDepthM: number }): PlinthMasonryLevels {
  const out: PlinthMasonryLevels = {};
  const gl = -a.plinthHeightM;
  if (!(a.plinthHeightM > 0)) return out;
  const d1 = a.firstBeamDepthM && a.firstBeamDepthM > 0 ? a.firstBeamDepthM : 0;
  if (d1 > 0) out.firstBeam = { topY: r4(gl), bottomY: r4(gl - d1), depthM: r4(d1) };
  const rTop = -Math.max(0, a.plinthBeamDepthM);
  const rh = rTop - gl;
  if (rh >= MIN_WALL_HEIGHT_M) out.raisedWall = { bottomY: r4(gl), topY: r4(rTop), heightM: r4(rh) };
  return out;
}

// ---------------------------------------------------------------- 1st ring beam: IS 456 design

/** Unit weights, kN/m³ (IS 875 Part 1 values, rounded): reinforced concrete and brick masonry */
export const UNIT_WEIGHT_CONCRETE = 25;
export const UNIT_WEIGHT_BRICK_MASONRY = 19;

export interface FirstBeamDesign {
  widthMm: number;
  depthMm: number;
  effectiveDepthMm: number;
  coverMm: number;
  maxClearSpanM: number;
  /** Loads on the beam, kN/m: its own weight and the raised wall on it (service), and the design (factored) load */
  selfWeightKnM: number;
  wallLoadKnM: number;
  factoredLoadKnM: number;
  /** Design moment wu L² / 8 on the effective span (clear span + d, IS 456 Cl. 22.2) and the shear wu L / 2 */
  muKnM: number;
  muLimKnM: number;
  vuKn: number;
  tauVMpa: number;
  tauCMpa: number;
  /** Ast required for the moment, and the minimum 0.85 b d / fy (Cl. 26.5.1.1 a); the larger is provided */
  astRequiredMm2: number;
  astMinMm2: number;
  astProvidedMm2: number;
  /** Tie force from the columns (floors above): T = pct x larger factored column load, and the steel T / 0.87 fy it needs (shared by both faces) */
  /** Load from the floors above carried by the beam (factored kN/m): share % x total factored column load / total beam run length */
  aboveLoadKnM: number;
  aboveSharePct: number;
  aboveShareFromUser: boolean;
  tieForceKn: number;
  tieForcePct: number;
  tieForceFromUser: boolean;
  astTieMm2: number;
  bottomBars: { n: number; diaMm: number };
  topBars: { n: number; diaMm: number };
  stirrup: { diaMm: number; spacingMm: number };
  sizedBy: { width: 'user' | 'wall thickness' | 'IS 456 (widened for the load)'; depth: 'user' | 'IS 456 (span / 20 and flexure)' };
  /** What was checked and its result (never reported as an overall PASS: cracking, bearing on the pedestal and detailing are not checked) */
  checks: Array<{ name: string; ok: boolean; note: string }>;
  notes: string[];
}

const BAR_AREA = (d: number) => (Math.PI * d * d) / 4;
const ceilTo = (v: number, step: number) => Math.ceil(v / step - 1e-9) * step;
const floorTo = (v: number, step: number) => Math.floor(v / step + 1e-9) * step;
const TAU_C_MAX: Record<number, number> = { 15: 2.5, 20: 2.8, 25: 3.1, 30: 3.5, 35: 3.7 };

/**
 * The 1st ring beam spans between the pedestals (clear span between their faces) and carries its own weight and the raised wall.
 * Section: width = wall thickness (or the entered width); depth (auto) starts at d = clear span / 20 (IS 456 Cl. 23.2.1, simply supported) and grows in
 * 25 mm steps until the factored moment is within the limiting moment (Cl. 38.1: Mu,lim = Ru,max b d², singly reinforced), D at least 150 mm (practice).
 * Steel: Ast from Mu (Annex G-1.1), not less than 0.85 b d / fy (Cl. 26.5.1.1 a). Stirrups: 8 mm, 2-legged, from the shear (Cl. 40.4, tau_c as in the frame
 * beam design of the app) or the minimum shear steel (Cl. 26.5.1.6), spacing at most 0.75 d or 300 mm (Cl. 26.5.1.5). Cover 30 mm (Table 16, moderate
 * exposure). Simply supported moment wu L² / 8 (the pedestal restraint is ignored: the safe side). A size entered by the user is used as given and checked.
 */
export function designFirstRingBeam(a: {
  maxClearSpanM: number; wallThicknessMm: number; raisedWallHeightM: number; fckMpa: number; fyMpa: number; userWidthMm?: number; userDepthMm?: number;
  /** Larger factored load of the ground columns, kN (floors above included); 0 / undefined = no tie force */
  maxColumnFactoredKn?: number; tieForcePct?: number;
  /** Sum of the factored ground column loads, kN, and the total length of the beam runs, m: the building load spread along the beams (floors above included) */
  totalColumnFactoredKn?: number; totalRunLengthM?: number; loadSharePct?: number;
  /** Factored line load from above, kN/m, already worked out for this run (end column loads split over the beams meeting at each column); replaces the building-average line load */
  aboveLoadKnM?: number;
}): FirstBeamDesign {
  const cover = 30, stirrupDia = 8, assumedBarDia = 12;
  let widenedFrom: number | undefined;
  const { fckMpa: fck, fyMpa: fy } = a;
  let b = a.userWidthMm ?? a.wallThicknessMm;
  const L = Math.max(0, a.maxClearSpanM);
  const ruMax = (fy <= 415 ? 0.138 : fy <= 500 ? 0.133 : 0.130) * fck;
  // Load from the floors above: the building load spread as a line load along all beam runs, a share of it taken by the 1st beam (conservative modelling
  // assumption: in a frame the floors above go through the columns; the share is a practice value, NOT a clause value). Already factored.
  const sharePct = a.loadSharePct ?? 2;
  const aboveLoad = a.aboveLoadKnM !== undefined ? Math.max(0, a.aboveLoadKnM) : (a.totalRunLengthM ?? 0) > 0 ? (sharePct / 100) * Math.max(0, a.totalColumnFactoredKn ?? 0) / a.totalRunLengthM! : 0;
  const wallLoad = UNIT_WEIGHT_BRICK_MASONRY * (a.wallThicknessMm / 1000) * Math.max(0, a.raisedWallHeightM);

  const at = (D: number) => {
    const d = Math.max(50, D - cover - stirrupDia - assumedBarDia / 2);
    const self = UNIT_WEIGHT_CONCRETE * (b / 1000) * (D / 1000);
    const wu = 1.5 * (self + wallLoad) + aboveLoad;
    const leff = L + d / 1000;
    const mu = (wu * leff * leff) / 8;
    const muLim = (ruMax * b * d * d) / 1e6;
    return { d, self, wu, mu, muLim };
  };
  // Tie force from the columns (the floors above make the column loads larger): T = pct x the larger factored column load; tie steel T / 0.87 fy,
  // shared by the bottom and top faces (as in the tie beams of the foundation design). The percentage is a design criterion, not a clause value.
  const tiePct = a.tieForcePct ?? 5;
  const tieForce = Math.max(0, a.maxColumnFactoredKn ?? 0) * (tiePct / 100);
  const astTie = (tieForce * 1000) / (0.87 * fy);
  const fitsWidth = (n: number, dia: number) => n * dia + (n - 1) * Math.max(dia, 25) + 2 * (cover + stirrupDia) <= b;
  const ladder: Array<[number, number]> = [[2, 12], [3, 12], [2, 16], [3, 16], [4, 16], [3, 20], [4, 20], [3, 25], [4, 25], [5, 25], [6, 25], [8, 25]];
  const pick = (D: number) => {
    const s = at(D), d = s.d;
    const astMin = (0.85 * b * d) / fy;
    const term = 1 - (4.6 * s.mu * 1e6) / (fck * b * d * d);
    const astCalc = term > 0 ? ((0.5 * fck) / fy) * (1 - Math.sqrt(term)) * b * d : (ruMax * b * d) / (0.87 * fy);
    const astReq = Math.max(astCalc + astTie / 2, astMin);
    let bottom: { n: number; diaMm: number } | undefined;
    for (const [n, dia] of ladder) if (astReq <= n * BAR_AREA(dia) && fitsWidth(n, dia)) { bottom = { n, diaMm: dia }; break; }
    let top: { n: number; diaMm: number } | undefined;
    if (bottom) {
      const topReq = astTie / 2;
      for (const dia of [bottom.diaMm >= 16 ? 12 : 10, 16, 20, 25]) {
        const n = Math.max(2, Math.ceil(topReq / BAR_AREA(dia) - 1e-9));
        if (fitsWidth(n, dia)) { top = { n, diaMm: dia }; break; }
      }
    }
    const total = bottom && top ? bottom.n * BAR_AREA(bottom.diaMm) + top.n * BAR_AREA(top.diaMm) : Infinity;
    const steelOk = !!bottom && !!top && total <= 0.04 * b * D;
    return { s, d, astMin, astCalc, astReq, bottom, top, steelOk };
  };
  const D0 = Math.max(150, ceilTo((L * 1000) / 20 + cover + stirrupDia + assumedBarDia / 2, 25));
  let D = a.userDepthMm ?? D0;
  const MAX_D = 750, MAX_B_AUTO = 450;
  const bad = (x: number) => at(x).mu > at(x).muLim || !pick(x).steelOk;
  if (a.userDepthMm === undefined) {
    while (bad(D) && D < MAX_D) D += 25;
    // the depth limit is reached: an automatic width (no width entered) grows in 25 mm steps, the depth is searched again
    let widened = false;
    while (bad(D) && a.userWidthMm === undefined && b < MAX_B_AUTO) { b += 25; widened = true; D = D0; while (bad(D) && D < MAX_D) D += 25; }
    if (widened) widenedFrom = a.wallThicknessMm;
  }
  const pk = pick(D);
  const s = pk.s;
  const d = s.d;

  const vu = (s.wu * L) / 2;
  const astMin = pk.astMin;
  const astReq = pk.astReq;
  // no bar arrangement fits the width (a user-set size, or the 750 mm depth limit): keep the nearest 20 / 25 mm arrangement and fail the check below
  const bottom = pk.bottom ?? { n: Math.max(3, Math.ceil(astReq / BAR_AREA(25))), diaMm: 25 };
  const astProvided = bottom.n * BAR_AREA(bottom.diaMm);
  const top = pk.top ?? { n: Math.max(2, Math.ceil(astTie / 2 / BAR_AREA(25))), diaMm: 25 };

  const tauV = (vu * 1000) / (b * d);
  const pt = (astProvided / (b * d)) * 100;
  const tauCMax = TAU_C_MAX[fck] ?? 2.8;
  const tauC = Math.min(tauCMax, Math.max(0.30, 0.28 + pt * 0.35 * Math.sqrt(fck / 20)));
  const asv = 2 * BAR_AREA(stirrupDia);
  const maxSv = Math.min(0.75 * d, 300);
  const svCalc = tauV > tauC
    ? (0.87 * fy * asv * d) / Math.max(1, vu * 1000 - tauC * b * d)
    : (0.87 * fy * asv) / (0.4 * b);
  const sv = Math.max(75, floorTo(Math.min(maxSv, svCalc), 25));

  const ld = (L * 1000) / d;
  const checks = [
    { name: 'Flexure: Mu <= Mu,lim (singly reinforced, Cl. 38.1)', ok: s.mu <= s.muLim, note: `Mu ${s.mu.toFixed(1)} kNm, Mu,lim ${s.muLim.toFixed(1)} kNm` },
    { name: 'Shear: tau_v <= tau_c,max (Table 20)', ok: tauV <= tauCMax, note: `tau_v ${tauV.toFixed(2)} MPa, tau_c,max ${tauCMax} MPa` },
    { name: 'Span / depth <= 20 (Cl. 23.2.1, simply supported)', ok: ld <= 20 + 1e-9, note: `${ld.toFixed(1)}` },
    { name: 'Bars fit the width, spacing >= max(dia, 25 mm) (Cl. 26.3.2) and total steel <= 4 % (Cl. 26.5.1.1 b)', ok: pk.steelOk, note: `${bottom.n}-${bottom.diaMm} bottom, ${top.n}-${top.diaMm} top in ${b} x ${D} mm` },
  ];
  const notes = [
    `Designed for its own weight (${s.self.toFixed(2)} kN/m) and the raised brick wall on it (${wallLoad.toFixed(2)} kN/m): factored ${s.wu.toFixed(2)} kN/m on the effective span; moment wu L² / 8 (simply supported, the pedestal restraint is ignored). Unit weights ${UNIT_WEIGHT_CONCRETE} (concrete) and ${UNIT_WEIGHT_BRICK_MASONRY} kN/m³ (brick masonry) are IS 875 Part 1 values, rounded.`,
    'Not checked: cracking, bearing on the pedestal, torsion, the loads above the plinth beam (they go through the plinth beam to the columns) and development length at the supports. Cover 30 mm (IS 456 Table 16, moderate exposure); bars 12 / 16 mm and stirrups 8 mm are practice choices; tau_c follows the frame beam design of the app.',
  ];
  if (aboveLoad > 0) notes.push(a.aboveLoadKnM !== undefined
    ? `Load from the floors above: ${sharePct} % x (the factored loads of the two end columns, each split over the beams meeting at that column) / the clear span = ${aboveLoad.toFixed(2)} kN/m (factored) on the governing run, added to the beam load. A modelling assumption on the safe side (in a frame the floors above go through the columns); the ${sharePct} % ${a.loadSharePct !== undefined ? 'was entered by the user' : 'is a practice value, NOT a clause value'}.`
    : `Load from the floors above: ${sharePct} % x ${(a.totalColumnFactoredKn ?? 0).toFixed(0)} kN (all ground columns, factored) / ${(a.totalRunLengthM ?? 0).toFixed(1)} m of beam = ${aboveLoad.toFixed(2)} kN/m (factored) added to the beam load. A modelling assumption on the safe side (in a frame the floors above go through the columns); the ${sharePct} % ${a.loadSharePct !== undefined ? 'was entered by the user' : 'is a practice value, NOT a clause value'}.`);
  if (tieForce > 0) notes.push(`Tie force T = ${tiePct} % x ${(a.maxColumnFactoredKn ?? 0).toFixed(0)} kN (larger factored column load, floors above included) = ${tieForce.toFixed(1)} kN: tie steel T / 0.87 fy = ${Math.round(astTie)} mm², half added to the bottom and half to the top steel. The ${tiePct} % ${a.tieForcePct !== undefined ? 'was entered by the user' : 'is a practice value, NOT a clause value: enter the percentage of your design criteria'}.`);
  if (widenedFrom !== undefined) notes.push(`The depth limit of 750 mm was reached with the wall thickness (${widenedFrom} mm) as width: the automatic width was increased to ${b} mm (wider than the wall; the wall sits centred on the beam). Enter a width in the Structural Config to fix it.`);
  if (a.userWidthMm !== undefined || a.userDepthMm !== undefined) notes.push('A size entered in the Structural Config is used as given and checked; the steel is designed for it.');
  const fails = checks.filter(c => !c.ok);
  if (fails.length) notes.push(`CHECK FAILED: ${fails.map(f => f.name).join('; ')}. Increase the depth / width.`);
  return {
    widthMm: b, depthMm: D, effectiveDepthMm: Math.round(d), coverMm: cover, maxClearSpanM: L,
    selfWeightKnM: s.self, wallLoadKnM: wallLoad, factoredLoadKnM: s.wu, muKnM: s.mu, muLimKnM: s.muLim, vuKn: vu, tauVMpa: tauV, tauCMpa: tauC,
    aboveLoadKnM: aboveLoad, aboveSharePct: sharePct, aboveShareFromUser: a.loadSharePct !== undefined,
    tieForceKn: tieForce, tieForcePct: tiePct, tieForceFromUser: a.tieForcePct !== undefined, astTieMm2: Math.round(astTie),
    astRequiredMm2: Math.round(astReq), astMinMm2: Math.round(astMin), astProvidedMm2: Math.round(astProvided),
    bottomBars: bottom, topBars: top, stirrup: { diaMm: stirrupDia, spacingMm: sv },
    sizedBy: { width: a.userWidthMm !== undefined ? 'user' : widenedFrom !== undefined ? 'IS 456 (widened for the load)' : 'wall thickness', depth: a.userDepthMm !== undefined ? 'user' : 'IS 456 (span / 20 and flexure)' },
    checks, notes,
  };
}

// ---------------------------------------------------------------- quantities

/** Flat allowance for laps and anchorage into the pillars, as for the frame beams of the app */
export const FIRST_BEAM_LAP_FACTOR = 1.10;

export interface PlinthMasonryQuantities {
  /** Σ clear length of the wall runs (between pillar faces), m */
  runLengthM: number;
  runCount: number;
  raisedWallM3: number;
  beamConcreteM3: number;
  beamSteelKg: number;
  /** longitudinal and stirrup steel, kg */
  beamBarsKg: number;
  beamStirrupsKg: number;
  stirrupCount: number;
}

const kgPerM = (dia: number) => (dia * dia) / 162;

/** @param runLengthsM clear length of each wall run (between pillar faces) */
export function plinthMasonryQuantities(a: {
  runLengthsM: number[]; wallThicknessM: number; levels: PlinthMasonryLevels; beam?: FirstBeamDesign;
}): PlinthMasonryQuantities {
  const runs = a.runLengthsM.filter(l => l > 0.01);
  const L = runs.reduce((s, l) => s + l, 0);
  const raisedWallM3 = a.levels.raisedWall ? L * a.wallThicknessM * a.levels.raisedWall.heightM : 0;
  let beamConcreteM3 = 0, beamBarsKg = 0, beamStirrupsKg = 0, stirrupCount = 0;
  if (a.levels.firstBeam && a.beam) {
    const bm = a.beam;
    const bW = bm.widthMm / 1000, bD = a.levels.firstBeam.depthM;
    beamConcreteM3 = L * bW * bD;
    beamBarsKg = L * FIRST_BEAM_LAP_FACTOR * (bm.bottomBars.n * kgPerM(bm.bottomBars.diaMm) + bm.topBars.n * kgPerM(bm.topBars.diaMm));
    // stirrup cut length: perimeter of the core inside the cover + two hooks of 10 dia (practice)
    const core = 2 * ((bm.widthMm - 2 * bm.coverMm) + (bm.depthMm - 2 * bm.coverMm)) / 1000 + 2 * (10 * bm.stirrup.diaMm) / 1000;
    for (const l of runs) stirrupCount += Math.floor((l * 1000) / bm.stirrup.spacingMm) + 1;
    beamStirrupsKg = stirrupCount * core * kgPerM(bm.stirrup.diaMm);
  }
  return {
    runLengthM: L, runCount: runs.length,
    raisedWallM3, beamConcreteM3,
    beamSteelKg: beamBarsKg + beamStirrupsKg, beamBarsKg, beamStirrupsKg, stirrupCount,
  };
}
