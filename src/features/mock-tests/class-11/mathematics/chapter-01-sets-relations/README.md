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
- 70 Easy questions (Q001–Q035 and Q101–Q135), 67 Medium questions (Q036–Q047, Q049–Q070, Q136–Q144, Q146–Q163 and Q165–Q168), and 147 Hard questions are present (284 total). The 100 added records use Q201–Q300 IDs and have bilingual prompts, four bilingual options, and bilingual explanations; their source-level mathematical audit remains in progress.
- The Part 1 PDF answer key omits Q1–Q9. Q11's printed key says option (a), but the relation as printed is reflexive, symmetric and transitive; the bank records the mathematically correct option (b) and flags the source-key discrepancy.
- Medium bank contains Q036–Q047 and Q049–Q070; Q048 is held for source-notation verification. Hard bank currently contains Q071–Q073, Q075–Q082, Q084, Q086–Q087 and Q089–Q099. Q074, Q083, Q085, Q088, Q100, Q182, Q186, Q188, Q189, Q192, Q194, Q198 and Q200 are held for answer/source audit; Q089 and Q090 have corrected answers because the printed key is wrong. Q074 is held because the printed key's 2048 answer conflicts with the known count of preorders on a 4-element labelled set (355), and requires source/page verification. Q044's printed answer assumes all 50 people speak at least one of the two languages; otherwise the data are insufficient. Q139's printed key is corrected: the given values yield 373, option (a). Q167's printed key is also inconsistent with positive-natural-number solutions; only (4,3) is valid, option (a). Q192's stated condition fails reflexivity, so it is held.
- The 284-question bank is on the feature branch and is not live until the PR is reviewed and merged. Schema validation passes; the newly added Part 3 questions still require a full source-by-source mathematical audit before they should be treated as final.

## Source audit
The five supplied PDFs cover the intended Q1–Q500 numbering. Part 3 clearly omits the Q289 question body and the Q289 answer-key entry; Q300 appears twice in the extracted answer-key text, which needs visual verification. Some question labels and answer-key columns in Parts 2, 4 and 5 are disrupted by PDF layout/OCR, so their apparent gaps must be checked against page images before declaring any additional question missing. The user authorized one VenuJEE-authored replacement question for the missing item; it must be clearly marked as original and independently verified.

Question data must not be invented to fill source gaps or claimed as verified until every question and answer has been checked.
