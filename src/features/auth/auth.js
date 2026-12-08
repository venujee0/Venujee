(function(w,d){
'use strict';
if(w.__VENU_AUTH_INIT__)return;w.__VENU_AUTH_INIT__=true;
var fb=w.VENU_FIREBASE,auth,db,app,busy=false,profile=null,role='user',guest=false,activeMethod='unknown',authReady=false,recaptchaReady=false,pendingLoginNote='';
if(!fb||!fb.ready||!fb.auth||!fb.db){console.error('VenuJEE sign-in service is unavailable');return;}
auth=fb.auth;db=fb.db;app=d.getElementById('app');renderHeader();
var data=w.VENU_DATA||{},providers=w.VENU_AUTH_PROVIDERS||{},authScreen='login',authScreenArg=null;
function tr(en,hi){return w.VENU_LANGUAGE==='hi'?hi:en;}
function markScreen(name,arg){authScreen=name;authScreenArg=arg;w.VENU_AUTH_SCREEN=name;w.VENU_AUTH_LOCKED=['login','signup','profile','confirmation','dashboard'].indexOf(name)>-1;try{if(name==='help'||name==='profileMenu')sessionStorage.setItem('venu.view',name);else if(name==='login'||name==='signup'||name==='profile'||name==='confirmation')sessionStorage.setItem('venu.view',name);}catch(e){}}

function esc(v){return String(v==null?'':v).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function msg(id,s,bad){var e=d.getElementById(id);if(e){e.textContent=s;e.className='auth-message'+(bad?' is-error':'');}}
function userRef(u){return db.collection('users').doc(u.uid);}
function adminCheck(u){return db.collection('admins').doc(u.uid).get().then(function(x){return x.exists&&x.data().role==='admin';});}
function methodOf(u){return activeMethod!=='unknown'?activeMethod:(providers.method?providers.method(u):u.isAnonymous?'guest':'email');}
function friendly(x){var c=x&&x.code||'',hi=w.VENU_LANGUAGE==='hi',m={'auth/invalid-email':hi?'ईमेल पता सही नहीं है।':'The email address is invalid.','auth/user-not-found':hi?'इस ईमेल का खाता नहीं मिला।':'No account was found for this email.','auth/wrong-password':hi?'पासवर्ड गलत है।':'The password is incorrect.','auth/invalid-credential':hi?'ईमेल या पासवर्ड गलत है।':'The email or password is incorrect.','auth/email-already-in-use':hi?'इस ईमेल से खाता पहले से बना है।':'An account already exists with this email.','auth/weak-password':hi?'पासवर्ड कम से कम 6 अक्षरों का होना चाहिए।':'Use a password with at least 6 characters.','auth/too-many-requests':hi?'बहुत बार प्रयास किए गए। थोड़ी देर बाद कोशिश करें।':'Too many attempts. Please try again later.','auth/network-request-failed':hi?'इंटरनेट कनेक्शन जाँचें।':'Check your internet connection.','auth/popup-closed-by-user':hi?'Google लॉगिन रद्द हो गया।':'Google sign-in was cancelled.','auth/unauthorized-domain':hi?'वेबसाइट का डोमेन अधिकृत नहीं है।':'This website domain is not authorised.','auth/operation-not-allowed':hi?'यह लॉगिन तरीका अभी उपलब्ध नहीं है।':'This sign-in method is not enabled.'};return m[c]||String(x&&x.message||(hi?'कृपया दोबारा कोशिश करें।':'Please try again.'));}
function setLoginMethod(v){activeMethod=v;try{sessionStorage.setItem('venu.loginMethod',v);}catch(e){}}
function getLoginMethod(u){var v=activeMethod;try{v=v==='unknown'?(sessionStorage.getItem('venu.loginMethod')||'unknown'):v;}catch(e){}if(v==='unknown')v=providers.method?providers.method(u):(u.isAnonymous?'guest':'email');activeMethod=v;return v;}
function vjAtomSvg(compact){
 return '<div class="vj-atom-stage'+(compact?' is-compact':'')+'"><svg class="vj-atom-svg" viewBox="0 0 240 240" aria-hidden="true"><defs><linearGradient id="vjGrad" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#38bdf8"/><stop offset="50%" stop-color="#ec4899"/><stop offset="100%" stop-color="#f59e0b"/></linearGradient></defs><g class="vj-orbit-1"><ellipse cx="120" cy="120" rx="92" ry="34" fill="none" stroke="url(#vjGrad)" stroke-width="2.6"/><circle cx="212" cy="120" r="6" fill="#38bdf8"/></g><g class="vj-orbit-2"><ellipse cx="120" cy="120" rx="92" ry="34" transform="rotate(60 120 120)" fill="none" stroke="url(#vjGrad)" stroke-width="2.6"/><circle cx="74" cy="40" r="6" fill="#ec4899"/></g><g class="vj-orbit-3"><ellipse cx="120" cy="120" rx="92" ry="34" transform="rotate(120 120 120)" fill="none" stroke="url(#vjGrad)" stroke-width="2.6"/><circle cx="74" cy="200" r="6" fill="#f59e0b"/></g><circle class="vj-nucleus" cx="120" cy="120" r="14" fill="url(#vjGrad)"/></svg></div>';
}
function vjBgDoodles(){
 return '<svg class="vj-bg-doodles" viewBox="0 0 420 520" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.6"><line x1="85" y1="10" x2="55" y2="95"/><line x1="85" y1="10" x2="115" y2="95" stroke-dasharray="4,3"/><circle cx="55" cy="105" r="11"/><circle cx="115" cy="105" r="11"/><path d="M310,45 L330,45 L330,85 L360,145 L280,145 L310,85 Z"/><path d="M295,120 Q320,112 345,120"/><rect x="35" y="385" width="76" height="58" rx="4"/><line x1="73" y1="385" x2="73" y2="443"/><polygon points="335,380 370,400 370,440 335,460 300,440 300,400"/><circle cx="335" cy="420" r="16"/></g></svg>';
}
function loginView(note){
 markScreen('login',note||'');
 renderHeader();
 var hi=w.VENU_LANGUAGE==='hi';
 d.getElementById('pager').hidden=true;
 var atomSvg='<svg class="vj-atom-svg" viewBox="0 0 240 240" aria-hidden="true"><defs><linearGradient id="vjGrad" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#38bdf8"/><stop offset="50%" stop-color="#ec4899"/><stop offset="100%" stop-color="#f59e0b"/></linearGradient></defs><g class="vj-orbit-1"><ellipse cx="120" cy="120" rx="92" ry="34" fill="none" stroke="url(#vjGrad)" stroke-width="2.6"/><circle cx="212" cy="120" r="6" fill="#38bdf8"/></g><g class="vj-orbit-2"><ellipse cx="120" cy="120" rx="92" ry="34" transform="rotate(60 120 120)" fill="none" stroke="url(#vjGrad)" stroke-width="2.6"/><circle cx="74" cy="40" r="6" fill="#ec4899"/></g><g class="vj-orbit-3"><ellipse cx="120" cy="120" rx="92" ry="34" transform="rotate(120 120 120)" fill="none" stroke="url(#vjGrad)" stroke-width="2.6"/><circle cx="74" cy="200" r="6" fill="#f59e0b"/></g><circle class="vj-nucleus" cx="120" cy="120" r="14" fill="url(#vjGrad)"/></svg>';
 var bgDoodles='<svg class="vj-bg-doodles" viewBox="0 0 420 520" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.6"><line x1="85" y1="10" x2="55" y2="95"/><line x1="85" y1="10" x2="115" y2="95" stroke-dasharray="4,3"/><circle cx="55" cy="105" r="11"/><circle cx="115" cy="105" r="11"/><path d="M310,45 L330,45 L330,85 L360,145 L280,145 L310,85 Z"/><path d="M295,120 Q320,112 345,120"/><rect x="35" y="385" width="76" height="58" rx="4"/><line x1="73" y1="385" x2="73" y2="443"/><polygon points="335,380 370,400 370,440 335,460 300,440 300,400"/><circle cx="335" cy="420" r="16"/></g></svg>';
 var gIcon='<svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>';
 app.innerHTML='<section class="in auth-wrap"><div class="vj-login-split"><div class="vj-login-left"><div class="vj-atom-stage">'+atomSvg+'</div><div class="vj-brand-big">Venu <i>JEE</i></div><p style="margin:0;opacity:.88;font-size:14px;letter-spacing:.08em;font-weight:700">'+tr('STUDENT PORTAL ACCESS','स्टूडेंट पोर्टल एक्सेस')+'</p><p style="margin:12px 0 0;opacity:.76;font-size:13px;max-width:30ch">'+tr('92 Chapters · 27,600+ Unique Questions · Interactive 3D & AI Tutor','92 अध्याय · 27,600+ अद्वितीय प्रश्न · इंटरैक्टिव 3D व AI ट्यूटर')+'</p></div><div class="vj-login-right">'+bgDoodles+'<div class="vj-login-inner"><p class="auth-kicker" style="margin-bottom:4px">'+tr('STUDENT PORTAL ACCESS','स्टूडेंट पोर्टल एक्सेस')+'</p><h1 style="margin:0 0 6px">'+tr('Welcome to Venu JEE!','Venu JEE में आपका स्वागत है!')+'</h1><p class="auth-lead" style="margin-bottom:14px">'+tr('Sign in with your account, or continue as a guest.','अपने खाते से लॉगिन करें या अतिथि के रूप में आगे बढ़ें।')+'</p><button class="btn auth-submit vj-google-btn" type="button" id="venu-google">'+gIcon+'<span>'+tr('Continue with Google','Google से आगे बढ़ें')+'</span></button><div class="auth-divider">'+tr('OR','या')+'</div><form id="venu-login-form" class="auth-form"><label for="venu-email">'+tr('Email address','ईमेल पता')+'</label><input id="venu-email" type="email" autocomplete="username" required maxlength="254" placeholder="you@example.com"><label for="venu-password">'+tr('Password','पासवर्ड')+'</label><div class="vj-pw-wrap"><input id="venu-password" type="password" autocomplete="current-password" required minlength="6" placeholder="'+tr('Password','पासवर्ड')+'"><button type="button" class="vj-pw-eye" id="venu-pw-eye" aria-label="Show password">👁</button></div><button class="btn pri auth-submit" type="submit">'+tr('Sign in with email','ईमेल से लॉगिन करें')+'</button><p id="venu-auth-message" class="auth-message" role="status">'+esc(note||'')+'</p></form><div class="auth-links"><button type="button" id="venu-forgot">'+tr('Forgot password?','पासवर्ड भूल गए?')+'</button><button type="button" id="venu-signup-open">'+tr('Create account','खाता बनाएँ')+'</button></div><div class="auth-divider">'+tr('OR','या')+'</div><button class="btn auth-guest" type="button" id="venu-guest">'+tr('Continue as Guest','अतिथि के रूप में आगे बढ़ें')+'</button><p class="auth-foot auth-credit">'+tr('Created by Vaibhav — Author & Editor','निर्माता: वैभव — लेखक एवं संपादक')+'</p></div></div></div></section>';
 var eye=d.getElementById('venu-pw-eye'),pw=d.getElementById('venu-password');if(eye&&pw){eye.onclick=function(){var show=pw.type==='password';pw.type=show?'text':'password';eye.textContent=show?'🙈':'👁';};}
 d.getElementById('venu-login-form').onsubmit=function(e){e.preventDefault();if(busy)return;busy=true;setLoginMethod('email');var b=this.querySelector('button[type=submit]');b.disabled=true;auth.setPersistence(w.firebase.auth.Auth.Persistence.LOCAL).then(function(){return auth.signInWithEmailAndPassword(d.getElementById('venu-email').value.trim(),d.getElementById('venu-password').value);}).catch(function(x){msg('venu-auth-message',friendly(x),true);}).finally(function(){busy=false;b.disabled=false;});};
 d.getElementById('venu-signup-open').onclick=signupView;
 d.getElementById('venu-forgot').onclick=function(){var email=d.getElementById('venu-email').value.trim();if(!email){msg('venu-auth-message',tr('Enter your email address first.','पहले अपना ईमेल पता लिखें।'),true);return;}auth.sendPasswordResetEmail(email).then(function(){msg('venu-auth-message',tr('Password reset email sent. Check your inbox.','पासवर्ड बदलने का ईमेल भेज दिया गया है। अपना इनबॉक्स देखें।'),false);}).catch(function(x){msg('venu-auth-message',friendly(x),true);});};
 d.getElementById('venu-google').onclick=function(){if(busy)return;busy=true;setLoginMethod('google');this.disabled=true;providers.google().catch(function(x){msg('venu-auth-message',friendly(x),true);}).finally(function(){busy=false;var b=d.getElementById('venu-google');if(b)b.disabled=false;});};
 d.getElementById('venu-guest').onclick=function(){if(busy)return;busy=true;var b=this;b.disabled=true;setLoginMethod('guest');auth.setPersistence(w.firebase.auth.Auth.Persistence.SESSION).then(function(){return auth.signInAnonymously();}).catch(function(x){msg('venu-auth-message',friendly(x),true);}).finally(function(){busy=false;b.disabled=false;});};
}
function signupView(){
 markScreen('signup');
 app.innerHTML='<section class="in auth-wrap"><div class="auth-card"><p class="auth-kicker">VENU JEE</p><h1>'+tr('Create your account','अपना खाता बनाएँ')+'</h1><form id="venu-signup-form" class="auth-form"><label>'+tr('Email address','ईमेल पता')+'</label><input id="venu-new-email" type="email" required autocomplete="email"><label>'+tr('Password','पासवर्ड')+'</label><input id="venu-new-password" type="password" minlength="6" required autocomplete="new-password"><button class="btn pri auth-submit" type="submit">'+tr('Create account','खाता बनाएँ')+'</button><p id="venu-auth-message" class="auth-message"></p></form><p class="auth-foot"><button type="button" id="venu-back-login">'+tr('Back to sign in','लॉगिन पर वापस जाएँ')+'</button></p></div></section>';
 d.getElementById('venu-signup-form').onsubmit=function(e){e.preventDefault();if(busy)return;busy=true;setLoginMethod('email');var b=this.querySelector('button[type=submit]');b.disabled=true;auth.setPersistence(w.firebase.auth.Auth.Persistence.LOCAL).then(function(){return auth.createUserWithEmailAndPassword(d.getElementById('venu-new-email').value.trim(),d.getElementById('venu-new-password').value);}).catch(function(x){msg('venu-auth-message',friendly(x),true);}).finally(function(){busy=false;b.disabled=false;});};
 d.getElementById('venu-back-login').onclick=function(){loginView();};
}
function enter(u){
 authReady=true;pendingLoginNote='';guest=!!u.isAnonymous;
 return adminCheck(u).then(function(isAdmin){
  role=isAdmin?'admin':guest?'guest':'user';
  if(isAdmin){profile={name:u.displayName||u.email||'Admin',class:'Admin',confirmed:true};w.VENU_PROFILE=profile;dashboard(u);return;}
  if(guest){
   try{profile=JSON.parse(sessionStorage.getItem('venu.guestProfile')||localStorage.getItem('venu.savedProfile')||'null');}catch(e){profile=null;}
   w.VENU_PROFILE=profile;
   if(!profile||!profile.name||![11,12].includes(Number(profile.class))){profileView(true);return;}
   if(profile.confirmed!==true){confirmationView(true);return;}
   profile.confirmed=true;
  }else{
   return userRef(u).get().then(function(doc){
    profile=doc.exists?doc.data():null;w.VENU_PROFILE=profile;try{if(profile&&profile.name)localStorage.setItem('venu.savedProfile',JSON.stringify(profile));}catch(e){}
    if(!profile||!profile.name||![11,12].includes(Number(profile.class))){try{var draft=JSON.parse(sessionStorage.getItem('venu.profileDraft')||'null');if(draft&&draft.name&&[11,12].includes(Number(draft.class))&&draft.confirmed===false){profile=draft;w.VENU_PROFILE=profile;confirmationView(false);return;}}catch(e){}profileView(false);return;}
    if(profile.confirmed!==true){profileView(false);return;}
    profile.confirmed=true;
   });
  }
  w.VENU_PROFILE=profile;
  if(guest&&/^(mock|mock-|mock\\d|t(11|12)|pyq|instructions)/.test(location.hash.replace(/^#/,''))){logout(tr('Sign in with your account to access Mock Tests and PYQs.','मॉक टेस्ट और पिछले वर्षों के प्रश्नों के लिए अपने खाते से लॉगिन करें।'));return;}
  if(data.startSession)data.startSession(u,guest?'guest':getLoginMethod(u)).catch(function(e){console.warn('Session tracking unavailable',e);});
  renderHeader();
  var view='';try{view=sessionStorage.getItem('venu.view')||'';}catch(e){}
  if(location.hash==='#login'||location.hash===''||location.hash==='#profile'||location.hash==='#confirmation'){location.hash='home';}
  if(view==='help'){helpView();return;}
  if(view==='profileMenu'){profileMenu();return;}
  authScreen='';w.VENU_AUTH_SCREEN='';w.VENU_AUTH_LOCKED=false;
  if(location.hash==='#home'||location.hash===''||location.hash==='#login')location.hash='home';
 });
}
function profileView(isGuest){
 markScreen('profile',isGuest);
 var old=profile||{};
 var curLang=w.VENU_LANGUAGE||'en';
 var steps='<div class="vj-steps"><div class="vj-step is-done"><span class="vj-step-dot">✓</span><span>'+tr('STEP 1: Sign In','चरण 1: लॉगिन')+'</span></div><div class="vj-step is-active"><span class="vj-step-dot">2</span><span>'+tr('STEP 2: Student Profile','चरण 2: विद्यार्थी प्रोफ़ाइल')+'</span></div><div class="vj-step"><span class="vj-step-dot">3</span><span>'+tr('STEP 3: Start Learning','चरण 3: पढ़ाई शुरू करें')+'</span></div></div>';
 app.innerHTML='<section class="in auth-wrap"><div class="vj-login-split"><div class="vj-login-left" style="padding:28px 26px">'+vjAtomSvg(true)+'<div class="vj-brand-big">Venu <i>JEE</i></div><p style="margin:0;opacity:.82;font-size:13px">'+tr('Personalize your study books & mock tests','अपनी किताबें और मॉक टेस्ट सेट करें')+'</p>'+steps+'<p style="margin-top:auto;font-size:12px;opacity:.72">🔒 '+tr('No spam. No phone or address required.','कोई स्पैम नहीं। फ़ोन या पता नहीं माँगा जाता।')+'</p></div><div class="vj-login-right">'+vjBgDoodles()+'<div class="vj-login-inner"><h1 style="margin:0 0 6px">'+tr('Complete Your Student Profile','अपनी विद्यार्थी प्रोफ़ाइल पूरी करें')+'</h1><p class="auth-lead" style="margin-bottom:16px">'+tr('Tell us a bit about yourself to personalize your learning journey.','अपनी कक्षा और परीक्षा के अनुसार सही सामग्री पाने के लिए ये विवरण भरें।')+'</p><form id="venu-profile-form" class="auth-form"><div class="vj-row-2"><div><label for="venu-student-name">'+tr('Full name','पूरा नाम')+'</label><input id="venu-student-name" maxlength="50" minlength="2" required placeholder="'+tr('e.g. Rahul Sharma','जैसे: राहुल शर्मा')+'" value="'+esc(old.name||'')+'"></div><div><label for="venu-student-age">'+tr('Age','उम्र')+'</label><input id="venu-student-age" type="number" min="10" max="30" required placeholder="17" value="'+esc(old.age||'')+'"></div></div><label for="venu-student-class">'+tr('Target Class','कक्षा चुनें')+'</label><select id="venu-student-class" class="sel" required><option value="">'+tr('Choose your class','अपनी कक्षा चुनें')+'</option><option value="11" '+(Number(old.class)===11?'selected':'')+'>'+tr('Class 11','कक्षा 11')+'</option><option value="12" '+(Number(old.class)===12?'selected':'')+'>'+tr('Class 12','कक्षा 12')+'</option></select><label for="venu-student-exam">'+tr('Target Exam','लक्ष्य परीक्षा')+'</label><select id="venu-student-exam" class="sel"><option value="JEE Main" '+(old.targetExam==='JEE Main'?'selected':'')+'>JEE Main</option><option value="JEE Advanced" '+(old.targetExam==='JEE Advanced'?'selected':'')+'>JEE Advanced</option><option value="Board + Olympiad" '+(old.targetExam==='Board + Olympiad'?'selected':'')+'>'+tr('Board + Olympiad','बोर्ड + ओलंपियाड')+'</option></select><label for="venu-student-lang">'+tr('Preferred Language','पसंदीदा भाषा')+'</label><select id="venu-student-lang" class="sel"><option value="en" '+(curLang==='en'?'selected':'')+'>English</option><option value="hi" '+(curLang==='hi'?'selected':'')+'>हिंदी (Hindi)</option></select><button class="btn pri auth-submit" type="submit">'+tr('Save & Continue','सहेजें और आगे बढ़ें')+'</button><p id="venu-auth-message" class="auth-message"></p></form><div class="vj-trust-note">🔒 '+tr('Your data is secure. Used only to tailor your Class 11/12 chapters and tests.','आपका डेटा सुरक्षित है। इसका उपयोग केवल आपकी कक्षा के अध्याय व टेस्ट दिखाने के लिए होता है।')+'</div><button class="btn auth-submit" style="margin-top:10px" type="button" id="venu-back-login">'+tr('Back to login','लॉगिन पर वापस जाएँ')+'</button></div></div></div></section>';
 d.getElementById('venu-profile-form').onsubmit=function(e){e.preventDefault();var name=d.getElementById('venu-student-name').value.trim(),age=Number(d.getElementById('venu-student-age').value),cls=Number(d.getElementById('venu-student-class').value),exam=d.getElementById('venu-student-exam').value,prefLang=d.getElementById('venu-student-lang').value;if(name.length<2||!age||age<10||age>30||![11,12].includes(cls)){msg('venu-auth-message',tr('Enter a valid name, age (10-30) and choose Class 11 or 12.','सही नाम, उम्र (10-30) और कक्षा 11 या 12 चुनें।'),true);return;}profile={name:name,age:age,class:cls,targetExam:exam,language:prefLang,confirmed:false};w.VENU_PROFILE=profile;if(typeof w.VENU_SET_LANGUAGE==='function'&&prefLang!==w.VENU_LANGUAGE){w.VENU_SET_LANGUAGE(prefLang);}try{sessionStorage.setItem('venu.profileDraft',JSON.stringify(profile));if(isGuest)sessionStorage.setItem('venu.guestProfile',JSON.stringify(profile));}catch(x){}if(typeof renderHeader==='function')renderHeader();confirmationView(isGuest);};
 d.getElementById('venu-back-login').onclick=function(){logout();};
}
function confirmationView(isGuest){
 markScreen('confirmation',isGuest);
 var steps='<div class="vj-steps"><div class="vj-step is-done"><span class="vj-step-dot">✓</span><span>'+tr('STEP 1: Sign In','चरण 1: लॉगिन')+'</span></div><div class="vj-step is-done"><span class="vj-step-dot">✓</span><span>'+tr('STEP 2: Student Profile','चरण 2: विद्यार्थी प्रोफ़ाइल')+'</span></div><div class="vj-step is-active"><span class="vj-step-dot">3</span><span>'+tr('STEP 3: Start Learning','चरण 3: पढ़ाई शुरू करें')+'</span></div></div>';
 var langLabel=(profile.language||w.VENU_LANGUAGE)==='hi'?'हिंदी (Hindi)':'English';
 var summary='<div class="vj-summary-card"><div class="vj-summary-row"><span>'+tr('Name','नाम')+'</span><strong>'+esc(profile.name)+'</strong></div><div class="vj-summary-row"><span>'+tr('Age','उम्र')+'</span><strong>'+esc(profile.age||'—')+'</strong></div><div class="vj-summary-row"><span>'+tr('Class','कक्षा')+'</span><strong>'+esc(tr('Class ','कक्षा ')+profile.class)+'</strong></div><div class="vj-summary-row"><span>'+tr('Target Exam','लक्ष्य परीक्षा')+'</span><strong>'+esc(profile.targetExam||'JEE Main')+'</strong></div><div class="vj-summary-row"><span>'+tr('Language','भाषा')+'</span><strong>'+esc(langLabel)+'</strong></div></div>';
 var privacy='<div class="vj-privacy-box"><p class="vj-privacy-title">🛡️ '+tr('Privacy & Trust Promise','गोपनीयता और विश्वास का वादा')+'</p><ul class="vj-privacy-list"><li><span class="vj-privacy-check">✓</span><span>'+tr('Your Gmail is used only for login and saving your mock test progress.','आपका Gmail केवल लॉगिन और मॉक टेस्ट प्रगति सहेजने के लिए उपयोग होता है।')+'</span></li><li><span class="vj-privacy-check">✓</span><span>'+tr('Zero password storage — secured via Google authentication.','कोई पासवर्ड सेव नहीं होता — Google द्वारा पूरी तरह सुरक्षित लॉगिन।')+'</span></li><li><span class="vj-privacy-check">✓</span><span>'+tr('No spam emails, no phone calls, and 100% ad-free study portal.','कोई स्पैम ईमेल नहीं, कोई फ़ोन कॉल नहीं — 100% विज्ञापन-मुक्त पढ़ाई।')+'</span></li></ul></div>';
 app.innerHTML='<section class="in auth-wrap"><div class="vj-login-split"><div class="vj-login-left" style="padding:28px 26px">'+vjAtomSvg(true)+'<div class="vj-brand-big">Venu <i>JEE</i></div><p style="margin:0;opacity:.86;font-size:13px;letter-spacing:.06em;font-weight:700">'+tr('STUDENT PORTAL ACCESS','स्टूडेंट पोर्टल एक्सेस')+'</p>'+steps+'</div><div class="vj-login-right">'+vjBgDoodles()+'<div class="vj-login-inner"><p class="auth-kicker" style="margin-bottom:4px">'+tr('STEP 3 · CONFIRMATION','चरण 3 · पुष्टि')+'</p><h1 style="margin:0 0 6px">'+tr('Ready to Start, ','शुरू करने के लिए तैयार, ')+esc(profile.name.split(' ')[0])+'!</h1><p class="auth-lead" style="margin-bottom:10px">'+tr('Review your profile & privacy commitment before entering your study desk.','अपनी स्टडी डेस्क खोलने से पहले विवरण और गोपनीयता जानकारी देख लें।')+'</p>'+summary+privacy+'<div class="vj-btn-row"><button class="btn pri auth-submit" id="venu-confirm" type="button">'+tr('Confirm & Start Learning →','पुष्टि करें और पढ़ाई शुरू करें →')+'</button><button class="btn auth-submit" id="venu-edit-details" type="button">'+tr('Edit Details','विवरण बदलें')+'</button></div><p id="venu-auth-message" class="auth-message"></p></div></div></div></section>';
 d.getElementById('venu-edit-details').onclick=function(){profileView(isGuest);};
 d.getElementById('venu-confirm').onclick=function(){
  var u=auth.currentUser;if(!u)return;
  var m=getLoginMethod(u);
  var save=isGuest?Promise.resolve().then(function(){try{var _gp=JSON.stringify({name:profile.name,age:Number(profile.age)||null,class:Number(profile.class),targetExam:profile.targetExam||'JEE Main',language:profile.language||'en',confirmed:true});sessionStorage.setItem('venu.guestProfile',_gp);localStorage.setItem('venu.savedProfile',_gp);}catch(e){} if(data.saveProfile)return data.saveProfile(u,profile,'guest');}):(data.saveProfile?data.saveProfile(u,profile,m):userRef(u).set({name:profile.name,nameLower:profile.name.toLowerCase(),age:profile.age?Number(profile.age):null,class:Number(profile.class),targetExam:profile.targetExam||'JEE Main',language:profile.language||'en',confirmed:true,loginMethod:m,updatedAt:w.firebase.firestore.FieldValue.serverTimestamp()},{merge:true}));
  var b=d.getElementById('venu-confirm');b.disabled=true;
  save.then(function(){profile.confirmed=true;w.VENU_PROFILE=profile;try{sessionStorage.removeItem('venu.profileDraft');}catch(e){}if(data.startSession)return data.startSession(u,isGuest?'guest':m);}).then(function(){w.VENU_AUTH_LOCKED=false;authScreen='';w.VENU_AUTH_SCREEN='';location.hash='home';renderHeader();if(w.VENU_DATA)w.VENU_DATA.recordEvent('visit',{route:'home'});}).catch(function(x){b.disabled=false;msg('venu-auth-message',friendly(x),true);});
 };
}
function dashboard(u){
 markScreen('dashboard');
 app.innerHTML='<section class="in admin-wrap">'
  +'<div class="admin-head"><div><p class="auth-kicker">VENU JEE · ADVANCED ADMIN COMMAND CENTER</p><h1>User, Guest, Help &amp; Comment Intelligence</h1><p class="auth-lead">'+esc(u.email||'Admin')+' · <span id="admin-last-sync">Syncing…</span></p></div>'
  +'<div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn" id="admin-refresh-btn" type="button">↻ Refresh</button><button class="btn" id="admin-autorefresh-btn" type="button">⏱ Auto-Refresh: OFF</button><button class="btn" id="admin-export-csv" type="button">⬇ Export All CSV</button><button class="btn" id="venu-admin-logout" type="button">Logout</button></div></div>'
  +'<div class="admin-grid">'
  +'<article class="admin-stat"><span>Total Users (All)</span><strong id="admin-all-count">…</strong><small>Registered + Guest combined</small></article>'
  +'<article class="admin-stat"><span>Registered Users</span><strong id="admin-user-count">…</strong><small>Today: <b id="admin-today-count">…</b></small></article>'
  +'<article class="admin-stat"><span>Guest Users</span><strong id="admin-guest-count">…</strong><small>Today Guests: <b id="admin-today-guest-count">…</b></small></article>'
  +'<article class="admin-stat"><span>Active Now (≤ 10m)</span><strong id="admin-active-count">…</strong><small id="admin-active-split">Reg + Guest live</small></article>'
  +'<article class="admin-stat"><span>Pages Read (Total)</span><strong id="admin-pages-count">…</strong><small>Time: <b id="admin-total-time">…</b></small></article>'
  +'<article class="admin-stat"><span>Tests Given</span><strong id="admin-tests-count">…</strong><small>Mock + PYQ + Class</small></article>'
  +'<article class="admin-stat"><span>Comments / Feedback</span><strong id="admin-feedback-count">…</strong><small>Public comments</small></article>'
  +'<article class="admin-stat"><span>Help Requests</span><strong id="admin-help-count">…</strong><small id="admin-help-split">Pending / Solved</small></article>'
  +'<article class="admin-stat"><span>Problem Reports</span><strong id="admin-report-count">…</strong><small id="admin-report-split">Pending / Solved</small></article>'
  +'</div>'
  +'<section class="admin-panel" style="margin-bottom:16px"><h2>📊 Student Traffic, Class &amp; Login Analytics</h2><div id="admin-visitor-summary" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:10px;margin:8px 0 14px"></div><div id="admin-analytics-bars" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:14px;margin-top:8px">Loading analytics…</div></section><div class="admin-columns" style="margin-bottom:16px"><section class="admin-panel"><h2>🔥 Popular Chapters &amp; Pages Read</h2><div id="admin-top-pages" style="font-size:13px">Loading…</div></section><section class="admin-panel"><h2>🟢 Live Student Activity (Recent Visitors)</h2><div id="admin-live-feed" style="font-size:12.5px;max-height:260px;overflow:auto">Loading…</div></section></div>'
  +'<div class="admin-columns" style="margin-bottom:16px">'
  +'<section class="admin-panel"><h2>🤖 Admin AI Settings (<code>settings/ai</code>)</h2><p style="font-size:13px;color:var(--muted);margin:4px 0 10px">Status: <b id="admin-ai-status">Checking…</b></p><div style="display:flex;gap:8px;flex-wrap:wrap"><input id="admin-ai-key" type="password" placeholder="Paste Gemini API Key (AIzaSy...)" style="flex:1;min-width:190px"><button class="btn pri" id="admin-ai-save" type="button">Save Key</button><button class="btn" id="admin-ai-clear" type="button">Clear</button></div><p id="admin-ai-msg" class="auth-message" style="margin-top:6px"></p></section>'
  +'<section class="admin-panel"><h2>📢 Site Announcement (<code>settings/announcement</code>)</h2><p style="font-size:13px;color:var(--muted);margin:4px 0 10px">Publish a live notice banner for students.</p><div style="display:flex;gap:8px;flex-wrap:wrap"><input id="admin-notice-txt" type="text" placeholder="e.g. New JEE Mock Test 2027 is live!" style="flex:1;min-width:190px"><button class="btn pri" id="admin-notice-save" type="button">Publish</button><button class="btn" id="admin-notice-clear" type="button">Clear</button></div><p id="admin-notice-msg" class="auth-message" style="margin-top:6px"></p></section>'
  +'</div>'
  +'<section class="admin-panel admin-users"><div class="admin-user-head" style="flex-wrap:wrap;gap:10px"><div><h2>All User &amp; Guest Details</h2><p>Kisi bhi User ya Guest par click karke UID, time spent, pages read, last page, tests, comments aur help dekho.</p></div>'
  +'<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">'
  +'<input id="admin-user-search" type="search" placeholder="Search name, email, phone, UID, page">'
  +'<select id="admin-filter-type" class="sel" style="width:auto"><option value="">All (Reg + Guest)</option><option value="reg">Registered Only</option><option value="guest">Guests Only</option></select>'
  +'<select id="admin-filter-class" class="sel" style="width:auto"><option value="">All Classes</option><option value="11">Class 11</option><option value="12">Class 12</option></select>'
  +'<select id="admin-filter-method" class="sel" style="width:auto"><option value="">All Methods</option><option value="google">Google</option><option value="email">Email</option><option value="guest">Guest</option></select>'
  +'<select id="admin-sort-users" class="sel" style="width:auto"><option value="seen">Sort: Last Active</option><option value="time">Sort: Time Spent</option><option value="pages">Sort: Pages Read</option><option value="tests">Sort: Tests Given</option><option value="newest">Sort: Newest</option><option value="name">Sort: Name A–Z</option></select>'
  +'</div></div><div id="admin-user-list">Users load ho rahe hain…</div><div id="admin-user-detail"></div></section>'
  +'<div class="admin-columns">'
  +'<section class="admin-panel"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px"><h2 style="margin:0">💬 Comments / Feedback</h2><input id="admin-feedback-search" type="search" placeholder="Search comments..." style="padding:5px 9px;font-size:12px;border:1px solid var(--line);border-radius:8px"></div><div id="admin-feedback-list">Loading…</div></section>'
  +'<section class="admin-panel"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px"><h2 style="margin:0">🆘 Help Requests</h2><select id="admin-help-filter" class="sel" style="width:auto;padding:4px 8px;font-size:12px"><option value="">All</option><option value="pending">Pending ⏳</option><option value="resolved">Solved ✓</option></select></div><div id="admin-help-list">Loading…</div></section>'
  +'<section class="admin-panel"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px"><h2 style="margin:0">🚩 Problem Reports</h2><select id="admin-report-filter" class="sel" style="width:auto;padding:4px 8px;font-size:12px"><option value="">All</option><option value="pending">Pending ⏳</option><option value="resolved">Solved ✓</option></select></div><div id="admin-report-list">Loading…</div></section>'
  +'</div>'
  +'<section class="admin-panel" style="margin-top:18px"><div id="admin-20-center-mount"></div></section></section>';
 d.getElementById('venu-admin-logout').onclick=logout;
 d.getElementById('admin-refresh-btn').onclick=loadAdminData;var arb=d.getElementById('admin-autorefresh-btn'),arTimer=null;if(arb){arb.onclick=function(){if(arTimer){clearInterval(arTimer);arTimer=null;arb.textContent='⏱ Auto-Refresh: OFF';}else{arTimer=setInterval(loadAdminData,30000);arb.textContent='⏱ Auto-Refresh: ON (30s)';}};}
 d.getElementById('admin-export-csv').onclick=exportUsersCsv;
 loadAdminData();
 if(w.VENU_ADMIN_CENTER&&d.getElementById('admin-20-center-mount')){w.VENU_ADMIN_CENTER.render(d.getElementById('admin-20-center-mount'),{db:db,adminEmail:u.email||'Admin'});}
 db.collection("settings").doc("ai").get().then(function(x){
  var el=d.getElementById("admin-ai-key"),st=d.getElementById("admin-ai-status");
  if(x.exists&&x.data().geminiKey){if(el)el.placeholder="Saved (••••••••"+String(x.data().geminiKey).slice(-4)+")";if(st)st.textContent="Configured ✓";}
  else if(st)st.textContent="Not Set";
 }).catch(function(){});
 var sb=d.getElementById("admin-ai-save");if(sb)sb.onclick=function(){var v=(d.getElementById("admin-ai-key").value||"").trim();if(!v)return;db.collection("settings").doc("ai").set({geminiKey:v,updatedAt:w.firebase.firestore.FieldValue.serverTimestamp()},{merge:true}).then(function(){msg("admin-ai-msg","Gemini API Key saved.",false);d.getElementById("admin-ai-key").value="";var st=d.getElementById("admin-ai-status");if(st)st.textContent="Configured ✓";}).catch(function(e){msg("admin-ai-msg",friendly(e),true);});};
 var cb=d.getElementById("admin-ai-clear");if(cb)cb.onclick=function(){db.collection("settings").doc("ai").set({geminiKey:"",updatedAt:w.firebase.firestore.FieldValue.serverTimestamp()},{merge:true}).then(function(){msg("admin-ai-msg","Gemini API Key cleared.",false);var st=d.getElementById("admin-ai-status");if(st)st.textContent="Not Set";}).catch(function(e){msg("admin-ai-msg",friendly(e),true);});};
 db.collection("settings").doc("announcement").get().then(function(x){var el=d.getElementById("admin-notice-txt");if(el&&x.exists&&x.data().text)el.value=x.data().text;}).catch(function(){});
 var ns=d.getElementById("admin-notice-save");if(ns)ns.onclick=function(){var v=(d.getElementById("admin-notice-txt").value||"").trim();if(!v)return;db.collection("settings").doc("announcement").set({text:v,active:true,updatedAt:w.firebase.firestore.FieldValue.serverTimestamp()},{merge:true}).then(function(){msg("admin-notice-msg","Announcement published.",false);}).catch(function(e){msg("admin-notice-msg",friendly(e),true);});};
 var nc=d.getElementById("admin-notice-clear");if(nc)nc.onclick=function(){db.collection("settings").doc("announcement").set({text:"",active:false,updatedAt:w.firebase.firestore.FieldValue.serverTimestamp()},{merge:true}).then(function(){d.getElementById("admin-notice-txt").value="";msg("admin-notice-msg","Announcement cleared.",false);}).catch(function(e){msg("admin-notice-msg",friendly(e),true);});};
}
var adminUsers=[];
function isGuestUser(u){return !!(u&&(u.isGuest===true||String(u.loginMethod||'').toLowerCase()==='guest'));}
function tsVal(x){try{return x&&x.toDate?x.toDate().getTime():x?new Date(x).getTime()||0:0;}catch(e){return 0;}}
function exportUsersCsv(){
 if(!adminUsers.length)return;
 var rows=[['Name','Type','Class','Method','Email','Phone','UID','TimeSpentSec','PagesRead','LastPage','TestsGiven','LastSeen']];
 adminUsers.forEach(function(u){rows.push([u.name||'',isGuestUser(u)?'Guest':'Registered',u.class||'',u.loginMethod||'',u.email||'',u.phoneNumber||'',u.uid||'',Number(u.totalDurationSeconds)||0,Number(u.pagesReadCount)||0,u.lastPage||u.lastRoute||'',Number(u.testsCount)||0,fmt(u.lastSeenAt||u.lastLoginAt)]);});
 var csv=rows.map(function(r){return r.map(function(c){return '"'+String(c).replace(/"/g,'""')+'"';}).join(',');}).join('\n');
 var a=d.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));a.download='venujee-all-users-guests.csv';a.click();
}
function renderAdminAnalytics(){
 var host=d.getElementById('admin-analytics-bars');if(!host)return;
 var tot=Math.max(1,adminUsers.length),c11=0,c12=0,regCnt=0,gstCnt=0,gCnt=0,eCnt=0;
 adminUsers.forEach(function(u){
  if(Number(u.class)===11)c11++;else if(Number(u.class)===12)c12++;
  if(isGuestUser(u))gstCnt++;else regCnt++;
  if(u.loginMethod==='google')gCnt++;else if(!isGuestUser(u))eCnt++;
 });
 function bar(label,val,pct,col){return '<div style="margin-bottom:8px"><div style="display:flex;justify-content:space-between;font-size:12.5px;font-weight:700;margin-bottom:3px"><span>'+label+'</span><span>'+val+' ('+pct+'%)</span></div><div style="height:8px;background:#e2e8f0;border-radius:99px;overflow:hidden"><div style="height:100%;width:'+pct+'%;background:'+col+';border-radius:99px"></div></div></div>';}
 host.innerHTML='<div>'+bar('Registered Users',regCnt,Math.round(regCnt*100/tot),'#2563eb')+bar('Guest Users',gstCnt,Math.round(gstCnt*100/tot),'#7c3aed')+'</div>'
  +'<div>'+bar('Class 11 Students',c11,Math.round(c11*100/tot),'#0284c7')+bar('Class 12 Students',c12,Math.round(c12*100/tot),'#16a34a')+'</div>'
  +'<div>'+bar('Google Sign-In',gCnt,Math.round(gCnt*100/tot),'#dc2626')+bar('Email / Other',eCnt,Math.round(eCnt*100/tot),'#d97706')+'</div>';
}
function loadAdminData(){
 var sy=d.getElementById('admin-last-sync');if(sy)sy.textContent='Updated '+new Date().toLocaleTimeString();
 db.collection('users').get().then(function(s){
  adminUsers=s.docs.map(function(x){return Object.assign({uid:x.id},x.data());});
  var regTot=0,gstTot=0,totPages=0,totTime=0,totTests=0;
  var todayStart=new Date();todayStart.setHours(0,0,0,0);var t0=todayStart.getTime();
  var regToday=0,gstToday=0,actReg=0,actGst=0,cutoff=Date.now()-10*60*1000;
  adminUsers.forEach(function(u){
   var gst=isGuestUser(u),seen=tsVal(u.lastSeenAt||u.lastLoginAt);
   if(gst)gstTot++;else regTot++;
   if(seen>=t0){if(gst)gstToday++;else regToday++;}
   if(seen>=cutoff){if(gst)actGst++;else actReg++;}
   totPages+=Number(u.pagesReadCount)||0;
   totTime+=Number(u.totalDurationSeconds)||0;
   totTests+=Number(u.testsCount)||0;
  });
  var setTxt=function(id,val){var el=d.getElementById(id);if(el)el.textContent=val;};
  setTxt('admin-all-count',adminUsers.length);
  setTxt('admin-user-count',regTot);
  setTxt('admin-guest-count',gstTot);
  setTxt('admin-today-count',regToday);
  setTxt('admin-today-guest-count',gstToday);
  setTxt('admin-active-count',actReg+actGst);
  setTxt('admin-active-split',actReg+' Reg · '+actGst+' Guest');
  setTxt('admin-pages-count',totPages);
  setTxt('admin-total-time',formatDuration(totTime));
  setTxt('admin-tests-count',totTests);
  
  var yestStart=t0-86400000,weekStart=t0-6*86400000,yestCnt=0,weekCnt=0,newToday=0,pageMap={};
  adminUsers.forEach(function(u){
   var seen=tsVal(u.lastSeenAt||u.lastLoginAt),cr=tsVal(u.createdAt);
   if(seen>=yestStart&&seen<t0)yestCnt++;
   if(seen>=weekStart)weekCnt++;
   if(cr>=t0)newToday++;
   var pg=String(u.lastPage||u.lastRoute||'').trim();
   if(pg)pageMap[pg]=(pageMap[pg]||0)+1;
  });
  var topPages=Object.keys(pageMap).map(function(k){return {page:k,count:pageMap[k]};}).sort(function(a,b){return b.count-a.count;}).slice(0,8);
  var avgTimeStr=formatDuration(adminUsers.length?Math.round(totTime/adminUsers.length):0);
  var recentVisitors=adminUsers.slice().sort(function(a,b){return tsVal(b.lastSeenAt||b.lastLoginAt)-tsVal(a.lastSeenAt||a.lastLoginAt);}).slice(0,12).map(function(u){
   return {name:u.name||(isGuestUser(u)?'Guest':'Student'),type:isGuestUser(u)?'Guest':'Registered',cls:u.class||'—',method:u.loginMethod||'—',page:u.lastPage||u.lastRoute||'Home',time:formatDuration(Number(u.totalDurationSeconds)||0),pages:Number(u.pagesReadCount)||0,online:tsVal(u.lastSeenAt||u.lastLoginAt)>=cutoff,seen:fmt(u.lastSeenAt||u.lastLoginAt)};
  });
  var vsEl=d.getElementById('admin-visitor-summary');
  if(vsEl){vsEl.innerHTML='<div style="background:#eff6ff;border:1px solid #bfdbfe;border-radius:10px;padding:10px"><small>Today Visitors</small><div style="font-size:20px;font-weight:800">'+(regToday+gstToday)+'</div><small>'+regToday+' Reg · '+gstToday+' Guest</small></div><div style="background:#f0fdf4;border:1px solid #bbf7d0;border-radius:10px;padding:10px"><small>Yesterday Visitors</small><div style="font-size:20px;font-weight:800">'+yestCnt+'</div><small>Last 7 Days: '+weekCnt+'</small></div><div style="background:#fefce8;border:1px solid #fde68a;border-radius:10px;padding:10px"><small>New Signups Today</small><div style="font-size:20px;font-weight:800">'+newToday+'</div><small>Total Accounts: '+adminUsers.length+'</small></div><div style="background:#faf5ff;border:1px solid #e9d5ff;border-radius:10px;padding:10px"><small>Avg Time / Student</small><div style="font-size:20px;font-weight:800">'+esc(avgTimeStr)+'</div><small>Active Now: '+(actReg+actGst)+'</small></div>';}
  var tpEl=d.getElementById('admin-top-pages');
  if(tpEl){tpEl.innerHTML=topPages.length?topPages.map(function(p,i){return '<div style="display:flex;justify-content:space-between;padding:6px 0;border-bottom:1px solid #e2e8f0"><span><b>'+(i+1)+'.</b> '+esc(p.page)+'</span><span style="font-weight:700;color:#1d4ed8">'+p.count+' students</span></div>';}).join(''):'<p style="color:#64748b">No page activity recorded yet.</p>';}
  var lfEl=d.getElementById('admin-live-feed');
  if(lfEl){lfEl.innerHTML=recentVisitors.length?recentVisitors.map(function(v){return '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:6px 0;border-bottom:1px solid #e2e8f0"><div><span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:'+(v.online?'#16a34a':'#94a3b8')+';margin-right:6px"></span><b>'+esc(v.name)+'</b> <small style="color:#64748b">('+esc(v.type)+' · Class '+esc(v.cls)+')</small><div style="font-size:11.5px;color:#475569">📖 '+esc(v.page)+'</div></div><div style="text-align:right;font-size:11.5px;white-space:nowrap"><b>'+esc(v.time)+'</b> · '+v.pages+'p<div style="color:#64748b">'+esc(v.seen)+'</div></div></div>';}).join(''):'<p style="color:#64748b">No visitors yet.</p>';}
  w.VENU_ADMIN_LIVE={totalAll:adminUsers.length,regTot:regTot,gstTot:gstTot,todayVisitors:regToday+gstToday,regToday:regToday,gstToday:gstToday,activeNow:actReg+actGst,yestVisitors:yestCnt,weekVisitors:weekCnt,newToday:newToday,avgTimeStr:avgTimeStr,totalPagesRead:totPages,totalTests:totTests,totalTimeStr:formatDuration(totTime),topPages:topPages,recentVisitors:recentVisitors};

  if(w.VENU_ADMIN_CENTER&&d.getElementById('admin-20-center-mount')){w.VENU_ADMIN_CENTER.render(d.getElementById('admin-20-center-mount'),{db:db,adminEmail:(auth.currentUser&&auth.currentUser.email)||'Admin'});}
  renderUserList();
  renderAdminAnalytics();
 }).catch(function(e){d.getElementById('admin-user-list').textContent=friendly(e);});
 loadAdminActivityStats();
 loadAdminCollection('feedback','admin-feedback-count','admin-feedback-list',true);
 loadAdminCollection('helpRequests','admin-help-count','admin-help-list',false,'admin-help-split','admin-help-filter');
 loadAdminCollection('reports','admin-report-count','admin-report-list',false,'admin-report-split','admin-report-filter');
 ['admin-user-search','admin-filter-type','admin-filter-class','admin-filter-method','admin-sort-users'].forEach(function(id){var el=d.getElementById(id);if(el){el.oninput=renderUserList;el.onchange=renderUserList;}});
}
function loadAdminActivityStats(){
 var today=new Date();today.setHours(0,0,0,0);
 var start=w.firebase.firestore.Timestamp.fromDate(today);
 db.collectionGroup('sessions').where('startedAt','>=',start).get().then(function(s){
  var seenReg={},seenGst={};
  s.docs.forEach(function(doc){var x=doc.data()||{},owner=doc.ref.parent.parent;if(owner){if(x.isGuest||x.method==='guest')seenGst[owner.id]=true;else seenReg[owner.id]=true;}});
  var rCnt=Object.keys(seenReg).length,gCnt=Object.keys(seenGst).length;
  var el=d.getElementById('admin-today-count');if(el&&rCnt>Number(el.textContent||0))el.textContent=rCnt;
  var gel=d.getElementById('admin-today-guest-count');if(gel&&gCnt>Number(gel.textContent||0))gel.textContent=gCnt;
 }).catch(function(){});
 db.collectionGroup('sessions').where('active','==',true).get().then(function(s){
  var cutoff=Date.now()-10*60*1000,seenReg={},seenGst={};
  s.docs.forEach(function(doc){var x=doc.data()||{},last=x.lastSeenAt&&x.lastSeenAt.toDate?x.lastSeenAt.toDate().getTime():0,owner=doc.ref.parent.parent;if(owner&&last>=cutoff){if(x.isGuest||x.method==='guest')seenGst[owner.id]=true;else seenReg[owner.id]=true;}});
  var rCnt=Object.keys(seenReg).length,gCnt=Object.keys(seenGst).length;
  var el=d.getElementById('admin-active-count');if(el&&(rCnt+gCnt)>Number(el.textContent||0)){el.textContent=rCnt+gCnt;var sp=d.getElementById('admin-active-split');if(sp)sp.textContent=rCnt+' Reg · '+gCnt+' Guest';}
 }).catch(function(){});
}
function renderUserList(){
 var q=(d.getElementById('admin-user-search')&&d.getElementById('admin-user-search').value||'').trim().toLowerCase();
 var ft=d.getElementById('admin-filter-type')?d.getElementById('admin-filter-type').value:'';
 var fc=d.getElementById('admin-filter-class')?d.getElementById('admin-filter-class').value:'';
 var fm=d.getElementById('admin-filter-method')?d.getElementById('admin-filter-method').value:'';
 var srt=d.getElementById('admin-sort-users')?d.getElementById('admin-sort-users').value:'seen';
 var cutoff=Date.now()-10*60*1000;
 var items=adminUsers.filter(function(x){
  var gst=isGuestUser(x);
  if(ft==='reg'&&gst)return false;
  if(ft==='guest'&&!gst)return false;
  if(fc&&String(x.class)!==fc)return false;
  if(fm&&String(x.loginMethod||'').toLowerCase()!==fm)return false;
  return [x.name,x.email,x.phoneNumber,x.class,x.uid,x.lastPage,x.lastRoute].join(' ').toLowerCase().indexOf(q)>-1;
 }).sort(function(a,b){
  if(srt==='time')return (Number(b.totalDurationSeconds)||0)-(Number(a.totalDurationSeconds)||0);
  if(srt==='pages')return (Number(b.pagesReadCount)||0)-(Number(a.pagesReadCount)||0);
  if(srt==='tests')return (Number(b.testsCount)||0)-(Number(a.testsCount)||0);
  if(srt==='newest')return tsVal(b.createdAt)-tsVal(a.createdAt);
  if(srt==='name')return String(a.name||'').localeCompare(String(b.name||''));
  return tsVal(b.lastSeenAt||b.lastLoginAt)-tsVal(a.lastSeenAt||a.lastLoginAt);
 });
 d.getElementById('admin-user-list').innerHTML=items.length?items.map(function(x){
  var gst=isGuestUser(x),online=tsVal(x.lastSeenAt||x.lastLoginAt)>=cutoff;
  var badge=gst?'<span style="background:#f3e8ff;color:#7c3aed;padding:2px 6px;border-radius:999px;font-size:10.5px;font-weight:700;margin-left:6px">Guest</span>':'<span style="background:#dbeafe;color:#1d4ed8;padding:2px 6px;border-radius:999px;font-size:10.5px;font-weight:700;margin-left:6px">Registered</span>';
  var liveDot=online?'<span style="color:#16a34a;font-weight:800;font-size:11px;margin-left:6px">● Live</span>':'';
  var pgTxt=x.lastPage||x.lastRoute||'—';
  return '<button class="admin-user-row" type="button" data-user="'+esc(x.uid)+'">'
   +'<span><b>'+esc(x.name||'Unnamed')+'</b>'+badge+liveDot+'<small>'+esc(x.email||x.phoneNumber||('UID: '+x.uid.slice(0,12)+'…'))+' · Last page: '+esc(String(pgTxt).slice(0,32))+'</small></span>'
   +'<span>⏱ '+formatDuration(x.totalDurationSeconds||0)+' · 📖 '+(Number(x.pagesReadCount)||0)+' pgs · 📝 '+(Number(x.testsCount)||0)+' tests<small>Class '+esc(x.class||'—')+' · '+esc(x.loginMethod||'unknown')+'</small></span>'
   +'</button>';
 }).join(''):'<p>No matching users or guests.</p>';
 Array.prototype.forEach.call(d.querySelectorAll('[data-user]'),function(b){b.onclick=function(){showUser(b.getAttribute('data-user'));};});
}
function showUser(uid){
 var user=adminUsers.find(function(x){return x.uid===uid;});if(!user)return;
 var gst=isGuestUser(user),host=d.getElementById('admin-user-detail');
 host.innerHTML='<section class="admin-detail"><div class="admin-detail-head"><h2>'+esc(user.name||'User')+' ('+(gst?'Guest':'Registered')+') · Complete Details</h2><button class="btn" id="admin-detail-close">Close</button></div><div class="admin-detail-grid"><div><b>Name</b><span>'+esc(user.name||'—')+'</span></div><div><b>Account Type</b><span>'+(gst?'Guest User':'Registered User')+'</span></div><div><b>Class</b><span>'+esc(user.class||'—')+'</span></div><div><b>Login Method</b><span>'+esc(user.loginMethod||'—')+'</span></div><div><b>Email</b><span>'+esc(user.email||'—')+'</span></div><div><b>Phone</b><span>'+esc(user.phoneNumber||'—')+'</span></div><div><b>Full UID</b><span style="word-break:break-all">'+esc(uid)+'</span></div><div><b>Last Page Visited</b><span>'+esc(user.lastPage||user.lastRoute||'—')+'</span></div><div><b>Created</b><span>'+fmt(user.createdAt||user.updatedAt)+'</span></div><div><b>Last Seen</b><span>'+fmt(user.lastSeenAt||user.lastLoginAt)+'</span></div></div><div class="admin-stats-row"><div><b id="detail-visits">…</b><small>Sessions</small></div><div><b id="detail-time">…</b><small>Time spent</small></div><div><b id="detail-pages">…</b><small>Pages read</small></div><div><b id="detail-mock">…</b><small>Mock tests</small></div><div><b id="detail-pyq">…</b><small>PYQs</small></div><div><b id="detail-class">…</b><small>Class tests</small></div></div><h3>📖 Pages Visited &amp; Activity History</h3><div id="detail-activity">Loading…</div><h3>⏱️ Sessions</h3><div id="detail-sessions">Loading…</div><h3>🆘 Help Requests &amp; Reports</h3><div id="detail-reports">Loading…</div><h3>💬 Comments / Feedback</h3><div id="detail-comments">Loading…</div><h3>📝 Test Attempts</h3><div id="detail-attempts">Loading…</div></section>';
 d.getElementById('admin-detail-close').onclick=function(){host.innerHTML='';};
 var ref=userRef({uid:uid});
 function getSub(name){return ref.collection(name).orderBy('createdAt','desc').limit(100).get().catch(function(){return {docs:[],size:0};});}
 Promise.all([getSub('sessions'),getSub('activity'),getSub('testAttempts'),getSub('pyqAttempts'),getSub('classTestAttempts'),db.collection('helpRequests').where('uid','==',uid).limit(100).get().catch(function(){return {docs:[]};}),db.collection('feedback').where('uid','==',uid).limit(100).get().catch(function(){return {docs:[]};}),db.collection('reports').where('uid','==',uid).limit(100).get().catch(function(){return {docs:[]};})]).then(function(a){
  var sessions=a[0].docs.map(function(x){return x.data();}),acts=a[1].docs.map(function(x){return x.data();}),mock=a[2].docs.map(function(x){return x.data();}),pyq=a[3].docs.map(function(x){return x.data();}),cls=a[4].docs.map(function(x){return x.data();}),helps=a[5].docs.map(function(x){return Object.assign({_col:'helpRequests',_id:x.id},x.data());}),comments=a[6].docs.map(function(x){return Object.assign({_id:x.id},x.data());}),reports=a[7].docs.map(function(x){return Object.assign({_col:'reports',_id:x.id},x.data());});
  var visits=sessions.length,sessTime=sessions.reduce(function(n,x){return n+(Number(x.durationSeconds)||0);},0),time=Math.max(sessTime,Number(user.totalDurationSeconds)||0);
  var pageViews=acts.filter(function(x){return x.type==='page_view';}).length;
  var pagesTotal=Math.max(pageViews,Number(user.pagesReadCount)||0);
  d.getElementById('detail-visits').textContent=visits;d.getElementById('detail-time').textContent=formatDuration(time);d.getElementById('detail-pages').textContent=pagesTotal;d.getElementById('detail-mock').textContent=mock.length;d.getElementById('detail-pyq').textContent=pyq.length;d.getElementById('detail-class').textContent=cls.length;
  renderRows('detail-sessions',sessions,function(x){return '<b>'+esc(x.method||'unknown')+'</b> · '+fmt(x.startedAt)+' · ⏱ '+formatDuration(x.durationSeconds)+' · Last: '+esc(x.lastPage||x.lastRoute||'—')+' · '+(x.active?'🟢 Active':'Ended');});
  renderRows('detail-activity',acts,function(x){
   if(x.type==='page_view'){var det=x.details||{};return '<b>📖 Page Read: '+esc(det.title||det.route||'page')+'</b> · <small>#'+esc(det.route||'')+' · '+fmt(x.createdAt)+'</small>';}
   return '<b>'+esc(x.type||'activity')+'</b> · '+fmt(x.createdAt)+' <small>'+esc(JSON.stringify(x.details||{}))+'</small>';
  });
  renderRows('detail-reports',helps.concat(reports),function(x){
   var solved=x.status==='resolved';
   return '<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px"><div><b>'+(x._col==='reports'?'🚩 Report':'🆘 Help')+' · '+fmt(x.createdAt)+'</b> <span style="padding:2px 7px;border-radius:999px;font-size:11px;font-weight:700;background:'+(solved?'#dcfce7;color:#15803d':'#fef3c7;color:#b45309')+'">'+(solved?'✓ Solved':'⏳ Pending')+'</span><p>'+esc(x.message||'')+'</p></div><button type="button" class="btn sm" data-u-solve-col="'+esc(x._col)+'" data-u-solve-id="'+esc(x._id)+'" data-u-next="'+(solved?'pending':'resolved')+'">'+(solved?'↩ Reopen':'✓ Mark Solved')+'</button></div>';
  });
  Array.prototype.forEach.call(d.getElementById('detail-reports').querySelectorAll('[data-u-solve-id]'),function(b){
   b.onclick=function(){
    var col=b.getAttribute('data-u-solve-col'),did=b.getAttribute('data-u-solve-id'),nxt=b.getAttribute('data-u-next');
    db.collection(col).doc(did).set({status:nxt,resolvedAt:nxt==='resolved'?w.firebase.firestore.FieldValue.serverTimestamp():null},{merge:true}).then(function(){showUser(uid);loadAdminData();});
   };
  });
  renderRows('detail-comments',comments,function(x){return '<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px"><div><b>'+fmt(x.createdAt)+'</b><p>'+esc(x.message||'')+'</p></div><button type="button" class="btn sm" data-u-del-fb="'+esc(x._id)+'">Delete</button></div>';});
  Array.prototype.forEach.call(d.getElementById('detail-comments').querySelectorAll('[data-u-del-fb]'),function(b){
   b.onclick=function(){db.collection('feedback').doc(b.getAttribute('data-u-del-fb')).delete().then(function(){showUser(uid);loadAdminData();});};
  });
  var all=mock.map(function(x){return Object.assign({kind:'Mock Test'},x);}).concat(pyq.map(function(x){return Object.assign({kind:'PYQ'},x);})).concat(cls.map(function(x){return Object.assign({kind:'Class Test'},x);}));
  renderRows('detail-attempts',all,function(x){return '<b>'+esc(x.kind)+'</b> · '+fmt(x.createdAt)+' · Score '+esc(x.score==null?'—':x.score);});
 }).catch(function(e){host.querySelector('.admin-detail').insertAdjacentHTML('beforeend','<p class="auth-message is-error">'+esc(friendly(e))+'</p>');});
}
function loadAdminCollection(name,countId,listId,isFeedback,splitId,filterId){
 db.collection(name).orderBy('createdAt','desc').limit(100).get().then(function(s){
  var allItems=s.docs.map(function(doc){return Object.assign({_docId:doc.id},doc.data());});
  var countEl=d.getElementById(countId);if(countEl)countEl.textContent=allItems.length;
  if(splitId){
   var solvedCnt=allItems.filter(function(x){return x.status==='resolved';}).length;
   var pendCnt=allItems.length-solvedCnt;
   var sp=d.getElementById(splitId);if(sp)sp.textContent=pendCnt+' Pending · '+solvedCnt+' Solved ✓';
  }
  function paint(){
   var items=allItems;
   if(isFeedback){
    var sq=(d.getElementById('admin-feedback-search')&&d.getElementById('admin-feedback-search').value||'').trim().toLowerCase();
    if(sq)items=items.filter(function(x){return [x.name,x.message,x.uid,x.class].join(' ').toLowerCase().indexOf(sq)>-1;});
   }else if(filterId){
    var fv=d.getElementById(filterId)?d.getElementById(filterId).value:'';
    if(fv==='resolved')items=items.filter(function(x){return x.status==='resolved';});
    else if(fv==='pending')items=items.filter(function(x){return x.status!=='resolved';});
   }
   renderRows(listId,items,function(x){
    var solved=x.status==='resolved';
    var statusPill=!isFeedback?'<span style="margin-left:6px;padding:2px 7px;border-radius:999px;font-size:10.5px;font-weight:700;background:'+(solved?'#dcfce7;color:#15803d':'#fef3c7;color:#b45309')+'">'+(solved?'✓ Solved':'⏳ Pending')+'</span>':'';
    var solveBtn=!isFeedback?'<button type="button" class="btn sm" data-solve-col="'+esc(name)+'" data-solve-id="'+esc(x._docId)+'" data-next-status="'+(solved?'pending':'resolved')+'" style="padding:3px 8px;font-size:11px;background:'+(solved?'#f1f5f9':'#16a34a;color:#fff;border-color:#16a34a')+'">'+(solved?'↩ Reopen':'✓ Solve')+'</button>':'';
    return '<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px"><div><b>'+esc(x.name||'Student')+' · Class '+esc(x.class||'—')+'</b>'+statusPill+(x.likes?' <small>👍 '+Number(x.likes)+'</small>':'')+'<p>'+esc(x.message||'')+'</p><small>UID: '+esc((x.uid||'—').slice(0,10))+' · '+fmt(x.createdAt)+'</small></div><div style="display:flex;gap:5px;flex-shrink:0">'+solveBtn+'<button type="button" class="btn sm" data-del-col="'+esc(name)+'" data-del-id="'+esc(x._docId)+'" style="padding:3px 8px;font-size:11px">Delete</button></div></div>';
   });
   Array.prototype.forEach.call(d.getElementById(listId).querySelectorAll('[data-solve-id]'),function(b){
    b.onclick=function(){
     var cid=b.getAttribute('data-solve-col'),did=b.getAttribute('data-solve-id'),nxt=b.getAttribute('data-next-status');
     b.disabled=true;
     db.collection(cid).doc(did).set({status:nxt,resolvedAt:nxt==='resolved'?w.firebase.firestore.FieldValue.serverTimestamp():null},{merge:true}).then(function(){loadAdminCollection(name,countId,listId,isFeedback,splitId,filterId);}).catch(function(){b.disabled=false;});
    };
   });
   Array.prototype.forEach.call(d.getElementById(listId).querySelectorAll('[data-del-id]'),function(b){
    b.onclick=function(){
     var cid=b.getAttribute('data-del-col'),did=b.getAttribute('data-del-id');
     b.disabled=true;
     db.collection(cid).doc(did).delete().then(function(){loadAdminCollection(name,countId,listId,isFeedback,splitId,filterId);}).catch(function(){b.disabled=false;});
    };
   });
  }
  if(isFeedback){var sb=d.getElementById('admin-feedback-search');if(sb)sb.oninput=paint;}
  if(filterId){var fb=d.getElementById(filterId);if(fb)fb.onchange=paint;}
  paint();
 }).catch(function(e){d.getElementById(listId).textContent=friendly(e);});
}
function renderRows(id,items,fn){var el=d.getElementById(id);if(el)el.innerHTML=items.length?items.map(function(x){return '<article class="admin-item">'+fn(x)+'</article>';}).join(''):'<p>Abhi koi record nahi hai.</p>';}
function fmt(x){try{return x&&x.toDate?x.toDate().toLocaleString():x?new Date(x).toLocaleString():'—';}catch(e){return '—';}}
function formatDuration(n){n=Math.max(0,Number(n)||0);var h=Math.floor(n/3600),m=Math.floor(n%3600/60),s=n%60;return h?h+'h '+m+'m':m+'m '+s+'s';}
function renderHeader(){
 var top=d.querySelector('.topr'),inBar=d.querySelector('.top .in'),brand=d.querySelector('.top .brand');
 if(!top||!inBar)return;
 var old=d.getElementById('venu-auth-controls');if(old)old.remove();
 var oldP=d.getElementById('venu-profile-open');if(oldP)oldP.remove();
 var u=auth&&auth.currentUser;
 var guestDraft=null,savedDraft=null;try{guestDraft=JSON.parse(sessionStorage.getItem('venu.guestProfile')||sessionStorage.getItem('venu.profileDraft')||'null');}catch(e){}try{savedDraft=JSON.parse(localStorage.getItem('venu.savedProfile')||'null');}catch(e){}
 var pSrc=(profile&&profile.name)?profile:((guestDraft&&guestDraft.name)?guestDraft:((savedDraft&&savedDraft.name)?savedDraft:null));
 var rawName=(pSrc&&pSrc.name)||(u&&u.displayName)||(u&&u.email?u.email.split('@')[0]:'')||tr('Profile','प्रोफ़ाइल');
 var displayName=String(rawName).trim();
 var clsTag=(pSrc&&Number(pSrc.class))?(pSrc.class+'th'):'';
 var pBtn=d.createElement('button');pBtn.type='button';pBtn.id='venu-profile-open';pBtn.className='venu-profile-chip is-left';
 pBtn.innerHTML='<span class="venu-avatar">☺</span><span class="venu-name-txt">'+esc(displayName)+'</span>'+(clsTag?'<span class="venu-class-sticker">· '+esc(clsTag)+'</span>':'');
 pBtn.onclick=function(){if(auth&&auth.currentUser)profileMenu();else loginView();};
 if(brand&&brand.nextSibling)inBar.insertBefore(pBtn,brand.nextSibling);else inBar.insertBefore(pBtn,top);
 var box=d.createElement('div');box.id='venu-auth-controls';box.className='venu-auth-controls';
 box.innerHTML='<button type="button" class="homebtn" id="venu-help-open">'+tr('Help','सहायता')+'</button>';
 top.insertBefore(box,top.firstChild);d.getElementById('venu-help-open').onclick=helpView;
}
function profileMenu(){
 markScreen('profileMenu');
 var u=auth.currentUser, method=u?getLoginMethod(u):'guest', isGoogle=(method==='google'&&u&&u.email);
 if(isGoogle){
  var gName=(profile&&profile.name)||u.displayName||u.email||'—';
  app.innerHTML='<section class="in auth-wrap"><div class="auth-card"><p class="auth-kicker">'+tr('GMAIL ACCOUNT','जीमेल खाता')+'</p><h1>'+esc(gName)+'</h1><div class="auth-notice"><p><b>'+tr('Name:','नाम:')+'</b> '+esc(gName)+' · <b>'+tr('Class:','कक्षा:')+'</b> '+esc(profile&&profile.class||'—')+'<br><b>'+tr('Gmail:','जीमेल:')+'</b> '+esc(u.email)+'</p></div><form id="venu-edit-profile" class="auth-form"><label>'+tr('Name','नाम')+'</label><input id="venu-edit-name" maxlength="50" required value="'+esc(gName)+'"><label>'+tr('Age','उम्र')+'</label><input id="venu-edit-age" type="number" min="10" max="30" required value="'+esc(profile&&profile.age||17)+'"><label>'+tr('Class','कक्षा')+'</label><select id="venu-edit-class" class="sel"><option value="11" '+(Number(profile&&profile.class)===11?'selected':'')+'>'+tr('Class 11','कक्षा 11')+'</option><option value="12" '+(Number(profile&&profile.class)===12?'selected':'')+'>'+tr('Class 12','कक्षा 12')+'</option></select><button class="btn pri auth-submit" type="submit">'+tr('Save changes','बदलाव सहेजें')+'</button><p id="venu-auth-message" class="auth-message"></p></form><button class="btn auth-submit" id="venu-profile-logout">'+tr('Sign out','लॉग आउट')+'</button><p class="auth-foot"><button type="button" id="venu-profile-home">'+tr('Back to Home','होम पर वापस जाएँ')+'</button></p></div></section>';
  d.getElementById('venu-edit-profile').onsubmit=function(e){e.preventDefault();var n=d.getElementById('venu-edit-name').value.trim(),ag=Number(d.getElementById('venu-edit-age').value),c=Number(d.getElementById('venu-edit-class').value);if(n.length<2||!ag)return;profile=profile||{};profile.name=n;profile.age=ag;profile.class=c;w.VENU_PROFILE=profile;try{localStorage.setItem('venu.savedProfile',JSON.stringify(profile));}catch(x){}userRef(auth.currentUser).set({name:n,nameLower:n.toLowerCase(),age:ag,class:c,updatedAt:w.firebase.firestore.FieldValue.serverTimestamp()},{merge:true}).then(function(){w.VENU_AUTH_LOCKED=false;location.hash='home';renderHeader();}).catch(function(x){msg('venu-auth-message',friendly(x),true);});};
  d.getElementById('venu-profile-logout').onclick=logout;
  d.getElementById('venu-profile-home').onclick=goHome;
  return;
 }
 app.innerHTML='<section class="in auth-wrap"><div class="auth-card"><p class="auth-kicker">'+tr('YOUR PROFILE','आपकी प्रोफ़ाइल')+'</p><h1>'+tr('Profile','प्रोफ़ाइल')+'</h1><div class="auth-notice"><p><b>'+tr('Name:','नाम:')+'</b> '+esc(profile&&profile.name||'—')+' · <b>'+tr('Age:','उम्र:')+'</b> '+esc(profile&&profile.age||'—')+' · <b>'+tr('Class:','कक्षा:')+'</b> '+esc(profile&&profile.class||'—')+'</p></div><form id="venu-edit-profile" class="auth-form"><label>'+tr('Name','नाम')+'</label><input id="venu-edit-name" maxlength="50" required value="'+esc(profile&&profile.name||'')+'"><label>'+tr('Age','उम्र')+'</label><input id="venu-edit-age" type="number" min="10" max="30" required value="'+esc(profile&&profile.age||'')+'"><label>'+tr('Class','कक्षा')+'</label><select id="venu-edit-class" class="sel"><option value="11" '+(Number(profile&&profile.class)===11?'selected':'')+'>'+tr('Class 11','कक्षा 11')+'</option><option value="12" '+(Number(profile&&profile.class)===12?'selected':'')+'>'+tr('Class 12','कक्षा 12')+'</option></select><button class="btn pri auth-submit" type="submit">'+tr('Save changes','बदलाव सहेजें')+'</button><p id="venu-auth-message" class="auth-message"></p></form><button class="btn auth-submit" id="venu-profile-logout">'+tr('Sign out','लॉग आउट')+'</button><p class="auth-foot"><button type="button" id="venu-profile-home">'+tr('Back to Home','होम पर वापस जाएँ')+'</button></p></div></section>';
 d.getElementById('venu-edit-profile').onsubmit=function(e){e.preventDefault();var n=d.getElementById('venu-edit-name').value.trim(),ag=Number(d.getElementById('venu-edit-age').value),c=Number(d.getElementById('venu-edit-class').value);if(n.length<2||!ag)return;profile.name=n;profile.age=ag;profile.class=c;w.VENU_PROFILE=profile;if(guest){try{var _ep=JSON.stringify(profile);sessionStorage.setItem('venu.guestProfile',_ep);localStorage.setItem('venu.savedProfile',_ep);}catch(x){}w.VENU_AUTH_LOCKED=false;authScreen='';w.VENU_AUTH_SCREEN='';location.hash='home';renderHeader();}else{userRef(auth.currentUser).set({name:n,nameLower:n.toLowerCase(),age:ag,class:c,updatedAt:w.firebase.firestore.FieldValue.serverTimestamp()},{merge:true}).then(function(){w.VENU_AUTH_LOCKED=false;location.hash='home';renderHeader();}).catch(function(x){msg('venu-auth-message',friendly(x),true);});}};
 d.getElementById('venu-profile-logout').onclick=logout;
 d.getElementById('venu-profile-home').onclick=goHome;
}
function helpView(){
 markScreen('help');
 app.innerHTML='<section class="in auth-wrap"><div class="auth-card"><p class="auth-kicker">VENU JEE</p><h1>'+tr('Help and report a problem','सहायता और समस्या की रिपोर्ट')+'</h1><p class="auth-lead">'+tr('Describe the issue. The site team will review your message.','अपनी समस्या लिखें। वेबसाइट की टीम आपका संदेश देखेगी।')+'</p><form id="venu-help-form" class="auth-form"><label>'+tr('Request type','अनुरोध का प्रकार')+'</label><select id="venu-help-type" class="sel"><option value="help">'+tr('Help request','सहायता अनुरोध')+'</option><option value="report">'+tr('Report a problem','समस्या की रिपोर्ट')+'</option></select><label>'+tr('Describe your issue','अपनी समस्या बताएँ')+'</label><textarea id="venu-help-message" rows="5" maxlength="2000" required></textarea><button class="btn pri auth-submit" type="submit">'+tr('Send','भेजें')+'</button><p id="venu-auth-message" class="auth-message"></p></form><div style="margin-top:20px;border-top:1px solid var(--line);padding-top:16px;display:grid;gap:10px"><h3 style="margin:0;font-size:1rem">'+tr('Help FAQ & Website Policies','सहायता (FAQ) एवं वेबसाइट नीतियाँ')+'</h3><details style="border:1px solid var(--line);border-radius:8px;padding:10px 12px"><summary style="cursor:pointer;font-weight:600">'+tr('How to use Books, 3D Models & Mock Tests','किताबें, 3D मॉडल और मॉक टेस्ट कैसे चलाएँ')+'</summary><p style="margin:8px 0 0;font-size:.9rem;line-height:1.55">'+tr('Open Class 11 or 12 from Home, tap any chapter from the Book Index to see its Topic Index, and use EN/हिं or Light/Dark mode from the top bar. Open Mock Tests from Home for 30-question timed CBT practice.','होम से कक्षा 11 या 12 खोलें, बुक इंडेक्स से किसी भी चैप्टर पर टैप करें और ऊपर से EN/हिं या लाइट/डार्क मोड बदलें। मॉक टेस्ट के लिए होम पर Mock Tests कार्ड खोलें।')+'</p></details><details style="border:1px solid var(--line);border-radius:8px;padding:10px 12px"><summary style="cursor:pointer;font-weight:600">'+tr('Privacy Policy','गोपनीयता नीति (Privacy Policy)')+'</summary><p style="margin:8px 0 0;font-size:.9rem;line-height:1.55">'+tr('Venu JEE stores your study progress, bookmarks, theme and language preferences locally on your device, and uses Firebase Authentication/Firestore only for optional account sign-in, profile info, and public feedback comments. We never sell or share personal data with third-party advertisers.','Venu JEE आपकी पढ़ाई की प्रगति, बुकमार्क, भाषा और थीम आपके डिवाइस पर सहेजता है। केवल वैकल्पिक लॉगिन, प्रोफ़ाइल और पब्लिक कमेंट के लिए Firebase उपयोग होता है। हम कोई व्यक्तिगत डेटा तीसरे पक्ष को नहीं बेचते।')+'</p></details><details style="border:1px solid var(--line);border-radius:8px;padding:10px 12px"><summary style="cursor:pointer;font-weight:600">'+tr('Terms of Use & Academic Policy','उपयोग की शर्तें एवं शैक्षणिक नीति (Terms of Use)')+'</summary><p style="margin:8px 0 0;font-size:.9rem;line-height:1.55">'+tr('All notes, formulas, 2D/3D diagrams, and mock tests are provided for NCERT, CBSE, ISC, JEE, and Olympiad self-study. Public comments must stay respectful and educational.','सभी नोट्स, सूत्र, 2D/3D चित्र और मॉक टेस्ट NCERT, CBSE, ISC, JEE और ओलंपियाड की तैयारी के लिए हैं। कृपया टिप्पणियों में शालीनता और शैक्षणिक भाषा बनाए रखें।')+'</p></details></div><p class="auth-foot"><button type="button" id="venu-help-home">'+tr('Back to Home','होम पर वापस जाएँ')+'</button></p></div></section>';
 d.getElementById('venu-help-home').onclick=goHome;
 d.getElementById('venu-help-form').onsubmit=function(e){e.preventDefault();var m=d.getElementById('venu-help-message').value.trim(),u=auth.currentUser,type=d.getElementById('venu-help-type').value;if(m.length<5||!u){msg('venu-auth-message',tr('Please enter at least 5 characters.','कृपया कम से कम 5 अक्षर लिखें।'),true);return;}var b=this.querySelector('button[type=submit]');b.disabled=true;var collection=type==='report'?'reports':'helpRequests';db.collection(collection).add({uid:u.uid,name:profile&&profile.name||'Guest',class:profile&&profile.class||'Guest',message:m,createdAt:w.firebase.firestore.FieldValue.serverTimestamp()}).then(function(){if(data.recordEvent)data.recordEvent(type==='report'?'report':'help_request',{message:m});msg('venu-auth-message',type==='report'?tr('Your report has been sent.','आपकी रिपोर्ट भेज दी गई है।'):tr('Your help request has been sent.','आपका सहायता अनुरोध भेज दिया गया है।'),false);d.getElementById('venu-help-message').value='';}).catch(function(x){msg('venu-auth-message',tr('Could not send your message: ','संदेश नहीं भेजा जा सका: ')+friendly(x),true);}).finally(function(){b.disabled=false;});};
}
function goHome(){w.VENU_AUTH_LOCKED=false;authScreen='';w.VENU_AUTH_SCREEN='';try{sessionStorage.removeItem('venu.view');}catch(e){}var wasHome=(location.hash==='#home'||location.hash==='home');location.hash='home';renderHeader();if(wasHome){try{w.dispatchEvent(new Event('hashchange'));}catch(e){}}}
function logout(note){w.VENU_AUTH_LOCKED=true;pendingLoginNote=note||'';var end=data.endSession?data.endSession():Promise.resolve();end.finally(function(){auth.signOut().then(function(){profile=null;role='user';guest=false;activeMethod='unknown';try{sessionStorage.removeItem('venu.guestProfile');sessionStorage.removeItem('venu.profileDraft');localStorage.removeItem('venu.savedProfile');sessionStorage.removeItem('venu.loginMethod');sessionStorage.removeItem('venu.view');}catch(e){}location.hash='login';loginView(pendingLoginNote);});});}
function guardMock(){
 var h=location.hash.replace(/^#/,'');
 if(/^(mock|mock-|mock\d|t(11|12)|pyq|instructions)/.test(h)&&(!auth.currentUser||auth.currentUser.isAnonymous)){if(auth.currentUser&&auth.currentUser.isAnonymous){logout(tr('Sign in with your account to access Mock Tests and PYQs.','मॉक टेस्ट और पिछले वर्षों के प्रश्नों के लिए अपने खाते से लॉगिन करें।'));}else{pendingLoginNote=tr('Sign in with your account to access Mock Tests and PYQs.','मॉक टेस्ट और पिछले वर्षों के प्रश्नों के लिए अपने खाते से लॉगिन करें।');location.hash='login';loginView(pendingLoginNote);}return true;}
 return false;
}
d.addEventListener('click',function(e){var a=e.target.closest('a[href^="#"]');if(!a)return;var h=a.getAttribute('href').slice(1);if(/^(mock|mock-|mock\d|t(11|12)|pyq|instructions)/.test(h)&&(!auth.currentUser||auth.currentUser.isAnonymous)){e.preventDefault();e.stopPropagation();guardMock();}},true);
w.addEventListener('hashchange',function(){
 if(!auth.currentUser){
  var target=location.hash.replace(/^#/,'');
  if(target==='help'){helpView();return;}
  var blocked=/^(mock|mock-|\d|t(11|12)|pyq|instructions)/.test(target);
  var note=pendingLoginNote||(blocked?tr('Sign in with your account to access Mock Tests and PYQs.','मॉक टेस्ट और पिछले वर्षों के प्रश्नों के लिए अपने खाते से लॉगिन करें।'):'');
  pendingLoginNote=note;
  if(location.hash!=='#login')location.hash='login';
  loginView(note);return;
 }
 if(!w.VENU_AUTH_LOCKED){
  var curH=location.hash.replace(/^#/,'');
  if(!/^(login|signup|profile|confirmation)$/.test(curH)){
   authScreen='';w.VENU_AUTH_SCREEN='';
   try{sessionStorage.removeItem('venu.view');}catch(e){}
  }
 }
 if(guardMock())return;
});
auth.onAuthStateChanged(function(u){
 if(!u){
  w.VENU_AUTH_LOCKED=true;
  var target=location.hash.replace(/^#/,'');
  var blocked=/^(mock|mock-|\d|t(11|12)|pyq|instructions)/.test(target);
  var note=pendingLoginNote||(blocked?tr('Sign in with your account to access Mock Tests and PYQs.','मॉक टेस्ट और पिछले वर्षों के प्रश्नों के लिए अपने खाते से लॉगिन करें।'):'');
  pendingLoginNote=note;
  profile=null;guest=false;role='user';authReady=true;
  if(location.hash!=='#login')location.hash='login';
  loginView(note);return;
 }
 enter(u).catch(function(x){
  app.innerHTML='<section class="in auth-wrap"><div class="auth-card"><h1>Account error</h1><p>'+esc(friendly(x))+'</p><button class="btn" id="venu-retry">Retry</button></div></section>';
  d.getElementById('venu-retry').onclick=function(){enter(u);};
 });
});
w.addEventListener('venu:languagechange',function(){
 renderHeader();
 if(auth.currentUser&&!w.VENU_AUTH_LOCKED&&!w.VENU_AUTH_SCREEN){authScreen='';return;}
 if(!authReady||!authScreen)return;
 if(auth.currentUser&&authScreen==='login'){authScreen='';w.VENU_AUTH_SCREEN='';w.VENU_AUTH_LOCKED=false;return;}
 var values={};app.querySelectorAll('input[id],textarea[id],select[id]').forEach(function(el){values[el.id]=el.value;});
 if(authScreen==='login')loginView(authScreenArg);
 else if(authScreen==='signup')signupView();
 else if(authScreen==='profile')profileView(authScreenArg);
 else if(authScreen==='confirmation')confirmationView(authScreenArg);
 else if(authScreen==='help')helpView();
 else if(authScreen==='profileMenu')profileMenu();
 else if(authScreen==='dashboard')dashboard(auth.currentUser);
 Object.keys(values).forEach(function(id){var el=d.getElementById(id);if(el)el.value=values[id];});
});
})(window,document);