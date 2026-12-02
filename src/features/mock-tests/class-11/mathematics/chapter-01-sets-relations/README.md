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
- 70 Easy, 67 Medium, and 362 Hard question records: **499 total**.
- Added Q311–Q500 as 190 bilingual original practice questions with four options and bilingual explanations/answer keys.
- Structural validation passed: 499 unique question IDs, 499 answer keys, four bilingual options per question, bilingual prompts and explanations, valid answer-key indices, and no duplicate IDs.
- This is a structural/content-schema check, not a full independent mathematical proof audit of every answer. A separate answer-by-answer mathematical review is still recommended before publishing the test to students.
- Changes are on `feat/class11-sets-relations-mocktest` under PR #4; `main` remains untouched.
