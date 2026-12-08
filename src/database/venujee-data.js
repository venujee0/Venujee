(function(w,d){
'use strict';
var fb=w.VENU_FIREBASE;
if(!fb||!fb.ready||!fb.db||!w.firebase){console.error('VenuJEE database service: Firebase unavailable');return;}
var db=fb.db, active=null, heartbeat=null, visibleSince=0, elapsed=0, lastTrackedRoute='';
function stamp(){return w.firebase.firestore.FieldValue.serverTimestamp();}
function inc(n){return w.firebase.firestore.FieldValue.increment(n||1);}
function userRef(uid){return db.collection('users').doc(uid);}

function activity(uid,type,details){
 if(!uid)return Promise.resolve();
 return userRef(uid).collection('activity').add({
  type:String(type||'activity').slice(0,60),
  details:details||{},
  createdAt:stamp()
 }).catch(function(){});
}

function getPageInfo(){
 var raw=(w.location&&w.location.hash)||'#home';
 var h=raw.replace(/^#/,'').trim()||'home';
 var titleEl=d.querySelector('h1, .topic-head h2, .bk-head h2');
 var title=titleEl?(titleEl.textContent||'').trim().slice(0,100):h;
 return {route:h.slice(0,120),title:title||h};
}

function saveProfile(user,profile,method){
 if(!user)return Promise.resolve();
 var uid=user.uid, ref=userRef(uid), isGuest=!!user.isAnonymous||method==='guest';
 var data={
  name:String(profile&&profile.name||(isGuest?'Guest':'Student')).trim().slice(0,50),
  nameLower:String(profile&&profile.name||(isGuest?'guest':'student')).trim().toLowerCase().slice(0,50),
  age:profile&&profile.age?Number(profile.age):null,
  class:profile&&profile.class?Number(profile.class):(isGuest?0:11),
  targetExam:profile&&profile.targetExam?String(profile.targetExam).slice(0,40):'JEE Main',
  language:(profile&&profile.language==='hi')?'hi':'en',
  confirmed:true,
  isGuest:isGuest,
  loginMethod:isGuest?'guest':(method||'unknown'),
  email:user.email||null,
  phoneNumber:user.phoneNumber||null,
  updatedAt:stamp(),
  lastLoginAt:stamp(),
  lastSeenAt:stamp()
 };
 if(!profile||!profile.createdAt)data.createdAt=stamp();
 return ref.set(data,{merge:true}).then(function(){return activity(uid,'profile_confirmed',{class:data.class,loginMethod:data.loginMethod,isGuest:isGuest});});
}

function ensureUserDoc(user,method){
 if(!user)return Promise.resolve();
 var isGuest=!!user.isAnonymous||method==='guest';
 var p=w.VENU_PROFILE||{};
 var patch={
  isGuest:isGuest,
  loginMethod:isGuest?'guest':(method||p.loginMethod||'unknown'),
  lastLoginAt:stamp(),
  lastSeenAt:stamp()
 };
 if(isGuest&&!p.name){patch.name='Guest';patch.nameLower='guest';}
 if(!p.createdAt)patch.createdAt=stamp();
 return userRef(user.uid).set(patch,{merge:true}).catch(function(){});
}

function startSession(user,method){
 if(!user)return Promise.resolve(null);
 endSession();
 var uid=user.uid, isGuest=!!user.isAnonymous||method==='guest';
 var ref=userRef(uid).collection('sessions').doc();
 active={uid:uid,ref:ref,started:Date.now(),lastWrite:0,lastSavedElapsed:0,ended:false,method:isGuest?'guest':(method||'unknown'),isGuest:isGuest};
 visibleSince=d.visibilityState==='hidden'?0:Date.now();elapsed=0;
 ensureUserDoc(user,active.method);
 var pg=getPageInfo();
 var first=ref.set({method:active.method,isGuest:isGuest,startedAt:stamp(),lastSeenAt:stamp(),active:true,durationSeconds:0,lastRoute:pg.route,lastPage:pg.title,createdAt:stamp()});
 activity(uid,'login',{method:active.method,isGuest:isGuest,route:pg.route});
 function write(isEnd){
  if(!active||active.ended)return Promise.resolve();
  if(visibleSince){elapsed+=Math.max(0,Math.floor((Date.now()-visibleSince)/1000));visibleSince=isEnd?0:(d.visibilityState==='hidden'?0:Date.now());}
  var delta=Math.max(0,elapsed-(active.lastSavedElapsed||0));
  active.lastSavedElapsed=elapsed;
  var curPg=getPageInfo();
  var data={lastSeenAt:stamp(),active:!isEnd,durationSeconds:elapsed,lastRoute:curPg.route,lastPage:curPg.title};
  if(isEnd){data.endedAt=stamp();active.ended=true;}
  active.lastWrite=Date.now();
  var uPatch={lastSeenAt:stamp(),lastRoute:curPg.route,lastPage:curPg.title,isOnline:!isEnd};
  if(delta>0)uPatch.totalDurationSeconds=inc(delta);
  userRef(uid).set(uPatch,{merge:true}).catch(function(){});
  return ref.set(data,{merge:true}).catch(function(e){console.warn('Session update failed',e);});
 }
 function visibility(){
  if(!active||active.ended)return;
  if(d.visibilityState==='hidden'){write(false);}
  else{visibleSince=Date.now();userRef(uid).set({lastSeenAt:stamp(),isOnline:true},{merge:true}).catch(function(){});ref.set({active:true,lastSeenAt:stamp()},{merge:true}).catch(function(){});}
 }
 function pageExit(){write(true);}
 active.cleanup=function(){
  d.removeEventListener('visibilitychange',visibility);
  w.removeEventListener('pagehide',pageExit);
  if(heartbeat)w.clearInterval(heartbeat);
  heartbeat=null;
 };
 d.addEventListener('visibilitychange',visibility);
 w.addEventListener('pagehide',pageExit);
 if(heartbeat)w.clearInterval(heartbeat);
 heartbeat=w.setInterval(function(){if(active&&!active.ended&&d.visibilityState!=='hidden')write(false);},30000);
 return first.then(function(){return ref.id;});
}

function endSession(){
 if(!active||active.ended)return Promise.resolve();
 var old=active;
 if(old.cleanup)old.cleanup();
 if(visibleSince){elapsed+=Math.max(0,Math.floor((Date.now()-visibleSince)/1000));visibleSince=0;}
 var delta=Math.max(0,elapsed-(old.lastSavedElapsed||0));
 old.ended=true;
 if(heartbeat)w.clearInterval(heartbeat);heartbeat=null;
 var uPatch={lastSeenAt:stamp(),isOnline:false};
 if(delta>0)uPatch.totalDurationSeconds=inc(delta);
 userRef(old.uid).set(uPatch,{merge:true}).catch(function(){});
 return old.ref.set({active:false,endedAt:stamp(),lastSeenAt:stamp(),durationSeconds:elapsed},{merge:true}).catch(function(e){console.warn('Session end failed',e);});
}

function trackPageView(route,title){
 var user=fb.auth&&fb.auth.currentUser;
 if(!user)return Promise.resolve();
 var r=String(route||getPageInfo().route||'home').slice(0,120);
 if(r===lastTrackedRoute)return Promise.resolve();
 lastTrackedRoute=r;
 var t=String(title||getPageInfo().title||r).slice(0,100);
 userRef(user.uid).set({
  lastRoute:r,
  lastPage:t,
  lastSeenAt:stamp(),
  pagesReadCount:inc(1)
 },{merge:true}).catch(function(){});
 return activity(user.uid,'page_view',{route:r,title:t});
}

function recordAttempt(kind,payload){
 var user=fb.auth&&fb.auth.currentUser;
 if(!user)return Promise.resolve(false);
 var allowed={mockTest:'testAttempts',pyq:'pyqAttempts',classTest:'classTestAttempts'};
 var collection=allowed[kind];if(!collection)return Promise.reject(new Error('Unknown attempt type'));
 var data=Object.assign({},payload||{});
 data.createdAt=stamp();
 userRef(user.uid).set({testsCount:inc(1),lastSeenAt:stamp()},{merge:true}).catch(function(){});
 return userRef(user.uid).collection(collection).add(data).then(function(ref){
  return activity(user.uid,'test_completed',{kind:kind,attemptId:ref.id,score:Number(data.score)||0}).then(function(){return ref.id;});
 });
}

function recordEvent(type,details){
 var user=fb.auth&&fb.auth.currentUser;
 return user?activity(user.uid,type,details):Promise.resolve();
}

w.addEventListener('hashchange',function(){
 setTimeout(function(){
  var pg=getPageInfo();
  trackPageView(pg.route,pg.title);
 },120);
});

w.VENU_DATA={
 userRef:userRef,saveProfile:saveProfile,startSession:startSession,endSession:endSession,
 recordAttempt:recordAttempt,recordEvent:recordEvent,trackPageView:trackPageView,serverTimestamp:stamp
};
})(window,document);