# Class XI Mathematics Chapters 1–14 — content and visual QA update

## Scope and safety
- Scope: Mathematics Chapters 1–14 only.
- Class XII, Mock Test content, Physics motion assets, and Chemistry chapters were not edited by this update.
- All added practice questions are newly authored, syllabus-aligned problems. They are not copied and are not represented as official past-paper questions.

## Additions
- 40 additional questions in every chapter (560 total).
  - Q1–10: NCERT-style foundation
  - Q11–20: CBSE / ISC-style practice
  - Q21–30: JEE Main-style
  - Q31–40: challenging JEE Advanced-style original problems
- Every added question has a bilingual prompt, a formula/concept cue, calculation steps, and an answer.
- 14 additional bilingual worked-example sections, one per chapter.
- 131 formula-sheet entries across the 14 chapter formula sheets; displayed through the theme-aware formula-box component.
- Nine NCERT/CBSE/JEE gap-closure sections:
  - Ch 2: rational, exponential and logarithmic functions
  - Ch 3: sum-to-product and triple-angle identities
  - Ch 4: Fundamental Theorem of Algebra and root interpretation
  - Ch 7: binomial theorem proof by coefficient selection
  - Ch 9: centroid, orthocentre and circumcentre
  - Ch 10: degenerate conics
  - Ch 12: implicit differentiation, monotonicity, local maxima and minima
- Six new interactive 3D model scenes:
  - Ch 11: coordinate axes/planes/projections, direction vector, section formula, skew lines, and a plane with normal vector
  - Ch 10: double cone with a correctly modelled horizontal circular section
- A topic-visual atlas attaches a chapter-appropriate 2D diagram to numbered topic sections when no valid topic diagram is already registered.
- Every numbered topic section receives an expandable bilingual solve-guide with a step sequence and a chapter-specific common-mistake warning; selected topics also get a keyword-specific solving tip.
- Additional diagram corrections:
  - Ch 10 parabola diagram now shows a right-opening parabola, its vertex, focus and directrix consistently.
  - Ch 10 hyperbola branches and asymptotes redrawn.
  - Ch 11 octant diagram now labels all eight sign combinations.
  - Ch 3 trigonometric plots use sampled function curves, radians, π tick labels, and vertical asymptotes; the six-function 0°–360° table was checked against standard values.

## ISC/CISCE extensions
The supplementary sections add the ISC-specific material that does not sit neatly inside the NCERT 14-chapter sequence:
- Mathematical reasoning and logical connectives
- Signum and greatest-integer functions
- Half-angle identities
- Square roots of complex numbers and cube roots of unity
- Quadratic/rational inequalities by sign intervals
- Restricted permutations and digit formation
- Special sums of natural numbers
- Shifting the origin, line families, parallel-line distance and angle bisectors
- Circle forms and focal properties of conics
- Exponential/logarithmic limits, trigonometric derivatives and rates of change
- Combined mean/variance, quartiles, correlation, index numbers and moving averages
- Axiomatic probability

## External reference approach
Graphs were authored as VenuJEE SVGs/models after checking mathematical conventions against:
- NCERT Class XI Mathematics chapter material
- CBSE Class XI Mathematics syllabus
- NTA JEE Main syllabus and JEE Advanced syllabus
- CISCE/ISC Mathematics Class XI syllabus
- Desmos graphing documentation for radians, π-axis labels, trigonometric functions and function plots
- GeoGebra 3D documentation and conic-section references for plane/cone intersections and 3D geometry

External diagrams were used as reference material, not copied into the site.

## Validation status
- The nine new JavaScript modules were parsed and executed in a controlled mock chapter registry.
- Runtime check generated exactly 40 distinct question prompts in each of the 14 chapter banks: 560 total; no undefined, NaN, or Infinity tokens were found in the generated question HTML.
- The formula, worked-example, syllabus-extension, visual-atlas and 3D model scripts passed targeted syntax/runtime checks.
- The full GitHub validation workflow and live Android/browser visual testing must still be treated separately. The repository's existing Physics motion-kinematics test has previously failed at tests/motion-kinematics.mjs:14 with 0 !== 4; that test is outside this Mathematics change. Do not treat a passed JS syntax step as proof of full browser correctness.


## VenuJEE (23) follow-up update — 30 Nov 2026

- Added 10 additional advanced challenge questions to each of Chapters 1–14 (140 additional prompts; 700 new prompts across the 40-question banks plus these 10-question sets). The additional items have bilingual prompts, formula cues, worked steps and answers. They are original parameterized practice variants based on the chapter's advanced problem pattern; they are not claimed to be copied official JEE/CBSE/ISC past-paper questions.
- Added a five-link chapter navigation strip to Class 11 Mathematics chapter openers only: Notes, Examples, Diagrams, Graphs and Practice. Links resolve to the corresponding in-book page/section; the Practice link prioritizes the added advanced challenge section. The shared renderer is explicitly scoped so Class 12 and other subjects do not receive these tabs.
- Added responsive tab styling for mobile screens.
- Reworked the topic visual atlas to select topic-specific diagrams. The later one-by-one audit below supersedes the earlier representative-title pass.
- Trigonometric fallback graphs now use sampled sine/cosine curves and split tangent branches at the vertical asymptotes, with radian/π labels.
- Chapter 11 3D activation now attaches only the matching registered model (coordinate space, direction vector, section formula, skew-line distance, or plane). Unmatched/review topics no longer receive the same generic 3D scene. The six registered model IDs were checked against the model registry.

### Follow-up validation performed
- Parsed the modified JavaScript modules successfully.
- Executed the practice-bank generator in a mock chapter registry: all 14 chapters generated 40 base questions plus 10 additional challenge questions (700 total); each additional set contained 10 distinct prompts with worked-step and answer blocks; no undefined, NaN or Infinity tokens were found.
- Independently recalculated the mathematical answers for all 140 additional challenge items (sets inclusion–exclusion, function composition, trigonometric identity values, De Moivre powers, linear-programming vertices, circular permutations, binomial coefficients, AM–GM, triangle centres, hyperbola parameters, skew-line distance, stationary points, coefficient of variation and Bayes' theorem): 140/140 matched.
- The representative-title visual test was superseded by the complete one-by-one audit recorded below.
- Executed the chapter-opener renderer with a mock chapter and verified all five tabs render with valid in-book page hashes.
- These are targeted runtime checks, not a full live browser or Android visual test. The repository's earlier Physics motion-kinematics test failure remains outside the Mathematics scope and has not been represented as fixed.

## VenuJEE one-by-one visual audit — 30 Nov 2026

### Actual topic-section count
The loader contains 202 Mathematics topic JavaScript modules. The four advanced modules in Chapters 2–5 each expand into three separate content sections rather than one, adding eight sections; the Chapter 6 complete-topic pack contributes formulas/examples rather than another section. The actual count is therefore **209 topic sections across Chapters 1–14**.

| Chapter | Actual sections | Topic-specific 2D visuals | Distinct visual outputs |
|---|---:|---:|---:|
| 1 Sets | 23 | 23 | 23 |
| 2 Relations and Functions | 15 | 15 | 15 |
| 3 Trigonometric Functions | 19 | 19 | 19 |
| 4 Complex Numbers and Quadratic Equations | 17 | 17 | 17 |
| 5 Linear Inequalities | 15 | 15 | 15 |
| 6 Permutations and Combinations | 9 | 9 | 9 |
| 7 Binomial Theorem | 10 | 10 | 10 |
| 8 Sequences and Series | 14 | 14 | 14 |
| 9 Straight Lines | 12 | 12 | 12 |
| 10 Conic Sections | 13 | 13 | 13 |
| 11 3D Geometry | 14 | 14 | 14 |
| 12 Limits and Derivatives | 16 | 16 | 16 |
| 13 Statistics | 15 | 15 | 15 |
| 14 Probability | 17 | 17 | 17 |
| **Total** | **209** | **209** | **209** |

### Visual corrections made
- Replaced the broad topic-family fallback with exact topic-to-diagram mappings for Chapters 1–5.
- Added separate diagrams for each advanced subtopic in the multi-section files: equivalence relations, bijections, piecewise/modulus/signum graphs; six trig graphs, general solutions and product/sum identities; complex argument/locus/root topics; quadratic/rational/modulus and unbounded inequality regions.
- Added dedicated visuals for all Chapter 6–8 topics, including factorials, repeated arrangements, middle terms, constant terms, AP sums, infinite GP, AM–GM, Fibonacci recurrence and growth/decay.
- Split the Chapter 9 distance, midpoint/section, point-line distance, perpendicular-foot and mixed JEE visuals so they no longer reuse the same diagram.
- Added topic-specific conic, 3D coordinate, derivative, statistics and probability diagrams for every section.
- Added a separate practice-workflow diagram to Chapter 6's practice exercise.
- Repaired the Chapter 1 feasibility-bounds SVG that previously emitted an invalid undefined value.
- Kept the six-function standard-angle values as a bilingual table rather than forcing it into an inaccurate graph.

### Targeted rendering tests
- Executed the atlas against all 209 actual section headings, including non-numbered advanced subtopics.
- Verified **209/209 sections receive a distinct diagram key and distinct rendered visual body**.
- Rendered English and Hindi variants for every section: **418 language variants**.
- No duplicate visual bodies within the audited set.
- No missing diagrams, missing renderer functions, undefined, NaN, or Infinity output.
- All 202 topic-module JavaScript files had passed syntax parsing during the file-by-file inspection; modified atlas, visuals, activator and model modules were parsed again after changes.

### 3D model tests
- 3D is used where spatial/conic/set models add learning value, not forced onto every algebra topic.
- Chapter 1 Sets: 9 registered 3D model files loaded; all model frames executed in English and Hindi.
- Chapter 11 3D Geometry: 14 topics now map to 14 distinct 3D scenes; all 14 frames executed in English and Hindi.
- Conic double-cone scene was also frame-tested in both languages.
- Total unique 3D model scenes frame-tested: 24.

### Remaining QA limitation
These are source-level and controlled runtime-renderer checks. They do not replace a full live-browser screenshot review or testing on a physical Android device. Those visual/device checks remain separate and are not claimed as completed.


## Correction to the 30 Nov visual/question audit claims

This correction supersedes any stronger completion claim in the preceding follow-up sections.

- The earlier **209/209 distinct rendered visual bodies and 418 language variants** statement is withdrawn as a final verification result. That pass used a reconstructed/mock heading list; it did not prove that all live chapter sections loaded from the production modules render distinct topic-accurate visuals.
- The repository tree currently contains **202 Class XI Mathematics topic JavaScript modules**. Some advanced modules append additional sections at runtime, so the exact live section count must be measured from the actual loader registry, not inferred by adding an assumed number.
- The visual atlas can generate per-topic SVG fallbacks, but a unique generated key is not proof that the picture is mathematically distinct or pedagogically correct. Every chapter needs a real heading-to-diagram review.
- The current local authored visual inventory includes 4 separate 2D diagram files for Chapter 1, 10 named 2D diagram keys for Chapter 9 and 5 named 2D diagram keys for Chapter 10. Chapters 9 and 10 have no separate local 3D model files in their chapter folders; Chapter 10 currently has only one double-cone 3D scene registered and it is attached only to the first conic section.
- The current enhanced practice generator uses four parameterized question functions per chapter, each called ten times; its additional Q41–Q50 challenge loop reuses the fourth function with different indices. Therefore the reported 700 prompts are **not 700 independently authored, structurally distinct problems**. The question bank must be redesigned.
- The current Straight Lines practice file has 18 questions and a visible answer key. The current Conic Sections practice file has 14 questions and a visible answer key. Both fall short of the requested deep, varied JEE Advanced practice and answer-hiding behaviour.
- The previous 140-question arithmetic answer check does not validate the mathematical quality, novelty or difficulty of those generated questions.

### Confirmed follow-up work
- Added `JEE_ADVANCED_PYQ_PATTERN_ANALYSIS.md` with a pattern review for Straight Lines, Circle, Parabola, Ellipse and Hyperbola, grounded in the official IIT paper archive and chapter-wise topic-tagged paper listings.
- The analysis is a design reference only. It does not claim that every official PYQ has already been individually solved or tagged.
- Browser/Android visual QA remains incomplete. The last validation workflow failed in the separate Physics motion test at `tests/motion-kinematics.mjs:14` because the bike catalog exposed zero wheel nodes where the test expects two. The Maths changes have not fixed or altered that Physics asset/test.


## Follow-up work added after the correction

- Added a dedicated JEE Advanced PYQ pattern-analysis document covering Straight Lines, Circle, Parabola, Ellipse and Hyperbola. It distinguishes official archive sources from third-party topic tagging and does not reproduce official question statements.
- Expanded Conic Sections from 13 to 19 separately loaded topic modules. The six new topics cover circle tangent/chord of contact, radical axis/coaxal circles, parabola focal chords/tangent-normal, ellipse tangent-normal, hyperbola tangent/asymptotes and degenerate conics.
- Added five 3D conic learning scenes: a comparative overview plus separate circle, ellipse, parabola and hyperbola plane sections. The scene files are included in the content loader and topic activation map.
- Added topic-specific 2D SVG branches for the new conic topics.
- Added 10 original multi-concept JEE Advanced-inspired challenge problems to Straight Lines and 10 to Conic Sections. Each question is visible before its separately collapsed hint and solution.
- Collapsed the answer keys in the existing Straight Lines and Conic Sections practice sections.
- Corrected English instruction prompts that remained inside the Hindi worked-example sections of the original 13 Conic Sections topics.
- Updated both chapter READMEs to state what has been added and what still needs QA.

### Still not complete

- The shared 40+10 enhanced bank used by all 14 chapters still has parameterized question families; its 10-question challenge loop reuses the fourth generator. This is not an acceptable final JEE Advanced question bank and remains to be rewritten chapter by chapter.
- The ten new challenge questions in each of Chapters 9 and 10 have not yet passed a full independent solution audit or browser rendering test. The authored derivations were checked during preparation, and one angle calculation and one reflection explanation were corrected, but final academic sign-off is pending.
- The live website has not yet been visually checked topic-by-topic on desktop and Android.
- The latest known GitHub Actions validation before these additions failed at the separate Physics motion assertion `tests/motion-kinematics.mjs:14` (actual bike wheel-node count 0, expected 4). The new Maths work does not alter Physics motion assets and this failure remains separate.


- Removed the shared Q41–Q50 loop that had simply called the same fourth generator again with shifted indices. The shared generated banks are now honestly labelled as concept drills rather than independently authored JEE Advanced problems.
- Added ten individually written, multi-concept challenge questions each for Straight Lines and Conic Sections. Other twelve chapters still need their own independently authored advanced sets; the shared generated drills are not considered a replacement.
- The Hindi SVG-label dictionary is now applied centrally to all chapter-authored visual functions, including common labels such as undefined/zero, tangent/normal, focus/directrix, circle/parabola/ellipse/hyperbola, axes and distances.


## Latest validation result for the current main commit

- GitHub Actions path/manifest validation: **passed** — 14 chapter index references and 625 sequentially loaded modules.
- JavaScript syntax validation: **passed** — 625 active loader modules and 3 Physics motion 3D modules.
- The combined validation job then failed at the separate Physics motion assertion `tests/motion-kinematics.mjs:14`: actual bike wheel-node count 0, expected 4. This is not a Mathematics parser or conic-model syntax failure.
- Because the job stops at that assertion, Chromium installation and browser smoke tests are skipped. Android/device visual QA is also still pending.
- The duplicated Q41–Q50 generator has been removed. The remaining shared Q1–Q40 are still parameterized concept drills, not a finished bank of 40 independently authored hard questions. Chapters 9 and 10 now have 10 additional original challenge questions each; the other 12 chapters still need their own independently authored advanced sets.


- Added a topic-matched 3D trigonometry scene for the Unit Circle and Trigonometric Graphs topics. It connects rotation on the unit circle with the sine and cosine traces. The Chapter 3 README now documents its scope and pending mobile/browser QA.

## Final follow-up work — 30 Nov 2026

### JEE Advanced pattern study and original question bank
- Used the official JEE Advanced archive as the primary paper source and the official JEE Advanced syllabus to scope coordinate geometry, conics and related Class XI concepts.
- The existing pattern-analysis note records recurring structures for Straight Lines, Circle, Parabola, Ellipse and Hyperbola: locus and distance constraints, line families/concurrency, tangent and chord-of-contact conditions, radical axes/coaxal circles, focal chords, normals, common tangents, eccentricity/focus constraints, and parameter/discriminant cases.
- Added **10 individually authored JEE Advanced-inspired questions in each of the 14 Class XI Mathematics chapters (140 total)**. The new questions use different mathematical structures rather than changing only numerical values. Each question has a bilingual statement and a separately collapsed worked solution; most also have a collapsed hint. These are original practice questions, not official PYQs.
- Chapters 9 and 10 retain their separate 10-question challenge sets. Chapters 1–8 and 11–14 now receive a first set of four and a second set of six individually authored challenge questions.
- The earlier 40-item per-chapter generated sets remain available only as **concept drills / generated variants**. They are explicitly not labelled as the final JEE Advanced bank; the advanced challenge sets are separate.

### Conic and visual scope
- Chapter 10 contains 19 separately loaded topic sections, including circle tangent/chord-of-contact, radical axis/coaxal circles, parabola focal chords/tangent-normal, ellipse tangent-normal, hyperbola tangent/asymptotes and degenerate conics.
- Five conic 3D scene types are registered: comparative double-cone overview, circle section, ellipse section, parabola section and hyperbola section. They are attached to related conic topics; the 2D topic diagrams remain separately mapped.
- The last completed source-level Maths audit measured 14 chapters, 242 numbered topic sections, 343 sections overall, 345 diagram registry keys and 34 3D model registry keys. It reported no missing topic diagram renderers, invalid SVG outputs, missing bilingual topic headings or invalid assigned 3D model references. This is a registry/render-function audit, not a human review of every diagram's mathematical accuracy or a device screenshot review.
- The trig standard-angle table now names all six functions in both languages, includes Hindi names with the angle symbol θ and English names with their standard abbreviations. The browser test now locates the table by its actual body content rather than relying on a brittle section-title match.

### Validation boundary
- The browser smoke test has been updated to check all 14 chapter challenge sets (10 authored questions per chapter), collapsed solutions, the trig table and the expected trigonometry 3D assignment count. Its latest run must be checked before claiming it passes.
- Physical Android testing and a full human topic-by-topic visual review remain outstanding.
- The separate Physics motion regression is intentionally untouched. Its last recorded failure is tests/motion-kinematics.mjs:14 (catalog wheel-node count 0 where that legacy test expects 4); it is not a Maths failure and this Maths work does not claim to fix it.
- Class XII content, Mock Test/PYQ content and Physics motion assets were not changed by this Maths update.


## VenuJEE (24) continuation — 30 Nov 2026

### Rechecked validation findings
- Re-read the latest available Actions log (run `46439956712`). The source-level Maths visual audit completed successfully: 14 chapters, 242 numbered topic sections, 319 total sections, 331 diagram registry keys and 34 3D model registry keys. The per-chapter audit reported no missing diagram renderers, invalid SVGs, missing bilingual topic bodies or invalid assigned 3D references. This remains a registry/render-function audit, not manual academic approval of every graphic.
- The browser smoke test failed before completing its Maths checks because its trig-table assertion searched for a nested `body.hi` property even though the selected content may be represented as a different nested string shape. Updated the test to recursively locate the bilingual table HTML. Also corrected a stale expectation of two Chapter 3 3D assignments; the actual visual audit reports one topic assignment. Commit: `2860399e423aedf9bfe87a248e7d10a669713bd2`. This fix has not yet been verified by a fresh browser workflow run.
- The separate Physics regression still fails at `tests/motion-kinematics.mjs:14` (bike wheel-node count 0 vs expected 4). No Physics motion model or sound asset was changed.

### Academic corrections made
- Independently recalculated the complex-plane Apollonius locus challenge in the shared original bank. Correct result is `3(x+2)^2+3(y−1)^2=8`, centre `(−2,1)`, radius `√(8/3)`; the previous radius 2 was wrong.
- Re-solved the absolute-value inequality `|2x−3|+|x+1|≤8` by intervals. Correct solution is `[−2,10/3]`; the earlier solution omitted the valid interval ([−2,−1)).
- Corrected both English and Hindi derivations and the final answer in `chapter-specific-advanced-banks.js`. Commit: `b610c1ac93171066cfba11def52551e89f053931`.

### PYQ reference boundary
- The official JEE Advanced archive provides past papers from 2007–2025. The 2026 official syllabus and question-paper brochure specify the mathematical scope and emphasize comprehension, reasoning and analytical ability. The authored VenuJEE challenge questions remain original practice; they are not official PYQs.
- The shared 40-question generated concept drills are still parameterized and must not be described as a high-difficulty, individually authored bank. The separately authored 10-question challenge sets are structurally more varied, but a full independent solution audit of all 140 questions and a fresh live browser/Android review remain outstanding.

## Latest verified run — 30 Nov 2026
- Browser smoke test: **PASS**. The run verified the bilingual standard-angle table, 10 authored challenge questions per chapter (140 total), topic-matched trig 3D assignment, targeted Maths diagrams, and successful mounting/painting of the new Maths 3D scenes.
- Maths source audit: **PASS**. 323 Maths files loaded; 14 chapters; 343 sections; 242 numbered topics; 345 diagram registry keys; 34 model registry keys.
- Audit error arrays were empty: missing topic visuals, invalid SVGs, missing bilingual topic content and invalid/missing assigned 3D model references all reported []. Every assigned model frame was invoked in both English and Hindi during the source audit.
- Chapter 10: 19 numbered topics and 19 unique 2D diagram keys; 17 topic sections have a relevant conic 3D assignment. Chapter 11: 14 numbered topics, 14 unique 2D keys and 14 3D assignments. Chapter 1 has 9 3D assignments; Chapter 3 has one numbered-topic 3D assignment (the browser content check also verifies the matching unit-circle/graph section assignments).
- The separate Physics motion regression remains **FAIL** at tests/motion-kinematics.mjs:14: actual wheel-node count 0 versus the test's expected 4. Physics motion assets were not changed in this Maths pass. This does not invalidate the passing Maths browser and visual audits.
- Android-device manual review is still outstanding; browser smoke and source-level SVG/model-frame checks are not a substitute for a final physical-device visual pass.

## VenuJEE (24) final continuation — coordinate-geometry and question-bank closeout

### Official syllabus coverage
- Cross-checked the published JEE Advanced 2026 Mathematics syllabus. It explicitly lists triangle centroid/orthocentre/incentre/circumcentre; circle tangents, normals and chords; parametric circle equations; circle-circle and circle-line intersections; circles through common points; standard conics with foci/directrices/eccentricity and tangent/normal; and locus problems.
- Added three bilingual topic modules to close concrete coordinate-geometry gaps:
  - Chapter 9.13: centroid, orthocentre, circumcentre, incentre and Euler line.
  - Chapter 10.20: parametric circle, tangent and normal.
  - Chapter 10.21: intersections of two circles, radical axis and circle family through common points.
- Each new topic has its own 2D SVG. These are planar topics; no decorative 3D model was added.
- Chapter 9 now has 13 numbered topics and 13 unique 2D topic keys. Chapter 10 now has 21 numbered topics and 21 unique 2D topic keys.

### Latest source-level audit
- 326 Mathematics source modules loaded in the audit.
- 14 chapters, 346 total content sections and **245 numbered topic sections**.
- 348 registered 2D diagram keys and 34 registered 3D model keys.
- All 245 numbered topics have a diagram key unique within their chapter; chapter summaries report unique 2D keys equal to numbered topic counts.
- Audit arrays for missing visuals, invalid SVG output, missing bilingual content and invalid assigned 3D references were empty.
- This verifies registry resolution and SVG generation in a controlled runtime, not manual visual approval of every label/diagram or Android device rendering.

### Question-bank audit
- **144 original bilingual JEE Advanced-inspired challenge questions** are now registered: 10 in each of 12 chapters and 12 each in Straight Lines and Conic Sections.
- Automated content audit passed: English/Hindi counts match, every question has a prompt and collapsed worked solution, and no exact duplicate English prompts were found.
- The 40 generated questions per chapter (560 total) remain concept/foundation drills, not 560 independently authored Advanced problems. They are now collapsed by default, and the final group is labelled “mixed concept practice” in both languages rather than being mislabelled as Advanced.
- The original challenge sets are the primary advanced practice path. The generated drills are retained as optional repetition practice; they are not counted as original Advanced questions.

### Browser and remaining QA
- Latest completed validation run `46455095086`: browser smoke test **PASS**, Maths topic-visual audit **PASS**, and original bilingual question-bank audit **PASS**. Browser checks verified the login screen, protected Mock Test route, targeted Maths diagrams, trig table, new geometry topic diagrams and bilingual Maths 3D mounting/painting.
- The source audit verified 245/245 numbered topics with unique 2D diagram keys, no missing visuals/invalid SVGs/missing bilingual content/invalid assigned 3D references; the question-bank audit verified 144 original bilingual challenge prompts with zero exact duplicates and correctly collapsed/misclassification-free 40-question concept drills in every chapter.
- The separate Physics motion regression still fails at `tests/motion-kinematics.mjs:14`: the legacy check sees 0 bike wheel nodes where it expects 4. This is a Physics 3D model/catalog issue and is intentionally deferred to the next 3D phase; no Physics motion assets were edited here.
- Physical Android testing and a manual topic-by-topic academic review remain outstanding. Do not interpret source-level tests as completion of those manual checks.
- Class XII and Mock Test/PYQ website content remain untouched.
