(function(w){
'use strict';
var fb=w.VENU_FIREBASE;
if(!fb||!fb.ready||!fb.auth||!w.firebase)return;
var auth=fb.auth, verifier=null, confirmation=null;
function clearVerifier(){if(verifier){try{verifier.clear();}catch(e){}verifier=null;}}
function method(user){
 if(!user)return 'unknown';
 if(user.isAnonymous)return 'guest';
 var ids=(user.providerData||[]).map(function(p){return p.providerId;});
 if(ids.indexOf('google.com')>-1)return 'google';
 if(ids.indexOf('phone')>-1||user.phoneNumber)return 'phone';
 if(ids.indexOf('password')>-1)return 'email';
 return ids[0]||'unknown';
}
function google(){
 var provider=new w.firebase.auth.GoogleAuthProvider();
 provider.setCustomParameters({prompt:'select_account'});
 return auth.setPersistence(w.firebase.auth.Auth.Persistence.LOCAL).then(function(){return auth.signInWithPopup(provider);}).catch(function(e){
  if(e&&['auth/popup-blocked','auth/operation-not-supported-in-this-environment'].indexOf(e.code)>-1)return auth.signInWithRedirect(provider);
  throw e;
 });
}
function guest(){
 return auth.setPersistence(w.firebase.auth.Auth.Persistence.SESSION).then(function(){return auth.signInAnonymously();});
}
function sendPhone(phone,containerId){
 clearVerifier();
 auth.languageCode='en';
 return auth.setPersistence(w.firebase.auth.Auth.Persistence.LOCAL).then(function(){
  verifier=new w.firebase.auth.RecaptchaVerifier(containerId,{size:'normal'},auth);
  return verifier.render();
 }).then(function(){return auth.signInWithPhoneNumber(phone,verifier);}).then(function(result){confirmation=result;return result;});
}
function verifyPhone(code){
 if(!confirmation)return Promise.reject(new Error('Pehle phone number par OTP bhejo.'));
 return confirmation.confirm(code).then(function(result){confirmation=null;clearVerifier();return result;});
}
w.VENU_AUTH_PROVIDERS={method:method,google:google,guest:guest,sendPhone:sendPhone,verifyPhone:verifyPhone,clearPhone:clearVerifier};
})(window);