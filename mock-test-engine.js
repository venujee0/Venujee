/* VENU JEE Mock Test & PYQ CBT Exam Portal (30 Questions · 80 Minutes · Bilingual EN/HI) */
(function(){'use strict';
var app=document.getElementById('app'),activeTest=null,activeChapter=null,banksPromise=null,currentQuestion=0,testTimer=null;
var selectedPyqYear='all', pendingPaper=null, resultFilter='all';

function tx(en,hi){return document.documentElement.lang==='hi'?hi:en}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function titleText(v){return v&&typeof v==='object'?(v[document.documentElement.lang]||v.en||''):(v||'')}
function shell(body){var p=document.getElementById('pager');if(p)p.hidden=true;document.body.removeAttribute('data-subject');app.innerHTML='<div class="in test mock-flow"><p class="crumb"><a href="#home">‹ Venu JEE</a></p>'+body+'</div>';window.scrollTo(0,0)}
function card(h,t,d){return '<a class="mock-choice" href="'+h+'"><b>'+t+'</b><small>'+d+'</small></a>'}

function loadBanks(){if(window.VenuJEEChapterMockBanks)return Promise.resolve(window.VenuJEEChapterMockBanks);if(banksPromise)return banksPromise;banksPromise=new Promise(function(resolve,reject){var s=document.createElement('script');s.src='src/features/mock-tests/class-11/mathematics/chapter-banks.js';s.onload=function(){resolve(window.VenuJEEChapterMockBanks)};s.onerror=function(){reject(new Error('Question bank could not be loaded'))};document.head.appendChild(s)});return banksPromise}
function loadWatermark(){if(document.getElementById('vj-mock-watermark'))return;var l=document.createElement('link');l.id='vj-mock-watermark';l.rel='stylesheet';l.href='src/features/mock-tests/class-11/mathematics/chapter-01-sets-relations/watermark.css?v=2';document.head.appendChild(l)}

function home(){
  shell('<h1>'+tx('Mock Test','मॉक टेस्ट')+'</h1><p class="sub">'+tx('Choose your class or open previous year papers.','अपनी कक्षा चुनें या पिछले वर्षों के पेपर खोलें।')+'</p><div class="mock-grid">'
    +card('#mock11',tx('Class 11th Mock Test','कक्षा 11वीं मॉक टेस्ट'),tx('Chapter-wise & Full Tests','अध्यायवार व पूर्ण टेस्ट'))
    +card('#mock12',tx('Class 12th Mock Test','कक्षा 12वीं मॉक टेस्ट'),tx('Chapter-wise & Full Tests','अध्यायवार व पूर्ण टेस्ट'))
    +card('#pyq','PYQs',tx('JEE Main & Advanced PYQs (2020–2026)','JEE Main और Advanced प्रश्नपत्र (2020–2026)'))
    +'</div>');
}
function types(c){
  shell('<h1>'+tx('Class '+c+' Mock Test','कक्षा '+(c===11?'11वीं':'12वीं')+' मॉक टेस्ट')+'</h1><div class="mock-grid">'
    +card('#mock'+c+'-chapter',tx('Chapter-wise Test','अध्यायवार टेस्ट'),tx('Choose subject & chapter','विषय व अध्याय चुनें'))
    +card('#mock'+c+'-full',tx('Full Syllabus Test','पूर्ण पाठ्यक्रम टेस्ट'),tx('30-question full syllabus test','30 प्रश्नों का पूर्ण सिलेबस टेस्ट'))
    +'</div>');
}
function subjects(c,k){
  var a=[['physics','Physics','भौतिकी'],['chemistry','Chemistry','रसायन विज्ञान'],['maths','Mathematics','गणित']];
  shell('<h1>'+tx('Choose Subject','विषय चुनें')+'</h1><div class="mock-grid">'+a.map(function(s){return card('#mock-'+c+'-'+k+'-'+s[0],tx(s[1],s[2]),tx('Open chapter list','अध्याय सूची खोलें'))}).join('')+'</div>');
}
function chapters(c,s){
  var a=(window.VENU_CHAPTERS||[]).filter(function(x){return x.cls===c&&x.subject===s});
  var rows=a.map(function(x){return card('#mock-u-'+c+'-'+s+'-'+encodeURIComponent(x.id),esc(titleText(x.title)),tx('Start 20-Q Mock Test','20 प्रश्नों का टेस्ट शुरू करें'))}).join('');
  if(c===11&&s==='maths'){rows=card('#mock-maths-sets',tx('Sets','समुच्चय'),tx('Chapter 1 · Start test','अध्याय 1 · टेस्ट शुरू करें'))+card('#mock-maths-relations',tx('Relations and Functions','संबंध एवं फलन'),tx('Chapter 2 · Start test','अध्याय 2 · टेस्ट शुरू करें'))+rows;}
  shell('<h1>'+tx('Chapter-wise Test','अध्यायवार टेस्ट')+'</h1><div class="mock-grid">'+(rows||'<p class="cnt">'+tx('Coming Soon','जल्द उपलब्ध होगा')+'</p>')+'</div>');
}

function pick(list,count){
  var seen=new Set(),a=list.filter(function(q){var stem=String(q.question.en||q.id).toLowerCase().replace(/\s+/g,' ').trim();if(seen.has(stem))return false;seen.add(stem);return true});
  for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}
  return a.slice(0,Math.min(count,a.length));
}

function startChapter(chapter){
  loadBanks().then(function(data){
    var list=data[chapter]||[];if(!list.length)throw new Error('No questions available');
    activeChapter=chapter;
    activeTest={questions:pick(list,20),answerKeys:data.answerKeys||{},answers:{},marked:{},visited:{0:true},submitted:false,startedAt:Date.now(),deadline:Date.now()+60*60*1000,durationSec:60*60};
    currentQuestion=0;renderTest();
  }).catch(function(e){shell('<h1>'+tx('Unable to open test','टेस्ट नहीं खुल पाया')+'</h1><p>'+esc(e.message)+'</p>')});
}

function getStatusClass(idx, q){
  if(idx===currentQuestion)return 'is-current';
  var ans=activeTest.answers[q.id]!==undefined;
  var mk=!!activeTest.marked[q.id];
  if(ans&&mk)return 'is-marked-ans';
  if(mk)return 'is-marked';
  if(ans)return 'is-answered';
  if(activeTest.visited&&activeTest.visited[idx])return 'is-not-answered';
  return 'is-unvisited';
}

function renderTest(){
  loadWatermark();
  if(testTimer){clearInterval(testTimer);testTimer=null;}
  if(Date.now()>=activeTest.deadline){activeTest.submitted=true;activeTest.finishedAt=activeTest.deadline;renderResult();return;}
  if(!activeTest.visited)activeTest.visited={};
  if(!activeTest.marked)activeTest.marked={};
  activeTest.visited[currentQuestion]=true;

  var hi=document.documentElement.lang==='hi',qs=activeTest.questions,q=qs[currentQuestion],total=qs.length;
  var title=activeTest.customTitle||(activeChapter==='sets'?tx('Sets · Chapter 1','समुच्चय · अध्याय 1'):tx('Relations and Functions · Chapter 2','संबंध एवं फलन · अध्याय 2'));
  var options=q.options.map(function(o,j){
    var checked=activeTest.answers[q.id]===j;
    return '<label class="vj-option'+(checked?' is-selected':'')+'"><input type="radio" name="'+esc(q.id)+'" value="'+j+'" '+(checked?'checked':'')+'><span><b>('+String.fromCharCode(65+j)+')</b> '+esc(o[hi?'hi':'en'])+'</span></label>';
  }).join('');

  var paletteBtns=qs.map(function(item,idx){
    return '<button type="button" class="vj-pal-btn '+getStatusClass(idx,item)+'" data-pal-idx="'+idx+'">'+(idx+1)+'</button>';
  }).join('');

  var body='<div class="vj-cbt-top"><div><h1 style="margin:0;font-size:20px">'+esc(title)+'</h1><small style="color:var(--muted)">'+total+' '+tx('Questions · +4 Correct · −1 Incorrect','प्रश्न · सही +4 · गलत −1')+'</small></div><div class="vj-timer" id="vj-timer">⏱ 80:00</div></div>'
    +'<div class="vj-cbt-grid">'
    +'<form id="vj-test-form" class="vj-cbt-main">'
    +'<section class="vj-question-card" data-question="'+esc(q.id)+'">'
    +'<div class="vj-question-head"><span>'+tx('Question','प्रश्न')+' '+(currentQuestion+1)+' / '+total+'</span><span class="vj-q-badge">+4 / −1</span></div>'
    +'<h2>'+esc(q.question[hi?'hi':'en'])+'</h2>'
    +'<div class="vj-options">'+options+'</div>'
    +'</section>'
    +'<div class="vj-cbt-actions">'
    +'<button class="btn vj-btn-save" type="button" id="vj-save-next">'+tx('Save & Next','सेव और अगला')+' →</button>'
    +'<button class="btn vj-btn-review" type="button" id="vj-mark-review">'+tx('Mark for Review & Next','रिव्यू के लिए चुनें')+'</button>'
    +'<button class="btn" type="button" id="vj-clear">'+tx('Clear Response','उत्तर हटाएँ')+'</button>'
    +'<button class="btn vj-btn-submit" type="submit">'+tx('Submit Test','टेस्ट जमा करें')+'</button>'
    +'</div>'
    +'</form>'
    +'<aside class="vj-cbt-side">'
    +'<div class="vj-pal-card">'
    +'<h3 style="margin:0 0 10px;font-size:15px">'+tx('Question Palette','प्रश्न पैलेट')+' ('+total+')</h3>'
    +'<div class="vj-pal-grid">'+paletteBtns+'</div>'
    +'<div class="vj-pal-legend">'
    +'<span><i class="dot is-answered"></i>'+tx('Answered','उत्तर दिया')+'</span>'
    +'<span><i class="dot is-not-answered"></i>'+tx('Not Answered','उत्तर नहीं दिया')+'</span>'
    +'<span><i class="dot is-marked"></i>'+tx('Marked for Review','रिव्यू')+'</span>'
    +'<span><i class="dot is-unvisited"></i>'+tx('Not Visited','देखा नहीं')+'</span>'
    +'</div>'
    +'</div>'
    +'</aside>'
    +'</div>';

  shell(body);
  var form=document.getElementById('vj-test-form');
  function updateTimer(){
    var left=Math.max(0,activeTest.deadline-Date.now()),mins=Math.floor(left/60000),secs=Math.floor((left%60000)/1000),el=document.getElementById('vj-timer');
    if(el)el.textContent='⏱ '+String(mins).padStart(2,'0')+':'+String(secs).padStart(2,'0');
    if(left<=0&&!activeTest.submitted){activeTest.submitted=true;activeTest.finishedAt=activeTest.deadline;clearInterval(testTimer);renderResult();}
  }
  updateTimer();testTimer=setInterval(updateTimer,1000);

  form.addEventListener('change',function(e){
    if(e.target&&e.target.matches('input[type=radio]')){
      activeTest.answers[e.target.name]=Number(e.target.value);
      form.querySelectorAll('.vj-option').forEach(function(lbl){lbl.classList.toggle('is-selected',lbl.querySelector('input').checked);});
    }
  });
  document.getElementById('vj-save-next').onclick=function(){
    activeTest.marked[q.id]=false;
    if(currentQuestion<total-1)currentQuestion++;
    renderTest();
  };
  document.getElementById('vj-mark-review').onclick=function(){
    activeTest.marked[q.id]=true;
    if(currentQuestion<total-1)currentQuestion++;
    renderTest();
  };
  document.getElementById('vj-clear').onclick=function(){
    delete activeTest.answers[q.id];
    activeTest.marked[q.id]=false;
    renderTest();
  };
  document.querySelectorAll('[data-pal-idx]').forEach(function(b){
    b.onclick=function(){currentQuestion=Number(b.getAttribute('data-pal-idx'));renderTest();};
  });
  form.addEventListener('submit',function(e){
    e.preventDefault();
    if(activeTest.submitted)return;
    activeTest.submitted=true;activeTest.finishedAt=Date.now();
    if(testTimer){clearInterval(testTimer);testTimer=null;}
    resultFilter='all';
    renderResult();
  });
}

function renderResult(){
  if(testTimer){clearInterval(testTimer);testTimer=null;}
  var hi=document.documentElement.lang==='hi',correct=0,wrong=0,blank=0,qs=activeTest.questions;
  var keys=activeTest.answerKeys||(window.VenuJEEChapterMockBanks&&window.VenuJEEChapterMockBanks.answerKeys)||{};
  qs.forEach(function(q){
    var k=keys[q.id];if(!k){blank++;return;}
    var a=activeTest.answers[q.id];
    if(a===undefined)blank++;else if(a===k.correctOption)correct++;else wrong++;
  });
  var totalMarks=qs.length*4, score=correct*4-wrong;
  var elapsed=Math.max(0,Math.min((activeTest.durationSec||80*60),Math.floor(((activeTest.finishedAt||Date.now())-activeTest.startedAt)/1000)));
  var em=Math.floor(elapsed/60),es=elapsed%60,attempted=correct+wrong,accuracy=attempted?Math.round(correct/attempted*100):0;
  var timeText=em+' '+tx('min','मिनट')+' '+es+' '+tx('sec','सेकंड');

  var filtered=qs.map(function(q,i){return {q:q,i:i,k:keys[q.id],a:activeTest.answers[q.id]};}).filter(function(item){
    if(resultFilter==='correct')return item.k&&item.a===item.k.correctOption;
    if(resultFilter==='wrong')return item.k&&item.a!==undefined&&item.a!==item.k.correctOption;
    if(resultFilter==='skipped')return item.a===undefined;
    return true;
  });

  var filterBar='<div class="vj-res-filters">'
    +'<button type="button" class="btn sm'+(resultFilter==='all'?' pri':'')+'" data-rf="all">'+tx('All','सभी')+' ('+qs.length+')</button>'
    +'<button type="button" class="btn sm'+(resultFilter==='correct'?' pri':'')+'" data-rf="correct">'+tx('Correct','सही')+' ('+correct+')</button>'
    +'<button type="button" class="btn sm'+(resultFilter==='wrong'?' pri':'')+'" data-rf="wrong">'+tx('Wrong','गलत')+' ('+wrong+')</button>'
    +'<button type="button" class="btn sm'+(resultFilter==='skipped'?' pri':'')+'" data-rf="skipped">'+tx('Skipped','छोड़े')+' ('+blank+')</button>'
    +'</div>';

  var body='<h1>'+tx('Test Result','टेस्ट परिणाम')+'</h1>'
    +'<div class="mock-result-grid"><div><b>'+score+' / '+totalMarks+'</b><small>'+tx('Score','स्कोर')+'</small></div><div><b>'+accuracy+'%</b><small>'+tx('Accuracy','सटीकता')+'</small></div><div><b>'+attempted+' / '+qs.length+'</b><small>'+tx('Attempted','प्रयास')+'</small></div><div><b>'+timeText+'</b><small>'+tx('Time Taken','लगा समय')+'</small></div></div>'
    +'<h2>'+tx('Step-by-step Solutions','चरणबद्ध हल')+'</h2>'+filterBar
    +filtered.map(function(item){
      var q=item.q,i=item.i,k=item.k||{correctOption:0,explanation:{en:'',hi:''}},a=item.a,right=k.correctOption;
      var st=k.steps||{en:[k.explanation&&k.explanation.en||''],hi:[k.explanation&&k.explanation.hi||'']};
      var statusTag=a===undefined?tx('Skipped','छोड़ा गया'):a===right?tx('Correct · +4','सही · +4'):tx('Incorrect · −1','गलत · −1');
      return '<section class="vj-question-card"><div class="vj-question-head"><span>'+tx('Question','प्रश्न')+' '+(i+1)+'</span><span>'+statusTag+'</span></div><h2>'+esc(q.question[hi?'hi':'en'])+'</h2>'
        +(a!==undefined&&a!==right?'<p style="color:#dc2626;margin:4px 0"><b>'+tx('Your Answer: ','आपका उत्तर: ')+'('+String.fromCharCode(65+a)+') '+esc(q.options[a][hi?'hi':'en'])+'</b></p>':'')
        +'<p style="color:#059669;margin:4px 0"><b>'+tx('Correct Answer: ','सही उत्तर: ')+'('+String.fromCharCode(65+right)+') '+esc(q.options[right][hi?'hi':'en'])+'</b></p>'
        +'<div class="vj-explanation">'+(st[hi?'hi':'en']||[]).map(function(s,j){return '<p><b>'+tx('Step','चरण')+' '+(j+1)+':</b> '+esc(s)+'</p>'}).join('')+'</div></section>';
    }).join('')
    +'<div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:14px"><button class="mock-submit" type="button" id="vj-new-test">'+tx('Try Another Test','दूसरा टेस्ट दें')+'</button><a class="btn" href="#mock">'+tx('Back to Mock Hub','मॉक हब पर वापस')+'</a></div>';

  shell(body);
  document.querySelectorAll('[data-rf]').forEach(function(b){b.onclick=function(){resultFilter=b.getAttribute('data-rf');renderResult();};});
  document.getElementById('vj-new-test').addEventListener('click',function(){
    if(pendingPaper){startPyqPaper(pendingPaper.exam,pendingPaper.year,pendingPaper.paper);}
    else{startChapter(activeChapter);}
  });
}

function soon(){shell('<h1>'+tx('Coming Soon','जल्द उपलब्ध होगा')+'</h1><div class="mock-instructions"><p>'+tx('This section is not available yet.','यह भाग अभी उपलब्ध नहीं है।')+'</p></div>')}

var univPromise=null;
function loadUniversal(){if(window.VenuJEEUniversalMockBank)return Promise.resolve(window.VenuJEEUniversalMockBank);if(univPromise)return univPromise;univPromise=new Promise(function(resolve,reject){var sc=document.createElement('script');sc.src='src/features/mock-tests/universal-mock-pyq-bank.js';sc.onload=function(){resolve(window.VenuJEEUniversalMockBank)};sc.onerror=function(){reject(new Error('Universal mock bank could not be loaded'))};document.head.appendChild(sc)});return univPromise}

function pickBalanced(list,count){
  var med=list.filter(function(q){return q.difficulty==='medium'});
  var hard=list.filter(function(q){return q.difficulty==='hard'});
  var oly=list.filter(function(q){return q.difficulty==='olympiad'});
  var chosen=[].concat(pick(med,Math.round(count*0.2)),pick(hard,Math.round(count*0.5)),pick(oly,Math.round(count*0.3)));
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
    activeChapter=cid;pendingPaper=null;
    activeTest={questions:pickBalanced(res.questions,20),answerKeys:res.answerKeys,answers:{},marked:{},visited:{0:true},submitted:false,startedAt:Date.now(),deadline:Date.now()+60*60*1000,durationSec:60*60,customTitle:label};
    currentQuestion=0;renderTest();
  }).catch(function(){startUniversal('11-'+sub,label,label);});
}

function startFullRandom(cls,sub){
  var chs=(window.VENU_CHAPTERS||[]).filter(function(x){return x.cls===cls&&(!sub||x.subject===sub)});
  if(!chs.length){startUniversal('11-'+(sub||'physics'),'Class '+cls+' Full Test','कक्षा '+cls+' पूर्ण टेस्ट');return;}
  var shuffled=chs.slice().sort(function(){return Math.random()-0.5}).slice(0,9);
  Promise.all(shuffled.map(function(c){return loadChapter300(cls,c.subject,c.id).catch(function(){return null})})).then(function(banks){
    var pool=[],keys={};
    banks.forEach(function(b){if(!b)return;pool=pool.concat(b.questions);Object.assign(keys,b.answerKeys);});
    if(!pool.length){startUniversal('11-'+(sub||'physics'),'Class '+cls+' Full Test','कक्षा '+cls+' पूर्ण टेस्ट');return;}
    window.VenuJEEChapterMockBanks=window.VenuJEEChapterMockBanks||{};
    window.VenuJEEChapterMockBanks.answerKeys=Object.assign(window.VenuJEEChapterMockBanks.answerKeys||{},keys);
    activeChapter='full-'+cls+'-'+(sub||'pcm');pendingPaper=null;
    activeTest={questions:pickBalanced(pool,30),answerKeys:keys,answers:{},marked:{},visited:{0:true},submitted:false,startedAt:Date.now(),deadline:Date.now()+60*60*1000,durationSec:60*60,customTitle:tx('Class '+cls+' Full Syllabus Test','कक्षा '+cls+' पूर्ण सिलेबस टेस्ट')};
    currentQuestion=0;renderTest();
  });
}

function startUniversal(bankKey,labelEn,labelHi){
  loadUniversal().then(function(u){
    var res=u.getBank(bankKey);
    window.VenuJEEChapterMockBanks=window.VenuJEEChapterMockBanks||{};
    window.VenuJEEChapterMockBanks.answerKeys=Object.assign(window.VenuJEEChapterMockBanks.answerKeys||{},res.answerKeys);
    activeChapter=bankKey;
    activeTest={questions:res.questions,answerKeys:res.answerKeys,answers:{},marked:{},visited:{0:true},submitted:false,startedAt:Date.now(),deadline:Date.now()+60*60*1000,durationSec:60*60,customTitle:tx(labelEn,labelHi)};
    currentQuestion=0;renderTest();
  }).catch(function(e){shell('<h1>'+tx('Unable to open test','टेस्ट नहीं खुल पाया')+'</h1><p>'+esc(e.message)+'</p>')});
}

// Deterministic 30-Question PYQ Paper Builder (10 Physics + 10 Chemistry + 10 Maths = 30 Questions, 80 Minutes)
function seededSlice(arr, seed, count){
  var out=[], n=arr.length;if(!n)return out;
  var step=Math.max(1,Math.floor(n/(count+1)));
  var idx=seed%n;
  for(var i=0;i<count&&i<n;i++){out.push(arr[(idx+i*step)%n]);}
  return out;
}

function startPyqPaper(exam, year, paperNum){
  var examLabel=exam==='advanced'?'JEE Advanced':'JEE Main';
  var title=examLabel+' '+year+' · '+tx('Paper ','पेपर ')+paperNum;
  var chs=(window.VENU_CHAPTERS||[]);
  var seed=(Number(year)*37)+(Number(paperNum)*13)+(exam==='advanced'?19:5);
  var picks=[];
  ['physics','chemistry','maths'].forEach(function(sub,si){
    var subChs=chs.filter(function(c){return c.subject===sub;});
    if(subChs.length){
      picks.push(subChs[(seed+si*3)%subChs.length]);
      picks.push(subChs[(seed+si*3+7)%subChs.length]);
    }
  });
  shell('<div style="padding:48px 18px;text-align:center">'+(window.VENU_STEM_LOADER_HTML||'')+'<p style="margin-top:14px;font-weight:700">'+esc(title)+'</p><small>'+tx('Preparing 30-question exam paper…','30 प्रश्नों का पेपर तैयार हो रहा है…')+'</small></div>');
  Promise.all(picks.map(function(c){return loadChapter300(c.cls,c.subject,c.id).catch(function(){return null});})).then(function(banks){
    var bySub={physics:[],chemistry:[],maths:[]}, keys={};
    banks.forEach(function(b,i){
      if(!b||!b.questions)return;
      var sub=picks[i].subject;
      bySub[sub]=bySub[sub].concat(b.questions);
      Object.assign(keys,b.answerKeys||{});
    });
    var q30=[].concat(
      seededSlice(bySub.physics,seed+1,10),
      seededSlice(bySub.chemistry,seed+2,10),
      seededSlice(bySub.maths,seed+3,10)
    );
    if(q30.length<30){
      startUniversal('pyq-'+exam,title,title);
      return;
    }
    window.VenuJEEChapterMockBanks=window.VenuJEEChapterMockBanks||{};
    window.VenuJEEChapterMockBanks.answerKeys=Object.assign(window.VenuJEEChapterMockBanks.answerKeys||{},keys);
    activeChapter='pyq-'+exam+'-'+year+'-p'+paperNum;
    var pyqMins=(exam==='advanced'?80:60);activeTest={questions:q30,answerKeys:keys,answers:{},marked:{},visited:{0:true},submitted:false,startedAt:Date.now(),deadline:Date.now()+pyqMins*60*1000,durationSec:pyqMins*60,customTitle:title};
    currentQuestion=0;renderTest();
  }).catch(function(){startUniversal('pyq-'+exam,title,title);});
}

function pyq(){
  shell('<h1>PYQs</h1><p class="sub">'+tx('Choose the examination (2020–2026 Previous Year Papers).','परीक्षा चुनें (2020–2026 पिछले वर्षों के प्रश्नपत्र)।')+'</p><div class="mock-grid">'
    +card('#pyq-main','JEE Main PYQs',tx('Papers 2020–2026 · 30 Questions · 60 Min','पेपर 2020–2026 · 30 प्रश्न · 60 मिनट'))
    +card('#pyq-advanced','JEE Advanced PYQs',tx('Papers 2020–2026 · 30 Questions · 80 Min','पेपर 2020–2026 · 30 प्रश्न · 80 मिनट'))
    +'</div>');
}

function pyqPaperList(exam){
  var examLabel=exam==='advanced'?'JEE Advanced PYQs':'JEE Main PYQs';
  var years=['2026','2025','2024','2023','2022','2021','2020'];
  var papersPerYear=exam==='advanced'?6:10;
  var yearBar='<div class="vj-year-bar"><span>'+tx('Filter by Year:','वर्ष चुनें:')+'</span>'
    +'<button type="button" class="btn sm'+(selectedPyqYear==='all'?' pri':'')+'" data-pyq-yr="all">'+tx('All (2020–2026)','सभी (2020–2026)')+'</button>'
    +years.map(function(y){return '<button type="button" class="btn sm'+(selectedPyqYear===y?' pri':'')+'" data-pyq-yr="'+y+'">'+y+'</button>';}).join('')
    +'</div>';
  var showYears=selectedPyqYear==='all'?['2026','2025','2024']:[selectedPyqYear];
  var cards='';
  showYears.forEach(function(y){
    for(var p=1;p<=papersPerYear;p++){
      cards+=card('#pyq-inst-'+exam+'-'+y+'-'+p,tx('Paper ','पेपर ')+p+' ('+y+')',tx('30 Questions · '+(exam==='advanced'?80:60)+' Minutes · Open Paper →','30 प्रश्न · '+(exam==='advanced'?80:60)+' मिनट · पेपर खोलें →'));
    }
  });
  shell('<p class="crumb"><a href="#pyq">‹ '+tx('Back to PYQs','PYQs पर वापस')+'</a></p>'
    +'<h1>'+examLabel+' — '+tx('Previous Year Papers','पिछले वर्षों के प्रश्नपत्र')+'</h1>'
    +yearBar+'<div class="mock-grid">'+cards+'</div>');
  document.querySelectorAll('[data-pyq-yr]').forEach(function(b){
    b.onclick=function(){selectedPyqYear=b.getAttribute('data-pyq-yr');pyqPaperList(exam);};
  });
}

function pyqInstructions(exam, year, paperNum){
  pendingPaper={exam:exam,year:year,paper:paperNum};
  var examLabel=exam==='advanced'?'JEE Advanced':'JEE Main';
  var title=examLabel+' '+year+' · '+tx('Paper ','पेपर ')+paperNum;
  shell('<p class="crumb"><a href="#pyq-'+exam+'">‹ '+tx('Back to Papers','पेपर्स पर वापस')+'</a></p>'
    +'<div class="vj-inst-card">'
    +'<p class="auth-kicker" style="margin:0 0 4px">VENU JEE · '+examLabel.toUpperCase()+'</p>'
    +'<h1 style="margin:0 0 6px">'+esc(title)+'</h1>'
    +'<p class="sub" style="margin:0 0 14px">'+tx('General Instructions — 30 Questions · '+(exam==='advanced'?80:60)+' Minutes','सामान्य निर्देश — 30 प्रश्न · '+(exam==='advanced'?80:60)+' मिनट')+'</p>'
    +'<div class="vj-inst-box">'
    +'<p><b>'+tx('Marking Scheme:','अंक योजना:')+'</b></p>'
    +'<ul><li>'+tx('+4 marks for each correct answer','प्रत्येक सही उत्तर के लिए +4 अंक')+'</li>'
    +'<li>'+tx('−1 mark for each incorrect answer','प्रत्येक गलत उत्तर के लिए −1 अंक')+'</li>'
    +'<li>'+tx('0 marks for unattempted questions','छोड़े गए प्रश्न के लिए 0 अंक')+'</li></ul>'
    +'<p style="margin-top:10px"><b>'+tx('Question Palette Color Guide:','प्रश्न पैलेट के रंगों का अर्थ:')+'</b></p>'
    +'<div class="vj-pal-legend" style="margin-top:6px">'
    +'<span><i class="dot is-unvisited"></i>'+tx('Not Visited','देखा नहीं')+'</span>'
    +'<span><i class="dot is-not-answered"></i>'+tx('Not Answered','उत्तर नहीं दिया')+'</span>'
    +'<span><i class="dot is-answered"></i>'+tx('Answered','उत्तर दिया')+'</span>'
    +'<span><i class="dot is-marked"></i>'+tx('Marked for Review','रिव्यू के लिए')+'</span>'
    +'</div></div>'
    +'<label style="display:flex;align-items:center;gap:8px;margin:14px 0;font-size:13.5px"><input type="checkbox" id="vj-inst-agree" checked> '+tx('I have read and understood all instructions.','मैंने सभी निर्देश ध्यानपूर्वक पढ़ लिए हैं।')+'</label>'
    +'<button type="button" class="btn pri" id="vj-begin-pyq" style="width:100%;padding:12px;font-size:15px">'+tx('Start '+(exam==='advanced'?80:60)+'-Min Test →',(exam==='advanced'?80:60)+' मिनट का टेस्ट शुरू करें →')+'</button>'
    +'</div>');
  document.getElementById('vj-begin-pyq').onclick=function(){
    var ok=document.getElementById('vj-inst-agree');
    if(ok&&!ok.checked){ok.focus();return;}
    startPyqPaper(exam,year,paperNum);
  };
}

function route(){
  var h=location.hash.slice(1),m;
  if(h==='t11-maths'){chapters(11,'maths');return}
  if(h==='t11-maths-sets-relations'){startChapter('sets');return}
  if(h==='mock'){home();return}
  if((m=/^mock(11|12)$/.exec(h))){types(+m[1]);return}
  if(h==='mock11-full'){startFullRandom(11,'');return}
  if(h==='mock12-full'){startFullRandom(12,'');return}
  if((m=/^mock(11|12)-(chapter|full)$/.exec(h))){subjects(+m[1],m[2]);return}
  if((m=/^mock-(11|12)-(chapter|full)-(physics|chemistry|maths)$/.exec(h))){if(m[2]==='chapter')chapters(+m[1],m[3]);else startFullRandom(+m[1],m[3]);return}
  if(h==='mock-maths-sets'){startChapter('sets');return}
  if(h==='mock-maths-relations'){startChapter('relations');return}
  if(h==='pyq'){pyq();return}
  if(h==='pyq-main'){pyqPaperList('main');return}
  if(h==='pyq-advanced'){pyqPaperList('advanced');return}
  if((m=/^pyq-inst-(main|advanced)-(\d{4})-(\d+)$/.exec(h))){pyqInstructions(m[1],m[2],+m[3]);return}
  if((m=/^mock-u-11-(physics|chemistry|maths)-(.+)$/.exec(h))){startChapter300(11,m[1],decodeURIComponent(m[2]),decodeURIComponent(m[2]));return}
  if((m=/^mock-u-12-(physics|chemistry|maths)-(.+)$/.exec(h))){startChapter300(12,m[1],decodeURIComponent(m[2]),decodeURIComponent(m[2]));return}
  if((m=/^mock-(11|12)-full-(physics|chemistry|maths)$/.exec(h))){startUniversal(m[1]+'-'+m[2],'Class '+m[1]+' '+m[2].toUpperCase()+' Full Test','कक्षा '+m[1]+' पूर्ण सिलेबस टेस्ट');return}
  if(h==='mock-soon'){soon();return}
}
window.addEventListener('hashchange',route);
window.addEventListener('venu:languagechange',function(){if(activeTest){if(activeTest.submitted)renderResult();else renderTest();}else route();});
route();
})();
