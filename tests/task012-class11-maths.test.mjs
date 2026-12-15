import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import assert from 'node:assert/strict';

const ROOT = process.cwd();

function createSandbox() {
  const noop = () => {};
  const makeEl = (tag = 'div') => ({
    tagName: tag.toUpperCase(),
    id: '', className: '', style: {}, dataset: {},
    innerHTML: '', textContent: '', children: [],
    appendChild(c) { this.children.push(c); return c; },
    setAttribute: noop, getAttribute: () => null,
    addEventListener: noop, removeEventListener: noop,
    querySelector: () => null, querySelectorAll: () => [],
    remove: noop,
    classList: { add: noop, remove: noop, toggle: noop, contains: () => false },
  });
  const win = {
    VENU_CHAPTERS_DATA: [],
    VENU_CHAPTERS: [],
    VENU_DG: {},
    VENU_D3: {},
    VENU_CHAPTER_MOCK_BANKS: {},
    addEventListener: noop, removeEventListener: noop,
    location: { hash: '', reload: noop },
    scrollTo: noop,
    localStorage: { getItem: () => null, setItem: noop, removeItem: noop },
    console, setTimeout, clearTimeout,
    navigator: { userAgent: 'node-vm' }
  };
  win.window = win;
  win.self = win;
  win.globalThis = win;
  win.document = {
    documentElement: { lang: 'en', setAttribute: noop, getAttribute: () => 'en' },
    head: makeEl('head'), body: makeEl('body'),
    getElementById: (id) => (id === 'app' ? makeEl('div') : null),
    createElement: (t) => makeEl(t),
    querySelector: () => null, querySelectorAll: () => [], addEventListener: noop,
  };
  return vm.createContext(win);
}

const ctx = createSandbox();
const loaderSrc = fs.readFileSync(path.join(ROOT, 'src/classes/class-11/content-loader.js'), 'utf8');
const m1 = loaderSrc.match(/var files=(\[[\s\S]*?\]);/);
const m2 = loaderSrc.match(/var chemistryExtendedFiles=(\[[\s\S]*?\]);/);
const m3 = loaderSrc.match(/var chemistryDiagramFiles=(\[[\s\S]*?\]);/);
const allFiles = [
  ...vm.runInNewContext(m1[1]),
  ...(m2 ? vm.runInNewContext(m2[1]) : []),
  ...(m3 ? vm.runInNewContext(m3[1]) : [])
];

for (const rel of allFiles) {
  const abs = path.join(ROOT, rel);
  if (!fs.existsSync(abs) || rel === 'app.js' || rel === 'src/features/books/navigation.js') continue;
  vm.runInContext(fs.readFileSync(abs, 'utf8'), ctx, { filename: rel });
}

const c11Maths = ctx.VENU_CHAPTERS_DATA.filter(c => c.cls === 11 && c.subject === 'maths');
assert.equal(c11Maths.length, 18, `Expected 18 Class 11 Maths chapters, got ${c11Maths.length}`);

let oddDollarCount = 0;
let ltInMathCount = 0;
let missingDg = 0;
let missingD3 = 0;

function checkText(str) {
  if (!str || typeof str !== 'string') return;
  const parts = str.split('$');
  if ((parts.length - 1) % 2 !== 0) oddDollarCount++;
  for (let i = 1; i < parts.length; i += 2) {
    if (parts[i].includes('<')) ltInMathCount++;
  }
}

for (const ch of c11Maths) {
  for (const sec of (ch.sections || [])) {
    if (sec.dg && !ctx.VENU_DG[sec.dg]) missingDg++;
    if (sec.d3 && !ctx.VENU_D3[sec.d3]) missingD3++;
    if (sec.body) {
      checkText(sec.body.en);
      checkText(sec.body.hi);
    }
  }
}

assert.equal(oddDollarCount, 0, `Found ${oddDollarCount} odd-$ issues`);
assert.equal(ltInMathCount, 0, `Found ${ltInMathCount} raw < inside $...$`);
assert.equal(missingDg, 0, `Found ${missingDg} missing 2D dg diagrams`);
assert.equal(missingD3, 0, `Found ${missingD3} missing 3D d3 diagrams`);

const upgraded = c11Maths;
assert.equal(upgraded.length, 18, 'Expected all 18 Class 11 Maths chapters');

const globalHard30 = new Set();
for (const ch of upgraded) {
  const hardSec = ch.sections.find(s => s.h && s.h.en && s.h.en.includes('30 Hard Practice Problems'));
  assert.ok(hardSec, `Missing 30 Hard Practice Problems section in ${ch.id}`);
  const enMatches = [...hardSec.body.en.matchAll(/<article class="practice-question"[^>]*><h4>[^<]+<\/h4><p>([\s\S]*?)<\/p>/g)].map(m => m[1].trim());
  const hiMatches = [...hardSec.body.hi.matchAll(/<article class="practice-question"[^>]*><h4>[^<]+<\/h4><p>([\s\S]*?)<\/p>/g)].map(m => m[1].trim());
  assert.equal(enMatches.length, 30, `Expected 30 Hard30 EN questions in ${ch.id}, got ${enMatches.length}`);
  assert.equal(hiMatches.length, 30, `Expected 30 Hard30 HI questions in ${ch.id}, got ${hiMatches.length}`);
  const localSet = new Set(enMatches);
  assert.equal(localSet.size, 30, `Expected 30 unique Hard30 questions in ${ch.id}, got ${localSet.size}`);
  for (let i = 0; i < 30; i++) {
    assert.ok(!enMatches[i].includes('Solve the multi-step analytical/proof problem from'), `Generic placeholder in ${ch.id}`);
    assert.notEqual(enMatches[i], hiMatches[i], `Missing Hindi translation in ${ch.id} Q${i + 1}`);
    globalHard30.add(enMatches[i]);
  }
}
assert.equal(globalHard30.size, 540, `Expected 540 globally unique Hard30 questions, got ${globalHard30.size}`);

// Load and verify all 18 Class 11 Maths mock banks
const mockDir = path.join(ROOT, 'src/features/mock-tests/class-11/mathematics');
for (const fn of fs.readdirSync(mockDir)) {
  if (fn.endsWith('.js')) {
    vm.runInContext(fs.readFileSync(path.join(mockDir, fn), 'utf8'), ctx, { filename: fn });
  }
}

let totalMcqs = 0;
let badKeys = 0;
let expParityGaps = 0;
let optParityGaps = 0;

for (const ch of c11Maths) {
  const bankObj = ctx.VENU_CHAPTER_MOCK_BANKS[ch.id];
  const bank = bankObj?.questions;
  const keys = bankObj?.answerKeys || {};
  assert.ok(Array.isArray(bank) && bank.length === 300, `Mock bank ${ch.id} missing or != 300 MCQs`);
  for (const q of bank) {
    totalMcqs++;
    const ak = keys[q.id];
    const co = ak?.correctOption;
    if (typeof co !== 'number' || co < 0 || co > 3) badKeys++;
    const exp = ak?.explanation;
    if (exp && exp.en && exp.hi && exp.en === exp.hi && /[a-zA-Z]{3,}/.test(exp.en)) {
      expParityGaps++;
    }
    if (Array.isArray(q.options)) {
      for (const opt of q.options) {
        if (opt.en && opt.hi && opt.en === opt.hi && /[a-zA-Z]{4,}/.test(opt.en.replace(/arctan/g, ""))) {
          optParityGaps++;
        }
      }
    }
  }
}

assert.equal(totalMcqs, 5400, `Expected 5400 MCQs, got ${totalMcqs}`);
assert.equal(badKeys, 0, `Found ${badKeys} invalid correctOption values`);
assert.equal(expParityGaps, 0, `Found ${expParityGaps} explanation Hindi parity gaps`);
assert.equal(optParityGaps, 0, `Found ${optParityGaps} option Hindi parity gaps`);

console.log(JSON.stringify({
  status: 'PASS',
  chapters: c11Maths.length,
  upgradedHard30: globalHard30.size,
  oddDollarCount,
  ltInMathCount,
  missingDg,
  missingD3,
  mockMcqs: totalMcqs,
  badKeys,
  expParityGaps,
  optParityGaps
}, null, 2));
