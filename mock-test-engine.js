/* VENU JEE Mock Test navigation and Class 11 Mathematics chapter tests. */
(function(){'use strict';
var app=document.getElementById('app'),activeTest=null,activeChapter=null,banksPromise=null,currentQuestion=0,testTimer=null;
function tx(en,hi){return document.documentElement.lang==='hi'?hi:en}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function titleText(v){return v&&typeof v==='object'?(v[document.documentElement.lang]||v.en||''):(v||'')}
function shell(body){var p=document.getElementById('pager');if(p)p.hidden=true;document.body.removeAttribute('data-subject');app.innerHTML='<div class="in test mock-flow"><p class="crumb"><a href="#home">‹ Venu JEE</a></p>'+body+'</div>';window.scrollTo(0,0)}
function card(h,t,d){return '<a class="mock-choice" href="'+h+'"><b>'+t+'</b><small>'+d+'</small></a>'}
function loadBanks(){if(window.VenuJEEChapterMockBanks)return Promise.resolve(window.VenuJEEChapterMockBanks);if(banksPromise)return banksPromise;banksPromise=new Promise(function(resolve,reject){var s=document.createElement('script');s.src='src/features/mock-tests/class-11/mathematics/chapter-banks.js';s.onload=function(){resolve(window.VenuJEEChapterMockBanks)};s.onerror=function(){reject(new Error('Question bank could not be loaded'))};document.head.appendChild(s)});return banksPromise}
function loadWatermark(){if(document.getElementById('vj-mock-watermark'))return;var l=document.createElement('link');l.id='vj-mock-watermark';l.rel='stylesheet';l.href='src/features/mock-tests/class-11/mathematics/chapter-01-sets-relations/watermark.css?v=2';document.head.appendChild(l)}
function home(){shell('<h1>'+tx('Mock Test','मॉक टेस्ट')+'</h1><p class="sub">'+tx('Choose your class or open previous year papers.','अपनी कक्षा चुनें या पिछले वर्षों के पेपर खोलें।')+'</p><div class="mock-grid">'+card('#mock11',tx('Class 11th Mock Test','कक्षा 11वीं मॉक टेस्ट'),tx('Chapter-wise & Full Tests','अध्यायवार व पूर्ण टेस्ट'))+card('#mock12',tx('Class 12th Mock Test','कक्षा 12वीं मॉक टेस्ट'),tx('Chapter-wise & Full Tests','अध्यायवार व पूर्ण टेस्ट'))+card('#pyq','PYQs',tx('JEE Main & Advanced PYQs','JEE Main और Advanced प्रश्नपत्र'))+'</div>')}
function types(c){shell('<h1>'+tx('Class '+c+' Mock Test','कक्षा '+(c===11?'11वीं':'12वीं')+' मॉक टेस्ट')+'</h1><div class="mock-grid">'+card('#mock'+c+'-chapter',tx('Chapter-wise Test','अध्यायवार टेस्ट'),tx('Choose subject & chapter','विषय व अध्याय चुनें'))+card('#mock'+c+'-full',tx('Full Syllabus Test','पूर्ण पाठ्यक्रम टेस्ट'),tx('20-question full syllabus test','20 प्रश्नों का पूर्ण सिलेबस टेस्ट'))+'</div>')}
function subjects(c,k){var a=[['physics','Physics','भौतिकी'],['chemistry','Chemistry','रसायन विज्ञान'],['maths','Mathematics','गणित']];shell('<h1>'+tx('Choose Subject','विषय चुनें')+'</h1><div class="mock-grid">'+a.map(function(s){return card('#mock-'+c+'-'+k+'-'+s[0],tx(s[1],s[2]),tx('Open chapter list','अध्याय सूची खोलें'))}).join('')+'</div>')}
function chapters(c,s){if(c===11&&s==='maths'){shell('<h1>'+tx('Class 11 Mathematics','कक्षा 11 गणित')+'</h1><p class="sub">'+tx('Choose the chapter for your mock test.','मॉक टेस्ट के लिए अध्याय चुनें।')+'</p><div class="mock-grid">'+card('#mock-maths-sets',tx('Sets','समुच्चय'),tx('Chapter 1 · Start test','अध्याय 1 · टेस्ट शुरू करें'))+card('#mock-maths-relations',tx('Relations and Functions','संबंध एवं फलन'),tx('Chapter 2 · Start test','अध्याय 2 · टेस्ट शुरू करें'))+'</div>');return}
var a=(window.VENU_CHAPTERS||[]).filter(function(x){return x.cls===c&&x.subject===s});
var rows=a.map(function(x){return card('#mock-u-'+c+'-'+s+'-'+encodeURIComponent(x.id),esc(titleText(x.title)),tx('Start 20-Q Mock Test','20 प्रश्नों का टेस्ट शुरू करें'))}).join('');
if(c===11&&s==='maths'){rows=card('#mock-maths-sets',tx('Sets','समुच्चय'),tx('Chapter 1 · Start test','अध्याय 1 · टेस्ट शुरू करें'))+card('#mock-maths-relations',tx('Relations and Functions','संबंध एवं फलन'),tx('Chapter 2 · Start test','अध्याय 2 · टेस्ट शुरू करें'))+rows;}
shell('<h1>'+tx('Chapter-wise Test','अध्यायवार टेस्ट')+'</h1><div class="mock-grid">'+(rows||'<p class="cnt">'+tx('Coming Soon','जल्द उपलब्ध होगा')+'</p>')+'</div>')}
function pick(list,count){var seen=new Set(),a=list.filter(function(q){var stem=String(q.question.en||q.id).toLowerCase().replace(/\s+/g,' ').trim();if(seen.has(stem))return false;seen.add(stem);return true});for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a.slice(0,Math.min(count,a.length))}
function startChapter(chapter){loadBanks().then(function(data){var list=data[chapter]||[];if(!list.length)throw new Error('No questions available');activeChapter=chapter;activeTest={questions:pick(list,20),answers:{},submitted:false,startedAt:Date.now(),deadline:Date.now()+80*60*1000};currentQuestion=0;renderTest()}).catch(function(e){shell('<h1>'+tx('Unable to open test','टेस्ट नहीं खुल पाया')+'</h1><p>'+esc(e.message)+'</p>')})}
function renderTest(){
 loadWatermark();if(testTimer){clearInterval(testTimer);testTimer=null;}if(Date.now()>=activeTest.deadline){activeTest.submitted=true;activeTest.finishedAt=activeTest.deadline;renderResult();return;}
 var hi=document.documentElement.lang==='hi',qs=activeTest.questions,q=qs[currentQuestion],total=qs.length;
 var title=activeTest.customTitle||(activeChapter==='sets'?tx('Sets · Chapter 1','समुच्चय · अध्याय 1'):tx('Relations and Functions · Chapter 2','संबंध एवं फलन · अध्याय 2'));
 var options=q.options.map(function(o,j){return '<label class="vj-option"><input type="radio" name="'+esc(q.id)+'" value="'+j+'" '+(activeTest.answers[q.id]===j?'checked':'')+'><span><b>'+String.fromCharCode(65+j)+'.</b> '+esc(o[hi?'hi':'en'])+'</span></label>'}).join('');
 var body='<h1>'+title+'</h1><p class="sub">'+tx('20 questions · +4 correct · −1 incorrect · 0 unattempted','20 प्रश्न · सही +4 · गलत −1 · छोड़े गए 0')+'</p><div class="vj-timer" id="vj-timer">'+tx('Time left','शेष समय')+': 80:00</div><div class="vj-progress">'+tx('Question','प्रश्न')+' '+(currentQuestion+1)+' / '+total+'</div><form id="vj-test-form"><section class="vj-question-card" data-question="'+esc(q.id)+'"><div class="vj-question-head"><span>'+tx('Question','प्रश्न')+' '+(currentQuestion+1)+'</span></div><h2>'+esc(q.question[hi?'hi':'en'])+'</h2><div class="vj-options">'+options+'</div></section><div class="vj-question-nav">'+(currentQuestion>0?'<button class="mock-nav" type="button" id="vj-prev">'+tx('Previous','पिछला')+'</button>':'<span></span>')+(currentQuestion<total-1?'<button class="mock-nav" type="button" id="vj-next">'+tx('Next question','अगला प्रश्न')+' →</button>':'<button class="mock-submit" type="submit">'+tx('Submit Test','टेस्ट जमा करें')+'</button>')+'</div>'+(currentQuestion<total-1?'<button class="mock-submit vj-submit-secondary" type="submit">'+tx('Submit Test','टेस्ट जमा करें')+'</button>':'')+'</form>';
 shell(body);
 var form=document.getElementById('vj-test-form');
 function updateTimer(){var left=Math.max(0,activeTest.deadline-Date.now()),mins=Math.floor(left/60000),secs=Math.floor((left%60000)/1000),el=document.getElementById('vj-timer');if(el)el.textContent=tx('Time left','शेष समय')+': '+String(mins).padStart(2,'0')+':'+String(secs).padStart(2,'0');if(left<=0&&!activeTest.submitted){activeTest.submitted=true;activeTest.finishedAt=activeTest.deadline;clearInterval(testTimer);renderResult();}}
 updateTimer();testTimer=setInterval(updateTimer,1000);
 form.addEventListener('change',function(e){if(e.target&&e.target.matches('input[type=radio]'))activeTest.answers[e.target.name]=Number(e.target.value)});
 var prev=document.getElementById('vj-prev'),next=document.getElementById('vj-next');
 if(prev)prev.addEventListener('click',function(){currentQuestion=Math.max(0,currentQuestion-1);renderTest()});
 if(next)next.addEventListener('click',function(){currentQuestion=Math.min(total-1,currentQuestion+1);renderTest()});
 form.addEventListener('submit',function(e){e.preventDefault();if(activeTest.submitted)return;activeTest.submitted=true;activeTest.finishedAt=Date.now();if(testTimer){clearInterval(testTimer);testTimer=null;}renderResult()});
}
function renderResult(){if(testTimer){clearInterval(testTimer);testTimer=null;}var hi=document.documentElement.lang==='hi',correct=0,wrong=0,blank=0,qs=activeTest.questions,keys=window.VenuJEEChapterMockBanks.answerKeys;qs.forEach(function(q){var a=activeTest.answers[q.id];if(a===undefined)blank++;else if(a===keys[q.id].correctOption)correct++;else wrong++});var score=correct*4-wrong,elapsed=Math.max(0,Math.min(80*60,Math.floor(((activeTest.finishedAt||Date.now())-activeTest.startedAt)/1000))),em=Math.floor(elapsed/60),es=elapsed%60,attempted=correct+wrong,accuracy=attempted?Math.round(correct/attempted*100):0,speed=(attempted/(Math.max(elapsed,1)/60)).toFixed(2),timeText=em+' '+tx('min','मिनट')+' '+es+' '+tx('sec','सेकंड');var body='<h1>'+tx('Test Result','टेस्ट परिणाम')+'</h1><div class="mock-result-grid"><div><b>'+correct+'</b><small>'+tx('Correct','सही')+'</small></div><div><b>'+wrong+'</b><small>'+tx('Incorrect','गलत')+'</small></div><div><b>'+blank+'</b><small>'+tx('Unattempted','छोड़े गए')+'</small></div><div><b>'+score+'</b><small>'+tx('Total marks','कुल अंक')+'</small></div></div><div class="mock-result-grid vj-performance"><div><b>'+accuracy+'%</b><small>'+tx('Accuracy','सटीकता')+'</small></div><div><b>'+timeText+'</b><small>'+tx('Time taken','लगा हुआ समय')+'</small></div><div><b>'+speed+'</b><small>'+tx('Questions/min','प्रश्न/मिनट')+'</small></div></div><p class="sub">'+tx('Scoring: 4 × correct − 1 × incorrect.','अंक: 4 × सही − 1 × गलत।')+'</p><h2>'+tx('Step-by-step solutions','चरणबद्ध हल')+'</h2>'+qs.map(function(q,i){var k=keys[q.id],a=activeTest.answers[q.id],right=k.correctOption,st=k.steps||{en:[k.explanation.en],hi:[k.explanation.hi]};return '<section class="vj-question-card"><div class="vj-question-head"><span>'+tx('Question','प्रश्न')+' '+(i+1)+'</span><span>'+(a===undefined?tx('Not attempted','प्रयास नहीं किया'):a===right?tx('Correct · +4','सही · +4'):tx('Incorrect · −1','गलत · −1'))+'</span></div><h2>'+esc(q.question[hi?'hi':'en'])+'</h2><p><b>'+tx('Correct answer: ','सही उत्तर: ')+String.fromCharCode(65+right)+'. '+esc(q.options[right][hi?'hi':'en'])+'</b></p><div class="vj-explanation">'+st[hi?'hi':'en'].map(function(s,j){return '<p><b>'+tx('Step','चरण')+' '+(j+1)+':</b> '+esc(s)+'</p>'}).join('')+'</div></section>'}).join('')+'<button class="mock-submit" type="button" id="vj-new-test">'+tx('Try another test','दूसरा टेस्ट दें')+'</button>';shell(body);document.getElementById('vj-new-test').addEventListener('click',function(){startChapter(activeChapter)})}
function soon(){shell('<h1>'+tx('Coming Soon','जल्द उपलब्ध होगा')+'</h1><div class="mock-instructions"><p>'+tx('This section is not available yet.','यह भाग अभी उपलब्ध नहीं है।')+'</p></div>')}
var univPromise=null;
function loadUniversal(){if(window.VenuJEEUniversalMockBank)return Promise.resolve(window.VenuJEEUniversalMockBank);if(univPromise)return univPromise;univPromise=new Promise(function(resolve,reject){var sc=document.createElement('script');sc.src='src/features/mock-tests/universal-mock-pyq-bank.js';sc.onload=function(){resolve(window.VenuJEEUniversalMockBank)};sc.onerror=function(){reject(new Error('Universal mock bank could not be loaded'))};document.head.appendChild(sc)});return univPromise}
function pickBalanced(list,count){
  var med=list.filter(function(q){return q.difficulty==='medium'});
  var hard=list.filter(function(q){return q.difficulty==='hard'});
  var oly=list.filter(function(q){return q.difficulty==='olympiad'});
  var chosen=[].concat(pick(med,4),pick(hard,10),pick(oly,6));
  if(chosen.length<count){
    var used=new Set(chosen.map(function(q){return q.id}));
    var rem=list.filter(function(q){return !used.has(q.id)});
    chosen=chosen.concat(pick(rem,count-chosen.length));
  }
  return pick(chosen,count);
}
function loadChapter300(cls,sub,cid){
  window.VENU_CHAPTER_MOCK_BANKS=window.VENU_CHAPTER_MOCK_BANKS||{};
  if(window.VENU_CHAPTER_MOCK_BANKS[cid])return Promise.resolve(window.VENU_CHAPTER_MOCK_BANKS[cid]);
  var subDir=sub==='maths'?'mathematics':sub;
  var src='src/features/mock-tests/class-'+cls+'/'+subDir+'/'+cid+'.js';
  return new Promise(function(resolve,reject){
    var sc=document.createElement('script');sc.src=src;
    sc.onload=function(){if(window.VENU_CHAPTER_MOCK_BANKS[cid])resolve(window.VENU_CHAPTER_MOCK_BANKS[cid]);else reject(new Error('Bank missing for '+cid));};
    sc.onerror=function(){reject(new Error('Failed loading '+src));};
    document.head.appendChild(sc);
  });
}
function startChapter300(cls,sub,cid,label){
  loadChapter300(cls,sub,cid).then(function(res){
    window.VenuJEEChapterMockBanks=window.VenuJEEChapterMockBanks||{};
    window.VenuJEEChapterMockBanks.answerKeys=Object.assign(window.VenuJEEChapterMockBanks.answerKeys||{},res.answerKeys);
    activeChapter=cid;
    activeTest={questions:pickBalanced(res.questions,20),answers:{},submitted:false,startedAt:Date.now(),deadline:Date.now()+80*60*1000,customTitle:label+' (300-Q Bank)'};
    currentQuestion=0;renderTest();
  }).catch(function(){startUniversal('11-'+sub,label,label);});
}
function startFullRandom(cls,sub){
  var chs=(window.VENU_CHAPTERS||[]).filter(function(x){return x.cls===cls&&(!sub||x.subject===sub)});
  if(!chs.length){startUniversal('11-'+(sub||'physics'),'Class 11 Full Test','कक्षा 11 पूर्ण टेस्ट');return;}
  var shuffled=chs.slice().sort(function(){return Math.random()-0.5}).slice(0,8);
  Promise.all(shuffled.map(function(c){return loadChapter300(cls,c.subject,c.id).catch(function(){return null})})).then(function(banks){
    var pool=[],keys={};
    banks.forEach(function(b){if(!b)return;pool=pool.concat(b.questions);Object.assign(keys,b.answerKeys);});
    if(!pool.length){startUniversal('11-'+(sub||'physics'),'Class 11 Full Test','कक्षा 11 पूर्ण टेस्ट');return;}
    window.VenuJEEChapterMockBanks=window.VenuJEEChapterMockBanks||{};
    window.VenuJEEChapterMockBanks.answerKeys=Object.assign(window.VenuJEEChapterMockBanks.answerKeys||{},keys);
    activeChapter='full-'+cls+'-'+(sub||'pcm');
    activeTest={questions:pickBalanced(pool,20),answers:{},submitted:false,startedAt:Date.now(),deadline:Date.now()+80*60*1000,customTitle:tx('Class '+cls+' Full Syllabus Random Test','कक्षा '+cls+' पूर्ण सिलेबस रैंडम टेस्ट')};
    currentQuestion=0;renderTest();
  });
}
function startUniversal(bankKey,labelEn,labelHi){loadUniversal().then(function(u){var res=u.getBank(bankKey);window.VenuJEEChapterMockBanks=window.VenuJEEChapterMockBanks||{};window.VenuJEEChapterMockBanks.answerKeys=Object.assign(window.VenuJEEChapterMockBanks.answerKeys||{},res.answerKeys);activeChapter=bankKey;activeTest={questions:res.questions,answers:{},submitted:false,startedAt:Date.now(),deadline:Date.now()+80*60*1000,customTitle:tx(labelEn,labelHi)};currentQuestion=0;renderTest()}).catch(function(e){shell('<h1>'+tx('Unable to open test','टेस्ट नहीं खुल पाया')+'</h1><p>'+esc(e.message)+'</p>')})}
function pyq(){shell('<h1>PYQs</h1><p class="sub">'+tx('Choose the examination.','परीक्षा चुनें।')+'</p><div class="mock-grid">'+card('#pyq-main','JEE Main',tx('Start JEE Main PYQ Paper','JEE Main PYQ पेपर शुरू करें'))+card('#pyq-advanced','JEE Advanced',tx('Start JEE Advanced PYQ Paper','JEE Advanced PYQ पेपर शुरू करें'))+'</div>')}
function route(){var h=location.hash.slice(1),m;if(h==='t11-maths'){chapters(11,'maths');return}if(h==='t11-maths-sets-relations'){startChapter('sets');return}if(h==='mock'){home();return}if((m=/^mock(11|12)$/.exec(h))){types(+m[1]);return}if(h==='mock11-full'){startFullRandom(11,'');return}
if(h==='mock12-full'){startFullRandom(12,'');return}
if((m=/^mock(11|12)-(chapter|full)$/.exec(h))){subjects(+m[1],m[2]);return}if((m=/^mock-(11|12)-(chapter|full)-(physics|chemistry|maths)$/.exec(h))){if(m[2]==='chapter')chapters(+m[1],m[3]);else startFullRandom(+m[1],m[3]);return}if(h==='mock-maths-sets'){startChapter('sets');return}if(h==='mock-maths-relations'){startChapter('relations');return}if(h==='pyq'){pyq();return}if(h==='pyq-main'){startUniversal('pyq-main','JEE Main · Previous Year Questions','JEE Main · पिछले वर्षों के प्रश्न');return}
if(h==='pyq-advanced'){startUniversal('pyq-advanced','JEE Advanced · Previous Year Questions','JEE Advanced · पिछले वर्षों के प्रश्न');return}
if((m=/^mock-u-11-(physics|chemistry|maths)-(.+)$/.exec(h))){startChapter300(11,m[1],decodeURIComponent(m[2]),decodeURIComponent(m[2]));return}
if((m=/^mock-u-12-(physics|chemistry|maths)-(.+)$/.exec(h))){startChapter300(12,m[1],decodeURIComponent(m[2]),decodeURIComponent(m[2]));return}
if((m=/^mock-(11|12)-full-(physics|chemistry|maths)$/.exec(h))){startUniversal(m[1]+'-'+m[2],'Class '+m[1]+' '+m[2].toUpperCase()+' Full Test','कक्षा '+m[1]+' पूर्ण सिलेबस टेस्ट');return}
if(h==='mock-soon'){soon();return}}
window.addEventListener('hashchange',route);window.addEventListener('venu:languagechange',function(){if(activeTest){if(activeTest.submitted)renderResult();else renderTest();}else route()});route();
})();