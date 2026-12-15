'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.resolve(__dirname, '..');
const cl = fs.readFileSync(path.join(ROOT, 'src/classes/class-11/content-loader.js'), 'utf8');
const manifest = JSON.parse(cl.match(/var files=(\[[\s\S]*?\]);/)[1].replace(/,\s*\]/, ']'));

const ctx = {
  window: { VENU_CHAPTERS_DATA: [], VENU_DG: {}, VENU_D3: {}, VENU_D1: {}, VENU_MINDMAP: {}, VENU_CHAPTER_MOCK_BANKS: {} },
  document: { documentElement: { lang: 'en' }, currentScript: null },
  navigator: {},
  setTimeout: () => {},
  console
};
ctx.window.window = ctx.window;
ctx.VENU_CHAPTERS_DATA = ctx.window.VENU_CHAPTERS_DATA;
ctx.VENU_DG = ctx.window.VENU_DG;
ctx.VENU_D3 = ctx.window.VENU_D3;
ctx.VENU_1D = { register: () => {} };
ctx.VENU_2D = { register: (k, v) => { ctx.VENU_DG[k] = v; } };
ctx.VENU_3D = { register: (k, v) => { ctx.VENU_D3[k] = v; } };
ctx.VENU_MINDMAP = { register: () => {} };
ctx.window.VENU_1D = ctx.VENU_1D;
ctx.window.VENU_2D = ctx.VENU_2D;
ctx.window.VENU_3D = ctx.VENU_3D;
ctx.window.VENU_MINDMAP = ctx.VENU_MINDMAP;
vm.createContext(ctx);

for (const f of manifest) {
  if (!f.startsWith('src/classes/')) continue;
  try {
    vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), ctx, { filename: f });
  } catch (e) {}
}

const chs = ctx.window.VENU_CHAPTERS_DATA;
assert.equal(chs.length, 100, 'Expected 100 chapters');

// AUD-003: Check 0 ASCII control chars (\x08, \x0c) in all 100 chapters & verify 29 Statistics sections have \\bar{y}
let ctrlHits = 0;
for (const c of chs) {
  for (let si = 0; si < (c.sections || []).length; si++) {
    const s = c.sections[si];
    for (const ln of ['en', 'hi']) {
      const txt = (s.body && s.body[ln]) || '';
      if (/[\x08\x0c]/.test(txt)) ctrlHits++;
    }
  }
}
assert.equal(ctrlHits, 0, `Found ${ctrlHits} control character escape defects`);

const statsCh = chs.find((c) => c.id === 'maths-statistics');
assert.ok(statsCh, 'maths-statistics chapter missing');
let statsBarCount = 0;
for (const s of statsCh.sections) {
  if (/\\bar\{y\}=a\\bar\{x\}\+b/.test((s.body && s.body.en) || '')) statsBarCount++;
}
assert.equal(statsBarCount, 29, `Expected 29 Statistics sections with \\bar{y}=a\\bar{x}+b, found ${statsBarCount}`);

// AUD-004: Check 0 unfinished drafting remnants across all 100 chapters EN + HI
const draftRe = /\b(Wait:|Better:|TODO|FIXME|Hold on|Wait—|Wait\.\.\.|Check:|Actually|\[TBD\]|\[Insert)\b/;
const draftHits = [];
for (const c of chs) {
  for (let si = 0; si < (c.sections || []).length; si++) {
    const s = c.sections[si];
    for (const ln of ['en', 'hi']) {
      const txt = (s.body && s.body[ln]) || '';
      if (draftRe.test(txt)) {
        const m = txt.match(draftRe);
        draftHits.push(`${c.id}#${si}(${ln}):${m[0]}`);
      }
    }
  }
}
assert.equal(draftHits.length, 0, `Draft-text remnants found: ${draftHits.join(', ')}`);

console.log(`TASK-017 AUD-003 & AUD-004 regression tests PASSED (100 chapters, 0 control chars, ${statsBarCount}/29 Statistics bar{y} sections, 0 draft-text hits).`);
