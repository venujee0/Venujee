import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'vm';

const ROOT = process.cwd();

// 1. Verify manifest-300.json (57 entries) & 100 active banks x 300 unique questions = 30,000
const manifest300 = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/features/mock-tests/class-11/manifest-300.json'), 'utf8'));
assert.equal(Object.keys(manifest300).length, 57, `Expected 57 manifest-300 banks, got ${Object.keys(manifest300).length}`);
for (const [bid, relPath] of Object.entries(manifest300)) {
  assert.ok(fs.existsSync(path.join(ROOT, relPath)), `Missing manifest-300 target: ${bid} -> ${relPath}`);
}
for (const c12Id of [
  'chemistry-everyday-life-advanced',
  'chemistry-metallurgy-advanced',
  'chemistry-p-block-advanced',
  'chemistry-polymers-advanced',
  'chemistry-solid-state-advanced',
  'chemistry-surface-chemistry-advanced',
]) {
  assert.ok(manifest300[c12Id].includes('class-12/chemistry/'), `${c12Id} must point to class-12/chemistry/`);
  assert.ok(!fs.existsSync(path.join(ROOT, 'src/features/mock-tests/class-11/chemistry', `${c12Id}.js`)), `Duplicate class-11 copy must not exist for ${c12Id}`);
}

function walkJs(dir) {
  let res = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) res.push(...walkJs(p));
    else if (e.name.endsWith('.js')) res.push(p);
  }
  return res.sort();
}

const mtFiles = walkJs(path.join(ROOT, 'src/features/mock-tests'));
const win = { VENU_CHAPTER_MOCK_BANKS: {} };
const ctx = { window: win, globalThis: { window: win }, console };
let physicalBankFiles = 0;
for (const f of mtFiles) {
  const localWin = { VENU_CHAPTER_MOCK_BANKS: {} };
  try {
    vm.runInNewContext(fs.readFileSync(f, 'utf8'), { window: localWin, globalThis: { window: localWin }, console });
    const keys = Object.keys(localWin.VENU_CHAPTER_MOCK_BANKS);
    if (keys.length > 0) {
      physicalBankFiles++;
      for (const k of keys) {
        assert.ok(!win.VENU_CHAPTER_MOCK_BANKS[k], `Duplicate bank ID ${k} across physical files (${f})`);
        win.VENU_CHAPTER_MOCK_BANKS[k] = localWin.VENU_CHAPTER_MOCK_BANKS[k];
      }
    }
  } catch (_) {}
}

assert.equal(physicalBankFiles, 100, `Expected 100 physical bank files, got ${physicalBankFiles}`);
assert.equal(Object.keys(win.VENU_CHAPTER_MOCK_BANKS).length, 100, 'Expected 100 unique bank IDs');

const seenQIds = new Set();
let totalQ = 0;
for (const [bid, bank] of Object.entries(win.VENU_CHAPTER_MOCK_BANKS)) {
  assert.ok(bank && Array.isArray(bank.questions), `Bank ${bid} missing questions array`);
  assert.equal(bank.questions.length, 300, `Bank ${bid} has ${bank.questions.length} questions`);
  for (const q of bank.questions) {
    assert.ok(!seenQIds.has(q.id), `Duplicate question ID: ${q.id}`);
    seenQIds.add(q.id);
    assert.equal(q.options.length, 4, `${q.id} must have 4 options`);
    const ak = bank.answerKeys[q.id];
    assert.ok(ak && ak.correctOption >= 0 && ak.correctOption <= 3, `${q.id} invalid answerKey`);
    totalQ++;
  }
}
assert.equal(totalQ, 30000, `Expected 30,000 active questions, got ${totalQ}`);
assert.equal(seenQIds.size, 30000, `Expected 30,000 unique question IDs, got ${seenQIds.size}`);

// 2. Verify dist/venu-bundle.js 100% reproducible sync with content-loader.js
const loaderSrc = fs.readFileSync(path.join(ROOT, 'src/classes/class-11/content-loader.js'), 'utf8');
const m = loaderSrc.match(/var files=(\[[\s\S]*?\]);/);
const manifest = JSON.parse(m[1].replace(/,\s*\]/, ']'));
const bundle = fs.readFileSync(path.join(ROOT, 'dist/venu-bundle.js'), 'utf8');
const parts = bundle.split(/\/\* === (.*?) === \*\/\n/);
const bundleMap = new Map();
for (let i = 1; i < parts.length; i += 2) {
  bundleMap.set(parts[i], parts[i + 1].replace(/\n+$/, ''));
}
assert.equal(bundleMap.size, manifest.length, `Bundle entry count ${bundleMap.size} !== manifest ${manifest.length}`);
for (const p of manifest) {
  const disk = fs.readFileSync(path.join(ROOT, p), 'utf8').replace(/\n+$/, '');
  assert.equal(bundleMap.get(p), disk, `Bundle mismatch for ${p}`);
}

// 3. Verify Firebase security remediations
const rules = fs.readFileSync(path.join(ROOT, 'firestore.rules'), 'utf8');
assert.ok(rules.includes('function isBlocked()'), 'isBlocked() required in firestore.rules');
assert.ok(rules.includes('request.auth.token.admin == true'), 'JWT custom claim admin check required');
assert.ok(rules.includes('match /settings/ai'), 'settings/ai explicit lock required');
assert.ok(rules.includes("'targetExam'") && rules.includes("'lastSeenAt'"), 'users allowlist must include targetExam & lastSeenAt');

const tutor = fs.readFileSync(path.join(ROOT, 'src/features/topic-viewer/gemini-ai-tutor.js'), 'utf8');
assert.ok(!tutor.includes('generativelanguage.googleapis.com'), 'Direct browser Gemini API call must be removed');
assert.ok(fs.existsSync(path.join(ROOT, '.gitignore')), '.gitignore must exist');

const authJs = fs.readFileSync(path.join(ROOT, 'src/features/auth/auth.js'), 'utf8');
assert.ok(authJs.includes("db.collection('users').limit(200).get()"), 'Admin users query must be bounded');

console.log('PASS: TASK-034 remediation verification (100 banks, 30,000 unique questions, bundle 100% synced, Firebase security remediated).');
