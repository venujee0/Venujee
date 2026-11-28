(function(w,d){
'use strict';
var fb=w.VENU_FIREBASE;
if(!fb||!fb.ready||!fb.auth||!fb.db){console.warn('Venu JEE auth unavailable: Firebase is not ready');return;}
var auth=fb.auth,db=fb.db,app=d.getElementById('app');
var busy=false;
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function setMessage(id,msg,bad){var el=d.getElementById(id);if(el){el.textContent=msg||'';el.className='auth-message'+(bad?' is-error':'');}}
function adminCheck(user){return db.collection('admins').doc(user.uid).get().then(function(doc){return doc.exists&&doc.data()&&doc.data().role==='admin';});}
function loginView(){
 if(!app)return;
 app.innerHTML='<section class="in auth-wrap"><div class="auth-card"><p class="auth-kicker">VENU JEE ACCOUNT</p><h1>Welcome back</h1><p class="auth-lead">Sign in to continue. You can also browse the website without logging in.</p><form id="venu-login-form" class="auth-form"><label for="venu-email">Gmail / Email</label><input id="venu-email" name="email" type="email" autocomplete="username" required maxlength="254" placeholder="you@example.com"><label for="venu-password">Password</label><input id="venu-password" name="password" type="password" autocomplete="current-password" required minlength="6" placeholder="Enter your password"><button class="btn pri auth-submit" type="submit">Login</button><p id="venu-auth-message" class="auth-message" role="status" aria-live="polite"></p></form><div class="auth-links"><button type="button" id="venu-forgot">Forgot password?</button><button type="button" id="venu-show-signup">Create account</button></div><p class="auth-foot"><a href="#home">← Continue without login</a></p></div></section>';
 d.getElementById('venu-login-form').addEventListener('submit',function(e){
  e.preventDefault();if(busy)return;busy=true;var email=d.getElementById('venu-email').value.trim(),password=d.getElementById('venu-password').value;
  var btn=this.querySelector('button[type=submit]');btn.disabled=true;btn.textContent='Signing in…';
  auth.signInWithEmailAndPassword(email,password).then(function(cred){return adminCheck(cred.user).then(function(isAdmin){location.hash=isAdmin?'admin':'home';});}).catch(function(err){setMessage('venu-auth-message',friendly(err),true);}).finally(function(){busy=false;btn.disabled=false;btn.textContent='Login';});
 });
 d.getElementById('venu-forgot').addEventListener('click',function(){var email=d.getElementById('venu-email').value.trim();if(!email){setMessage('venu-auth-message','Pehle apna email address likho.',true);return;}auth.sendPasswordResetEmail(email).then(function(){setMessage('venu-auth-message','Password reset email bhej diya gaya hai. Inbox check karo.',false);}).catch(function(err){setMessage('venu-auth-message',friendly(err),true);});});
 d.getElementById('venu-show-signup').addEventListener('click',signupView);
}
function signupView(){
 app.innerHTML='<section class="in auth-wrap"><div class="auth-card"><p class="auth-kicker">VENU JEE ACCOUNT</p><h1>Create account</h1><p class="auth-lead">Create a normal student account to use Venujee features.</p><form id="venu-signup-form" class="auth-form"><label for="venu-new-email">Gmail / Email</label><input id="venu-new-email" type="email" autocomplete="email" required maxlength="254" placeholder="you@example.com"><label for="venu-new-password">Password</label><input id="venu-new-password" type="password" autocomplete="new-password" required minlength="6" placeholder="At least 6 characters"><button class="btn pri auth-submit" type="submit">Create account</button><p id="venu-auth-message" class="auth-message" role="status" aria-live="polite"></p></form><div class="auth-links"><button type="button" id="venu-back-login">Already have an account? Login</button></div></div></section>';
 d.getElementById('venu-signup-form').addEventListener('submit',function(e){e.preventDefault();if(busy)return;busy=true;var email=d.getElementById('venu-new-email').value.trim(),password=d.getElementById('venu-new-password').value,btn=this.querySelector('button[type=submit]');btn.disabled=true;auth.createUserWithEmailAndPassword(email,password).then(function(){location.hash='home';}).catch(function(err){setMessage('venu-auth-message',friendly(err),true);}).finally(function(){busy=false;btn.disabled=false;});});
 d.getElementById('venu-back-login').addEventListener('click',loginView);
}
function friendly(err){var c=err&&err.code||'';var map={'auth/invalid-email':'Email address sahi nahi hai.','auth/user-not-found':'Is email ka account nahi mila.','auth/wrong-password':'Password galat hai.','auth/invalid-credential':'Email ya password galat hai.','auth/email-already-in-use':'Is email se account pehle se bana hua hai.','auth/weak-password':'Password kam se kam 6 characters ka rakho.','auth/too-many-requests':'Bahut attempts ho gaye. Thodi der baad try karo.','auth/network-request-failed':'Internet connection check karo.'};return map[c]||'Login nahi ho paya. '+(err&&err.message?err.message:'Dobara try karo.');}
function dashboard(user){
 app.innerHTML='<section class="in admin-wrap"><div class="admin-head"><div><p class="auth-kicker">VENU JEE · ADMIN</p><h1>Admin Dashboard</h1><p class="auth-lead">Signed in as '+esc(user.email)+'</p></div><button class="btn" id="venu-logout" type="button">Logout</button></div><div class="admin-grid"><article class="admin-stat"><span>Feedback messages</span><strong id="venu-feedback-count">—</strong></article><article class="admin-stat"><span>Help requests</span><strong id="venu-help-count">—</strong></article><article class="admin-stat"><span>Visitor analytics</span><strong>GA4</strong><small>Detailed Analytics is viewed in Firebase / Google Analytics.</small></article></div><div class="admin-columns"><section class="admin-panel"><h2>Recent feedback</h2><div id="venu-feedback-list">Loading…</div></section><section class="admin-panel"><h2>Help requests</h2><div id="venu-help-list">Loading…</div></section></div><p class="admin-note">Visitor totals and live active-user counts are not connected to this dashboard yet. We will add verified tracking separately.</p></section>';
 d.getElementById('venu-logout').addEventListener('click',function(){auth.signOut().then(function(){location.hash='home';});});
 loadCollection('feedback','venu-feedback-count','venu-feedback-list');
 loadCollection('helpRequests','venu-help-count','venu-help-list');
}
function loadCollection(name,countId,listId){
 db.collection(name).orderBy('createdAt','desc').limit(25).get().then(function(snap){
  d.getElementById(countId).textContent=String(snap.size);
  var list=d.getElementById(listId);if(!snap.size){list.textContent='Abhi koi submission nahi hai.';return;}
  list.innerHTML=snap.docs.map(function(doc){var x=doc.data()||{},date=x.createdAt&&x.createdAt.toDate?x.createdAt.toDate().toLocaleString():'';return '<article class="admin-item"><p>'+esc(x.message||'')+'</p><small>'+esc(date)+'</small></article>';}).join('');
 }).catch(function(err){var el=d.getElementById(listId);if(el)el.textContent='Data load nahi hua: '+friendly(err);});
}
function route(){
 var h=location.hash.replace(/^#/,'');
 if(h==='login'){if(auth.currentUser){adminCheck(auth.currentUser).then(function(a){location.hash=a?'admin':'home';});}else loginView();return;}
 if(h==='admin'){if(!auth.currentUser){location.hash='login';return;}adminCheck(auth.currentUser).then(function(a){if(a)dashboard(auth.currentUser);else{auth.signOut();location.hash='home';}}).catch(function(){app.innerHTML='<section class="in auth-wrap"><div class="auth-card"><h1>Access unavailable</h1><p>Admin role verify nahi ho paya. Firebase connection aur Rules check karo.</p><a href="#home">Home</a></div></section>';});return;}
}
var topRight=d.querySelector('.topr');
if(topRight&&!d.getElementById('venu-auth-link')){var link=d.createElement('a');link.id='venu-auth-link';link.className='homebtn';link.href='#login';link.textContent=auth.currentUser?'Account':'Login';topRight.insertBefore(link,topRight.firstChild);}
auth.onAuthStateChanged(function(user){var link=d.getElementById('venu-auth-link');if(link)link.textContent=user?'Account':'Login';if(location.hash==='#admin'||location.hash==='#login')route();});
w.addEventListener('hashchange',route);
if(location.hash==='#login'||location.hash==='#admin')route();
})(window,document);
