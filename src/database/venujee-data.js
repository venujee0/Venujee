(function(w,d){
'use strict';
var fb=w.VENU_FIREBASE;
if(!fb||!fb.ready||!fb.db||!w.firebase){console.error('VenuJEE database service: Firebase unavailable');return;}
var db=fb.db, active=null, heartbeat=null, visibleSince=0, elapsed=0;
function stamp(){return w.firebase.firestore.FieldValue.serverTimestamp();}
function userRef(uid){return db.collection('users').doc(uid);}
function activity(uid,type,details){
 if(!uid)return Promise.resolve();
 return userRef(uid).collection('activity').add({
  type:String(type||'activity').slice(0,60),
  details:details||{},
  createdAt:stamp()
 });
}
function saveProfile(user,profile,method){
 var uid=user.uid, ref=userRef(uid), data={
  name:String(profile.name||'').trim().slice(0,50),
  nameLower:String(profile.name||'').trim().toLowerCase().slice(0,50),
  age:profile.age?Number(profile.age):null,
  class:Number(profile.class),
  targetExam:profile.targetExam?String(profile.targetExam).slice(0,40):'JEE Main',
  language:profile.language==='hi'?'hi':'en',
  confirmed:true,
  loginMethod:method||'unknown',
  email:user.email||null,
  phoneNumber:user.phoneNumber||null,
  updatedAt:stamp(),
  lastLoginAt:stamp()
 };
 if(!profile.createdAt)data.createdAt=stamp();
 return ref.set(data,{merge:true}).then(function(){return activity(uid,'profile_confirmed',{class:data.class,loginMethod:data.loginMethod});});
}
function startSession(user,method){
 if(!user||user.isAnonymous)return Promise.resolve(null);
 endSession();
 var uid=user.uid, ref=userRef(uid).collection('sessions').doc();
 active={uid:uid,ref:ref,started:Date.now(),lastWrite:0,ended:false,method:method||'unknown'};
 visibleSince=d.visibilityState==='hidden'?0:Date.now();elapsed=0;
 var first=ref.set({method:active.method,startedAt:stamp(),lastSeenAt:stamp(),active:true,durationSeconds:0,createdAt:stamp()});
 activity(uid,'login',{method:active.method});
 function write(isEnd){
  if(!active||active.ended)return Promise.resolve();
  if(visibleSince){elapsed+=Math.max(0,Math.floor((Date.now()-visibleSince)/1000));visibleSince=isEnd?0:(d.visibilityState==='hidden'?0:Date.now());}
  var data={lastSeenAt:stamp(),active:!isEnd,durationSeconds:elapsed};
  if(isEnd){data.endedAt=stamp();active.ended=true;}
  active.lastWrite=Date.now();
  return ref.set(data,{merge:true}).catch(function(e){console.warn('Session update failed',e);});
 }
 function visibility(){
  if(!active||active.ended)return;
  if(d.visibilityState==='hidden'){write(false);}
  else{visibleSince=Date.now();ref.set({active:true,lastSeenAt:stamp()},{merge:true}).catch(function(){});}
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
 heartbeat=w.setInterval(function(){if(active&&!active.ended&&d.visibilityState!=='hidden')write(false);},300000);
 return first.then(function(){return ref.id;});
}
function endSession(){
 if(!active||active.ended)return Promise.resolve();
 var old=active;
 if(old.cleanup)old.cleanup();
 if(visibleSince){elapsed+=Math.max(0,Math.floor((Date.now()-visibleSince)/1000));visibleSince=0;}
 old.ended=true;
 if(heartbeat)w.clearInterval(heartbeat);heartbeat=null;
 return old.ref.set({active:false,endedAt:stamp(),lastSeenAt:stamp(),durationSeconds:elapsed},{merge:true}).catch(function(e){console.warn('Session end failed',e);});
}
function recordAttempt(kind,payload){
 var user=fb.auth&&fb.auth.currentUser;
 if(!user||user.isAnonymous)return Promise.resolve(false);
 var allowed={mockTest:'testAttempts',pyq:'pyqAttempts',classTest:'classTestAttempts'};
 var collection=allowed[kind];if(!collection)return Promise.reject(new Error('Unknown attempt type'));
 var data=Object.assign({},payload||{});
 data.createdAt=stamp();
 return userRef(user.uid).collection(collection).add(data).then(function(ref){
  return activity(user.uid,'test_completed',{kind:kind,attemptId:ref.id,score:Number(data.score)||0}).then(function(){return ref.id;});
 });
}
function recordEvent(type,details){
 var user=fb.auth&&fb.auth.currentUser;
 return user&&!user.isAnonymous?activity(user.uid,type,details):Promise.resolve();
}
w.VENU_DATA={
 userRef:userRef,saveProfile:saveProfile,startSession:startSession,endSession:endSession,
 recordAttempt:recordAttempt,recordEvent:recordEvent,serverTimestamp:stamp
};
})(window,document);