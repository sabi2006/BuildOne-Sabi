# Graph Report - brick-factory  (2026-12-02)

## Corpus Check
- 167 files · ~384,634 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 5 file(s) not represented in the graph (top: (none) 2, .prisma 1, .ico 1)

## Summary
- 1783 nodes · 4263 edges · 95 communities (90 shown, 5 thin omitted)
- Extraction: 92% EXTRACTED · 8% INFERRED · 0% AMBIGUOUS · INFERRED: 329 edges (avg confidence: 0.95)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `65c10e79`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- memberDefaults.ts
- integration.ts
- basementDesignService.ts
- 2. Phase-by-Phase Completion Breakdown
- Full Building Construction Calculation & Structural Engineering Manual
- structuralCalculationService.ts
- PHASE 5 – COMPLETE BEAM DEPENDENCY SYSTEM COMPLETION REPORT
- brickCalculator.ts
- beamEdits.ts
- Pillar
- package.json
- TypeScript Configuration
- types.ts
- Brick Factory – Complete Project Documentation & Technical Architecture
- Final Post-Implementation Validation – Brick Factory
- buildingFrame.ts
- Call method
- RCC Ring Beam Regression Test Report
- 4. Complete Civil Engineering Mathematical Formulas
- bbs.ts
- NeatPdfDoc
- brickCalculator.test.ts
- PREREQUISITES
- spec-judge.md
- VisualEstimator3D.tsx
- NPM Build & Dev Scripts
- CalculatorContext.tsx
- spec-requirements.md
- Tech Stack
- PROCESS
- spec-test.md
- BuildingModel
- spec-system-prompt-loader.md
- [id]/route.ts
- spec-impl.md
- PostCSS & Tailwind Setup
- README.md
- AGENTS.md
- CLAUDE.md
- 4. Deep Audit of the 16 Pre-existing Legacy Test Failures
- migration.sql
- foundationLayers.ts
- NeatPdfDoc
- calculateBuildingStructuralSummary
- designIsolatedFooting
- BRICK FACTORY — FINAL AUDIT REPORT: INDEPENDENT VERIFICATION & DISCREPANCY RECONCILIATION
- BuildingAssembly3D.tsx
- Final Graph Report — Brick Factory Architecture
- 3. Comprehensive Module Breakdown
- 9. Step-by-Step Installation & Run Guide
- Graphify Automation & Developer Guide — Brick Factory
- BeamSolid.tsx
- 8. REST API Specifications
- 7. Phase 3: Final Implementation Plan & Test Checklist
- geometry3d.ts
- BuildingConfig
- 4.1 Brick Masonry & Mortar Formulas
- 4.4 Steel Reinforcement Formulas & Physical Derivation
- 4.5 Tributary Area & Column Load Distribution
- 4.3 RCC Concrete Volumetric Formulas & Aggregates
- footingBarOverride.test.ts
- EditHistory
- SLAB DEPENDENCY ANALYSIS
- lateralFoundation.test.ts
- Phase 4 – Beam Dependency Analysis (Architecture Audit)
- calculateBuildingStructuralSummary
- Graphify Setup Status — Brick Factory
- projectStorage.ts
- columnAppearance.ts
- beamEdits.test.ts
- foundationDesignService.ts
- react
- FoundationConfig
- 3. Subsystem Architectural Relationships
- FoundationSection.test.tsx
- BuildingEditor.tsx
- StructurePreview3D.tsx
- calculateFoundationEstimate
- Foundation Implementation Report
- DEFAULT_BUILDING_CONFIG
- 2. Implemented Capabilities & File Changes
- frameIntegration.test.ts
- 3. Core Dependency Rules & Verification
- integration.test.ts
- lucide-react
- Foundation & Footing Dependency Analysis
- concreteMix.ts
- 2. Milestone-by-Milestone Architectural Changes
- StructuralConfigModal.tsx
- calculateProject
- 3. Verification of Requirements
- 4. Test Evidence & Verification Results
- SLAB IMPLEMENTATION REPORT
- detectPillarToPillarBeams
- Pillar

## God Nodes (most connected - your core abstractions)
1. `calculateProject()` - 78 edges
2. `BuildingEditor()` - 67 edges
3. `calculateBuildingStructuralSummary()` - 58 edges
4. `VisualEstimator3D()` - 43 edges
5. `Pillar` - 41 edges
6. `toMeters()` - 40 edges
7. `react` - 37 edges
8. `BuildingConfig` - 30 edges
9. `useCalculator()` - 30 edges
10. `detectPillarToPillarBeams()` - 28 edges

## Surprising Connections (you probably didn't know these)
- `6. Verification Summary Table` --references--> `BuildingEditor()`  [INFERRED]
  PILLAR_DEPENDENCY_ANALYSIS.md → src/components/calculator/BuildingEditor.tsx
- `Contract 1: `Pillar` Type Definition Enhancement` --references--> `Pillar`  [INFERRED]
  PILLAR_DEPENDENCY_ANALYSIS.md → src/lib/brickCalculator.ts
- `File 1: `src/lib/brickCalculator.ts`` --references--> `Pillar`  [INFERRED]
  PILLAR_DEPENDENCY_ANALYSIS.md → src/lib/brickCalculator.ts
- `2. Update and Deletion` --references--> `detectPillarToPillarBeams()`  [INFERRED]
  BEAM_DEPENDENCY_ANALYSIS.md → src/lib/brickCalculator.ts
- `Bug 6: Inconsistent Pillar Coordinates in 3D Beam Detection (`floorPillars` vs. `effectivePillars`)` --references--> `detectPillarToPillarBeams()`  [INFERRED]
  BEAM_DEPENDENCY_ANALYSIS.md → src/lib/brickCalculator.ts

## Import Cycles
- 3-file cycle: `src/lib/foundation/rcDesign.ts -> src/lib/structuralCalculationService.ts -> src/lib/rebarChecks.ts -> src/lib/foundation/rcDesign.ts`

## Communities (95 total, 5 thin omitted)

### Community 0 - "memberDefaults.ts"
Cohesion: 0.19
Nodes (16): cache, clean(), MemberDefaultsSection(), Num(), Props, CommonPillarConfig, ColumnFinish, ColumnTexture (+8 more)

### Community 1 - "integration.ts"
Cohesion: 0.15
Nodes (23): BasementDesignResult, BBSResult, BBSRow, BuildingFrameResult, FoundationColumnInput, FoundationDesignResult, FoundationSystem, Geometry3DArgs (+15 more)

### Community 2 - "basementDesignService.ts"
Cohesion: 0.09
Nodes (41): StructuralGridOptions, analyseWallPanel(), barsWithCrackControl(), BasementDesignInput, BasementDesignOptions, BasementElementResult, BasementRebarLayer, BasementStabilityResult (+33 more)

### Community 3 - "2. Phase-by-Phase Completion Breakdown"
Cohesion: 0.17
Nodes (11): 1. Executive Summary, 3. Comprehensive Automated Test Matrix, 4.1 Verified in Source & Headless Automated Tests, 4.2 Explicit Limitations / Tests Not Performed in Interactive Browser Window, 4. Browser UI & Visual Verification Review, 5.1 Architecture & Analysis Documents, 5.2 Automated Test Scripts Created, 5.3 Modified Core Source Files (+3 more)

### Community 4 - "Full Building Construction Calculation & Structural Engineering Manual"
Cohesion: 0.05
Nodes (41): 13.1 Dead Load Intensities (IS 875 Part 1), 13.2 Imposed Live Loads (IS 875 Part 2), 13.3 Multi-Storey Accumulation, 1.1 Physical Solid Clay Brick, 1.2 The Mortar Joint Cushion, 1.3 Nominal Brick Unit Dimensions, 1.4 Bricks Per Cubic Meter, 1. Executive Summary & System Architecture (+33 more)

### Community 5 - "structuralCalculationService.ts"
Cohesion: 0.13
Nodes (15): RCCRingBeamConfig, RebarCheck, BeamDesignInputs, ColumnLoadBreakdown, ColumnRole, ColumnStructuralCalculation, FloorBeamStructuralCalculation, FloorSlabStructuralCalculation (+7 more)

### Community 6 - "PHASE 5 – COMPLETE BEAM DEPENDENCY SYSTEM COMPLETION REPORT"
Cohesion: 0.33
Nodes (5): 1. Executive Summary, 3. Verification Test Results (Stage B5), 4. Structural Engineering Disclaimer, 5. Phase B Sign-Off, PHASE 5 – COMPLETE BEAM DEPENDENCY SYSTEM COMPLETION REPORT

### Community 7 - "brickCalculator.ts"
Cohesion: 0.06
Nodes (36): ApplyPillarConfigOptions, ApplyPillarConfigResult, BeamColumnJointValidation, BrickSizeConfig, calculatePlasterSurfaceMaterials(), CategoryCostItem, CommonFootingSize, DEFAULT_PLASTER_CONFIG (+28 more)

### Community 8 - "beamEdits.ts"
Cohesion: 0.13
Nodes (19): APPLIED, applyBeamEdits(), BeamDims, BeamEndCondition, BeamExtraBars, BeamFinish, BeamMaterial, beamPlanLengthM() (+11 more)

### Community 9 - "Pillar"
Cohesion: 0.27
Nodes (14): 11. Recommended Fix Plan, 2.1 `BuildingModel`, 2.2 `Floor`, 2.3 `Wall`, 2.4 `Opening`, 2.8 `StructuralBay` / Slab, 2. Structural Domain Entities, 8.6 Non-Relational Schema Boundary (JSON Serialization) (+6 more)

### Community 10 - "package.json"
Cohesion: 0.06
Nodes (43): eslintConfig, dependencies, clsx@^2.1.1, lenis@^1.1.20, lucide-react@^1.31.0, next@16.3.1, nodemailer@^9.0.5, react@19.2.8 (+35 more)

### Community 11 - "TypeScript Configuration"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 12 - "types.ts"
Cohesion: 0.07
Nodes (19): col, col, flat, FoundationDesignParams, AdjacentCondition, BasementDrainage, BasementFloorSlabType, BasementWallType (+11 more)

### Community 13 - "Brick Factory – Complete Project Documentation & Technical Architecture"
Cohesion: 0.18
Nodes (10): 10. Engineering Safety & Code Compliance Disclaimer, 1. Executive Summary & Core Value Proposition, 2. High-Level System Architecture, 5. Complete Technology Stack, 6. Complete Repository Directory & File Structure, 7. Database Schema & Prisma Data Models, Brick Factory – Complete Project Documentation & Technical Architecture, Table of Contents (+2 more)

### Community 14 - "Final Post-Implementation Validation – Brick Factory"
Cohesion: 0.14
Nodes (13): 1. Executive Summary, 3. Complete Test Suites Execution, 4. Git Diff Audit, 5.1 Save / Load & Serialization, 5.2 Floor Switching & Active State, 5.3 Pillar Overrides & Continuous Shafts, 5.4 Beams, Slabs, and Foundations, 5. End-to-End Architectural Capability Verification (+5 more)

### Community 15 - "buildingFrame.ts"
Cohesion: 0.06
Nodes (62): analyseBuildingFrame(), bayEdgeLoad(), BuildingFrameBay, BuildingFrameBeam, BuildingFrameColumn, BuildingFrameInput, BuildingFrameLateral, BuildingFrameLateralResult (+54 more)

### Community 16 - "Call method"
Cohesion: 0.07
Nodes (27): 0.Initialize, 1. Requirement Gathering, 2. Create Feature Design Document, 3. Create Task List, Call method, Create New Design - spec-design, Create New Tasks - spec-tasks, Create Requirements - spec-requirements (+19 more)

### Community 17 - "RCC Ring Beam Regression Test Report"
Cohesion: 0.15
Nodes (12): 1. Executive Summary, 1. Single Beam Rendering & Elimination of "Double Bubble", 2. Test Scenarios and Results, 3. Detailed Verification of Requirements, 3. Pillar-Size-Dependent Beam Width Consistency, 4. Methodological Note on Visual 3D Inspection, 4. Slab Alignment & Elevation Continuity, 5. TypeScript Static Verification (+4 more)

### Community 18 - "4. Complete Civil Engineering Mathematical Formulas"
Cohesion: 0.17
Nodes (12): 4.2 Plastering Formulas (IS 1200 Part XII), 4.6 Dynamic Column Section & Axial Strength (IS 456 Cl. 39.3), 4.7 Foundation Excavation, PCC Base & Footing Pad Sizing, 4.8 Labor Productivity & Rate Takeoff, 4.9 Bill of Quantities (BOQ) & Financial Cost Structure, 4. Complete Civil Engineering Mathematical Formulas, A. Concentric Isolated Footing Sizing, A. Opening Deduction Rules (IS 1200 Part XII Clause 4.1) (+4 more)

### Community 19 - "bbs.ts"
Cohesion: 0.13
Nodes (18): ALLOWED_BAR_DIAMETERS_MM, BarShape, BBSOptions, buildBasementBBS(), buildBBS(), buildFoundationBBS(), lapLengthCompressionMm(), lapLengthTensionMm() (+10 more)

### Community 20 - "NeatPdfDoc"
Cohesion: 0.21
Nodes (5): 7.1 Unclassified Files (4 Files Not Represented in AST Graph), 7.2 Thin Graph Communities (<3 Nodes / Isolated Modules), 7. Graph Topology Audit: Unclassified Files & Thin Communities, GET(), NeatPdfDoc

### Community 21 - "brickCalculator.test.ts"
Cohesion: 0.18
Nodes (23): 3. Relevant Files and Functions, Phase C: Slab Dependency System (C1 – C4), Step 8: Material Quantities and Total Cost Update, 3.1 Duplicate Slab Calculation on Topmost Floor (CONFIRMED & RESOLVED), 1. `src/lib/brickCalculator.ts`, applyPillarConfigToAll(), buildFrameGeometryForDesign(), calculateFloorRccEstimate() (+15 more)

### Community 22 - "PREREQUISITES"
Cohesion: 0.15
Nodes (12): Business Process Diagram Example (Best Practice), Create New Design Input, Create New Design (task_type: "create"), Data Flow Diagram Example, Design Document Structure, **Important Constraints**, INPUT, PREREQUISITES (+4 more)

### Community 23 - "spec-judge.md"
Cohesion: 0.15
Nodes (12): Design Document, Evaluation Criteria, Evaluation Process, General Evaluation Criteria, **Important Constraints**, INPUT, OUTPUT, PREREQUISITES (+4 more)

### Community 24 - "VisualEstimator3D.tsx"
Cohesion: 0.07
Nodes (42): 8.5 Unverified Two-Way vs. One-Way Slab Moment Design, BeamGeometry(), getColumnTexture(), SharedBrickWall(), CameraController(), CustomWallMeshWrapper(), getColumnExposedFaces(), MaterialRefresher() (+34 more)

### Community 25 - "NPM Build & Dev Scripts"
Cohesion: 0.17
Nodes (12): scripts, build, dev, graph:report, graph:status, graph:update, graph:watch, lint (+4 more)

### Community 26 - "CalculatorContext.tsx"
Cohesion: 0.16
Nodes (24): lucide-react, CalculatorContext, CalculatorProvider(), createDefaultWall(), defaultBrick, defaultSettings, DifficultyLevel, TabMode (+16 more)

### Community 27 - "spec-requirements.md"
Cohesion: 0.20
Nodes (9): Create New Requirements (task_type: "create"), Create Requirements Input, EARS Format Rules, **Important Constraints**, INPUT, PREREQUISITES, PROCESS, Refine/Update Existing Requirements (task_type: "update") (+1 more)

### Community 28 - "Tech Stack"
Cohesion: 0.20
Nodes (9): 3D Rendering & Visualization, Brick Factory Project Overview, Core Frameworks, Database & Backend, Description, Key Features, Styling & UI, Tech Stack (+1 more)

### Community 29 - "PROCESS"
Cohesion: 0.22
Nodes (8): Create New Tasks (task_type: "create"), Create Tasks Input, **Important Constraints**, INPUT, PROCESS, Refine/Update Existing Tasks (task_type: "update"), Refine/Update Tasks Input, Tasks Dependency Diagram

### Community 30 - "spec-test.md"
Cohesion: 0.29
Nodes (6): **Important Constraints**, INPUT, OUTPUT, PREREQUISITES, PROCESS, Test Document Format

### Community 31 - "BuildingModel"
Cohesion: 0.19
Nodes (21): 3.1 `MaterialEstimate` (Actual: `CalculationResult` & `RCCProjectEstimate`), 3.3 `Brick`, 3.4 `Mortar`, 3.5 `Cement`, 3.6 `Sand` / Fine Aggregate, 3.7 `Concrete`, 3. Material Calculations Domain Entities (Composite & Mapped), 4.2 `SavedProject` (Non-Relational Document Persistence Link) (+13 more)

### Community 32 - "spec-system-prompt-loader.md"
Cohesion: 0.40
Nodes (4): CONSTRAINTS, INPUT, OUTPUT, PROCESS

### Community 33 - "[id]/route.ts"
Cohesion: 0.20
Nodes (5): @prisma/client@^5.22.0, @prisma/client, Params, globalForPrisma, prisma

### Community 34 - "spec-impl.md"
Cohesion: 0.50
Nodes (3): **Important Constraints**, INPUT, PROCESS

### Community 36 - "README.md"
Cohesion: 0.50
Nodes (3): Deploy on Vercel, Getting Started, Learn More

### Community 39 - "4. Deep Audit of the 16 Pre-existing Legacy Test Failures"
Cohesion: 0.06
Nodes (30): 1. Executive Summary & Verification Status, 2.1 Why Direct Execution of `brickCalculator.test.ts` Exited with Code 1, 2.2 Inspection of `scratch/run_brick_tests.js`, 2. Test Execution Harness & Exit Code Inspection, 3. Comprehensive Test Suite Execution Matrix, 4. Deep Audit of the 16 Pre-existing Legacy Test Failures, 5. Phase 5 Stage 1 Core Verification Results, 6. Verification Sign-Off & Next Steps (+22 more)

### Community 40 - "migration.sql"
Cohesion: 0.28
Nodes (14): "Cart", Cart_userId_key, "CartItem", "Category", Category_name_key, "Order", "OrderItem", "Product" (+6 more)

### Community 41 - "foundationLayers.ts"
Cohesion: 0.36
Nodes (8): areaAt(), foundationLayerTotals(), PitGeometry, PitLayerQuantities, pitLayerQuantities(), slicedVolume(), SoilStratum, pit

### Community 42 - "NeatPdfDoc"
Cohesion: 0.12
Nodes (15): 1. Methodological Source of Truth & Verification Standards, 4.10 `Review`, 4.1 `User`, 4.3 `Product`, 4.4 `Category`, 4.5 `ProductImage`, 4.6 `Cart`, 4.7 `CartItem` (+7 more)

### Community 43 - "calculateBuildingStructuralSummary"
Cohesion: 0.21
Nodes (11): 1. `src/lib/structuralCalculationService.ts`, 2. File-by-File Changes, 2. `src/components/calculator/CalculatorContext.tsx`, 3. `src/lib/brickCalculator.ts`, 4. `src/components/calculator/BuildingEditor.tsx`, beamHasSizeEdit(), cfg, summary() (+3 more)

### Community 44 - "designIsolatedFooting"
Cohesion: 0.23
Nodes (33): availablePressure(), baseElement(), ceilTo(), commonChecks(), criticalPerimeter(), designCombinedFooting(), designContinuousFooting(), designCustomFooting() (+25 more)

### Community 45 - "BRICK FACTORY — FINAL AUDIT REPORT: INDEPENDENT VERIFICATION & DISCREPANCY RECONCILIATION"
Cohesion: 0.08
Nodes (24): 1. Executive Summary, 2. Test Execution & Deduplication Audit, 3. Footing Engineering Calculation: First-Principles Trace & Derivation, 4. In-Depth Justification of the Two Remaining Legacy Failures, 5. Browser Automation Status & Manual QA Verification Checklist, 6. Defensible Completion Assessment, A. Execution Results Table (All 7 Active Suites + Legacy Suite), B. Detailed Analysis of Test Duplication (+16 more)

### Community 46 - "BuildingAssembly3D.tsx"
Cohesion: 0.16
Nodes (15): BuildingAssembly3D, fadeUp, FEATURES, Home(), MATERIALS, STEPS, Building(), BuildingAssembly3D() (+7 more)

### Community 47 - "Final Graph Report — Brick Factory Architecture"
Cohesion: 0.18
Nodes (10): 1. Corpus & Extraction Metrics, 2. Comparison: Previous vs. New Graphify Metrics, 3. God Nodes Analysis (Core Structural Hubs), 4. Component & Module Connectivity Audit, 6. Stale Relationships & Resolved Architectural Bottlenecks, 7. Remaining Dependency Risks & Recommendations, A. Graph Connectivity Breakdown, B. Orphan Node Analysis (+2 more)

### Community 48 - "3. Comprehensive Module Breakdown"
Cohesion: 0.25
Nodes (8): 3. Comprehensive Module Breakdown, Module 1: 2D Interactive CAD Architectural Canvas, Module 2: Real-Time 3D WebGL Visualization Engine, Module 3: Civil Engineering Quantity Calculation Engine, Module 4: IS 456 & IS 875 Structural Engineering Engine, Module 5: Geotechnical & Foundation Sizing Engine, Module 6: Cloud Persistence & History Management, Module 7: E-Commerce, Product Catalog & B2B Inquiry

### Community 49 - "9. Step-by-Step Installation & Run Guide"
Cohesion: 0.25
Nodes (8): 9. Step-by-Step Installation & Run Guide, Prerequisites, Step 1: Clone or Navigate to Directory, Step 2: Install Node Dependencies, Step 3: Configure Environment Variables, Step 4: Synchronize Database Schema, Step 5: Start Local Development Server, Step 6: Verify TypeScript & Build

### Community 50 - "Graphify Automation & Developer Guide — Brick Factory"
Cohesion: 0.13
Nodes (14): 1. Graph Desync or Missing Deleted Symbols, 1. Overview, 2. Configured NPM Scripts, 2. Large TSX File Parser Warnings, 3. Permission Denied on `.git/hooks`, 3. Supported Graphify CLI Commands, 4. Practical Workflows for Developers, 5. Troubleshooting & Maintenance (+6 more)

### Community 51 - "BeamSolid.tsx"
Cohesion: 0.33
Nodes (6): BeamGeometrySpec, buildBeamGeometry(), meshVolume(), dims, BeamSection, beamSectionOutline()

### Community 52 - "8. REST API Specifications"
Cohesion: 0.33
Nodes (6): 1. `GET /api/projects`, 2. `POST /api/projects`, 3. `GET /api/projects/[id]`, 4. `DELETE /api/projects/[id]`, 5. `POST /api/bulk-orders`, 8. REST API Specifications

### Community 53 - "7. Phase 3: Final Implementation Plan & Test Checklist"
Cohesion: 0.10
Nodes (20): 7.1 Cross-Impact Analysis: Interoperability with Recent RCC Ring Beam Fixes, 7.2 Architectural Strategy & Data Model Contracts, 7.3 Detailed Solution Design for Each Confirmed Issue, 7.4 File-by-File Implementation Plan, 7.5 Safe Phased Implementation Sequence, 7. Phase 3: Final Implementation Plan & Test Checklist, Contract 1: `Pillar` Type Definition Enhancement, Contract 2: Rule of Precedence & State Transition Machine (+12 more)

### Community 54 - "geometry3d.ts"
Cohesion: 0.06
Nodes (39): BAR_COLOR, FoundationBasement3D(), FrustumGeometry(), InstancedBars(), KIND_COLOR, PrismGeometry(), Props, buildFoundationBasementQuantities() (+31 more)

### Community 55 - "BuildingConfig"
Cohesion: 0.23
Nodes (12): CONCRETE_GRADES, FoundationBasementPanel(), num(), NumField(), Props, Section(), SelectField(), STEEL_GRADES (+4 more)

### Community 56 - "4.1 Brick Masonry & Mortar Formulas"
Cohesion: 0.50
Nodes (4): 4.1 Brick Masonry & Mortar Formulas, A. Nominal Brick Dimensions (Accounting for 10 mm Mortar Bed), B. Net Masonry Wall Volume & Brick Count, C. Mortar Volume, Cement Bags & Sand

### Community 57 - "4.4 Steel Reinforcement Formulas & Physical Derivation"
Cohesion: 0.50
Nodes (4): 4.4 Steel Reinforcement Formulas & Physical Derivation, A. Standard Unit Weight Formula, B. Quick Unit Weight Reference Table, C. Cutting Length & Stirrup Formulas

### Community 58 - "4.5 Tributary Area & Column Load Distribution"
Cohesion: 0.50
Nodes (4): 4.5 Tributary Area & Column Load Distribution, A. Floor & Roof Load Intensity, B. Wall Masonry Line Load, C. Accumulated Column Service Load ($P$)

### Community 59 - "4.3 RCC Concrete Volumetric Formulas & Aggregates"
Cohesion: 0.67
Nodes (3): 4.3 RCC Concrete Volumetric Formulas & Aggregates, A. Dry Volume Conversion Factor, B. Mix Proportions & Material Breakdown

### Community 61 - "EditHistory"
Cohesion: 0.15
Nodes (3): DERIVED_UPDATE_WINDOW_MS, EditHistory, M

### Community 62 - "SLAB DEPENDENCY ANALYSIS"
Cohesion: 0.20
Nodes (9): 1. Executive Summary, 2.1 Interfaces & Defaults, 2. Slab Data Flow & Architecture, 3.2 3D Viewport Disabled Slab Check (CONFIRMED & RESOLVED), 3.3 Top Floor Full Roof Thickness Junction (CONFIRMED & RESOLVED), 3. Discrepancies & Verified Findings, 4. Cross-Module Consistency Table, 5. Verification Checklist (+1 more)

### Community 63 - "lateralFoundation.test.ts"
Cohesion: 0.22
Nodes (8): BASE, cb(), gravityCombos(), INNER4, project(), Pts, run(), SEIS

### Community 64 - "Phase 4 – Beam Dependency Analysis (Architecture Audit)"
Cohesion: 0.08
Nodes (25): 10. Missing Test Cases, 13. Test & Verification Status, 1. Creation and Storage, 2. Complete Beam Data Flow, 2. Update and Deletion, 3. Association with Pillars and Floors, 4. Dependency Map, 4. Synchronization (2D vs. Context vs. 3D) (+17 more)

### Community 65 - "calculateBuildingStructuralSummary"
Cohesion: 0.16
Nodes (16): BeamRebarEditor(), pillars, summary(), walls, barArea(), beamEffectiveDepthMm(), columnRebarChecks(), ColumnRebarInput (+8 more)

### Community 66 - "Graphify Setup Status — Brick Factory"
Cohesion: 0.25
Nodes (7): 1. Executive Setup Summary, 2. Configuration & Artifacts Inspection, 3. Code Change Detection Audit, A. Graphify Directory Structure (`graphify-out/`), Automatic Detection vs. Automatic Regeneration:, B. Agent & IDE Configuration Files, Graphify Setup Status — Brick Factory

### Community 67 - "projectStorage.ts"
Cohesion: 0.30
Nodes (10): ProjectHistoryModalProps, deleteFromLocalBackup(), deleteProjectFromDatabase(), fetchAllProjects(), fetchProjectDetails(), getLocalBackupList(), getLocalProjectById(), SavedProjectSummary (+2 more)

### Community 68 - "columnAppearance.ts"
Cohesion: 0.09
Nodes (38): buildColumnGeometry(), ColumnGeometry(), specialColumnPlanPoints(), clamp01(), columnAppearance(), ColumnMaterialInput, columnSurfaceAreaM2(), FINISH_LOOK (+30 more)

### Community 69 - "beamEdits.test.ts"
Cohesion: 0.30
Nodes (10): beamMemberLengthM(), beamSectionAreaMm2(), beamSectionPerimeterMm(), beamVolumeM3(), editedBeamQuantities(), flange(), STEEL_DENSITY, steelSectionAreaMm2() (+2 more)

### Community 70 - "foundationDesignService.ts"
Cohesion: 0.08
Nodes (26): COMMON_ASSUMPTIONS, CustomFootingConfig, customFootingPolygon(), FootingBarOverride, footingStabilityChecks(), FoundationDesignOptions, gridSpans(), overlapClusters() (+18 more)

### Community 71 - "react"
Cohesion: 0.29
Nodes (11): react, CalculatorContent(), CalculatorPage(), ModeSwitch(), AIAnalysisResults(), AIAnalysisResultsProps, AIDetectedDetails, ImageUpload() (+3 more)

### Community 72 - "FoundationConfig"
Cohesion: 0.20
Nodes (11): 3.2 `SoilConfig` (Actual: `SoilMetadata`, `SoilClassification`, & `FoundationConfig`), 6. Comprehensive Verification List of Relationships, 8.1 Unverified Slab-to-Beam Structural Load Transfer, 8.2 Unverified Beam-Column Moment Frame Distribution, 8.3 Unverified Dynamic Soil-Structure Interaction (SSI), 8.4 Unverified Wind & Seismic Lateral Force Distribution, 8. Limitations & Unverified Engineering Relationships, FoundationConfig (+3 more)

### Community 73 - "3. Subsystem Architectural Relationships"
Cohesion: 0.17
Nodes (11): 1. Domain Model Overview, 2. Core Entities & Structural Class Diagram, 3.1. Pillars & Continuous Column Shafts, 3.3. RCC Slabs & Roof Slabs, 3.4. Foundations & Dynamic Isolated Footings, 3.5. 2D CAD Editor & 3D Visualization Synchronization, 3.6. State Management & Serialization, 3. Subsystem Architectural Relationships (+3 more)

### Community 74 - "FoundationSection.test.tsx"
Cohesion: 0.13
Nodes (28): react-dom@19.2.8, react-dom, BasementElementCard(), ChecksTable(), fmt(), FoundationElementCard(), FoundationReport(), KV() (+20 more)

### Community 75 - "BuildingEditor.tsx"
Cohesion: 0.06
Nodes (74): BeamEditorPanel(), Num(), Props, BuildingEditor(), nowMs(), Tool, uniqueIdSuffix(), StructuralConfigModal() (+66 more)

### Community 76 - "StructurePreview3D.tsx"
Cohesion: 0.11
Nodes (24): @react-three/drei@^10.7.8, @react-three/fiber@^9.7.0, three@^0.185.1, @react-three/drei, @react-three/fiber, three, ArchitecturalBrick(), BrickAssembly() (+16 more)

### Community 77 - "calculateFoundationEstimate"
Cohesion: 0.22
Nodes (9): 2. Phase-by-Phase Completion Breakdown, Phase A: Baseline Verification & Test Runner Analysis, Phase B: Complete Beam Dependency System (B1 – B5), Phase D: Foundation & Footing Dependency System, Phase E: Cross-Module Integration (15 Relationships), Phase F: Complete Regression & Verification, Phase G: Graphify Architecture Update, 3.2 Dynamic Footing Generation from Empty Footings Array (+1 more)

### Community 78 - "Foundation Implementation Report"
Cohesion: 0.40
Nodes (4): 1. Overview, 3. Automated Test Results, 4. TypeScript Validation, Foundation Implementation Report

### Community 79 - "DEFAULT_BUILDING_CONFIG"
Cohesion: 0.23
Nodes (9): cfg, coords, design(), cfg, col(), coords, calculatePillarStructuralDetails(), DEFAULT_BUILDING_CONFIG (+1 more)

### Community 80 - "2. Implemented Capabilities & File Changes"
Cohesion: 0.25
Nodes (8): Failure 7: Column Stub Addition and Deletion Independence, 2.1 Dynamic Auto-Generation with Empty Arrays (`src/lib/brickCalculator.ts`), 2.2 Default Fallback for `calculateProject` Arguments (`src/lib/brickCalculator.ts`), 2.3 Storey Override Isolation, 2.4 Column Stub Volume and Material Aggregation, 2.5 Multi-Floor Tributary Load Integration, 2. Implemented Capabilities & File Changes, FootingItemEstimate

### Community 81 - "frameIntegration.test.ts"
Cohesion: 0.25
Nodes (8): FRAME, GRID9, INNER4, project(), Pts, run(), TRIB, PARAPET_LINE_LOAD_KN_M

### Community 82 - "3. Core Dependency Rules & Verification"
Cohesion: 0.25
Nodes (8): 3.1 Ground-Floor Isolation, 3.3 Dynamic Sizing vs Pillar Dimensions & Soil SBC, 3.4 Storey Override Decoupling, 3.5 One Footing Per Pillar & Idempotency, 3.6 Column Stub Volume Consistency, 3. Core Dependency Rules & Verification, FoundationEstimate, LayerTotals

### Community 84 - "lucide-react"
Cohesion: 0.09
Nodes (15): nextConfig, framer-motion@^13.1.0, framer-motion, next, BulkOrdersPage(), CheckCircle2(), WhatsAppIcon(), inter (+7 more)

### Community 85 - "Foundation & Footing Dependency Analysis"
Cohesion: 0.40
Nodes (4): 1. Executive Summary, 2. Foundation Data Flow Architecture, 4. Test Verification Summary, Foundation & Footing Dependency Analysis

### Community 88 - "concreteMix.ts"
Cohesion: 0.07
Nodes (39): ICON, inr(), num(), ProductsBudget(), BuildingBOQSummary, calculateBuildingBOQ(), calculatePillarMetrics(), PlasterEstimate (+31 more)

### Community 90 - "2. Milestone-by-Milestone Architectural Changes"
Cohesion: 0.15
Nodes (14): 1. Metrics Evolution Across Architectural Milestones, 2. Milestone-by-Milestone Architectural Changes, 3. Structural Bottlenecks & Anti-Patterns Eliminated, 4. Remaining Architectural Risks & Forward Roadmap, Graphify Changelog — Brick Factory Architecture Evolution, Version 1.0 (November 6, 2026 — Commit `9a4f210`) — *Initial Pre-Audit Baseline*, Version 2.0 (November 13, 2026 — Commit `f83e201`) — *Pillar Continuity Architecture*, Version 2.5 (November 14, 2026 — Commit `238eabe2`) — *Beam & Slab Integration* (+6 more)

### Community 92 - "StructuralConfigModal.tsx"
Cohesion: 0.10
Nodes (6): BuildingDetailsConfig, StructuralConfigModalProps, BOQProductItem, Unit, FineAggregateType, StructuralRatesConfig

### Community 93 - "calculateProject"
Cohesion: 0.07
Nodes (43): 5. Architectural Communities & Navigation Hubs, 2. Investigation of the 11 Legacy Test Failures (`brickCalculator.test.ts`), Failure 1: Separation of RCC Ring Beam & Brick Wall, Failure 2: Multi-Floor Brick Count & Cost with Floor Isolation, Failure 3: M20 Material Split & CFT Conversions (127.06 m³), Failure 4: Aligned Isolated Footing Auto-Generation Dimensions, Failure 5: Footing Layer-by-Layer Volume & Cost Total Match, Failure 6: Foundation Isolation to Ground Floor in Multi-Floor Projects (+35 more)

### Community 100 - "3. Verification of Requirements"
Cohesion: 0.12
Nodes (16): 1. Executive Summary, 1. Ground-Floor Pillar Resizing Updates Continuous Upper Floors in 2D Editor, 2. 3D Viewport Displays Continuous Column Dimensions, 3. Storey Override Toggle Enables/Disables Independent Floor Sizing, 3. Verification of Requirements, 4. Test Results Breakdown, 4. Undo/Redo Restores Pillar Dimensions and Override State, 5. Foundation Tab Displays Dynamically Calculated Footing Dimensions (+8 more)

### Community 101 - "4. Test Evidence & Verification Results"
Cohesion: 0.50
Nodes (4): 1. Static Type Integrity Check, 2. Phase 5 Stage 1 Automated Test Suite, 3. Phase 3 Checklist Regression Tests, 4. Test Evidence & Verification Results

### Community 102 - "SLAB IMPLEMENTATION REPORT"
Cohesion: 0.25
Nodes (7): 1. Executive Summary, 2. Implemented Changes, 2. `src/components/3d/VisualEstimator3D.tsx`, 3. `src/lib/brickCalculator.test.ts`, 3. Test Verification Matrix (Phase C), 4. Phase C Sign-Off, SLAB IMPLEMENTATION REPORT

### Community 103 - "detectPillarToPillarBeams"
Cohesion: 0.10
Nodes (33): 12. Phase 5 Implementation Plan (Safe, Ordered, Step-by-Step), 1. Executive Summary, Key Audit Findings, Stage 1: Core Geometry Engine & Estimation De-duplication, Stage 2: Structural Calculation Service Integration, Stage 3: Multi-Floor Isolation in BuildingEditor, Stage 4: 2D Canvas Visualization, Stage 5: Verification & Regression Testing (+25 more)

### Community 108 - "Pillar"
Cohesion: 0.15
Nodes (19): 2. Git Diff Review of the Five Changed Files, File 1: `src/lib/brickCalculator.ts`, File 2: `src/lib/structuralCalculationService.ts`, File 3: `src/components/calculator/CalculatorContext.tsx`, File 4: `src/components/3d/VisualEstimator3D.tsx`, File 5: `src/components/calculator/BuildingEditor.tsx`, 2.5 `Pillar` / Column & `verticalColumnId` Multi-Floor Behavior, 2.6 `Footing` / Foundation (+11 more)

## Knowledge Gaps
- **5 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `splitWallByPillars()` connect `calculateProject` to `Full Building Construction Calculation & Structural Engineering Manual`, `brickCalculator.ts`, `detectPillarToPillarBeams`, `BuildingEditor.tsx`, `3. Comprehensive Module Breakdown`, `brickCalculator.test.ts`, `VisualEstimator3D.tsx`?**
  _High betweenness centrality (0.132) - this node is a cross-community bridge._
- **Are the 39 inferred relationships involving `calculateProject()` (e.g. with `3. Relevant Files and Functions` and `4. Synchronization (2D vs. Context vs. 3D)`) actually correct?**
  _`calculateProject()` has 39 INFERRED edges - model-reasoned connections that need verification._
- **Should `basementDesignService.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.0927536231884058 - nodes in this community are weakly interconnected._
- **Why does `calculateProject()` connect `calculateProject` to `integration.ts`, `brickCalculator.ts`, `brickCalculator.test.ts`, `VisualEstimator3D.tsx`, `CalculatorContext.tsx`, `4. Deep Audit of the 16 Pre-existing Legacy Test Failures`, `calculateBuildingStructuralSummary`, `Graphify Automation & Developer Guide — Brick Factory`, `7. Phase 3: Final Implementation Plan & Test Checklist`, `geometry3d.ts`, `lateralFoundation.test.ts`, `Phase 4 – Beam Dependency Analysis (Architecture Audit)`, `FoundationSection.test.tsx`, `BuildingEditor.tsx`, `calculateFoundationEstimate`, `2. Implemented Capabilities & File Changes`, `frameIntegration.test.ts`, `3. Core Dependency Rules & Verification`, `integration.test.ts`, `concreteMix.ts`, `2. Milestone-by-Milestone Architectural Changes`, `3. Verification of Requirements`, `detectPillarToPillarBeams`, `Pillar`?**
  _High betweenness centrality (0.095) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `BuildingEditor()` (e.g. with `4. Architecture Coverage & Boundary Analysis` and `6. Verification Summary Table`) actually correct?**
  _`BuildingEditor()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **Should `Full Building Construction Calculation & Structural Engineering Manual` be split into smaller, more focused modules?**
  _Cohesion score 0.047619047619047616 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `memberDefaults.ts`, `projectStorage.ts`, `columnAppearance.ts`, `package.json`, `BuildingEditor.tsx`, `StructurePreview3D.tsx`, `FoundationSection.test.tsx`, `BuildingAssembly3D.tsx`, `BeamSolid.tsx`, `lucide-react`, `geometry3d.ts`, `BuildingConfig`, `VisualEstimator3D.tsx`, `CalculatorContext.tsx`, `concreteMix.ts`, `StructuralConfigModal.tsx`, `BuildingModel`?**
  _High betweenness centrality (0.089) - this node is a cross-community bridge._