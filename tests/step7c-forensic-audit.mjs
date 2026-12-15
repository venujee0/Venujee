#!/usr/bin/env node
/**
 * VenuJEE STEP 7C — Complete Forensic Audit Script (Read-Only)
 * Measures exact counts for Part A (A1-A6), Part B (B1-B5), Part C (C1-C2), Part D (PYQ), Part E (Exam Coverage).
 */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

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
    appendChild(c) { this.children.push(c); return c; },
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

function loadContentLoaderFiles() {
  const loaderPath = path.join(ROOT, 'src/classes/class-11/content-loader.js');
  const src = fs.readFileSync(loaderPath, 'utf8');
  const ctx = createDomSandbox();
  // Extract files, chemistryExtendedFiles, chemistryDiagramFiles without executing loadFastBundle
  const m1 = src.match(/var files=(\[[\s\S]*?\]);/);
  const m2 = src.match(/var chemistryExtendedFiles=(\[[\s\S]*?\]);/);
  const m3 = src.match(/var chemistryDiagramFiles=(\[[\s\S]*?\]);/);
  if (!m1) throw new Error('Could not parse files in content-loader.js');
  const evalArr = (code) => vm.runInNewContext(code);
  const f1 = evalArr(m1[1]);
  const f2 = m2 ? evalArr(m2[1]) : [];
  const f3 = m3 ? evalArr(m3[1]) : [];
  const all = [...f1, ...f2, ...f3];
  for (const rel of all) {
    const abs = path.join(ROOT, rel);
    if (!fs.existsSync(abs) || rel === "app.js" || rel === "src/features/books/navigation.js") continue;
    const code = fs.readFileSync(abs, 'utf8');
    vm.runInContext(code, ctx, { filename: rel });
  }
  return ctx;
}

function stripTags(html) {
  return String(html || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
}

function auditPartA(ctx) {
  const chapters = ctx.VENU_CHAPTERS_DATA || [];
  let totalSections = 0;
  let totalPQEn = 0;
  let totalPQHi = 0;
  let undefinedEn = 0;
  let undefinedHi = 0;
  const undefinedByChapter = {};
  let genericPlaceholders = 0;
  const genericByChapter = {};
  const promptMapEn = new Map();
  let rawLtSolutions = 0;
  let unspacedOrMathLt = 0;
  const ltByChapter = {};
  let missingPracticeSchema = 0;
  const missingPracticeSections = [];
  let missingSolvedExamples = 0;
  const missingExamplesList = [];
  const examCountsFull = { 'JEE Main': 0, 'JEE Advanced': 0, NCERT: 0, CBSE: 0, Board: 0, ISC: 0, Olympiad: 0 };
  const pyqTemplatesInChapter = [];

  const genericRegexes = [
    /Solve a restricted-case counting problem in /i,
    /\[Olympiad\] Prove the bijection \/ PIE \/ PHP generalization in /i,
    /State and derive the fundamental formula of /i,
    /Apply ⁿC_r \+ ⁿC_\{r−1\}.*directly on /i,
    /Apply core principles of Experimental Skills and Practical Physics to solve the multi-step analytical problem/i,
    /Derive the standard relation and analyze boundary behavior in /i,
    /Solve a multi-concept JEE Main\/Advanced problem on /i,
    /Apply .* directly on a concrete problem of/i,
  ];

  for (const ch of chapters) {
    const cid = ch.id;
    const secs = ch.sections || [];
    for (let sIdx = 0; sIdx < secs.length; sIdx++) {
      totalSections++;
      const sec = secs[sIdx];
      const enHtml = typeof sec.body === 'object' ? (sec.body.en || '') : (sec.body || '');
      const hiHtml = typeof sec.body === 'object' ? (sec.body.hi || '') : '';
      const hEn = (sec.h && (sec.h.en || sec.h)) || '';

      // Solved examples check
      const hasEx = /<(?:article|div)\s+class=["']ex["']/.test(enHtml);
      if (!hasEx) {
        missingSolvedExamples++;
        missingExamplesList.push({ chapterId: cid, secIdx: sIdx, title: hEn });
      }

      // Practice questions EN
      const pqEn = [...enHtml.matchAll(/<article class="practice-question"[^>]*>([\s\S]*?)<\/article>/g)];
      const pqHi = [...hiHtml.matchAll(/<article class="practice-question"[^>]*>([\s\S]*?)<\/article>/g)];
      totalPQEn += pqEn.length;
      totalPQHi += pqHi.length;

      if (pqEn.length === 0 && /chapter practice exercise|practice exercise/i.test(hEn)) {
        missingPracticeSchema++;
        missingPracticeSections.push({ chapterId: cid, secIdx: sIdx, title: hEn });
      }

      for (let qIdx = 0; qIdx < pqEn.length; qIdx++) {
        const block = pqEn[qIdx][1];
        if (/<p>undefined<\/p>|\bundefined\b/.test(block)) {
          // exclude mathematical "is undefined"
          if (/<p>undefined<\/p>/.test(block) || !/(?:is|are|becomes|remains)\s+undefined|undefined\s+(?:at|slope)|derivative\s+undefined/i.test(stripTags(block))) {
            undefinedEn++;
            undefinedByChapter[cid] = (undefinedByChapter[cid] || 0) + 1;
          }
        }
        const plain = stripTags(block.replace(/<details[\s\S]*?<\/details>/g, '').replace(/<h4[\s\S]*?<\/h4>/g, ''));
        if (genericRegexes.some((rx) => rx.test(plain))) {
          genericPlaceholders++;
          genericByChapter[cid] = (genericByChapter[cid] || 0) + 1;
        }
        if (/PYQ/i.test(block) && genericRegexes.some((rx) => rx.test(plain))) {
          pyqTemplatesInChapter.push({ chapterId: cid, secIdx: sIdx, qIdx, text: plain.slice(0, 120) });
        }
        const norm = plain.toLowerCase().replace(/\s+/g, ' ').trim();
        if (norm && norm !== 'undefined') {
          if (!promptMapEn.has(norm)) promptMapEn.set(norm, []);
          promptMapEn.get(norm).push({ chapterId: cid, secIdx: sIdx, qIdx });
        }

        // Solution raw '<' check
        const solMatch = block.match(/<details><summary>Reveal step-by-step solution<\/summary>([\s\S]*?)<\/details>/);
        if (solMatch) {
          const solInner = solMatch[1].replace(/<\/?(?:p|div|span|strong|em|b|i|br|sup|sub|code|ul|ol|li)\b[^>]*>/gi, '');
          const ltMatches = solInner.match(/</g);
          if (ltMatches) {
            rawLtSolutions++;
            if (/<[0-9a-zA-Z_]|\$[^$]*<[^$]*\$/.test(solInner)) {
              unspacedOrMathLt++;
              ltByChapter[cid] = (ltByChapter[cid] || 0) + 1;
            }
          }
        }

        // Exam counts
        if (/JEE Main/i.test(block)) examCountsFull['JEE Main']++;
        if (/JEE Adv/i.test(block)) examCountsFull['JEE Advanced']++;
        if (/NCERT/i.test(block)) examCountsFull['NCERT']++;
        if (/CBSE/i.test(block)) examCountsFull['CBSE']++;
        if (/Board/i.test(block)) examCountsFull['Board']++;
        if (/\bISC\b/i.test(block)) examCountsFull['ISC']++;
        if (/Olympiad/i.test(block)) examCountsFull['Olympiad']++;
      }

      for (let qIdx = 0; qIdx < pqHi.length; qIdx++) {
        const block = pqHi[qIdx][1];
        if (/<p>undefined<\/p>/.test(block)) {
          undefinedHi++;
        }
      }
    }
  }

  let crossChapterDupGroups = 0;
  let withinBankDupOccurrences = 0;
  for (const [, occs] of promptMapEn.entries()) {
    if (occs.length > 1) {
      withinBankDupOccurrences += occs.length - 1;
      const chSet = new Set(occs.map((o) => o.chapterId));
      if (chSet.size > 1) crossChapterDupGroups++;
    }
  }

  return {
    totalChapters: chapters.length,
    totalSections,
    totalPQEn,
    totalPQHi,
    undefinedEn,
    undefinedHi,
    undefinedByChapter,
    genericPlaceholders,
    genericByChapter,
    crossChapterDupGroups,
    withinBankDupOccurrences,
    rawLtSolutions,
    unspacedOrMathLt,
    ltByChapter,
    missingPracticeSchema,
    missingPracticeSections,
    missingSolvedExamples,
    missingExamplesSample: missingExamplesList.slice(0, 15),
    pyqTemplatesInChapter,
    examCountsFull,
  };
}

function walkJsFiles(dir) {
  let out = [];
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) out = out.concat(walkJsFiles(p));
    else if (ent.name.endsWith('.js')) out.push(p);
  }
  return out;
}

export function detectQuestionExamTags(q) {
  const qEn = String(q?.question?.en || '');
  const rawTags = [];
  if (Array.isArray(q?.examTags)) {
    for (const t of q.examTags) rawTags.push(String(t || ''));
  } else if (typeof q?.examTags === 'string') {
    for (const t of q.examTags.split(/[,;|]+/)) rawTags.push(t.trim());
  } else if (q?.examTags && typeof q.examTags === 'object') {
    for (const [k, v] of Object.entries(q.examTags)) {
      if (v) rawTags.push(String(k));
    }
  }
  const hasStructured = (re) => rawTags.some((t) => re.test(t));

  const matched = [];
  if (/JEE Main/i.test(qEn) || hasStructured(/jee\s*main/i)) matched.push('JEE Main');
  if (/JEE Adv/i.test(qEn) || hasStructured(/jee\s*adv/i)) matched.push('JEE Adv');
  if (/\bNCERT\b/i.test(qEn) || hasStructured(/\bncert\b/i)) matched.push('NCERT');
  if (/CBSE/i.test(qEn) || hasStructured(/\bcbse\b/i)) matched.push('CBSE');
  if (/\bBoard\b/.test(qEn) || /\bboard\s+exam\b/i.test(qEn) || hasStructured(/\bboard\b/i)) matched.push('Board');
  if (/\bISC\b/i.test(qEn) || hasStructured(/\bisc\b/i)) matched.push('ISC');
  if (/Olympiad/i.test(qEn) || hasStructured(/\bolympiad\b/i)) matched.push('Olympiad');
  return matched;
}

function auditPartB(chapters) {
  const ctx = createDomSandbox();
  const mockRoot = path.join(ROOT, 'src/features/mock-tests');
  const allMockFiles = walkJsFiles(mockRoot);
  const chapterFiles = allMockFiles.filter((f) => /\/class-(11|12)\/(physics|chemistry|mathematics)\/[^/]+\.js$/.test(f) && !f.endsWith('chapter-banks.js'));

  for (const f of chapterFiles) {
    const code = fs.readFileSync(f, 'utf8');
    vm.runInContext(code, ctx, { filename: path.relative(ROOT, f) });
  }

  const banks = ctx.VENU_CHAPTER_MOCK_BANKS || {};
  const chapterIds = chapters.map((c) => c.id);
  const bankKeys = Object.keys(banks);
  const missingBanks = chapterIds.filter((id) => !banks[id]);

  let totalMcqs = 0;
  const promptMap = new Map();
  let alt1Mcqs = 0;
  const alt1Chapters = new Set();
  let enInHiStrict = 0;
  let badAnswerKeys = 0;
  let missingExplanations = 0;
  const ansDist = { 0: 0, 1: 0, 2: 0, 3: 0 };
  const examTags = { 'JEE Main': 0, 'JEE Adv': 0, NCERT: 0, CBSE: 0, Board: 0, ISC: 0, Olympiad: 0 };

  for (const cid of bankKeys) {
    const bank = banks[cid];
    const qs = bank.questions || [];
    const keys = bank.answerKeys || {};
    for (const q of qs) {
      totalMcqs++;
      const stem = String(q.question?.en || '').replace(/^\[[^\]]+\]\s*/, '').toLowerCase().replace(/\s+/g, ' ').trim();
      if (!promptMap.has(stem)) promptMap.set(stem, []);
      promptMap.get(stem).push({ cid, id: q.id });

      let hasAlt1 = false;
      let hasEnInHi = false;
      for (const opt of q.options || []) {
        if (/\(alt\s*\d+\)/i.test(opt.en || '') || /\(alt\s*\d+\)/i.test(opt.hi || '')) hasAlt1 = true;
        const hi = String(opt.hi || '');
        const hasDev = /[\u0900-\u097F]/.test(hi);
        if (!hasDev && /[a-zA-Z]{4,}/.test(hi)) hasEnInHi = true;
      }
      if (hasAlt1) {
        alt1Mcqs++;
        alt1Chapters.add(cid);
      }
      if (hasEnInHi) enInHiStrict++;

      const k = keys[q.id];
      if (!k || typeof k.correctOption !== 'number' || k.correctOption < 0 || k.correctOption > 3) {
        badAnswerKeys++;
      } else {
        ansDist[k.correctOption]++;
      }
      if (!k?.explanation?.en || !k?.explanation?.hi) missingExplanations++;

      const detected = detectQuestionExamTags(q);
      for (const tag of detected) examTags[tag]++;
    }
  }

  let crossChapterDupGroups = 0;
  let crossChapterDupMcqs = 0;
  for (const [, occs] of promptMap.entries()) {
    const chSet = new Set(occs.map((o) => o.cid));
    if (chSet.size > 1) {
      crossChapterDupGroups++;
      crossChapterDupMcqs += occs.length;
    }
  }

  return {
    loadedBanks: bankKeys.length,
    missingBanks,
    totalMcqs,
    crossChapterDupGroups,
    crossChapterDupMcqs,
    alt1Mcqs,
    alt1ChaptersCount: alt1Chapters.size,
    enInHiStrict,
    badAnswerKeys,
    missingExplanations,
    ansDist,
    examTags,
  };
}

function auditPartC() {
  // 1. Universal bank
  const ctx = createDomSandbox();
  const univPath = path.join(ROOT, 'src/features/mock-tests/universal-mock-pyq-bank.js');
  vm.runInContext(fs.readFileSync(univPath, 'utf8'), ctx, { filename: 'universal-mock-pyq-bank.js' });
  const univKeys = ['11-physics', '11-chemistry', '11-maths', '12-physics', '12-chemistry', '12-maths', 'pyq-main', 'pyq-advanced'];
  let univTotal = 0;
  let univAns0 = 0;
  let univClones = 0;
  let univUnverifiedPyq = 0;
  const univUniquePrompts = new Set();
  for (const k of univKeys) {
    const b = ctx.VenuJEEUniversalMockBank.getBank(k);
    for (const q of b.questions) {
      univTotal++;
      if (/^\[Set \d+\]/i.test(q.question.en)) univClones++;
      else univUniquePrompts.add(q.question.en);
      if (/PYQ/i.test(q.question.en) && !/PYQ-Style/i.test(q.question.en) && !/\b20\d{2}\b/.test(q.question.en)) univUnverifiedPyq++;
      if (b.answerKeys[q.id]?.correctOption === 0) univAns0++;
    }
  }

  // 2. chapter-01-sets-relations & chapter-banks.js
  const ctx2 = createDomSandbox();
  const setsFiles = [
    'src/features/mock-tests/class-11/mathematics/chapter-01-sets-relations/easy.js',
    'src/features/mock-tests/class-11/mathematics/chapter-01-sets-relations/medium.js',
    'src/features/mock-tests/class-11/mathematics/chapter-01-sets-relations/hard.js',
    'src/features/mock-tests/class-11/mathematics/chapter-01-sets-relations/answer-keys.js',
    'src/features/mock-tests/class-11/mathematics/chapter-banks.js',
  ];
  for (const f of setsFiles) {
    const abs = path.join(ROOT, f);
    if (fs.existsSync(abs)) vm.runInContext(fs.readFileSync(abs, 'utf8'), ctx2, { filename: f });
  }
  let setsBankHiInEn = 0;
  let setsBankDups = 0;
  const qb = ctx2.VenuJEEQuestionBank || {};
  const qbPrompts = new Set();
  for (const diff of ['easy', 'medium', 'hard']) {
    for (const q of qb[diff] || []) {
      const p = String(q.question?.en || '').toLowerCase().replace(/\s+/g, ' ').trim();
      if (qbPrompts.has(p)) setsBankDups++;
      else qbPrompts.add(p);
      for (const opt of q.options || []) {
        if (/[\u0900-\u097F]/.test(opt.en || '')) setsBankHiInEn++;
      }
    }
  }

  let cbHiInEn = 0;
  let cbDups = 0;
  const cb = ctx2.VenuJEEChapterMockBanks || {};
  const cbPrompts = new Set();
  for (const k of ['sets', 'relations']) {
    for (const q of cb[k] || []) {
      const p = String(q.question?.en || '').toLowerCase().replace(/\s+/g, ' ').trim();
      if (cbPrompts.has(p)) cbDups++;
      else cbPrompts.add(p);
      for (const opt of q.options || []) {
        if (/[\u0900-\u097F]/.test(opt.en || '')) cbHiInEn++;
      }
    }
  }

  return {
    universal: {
      total: univTotal,
      uniqueBase: univUniquePrompts.size,
      clones: univClones,
      ans0Count: univAns0,
      unverifiedPyqItems: univUnverifiedPyq,
    },
    setsRelations: {
      qbHiInEn: setsBankHiInEn,
      qbDups: setsBankDups,
      cbHiInEn,
      cbDups,
    },
  };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const ctxA = loadContentLoaderFiles();
  const partA = auditPartA(ctxA);
  const partB = auditPartB(ctxA.VENU_CHAPTERS_DATA || []);
  const partC = auditPartC();

  const normalizerErrors = (ctxA.__VENU_NORMALIZER_ERRORS__ || []).length;
  console.log(JSON.stringify({ partA: { ...partA, normalizerErrors }, partB, partC }, null, 2));
  if (process.argv.includes('--strict') && (partA.undefinedEn > 0 || partA.undefinedHi > 0 || normalizerErrors > 0)) {
    console.error('FAIL: undefined question fields detected!');
    process.exit(1);
  }
}
