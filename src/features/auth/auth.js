/* VenuJEE authentication, Option 2 Advanced Student Profile, Bell Notifications & Admin Command Center. */
(function (w, d) {
  'use strict';
  if (w.__VENU_AUTH_INIT__) return;
  w.__VENU_AUTH_INIT__ = true;

  var api = w.VENU_CLOUDFLARE_API, data = w.VENU_DATA || {}, app = d.getElementById('app');
  var user = null, profile = null, role = 'guest', guest = false, busy = false, authScreen = 'login', pendingRoute = '';
  var GOOGLE_CLIENT_ID = '701737721682-t7ngc8s97r2tg60rvqhlq0oc40bhft16.apps.googleusercontent.com';
  var AVATARS = ['🎓', '🚀', '⚡', '🧠', '🔬', '📐', '🧪', '🏆', '🦉', '🦁', '🌟', '📘'];
  var TIERS = [
    { name: 'Starter', min: 0, icon: '🌱' },
    { name: 'Bronze', min: 100, icon: '🥉' },
    { name: 'Silver', min: 250, icon: '🥈' },
    { name: 'Gold', min: 500, icon: '🥇' },
    { name: 'Platinum', min: 1000, icon: '💎' },
    { name: 'Master', min: 2000, icon: '👑' }
  ];

  if (!api || !app) { console.error('Cloudflare sign-in could not start: API client or app mount missing.'); return; }

  function tr(en, hi) { return w.VENU_LANGUAGE === 'hi' ? hi : en; }
  function esc(v) { return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]); }); }
  function msg(id, value, bad) { var el = d.getElementById(id); if (el) { el.textContent = value; el.className = 'auth-message' + (bad ? ' is-error' : ''); } }
  function setScreen(name) { authScreen = name; w.VENU_AUTH_SCREEN = name; w.VENU_AUTH_LOCKED = ['login', 'signup', 'profile', 'confirmation', 'dashboard'].indexOf(name) >= 0; }

  function friendly(e) {
    var c = e && e.code || '', hi = w.VENU_LANGUAGE === 'hi';
    var m = {
      INVALID_CREDENTIALS: hi ? 'ईमेल या पासवर्ड सही नहीं है।' : 'The email or password is incorrect.',
      EMAIL_ALREADY_REGISTERED: hi ? 'इस ईमेल से खाता पहले से बना है।' : 'An account already exists with this email.',
      EMAIL_EXISTS: hi ? 'इस ईमेल से खाता पहले से बना है।' : 'An account already exists with this email.',
      ACCOUNT_BLOCKED: hi ? 'आपका खाता Admin द्वारा निलंबित कर दिया गया है।' : 'Your account has been suspended by an administrator.',
      INVALID_REGISTRATION: hi ? 'सही नाम, ईमेल और कम से कम 6 अक्षरों का पासवर्ड भरें।' : 'Enter a valid name and email, and a password of at least 6 characters.',
      RATE_LIMITED: hi ? 'बहुत बार प्रयास हुए हैं। थोड़ी देर बाद कोशिश करें।' : 'Too many attempts. Please try again later.',
      UNAUTHENTICATED: hi ? 'सेशन समाप्त हो गया। दोबारा लॉगिन करें।' : 'Your session expired. Please sign in again.',
      UNAUTHORIZED: hi ? 'सेशन समाप्त हो गया। दोबारा लॉगिन करें।' : 'Your session expired. Please sign in again.',
      FORBIDDEN: hi ? 'इस पेज के लिए Admin अनुमति चाहिए।' : 'Administrator access is required.'
    };
    return m[c] || (e && e.message) || (hi ? 'कृपया दोबारा कोशिश करें।' : 'Please try again.');
  }

  function userName() {
    return (profile && profile.name) || (user && (user.display_name || user.email)) || 'Student';
  }
  function currentAvatar() { return (profile && profile.avatar) || (user && user.avatar) || '🎓'; }
  function currentPhoto() { return (profile && profile.photoUrl) || (user && user.photo_url) || ''; }

  function tierForXp(xp) {
    var cur = TIERS[0], next = TIERS[1];
    for (var i = 0; i < TIERS.length; i++) {
      if (xp >= TIERS[i].min) { cur = TIERS[i]; next = TIERS[i + 1] || null; }
    }
    var pct = next ? Math.min(100, Math.round(((xp - cur.min) / (next.min - cur.min)) * 100)) : 100;
    return { cur: cur, next: next, pct: pct };
  }

  function renderHeader() {
    var chip = d.getElementById('venu-profile-open');
    if (chip) {
      var avEl = chip.querySelector('.venu-avatar');
      var imgEl = chip.querySelector('.venu-avatar-img');
      var txtEl = chip.querySelector('.venu-name-txt');
      var ph = (user || guest) ? currentPhoto() : '';
      if (ph) {
        if (avEl) avEl.style.display = 'none';
        if (!imgEl) {
          imgEl = d.createElement('img');
          imgEl.className = 'venu-avatar-img';
          imgEl.alt = '';
          chip.insertBefore(imgEl, chip.firstChild);
        }
        imgEl.src = ph;
        imgEl.style.display = '';
      } else {
        if (imgEl) imgEl.style.display = 'none';
        if (avEl) {
          avEl.style.display = '';
          avEl.textContent = (user || guest) ? currentAvatar() : '☺';
        }
      }
      if (txtEl) txtEl.textContent = (user || guest) ? userName() : 'Profile';
      chip.onclick = function () {
        if (role === 'admin') { adminDashboard(); return; }
        if (user || guest) profileMenu();
        else { location.hash = 'login'; loginView(); }
      };
    }
    var bell = d.getElementById('venu-notif-open');
    if (bell) bell.onclick = openNotificationsModal;
    var help = d.getElementById('venu-help-open');
    if (help) help.onclick = helpView;
  }

  /* ===== Notifications & Top Banner ===== */
  function renderTopBanner(banner) {
    var old = d.getElementById('vj-top-banner');
    if (old) old.remove();
    if (!banner || !banner.active || !banner.text) return;
    try { if (sessionStorage.getItem('venu.bannerDismissed') === banner.text) return; } catch (_) {}
    var el = d.createElement('div');
    el.id = 'vj-top-banner';
    el.className = 'vj-top-banner';
    el.innerHTML = '<span>📢 ' + esc(banner.text) + '</span><button type="button" aria-label="Dismiss">✕</button>';
    el.querySelector('button').onclick = function () {
      try { sessionStorage.setItem('venu.bannerDismissed', banner.text); } catch (_) {}
      el.remove();
    };
    var header = d.querySelector('header.top');
    if (header && header.parentNode) header.parentNode.insertBefore(el, header.nextSibling);
  }

  function updateBellBadge(notifs) {
    var badge = d.getElementById('venu-bell-badge');
    if (!badge) return;
    var seenId = '';
    try { seenId = localStorage.getItem('venu.lastSeenNotif') || ''; } catch (_) {}
    var unread = 0;
    for (var i = 0; i < (notifs || []).length; i++) {
      if (notifs[i].id === seenId) break;
      unread++;
    }
    if (unread > 0) { badge.textContent = unread > 9 ? '9+' : String(unread); badge.hidden = false; }
    else { badge.hidden = true; }
  }

  function fetchNotifications(silent) {
    return api.getNotifications().then(function (r) {
      var list = r.notifications || [];
      updateBellBadge(list);
      renderTopBanner(r.banner);
      return list;
    }).catch(function () { if (!silent) return []; return []; });
  }

  function openNotificationsModal() {
    var old = d.getElementById('vj-notif-backdrop');
    if (old) old.remove();
    var bd = d.createElement('div');
    bd.id = 'vj-notif-backdrop';
    bd.className = 'vj-notif-backdrop';
    bd.innerHTML = '<div class="vj-notif-modal"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px"><h2 style="margin:0;font-size:18px">🔔 ' + tr('Notifications', 'सूचनाएँ') + '</h2><button type="button" class="btn-xs" id="vj-notif-close">✕</button></div><div id="vj-notif-list"><p style="color:#64748b">' + tr('Loading…', 'लोड हो रहा है…') + '</p></div></div>';
    d.body.appendChild(bd);
    d.getElementById('vj-notif-close').onclick = function () { bd.remove(); };
    bd.onclick = function (e) { if (e.target === bd) bd.remove(); };
    fetchNotifications(false).then(function (list) {
      var host = d.getElementById('vj-notif-list');
      if (!host) return;
      if (list.length) {
        try { localStorage.setItem('venu.lastSeenNotif', list[0].id); } catch (_) {}
        updateBellBadge([]);
      }
      host.innerHTML = list.length
        ? list.map(function (n) {
            return '<div class="vj-notif-item"><strong>' + esc(n.title || 'Notice') + '</strong><p style="margin:4px 0;font-size:13.5px">' + esc(n.body) + '</p><small style="color:#64748b">' + esc((n.created_at || '').slice(0, 16).replace('T', ' ')) + '</small></div>';
          }).join('')
        : '<p style="color:#64748b">' + tr('No notifications yet.', 'अभी कोई सूचना नहीं है।') + '</p>';
    });
  }

  /* ===== Doubt Bookmarking (Local + Cloudflare Sync) ===== */
  function readLocalDoubts() {
    try { return JSON.parse(localStorage.getItem('venu.doubts.' + (user ? user.id : 'guest')) || '[]'); } catch (_) { return []; }
  }
  function writeLocalDoubts(arr) {
    try { localStorage.setItem('venu.doubts.' + (user ? user.id : 'guest'), JSON.stringify(arr.slice(0, 100))); } catch (_) {}
  }

  d.addEventListener('click', function (e) {
    var btn = e.target && e.target.closest ? e.target.closest('.vj-doubt-btn') : null;
    if (!btn) return;
    var route = btn.getAttribute('data-doubt-route') || (location.hash || '').replace(/^#/, '');
    var title = btn.getAttribute('data-doubt-title') || 'Book Page';
    var subj = btn.getAttribute('data-doubt-subj') || '';
    var list = readLocalDoubts();
    var idx = list.findIndex(function (x) { return x.route === route; });
    if (idx >= 0) {
      var removed = list.splice(idx, 1)[0];
      writeLocalDoubts(list);
      btn.classList.remove('is-marked');
      btn.textContent = '🔖 Doubt';
      if (user && removed && removed.id) api.deleteDoubt(removed.id).catch(function () {});
    } else {
      var item = { id: 'loc-' + Date.now(), route: route, title: title, subject: subj, created_at: new Date().toISOString() };
      list.unshift(item);
      writeLocalDoubts(list);
      btn.classList.add('is-marked');
      btn.textContent = '🔖 Marked ✓';
      if (user) {
        api.addDoubt({ route: route, title: title, subject: subj }).then(function (r) {
          if (r && r.id) { item.id = r.id; writeLocalDoubts(list); }
        }).catch(function () {});
      }
    }
  });

  var syncingDoubts = false;
  function syncDoubtButtonsInDom() {
    if (syncingDoubts) return;
    var btns = d.querySelectorAll('.vj-doubt-btn');
    if (!btns.length) return;
    syncingDoubts = true;
    try {
      var list = readLocalDoubts();
      var map = {};
      list.forEach(function (x) { map[x.route] = true; });
      btns.forEach(function (b) {
        var rt = b.getAttribute('data-doubt-route');
        var wantMarked = !!map[rt];
        var wantText = wantMarked ? '🔖 Marked ✓' : '🔖 Doubt';
        if (b.classList.contains('is-marked') !== wantMarked) b.classList.toggle('is-marked', wantMarked);
        if (b.textContent !== wantText) b.textContent = wantText;
      });
    } finally {
      syncingDoubts = false;
    }
  }
  w.addEventListener('hashchange', function () { setTimeout(syncDoubtButtonsInDom, 60); });
  w.addEventListener('venu:languagechange', function () { setTimeout(syncDoubtButtonsInDom, 60); });

  /* ===== Auth Views ===== */
  function vjBg() {
    return '<div class="vj-login-left"><div class="vj-atom-stage"><svg class="vj-atom-svg" viewBox="0 0 240 240" aria-hidden="true"><ellipse cx="120" cy="120" rx="92" ry="34" fill="none" stroke="#38bdf8" stroke-width="3"/><ellipse cx="120" cy="120" rx="92" ry="34" transform="rotate(60 120 120)" fill="none" stroke="#ec4899" stroke-width="3"/><ellipse cx="120" cy="120" rx="92" ry="34" transform="rotate(120 120 120)" fill="none" stroke="#f59e0b" stroke-width="3"/><circle cx="120" cy="120" r="14" fill="#38bdf8"/></svg></div><div class="vj-brand-big">Venu <i>JEE</i></div><p>STUDENT PORTAL ACCESS</p></div>';
  }

  function loginView(note) {
    setScreen('login'); renderHeader(); if (d.getElementById('pager')) d.getElementById('pager').hidden = true;
    app.innerHTML = '<section class="in auth-wrap"><div class="vj-login-split">' + vjBg() + '<div class="vj-login-right"><div class="vj-login-inner"><p class="auth-kicker">STUDENT PORTAL ACCESS</p><h1>' + tr('Welcome to Venu JEE!', 'Venu JEE में आपका स्वागत है!') + '</h1><p class="auth-lead">' + tr('Sign in with your Cloudflare-backed account or continue as a guest.', 'अपने खाते से लॉगिन करें या अतिथि के रूप में आगे बढ़ें।') + '</p><form id="venu-login-form" class="auth-form"><label>' + tr('Email address', 'ईमेल पता') + '</label><input id="venu-email" type="email" required maxlength="254" autocomplete="username"><label>' + tr('Password', 'पासवर्ड') + '</label><input id="venu-password" type="password" required maxlength="128" autocomplete="current-password"><button class="btn pri auth-submit" type="submit">' + tr('Sign in', 'लॉगिन करें') + '</button><p id="venu-auth-message" class="auth-message" role="status">' + esc(note || '') + '</p></form><div class="auth-links"><button type="button" id="venu-signup-open">' + tr('Create account', 'खाता बनाएँ') + '</button></div><div id="venu-google-btn" style="display:flex;justify-content:center;margin:12px 0 4px"></div><div class="auth-divider">OR</div><button class="btn auth-guest" type="button" id="venu-guest">' + tr('Continue as Guest', 'अतिथि के रूप में आगे बढ़ें') + '</button><p class="auth-foot">' + tr('Guest data stays on this device session and is not uploaded.', 'अतिथि डेटा केवल इस डिवाइस के मौजूदा सेशन में रहता है।') + '</p></div></div></div></section>';
    d.getElementById('venu-login-form').onsubmit = function (e) {
      e.preventDefault(); if (busy) return; busy = true;
      var b = this.querySelector('button[type=submit]'); b.disabled = true;
      api.login(d.getElementById('venu-email').value.trim(), d.getElementById('venu-password').value).then(function (r) { return enter(r.user); }).catch(function (e) { msg('venu-auth-message', friendly(e), true); }).finally(function () { busy = false; b.disabled = false; });
    };
    d.getElementById('venu-signup-open').onclick = signupView;
    (function mountGoogleBtn(tries) {
      var host = d.getElementById('venu-google-btn');
      if (!host) return;
      if (w.location && w.location.protocol !== 'https:') { host.style.display = 'none'; return; }
      if (w.google && w.google.accounts && w.google.accounts.id) {
        try {
          w.google.accounts.id.initialize({
            client_id: GOOGLE_CLIENT_ID,
            callback: function (resp) {
              if (!resp || !resp.credential || busy) return;
              busy = true;
              api.loginWithGoogle(resp.credential)
                .then(function (r) { return enter(r.user); })
                .catch(function (e) { msg('venu-auth-message', friendly(e), true); })
                .finally(function () { busy = false; });
            }
          });
          w.google.accounts.id.renderButton(host, { theme: 'outline', size: 'large', width: 300, text: 'continue_with' });
        } catch (_) {}
      } else if (tries > 0) {
        w.setTimeout(function () { mountGoogleBtn(tries - 1); }, 250);
      }
    })(24);
    d.getElementById('venu-guest').onclick = function () {
      try { sessionStorage.setItem('venu.guestMode', '1'); sessionStorage.removeItem('venu.guestProfile'); } catch (_) {}
      guest = true; user = null; profile = null; profileView(true);
    };
  }

  function signupView() {
    setScreen('signup');
    app.innerHTML = '<section class="in auth-wrap"><div class="auth-card"><p class="auth-kicker">VENU JEE · CLOUDFLARE ACCOUNT</p><h1>' + tr('Create your account', 'अपना खाता बनाएँ') + '</h1><form id="venu-signup-form" class="auth-form"><label>' + tr('Full name', 'पूरा नाम') + '</label><input id="venu-new-name" required minlength="2" maxlength="80" autocomplete="name"><label>' + tr('Email address', 'ईमेल पता') + '</label><input id="venu-new-email" type="email" required maxlength="254" autocomplete="email"><label>' + tr('Class', 'कक्षा') + '</label><select id="venu-new-class" class="sel" required><option value="">' + tr('Choose class', 'कक्षा चुनें') + '</option><option value="11">Class 11</option><option value="12">Class 12</option></select><label>' + tr('Password (6–128 characters)', 'पासवर्ड (6–128 अक्षर)') + '</label><input id="venu-new-password" type="password" minlength="6" maxlength="128" required autocomplete="new-password"><button class="btn pri auth-submit" type="submit">' + tr('Create account', 'खाता बनाएँ') + '</button><p id="venu-auth-message" class="auth-message"></p></form><p class="auth-foot"><button type="button" id="venu-back-login">' + tr('Back to sign in', 'लॉगिन पर वापस जाएँ') + '</button></p></div></section>';
    d.getElementById('venu-signup-form').onsubmit = function (e) {
      e.preventDefault(); if (busy) return; busy = true;
      var b = this.querySelector('button[type=submit]'); b.disabled = true;
      api.register({ displayName: d.getElementById('venu-new-name').value.trim(), email: d.getElementById('venu-new-email').value.trim(), classLevel: Number(d.getElementById('venu-new-class').value), password: d.getElementById('venu-new-password').value })
        .then(function (r) { return enter(r.user, true); })
        .catch(function (e) { msg('venu-auth-message', friendly(e), true); })
        .finally(function () { busy = false; b.disabled = false; });
    };
    d.getElementById('venu-back-login').onclick = function () { loginView(); };
  }

  function profileView(isGuest) {
    setScreen('profile');
    var old = profile || {}, cls = isGuest ? old.class : (user && user.class_level || old.class);
    app.innerHTML = '<section class="in auth-wrap"><div class="auth-card"><p class="auth-kicker">VENU JEE · STUDENT PROFILE</p><h1>' + tr('Complete Your Student Profile', 'अपनी विद्यार्थी प्रोफ़ाइल पूरी करें') + '</h1><p class="auth-lead">' + tr('Confirm your details before opening the study area.', 'स्टडी एरिया खोलने से पहले अपनी जानकारी की पुष्टि करें।') + '</p><form id="venu-profile-form" class="auth-form"><label>' + tr('Full name', 'पूरा नाम') + '</label><input id="venu-student-name" required minlength="2" maxlength="80" value="' + esc(old.name || (user && user.display_name) || '') + '"><label>' + tr('Age', 'उम्र') + '</label><input id="venu-student-age" type="number" min="10" max="30" required value="' + esc(old.age || '') + '"><label>' + tr('Class', 'कक्षा') + '</label><select id="venu-student-class" class="sel" required><option value="11" ' + (Number(cls) === 11 ? 'selected' : '') + '>Class 11</option><option value="12" ' + (Number(cls) === 12 ? 'selected' : '') + '>Class 12</option></select><label>' + tr('Target Exam', 'लक्ष्य परीक्षा') + '</label><select id="venu-student-exam" class="sel"><option>JEE Main</option><option>JEE Advanced</option><option>Board + Olympiad</option></select><label>' + tr('Preferred Language', 'पसंदीदा भाषा') + '</label><select id="venu-student-lang" class="sel"><option value="en">English</option><option value="hi">हिंदी (Hindi)</option></select><button class="btn pri auth-submit" type="submit">' + tr('Review & Continue', 'जाँचें और आगे बढ़ें') + '</button><p id="venu-auth-message" class="auth-message"></p></form><button class="btn auth-submit" id="venu-profile-back" type="button">' + tr('Sign out', 'लॉग आउट') + '</button></div></section>';
    d.getElementById('venu-profile-form').onsubmit = function (e) {
      e.preventDefault();
      var name = d.getElementById('venu-student-name').value.trim(), age = Number(d.getElementById('venu-student-age').value), cl = Number(d.getElementById('venu-student-class').value);
      if (name.length < 2 || age < 10 || age > 30 || [11, 12].indexOf(cl) < 0) { msg('venu-auth-message', tr('Enter valid profile details.', 'सही जानकारी भरें।'), true); return; }
      profile = Object.assign({}, old, { name: name, age: age, class: cl, targetExam: d.getElementById('venu-student-exam').value, language: d.getElementById('venu-student-lang').value, avatar: old.avatar || '🎓', confirmed: false });
      if (isGuest) { try { sessionStorage.setItem('venu.guestProfile', JSON.stringify(profile)); } catch (_) {} }
      else { api.updateProfile({ displayName: name, classLevel: cl, age: age, targetExam: profile.targetExam, language: profile.language }).then(function (r) { user = r.user; confirmationView(false); }).catch(function (e) { msg('venu-auth-message', friendly(e), true); }); return; }
      confirmationView(true);
    };
    d.getElementById('venu-profile-back').onclick = logout;
  }

  function confirmationView(isGuest) {
    setScreen('confirmation');
    app.innerHTML = '<section class="in auth-wrap"><div class="auth-card"><p class="auth-kicker">STEP 3 · CONFIRMATION</p><h1>' + tr('Ready to Start, ', 'शुरू करने के लिए तैयार, ') + esc((profile.name || 'Student').split(' ')[0]) + '!</h1><p class="auth-lead">' + tr('Review your student profile before entering Venu JEE.', 'Venu JEE खोलने से पहले अपनी जानकारी जाँचें।') + '</p><div class="vj-summary-card"><div class="vj-summary-row"><span>Name</span><strong>' + esc(profile.name) + '</strong></div><div class="vj-summary-row"><span>Age</span><strong>' + esc(profile.age) + '</strong></div><div class="vj-summary-row"><span>Class</span><strong>' + esc(profile.class) + '</strong></div><div class="vj-summary-row"><span>Target</span><strong>' + esc(profile.targetExam) + '</strong></div></div><button class="btn pri auth-submit" id="venu-confirm" type="button">' + tr('Confirm & Start Learning', 'पुष्टि करें और पढ़ाई शुरू करें') + '</button><button class="btn auth-submit" id="venu-edit-details" type="button">' + tr('Edit Details', 'विवरण बदलें') + '</button></div></section>';
    d.getElementById('venu-edit-details').onclick = function () { profileView(isGuest); };
    d.getElementById('venu-confirm').onclick = function () {
      try { if (isGuest) sessionStorage.setItem('venu.guestProfile', JSON.stringify(Object.assign({}, profile, { confirmed: true }))); else localStorage.setItem('venu.profile.' + user.id, JSON.stringify(Object.assign({}, profile, { confirmed: true }))); } catch (_) {}
      profile.confirmed = true; w.VENU_PROFILE = profile; guest = !!isGuest; role = guest ? 'guest' : (user.role || 'student');
      if (!guest && data.recordEvent) data.recordEvent('profile_confirmed', { classLevel: profile.class }).catch(function () {});
      if (data.startSession) data.startSession(user || { isGuest: true }).catch(function () {});
      w.VENU_AUTH_LOCKED = false; w.VENU_AUTH_SCREEN = ''; location.hash = 'home'; renderHeader();
    };
  }

  /* ===== Helpers for 7-day Sun-to-Sun Charts ===== */
  function last7DaysBuckets() {
    var names = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    var out = [], now = new Date();
    for (var i = 6; i >= 0; i--) {
      var dt = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i);
      var key = dt.toISOString().slice(0, 10);
      out.push({ key: key, label: names[dt.getDay()], count: 0, tests: 0, scoreSum: 0, maxSum: 0 });
    }
    return out;
  }

  function compressImageFile(file, cb) {
    var reader = new FileReader();
    reader.onload = function () {
      var img = new Image();
      img.onload = function () {
        var max = 160, w0 = img.width, h0 = img.height;
        var scale = Math.min(1, max / Math.max(w0, h0));
        var cw = Math.max(1, Math.round(w0 * scale)), ch = Math.max(1, Math.round(h0 * scale));
        var cv = d.createElement('canvas'); cv.width = cw; cv.height = ch;
        cv.getContext('2d').drawImage(img, 0, 0, cw, ch);
        cb(cv.toDataURL('image/jpeg', 0.78));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  }

  /* ===== Option 2 Advanced Student Profile (5 Tabs) ===== */
  function profileMenu(initialTab) {
    setScreen('profileMenu'); renderHeader();
    var activeTab = initialTab || 'rank';
    var state = { xp: 0, rank: '—', totalStudents: 1, leaderboard: [], attempts: [], events: [], doubts: readLocalDoubts() };

    function renderShell() {
      var ti = tierForXp(state.xp);
      var ph = currentPhoto();
      var avHtml = ph ? '<img src="' + esc(ph) + '" alt="">' : esc(currentAvatar());
      app.innerHTML =
        '<section class="in">' +
          '<div class="vj-prof-shell">' +
            '<div class="vj-prof-hero">' +
              '<div class="vj-prof-hero-row">' +
                '<div class="vj-prof-avatar-lg">' + avHtml + '</div>' +
                '<div class="vj-prof-meta">' +
                  '<h1>' + esc(userName()) + '</h1>' +
                  '<div class="vj-prof-sub">Class ' + esc((profile && profile.class) || (user && user.class_level) || '11') + ' · ' + esc((profile && profile.targetExam) || 'JEE Main') + '</div>' +
                  '<div class="vj-tier-pill">' + ti.cur.icon + ' ' + ti.cur.name + ' · Rank #' + esc(state.rank) + ' · ' + state.xp + ' XP</div>' +
                '</div>' +
                '<div class="vj-prof-hero-actions">' +
                  '<button type="button" class="btn" id="vj-prof-home">🏠 Home</button>' +
                  '<button type="button" class="btn" id="vj-prof-logout">' + tr('Sign out', 'लॉग आउट') + '</button>' +
                '</div>' +
              '</div>' +
              '<div class="vj-xp-box">' +
                '<div class="vj-xp-row"><span>' + ti.cur.icon + ' ' + ti.cur.name + ' (' + state.xp + ' XP)</span><span>' + (ti.next ? ('Next: ' + ti.next.icon + ' ' + ti.next.name + ' at ' + ti.next.min + ' XP') : '👑 Max Tier Reached!') + '</span></div>' +
                '<div class="vj-xp-track"><div class="vj-xp-fill" style="width:' + ti.pct + '%"></div></div>' +
              '</div>' +
            '</div>' +
            '<div class="vj-tabs" role="tablist">' +
              '<button class="vj-tab ' + (activeTab === 'rank' ? 'is-active' : '') + '" data-tab="rank">🏆 Rank</button>' +
              '<button class="vj-tab ' + (activeTab === 'edit' ? 'is-active' : '') + '" data-tab="edit">✏️ Edit Profile</button>' +
              '<button class="vj-tab ' + (activeTab === 'doubts' ? 'is-active' : '') + '" data-tab="doubts">🔖 Mark Doubt</button>' +
              '<button class="vj-tab ' + (activeTab === 'tests' ? 'is-active' : '') + '" data-tab="tests">📊 Test Analysis</button>' +
              '<button class="vj-tab ' + (activeTab === 'activity' ? 'is-active' : '') + '" data-tab="activity">🔥 Activity</button>' +
            '</div>' +
            '<div class="vj-tab-panel" id="vj-tab-body"></div>' +
          '</div>' +
        '</section>';

      d.getElementById('vj-prof-home').onclick = goHome;
      d.getElementById('vj-prof-logout').onclick = logout;
      app.querySelectorAll('.vj-tab').forEach(function (b) {
        b.onclick = function () { activeTab = b.getAttribute('data-tab'); renderShell(); renderTab(); };
      });
      renderTab();
    }

    function renderTab() {
      var body = d.getElementById('vj-tab-body');
      if (!body) return;

      if (activeTab === 'rank') {
        var ladder = TIERS.map(function (t) {
          var ok = state.xp >= t.min;
          return '<div class="vj-tier-card ' + (ok ? 'is-unlocked' : '') + '"><div style="font-size:22px">' + t.icon + '</div><strong>' + t.name + '</strong><div style="font-size:11.5px;color:#64748b">' + t.min + '+ XP</div></div>';
        }).join('');
        var lb = state.leaderboard.length ? state.leaderboard.map(function (r, idx) {
          return '<div class="vj-lb-row"><span><strong>#' + (idx + 1) + '</strong> ' + esc(r.avatar || '🎓') + ' ' + esc(r.display_name) + ' <small style="color:#64748b">(Class ' + esc(r.class_level || 11) + ')</small></span><strong>' + (r.xp || 0) + ' XP</strong></div>';
        }).join('') : '<p style="color:#64748b">' + (user ? 'Loading leaderboard…' : 'Sign in to join the live Venu JEE Leaderboard.') + '</p>';
        body.innerHTML =
          '<div class="vj-kpi-grid"><div class="vj-kpi-card"><span>Your Rank</span><strong>#' + esc(state.rank) + '</strong></div><div class="vj-kpi-card"><span>Total XP</span><strong>' + state.xp + '</strong></div><div class="vj-kpi-card"><span>Current Badge</span><strong>' + tierForXp(state.xp).cur.icon + ' ' + tierForXp(state.xp).cur.name + '</strong></div></div>' +
          '<h3>Badge Tiers</h3><div class="vj-tier-ladder">' + ladder + '</div>' +
          '<div class="vj-chart-card"><h3>How to Earn XP</h3><p style="margin:0;font-size:13.5px;line-height:1.6">• Mock Test: <strong>+20 XP</strong> &nbsp;• PYQ Practice: <strong>+10 XP</strong> &nbsp;• Study Activity / Doubt Mark: <strong>+2 XP</strong></p></div>' +
          '<h3>Top Students</h3>' + lb;
      }

      if (activeTab === 'edit') {
        var curAv = currentAvatar(), curPh = currentPhoto();
        var avGrid = AVATARS.map(function (a) {
          return '<button type="button" class="vj-avatar-opt ' + (a === curAv ? 'is-selected' : '') + '" data-av="' + a + '">' + a + '</button>';
        }).join('');
        body.innerHTML =
          '<form id="vj-adv-profile-form" class="auth-form">' +
            '<label>Choose Avatar</label><div class="vj-avatar-grid">' + avGrid + '</div>' +
            '<label>Or Upload Photo (Auto-compressed)</label>' +
            '<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:8px"><input type="file" id="vj-photo-input" accept="image/*">' + (curPh ? '<button type="button" class="btn-xs is-danger" id="vj-photo-clear">Remove Photo</button>' : '') + '</div>' +
            '<label>Full Name</label><input id="ed-name" required minlength="2" maxlength="80" value="' + esc(userName()) + '">' +
            '<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">' +
              '<div><label>Age</label><input id="ed-age" type="number" min="10" max="35" value="' + esc((profile && profile.age) || (user && user.age) || '') + '"></div>' +
              '<div><label>Gender</label><select id="ed-gender" class="sel"><option value="">Select</option><option value="Male" ' + ((profile && profile.gender) === 'Male' ? 'selected' : '') + '>Male</option><option value="Female" ' + ((profile && profile.gender) === 'Female' ? 'selected' : '') + '>Female</option><option value="Other" ' + ((profile && profile.gender) === 'Other' ? 'selected' : '') + '>Other</option></select></div>' +
            '</div>' +
            '<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">' +
              '<div><label>Date of Birth</label><input id="ed-dob" type="date" value="' + esc((profile && profile.dob) || (user && user.dob) || '') + '"></div>' +
              '<div><label>Phone Number</label><input id="ed-phone" type="tel" maxlength="15" placeholder="+91..." value="' + esc((profile && profile.phone) || (user && user.phone) || '') + '"></div>' +
            '</div>' +
            '<label>Email</label><input value="' + esc((user && user.email) || 'Guest Session') + '" disabled>' +
            '<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">' +
              '<div><label>Class</label><select id="ed-class" class="sel"><option value="11" ' + (Number((profile && profile.class) || (user && user.class_level)) === 11 ? 'selected' : '') + '>Class 11</option><option value="12" ' + (Number((profile && profile.class) || (user && user.class_level)) === 12 ? 'selected' : '') + '>Class 12</option></select></div>' +
              '<div><label>Target Exam</label><select id="ed-exam" class="sel"><option ' + ((profile && profile.targetExam) === 'JEE Main' ? 'selected' : '') + '>JEE Main</option><option ' + ((profile && profile.targetExam) === 'JEE Advanced' ? 'selected' : '') + '>JEE Advanced</option><option ' + ((profile && profile.targetExam) === 'Board + Olympiad' ? 'selected' : '') + '>Board + Olympiad</option></select></div>' +
            '</div>' +
            '<label>Preferred Language</label><select id="ed-lang" class="sel"><option value="en" ' + ((profile && profile.language) !== 'hi' ? 'selected' : '') + '>English</option><option value="hi" ' + ((profile && profile.language) === 'hi' ? 'selected' : '') + '>हिंदी (Hindi)</option></select>' +
            '<button type="submit" class="btn pri auth-submit">Save Profile Changes</button>' +
            '<p id="vj-edit-msg" class="auth-message"></p>' +
          '</form>';

        var chosenAv = curAv, chosenPhoto = curPh;
        body.querySelectorAll('.vj-avatar-opt').forEach(function (btn) {
          btn.onclick = function () {
            chosenAv = btn.getAttribute('data-av');
            body.querySelectorAll('.vj-avatar-opt').forEach(function (x) { x.classList.remove('is-selected'); });
            btn.classList.add('is-selected');
          };
        });
        var pinp = d.getElementById('vj-photo-input');
        if (pinp) pinp.onchange = function () {
          if (pinp.files && pinp.files[0]) {
            compressImageFile(pinp.files[0], function (dataUrl) {
              chosenPhoto = dataUrl;
              msg('vj-edit-msg', 'Photo ready! Click "Save Profile Changes".', false);
            });
          }
        };
        var pclr = d.getElementById('vj-photo-clear');
        if (pclr) pclr.onclick = function () { chosenPhoto = ''; msg('vj-edit-msg', 'Photo removed. Click Save.', false); };

        d.getElementById('vj-adv-profile-form').onsubmit = function (e) {
          e.preventDefault();
          var patch = {
            displayName: d.getElementById('ed-name').value.trim(),
            age: d.getElementById('ed-age').value,
            gender: d.getElementById('ed-gender').value,
            dob: d.getElementById('ed-dob').value,
            phone: d.getElementById('ed-phone').value.trim(),
            classLevel: Number(d.getElementById('ed-class').value),
            targetExam: d.getElementById('ed-exam').value,
            language: d.getElementById('ed-lang').value,
            avatar: chosenAv,
            photoUrl: chosenPhoto
          };
          profile = Object.assign({}, profile || {}, {
            name: patch.displayName, age: patch.age, gender: patch.gender, dob: patch.dob, phone: patch.phone,
            class: patch.classLevel, targetExam: patch.targetExam, language: patch.language,
            avatar: chosenAv, photoUrl: chosenPhoto, confirmed: true
          });
          w.VENU_PROFILE = profile;
          if (guest) {
            try { sessionStorage.setItem('venu.guestProfile', JSON.stringify(profile)); } catch (_) {}
            renderShell(); msg('vj-edit-msg', 'Profile saved!', false);
          } else {
            try { localStorage.setItem('venu.profile.' + user.id, JSON.stringify(profile)); } catch (_) {}
            api.updateProfile(patch).then(function (r) {
              user = r.user; renderShell(); msg('vj-edit-msg', 'Profile saved to Cloudflare!', false);
            }).catch(function (err) { msg('vj-edit-msg', friendly(err), true); });
          }
        };
      }

      if (activeTab === 'doubts') {
        var dl = state.doubts || [];
        body.innerHTML =
          '<p style="font-size:13px;color:#64748b;margin-top:0">Tap <strong>🔖 Doubt</strong> on any Class 11 or Class 12 book page to save it here for quick revision.</p>' +
          (dl.length ? dl.map(function (dItem) {
            return '<div class="vj-doubt-item"><div><strong>' + esc(dItem.title) + '</strong><div style="font-size:12px;color:#64748b">' + esc(dItem.subject || 'Book') + ' · #' + esc(dItem.route) + '</div></div><div class="vj-action-row"><button type="button" class="btn-xs is-ok" data-open-doubt="' + esc(dItem.route) + '">Open Page</button><button type="button" class="btn-xs is-danger" data-del-doubt="' + esc(dItem.id) + '" data-del-route="' + esc(dItem.route) + '">Remove</button></div></div>';
          }).join('') : '<p style="color:#64748b">No doubt pages marked yet.</p>');
        body.querySelectorAll('[data-open-doubt]').forEach(function (b) {
          b.onclick = function () { w.VENU_AUTH_LOCKED = false; w.VENU_AUTH_SCREEN = ''; location.hash = b.getAttribute('data-open-doubt'); };
        });
        body.querySelectorAll('[data-del-doubt]').forEach(function (b) {
          b.onclick = function () {
            var did = b.getAttribute('data-del-doubt'), drt = b.getAttribute('data-del-route');
            state.doubts = state.doubts.filter(function (x) { return x.id !== did && x.route !== drt; });
            writeLocalDoubts(state.doubts);
            if (user && did && !did.startsWith('loc-')) api.deleteDoubt(did).catch(function () {});
            renderTab();
          };
        });
      }

      if (activeTab === 'tests') {
        var atts = state.attempts || [];
        var totalTests = atts.length, sumPct = 0, totalGain = 0, totalNeg = 0, totalSecs = 0, totalQs = 0;
        var days = last7DaysBuckets();
        atts.forEach(function (a) {
          var p = {};
          try { p = typeof a.payload === 'string' ? JSON.parse(a.payload) : (a.payload || {}); } catch (_) {}
          var sc = Number(a.score || 0), tot = Math.max(1, Number(a.total || 1));
          var pct = Math.max(0, Math.min(100, Math.round((sc / tot) * 100)));
          sumPct += pct;
          totalGain += Math.max(0, sc);
          totalNeg += Number(p.negativeMarks || p.wrong || 0);
          totalSecs += Number(p.elapsedSeconds || p.duration || 0);
          totalQs += Number(p.totalQuestions || 20);
          var dk = String(a.created_at || '').slice(0, 10);
          var bk = days.find(function (x) { return x.key === dk; });
          if (bk) { bk.tests++; bk.scoreSum += pct; }
        });
        var avgPct = totalTests ? Math.round(sumPct / totalTests) : 0;
        var avgSpd = (totalQs && totalSecs) ? Math.round(totalSecs / totalQs) + 's/Q' : '—';
        var maxDay = Math.max(1, Math.max.apply(null, days.map(function (x) { return x.tests; })));
        var bars = days.map(function (x) {
          var h = Math.round((x.tests / maxDay) * 90);
          return '<div class="vj-bar-col"><span class="vj-bar-val">' + x.tests + '</span><div class="vj-bar-fill" style="height:' + Math.max(4, h) + 'px"></div><span class="vj-bar-lbl">' + x.label + '</span></div>';
        }).join('');
        body.innerHTML =
          '<p style="font-size:12.5px;color:#64748b;margin-top:0">Showing <strong>Sunday-to-Sunday (Last 7 Days)</strong> performance. Older test history is automatically cleared after 7 days.</p>' +
          '<div class="vj-kpi-grid"><div class="vj-kpi-card"><span>Tests (7 Days)</span><strong>' + totalTests + '</strong></div><div class="vj-kpi-card"><span>Average Score</span><strong>' + avgPct + '%</strong></div><div class="vj-kpi-card"><span>Marks Gained / Cut</span><strong>+' + totalGain + ' / -' + totalNeg + '</strong></div><div class="vj-kpi-card"><span>Avg Speed</span><strong>' + avgSpd + '</strong></div></div>' +
          '<div class="vj-chart-card"><h3>7-Day Test Frequency (Sun → Sat)</h3><div class="vj-bar-chart">' + bars + '</div></div>' +
          '<h3>Recent 7-Day Tests</h3>' +
          (atts.length ? atts.map(function (a) {
            return '<div class="vj-doubt-item"><div><strong>' + esc((a.kind || 'MOCK').toUpperCase()) + ' Test</strong><div style="font-size:12px;color:#64748b">' + esc((a.created_at || '').slice(0, 16).replace('T', ' ')) + '</div></div><strong>' + esc(a.score) + ' / ' + esc(a.total) + '</strong></div>';
          }).join('') : '<p style="color:#64748b">No tests attempted in the last 7 days.</p>');
      }

      if (activeTab === 'activity') {
        var evs = state.events || [];
        var adays = last7DaysBuckets();
        evs.forEach(function (ev) {
          var dk = String(ev.created_at || '').slice(0, 10);
          var bk = adays.find(function (x) { return x.key === dk; });
          if (bk) bk.count++;
        });
        var maxEv = Math.max(1, Math.max.apply(null, adays.map(function (x) { return x.count; })));
        var abars = adays.map(function (x) {
          var h = Math.round((x.count / maxEv) * 90);
          return '<div class="vj-bar-col"><span class="vj-bar-val">' + x.count + '</span><div class="vj-bar-fill" style="height:' + Math.max(4, h) + 'px"></div><span class="vj-bar-lbl">' + x.label + '</span></div>';
        }).join('');
        body.innerHTML =
          '<p style="font-size:12.5px;color:#64748b;margin-top:0">Weekly <strong>Sunday-to-Sunday</strong> study activity tracker (auto-resets items older than 7 days).</p>' +
          '<div class="vj-chart-card"><h3>Daily Study Actions (7 Days)</h3><div class="vj-bar-chart">' + abars + '</div></div>' +
          '<h3>Recent Activity Log</h3>' +
          (evs.length ? evs.slice(0, 15).map(function (ev) {
            return '<div class="vj-doubt-item"><span>' + esc(ev.event_type) + '</span><small style="color:#64748b">' + esc((ev.created_at || '').slice(0, 16).replace('T', ' ')) + '</small></div>';
          }).join('') : '<p style="color:#64748b">Open chapters or practice tests to build your 7-day streak!</p>');
      }
    }

    renderShell();
    if (user) {
      Promise.all([
        api.getMyXp().catch(function () { return {}; }),
        api.getMyAttempts(50).catch(function () { return {}; }),
        api.getMyActivity().catch(function () { return {}; }),
        api.getMyDoubts().catch(function () { return {}; })
      ]).then(function (res) {
        if (res[0] && res[0].xp !== undefined) {
          state.xp = res[0].xp || 0; state.rank = res[0].rank || 1;
          state.totalStudents = res[0].totalStudents || 1; state.leaderboard = res[0].leaderboard || [];
        }
        state.attempts = (res[1] && res[1].attempts) || [];
        state.events = (res[2] && res[2].events) || [];
        if (res[3] && Array.isArray(res[3].doubts)) { state.doubts = res[3].doubts; writeLocalDoubts(state.doubts); }
        renderShell();
      });
    }
  }

  function helpView() {
    setScreen('help');
    app.innerHTML = '<section class="in auth-wrap"><div class="auth-card"><p class="auth-kicker">VENU JEE</p><h1>' + tr('Help and report a problem', 'सहायता और समस्या की रिपोर्ट') + '</h1><form id="venu-help-form" class="auth-form"><label>' + tr('Request type', 'अनुरोध का प्रकार') + '</label><select id="venu-help-type" class="sel"><option value="help">Help request</option><option value="report">Report a problem</option><option value="feedback">Feedback</option></select><label>' + tr('Subject', 'विषय') + '</label><input id="venu-help-subject" maxlength="160" required><label>' + tr('Describe your issue', 'अपनी समस्या बताएँ') + '</label><textarea id="venu-help-message" rows="5" maxlength="5000" required></textarea><button class="btn pri auth-submit" type="submit">' + tr('Send', 'भेजें') + '</button><p id="venu-auth-message" class="auth-message"></p></form><p class="auth-foot"><button type="button" id="venu-help-home">Back to Home</button></p></div></section>';
    d.getElementById('venu-help-home').onclick = goHome;
    d.getElementById('venu-help-form').onsubmit = function (e) {
      e.preventDefault(); if (!user) { msg('venu-auth-message', tr('Sign in to send a request.', 'अनुरोध भेजने के लिए लॉगिन करें।'), true); return; }
      var type = d.getElementById('venu-help-type').value, subject = d.getElementById('venu-help-subject').value.trim(), body = d.getElementById('venu-help-message').value.trim(), send;
      if (body.length < 5) { msg('venu-auth-message', tr('Please add more detail.', 'कृपया अधिक जानकारी लिखें।'), true); return; }
      if (type === 'report') send = api.sendReport(subject || 'website_issue', body);
      else if (type === 'feedback') send = api.sendFeedback(subject || 'general', body);
      else send = api.sendHelpRequest(subject, body);
      send.then(function () { msg('venu-auth-message', tr('Your message has been sent.', 'आपका संदेश भेज दिया गया है।'), false); d.getElementById('venu-help-message').value = ''; }).catch(function (e) { msg('venu-auth-message', friendly(e), true); });
    };
  }

  /* ===== Unified 10-in-1 Admin Command Center ===== */
  function parseQuestionsFromText(rawText) {
    var txt = String(rawText || '').replace(/\r/g, '\n').replace(/\u00a0/g, ' ');
    var blocks = txt.split(/(?=(?:^|\n)\s*(?:Q\.?\s*\d+|Question\s*\d+|\d{1,3}\s*[.)])\s+)/i).filter(function (b) { return b.trim().length > 8; });
    var parsed = [];
    blocks.forEach(function (blk, idx) {
      var clean = blk.replace(/^\s*(?:Q\.?\s*\d+|Question\s*\d+|\d{1,3}\s*[.)])\s*/i, '').trim();
      if (!clean) return;
      var solMatch = clean.match(/(?:^|\n)\s*(?:Sol(?:ution)?|Exp(?:lanation)?|Hint)\s*[:.\-]\s*([\s\S]*)$/i);
      var exp = solMatch ? solMatch[1].trim() : '';
      if (solMatch) clean = clean.slice(0, solMatch.index).trim();

      var ansMatch = clean.match(/(?:^|\n|\s)(?:Ans(?:wer)?|Correct(?:\s*Option)?)\s*[:.\-]\s*\(?([A-D1-4])\)?/i);
      var correctIdx = 0;
      if (ansMatch) {
        var ch = ansMatch[1].toUpperCase();
        correctIdx = ch >= '1' && ch <= '4' ? Number(ch) - 1 : Math.max(0, ['A', 'B', 'C', 'D'].indexOf(ch));
        clean = clean.slice(0, ansMatch.index).trim();
      }

      var optParts = clean.split(/(?:^|\n|\s)(?:\(([A-Da-d])\)|([A-Da-d])\)|([A-Da-d])\.)\s+/);
      var qText = (optParts[0] || clean).trim();
      var opts = [];
      for (var i = 1; i < optParts.length; i += 4) {
        var val = (optParts[i + 3] || '').trim();
        if (val) opts.push(val);
      }
      if (opts.length < 2) opts = ['Option A', 'Option B', 'Option C', 'Option D'];
      while (opts.length < 4) opts.push('Option ' + String.fromCharCode(65 + opts.length));
      parsed.push({
        id: 'Q_' + Date.now().toString(36).slice(-4) + '_' + (idx + 1),
        difficulty: 'medium',
        q_en: qText,
        q_hi: qText,
        opts_en: opts.slice(0, 4),
        opts_hi: opts.slice(0, 4),
        correct_idx: correctIdx,
        exp_en: exp,
        exp_hi: exp
      });
    });
    return parsed;
  }

  function loadPdfJs() {
    if (w.pdfjsLib) return Promise.resolve(w.pdfjsLib);
    return new Promise(function (resolve, reject) {
      var sc = d.createElement('script');
      sc.src = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js';
      sc.onload = function () {
        if (w.pdfjsLib) {
          w.pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
          resolve(w.pdfjsLib);
        } else reject(new Error('PDF parser failed to initialize.'));
      };
      sc.onerror = function () { reject(new Error('Could not load PDF parser library.')); };
      d.head.appendChild(sc);
    });
  }

  function extractPdfText(file) {
    return loadPdfJs().then(function (pdfjs) {
      return file.arrayBuffer().then(function (buf) {
        return pdfjs.getDocument({ data: buf }).promise;
      }).then(function (pdf) {
        var pages = [];
        for (var p = 1; p <= pdf.numPages; p++) pages.push(p);
        return pages.reduce(function (chain, pNum) {
          return chain.then(function (acc) {
            return pdf.getPage(pNum).then(function (page) {
              return page.getTextContent().then(function (tc) {
                var lastY = null, lines = [], cur = '';
                (tc.items || []).forEach(function (it) {
                  var y = it.transform ? Math.round(it.transform[5]) : 0;
                  if (lastY !== null && Math.abs(y - lastY) > 5) { lines.push(cur.trim()); cur = ''; }
                  cur += (cur ? ' ' : '') + (it.str || '');
                  lastY = y;
                });
                if (cur.trim()) lines.push(cur.trim());
                return acc + '\n' + lines.join('\n');
              });
            });
          });
        }, Promise.resolve(''));
      });
    });
  }

  function adminDashboard() {
    setScreen('dashboard');
    var tab = 'overview';
    var draftQuestions = [];
    var previewIdx = 0;
    var cache = {
      overview: {}, users: [], queues: {}, activity: { attempts: [], events: [] },
      analytics: { attempts7d: [], events7d: [], topDoubts: [], cmsCounts: {} },
      cms: { papers: [], questions: [], chapters: [], settings: {} }
    };

    var navItems = [
      ['overview', '📊', 'Overview'],
      ['papers', '📄', 'Papers & PDF'],
      ['chapters', '📚', 'Chapters'],
      ['activity', '⚡', 'Analytics'],
      ['users', '👥', 'Users & XP'],
      ['queues', '🛡️', 'Moderation'],
      ['announce', '🔔', 'Notices'],
      ['settings', '⚙️', 'Settings']
    ];

    app.innerHTML =
      '<div class="vj-adm-shell">' +
        '<aside class="vj-adm-side">' +
          '<div class="vj-adm-brand"><span class="vj-adm-logo">VJ</span><div><strong>VenuJEE</strong><small>Command Center</small></div></div>' +
          '<nav class="vj-adm-nav">' +
            navItems.map(function (it) {
              return '<button type="button" class="vj-adm-navbtn' + (it[0] === tab ? ' is-active' : '') + '" data-atab="' + it[0] + '"><span>' + it[1] + '</span><b>' + it[2] + '</b></button>';
            }).join('') +
          '</nav>' +
          '<div class="vj-adm-sidefoot"><button type="button" class="btn-xs" id="admin-refresh">↻ Refresh</button><button type="button" class="btn-xs is-danger" id="venu-admin-logout">Logout</button></div>' +
        '</aside>' +
        '<main class="vj-adm-main">' +
          '<header class="vj-adm-topbar">' +
            '<div><p class="auth-kicker">VENU JEE · UNIFIED ADMIN</p><h1 id="adm-title">Command Center</h1><p id="admin-sync" style="font-size:12px;color:#64748b;margin:0">Syncing…</p></div>' +
            '<div class="vj-action-row"><button type="button" class="btn pri" data-atab-jump="papers">+ Upload Paper PDF</button><button type="button" class="btn" data-atab-jump="chapters">+ Add Chapter</button></div>' +
          '</header>' +
          '<div id="admin-tab-view"></div>' +
          '<div id="admin-user-list" hidden></div>' +
        '</main>' +
        '<nav class="vj-adm-dock">' +
          navItems.slice(0, 5).map(function (it) {
            return '<button type="button" class="vj-adm-dockbtn' + (it[0] === tab ? ' is-active' : '') + '" data-atab="' + it[0] + '"><span>' + it[1] + '</span><small>' + it[2].split(' ')[0] + '</small></button>';
          }).join('') +
        '</nav>' +
      '</div>';

    function switchTab(next) {
      tab = next;
      renderAdminTab();
    }

    function renderAdminTab() {
      var view = d.getElementById('admin-tab-view');
      if (!view) return;
      app.querySelectorAll('[data-atab]').forEach(function (b) { b.classList.toggle('is-active', b.getAttribute('data-atab') === tab); });
      var titleEl = d.getElementById('adm-title');
      var foundNav = navItems.filter(function (x) { return x[0] === tab; })[0];
      if (titleEl && foundNav) titleEl.textContent = foundNav[1] + ' ' + foundNav[2];

      if (tab === 'overview') {
        var o = cache.overview || {};
        var cc = (cache.analytics && cache.analytics.cmsCounts) || {};
        view.innerHTML =
          '<div class="vj-adm-bento">' +
            '<article class="vj-bento-card is-hero"><span>Registered Students</span><strong>' + (o.active_users || 0) + '</strong><small>Active Sessions: ' + (o.active_sessions || 0) + '</small></article>' +
            '<article class="vj-bento-card"><span>Tests Attempted</span><strong>' + (Number(o.test_attempts || 0) + Number(o.pyq_attempts || 0)) + '</strong><small>Mock + PYQ</small></article>' +
            '<article class="vj-bento-card"><span>CMS Content</span><strong>' + (cc.papers || 0) + ' Papers</strong><small>' + (cc.questions || 0) + ' Questions · ' + (cc.chapters || 0) + ' Chapters</small></article>' +
            '<article class="vj-bento-card"><span>Open Queues</span><strong>' + (Number(o.open_feedback || 0) + Number(o.open_help_requests || 0) + Number(o.open_reports || 0)) + '</strong><small>Feedback / Help / Reports</small></article>' +
          '</div>' +
          '<h3 style="margin:18px 0 10px">Quick Action Hub</h3>' +
          '<div class="vj-adm-tiles">' +
            '<button type="button" class="vj-tile is-blue" data-jump="papers"><span>📄</span><strong>Upload Paper PDF</strong><small>Auto-convert PDF into native VenuJEE questions</small></button>' +
            '<button type="button" class="vj-tile is-indigo" data-jump="chapters"><span>📚</span><strong>Chapter & Notes CMS</strong><small>Create or edit Class 6–12 EN/HI chapters</small></button>' +
            '<button type="button" class="vj-tile is-emerald" data-jump="activity"><span>📈</span><strong>7-Day Analytics</strong><small>View graphs, live tests & top student doubts</small></button>' +
            '<button type="button" class="vj-tile is-amber" data-jump="settings"><span>⚙️</span><strong>Site Controls</strong><small>Maintenance mode, guest toggle & banners</small></button>' +
          '</div>';
        view.querySelectorAll('[data-jump]').forEach(function (b) { b.onclick = function () { switchTab(b.getAttribute('data-jump')); }; });
      }

      if (tab === 'papers') {
        var papers = (cache.cms && cache.cms.papers) || [];
        function drawPaperStudio() {
          var pq = draftQuestions[previewIdx] || draftQuestions[0] || {
            q_en: 'Sample Question: If F = 10 N and m = 2 kg, acceleration is:',
            opts_en: ['2 m/s²', '5 m/s²', '10 m/s²', '20 m/s²'],
            correct_idx: 1, difficulty: 'medium', exp_en: 'a = F/m = 10/2 = 5 m/s².'
          };
          view.innerHTML =
            '<div class="vj-adm-split">' +
              '<section class="admin-panel">' +
                '<h2>📄 Upload Paper PDF → Native Questions</h2>' +
                '<p style="font-size:13px;color:#64748b;margin-top:0">PDF upload karne par har question VenuJEE ke native test format me convert hoga (PDF viewer nahi dikhega).</p>' +
                '<div class="vj-adm-formgrid">' +
                  '<input id="cms-p-title" placeholder="Paper Title (e.g. JEE Main Physics Mock #5)" value="' + esc((d.getElementById('cms-p-title') || {}).value || '') + '">' +
                  '<select id="cms-p-bank">' +
                    '<option value="11-physics">Class 11 Physics</option><option value="11-chemistry">Class 11 Chemistry</option><option value="11-maths">Class 11 Maths</option>' +
                    '<option value="12-physics">Class 12 Physics</option><option value="12-chemistry">Class 12 Chemistry</option><option value="12-maths">Class 12 Maths</option>' +
                    '<option value="pyq-main">JEE Main PYQ</option><option value="pyq-advanced">JEE Advanced PYQ</option>' +
                  '</select>' +
                  '<select id="cms-p-type"><option value="mock">Mock Test</option><option value="pyq">PYQ Paper</option><option value="board">Board Practice</option></select>' +
                  '<input id="cms-p-dur" type="number" min="5" max="300" value="30" placeholder="Minutes">' +
                '</div>' +
                '<div class="vj-pdf-drop">' +
                  '<label class="btn pri" style="cursor:pointer">📥 Choose Paper PDF<input type="file" id="cms-pdf-file" accept=".pdf,application/pdf" hidden></label>' +
                  '<button type="button" class="btn" id="cms-add-q">+ Add Single Question</button>' +
                  '<button type="button" class="btn" id="cms-paste-btn">📋 Paste Text</button>' +
                '</div>' +
                '<p id="cms-pdf-status" class="auth-message"></p>' +
                '<div id="cms-paste-box" hidden style="margin:10px 0"><textarea id="cms-paste-raw" rows="4" placeholder="Paste questions here (Q1. ... (A) ... (B) ... (C) ... (D) ... Ans: B)"></textarea><button type="button" class="btn-xs is-ok" id="cms-parse-raw" style="margin-top:6px">Extract Questions</button></div>' +
                '<div id="cms-q-list" class="vj-q-editor-list">' +
                  (draftQuestions.length ? draftQuestions.map(function (q, i) {
                    return '<div class="vj-q-card' + (i === previewIdx ? ' is-selected' : '') + '" data-qidx="' + i + '">' +
                      '<div class="vj-q-card-head"><strong>Q' + (i + 1) + '</strong><div class="vj-action-row"><select data-qdiff="' + i + '"><option value="easy"' + (q.difficulty === 'easy' ? ' selected' : '') + '>Easy</option><option value="medium"' + (q.difficulty === 'medium' ? ' selected' : '') + '>Medium</option><option value="hard"' + (q.difficulty === 'hard' ? ' selected' : '') + '>Hard</option></select><button type="button" class="btn-xs" data-qprev="' + i + '">Preview</button><button type="button" class="btn-xs is-danger" data-qrm="' + i + '">✕</button></div></div>' +
                      '<textarea rows="2" data-qtext="' + i + '" placeholder="Question text (EN)">' + esc(q.q_en) + '</textarea>' +
                      '<div class="vj-opts-grid">' +
                        [0, 1, 2, 3].map(function (oi) {
                          return '<div class="vj-opt-row"><input type="radio" name="qans_' + i + '" data-qans="' + i + '" value="' + oi + '"' + (Number(q.correct_idx) === oi ? ' checked' : '') + '><input data-qopt="' + i + '_' + oi + '" value="' + esc((q.opts_en || [])[oi] || '') + '" placeholder="Option ' + String.fromCharCode(65 + oi) + '"></div>';
                        }).join('') +
                      '</div>' +
                      '<input data-qexp="' + i + '" value="' + esc(q.exp_en || '') + '" placeholder="Solution / Explanation (optional)">' +
                    '</div>';
                  }).join('') : '<p style="color:#64748b;font-size:13px">Upload a PDF or click "+ Add Single Question" to start building this paper.</p>') +
                '</div>' +
                '<div class="vj-action-row" style="margin-top:12px">' +
                  '<button type="button" class="btn pri" id="cms-publish-paper">🚀 Publish Paper to Live Site</button>' +
                  '<button type="button" class="btn" id="cms-draft-paper">Save as Draft</button>' +
                '</div>' +
                '<p id="cms-paper-msg" class="auth-message"></p>' +
              '</section>' +
              '<aside class="admin-panel vj-live-preview">' +
                '<p class="auth-kicker">LIVE STUDENT PREVIEW (NATIVE UI)</p>' +
                '<div class="vj-native-qbox">' +
                  '<div class="vj-native-qmeta"><span class="vj-badge-status is-admin">' + esc((pq.difficulty || 'medium').toUpperCase()) + '</span><span>Question ' + (previewIdx + 1) + ' of ' + Math.max(1, draftQuestions.length) + '</span></div>' +
                  '<p class="vj-native-qtitle">' + esc(pq.q_en) + '</p>' +
                  '<div class="vj-native-opts">' +
                    (pq.opts_en || []).map(function (op, oi) {
                      return '<div class="vj-native-opt' + (Number(pq.correct_idx) === oi ? ' is-correct' : '') + '"><b>' + String.fromCharCode(65 + oi) + '.</b> ' + esc(op) + '</div>';
                    }).join('') +
                  '</div>' +
                  (pq.exp_en ? '<div class="vj-native-sol"><strong>Solution:</strong> ' + esc(pq.exp_en) + '</div>' : '') +
                '</div>' +
              '</aside>' +
            '</div>' +
            '<section class="admin-panel" style="margin-top:16px">' +
              '<h3>📚 Published & Draft Papers (' + papers.length + ')</h3>' +
              '<div class="vj-adm-kanban">' +
                (papers.length ? papers.map(function (p) {
                  var pub = p.status === 'published';
                  return '<div class="vj-admin-user-row"><div><strong>' + esc(p.title) + '</strong> <span class="vj-badge-status ' + (pub ? 'is-resolved' : 'is-open') + '">' + esc(p.status) + '</span><div style="font-size:12px;color:#64748b">' + esc(p.bank_key) + ' · ' + esc(p.exam_type) + ' · ' + esc(p.duration_min) + ' min</div></div><div class="vj-action-row"><button type="button" class="btn-xs" data-ptog="' + esc(p.id) + '" data-pnext="' + (pub ? 'draft' : 'published') + '">' + (pub ? 'Move to Draft' : 'Publish') + '</button><button type="button" class="btn-xs is-danger" data-pdel="' + esc(p.id) + '">Delete</button></div></div>';
                }).join('') : '<p style="color:#64748b">No custom papers uploaded yet.</p>') +
              '</div>' +
            '</section>';

          d.getElementById('cms-pdf-file').onchange = function (e) {
            var file = e.target.files && e.target.files[0];
            if (!file) return;
            msg('cms-pdf-status', 'Reading PDF and extracting questions…', false);
            extractPdfText(file).then(function (text) {
              var items = parseQuestionsFromText(text);
              if (!items.length) {
                msg('cms-pdf-status', 'Could not auto-detect Q1/A/B/C/D format. Use Paste Text or Add Single Question.', true);
                return;
              }
              draftQuestions = draftQuestions.concat(items);
              previewIdx = Math.max(0, draftQuestions.length - items.length);
              drawPaperStudio();
              msg('cms-pdf-status', 'Extracted ' + items.length + ' questions from PDF into native format!', false);
            }).catch(function (err) { msg('cms-pdf-status', friendly(err), true); });
          };

          d.getElementById('cms-add-q').onclick = function () {
            draftQuestions.push({ id: 'Q_' + Date.now().toString(36), difficulty: 'medium', q_en: '', opts_en: ['', '', '', ''], correct_idx: 0, exp_en: '' });
            previewIdx = draftQuestions.length - 1;
            drawPaperStudio();
          };
          d.getElementById('cms-paste-btn').onclick = function () {
            var bx = d.getElementById('cms-paste-box');
            bx.hidden = !bx.hidden;
          };
          var parseBtn = d.getElementById('cms-parse-raw');
          if (parseBtn) parseBtn.onclick = function () {
            var raw = d.getElementById('cms-paste-raw').value;
            var items = parseQuestionsFromText(raw);
            if (!items.length) { msg('cms-pdf-status', 'No questions detected in pasted text.', true); return; }
            draftQuestions = draftQuestions.concat(items);
            drawPaperStudio();
          };

          view.querySelectorAll('[data-qtext]').forEach(function (el) {
            el.oninput = function () { draftQuestions[Number(el.getAttribute('data-qtext'))].q_en = el.value; };
          });
          view.querySelectorAll('[data-qdiff]').forEach(function (el) {
            el.onchange = function () { draftQuestions[Number(el.getAttribute('data-qdiff'))].difficulty = el.value; };
          });
          view.querySelectorAll('[data-qans]').forEach(function (el) {
            el.onchange = function () { draftQuestions[Number(el.getAttribute('data-qans'))].correct_idx = Number(el.value); };
          });
          view.querySelectorAll('[data-qopt]').forEach(function (el) {
            el.oninput = function () {
              var parts = el.getAttribute('data-qopt').split('_');
              draftQuestions[Number(parts[0])].opts_en[Number(parts[1])] = el.value;
            };
          });
          view.querySelectorAll('[data-qexp]').forEach(function (el) {
            el.oninput = function () { draftQuestions[Number(el.getAttribute('data-qexp'))].exp_en = el.value; };
          });
          view.querySelectorAll('[data-qprev]').forEach(function (el) {
            el.onclick = function () { previewIdx = Number(el.getAttribute('data-qprev')); drawPaperStudio(); };
          });
          view.querySelectorAll('[data-qrm]').forEach(function (el) {
            el.onclick = function () { draftQuestions.splice(Number(el.getAttribute('data-qrm')), 1); previewIdx = 0; drawPaperStudio(); };
          });

          function savePaper(status) {
            var title = (d.getElementById('cms-p-title').value || '').trim();
            if (!title) { msg('cms-paper-msg', 'Please enter a paper title first.', true); return; }
            if (!draftQuestions.length) { msg('cms-paper-msg', 'Add or upload at least 1 question.', true); return; }
            api.saveAdminPaper({
              title: title,
              bank_key: d.getElementById('cms-p-bank').value,
              exam_type: d.getElementById('cms-p-type').value,
              duration_min: Number(d.getElementById('cms-p-dur').value || 30),
              status: status,
              questions: draftQuestions
            }).then(function (r) {
              draftQuestions = [];
              msg('cms-paper-msg', 'Saved ' + (r.inserted || 0) + ' questions (' + status + ')!', false);
              loadAll();
            }).catch(function (err) { msg('cms-paper-msg', friendly(err), true); });
          }
          d.getElementById('cms-publish-paper').onclick = function () { savePaper('published'); };
          d.getElementById('cms-draft-paper').onclick = function () { savePaper('draft'); };

          view.querySelectorAll('[data-ptog]').forEach(function (b) {
            b.onclick = function () { api.toggleAdminPaper(b.getAttribute('data-ptog'), b.getAttribute('data-pnext')).then(loadAll); };
          });
          view.querySelectorAll('[data-pdel]').forEach(function (b) {
            b.onclick = function () { api.deleteAdminPaper(b.getAttribute('data-pdel')).then(loadAll); };
          });
        }
        drawPaperStudio();
      }

      if (tab === 'chapters') {
        var chaps = (cache.cms && cache.cms.chapters) || [];
        view.innerHTML =
          '<section class="admin-panel">' +
            '<h2>📚 Chapter & Notes CMS</h2>' +
            '<form id="cms-chap-form" class="auth-form">' +
              '<div class="vj-adm-formgrid">' +
                '<select id="cms-c-cls"><option value="6">Class 6</option><option value="7">Class 7</option><option value="8">Class 8</option><option value="9">Class 9</option><option value="10">Class 10</option><option value="11" selected>Class 11</option><option value="12">Class 12</option></select>' +
                '<select id="cms-c-sub"><option value="physics">Physics</option><option value="chemistry">Chemistry</option><option value="maths">Maths</option></select>' +
                '<select id="cms-c-st"><option value="published">Published</option><option value="draft">Draft</option></select>' +
              '</div>' +
              '<input id="cms-c-title-en" placeholder="Chapter Title (English)" required>' +
              '<input id="cms-c-title-hi" placeholder="Chapter Title (Hindi — optional)">' +
              '<textarea id="cms-c-body-en" rows="4" placeholder="Chapter Notes / Explanation (English)" required></textarea>' +
              '<textarea id="cms-c-body-hi" rows="3" placeholder="Chapter Notes (Hindi — optional)"></textarea>' +
              '<textarea id="cms-c-formulas" rows="2" placeholder="Key Formulas (one per line)"></textarea>' +
              '<button class="btn pri" type="submit">Save Chapter</button>' +
              '<p id="cms-chap-msg" class="auth-message"></p>' +
            '</form>' +
          '</section>' +
          '<section class="admin-panel"><h3>Saved CMS Chapters (' + chaps.length + ')</h3>' +
            (chaps.length ? chaps.map(function (c) {
              return '<div class="vj-admin-user-row"><div><strong>' + esc(c.title_en) + '</strong> <span class="vj-badge-status ' + (c.status === 'published' ? 'is-resolved' : 'is-open') + '">' + esc(c.status) + '</span><div style="font-size:12px;color:#64748b">Class ' + esc(c.class_level) + ' · ' + esc(c.subject) + '</div></div><button type="button" class="btn-xs is-danger" data-cdel="' + esc(c.id) + '">Delete</button></div>';
            }).join('') : '<p style="color:#64748b">No custom chapters yet.</p>') +
          '</section>';
        d.getElementById('cms-chap-form').onsubmit = function (e) {
          e.preventDefault();
          var forms = (d.getElementById('cms-c-formulas').value || '').split('\n').map(function (s) { return s.trim(); }).filter(Boolean);
          api.saveAdminChapter({
            class_level: d.getElementById('cms-c-cls').value,
            subject: d.getElementById('cms-c-sub').value,
            status: d.getElementById('cms-c-st').value,
            title_en: d.getElementById('cms-c-title-en').value.trim(),
            title_hi: d.getElementById('cms-c-title-hi').value.trim(),
            body_en: d.getElementById('cms-c-body-en').value.trim(),
            body_hi: d.getElementById('cms-c-body-hi').value.trim(),
            formulas: forms
          }).then(function () {
            msg('cms-chap-msg', 'Chapter saved!', false);
            d.getElementById('cms-chap-form').reset();
            loadAll();
          }).catch(function (err) { msg('cms-chap-msg', friendly(err), true); });
        };
        view.querySelectorAll('[data-cdel]').forEach(function (b) {
          b.onclick = function () { api.deleteAdminChapter(b.getAttribute('data-cdel')).then(loadAll); };
        });
      }

      if (tab === 'activity') {
        var act = cache.activity || {};
        var an = cache.analytics || {};
        var atts = act.attempts || [], evs = act.events || [];
        var days7 = an.attempts7d || [];
        var max7 = days7.reduce(function (m, x) { return Math.max(m, Number(x.cnt || 0)); }, 1);
        var topD = an.topDoubts || [];
        view.innerHTML =
          '<section class="vj-adm-cockpit">' +
            '<h3>📊 7-Day Test Activity Cockpit</h3>' +
            '<div class="vj-cockpit-bars">' +
              (days7.length ? days7.map(function (x) {
                var h = Math.max(10, Math.round((Number(x.cnt || 0) / max7) * 100));
                return '<div class="vj-cbar-col"><span>' + Number(x.cnt || 0) + '</span><div class="vj-cbar-track"><i style="height:' + h + '%"></i></div><small>' + esc((x.day || '').slice(5)) + '</small></div>';
              }).join('') : '<p style="color:#94a3b8;font-size:13px">No 7-day test data yet.</p>') +
            '</div>' +
          '</section>' +
          '<section class="admin-panel"><h3>🔖 Most Marked Student Doubts</h3>' +
            (topD.length ? topD.map(function (x) {
              return '<div class="vj-doubt-item"><span><strong>' + esc(x.title || x.route) + '</strong> <small>(' + esc(x.subject || 'General') + ')</small></span><span class="vj-badge-status is-open">' + esc(x.cnt) + ' doubts</span></div>';
            }).join('') : '<p style="color:#64748b">No doubts marked yet.</p>') +
          '</section>' +
          '<section class="admin-panel"><h3>Recent Student Tests</h3>' + (atts.length ? atts.map(function (a) {
            return '<div class="vj-doubt-item"><span><strong>' + esc(a.display_name || a.email || 'Student') + '</strong> · ' + esc((a.kind || 'mock').toUpperCase()) + '</span><strong>' + esc(a.score) + '/' + esc(a.total) + '</strong></div>';
          }).join('') : '<p>No recent attempts.</p>') + '</section>' +
          '<section class="admin-panel"><h3>Recent Study Events</h3>' + (evs.length ? evs.map(function (e) {
            return '<div class="vj-doubt-item"><span><strong>' + esc(e.display_name || 'Student') + '</strong> · ' + esc(e.event_type) + '</span><small style="color:#64748b">' + esc((e.created_at || '').slice(0, 16).replace('T', ' ')) + '</small></div>';
          }).join('') : '<p>No recent events.</p>') + '</section>';
      }

      if (tab === 'users') {
        view.innerHTML = '<section class="admin-panel"><h2>User & XP Management</h2><input class="vj-admin-search" id="admin-user-q" placeholder="Search by name or email…"><div id="admin-users-rows"></div></section>';
        function drawUsers(qStr) {
          var q = (qStr || '').toLowerCase();
          var list = (cache.users || []).filter(function (u) {
            return !q || (u.display_name || '').toLowerCase().indexOf(q) >= 0 || (u.email || '').toLowerCase().indexOf(q) >= 0;
          });
          var host = d.getElementById('admin-users-rows');
          if (!host) return;
          host.innerHTML = list.length ? list.map(function (u) {
            var blk = Number(u.is_blocked || 0) === 1;
            return '<div class="vj-admin-user-row"><div><strong>' + esc(u.display_name) + '</strong> <span class="vj-badge-status ' + (u.role === 'admin' ? 'is-admin' : '') + '">' + esc(u.role) + '</span>' + (blk ? ' <span class="vj-badge-status is-blocked">Blocked</span>' : '') + '<div style="font-size:12px;color:#64748b">' + esc(u.email) + ' · Class ' + esc(u.class_level || '—') + '</div></div><div class="vj-action-row"><button type="button" class="btn-xs is-ok" data-uxp="' + esc(u.id) + '">+50 XP</button><button type="button" class="btn-xs" data-urole="' + esc(u.id) + '" data-next="' + (u.role === 'admin' ? 'student' : 'admin') + '">' + (u.role === 'admin' ? 'Make Student' : 'Make Admin') + '</button><button type="button" class="btn-xs ' + (blk ? 'is-ok' : 'is-danger') + '" data-ublock="' + esc(u.id) + '" data-val="' + (blk ? '0' : '1') + '">' + (blk ? 'Unblock' : 'Block') + '</button></div></div>';
          }).join('') : '<p>No matching users.</p>';

          host.querySelectorAll('[data-uxp]').forEach(function (b) {
            b.onclick = function () { api.adjustAdminUserXp(b.getAttribute('data-uxp'), 50, 'Admin bonus').then(function () { b.textContent = '+50 ✓'; }); };
          });
          host.querySelectorAll('[data-urole]').forEach(function (b) {
            b.onclick = function () { api.updateAdminUser(b.getAttribute('data-urole'), { role: b.getAttribute('data-next') }).then(loadAll); };
          });
          host.querySelectorAll('[data-ublock]').forEach(function (b) {
            b.onclick = function () { api.updateAdminUser(b.getAttribute('data-ublock'), { is_blocked: b.getAttribute('data-val') === '1' }).then(loadAll); };
          });
        }
        drawUsers('');
        d.getElementById('admin-user-q').oninput = function (e) { drawUsers(e.target.value); };
      }

      if (tab === 'queues') {
        var q = cache.queues || {};
        var groups = [['feedback', 'Feedback & Comments', q.feedback || []], ['help-requests', 'Help Requests', q.helpRequests || []], ['reports', 'Reports', q.reports || []]];
        view.innerHTML = groups.map(function (g) {
          return '<section class="admin-panel"><h3>' + g[1] + '</h3>' + (g[2].length ? g[2].map(function (x) {
            var st = x.status || 'open';
            return '<div class="vj-admin-user-row"><div><strong>' + esc(x.category || x.subject || x.report_type) + '</strong> <span class="vj-badge-status ' + (st === 'resolved' ? 'is-resolved' : 'is-open') + '">' + esc(st) + '</span><p style="margin:4px 0;font-size:13px">' + esc(x.message || x.details) + '</p></div><div class="vj-action-row"><button type="button" class="btn-xs is-ok" data-qpatch="' + g[0] + '" data-qid="' + esc(x.id) + '" data-st="' + (st === 'resolved' ? 'open' : 'resolved') + '">' + (st === 'resolved' ? 'Reopen' : 'Resolve') + '</button><button type="button" class="btn-xs is-danger" data-qdel="' + g[0] + '" data-qid="' + esc(x.id) + '">Delete</button></div></div>';
          }).join('') : '<p style="color:#64748b">None</p>') + '</section>';
        }).join('');
        view.querySelectorAll('[data-qpatch]').forEach(function (b) {
          b.onclick = function () { api.updateAdminQueue(b.getAttribute('data-qpatch'), b.getAttribute('data-qid'), b.getAttribute('data-st')).then(loadAll); };
        });
        view.querySelectorAll('[data-qdel]').forEach(function (b) {
          b.onclick = function () { api.deleteAdminItem(b.getAttribute('data-qdel'), b.getAttribute('data-qid')).then(loadAll); };
        });
      }

      if (tab === 'announce') {
        view.innerHTML =
          '<section class="admin-panel"><h2>🔔 Send Bell Notification (All Users)</h2><form id="admin-notice-form" class="auth-form"><input id="admin-notice-title" placeholder="Notification Title" required><textarea id="admin-notice-body" placeholder="Write announcement for all students…" rows="3" required></textarea><button class="btn pri" type="submit">Send to Bell</button><p id="admin-notice-msg" class="auth-message"></p></form></section>' +
          '<section class="admin-panel"><h2>📢 Global Top Notice Banner</h2><form id="admin-banner-form" class="auth-form"><input id="admin-banner-text" placeholder="e.g. New Class 12 Mock Test Live Today!"><label style="display:flex;align-items:center;gap:8px;margin:6px 0"><input type="checkbox" id="admin-banner-active" checked style="width:auto"> Show banner on website</label><button class="btn pri" type="submit">Update Top Banner</button><p id="admin-banner-msg" class="auth-message"></p></form></section>';
        d.getElementById('admin-notice-form').onsubmit = function (e) {
          e.preventDefault();
          api.sendAdminNotification(d.getElementById('admin-notice-title').value.trim(), d.getElementById('admin-notice-body').value.trim())
            .then(function () { msg('admin-notice-msg', 'Notification sent to all users!', false); d.getElementById('admin-notice-body').value = ''; })
            .catch(function (err) { msg('admin-notice-msg', friendly(err), true); });
        };
        d.getElementById('admin-banner-form').onsubmit = function (e) {
          e.preventDefault();
          api.setAdminBanner(d.getElementById('admin-banner-text').value.trim(), d.getElementById('admin-banner-active').checked)
            .then(function () { msg('admin-banner-msg', 'Top banner updated!', false); })
            .catch(function (err) { msg('admin-banner-msg', friendly(err), true); });
        };
      }

      if (tab === 'settings') {
        var st = (cache.cms && cache.cms.settings) || {};
        view.innerHTML =
          '<section class="admin-panel"><h2>⚙️ Global Site Settings</h2><form id="admin-set-form" class="auth-form">' +
            '<label style="display:flex;align-items:center;gap:8px"><input type="checkbox" id="set-maint"' + (st.maintenance ? ' checked' : '') + ' style="width:auto"> Maintenance Mode (Show notice to students)</label>' +
            '<input id="set-maint-msg" value="' + esc(st.maintenance_msg || '') + '" placeholder="Maintenance message">' +
            '<label style="display:flex;align-items:center;gap:8px"><input type="checkbox" id="set-guest"' + (st.allow_guest !== false ? ' checked' : '') + ' style="width:auto"> Allow Guest Access</label>' +
            '<label style="display:flex;align-items:center;gap:8px"><input type="checkbox" id="set-reg"' + (st.allow_register !== false ? ' checked' : '') + ' style="width:auto"> Allow New Student Signups</label>' +
            '<input id="set-feat-lbl" value="' + esc(st.featured_label || '') + '" placeholder="Featured highlight label (optional)">' +
            '<button class="btn pri" type="submit">Save Site Settings</button>' +
            '<p id="admin-set-msg" class="auth-message"></p>' +
          '</form></section>';
        d.getElementById('admin-set-form').onsubmit = function (e) {
          e.preventDefault();
          api.saveAdminSettings({
            maintenance: d.getElementById('set-maint').checked,
            maintenance_msg: d.getElementById('set-maint-msg').value.trim(),
            allow_guest: d.getElementById('set-guest').checked,
            allow_register: d.getElementById('set-reg').checked,
            featured_label: d.getElementById('set-feat-lbl').value.trim()
          }).then(function () { msg('admin-set-msg', 'Site settings saved!', false); loadAll(); })
            .catch(function (err) { msg('admin-set-msg', friendly(err), true); });
        };
      }
    }

    function loadAll() {
      Promise.all([
        api.getAdminOverview(),
        api.getAdminUsers(100, 0),
        api.getAdminQueues(),
        api.getAdminActivity().catch(function () { return { attempts: [], events: [] }; }),
        api.getAdminAnalytics().catch(function () { return { attempts7d: [], events7d: [], topDoubts: [], cmsCounts: {} }; }),
        api.getAdminCmsAll().catch(function () { return { papers: [], questions: [], chapters: [], settings: {} }; })
      ]).then(function (r) {
        cache.overview = r[0].overview || {};
        cache.users = r[1].users || [];
        cache.queues = r[2] || {};
        cache.activity = r[3] || { attempts: [], events: [] };
        cache.analytics = r[4] || {};
        cache.cms = r[5] || { papers: [], questions: [], chapters: [], settings: {} };
        var syncEl = d.getElementById('admin-sync');
        if (syncEl) syncEl.textContent = 'Cloudflare API connected · ' + new Date().toLocaleTimeString();
        renderAdminTab();
      }).catch(function (e) {
        var syncEl = d.getElementById('admin-sync');
        if (syncEl) syncEl.textContent = friendly(e);
      });
    }

    app.querySelectorAll('[data-atab]').forEach(function (b) {
      b.onclick = function () { switchTab(b.getAttribute('data-atab')); };
    });
    app.querySelectorAll('[data-atab-jump]').forEach(function (b) {
      b.onclick = function () { switchTab(b.getAttribute('data-atab-jump')); };
    });
    d.getElementById('admin-refresh').onclick = loadAll;
    d.getElementById('venu-admin-logout').onclick = logout;
    loadAll();
  }

  function enter(u) {
    user = u; guest = false; role = u && u.role || 'student';
    if (role === 'admin') { profile = { name: u.display_name || 'Admin', class: 'Admin', confirmed: true, avatar: '🛡️' }; w.VENU_PROFILE = profile; renderHeader(); adminDashboard(); return Promise.resolve(); }
    var cached = null; try { cached = JSON.parse(localStorage.getItem('venu.profile.' + u.id) || 'null'); } catch (_) {}
    return api.getProfile().then(function (r) {
      user = r.user || u;
      if (cached && cached.name && Number(cached.class) === Number(user.class_level)) {
        profile = Object.assign({}, cached, {
          avatar: user.avatar || cached.avatar || '🎓',
          photoUrl: user.photo_url || cached.photoUrl || '',
          age: user.age || cached.age || '',
          gender: user.gender || cached.gender || '',
          dob: user.dob || cached.dob || '',
          phone: user.phone || cached.phone || ''
        });
      } else {
        profile = {
          name: user.display_name || '', class: user.class_level || '', age: user.age || '',
          gender: user.gender || '', dob: user.dob || '', phone: user.phone || '',
          avatar: user.avatar || '🎓', photoUrl: user.photo_url || '',
          targetExam: user.target_exam || 'JEE Main', language: user.language || w.VENU_LANGUAGE || 'en'
        };
      }
      w.VENU_PROFILE = profile;
      if (!profile.name || ![11, 12].includes(Number(profile.class)) || !profile.confirmed) { profileView(false); return; }
      if (data.startSession) data.startSession(user).catch(function () {});
      w.VENU_AUTH_LOCKED = false; w.VENU_AUTH_SCREEN = ''; location.hash = pendingRoute || ((location.hash === '#login' || !location.hash) ? 'home' : location.hash.replace(/^#/, '')); pendingRoute = '';
      renderHeader();
      if (w.location && w.location.protocol === 'https:') fetchNotifications(true);
    }).catch(function (e) { api.clearSession(); user = null; loginView(friendly(e)); });
  }

  function logout() {
    if (data.endSession) data.endSession();
    var p = api.token() ? api.logout().catch(function () {}) : Promise.resolve();
    p.finally(function () {
      user = null; guest = false; profile = null; role = 'guest'; w.VENU_PROFILE = null; w.VENU_AUTH_LOCKED = true; w.VENU_AUTH_SCREEN = '';
      try { sessionStorage.removeItem('venu.guestMode'); sessionStorage.removeItem('venu.guestProfile'); } catch (_) {}
      location.hash = 'login'; loginView();
    });
  }

  function goHome() { w.VENU_AUTH_LOCKED = false; w.VENU_AUTH_SCREEN = ''; location.hash = 'home'; renderHeader(); }

  function guardRoute() {
    var h = (location.hash || '').replace(/^#/, '');
    if (guest && /^(mock|mock-|mock\d|t11|t12|pyq|instructions)/.test(h)) {
      guest = false; profile = null;
      try { sessionStorage.removeItem('venu.guestMode'); sessionStorage.removeItem('venu.guestProfile'); } catch (_) {}
      location.hash = 'login'; loginView(tr('Sign in to access Mock Tests and PYQs.', 'मॉक टेस्ट और PYQ के लिए लॉगिन करें।')); return;
    }
    if (!user && !guest && h !== 'login' && h !== 'signup' && h !== 'help') {
      var protectedRoute = /^(mock|mock-|mock\d|t11|t12|pyq|instructions)/.test(h);
      if (protectedRoute) pendingRoute = h;
      history.replaceState(null, '', location.pathname + location.search + '#login');
      loginView(protectedRoute ? tr('Sign in to access Mock Tests and PYQs.', 'मॉक टेस्ट और PYQ के लिए लॉगिन करें।') : ''); return;
    }
    if (h === 'help') { helpView(); return; }
    if (h === 'login') { if (user) goHome(); else loginView(); }
  }

  w.addEventListener('hashchange', guardRoute);
  w.addEventListener('venu:languagechange', function () {
    if (authScreen === 'login') loginView();
    else if (authScreen === 'signup') signupView();
    else if (authScreen === 'profile') profileView(guest);
    else if (authScreen === 'help') helpView();
    renderHeader();
  });

  w.VENU_AUTH = { get currentUser() { return user; }, get profile() { return profile; }, logout: logout };
  w.VENU_AUTH_READY = true;

  if (api.token()) {
    api.me().then(function (r) { return enter(r.user); }).catch(function () { api.clearSession(); loginView(); });
  } else {
    try {
      if (sessionStorage.getItem('venu.guestMode') === '1') {
        guest = true; profile = JSON.parse(sessionStorage.getItem('venu.guestProfile') || 'null');
        if (profile && profile.confirmed) {
          w.VENU_PROFILE = profile; w.VENU_AUTH_LOCKED = false; renderHeader();
          location.hash = location.hash || 'home';
          if (w.location && w.location.protocol === 'https:') fetchNotifications(true);
        } else profileView(true);
      } else loginView();
    } catch (_) { loginView(); }
  }
  renderHeader();
})(window, document);
