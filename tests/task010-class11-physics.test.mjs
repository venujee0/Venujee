import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import assert from 'node:assert/strict';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');

function createDomSandbox() {
  const noop = () => {};
  const makeEl = (tag = 'div') => ({
    tagName: tag.toUpperCase(),
    id: '',
    className: '',
    style: {},
    dataset: {},
    innerHTML: '',
    textContent: '',
    children: [],
    appendChild(c) {
      this.children.push(c);
      return c;
    },
    setAttribute: noop,
    getAttribute: () => null,
    addEventListener: noop,
    removeEventListener: noop,
    querySelector: () => null,
    querySelectorAll: () => [],
    remove: noop,
    classList: { add: noop, remove: noop, toggle: noop, contains: () => false },
  });
  const win = {
    VENU_CHAPTERS_DATA: [],
    VENU_CHAPTERS: [],
    VENU_DG: {},
    VENU_D3: {},
    VENU_CHAPTER_MOCK_BANKS: {},
    addEventListener: noop,
    removeEventListener: noop,
    location: { hash: '', reload: noop },
    scrollTo: noop,
    localStorage: { getItem: () => null, setItem: noop, removeItem: noop },
  };
  win.window = win;
  win.self = win;
  win.globalThis = win;
  win.document = {
    documentElement: { lang: 'en', setAttribute: noop, getAttribute: () => 'en' },
    head: makeEl('head'),
    body: makeEl('body'),
    getElementById: (id) => (id === 'app' ? makeEl('div') : null),
    createElement: (t) => makeEl(t),
    querySelector: () => null,
    querySelectorAll: () => [],
    addEventListener: noop,
  };
  win.navigator = { userAgent: 'node-vm' };
  win.console = console;
  win.setTimeout = setTimeout;
  win.clearTimeout = clearTimeout;
  return vm.createContext(win);
}

function stripTags(html) {
  return String(html || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
}

const loaderSrc = fs.readFileSync(path.join(ROOT, 'src/classes/class-11/content-loader.js'), 'utf8');
const m1 = loaderSrc.match(/var files=(\[[\s\S]*?\]);/);
const m2 = loaderSrc.match(/var chemistryExtendedFiles=(\[[\s\S]*?\]);/);
const m3 = loaderSrc.match(/var chemistryDiagramFiles=(\[[\s\S]*?\]);/);
assert.ok(m1, 'Could not find files array in content-loader.js');

const f1 = vm.runInNewContext(m1[1]);
const f2 = m2 ? vm.runInNewContext(m2[1]) : [];
const f3 = m3 ? vm.runInNewContext(m3[1]) : [];

const ctx = createDomSandbox();
for (const rel of [...f1, ...f2, ...f3]) {
  const abs = path.join(ROOT, rel);
  if (!fs.existsSync(abs) || rel === 'app.js' || rel === 'src/features/books/navigation.js') continue;
  vm.runInContext(fs.readFileSync(abs, 'utf8'), ctx, { filename: rel });
}

const allChapters = ctx.VENU_CHAPTERS_DATA || [];
const c11Physics = allChapters.filter((ch) => {
  const id = String(ch.id || '').toLowerCase();
  const cls = ch.class || ch.cls || (id.includes('class-12') || id.startsWith('c12') ? 12 : 11);
  return (ch.subject === 'physics' || id.startsWith('physics-')) && !id.includes('class-12') && cls !== 12;
});

// 1. Verify all 16 Class 11 Physics chapters & 524 sections
assert.equal(c11Physics.length, 16, `Expected 16 Class 11 Physics chapters, found ${c11Physics.length}`);

let totalSections = 0;
let oddDollarCount = 0;
let unescapedLessThanMath = 0;
let missingEnHi = 0;
let foundAngleBracketVx2 = false;

const HARD30_EXPECTED_IDS = [
  'physics-basic-mathematics',
  'physics-units-dimensions',
  'physics-motion-straight-line',
  'physics-motion-in-a-plane',
  'physics-laws-of-motion',
  'physics-work-energy-power',
  'physics-system-particles-rotation',
  'physics-gravitation',
  'physics-mechanical-solids',
  'physics-mechanical-fluids',
  'physics-thermal-properties',
  'physics-thermodynamics',
  'physics-kinetic-theory',
  'physics-oscillations',
  'physics-waves',
];

for (const ch of c11Physics) {
  const secs = ch.sections || [];
  totalSections += secs.length;

  const hard30Prompts = new Set();
  let hard30Count = 0;

  for (let i = 0; i < secs.length; i++) {
    const s = secs[i];
    const hEn = typeof s.h === 'object' ? (s.h.en || '') : (s.h || '');
    const hHi = typeof s.h === 'object' ? (s.h.hi || '') : '';
    const enHtml = typeof s.body === 'object' ? (s.body.en || '') : (s.body || '');
    const hiHtml = typeof s.body === 'object' ? (s.body.hi || '') : '';

    if (!hEn.trim() || !hHi.trim() || !enHtml.trim() || !hiHtml.trim()) {
      missingEnHi++;
    }

    if (enHtml.includes('⟨v_x²⟩') || enHtml.includes('⟨v_x^2⟩') || enHtml.includes('⟨v<sub>x</sub>²⟩')) {
      foundAngleBracketVx2 = true;
    }

    const enPlain = stripTags(enHtml);
    const hiPlain = stripTags(hiHtml);
    const dEn = (enPlain.match(/(?<!\\)\$/g) || []).length;
    const dHi = (hiPlain.match(/(?<!\\)\$/g) || []).length;
    if (dEn % 2 !== 0 || dHi % 2 !== 0) {
      oddDollarCount++;
      console.error(`Unmatched $ in ${ch.id} section #${i} (${hEn}): EN=${dEn}, HI=${dHi}`);
    }

    // Check for unescaped '<' inside $...$ math expressions
    for (const html of [enHtml, hiHtml]) {
      const mathSpans = html.match(/\$[^$]+\$/g) || [];
      for (const m of mathSpans) {
        // Ignore legitimate HTML tags if any, check raw '<' not followed by / or letter tag
        if (/</.test(m)) {
          unescapedLessThanMath++;
          console.error(`Unescaped < inside LaTeX in ${ch.id} section #${i}: ${m}`);
        }
      }
      // Check for <v_x²> raw tag corruption
      if (/<v_x/.test(html)) {
        unescapedLessThanMath++;
        console.error(`Corrupted <v_x tag in ${ch.id} section #${i}`);
      }
    }

    // Check hard30 section uniqueness
    if (/30\s+hard|hard\s+practice/i.test(hEn)) {
      const pqs = [...enHtml.matchAll(/<article class="practice-question"[^>]*>([\s\S]*?)<\/article>/g)];
      for (const pq of pqs) {
        hard30Count++;
        const prompt = stripTags(
          pq[1].replace(/<details[\s\S]*?<\/details>/g, '').replace(/<h4[\s\S]*?<\/h4>/g, '')
        ).toLowerCase();
        hard30Prompts.add(prompt);
      }
    }
  }

  if (HARD30_EXPECTED_IDS.includes(ch.id)) {
    assert.ok(hard30Count >= 30, `${ch.id} should have at least 30 hard30 problems, got ${hard30Count}`);
    assert.equal(
      hard30Prompts.size,
      hard30Count,
      `${ch.id} should have 100% unique hard30 problems (${hard30Count}), got ${hard30Prompts.size}`
    );
  }
}

assert.equal(totalSections, 524, `Expected 524 total sections, got ${totalSections}`);
assert.equal(missingEnHi, 0, `Expected 0 sections missing EN/HI, got ${missingEnHi}`);
assert.equal(oddDollarCount, 0, `Expected 0 odd-$ LaTeX errors, got ${oddDollarCount}`);
assert.equal(unescapedLessThanMath, 0, `Expected 0 unescaped '<' in LaTeX, got ${unescapedLessThanMath}`);
assert.ok(foundAngleBracketVx2, 'Expected ⟨v_x²⟩ to be present in kinetic theory');

// 2. Verify all 16 Class 11 Physics Mock Banks (4,800 MCQs)
const mockDir = path.join(ROOT, 'src/features/mock-tests/class-11/physics');
const mockFiles = fs.readdirSync(mockDir).filter((f) => f.endsWith('.js')).sort();
assert.equal(mockFiles.length, 16, `Expected 16 mock bank files, got ${mockFiles.length}`);

let totalMcqs = 0;
let badAns = 0;
let dupOpts = 0;
let missingHi = 0;
let badExplain = 0;
let pyqClaims = 0;
let untranslatedHoursHi = 0;

for (const mf of mockFiles) {
  const bctx = createDomSandbox();
  vm.runInContext(fs.readFileSync(path.join(mockDir, mf), 'utf8'), bctx, { filename: mf });
  const banks = bctx.VENU_CHAPTER_MOCK_BANKS || {};
  for (const [cid, bank] of Object.entries(banks)) {
    const arr = Array.isArray(bank) ? bank : (bank.questions || []);
    const keys = (bank && bank.answerKeys) || {};
    totalMcqs += arr.length;
    for (const q of arr) {
      const qHi = String((q.question && q.question.hi) || (q.q && q.q.hi) || q.hi || '').trim();
      if (!qHi || !/[\u0900-\u097F]/.test(qHi)) missingHi++;

      const opts = Array.isArray(q.options) ? q.options : [];
      const optsEn = opts.map((o) => (typeof o === 'object' ? (o.en || '') : String(o)));
      const optsHi = opts.map((o) => (typeof o === 'object' ? (o.hi || '') : String(o)));

      const ak = keys[q.id];
      const correctOpt = ak ? ak.correctOption : q.ans;
      if (opts.length !== 4 || typeof correctOpt !== 'number' || correctOpt < 0 || correctOpt > 3) {
        badAns++;
      } else {
        const normOpts = optsEn.map((o) => String(o).trim().toLowerCase());
        if (new Set(normOpts).size < 4) dupOpts++;
      }
      for (const oh of optsHi) {
        if (/\bhours?\b/i.test(String(oh))) {
          untranslatedHoursHi++;
        }
      }
      const expEn = String((ak && ak.explanation && ak.explanation.en) || (q.e && q.e.en) || q.exp || '').trim();
      if (!expEn) badExplain++;
      if (/\bPYQ\b|previous year/i.test(JSON.stringify(q))) pyqClaims++;
    }
  }
}

assert.equal(totalMcqs, 4800, `Expected 4800 mock MCQs, got ${totalMcqs}`);
assert.equal(badAns, 0, `Expected 0 bad answers, got ${badAns}`);
assert.equal(dupOpts, 0, `Expected 0 duplicate options, got ${dupOpts}`);
assert.equal(missingHi, 0, `Expected 0 missing Hindi questions, got ${missingHi}`);
assert.equal(badExplain, 0, `Expected 0 missing explanations, got ${badExplain}`);
assert.equal(pyqClaims, 0, `Expected 0 unverified PYQ claims, got ${pyqClaims}`);
assert.equal(untranslatedHoursHi, 0, `Expected 0 untranslated 'hours' in Hindi options, got ${untranslatedHoursHi}`);

console.log(
  `PASS: Class 11 Physics regression test passed! Chapters=${c11Physics.length}, Sections=${totalSections}, Hard30=100% unique (>=30/ch), MockMCQs=${totalMcqs}, LaTeX/HTML errors=0, PYQ claims=0`
);
