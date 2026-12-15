(function(w){'use strict';w.VENU_HOME_VIEW=function(ctx){var app=ctx.app,t=ctx.t,U=ctx.U,coverHTML=ctx.coverHTML,brandHTML=ctx.brandHTML;function T(en,hi){return t({en:en,hi:hi});}
  var shelf=[11,12].map(function(cls){return '<div class="bk">'+coverHTML(cls,false,'#c'+cls)+'<p class="meta">'+T('Physics · Chemistry · Maths','भौतिकी · रसायन विज्ञान · गणित')+'</p><div class="btns"><a class="btn pri" href="#c'+cls+'">'+t(U.openBook)+'</a></div></div>';}).join('');
  shelf+='<div class="bk mock-book"><a href="#mock" class="coverlink"><div class="cover mockcover"><div class="cvtop">VENU JEE</div><div class="cvtitle">'+t(U.testWord)+'</div><div class="cvsub">JEE MAIN · JEE ADVANCED</div></div></a><p class="meta">'+T('Mock Tests · Practice Sets','मॉक टेस्ट · अभ्यास सेट')+'</p><div class="btns"><a class="btn pri" href="#mock">'+t(U.openBook)+'</a></div></div>';
  var fb=w.VENU_FIREBASE,currentUser=fb&&fb.auth&&fb.auth.currentUser,canComment=!!currentUser&&!currentUser.isAnonymous;
  var commentLock=canComment?'':T('Only registered-account users can post comments. Guests can still read comments.','केवल पंजीकृत खाते से लॉगिन करने वाले विद्यार्थी टिप्पणी कर सकते हैं। अतिथि टिप्पणियाँ पढ़ सकते हैं।');
  app.innerHTML='<div class="in"><section class="hero"><h1>'+brandHTML()+'</h1><p>'+t(U.heroP)+'</p></section><div class="shelf">'+shelf+'</div><section class="public-feedback"><h2>'+T('Comments & Feedback','टिप्पणियाँ और सुझाव')+'</h2><form id="venu-public-feedback"><label for="venu-comment">'+T('Your comment','आपकी टिप्पणी')+'</label><textarea id="venu-comment" rows="3" maxlength="1000" required '+(canComment?'':'disabled')+' placeholder="'+(canComment?T('Write your feedback about the website…','वेबसाइट के बारे में अपना सुझाव लिखें…'):T('Sign in with a registered account to comment','टिप्पणी के लिए पंजीकृत खाते से लॉगिन करें'))+'"></textarea><button class="btn pri" type="submit" '+(canComment?'':'disabled')+'>'+T('Post comment','टिप्पणी भेजें')+'</button><p id="venu-feedback-status" class="auth-message" role="status">'+commentLock+'</p></form><div id="venu-public-comments" class="public-comments">'+T('Loading comments…','टिप्पणियाँ लोड हो रही हैं…')+'</div></section><footer class="vj-footer" style="margin-top:28px;padding:16px 0 8px;border-top:1px solid var(--line);display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;font-size:.85rem;color:var(--muted)"><span>© 2026 Venu JEE · NCERT, CBSE, ISC, JEE &amp; Olympiad</span><span style="display:flex;gap:12px;flex-wrap:wrap"><a href="#help" id="vj-foot-help">'+T('Help & FAQ','सहायता व FAQ')+'</a> · <a href="#help" id="vj-foot-privacy">'+T('Privacy Policy','गोपनीयता नीति')+'</a> · <a href="#help" id="vj-foot-terms">'+T('Terms of Use','उपयोग की शर्तें')+'</a></span></footer></div>';
  ['vj-foot-help','vj-foot-privacy','vj-foot-terms'].forEach(function(fid){var el=app.querySelector('#'+fid);if(el)el.onclick=function(ev){ev.preventDefault();var hb=document.getElementById('venu-help-open');if(hb){hb.click();}else{w.location.hash='help';}};});
  if(!fb||!fb.db)return;var list=app.querySelector('#venu-public-comments'),form=app.querySelector('#venu-public-feedback'),status=app.querySelector('#venu-feedback-status');
  var likePending=Object.create(null);
  function likeUser(){var u=fb.auth&&fb.auth.currentUser;return (u&&!u.isAnonymous&&u.uid)?String(u.uid):'';}
  function renderLikeBtn(btn,liked,cnt){
    btn.setAttribute('aria-pressed',liked?'true':'false');
    btn.classList.toggle('pri',!!liked);
    btn.innerHTML='👍 '+(liked?T('Liked','पसंद किया'):T('Like','लाइक'))+' <span class="vj-like-cnt">'+Math.max(0,Number(cnt)||0)+'</span>';
  }
  fb.db.collection('feedback').orderBy('createdAt','desc').limit(30).onSnapshot(function(s){
    var uid=likeUser();
    list.innerHTML=s.empty?'<p>'+T('No comments yet. Be the first to comment!','अभी कोई टिप्पणी नहीं है। पहली टिप्पणी आप करें!')+'</p>':s.docs.map(function(doc){
      var x=doc.data()||{},n=String(x.name||'Student').replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];}),m=String(x.message||'').replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});
      var likes=Math.max(0,Number(x.likes||0)),liked=false;
      if(uid){
        if(x.likedBy&&typeof x.likedBy==='object'){liked=x.likedBy[uid]===true;}
        else{try{liked=localStorage.getItem('venu.like.'+uid+'.'+doc.id)==='1';}catch(e){}}
      }
      return '<article class="public-comment"><b>'+n+' · '+T('Class ','कक्षा ')+(x.class||'—')+'</b><p>'+m+'</p><div style="margin-top:6px;display:flex;align-items:center;gap:8px"><button type="button" class="btn sm vj-like-btn'+(liked?' pri':'')+'" data-like-id="'+doc.id+'" aria-pressed="'+(liked?'true':'false')+'" style="min-height:36px;padding:5px 11px;font-size:.82rem;cursor:pointer">👍 '+(liked?T('Liked','पसंद किया'):T('Like','लाइक'))+' <span class="vj-like-cnt">'+likes+'</span></button></div></article>';
    }).join('');
  },function(){list.textContent=T('Comments could not be loaded.','टिप्पणियाँ लोड नहीं हो सकीं।');});
  list.addEventListener('click',function(ev){
    var btn=ev.target&&ev.target.closest?ev.target.closest('.vj-like-btn'):null;
    if(!btn)return;
    ev.preventDefault();
    var uid=likeUser();
    if(!uid){
      if(status)status.textContent=T('Only registered-account users can like comments. Sign in with a registered account to like.','केवल पंजीकृत खाते से लॉगिन करने वाले विद्यार्थी टिप्पणियों को लाइक कर सकते हैं।');
      return;
    }
    var id=btn.getAttribute('data-like-id');if(!id||likePending[id])return;
    likePending[id]=true;
    btn.disabled=true;
    var prevLiked=btn.getAttribute('aria-pressed')==='true';
    var nextLiked=!prevLiked;
    var cntEl=btn.querySelector('.vj-like-cnt');
    var prevCnt=cntEl?Math.max(0,parseInt(cntEl.textContent,10)||0):0;
    var nextCnt=Math.max(0,prevCnt+(nextLiked?1:-1));
    renderLikeBtn(btn,nextLiked,nextCnt);
    var docRef=fb.db.collection('feedback').doc(id);
    var writeOp;
    if(typeof fb.db.runTransaction==='function'){
      writeOp=fb.db.runTransaction(function(tx){
        return tx.get(docRef).then(function(snap){
          var d=(snap&&snap.exists&&snap.data())||{};
          var likedBy=Object.assign({},d.likedBy||{});
          var already=likedBy[uid]===true;
          var curLikes=Math.max(0,Number(d.likes||0));
          var finalLiked=already,finalLikes=curLikes;
          if(nextLiked&&!already){likedBy[uid]=true;finalLiked=true;finalLikes=curLikes+1;}
          else if(!nextLiked&&already){delete likedBy[uid];finalLiked=false;finalLikes=Math.max(0,curLikes-1);}
          tx.update(docRef,{likes:finalLikes,likedBy:likedBy});
          return {liked:finalLiked,likes:finalLikes};
        });
      });
    }else if(w.firebase&&w.firebase.firestore){
      var patch={likes:w.firebase.firestore.FieldValue.increment(nextLiked?1:-1)};
      patch['likedBy.'+uid]=nextLiked?true:w.firebase.firestore.FieldValue.delete();
      writeOp=docRef.update(patch).then(function(){return {liked:nextLiked,likes:nextCnt};});
    }else{
      writeOp=Promise.resolve({liked:nextLiked,likes:nextCnt});
    }
    Promise.resolve(writeOp).then(function(res){
      var finalLiked=res&&typeof res.liked==='boolean'?res.liked:nextLiked;
      var finalLikes=res&&typeof res.likes==='number'?res.likes:nextCnt;
      try{localStorage.setItem('venu.like.'+uid+'.'+id,finalLiked?'1':'0');}catch(e){}
      renderLikeBtn(btn,finalLiked,finalLikes);
    }).catch(function(){
      try{localStorage.setItem('venu.like.'+uid+'.'+id,prevLiked?'1':'0');}catch(e){}
      renderLikeBtn(btn,prevLiked,prevCnt);
      if(status)status.textContent=T('Could not update like. Please try again.','लाइक अपडेट नहीं हो सका। कृपया दोबारा कोशिश करें।');
    }).finally(function(){
      delete likePending[id];
      btn.disabled=false;
    });
  });
  form.onsubmit=function(e){e.preventDefault();var u=fb.auth&&fb.auth.currentUser;if(!u||u.isAnonymous){status.textContent=T('Only registered-account users can post comments. Guests can still read comments.','केवल पंजीकृत खाते से लॉगिन करने वाले विद्यार्थी टिप्पणी कर सकते हैं। अतिथि टिप्पणियाँ पढ़ सकते हैं।');return;}var message=app.querySelector('#venu-comment').value.trim();if(message.length<2){status.textContent=T('Please write at least 2 characters.','कृपया कम से कम 2 अक्षर लिखें।');return;}var b=form.querySelector('button[type=submit]');b.disabled=true;var p=w.VENU_PROFILE||{};fb.db.collection('feedback').add({uid:u.uid,message:message,name:p.name||'Guest',class:p.class||'Guest',loginMethod:u.isAnonymous?'guest':((w.VENU_AUTH_PROVIDERS&&w.VENU_AUTH_PROVIDERS.method(u))||'email'),createdAt:w.firebase.firestore.FieldValue.serverTimestamp()}).then(function(){if(w.VENU_DATA)w.VENU_DATA.recordEvent('feedback',{message:message});app.querySelector('#venu-comment').value='';status.textContent=T('Your comment has been posted.','आपकी टिप्पणी प्रकाशित हो गई है।');}).catch(function(err){status.textContent=T('Your comment could not be posted. Please check your connection and try again.','आपकी टिप्पणी प्रकाशित नहीं हो सकी। कृपया इंटरनेट कनेक्शन जाँचकर दोबारा कोशिश करें।');}).finally(function(){b.disabled=false;});};
};})(window);