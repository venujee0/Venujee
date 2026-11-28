(function(w,d){
'use strict';
var fb=w.VENU_FIREBASE,auth,db,app,busy=false,profile=null,role='user',guest=false,activeMethod='unknown',authReady=false,recaptchaReady=false,pendingLoginNote='';
if(!fb||!fb.ready||!fb.auth||!fb.db){console.error('VenuJEE auth: Firebase unavailable');return;}
auth=fb.auth;db=fb.db;app=d.getElementById('app');
var data=w.VENU_DATA||{},providers=w.VENU_AUTH_PROVIDERS||{};
function esc(v){return String(v==null?'':v).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function msg(id,s,bad){var e=d.getElementById(id);if(e){e.textContent=s;e.className='auth-message'+(bad?' is-error':'');}}
function userRef(u){return db.collection('users').doc(u.uid);}
function adminCheck(u){return db.collection('admins').doc(u.uid).get().then(function(x){return x.exists&&x.data().role==='admin';});}
function methodOf(u){return activeMethod!=='unknown'?activeMethod:(providers.method?providers.method(u):u.isAnonymous?'guest':'email');}
function friendly(x){var c=x&&x.code||'',m={'auth/invalid-email':'Email address sahi nahi hai.','auth/user-not-found':'Is email ka account nahi mila.','auth/wrong-password':'Password galat hai.','auth/invalid-credential':'Email ya password galat hai.','auth/email-already-in-use':'Is email se account pehle se bana hai.','auth/weak-password':'Password kam se kam 6 characters ka rakho.','auth/too-many-requests':'Bahut attempts ho gaye. Thodi der baad try karo.','auth/network-request-failed':'Internet connection check karo.','auth/popup-closed-by-user':'Google login cancel ho gaya.','auth/unauthorized-domain':'Firebase Authentication mein ven ujee0.github.io authorized domain add karo.','auth/operation-not-allowed':'Firebase Console mein ye login provider enable karo.'};return m[c]||String(x&&x.message||'Dobara try karo.');}
function setLoginMethod(v){activeMethod=v;try{sessionStorage.setItem('venu.loginMethod',v);}catch(e){}}
function getLoginMethod(u){var v=activeMethod;try{v=v==='unknown'?(sessionStorage.getItem('venu.loginMethod')||'unknown'):v;}catch(e){}if(v==='unknown')v=providers.method?providers.method(u):(u.isAnonymous?'guest':'email');activeMethod=v;return v;}
function loginView(note){
 d.getElementById('pager').hidden=true;
 app.innerHTML='<section class="in auth-wrap"><div class="auth-card"><p class="auth-kicker">VENU JEE · STUDENT PORTAL</p><h1>Login to continue</h1><p class="auth-lead">Account se login karo ya sirf Notes padhne ke liye Guest chuno.</p><form id="venu-login-form" class="auth-form"><label for="venu-email">Email</label><input id="venu-email" type="email" autocomplete="username" required maxlength="254" placeholder="you@example.com"><label for="venu-password">Password</label><input id="venu-password" type="password" autocomplete="current-password" required minlength="6" placeholder="Password"><button class="btn pri auth-submit" type="submit">Login with Email</button><p id="venu-auth-message" class="auth-message" role="status">'+esc(note||'')+'</p></form><div class="auth-links"><button type="button" id="venu-forgot">Forgot password?</button><button type="button" id="venu-signup-open">Create account</button></div><div class="auth-divider">OR</div><button class="btn auth-submit" type="button" id="venu-google">Continue with Google</button><div class="auth-phone"><label for="venu-phone">Phone number with country code</label><input id="venu-phone" type="tel" autocomplete="tel" placeholder="+91XXXXXXXXXX"><div id="venu-recaptcha"></div><button class="btn auth-submit" type="button" id="venu-send-otp">Send OTP</button><p class="auth-foot">Phone OTP SMS ke liye Firebase billing / Blaze ki zaroorat pad sakti hai. Abhi project Spark plan par hai.</p><div id="venu-otp-wrap" hidden><label for="venu-otp">OTP</label><input id="venu-otp" inputmode="numeric" autocomplete="one-time-code" maxlength="6" placeholder="6 digit OTP"><button class="btn auth-submit" type="button" id="venu-verify-otp">Verify OTP</button></div></div><div class="auth-divider">OR</div><button class="btn auth-guest" type="button" id="venu-guest">Continue as Guest</button><p class="auth-foot">Guest ko sirf Notes milenge. Mock Test / PYQ ke liye account login zaroori hai.</p></div></section>';
 d.getElementById('venu-login-form').onsubmit=function(e){e.preventDefault();if(busy)return;busy=true;setLoginMethod('email');var b=this.querySelector('button[type=submit]');b.disabled=true;auth.setPersistence(w.firebase.auth.Auth.Persistence.LOCAL).then(function(){return auth.signInWithEmailAndPassword(d.getElementById('venu-email').value.trim(),d.getElementById('venu-password').value);}).catch(function(x){msg('venu-auth-message',friendly(x),true);}).finally(function(){busy=false;b.disabled=false;});};
 d.getElementById('venu-signup-open').onclick=signupView;
 d.getElementById('venu-forgot').onclick=function(){var email=d.getElementById('venu-email').value.trim();if(!email){msg('venu-auth-message','Pehle email likho.',true);return;}auth.sendPasswordResetEmail(email).then(function(){msg('venu-auth-message','Password reset email bhej diya gaya hai. Inbox check karo.',false);}).catch(function(x){msg('venu-auth-message',friendly(x),true);});};
 d.getElementById('venu-google').onclick=function(){if(busy)return;busy=true;setLoginMethod('google');this.disabled=true;providers.google().catch(function(x){msg('venu-auth-message',friendly(x),true);}).finally(function(){busy=false;var b=d.getElementById('venu-google');if(b)b.disabled=false;});};
 d.getElementById('venu-guest').onclick=function(){if(busy)return;busy=true;var b=this;b.disabled=true;setLoginMethod('guest');auth.setPersistence(w.firebase.auth.Auth.Persistence.SESSION).then(function(){return auth.signInAnonymously();}).catch(function(x){msg('venu-auth-message',friendly(x),true);}).finally(function(){busy=false;b.disabled=false;});};
 d.getElementById('venu-send-otp').onclick=function(){var phone=d.getElementById('venu-phone').value.trim();if(!/^\+[1-9]\d{7,14}$/.test(phone)){msg('venu-auth-message','Phone number country code ke saath likho, jaise +91XXXXXXXXXX.',true);return;}if(busy)return;busy=true;var b=this;b.disabled=true;setLoginMethod('phone');providers.sendPhone(phone,'venu-recaptcha').then(function(){d.getElementById('venu-otp-wrap').hidden=false;msg('venu-auth-message','OTP bhej diya gaya. SMS check karo.',false);}).catch(function(x){msg('venu-auth-message',friendly(x),true);}).finally(function(){busy=false;b.disabled=false;});};
 d.getElementById('venu-verify-otp').onclick=function(){var code=d.getElementById('venu-otp').value.trim();if(!/^\d{6}$/.test(code)){msg('venu-auth-message','6 digit OTP likho.',true);return;}if(busy)return;busy=true;setLoginMethod('phone');providers.verifyPhone(code).catch(function(x){msg('venu-auth-message',friendly(x),true);}).finally(function(){busy=false;});};
}
function signupView(){app.innerHTML='<section class="in auth-wrap"><div class="auth-card"><p class="auth-kicker">VENU JEE ACCOUNT</p><h1>Create account</h1><form id="venu-signup-form" class="auth-form"><label>Email</label><input id="venu-new-email" type="email" required autocomplete="email"><label>Password</label><input id="venu-new-password" type="password" minlength="6" required autocomplete="new-password"><button class="btn pri auth-submit" type="submit">Create account</button><p id="venu-auth-message" class="auth-message"></p></form><p class="auth-foot"><button type="button" id="venu-back-login">Back to Login</button></p></div></section>';
 d.getElementById('venu-signup-form').onsubmit=function(e){e.preventDefault();if(busy)return;busy=true;setLoginMethod('email');var b=this.querySelector('button[type=submit]');b.disabled=true;auth.setPersistence(w.firebase.auth.Auth.Persistence.LOCAL).then(function(){return auth.createUserWithEmailAndPassword(d.getElementById('venu-new-email').value.trim(),d.getElementById('venu-new-password').value);}).catch(function(x){msg('venu-auth-message',friendly(x),true);}).finally(function(){busy=false;b.disabled=false;});};
 d.getElementById('venu-back-login').onclick=function(){loginView();};
}
function enter(u){
 pendingLoginNote='';
 guest=!!u.isAnonymous;
 return adminCheck(u).then(function(isAdmin){
  role=isAdmin?'admin':guest?'guest':'user';
  if(isAdmin){profile={name:u.displayName||u.email||'Admin',class:'Admin',confirmed:true};dashboard(u);return;}
  if(guest){
   try{profile=JSON.parse(sessionStorage.getItem('venu.guestProfile')||'null');}catch(e){profile=null;}
   if(!profile||!profile.name||![11,12].includes(Number(profile.class))){profileView(true);}
   else{profile.confirmed=false;confirmationView(true);}
   return;
  }
  return userRef(u).get().then(function(doc){
   profile=doc.exists?doc.data():null;
   if(!profile||!profile.name||![11,12].includes(Number(profile.class)))profileView(false);
   else confirmationView(false);
  });
 });
}
function profileView(isGuest){
 var old=profile||{};
 app.innerHTML='<section class="in auth-wrap"><div class="auth-card"><p class="auth-kicker">STUDENT PROFILE</p><h1>Apna naam aur class batao</h1><p class="auth-lead">Har login ke baad details confirm karni hongi.</p><form id="venu-profile-form" class="auth-form"><label for="venu-student-name">Name</label><input id="venu-student-name" maxlength="50" minlength="2" required placeholder="Apna naam" value="'+esc(old.name||'')+'"><label for="venu-student-class">Class</label><select id="venu-student-class" class="sel" required><option value="">Choose class</option><option value="11" '+(Number(old.class)===11?'selected':'')+'>Class 11th</option><option value="12" '+(Number(old.class)===12?'selected':'')+'>Class 12th</option></select><button class="btn pri auth-submit" type="submit">Continue</button><p id="venu-auth-message" class="auth-message"></p></form></div></section>';
 d.getElementById('venu-profile-form').onsubmit=function(e){e.preventDefault();var name=d.getElementById('venu-student-name').value.trim(),cls=Number(d.getElementById('venu-student-class').value);if(name.length<2||![11,12].includes(cls)){msg('venu-auth-message','Sahi naam aur class select karo.',true);return;}profile={name:name,class:cls,confirmed:false};if(isGuest){try{sessionStorage.setItem('venu.guestProfile',JSON.stringify(profile));}catch(x){}confirmationView(true);}else{confirmationView(false);}};
}
function confirmationView(isGuest){
 var user=auth.currentUser;
 app.innerHTML='<section class="in auth-wrap"><div class="auth-card"><p class="auth-kicker">CONFIRM YOUR DETAILS</p><h1>Ek baar confirm kar lo</h1><div class="auth-notice"><p><b>Name:</b> '+esc(profile.name)+'</p><p><b>Class:</b> '+esc(profile.class)+'th</p><p>Venu JEE education aur JEE preparation ke liye hai. Login account ki security aur Notes / Mock Test access manage karne ke liye hai.</p><p>Aapka naam, class, login method aur learning activity profile se linked ho sakte hain. Email / phone Firebase Authentication ke saath private profile record mein bhi store ho sakta hai, taaki admin account identify kar sake. Password Firestore mein store nahi hota aur admin ko nahi dikhta. Public feedback sabhi visitors dekh sakte hain.</p><p>Confirm dabane ke baad hi Home khulega.</p></div><button class="btn pri auth-submit" id="venu-confirm" type="button">Confirm and Continue</button><button class="btn auth-submit" id="venu-edit-details" type="button">Edit name / class</button><p id="venu-auth-message" class="auth-message"></p></div></section>';
 d.getElementById('venu-edit-details').onclick=function(){profileView(isGuest);};
 d.getElementById('venu-confirm').onclick=function(){
  var u=auth.currentUser;if(!u)return;
  var m=getLoginMethod(u);
  var save=isGuest?Promise.resolve().then(function(){try{sessionStorage.setItem('venu.guestProfile',JSON.stringify({name:profile.name,class:Number(profile.class),confirmed:true}));}catch(e){} }):(data.saveProfile?data.saveProfile(u,profile,m):userRef(u).set({name:profile.name,nameLower:profile.name.toLowerCase(),class:Number(profile.class),confirmed:true,loginMethod:m,updatedAt:w.firebase.firestore.FieldValue.serverTimestamp()},{merge:true}));
  save.then(function(){profile.confirmed=true;if(!isGuest&&data.startSession)return data.startSession(u,m);}).then(function(){location.hash='home';renderHeader();if(w.VENU_DATA)w.VENU_DATA.recordEvent('visit',{route:'home'});}).catch(function(x){msg('venu-auth-message',friendly(x),true);});
 };
}
function dashboard(u){
 app.innerHTML='<section class="in admin-wrap"><div class="admin-head"><div><p class="auth-kicker">VENU JEE · ADMIN</p><h1>Admin Dashboard</h1><p class="auth-lead">'+esc(u.email||'Admin')+'</p></div><button class="btn" id="venu-admin-logout">Logout</button></div><div class="admin-grid"><article class="admin-stat"><span>Total registered users</span><strong id="admin-user-count">…</strong></article><article class="admin-stat"><span>Feedback</span><strong id="admin-feedback-count">…</strong></article><article class="admin-stat"><span>Help requests</span><strong id="admin-help-count">…</strong></article><article class="admin-stat"><span>Reports</span><strong id="admin-report-count">…</strong></article></div><section class="admin-panel admin-users"><div class="admin-user-head"><div><h2>All User Details</h2><p>Naam search karo aur user par click karke complete history dekho.</p></div><input id="admin-user-search" type="search" placeholder="Search name, email or phone"></div><div id="admin-user-list">Users load ho rahe hain…</div><div id="admin-user-detail"></div></section><div class="admin-columns"><section class="admin-panel"><h2>Recent feedback / comments</h2><div id="admin-feedback-list">Loading…</div></section><section class="admin-panel"><h2>Help requests</h2><div id="admin-help-list">Loading…</div></section><section class="admin-panel"><h2>Reports</h2><div id="admin-report-list">Loading…</div></section></div></section>';
 d.getElementById('venu-admin-logout').onclick=logout;
 loadAdminData();
}
var adminUsers=[];
function loadAdminData(){
 db.collection('users').limit(500).get().then(function(s){adminUsers=s.docs.map(function(x){return Object.assign({uid:x.id},x.data());}).sort(function(a,b){return String(a.name||'').localeCompare(String(b.name||''));});renderUserList();d.getElementById('admin-user-count').textContent=adminUsers.length;}).catch(function(e){d.getElementById('admin-user-list').textContent=friendly(e);});
 loadAdminCollection('feedback','admin-feedback-count','admin-feedback-list',true);
 loadAdminCollection('helpRequests','admin-help-count','admin-help-list',false);
 loadAdminCollection('reports','admin-report-count','admin-report-list',false);
 d.getElementById('admin-user-search').oninput=renderUserList;
}
function renderUserList(){
 var q=(d.getElementById('admin-user-search').value||'').trim().toLowerCase(),items=adminUsers.filter(function(x){return [x.name,x.email,x.phoneNumber,x.class].join(' ').toLowerCase().indexOf(q)>-1;});
 d.getElementById('admin-user-list').innerHTML=items.length?items.map(function(x){return '<button class="admin-user-row" type="button" data-user="'+esc(x.uid)+'"><span><b>'+esc(x.name||'Unnamed')+'</b><small>'+esc(x.email||x.phoneNumber||'No email / phone')+'</small></span><span>Class '+esc(x.class||'—')+'<small>'+esc(x.loginMethod||'unknown')+'</small></span></button>';}).join(''):'<p>No matching users.</p>';
 Array.prototype.forEach.call(d.querySelectorAll('[data-user]'),function(b){b.onclick=function(){showUser(b.getAttribute('data-user'));};});
}
function showUser(uid){
 var user=adminUsers.find(function(x){return x.uid===uid;});if(!user)return;
 var host=d.getElementById('admin-user-detail');
 host.innerHTML='<section class="admin-detail"><div class="admin-detail-head"><h2>'+esc(user.name||'User')+' · Complete Details</h2><button class="btn" id="admin-detail-close">Close</button></div><div class="admin-detail-grid"><div><b>Name</b><span>'+esc(user.name||'—')+'</span></div><div><b>Class</b><span>'+esc(user.class||'—')+'</span></div><div><b>Login method</b><span>'+esc(user.loginMethod||'—')+'</span></div><div><b>Email</b><span>'+esc(user.email||'—')+'</span></div><div><b>Phone</b><span>'+esc(user.phoneNumber||'—')+'</span></div><div><b>UID</b><span>'+esc(uid)+'</span></div><div><b>Created</b><span>'+fmt(user.createdAt||user.updatedAt)+'</span></div><div><b>Last login</b><span>'+fmt(user.lastLoginAt)+'</span></div></div><div class="admin-stats-row"><div><b id="detail-visits">…</b><small>Visits</small></div><div><b id="detail-time">…</b><small>Time spent</small></div><div><b id="detail-mock">…</b><small>Mock tests</small></div><div><b id="detail-pyq">…</b><small>PYQs</small></div><div><b id="detail-class">…</b><small>Class tests</small></div></div><h3>Sessions</h3><div id="detail-sessions">Loading…</div><h3>Reports / Help</h3><div id="detail-reports">Loading…</div><h3>Comments / Feedback</h3><div id="detail-comments">Loading…</div><h3>Recent activity</h3><div id="detail-activity">Loading…</div><h3>Test attempts</h3><div id="detail-attempts">Loading…</div></section>';
 d.getElementById('admin-detail-close').onclick=function(){host.innerHTML='';};
 var ref=userRef(uid);
 function getSub(name){return ref.collection(name).orderBy('createdAt','desc').limit(100).get().catch(function(){return {docs:[],size:0};});}
 Promise.all([getSub('sessions'),getSub('activity'),getSub('testAttempts'),getSub('pyqAttempts'),getSub('classTestAttempts'),db.collection('helpRequests').where('uid','==',uid).limit(100).get().catch(function(){return {docs:[]};}),db.collection('feedback').where('uid','==',uid).limit(100).get().catch(function(){return {docs:[]};}),db.collection('reports').where('uid','==',uid).limit(100).get().catch(function(){return {docs:[]};})]).then(function(a){
  var sessions=a[0].docs.map(function(x){return x.data();}),acts=a[1].docs.map(function(x){return x.data();}),mock=a[2].docs.map(function(x){return x.data();}),pyq=a[3].docs.map(function(x){return x.data();}),cls=a[4].docs.map(function(x){return x.data();}),helps=a[5].docs.map(function(x){return x.data();}),comments=a[6].docs.map(function(x){return x.data();}),reports=a[7].docs.map(function(x){return x.data();});
  var visits=sessions.length,time=sessions.reduce(function(n,x){return n+(Number(x.durationSeconds)||0);},0);
  d.getElementById('detail-visits').textContent=visits;d.getElementById('detail-time').textContent=formatDuration(time);d.getElementById('detail-mock').textContent=mock.length;d.getElementById('detail-pyq').textContent=pyq.length;d.getElementById('detail-class').textContent=cls.length;
  renderRows('detail-sessions',sessions,function(x){return '<b>'+esc(x.method||'unknown')+'</b> · '+fmt(x.startedAt)+' · '+formatDuration(x.durationSeconds)+' · '+(x.active?'Active':'Ended');});
  renderRows('detail-reports',helps.concat(reports),function(x){return '<b>'+fmt(x.createdAt)+'</b><p>'+esc(x.message||'')+'</p>';});
  renderRows('detail-comments',comments,function(x){return '<b>'+fmt(x.createdAt)+'</b><p>'+esc(x.message||'')+'</p>';});
  renderRows('detail-activity',acts,function(x){return '<b>'+esc(x.type||'activity')+'</b> · '+fmt(x.createdAt)+' <small>'+esc(JSON.stringify(x.details||{}))+'</small>';});
  var all=mock.map(function(x){return Object.assign({kind:'Mock Test'},x);}).concat(pyq.map(function(x){return Object.assign({kind:'PYQ'},x);})).concat(cls.map(function(x){return Object.assign({kind:'Class Test'},x);}));
  renderRows('detail-attempts',all,function(x){return '<b>'+esc(x.kind)+'</b> · '+fmt(x.createdAt)+' · Score '+esc(x.score==null?'—':x.score);});
 }).catch(function(e){host.querySelector('.admin-detail').insertAdjacentHTML('beforeend','<p class="auth-message is-error">'+esc(friendly(e))+'</p>');});
}
function loadAdminCollection(name,countId,listId,publicRead){
 db.collection(name).orderBy('createdAt','desc').limit(30).get().then(function(s){d.getElementById(countId).textContent=s.size;renderRows(listId,s.docs.map(function(x){return x.data();}),function(x){return '<b>'+esc(x.name||'Student')+' · Class '+esc(x.class||'—')+'</b><p>'+esc(x.message||'')+'</p><small>'+fmt(x.createdAt)+'</small>';});}).catch(function(e){d.getElementById(listId).textContent=friendly(e);});
}
function renderRows(id,items,fn){var el=d.getElementById(id);if(el)el.innerHTML=items.length?items.map(function(x){return '<article class="admin-item">'+fn(x)+'</article>';}).join(''):'<p>Abhi koi record nahi hai.</p>';}
function fmt(x){try{return x&&x.toDate?x.toDate().toLocaleString():x?new Date(x).toLocaleString():'—';}catch(e){return '—';}}
function formatDuration(n){n=Math.max(0,Number(n)||0);var h=Math.floor(n/3600),m=Math.floor(n%3600/60),s=n%60;return h?h+'h '+m+'m':m+'m '+s+'s';}
function renderHeader(){
 var top=d.querySelector('.topr');if(!top||!auth.currentUser)return;
 var old=d.getElementById('venu-auth-controls');if(old)old.remove();
 var box=d.createElement('div');box.id='venu-auth-controls';box.className='venu-auth-controls';
 box.innerHTML='<button type="button" class="homebtn" id="venu-help-open">Help</button><button type="button" class="venu-profile-chip" id="venu-profile-open"><span class="venu-avatar">☺</span><span class="venu-class-sticker">Class '+esc(profile&&profile.class?(Number(profile.class)?profile.class+'th':'Guest'):'—')+'</span></button>';
 top.insertBefore(box,top.firstChild);d.getElementById('venu-help-open').onclick=helpView;d.getElementById('venu-profile-open').onclick=profileMenu;
}
function profileMenu(){
 app.innerHTML='<section class="in auth-wrap"><div class="auth-card"><p class="auth-kicker">YOUR PROFILE</p><h1>Profile</h1><form id="venu-edit-profile" class="auth-form"><label>Name</label><input id="venu-edit-name" maxlength="50" required value="'+esc(profile.name||'')+'"><label>Class</label><select id="venu-edit-class" class="sel"><option value="11" '+(Number(profile.class)===11?'selected':'')+'>Class 11th</option><option value="12" '+(Number(profile.class)===12?'selected':'')+'>Class 12th</option></select><button class="btn pri auth-submit" type="submit">Save changes</button><p id="venu-auth-message" class="auth-message"></p></form><button class="btn auth-submit" id="venu-profile-logout">Logout</button><p class="auth-foot"><a href="#home">Back to Home</a></p></div></section>';
 d.getElementById('venu-edit-profile').onsubmit=function(e){e.preventDefault();var n=d.getElementById('venu-edit-name').value.trim(),c=Number(d.getElementById('venu-edit-class').value);if(n.length<2)return;profile.name=n;profile.class=c;if(guest){try{sessionStorage.setItem('venu.guestProfile',JSON.stringify(profile));}catch(x){}location.hash='home';renderHeader();}else{userRef(auth.currentUser).set({name:n,nameLower:n.toLowerCase(),class:c,updatedAt:w.firebase.firestore.FieldValue.serverTimestamp()},{merge:true}).then(function(){location.hash='home';renderHeader();}).catch(function(x){msg('venu-auth-message',friendly(x),true);});}};
 d.getElementById('venu-profile-logout').onclick=logout;
}
function helpView(){
 app.innerHTML='<section class="in auth-wrap"><div class="auth-card"><p class="auth-kicker">VENU JEE SUPPORT</p><h1>Help Center</h1><p class="auth-lead">Apni dikkat likho. Admin ise dekh sakega.</p><form id="venu-help-form" class="auth-form"><label>Request type</label><select id="venu-help-type" class="sel"><option value="help">Help request</option><option value="report">Report a problem</option></select><label>Problem / Message</label><textarea id="venu-help-message" rows="5" maxlength="2000" required></textarea><button class="btn pri auth-submit" type="submit">Send request</button><p id="venu-auth-message" class="auth-message"></p></form><p class="auth-foot"><a href="#home">Back to Home</a></p></div></section>';
 d.getElementById('venu-help-form').onsubmit=function(e){e.preventDefault();var m=d.getElementById('venu-help-message').value.trim(),u=auth.currentUser,type=d.getElementById('venu-help-type').value;if(m.length<5||!u)return;db.collection(type==='report'?'reports':'helpRequests').add({uid:u.uid,name:profile.name||'Guest',class:profile.class||'Guest',message:m,createdAt:w.firebase.firestore.FieldValue.serverTimestamp()}).then(function(){if(data.recordEvent)data.recordEvent(type==='report'?'report':'help_request',{message:m});msg('venu-auth-message',type==='report'?'Report bhej di gayi.':'Help request bhej di gayi.',false);d.getElementById('venu-help-message').value='';}).catch(function(x){msg('venu-auth-message',friendly(x),true);});};
}
function logout(note){pendingLoginNote=note||'';var end=data.endSession?data.endSession():Promise.resolve();end.finally(function(){auth.signOut().then(function(){profile=null;role='user';guest=false;activeMethod='unknown';try{sessionStorage.removeItem('venu.guestProfile');sessionStorage.removeItem('venu.loginMethod');}catch(e){}location.hash='login';loginView();});});}
function guardMock(){
 var h=location.hash.replace(/^#/,'');
 if(/^(mock|mock-|mock\d|t(11|12)|pyq|instructions)/.test(h)&&(!auth.currentUser||auth.currentUser.isAnonymous)){if(auth.currentUser&&auth.currentUser.isAnonymous){logout('Mock Test / PYQ ke liye Gmail, email ya phone se login karo.');}else{pendingLoginNote='Mock Test / PYQ ke liye Gmail, email ya phone se login karo.';location.hash='login';loginView(pendingLoginNote);}return true;}
 return false;
}
d.addEventListener('click',function(e){var a=e.target.closest('a[href^="#"]');if(!a)return;var h=a.getAttribute('href').slice(1);if(/^(mock|mock-|mock\d|t(11|12)|pyq|instructions)/.test(h)&&(!auth.currentUser||auth.currentUser.isAnonymous)){e.preventDefault();e.stopPropagation();guardMock();}},true);
w.addEventListener('hashchange',function(){
 if(!auth.currentUser){
  var target=location.hash.replace(/^#/,'');
  var blocked=/^(mock|mock-|\d|t(11|12)|pyq|instructions)/.test(target);
  var note=pendingLoginNote||(blocked?'Mock Test / PYQ ke liye login zaroori hai.':'');
  pendingLoginNote=note;
  if(location.hash!=='#login')location.hash='login';
  loginView(note);return;
 }
 if(guardMock())return;
});
auth.onAuthStateChanged(function(u){
 if(!u){
  var target=location.hash.replace(/^#/,'');
  var blocked=/^(mock|mock-|\d|t(11|12)|pyq|instructions)/.test(target);
  var note=pendingLoginNote||(blocked?'Mock Test / PYQ ke liye login zaroori hai.':'');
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
})(window,document);