# Project JSON structure

This document describes the JSON that BuildOne stores for a saved project, with a sample file for discussion.

- Sample: [sample-saved-project.json](sample-saved-project.json)
- Source of truth (TypeScript types): `src/lib/projectStorage.ts` (`FullProjectPayload`), `src/lib/brickCalculator.ts` (`BuildingModel`, `Floor`, `Wall`, `Pillar`, `Opening`, `CalculationResult`), `src/lib/structuralCalculationService.ts` (`BuildingConfig`), `prisma/schema.prisma` (`SavedProject`).

## 1. How a project is stored

There are no relational tables for walls, columns or beams. When the user presses **Save Plan**, the whole in-memory model is sent as one JSON payload to `POST /api/projects` and stored in the `SavedProject` table of PostgreSQL. A copy is kept in the browser (`localStorage`, key `brick_factory_saved_projects_v1`) as a backup; if the database is unreachable the project is saved only locally with an id starting `local_`.

`SavedProject` columns: `id`, `userId` (optional), `name`, `totalBricks`, `totalCost`, `cementBags`, `sandVolumeCft`, `buildingLength`, `buildingWidth`, `buildingUnit`, `floorsCount`, `createdAt`, `updatedAt`, and four JSON columns: `modelData`, `settingsData`, `brickTypeData`, `estimationData`.

Because the model is a JSON blob, the database does not enforce references between floors, walls and columns. All links are string ids checked only in the application.

## 2. Shape

```
SavedProject
├─ id, userId, name, createdAt, updatedAt             database fields
├─ totalBricks, totalCost, cementBags, sandVolumeCft  summary columns (used by the history list)
├─ buildingLength, buildingWidth, buildingUnit, floorsCount
│
├─ modelData  (BuildingModel)                         the design: this is the input of every calculation
│   ├─ floors[]  (Floor)
│   │   ├─ externalWalls[], internalWalls[]  (Wall)
│   │   │     start/end {x, y}, dimensions {length, height, thickness, unit, thicknessUnit}, openings[]
│   │   ├─ pillars[]  (Pillar)  x, y, width, depth, height, verticalColumnId, placementType, shape, ...
│   │   ├─ rooms[], stairs[]
│   │   ├─ ringBeam, fullRingBeam, slab             per-floor RCC settings
│   │   └─ beamEdits{}, customBeams[]               per-beam edits and beams drawn by the user
│   ├─ pillars[]                                    flat list of the pillars of all floors
│   ├─ ringBeam, fullRingBeam, fullRoof, slab, roofSlab
│   ├─ foundation, plaster
│   ├─ removedAutoWalls[]                           ids of deleted automatic perimeter walls
│   ├─ buildingConfig  (BuildingConfig)             structural and material inputs (section 4)
│   ├─ structuralSummary                            calculated output, stored with the model
│   └─ foundationBasementDesign                     calculated output, stored with the model
│
├─ settingsData   (CalculatorSettings)              mortar joints, wastage, unit prices
├─ brickTypeData  (BrickSpecification)              brick name and size (mm)
└─ estimationData (CalculationResult)               calculated output
    └─ buildingBOQ  products[], compositeTotals, grandTotal, foundationBasement, ...
```

Inputs: `modelData` (without the two calculated blocks), `settingsData`, `brickTypeData`.
Outputs: `structuralSummary`, `foundationBasementDesign`, `estimationData`. They can be recomputed from the inputs and are stored so a saved project opens without recalculating.

## 3. Relationships

| From | To | Field |
|---|---|---|
| Wall | Floor | `wall.floorId` -> `floor.id` |
| Pillar | Floor | `pillar.floorId` -> `floor.id` |
| Opening | Wall | `opening.wallId` -> `wall.id` |
| Pillar (floor N) | Pillar (floor N+1) | same `verticalColumnId`, for example `col-1` (one column running up the building) |
| CustomBeam end | Pillar or Beam | `{kind: "pillar", pillarId}`, `{kind: "beam", beamId, t}` or `{kind: "free", x, y}` |
| beamEdits | Beam | key = beam id (for example `floor-0-beam-1`) |
| buildingConfig.floorOverrides | Floor | key = floor id |
| removedAutoWalls | Wall | ids of automatic perimeter walls that must not be generated again |

Id conventions produced by the editor: walls `floor-0-front`, `floor-0-right`, `floor-0-back`, `floor-0-left`; pillars `pillar-floor-0-1`; column groups `col-1`.

## 4. Conventions

- Plan coordinates `x`, `y` are in `buildingUnit` (feet in the sample), origin at a building corner. In the 3D scene, scene X = plan x and scene Z = -plan y.
- Every length carries its own unit field (`unit`, `thicknessUnit`, `heightUnit`, ...). Walls are usually in feet with thickness in inches; pillars in inches with height in feet. Do not assume one unit across the file.
- Optional fields are omitted when not set. For example, no `basement` key means no basement; `compoundWall` and `parapetWall` appear only for those project types.
- `buildingConfig` holds the structural and material inputs: grades (`concreteGrade`, `steelGrade`), soil and foundation inputs, mixing (`concreteBatching`, `pccGrade`, `masonryMortarRatio`, `groundFloorFinishRatio`), `plasterSpec`, `foundationDetails`, optional `basement`, and `customRates` (unit prices and wastage).

## 5. About the sample file

- It follows the real types and the editor's default model: a 40 x 30 ft, two-storey building.
- The values are invented for illustration. Pillars are shortened to the four corner columns per floor.
- `structuralSummary`, `foundationBasementDesign` and `estimationData` are calculated outputs and are abbreviated, with illustrative numbers. Each carries a `_note` field that is not part of the real data; remove it before using the file as a fixture.
- Allowed values for the enumerations are in the TypeScript types: for example `concreteGrade` is `M15 | M20 | M25 | M30 | M35`, `steelGrade` is `Fe415 | Fe500 | Fe550`, `foundationType` is `isolated | combined | strip | strap | raft | pile | custom`, and `Unit` is `mm | cm | m | in | ft`.
