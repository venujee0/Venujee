(function(w){
'use strict';
var fb=w.VENU_FIREBASE;
if(!fb||!fb.ready||!fb.auth||!w.firebase)return;
var auth=fb.auth;
function method(user){
 if(!user)return 'unknown';
 if(user.isAnonymous)return 'guest';
 var ids=(user.providerData||[]).map(function(p){return p.providerId;});
 if(ids.indexOf('google.com')>-1)return 'google';
 
 if(ids.indexOf('password')>-1)return 'email';
 return ids[0]||'unknown';
}
function google(){
 var provider=new w.firebase.auth.GoogleAuthProvider();
 provider.setCustomParameters({prompt:'select_account'});
 var mobile=/Android|iPhone|iPad|iPod/i.test(w.navigator&&w.navigator.userAgent||'');
 return auth.setPersistence(w.firebase.auth.Auth.Persistence.LOCAL).then(function(){
  // Redirect is more reliable than popups inside mobile browsers and installed web views.
  if(mobile)return auth.signInWithRedirect(provider);
  return auth.signInWithPopup(provider);
 }).catch(function(e){
  if(e&&['auth/popup-blocked','auth/operation-not-supported-in-this-environment','auth/web-storage-unsupported'].indexOf(e.code)>-1)return auth.signInWithRedirect(provider);
  throw e;
 });
}
function guest(){
 return auth.setPersistence(w.firebase.auth.Auth.Persistence.SESSION).then(function(){return auth.signInAnonymously();});
}
w.VENU_AUTH_PROVIDERS={method:method,google:google,guest:guest};
})(window);