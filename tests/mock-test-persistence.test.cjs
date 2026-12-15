'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.resolve(__dirname, '..');

function makeStorage() {
  const map = new Map();
  return {
    getItem(k) { return map.has(k) ? map.get(k) : null; },
    setItem(k, v) { map.set(String(k), String(v)); },
    removeItem(k) { map.delete(String(k)); },
    clear() { map.clear(); },
    _dump() { return Object.fromEntries(map.entries()); }
  };
}

function makeEl(tag, initial = {}) {
  const attrs = Object.assign({}, initial.attrs || {});
  const listeners = {};
  const classes = new Set();
  const el = {
    tagName: String(tag || 'DIV').toUpperCase(),
    id: initial.id || '',
    value: initial.value || '',
    name: initial.name || '',
    checked: !!initial.checked,
    hidden: false,
    textContent: '',
    _innerHTML: '',
    style: {},
    classList: {
      add(c) { classes.add(c); },
      remove(c) { classes.delete(c); },
      toggle(c, f) { if (f === undefined ? !classes.has(c) : f) classes.add(c); else classes.delete(c); },
      contains(c) { return classes.has(c); }
    },
    setAttribute(k, v) { attrs[k] = String(v); },
    getAttribute(k) { return Object.prototype.hasOwnProperty.call(attrs, k) ? attrs[k] : null; },
    addEventListener(type, fn) { (listeners[type] = listeners[type] || []).push(fn); },
    removeEventListener(type, fn) { if (listeners[type]) listeners[type] = listeners[type].filter(x => x !== fn); },
    dispatchEvent(evt) {
      evt.target = evt.target || el;
      evt.preventDefault = evt.preventDefault || (() => {});
      (listeners[evt.type] || []).forEach(fn => fn(evt));
    },
    querySelector() { return null; },
    querySelectorAll() { return []; },
    matches() { return false; },
    closest() { return null; },
    focus() {},
    appendChild() {},
    set onclick(fn) { listeners.click = [fn]; },
    get onclick() { return (listeners.click || [])[0] || null; }
  };
  Object.defineProperty(el, 'innerHTML', {
    get() { return el._innerHTML; },
    set(v) { el._innerHTML = String(v || ''); }
  });
  return el;
}

// 1. Test venujee-data.js guest vs registered permissions
async function main() {
  await (function testVenuDataPermissions() {
  const writes = [];
  const docSets = [];
  let currentUser = null;

  function makeColRef(colPath) {
    return {
      add(data) {
        writes.push({ op: 'add', path: colPath, data });
        return Promise.resolve({ id: 'auto_' + writes.length });
      },
      doc(docId) {
        return {
          set(data, opts) {
            docSets.push({ op: 'set', path: colPath + '/' + docId, data, opts });
            return Promise.resolve();
          },
          collection(sub) { return makeColRef(colPath + '/' + docId + '/' + sub); }
        };
      }
    };
  }

  const sandbox = {
    console,
    Promise,
    Object,
    String,
    Number,
    Math,
    Date,
    setTimeout,
    clearTimeout,
    setInterval,
    clearInterval
  };
  sandbox.window = sandbox;
  sandbox.document = {
    visibilityState: 'visible',
    addEventListener() {},
    removeEventListener() {},
    querySelector() { return null; }
  };
  sandbox.location = { hash: '#mock' };
  sandbox.addEventListener = () => {};
  sandbox.firebase = {
    firestore: {
      FieldValue: {
        serverTimestamp: () => 'SERVER_TS',
        increment: (n) => ({ __inc: n })
      }
    }
  };
  sandbox.VENU_FIREBASE = {
    ready: true,
    db: { collection: (name) => makeColRef(name) },
    auth: { get currentUser() { return currentUser; } }
  };

  const code = fs.readFileSync(path.join(ROOT, 'src/database/venujee-data.js'), 'utf8');
  vm.runInNewContext(code, sandbox, { filename: 'venujee-data.js' });

  // Unauthenticated
  return sandbox.VENU_DATA.recordAttempt('mockTest', { attemptId: 'a1', score: 12 }).then(res => {
    assert.equal(res.firestore, false);
    assert.equal(res.reason, 'unauthenticated');
    assert.equal(writes.length, 0);
    assert.equal(docSets.length, 0);

    // Guest (anonymous)
    currentUser = { uid: 'guest_uid_1', isAnonymous: true };
    return sandbox.VENU_DATA.recordAttempt('mockTest', { attemptId: 'a2', score: 20 });
  }).then(res => {
    assert.equal(res.firestore, false);
    assert.equal(res.reason, 'guest_local_only');
    assert.equal(res.isGuest, true);
    assert.equal(writes.length, 0);
    assert.equal(docSets.length, 0);

    // Registered user
    currentUser = { uid: 'reg_uid_1', isAnonymous: false };
    return sandbox.VENU_DATA.recordAttempt('mockTest', { attemptId: 'att_reg_1', score: 16, totalMarks: 80, correct: 4, wrong: 0, blank: 16 });
  }).then(res => {
    assert.equal(res.firestore, true);
    assert.equal(res.collection, 'testAttempts');
    assert.equal(res.attemptId, 'att_reg_1');
    assert.equal(docSets.length, 1);
    assert.equal(docSets[0].path, 'users/reg_uid_1/testAttempts/att_reg_1');
    assert.equal(docSets[0].data.uid, 'reg_uid_1');
    assert.equal(docSets[0].data.isGuest, false);
    assert.equal(docSets[0].data.submitted, true);
    assert.equal(writes.length, 1);
    assert.equal(writes[0].path, 'users/reg_uid_1/activity');
    assert.equal(writes[0].data.type, 'test_completed');
    // Ensure no forbidden users/{uid} testsCount write occurred
    assert.equal(docSets.some(x => x.path === 'users/reg_uid_1'), false);
    return sandbox.VENU_DATA.recordAttempt('pyq', { attemptId: 'att_pyq_1', score: 8 });
  }).then(res => {
    assert.equal(res.collection, 'pyqAttempts');
    return sandbox.VENU_DATA.recordAttempt('classTest', { attemptId: 'att_cls_1', score: 4 });
  }).then(res => {
    assert.equal(res.collection, 'classTestAttempts');
    console.log('PASS: venujee-data.js guest/registered permissions & routing');
  });
  })();
  await (async () => {
  // 2. Test mock-test-engine.js lifecycle: start -> answer -> refresh -> submit -> dedup -> user isolation
  const sharedStorage = makeStorage();
  const sampleQuestions = [
    { id: 'q1', question: { en: 'Q1?', hi: 'प्र1?' }, options: [{ en: 'A', hi: 'अ' }, { en: 'B', hi: 'ब' }, { en: 'C', hi: 'स' }, { en: 'D', hi: 'द' }] },
    { id: 'q2', question: { en: 'Q2?', hi: 'प्र2?' }, options: [{ en: 'A', hi: 'अ' }, { en: 'B', hi: 'ब' }, { en: 'C', hi: 'स' }, { en: 'D', hi: 'द' }] },
    { id: 'q3', question: { en: 'Q3?', hi: 'प्र3?' }, options: [{ en: 'A', hi: 'अ' }, { en: 'B', hi: 'ब' }, { en: 'C', hi: 'स' }, { en: 'D', hi: 'द' }] }
  ];
  const sampleKeys = {
    q1: { correctOption: 1, explanation: { en: 'E1', hi: 'व्या1' } },
    q2: { correctOption: 0, explanation: { en: 'E2', hi: 'व्या2' } },
    q3: { correctOption: 2, explanation: { en: 'E3', hi: 'व्या3' } }
  };

  function bootMockEngine(opts) {
    const winListeners = {};
    const appEl = makeEl('div', { id: 'app' });
    const formEl = makeEl('form', { id: 'vj-test-form' });
    const saveNextEl = makeEl('button', { id: 'vj-save-next' });
    const markReviewEl = makeEl('button', { id: 'vj-mark-review' });
    const clearEl = makeEl('button', { id: 'vj-clear' });
    const timerEl = makeEl('div', { id: 'vj-timer' });
    const newTestEl = makeEl('button', { id: 'vj-new-test' });
    const resumeEl = makeEl('button', { id: 'vj-resume-active' });
    const beginPyqEl = makeEl('button', { id: 'vj-begin-pyq' });
    const rfBtns = ['all', 'correct', 'wrong', 'skipped'].map(v => makeEl('button', { attrs: { 'data-rf': v } }));
    const palBtns = [0, 1, 2].map(i => makeEl('button', { attrs: { 'data-pal-idx': String(i) } }));

    formEl.querySelectorAll = () => [];
    const byId = {
      'app': appEl,
      'vj-test-form': formEl,
      'vj-save-next': saveNextEl,
      'vj-mark-review': markReviewEl,
      'vj-clear': clearEl,
      'vj-timer': timerEl,
      'vj-new-test': newTestEl,
      'vj-resume-active': resumeEl,
      'vj-begin-pyq': beginPyqEl
    };

    const recordedCalls = [];
    const sandbox = {
      console, Promise, Object, Array, Set, JSON, Math, Number, String, Date, RegExp, Error,
      encodeURIComponent, decodeURIComponent,
      setTimeout, clearTimeout,
      setInterval: () => 1,
      clearInterval: () => {},
      localStorage: sharedStorage,
      location: { hash: opts.hash || '#mock-maths-sets' },
      scrollTo() {},
      VENU_FIREBASE: { auth: { currentUser: opts.user || null } },
      VENU_DATA: {
        recordAttempt(kind, payload) {
          recordedCalls.push({ kind, payload });
          return Promise.resolve({ savedLocally: true, firestore: true });
        }
      },
      VenuJEEChapterMockBanks: {
        sets: sampleQuestions,
        relations: sampleQuestions,
        answerKeys: sampleKeys
      },
      VenuJEEUniversalMockBank: {
        getBank() { return { questions: sampleQuestions, answerKeys: sampleKeys }; }
      },
      VENU_CHAPTERS: []
    };
    sandbox.window = sandbox;
    sandbox.addEventListener = (t, fn) => { (winListeners[t] = winListeners[t] || []).push(fn); };
    sandbox.dispatchWindowEvent = (t) => { (winListeners[t] || []).forEach(fn => fn({ type: t })); };
    sandbox.document = {
      documentElement: { lang: 'en' },
      body: { removeAttribute() {} },
      head: { appendChild() {} },
      createElement: (tag) => makeEl(tag),
      getElementById: (id) => byId[id] || null,
      querySelectorAll: (sel) => {
        if (sel === '[data-rf]') return rfBtns;
        if (sel === '[data-pal-idx]') return palBtns;
        return [];
      }
    };

    const code = fs.readFileSync(path.join(ROOT, 'mock-test-engine.js'), 'utf8');
    vm.runInNewContext(code, sandbox, { filename: 'mock-test-engine.js' });
    return { sandbox, formEl, saveNextEl, markReviewEl, clearEl, appEl, rfBtns, recordedCalls };
  }

  // Boot 1: Registered User A starts #mock-maths-sets, answers Q1 (correct: 1), marks Q1 & moves to Q2, answers Q2 (wrong: 3)
  const b1 = bootMockEngine({ hash: '#mock-maths-sets', user: { uid: 'userA', isAnonymous: false } });
  await new Promise(r => setTimeout(r, 20));

  const saved1 = JSON.parse(sharedStorage.getItem('venu.activeMockTest.userA'));
  assert.ok(saved1, 'Active test should be saved to localStorage on start');
  assert.equal(saved1.uid, 'userA');
  assert.equal(saved1.submitted, false);
  assert.equal(saved1.questions.length, 3);
  const originalAttemptId = saved1.attemptId;

  // Answer Q1 (index 0)
  const q1Id = saved1.questions[0].id;
  const q2Id = saved1.questions[1].id;
  b1.formEl.dispatchEvent({
    type: 'change',
    target: { matches: (s) => s === 'input[type=radio]', name: q1Id, value: '1' }
  });
  b1.markReviewEl.onclick();
  b1.formEl.dispatchEvent({
    type: 'change',
    target: { matches: (s) => s === 'input[type=radio]', name: q2Id, value: '3' }
  });

  const savedAfterAns = JSON.parse(sharedStorage.getItem('venu.activeMockTest.userA'));
  assert.equal(savedAfterAns.answers[q1Id], 1);
  assert.equal(savedAfterAns.answers[q2Id], 3);
  assert.equal(savedAfterAns.marked[q1Id], true);
  assert.equal(savedAfterAns.currentQuestion, 1);

  // Boot 2: Simulate page refresh for User A on #mock-maths-sets
  const b2 = bootMockEngine({ hash: '#mock-maths-sets', user: { uid: 'userA', isAnonymous: false } });
  await new Promise(r => setTimeout(r, 20));

  const savedAfterRefresh = JSON.parse(sharedStorage.getItem('venu.activeMockTest.userA'));
  assert.equal(savedAfterRefresh.attemptId, originalAttemptId, 'attemptId must survive refresh');
  assert.equal(savedAfterRefresh.answers[q1Id], 1, 'Q1 answer must survive refresh');
  assert.equal(savedAfterRefresh.answers[q2Id], 3, 'Q2 answer must survive refresh');
  assert.equal(savedAfterRefresh.marked[q1Id], true, 'Marked flag must survive refresh');
  assert.equal(savedAfterRefresh.currentQuestion, 1, 'Current question index must survive refresh');

  // Submit test in Boot 2
  b2.formEl.dispatchEvent({ type: 'submit' });
  await new Promise(r => setTimeout(r, 20));

  assert.equal(b2.recordedCalls.length, 1, 'recordAttempt should be called once on submit');
  assert.equal(b2.recordedCalls[0].kind, 'mockTest');
  assert.equal(b2.recordedCalls[0].payload.attemptId, originalAttemptId);
  assert.equal(b2.recordedCalls[0].payload.submitted, true);
  assert.equal(b2.recordedCalls[0].payload.uid, 'userA');
  // Score check: q1Id (1) or q2Id (3) depend on shuffled order, verify score equals correct*4 - wrong
  const p = b2.recordedCalls[0].payload;
  assert.equal(p.score, p.correct * 4 - p.wrong);
  assert.equal(p.attempted, 2);

  // Duplicate submission guards: repeat submit, filter click, language change
  b2.formEl.dispatchEvent({ type: 'submit' });
  b2.rfBtns[1].onclick();
  b2.sandbox.dispatchWindowEvent('venu:languagechange');
  await new Promise(r => setTimeout(r, 20));

  assert.equal(b2.recordedCalls.length, 1, 'Duplicate submit/filter/langchange must NOT create duplicate recordAttempt');
  const attemptsA = JSON.parse(sharedStorage.getItem('venu.testAttempts.userA'));
  assert.equal(attemptsA.length, 1, 'Local attempts list must have exactly 1 entry');

  // Boot 3: User B must NOT see User A's active test or attempts
  const b3 = bootMockEngine({ hash: '#mock', user: { uid: 'userB', isAnonymous: false } });
  await new Promise(r => setTimeout(r, 20));
  assert.equal(sharedStorage.getItem('venu.activeMockTest.userB'), null);
  assert.equal(sharedStorage.getItem('venu.testAttempts.userB'), null);
  assert.equal(b3.appEl.innerHTML.includes('Resume Test'), false, 'User B must not see User A resume banner');

  // Boot 4: PYQ Simulated Paper persistence (#pyq-inst-main-2026-1)
  const b4 = bootMockEngine({ hash: '#pyq-inst-main-2026-1', user: { uid: 'userB', isAnonymous: false } });
  await new Promise(r => setTimeout(r, 20));
  const beginBtn = b4.sandbox.document.getElementById('vj-begin-pyq');
  beginBtn.onclick();
  await new Promise(r => setTimeout(r, 20));
  b4.formEl.dispatchEvent({ type: 'submit' });
  await new Promise(r => setTimeout(r, 20));
  assert.equal(b4.recordedCalls.length, 1);
  assert.equal(b4.recordedCalls[0].kind, 'pyq');
  assert.equal(b4.recordedCalls[0].payload.uid, 'userB');

  console.log('PASS: mock-test-engine.js full persistence, refresh restore, dedup & user isolation');
  })();
  await (async () => {
  // 3. Test src/features/books/navigation.js fallback classTest persistence
  const storage = makeStorage();
  const recorded = [];
  function makeNavCtx() {
    const appEl = makeEl('div', { id: 'app' });
    const pagerEl = makeEl('div', { id: 'pager' });
    const listeners = {};
    appEl.addEventListener = (t, fn) => { (listeners[t] = listeners[t] || []).push(fn); };
    appEl.dispatch = (t, evt) => { (listeners[t] || []).forEach(fn => fn(evt)); };
    const ctx = {
      console, Promise, Object, Array, JSON, Math, Number, String, Date, RegExp, Error,
      setTimeout, clearTimeout,
      location: { hash: '#t11-maths-sets-relations' },
      scrollTo() {},
      scrollY: 0,
      matchMedia: () => ({ matches: false }),
      VENU_FIREBASE: { auth: { currentUser: { uid: 'userC', isAnonymous: false } } },
      VENU_DATA: {
        recordAttempt(kind, payload) {
          recorded.push({ kind, payload });
          return Promise.resolve({ savedLocally: true, firestore: true });
        }
      },
      VenuJEEQuestionBank: {},
      VenuJEEAnswerKeys: {
        c1: { correctOption: 0, explanation: { en: 'Exp1', hi: 'व्या1' } }
      },
      VenuJEEMockTestGenerator: {
        generateTest: () => [{
          id: 'c1', difficulty: 'Moderate',
          question: { en: 'Class Q1', hi: 'कक्षा प्र1' },
          options: [{ en: 'A', hi: 'अ' }, { en: 'B', hi: 'ब' }]
        }]
      },
      VENU_BOOK_MODEL: () => ({ BOOKS: [], classChapters: () => [], book: () => ({}), pHref: () => '', numHref: () => '' }),
      VENU_PAGE_RENDERER: () => ({ setLanguage() {} }),
      VENU_CLASS_VIEW: () => {},
      VENU_HOME_VIEW: () => {},
      VENU_RUNTIME: {
        B: (en, hi) => ({ en, hi }),
        S: {}, F: {}, R: {}, SP: {}, SUBJ: {}, CH: [], D3: {}, D3ATT: {}, DG: {},
        LS: {
          get: (k) => storage.getItem(k),
          set: (k, v) => storage.setItem(k, v)
        },
        diagram2D: () => '',
        U: { homeWord: { en: 'Home', hi: 'होम' }, marked: { en: 'Done', hi: 'पूर्ण' }, mark: { en: 'Mark', hi: 'चिह्न' } },
        reduce: false,
        esc: (s) => String(s),
        t: (o) => o && o.en ? o.en : String(o || ''),
        lang: 'en'
      }
    };
    ctx.appEl = appEl;
    ctx.window = ctx;
    ctx.addEventListener = () => {};
    ctx.document = {
      documentElement: { lang: 'en' },
      body: { removeAttribute() {} },
      getElementById: (id) => (id === 'app' ? appEl : id === 'pager' ? pagerEl : null),
      querySelectorAll: () => [],
      addEventListener() {}
    };
    return ctx;
  }

  const navCode = fs.readFileSync(path.join(ROOT, 'src/features/books/navigation.js'), 'utf8');
  const n1 = makeNavCtx();
  vm.runInNewContext(navCode, n1, { filename: 'navigation.js' });

  // Answer c1
  n1.appEl.dispatch('change', {
    target: { closest: (s) => s === '[data-vj-answer]' ? { name: 'c1', value: '0' } : null }
  });
  const clsSaved = JSON.parse(storage.getItem('venu.activeClassTest.userC'));
  assert.equal(clsSaved.answers.c1, 0);

  // Refresh navigation.js and submit twice
  const n2 = makeNavCtx();
  vm.runInNewContext(navCode, n2, { filename: 'navigation.js' });
  n2.appEl.dispatch('click', {
    target: { closest: (s) => s === '[data-vj-submit]' ? {} : null }
  });
  n2.appEl.dispatch('click', {
    target: { closest: (s) => s === '[data-vj-submit]' ? {} : null }
  });

  assert.equal(recorded.length, 1, 'classTest recordAttempt must be called exactly once');
  assert.equal(recorded[0].kind, 'classTest');
  assert.equal(recorded[0].payload.score, 4);
  assert.equal(recorded[0].payload.submitted, true);
  console.log('PASS: navigation.js classTest persistence & duplicate submission guard');
  })();
}
main().catch(err => {
  console.error(err);
  process.exit(1);
});
