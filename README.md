# Venu JEE

Bilingual (Hindi / English) JEE study-book website.

## Run locally

Serve this repository with any static HTTP server and open `index.html`. The modular loader uses ordered classic scripts; opening through a local HTTP server is recommended over `file://`.

## Project structure

```text
index.html
styles.css
mock-test-engine.js
build.py
src/
  core/                 storage, theme, language preferences
  classes/
    class-11/
      content-loader.js      ordered module loader
      content-extensions.js  chapter metadata/extension wiring
      chemistry/
        master-850/
          engine.js
          periodic-table-data.js
          chapter-01.js ... chapter-09.js
      physics/
        chapter-01-units-dimensions/ (same layout)
      mathematics/
        chapter-01-sets/ (same layout)
    class-12/                 reserved structure; content not migrated
  features/
    home/home.js               home shelf
    chapter-list/class-view.js class/subject shelf
    books/book-model.js        chapter ordering and page map
    books/navigation.js        route/controller logic
    notes/page-renderer.js     cover, topic, example, formula and notes pages
  visuals/
    engines/                  shared 3D renderer and registries
    diagrams/                 shared 2D renderer and flow primitive
assets/                       styles and image assets
legacy/                      archived inactive scripts; do not load
docs/                         architecture and maintenance notes
tests/                        structural validation guidance
```

## Hybrid Dynamic CMS foundation

The feature branch `feature/hybrid-dynamic-foundation` adds a versioned academic content schema, Firestore draft/review/publish repository, and an Admin Content CMS approval screen. The CMS is loaded from the existing entrypoint. Published content is stored separately from drafts; the current static notes and test renderers remain the fallback until the student-side dynamic renderer and lossless migration are completed.

See `docs/HYBRID-DYNAMIC-IMPLEMENTATION.md` for the approved migration phases, preservation rules and AI gateway security model. Gemini and Groq keys must be configured as server-side secrets; the browser Admin panel must not store provider keys in Firestore.

## Modular loading

`index.html` loads shared preferences and visual engines, then `src/classes/class-11/content-loader.js`. The active Class XI Chemistry notes load the master-850 engine, periodic-table data and nine chapter modules. The 207 files from the former Chemistry chapter packs have been preserved under `legacy/class-11-chemistry/` and are not loaded into the current notes. Physics, Mathematics and Mock Test modules continue through their own loader entries.

Run `python build.py` to validate local index references and every path in the sequential loader manifest. This is a structural check, not a browser/device test.
