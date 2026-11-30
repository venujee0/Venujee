# VenuJEE academic file architecture

## Canonical hierarchy
All academic material follows `src/classes/class-11/<subject>/<chapter-slug>/` or `src/classes/class-12/<subject>/<chapter-slug>/`. Subjects: `physics`, `chemistry`, `mathematics`. Every chapter owns its notes and visual assets.

## Chapter folder contract
- `index.js`: chapter registration and metadata.
- `topics/`: one source file per topic.
- `examples/`: worked examples, split into separate files.
- `formulas/`: formula references, split into separate files.
- `exercises/`: practice sets and answer keys.
- `diagrams-2d/`: topic-specific 2D diagrams.
- `models-3d/`: topic-specific 3D scene configuration and model modules.
- `photos/`: chapter-specific reference photographs with attribution/license notes.
- `assets/`: chapter-only textures, audio, and supporting media.
- `README.md`: topic inventory, syllabus mapping, asset inventory, completion status.

## Shared versus chapter-owned code
Shared engines and reusable utilities live under `src/visuals/engines/` and `src/visuals/shared/`, loaded once. A chapter may use shared utilities but keeps its own model configuration, topic mapping, and assets in its chapter folder. Do not copy a shared library into every chapter or place chapter-specific GLB, texture, audio, or diagram files in a global shared folder.

## Class 11 and Class 12
Class 11 existing content and loader are retained while being organized incrementally. Class 12 receives the same subject/chapter structure, but its syllabus/content must be migrated chapter-by-chapter; empty scaffolds are not completed notes.

## Visual and asset rules
Every topic gets a visual only where it improves understanding. A visual must match that exact topic; no generic model reused across unrelated topics. Record asset source, license, attribution, file size, and mobile LOD before publishing.

Do not change Mock Test routes or unfinished Class 12 content as a side effect of visual-engine work. Class 12 folder scaffolding is organizational only until content is deliberately migrated and reviewed.
