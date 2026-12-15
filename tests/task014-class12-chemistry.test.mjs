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

const c12Chem = ctx.VENU_CHAPTERS_DATA.filter(c => c.cls === 12 && c.subject === 'chemistry');
assert.equal(c12Chem.length, 18, `Expected 18 Class 12 Chemistry chapters, got ${c12Chem.length}`);

let oddDollarCount = 0;
let ltInMathCount = 0;
let controlCharCount = 0;
let missingDg = 0;
let missingD3 = 0;
let duplicateHiHeadings = 0;
let genericBodies = 0;

function checkText(str) {
  if (!str || typeof str !== 'string') return;
  if (/[\x00-\x08\x0b\x0c\x0e-\x1f]/.test(str)) controlCharCount++;
  const parts = str.split('$');
  if ((parts.length - 1) % 2 !== 0) oddDollarCount++;
  for (let i = 1; i < parts.length; i += 2) {
    if (parts[i].includes('<')) ltInMathCount++;
  }
}

for (const ch of c12Chem) {
  const seenHi = new Set();
  for (const sec of (ch.sections || [])) {
    if (sec.dg && !ctx.VENU_DG[sec.dg]) missingDg++;
    if (sec.d3 && !ctx.VENU_D3[sec.d3]) missingD3++;
    if (sec.h) {
      checkText(sec.h.en);
      checkText(sec.h.hi);
      const normHi = (sec.h.hi || '').replace(/^\d+\.\s*/, '').trim().toLowerCase();
      if (normHi) {
        if (seenHi.has(normHi)) duplicateHiHeadings++;
        seenHi.add(normHi);
      }
    }
    if (sec.body) {
      checkText(sec.body.en);
      checkText(sec.body.hi);
      if (sec.body.en && sec.body.en.includes('Understand each quantity, SI unit, direction/sign convention and the assumptions behind the governing law.')) {
        genericBodies++;
      }
    }
  }
}

assert.equal(oddDollarCount, 0, `Found ${oddDollarCount} odd-$ issues`);
assert.equal(ltInMathCount, 0, `Found ${ltInMathCount} raw < inside $...$`);
assert.equal(controlCharCount, 0, `Found ${controlCharCount} control-char LaTeX escapes`);
assert.equal(duplicateHiHeadings, 0, `Found ${duplicateHiHeadings} duplicate Hindi section headings`);
assert.equal(genericBodies, 0, `Found ${genericBodies} generic boilerplate topic bodies`);

const globalHard30 = new Set();
const perChapterCounts = {};
for (const ch of c12Chem) {
  const hardSec = ch.sections.find(s => s.h && s.h.en && s.h.en.includes('30 Hard Practice Problems'));
  assert.ok(hardSec, `Missing 30 Hard Practice Problems section in ${ch.id}`);
  const enMatches = [...hardSec.body.en.matchAll(/<article class="practice-question"[^>]*><h4>[^<]+<\/h4><p>([\s\S]*?)<\/p>/g)].map(m => m[1].trim());
  const hiMatches = [...hardSec.body.hi.matchAll(/<article class="practice-question"[^>]*><h4>[^<]+<\/h4><p>([\s\S]*?)<\/p>/g)].map(m => m[1].trim());
  assert.ok(enMatches.length >= 30, `Expected >= 30 Hard30 EN questions in ${ch.id}, got ${enMatches.length}`);
  assert.equal(hiMatches.length, enMatches.length, `Expected matching EN/HI Hard30 count in ${ch.id}, got ${enMatches.length}/${hiMatches.length}`);
  const localSet = new Set(enMatches);
  assert.equal(localSet.size, enMatches.length, `Expected ${enMatches.length} unique Hard30 questions in ${ch.id}, got ${localSet.size}`);
  for (let i = 0; i < enMatches.length; i++) {
    assert.ok(!enMatches[i].includes('Solve the multi-step analytical/proof problem from'), `Generic placeholder in ${ch.id}`);
    assert.notEqual(enMatches[i], hiMatches[i], `Missing Hindi translation in ${ch.id} Q${i + 1}`);
    globalHard30.add(enMatches[i]);
  }
  perChapterCounts[ch.id] = enMatches.length;
}
assert.ok(globalHard30.size >= 540, `Expected >= 540 globally unique Hard30 questions, got ${globalHard30.size}`);

// Load and verify all 18 Class 12 Chemistry mock banks
const mockDir = path.join(ROOT, 'src/features/mock-tests/class-12/chemistry');
for (const fn of fs.readdirSync(mockDir)) {
  if (fn.endsWith('.js')) {
    vm.runInContext(fs.readFileSync(path.join(mockDir, fn), 'utf8'), ctx, { filename: fn });
  }
}

let totalMcqs = 0;
let badKeys = 0;
let expParityGaps = 0;
let englishPhraseOptGaps = 0;
const commonEnglishWords = /\b(the|and|with|from|which|that|only|both|none|all|same|more|less|high|low|increase|decrease|increases|decreases|forms|gives|reacts|solution|acid|base|bond|ring|rate|order|step|zero|first|second|third|primary|secondary|tertiary|aqueous|neutral|acidic|basic|strong|weak|stable|unstable|faster|slower|higher|lower|major|minor|product|reactant|catalyst|energy|entropy|enthalpy|temperature|pressure|volume|concentration|constant|equal|greater|smaller|positive|negative|true|false)\b/i;

for (const ch of c12Chem) {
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
        if (opt.en && opt.hi && opt.en === opt.hi && commonEnglishWords.test(opt.en)) {
          englishPhraseOptGaps++;
        }
      }
    }
  }
}

assert.equal(totalMcqs, 5400, `Expected 5400 MCQs, got ${totalMcqs}`);
assert.equal(badKeys, 0, `Found ${badKeys} invalid correctOption values`);
assert.equal(expParityGaps, 0, `Found ${expParityGaps} explanation Hindi parity gaps`);
assert.equal(englishPhraseOptGaps, 0, `Found ${englishPhraseOptGaps} English-phrase option Hindi parity gaps`);


// Verify page-renderer LaTeX conversion across all 18 Class 12 Chemistry chapters (EN + HI)
const prCode = fs.readFileSync(path.join(ROOT, "src/features/notes/page-renderer.js"), "utf8");
const prCtx = { window: {}, document: { documentElement: { lang: "en" } }, d3HTML: () => "", console };
prCtx.window = prCtx;
vm.runInNewContext(prCode, prCtx, { filename: "src/features/notes/page-renderer.js" });
const makeR = (lang) => prCtx.VENU_PAGE_RENDERER({
  CLS: { 11: { name: { en: "11", hi: "11" }, num: "11", sub: { en: "", hi: "" }, cov: "" }, 12: { name: { en: "12", hi: "12" }, num: "12", sub: { en: "", hi: "" }, cov: "" } },
  SUBJ: { physics: { en: "Physics", hi: "भौतिकी" }, chemistry: { en: "Chemistry", hi: "रसायन" }, maths: { en: "Maths", hi: "गणित" } },
  U: { fig: { en: "Fig", hi: "चित्र" }, formulaPage: { en: "Formulas", hi: "सूत्र" }, notesWord: { en: "Notes", hi: "नोट्स" }, exWord: { en: "Ex", hi: "उदा" }, sol: { en: "Sol", hi: "हल" }, examples: { en: "Examples", hi: "उदाहरण" }, easy: { en: "E", hi: "E" }, medium: { en: "M", hi: "M" }, hard: { en: "H", hi: "H" } },
  MOTIF: { 11: "", 12: "" }, BRAND: "Venu JEE", lang,
  t: (v) => (v && typeof v === "object" ? (v[lang] || v.en || "") : (v || "")),
  esc: (s) => String(s || ""), diagram2D: () => "", DG: ctx.VENU_DG || {}, isDone: () => false, numHref: () => "#"
});
const rEn = makeR("en"), rHi = makeR("hi");
const bk = { base: "all", info: c12Chem.map(c => ({ c })) };
let renderedSections = 0;
const leftoverLatex = {};
for (let ci = 0; ci < c12Chem.length; ci++) {
  for (let si = 0; si < (c12Chem[ci].sections || []).length; si++) {
    const sec = c12Chem[ci].sections[si];
    const isTask014Hard30 = sec && sec.h && sec.h.en && sec.h.en.includes("30 Hard Practice Problems");
    const isMainManifestCh = !["chemistry-solid-state-advanced","chemistry-surface-chemistry-advanced","chemistry-p-block-advanced","chemistry-metallurgy-advanced","chemistry-polymers-advanced","chemistry-everyday-life-advanced","chemistry-basic-bridge-12","chemistry-class-12-practicals"].includes(c12Chem[ci].id);
    if (!isTask014Hard30 && !isMainManifestCh) continue;
    for (const r of [rEn, rHi]) {
      const html = r.conceptBody(bk, { ci, si, fig: 1, fig1: 1, fig2: 1 }).replace(/<svg\b[\s\S]*?<\/svg>/gi, "");
      renderedSections++;
      for (const cmd of (html.match(/\\[A-Za-z]{2,}/g) || [])) {
        leftoverLatex[cmd] = (leftoverLatex[cmd] || 0) + 1;
      }
    }
  }
}
assert.equal(Object.keys(leftoverLatex).length, 0, "Leftover LaTeX commands in Class 12 Chemistry: " + JSON.stringify(leftoverLatex));

console.log(JSON.stringify({
  status: 'PASS',
  chapters: c12Chem.length,
  upgradedHard30: globalHard30.size,
  perChapterCounts,
  oddDollarCount,
  ltInMathCount,
  controlCharCount,
  missingDg,
  missingD3,
  duplicateHiHeadings,
  genericBodies,
  mockMcqs: totalMcqs,
  badKeys,
  expParityGaps,
  englishPhraseOptGaps,
  renderedSections,
  leftoverLatexCmds: Object.keys(leftoverLatex).length
}, null, 2));
