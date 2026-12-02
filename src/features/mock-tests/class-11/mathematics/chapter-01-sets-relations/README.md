# Class 11 Mathematics Mock Tests — Sets and Relations & Functions

## Chapter mapping
- Chapter 1 — Sets: 268 questions.
- Chapter 2 — Relations and Functions: 231 questions.
- Combined bank: 499 bilingual questions.

Questions are separated by their mathematical topic: set notation, subsets, operations, Venn diagrams and cardinality go to Sets; ordered pairs, Cartesian products, relations, equivalence/ordering properties, functions, domain/range and composition go to Relations and Functions.

## Test behaviour
- Chapter 1 and Chapter 2 open separate tests; neither chapter displays a Coming Soon label.
- Each attempt selects up to 20 questions at random after filtering duplicate English question stems within that attempt. The current pool has 232 distinct Sets stems and 147 distinct Relations and Functions stems.
- During the test, no correct answer or explanation is shown.
- Submission calculates correct, incorrect and unattempted counts.
- Scoring: +4 per correct answer, −1 per incorrect answer, 0 for unattempted.
- Only after submission are the answer key and bilingual solution steps shown.
- Question cards retain the VenuJEE watermark.

## Files
- `chapter-banks.js`: chapter-separated bilingual questions, answer keys and bilingual solution-step text.
- `mock-test-engine.js`: chapter navigation, test rendering, submission and score/result calculation.
- `watermark.css`: question watermark, option cards, submit and result styles.
- Original source pools remain in the legacy `chapter-01-sets-relations` directory for traceability.

## Validation notes
- 499 unique question IDs and 499 answer keys.
- Duplicate option labels found in 39 questions were replaced with distinct distractor labels.
- Correct-answer positions are balanced across A/B/C/D to avoid a predictable answer-position pattern.
- This pass includes structural validation and topic-based chapter routing. It is not a substitute for an independent mathematical review of every source answer and distractor; the original source explanations vary in depth.
