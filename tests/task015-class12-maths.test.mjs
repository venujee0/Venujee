import fs from 'fs';
import vm from 'vm';
import assert from 'assert';

const UNSUPPORTED_TEX = ['\\lt', '\\gt', '\\xrightarrow', '\\rightleftharpoons', '\\underset', '\\ddagger', '\\bmod', '\\pmod', '\\odot', '\\oplus'];

// 1. Load runtime via content-loader.js
const loader = fs.readFileSync('src/classes/class-11/content-loader.js', 'utf8');
const mods = [];
const re = /['"](src\/[^'"]+\.js)['"]/g;
let m;
while ((m = re.exec(loader)) !== null) {
  if (fs.existsSync(m[1])) mods.push(m[1]);
}

const ctx = {
  window: { VENU_CHAPTERS_DATA: [], VENU_CHAPTER_MOCK_BANKS: {} },
  console,
  document: { currentScript: null },
  navigator: {},
  setTimeout: () => {},
  VENU_1D: { register: () => {} },
  VENU_2D: { register: () => {} },
  VENU_3D: { register: () => {} },
  VENU_MINDMAP: { register: () => {} }
};
ctx.window.VENU_1D = ctx.VENU_1D;
ctx.window.VENU_2D = ctx.VENU_2D;
ctx.window.VENU_3D = ctx.VENU_3D;
ctx.window.VENU_MINDMAP = ctx.VENU_MINDMAP;
vm.createContext(ctx);

for (const f of mods) {
  try {
    vm.runInContext(fs.readFileSync(f, 'utf8'), ctx);
  } catch (e) {}
}

const maths12 = ctx.window.VENU_CHAPTERS_DATA.filter(c => c.cls === 12 && c.subject === 'maths');
assert.strictEqual(maths12.length, 15, `Expected 15 Class 12 Maths chapters, got ${maths12.length}`);

let totalHard30 = 0;
let totalSections = 0;
const chapterSummaries = [];

for (const ch of maths12) {
  totalSections += ch.sections.length;
  let hardSec = null;
  for (const s of ch.sections) {
    if (s.h && /30 Hard Practice Problems/i.test(s.h.en || '')) {
      hardSec = s;
    }
    for (const lang of ['en', 'hi']) {
      const str = s.body?.[lang] || s.p?.[lang] || '';
      assert(!/[\x00-\x08\x0b\x0c\x0e-\x1f]/.test(str), `Control char in ${ch.id} (${lang})`);
      for (const bad of UNSUPPORTED_TEX) {
        assert(!str.includes(bad), `Unsupported TeX ${bad} in ${ch.id} (${lang})`);
      }
      assert(!/Solve the multi-step analytical\/proof problem from|curated challenge #|high-yield concept|target-tier problem/i.test(str),
        `Generic placeholder found in ${ch.id} (${lang})`);
      const parts = str.split('$');
      assert.strictEqual((parts.length - 1) % 2, 0, `Odd $ count in ${ch.id} (${lang})`);
      for (let i = 1; i < parts.length; i += 2) {
        assert(!parts[i].includes('<'), `Raw < in math in ${ch.id} (${lang}): ${parts[i]}`);
      }
    }
  }
  assert(hardSec, `Missing Hard30 section in ${ch.id}`);
  const enArts = (hardSec.body.en || '').match(/<article[\s\S]*?<\/article>/g) || [];
  const hiArts = (hardSec.body.hi || '').match(/<article[\s\S]*?<\/article>/g) || [];
  assert.strictEqual(enArts.length, hiArts.length, `EN/HI Hard30 count mismatch in ${ch.id}`);
  assert(enArts.length >= 30, `Expected >= 30 Hard30 items in ${ch.id}, got ${enArts.length}`);
  const qSet = new Set();
  for (const a of enArts) {
    const p = (a.match(/<p>([\s\S]*?)<\/p>/) || [])[1] || '';
    assert(!qSet.has(p), `Duplicate Hard30 prompt in ${ch.id}: ${p.slice(0, 80)}`);
    qSet.add(p);
  }
  totalHard30 += enArts.length;
  chapterSummaries.push({ id: ch.id, sections: ch.sections.length, hardItems: enArts.length });
}

// 2. Audit all 15 Class 12 Mathematics mock banks
const mockDir = 'src/features/mock-tests/class-12/mathematics';
const mockFiles = fs.readdirSync(mockDir).filter(f => f.endsWith('.js')).sort();
assert.strictEqual(mockFiles.length, 15, `Expected 15 mock files, got ${mockFiles.length}`);

let totalMocks = 0;
for (const mf of mockFiles) {
  vm.runInContext(fs.readFileSync(`${mockDir}/${mf}`, 'utf8'), ctx);
  const chId = mf.replace(/\.js$/, '');
  const bank = ctx.window.VENU_CHAPTER_MOCK_BANKS[chId];
  assert(bank && Array.isArray(bank.questions), `Missing mock bank for ${chId}`);
  assert.strictEqual(bank.questions.length, 300, `Expected 300 MCQs in ${chId}, got ${bank.questions.length}`);
  totalMocks += bank.questions.length;
  for (const q of bank.questions) {
    const key = bank.answerKeys[q.id];
    assert(key && Number.isInteger(key.correctOption) && key.correctOption >= 0 && key.correctOption < 4,
      `Bad answer key for ${q.id}`);
    const optSet = new Set(q.options.map(o => o.en));
    assert.strictEqual(optSet.size, 4, `Duplicate options in ${q.id}`);
    assert.notStrictEqual(key.explanation.en, key.explanation.hi, `Untranslated explanation in ${q.id}`);
  }
}

console.log('TASK-015 Class 12 Maths Audit PASSED:', {
  chapters: maths12.length,
  totalSections,
  totalHard30Items: totalHard30,
  mockBanks: mockFiles.length,
  totalMockMCQs: totalMocks
});
