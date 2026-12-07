/* Venu JEE Advanced Free Explainer: Keyless for Students (auto-loads Firestore settings/ai), Pencil Word/Line/Formula Tap, 4-Language Tabs & Free Voice Speak */
(function(w,d){
'use strict';
var cachedKey=null, keyChecked=false, pencilOn=false, currentAudioText='';

function lang(){return d.documentElement.lang==='hi'?'hi':'en';}
function tx(en,hi){return lang()==='hi'?hi:en;}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}

// Fetch Gemini API key silently from Firestore settings/ai (never asks students!)
function getGeminiKey(){
  if(keyChecked)return Promise.resolve(cachedKey);
  var fb=w.VENU_FIREBASE;
  if(!fb||!fb.db){keyChecked=true;return Promise.resolve(null);}
  return fb.db.collection('settings').doc('ai').get().then(function(doc){
    keyChecked=true;
    cachedKey=(doc.exists&&doc.data()&&doc.data().geminiKey)?String(doc.data().geminiKey).trim():null;
    return cachedKey;
  }).catch(function(){keyChecked=true;return null;});
}

// Built-in JEE PCM Symbol & Formula Decoder (100% offline & free)
var SYM_DICT={
  'F':{n:'Force / बल',u:'Newton (N)'},
  'm':{n:'Mass / द्रव्यमान',u:'kg'},
  'a':{n:'Acceleration / त्वरण',u:'m/s²'},
  'v':{n:'Final Velocity / अंतिम वेग',u:'m/s'},
  'u':{n:'Initial Velocity / प्रारंभिक वेग',u:'m/s'},
  't':{n:'Time / समय',u:'s'},
  's':{n:'Displacement / विस्थापन',u:'m'},
  'g':{n:'Gravitational Acceleration / गुरुत्वीय त्वरण',u:'9.8 m/s²'},
  'G':{n:'Gravitational Constant / गुरुत्वाकर्षण नियतांक',u:'6.67×10⁻¹¹ N·m²/kg²'},
  'p':{n:'Momentum or Pressure / संवेग या दाब',u:'kg·m/s or Pa'},
  'P':{n:'Power or Pressure / शक्ति या दाब',u:'Watt (W) or Pa'},
  'W':{n:'Work Done / किया गया कार्य',u:'Joule (J)'},
  'K':{n:'Kinetic Energy or Equilibrium Constant / गतिज ऊर्जा या साम्यावस्था स्थिरांक',u:'Joule (J)'},
  'U':{n:'Potential Energy / स्थितिज ऊर्जा',u:'Joule (J)'},
  'E':{n:'Energy or Electric Field / ऊर्जा या विद्युत क्षेत्र',u:'J or N/C'},
  'B':{n:'Magnetic Field / चुंबकीय क्षेत्र',u:'Tesla (T)'},
  'I':{n:'Electric Current or Moment of Inertia / विद्युत धारा या जड़त्व आघूर्ण',u:'A or kg·m²'},
  'V':{n:'Electric Potential or Volume / विभव या आयतन',u:'Volt (V) or m³'},
  'R':{n:'Resistance or Gas Constant / प्रतिरोध या गैस नियतांक',u:'Ω or 8.314 J/mol·K'},
  'T':{n:'Temperature or Time Period / तापमान या आवर्तकाल',u:'Kelvin (K) or s'},
  'n':{n:'Number of Moles or Principal Quantum No. / मोलों की संख्या',u:'mol'},
  'q':{n:'Electric Charge / विद्युत आवेश',u:'Coulomb (C)'},
  'Q':{n:'Heat or Charge / ऊष्मा या आवेश',u:'Joule (J) or C'},
  'H':{n:'Enthalpy / एन्थैल्पी',u:'Joule (J)'},
  'S':{n:'Entropy / एन्ट्रॉपी',u:'J/K'},
  'h':{n:'Planck Constant or Height / प्लांक नियतांक या ऊँचाई',u:'6.626×10⁻³⁴ J·s or m'},
  'c':{n:'Speed of Light / प्रकाश की चाल',u:'3×10⁸ m/s'},
  'k':{n:'Boltzmann / Spring / Rate Constant / नियतांक',u:'SI depends on context'},
  'λ':{n:'Wavelength / तरंगदैर्ध्य',u:'m'},
  'ν':{n:'Frequency / आवृत्ति',u:'Hz (s⁻¹)'},
  'ω':{n:'Angular Velocity / कोणीय वेग',u:'rad/s'},
  'τ':{n:'Torque / बल आघूर्ण',u:'N·m'},
  'θ':{n:'Angle / कोण',u:'radian (rad)'},
  'Δ':{n:'Change in quantity / राशि में परिवर्तन',u:'—'},
  'π':{n:'Pi constant / पाई नियतांक',u:'3.14159'}
};

function decodeFormulaSymbols(text){
  var found=[], seen={};
  Object.keys(SYM_DICT).forEach(function(sym){
    var re=sym.length===1&&/[A-Za-z]/.test(sym)?new RegExp('(^|[^A-Za-z])'+sym+'([^A-Za-z]|$)'):new RegExp(sym.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'));
    if(re.test(text)&&!seen[sym]){
      seen[sym]=true;
      found.push({sym:sym, info:SYM_DICT[sym]});
    }
  });
  return found.slice(0,8);
}

function speakText(text, langCode){
  if(!('speechSynthesis' in w))return;
  w.speechSynthesis.cancel();
  if(!text)return;
  var clean=text.replace(/[#*`_$]/g,' ').replace(/\s+/g,' ').trim();
  var u=new SpeechSynthesisUtterance(clean);
  var loc={en:'en-IN',hi:'hi-IN',hinglish:'hi-IN',mwr:'hi-IN',bho:'hi-IN',pa:'pa-IN',mr:'mr-IN',gu:'gu-IN',bn:'bn-IN',ta:'ta-IN',te:'te-IN',kn:'kn-IN',ml:'ml-IN'};
  u.lang=(typeof langCode==='string'&&loc[langCode])?loc[langCode]:(langCode===true?'hi-IN':'en-IN');
  u.rate=0.98;
  w.speechSynthesis.speak(u);
}

function freeTranslate(text, targetLang){
  return fetch('https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl='+encodeURIComponent(targetLang)+'&dt=t&q='+encodeURIComponent(text.slice(0,900)))
    .then(function(r){return r.json();})
    .then(function(d){return d&&d[0]?d[0].map(function(x){return x[0];}).join(''):text;})
    .catch(function(){return text;});
}

function fetchWikiSummary(query, isHi){
  var clean=query.replace(/[^A-Za-z0-9\u0900-\u097F\s-]/g,' ').trim().split(/\s+/).slice(0,4).join('_');
  if(!clean)return Promise.resolve('');
  var host=isHi?'hi.wikipedia.org':'en.wikipedia.org';
  return fetch('https://'+host+'/api/rest_v1/page/summary/'+encodeURIComponent(clean))
    .then(function(r){return r.ok?r.json():null;})
    .then(function(j){return (j&&j.extract)?j.extract:'';})
    .catch(function(){return '';});
}

function callGemini(promptText){
  return getGeminiKey().then(function(apiKey){
    if(!apiKey)return null;
    return fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key='+encodeURIComponent(apiKey),{
      method:'POST',
      headers:{'Content-Type':'application/json'},
      body:JSON.stringify({contents:[{parts:[{text:promptText}]}]})
    }).then(function(r){return r.json();}).then(function(data){
      var txt=data&&data.candidates&&data.candidates[0]&&data.candidates[0].content&&data.candidates[0].content.parts&&data.candidates[0].content.parts[0]&&data.candidates[0].content.parts[0].text;
      return txt||null;
    }).catch(function(){return null;});
  });
}

function getTopicTitle(){
  var app=d.getElementById('app'),h1=app?app.querySelector('h1, h2'):null;
  return (h1?h1.textContent:'Current Topic').trim();
}

function getPageSnippet(targetText){
  var app=d.getElementById('app');
  if(!app)return '';
  var paras=Array.prototype.slice.call(app.querySelectorAll('p, li, .formula, .eq'));
  var key=targetText.toLowerCase().split(/\s+/)[0]||'';
  var match=paras.find(function(el){return key&&el.textContent.toLowerCase().indexOf(key)>-1;});
  return match?match.textContent.trim().slice(0,320):'';
}

// Sleek Modal / Bottom Sheet for Word / Line / Formula Explanation
function ensureModal(){
  var m=d.getElementById('vj-exp-modal');
  if(m)return m;
  m=d.createElement('div');
  m.id='vj-exp-modal';
  m.className='vj-exp-backdrop';
  m.hidden=true;
  m.innerHTML='<div class="vj-exp-sheet" role="dialog" aria-modal="true">'
    +'<div class="vj-exp-head"><div><span class="vj-exp-badge">✏️ '+tx('Smart Explainer','स्मार्ट एक्सप्लेनर')+'</span><h3 id="vj-exp-title"></h3></div><button type="button" class="btn sm" id="vj-exp-close">✕</button></div>'
    +'<div class="vj-exp-langs" id="vj-exp-langs">'
    +'<button type="button" class="btn sm is-on" data-xl="en">English</button>'
    +'<button type="button" class="btn sm" data-xl="hi">हिंदी</button>'
    +'<button type="button" class="btn sm" data-xl="mwr">मारवाड़ी</button>'
    +'<button type="button" class="btn sm" data-xl="hinglish">Hinglish</button>'
    +'<button type="button" class="btn sm" data-xl="pa">ਪੰਜਾਬੀ</button>'
    +'<button type="button" class="btn sm" data-xl="gu">ગુજરાતી</button>'
    +'<button type="button" class="btn sm" data-xl="mr">मराठी</button>'
    +'<button type="button" class="btn sm" data-xl="bho">भोजपुरी</button>'
    +'<button type="button" class="btn sm" data-xl="bn">বাংলা</button>'
    +'<button type="button" class="btn sm" data-xl="ta">தமிழ்</button>'
    +'<button type="button" class="btn sm" data-xl="te">తెలుగు</button>'
    +'<button type="button" class="btn sm" data-xl="kn">ಕನ್ನಡ</button>'
    +'<button type="button" class="btn sm" data-xl="ml">മലയാളം</button>'
    +'</div>'
    +'<div id="vj-exp-symbols"></div>'
    +'<div id="vj-exp-body" class="vj-exp-body"></div>'
    +'<div class="vj-exp-foot">'
    +'<button type="button" class="btn sm pri" id="vj-exp-speak">🔊 '+tx('Listen','सुनो')+'</button>'
    +'<button type="button" class="btn sm" id="vj-exp-stop">⏹ '+tx('Stop','रोकें')+'</button>'
    +'</div></div>';
  d.body.appendChild(m);
  d.getElementById('vj-exp-close').onclick=function(){m.hidden=true;if('speechSynthesis' in w)w.speechSynthesis.cancel();};
  m.addEventListener('click',function(e){if(e.target===m){m.hidden=true;if('speechSynthesis' in w)w.speechSynthesis.cancel();}});
  return m;
}

function openExplainer(selectedText, isFormula){
  var m=ensureModal(), topic=getTopicTitle(), cleanSel=String(selectedText||'').trim().slice(0,400);
  if(!cleanSel)return;
  m.hidden=false;
  d.getElementById('vj-exp-title').textContent=cleanSel.length>60?cleanSel.slice(0,57)+'…':cleanSel;
  var symHost=d.getElementById('vj-exp-symbols'), bodyHost=d.getElementById('vj-exp-body');
  var syms=(isFormula||/[=+\-*/^Δλνωτθ]/.test(cleanSel))?decodeFormulaSymbols(cleanSel):[];
  symHost.innerHTML=syms.length?('<div class="vj-sym-box"><b>'+tx('Formula Symbol Breakdown:','फ़ॉर्मूले के प्रतीकों का अर्थ:')+'</b><ul>'+syms.map(function(x){return '<li><code>'+esc(x.sym)+'</code> — '+esc(x.info.n)+' <em>('+esc(x.info.u)+')</em></li>';}).join('')+'</ul></div>'):'';
  bodyHost.textContent=tx('Preparing clear explanation…','सरल भाषा में व्याख्या तैयार हो रही है…');

  var cache={en:'',hi:'',mwr:'',hinglish:'',pa:'',gu:'',mr:'',bho:'',bn:'',ta:'',te:'',kn:'',ml:''};
  var activeLang=lang()==='hi'?'hi':'en';

  function setLangTab(code){
    activeLang=code;
    m.querySelectorAll('#vj-exp-langs button').forEach(function(b){b.classList.toggle('is-on',b.getAttribute('data-xl')===code);});
    if(cache[code]){bodyHost.textContent=cache[code];currentAudioText=cache[code];return;}
    bodyHost.textContent=tx('Translating…','अनुवाद हो रहा है…');
    var base=cache.en||cache.hi||cleanSel;
    if(code==='hinglish'){
      callGemini('Explain this JEE/NCERT concept in simple, friendly Hinglish (Hindi words in English script) in 3-4 short lines for a Class 11/12 student. Topic: '+topic+'. Text: "'+cleanSel+'"').then(function(aiTxt){
        cache.hinglish=aiTxt||('Simple Hinglish: "'+cleanSel+'" — '+base+' (Topic: '+topic+')');
        if(activeLang==='hinglish'){bodyHost.textContent=cache.hinglish;currentAudioText=cache.hinglish;}
      });
      return;
    }
    if(code==='mwr'){
      callGemini('Explain this JEE/NCERT concept in simple, warm, authentic Marwari (Rajasthani Devanagari) in 3-4 short clear lines for a Class 11/12 student. Topic: '+topic+'. Text: "'+cleanSel+'"').then(function(aiTxt){
        if(aiTxt){cache.mwr=aiTxt;if(activeLang==='mwr'){bodyHost.textContent=aiTxt;currentAudioText=aiTxt;}return;}
        freeTranslate(base,'hi').then(function(hiTxt){
          var mwrTxt='मारवाड़ी में सरल समझ ("'+topic+'"): '+(hiTxt||base).replace(/हैं/g,'है').replace(/होता है/g,'होवे है').replace(/कहते हैं/g,'कहवे है').replace(/समझें/g,'समझो').replace(/करें/g,'करो')+' — आ अठे रो मुख्य सूत्र/नियम है।';
          cache.mwr=mwrTxt;
          if(activeLang==='mwr'){bodyHost.textContent=mwrTxt;currentAudioText=mwrTxt;}
        });
      });
      return;
    }
    freeTranslate(base, code).then(function(trTxt){
      cache[code]=trTxt||base;
      if(activeLang===code){bodyHost.textContent=cache[code];currentAudioText=cache[code];}
    });
  }

  m.querySelectorAll('#vj-exp-langs button').forEach(function(b){
    b.onclick=function(){setLangTab(b.getAttribute('data-xl'));};
  });
  d.getElementById('vj-exp-speak').onclick=function(){
    speakText(currentAudioText||bodyHost.textContent, activeLang);
  };
  d.getElementById('vj-exp-stop').onclick=function(){if('speechSynthesis' in w)w.speechSynthesis.cancel();};

  var prompt='You are Venu JEE Tutor. Explain clearly in '+(activeLang==='hi'?'simple Hindi (Devanagari)':'simple English')+' in 3-5 short clear lines (with 1 real-life example or exam tip). Topic: '+topic+'. Selected text/formula: "'+cleanSel+'"';
  callGemini(prompt).then(function(aiTxt){
    if(aiTxt){
      cache[activeLang]=aiTxt;
      bodyHost.textContent=aiTxt;
      currentAudioText=aiTxt;
      return;
    }
    // 100% Free Keyless Fallback: Local Chapter Context + Free Wikipedia Summary
    var ctxSnippet=getPageSnippet(cleanSel);
    fetchWikiSummary(cleanSel, activeLang==='hi').then(function(wikiTxt){
      var fallback='';
      if(wikiTxt)fallback+=wikiTxt+'\n\n';
      if(ctxSnippet&&ctxSnippet!==cleanSel)fallback+=tx('From this chapter: ','इस अध्याय से: ')+ctxSnippet;
      if(!fallback)fallback=tx('Topic context ("'+topic+'"): "'+cleanSel+'" is a key concept in this chapter. Review the formula symbols above and worked examples for full clarity.','अध्याय संदर्भ ("'+topic+'"): "'+cleanSel+'" इस अध्याय की एक महत्वपूर्ण अवधारणा है। पूरी स्पष्टता के लिए ऊपर दिए प्रतीकों का अर्थ और उदाहरण देखें।');
      cache[activeLang]=fallback.trim();
      bodyHost.textContent=cache[activeLang];
      currentAudioText=cache[activeLang];
    });
  });
  m.querySelectorAll('#vj-exp-langs button').forEach(function(b){b.classList.toggle('is-on',b.getAttribute('data-xl')===activeLang);});
}

function setPencilMode(on){
  pencilOn=!!on;
  d.body.classList.toggle('vj-pencil-active',pencilOn);
  var btn=d.getElementById('vj-pencil-toggle');
  if(btn){
    btn.classList.toggle('pri',pencilOn);
    btn.textContent=pencilOn?('✏️ '+tx('Pencil ON (Tap any word/formula)','पेंसिल चालू (किसी भी शब्द/फ़ॉर्मूले पर टैप करें)')):('✏️ '+tx('Pencil Explain','पेंसिल से समझें'));
  }
}

// Tap-to-explain when Pencil Mode is ON (works on mobile & desktop!)
d.addEventListener('click',function(e){
  if(!pencilOn)return;
  if(e.target.closest('#vj-exp-modal,#vj-pencil-toggle,.vj-ai-tutor,.top,.langbar,.pager'))return;
  var sel=w.getSelection?String(w.getSelection().toString()||'').trim():'';
  var el=e.target.closest('.formula,.eq,p,li,h2,h3,td,th');
  if(!el&&!sel)return;
  e.preventDefault();e.stopPropagation();
  var isFormula=!!(el&&el.closest('.formula,.eq'));
  var text=sel||(el?el.textContent.trim():'');
  if(text)openExplainer(text,isFormula);
},true);

// Also support text selection popup if user highlights text while Pencil Mode is ON
d.addEventListener('mouseup',function(){
  if(!pencilOn)return;
  var sel=w.getSelection?String(w.getSelection().toString()||'').trim():'';
  if(sel&&sel.length>=2&&sel.length<=350){openExplainer(sel,false);}
});

function injectTutor(){
  var app=d.getElementById('app');
  if(!app)return;
  if(app.querySelector('.public-feedback'))return;
  var sec=app.querySelector('.concept, .sec');
  if(!sec||app.querySelector('.vj-ai-tutor'))return;
  var topicTitle=getTopicTitle();

  // Top Pencil Bar inside the page
  if(!app.querySelector('#vj-pencil-toggle')){
    var bar=d.createElement('div');
    bar.className='vj-pencil-bar';
    bar.innerHTML='<button type="button" class="btn sm" id="vj-pencil-toggle">✏️ '+tx('Pencil Explain','पेंसिल से समझें')+'</button>'
      +'<span class="vj-pencil-hint">'+tx('Turn ON Pencil and tap any word, line, or formula to hear & understand in 13 languages (Marwari, Hindi, Gujarati…).','पेंसिल चालू करके किसी भी शब्द, लाइन या फ़ॉर्मूले पर टैप करें — 13 भाषाओं (मारवाड़ी, हिंदी, गुजराती…) में सुनें व समझें।')+'</span>';
    sec.insertBefore(bar,sec.firstChild);
    d.getElementById('vj-pencil-toggle').onclick=function(){setPencilMode(!pencilOn);};
  }

  // Bottom Topic Doubt Box (NO API Key input shown to students!)
  var box=d.createElement('section');
  box.className='vj-ai-tutor';
  box.style.cssText='margin:24px 0 8px;padding:14px 16px;border:1px solid var(--line,#cbd5e1);border-radius:10px;background:var(--paper,#fff);';
  box.innerHTML=
    '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">'
    +'<b style="font-size:15px">✨ '+tx('Venu JEE Smart Tutor (Free)','Venu JEE स्मार्ट ट्यूटर (मुफ़्त)')+'</b>'
    +'<button type="button" class="btn sm" data-ai-speak-out>🔊 '+tx('Listen Answer','जवाब सुनें')+'</button>'
    +'</div>'
    +'<p style="margin:6px 0 10px;font-size:13px;color:var(--muted,#586878)">'+tx('Ask any doubt about "'+topicTitle+'" in simple language — no API key needed.','इस टॉपिक ("'+topicTitle+'") पर कोई भी डाउट पूछें — बिना किसी API Key के।')+'</p>'
    +'<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px">'
    +'<button type="button" class="btn sm" data-ai-quick="explain">'+tx('Explain Simply','आसान भाषा में समझाएँ')+'</button>'
    +'<button type="button" class="btn sm" data-ai-quick="steps">'+tx('Step-by-Step Question Method','प्रश्न हल करने की विधि')+'</button>'
    +'<button type="button" class="btn sm" data-ai-quick="jee">'+tx('JEE / Olympiad Trick','JEE / ओलंपियाड ट्रिक')+'</button>'
    +'</div>'
    +'<div style="display:flex;gap:8px;flex-wrap:wrap">'
    +'<input type="text" data-ai-prompt placeholder="'+tx('Type any word, formula, or doubt...','कोई शब्द, फ़ॉर्मूला या सवाल लिखें...')+'" style="flex:1;min-width:220px;padding:8px 10px;border:1px solid var(--line,#cbd5e1);border-radius:6px;background:transparent;color:inherit">'
    +'<button type="button" class="btn pri" data-ai-ask>'+tx('Explain','समझाएँ')+'</button>'
    +'</div>'
    +'<div data-ai-out style="margin-top:10px;font-size:14px;line-height:1.6;white-space:pre-wrap"></div>';

  sec.appendChild(box);
  var out=box.querySelector('[data-ai-out]'), promptIn=box.querySelector('[data-ai-prompt]');

  function askTopic(qText){
    out.textContent=tx('Thinking…','जवाब तैयार हो रहा है…');
    var sysPrompt='You are VenuJEE AI Tutor. Explain clearly in '+(lang()==='hi'?'simple Hindi (Devanagari) with standard English scientific terms':'clear English')+'. Topic: '+topicTitle+'. User question: '+qText;
    callGemini(sysPrompt).then(function(aiTxt){
      if(aiTxt){out.textContent=aiTxt;return;}
      fetchWikiSummary(qText,lang()==='hi').then(function(wikiTxt){
        out.textContent=wikiTxt||tx('Tip: Turn on ✏️ Pencil Explain above and tap any formula or line for instant symbol breakdown and 4-language voice explanation!','सुझाव: ऊपर ✏️ पेंसिल चालू करके किसी भी फ़ॉर्मूले या लाइन पर टैप करें — तुरंत 4 भाषाओं और आवाज़ में जवाब मिलेगा!');
      });
    });
  }

  box.querySelector('[data-ai-ask]').addEventListener('click',function(){var q=(promptIn.value||'').trim();if(q)askTopic(q);});
  box.querySelector('[data-ai-speak-out]').addEventListener('click',function(){if(out.textContent)speakText(out.textContent,lang()==='hi');});
  box.querySelectorAll('[data-ai-quick]').forEach(function(b){
    b.addEventListener('click',function(){
      var mode=b.getAttribute('data-ai-quick');
      if(mode==='explain')askTopic(tx('Explain '+topicTitle+' from basics with a real-life example.','इस टॉपिक ('+topicTitle+') को बिल्कुल बेसिक से आसान उदाहरण के साथ समझाएँ।'));
      if(mode==='steps')askTopic(tx('Give a step-by-step method to solve JEE/Board numericals on '+topicTitle+'.',topicTitle+' के बोर्ड और JEE सवाल हल करने की स्टेप-बाय-स्टेप विधि बताएँ।'));
      if(mode==='jee')askTopic(tx('Share top JEE Advanced / Olympiad shortcuts and common traps for '+topicTitle+'.',topicTitle+' के JEE Advanced / ओलंपियाड शॉर्टकट और आम गलतियाँ बताएँ।'));
    });
  });
}

w.VENU_EXPLAIN=openExplainer;
w.addEventListener('hashchange',function(){setPencilMode(false);setTimeout(injectTutor,80);});
w.addEventListener('venu:languagechange',function(){var m=d.getElementById('vj-exp-modal');if(m)m.remove();d.querySelectorAll('.vj-pencil-bar,.vj-ai-tutor').forEach(function(el){el.remove();});setTimeout(injectTutor,150);});
setTimeout(injectTutor,400);
})(window,document);
