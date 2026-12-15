'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.resolve(__dirname, '..');

function makeStorage() {
  const m = new Map();
  return {
    getItem(k) { return m.has(k) ? m.get(k) : null; },
    setItem(k, v) { m.set(String(k), String(v)); },
    removeItem(k) { m.delete(String(k)); }
  };
}

function makeEl(tag, opts = {}) {
  const attrs = Object.assign({}, opts.attrs || {});
  const classes = new Set(opts.classes || []);
  const listeners = {};
  const el = {
    tagName: String(tag || 'DIV').toUpperCase(),
    id: opts.id || '',
    disabled: false,
    value: '',
    textContent: opts.textContent || '',
    _innerHTML: '',
    classList: {
      toggle(c, f) { if (f === undefined ? !classes.has(c) : f) classes.add(c); else classes.delete(c); },
      contains(c) { return classes.has(c); }
    },
    setAttribute(k, v) { attrs[k] = String(v); },
    getAttribute(k) { return Object.prototype.hasOwnProperty.call(attrs, k) ? attrs[k] : null; },
    addEventListener(t, fn) { (listeners[t] = listeners[t] || []).push(fn); },
    dispatch(t, evt = {}) {
      evt.target = evt.target || el;
      evt.preventDefault = evt.preventDefault || (() => {});
      (listeners[t] || []).forEach(fn => fn(evt));
    },
    querySelector(sel) {
      if (sel === '.vj-like-cnt') return el._cntEl || null;
      if (sel === 'button[type=submit]') return makeEl('button');
      return null;
    },
    closest() { return null; },
    set onclick(fn) { listeners.click = [fn]; },
    get onclick() { return (listeners.click || [])[0] || null; },
    click() { el.dispatch('click'); }
  };
  Object.defineProperty(el, 'innerHTML', {
    get() { return el._innerHTML; },
    set(v) {
      el._innerHTML = String(v || '');
      const m = /<span class="vj-like-cnt">(\d+)<\/span>/.exec(el._innerHTML);
      if (m) el._cntEl = makeEl('span', { textContent: m[1] });
    }
  });
  return el;
}

async function main() {
  // 1. Static checks on index.html, home.js, auth.js, firestore.rules
  const indexHtml = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const homeJs = fs.readFileSync(path.join(ROOT, 'src/features/home/home.js'), 'utf8');
  const authJs = fs.readFileSync(path.join(ROOT, 'src/features/auth/auth.js'), 'utf8');
  const rules = fs.readFileSync(path.join(ROOT, 'firestore.rules'), 'utf8');

  assert.ok(indexHtml.includes('id="venu-help-open"'), 'index.html must define #venu-help-open');
  assert.ok(!homeJs.includes('venu-help-btn'), 'home.js must NOT reference non-existent #venu-help-btn');
  assert.ok(homeJs.includes('venu-help-open'), 'home.js must reference #venu-help-open');
  assert.ok(authJs.includes("if(curH==='help'){helpView();return;}"), 'auth.js hashchange must route #help for signed-in users');

  // firestore.rules checks
  assert.ok(!rules.includes("allow update: if isAdmin() || (signedIn() && request.resource.data.diff(resource.data).affectedKeys().hasOnly(['likes']));"), 'Misplaced activity likes rule must be removed');
  assert.ok(rules.includes("affectedKeys().hasOnly(['likes', 'likedBy'])"), 'feedback update rule must restrict affectedKeys to likes and likedBy');
  assert.ok(rules.includes('signedIn() && !isGuest()'), 'feedback update must exclude guests');
  assert.ok(rules.includes('request.resource.data.likedBy.diff(resource.data.get(\'likedBy\', {})).affectedKeys().hasOnly([request.auth.uid])'), 'feedback update must restrict likedBy mutation to caller uid');
  console.log('PASS: Static & firestore.rules security checks');

  // 2. Runtime test of home.js footer help selector & feedback likes
  const storage = makeStorage();
  let currentUser = { uid: 'guest_1', isAnonymous: true };
  let snapshotCb = null;
  let txCount = 0;
  let rejectNextTx = false;
  const docs = {
    fb1: { name: 'Aarav', class: 11, message: 'Great notes!', likes: 2, likedBy: { otherUser: true } }
  };

  function runHome(lang = 'en', withHelpBtn = true) {
    let helpClicks = 0;
    const footHelp = makeEl('a', { id: 'vj-foot-help' });
    const footPrivacy = makeEl('a', { id: 'vj-foot-privacy' });
    const footTerms = makeEl('a', { id: 'vj-foot-terms' });
    const listEl = makeEl('div', { id: 'venu-public-comments' });
    const formEl = makeEl('form', { id: 'venu-public-feedback' });
    const statusEl = makeEl('p', { id: 'venu-feedback-status' });
    const helpOpenBtn = makeEl('button', { id: 'venu-help-open' });
    helpOpenBtn.onclick = () => { helpClicks++; };

    const appEl = makeEl('div', { id: 'app' });
    appEl.querySelector = (sel) => ({
      '#vj-foot-help': footHelp,
      '#vj-foot-privacy': footPrivacy,
      '#vj-foot-terms': footTerms,
      '#venu-public-comments': listEl,
      '#venu-public-feedback': formEl,
      '#venu-feedback-status': statusEl
    }[sel] || null);

    const sandbox = {
      console, Promise, Object, Array, Number, String, Math, JSON, parseInt,
      localStorage: storage,
      location: { hash: '#home' },
      VENU_FIREBASE: {
        auth: { get currentUser() { return currentUser; } },
        db: {
          collection(name) {
            assert.equal(name, 'feedback');
            return {
              orderBy() { return this; },
              limit() { return this; },
              onSnapshot(cb) { snapshotCb = cb; },
              doc(id) { return { _id: id }; }
            };
          },
          runTransaction(fn) {
            txCount++;
            if (rejectNextTx) return Promise.reject(new Error('permission-denied'));
            const tx = {
              get(ref) {
                const d = docs[ref._id];
                return Promise.resolve({ exists: !!d, data: () => d });
              },
              update(ref, patch) {
                docs[ref._id] = Object.assign({}, docs[ref._id], patch);
              }
            };
            return Promise.resolve(fn(tx));
          }
        }
      },
      firebase: { firestore: { FieldValue: { increment: n => n, serverTimestamp: () => 'TS' } } }
    };
    sandbox.window = sandbox;
    sandbox.document = {
      getElementById: (id) => (id === 'venu-help-open' && withHelpBtn ? helpOpenBtn : null)
    };

    vm.runInNewContext(homeJs, sandbox, { filename: 'home.js' });
    sandbox.VENU_HOME_VIEW({
      app: appEl,
      t: (o) => (typeof o === 'string' ? o : (o[lang] || o.en)),
      U: { heroP: { en: 'Hero', hi: 'हीरो' }, openBook: { en: 'Open', hi: 'खोलें' }, testWord: { en: 'Tests', hi: 'टेस्ट' } },
      coverHTML: () => '<div>cover</div>',
      brandHTML: () => 'Venu <i>JEE</i>'
    });

    return { sandbox, appEl, footHelp, footPrivacy, footTerms, listEl, statusEl, getHelpClicks: () => helpClicks };
  }

  // Test footer links fallback when #venu-help-open is absent
  const hFallback = runHome('hi', false);
  hFallback.footHelp.click();
  assert.equal(hFallback.sandbox.location.hash, 'help', 'Fallback must set location.hash = help');

  // Test footer links with #venu-help-open present (EN)
  const h1 = runHome('en', true);
  h1.footHelp.click();
  h1.footPrivacy.click();
  h1.footTerms.click();
  assert.equal(h1.getHelpClicks(), 3, 'All 3 footer links must trigger #venu-help-open');

  // Trigger snapshot as guest
  snapshotCb({ empty: false, docs: [{ id: 'fb1', data: () => docs.fb1 }] });
  assert.ok(h1.listEl.innerHTML.includes('aria-pressed="false"'), 'Guest must see unliked state');
  assert.ok(h1.listEl.innerHTML.includes('<span class="vj-like-cnt">2</span>'));

  // Guest clicking like must be blocked cleanly
  const guestBtn = makeEl('button', { attrs: { 'data-like-id': 'fb1', 'aria-pressed': 'false' } });
  guestBtn._cntEl = makeEl('span', { textContent: '2' });
  h1.listEl.dispatch('click', { target: { closest: (s) => s === '.vj-like-btn' ? guestBtn : null } });
  assert.equal(txCount, 0, 'Guest must NOT trigger Firestore write');
  assert.ok(h1.statusEl.textContent.includes('registered-account'), 'Guest must see helpful notice');

  // Switch to registered user1
  currentUser = { uid: 'user1', isAnonymous: false };
  const h2 = runHome('en', true);
  snapshotCb({ empty: false, docs: [{ id: 'fb1', data: () => docs.fb1 }] });

  const regBtn = makeEl('button', { attrs: { 'data-like-id': 'fb1', 'aria-pressed': 'false' } });
  regBtn._cntEl = makeEl('span', { textContent: '2' });

  // Rapid double-click test
  h2.listEl.dispatch('click', { target: { closest: (s) => s === '.vj-like-btn' ? regBtn : null } });
  h2.listEl.dispatch('click', { target: { closest: (s) => s === '.vj-like-btn' ? regBtn : null } });
  await new Promise(r => setTimeout(r, 20));

  assert.equal(txCount, 1, 'Rapid repeated clicks must only fire 1 transaction');
  assert.equal(docs.fb1.likes, 3);
  assert.equal(docs.fb1.likedBy.user1, true);
  assert.equal(regBtn.getAttribute('aria-pressed'), 'true');
  assert.equal(storage.getItem('venu.like.user1.fb1'), '1');

  // Switch to user2 -> must NOT inherit user1's like
  currentUser = { uid: 'user2', isAnonymous: false };
  const h3 = runHome('hi', true);
  snapshotCb({ empty: false, docs: [{ id: 'fb1', data: () => docs.fb1 }] });
  assert.ok(h3.listEl.innerHTML.includes('aria-pressed="false"'), 'user2 must not inherit user1 like');

  // Switch back to user1 and test unlike
  currentUser = { uid: 'user1', isAnonymous: false };
  h2.listEl.dispatch('click', { target: { closest: (s) => s === '.vj-like-btn' ? regBtn : null } });
  await new Promise(r => setTimeout(r, 20));
  assert.equal(docs.fb1.likes, 2);
  assert.equal(docs.fb1.likedBy.user1, undefined);
  assert.equal(regBtn.getAttribute('aria-pressed'), 'false');
  assert.equal(storage.getItem('venu.like.user1.fb1'), '0');

  // Error rollback test
  rejectNextTx = true;
  h2.listEl.dispatch('click', { target: { closest: (s) => s === '.vj-like-btn' ? regBtn : null } });
  await new Promise(r => setTimeout(r, 20));
  assert.equal(regBtn.getAttribute('aria-pressed'), 'false', 'UI must revert on Firestore error');
  assert.equal(storage.getItem('venu.like.user1.fb1'), '0', 'localStorage must revert on error');
  assert.ok(h2.statusEl.textContent.includes('Could not update like'));

  console.log('PASS: Footer Help selector & Feedback Likes (guest/registered/dedup/isolation/rollback)');
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
