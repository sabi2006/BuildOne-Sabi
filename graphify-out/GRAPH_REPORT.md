# Graph Report - brick-factory  (2026-12-08)

## Corpus Check
- 176 files · ~404,251 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 5 file(s) not represented in the graph (top: (none) 2, .prisma 1, .ico 1)

## Summary
- 1872 nodes · 4509 edges · 110 communities (106 shown, 4 thin omitted)
- Extraction: 91% EXTRACTED · 9% INFERRED · 0% AMBIGUOUS · INFERRED: 385 edges (avg confidence: 0.95)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `bb56ccc0`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- FoundationDesignParams
- integration.ts
- rcDesign.ts
- 2. Phase-by-Phase Completion Breakdown
- Full Building Construction Calculation & Structural Engineering Manual
- NeatPdfDoc
- PHASE 5 – COMPLETE BEAM DEPENDENCY SYSTEM COMPLETION REPORT
- brickCalculator.ts
- beamEdits.ts
- dependencies
- package.json
- TypeScript Configuration
- types.ts
- Brick Factory – Complete Project Documentation & Technical Architecture
- Final Post-Implementation Validation – Brick Factory
- frame.ts
- Call method
- RCC Ring Beam Regression Test Report
- 4. Complete Civil Engineering Mathematical Formulas
- bbs.ts
- FoundationBasementPanel.tsx
- calculateBuildingStructuralSummary
- PREREQUISITES
- spec-judge.md
- VisualEstimator3D.tsx
- NPM Build & Dev Scripts
- CalculatorContext.tsx
- spec-requirements.md
- Tech Stack
- PROCESS
- spec-test.md
- concreteMix.ts
- spec-system-prompt-loader.md
- brickCalculator.test.ts
- spec-impl.md
- PostCSS & Tailwind Setup
- README.md
- AGENTS.md
- CLAUDE.md
- 4. Deep Audit of the 16 Pre-existing Legacy Test Failures
- migration.sql
- foundationLayers.ts
- NeatPdfDoc
- buildingFrame.ts
- designIsolatedFooting
- BRICK FACTORY — FINAL AUDIT REPORT: INDEPENDENT VERIFICATION & DISCREPANCY RECONCILIATION
- BuildingAssembly3D.tsx
- Final Graph Report — Brick Factory Architecture
- 3. Comprehensive Module Breakdown
- 9. Step-by-Step Installation & Run Guide
- Graphify Automation & Developer Guide — Brick Factory
- CalculatorContext.tsx
- 8. REST API Specifications
- 7. Phase 3: Final Implementation Plan & Test Checklist
- geometry3d.ts
- columnTextures.ts
- 4.1 Brick Masonry & Mortar Formulas
- 4.4 Steel Reinforcement Formulas & Physical Derivation
- 4.5 Tributary Area & Column Load Distribution
- BuildingEditor.tsx
- Pillar
- BuildOne (Brick Factory): Technical Documentation
- calculateFloorRccEstimate
- columnAppearance.ts
- 5. The calculation pipeline
- rebarChecks.ts
- Graphify Setup Status — Brick Factory
- Project JSON structure
- columnGeometry.ts
- Phase 2: Structural Dependency Analysis — Pillar Dimension Update
- foundationDesignService.ts
- framer-motion
- Floor
- 3. Subsystem Architectural Relationships
- lateral.ts
- lateralFoundation.test.ts
- three
- VisualEstimatorResults.tsx
- 2. Implemented Capabilities & File Changes
- [id]/route.ts
- calculateProject
- FoundationBasement3D.tsx
- PHASE 5 STAGE 1 – TEST EXECUTION CONSISTENCY & FINAL VERIFICATION REPORT
- 3. Core Dependency Rules & Verification
- react
- Phase 4 – Beam Dependency Analysis (Architecture Audit)
- next
- frameIntegration.test.ts
- FoundationBasementPanel.tsx
- calculatePlasterEstimate
- detectPillarToPillarBeams
- floorBeams.ts
- structuralCalculationService.ts
- FoundationReport.tsx
- 2. Milestone-by-Milestone Architectural Changes
- stability.ts
- plinthMasonryIntegration.test.ts
- Wall
- boq.test.ts
- 5. Confirmed Bugs
- 3. Verification of Requirements
- BRICK FACTORY – PHASE 5, STAGE 1 REPORT
- SLAB IMPLEMENTATION REPORT
- Key Results:
- 3. Material Calculations Domain Entities (Composite & Mapped)
- 4.3 RCC Concrete Volumetric Formulas & Aggregates
- 2. Phase-by-Phase Completion Breakdown
- ScrollStoryScene.tsx
- StructurePreview3D.tsx
- scenarios.test.ts

## God Nodes (most connected - your core abstractions)
1. `calculateProject()` - 89 edges
2. `BuildingEditor()` - 67 edges
3. `calculateBuildingStructuralSummary()` - 59 edges
4. `VisualEstimator3D()` - 44 edges
5. `Pillar` - 43 edges
6. `toMeters()` - 42 edges
7. `BuildingConfig` - 37 edges
8. `react` - 37 edges
9. `BuildingModel` - 33 edges
10. `useCalculator()` - 30 edges

## Surprising Connections (you probably didn't know these)
- `File 1: `src/lib/brickCalculator.ts`` --references--> `Pillar`  [INFERRED]
  FINAL_INTEGRATION_REVIEW.md → src/lib/brickCalculator.ts
- `File 1: `src/lib/brickCalculator.ts`` --references--> `Pillar`  [INFERRED]
  PILLAR_DEPENDENCY_ANALYSIS.md → src/lib/brickCalculator.ts
- `Bug 6: Inconsistent Pillar Coordinates in 3D Beam Detection (`floorPillars` vs. `effectivePillars`)` --references--> `detectPillarToPillarBeams()`  [INFERRED]
  BEAM_DEPENDENCY_ANALYSIS.md → src/lib/brickCalculator.ts
- `Task 2: Beam Endpoint Alignment with Shifted Pillars` --references--> `detectPillarToPillarBeams()`  [INFERRED]
  PHASE5_STAGE1_REPORT.md → src/lib/brickCalculator.ts
- `Detailed Subsystem Interactions:` --references--> `detectPillarToPillarBeams()`  [INFERRED]
  PILLAR_DEPENDENCY_ANALYSIS.md → src/lib/brickCalculator.ts

## Import Cycles
- 3-file cycle: `src/lib/foundation/rcDesign.ts -> src/lib/structuralCalculationService.ts -> src/lib/rebarChecks.ts -> src/lib/foundation/rcDesign.ts`

## Communities (110 total, 4 thin omitted)

### Community 0 - "FoundationDesignParams"
Cohesion: 0.08
Nodes (9): col, col, flat, designCombinedFooting(), FoundationColumnInput, FoundationDesignParams, grid, PileInvestigationData (+1 more)

### Community 1 - "integration.ts"
Cohesion: 0.18
Nodes (17): Props, BBSResult, BuildingFrameLateralResult, BuildingFrameResult, FoundationSystem, Geometry3DArgs, FoundationBasementIntegration, IntegrationArgs (+9 more)

### Community 2 - "rcDesign.ts"
Cohesion: 0.18
Nodes (11): BarsPerMetre, CrackWidthResult, ES_MPA, FCK_MPA, muLimCoefficient(), RCC_UNIT_WEIGHT, SIGMA_CBC_MPA, TAU_C_PT (+3 more)

### Community 3 - "2. Phase-by-Phase Completion Breakdown"
Cohesion: 0.17
Nodes (11): 1. Executive Summary, 3. Comprehensive Automated Test Matrix, 4.1 Verified in Source & Headless Automated Tests, 4.2 Explicit Limitations / Tests Not Performed in Interactive Browser Window, 4. Browser UI & Visual Verification Review, 5.1 Architecture & Analysis Documents, 5.2 Automated Test Scripts Created, 5.3 Modified Core Source Files (+3 more)

### Community 4 - "Full Building Construction Calculation & Structural Engineering Manual"
Cohesion: 0.05
Nodes (41): 13.1 Dead Load Intensities (IS 875 Part 1), 13.2 Imposed Live Loads (IS 875 Part 2), 13.3 Multi-Storey Accumulation, 1.1 Physical Solid Clay Brick, 1.2 The Mortar Joint Cushion, 1.3 Nominal Brick Unit Dimensions, 1.4 Bricks Per Cubic Meter, 1. Executive Summary & System Architecture (+33 more)

### Community 6 - "PHASE 5 – COMPLETE BEAM DEPENDENCY SYSTEM COMPLETION REPORT"
Cohesion: 0.33
Nodes (5): 1. Executive Summary, 3. Verification Test Results (Stage B5), 4. Structural Engineering Disclaimer, 5. Phase B Sign-Off, PHASE 5 – COMPLETE BEAM DEPENDENCY SYSTEM COMPLETION REPORT

### Community 7 - "brickCalculator.ts"
Cohesion: 0.07
Nodes (34): 3.6 Column Stub Volume Consistency, ApplyPillarConfigOptions, ApplyPillarConfigResult, BeamColumnJointValidation, BOQProductItem, BrickSizeConfig, BuildingBOQSummary, calculatePlasterSurfaceMaterials() (+26 more)

### Community 8 - "beamEdits.ts"
Cohesion: 0.06
Nodes (58): BeamGeometry(), BeamGeometrySpec, buildBeamGeometry(), meshVolume(), dims, BeamEditorPanel(), Num(), Props (+50 more)

### Community 9 - "dependencies"
Cohesion: 0.12
Nodes (16): dependencies, clsx@^2.1.1, framer-motion@^13.1.0, lenis@^1.1.20, lucide-react@^1.31.0, nodemailer@^9.0.5, react@19.2.8, tailwind-merge@^3.6.0 (+8 more)

### Community 10 - "package.json"
Cohesion: 0.09
Nodes (27): eslintConfig, devDependencies, eslint@^9, eslint-config-next@16.3.1, prisma@^5.22.0, tailwindcss@^4, @tailwindcss/postcss@^4, @types/node@^20.19.43 (+19 more)

### Community 11 - "TypeScript Configuration"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 12 - "types.ts"
Cohesion: 0.08
Nodes (46): analyseWallPanel(), barsWithCrackControl(), BasementDesignInput, BasementDesignOptions, BasementDesignResult, BasementElementResult, BasementRebarLayer, BasementStabilityResult (+38 more)

### Community 13 - "Brick Factory – Complete Project Documentation & Technical Architecture"
Cohesion: 0.18
Nodes (10): 10. Engineering Safety & Code Compliance Disclaimer, 1. Executive Summary & Core Value Proposition, 2. High-Level System Architecture, 5. Complete Technology Stack, 6. Complete Repository Directory & File Structure, 7. Database Schema & Prisma Data Models, BuildOne (Brick Factory) – Complete Project Documentation & Technical Architecture, Table of Contents (+2 more)

### Community 14 - "Final Post-Implementation Validation – Brick Factory"
Cohesion: 0.14
Nodes (13): 1. Executive Summary, 3. Complete Test Suites Execution, 4. Git Diff Audit, 5.1 Save / Load & Serialization, 5.2 Floor Switching & Active State, 5.3 Pillar Overrides & Continuous Shafts, 5.4 Beams, Slabs, and Foundations, 5. End-to-End Architectural Capability Verification (+5 more)

### Community 15 - "frame.ts"
Cohesion: 0.10
Nodes (30): choleskyBackSolve(), choleskyFactor(), cross(), dot(), equivalentLoadLocal(), FrameError, FrameMember, FrameModel (+22 more)

### Community 16 - "Call method"
Cohesion: 0.07
Nodes (27): 0.Initialize, 1. Requirement Gathering, 2. Create Feature Design Document, 3. Create Task List, Call method, Create New Design - spec-design, Create New Tasks - spec-tasks, Create Requirements - spec-requirements (+19 more)

### Community 17 - "RCC Ring Beam Regression Test Report"
Cohesion: 0.14
Nodes (13): 1. Executive Summary, 1. Single Beam Rendering & Elimination of "Double Bubble", 2. Elimination of Bent / Slanted Beams, 2. Test Scenarios and Results, 3. Detailed Verification of Requirements, 3. Pillar-Size-Dependent Beam Width Consistency, 4. Methodological Note on Visual 3D Inspection, 4. Slab Alignment & Elevation Continuity (+5 more)

### Community 18 - "4. Complete Civil Engineering Mathematical Formulas"
Cohesion: 0.17
Nodes (12): 4.2 Plastering Formulas (IS 1200 Part XII), 4.6 Dynamic Column Section & Axial Strength (IS 456 Cl. 39.3), 4.7 Foundation Excavation, PCC Base & Footing Pad Sizing, 4.8 Labor Productivity & Rate Takeoff, 4.9 Bill of Quantities (BOQ) & Financial Cost Structure, 4. Complete Civil Engineering Mathematical Formulas, A. Concentric Isolated Footing Sizing, A. Opening Deduction Rules (IS 1200 Part XII Clause 4.1) (+4 more)

### Community 19 - "bbs.ts"
Cohesion: 0.17
Nodes (20): ALLOWED_BAR_DIAMETERS_MM, BarShape, BBSOptions, BBSRow, buildBasementBBS(), buildBBS(), buildFoundationBBS(), lapLengthCompressionMm() (+12 more)

### Community 20 - "FoundationBasementPanel.tsx"
Cohesion: 0.15
Nodes (25): 5.5 Levels used by 3D, BOQ and the section drawing, computePlinthMasonry(), groundFloorBeamAreaM2(), groundFloorPillars(), groundFloorWallRuns(), PlinthMasonryResult, BAR_AREA(), ceilTo() (+17 more)

### Community 21 - "calculateBuildingStructuralSummary"
Cohesion: 0.21
Nodes (12): 1. `src/lib/structuralCalculationService.ts`, 2. File-by-File Changes, 2. `src/components/calculator/CalculatorContext.tsx`, 3. `src/lib/brickCalculator.ts`, 4. `src/components/calculator/BuildingEditor.tsx`, cfg, summary(), calculateBuildingStructuralSummary() (+4 more)

### Community 22 - "PREREQUISITES"
Cohesion: 0.15
Nodes (12): Business Process Diagram Example (Best Practice), Create New Design Input, Create New Design (task_type: "create"), Data Flow Diagram Example, Design Document Structure, **Important Constraints**, INPUT, PREREQUISITES (+4 more)

### Community 23 - "spec-judge.md"
Cohesion: 0.15
Nodes (12): Design Document, Evaluation Criteria, Evaluation Process, General Evaluation Criteria, **Important Constraints**, INPUT, OUTPUT, PREREQUISITES (+4 more)

### Community 24 - "VisualEstimator3D.tsx"
Cohesion: 0.09
Nodes (29): 3. Dependency Summary Table, Step 7: 3D Pillar and Reinforcement Updates in `VisualEstimator3D.tsx`, CameraController(), getColumnExposedFaces(), MaterialRefresher(), normalizePillarRebarConfig(), PillarRebarCage(), PlasterSurfaceValidation (+21 more)

### Community 25 - "NPM Build & Dev Scripts"
Cohesion: 0.17
Nodes (12): scripts, build, dev, graph:report, graph:status, graph:update, graph:watch, lint (+4 more)

### Community 26 - "CalculatorContext.tsx"
Cohesion: 0.34
Nodes (13): lucide-react, useCalculator(), CalculatorSettingsPanel(), predefinedBricks, BalconyForm(), BuildingForm(), CompoundWallForm(), RoomForm() (+5 more)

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

### Community 31 - "concreteMix.ts"
Cohesion: 0.09
Nodes (29): ICON, inr(), num(), ProductsBudget(), PlasterEstimate, byVolume(), byWeight(), CEMENT_BAG_KG (+21 more)

### Community 32 - "spec-system-prompt-loader.md"
Cohesion: 0.40
Nodes (4): CONSTRAINTS, INPUT, OUTPUT, PROCESS

### Community 33 - "brickCalculator.test.ts"
Cohesion: 0.12
Nodes (33): 1. Executive Summary, 3. Relevant Files and Functions, 4. Synchronization (2D vs. Context vs. 3D), Key Audit Findings, Phase C: Slab Dependency System (C1 – C4), 3.2 Dynamic Footing Generation from Empty Footings Array, Step 6: Beam and Slab Geometry Updates, 3.1 Duplicate Slab Calculation on Topmost Floor (CONFIRMED & RESOLVED) (+25 more)

### Community 34 - "spec-impl.md"
Cohesion: 0.50
Nodes (3): **Important Constraints**, INPUT, PROCESS

### Community 36 - "README.md"
Cohesion: 0.50
Nodes (3): Deploy on Vercel, Getting Started, Learn More

### Community 39 - "4. Deep Audit of the 16 Pre-existing Legacy Test Failures"
Cohesion: 0.12
Nodes (17): 4. Deep Audit of the 16 Pre-existing Legacy Test Failures, Failure 10: Line 2273, Failure 11: Line 2383, Failure 12: Line 2425, Failure 1: Line 1317, Failure 2: Line 1380, Failure 3: Line 1456, Failure 4: Line 1516 (+9 more)

### Community 40 - "migration.sql"
Cohesion: 0.28
Nodes (14): "Cart", Cart_userId_key, "CartItem", "Category", Category_name_key, "Order", "OrderItem", "Product" (+6 more)

### Community 41 - "foundationLayers.ts"
Cohesion: 0.31
Nodes (9): DEFAULT_FOUNDATION_CONFIG, areaAt(), foundationLayerTotals(), PitGeometry, PitLayerQuantities, pitLayerQuantities(), slicedVolume(), SoilStratum (+1 more)

### Community 42 - "NeatPdfDoc"
Cohesion: 0.11
Nodes (18): 1. Methodological Source of Truth & Verification Standards, 4.10 `Review`, 4.1 `User`, 4.3 `Product`, 4.4 `Category`, 4.5 `ProductImage`, 4.6 `Cart`, 4.7 `CartItem` (+10 more)

### Community 43 - "buildingFrame.ts"
Cohesion: 0.15
Nodes (15): analyseBuildingFrame(), bayEdgeLoad(), BuildingFrameBay, BuildingFrameBeam, BuildingFrameColumn, BuildingFrameInput, EdgeProfile, FrameColumnForces (+7 more)

### Community 44 - "designIsolatedFooting"
Cohesion: 0.27
Nodes (29): availablePressure(), baseElement(), ceilTo(), commonChecks(), criticalPerimeter(), designContinuousFooting(), designCustomFooting(), designFoundation() (+21 more)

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

### Community 51 - "CalculatorContext.tsx"
Cohesion: 0.15
Nodes (10): CalculatorContext, CalculatorProvider(), createDefaultWall(), defaultBrick, defaultSettings, DifficultyLevel, TabMode, CalculatorMode (+2 more)

### Community 52 - "8. REST API Specifications"
Cohesion: 0.33
Nodes (6): 1. `GET /api/projects`, 2. `POST /api/projects`, 3. `GET /api/projects/[id]`, 4. `DELETE /api/projects/[id]`, 5. `POST /api/bulk-orders`, 8. REST API Specifications

### Community 53 - "7. Phase 3: Final Implementation Plan & Test Checklist"
Cohesion: 0.13
Nodes (15): 7.1 Cross-Impact Analysis: Interoperability with Recent RCC Ring Beam Fixes, 7.3 Detailed Solution Design for Each Confirmed Issue, 7.4 File-by-File Implementation Plan, 7.5 Safe Phased Implementation Sequence, 7. Phase 3: Final Implementation Plan & Test Checklist, Detailed Subsystem Interactions:, File 1: `src/lib/brickCalculator.ts`, File 2: `src/components/calculator/CalculatorContext.tsx` (+7 more)

### Community 54 - "geometry3d.ts"
Cohesion: 0.12
Nodes (25): 5.4 Basement (`foundation/basementDesignService.ts`), buildFoundationBasementQuantities(), priceFoundationBasement(), r3(), barPositions(), box(), BoxSpec, buildFoundation3DModel() (+17 more)

### Community 55 - "columnTextures.ts"
Cohesion: 0.50
Nodes (3): cache, getColumnTexture(), ColumnTexture

### Community 56 - "4.1 Brick Masonry & Mortar Formulas"
Cohesion: 0.50
Nodes (4): 4.1 Brick Masonry & Mortar Formulas, A. Nominal Brick Dimensions (Accounting for 10 mm Mortar Bed), B. Net Masonry Wall Volume & Brick Count, C. Mortar Volume, Cement Bags & Sand

### Community 57 - "4.4 Steel Reinforcement Formulas & Physical Derivation"
Cohesion: 0.50
Nodes (4): 4.4 Steel Reinforcement Formulas & Physical Derivation, A. Standard Unit Weight Formula, B. Quick Unit Weight Reference Table, C. Cutting Length & Stirrup Formulas

### Community 58 - "4.5 Tributary Area & Column Load Distribution"
Cohesion: 0.50
Nodes (4): 4.5 Tributary Area & Column Load Distribution, A. Floor & Roof Load Intensity, B. Wall Masonry Line Load, C. Accumulated Column Service Load ($P$)

### Community 59 - "BuildingEditor.tsx"
Cohesion: 0.06
Nodes (70): CustomWallMeshWrapper(), BuildingEditor(), BuildingEditorProps, nowMs(), Tool, uniqueIdSuffix(), addCustomBeam(), BeamOpResult (+62 more)

### Community 60 - "Pillar"
Cohesion: 0.17
Nodes (15): 2.5 `Pillar` / Column & `verticalColumnId` Multi-Floor Behavior, 2.6 `Footing` / Foundation, Verified Behavior of `verticalColumnId` Across Multiple Floors, 4. Architecture Coverage & Boundary Analysis, Identified Boundaries & Limitations:, 7.2 Architectural Strategy & Data Model Contracts, Contract 1: `Pillar` Type Definition Enhancement, Contract 2: Rule of Precedence & State Transition Machine (+7 more)

### Community 61 - "BuildOne (Brick Factory): Technical Documentation"
Cohesion: 0.06
Nodes (23): 10. Testing, 11. Build, run and deploy, 12. Code map (where things live), 14. Known limits and open items, 15. Glossary, 1. What the application does, 2.1 Layers, 2.2 Key design decision: one model (+15 more)

### Community 62 - "calculateFloorRccEstimate"
Cohesion: 0.20
Nodes (9): 1. Executive Summary, 2.1 Interfaces & Defaults, 2. Slab Data Flow & Architecture, 3.2 3D Viewport Disabled Slab Check (CONFIRMED & RESOLVED), 3.3 Top Floor Full Roof Thickness Junction (CONFIRMED & RESOLVED), 3. Discrepancies & Verified Findings, 4. Cross-Module Consistency Table, 5. Verification Checklist (+1 more)

### Community 63 - "columnAppearance.ts"
Cohesion: 0.14
Nodes (17): calculatePillarsRcc(), DEFAULT_RCC_REINFORCEMENT, clamp01(), columnAppearance(), ColumnMaterialInput, columnSurfaceAreaM2(), FINISH_LOOK, hasAppliedFinish() (+9 more)

### Community 64 - "5. The calculation pipeline"
Cohesion: 0.20
Nodes (12): 5.1 Structural engine (`structuralCalculationService.ts`), 5.2 Frame analysis (`foundation/frame.ts`, `buildingFrame.ts`), 5.3 Foundation design (`foundation/foundationDesignService.ts`), 5.6 Bar bending schedule (`foundation/bbs.ts`), 5.7 Concrete mixing (`concreteMix.ts`), 5.8 Plaster (`brickCalculator.ts`), 5.9 BOQ and budget, 5. The calculation pipeline (+4 more)

### Community 65 - "rebarChecks.ts"
Cohesion: 0.15
Nodes (19): pillars, summary(), walls, cfg, coords, design(), col(), barArea() (+11 more)

### Community 66 - "Graphify Setup Status — Brick Factory"
Cohesion: 0.25
Nodes (7): 1. Executive Setup Summary, 2. Configuration & Artifacts Inspection, 3. Code Change Detection Audit, A. Graphify Directory Structure (`graphify-out/`), Automatic Detection vs. Automatic Regeneration:, B. Agent & IDE Configuration Files, Graphify Setup Status — Brick Factory

### Community 67 - "Project JSON structure"
Cohesion: 0.29
Nodes (6): 1. How a project is stored, 2. Shape, 3. Relationships, 4. Conventions, 5. About the sample file, Project JSON structure

### Community 68 - "columnGeometry.ts"
Cohesion: 0.21
Nodes (13): buildColumnGeometry(), ColumnGeometry(), specialColumnPlanPoints(), columnInclineM(), columnSectionAreaM2(), ColumnSectionKind, columnSectionPolygon(), columnSectionProperties() (+5 more)

### Community 69 - "Phase 2: Structural Dependency Analysis — Pillar Dimension Update"
Cohesion: 0.15
Nodes (12): 1. Executive Summary & Dependency Flow Diagram, 4. Discrepancies, Missing Dependencies & Potential Bugs, 6. Verification Summary Table, 8.1 Summary of Implemented Changes, 8.2 Execution Results for the Seven Phase 3 Checklist Test Cases, 8.3 2D & 3D Synchronization and Material Calculations Verification, 8. Phase 3 Actual Implementation & Verification Results, Discrepancy 1: Upper-Floor Pillars Bypassed in `BuildingEditor.tsx` Local State (+4 more)

### Community 70 - "foundationDesignService.ts"
Cohesion: 0.09
Nodes (29): col, COMMON_ASSUMPTIONS, CustomFootingConfig, customFootingPolygon(), FootingBarOverride, FoundationDesignOptions, gridSpans(), overlapClusters() (+21 more)

### Community 71 - "framer-motion"
Cohesion: 0.14
Nodes (7): framer-motion, BulkOrdersPage(), CheckCircle2(), WhatsAppIcon(), products, fadeInUp, staggerContainer

### Community 72 - "Floor"
Cohesion: 0.11
Nodes (29): 11. Recommended Fix Plan, 2.1 `BuildingModel`, 2.2 `Floor`, 2.3 `Wall`, 2.4 `Opening`, 2.7 `StructuralBeam` / RCC Ring Beam, 2.8 `StructuralBay` / Slab, 2. Structural Domain Entities (+21 more)

### Community 73 - "3. Subsystem Architectural Relationships"
Cohesion: 0.15
Nodes (12): 1. Domain Model Overview, 2. Core Entities & Structural Class Diagram, 3.1. Pillars & Continuous Column Shafts, 3.2. Structural Beams & Frame Span Detection, 3.3. RCC Slabs & Roof Slabs, 3.4. Foundations & Dynamic Isolated Footings, 3.5. 2D CAD Editor & 3D Visualization Synchronization, 3.6. State Management & Serialization (+4 more)

### Community 74 - "lateral.ts"
Cohesion: 0.21
Nodes (16): BuildingFrameLateral, add(), columnCombinations(), designHorizontalCoefficient(), distributeBaseShear(), fundamentalPeriod(), SeismicDirectionResult, seismicFloorWeightKn() (+8 more)

### Community 75 - "lateralFoundation.test.ts"
Cohesion: 0.22
Nodes (8): BASE, cb(), gravityCombos(), INNER4, project(), Pts, run(), SEIS

### Community 76 - "three"
Cohesion: 0.19
Nodes (13): @react-three/drei@^10.7.8, @react-three/fiber@^9.7.0, three@^0.185.1, @react-three/drei, @react-three/fiber, three, ArchitecturalBrick(), BrickAssembly() (+5 more)

### Community 77 - "VisualEstimatorResults.tsx"
Cohesion: 0.19
Nodes (22): 3.4 `Mortar`, 3.6 `Sand` / Fine Aggregate, 4.2 `SavedProject` (Non-Relational Document Persistence Link), CalculatorState, ProjectHistoryModal(), ProjectHistoryModalProps, SaveProjectModal(), SaveProjectModalProps (+14 more)

### Community 78 - "2. Implemented Capabilities & File Changes"
Cohesion: 0.15
Nodes (12): Failure 7: Column Stub Addition and Deletion Independence, 1. Overview, 2.1 Dynamic Auto-Generation with Empty Arrays (`src/lib/brickCalculator.ts`), 2.2 Default Fallback for `calculateProject` Arguments (`src/lib/brickCalculator.ts`), 2.3 Storey Override Isolation, 2.4 Column Stub Volume and Material Aggregation, 2.5 Multi-Floor Tributary Load Integration, 2. Implemented Capabilities & File Changes (+4 more)

### Community 79 - "[id]/route.ts"
Cohesion: 0.20
Nodes (5): @prisma/client@^5.22.0, @prisma/client, Params, globalForPrisma, prisma

### Community 80 - "calculateProject"
Cohesion: 0.12
Nodes (29): 5. Architectural Communities & Navigation Hubs, 2. Investigation of the 11 Legacy Test Failures (`brickCalculator.test.ts`), Failure 1: Separation of RCC Ring Beam & Brick Wall, Failure 2: Multi-Floor Brick Count & Cost with Floor Isolation, Failure 3: M20 Material Split & CFT Conversions (127.06 m³), Failure 4: Aligned Isolated Footing Auto-Generation Dimensions, Failure 5: Footing Layer-by-Layer Volume & Cost Total Match, Failure 6: Foundation Isolation to Ground Floor in Multi-Floor Projects (+21 more)

### Community 81 - "FoundationBasement3D.tsx"
Cohesion: 0.23
Nodes (11): 13. How to extend, BAR_COLOR, FoundationBasement3D(), FrustumGeometry(), InstancedBars(), KIND_COLOR, PrismGeometry(), Props (+3 more)

### Community 82 - "PHASE 5 STAGE 1 – TEST EXECUTION CONSISTENCY & FINAL VERIFICATION REPORT"
Cohesion: 0.17
Nodes (11): 1. Executive Summary & Verification Status, 2.1 Why Direct Execution of `brickCalculator.test.ts` Exited with Code 1, 2.2 Inspection of `scratch/run_brick_tests.js`, 2. Test Execution Harness & Exit Code Inspection, 3. Comprehensive Test Suite Execution Matrix, 5. Phase 5 Stage 1 Core Verification Results, 6. Verification Sign-Off & Next Steps, Architectural Details Verified: (+3 more)

### Community 83 - "3. Core Dependency Rules & Verification"
Cohesion: 0.20
Nodes (9): 1. Executive Summary, 2. Foundation Data Flow Architecture, 3.1 Ground-Floor Isolation, 3.3 Dynamic Sizing vs Pillar Dimensions & Soil SBC, 3.4 Storey Override Decoupling, 3.5 One Footing Per Pillar & Idempotency, 3. Core Dependency Rules & Verification, 4. Test Verification Summary (+1 more)

### Community 84 - "react"
Cohesion: 0.29
Nodes (11): react, CalculatorContent(), CalculatorPage(), ModeSwitch(), AIAnalysisResults(), AIAnalysisResultsProps, AIDetectedDetails, ImageUpload() (+3 more)

### Community 85 - "Phase 4 – Beam Dependency Analysis (Architecture Audit)"
Cohesion: 0.20
Nodes (9): 10. Missing Test Cases, 13. Test & Verification Status, 4. Dependency Map, 6. Potential Risks, 7. Structural Calculation Limitations (IS 456:2000 Audit), 8. 2D vs. 3D vs. Structural Calculations Comparison, 9. Multi-Floor Behavior, Phase 4 – Beam Dependency Analysis (Architecture Audit) (+1 more)

### Community 86 - "next"
Cohesion: 0.18
Nodes (8): nextConfig, next@16.3.1, next, inter, metadata, RootLayout(), Navbar(), SmoothScroll()

### Community 87 - "frameIntegration.test.ts"
Cohesion: 0.25
Nodes (8): FRAME, GRID9, INNER4, project(), Pts, run(), TRIB, PARAPET_LINE_LOAD_KN_M

### Community 88 - "FoundationBasementPanel.tsx"
Cohesion: 0.23
Nodes (13): 8. Persistence and API, CONCRETE_GRADES, FoundationBasementPanel(), num(), NumField(), Section(), SelectField(), STEEL_GRADES (+5 more)

### Community 89 - "calculatePlasterEstimate"
Cohesion: 0.13
Nodes (13): 0.1 Brand and pages, 0.2 Structural Config (modal) inputs that drive the whole build, 0.3 Calculation and design modules added since v1 (all under `src/lib/`), 0.4 Rules the code follows, 0.5 Known limits (honest list), 0.6 Quality gates and commands, 0. Current State (December 2026): read this first, DEFAULT_PLASTER_CONFIG (+5 more)

### Community 90 - "detectPillarToPillarBeams"
Cohesion: 0.18
Nodes (13): 12. Phase 5 Implementation Plan (Safe, Ordered, Step-by-Step), 1. Creation and Storage, 2. Complete Beam Data Flow, 2. Update and Deletion, 3. Association with Pillars and Floors, 5. Passing into Structural Calculations, 6. Material and Cost Estimates, Stage 1: Core Geometry Engine & Estimation De-duplication (+5 more)

### Community 91 - "floorBeams.ts"
Cohesion: 0.27
Nodes (7): beamStripsAreaInRect(), clippedLength(), PlanBeam, PlanPoint, PlanRect, rect, unionArea()

### Community 92 - "structuralCalculationService.ts"
Cohesion: 0.10
Nodes (33): BeamRebarEditor(), BuildingDetailsConfig, StructuralConfigModal(), StructuralConfigModalProps, VisualEstimatorResults(), VisualEstimatorResultsProps, RCCRingBeamConfig, Unit (+25 more)

### Community 93 - "FoundationReport.tsx"
Cohesion: 0.13
Nodes (28): react-dom@19.2.8, react-dom, BasementElementCard(), ChecksTable(), fmt(), FoundationElementCard(), FoundationReport(), KV() (+20 more)

### Community 94 - "2. Milestone-by-Milestone Architectural Changes"
Cohesion: 0.18
Nodes (12): 1. Metrics Evolution Across Architectural Milestones, 2. Milestone-by-Milestone Architectural Changes, 3. Structural Bottlenecks & Anti-Patterns Eliminated, 4. Remaining Architectural Risks & Forward Roadmap, Graphify Changelog — Brick Factory Architecture Evolution, Version 1.0 (November 6, 2026 — Commit `9a4f210`) — *Initial Pre-Audit Baseline*, Version 2.0 (November 13, 2026 — Commit `f83e201`) — *Pillar Continuity Architecture*, Version 2.5 (November 14, 2026 — Commit `238eabe2`) — *Beam & Slab Integration* (+4 more)

### Community 95 - "stability.ts"
Cohesion: 0.36
Nodes (8): footingStabilityChecks(), settlementCheck(), elasticSettlementMm(), I_RIGID, overturningCheck(), rigidInfluenceFactor(), slidingFactorOfSafety(), upliftCheck()

### Community 96 - "plinthMasonryIntegration.test.ts"
Cohesion: 0.47
Nodes (3): proj(), project(), wall()

### Community 97 - "Wall"
Cohesion: 0.21
Nodes (11): 4.1 `BuildingModel` (client, `brickCalculator.ts`), 4.2 `BuildingConfig` (`structuralCalculationService.ts`), 4.3 Database (`prisma/schema.prisma`), 4. Data model, 3.3 `Brick`, brickColors, brickMaterial, SharedBrickWallProps (+3 more)

### Community 98 - "boq.test.ts"
Cohesion: 0.33
Nodes (4): LEGACY_BACKFILL_RATE_PER_M3, fd, project(), run()

### Community 99 - "5. Confirmed Bugs"
Cohesion: 0.25
Nodes (8): 5. Confirmed Bugs, Bug 1: Hardcoded 9" × 12" Beam Cross-Section in Structural Calculations, Bug 2: Wall-Length-Based Beam Volume Calculation (Missing Open Spans & Overcounting Partitions), Bug 3: Double-Counting of Concrete and Steel Volume (Full RCC Top + Floor RCC Slab), Bug 4: Editing Floor Ring Beam Mutates Top-Level Fallback Model, Bug 5: Complete Omission of 2D Beam Representation in BuildingEditor, Bug 6: Inconsistent Pillar Coordinates in 3D Beam Detection (`floorPillars` vs. `effectivePillars`), Bug 7: Overzealous Frame Suppression Suppressing Ring Beams on Real Masonry Walls

### Community 100 - "3. Verification of Requirements"
Cohesion: 0.09
Nodes (22): 1. Executive Summary, 1. Ground-Floor Pillar Resizing Updates Continuous Upper Floors in 2D Editor, 2. 3D Viewport Displays Continuous Column Dimensions, 2. Git Diff Review of the Five Changed Files, 3. Storey Override Toggle Enables/Disables Independent Floor Sizing, 3. Verification of Requirements, 4. Test Results Breakdown, 4. Undo/Redo Restores Pillar Dimensions and Override State (+14 more)

### Community 101 - "BRICK FACTORY – PHASE 5, STAGE 1 REPORT"
Cohesion: 0.13
Nodes (17): 1. Executive Summary, 1. Static Type Integrity Check, 2. Changed Files, 2. Phase 5 Stage 1 Automated Test Suite, 3. Detailed Implementation Trace, 3. Phase 3 Checklist Regression Tests, 4. Test Evidence & Verification Results, 5. Regression Check Confirmation (+9 more)

### Community 102 - "SLAB IMPLEMENTATION REPORT"
Cohesion: 0.15
Nodes (12): Failure 14: Line 3260, Failure 15: Line 3722 & Failure 16: Line 3810, Suite 5: RCC Frame First + Brick Infill Inside Frame Geometry Validation (3 Failures), 1. Executive Summary, 1. `src/lib/brickCalculator.ts`, 2. Implemented Changes, 2. `src/components/3d/VisualEstimator3D.tsx`, 3. `src/lib/brickCalculator.test.ts` (+4 more)

### Community 103 - "Key Results:"
Cohesion: 0.33
Nodes (5): 1. Executive Summary, 2. Test Execution Matrix, 4. Phase A Sign-Off, Key Results:, MASTER PHASE A – VERIFICATION OF EXISTING IMPLEMENTATIONS

### Community 104 - "3. Material Calculations Domain Entities (Composite & Mapped)"
Cohesion: 0.22
Nodes (11): 3.1 `MaterialEstimate` (Actual: `CalculationResult` & `RCCProjectEstimate`), 3.5 `Cement`, 3.7 `Concrete`, 3.8 `SteelRebar`, 3. Material Calculations Domain Entities (Composite & Mapped), 8.5 Unverified Two-Way vs. One-Way Slab Moment Design, SelectedBeamInfo, SelectedSlabInfo (+3 more)

### Community 105 - "4.3 RCC Concrete Volumetric Formulas & Aggregates"
Cohesion: 0.67
Nodes (3): 4.3 RCC Concrete Volumetric Formulas & Aggregates, A. Dry Volume Conversion Factor, B. Mix Proportions & Material Breakdown

### Community 106 - "2. Phase-by-Phase Completion Breakdown"
Cohesion: 0.29
Nodes (7): 2. Phase-by-Phase Completion Breakdown, Phase A: Baseline Verification & Test Runner Analysis, Phase B: Complete Beam Dependency System (B1 – B5), Phase D: Foundation & Footing Dependency System, Phase E: Cross-Module Integration (15 Relationships), Phase F: Complete Regression & Verification, Phase G: Graphify Architecture Update

### Community 107 - "ScrollStoryScene.tsx"
Cohesion: 0.52
Nodes (6): BrickWall(), BuildingStructure(), RoomStructure(), SceneOrchestrator(), ScrollStoryScene(), SingleBrick()

### Community 108 - "StructurePreview3D.tsx"
Cohesion: 0.83
Nodes (3): SharedBrickWall(), CameraController(), StructurePreview3D()

### Community 109 - "scenarios.test.ts"
Cohesion: 0.25
Nodes (6): CLOSE_PAIR, GRID9, INNER4, project(), Pts, run()

## Knowledge Gaps
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `calculateProject()` connect `calculateProject` to `integration.ts`, `brickCalculator.ts`, `FoundationBasementPanel.tsx`, `calculateBuildingStructuralSummary`, `VisualEstimator3D.tsx`, `brickCalculator.test.ts`, `4. Deep Audit of the 16 Pre-existing Legacy Test Failures`, `Graphify Automation & Developer Guide — Brick Factory`, `CalculatorContext.tsx`, `7. Phase 3: Final Implementation Plan & Test Checklist`, `geometry3d.ts`, `BuildingEditor.tsx`, `Pillar`, `BuildOne (Brick Factory): Technical Documentation`, `5. The calculation pipeline`, `Phase 2: Structural Dependency Analysis — Pillar Dimension Update`, `lateralFoundation.test.ts`, `2. Implemented Capabilities & File Changes`, `3. Core Dependency Rules & Verification`, `frameIntegration.test.ts`, `FoundationBasementPanel.tsx`, `structuralCalculationService.ts`, `FoundationReport.tsx`, `2. Milestone-by-Milestone Architectural Changes`, `plinthMasonryIntegration.test.ts`, `boq.test.ts`, `3. Verification of Requirements`, `2. Phase-by-Phase Completion Breakdown`, `scenarios.test.ts`?**
  _High betweenness centrality (0.148) - this node is a cross-community bridge._
- **Are the 42 inferred relationships involving `calculateProject()` (e.g. with `3. Relevant Files and Functions` and `4. Synchronization (2D vs. Context vs. 3D)`) actually correct?**
  _`calculateProject()` has 42 INFERRED edges - model-reasoned connections that need verification._
- **Should `FoundationDesignParams` be split into smaller, more focused modules?**
  _Cohesion score 0.08045977011494253 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `beamEdits.ts`, `dependencies`, `package.json`, `VisualEstimator3D.tsx`, `CalculatorContext.tsx`, `concreteMix.ts`, `BuildingAssembly3D.tsx`, `CalculatorContext.tsx`, `BuildingEditor.tsx`, `BuildOne (Brick Factory): Technical Documentation`, `columnGeometry.ts`, `framer-motion`, `three`, `VisualEstimatorResults.tsx`, `FoundationBasement3D.tsx`, `next`, `FoundationBasementPanel.tsx`, `structuralCalculationService.ts`, `FoundationReport.tsx`, `Wall`, `ScrollStoryScene.tsx`, `StructurePreview3D.tsx`?**
  _High betweenness centrality (0.084) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `BuildingEditor()` (e.g. with `4. Architecture Coverage & Boundary Analysis` and `6. Verification Summary Table`) actually correct?**
  _`BuildingEditor()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **Should `Full Building Construction Calculation & Structural Engineering Manual` be split into smaller, more focused modules?**
  _Cohesion score 0.047619047619047616 - nodes in this community are weakly interconnected._
- **Why does `splitWallByPillars()` connect `BuildingEditor.tsx` to `brickCalculator.test.ts`, `Full Building Construction Calculation & Structural Engineering Manual`, `brickCalculator.ts`, `calculateProject`, `3. Comprehensive Module Breakdown`, `FoundationBasementPanel.tsx`, `VisualEstimator3D.tsx`?**
  _High betweenness centrality (0.060) - this node is a cross-community bridge._