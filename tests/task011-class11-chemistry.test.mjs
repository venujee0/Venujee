import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');

function createDomSandbox() {
  const noop = () => {};
  const makeEl = (tag = 'div') => ({
    tagName: tag.toUpperCase(), id: '', className: '', style: {}, dataset: {},
    innerHTML: '', textContent: '', children: [],
    appendChild(c) { this.children.push(c); return c; },
    setAttribute: noop, getAttribute: () => null, addEventListener: noop,
    removeEventListener: noop, querySelector: () => null, querySelectorAll: () => [],
    remove: noop, classList: { add: noop, remove: noop, toggle: noop, contains: () => false },
  });
  const win = {
    VENU_CHAPTERS_DATA: [], VENU_CHAPTERS: [], VENU_DG: {}, VENU_D3: {},
    VENU_CHAPTER_MOCK_BANKS: {},
    addEventListener: noop, removeEventListener: noop,
    location: { hash: '', reload: noop }, scrollTo: noop,
    localStorage: { getItem: () => null, setItem: noop, removeItem: noop },
    setTimeout, clearTimeout,
  };
  win.window = win; win.self = win; win.globalThis = win;
  win.document = {
    documentElement: { lang: 'en', setAttribute: noop, getAttribute: () => 'en' },
    head: makeEl('head'), body: makeEl('body'),
    getElementById: (id) => (id === 'app' ? makeEl('div') : null),
    createElement: (t) => makeEl(t), querySelector: () => null, querySelectorAll: () => [], addEventListener: noop,
  };
  win.navigator = { userAgent: 'node-vm' };
  win.console = console;
  return vm.createContext(win);
}

function stripTags(html) {
  return String(html || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
}

const ctx = createDomSandbox();

// Load diagram engines + 2D diagram registry
const diagramFiles = [
  'src/visuals/diagrams/topic-specific-2d.js',
  ...fs.readdirSync(path.join(ROOT, 'src/visuals/engines'))
    .filter(f => f.endsWith('.js'))
    .map(f => `src/visuals/engines/${f}`),
];
for (const rel of diagramFiles) {
  const abs = path.join(ROOT, rel);
  if (fs.existsSync(abs)) {
    try {
      vm.runInContext(fs.readFileSync(abs, 'utf8'), ctx, { filename: rel });
    } catch {
      // Some WebGL/browser-only engines may not run in headless VM; 2D/3D registries still populate
    }
  }
}

// Load Class 11 content-loader lists
const loaderSrc = fs.readFileSync(path.join(ROOT, 'src/classes/class-11/content-loader.js'), 'utf8');
const m1 = loaderSrc.match(/var files=(\[[\s\S]*?\]);/);
const m2 = loaderSrc.match(/var chemistryExtendedFiles=(\[[\s\S]*?\]);/);
const m3 = loaderSrc.match(/var chemistryDiagramFiles=(\[[\s\S]*?\]);/);
const f1 = vm.runInNewContext(m1[1]);
const f2 = m2 ? vm.runInNewContext(m2[1]) : [];
const f3 = m3 ? vm.runInNewContext(m3[1]) : [];

for (const rel of [...f1, ...f2, ...f3]) {
  const abs = path.join(ROOT, rel);
  if (!fs.existsSync(abs) || rel === 'app.js' || rel === 'src/features/books/navigation.js') continue;
  vm.runInContext(fs.readFileSync(abs, 'utf8'), ctx, { filename: rel });
}

const c11Chem = (ctx.VENU_CHAPTERS_DATA || []).filter(ch => {
  const id = String(ch.id || '').toLowerCase();
  const cls = ch.class || ch.cls || (id.includes('class-12') || id.startsWith('c12') ? 12 : 11);
  return (ch.subject === 'chemistry' || id.startsWith('chemistry-')) && !id.includes('class-12') && cls !== 12;
});

assert.equal(c11Chem.length, 17, `Expected 17 Class 11 Chemistry chapters, got ${c11Chem.length}`);

let totalSections = 0;
let totalPQ = 0;

for (const ch of c11Chem) {
  const secs = ch.sections || [];
  totalSections += secs.length;
  for (let i = 0; i < secs.length; i++) {
    const s = secs[i];
    const hEn = typeof s.h === 'object' ? (s.h.en || '') : (s.h || '');
    const hHi = typeof s.h === 'object' ? (s.h.hi || '') : '';
    const enHtml = typeof s.body === 'object' ? (s.body.en || '') : (s.body || '');
    const hiHtml = typeof s.body === 'object' ? (s.body.hi || '') : '';

    assert.ok(hEn.trim().length > 0, `${ch.id} sec#${i} missing EN heading`);
    assert.ok(hHi.trim().length > 0, `${ch.id} sec#${i} missing HI heading`);
    assert.ok(enHtml.trim().length > 0, `${ch.id} sec#${i} missing EN body`);
    assert.ok(hiHtml.trim().length > 0, `${ch.id} sec#${i} missing HI body`);

    const dEn = (stripTags(enHtml).match(/(?<!\\)\$/g) || []).length;
    const dHi = (stripTags(hiHtml).match(/(?<!\\)\$/g) || []).length;
    assert.equal(dEn % 2, 0, `${ch.id} sec#${i} has odd $ in EN (${dEn})`);
    assert.equal(dHi % 2, 0, `${ch.id} sec#${i} has odd $ in HI (${dHi})`);

    for (const html of [enHtml, hiHtml]) {
      const spans = html.match(/\$[^$]+\$/g) || [];
      for (const sp of spans) {
        assert.ok(!/</.test(sp), `${ch.id} sec#${i} has raw < in math: ${sp}`);
      }
    }

    const pqsEn = [...enHtml.matchAll(/<article class="practice-question"[^>]*>/g)].length;
    const pqsHi = [...hiHtml.matchAll(/<article class="practice-question"[^>]*>/g)].length;
    assert.equal(pqsEn, pqsHi, `${ch.id} sec#${i} EN/HI PQ count mismatch`);
    totalPQ += pqsEn;
  }
}

assert.equal(totalSections, 905, `Expected 905 sections, got ${totalSections}`);
assert.equal(totalPQ, 14383, `Expected 14383 practice questions, got ${totalPQ}`);

// Check no single-backslash \text{ or \Delta in chem-batch4 files
for (const rel of [
  'src/classes/class-11/chemistry/chem-batch4-physical-inorganic-adv-complete.js',
  'src/classes/class-11/chemistry/chem-batch4-metallurgy-applied-practicals-complete.js',
]) {
  const src = fs.readFileSync(path.join(ROOT, rel), 'utf8');
  assert.equal((src.match(/(?<!\\)\\text\{/g) || []).length, 0, `${rel} still has single-backslash \\text{`);
  assert.equal((src.match(/(?<!\\)\\Delta\b/g) || []).length, 0, `${rel} still has single-backslash \\Delta`);
}

// Check fixed mock bank Hindi translations
const envMock = fs.readFileSync(path.join(ROOT, 'src/features/mock-tests/class-11/chemistry/chemistry-environmental-advanced.js'), 'utf8');
assert.ok(!envMock.includes('"hi":"H₂O molecule"'), 'chemistry-environmental-advanced.js still has untranslated "H₂O molecule"');

const hydroMock = fs.readFileSync(path.join(ROOT, 'src/features/mock-tests/class-11/chemistry/chemistry-hydrocarbons.js'), 'utf8');
assert.ok(!hydroMock.includes('"hi":"2 moles of Ethanal"'), 'chemistry-hydrocarbons.js still has untranslated "2 moles of Ethanal"');
assert.ok(!hydroMock.includes('"hi":"2 moles of Propanone"'), 'chemistry-hydrocarbons.js still has untranslated "2 moles of Propanone"');
assert.ok(!hydroMock.includes('"hi":"Ethenol (stable)"'), 'chemistry-hydrocarbons.js still has untranslated "Ethenol (stable)"');


// TASK-011-R: Verify chemistry-basic-foundation-11 Hard30 uniqueness (60/60 unique across sec#2 + sec#3)
const chemFoundation = c11Chem.find(c => c.id === 'chemistry-basic-foundation-11');
assert.ok(chemFoundation, 'chemistry-basic-foundation-11 missing');
const h30Prompts = new Set();
let h30Total = 0;
for (const idx of [2, 3]) {
  const s = chemFoundation.sections[idx];
  assert.ok(s, `chemistry-basic-foundation-11 missing sec#${idx}`);
  const articles = [...(s.body.en || '').matchAll(/<article[^>]*>([\s\S]*?)<\/article>/g)];
  assert.equal(articles.length, 30, `chemistry-basic-foundation-11 sec#${idx} expected 30 Hard30 items`);
  for (const a of articles) {
    h30Total++;
    const pMatch = a[1].match(/<p[^>]*>([\s\S]*?)<\/p>/);
    const txt = (pMatch ? pMatch[1] : a[1]).replace(/<[^>]+>/g, '').trim();
    h30Prompts.add(txt);
  }
}
assert.equal(h30Total, 60, `Expected 60 Hard30 entries in chemistry-basic-foundation-11, got ${h30Total}`);
assert.equal(h30Prompts.size, 60, `Expected 60 unique Hard30 entries in chemistry-basic-foundation-11, got ${h30Prompts.size}`);

// TASK-011-R: Verify zero Hindi explanation gaps across all 17 Class 11 Chemistry mock banks
const mockDir = path.join(ROOT, 'src/features/mock-tests/class-11/chemistry');
const c12Exclude = new Set([
  'chemistry-metallurgy-advanced.js',
  'chemistry-p-block-advanced.js',
  'chemistry-surface-chemistry-advanced.js',
  'chemistry-solid-state-advanced.js',
  'chemistry-polymers-advanced.js',
  'chemistry-everyday-life-advanced.js',
]);
const c11MockFiles = fs.readdirSync(mockDir).filter(f => f.endsWith('.js') && !c12Exclude.has(f)).sort();
assert.equal(c11MockFiles.length, 17, `Expected 17 Class 11 Chemistry mock banks, got ${c11MockFiles.length}`);
for (const mf of c11MockFiles) {
  const mCtx = { window: { VENU_CHAPTER_MOCK_BANKS: {} }, console };
  mCtx.window.window = mCtx.window;
  vm.createContext(mCtx);
  vm.runInContext(fs.readFileSync(path.join(mockDir, mf), 'utf8'), mCtx, { filename: mf });
  for (const [bid, bank] of Object.entries(mCtx.window.VENU_CHAPTER_MOCK_BANKS)) {
    for (const [qid, k] of Object.entries(bank.answerKeys || {})) {
      const en = (k.explanation?.en || '').trim();
      const hi = (k.explanation?.hi || '').trim();
      assert.notEqual(en, hi, `${mf}:${qid} has untranslated explanation.hi === explanation.en`);
      assert.ok(/[\u0900-\u097F]/.test(hi), `${mf}:${qid} explanation.hi missing Devanagari`);
      assert.ok(!/[A-Za-z]{4,}\s+[A-Za-z]{4,}\s+[A-Za-z]{4,}\s+[A-Za-z]{4,}/.test(hi), `${mf}:${qid} partial English prose in explanation.hi`);
    }
  }
}

console.log(`TASK-011 Class 11 Chemistry test PASSED (${c11Chem.length} chapters, ${totalSections} sections, ${totalPQ} PQs, 0 odd$, 0 <inMath, 0 broken LaTeX escapes).`);
