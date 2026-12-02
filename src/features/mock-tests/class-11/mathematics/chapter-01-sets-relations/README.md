# Class 11 Mathematics — Sets & Relations Mock Test Bank

## Agreed behaviour
- Each test contains 20 unique questions selected uniformly at random from the combined Easy, Medium and Hard pools.
- There are no per-difficulty quotas. A fresh test is a fresh sample.
- Every question, all four options, and its explanation must have complete English and Hindi versions.
- A test cannot be generated unless all selected-bank records pass schema and answer-key validation.
- Question cards use the subtle VenuJEE background watermark from `watermark.css`; it is decorative, pointer-transparent and must not reduce text contrast.

## Files
- `easy.js`, `medium.js`, `hard.js`: question records grouped by difficulty.
- `answer-keys.js`: verified correct option index and bilingual explanation keyed by stable question ID.
- `test-generator.js`: validation and random sampling.
- `watermark.css`: reusable per-question watermark treatment.

## Progress
- 70 Easy, 67 Medium, and 172 Hard questions are present: **309 total**. Added corrected bilingual Q301–Q310 from Part 4 and 15 original bilingual questions Q501–Q515.
- All 309 records currently pass structural validation: unique IDs, English/Hindi prompts, four bilingual options, bilingual explanations, valid answer-key indices, and no orphan keys.
- The remaining target is **190 additional questions** to reach exactly 499. Source-level mathematical review of the remaining Part 4/Part 5 material is still in progress; do not treat the source PDFs' printed answer letters as authoritative without checking them.
- Changes are on `feat/class11-sets-relations-mocktest` under PR #4; `main` remains untouched.
