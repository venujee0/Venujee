/* Inline Gemini AI Topic Tutor (User provides their own Gemini API key stored locally in browser localStorage) */
(function(){
'use strict';
var KEY_STORE='venu.gemini.apiKey';

function lang(){return document.documentElement.lang==='hi'?'hi':'en';}
function tx(en,hi){return lang()==='hi'?hi:en;}

function injectTutor(){
  var app=document.getElementById('app');
  if(!app)return;
  var sec=app.querySelector('.concept, .sec, article');
  if(!sec||app.querySelector('.vj-ai-tutor'))return;
  var h1=app.querySelector('h1, h2');
  var topicTitle=(h1?h1.textContent:'Current Topic').trim();

  var box=document.createElement('section');
  box.className='vj-ai-tutor';
  box.style.cssText='margin:24px 0 8px;padding:14px 16px;border:1px solid var(--line,#cbd5e1);border-radius:10px;background:var(--paper,#fff);';
  var hasKey=!!localStorage.getItem(KEY_STORE);

  box.innerHTML=
    '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">'
    +'<b style="font-size:15px">✨ '+tx('AI Topic Tutor (Gemini)','AI टॉपिक ट्यूटर (Gemini)')+'</b>'
    +'<button type="button" class="btn sm" data-ai-keybtn>'+(hasKey?tx('Change API Key','API कुंजी बदलें'):tx('Set Gemini API Key','Gemini API कुंजी डालें'))+'</button>'
    +'</div>'
    +'<p style="margin:6px 0 10px;font-size:13px;color:var(--muted,#586878)">'+tx('Ask any doubt about "'+topicTitle+'" in simple language or get step-by-step solving help.','इस टॉपिक ("'+topicTitle+'") पर कोई भी डाउट पूछें या प्रश्न हल करने की स्टेप-बाय-स्टेप विधि समझें।')+'</p>'
    +'<div data-ai-keybox style="display:'+(hasKey?'none':'flex')+';gap:8px;margin-bottom:10px;flex-wrap:wrap">'
    +'<input type="password" data-ai-keyinput placeholder="'+tx('Paste your Gemini API Key (saved only in your browser)','अपनी Gemini API Key पेस्ट करें (सिर्फ आपके ब्राउज़र में सेव होगी)')+'" style="flex:1;min-width:220px;padding:7px 10px;border:1px solid var(--line,#cbd5e1);border-radius:6px;background:transparent;color:inherit">'
    +'<button type="button" class="btn sm pri" data-ai-savekey>'+tx('Save Key','सेव करें')+'</button>'
    +'</div>'
    +'<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px">'
    +'<button type="button" class="btn sm" data-ai-quick="explain">'+tx('Explain Simply','आसान भाषा में समझाएँ')+'</button>'
    +'<button type="button" class="btn sm" data-ai-quick="steps">'+tx('Step-by-Step Question Method','प्रश्न हल करने की विधि')+'</button>'
    +'<button type="button" class="btn sm" data-ai-quick="jee">'+tx('JEE / Olympiad Trick','JEE / ओलंपियाड ट्रिक')+'</button>'
    +'</div>'
    +'<div style="display:flex;gap:8px;flex-wrap:wrap">'
    +'<input type="text" data-ai-prompt placeholder="'+tx('Type your doubt about this topic...','इस टॉपिक से जुड़ा अपना सवाल लिखें...')+'" style="flex:1;min-width:220px;padding:8px 10px;border:1px solid var(--line,#cbd5e1);border-radius:6px;background:transparent;color:inherit">'
    +'<button type="button" class="btn pri" data-ai-ask>'+tx('Ask AI','AI से पूछें')+'</button>'
    +'</div>'
    +'<div data-ai-out style="margin-top:10px;font-size:14px;line-height:1.6;white-space:pre-wrap"></div>';

  sec.appendChild(box);

  var keyBox=box.querySelector('[data-ai-keybox]');
  var keyInput=box.querySelector('[data-ai-keyinput]');
  var out=box.querySelector('[data-ai-out]');
  var promptIn=box.querySelector('[data-ai-prompt]');

  box.querySelector('[data-ai-keybtn]').addEventListener('click',function(){
    keyBox.style.display=keyBox.style.display==='none'?'flex':'none';
  });
  box.querySelector('[data-ai-savekey]').addEventListener('click',function(){
    var v=(keyInput.value||'').trim();
    if(!v)return;
    localStorage.setItem(KEY_STORE,v);
    keyBox.style.display='none';
    out.textContent=tx('API key saved locally in this browser.','API कुंजी आपके ब्राउज़र में सुरक्षित सेव हो गई है।');
  });

  function askGemini(qText){
    var apiKey=localStorage.getItem(KEY_STORE);
    if(!apiKey){
      keyBox.style.display='flex';
      out.textContent=tx('Please enter your Gemini API key first.','कृपया पहले अपनी Gemini API कुंजी दर्ज करें।');
      return;
    }
    out.textContent=tx('Thinking...','जवाब तैयार हो रहा है...');
    var sysPrompt='You are VenuJEE AI Tutor. Explain clearly in '+(lang()==='hi'?'simple Hindi (Devanagari) with standard English scientific terms':'clear English')+'. Topic: '+topicTitle+'. User question: '+qText;
    fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key='+encodeURIComponent(apiKey),{
      method:'POST',
      headers:{'Content-Type':'application/json'},
      body:JSON.stringify({contents:[{parts:[{text:sysPrompt}]}]})
    }).then(function(r){return r.json();}).then(function(data){
      var txt=data&&data.candidates&&data.candidates[0]&&data.candidates[0].content&&data.candidates[0].content.parts&&data.candidates[0].content.parts[0]&&data.candidates[0].content.parts[0].text;
      out.textContent=txt||(data&&data.error&&data.error.message)||tx('Could not get response. Check your API key.','जवाब नहीं मिला। कृपया API कुंजी जाँचें।');
    }).catch(function(err){
      out.textContent=tx('Network error: ','नेटवर्क त्रुटि: ')+(err&&err.message||'');
    });
  }

  box.querySelector('[data-ai-ask]').addEventListener('click',function(){
    var q=(promptIn.value||'').trim();
    if(q)askGemini(q);
  });
  box.querySelectorAll('[data-ai-quick]').forEach(function(b){
    b.addEventListener('click',function(){
      var mode=b.getAttribute('data-ai-quick');
      if(mode==='explain')askGemini(tx('Explain this topic from basics with a real-life example.','इस टॉपिक को बिल्कुल बेसिक से एक आसान उदाहरण के साथ समझाएँ।'));
      if(mode==='steps')askGemini(tx('Give a step-by-step method to solve JEE/Board numericals on this topic.','इस टॉपिक के बोर्ड और JEE सवाल हल करने की स्टेप-बाय-स्टेप विधि बताएँ।'));
      if(mode==='jee')askGemini(tx('Share top JEE Advanced / Olympiad shortcuts and common traps for this topic.','इस टॉपिक के JEE Advanced / ओलंपियाड शॉर्टकट और आम गलतियाँ बताएँ।'));
    });
  });
}

window.addEventListener('hashchange',function(){setTimeout(injectTutor,80);});
window.addEventListener('venu:languagechange',function(){setTimeout(injectTutor,80);});
setTimeout(injectTutor,400);
})();
