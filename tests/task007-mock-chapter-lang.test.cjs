'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const assert = require('assert');

const ROOT = path.resolve(__dirname, '..');
const mteSrc = fs.readFileSync(path.join(ROOT, 'mock-test-engine.js'), 'utf8');
const authSrc = fs.readFileSync(path.join(ROOT, 'src/features/auth/auth.js'), 'utf8');
const bundleSrc = fs.readFileSync(path.join(ROOT, 'dist/venu-bundle.js'), 'utf8');
const univSrc = fs.readFileSync(path.join(ROOT, 'src/features/mock-tests/universal-mock-pyq-bank.js'), 'utf8');

function createHarness(initialHash = '#home', initialLang = 'en') {
  const listeners = {};
  const lsStore = new Map();
  const appEl = { innerHTML: '' };
  const pagerEl = { hidden: false };
  const bodyEl = { attrs: {}, removeAttribute(k) { delete this.attrs[k]; } };
  const timerEl = { textContent: '' };
  const agreeEl = { checked: true, focus() {} };
  const formEl = {
    addEventListener() {},
    querySelectorAll() { return []; }
  };

  function makeDummyEl() {
    return {
      innerHTML: '',
      textContent: '',
      hidden: false,
      onclick: null,
      addEventListener() {},
      querySelectorAll() { return []; },
      getAttribute() { return null; },
      focus() {}
    };
  }

  const headChildren = [];
  const doc = {
    documentElement: { lang: initialLang },
    body: bodyEl,
    head: {
      appendChild(el) {
        headChildren.push(el);
        if (el.src && el.src.includes('universal-mock-pyq-bank.js')) {
          vm.runInContext(univSrc, ctx);
          if (typeof el.onload === 'function') el.onload();
        } else if (el.src && el.src.includes('class-12/mathematics/')) {
          if (typeof el.onerror === 'function') el.onerror();
        }
      }
    },
    getElementById(id) {
      if (id === 'app') return appEl;
      if (id === 'pager') return pagerEl;
      if (id === 'vj-timer') return timerEl;
      if (id === 'vj-test-form') return formEl;
      if (id === 'vj-inst-agree') return agreeEl;
      if (id === 'vj-mock-watermark') return {};
      return makeDummyEl();
    },
    querySelectorAll() { return []; },
    createElement(tag) {
      return { tagName: tag.toUpperCase(), src: '', rel: '', href: '', id: '', onload: null, onerror: null };
    }
  };

  const loc = { hash: initialHash };
  const win = {
    document: doc,
    location: loc,
    scrollTo() {},
    localStorage: {
      getItem(k) { return lsStore.has(k) ? lsStore.get(k) : null; },
      setItem(k, v) { lsStore.set(k, String(v)); },
      removeItem(k) { lsStore.delete(k); }
    },
    VENU_CHAPTERS: [
      { id: 'maths-sets', cls: 11, subject: 'maths', title: { en: 'Sets', hi: 'समुच्चय' } },
      { id: 'maths-relations-functions', cls: 11, subject: 'maths', title: { en: 'Relations and Functions', hi: 'संबंध एवं फलन' } },
      { id: 'maths-trigonometric-functions', cls: 11, subject: 'maths', title: { en: 'Trigonometric Functions', hi: 'त्रिकोणमितीय फलन' } },
      { id: 'maths-matrices', cls: 12, subject: 'maths', title: { en: 'Matrices', hi: 'आव्यूह' } },
      { id: 'maths-determinants', cls: 12, subject: 'maths', title: { en: 'Determinants', hi: 'सारणिक' } }
    ],
    VENU_FIREBASE: { auth: { currentUser: { uid: 'u123', isAnonymous: false } } },
    VENU_DATA: { recordAttempt: () => Promise.resolve() },
    addEventListener(ev, fn) {
      listeners[ev] = listeners[ev] || [];
      listeners[ev].push(fn);
    },
    dispatchEvent(evName) {
      (listeners[evName] || []).forEach((fn) => fn());
    },
    setInterval() { return 1; },
    clearInterval() {},
    Promise,
    Date,
    Math,
    JSON,
    Set,
    Array,
    Object,
    String,
    Number,
    Error,
    encodeURIComponent,
    decodeURIComponent
  };
  win.window = win;

  const ctx = vm.createContext(win);
  vm.runInContext(mteSrc, ctx);
  return { win, doc, loc, appEl, lsStore, headChildren };
}

(async function runTests() {
  // Syntax check on mock-test-engine.js and dist/venu-bundle.js
  new vm.Script(mteSrc, { filename: 'mock-test-engine.js' });
  new vm.Script(bundleSrc, { filename: 'dist/venu-bundle.js' });
  assert(bundleSrc.includes(mteSrc), 'dist/venu-bundle.js must contain exact updated mock-test-engine.js');

  // Test A: venu:languagechange guarded on #b12-physics and active on mock routes
  {
    const h = createHarness('#b12-physics', 'en');
    h.appEl.innerHTML = '<div id="book-12-physics">Class 12 Physics Book Page</div>';
    h.doc.documentElement.lang = 'hi';
    h.win.dispatchEvent('venu:languagechange');
    assert.strictEqual(
      h.appEl.innerHTML,
      '<div id="book-12-physics">Class 12 Physics Book Page</div>',
      'venu:languagechange on #b12-physics must NOT overwrite page'
    );

    // Navigate to #mock and verify EN/HI switching works
    h.loc.hash = '#mock';
    h.doc.documentElement.lang = 'en';
    h.win.dispatchEvent('venu:languagechange');
    assert(h.appEl.innerHTML.includes('Mock Test'), 'EN mock hub should render on #mock');

    h.doc.documentElement.lang = 'hi';
    h.win.dispatchEvent('venu:languagechange');
    assert(h.appEl.innerHTML.includes('मॉक टेस्ट'), 'HI mock hub should render on #mock');

    // Even if activeTest exists in memory, switching away to #b12-physics and changing language must NOT trigger mock render
    h.loc.hash = '#mock-u-12-maths-missing-chapter';
    h.win.dispatchEvent('hashchange');
    await new Promise((r) => setTimeout(r, 20));
    assert(h.appEl.innerHTML.includes('vj-timer'), 'Active test should be rendered on mock route');

    h.loc.hash = '#b12-physics';
    h.appEl.innerHTML = '<div id="book-12-physics">Class 12 Physics Book Page</div>';
    h.doc.documentElement.lang = 'en';
    h.win.dispatchEvent('venu:languagechange');
    assert.strictEqual(
      h.appEl.innerHTML,
      '<div id="book-12-physics">Class 12 Physics Book Page</div>',
      'venu:languagechange on #b12-physics must NOT re-render activeTest from another route'
    );
  }

  // Test B: Class 12 fallback uses cls + '-' + sub ('12-maths'), never hardcoded '11-' + sub
  {
    assert(!mteSrc.includes("'11-'+sub"), "Hardcoded '11-'+sub must be removed");
    assert(!mteSrc.includes("'11-'+(sub||'physics')"), "Hardcoded '11-'+(sub||'physics') must be removed");

    const h = createHarness('#mock-u-12-maths-nonexistent', 'en');
    await new Promise((r) => setTimeout(r, 20));
    const savedRaw = h.lsStore.get('venu.activeMockTest.u123');
    assert(savedRaw, 'Class 12 fallback should start universal test and persist active state');
    const saved = JSON.parse(savedRaw);
    assert.strictEqual(saved.chapterId, '12-maths', 'Class 12 fallback must use 12-maths bank');
    assert.strictEqual(saved.questions[0].id.slice(0, 3), 'M12', 'Loaded questions must come from 12-maths bank');
  }

  // Test C: No duplicate Sets or Relations rows in chapters(11, 'maths'); Class 12 Maths intact
  {
    const h = createHarness('#mock-11-chapter-maths', 'en');
    const setsMatches = h.appEl.innerHTML.match(/<b>Sets<\/b>/g) || [];
    const relMatches = h.appEl.innerHTML.match(/<b>Relations and Functions<\/b>/g) || [];
    assert.strictEqual(setsMatches.length, 1, 'Sets should appear exactly once in Class 11 Maths chapters');
    assert.strictEqual(relMatches.length, 1, 'Relations and Functions should appear exactly once in Class 11 Maths chapters');
    assert(!h.appEl.innerHTML.includes('#mock-maths-sets'), 'Duplicate #mock-maths-sets card should not appear in chapter grid');
    assert(h.appEl.innerHTML.includes('#mock-u-11-maths-maths-sets'), 'VENU_CHAPTERS Sets card should be present');
    assert(h.appEl.innerHTML.includes('#mock-u-11-maths-maths-relations-functions'), 'VENU_CHAPTERS Relations card should be present');

    // Verify Class 12 Maths chapters
    h.loc.hash = '#mock-12-chapter-maths';
    h.win.dispatchEvent('hashchange');
    assert(h.appEl.innerHTML.includes('Matrices'), 'Class 12 Maths should include Matrices');
    assert(h.appEl.innerHTML.includes('Determinants'), 'Class 12 Maths should include Determinants');
    assert(!h.appEl.innerHTML.includes('<b>Sets</b>'), 'Class 12 Maths must not include Class 11 Sets');
  }

  // Test D: Initial timer display computed from durationSec (no hardcoded 80:00)
  {
    assert(!mteSrc.includes('>⏱ 80:00<'), 'Hardcoded 80:00 timer text must be removed');
    const h = createHarness('#mock-u-12-maths-nonexistent', 'en');
    await new Promise((r) => setTimeout(r, 20));
    assert(
      h.appEl.innerHTML.includes('id="vj-timer">⏱ 60:00</div>') || h.appEl.innerHTML.includes('id="vj-timer">⏱ 59:59</div>'),
      '60-min test initial timer HTML should show 60:00 (or 59:59), not 80:00'
    );

    // Simulate refresh/resume with a 30-min (1800s) test
    const h2 = createHarness('#mock-u-12-maths-custom30', 'en');
    const now = Date.now();
    h2.lsStore.set('venu.activeMockTest.u123', JSON.stringify({
      uid: 'u123',
      isGuest: false,
      attemptId: 'att_test_30',
      kind: 'mockTest',
      chapterId: '12-maths',
      routeHash: 'mock-u-12-maths-custom30',
      questions: [{ id: 'Q1', question: { en: 'Q1?', hi: 'Q1?' }, options: [{ en: 'A', hi: 'A' }, { en: 'B', hi: 'B' }, { en: 'C', hi: 'C' }, { en: 'D', hi: 'D' }] }],
      answerKeys: { Q1: { correctOption: 0 } },
      answers: { Q1: 0 },
      marked: {},
      visited: { 0: true },
      currentQuestion: 0,
      startedAt: now,
      deadline: now + 1800 * 1000,
      durationSec: 1800,
      submitted: false,
      persisted: false
    }));
    h2.win.dispatchEvent('hashchange');
    assert(
      h2.appEl.innerHTML.includes('id="vj-timer">⏱ 30:00</div>') || h2.appEl.innerHTML.includes('id="vj-timer">⏱ 29:59</div>'),
      '30-min resumed test initial timer HTML should show 30:00 (or 29:59)'
    );
  }

  // Test E: Chapter count updated to 100 Chapters / 100 अध्याय
  {
    assert(authSrc.includes('100 Chapters · 30,000+ Unique Questions'), 'auth.js must show 100 Chapters');
    assert(authSrc.includes('100 अध्याय · 30,000+ अद्वितीय प्रश्न'), 'auth.js must show 100 अध्याय');
    assert(!authSrc.includes('92 Chapters') && !authSrc.includes('92 अध्याय'), 'auth.js must not contain stale 92 Chapters');
  }

  console.log('ALL TASK-007 REGRESSION TESTS PASSED');
})();
