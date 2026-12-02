# Graph Report - brick-factory  (2026-11-28)

## Corpus Check
- 167 files · ~382,638 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 5 file(s) not represented in the graph (top: (none) 2, .prisma 1, .ico 1)

## Summary
- 1762 nodes · 4228 edges · 98 communities (94 shown, 4 thin omitted)
- Extraction: 92% EXTRACTED · 8% INFERRED · 0% AMBIGUOUS · INFERRED: 329 edges (avg confidence: 0.95)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `85e8e81c`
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
- beamEditOps.ts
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
- polygon.ts
- foundationDesignService.ts
- BRICK FACTORY — FINAL AUDIT REPORT: INDEPENDENT VERIFICATION & DISCREPANCY RECONCILIATION
- app/page.tsx
- Final Graph Report — Brick Factory Architecture
- 3. Comprehensive Module Breakdown
- 9. Step-by-Step Installation & Run Guide
- Graphify Automation & Developer Guide — Brick Factory
- columnSegments.ts
- 8. REST API Specifications
- 7. Phase 3: Final Implementation Plan & Test Checklist
- geometry3d.ts
- foundationDesignService.ts
- 4.1 Brick Masonry & Mortar Formulas
- 4.4 Steel Reinforcement Formulas & Physical Derivation
- 4.5 Tributary Area & Column Load Distribution
- 4.3 RCC Concrete Volumetric Formulas & Aggregates
- 2. Git Diff Review of the Five Changed Files
- EditHistory
- SLAB DEPENDENCY ANALYSIS
- footingStability.test.ts
- detectPillarToPillarBeams
- calculateBuildingStructuralSummary
- Graphify Setup Status — Brick Factory
- BeamSolid.tsx
- columnGeometry.ts
- SharedBrickWall.tsx
- next
- react
- FoundationConfig
- 3. Subsystem Architectural Relationships
- FoundationReport.tsx
- BuildingEditor.tsx
- StructurePreview3D.tsx
- FoundationBasementPanel.tsx
- Foundation Implementation Report
- FoundationBasement3D.tsx
- section.ts
- rcDesign.ts
- beamEdits.test.ts
- scenarios.test.ts
- lucide-react
- 4. Database Domain Entities (Prisma Schema)
- DEFAULT_BUILDING_CONFIG
- Brick Factory — Construction Domain & Architecture Data Model
- concreteMix.ts
- applyPillarConfigToAll
- 2. Milestone-by-Milestone Architectural Changes
- frameIntegration.test.ts
- FoundationConfig
- calculateProject
- 3. Material Calculations Domain Entities (Composite & Mapped)
- BRICK FACTORY – PHASE 5, STAGE 1 REPORT
- SLAB IMPLEMENTATION REPORT
- detectPillarToPillarBeams

## God Nodes (most connected - your core abstractions)
1. `calculateProject()` - 78 edges
2. `BuildingEditor()` - 64 edges
3. `calculateBuildingStructuralSummary()` - 56 edges
4. `VisualEstimator3D()` - 43 edges
5. `Pillar` - 41 edges
6. `toMeters()` - 40 edges
7. `react` - 37 edges
8. `useCalculator()` - 30 edges
9. `BuildingConfig` - 29 edges
10. `detectPillarToPillarBeams()` - 28 edges

## Surprising Connections (you probably didn't know these)
- `4. Architecture Coverage & Boundary Analysis` --references--> `BuildingEditorProps`  [INFERRED]
  GRAPHIFY_SETUP_STATUS.md → src/components/calculator/BuildingEditor.tsx
- `6. Verification Summary Table` --references--> `BuildingEditor()`  [INFERRED]
  PILLAR_DEPENDENCY_ANALYSIS.md → src/components/calculator/BuildingEditor.tsx
- `7.2 Thin Graph Communities (<3 Nodes / Isolated Modules)` --references--> `NeatPdfDoc`  [INFERRED]
  GRAPHIFY_DOMAIN_MODEL.md → src/app/api/generate-pdf/route.ts
- `File 1: `src/lib/brickCalculator.ts`` --references--> `Pillar`  [INFERRED]
  FINAL_INTEGRATION_REVIEW.md → src/lib/brickCalculator.ts
- `Contract 1: `Pillar` Type Definition Enhancement` --references--> `Pillar`  [INFERRED]
  PILLAR_DEPENDENCY_ANALYSIS.md → src/lib/brickCalculator.ts

## Import Cycles
- 3-file cycle: `src/lib/foundation/rcDesign.ts -> src/lib/structuralCalculationService.ts -> src/lib/rebarChecks.ts -> src/lib/foundation/rcDesign.ts`

## Communities (98 total, 4 thin omitted)

### Community 0 - "memberDefaults.ts"
Cohesion: 0.20
Nodes (16): clean(), MemberDefaultsSection(), Num(), Props, BeamSectionKind, CommonPillarConfig, ColumnFinish, ColumnTexture (+8 more)

### Community 1 - "integration.ts"
Cohesion: 0.16
Nodes (15): Props, BBSResult, FoundationSystem, Geometry3DArgs, pedestalLevels(), basementWallWeightKnM2(), computeFoundationBasementDesign(), FoundationBasementIntegration (+7 more)

### Community 2 - "basementDesignService.ts"
Cohesion: 0.13
Nodes (30): analyseWallPanel(), barsWithCrackControl(), BasementDesignInput, BasementDesignOptions, BasementElementResult, BasementRebarLayer, BasementStabilityResult, designBasement() (+22 more)

### Community 3 - "2. Phase-by-Phase Completion Breakdown"
Cohesion: 0.11
Nodes (18): 1. Executive Summary, 2. Phase-by-Phase Completion Breakdown, 3. Comprehensive Automated Test Matrix, 4.1 Verified in Source & Headless Automated Tests, 4.2 Explicit Limitations / Tests Not Performed in Interactive Browser Window, 4. Browser UI & Visual Verification Review, 5.1 Architecture & Analysis Documents, 5.2 Automated Test Scripts Created (+10 more)

### Community 4 - "Full Building Construction Calculation & Structural Engineering Manual"
Cohesion: 0.05
Nodes (41): 13.1 Dead Load Intensities (IS 875 Part 1), 13.2 Imposed Live Loads (IS 875 Part 2), 13.3 Multi-Storey Accumulation, 1.1 Physical Solid Clay Brick, 1.2 The Mortar Joint Cushion, 1.3 Nominal Brick Unit Dimensions, 1.4 Bricks Per Cubic Meter, 1. Executive Summary & System Architecture (+33 more)

### Community 5 - "structuralCalculationService.ts"
Cohesion: 0.09
Nodes (32): CalculatorContext, BeamRebarEditor(), StructuralConfigModal(), BOQProductItem, RCCRingBeamConfig, isSegmented(), cfg, col() (+24 more)

### Community 6 - "PHASE 5 – COMPLETE BEAM DEPENDENCY SYSTEM COMPLETION REPORT"
Cohesion: 0.33
Nodes (5): 1. Executive Summary, 3. Verification Test Results (Stage B5), 4. Structural Engineering Disclaimer, 5. Phase B Sign-Off, PHASE 5 – COMPLETE BEAM DEPENDENCY SYSTEM COMPLETION REPORT

### Community 7 - "brickCalculator.ts"
Cohesion: 0.07
Nodes (35): ApplyPillarConfigOptions, ApplyPillarConfigResult, BeamColumnJointValidation, BrickSizeConfig, calculateBuildingBOQ(), calculatePillarMetrics(), calculatePlasterEstimate(), calculatePlasterSurfaceMaterials() (+27 more)

### Community 8 - "beamEdits.ts"
Cohesion: 0.10
Nodes (29): BeamEditorPanel(), Num(), Props, APPLIED, applyBeamEdits(), BeamDims, BeamEdit, BeamEnd (+21 more)

### Community 9 - "Pillar"
Cohesion: 0.22
Nodes (18): 11. Recommended Fix Plan, 2.1 `BuildingModel`, 2.2 `Floor`, 2.5 `Pillar` / Column & `verticalColumnId` Multi-Floor Behavior, 2.7 `StructuralBeam` / RCC Ring Beam, 2.8 `StructuralBay` / Slab, 2. Structural Domain Entities, Relationship to Slab: `JUNCTION_ALIGNED_WITH` (Audit Finding) (+10 more)

### Community 10 - "package.json"
Cohesion: 0.06
Nodes (44): eslintConfig, dependencies, clsx@^2.1.1, lenis@^1.1.20, lucide-react@^1.31.0, nodemailer@^9.0.5, react@19.2.8, react-dom@19.2.8 (+36 more)

### Community 11 - "TypeScript Configuration"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 12 - "types.ts"
Cohesion: 0.14
Nodes (13): AdjacentCondition, BasementDrainage, BasementFloorSlabType, BasementWallType, BasementWaterproofing, ColumnLoadSource, DEFAULT_BASEMENT_CONFIG, DEFAULT_FOUNDATION_DETAILS (+5 more)

### Community 13 - "Brick Factory – Complete Project Documentation & Technical Architecture"
Cohesion: 0.18
Nodes (10): 10. Engineering Safety & Code Compliance Disclaimer, 1. Executive Summary & Core Value Proposition, 2. High-Level System Architecture, 5. Complete Technology Stack, 6. Complete Repository Directory & File Structure, 7. Database Schema & Prisma Data Models, Brick Factory – Complete Project Documentation & Technical Architecture, Table of Contents (+2 more)

### Community 14 - "Final Post-Implementation Validation – Brick Factory"
Cohesion: 0.14
Nodes (13): 1. Executive Summary, 3. Complete Test Suites Execution, 4. Git Diff Audit, 5.1 Save / Load & Serialization, 5.2 Floor Switching & Active State, 5.3 Pillar Overrides & Continuous Shafts, 5.4 Beams, Slabs, and Foundations, 5. End-to-End Architectural Capability Verification (+5 more)

### Community 15 - "buildingFrame.ts"
Cohesion: 0.05
Nodes (66): analyseBuildingFrame(), bayEdgeLoad(), BuildingFrameBay, BuildingFrameBeam, BuildingFrameColumn, BuildingFrameInput, BuildingFrameLateral, BuildingFrameLateralResult (+58 more)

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
Cohesion: 0.15
Nodes (21): BasementDesignResult, ALLOWED_BAR_DIAMETERS_MM, BarShape, BBSOptions, BBSRow, buildBasementBBS(), buildBBS(), buildFoundationBBS() (+13 more)

### Community 20 - "beamEditOps.ts"
Cohesion: 0.23
Nodes (19): addCustomBeam(), BeamOpResult, clean(), copyBeamProperties(), deleteBeams(), duplicateBeam(), FloorBeamData, isEmptyEdit() (+11 more)

### Community 21 - "brickCalculator.test.ts"
Cohesion: 0.22
Nodes (20): 4. Synchronization (2D vs. Context vs. 3D), Phase C: Slab Dependency System (C1 – C4), Step 8: Material Quantities and Total Cost Update, 3.1 Duplicate Slab Calculation on Topmost Floor (CONFIRMED & RESOLVED), calculateFloorRccEstimate(), calculateFootingRcc(), calculatePillarsRcc(), calculateProjectRccEstimate() (+12 more)

### Community 22 - "PREREQUISITES"
Cohesion: 0.15
Nodes (12): Business Process Diagram Example (Best Practice), Create New Design Input, Create New Design (task_type: "create"), Data Flow Diagram Example, Design Document Structure, **Important Constraints**, INPUT, PREREQUISITES (+4 more)

### Community 23 - "spec-judge.md"
Cohesion: 0.15
Nodes (12): Design Document, Evaluation Criteria, Evaluation Process, General Evaluation Criteria, **Important Constraints**, INPUT, OUTPUT, PREREQUISITES (+4 more)

### Community 24 - "VisualEstimator3D.tsx"
Cohesion: 0.07
Nodes (34): 6. Potential Risks, Failure 13: Line 2579, 3. Dependency Summary Table, Step 7: 3D Pillar and Reinforcement Updates in `VisualEstimator3D.tsx`, cache, getColumnTexture(), CameraController(), CustomWallMeshWrapper() (+26 more)

### Community 25 - "NPM Build & Dev Scripts"
Cohesion: 0.17
Nodes (12): scripts, build, dev, graph:report, graph:status, graph:update, graph:watch, lint (+4 more)

### Community 26 - "CalculatorContext.tsx"
Cohesion: 0.15
Nodes (24): createDefaultWall(), defaultBrick, defaultSettings, DifficultyLevel, TabMode, useCalculator(), CalculatorSettingsPanel(), predefinedBricks (+16 more)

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
Cohesion: 0.20
Nodes (21): 3.4 `Mortar`, 3.6 `Sand` / Fine Aggregate, 4.2 `SavedProject` (Non-Relational Document Persistence Link), CalculatorState, ProjectHistoryModal(), SaveProjectModal(), SaveProjectModalProps, BrickType (+13 more)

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
Cohesion: 0.11
Nodes (21): 1. Executive Summary, 2. Foundation Data Flow Architecture, 3.1 Ground-Floor Isolation, 3.3 Dynamic Sizing vs Pillar Dimensions & Soil SBC, 3.4 Storey Override Decoupling, 3.5 One Footing Per Pillar & Idempotency, 3.6 Column Stub Volume Consistency, 3. Core Dependency Rules & Verification (+13 more)

### Community 43 - "polygon.ts"
Cohesion: 0.19
Nodes (12): col, chordLength(), isSimplePolygon(), overhangs(), pointInPolygon(), polygonBounds(), polygonPerimeter(), polygonProperties() (+4 more)

### Community 44 - "foundationDesignService.ts"
Cohesion: 0.30
Nodes (25): availablePressure(), baseElement(), ceilTo(), commonChecks(), criticalPerimeter(), designContinuousFooting(), designCustomFooting(), designIsolatedFooting() (+17 more)

### Community 45 - "BRICK FACTORY — FINAL AUDIT REPORT: INDEPENDENT VERIFICATION & DISCREPANCY RECONCILIATION"
Cohesion: 0.08
Nodes (24): 1. Executive Summary, 2. Test Execution & Deduplication Audit, 3. Footing Engineering Calculation: First-Principles Trace & Derivation, 4. In-Depth Justification of the Two Remaining Legacy Failures, 5. Browser Automation Status & Manual QA Verification Checklist, 6. Defensible Completion Assessment, A. Execution Results Table (All 7 Active Suites + Legacy Suite), B. Detailed Analysis of Test Duplication (+16 more)

### Community 46 - "app/page.tsx"
Cohesion: 0.27
Nodes (9): fadeInUp, Hero3DScene, Home(), STICKY_STEPS, StickyStory(), ArchitecturalBrick(), BrickAssembly(), BUILDING_POSITIONS (+1 more)

### Community 47 - "Final Graph Report — Brick Factory Architecture"
Cohesion: 0.20
Nodes (9): 1. Corpus & Extraction Metrics, 2. Comparison: Previous vs. New Graphify Metrics, 3. God Nodes Analysis (Core Structural Hubs), 4. Component & Module Connectivity Audit, 7. Remaining Dependency Risks & Recommendations, A. Graph Connectivity Breakdown, B. Orphan Node Analysis, C. Circular Dependency Audit (+1 more)

### Community 48 - "3. Comprehensive Module Breakdown"
Cohesion: 0.25
Nodes (8): 3. Comprehensive Module Breakdown, Module 1: 2D Interactive CAD Architectural Canvas, Module 2: Real-Time 3D WebGL Visualization Engine, Module 3: Civil Engineering Quantity Calculation Engine, Module 4: IS 456 & IS 875 Structural Engineering Engine, Module 5: Geotechnical & Foundation Sizing Engine, Module 6: Cloud Persistence & History Management, Module 7: E-Commerce, Product Catalog & B2B Inquiry

### Community 49 - "9. Step-by-Step Installation & Run Guide"
Cohesion: 0.25
Nodes (8): 9. Step-by-Step Installation & Run Guide, Prerequisites, Step 1: Clone or Navigate to Directory, Step 2: Install Node Dependencies, Step 3: Configure Environment Variables, Step 4: Synchronize Database Schema, Step 5: Start Local Development Server, Step 6: Verify TypeScript & Build

### Community 50 - "Graphify Automation & Developer Guide — Brick Factory"
Cohesion: 0.13
Nodes (14): 1. Graph Desync or Missing Deleted Symbols, 1. Overview, 2. Configured NPM Scripts, 2. Large TSX File Parser Warnings, 3. Permission Denied on `.git/hooks`, 3. Supported Graphify CLI Commands, 4. Practical Workflows for Developers, 5. Troubleshooting & Maintenance (+6 more)

### Community 51 - "columnSegments.ts"
Cohesion: 0.20
Nodes (16): BuildingEditor(), checkPillarOpeningCollision(), detectStructuralPillars(), generateStructuralGridPillars(), getFloorBeams(), recalculateBuildingPillarSizing(), allPillars(), columnSegments() (+8 more)

### Community 52 - "8. REST API Specifications"
Cohesion: 0.33
Nodes (6): 1. `GET /api/projects`, 2. `POST /api/projects`, 3. `GET /api/projects/[id]`, 4. `DELETE /api/projects/[id]`, 5. `POST /api/bulk-orders`, 8. REST API Specifications

### Community 53 - "7. Phase 3: Final Implementation Plan & Test Checklist"
Cohesion: 0.10
Nodes (20): 7.1 Cross-Impact Analysis: Interoperability with Recent RCC Ring Beam Fixes, 7.2 Architectural Strategy & Data Model Contracts, 7.3 Detailed Solution Design for Each Confirmed Issue, 7.4 File-by-File Implementation Plan, 7.5 Safe Phased Implementation Sequence, 7. Phase 3: Final Implementation Plan & Test Checklist, Contract 1: `Pillar` Type Definition Enhancement, Contract 2: Rule of Precedence & State Transition Machine (+12 more)

### Community 54 - "geometry3d.ts"
Cohesion: 0.29
Nodes (11): buildFoundationBasementQuantities(), priceFoundationBasement(), r3(), barPositions(), box(), BoxKind, buildFoundation3DModel(), footingBelowBasement() (+3 more)

### Community 55 - "foundationDesignService.ts"
Cohesion: 0.11
Nodes (26): COMMON_ASSUMPTIONS, CustomFootingConfig, customFootingPolygon(), designFoundation(), designStripLayout(), FootingBarOverride, footingStabilityChecks(), FoundationDesignOptions (+18 more)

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

### Community 60 - "2. Git Diff Review of the Five Changed Files"
Cohesion: 0.09
Nodes (22): 1. Executive Summary, 1. Ground-Floor Pillar Resizing Updates Continuous Upper Floors in 2D Editor, 2. 3D Viewport Displays Continuous Column Dimensions, 2. Git Diff Review of the Five Changed Files, 3. Storey Override Toggle Enables/Disables Independent Floor Sizing, 3. Verification of Requirements, 4. Test Results Breakdown, 4. Undo/Redo Restores Pillar Dimensions and Override State (+14 more)

### Community 61 - "EditHistory"
Cohesion: 0.15
Nodes (4): useUndoableState(), DERIVED_UPDATE_WINDOW_MS, EditHistory, M

### Community 62 - "SLAB DEPENDENCY ANALYSIS"
Cohesion: 0.20
Nodes (9): 1. Executive Summary, 2.1 Interfaces & Defaults, 2. Slab Data Flow & Architecture, 3.2 3D Viewport Disabled Slab Check (CONFIRMED & RESOLVED), 3.3 Top Floor Full Roof Thickness Junction (CONFIRMED & RESOLVED), 3. Discrepancies & Verified Findings, 4. Cross-Module Consistency Table, 5. Verification Checklist (+1 more)

### Community 63 - "footingStability.test.ts"
Cohesion: 0.07
Nodes (19): col, col, flat, designCombinedFooting(), designRaftFoundation(), FoundationColumnInput, FoundationDesignParams, CaseForces (+11 more)

### Community 64 - "detectPillarToPillarBeams"
Cohesion: 0.07
Nodes (27): 10. Missing Test Cases, 12. Phase 5 Implementation Plan (Safe, Ordered, Step-by-Step), 13. Test & Verification Status, 1. Creation and Storage, 1. Executive Summary, 2. Complete Beam Data Flow, 2. Update and Deletion, 3. Association with Pillars and Floors (+19 more)

### Community 65 - "calculateBuildingStructuralSummary"
Cohesion: 0.12
Nodes (24): 1. `src/lib/structuralCalculationService.ts`, 2. File-by-File Changes, 2. `src/components/calculator/CalculatorContext.tsx`, 3. `src/lib/brickCalculator.ts`, 4. `src/components/calculator/BuildingEditor.tsx`, Step 4: Column Load and Structural Calculations Update, pillars, summary() (+16 more)

### Community 66 - "Graphify Setup Status — Brick Factory"
Cohesion: 0.25
Nodes (7): 1. Executive Setup Summary, 2. Configuration & Artifacts Inspection, 3. Code Change Detection Audit, A. Graphify Directory Structure (`graphify-out/`), Automatic Detection vs. Automatic Regeneration:, B. Agent & IDE Configuration Files, Graphify Setup Status — Brick Factory

### Community 67 - "BeamSolid.tsx"
Cohesion: 0.33
Nodes (6): BeamGeometry(), BeamGeometrySpec, buildBeamGeometry(), meshVolume(), dims, BeamSection

### Community 68 - "columnGeometry.ts"
Cohesion: 0.11
Nodes (28): buildColumnGeometry(), ColumnGeometry(), specialColumnPlanPoints(), clamp01(), columnAppearance(), ColumnMaterialInput, columnSurfaceAreaM2(), FINISH_LOOK (+20 more)

### Community 69 - "SharedBrickWall.tsx"
Cohesion: 0.24
Nodes (11): 2.3 `Wall`, 2.4 `Opening`, 3.3 `Brick`, 8.6 Non-Relational Schema Boundary (JSON Serialization), brickColors, brickMaterial, SharedBrickWallProps, wireframeMaterial (+3 more)

### Community 70 - "next"
Cohesion: 0.18
Nodes (9): nextConfig, next@16.3.1, next, inter, metadata, RootLayout(), Footer(), Navbar() (+1 more)

### Community 71 - "react"
Cohesion: 0.30
Nodes (10): react, CalculatorContent(), CalculatorPage(), AIAnalysisResults(), AIAnalysisResultsProps, AIDetectedDetails, ImageUpload(), ImageUploadProps (+2 more)

### Community 72 - "FoundationConfig"
Cohesion: 0.20
Nodes (10): 3.8 `SteelRebar`, 8.1 Unverified Slab-to-Beam Structural Load Transfer, 8.2 Unverified Beam-Column Moment Frame Distribution, 8.3 Unverified Dynamic Soil-Structure Interaction (SSI), 8.4 Unverified Wind & Seismic Lateral Force Distribution, 8.5 Unverified Two-Way vs. One-Way Slab Moment Design, 8. Limitations & Unverified Engineering Relationships, SelectedBeamInfo (+2 more)

### Community 73 - "3. Subsystem Architectural Relationships"
Cohesion: 0.17
Nodes (11): 1. Domain Model Overview, 2. Core Entities & Structural Class Diagram, 3.1. Pillars & Continuous Column Shafts, 3.3. RCC Slabs & Roof Slabs, 3.4. Foundations & Dynamic Isolated Footings, 3.5. 2D CAD Editor & 3D Visualization Synchronization, 3.6. State Management & Serialization, 3. Subsystem Architectural Relationships (+3 more)

### Community 74 - "FoundationReport.tsx"
Cohesion: 0.19
Nodes (21): BasementElementCard(), ChecksTable(), fmt(), FoundationElementCard(), FoundationReport(), KV(), List(), STATUS_STYLE (+13 more)

### Community 75 - "BuildingEditor.tsx"
Cohesion: 0.11
Nodes (30): 2.6 `Footing` / Foundation, BuildingEditorProps, nowMs(), Tool, uniqueIdSuffix(), DEFAULT_RCC_FULL_ROOF, DEFAULT_RCC_PILLAR, DEFAULT_RCC_ROOF_SLAB (+22 more)

### Community 76 - "StructurePreview3D.tsx"
Cohesion: 0.16
Nodes (18): @react-three/drei@^10.7.8, @react-three/fiber@^9.7.0, three@^0.185.1, @react-three/drei, @react-three/fiber, three, ArchitecturalBrick(), BrickAssembly() (+10 more)

### Community 77 - "FoundationBasementPanel.tsx"
Cohesion: 0.33
Nodes (9): CONCRETE_GRADES, FoundationBasementPanel(), num(), NumField(), Section(), SelectField(), STEEL_GRADES, resolveBasementConfig() (+1 more)

### Community 78 - "Foundation Implementation Report"
Cohesion: 0.40
Nodes (4): 1. Overview, 3. Automated Test Results, 4. TypeScript Validation, Foundation Implementation Report

### Community 79 - "FoundationBasement3D.tsx"
Cohesion: 0.25
Nodes (10): BAR_COLOR, FoundationBasement3D(), FrustumGeometry(), InstancedBars(), KIND_COLOR, PrismGeometry(), Props, BarSpec (+2 more)

### Community 80 - "section.ts"
Cohesion: 0.25
Nodes (9): FoundationSection(), buildFoundationSection(), DPC_THICKNESS_M, FLOORING_THICKNESS_M, FoundationSection, PCC_PROJECTION_M, pickElement(), r2() (+1 more)

### Community 81 - "rcDesign.ts"
Cohesion: 0.14
Nodes (18): BarsPerMetre, CrackWidthResult, ES_MPA, FCK_MPA, fyOf(), MIN_STEEL_FRACTION_HYSD, muLimCoefficient(), RCC_UNIT_WEIGHT (+10 more)

### Community 82 - "beamEdits.test.ts"
Cohesion: 0.33
Nodes (9): beamHasSizeEdit(), beamMemberLengthM(), beamSectionOutline(), beamSectionPerimeterMm(), beamVolumeM3(), editedBeamQuantities(), steelSectionAreaMm2(), pillars (+1 more)

### Community 83 - "scenarios.test.ts"
Cohesion: 0.22
Nodes (8): findBoxOverlaps(), CLOSE_PAIR, GRID9, INNER4, invariants(), project(), Pts, run()

### Community 84 - "lucide-react"
Cohesion: 0.14
Nodes (10): framer-motion@^13.1.0, framer-motion, lucide-react, BulkOrdersPage(), CheckCircle2(), WhatsAppIcon(), products, ProjectHistoryModalProps (+2 more)

### Community 85 - "4. Database Domain Entities (Prisma Schema)"
Cohesion: 0.20
Nodes (10): 4.10 `Review`, 4.1 `User`, 4.3 `Product`, 4.4 `Category`, 4.5 `ProductImage`, 4.6 `Cart`, 4.7 `CartItem`, 4.8 `Order` (+2 more)

### Community 86 - "DEFAULT_BUILDING_CONFIG"
Cohesion: 0.09
Nodes (18): design(), fd, project(), DEFAULT_RCC_RING_BEAM, DEFAULT_RCC_SLAB, LEGACY_BACKFILL_RATE_PER_M3, fd, project() (+10 more)

### Community 87 - "Brick Factory — Construction Domain & Architecture Data Model"
Cohesion: 0.22
Nodes (8): 1. Methodological Source of Truth & Verification Standards, 5. Architectural Relationships Matrix, 7.1 Unclassified Files (4 Files Not Represented in AST Graph), 7.2 Thin Graph Communities (<3 Nodes / Isolated Modules), 7. Graph Topology Audit: Unclassified Files & Thin Communities, Brick Factory — Construction Domain & Architecture Data Model, Relationship Categories, Status Classifications

### Community 88 - "concreteMix.ts"
Cohesion: 0.07
Nodes (36): ICON, inr(), num(), ProductsBudget(), VisualEstimatorResults(), VisualEstimatorResultsProps, BuildingBOQSummary, PlasterEstimate (+28 more)

### Community 89 - "applyPillarConfigToAll"
Cohesion: 0.18
Nodes (8): 1. Executive Summary, 2. Test Execution Matrix, 3. Root Cause Analysis of Legacy Test Failures, 4. Phase A Sign-Off, MASTER PHASE A – VERIFICATION OF EXISTING IMPLEMENTATIONS, 1. `src/lib/brickCalculator.ts`, applyPillarConfigToAll(), DEFAULT_RCC_REINFORCEMENT

### Community 90 - "2. Milestone-by-Milestone Architectural Changes"
Cohesion: 0.14
Nodes (16): 5. Architectural Communities & Navigation Hubs, 6. Stale Relationships & Resolved Architectural Bottlenecks, 1. Metrics Evolution Across Architectural Milestones, 2. Milestone-by-Milestone Architectural Changes, 3. Structural Bottlenecks & Anti-Patterns Eliminated, 4. Remaining Architectural Risks & Forward Roadmap, Graphify Changelog — Brick Factory Architecture Evolution, Version 1.0 (November 6, 2026 — Commit `9a4f210`) — *Initial Pre-Audit Baseline* (+8 more)

### Community 91 - "frameIntegration.test.ts"
Cohesion: 0.25
Nodes (8): FRAME, GRID9, INNER4, project(), Pts, run(), TRIB, PARAPET_LINE_LOAD_KN_M

### Community 92 - "FoundationConfig"
Cohesion: 0.50
Nodes (5): 3.2 `SoilConfig` (Actual: `SoilMetadata`, `SoilClassification`, & `FoundationConfig`), FoundationConfig, FoundationLayerSettings, SoilClassification, SoilMetadata

### Community 93 - "calculateProject"
Cohesion: 0.07
Nodes (44): 2. Investigation of the 11 Legacy Test Failures (`brickCalculator.test.ts`), Failure 1: Separation of RCC Ring Beam & Brick Wall, Failure 2: Multi-Floor Brick Count & Cost with Floor Isolation, Failure 3: M20 Material Split & CFT Conversions (127.06 m³), Failure 4: Aligned Isolated Footing Auto-Generation Dimensions, Failure 5: Footing Layer-by-Layer Volume & Cost Total Match, Failure 6: Foundation Isolation to Ground Floor in Multi-Floor Projects, Failure 7: Column Stub Addition and Deletion Independence (+36 more)

### Community 95 - "3. Material Calculations Domain Entities (Composite & Mapped)"
Cohesion: 0.47
Nodes (6): 3.1 `MaterialEstimate` (Actual: `CalculationResult` & `RCCProjectEstimate`), 3.5 `Cement`, 3.7 `Concrete`, 3. Material Calculations Domain Entities (Composite & Mapped), RCCProjectEstimate, ConcreteMixDetails

### Community 101 - "BRICK FACTORY – PHASE 5, STAGE 1 REPORT"
Cohesion: 0.18
Nodes (10): 1. Executive Summary, 1. Static Type Integrity Check, 2. Phase 5 Stage 1 Automated Test Suite, 3. Phase 3 Checklist Regression Tests, 4. Test Evidence & Verification Results, 5. Regression Check Confirmation, 6. Strict Rules Compliance & Confirmation, 7. Next Steps (Stage 2 Preparation) (+2 more)

### Community 102 - "SLAB IMPLEMENTATION REPORT"
Cohesion: 0.25
Nodes (7): 1. Executive Summary, 2. Implemented Changes, 2. `src/components/3d/VisualEstimator3D.tsx`, 3. `src/lib/brickCalculator.test.ts`, 3. Test Verification Matrix (Phase C), 4. Phase C Sign-Off, SLAB IMPLEMENTATION REPORT

### Community 103 - "detectPillarToPillarBeams"
Cohesion: 0.16
Nodes (25): 3. Relevant Files and Functions, Key Audit Findings, Stage 1: Core Geometry Engine & Estimation De-duplication, 3.2. Structural Beams & Frame Span Detection, Version 2.5 (November 14, 2026 — Commit `238eabe2`) — *Beam & Slab Integration*, 4. Architecture Coverage & Boundary Analysis, Identified Boundaries & Limitations:, Key Results: (+17 more)

## Knowledge Gaps
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `splitWallByPillars()` connect `VisualEstimator3D.tsx` to `Full Building Construction Calculation & Structural Engineering Manual`, `brickCalculator.ts`, `detectPillarToPillarBeams`, `BuildingEditor.tsx`, `3. Comprehensive Module Breakdown`, `columnSegments.ts`, `brickCalculator.test.ts`, `calculateProject`?**
  _High betweenness centrality (0.131) - this node is a cross-community bridge._
- **Are the 39 inferred relationships involving `calculateProject()` (e.g. with `3. Relevant Files and Functions` and `4. Synchronization (2D vs. Context vs. 3D)`) actually correct?**
  _`calculateProject()` has 39 INFERRED edges - model-reasoned connections that need verification._
- **Should `basementDesignService.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.13368983957219252 - nodes in this community are weakly interconnected._
- **Why does `calculateProject()` connect `calculateProject` to `integration.ts`, `2. Phase-by-Phase Completion Breakdown`, `structuralCalculationService.ts`, `brickCalculator.ts`, `Pillar`, `brickCalculator.test.ts`, `VisualEstimator3D.tsx`, `CalculatorContext.tsx`, `4. Deep Audit of the 16 Pre-existing Legacy Test Failures`, `foundationLayers.ts`, `Graphify Automation & Developer Guide — Brick Factory`, `columnSegments.ts`, `7. Phase 3: Final Implementation Plan & Test Checklist`, `2. Git Diff Review of the Five Changed Files`, `footingStability.test.ts`, `calculateBuildingStructuralSummary`, `FoundationReport.tsx`, `FoundationBasementPanel.tsx`, `scenarios.test.ts`, `DEFAULT_BUILDING_CONFIG`, `concreteMix.ts`, `applyPillarConfigToAll`, `2. Milestone-by-Milestone Architectural Changes`, `frameIntegration.test.ts`, `detectPillarToPillarBeams`?**
  _High betweenness centrality (0.118) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `BuildingEditor()` (e.g. with `4. Architecture Coverage & Boundary Analysis` and `6. Verification Summary Table`) actually correct?**
  _`BuildingEditor()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **Should `2. Phase-by-Phase Completion Breakdown` be split into smaller, more focused modules?**
  _Cohesion score 0.10526315789473684 - nodes in this community are weakly interconnected._
- **Why does `Module 2: Real-Time 3D WebGL Visualization Engine` connect `3. Comprehensive Module Breakdown` to `VisualEstimator3D.tsx`?**
  _High betweenness centrality (0.092) - this node is a cross-community bridge._