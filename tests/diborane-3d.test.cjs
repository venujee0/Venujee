'use strict';

const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.resolve(__dirname, '..');

function createDomStub() {
  const noop = () => {};
  const fakeEl = () => ({
    style: {},
    classList: { add: noop, remove: noop, toggle: noop, contains: () => false },
    setAttribute: noop,
    getAttribute: () => null,
    appendChild: noop,
    querySelector: () => null,
    querySelectorAll: () => [],
    addEventListener: noop,
    innerHTML: '',
    textContent: ''
  });
  return {
    getElementById: () => fakeEl(),
    querySelector: () => null,
    querySelectorAll: () => [],
    createElement: () => fakeEl(),
    addEventListener: noop,
    head: { appendChild: noop },
    body: { appendChild: noop },
    documentElement: { setAttribute: noop, style: {} }
  };
}

function loadContext() {
  const doc = createDomStub();
  const win = {
    VENU_CHAPTERS_DATA: [],
    VENU_CHAPTERS: [],
    VENU_DG: {},
    VENU_D3: {},
    location: { hash: '' },
    matchMedia: () => ({ matches: false, addEventListener: () => {} }),
    addEventListener: () => {},
    localStorage: { getItem: () => null, setItem: () => {}, removeItem: () => {} },
    sessionStorage: { getItem: () => null, setItem: () => {}, removeItem: () => {} }
  };
  win.window = win;
  win.self = win;
  win.globalThis = win;
  win.document = doc;
  const ctx = vm.createContext({
    window: win,
    self: win,
    globalThis: win,
    VENU_CHAPTERS_DATA: win.VENU_CHAPTERS_DATA,
    VENU_CHAPTERS: win.VENU_CHAPTERS,
    VENU_DG: win.VENU_DG,
    VENU_D3: win.VENU_D3,
    document: doc,
    location: win.location,
    localStorage: win.localStorage,
    sessionStorage: win.sessionStorage,
    navigator: { userAgent: 'node-test' },
    performance: { now: () => 0 },
    requestAnimationFrame: () => 0,
    MutationObserver: function () { this.observe = function () {}; this.disconnect = function () {}; },
    URL,
    console,
    setTimeout,
    clearTimeout,
    Math,
    JSON,
    Object,
    Array,
    String,
    Number,
    Boolean,
    RegExp,
    Date,
    Error
  });

  const engineFiles = [
    'src/visuals/engines/registry.js',
    'src/visuals/engines/3d-engine.js',
    'src/classes/class-11/physics/chapter-02-motion-straight-line/models-3d/motion-objects/shared/model-manifest.js',
    'src/visuals/engines/webgl-model-engine.js',
    'src/visuals/engines/lab-cad-3d.js',
    'src/visuals/engines/part-3d-renderer.js',
    'src/visuals/engines/physics-pro-3d.js',
    'src/visuals/engines/topic-specific-3d.js'
  ];

  for (const rel of engineFiles) {
    const code = fs.readFileSync(path.join(ROOT, rel), 'utf8');
    vm.runInContext(code, ctx, { filename: rel });
  }

  const loaderSrc = fs.readFileSync(path.join(ROOT, 'src/classes/class-11/content-loader.js'), 'utf8');
  const m1 = loaderSrc.match(/var files=(\[[\s\S]*?\]);/);
  const m2 = loaderSrc.match(/var chemistryExtendedFiles=(\[[\s\S]*?\]);/);
  const m3 = loaderSrc.match(/var chemistryDiagramFiles=(\[[\s\S]*?\]);/);
  assert(m1, 'Could not parse content-loader manifest');
  const f1 = vm.runInNewContext(m1[1]);
  const f2 = m2 ? vm.runInNewContext(m2[1]) : [];
  const f3 = m3 ? vm.runInNewContext(m3[1]) : [];
  const manifest = [...f1, ...f2, ...f3];

  vm.runInContext(`
    window.LS = window.LS || { getItem: function(){return null;}, setItem: function(){} };
    var LS = window.LS;
    var CH = window.VENU_CHAPTERS_DATA;
    window.VENU_RUNTIME = window.VENU_RUNTIME || {
      lang: 'en',
      reduce: false,
      B: function(){ return []; },
      S: {}, F: {}, R: {}, SP: {}, SUBJ: {},
      U: {
        pauseW: { en: 'Pause', hi: 'रोकें' },
        playW: { en: 'Play', hi: 'चलाएँ' },
        resetW: { en: 'Reset', hi: 'रीसेट' },
        dragHint: { en: 'Drag to rotate', hi: 'घुमाने के लिए खींचें' }
      },
      esc: function(s){ return String(s||'').replace(/[&<>"]/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); },
      t: function(o){ return typeof o === 'object' ? (o[this.lang] || o.en || '') : String(o||''); }
    };
  `, ctx);

  for (const rel of manifest) {
    if (rel === 'app.js' || rel === 'src/features/books/navigation.js' || rel === 'src/features/notes/page-renderer.js') continue;
    const code = fs.readFileSync(path.join(ROOT, rel), 'utf8');
    vm.runInContext(code, ctx, { filename: rel });
  }

  return ctx;
}

const ctx = loadContext();

// 1. Verify VENU_D3['diborane'] registration
const dib = ctx.window.VENU_D3 && ctx.window.VENU_D3.diborane;
assert(dib, 'VENU_D3.diborane must be registered');
assert.strictEqual(dib.pro3d, true, 'VENU_D3.diborane.pro3d must be true so page-renderer keeps 3D diagram');
assert(!dib.baseKind, 'VENU_D3.diborane should not set baseKind so physics-pro-3d/part-3d-renderer do not hijack it');
assert(!dib.objectPicker, 'VENU_D3.diborane should not set objectPicker');
assert(typeof dib.en === 'string' && dib.en.includes('B₂H₆'), 'English title must reference B₂H₆');
assert(typeof dib.hi === 'string' && dib.hi.includes('B₂H₆'), 'Hindi title must reference B₂H₆');
assert(Array.isArray(dib.params) && dib.params.length === 3, 'Expected 3 interactive parameters');
assert.strictEqual(typeof dib.frame, 'function', 'frame must be a function');

// 2. Execute frame() in EN and HI with mock S primitives
for (const lang of ['en', 'hi']) {
  const counts = { sphere: 0, rod: 0, line: 0, poly: 0, path: 0, text: 0, hud: 0 };
  const S = {
    sphere: () => { counts.sphere++; },
    rod: () => { counts.rod++; },
    line: () => { counts.line++; },
    poly: () => { counts.poly++; },
    path: () => { counts.path++; },
    text: () => { counts.text++; },
    hud: () => { counts.hud++; }
  };
  dib.frame(S, 0.5, { banana: 1, plane: 1, labels: 1 }, lang);
  assert.strictEqual(counts.sphere, 8, `Expected 8 spheres (2 B + 4 H_t + 2 H_b) in ${lang}`);
  assert.strictEqual(counts.rod, 4, `Expected 4 terminal B-H_t rods in ${lang}`);
  assert.strictEqual(counts.line, 4, `Expected 4 bridge core lines in ${lang}`);
  assert.strictEqual(counts.poly, 3, `Expected 3 polygons (1 plane + 2 banana lobes) in ${lang}`);
  assert.strictEqual(counts.path, 2, `Expected 2 banana arc paths in ${lang}`);
  assert(counts.text >= 8, `Expected atom labels in ${lang}`);
  assert.strictEqual(counts.hud, 2, `Expected 2 HUD captions in ${lang}`);
}

// 3. Verify d3HTML('diborane') output
const d3Html = ctx.window.d3HTML('diborane');
assert(d3Html.includes('data-d3="diborane"'), 'd3HTML("diborane") must render data-d3="diborane"');
assert(d3Html.includes('data-k="banana"') && d3Html.includes('data-k="plane"') && d3Html.includes('data-k="labels"'), 'd3HTML must include all 3 parameter controls');

// 4. Verify zero missing d3 references across all 100 chapters
const chapters = ctx.window.VENU_CHAPTERS_DATA || [];
assert.strictEqual(chapters.length, 100, `Expected 100 chapters, got ${chapters.length}`);
let missingD3 = [];
let pBlockChapter = null;
for (const ch of chapters) {
  if (ch.id === 'chemistry-p-block-advanced') pBlockChapter = ch;
  for (let si = 0; si < (ch.sections || []).length; si++) {
    const s = ch.sections[si];
    if (s.d3 && !(ctx.window.VENU_D3 && ctx.window.VENU_D3[s.d3])) {
      missingD3.push(`${ch.id}#s${si}:${s.d3}`);
    }
  }
}
assert.strictEqual(missingD3.length, 0, 'Expected 0 missing VENU_D3 references, found: ' + missingD3.join(', '));
assert(pBlockChapter, 'chemistry-p-block-advanced must exist');
for (let si = 0; si <= 6; si++) {
  assert.strictEqual(pBlockChapter.sections[si].d3, 'diborane', `Section ${si} must use diborane 3D`);
  assert.strictEqual(pBlockChapter.sections[si].dg, 'chem_b4_trend_2d', `Section ${si} 2D diagram must remain intact`);
}
assert.strictEqual(pBlockChapter.sections[7].d3, null, 'Section 7 (practice problems) must keep d3: null');

// 5. Verify page-renderer keep3D logic evaluates true for diborane
const pageRendererSrc = fs.readFileSync(path.join(ROOT, 'src/features/notes/page-renderer.js'), 'utf8');
const keep3dMatch = pageRendererSrc.match(/keep3D=!!\(s\.d3&&[\s\S]*?\)\);/);
assert(keep3dMatch, 'Could not find keep3D expression in page-renderer.js');
const keepResult = vm.runInContext(`
  (function(){
    var s = { d3: 'diborane' };
    return ${keep3dMatch[0].replace(/^keep3D=/, '').replace(/;$/, '')};
  })()
`, ctx);
assert.strictEqual(keepResult, true, 'page-renderer.js keep3D must evaluate true for diborane');

console.log('PASS: tests/diborane-3d.test.cjs — VENU_D3["diborane"] registered, pro3d:true, 0 missing d3 refs across all 100 chapters, 7/7 p-block sections verified.');
