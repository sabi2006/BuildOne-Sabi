// -------------------------------------------------------------
// BRICK FOUNDATION WALL, 1st RCC RING BEAM AND RAISED BRICK WALL (below the plinth beam)
//
// Site sequence (from the footing up):
//   footing -> pedestal -> brick foundation wall between the pedestals (earth / sand filling inside) -> 1st RCC ring beam at ground level (G.L.)
//   -> raised brick wall (up to the underside of the plinth beam) -> plinth beam = 2nd RCC ring beam at the plinth level (the existing frame beam).
//
// Pure: levels, the IS 456 sizing of the 1st ring beam and the quantities. Levels are in metres relative to the plinth level (0.00, up positive),
// the frame of the 3D view, the BOQ and the BBS. The brick wall rests on the soil / P.C.C. below it and carries only itself and the beam: it is a
// drawing and estimate convention, NOT a designed element (no bearing or stability check). The 1st ring beam is a nominal tie beam sized by the
// IS 456 span / depth ratio and minimum steel rules: it is NOT checked for loads.
// -------------------------------------------------------------

/** Structural Config inputs (all optional: blank = automatic) */
export interface FoundationWallConfig {
  /** Brick foundation wall and raised wall. Default on. */
  enabled?: boolean;
  /** Wall thickness, mm (default 230 = 9 in) */
  thicknessMm?: number;
  /** 1st RCC ring beam on top of the foundation wall at ground level. Size blank = automatic (IS 456). */
  firstBeam?: { enabled?: boolean; widthMm?: number; depthMm?: number };
}

export const FOUNDATION_WALL_DEFAULT_MM = 230;

export interface PlinthMasonrySpec {
  enabled: boolean;
  thicknessM: number;
  firstBeamEnabled: boolean;
  userBeamWidthMm?: number;
  userBeamDepthMm?: number;
}

export function resolvePlinthMasonry(c?: FoundationWallConfig): PlinthMasonrySpec {
  const t = c?.thicknessMm && c.thicknessMm >= 100 ? c.thicknessMm : FOUNDATION_WALL_DEFAULT_MM;
  const w = c?.firstBeam?.widthMm, d = c?.firstBeam?.depthMm;
  return {
    enabled: c?.enabled !== false,
    thicknessM: t / 1000,
    firstBeamEnabled: c?.firstBeam?.enabled !== false,
    userBeamWidthMm: w && w > 0 ? w : undefined,
    userBeamDepthMm: d && d > 0 ? d : undefined,
  };
}

export interface PlinthMasonryLevels {
  /** Brick foundation wall: from the footing top up to the underside of the 1st ring beam (or G.L. without the beam) */
  foundWall?: { bottomY: number; topY: number; heightM: number };
  /** 1st RCC ring beam: its top is at ground level */
  firstBeam?: { topY: number; bottomY: number; depthM: number };
  /** Raised brick wall: from G.L. up to the underside of the plinth beam */
  raisedWall?: { bottomY: number; topY: number; heightM: number };
}

const MIN_WALL_HEIGHT_M = 0.05;
const r4 = (v: number) => Math.round(v * 1e4) / 1e4;

/**
 * @param plinthHeightM        plinth level above G.L.
 * @param wallBottomY          top of the highest footing (the wall starts there); undefined = no designed footing, no foundation wall
 * @param firstBeamDepthM      depth of the 1st ring beam (0 / undefined = no beam)
 * @param plinthBeamDepthM     depth of the plinth beam (2nd ring beam), whose top is at the plinth level
 */
export function plinthMasonryLevels(a: { plinthHeightM: number; wallBottomY?: number; firstBeamDepthM?: number; plinthBeamDepthM: number }): PlinthMasonryLevels {
  const out: PlinthMasonryLevels = {};
  const gl = -a.plinthHeightM;
  if (!(a.plinthHeightM > 0)) return out;
  const d1 = a.firstBeamDepthM && a.firstBeamDepthM > 0 ? a.firstBeamDepthM : 0;
  if (d1 > 0) out.firstBeam = { topY: r4(gl), bottomY: r4(gl - d1), depthM: r4(d1) };
  if (a.wallBottomY !== undefined) {
    const top = out.firstBeam ? out.firstBeam.bottomY : gl;
    const h = top - a.wallBottomY;
    if (h >= MIN_WALL_HEIGHT_M) out.foundWall = { bottomY: r4(a.wallBottomY), topY: r4(top), heightM: r4(h) };
  }
  const rTop = -Math.max(0, a.plinthBeamDepthM);
  const rh = rTop - gl;
  if (rh >= MIN_WALL_HEIGHT_M) out.raisedWall = { bottomY: r4(gl), topY: r4(rTop), heightM: r4(rh) };
  return out;
}

// ---------------------------------------------------------------- 1st ring beam: IS 456 sizing and steel

export interface FirstBeamDesign {
  widthMm: number;
  depthMm: number;
  effectiveDepthMm: number;
  coverMm: number;
  maxClearSpanM: number;
  /** Ast,min = 0.85 b d / fy (IS 456 Cl. 26.5.1.1 a) */
  astMinMm2: number;
  bottomBars: { n: number; diaMm: number };
  topBars: { n: number; diaMm: number };
  stirrup: { diaMm: number; spacingMm: number };
  sizedBy: { width: 'user' | 'wall thickness'; depth: 'user' | 'span / 20 (IS 456 Cl. 23.2.1)' };
  notes: string[];
}

const BAR_AREA = (d: number) => (Math.PI * d * d) / 4;
const ceilTo = (v: number, step: number) => Math.ceil(v / step - 1e-9) * step;
const floorTo = (v: number, step: number) => Math.floor(v / step + 1e-9) * step;

/**
 * Nominal tie beam on the foundation wall. Depth: effective depth d = clear span / 20 (IS 456 Cl. 23.2.1 a, simply supported: the safe side for a beam
 * that is really supported all along its length by the wall), D = d + cover + stirrup + half the bar, rounded up to 25 mm, at least 150 mm (practice).
 * Width = wall thickness. Tension steel: Ast,min = 0.85 b d / fy (Cl. 26.5.1.1 a), bottom bars 12 mm, 2 hanger bars on top. Stirrups 8 mm at
 * min(0.75 d, 300 mm) (Cl. 26.5.1.5), not more than the spacing that gives Asv / (b sv) = 0.4 / (0.87 fy) (Cl. 26.5.1.6). Cover 30 mm
 * (moderate exposure, IS 456 Table 16). A user width / depth is used as given and the steel is derived from it.
 */
export function designFirstRingBeam(a: { maxClearSpanM: number; wallThicknessMm: number; fyMpa: number; userWidthMm?: number; userDepthMm?: number }): FirstBeamDesign {
  const cover = 30, stirrupDia = 8, barDia = 12;
  const b = a.userWidthMm ?? a.wallThicknessMm;
  const dReq = (Math.max(0, a.maxClearSpanM) * 1000) / 20;
  const autoD = Math.max(150, ceilTo(dReq + cover + stirrupDia + barDia / 2, 25));
  const D = a.userDepthMm ?? autoD;
  const d = Math.max(50, D - cover - stirrupDia - barDia / 2);
  const astMin = (0.85 * b * d) / a.fyMpa;
  const nBottom = Math.max(2, Math.ceil(astMin / BAR_AREA(barDia) - 1e-9));
  const asv = 2 * BAR_AREA(stirrupDia);
  const svShear = (asv * 0.87 * a.fyMpa) / (0.4 * b);
  const sv = Math.max(75, floorTo(Math.min(0.75 * d, 300, svShear), 25));
  const notes = [
    'Nominal tie beam on the brick foundation wall, sized by the IS 456 span / depth ratio (Cl. 23.2.1) and the minimum steel rules (Cl. 26.5.1.1, 26.5.1.5, 26.5.1.6); NOT checked for loads.',
    `Cover ${cover} mm (IS 456 Table 16, moderate exposure); bars ${barDia} mm, stirrups ${stirrupDia} mm (practice diameters).`,
  ];
  if (a.userWidthMm !== undefined || a.userDepthMm !== undefined) notes.push('A size entered in the Structural Config is used as given; its steel follows the same minimum rules.');
  return {
    widthMm: b, depthMm: D, effectiveDepthMm: Math.round(d), coverMm: cover, maxClearSpanM: a.maxClearSpanM,
    astMinMm2: Math.round(astMin), bottomBars: { n: nBottom, diaMm: barDia }, topBars: { n: 2, diaMm: barDia }, stirrup: { diaMm: stirrupDia, spacingMm: sv },
    sizedBy: { width: a.userWidthMm !== undefined ? 'user' : 'wall thickness', depth: a.userDepthMm !== undefined ? 'user' : 'span / 20 (IS 456 Cl. 23.2.1)' },
    notes,
  };
}

// ---------------------------------------------------------------- quantities

/** Flat allowance for laps and anchorage into the pillars, as for the frame beams of the app */
export const FIRST_BEAM_LAP_FACTOR = 1.10;

export interface PlinthMasonryQuantities {
  /** Σ clear length of the wall runs (between pillar faces), m */
  runLengthM: number;
  runCount: number;
  foundWallM3: number;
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
  const foundWallM3 = a.levels.foundWall ? L * a.wallThicknessM * a.levels.foundWall.heightM : 0;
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
    foundWallM3, raisedWallM3, beamConcreteM3,
    beamSteelKg: beamBarsKg + beamStirrupsKg, beamBarsKg, beamStirrupsKg, stirrupCount,
  };
}

/** Top of the highest footing / raft (the brick foundation wall starts there), or undefined when no footing element is designed */
export function foundationWallBottomY(a: {
  elements: Array<{ depthMm?: number; system?: string }>; foundationDepthM: number; plinthHeightM: number; pccM: number;
}): number | undefined {
  let best: number | undefined;
  for (const el of a.elements) {
    if (!el.depthMm || el.system === 'pile') continue;
    const top = -(a.foundationDepthM + a.plinthHeightM) + a.pccM + el.depthMm / 1000;
    if (best === undefined || top > best) best = top;
  }
  return best;
}
