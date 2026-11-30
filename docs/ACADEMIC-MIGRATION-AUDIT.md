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
