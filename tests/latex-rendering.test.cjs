'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.resolve(__dirname, '..');
const prCode = fs.readFileSync(path.join(ROOT, 'src/features/notes/page-renderer.js'), 'utf8');
const prCtx = { window: {}, document: { documentElement: { lang: 'en' } }, d3HTML: () => '', console };
prCtx.window = prCtx;
vm.runInNewContext(prCode, prCtx, { filename: 'src/features/notes/page-renderer.js' });

function makeRenderer(lang) {
  return prCtx.VENU_PAGE_RENDERER({
    CLS: { 11: { name: { en: '11', hi: '11' }, num: '11', sub: { en: '', hi: '' }, cov: '' }, 12: { name: { en: '12', hi: '12' }, num: '12', sub: { en: '', hi: '' }, cov: '' } },
    SUBJ: { physics: { en: 'Physics', hi: 'भौतिकी' }, chemistry: { en: 'Chemistry', hi: 'रसायन' }, maths: { en: 'Maths', hi: 'गणित' } },
    U: { fig: { en: 'Fig', hi: 'चित्र' }, formulaPage: { en: 'Formulas', hi: 'सूत्र' }, notesWord: { en: 'Notes', hi: 'नोट्स' }, exWord: { en: 'Ex', hi: 'उदा' }, sol: { en: 'Sol', hi: 'हल' }, examples: { en: 'Examples', hi: 'उदाहरण' }, easy: { en: 'E', hi: 'E' }, medium: { en: 'M', hi: 'M' }, hard: { en: 'H', hi: 'H' } },
    MOTIF: { 11: '', 12: '' },
    BRAND: 'Venu JEE',
    lang,
    t: (v) => (v && typeof v === 'object' ? (v[lang] || v.en || '') : (v || '')),
    esc: (s) => String(s || ''),
    diagram2D: () => '',
    DG: { test_svg: '<svg viewBox="0 0 10 10"><path d="M0 0 L10 10" data-keep="\\frac{1}{2}"/></svg>' },
    isDone: () => false,
    numHref: () => '#'
  });
}

const rEn = makeRenderer('en');
const rHi = makeRenderer('hi');

// 1. Unit tests for nested LaTeX, inline/display delimiters, vectors, accents, set-diff, SVG preservation
const sampleSec = {
  h: { en: 'Gauss Law ($\\oint \\vec{E}\\cdot d\\vec{A} = \\frac{q_{\\text{enc}}}{\\varepsilon_0}$)', hi: 'गाउस नियम ($\\oint \\vec{E}\\cdot d\\vec{A} = \\frac{q_{\\text{enc}}}{\\varepsilon_0}$)' },
  dg: 'test_svg',
  cap: { en: 'Flux $\\Phi = E A \\cos\\theta$', hi: 'फ्लक्स $\\Phi = E A \\cos\\theta$' },
  body: {
    en: '<p>Inline \\(\\alpha + \\beta = \\frac{\\frac{a}{b}}{\\sqrt{c^2+d^2}}\\) and set diff A\\B.</p>$$\\sum_{i=1}^{n} \\binom{n}{i} x^i + \\left(\\mathbb{R} \\cap \\emptyset\\right)$$',
    hi: '<p>इनलाइन \\(\\alpha + \\beta = \\frac{\\frac{a}{b}}{\\sqrt{c^2+d^2}}\\) और अंतर A\\B।</p>$$\\sum_{i=1}^{n} \\binom{n}{i} x^i + \\left(\\mathbb{R} \\cap \\emptyset\\right)$$'
  }
};
const testBk = { base: 't', info: [{ c: { id: 'test', subject: 'physics', sections: [sampleSec] } }] };

for (const [lang, r] of [['en', rEn], ['hi', rHi]]) {
  const html = r.conceptBody(testBk, { ci: 0, si: 0, fig: 1, fig1: 1, fig2: 1 });
  assert.ok(html.includes('<span class="fr">'), `Missing fraction in ${lang}`);
  assert.ok(html.includes('<span class="sq">√<span>'), `Missing sqrt in ${lang}`);
  assert.ok(html.includes('<span class="vj-vec">E</span>'), `Missing vector E in ${lang}`);
  assert.ok(html.includes('vj-math-display'), `Missing display equation wrapper in ${lang}`);
  assert.ok(html.includes('vj-math-inline'), `Missing inline equation wrapper in ${lang}`);
  assert.ok(html.includes('A\\B'), `Set difference A\\B corrupted in ${lang}`);
  assert.ok(html.includes('data-keep="\\frac{1}{2}"'), `SVG diagram corrupted in ${lang}`);
  const noSvg = html.replace(/<svg\b[\s\S]*?<\/svg>/gi, '');
  assert.equal((noSvg.match(/\\[A-Za-z]{2,}/g) || []).length, 0, `Leftover LaTeX command in ${lang}`);
}

// 1b. AUD-001 unit tests: new symbols, pmod, xrightarrow, matrices, cases, nested & malformed inputs
const aud001Sec = {
  h: { en: 'AUD-001 Matrix & Relations ($a \\lt b \\gt c$, $a \\mid b$)', hi: 'AUD-001 आव्यूह ($a \\lt b \\gt c$, $a \\mid b$)' },
  body: {
    en: '<p>Inline: $a \\bmod m$, $a \\equiv b \\pmod{m+1}$, $A \\odot B \\oplus C$, $A \\xrightarrow[H_2O]{\\Delta} B$.</p>'
      + '$$\\begin{pmatrix} \\frac{1}{2} & a \\\\ b & \\begin{bmatrix} 1 & 0 \\\\ 0 & 1 \\end{bmatrix} \\end{pmatrix} + \\begin{vmatrix} x & y \\\\ z & w \\end{vmatrix}$$'
      + '$$f(x) = \\begin{cases} x^2, & x \\gt 0 \\\\ -x, & x \\lt 0 \\end{cases}$$'
      + '<p>Malformed unclosed: $x + \\begin{pmatrix} 1 & 2$.</p>',
    hi: '<p>इनलाइन: $a \\bmod m$, $a \\equiv b \\pmod{m+1}$, $A \\odot B \\oplus C$, $A \\xrightarrow[H_2O]{\\Delta} B$।</p>'
      + '$$\\begin{pmatrix} \\frac{1}{2} & a \\\\ b & \\begin{bmatrix} 1 & 0 \\\\ 0 & 1 \\end{bmatrix} \\end{pmatrix} + \\begin{vmatrix} x & y \\\\ z & w \\end{vmatrix}$$'
      + '$$f(x) = \\begin{cases} x^2, & x \\gt 0 \\\\ -x, & x \\lt 0 \\end{cases}$$'
      + '<p>अपूर्ण: $x + \\begin{pmatrix} 1 & 2$।</p>'
  }
};
const audBk = { base: 'aud', info: [{ c: { id: 'aud001', subject: 'maths', sections: [aud001Sec] } }] };
for (const [lang, r] of [['en', rEn], ['hi', rHi]]) {
  const html = r.conceptBody(audBk, { ci: 0, si: 0, fig: 1, fig1: 1, fig2: 1 });
  assert.ok(html.includes('&lt;') && html.includes('&gt;'), `Missing lt/gt in ${lang}`);
  assert.ok(html.includes(' mod ') && html.includes('(<span class="vj-fn">mod</span> m+1)'), `Missing bmod/pmod in ${lang}`);
  assert.ok(html.includes('⊙') && html.includes('⊕'), `Missing odot/oplus in ${lang}`);
  assert.ok(html.includes('vj-xarrow') && html.includes('Δ') && html.includes('H<sub>2O</sub>'), `Missing xrightarrow in ${lang}`);
  assert.ok(html.includes('vj-pmatrix') && html.includes('vj-bmatrix') && html.includes('vj-vmatrix'), `Missing matrix envs in ${lang}`);
  assert.ok(html.includes('vj-cases'), `Missing cases env in ${lang}`);
  assert.ok(html.includes('a | b'), `Missing mid in ${lang}`);
}

// 2. Full 100-chapter scan (all 2,900+ sections EN + HI)
const cl = fs.readFileSync(path.join(ROOT, 'src/classes/class-11/content-loader.js'), 'utf8');
const manifest = JSON.parse(cl.match(/var files=(\[[\s\S]*?\]);/)[1].replace(/,\s*\]/, ']'));
const chCtx = { window: { VENU_CHAPTERS_DATA: [], VENU_DG: {}, VENU_D3: {} }, document: { documentElement: { lang: 'en' } }, console };
chCtx.window.window = chCtx.window;
chCtx.VENU_CHAPTERS_DATA = chCtx.window.VENU_CHAPTERS_DATA;
chCtx.VENU_DG = chCtx.window.VENU_DG;
chCtx.VENU_D3 = chCtx.window.VENU_D3;
for (const f of manifest) {
  if (!f.startsWith('src/classes/')) continue;
  try { vm.runInNewContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), chCtx, { filename: f }); } catch (e) {}
}
const chs = chCtx.window.VENU_CHAPTERS_DATA;
assert.equal(chs.length, 100);

const bk = { base: 'all', info: chs.map(c => ({ c })) };
let checked = 0;
const leftover = {};
for (let ci = 0; ci < chs.length; ci++) {
  for (let si = 0; si < (chs[ci].sections || []).length; si++) {
    for (const r of [rEn, rHi]) {
      const html = r.conceptBody(bk, { ci, si, fig: 1, fig1: 1, fig2: 1 }).replace(/<svg\b[\s\S]*?<\/svg>/gi, '');
      checked++;
      for (const cmd of (html.match(/\\[A-Za-z]{2,}/g) || [])) leftover[cmd] = (leftover[cmd] || 0) + 1;
    }
  }
}
assert.equal(Object.keys(leftover).length, 0, `Leftover LaTeX commands found: ${JSON.stringify(leftover)}`);
console.log(`LaTeX rendering regression tests passed (${checked} EN+HI section renders, 0 raw LaTeX commands).`);
