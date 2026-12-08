// -------------------------------------------------------------
// FOUNDATION & BASEMENT – DATA MODEL (Phase 2)
//
// Input/config types only. All fields are OPTIONAL on BuildingConfig so
// previously saved projects keep loading unchanged. No design logic here;
// the calculation engines (Phases 4-6) consume these types.
//
// Values in the DEFAULT_* objects are editable starting points, NOT verified
// design values. Anything safety-critical (SBC, pile capacity, soil
// parameters) must come from the user's geotechnical investigation.
// -------------------------------------------------------------

import type { ConcreteGrade, SteelGrade } from '../structuralCalculationService';

/** Design verdict for every generated element. Never PASS unless a check actually ran. */
export type DesignStatus = 'PASS' | 'WARNING' | 'FAIL' | 'NOT_VERIFIED';

export type FoundationSelectionMode = 'auto' | 'manual';
export type FoundationDesignPreference = 'economy' | 'balanced' | 'conservative';
/** Where the ground column loads come from: the host's tributary-area estimate, or a gravity frame analysis */
export type ColumnLoadSource = 'tributary' | 'frame';
export type SbcSource = 'geotechnical_report' | 'assumed_preliminary';
/** Whether the entered SBC is the gross allowable pressure at founding level, or the net (excess over overburden) */
export type SbcBasis = 'gross' | 'net';

/**
 * Optional wind and earthquake loads for the frame analysis (only used when the column load source is 'frame').
 * Everything here is user input: the application does not derive a wind speed, a seismic zone or a soil class.
 */
export interface LateralLoadConfig {
  seismic?: {
    enabled: boolean;
    /** IS 1893 seismic zone */
    zone: 'II' | 'III' | 'IV' | 'V';
    importanceFactor: number;
    responseReduction: number;
    soil: 'rock' | 'medium' | 'soft';
    /** true: masonry infill frame (Ta = 0.09h/√d); false: bare frame (Ta = 0.075h^0.75) */
    infilledFrame: boolean;
  };
  wind?: {
    enabled: boolean;
    /** Net design wind pressure, kN/m², from the user's own IS 875 (Part 3) calculation */
    designPressureKnM2: number;
  };
  /** Allowed increase of the soil pressure for service combinations with wind/earthquake (1 = none, the default) */
  sbcIncreaseFactor?: number;
}

/** Optional borehole-derived data. Pile design stays NOT_VERIFIED without it. */
export interface PileInvestigationData {
  /** Reference to the soil investigation report (IS 1892) */
  reportReference?: string;
  pileDiameterMm?: number;
  pileLengthM?: number;
  /** Unit skin friction / adhesion along shaft, kN/m² (from borehole data) */
  unitSkinFrictionKnM2?: number;
  /** Unit end bearing, kN/m² (from borehole data) */
  unitEndBearingKnM2?: number;
  /** User-supplied verified single-pile capacity, kN (e.g. from a pile load test) */
  verifiedPileCapacityKn?: number;
  /** Group efficiency (0 - 1) of the pile group, e.g. 1 for end-bearing piles in a firm stratum. Blank: the Converse-Labarre formula for friction piles is used. */
  groupEfficiency?: number;
  /** Allowable lateral load per pile at the head, kN (from a lateral load test or the geotechnical report) */
  allowableLateralKn?: number;
  /** Allowable uplift (tension) per pile, kN (default 0: no tension allowed) */
  allowableUpliftKn?: number;
  /** Reinforcement cage of the pile (user data): number of longitudinal bars and their diameter, mm */
  cageBarCount?: number;
  cageBarDiaMm?: number;
}

export interface SoilInvestigationData {
  sbcSource: SbcSource;
  reportReference?: string;
  boreholeCount?: number;
  sptNValue?: number;
  notes?: string;
  pile?: PileInvestigationData;
}

/** Additional geotechnical & foundation inputs (on top of existing BuildingConfig soil fields). */
export interface FoundationDetailsConfig {
  /** 'auto' lets the engine choose; 'manual' uses BuildingConfig.foundationType */
  selectionMode: FoundationSelectionMode;
  /** Free-text label when the user picks a custom soil instead of a catalog class */
  customSoilDescription?: string;

  /** Depth of groundwater table below ground level, metres. Undefined = unknown. */
  groundwaterDepthM?: number;
  /** Column load source (default 'frame'). 'frame' runs a 3D gravity frame analysis for axial loads, shears and moments. */
  columnLoadSource?: ColumnLoadSource;
  /** Wind / earthquake loads (default: none). Needs columnLoadSource 'frame'. */
  lateral?: LateralLoadConfig;
  /** User bar diameter / spacing per footing, combined / strip footing or raft (element id, e.g. "F-C1", "RAFT-1"); checked, never auto-corrected */
  barOverrides?: Record<string, { diaMm?: number; spacingMm?: number }>;
  /** 'gross' (default, conservative): overburden is deducted from SBC. 'net': SBC used as given. */
  sbcBasis?: SbcBasis;
  soilUnitWeightKnM3: number;
  /** Minimum founding level below ground, metres (lower bound on Df) */
  minFoundingLevelM?: number;
  /** Undrained cohesion c, kN/m² (where applicable) */
  cohesionKnM2?: number;
  /** Angle of internal friction φ, degrees (where applicable) */
  frictionAngleDeg?: number;
  allowableSettlementMm?: number;
  /** Soil modulus of elasticity Es, MPa, and Poisson's ratio (from the soil report) for the settlement check */
  soilModulusMpa?: number;
  /** Isolated footing profile (default flat) and edge thickness, mm (≥ 150, IS 456 Cl. 34.1.2) */
  isolatedShape?: 'flat' | 'sloped' | 'stepped';
  edgeThicknessMm?: number;
  /** RCC tie (ground) beams joining neighbouring single-column footings / pile caps: user section, wall load and tie force % */
  tieBeams?: { widthMm: number; depthMm: number; wallLoadKnM?: number; tieForcePct?: number };
  /** Appearance of the concrete footings, rafts, pile caps and pedestals in 3D (no effect on quantities or cost) */
  finish?: { kind: 'raw' | 'smooth' | 'painted'; colour?: string };
  /** Plinth height: the plinth level (top of the plinth beam / flooring) above the ground level G.L., m. Practice value 0.45 m, not a code clause; the founding depth is measured from G.L. */
  plinthHeightM?: number;
  /** Sand bed (blinding) under the P.C.C. of every footing / raft / basement base, mm. Site practice (not a code clause), default 50; 0 = none. It lies below the founding level. */
  sandBedMm?: number;
  /** Sand filling inside the plinth (1st ring beam top at G.L. up to the underside of the floor): loose-to-compacted factor, loose sand bought = compacted volume × factor. Site practice (default 1.15, the app's sand factor), NOT a code value; clamped 1.0 - 2.0 */
  plinthFillFactor?: number;
  /** Backfill the footing pits and the ring around the basement with sand instead of the excavated soil (poor / black cotton soil practice). Default off. */
  sandBackfill?: boolean;
  /** Foundation–soil contact (base friction δ, adhesion) used by the sliding check */
  soilInterface?: { contact: 'cast_on_soil' | 'on_pcc' | 'membrane'; baseFrictionAngleDeg?: number; adhesionKnM2?: number };
  /** Plan shape for the 'custom' foundation type */
  customFooting?: { kind: 'L' | 'trapezoid' | 'polygon'; notchRatio?: number; endRatio?: number; aspect?: number; vertices?: Array<[number, number]> };
  poissonRatio?: number;
  investigation: SoilInvestigationData;

  concreteGrade?: ConcreteGrade;
  steelGrade?: SteelGrade;
  clearCoverMm: number;
  pccThicknessMm: number;
  designPreference: FoundationDesignPreference;
}

// ---------------------------- BASEMENT ----------------------------

export type BasementWallType = 'rcc_retaining' | 'rcc_with_masonry_lining' | 'diaphragm_wall';
export type BasementFloorSlabType = 'on_grade_slab' | 'raft_slab' | 'suspended_slab';
export type BasementWaterproofing =
  | 'none'
  | 'cementitious_coating'
  | 'integral_crystalline'
  | 'bituminous_membrane'
  | 'pvc_membrane';
export type BasementDrainage = 'none' | 'perimeter_drain' | 'sump_and_pump' | 'perimeter_drain_and_sump';
export type AdjacentCondition = 'none' | 'adjacent_building' | 'road_boundary' | 'property_boundary';

export interface BasementConfig {
  enabled: boolean;
  levels: number;
  /** Depth of basement base below ground level, metres */
  depthM: number;
  clearHeightM: number;
  wallThicknessMode: 'auto' | 'manual';
  wallThicknessMm?: number;
  wallType: BasementWallType;
  floorSlabType: BasementFloorSlabType;
  /** Groundwater depth below ground level, metres. Undefined = unknown (check cannot be verified). */
  groundwaterDepthM?: number;
  soilUnitWeightKnM3: number;
  frictionAngleDeg?: number;
  cohesionKnM2?: number;
  /** Earth pressure condition: 'at_rest' when the wall is restrained by floor slabs (typical basement) */
  earthPressureCondition: 'at_rest' | 'active';
  backfillHeightM: number;
  surchargeKnM2: number;
  adjacentCondition: AdjacentCondition;
  /** Surcharge from an adjacent building, kN/m² (only if adjacentCondition is a building) */
  adjacentSurchargeKnM2?: number;
  waterproofing: BasementWaterproofing;
  drainage: BasementDrainage;
  concreteGrade?: ConcreteGrade;
  steelGrade?: SteelGrade;
}

// ----------------------------- DEFAULTS ---------------------------

export const DEFAULT_FOUNDATION_DETAILS: FoundationDetailsConfig = {
  // automatic by default: from the floors, heights, plan size and soil the engine picks isolated / combined / raft
  selectionMode: 'auto',
  soilUnitWeightKnM3: 18,
  // the gravity frame analysis is the default load source (it falls back to the tributary estimate, with a warning,
  // if a frame cannot be formed from the model)
  columnLoadSource: 'frame',
  investigation: { sbcSource: 'assumed_preliminary' },
  clearCoverMm: 50,
  pccThicknessMm: 100,
  plinthHeightM: 0.45,
  sandBedMm: 50,
  plinthFillFactor: 1.15,
  designPreference: 'balanced'
};

export const DEFAULT_BASEMENT_CONFIG: BasementConfig = {
  enabled: false,
  levels: 1,
  depthM: 3.0,
  clearHeightM: 2.7,
  wallThicknessMode: 'auto',
  wallType: 'rcc_retaining',
  floorSlabType: 'raft_slab',
  soilUnitWeightKnM3: 18,
  earthPressureCondition: 'at_rest',
  backfillHeightM: 3.0,
  surchargeKnM2: 10,
  adjacentCondition: 'none',
  waterproofing: 'integral_crystalline',
  drainage: 'perimeter_drain',
};

/** Fill in defaults for configs saved before these fields existed. */
export function resolveFoundationDetails(d?: Partial<FoundationDetailsConfig>): FoundationDetailsConfig {
  const f = d?.plinthFillFactor;
  return {
    ...DEFAULT_FOUNDATION_DETAILS,
    ...d,
    plinthFillFactor: typeof f === 'number' && Number.isFinite(f) ? Math.min(2, Math.max(1, f)) : DEFAULT_FOUNDATION_DETAILS.plinthFillFactor,
    investigation: { ...DEFAULT_FOUNDATION_DETAILS.investigation, ...(d?.investigation || {}) }
  };
}

export function resolveBasementConfig(b?: Partial<BasementConfig>): BasementConfig {
  return { ...DEFAULT_BASEMENT_CONFIG, ...b };
}

// ------------------- ELEMENT IDENTITY & OVERRIDES -----------------

/** Common identity every generated foundation/basement element carries (spec §13). */
export interface StructuralElementIdentity {
  id: string;
  projectId?: string;
  /** Floor or level id; basements use 'basement-1', 'basement-2', ...; foundation uses 'foundation' */
  levelId: string;
  elementType:
    | 'isolated_footing'
    | 'combined_footing'
    | 'strap_beam'
    | 'tie_beam'
    | 'custom_footing'
    | 'strip_footing'
    | 'raft'
    | 'pile_cap'
    | 'pile'
    | 'pedestal'
    | 'basement_wall'
    | 'basement_base_slab'
    | 'basement_floor_slab'
    | 'basement_roof_slab'
    | 'basement_column'
    | 'basement_beam';
  /** True when the user manually set values; recalculation must not overwrite them silently */
  manualOverride: boolean;
}
