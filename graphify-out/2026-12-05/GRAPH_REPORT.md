# Graph Report - brick-factory  (2026-12-02)

## Corpus Check
- 167 files · ~385,630 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 5 file(s) not represented in the graph (top: (none) 2, .prisma 1, .ico 1)

## Summary
- 1790 nodes · 4272 edges · 99 communities (94 shown, 5 thin omitted)
- Extraction: 92% EXTRACTED · 8% INFERRED · 0% AMBIGUOUS · INFERRED: 331 edges (avg confidence: 0.95)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `8dfad4ba`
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
- calculateBuildingStructuralSummary
- Pillar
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
- NeatPdfDoc
- columnAppearance.ts
- PREREQUISITES
- spec-judge.md
- VisualEstimator3D.tsx
- NPM Build & Dev Scripts
- CalculatorContext.tsx
- spec-requirements.md
- Tech Stack
- PROCESS
- spec-test.md
- 3. Material Calculations Domain Entities (Composite & Mapped)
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
- buildingFrame.ts
- designIsolatedFooting
- BRICK FACTORY — FINAL AUDIT REPORT: INDEPENDENT VERIFICATION & DISCREPANCY RECONCILIATION
- BuildingAssembly3D.tsx
- calculateDynamicPillarFooting
- 3. Comprehensive Module Breakdown
- 9. Step-by-Step Installation & Run Guide
- Graphify Automation & Developer Guide — Brick Factory
- ConcreteGrade
- 8. REST API Specifications
- 7. Phase 3: Final Implementation Plan & Test Checklist
- geometry3d.ts
- FoundationReport.tsx
- 4.1 Brick Masonry & Mortar Formulas
- 4.4 Steel Reinforcement Formulas & Physical Derivation
- 4.5 Tributary Area & Column Load Distribution
- editorBulkOps.ts
- polygon.ts
- EditHistory
- SLAB DEPENDENCY ANALYSIS
- lateralFoundation.test.ts
- calculateRccMaterialsFromVolume
- rcDesign.ts
- Graphify Setup Status — Brick Factory
- projectStorage.ts
- columnGeometry.ts
- columnSegments.ts
- foundationDesignService.ts
- react
- 8. Limitations & Unverified Engineering Relationships
- 3. Subsystem Architectural Relationships
- react
- beamEditOps.ts
- StructurePreview3D.tsx
- Wall
- Foundation Implementation Report
- DEFAULT_BUILDING_CONFIG
- trimWallByPillars
- FoundationBasement3D.tsx
- CalculatorContext.tsx
- scenarios.test.ts
- lucide-react
- 5. Confirmed Bugs
- BeamEditorPanel.tsx
- buildingFrame.test.ts
- concreteMix.ts
- 0. Current State (December 2026): read this first
- WebGLErrorBoundary
- 4.6 Dynamic Column Section & Axial Strength (IS 456 Cl. 39.3)
- StructuralConfigModal.tsx
- calculateProject
- 3. Verification of Requirements
- 4. Test Evidence & Verification Results
- SLAB IMPLEMENTATION REPORT
- detectPillarToPillarBeams
- BuildingEditor.tsx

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
- `Module 2: Real-Time 3D WebGL Visualization Engine` --references--> `splitWallByPillars()`  [INFERRED]
  PROJECT_FULL_DETAILS.md → src/lib/brickCalculator.ts
- `4. Architecture Coverage & Boundary Analysis` --references--> `BuildingEditorProps`  [INFERRED]
  GRAPHIFY_SETUP_STATUS.md → src/components/calculator/BuildingEditor.tsx
- `File 1: `src/lib/brickCalculator.ts`` --references--> `Pillar`  [INFERRED]
  FINAL_INTEGRATION_REVIEW.md → src/lib/brickCalculator.ts
- `Contract 1: `Pillar` Type Definition Enhancement` --references--> `Pillar`  [INFERRED]
  PILLAR_DEPENDENCY_ANALYSIS.md → src/lib/brickCalculator.ts
- `File 1: `src/lib/brickCalculator.ts`` --references--> `Pillar`  [INFERRED]
  PILLAR_DEPENDENCY_ANALYSIS.md → src/lib/brickCalculator.ts

## Import Cycles
- 3-file cycle: `src/lib/foundation/rcDesign.ts -> src/lib/structuralCalculationService.ts -> src/lib/rebarChecks.ts -> src/lib/foundation/rcDesign.ts`

## Communities (99 total, 5 thin omitted)

### Community 0 - "memberDefaults.ts"
Cohesion: 0.22
Nodes (15): clean(), MemberDefaultsSection(), Num(), Props, CommonPillarConfig, ColumnFinish, ColumnType, BEAM_DEFAULT_KEYS (+7 more)

### Community 1 - "integration.ts"
Cohesion: 0.14
Nodes (21): BasementDesignResult, BBSResult, BBSRow, FoundationDesignResult, FoundationSystem, BoxSpec, Geometry3DArgs, pedestalLevels() (+13 more)

### Community 2 - "basementDesignService.ts"
Cohesion: 0.17
Nodes (22): analyseWallPanel(), barsWithCrackControl(), BasementDesignOptions, BasementRebarLayer, BasementStabilityResult, designBasement(), designBaseSlab(), designWallLevel() (+14 more)

### Community 3 - "2. Phase-by-Phase Completion Breakdown"
Cohesion: 0.11
Nodes (17): 1. Executive Summary, 2. Phase-by-Phase Completion Breakdown, 3. Comprehensive Automated Test Matrix, 4.1 Verified in Source & Headless Automated Tests, 4.2 Explicit Limitations / Tests Not Performed in Interactive Browser Window, 4. Browser UI & Visual Verification Review, 5.1 Architecture & Analysis Documents, 5.2 Automated Test Scripts Created (+9 more)

### Community 4 - "Full Building Construction Calculation & Structural Engineering Manual"
Cohesion: 0.05
Nodes (41): 13.1 Dead Load Intensities (IS 875 Part 1), 13.2 Imposed Live Loads (IS 875 Part 2), 13.3 Multi-Storey Accumulation, 1.1 Physical Solid Clay Brick, 1.2 The Mortar Joint Cushion, 1.3 Nominal Brick Unit Dimensions, 1.4 Bricks Per Cubic Meter, 1. Executive Summary & System Architecture (+33 more)

### Community 5 - "structuralCalculationService.ts"
Cohesion: 0.07
Nodes (36): bsm, count(), design(), project(), pillars, summary(), walls, DEFAULT_RCC_RING_BEAM (+28 more)

### Community 6 - "PHASE 5 – COMPLETE BEAM DEPENDENCY SYSTEM COMPLETION REPORT"
Cohesion: 0.33
Nodes (5): 1. Executive Summary, 3. Verification Test Results (Stage B5), 4. Structural Engineering Disclaimer, 5. Phase B Sign-Off, PHASE 5 – COMPLETE BEAM DEPENDENCY SYSTEM COMPLETION REPORT

### Community 7 - "brickCalculator.ts"
Cohesion: 0.06
Nodes (38): 3.2 `SoilConfig` (Actual: `SoilMetadata`, `SoilClassification`, & `FoundationConfig`), ApplyPillarConfigOptions, ApplyPillarConfigResult, BeamColumnJointValidation, BrickSizeConfig, calculateBuildingBOQ(), calculatePillarMetrics(), CategoryCostItem (+30 more)

### Community 8 - "calculateBuildingStructuralSummary"
Cohesion: 0.09
Nodes (39): BeamGeometry(), BeamGeometrySpec, buildBeamGeometry(), meshVolume(), dims, APPLIED, applyBeamEdits(), BeamDims (+31 more)

### Community 9 - "Pillar"
Cohesion: 0.16
Nodes (23): 11. Recommended Fix Plan, 2.1 `BuildingModel`, 2.2 `Floor`, 2.5 `Pillar` / Column & `verticalColumnId` Multi-Floor Behavior, 2.6 `Footing` / Foundation, 2.7 `StructuralBeam` / RCC Ring Beam, 2.8 `StructuralBay` / Slab, 2. Structural Domain Entities (+15 more)

### Community 10 - "package.json"
Cohesion: 0.06
Nodes (43): eslintConfig, dependencies, clsx@^2.1.1, lucide-react@^1.31.0, next@16.3.1, nodemailer@^9.0.5, react@19.2.8, react-dom@19.2.8 (+35 more)

### Community 11 - "TypeScript Configuration"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 12 - "types.ts"
Cohesion: 0.11
Nodes (21): CONCRETE_GRADES, FoundationBasementPanel(), num(), NumField(), Props, Section(), SelectField(), STEEL_GRADES (+13 more)

### Community 13 - "Brick Factory – Complete Project Documentation & Technical Architecture"
Cohesion: 0.18
Nodes (10): 10. Engineering Safety & Code Compliance Disclaimer, 1. Executive Summary & Core Value Proposition, 2. High-Level System Architecture, 5. Complete Technology Stack, 6. Complete Repository Directory & File Structure, 7. Database Schema & Prisma Data Models, BuildOne (Brick Factory) – Complete Project Documentation & Technical Architecture, Table of Contents (+2 more)

### Community 14 - "Final Post-Implementation Validation – Brick Factory"
Cohesion: 0.14
Nodes (13): 1. Executive Summary, 3. Complete Test Suites Execution, 4. Git Diff Audit, 5.1 Save / Load & Serialization, 5.2 Floor Switching & Active State, 5.3 Pillar Overrides & Continuous Shafts, 5.4 Beams, Slabs, and Foundations, 5. End-to-End Architectural Capability Verification (+5 more)

### Community 15 - "frame.ts"
Cohesion: 0.09
Nodes (33): choleskyBackSolve(), choleskyFactor(), concreteModulusKnM2(), cross(), dot(), equivalentLoadLocal(), FrameError, FrameLoadCase (+25 more)

### Community 16 - "Call method"
Cohesion: 0.07
Nodes (27): 0.Initialize, 1. Requirement Gathering, 2. Create Feature Design Document, 3. Create Task List, Call method, Create New Design - spec-design, Create New Tasks - spec-tasks, Create Requirements - spec-requirements (+19 more)

### Community 17 - "RCC Ring Beam Regression Test Report"
Cohesion: 0.15
Nodes (12): 1. Executive Summary, 1. Single Beam Rendering & Elimination of "Double Bubble", 2. Test Scenarios and Results, 3. Detailed Verification of Requirements, 3. Pillar-Size-Dependent Beam Width Consistency, 4. Methodological Note on Visual 3D Inspection, 4. Slab Alignment & Elevation Continuity, 5. TypeScript Static Verification (+4 more)

### Community 18 - "4. Complete Civil Engineering Mathematical Formulas"
Cohesion: 0.17
Nodes (12): 4.2 Plastering Formulas (IS 1200 Part XII), 4.3 RCC Concrete Volumetric Formulas & Aggregates, 4.7 Foundation Excavation, PCC Base & Footing Pad Sizing, 4.8 Labor Productivity & Rate Takeoff, 4.9 Bill of Quantities (BOQ) & Financial Cost Structure, 4. Complete Civil Engineering Mathematical Formulas, A. Concentric Isolated Footing Sizing, A. Dry Volume Conversion Factor (+4 more)

### Community 19 - "bbs.ts"
Cohesion: 0.16
Nodes (18): ALLOWED_BAR_DIAMETERS_MM, BarShape, BBSOptions, buildBasementBBS(), buildBBS(), buildFoundationBBS(), lapLengthCompressionMm(), lapLengthTensionMm() (+10 more)

### Community 21 - "columnAppearance.ts"
Cohesion: 0.10
Nodes (20): cache, getColumnTexture(), calculatePillarsRcc(), DEFAULT_RCC_REINFORCEMENT, clamp01(), columnAppearance(), ColumnMaterialInput, ColumnTexture (+12 more)

### Community 22 - "PREREQUISITES"
Cohesion: 0.15
Nodes (12): Business Process Diagram Example (Best Practice), Create New Design Input, Create New Design (task_type: "create"), Data Flow Diagram Example, Design Document Structure, **Important Constraints**, INPUT, PREREQUISITES (+4 more)

### Community 23 - "spec-judge.md"
Cohesion: 0.15
Nodes (12): Design Document, Evaluation Criteria, Evaluation Process, General Evaluation Criteria, **Important Constraints**, INPUT, OUTPUT, PREREQUISITES (+4 more)

### Community 24 - "VisualEstimator3D.tsx"
Cohesion: 0.09
Nodes (51): 3. Relevant Files and Functions, Phase C: Slab Dependency System (C1 – C4), 3. Dependency Summary Table, Step 6: Beam and Slab Geometry Updates, Step 7: 3D Pillar and Reinforcement Updates in `VisualEstimator3D.tsx`, 3.1 Duplicate Slab Calculation on Topmost Floor (CONFIRMED & RESOLVED), 1. `src/lib/brickCalculator.ts`, CameraController() (+43 more)

### Community 25 - "NPM Build & Dev Scripts"
Cohesion: 0.17
Nodes (12): scripts, build, dev, graph:report, graph:status, graph:update, graph:watch, lint (+4 more)

### Community 26 - "CalculatorContext.tsx"
Cohesion: 0.31
Nodes (14): lucide-react, useCalculator(), CalculatorSettingsPanel(), predefinedBricks, BalconyForm(), BuildingForm(), CompoundWallForm(), RoomForm() (+6 more)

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

### Community 31 - "3. Material Calculations Domain Entities (Composite & Mapped)"
Cohesion: 0.47
Nodes (6): 3.1 `MaterialEstimate` (Actual: `CalculationResult` & `RCCProjectEstimate`), 3.5 `Cement`, 3.7 `Concrete`, 3. Material Calculations Domain Entities (Composite & Mapped), RCCProjectEstimate, ConcreteMixDetails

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

### Community 42 - "NeatPdfDoc"
Cohesion: 0.11
Nodes (18): 1. Methodological Source of Truth & Verification Standards, 4.10 `Review`, 4.1 `User`, 4.3 `Product`, 4.4 `Category`, 4.5 `ProductImage`, 4.6 `Cart`, 4.7 `CartItem` (+10 more)

### Community 43 - "buildingFrame.ts"
Cohesion: 0.13
Nodes (30): analyseBuildingFrame(), BuildingFrameBay, BuildingFrameBeam, BuildingFrameColumn, BuildingFrameLateral, BuildingFrameLateralResult, BuildingFrameResult, EdgeProfile (+22 more)

### Community 44 - "designIsolatedFooting"
Cohesion: 0.28
Nodes (28): availablePressure(), baseElement(), ceilTo(), commonChecks(), criticalPerimeter(), designContinuousFooting(), designCustomFooting(), designFoundation() (+20 more)

### Community 45 - "BRICK FACTORY — FINAL AUDIT REPORT: INDEPENDENT VERIFICATION & DISCREPANCY RECONCILIATION"
Cohesion: 0.08
Nodes (24): 1. Executive Summary, 2. Test Execution & Deduplication Audit, 3. Footing Engineering Calculation: First-Principles Trace & Derivation, 4. In-Depth Justification of the Two Remaining Legacy Failures, 5. Browser Automation Status & Manual QA Verification Checklist, 6. Defensible Completion Assessment, A. Execution Results Table (All 7 Active Suites + Legacy Suite), B. Detailed Analysis of Test Duplication (+16 more)

### Community 46 - "BuildingAssembly3D.tsx"
Cohesion: 0.16
Nodes (15): BuildingAssembly3D, fadeUp, FEATURES, Home(), MATERIALS, STEPS, Building(), BuildingAssembly3D() (+7 more)

### Community 47 - "calculateDynamicPillarFooting"
Cohesion: 0.10
Nodes (21): 1. Corpus & Extraction Metrics, 2. Comparison: Previous vs. New Graphify Metrics, 3. God Nodes Analysis (Core Structural Hubs), 4. Component & Module Connectivity Audit, 5. Architectural Communities & Navigation Hubs, 6. Stale Relationships & Resolved Architectural Bottlenecks, 7. Remaining Dependency Risks & Recommendations, A. Graph Connectivity Breakdown (+13 more)

### Community 48 - "3. Comprehensive Module Breakdown"
Cohesion: 0.25
Nodes (8): 3. Comprehensive Module Breakdown, Module 1: 2D Interactive CAD Architectural Canvas, Module 2: Real-Time 3D WebGL Visualization Engine, Module 3: Civil Engineering Quantity Calculation Engine, Module 4: IS 456 & IS 875 Structural Engineering Engine, Module 5: Geotechnical & Foundation Sizing Engine, Module 6: Cloud Persistence & History Management, Module 7: E-Commerce, Product Catalog & B2B Inquiry

### Community 49 - "9. Step-by-Step Installation & Run Guide"
Cohesion: 0.25
Nodes (8): 9. Step-by-Step Installation & Run Guide, Prerequisites, Step 1: Clone or Navigate to Directory, Step 2: Install Node Dependencies, Step 3: Configure Environment Variables, Step 4: Synchronize Database Schema, Step 5: Start Local Development Server, Step 6: Verify TypeScript & Build

### Community 50 - "Graphify Automation & Developer Guide — Brick Factory"
Cohesion: 0.13
Nodes (14): 1. Graph Desync or Missing Deleted Symbols, 1. Overview, 2. Configured NPM Scripts, 2. Large TSX File Parser Warnings, 3. Permission Denied on `.git/hooks`, 3. Supported Graphify CLI Commands, 4. Practical Workflows for Developers, 5. Troubleshooting & Maintenance (+6 more)

### Community 51 - "ConcreteGrade"
Cohesion: 0.11
Nodes (15): BasementDesignInput, BasementElementResult, col, flat, FoundationColumnInput, FoundationDesignParams, FoundationElementResult, grid (+7 more)

### Community 52 - "8. REST API Specifications"
Cohesion: 0.33
Nodes (6): 1. `GET /api/projects`, 2. `POST /api/projects`, 3. `GET /api/projects/[id]`, 4. `DELETE /api/projects/[id]`, 5. `POST /api/bulk-orders`, 8. REST API Specifications

### Community 53 - "7. Phase 3: Final Implementation Plan & Test Checklist"
Cohesion: 0.09
Nodes (23): File 5: `src/components/calculator/BuildingEditor.tsx`, 7.1 Cross-Impact Analysis: Interoperability with Recent RCC Ring Beam Fixes, 7.2 Architectural Strategy & Data Model Contracts, 7.3 Detailed Solution Design for Each Confirmed Issue, 7.4 File-by-File Implementation Plan, 7.5 Safe Phased Implementation Sequence, 7.6 Test & Verification Checklist, 7. Phase 3: Final Implementation Plan & Test Checklist (+15 more)

### Community 54 - "geometry3d.ts"
Cohesion: 0.15
Nodes (19): buildFoundationBasementQuantities(), priceFoundationBasement(), r3(), barPositions(), box(), BoxKind, buildFoundation3DModel(), findBoxOverlaps() (+11 more)

### Community 55 - "FoundationReport.tsx"
Cohesion: 0.25
Nodes (17): BasementElementCard(), ChecksTable(), fmt(), FoundationElementCard(), FoundationReport(), KV(), List(), STATUS_STYLE (+9 more)

### Community 56 - "4.1 Brick Masonry & Mortar Formulas"
Cohesion: 0.50
Nodes (4): 4.1 Brick Masonry & Mortar Formulas, A. Nominal Brick Dimensions (Accounting for 10 mm Mortar Bed), B. Net Masonry Wall Volume & Brick Count, C. Mortar Volume, Cement Bags & Sand

### Community 57 - "4.4 Steel Reinforcement Formulas & Physical Derivation"
Cohesion: 0.50
Nodes (4): 4.4 Steel Reinforcement Formulas & Physical Derivation, A. Standard Unit Weight Formula, B. Quick Unit Weight Reference Table, C. Cutting Length & Stirrup Formulas

### Community 58 - "4.5 Tributary Area & Column Load Distribution"
Cohesion: 0.50
Nodes (4): 4.5 Tributary Area & Column Load Distribution, A. Floor & Roof Load Intensity, B. Wall Masonry Line Load, C. Accumulated Column Service Load ($P$)

### Community 59 - "editorBulkOps.ts"
Cohesion: 0.24
Nodes (15): alignFootings(), alignPillars(), applyFootingProperties(), applyPillarProperties(), copyFootingProperties(), copyPillarProperties(), duplicateFooting(), isLinkedFooting() (+7 more)

### Community 60 - "polygon.ts"
Cohesion: 0.19
Nodes (13): col, chordLength(), isSimplePolygon(), overhangs(), pointInPolygon(), polygonArea(), polygonBounds(), polygonPerimeter() (+5 more)

### Community 61 - "EditHistory"
Cohesion: 0.15
Nodes (3): DERIVED_UPDATE_WINDOW_MS, EditHistory, M

### Community 62 - "SLAB DEPENDENCY ANALYSIS"
Cohesion: 0.20
Nodes (9): 1. Executive Summary, 2.1 Interfaces & Defaults, 2. Slab Data Flow & Architecture, 3.2 3D Viewport Disabled Slab Check (CONFIRMED & RESOLVED), 3.3 Top Floor Full Roof Thickness Junction (CONFIRMED & RESOLVED), 3. Discrepancies & Verified Findings, 4. Cross-Module Consistency Table, 5. Verification Checklist (+1 more)

### Community 63 - "lateralFoundation.test.ts"
Cohesion: 0.14
Nodes (10): col, designCombinedFooting(), BASE, cb(), gravityCombos(), INNER4, project(), Pts (+2 more)

### Community 64 - "calculateRccMaterialsFromVolume"
Cohesion: 0.22
Nodes (9): 1. Creation and Storage, 2. Complete Beam Data Flow, 2. Update and Deletion, 3. Association with Pillars and Floors, 4. Synchronization (2D vs. Context vs. 3D), 5. Passing into Structural Calculations, 6. Material and Cost Estimates, calculateRccMaterialsFromVolume() (+1 more)

### Community 65 - "rcDesign.ts"
Cohesion: 0.13
Nodes (20): BarsPerMetre, CrackWidthResult, ES_MPA, FCK_MPA, fyOf(), muLimCoefficient(), RCC_UNIT_WEIGHT, SIGMA_CBC_MPA (+12 more)

### Community 66 - "Graphify Setup Status — Brick Factory"
Cohesion: 0.25
Nodes (7): 1. Executive Setup Summary, 2. Configuration & Artifacts Inspection, 3. Code Change Detection Audit, A. Graphify Directory Structure (`graphify-out/`), Automatic Detection vs. Automatic Regeneration:, B. Agent & IDE Configuration Files, Graphify Setup Status — Brick Factory

### Community 67 - "projectStorage.ts"
Cohesion: 0.20
Nodes (20): 3.4 `Mortar`, 3.6 `Sand` / Fine Aggregate, 4.2 `SavedProject` (Non-Relational Document Persistence Link), CalculatorState, ProjectHistoryModalProps, SaveProjectModalProps, BrickType, BuildingModel (+12 more)

### Community 68 - "columnGeometry.ts"
Cohesion: 0.21
Nodes (15): buildColumnGeometry(), ColumnGeometry(), columnSurfaceAreaM2(), columnAxisLengthM(), columnInclineM(), columnSectionAreaM2(), ColumnSectionKind, columnSectionPolygon() (+7 more)

### Community 69 - "columnSegments.ts"
Cohesion: 0.27
Nodes (10): allPillars(), columnSegments(), isUpperSegment(), mapAll(), mergeColumnSegments(), MIN_SEGMENT_M, samePlace(), segmentHeightM() (+2 more)

### Community 70 - "foundationDesignService.ts"
Cohesion: 0.09
Nodes (24): COMMON_ASSUMPTIONS, CustomFootingConfig, customFootingPolygon(), FootingBarOverride, footingStabilityChecks(), FoundationDesignOptions, gridSpans(), overlapClusters() (+16 more)

### Community 71 - "react"
Cohesion: 0.30
Nodes (10): CalculatorContent(), CalculatorPage(), ModeSwitch(), AIAnalysisResults(), AIAnalysisResultsProps, AIDetectedDetails, ImageUpload(), ImageUploadProps (+2 more)

### Community 72 - "8. Limitations & Unverified Engineering Relationships"
Cohesion: 0.20
Nodes (10): 3.8 `SteelRebar`, 8.1 Unverified Slab-to-Beam Structural Load Transfer, 8.2 Unverified Beam-Column Moment Frame Distribution, 8.3 Unverified Dynamic Soil-Structure Interaction (SSI), 8.4 Unverified Wind & Seismic Lateral Force Distribution, 8.5 Unverified Two-Way vs. One-Way Slab Moment Design, 8. Limitations & Unverified Engineering Relationships, SelectedBeamInfo (+2 more)

### Community 73 - "3. Subsystem Architectural Relationships"
Cohesion: 0.17
Nodes (11): 1. Domain Model Overview, 2. Core Entities & Structural Class Diagram, 3.1. Pillars & Continuous Column Shafts, 3.3. RCC Slabs & Roof Slabs, 3.4. Foundations & Dynamic Isolated Footings, 3.5. 2D CAD Editor & 3D Visualization Synchronization, 3.6. State Management & Serialization, 3. Subsystem Architectural Relationships (+3 more)

### Community 74 - "react"
Cohesion: 0.20
Nodes (13): react, FoundationSection(), design(), fd, project(), buildFoundationSection(), DPC_THICKNESS_M, FLOORING_THICKNESS_M (+5 more)

### Community 75 - "beamEditOps.ts"
Cohesion: 0.26
Nodes (17): addCustomBeam(), BeamOpResult, clean(), copyBeamProperties(), deleteBeams(), duplicateBeam(), isEmptyEdit(), mergeBeams() (+9 more)

### Community 76 - "StructurePreview3D.tsx"
Cohesion: 0.13
Nodes (22): @react-three/drei@^10.7.8, @react-three/fiber@^9.7.0, three@^0.185.1, @react-three/drei, @react-three/fiber, three, ArchitecturalBrick(), BrickAssembly() (+14 more)

### Community 77 - "Wall"
Cohesion: 0.24
Nodes (11): 2.3 `Wall`, 2.4 `Opening`, 3.3 `Brick`, 8.6 Non-Relational Schema Boundary (JSON Serialization), brickColors, brickMaterial, SharedBrickWallProps, wireframeMaterial (+3 more)

### Community 78 - "Foundation Implementation Report"
Cohesion: 0.40
Nodes (4): 1. Overview, 3. Automated Test Results, 4. TypeScript Validation, Foundation Implementation Report

### Community 79 - "DEFAULT_BUILDING_CONFIG"
Cohesion: 0.14
Nodes (14): 1. `src/lib/structuralCalculationService.ts`, 2. File-by-File Changes, 2. `src/components/calculator/CalculatorContext.tsx`, 3. `src/lib/brickCalculator.ts`, 4. `src/components/calculator/BuildingEditor.tsx`, Step 4: Column Load and Structural Calculations Update, cfg, coords (+6 more)

### Community 80 - "trimWallByPillars"
Cohesion: 0.09
Nodes (27): 2. Investigation of the 11 Legacy Test Failures (`brickCalculator.test.ts`), Failure 1: Separation of RCC Ring Beam & Brick Wall, Failure 2: Multi-Floor Brick Count & Cost with Floor Isolation, Failure 3: M20 Material Split & CFT Conversions (127.06 m³), Failure 4: Aligned Isolated Footing Auto-Generation Dimensions, Failure 5: Footing Layer-by-Layer Volume & Cost Total Match, Failure 6: Foundation Isolation to Ground Floor in Multi-Floor Projects, Failure 7: Column Stub Addition and Deletion Independence (+19 more)

### Community 81 - "FoundationBasement3D.tsx"
Cohesion: 0.29
Nodes (9): BAR_COLOR, FoundationBasement3D(), FrustumGeometry(), InstancedBars(), KIND_COLOR, PrismGeometry(), Props, BarSpec (+1 more)

### Community 82 - "CalculatorContext.tsx"
Cohesion: 0.20
Nodes (9): CalculatorContext, createDefaultWall(), defaultBrick, defaultSettings, DifficultyLevel, TabMode, CalculatorMode, DEFAULT_RCC_FULL_RING_BEAM (+1 more)

### Community 83 - "scenarios.test.ts"
Cohesion: 0.25
Nodes (6): CLOSE_PAIR, GRID9, INNER4, project(), Pts, run()

### Community 84 - "lucide-react"
Cohesion: 0.08
Nodes (17): nextConfig, framer-motion@^13.1.0, lenis@^1.1.20, framer-motion, lenis, next, BulkOrdersPage(), CheckCircle2() (+9 more)

### Community 85 - "5. Confirmed Bugs"
Cohesion: 0.25
Nodes (8): 5. Confirmed Bugs, Bug 1: Hardcoded 9" × 12" Beam Cross-Section in Structural Calculations, Bug 2: Wall-Length-Based Beam Volume Calculation (Missing Open Spans & Overcounting Partitions), Bug 3: Double-Counting of Concrete and Steel Volume (Full RCC Top + Floor RCC Slab), Bug 4: Editing Floor Ring Beam Mutates Top-Level Fallback Model, Bug 5: Complete Omission of 2D Beam Representation in BuildingEditor, Bug 6: Inconsistent Pillar Coordinates in 3D Beam Detection (`floorPillars` vs. `effectivePillars`), Bug 7: Overzealous Frame Suppression Suppressing Ring Beams on Real Masonry Walls

### Community 86 - "BeamEditorPanel.tsx"
Cohesion: 0.36
Nodes (7): BeamEditorPanel(), Num(), Props, BeamJunction, BeamSectionKind, EditedBeam, Coordinate

### Community 87 - "buildingFrame.test.ts"
Cohesion: 0.33
Nodes (4): bayEdgeLoad(), BuildingFrameInput, col(), grid()

### Community 88 - "concreteMix.ts"
Cohesion: 0.07
Nodes (37): ICON, inr(), num(), ProductsBudget(), BOQProductItem, BuildingBOQSummary, PlasterEstimate, byVolume() (+29 more)

### Community 89 - "0. Current State (December 2026): read this first"
Cohesion: 0.33
Nodes (6): 0.1 Brand and pages, 0.2 Structural Config (modal) inputs that drive the whole build, 0.4 Rules the code follows, 0.5 Known limits (honest list), 0.6 Quality gates and commands, 0. Current State (December 2026): read this first

### Community 91 - "4.6 Dynamic Column Section & Axial Strength (IS 456 Cl. 39.3)"
Cohesion: 0.67
Nodes (3): 4.6 Dynamic Column Section & Axial Strength (IS 456 Cl. 39.3), Capacity Utilization Ratio, Slenderness Ratio Check (Short Column Criterion)

### Community 92 - "StructuralConfigModal.tsx"
Cohesion: 0.09
Nodes (17): ProjectHistoryModal(), SaveProjectModal(), BeamRebarEditor(), BuildingDetailsConfig, StructuralConfigModal(), StructuralConfigModalProps, VisualEstimatorResults(), VisualEstimatorResultsProps (+9 more)

### Community 93 - "calculateProject"
Cohesion: 0.08
Nodes (38): Phase D: Foundation & Footing Dependency System, 3.2 Dynamic Footing Generation from Empty Footings Array, 2.1 Dynamic Auto-Generation with Empty Arrays (`src/lib/brickCalculator.ts`), 2.2 Default Fallback for `calculateProject` Arguments (`src/lib/brickCalculator.ts`), 2.3 Storey Override Isolation, 2.5 Multi-Floor Tributary Load Integration, 2. Implemented Capabilities & File Changes, 6. Comprehensive Verification List of Relationships (+30 more)

### Community 100 - "3. Verification of Requirements"
Cohesion: 0.09
Nodes (21): 1. Executive Summary, 1. Ground-Floor Pillar Resizing Updates Continuous Upper Floors in 2D Editor, 2. 3D Viewport Displays Continuous Column Dimensions, 2. Git Diff Review of the Five Changed Files, 3. Storey Override Toggle Enables/Disables Independent Floor Sizing, 3. Verification of Requirements, 4. Test Results Breakdown, 4. Undo/Redo Restores Pillar Dimensions and Override State (+13 more)

### Community 101 - "4. Test Evidence & Verification Results"
Cohesion: 0.50
Nodes (4): 1. Static Type Integrity Check, 2. Phase 5 Stage 1 Automated Test Suite, 3. Phase 3 Checklist Regression Tests, 4. Test Evidence & Verification Results

### Community 102 - "SLAB IMPLEMENTATION REPORT"
Cohesion: 0.25
Nodes (7): 1. Executive Summary, 2. Implemented Changes, 2. `src/components/3d/VisualEstimator3D.tsx`, 3. `src/lib/brickCalculator.test.ts`, 3. Test Verification Matrix (Phase C), 4. Phase C Sign-Off, SLAB IMPLEMENTATION REPORT

### Community 103 - "detectPillarToPillarBeams"
Cohesion: 0.08
Nodes (40): 10. Missing Test Cases, 12. Phase 5 Implementation Plan (Safe, Ordered, Step-by-Step), 13. Test & Verification Status, 1. Executive Summary, 4. Dependency Map, 6. Potential Risks, 7. Structural Calculation Limitations (IS 456:2000 Audit), 8. 2D vs. 3D vs. Structural Calculations Comparison (+32 more)

### Community 108 - "BuildingEditor.tsx"
Cohesion: 0.18
Nodes (16): BuildingEditor(), BuildingEditorProps, nowMs(), specialColumnPlanPoints(), Tool, uniqueIdSuffix(), useUndoableState(), BeamEnd (+8 more)

## Knowledge Gaps
- **5 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `calculateProject()` connect `calculateProject` to `integration.ts`, `structuralCalculationService.ts`, `brickCalculator.ts`, `calculateBuildingStructuralSummary`, `Pillar`, `VisualEstimator3D.tsx`, `4. Deep Audit of the 16 Pre-existing Legacy Test Failures`, `foundationLayers.ts`, `calculateDynamicPillarFooting`, `Graphify Automation & Developer Guide — Brick Factory`, `7. Phase 3: Final Implementation Plan & Test Checklist`, `geometry3d.ts`, `lateralFoundation.test.ts`, `calculateRccMaterialsFromVolume`, `react`, `DEFAULT_BUILDING_CONFIG`, `trimWallByPillars`, `CalculatorContext.tsx`, `scenarios.test.ts`, `StructuralConfigModal.tsx`, `3. Verification of Requirements`, `detectPillarToPillarBeams`?**
  _High betweenness centrality (0.126) - this node is a cross-community bridge._
- **Are the 39 inferred relationships involving `calculateProject()` (e.g. with `3. Relevant Files and Functions` and `4. Synchronization (2D vs. Context vs. 3D)`) actually correct?**
  _`calculateProject()` has 39 INFERRED edges - model-reasoned connections that need verification._
- **Should `integration.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.1383399209486166 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `memberDefaults.ts`, `structuralCalculationService.ts`, `calculateBuildingStructuralSummary`, `package.json`, `types.ts`, `VisualEstimator3D.tsx`, `CalculatorContext.tsx`, `BuildingAssembly3D.tsx`, `FoundationReport.tsx`, `projectStorage.ts`, `columnGeometry.ts`, `react`, `StructurePreview3D.tsx`, `Wall`, `FoundationBasement3D.tsx`, `CalculatorContext.tsx`, `lucide-react`, `BeamEditorPanel.tsx`, `concreteMix.ts`, `StructuralConfigModal.tsx`, `BuildingEditor.tsx`?**
  _High betweenness centrality (0.104) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `BuildingEditor()` (e.g. with `4. Architecture Coverage & Boundary Analysis` and `6. Verification Summary Table`) actually correct?**
  _`BuildingEditor()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **Should `2. Phase-by-Phase Completion Breakdown` be split into smaller, more focused modules?**
  _Cohesion score 0.1111111111111111 - nodes in this community are weakly interconnected._
- **Why does `splitWallByPillars()` connect `VisualEstimator3D.tsx` to `Full Building Construction Calculation & Structural Engineering Manual`, `brickCalculator.ts`, `BuildingEditor.tsx`, `trimWallByPillars`, `3. Comprehensive Module Breakdown`?**
  _High betweenness centrality (0.088) - this node is a cross-community bridge._