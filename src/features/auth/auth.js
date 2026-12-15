/* VenuJEE authentication UI backed exclusively by the Cloudflare API. */
(function (w, d) {
  'use strict';
  if (w.__VENU_AUTH_INIT__) return;
  w.__VENU_AUTH_INIT__ = true;
  var api = w.VENU_CLOUDFLARE_API, data = w.VENU_DATA || {}, app = d.getElementById('app');
  var user = null, profile = null, role = 'guest', guest = false, busy = false, authScreen = 'login', pendingNote = '', pendingRoute = '';
  var GOOGLE_CLIENT_ID = '701737721682-t7ngc8s97r2tg60rvqhlq0oc40bhft16.apps.googleusercontent.com';
  if (!api || !app) { console.error('Cloudflare sign-in could not start: API client or app mount missing.'); return; }
  function tr(en, hi) { return w.VENU_LANGUAGE === 'hi' ? hi : en; }
  function esc(v) { return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) { return ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]); }); }
  function msg(id, value, bad) { var el = d.getElementById(id); if (el) { el.textContent = value; el.className = 'auth-message' + (bad ? ' is-error' : ''); } }
  function setScreen(name) { authScreen = name; w.VENU_AUTH_SCREEN = name; w.VENU_AUTH_LOCKED = ['login','signup','profile','confirmation','dashboard'].indexOf(name) >= 0; }
  function friendly(e) {
    var c = e && e.code || '', hi = w.VENU_LANGUAGE === 'hi';
    var m = {
      INVALID_CREDENTIALS: hi ? 'ईमेल या पासवर्ड सही नहीं है।' : 'The email or password is incorrect.',
      EMAIL_ALREADY_REGISTERED: hi ? 'इस ईमेल से खाता पहले से बना है।' : 'An account already exists with this email.',
      INVALID_REGISTRATION: hi ? 'सही नाम, ईमेल और कम से कम 12 अक्षरों का पासवर्ड भरें।' : 'Enter a valid name and email, and use a password of at least 12 characters.',
      RATE_LIMITED: hi ? 'बहुत बार प्रयास हुए हैं। थोड़ी देर बाद कोशिश करें।' : 'Too many attempts. Please try again later.',
      UNAUTHENTICATED: hi ? 'सेशन समाप्त हो गया। दोबारा लॉगिन करें।' : 'Your session expired. Please sign in again.',
      FORBIDDEN: hi ? 'इस पेज के लिए Admin अनुमति चाहिए।' : 'Administrator access is required.'
    };
    return m[c] || (e && e.message) || (hi ? 'कृपया दोबारा कोशिश करें।' : 'Please try again.');
  }
  function userName() { return user && (user.display_name || user.email) || (profile && profile.name) || 'Student'; }
  function renderHeader() {
    var chip = d.getElementById('venu-profile-open');
    if (chip) { var t = chip.querySelector('.venu-name-txt'); if (t) t.textContent = user ? userName() : (guest && profile ? profile.name : 'Profile'); chip.onclick = function () { if (user || guest) profileMenu(); else { location.hash = 'login'; loginView(); } }; }
    var help = d.getElementById('venu-help-open'); if (help) help.onclick = helpView;
  }
  function vjBg() {
    return '<div class="vj-login-left"><div class="vj-atom-stage"><svg class="vj-atom-svg" viewBox="0 0 240 240" aria-hidden="true"><ellipse cx="120" cy="120" rx="92" ry="34" fill="none" stroke="#38bdf8" stroke-width="3"/><ellipse cx="120" cy="120" rx="92" ry="34" transform="rotate(60 120 120)" fill="none" stroke="#ec4899" stroke-width="3"/><ellipse cx="120" cy="120" rx="92" ry="34" transform="rotate(120 120 120)" fill="none" stroke="#f59e0b" stroke-width="3"/><circle cx="120" cy="120" r="14" fill="#38bdf8"/></svg></div><div class="vj-brand-big">Venu <i>JEE</i></div><p>STUDENT PORTAL ACCESS</p></div>';
  }
  function loginView(note) {
    setScreen('login'); renderHeader(); if (d.getElementById('pager')) d.getElementById('pager').hidden = true;
    app.innerHTML = '<section class="in auth-wrap"><div class="vj-login-split">' + vjBg() + '<div class="vj-login-right"><div class="vj-login-inner"><p class="auth-kicker">STUDENT PORTAL ACCESS</p><h1>'+tr('Welcome to Venu JEE!','Venu JEE में आपका स्वागत है!')+'</h1><p class="auth-lead">'+tr('Sign in with your Cloudflare-backed account or continue as a guest.','अपने खाते से लॉगिन करें या अतिथि के रूप में आगे बढ़ें।')+'</p><form id="venu-login-form" class="auth-form"><label>'+tr('Email address','ईमेल पता')+'</label><input id="venu-email" type="email" required maxlength="254" autocomplete="username"><label>'+tr('Password','पासवर्ड')+'</label><input id="venu-password" type="password" required maxlength="128" autocomplete="current-password"><button class="btn pri auth-submit" type="submit">'+tr('Sign in','लॉगिन करें')+'</button><p id="venu-auth-message" class="auth-message" role="status">'+esc(note || '')+'</p></form><div class="auth-links"><button type="button" id="venu-signup-open">'+tr('Create account','खाता बनाएँ')+'</button></div><div id="venu-google-btn" style="display:flex;justify-content:center;margin:12px 0 4px"></div><div class="auth-divider">OR</div><button class="btn auth-guest" type="button" id="venu-guest">'+tr('Continue as Guest','अतिथि के रूप में आगे बढ़ें')+'</button><p class="auth-foot">'+tr('Guest data stays on this device session and is not uploaded.','अतिथि डेटा केवल इस डिवाइस के मौजूदा सेशन में रहता है।')+'</p></div></div></div></section>';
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
    app.innerHTML = '<section class="in auth-wrap"><div class="auth-card"><p class="auth-kicker">VENU JEE · CLOUDFLARE ACCOUNT</p><h1>'+tr('Create your account','अपना खाता बनाएँ')+'</h1><form id="venu-signup-form" class="auth-form"><label>'+tr('Full name','पूरा नाम')+'</label><input id="venu-new-name" required minlength="2" maxlength="80" autocomplete="name"><label>'+tr('Email address','ईमेल पता')+'</label><input id="venu-new-email" type="email" required maxlength="254" autocomplete="email"><label>'+tr('Class','कक्षा')+'</label><select id="venu-new-class" class="sel" required><option value="">'+tr('Choose class','कक्षा चुनें')+'</option><option value="11">Class 11</option><option value="12">Class 12</option></select><label>'+tr('Password (12–128 characters)','पासवर्ड (12–128 अक्षर)')+'</label><input id="venu-new-password" type="password" minlength="12" maxlength="128" required autocomplete="new-password"><button class="btn pri auth-submit" type="submit">'+tr('Create account','खाता बनाएँ')+'</button><p id="venu-auth-message" class="auth-message"></p></form><p class="auth-foot"><button type="button" id="venu-back-login">'+tr('Back to sign in','लॉगिन पर वापस जाएँ')+'</button></p></div></section>';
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
    app.innerHTML = '<section class="in auth-wrap"><div class="auth-card"><p class="auth-kicker">VENU JEE · STUDENT PROFILE</p><h1>'+tr('Complete Your Student Profile','अपनी विद्यार्थी प्रोफ़ाइल पूरी करें')+'</h1><p class="auth-lead">'+tr('Confirm your details before opening the study area.','स्टडी एरिया खोलने से पहले अपनी जानकारी की पुष्टि करें।')+'</p><form id="venu-profile-form" class="auth-form"><label>'+tr('Full name','पूरा नाम')+'</label><input id="venu-student-name" required minlength="2" maxlength="80" value="'+esc(old.name || (user && user.display_name) || '')+'"><label>'+tr('Age','उम्र')+'</label><input id="venu-student-age" type="number" min="10" max="30" required value="'+esc(old.age || '')+'"><label>'+tr('Class','कक्षा')+'</label><select id="venu-student-class" class="sel" required><option value="11" '+(Number(cls)===11?'selected':'')+'>Class 11</option><option value="12" '+(Number(cls)===12?'selected':'')+'>Class 12</option></select><label>'+tr('Target Exam','लक्ष्य परीक्षा')+'</label><select id="venu-student-exam" class="sel"><option>JEE Main</option><option>JEE Advanced</option><option>Board + Olympiad</option></select><label>'+tr('Preferred Language','पसंदीदा भाषा')+'</label><select id="venu-student-lang" class="sel"><option value="en">English</option><option value="hi">हिंदी (Hindi)</option></select><button class="btn pri auth-submit" type="submit">'+tr('Review & Continue','जाँचें और आगे बढ़ें')+'</button><p id="venu-auth-message" class="auth-message"></p></form><button class="btn auth-submit" id="venu-profile-back" type="button">'+tr('Sign out','लॉग आउट')+'</button></div></section>';
    d.getElementById('venu-profile-form').onsubmit = function (e) {
      e.preventDefault();
      var name=d.getElementById('venu-student-name').value.trim(), age=Number(d.getElementById('venu-student-age').value), cl=Number(d.getElementById('venu-student-class').value);
      if(name.length<2 || age<10 || age>30 || [11,12].indexOf(cl)<0) { msg('venu-auth-message',tr('Enter valid profile details.','सही जानकारी भरें।'),true); return; }
      profile={name:name,age:age,class:cl,targetExam:d.getElementById('venu-student-exam').value,language:d.getElementById('venu-student-lang').value,confirmed:false};
      if(isGuest) { try { sessionStorage.setItem('venu.guestProfile',JSON.stringify(profile)); } catch (_) {} }
      else { api.updateProfile({displayName:name,classLevel:cl}).then(function(r){user=r.user; confirmationView(false);}).catch(function(e){msg('venu-auth-message',friendly(e),true);}); return; }
      confirmationView(true);
    };
    d.getElementById('venu-profile-back').onclick = logout;
  }
  function confirmationView(isGuest) {
    setScreen('confirmation');
    app.innerHTML = '<section class="in auth-wrap"><div class="auth-card"><p class="auth-kicker">STEP 3 · CONFIRMATION</p><h1>'+tr('Ready to Start, ','शुरू करने के लिए तैयार, ')+esc((profile.name||'Student').split(' ')[0])+'!</h1><p class="auth-lead">'+tr('Review your student profile before entering Venu JEE.','Venu JEE खोलने से पहले अपनी जानकारी जाँचें।')+'</p><div class="vj-summary-card"><div class="vj-summary-row"><span>Name</span><strong>'+esc(profile.name)+'</strong></div><div class="vj-summary-row"><span>Age</span><strong>'+esc(profile.age)+'</strong></div><div class="vj-summary-row"><span>Class</span><strong>'+esc(profile.class)+'</strong></div><div class="vj-summary-row"><span>Target</span><strong>'+esc(profile.targetExam)+'</strong></div></div><button class="btn pri auth-submit" id="venu-confirm" type="button">'+tr('Confirm & Start Learning','पुष्टि करें और पढ़ाई शुरू करें')+'</button><button class="btn auth-submit" id="venu-edit-details" type="button">'+tr('Edit Details','विवरण बदलें')+'</button></div></section>';
    d.getElementById('venu-edit-details').onclick = function () { profileView(isGuest); };
    d.getElementById('venu-confirm').onclick = function () {
      try { if(isGuest) sessionStorage.setItem('venu.guestProfile',JSON.stringify(Object.assign({},profile,{confirmed:true}))); else localStorage.setItem('venu.profile.'+user.id,JSON.stringify(Object.assign({},profile,{confirmed:true}))); } catch (_) {}
      profile.confirmed=true; w.VENU_PROFILE=profile; guest=!!isGuest; role=guest?'guest':(user.role||'student');
      if(!guest && data.recordEvent) data.recordEvent('profile_confirmed',{classLevel:profile.class}).catch(function(){});
      if(data.startSession) data.startSession(user || {isGuest:true}).catch(function(){});
      w.VENU_AUTH_LOCKED=false; w.VENU_AUTH_SCREEN=''; location.hash='home'; renderHeader();
    };
  }
  function profileMenu() {
    setScreen('profileMenu'); renderHeader();
    app.innerHTML='<section class="in auth-wrap"><div class="auth-card"><p class="auth-kicker">VENU JEE · PROFILE</p><h1>'+esc(profile && profile.name || userName())+'</h1><p>'+tr('Class: ','कक्षा: ')+esc(profile && profile.class || (user && user.class_level) || 'Guest')+'</p><p>'+esc(user && user.email || tr('Guest session','अतिथि सेशन'))+'</p><button class="btn pri auth-submit" id="venu-profile-edit">'+tr('Edit profile','प्रोफ़ाइल बदलें')+'</button><button class="btn auth-submit" id="venu-profile-logout">'+tr('Sign out','लॉग आउट')+'</button></div></section>';
    d.getElementById('venu-profile-edit').onclick=function(){profileView(guest);};
    d.getElementById('venu-profile-logout').onclick=logout;
  }
  function helpView() {
    setScreen('help');
    app.innerHTML='<section class="in auth-wrap"><div class="auth-card"><p class="auth-kicker">VENU JEE</p><h1>'+tr('Help and report a problem','सहायता और समस्या की रिपोर्ट')+'</h1><form id="venu-help-form" class="auth-form"><label>'+tr('Request type','अनुरोध का प्रकार')+'</label><select id="venu-help-type" class="sel"><option value="help">Help request</option><option value="report">Report a problem</option><option value="feedback">Feedback</option></select><label>'+tr('Subject','विषय')+'</label><input id="venu-help-subject" maxlength="160" required><label>'+tr('Describe your issue','अपनी समस्या बताएँ')+'</label><textarea id="venu-help-message" rows="5" maxlength="5000" required></textarea><button class="btn pri auth-submit" type="submit">'+tr('Send','भेजें')+'</button><p id="venu-auth-message" class="auth-message"></p></form><p class="auth-foot"><button type="button" id="venu-help-home">Back to Home</button></p></div></section>';
    d.getElementById('venu-help-home').onclick=goHome;
    d.getElementById('venu-help-form').onsubmit=function(e){
      e.preventDefault(); if(!user){msg('venu-auth-message',tr('Sign in to send a request.','अनुरोध भेजने के लिए लॉगिन करें।'),true);return;}
      var type=d.getElementById('venu-help-type').value, subject=d.getElementById('venu-help-subject').value.trim(), body=d.getElementById('venu-help-message').value.trim(), send;
      if(body.length<5){msg('venu-auth-message',tr('Please add more detail.','कृपया अधिक जानकारी लिखें।'),true);return;}
      if(type==='report') send=api.sendReport(subject || 'website_issue',body);
      else if(type==='feedback') send=api.sendFeedback(subject || 'general',body);
      else send=api.sendHelpRequest(subject,body);
      send.then(function(){msg('venu-auth-message',tr('Your message has been sent.','आपका संदेश भेज दिया गया है।'),false);d.getElementById('venu-help-message').value='';}).catch(function(e){msg('venu-auth-message',friendly(e),true);});
    };
  }
  function adminDashboard() {
    setScreen('dashboard');
    app.innerHTML='<section class="in admin-wrap"><div class="admin-head"><div><p class="auth-kicker">VENU JEE · CLOUDFLARE ADMIN</p><h1>Admin Dashboard</h1><p id="admin-sync">Loading…</p></div><div><button class="btn" id="admin-refresh">Refresh</button> <button class="btn" id="venu-admin-logout">Logout</button></div></div><div class="admin-grid"><article class="admin-stat"><span>Active users</span><strong id="admin-users">…</strong></article><article class="admin-stat"><span>Active sessions</span><strong id="admin-sessions">…</strong></article><article class="admin-stat"><span>Open feedback</span><strong id="admin-feedback">…</strong></article><article class="admin-stat"><span>Help requests</span><strong id="admin-help">…</strong></article><article class="admin-stat"><span>Reports</span><strong id="admin-reports">…</strong></article><article class="admin-stat"><span>Test attempts</span><strong id="admin-tests">…</strong></article></div><section class="admin-panel"><h2>Registered users</h2><div id="admin-user-list">Loading…</div></section><section class="admin-panel"><h2>Support queues</h2><div id="admin-queues">Loading…</div></section><section class="admin-panel"><h2>Send announcement</h2><form id="admin-notice-form" class="auth-form"><input id="admin-notice-title" placeholder="Title" required><textarea id="admin-notice-body" placeholder="Message" required></textarea><button class="btn pri" type="submit">Send notification</button><p id="admin-notice-msg" class="auth-message"></p></form></section></section>';
    function load() {
      Promise.all([api.getAdminOverview(),api.getAdminUsers(50,0),api.getAdminQueues()]).then(function(r){
        var o=r[0].overview||{}, us=r[1].users||[], q=r[2];
        function put(id,v){var el=d.getElementById(id);if(el)el.textContent=v==null?0:v;}
        put('admin-users',o.active_users);put('admin-sessions',o.active_sessions);put('admin-feedback',o.open_feedback);put('admin-help',o.open_help_requests);put('admin-reports',o.open_reports);put('admin-tests',Number(o.test_attempts||0)+Number(o.pyq_attempts||0));
        d.getElementById('admin-sync').textContent='Cloudflare API connected · '+new Date().toLocaleString();
        d.getElementById('admin-user-list').innerHTML=us.length?us.map(function(x){return '<p>'+esc(x.display_name)+' · '+esc(x.email)+' · Class '+esc(x.class_level||'—')+' · '+esc(x.role)+'</p>';}).join(''):'No users found.';
        var rows=[['Feedback',q.feedback||[]],['Help requests',q.helpRequests||[]],['Reports',q.reports||[]]];
        d.getElementById('admin-queues').innerHTML=rows.map(function(group){return '<h3>'+group[0]+'</h3>'+ (group[1].length?group[1].map(function(x){return '<article class="admin-item"><b>'+esc(x.category||x.subject||x.report_type)+'</b><p>'+esc(x.message||x.details)+'</p><small>'+esc(x.status)+'</small></article>';}).join(''):'<p>None</p>');}).join('');
      }).catch(function(e){d.getElementById('admin-sync').textContent=friendly(e);});
    }
    d.getElementById('admin-refresh').onclick=load;d.getElementById('venu-admin-logout').onclick=logout;
    d.getElementById('admin-notice-form').onsubmit=function(e){e.preventDefault();api.sendAdminNotification(d.getElementById('admin-notice-title').value.trim(),d.getElementById('admin-notice-body').value.trim()).then(function(){msg('admin-notice-msg','Notification sent.',false);}).catch(function(e){msg('admin-notice-msg',friendly(e),true);});};
    load();
  }
  function helpGate() { return /^(mock|mock-|mock\d|t11|t12|pyq|instructions)/.test((location.hash||'').replace(/^#/,'')); }
  function enter(u, newlyRegistered) {
    user=u; guest=false; role=u && u.role || 'student';
    if(role==='admin'){ profile={name:u.display_name||'Admin',class:'Admin',confirmed:true}; w.VENU_PROFILE=profile; adminDashboard(); return Promise.resolve(); }
    var cached=null;try{cached=JSON.parse(localStorage.getItem('venu.profile.'+u.id)||'null');}catch(_){}
    return api.getProfile().then(function(r){
      user=r.user||u;
      if(cached && cached.name && Number(cached.class)===Number(user.class_level)){profile=cached;}
      else profile={name:user.display_name||'',class:user.class_level||'',age:'',targetExam:'JEE Main',language:w.VENU_LANGUAGE||'en'};
      w.VENU_PROFILE=profile;
      if(!profile.name || ![11,12].includes(Number(profile.class)) || !profile.confirmed){profileView(false);return;}
      if(data.startSession)data.startSession(user).catch(function(){});
      w.VENU_AUTH_LOCKED=false;w.VENU_AUTH_SCREEN='';renderHeader();
      if(pendingRoute){var target=pendingRoute;pendingRoute='';location.hash=target;}else if(location.hash==='#login'||!location.hash)location.hash='home';
    }).catch(function(e){api.clearSession();user=null;loginView(friendly(e));});
  }
  function logout() {
    if(data.endSession)data.endSession();
    var p=api.token()?api.logout().catch(function(){}):Promise.resolve();
    p.finally(function(){user=null;guest=false;profile=null;role='guest';w.VENU_PROFILE=null;w.VENU_AUTH_LOCKED=true;w.VENU_AUTH_SCREEN='';try{sessionStorage.removeItem('venu.guestMode');sessionStorage.removeItem('venu.guestProfile');}catch(_){}location.hash='login';loginView();});
  }
  function goHome(){w.VENU_AUTH_LOCKED=false;w.VENU_AUTH_SCREEN='';location.hash='home';renderHeader();}
  function guardRoute() {
    var h=(location.hash||'').replace(/^#/,'');
    if(guest && /^(mock|mock-|mock\d|t11|t12|pyq|instructions)/.test(h)){guest=false;profile=null;try{sessionStorage.removeItem('venu.guestMode');sessionStorage.removeItem('venu.guestProfile');}catch(_){}location.hash='login';loginView(tr('Sign in to access Mock Tests and PYQs.','मॉक टेस्ट और PYQ के लिए लॉगिन करें।'));return;}
    if(!user&&!guest&&h!=='login'&&h!=='signup'&&h!=='help'){var protectedRoute=/^(mock|mock-|mock\\d|t11|t12|pyq|instructions)/.test(h);if(protectedRoute)pendingRoute=h;history.replaceState(null,'',location.pathname+location.search+'#login');loginView(protectedRoute?tr('Sign in to access Mock Tests and PYQs.','मॉक टेस्ट और PYQ के लिए लॉगिन करें।'):'');return;}
    if(h==='help'){helpView();return;}
    if(h==='login'){if(user){goHome();}else loginView();}
  }
  w.addEventListener('hashchange',guardRoute);
  w.addEventListener('venu:languagechange',function(){if(authScreen==='login')loginView();else if(authScreen==='signup')signupView();else if(authScreen==='profile')profileView(guest);else if(authScreen==='help')helpView();renderHeader();});
  w.VENU_AUTH={get currentUser(){return user;},get profile(){return profile;},logout:logout};
  w.VENU_AUTH_READY=true;
  if(api.token()){api.me().then(function(r){return enter(r.user);}).catch(function(){api.clearSession();loginView();});}
  else {try{if(sessionStorage.getItem('venu.guestMode')==='1'){guest=true;profile=JSON.parse(sessionStorage.getItem('venu.guestProfile')||'null');if(profile&&profile.confirmed){w.VENU_PROFILE=profile;w.VENU_AUTH_LOCKED=false;renderHeader();location.hash=location.hash||'home';}else profileView(true);}else loginView();}catch(_){loginView();}}
  renderHeader();
})(window, document);
