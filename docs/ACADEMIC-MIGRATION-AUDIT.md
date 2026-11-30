# VenuJEE academic migration audit

Audit basis: current `main` branch, especially `src/classes/class-11/content-loader.js`, subject READMEs, chapter manifests, and the Class 12 workspace READMEs.

## Current Class 11 chapters registered in the loader

### Physics
- `chapter-01-units-dimensions`
- `chapter-02-motion-straight-line`
- `chapter-03-motion-in-a-plane`

### Chemistry
- `chapter-01-mole-concept`

### Mathematics
- `chapter-01-sets`
- `chapter-02-relations-functions`
- `chapter-03-trigonometric-functions`
- `chapter-04-complex-numbers-quadratic-equations`
- `chapter-05-linear-inequalities`

These are the chapter entry points currently visible in the ordered loader; this is not proof that every topic or asset is complete.

## Class 12 status
The Physics, Chemistry, and Mathematics directories currently contain organizational README files. They explicitly describe a workspace boundary, not completed chapter migration. No Class 12 content should be edited as part of the Class 11 migration unless separately requested.

## Visual-engine status
- A lazy Three.js r170 / GLTFLoader / OrbitControls path exists in `src/visuals/engines/webgl-model-engine.js`.
- The renderer only loads a model when its catalog entry has `status: 'ready'`.
- The Motion car, man, and bike entries in `model-manifest.js` are still `asset-pending`.
- Therefore the existence of the loader is not evidence that cinematic-realistic models are currently integrated.
- The older Canvas renderer remains as fallback. Do not describe that fallback as photorealistic.

## Required next migration work
1. Inventory every existing chapter's topic, example, formula, exercise, diagram, and model files against its chapter README.
2. Keep each chapter's source files and visual assets inside its own chapter directory; keep only reusable engine code under `src/visuals/engines/`.
3. Add missing Class 11 chapter/topic structures in syllabus order without moving or deleting content until each dependency is traced.
4. Build a topic-to-visual map. Use realistic photographic references and PBR/glTF assets only where they materially improve understanding; use accurate scientific/interactive visualizations for abstract Chemistry and Maths concepts.
5. Verify asset licenses, attribution, file size, texture resolution, mobile performance, and all GLB node/animation names before changing any catalog entry to `ready`.
6. Run structural checks, syntax checks, and browser/mobile regression tests. A deployment success alone is not a visual-quality test.

## Protected areas
- Do not alter Class 12 content during this Class 11 migration.
- Do not alter Mock Test or PYQ flows.
- Do not mark placeholder geometry, unverified assets, or empty chapter scaffolds as complete.

## Point 1 — Class 11 structural inventory (verified against Git tree)

Audit commit/tree: `cf14f147d22e945c70046fb2f7cab73fa5b48f86`.

The recursive Git tree contains 510 Class 11 paths. The ordered content loader references 435 unique JavaScript files, and **all 435 referenced paths exist in the Git tree**. There are no missing loader-referenced JavaScript files. One additional JavaScript file is the loader itself; the remaining paths include subject/chapter documentation.

### Subject and chapter inventory

| Subject / chapter | Files | Topics | Examples | Formulas | Exercises | 3D modules | 2D diagrams | Photos |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Physics — Units & Dimensions | 118 | 41 | 32 | 9 | 2 | 12 | 8 | 3 |
| Physics — Motion in a Straight Line | 69 | 20 | 20 | 8 | 1 | 6 | 4 | 0 |
| Physics — Motion in a Plane | 38 | 20 | 0 | 0 | 0 | 7 | 2 | 0 |
| Chemistry — Mole Concept | 114 | 29 | 34 | 17 | 2 | 13 | 7 | 2 |
| Maths — Sets | 88 | 24 | 26 | 9 | 2 | 10 | 5 | 1 |
| Maths — Relations & Functions | 17 | 13 | 0 | 0 | 0 | 0 | 0 | 0 |
| Maths — Trigonometric Functions | 21 | 17 | 0 | 0 | 0 | 0 | 0 | 0 |
| Maths — Complex Numbers & Quadratic Equations | 19 | 15 | 0 | 0 | 0 | 0 | 0 | 0 |
| Maths — Linear Inequalities | 17 | 13 | 0 | 0 | 0 | 0 | 0 | 0 |

Counts are file-path counts by folder, not a judgment that every topic has complete or correct content. The existing chapter-01, chapter-02 and chapter-03 Physics; chapter-01 Chemistry; and chapter-01 through chapter-05 Maths folders are present.

### Findings and hand-off to Point 2

- Physics chapter 3 has topic and visual folders, but no separate examples/formulas/exercises files in its chapter folder.
- Maths chapters 2–5 currently contain topic files only; separate examples, formulas, exercises, diagrams, model, photo, and asset folders are absent.
- Physics chapter 1 and Chemistry chapter 1 and Maths chapter 1 have the broadest visible folder coverage.
- All registered loader script paths exist; this confirms path integrity, not runtime correctness or visual quality.
- Existing procedural Canvas 3D modules are not photorealistic assets. Motion GLB catalog entries remain `asset-pending`; they must not be represented as integrated cinematic models.

**Point 1 result:** structural inventory and loader-path integrity check completed. Content correctness, topic-by-topic visual adequacy, and browser behavior remain for the later testing point. Proceed to Point 2 only after preserving this inventory as the baseline.

## Point 2 — Existing Class 11 chapter folder gaps (partial structural pass)

Added and verified 31 chapter-owned folder README files:
- Maths chapters 2–5: examples, formulas, exercises, 2D diagrams, 3D visuals, photos, and assets folders.
- Physics chapter 3: examples, formulas, and exercises folders.

Verification: recursive Git tree confirms all 31 expected README paths exist after commit `0ebba488a1887499415689254ff00b3bb01f6c30`.

These are **folder scaffolds only**. No empty placeholder topic content was fabricated, and no existing chapter content was moved or overwritten. Point 2 is not complete yet: the remaining Class 11 syllabus chapter folders still need to be reconciled against the current NCERT/JEE syllabus, then created with their topic inventories and chapter-owned material directories. Do not proceed to Point 3 until that reconciliation and structure pass is complete.

## Point 2 — Class 11 chapter-wise folder structure (verified)

Completed the Class 11 chapter folder structure on `main` in commit `b4f7302bdadbb1bb2424665c0f4bc6ed84f8ce18`.

### Chapter coverage recorded in subject syllabus maps
- Physics: 14 chapter folders.
- Chemistry: 9 chapter folders.
- Mathematics: 14 chapter folders.
- Total: 37 chapter folders.

Added chapter boundary READMEs and standard chapter-owned directories for `topics/`, `examples/`, `formulas/`, `exercises/`, `diagrams-2d/`, `models-3d/`, `photos/`, and `assets/` where missing. Three subject-level `SYLLABUS-MAP.md` files record the Class XI sequence and relevant scope notes.

### Verification
A fresh, non-truncated recursive Git tree scan after the commit confirmed:
- All three subject syllabus maps exist.
- All 37 expected chapter README files exist.
- All 296 required chapter subfolder README markers exist (37 chapters × 8 folders).
- Missing required folder markers: 0.

### Scope and limitations
This completes **Point 2: chapter-wise file/folder organization scaffold**. It does not mean that all 37 chapters have complete topic notes, worked examples, formula sets, exercises, diagrams, photographs, or cinematic-realistic 3D models. Existing chapter files were not bulk-moved or overwritten. Class 12 and Mock Test content were not edited. The chapter sequence should be reconciled against the exact applicable CBSE/NCERT session and separately against the JEE syllabus during the content audit; formative-only Chemistry topics remain labelled as such in the Chemistry map.

## Point 3 — Cinematic-realism asset/runtime work (partial; NOT complete)

Commits during this pass:
- `e49e1a1b07788511e32a884f7adfb73131a47651`: corrected the motion asset manifest with source/license metadata and an explicit generic-muscle-car description; no official Mustang/GT650 brand/model claim.
- `2676fe8b27cd660ef37d6100c266c6f6ca4da0dd`: added GLB material configuration (black body paint for appropriately named car meshes), wheel-pivot discovery, and a deterministic distance-to-wheel-angle API in the WebGL viewer.
- `5353f3d272d23201531af5ee98720fc21d303784`: retained conventional bike wheel pivot candidates for the viewer.

The Three.js viewer already supports GLB loading, camera orbit/zoom, shadows, PBR-compatible GLTF materials and the roadside ground/road scene. The model manifest still reports car, man and bike as `asset-pending`. No verified GLB binary has been downloaded, committed, or successfully loaded in a browser in this pass. Exact wheel node names, rider attachment, character walk/run clips, environment mesh, and uploaded exhaust audio integration are not verified. The wheel hook is not yet connected to the chapter simulation timeline. Therefore **Point 3 is NOT complete** and no claim of cinematic model integration is made.

## Point 4 — Chemistry and Mathematics visuals audit (partial; NOT complete)

A recursive source-tree scan counted:
- Chemistry: 9 chapter directories, 28 topic JS files, 12 existing model JS files and 6 2D diagram JS files. These visual modules are concentrated in Mole Concept (chapter 1); chapters 2–9 currently have no topic JS/model/diagram modules.
- Mathematics: 14 chapter directories, 81 topic JS files, 9 existing model JS files and 4 2D diagram JS files. The 3D modules are in Sets (chapter 1); chapters 2–5 have chapter-specific `visuals.js` files with 2D diagram registrations, while chapters 6–14 have no topic/model/diagram JS modules in the current tree.

Existing maths visual registries include 2D topic diagrams for Relations & Functions, Trigonometric Functions, Complex Numbers, and Linear Inequalities. The Trigonometry visual script explicitly removes its 3D assignments for the full chapter (except a later cleanup sequence also removes all `d3` references), so it should not be counted as a completed 3D model set. Abstract mathematical concepts should receive accurate interactive mathematical models where useful, not forced photorealistic scenes.

The content loader currently registers the existing Chemistry chapter-1 and Maths chapter-1 model files, plus the Maths chapter-2–5 visual scripts. No new Chemistry or Maths 3D visual content was invented in this pass. **Point 4 is NOT complete.** Remaining work is a topic-by-topic syllabus mapping, visual specification, implementation, and browser verification across the intended chapters.

## Validation additions

The JS syntax workflow now also checks `src/visuals/engines/webgl-model-engine.js` (commit `e29a8eecd9282fe9d035d19b5d984d53da6016aa`). Syntax inclusion is not a successful test result; CI/browser run status must be checked separately.

## Follow-up verification attempt — 30 November 2026

A fresh recursive tree scan at commit `7d2af106be7279757092f75bc76740394a64f0b3` found **zero binary visual assets** in the repository: no GLB/GLTF, texture image, or audio files. The model manifest therefore remains `asset-pending` for all three selectable Motion objects. An attempted direct fetch of the candidate external asset hosts failed because outbound DNS/network access from the execution environment was unavailable. Candidate URLs have not been promoted to `ready`; a later manifest edit explicitly restored all three to `asset-pending` at commit `2725ac58aad944bc17017918c367b082f33a19fc5`.

The latest GitHub Actions run for commit `7d2af106be7279757092f75bc76740394a64f0b3` completed successfully for both validation and Pages deployment. This confirms the repository's configured automated checks and deployment, **not** successful live-browser loading of the GLB assets. The deployed site URL could not be opened by the available browser retrieval service, and no interactive browser session/screenshot test was available. Therefore live-browser verification is **not passed**.

The source tree has 236 JavaScript files under Class XI Chemistry and Mathematics combined. Existing procedural 3D modules and 2D SVG diagrams are present in a subset of chapters, but there are no committed external GLB/photo/audio binaries and no complete topic-by-topic browser test report for all Chemistry/Maths chapters. Point 3 and Point 4 remain open. No placeholder asset was marked ready, and no claim of cinematic-realistic completion is made.
