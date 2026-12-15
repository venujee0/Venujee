import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { detectQuestionExamTags } from './step7c-forensic-audit.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

// 1. Verify the 6 specified questions in chemistry-structure-of-atom and maths-class-11-practicals
{
  const loadBank = (rel) => {
    const ctx = { window: { VENU_CHAPTER_MOCK_BANKS: {} } };
    vm.runInNewContext(fs.readFileSync(path.join(ROOT, rel), 'utf8'), ctx);
    return Object.values(ctx.window.VENU_CHAPTER_MOCK_BANKS)[0];
  };

  const atomBank = loadBank('src/features/mock-tests/class-11/chemistry/chemistry-structure-of-atom.js');
  for (const qid of ['chemistry-structure-of-atom_Q077', 'chemistry-structure-of-atom_Q079', 'chemistry-structure-of-atom_Q081']) {
    const q = atomBank.questions.find((x) => x.id === qid);
    assert.ok(q, `Missing ${qid}`);
    assert.deepEqual(detectQuestionExamTags(q), [], `${qid} ("uncertainty") must not trigger NCERT`);
  }

  const pracBank = loadBank('src/features/mock-tests/class-11/mathematics/maths-class-11-practicals.js');
  for (const qid of ['maths-class-11-practicals_Q077', 'maths-class-11-practicals_Q079', 'maths-class-11-practicals_Q081']) {
    const q = pracBank.questions.find((x) => x.id === qid);
    assert.ok(q, `Missing ${qid}`);
    assert.deepEqual(detectQuestionExamTags(q), [], `${qid} ("Galton board") must not trigger Board`);
  }
}

// 2. False-positive and false-negative word-boundary cases
{
  // False positives to reject
  assert.deepEqual(detectQuestionExamTags({ question: { en: 'Heisenberg uncertainty principle states...' } }), []);
  assert.deepEqual(detectQuestionExamTags({ question: { en: 'A ball drops through a Galton board.' } }), []);
  assert.deepEqual(detectQuestionExamTags({ question: { en: 'On a chessboard or blackboard problem...' } }), []);

  // True positives (avoiding false negatives)
  assert.ok(detectQuestionExamTags({ question: { en: '[NCERT] Find the wavelength...' } }).includes('NCERT'));
  assert.ok(detectQuestionExamTags({ question: { en: 'Based on NCERT Exemplar class 11' } }).includes('NCERT'));
  assert.ok(detectQuestionExamTags({ question: { en: '[Board] Derive the expression...' } }).includes('Board'));
  assert.ok(detectQuestionExamTags({ question: { en: 'Asked in CBSE Board 2023' } }).includes('Board'));
  assert.ok(detectQuestionExamTags({ question: { en: 'Important for board exam preparation' } }).includes('Board'));
}

// 3. Structured examTags support (array, string, object) & no double counting
{
  assert.deepEqual(
    detectQuestionExamTags({ question: { en: 'Find x.' }, examTags: ['NCERT', 'Board'] }),
    ['NCERT', 'Board']
  );
  assert.deepEqual(
    detectQuestionExamTags({ question: { en: 'Find x.' }, examTags: 'JEE Main, NCERT' }),
    ['JEE Main', 'NCERT']
  );
  assert.deepEqual(
    detectQuestionExamTags({ question: { en: 'Find x.' }, examTags: { Board: true, Olympiad: true, CBSE: false } }),
    ['Board', 'Olympiad']
  );
  // Both text and structured examTags present -> counted once per tag
  assert.deepEqual(
    detectQuestionExamTags({ question: { en: '[NCERT] Find x.' }, examTags: ['NCERT'] }),
    ['NCERT']
  );
}

// 4. check-js-syntax.mjs uses vm.Script (no spawnSync), runs < 5000ms, and catches syntax errors with filename
{
  const syntaxScript = fs.readFileSync(path.join(ROOT, 'tests/check-js-syntax.mjs'), 'utf8');
  assert.ok(!syntaxScript.includes('spawnSync'), 'check-js-syntax.mjs must not use spawnSync');
  assert.ok(syntaxScript.includes('vm.Script'), 'check-js-syntax.mjs must use vm.Script');

  const t0 = performance.now();
  const out = execFileSync(process.execPath, ['tests/check-js-syntax.mjs'], { cwd: ROOT, encoding: 'utf8' });
  const elapsedMs = performance.now() - t0;
  assert.ok(out.includes('Syntax check passed for 2553 active loader modules and 3 motion 3D modules.'), out);
  assert.ok(elapsedMs < 5000, `check-js-syntax.mjs took ${elapsedMs.toFixed(1)}ms (expected < 5000ms)`);

  // Verify vm.Script reports filename on syntax error
  let caughtErr = null;
  try {
    new vm.Script('function broken( { return 1; }', { filename: 'synthetic-broken.js' });
  } catch (e) {
    caughtErr = e;
  }
  assert.ok(caughtErr instanceof SyntaxError);
  assert.ok(String(caughtErr.stack).includes('synthetic-broken.js'));

  console.log(`ALL TASK-008 REGRESSION TESTS PASSED (check-js-syntax.mjs elapsed: ${elapsedMs.toFixed(1)} ms)`);
}
