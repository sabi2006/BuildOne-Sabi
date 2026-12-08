# BuildOne (Brick Factory): Technical Documentation

Version: December 2026 · Repository: `d:\brick-factory` · Deployment: Vercel project `build-one-sabi` (https://build-one-sabi.vercel.app)

Audience: engineers who will maintain or extend the application. It describes how the code is organised, how data flows from the 2D plan to the 3D view and the budget, which formulas and conventions the engines use, how to test and deploy it, and what is known to be incomplete. Where a number is a site-practice value rather than a code clause, the text says so.

---

## 1. What the application does

A user enters the size of a building (length, width, floors, floor height) and draws a plan. The application then:

1. places or accepts columns, beams and slabs and sizes them from the loads (IS 456 / IS 875 based),
2. designs the foundation (and an optional basement) from the column loads and the soil,
3. shows the building in 3D from the foundation to the roof (concrete, X-ray, reinforcement, plaster),
4. produces a materials list and budget (cement, steel, sand, jalli, water, binding wire, cover blocks, bricks), with where each material is used, how the concrete is mixed, shuttering, and every assumption.

Principles the whole code base follows:

- A design status is **PASS only if every check was performed**; missing data gives `NOT_VERIFIED`; `WARNING` and `FAIL` are shown as they are.
- Code clauses are quoted only where known. Textbook formulas (pile group, block failure, settlement) are labelled as textbook. Practice values are labelled and made adjustable where possible.
- The 2D plan is the single source of truth. 3D, the estimate and the budget are derived from it; nothing is calculated twice.

---

## 2. Technology and architecture

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router), React 19, TypeScript 5 |
| Styling | Tailwind CSS v4, framer-motion for page animation |
| 3D | three.js 0.185 through `@react-three/fiber` 9 and `@react-three/drei` 10 |
| Data | Prisma ORM, PostgreSQL (saved projects), browser LocalStorage fallback |
| Tests | vitest 5 (node environment, `@` alias), about 994 tests |
| Tooling | ESLint, graphify knowledge graph (`graphify-out/`), Vercel |

> The project instructions (`AGENTS.md`) warn that this Next.js version has breaking changes. Read the guide in `node_modules/next/dist/docs/` before changing routing or rendering conventions.

### 2.1 Layers

```
 UI (React components)                      src/app, src/components
   ├─ 2D editor            BuildingEditor.tsx          (owns the editable BuildingModel)
   ├─ 3D viewers           VisualEstimator3D.tsx, FoundationBasement3D.tsx, home/BuildingAssembly3D.tsx
   ├─ Results / budget     VisualEstimatorResults.tsx, ProductsBudget.tsx, FoundationReport.tsx
   └─ Config modal         StructuralConfigModal.tsx, FoundationBasementPanel.tsx, MemberDefaultsSection.tsx
        │  (state shared through CalculatorContext.tsx)
 Calculation engines (pure TypeScript)      src/lib
   ├─ brickCalculator.ts            masonry, plaster, RCC estimate, project pipeline, BOQ
   ├─ structuralCalculationService  IS 456 / IS 875 columns, beams, slabs, load takeoff
   ├─ foundation/*                  foundation, basement, frame, BBS, foundation BOQ, 3D geometry
   ├─ concreteMix, materialBudget   mixing and the products page
   └─ beamEdits, columnGeometry, memberDefaults ...   member editing and appearance
        │
 Persistence                               src/lib/projectStorage.ts, src/app/api/projects, prisma/schema.prisma
```

Engines have no React or three.js imports (the 3D geometry in `foundation/geometry3d.ts` returns plain box / bar specs). This is what makes them testable in node with vitest.

### 2.2 Key design decision: one model

`BuildingModel` (in `brickCalculator.ts`) holds everything the user has entered. `BuildingEditor` keeps it in an undoable state (`useUndoableState`) and mirrors it into `CalculatorContext.buildingModel` in an effect on every change. The 3D view and the results pages read the context copy. `calculateProject()` takes the model and returns all derived results; derived results are written back onto the model (`structuralSummary`, `foundationBasementDesign`) for the viewers.

---

## 3. Routes and pages

| Route | File | Purpose |
|---|---|---|
| `/` | `src/app/page.tsx` | Home: hero with the assembling 3D building, how it works, what it designs, materials card, call to action |
| `/calculator` | `src/app/calculator/page.tsx` | Standard Calculator (brick count) and AI Visual Estimator |
| `/products`, `/products/[id]`, `/bulk-orders`, `/about` | `src/app/...` | Old shop pages: still in the code, not linked from the header |
| `/api/projects` (GET, POST), `/api/projects/[id]` (GET, DELETE) | `src/app/api/projects` | Saved projects in PostgreSQL |
| `/api/generate-pdf` (GET) | `src/app/api/generate-pdf/route.ts` | Server side PDF of the formula manual |

The layout (`src/app/layout.tsx`) holds the header (`components/layout/Navbar.tsx`: BuildOne logo to `/`, one link to `/calculator`, and an empty `#header-slot` that the calculator page fills with the Standard / AI switch on wide screens). There is no footer.

### 3.1 The AI Visual Estimator pages

`components/calculator/VisualEstimator.tsx` holds a three-tab state (`step` 1, 2, 3):

1. **2D Plan**: `BuildingEditor`.
2. **3D View**: `VisualEstimatorResults view="3d"`, which renders `VisualEstimator3D` at `h-[calc(100vh-240px)]`.
3. **Products & Budget**: `VisualEstimatorResults view="budget"`, which builds the budget with `buildMaterialBudget()` and renders `ProductsBudget`. The foundation report and the edited-beam design cards are inside a collapsed "Engineering details" block.

Switching tabs unmounts and remounts `BuildingEditor`; it re-initialises its state from `CalculatorContext.buildingModel`. Anything that must survive a tab switch therefore has to be in the model (this is why deleted automatic walls are stored as `removedAutoWalls`).

---

## 4. Data model

### 4.1 `BuildingModel` (client, `brickCalculator.ts`)

```ts
interface BuildingModel {
  floors: Floor[];                 // each floor: id, level, height, externalWalls, internalWalls, pillars, ringBeam, slab, plaster, beamEdits, customBeams
  buildingLength: number; buildingWidth: number; buildingUnit: Unit;   // 'mm' | 'cm' | 'm' | 'in' | 'ft'
  externalWallThickness?: number;
  pillars?: Pillar[];              // ground-floor master list; other floors derive from vertical shafts
  ringBeam?, fullRingBeam?, fullRoof?, slab?, roofSlab?, foundation?, plaster?
  layoutMode?: 'auto' | 'manual';  // Auto Perimeter regenerates the 4 outer walls
  removedAutoWalls?: string[];     // outer walls the user deleted (not regenerated)
  buildingConfig?: BuildingConfig; // Structural Config (see 4.2)
  structuralSummary?: BuildingStructuralSummary;          // derived
  foundationBasementDesign?: FoundationBasementIntegration; // derived
}
```

Important members:

- **`Pillar`**: position, `width`, `depth`, `unit`, `alignment` (`outside_corner`, `flush_exterior`, central ...), `floorId`, vertical shaft id; optional member edits: `sectionKind` (rect, circular, L, T, polygon), taper, incline, rotation, segments (split), material and finish, `loadBearing`, `manualServiceLoadKn`, `rebarOverride`.
- **`Floor.beamEdits` / `customBeams`** (`beamEdits.ts`): per-beam size, section kind (rect, circular, T, L, I, channel), taper, curve sagitta, incline rise, extensions, lateral offset, elevation offset, material, finish, extra bars, end condition; drawn beams have ends of type pillar, beam (parameter t) or free (joint).
- **`Wall`**: start, end, `dimensions` (length, height, thickness, units), `openings` (doors, windows, ventilators with position), `plasterOverrides`.

### 4.2 `BuildingConfig` (`structuralCalculationService.ts`)

The Structural Config modal edits this object (`localConfig`) and applies it to the model. Main groups:

| Group | Fields |
|---|---|
| Building | `floorCount`, `floorHeight`, occupancy, roof type, overhead tank |
| Materials | `concreteGrade`, `steelGrade`, `fineAggregateType`, `concreteBatching` (volume / weight), `pccGrade`, `masonryMortarRatio`, `groundFloorFinishRatio` (cement finish of the ground floor, default 1:4), `plasterSpec` |
| Defaults | `columnDefaults`, `beamDefaults` (building-wide, a member's own value wins) |
| Soil / foundation | `foundationType`, `foundationDepthM`, `allowableSoilBearingPressureKnM2`, `soilClassification`, `groundwaterCondition`, `foundationDetails`, `basement` |
| Rates | `customRates` (`StructuralRatesConfig`): material rates, labour, `overheadPercent`, `wastagePercent`, `steelCuttingWastagePercent`, `bindingWireKgPerTonne`, `sandBulkingPercent`, `beamPlacingRatePerM3`, `backfillRatePerM3`, `waterRatePerKl`, `coverBlockRatePerNo` |
| Overrides | `floorOverrides` (per floor beam / slab design inputs and rebar overrides) |

`foundationDetails` (`foundation/types.ts`, resolved with `resolveFoundationDetails`) holds `selectionMode` (default `'auto'`), `columnLoadSource` (default `'frame'`), `investigation` (SBC source, soil strength, pile data), lateral loads, `tieBeams`, `customFooting`, `soilInterface`, `finish`, `plinthHeightM` (default 0.45), `clearCoverMm`, `pccThicknessMm`.

### 4.3 Database (`prisma/schema.prisma`)

Models: `User`, `Product`, `Category`, `ProductImage`, `Cart`, `CartItem`, `Order`, `OrderItem`, `Review`, `SavedProject`; enums `Role`, `OrderStatus`, `PaymentStatus`. Only `SavedProject` is used by the current application:

`SavedProject { id, userId?, name, totalBricks, totalCost, cementBags?, sandVolumeCft?, buildingLength, buildingWidth, buildingUnit, floorsCount, modelData (Json), settingsData?, brickTypeData?, estimationData?, createdAt, updatedAt }`

`modelData` is the whole `BuildingModel`. The shop models are left over from the first version.

---

## 5. The calculation pipeline

`calculateProject()` (`brickCalculator.ts`) is called whenever the results are needed. In order:

1. **Masonry**: wall areas with opening and column deductions, brick count with joints and wastage, mortar (wet volume = wall volume less brick volume, dry volume factor 1.33, cement : sand by the ratio).
2. **Structural summary**: `calculateBuildingStructuralSummary()` applies `columnDefaults`, takes the detected beams of each floor (`getFloorBeams`), and produces column, beam and slab calculations, concrete volumes, steel, formwork areas (`formworkAreasM2`) and a cost takeoff.
3. **Detailed foundation design** (always, when the building has columns): `computeFoundationBasementDesign()`; the result is stored on the model.
4. **Plaster estimate**: `calculatePlasterEstimate()`, driven by `resolvePlasterConfig()`.
5. **RCC and foundation estimates** (legacy estimate objects, kept for the Standard Calculator and as a fallback).
6. **BOQ**: `calculateBuildingBOQ()` merges the structural summary, the masonry and plaster estimates and the foundation BOQ into products, category costs, floor schedules and the financial summary.
7. The budget page then calls `buildMaterialBudget()` on the BOQ.

### 5.1 Structural engine (`structuralCalculationService.ts`)

- **Loads (IS 875)**: slab dead load (self weight + finish), live load by occupancy, wall masonry load, beam and column self weight, accumulated down every floor by tributary area (corner, edge and interior columns differ).
- **Columns (IS 456 Cl. 39.3)**: factored load Pu = 1.5 × service; section from the axial capacity `Puz = 0.4 fck Ac + 0.67 fy Asc`, longitudinal bars (4, 6, 8, 12 or 16), ties, cover, cutting lengths, formwork `2(b + d) h`. Non-rectangular and segmented columns are checked on an equivalent-area rectangle (warning).
- **Beams (IS 456 Annex G, Cl. 26.5.1.1, Cl. 40)**: span from the detected beam lines, moment from the support condition (simply supported, continuous, fixed, cantilever), depth check, flexure, steel limits, bar fit (Cl. 26.3.2), shear and stirrup spacing. Edited and drawn beams are designed one by one (`editedBeamCalculations`), extra bars in two passes.
- **Slabs**: one-way or two-way by aspect ratio, thickness from the span / depth rule, moments from the IS 456 coefficients, main and distribution steel, shear check.
- **Beam and slab laps** use a flat 10%; column laps use 50 d + anchorage.
- **Thumb-rule fallbacks** (beam steel 120 kg/m³, slab steel 65 kg/m³) apply only when no member design exists; `steelFromThumbRule` flags it and the BOQ states it.

### 5.2 Frame analysis (`foundation/frame.ts`, `buildingFrame.ts`)

A 3D direct-stiffness solver (verified against closed-form benchmarks). `buildingFrame` loads it with slab loads to the beams (45° pattern, one-way when the long / short ratio exceeds 2), walls per storey, self weights; cases DL, LL, EQX, EQZ, WX, WZ with rigid-diaphragm links; fixed or pinned bases. It returns the column base reactions, moments and shears and the service / ultimate combinations (IS 456 Table 18 style). If a frame cannot be formed, the tributary loads are used and a warning is shown. Seismic constants (IS 1893:2016 equivalent static) are written from memory and must be checked against the printed code; wind uses a user-entered net pressure.

### 5.3 Foundation design (`foundation/foundationDesignService.ts`)

Systems: isolated (flat, sloped, stepped), combined, continuous strip, strap, raft, pile, custom polygon. **Automatic selection** (the default): design all columns as isolated footings; if any fails the SBC, use a raft; if footings overlap in pairs and coverage is acceptable use combined, otherwise raft; if coverage exceeds the ratio use a raft. (Strip, strap, pile and custom are manual choices.)

Typical checks and methods (IS 456 unless stated):

- Soil: net or gross SBC (explicit setting), overburden deducted (not under a basement), service combinations with moments; no-tension check; sliding with `FS = (tan δ · 0.9 N + adhesion · A) / H` (soil interface).
- Footing: flexure at the column face (Cl. 34.2.3.1 style bending method), one-way shear at d, punching at d/2 (Cl. 31.6.3), development length (Cl. 26.2.1), column bearing and dowels (Cl. 34.4), minimum steel, bar override.
- Raft: rigid strip method (never PASS).
- **Pile cap**: bending on the pile reactions beyond the column face, one-way shear at d, punching at d/2, depth iteration. Pile reactions with moments `R = N/n ± Mx·y/Σy² ± My·x/Σx²` over DL + LL and DL + LL ± each lateral case; shears act at the cap base; piles in a single line cannot resist a moment about that line (more piles). Group efficiency (Converse-Labarre `η = 1 − θ[(m−1)n + (n−1)m]/(90 m n)`, `θ = atan(D/s)`), block failure (textbook Terzaghi-Peck, clay only), equivalent-raft settlement, lateral load against the allowable entered by the user, cage axial capacity `0.4 fck Ac + 0.67 fy Asc` and anchorage into the cap.
- Tie beams: tie force as a percentage of the column load, flexure, steel, shear, anchorage.
- Custom footings: polygon properties (area, centroid, inertia), unsymmetrical bending pressure, plan overhang checks.

### 5.4 Basement (`foundation/basementDesignService.ts`)

Earth and water pressure (at-rest or active), wall design per level, base slab with uplift stage, flotation. **Position rule**: footings lie **below** the basement floor. In 3D and the BOQ the footing top is the underside of the basement P.C.C., each footing has its own P.C.C. and pit, and the column / pedestal starts on the base slab (`footingBelowBasement()` in `geometry3d.ts`). A raft is the base slab itself; pile caps keep the older rule.

### 5.5 Levels used by 3D, BOQ and the section drawing

Y = 0 is the **plinth level**. Ground level G.L. is `plinthHeightM` (default 0.45 m, practice value) below it; the founding depth `Dg` is measured from G.L., so the bed level is `-(Dg + plinthHeightM)`. With a basement the plinth height is not applied. The **1st RCC ring beam and raised brick wall** (`foundation/plinthMasonry.ts`, config `buildingConfig.plinthMasonry`, on by default) follow the site sequence footing -> pedestal with earth / sand filling between the pedestals -> 1st RCC ring beam at G.L., spanning pedestal to pedestal -> raised brick wall up to the plinth beam (= the 2nd ring beam, the existing frame beam at level 0). Below the 1st beam there is earth / sand, NOT brickwork. `groundFloorBeamRuns()` gives the runs: one under EVERY ground floor frame beam (pillar to pillar, the same beams and edits as the plinth beams of the 3D view; a deleted plinth beam has no 1st beam; straight beams only), not only under the walls, so the beams form a closed frame meeting every pillar. Each run is cut at the pillar faces (centre distance less half the pillar size at each end), in the BOQ and in 3D: it touches every pillar and never goes inside one. `plinthMasonryLevels()` gives the levels (1st beam top at G.L.; raised wall = plinth height minus plinth beam depth, skipped below 50 mm). One ON / OFF switch in the Structural Config (`plinthMasonry.enabled`) turns the raised wall and the 1st ring beam on or off together (OFF = neither is drawn or counted; turning it ON sets both on). The config also has `wallEnabled` and `firstBeam.enabled` for each part (default on; with the wall off the beam is designed for its own weight only), which the panel resets when the switch is turned on. The wall thickness (115 / 230 / 345 mm) and height (`plinthMasonry.heightMm`, blank = automatic) are Structural Config inputs; an entered height sets the plinth height = wall + plinth beam depth (`plinthHeightForRaisedWall()`, applied to the foundation design so G.L., sand filling, pedestal and 3D agree; not with a basement). `designFirstRingBeam()` designs the beam as a simply supported beam on the longest clear span for its own weight (25 kN/m³ × b × D) and the raised wall on it (19 kN/m³ × wall thickness × wall height), factored 1.5: Mu = wu Leff² / 8 with Leff = clear span + d (IS 456 Cl. 22.2), Vu = wu L / 2. Width = wall thickness (or the entered width); depth starts at span / 20 (Cl. 23.2.1), is rounded up to 25 mm (at least 150 mm) and grows in 25 mm steps until Mu <= Mu,lim = Ru,max b d² (Cl. 38.1). Ast from Annex G-1.1, not less than 0.85 b d / fy (Cl. 26.5.1.1 a); bars 12 / 16 mm; 8 mm stirrups from the shear (Cl. 40.4, tau_c as in the frame beam design of the app, so an approximation of Table 19) or the minimum shear steel (Cl. 26.5.1.6), spacing at most 0.75 d and 300 mm (Cl. 26.5.1.5); cover 30 mm (Table 16). **The beam follows the floors through two terms.** (1) Load from above: the building load (sum of the factored ground column loads) spread as a line load along all beam runs, a share of it carried by the 1st beam: per run `w_above = share × (Pu,a / n_a + Pu,b / n_b) / L_run` (kN/m, already factored, added to 1.5 (self + wall)): each end column's factored load is split over the n beams that meet at that column, so a heavily loaded interior column loads its beams more than a light corner column; every run is designed and the governing run (deepest, then most steel) sets the one section of the frame (`designFirstRingBeam` also accepts the building-average `share × ΣPu / Σ L` when no per-run load is given); `plinthMasonry.firstBeam.loadSharePct`, default 2 %, a practice value and NOT a clause value (a conservative modelling assumption: in a frame the floors above go through the columns). It makes the size grow with the floors (example, 4 pillars 20 × 14 ft apart: 1 floor 230 × 350, 3 floors 230 × 350 with more steel, 6 floors 230 × 425; pillars 30 × 21 ft apart: 500, 500, 525 deep, 10 floors 305 × 600; a smaller 10 × 7 ft plan stays at 200 mm for 1 - 3 floors). When the 750 mm depth limit is reached the automatic width (none entered) grows in 25 mm steps, up to 450 mm, and the depth is searched again; an entered width is never changed. (2) Tie force: T = pct × the larger factored ground column load (`design.loadPath.columns[].factoredKn`, which grows with the floors above; pct = `plinthMasonry.firstBeam.tieForcePct`, default 5 %, a practice value and NOT a clause value, as in the tie beams of the foundation design), tie steel T / (0.87 fy), half added to the bottom steel and half to the top steel; the bar ladder is 2-12 ... 4-25 mm and must fit the width (clear spacing >= max(dia, 25 mm), Cl. 26.3.2) with total steel <= 4 % (Cl. 26.5.1.1 b), otherwise the automatic depth grows in 25 mm steps. With no column load given there is no tie force. A size entered in the config is used as given and checked. The 3D reinforcement view draws its steel from the same design (bottom and top bars along each run, closed stirrups at the designed spacing, inside the 30 mm cover; bar kinds `beam_main`, `beam_stirrup`; shown with the foundation rebar, stirrups thinned in the picture only when there are very many). Checks done: flexure, shear (tau_v <= tau_c,max, Table 20), span / depth <= 20 and bar fit / steel limit. NOT checked: cracking, bearing on the pedestal, torsion, development length, and the loads above the plinth beam (they go through the plinth beam to the columns). The raised wall is a convention, NOT a designed element (no stability check). `computePlinthMasonry()` is the one source for 3D (box kinds `first_beam`, `raised_wall`, layer kinds), the brickwork totals (an extra masonry entry `plinth-brickwork`, so bricks, wastage, mortar, cement, sand and cost include the raised wall) and the BOQ (beam concrete and steel counted with the beams; its shuttering is not counted). Not used with a basement. The ground floor (100 mm: 75 mm plain concrete in the P.C.C. mix with no steel, because it is a slab on grade, + 25 mm cement mortar finish; `FLOOR_CONCRETE_M`, `FLOOR_FINISH_M`, inset 0.115 m from the plan edge, none with a basement) and the D.P.C. (40 mm) thickness and the sand filling are drawing and estimate conventions, not designed elements (status NOT_VERIFIED). The floor is cast between the plinth beams, not over them: `groundFloorBeamAreaM2()` (brickCalculator.ts) takes the ground floor frame beams (same beams, edits and widths as the 3D view) and `beamStripsAreaInRect()` (`foundation/floorBeams.ts`) returns the union of their strips inside the floor, which is taken out of the floor area (a crossing is counted once; a skewed user-drawn beam adds its length × width). The BOQ quantities are `floorAreaM2` (net, after the beams), `floorBeamAreaM2`, `floorConcreteM3`, `floorFinishM3`; the concrete is added to the P.C.C. volume (concrete, cement, sand, jalli, water) and the finish is mortar (dry 1.33 × wet, cement 1440 kg/m³, sand with bulking) under `sourceBreakdown.groundFloor` / `floorFinish`; the budget page lists both as their own places. The **sand filling of the plinth** (between the 1st RCC ring beam at G.L. and the underside of the floor, under the floor) is `plinthFillM3` = the net plan area between the plinth beams (`floorAreaM2`: beams, raised wall and pillars are not filled) × (plinth height - floor thickness 0.10 m), compacted; the loose sand to buy is `plinthFillLooseM3` = compacted × `foundationDetails.plinthFillFactor` (default 1.15, range 1.0 - 2.0, site practice and NOT a code value: IS 1200 measures filling as compacted volume but gives no factor). It is carried in the BOQ sand product (priced there once) and listed in the budget as 'Sand filling of the plinth'; ramming and watering labour is not priced separately. Before this, the volume used the gross plan `L × B` (beams and walls counted as sand) and the budget assumed a fixed 1.15. `pedestalLevels()` gives the pedestal bottom and top and is shared by 3D, the BBS and the BOQ.

### 5.6 Bar bending schedule (`foundation/bbs.ts`)

Footing mesh bars, bent ends only where the straight development length is missing, dowels (`embed + foot + projection`, projection = compression lap `max(Ld,c, 24 φ)`), pedestal vertical bars (the column bars, clear pedestal height) and ties (`floor(H / s) + 1`, the column tie spacing and cut length), basement wall and slab bars, stock-length lapping with `splitRun`. Unit weight `φ²/162`. Bend deductions, end legs and stock length are editable conventions (to be confirmed against IS 2502 / SP 34). Not scheduled: pile cages, pile cap bars of some types.

### 5.7 Concrete mixing (`concreteMix.ts`)

- **By volume** (nominal mixes, default for M15 and M20): proportions from IS 456 Table 9 (M5 1:5:10, M7.5 1:4:8, M10 1:3:6, M15 1:2:4, M20 1:1.5:3; *written from memory, check against the printed code*), dry volume 1.54 m³ per m³ of wet concrete (mortar 1.33), cement 1440 kg/m³ (a 50 kg bag is 34.7 L, about 1.22 cft), water per 50 kg bag from Table 9.
  Example, M20: cement = 1.54 / 5.5 × 1440 = 403.2 kg (8.06 bags), sand 14.8 cft, jalli 29.7 cft per m³.
- **By weight** (design mix, default for M25 and above): `CONCRETE_MIX_DATABASE` per grade.
- P.C.C.: `pccMix()`, default M7.5 (1:4:8: 170.6 kg cement per m³).
- Sand bulking (`sandBulkingPercent`, default 0) scales the sand of volume-batched concrete, P.C.C. and mortar, not the plinth filling.

### 5.8 Plaster (`brickCalculator.ts`)

`resolvePlasterConfig(model, floor)` is the single source for the estimate **and** the 3D view. The Plaster Finish switch of the 2D editor (`model.plaster.enabled`, plus the floor's own switch) decides whether there is plaster at all; `buildingConfig.plasterSpec` gives the thickness and mix of each surface (defaults: inside 12 mm 1:6, outside 15 mm 1:4, RCC faces 6 mm 1:4, ceiling 6 mm 1:3 with its own on / off). Modes: `standard` (default when a building config exists), `editor` (the 2D editor's per-floor and per-wall settings), `none`. Area = net area × thickness × dry factor 1.33 × the cement or sand fraction; water = cement × 0.55; a ceiling surface equals the plan area of each floor.

### 5.9 BOQ and budget

`calculateBuildingBOQ()` returns eight products (cement, sand, coarse aggregate, TMT steel, binding wire, bricks, concrete, mortar) with a source breakdown, floor schedules, categories, the financial summary (wastage allowance, overheads, contingency, GST) and `assumptions[]`. Steel of columns, beams and slabs carries the cutting loss (default 3%, practice value); binding wire is `bindingWireKgPerTonne` (default 11). The plinth sand filling (× 1.15) is part of the sand product; shuttering cost is inside the project estimate.

`buildMaterialBudget()` (`materialBudget.ts`) turns the BOQ into the budget page: for each of cement, steel, sand, jalli, water, binding wire, cover blocks and bricks a quantity, rate, cost and the quantity per place (P.C.C., footings, columns, beams, slabs, walls, plaster, plinth filling); a table of each place's mix; shuttering (areas from the member designs, plywood 8 × 4 ft sheets for one floor set × 1.1, props 1 per m² of slab soffit: practice); the assumptions. Water and cover blocks have no default rate and are listed unpriced until a rate is entered. Cover blocks use practice spacings (footings 4/m², slabs 1/m², beams 2/m, columns 4/m height); IS 456 Cl. 26.4 fixes only the cover thickness.

---

## 6. 3D rendering

### 6.1 Coordinate frame

Scene X = plan x, scene Z = −plan y, Y up. The estimator scene is centred on the building (`<group position={[centerX, 0, centerZ]}>`). Foundation geometry is generated by `buildFoundation3DModel()` as `BoxSpec[]` (kinds: pcc, footing, raft, pedestal, pile_cap, pile, wall, base_slab, fill, dpc, floor, floor_finish; shapes: box, cylinder, frustum, prism) and `BarSpec[]` (kinds: mesh, dowel, pedestal_bar, tie, wall bars, slab). Layer kinds (`fill`, `dpc`, `floor`, `floor_finish`) are excluded from the no-overlap rule. `FoundationBasement3D.tsx` renders them with instanced bars for speed.

### 6.2 Viewer (`VisualEstimator3D.tsx`, about 3,700 lines)

Per floor it draws walls (instanced bricks through `SharedBrickWall`), columns (`ColumnSolid` for shaped columns), beams (`BeamSolid`), slabs, staircase, rebar cages, plaster skins, labels. Render modes: Concrete, Combined X-ray, Reinforcement, Wireframe. Scene Elements toggles control visibility. Views are camera presets (Iso, Front, Back, Left, Right, Top). Info panels are absolutely positioned inside the canvas container and scroll there.

### 6.3 Plaster rendering rules (important when touching this code)

- One colour (`PLASTER_COLOR`), one material setting and one plane for all plaster: wall skins, column slabs, beam sides, ceiling.
- The wall skin runs from the set-back brick face (`BRICK_RECESS_M` = 16 mm) to the plane `wall face + RCC plaster thickness`; its 3D thickness is therefore about 22 mm while the estimate uses the configured thickness.
- Column plaster is four slabs that overlap at the corners and sink 2 mm into the column; it covers the beam joint zone and stops 4 mm below the column top.
- Pieces overlap by 3 mm and are drawn last (`renderOrder` 5) with `depthWrite={false}`, which removes z-fighting between coplanar pieces. A faint (4-6% brighter) one-pixel line can still appear at some joints at close zoom because internal faces of overlapping pieces are shaded.
- Exterior frame beams are shifted laterally so their outer face lies on the outer face of the end columns (otherwise they sit on the column centre line, 38 to 114 mm inside).
- Brick depth layers are fitted inside the wall thickness; the last layer is flush with the face and the mortar core is set back.

### 6.4 Home page scene (`components/home/BuildingAssembly3D.tsx`)

A small two-storey frame (3 × 2 bays) built from boxes. Parts are grouped in six stages; `useFrame` scales each part up in time (`STAGE_SECONDS` 1.6, hold 2.4) and loops; walls and frame blend to the plaster colour in the last stage. Orbit controls without zoom (so the page scrolls); purely illustrative, it does not read the user's data.

---

## 7. The 2D editor (`BuildingEditor.tsx`, about 10,600 lines)

- State: `useUndoableState` (`hooks/useUndoableState.ts`, `lib/editHistory.ts`): settle-based history with derived-update absorption and a mount window, so automatic regeneration does not pollute undo.
- Tools: draw wall, door, window, pillar, ring beam, full ring beam, frame beams (select, draw, edit, split, merge, delete, lock, duplicate, copy / paste properties), floor and roof slab, foundation, delete. Touch pointer events are supported.
- Modes: floor, foundation, plaster.
- **Auto Perimeter**: an effect regenerates the four outer walls (`<floor.id>-front|right|back|left`) when length, width, unit or thickness change and on mount, skipping ids in `removedAutoWalls`. Three code sites build automatic walls (the effect, the size-change handler, the floors sync); all three filter by `removedAutoWalls`. "Auto Perimeter", "Reset Outer Perimeter" and "Clean Graph" clear the list.
- Bulk operations and clipboard: `lib/editorBulkOps.ts`.
- The model is mirrored into the context in an effect; "Generate 3D Preview" and the tab switch both rely on that mirror.

---

## 8. Persistence and API

- `lib/projectStorage.ts`: `saveProjectToDatabase()` POSTs to `/api/projects` and always keeps a LocalStorage copy under `brick_factory_saved_projects_v1`; list and load fall back to LocalStorage when the API fails (`isLocalOnly`).
- `/api/projects` (GET list, POST save) and `/api/projects/[id]` (GET, DELETE) use Prisma (`lib/prisma.ts`, `DATABASE_URL`). `modelData` stores the whole `BuildingModel`; projects saved before a field existed load with defaults (`resolveFoundationDetails`, `resolveBasementConfig`, optional fields).
- No authentication: `userId` is optional and unused.

---

## 9. Configuration and environment

| Variable | Used by |
|---|---|
| `DATABASE_URL` | Prisma (PostgreSQL) |
| `SMTP_HOST`, `SMTP_USER`, `SMTP_PASSWORD` | Listed in `.env.example` for the old bulk-order mail; the `api/bulk-orders` route folder is empty now |

Files: `.env`, `.env.local`, `.env.example` (do not commit secrets), `next.config.ts`, `tsconfig.json` (path alias `@/` to `src/`), `vitest.config.mts`, `.vercel/project.json` (project id `prj_BRoalcotHte4gkL5fxOQmYpqTAM3`, name `build-one-sabi`).

---

## 10. Testing

`npm test` runs vitest (about 994 tests, 44 files, about 3 s). Conventions:

- Hand derivations are written in the test body (for example the mix quantities, plinth levels, pedestal bars, shuttering sheets).
- Scenario tests run `calculateProject()` end to end (`foundation/scenarios.test.ts`: G+0 to G+3, SBC, grades, layouts, basements, a 144-case matrix of invariants such as no overlapping solids).
- UI pieces are tested with `renderToStaticMarkup` (`FoundationReport.test.tsx`, `FoundationSection.test.tsx`).
- Browser checks (not in the repository): headless Chromium scripts drove the real pages for each change; a test that changes visible 3D output should be backed by a screenshot.

Quality commands: `node node_modules/typescript/bin/tsc --noEmit -p .` (type check), `npx eslint <file>` (lint). Pre-existing lint baselines: BuildingEditor 102, VisualEstimator3D about 71, brickCalculator about 17 problems; new code should not raise them.

---

## 11. Build, run and deploy

```
npm install          # runs prisma generate (npm may block install scripts: run `npx prisma generate` if the client is missing)
npm run dev          # http://localhost:3000
npm test
npm run build        # production build
```

- **Never run `next build` while `next dev` is running**: it corrupts `.next` and the dev server shows a blank page. Stop the server, delete `.next`, restart.
- Deployment: pushing to `main` on GitHub deploys to Vercel (project `build-one-sabi`, production alias https://build-one-sabi.vercel.app). `vercel ls build-one-sabi` shows the deployments.
- Knowledge graph: `graphify query "<question>"`, `graphify explain "<concept>"`, `graphify path "<A>" "<B>"`; run `graphify update .` after code changes. `graphify-out/` is committed except `cache/hook_sessions` and `cache/last_query_stamp`.

---

## 12. Code map (where things live)

| Need | Look at |
|---|---|
| Project pipeline, BOQ, masonry, plaster | `src/lib/brickCalculator.ts` (7,200 lines) |
| Columns, beams, slabs, loads | `src/lib/structuralCalculationService.ts` |
| Foundation design | `src/lib/foundation/foundationDesignService.ts`, `integration.ts` (orchestration, load path, BBS call) |
| Basement | `src/lib/foundation/basementDesignService.ts` |
| Frame analysis | `src/lib/foundation/frame.ts`, `buildingFrame.ts`, `lateral.ts` |
| Bars and foundation BOQ | `src/lib/foundation/bbs.ts`, `boq.ts` |
| 3D foundation geometry and levels | `src/lib/foundation/geometry3d.ts`, `section.ts` |
| Beam and column editing | `beamEdits.ts`, `beamEditOps.ts`, `columnGeometry.ts`, `columnSegments.ts`, `memberDefaults.ts` |
| Mixing and budget | `concreteMix.ts`, `materialBudget.ts` |
| 2D editor | `components/calculator/BuildingEditor.tsx`, `BeamEditorPanel.tsx` |
| Config UI | `StructuralConfigModal.tsx`, `FoundationBasementPanel.tsx`, `MemberDefaultsSection.tsx` |
| Results | `VisualEstimatorResults.tsx`, `ProductsBudget.tsx`, `FoundationReport.tsx`, `FoundationSection.tsx` |
| 3D | `components/3d/VisualEstimator3D.tsx`, `FoundationBasement3D.tsx`, `SharedBrickWall.tsx`, `ColumnSolid.tsx`, `BeamSolid.tsx` |
| Home | `src/app/page.tsx`, `components/home/BuildingAssembly3D.tsx` |

---

## 13. How to extend

- **A new building-wide input**: add the optional field to `BuildingConfig` (or `StructuralRatesConfig`), read it in the engine with a default, add the control in `StructuralConfigModal.tsx` (Concrete & Steel, Geotechnical or Rates tab), add a test with a hand derivation, and list it in `assumptions` if it is a practice value.
- **A new BOQ product**: add the quantity in `calculateBuildingBOQ()` (product, floor schedule, category), then the row in `buildMaterialBudget()` with its places and basis text; never price it from a made-up default rate.
- **A new foundation check**: add it to the element's `checks` with an honest status (`NOT_VERIFIED` when the data is missing), include it in the overall status rule, and cover PASS, FAIL and NOT_VERIFIED cases.
- **A new 3D layer**: add the kind to `BoxKind` / `BarSpec`, produce it in `geometry3d.ts` from the design (not from the legacy estimate), exclude non-structural layers from the overlap test, and add a colour in `FoundationBasement3D.tsx`.
- **Anything that must survive tab switches or reload**: put it in `BuildingModel`, because `BuildingEditor` is remounted.

---

## 14. Known limits and open items

- Steel and timber member capacity is not verified; shaped columns use an equivalent-area rectangle (warning).
- Pile bending and slenderness are not designed; the pile cage is not in the BBS.
- Per-bar laps for beams and slabs (IS 456 Cl. 26.2.5.1) need continuous bar lengths that the model does not hold: a flat 10% is used.
- The column inspector in 3D still shows the old legacy footing size; the designed footing is in the foundation report.
- Not estimated: doors, windows, flooring, painting, electrical, plumbing; plaster chicken mesh, admixtures, curing water, putty and paint; ceiling area ignores beam bottoms.
- IS 456 Table 9 proportions and water per bag, IS 1893 constants and the BBS conventions were written from memory: verify against the printed codes before relying on the numbers.
- Estimates are for planning and budgeting; a licensed structural engineer must check and sign the design before construction.
- The old shop pages, the `Hero3DScene` brick-pile scene and the shop Prisma models remain but are unused.
- A faint plaster hairline at some joints at close zoom (section 6.3).

---

## 15. Glossary

| Term | Meaning |
|---|---|
| P.C.C. | Plain cement concrete, the lean base under footings |
| G.L. | Ground level |
| Plinth level | Top of the flooring at the ground floor, Y = 0 in the scene |
| D.P.C. | Damp-proof course on the plinth |
| Jalli | Coarse aggregate |
| SBC | Allowable soil bearing capacity |
| BBS | Bar bending schedule |
| BOQ | Bill of quantities |
| Pedestal | The column below the plinth, from the footing (or base slab) to the flooring |
| Nominal mix | Mix by volume proportions (IS 456 Table 9) |
| Design mix | Mix by weight from a mix design (IS 456, above M20) |
