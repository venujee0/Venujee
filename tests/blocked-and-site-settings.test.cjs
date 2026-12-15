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
    removeItem(k) { m.delete(String(k)); },
    clear() { m.clear(); }
  };
}

function makeEl(tag, opts = {}) {
  const listeners = {};
  const attrs = Object.assign({}, opts.attrs || {});
  const el = {
    tagName: String(tag || 'DIV').toUpperCase(),
    id: opts.id || '',
    type: opts.type || 'text',
    value: opts.value || '',
    checked: !!opts.checked,
    disabled: false,
    hidden: false,
    textContent: '',
    _innerHTML: '',
    style: {},
    setAttribute(k, v) { attrs[k] = String(v); },
    getAttribute(k) { return Object.prototype.hasOwnProperty.call(attrs, k) ? attrs[k] : null; },
    addEventListener(t, fn) { (listeners[t] = listeners[t] || []).push(fn); },
    querySelector() { return null; },
    querySelectorAll() { return []; },
    insertBefore() {},
    remove() {},
    set onclick(fn) { listeners.click = [fn]; },
    get onclick() { return (listeners.click || [])[0] || null; },
    set onchange(fn) { listeners.change = [fn]; },
    get onchange() { return (listeners.change || [])[0] || null; },
    click() { if (listeners.click) listeners.click.forEach(fn => fn({ preventDefault() {} })); },
    triggerChange() { if (listeners.change) listeners.change.forEach(fn => fn({ target: el })); }
  };
  Object.defineProperty(el, 'innerHTML', {
    configurable: true,
    get() { return el._innerHTML; },
    set(v) { el._innerHTML = String(v || ''); }
  });
  return el;
}

async function main() {
  const authCode = fs.readFileSync(path.join(ROOT, 'src/features/auth/auth.js'), 'utf8');
  const admCode = fs.readFileSync(path.join(ROOT, 'src/features/admin/advanced-admin-center.js'), 'utf8');
  const rules = fs.readFileSync(path.join(ROOT, 'firestore.rules'), 'utf8');

  // 1. firestore.rules verification
  assert.ok(rules.includes("match /settings/{docId}"), 'settings rule must exist');
  assert.ok(rules.includes("allow read: if docId != 'ai' || isAdmin();"), 'settings/ai must remain admin-only');
  assert.ok(rules.includes("allow write: if isAdmin();"), 'settings write must be admin-only');
  assert.ok(!rules.includes("allow write: if true"), 'no public write access allowed');
  console.log('PASS: firestore.rules settings & blocked-field security checks');

  // Shared Firestore mock state
  const firestoreStore = {
    admins: { admin1: { role: 'admin' } },
    users: {
      blockedUser1: { name: 'Blocked Student', class: 11, confirmed: true, blocked: true },
      blockedGuest1: { name: 'Blocked Guest', class: 11, confirmed: true, blocked: true },
      validUser1: { name: 'Riya Sharma', class: 12, confirmed: true, blocked: false }
    },
    settings: {}
  };

  function makeAuthSandbox(opts = {}) {
    let signOutCount = 0;
    let startSessionCount = 0;
    let currentUser = opts.currentUser || null;
    const local = opts.localStorage || makeStorage();
    const session = opts.sessionStorage || makeStorage();
    const byId = {
      app: makeEl('div', { id: 'app' }),
      pager: makeEl('div', { id: 'pager' }),
      'venu-help-open': makeEl('button', { id: 'venu-help-open' }),
      'venu-auth-message': makeEl('p', { id: 'venu-auth-message' }),
      'venu-login-form': makeEl('form', { id: 'venu-login-form' }),
      'venu-signup-open': makeEl('button'),
      'venu-forgot': makeEl('button'),
      'venu-google': makeEl('button'),
      'venu-guest': makeEl('button'),
      'venu-email': makeEl('input'),
      'venu-password': makeEl('input'),
      'venu-retry': makeEl('button')
    };

    function docHandle(col, id) {
      return {
        get() {
          if (opts.failSiteGet && col === 'settings' && id === 'site') {
            return Promise.reject(new Error('firestore/unavailable'));
          }
          if (opts.failUserGet && col === 'users') {
            return Promise.reject(new Error('firestore/unavailable'));
          }
          const d = firestoreStore[col] && firestoreStore[col][id];
          return Promise.resolve({ exists: !!d, data: () => (d ? Object.assign({}, d) : undefined) });
        },
        set(data, setOpts) {
          firestoreStore[col] = firestoreStore[col] || {};
          firestoreStore[col][id] = setOpts && setOpts.merge ? Object.assign({}, firestoreStore[col][id] || {}, data) : data;
          return Promise.resolve();
        },
        collection() {
          return {
            orderBy() { return this; },
            limit() { return this; },
            get() { return Promise.resolve({ empty: true, docs: [], size: 0 }); },
            where() { return this; }
          };
        }
      };
    }

    const sandbox = {
      console, Promise, Object, Array, Number, String, Boolean, JSON, Math, Date, RegExp, Error,
      setTimeout, clearTimeout,
      localStorage: local,
      sessionStorage: session,
      location: { hash: opts.hash || '#login' },
      Event: function (t) { this.type = t; },
      VENU_LANGUAGE: 'en',
      VENU_DATA: {
        startSession() { startSessionCount++; return Promise.resolve('sess1'); },
        endSession() { return Promise.resolve(); },
        recordEvent() { return Promise.resolve(); }
      },
      VENU_AUTH_PROVIDERS: { method: (u) => (u && u.isAnonymous ? 'guest' : 'email') },
      firebase: { firestore: { FieldValue: { serverTimestamp: () => 'TS' }, Timestamp: { fromDate: (dt) => dt } } },
      VENU_FIREBASE: {
        ready: true,
        auth: {
          get currentUser() { return currentUser; },
          onAuthStateChanged() {},
          signOut() { signOutCount++; currentUser = null; return Promise.resolve(); }
        },
        db: {
          collectionGroup() {
            return {
              where() { return this; },
              limit() { return this; },
              get() { return Promise.resolve({ empty: true, docs: [], size: 0 }); }
            };
          },
          collection(col) {
            return {
              doc: (id) => docHandle(col, id),
              orderBy() { return this; },
              limit() { return this; },
              get() { return Promise.resolve({ empty: true, docs: [], size: 0 }); },
              where() { return this; }
            };
          }
        }
      }
    };
    sandbox.window = sandbox;
    sandbox.addEventListener = () => {};
    sandbox.dispatchEvent = () => {};
    sandbox.document = {
      getElementById: (id) => byId[id] || (byId[id] = makeEl('div', { id })),
      querySelector: (sel) => (sel === '.topr' || sel === '.top .in' || sel === '.top .brand' ? makeEl('div') : null),
      querySelectorAll: () => [],
      createElement: (tag) => makeEl(tag),
      addEventListener() {}
    };

    vm.runInNewContext(authCode, sandbox, { filename: 'auth.js' });
    return {
      sandbox,
      getSignOutCount: () => signOutCount,
      getStartSessionCount: () => startSessionCount,
      setCurrentUser: (u) => { currentUser = u; }
    };
  }

  // 2. Mandatory VM regression test: enter({ uid }) with { blocked: true } profile -> signs out & denies app access
  const sBlocked = makeAuthSandbox({ currentUser: { uid: 'blockedUser1', isAnonymous: false } });
  const allowedBlocked = await sBlocked.sandbox.VENU_AUTH.enter({ uid: 'blockedUser1', isAnonymous: false });
  await new Promise(r => setTimeout(r, 20));
  assert.equal(allowedBlocked, false, 'Blocked user must NOT be granted app access');
  assert.equal(sBlocked.getSignOutCount(), 1, 'Blocked user must be signed out immediately');
  assert.equal(sBlocked.getStartSessionCount(), 0, 'Blocked user must NOT start a session');
  assert.equal(sBlocked.sandbox.VENU_AUTH_LOCKED, true, 'App must stay locked for blocked user');
  assert.equal(sBlocked.sandbox.VENU_PROFILE, null, 'VENU_PROFILE must be cleared for blocked user');
  assert.match(sBlocked.sandbox.location.hash, /^#?login$/, 'Blocked user must be kept on #login');

  // Blocked guest user
  const sBlockedGuest = makeAuthSandbox({ currentUser: { uid: 'blockedGuest1', isAnonymous: true } });
  const allowedBlockedGuest = await sBlockedGuest.sandbox.VENU_AUTH.enter({ uid: 'blockedGuest1', isAnonymous: true });
  await new Promise(r => setTimeout(r, 20));
  assert.equal(allowedBlockedGuest, false);
  assert.equal(sBlockedGuest.getSignOutCount(), 1);
  assert.equal(sBlockedGuest.getStartSessionCount(), 0);

  // Unblocked registered user
  const sValid = makeAuthSandbox({ currentUser: { uid: 'validUser1', isAnonymous: false } });
  const allowedValid = await sValid.sandbox.VENU_AUTH.enter({ uid: 'validUser1', isAnonymous: false });
  await new Promise(r => setTimeout(r, 20));
  assert.equal(allowedValid, true, 'Unblocked registered user must be allowed');
  assert.equal(sValid.getSignOutCount(), 0);
  assert.equal(sValid.getStartSessionCount(), 1);
  assert.equal(sValid.sandbox.VENU_AUTH_LOCKED, false);
  assert.match(sValid.sandbox.location.hash, /^#?home$/);
  console.log('PASS: Blocked & unblocked user enter(u) verification');

  // 3. Admin Site Settings persistence in advanced-admin-center.js + cross-session reload
  function runAdminCenter(opts = {}) {
    const local = opts.localStorage || makeStorage();
    const navBtns = [];
    const checkboxes = {};
    const statusEl = makeEl('p', { id: 'vj-site-status' });
    const navEl = makeEl('aside', { id: 'vj-adm-nav' });
    const mainEl = makeEl('main', { id: 'vj-adm-main' });
    navEl.querySelectorAll = () => navBtns;
    mainEl.querySelectorAll = (sel) => (sel === '[data-feat]' ? Object.values(checkboxes) : []);
    mainEl.querySelector = (sel) => (sel === '#vj-site-status' ? statusEl : null);

    Object.defineProperty(navEl, 'innerHTML', {
      set(v) {
        navBtns.length = 0;
        const re = /data-mod="([^"]+)"/g;
        let m;
        while ((m = re.exec(v))) {
          navBtns.push(makeEl('button', { attrs: { 'data-mod': m[1] } }));
        }
      }
    });
    Object.defineProperty(mainEl, 'innerHTML', {
      set(v) {
        for (const k of Object.keys(checkboxes)) delete checkboxes[k];
        const re = /data-feat="([^"]+)"\s*(checked)?/g;
        let m;
        while ((m = re.exec(v))) {
          checkboxes[m[1]] = makeEl('input', { type: 'checkbox', checked: !!m[2], attrs: { 'data-feat': m[1] } });
        }
      }
    });

    const container = makeEl('div');
    container.querySelector = (sel) => (sel === '#vj-adm-nav' ? navEl : sel === '#vj-adm-main' ? mainEl : null);

    const db = {
      collection(col) {
        return {
          doc(id) {
            return {
              get() {
                if (opts.failGet) return Promise.reject(new Error('offline'));
                const d = firestoreStore[col] && firestoreStore[col][id];
                return Promise.resolve({ exists: !!d, data: () => (d ? Object.assign({}, d) : undefined) });
              },
              set(data, setOpts) {
                if (opts.failSet) return Promise.reject(new Error('permission-denied'));
                firestoreStore[col] = firestoreStore[col] || {};
                firestoreStore[col][id] = setOpts && setOpts.merge ? Object.assign({}, firestoreStore[col][id] || {}, data) : data;
                return Promise.resolve();
              }
            };
          }
        };
      }
    };

    const sandbox = {
      console, Promise, Object, Array, JSON, Date, Math, parseInt,
      localStorage: local,
      navigator: { onLine: true },
      performance: {},
      firebase: { firestore: { FieldValue: { serverTimestamp: () => 'TS' } } },
      VENU_ADMIN_LIVE: {}
    };
    sandbox.window = sandbox;

    vm.runInNewContext(admCode, sandbox, { filename: 'advanced-admin-center.js' });
    sandbox.VENU_ADMIN_CENTER.render(container, { db, adminEmail: 'admin@venujee.in' });
    return { sandbox, navBtns, checkboxes, statusEl };
  }

  // Admin toggles Maintenance Mode ON -> persisted to Firestore settings/site
  const adm1 = runAdminCenter();
  await new Promise(r => setTimeout(r, 20));
  const controlBtn = adm1.navBtns.find(b => b.getAttribute('data-mod') === 'control');
  controlBtn.click();
  adm1.checkboxes.maintenance.checked = true;
  adm1.checkboxes.maintenance.triggerChange();
  await new Promise(r => setTimeout(r, 20));

  assert.equal(firestoreStore.settings.site.maintenance, true, 'settings/site.maintenance must be persisted to Firestore');
  assert.ok(adm1.statusEl.textContent.includes('Saved to Firestore'));

  // Fresh browser session (empty localStorage) -> must load maintenance: true from Firestore settings/site
  const adm2 = runAdminCenter({ localStorage: makeStorage() });
  await new Promise(r => setTimeout(r, 20));
  assert.equal(adm2.sandbox.VENU_SITE_SETTINGS.maintenance, true, 'Fresh session must load persisted maintenance=true from Firestore');

  // Non-admin user blocked when maintenance === true, while Admin still gets dashboard!
  const sMaintUser = makeAuthSandbox({ currentUser: { uid: 'validUser1', isAnonymous: false } });
  const allowedMaintUser = await sMaintUser.sandbox.VENU_AUTH.enter({ uid: 'validUser1', isAnonymous: false });
  await new Promise(r => setTimeout(r, 20));
  assert.equal(allowedMaintUser, false, 'Normal user must be signed out during maintenance');
  assert.equal(sMaintUser.getSignOutCount(), 1);

  const sMaintAdmin = makeAuthSandbox({ currentUser: { uid: 'admin1', isAnonymous: false } });
  const allowedMaintAdmin = await sMaintAdmin.sandbox.VENU_AUTH.enter({ uid: 'admin1', isAnonymous: false });
  await new Promise(r => setTimeout(r, 20));
  assert.equal(allowedMaintAdmin, true, 'Admin must still access dashboard during maintenance');

  // Guest blocked when guestMode === false
  firestoreStore.settings.site.maintenance = false;
  firestoreStore.settings.site.features.guestMode = false;
  const sGuestOff = makeAuthSandbox({ currentUser: { uid: 'g99', isAnonymous: true } });
  const allowedGuestOff = await sGuestOff.sandbox.VENU_AUTH.enter({ uid: 'g99', isAnonymous: true });
  await new Promise(r => setTimeout(r, 20));
  assert.equal(allowedGuestOff, false, 'Guest must be blocked when guestMode is false');
  assert.equal(sGuestOff.getSignOutCount(), 1);

  // 4. Firestore unavailable -> fail-closed (never falsely authenticate or mark enabled)
  const sFailSite = makeAuthSandbox({ currentUser: { uid: 'validUser1', isAnonymous: false }, failSiteGet: true });
  await assert.rejects(() => sFailSite.sandbox.VENU_AUTH.enter({ uid: 'validUser1', isAnonymous: false }), /unavailable/);
  assert.equal(sFailSite.getStartSessionCount(), 0, 'Must not start session when Firestore is unavailable');

  const sFailUser = makeAuthSandbox({ currentUser: { uid: 'blockedUser1', isAnonymous: false }, failUserGet: true });
  await assert.rejects(() => sFailUser.sandbox.VENU_AUTH.enter({ uid: 'blockedUser1', isAnonymous: false }), /unavailable/);
  assert.equal(sFailUser.getStartSessionCount(), 0);

  // Admin toggle failure reverts checkbox & state
  const admFail = runAdminCenter({ failSet: true });
  await new Promise(r => setTimeout(r, 20));
  admFail.navBtns.find(b => b.getAttribute('data-mod') === 'control').click();
  admFail.checkboxes.maintenance.checked = true;
  admFail.checkboxes.maintenance.triggerChange();
  await new Promise(r => setTimeout(r, 20));
  assert.equal(admFail.checkboxes.maintenance.checked, false, 'Failed Firestore save must revert checkbox');
  assert.ok(admFail.statusEl.textContent.includes('Save failed'));

  console.log('PASS: Admin settings/site Firestore persistence, maintenance/guestMode enforcement & fail-closed checks');
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
