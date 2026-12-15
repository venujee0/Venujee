(function(){
'use strict';
var rt=window.VENU_RUNTIME;
var B=rt.B,S=rt.S,F=rt.F,R=rt.R,SP=rt.SP,SUBJ=rt.SUBJ;
var CH=rt.CH,D3=rt.D3,D3ATT=rt.D3ATT,DG=rt.DG,LS=rt.LS,diagram2D=rt.diagram2D;
var U=rt.U,reduce=rt.reduce,esc=rt.esc,t=rt.t,lang=rt.lang;

// Class and book navigation, chapter pages and Notes
/* ===== Engine: books, pages, tests ===== */
var BRAND='Venu JEE';
var brandHTML=function(){var p=BRAND.split(' '),last=p.pop();return (p.length?p.join(' ')+' ':'')+'<i>'+last+'</i>'};

var U2={
  heroP:B('Study books for Class 11 and Class 12, plus a separate Mock Test section. Read in Hindi or English.','कक्षा 11 और 12 की अध्ययन पुस्तकें और अलग Mock Test सेक्शन। हिंदी या अंग्रेज़ी में पढ़ें.'),
  openBook:B('Open book','किताब खोलो'),
  takeTest:B('Take test','टेस्ट दो'),
  contin:B('Continue from page','जारी रखो, पृष्ठ'),
  chaptersN:B('chapters','अध्याय'),
  pagesN:B('pages','पृष्ठ'),
  classWord:B('Class','कक्षा'),
  forJee:B('JEE preparation','JEE की तैयारी'),
  contents:B('Contents','अनुक्रमणिका'),
  cover:B('Cover','आवरण'),
  chapterWord:B('Chapter','अध्याय'),
  pageWord:B('Page','पृष्ठ'),
  fig:B('Fig.','चित्र'),
  exWord:B('Example','उदाहरण'),fnd:B('Foundation','आधार'),main:B('JEE Main','JEE Main'),adv:B('JEE Advanced','JEE Advanced'),
  sol:B('Solution','हल'),
  inThis:B('In this chapter','इस अध्याय में'),
  formulaPage:B('Formula sheet','सूत्र सारणी'),
  revPage:B('Notes','नोट्स'),
  notesWord:B('Notes','नोट्स'),
  chapterIndex:B('Chapter Index','अध्याय सूची'),
  prev:B('Back','पीछे'),
  nxt:B('Next','आगे'),
  start:B('Start reading','पढ़ना शुरू करो'),
  toc:B('Contents','अनुक्रमणिका'),
  testWord:B('Test','टेस्ट'),
  marking:B('Marking: +4 for a correct answer, −1 for a wrong answer, 0 if skipped.','अंकन: सही उत्तर पर +4, गलत पर −1, छोड़ने पर 0।'),
  allCh:B('All chapters','सभी अध्याय'),
  submit:B('Submit test','टेस्ट जमा करो'),
  retry:B('Try again','फिर से दो'),
  score:B('Score','अंक'),
  rightN:B('Correct','सही'),
  wrongN:B('Wrong','गलत'),
  skipN:B('Skipped','छोड़े'),
  why:B('Explanation','व्याख्या'),
  answered:B('answered','उत्तर दिए'),
  readBook:B('Open the book','किताब खोलो'),
  nextTest:B('Test','टेस्ट'),
  allSub:B('All subjects','सभी विषय'),
  showing:B('Showing','दिखा रहे हैं'),
  ofWord:B('of','में से'),
  qsWord:B('questions','प्रश्न'),
  newSetHint:B('Press Try again after submitting for a fresh set.','जमा करने के बाद “फिर से दो” दबाओ, नया सेट मिलेगा।'),
  pickBook:B('Choose a subject book','विषय की किताब चुनो'),
  homeWord:B('Home','होम'),
  booksN:B('books','किताबें'),
  fullTest:B('Full class test','पूरी कक्षा का टेस्ट'),
  playW:B('▶ Play','▶ चलाओ'),
  pauseW:B('❚❚ Pause','❚❚ रोको'),
  resetW:B('↺ Reset view','↺ दृश्य रीसेट'),
  dragHint:B('Drag to rotate · pinch to zoom','उँगली से घुमाओ · दो उँगलियों से ज़ूम'),
  soon:B('Coming soon','जल्द आ रहा है'),
  noQ:B('No questions yet for this choice.','इस चयन के लिए अभी प्रश्न नहीं हैं।')
};
for(var uk in U2){U[uk]=U2[uk]}

var CLS={
  11:{cov:'cov11',num:'11',name:B('Class 11','कक्षा 11'),sub:B('Physics · Chemistry · Maths','भौतिकी · रसायन · गणित')},
  12:{cov:'cov12',num:'12',name:B('Class 12','कक्षा 12'),sub:B('Physics · Chemistry · Maths','भौतिकी · रसायन · गणित')}
};
var MOTIF={
  11:'<svg viewBox="0 0 120 120" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M6,112 Q50,-12 94,112"/><path d="M6,112 Q60,28 114,112"/><path d="M6,112 Q38,62 70,112"/><circle cx="50" cy="31" r="3" fill="currentColor"/></svg>',
  12:'<svg viewBox="0 0 120 120" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="60" cy="60" r="14"/><circle cx="60" cy="60" r="28"/><circle cx="60" cy="60" r="42"/><circle cx="60" cy="60" r="56"/><path d="M60,4 V116 M4,60 H116 M20,20 L100,100 M100,20 L20,100"/></svg>'
};


/* ---------- state ---------- */
var app=document.getElementById('app');
var pager=document.getElementById('pager');
var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var cur={book:false,prev:'',next:''};
var activeMockTest=null,activeMockAnswers={},activeMockSubmitted=false,activeMockPersisted=false,activeMockAttemptId='',activeMockStartedAt=0,activeMockFinishedAt=0;
function getClassTestCtx(){
  var u=window.VENU_AUTH&&window.VENU_AUTH.currentUser;
  if(u&&(u.id||u.uid))return {uid:String(u.id||u.uid),isGuest:!!u.isAnonymous};
  return {uid:'guest',isGuest:true};
}
function classTestKey(){return 'venu.activeClassTest.'+getClassTestCtx().uid;}
function saveClassTestState(){
  if(!activeMockTest)return;
  var ctx=getClassTestCtx();
  LS.set(classTestKey(),JSON.stringify({
    uid:ctx.uid,isGuest:ctx.isGuest,attemptId:activeMockAttemptId,
    questions:activeMockTest,answers:activeMockAnswers,submitted:!!activeMockSubmitted,
    persisted:!!activeMockPersisted,startedAt:activeMockStartedAt,finishedAt:activeMockFinishedAt
  }));
}
function loadClassTestState(){
  var ctx=getClassTestCtx(),raw=LS.get(classTestKey());
  if(!raw)return false;
  try{
    var d=JSON.parse(raw);
    if(!d||d.uid!==ctx.uid||!Array.isArray(d.questions)||!d.questions.length)return false;
    activeMockTest=d.questions;
    activeMockAnswers=d.answers||{};
    activeMockSubmitted=!!d.submitted;
    activeMockPersisted=!!d.persisted;
    activeMockAttemptId=d.attemptId||'';
    activeMockStartedAt=d.startedAt||Date.now();
    activeMockFinishedAt=d.finishedAt||0;
    return true;
  }catch(e){return false;}
}
function clearClassTestState(){LS.set(classTestKey(),'');}

function t(o){if(o==null){console.warn('Venu JEE: missing bilingual text value');return '';}if(typeof o==='string')return o;return o[lang]||o.en||o.hi||''}
function ot(o){return (typeof o==='string')?o:o[lang]}
function getDone(){try{var a=JSON.parse(LS.get('venu.done')||'[]');return Array.isArray(a)?a:[]}catch(e){return []}}
function isDone(id){return getDone().indexOf(id)>-1}
function toggleDone(id){var a=getDone(),i=a.indexOf(id);if(i>-1){a.splice(i,1)}else{a.push(id)}LS.set('venu.done',JSON.stringify(a));return i===-1}

/* Class 11 topic data and diagram registration live in src/classes/class-11/content-extensions.js. */


var CHBY={};CH.forEach(function(c){CHBY[c.id]=c});


/* ---------- NCERT 2023 chapter plan (Class 11) ---------- */
var PLAN11={physics:[],chemistry:[],maths:[["sets","Sets","समुच्चय"],["relations-functions","Relations and Functions","संबंध एवं फलन"],["trigonometric-functions","Trigonometric Functions","त्रिकोणमितीय फलन"],["complex-numbers","Complex Numbers and Quadratic Equations","सम्मिश्र संख्याएँ एवं द्विघातीय समीकरण"],["linear-inequalities","Linear Inequalities","रैखिक असमिकाएँ"]].map(function(p){return [p[0],B(p[1],p[2])];})};
var PLAN12={physics:[
  ['electric-charges-and-fields',B('Electric Charges and Fields','विद्युत आवेश तथा क्षेत्र')],
  ['electrostatic-potential-and-capacitance',B('Electrostatic Potential and Capacitance','वैद्युत विभव तथा धारिता')],
  ['current-electricity',B('Current Electricity','विद्युत धारा')],
  ['moving-charges-and-magnetism',B('Moving Charges and Magnetism','गतिमान आवेश तथा चुंबकत्व')],
  ['magnetism-and-matter',B('Magnetism and Matter','चुंबकत्व तथा पदार्थ')],
  ['electromagnetic-induction',B('Electromagnetic Induction','विद्युतचुंबकीय प्रेरण')],
  ['alternating-current',B('Alternating Current','प्रत्यावर्ती धारा')],
  ['electromagnetic-waves',B('Electromagnetic Waves','विद्युतचुंबकीय तरंगें')],
  ['ray-optics-and-optical-instruments',B('Ray Optics and Optical Instruments','किरण प्रकाशिकी तथा प्रकाशीय यंत्र')],
  ['wave-optics',B('Wave Optics','तरंग प्रकाशिकी')],
  ['dual-nature-of-radiation-and-matter',B('Dual Nature of Radiation and Matter','विकिरण तथा पदार्थ की द्वैत प्रकृति')],
  ['atoms',B('Atoms','परमाणु')],
  ['nuclei',B('Nuclei','नाभिक')],
  ['semiconductor-electronics',B('Semiconductor Electronics: Materials, Devices and Simple Circuits','अर्धचालक इलेक्ट्रॉनिकी: पदार्थ, युक्तियाँ तथा सरल परिपथ')]
],chemistry:[
  ['solutions',B('Solutions','विलयन')],
  ['electrochemistry',B('Electrochemistry','वैद्युत रसायन')],
  ['chemical-kinetics',B('Chemical Kinetics','रासायनिक बलगतिकी')],
  ['d-and-f-block-elements',B('The d- and f-Block Elements','d- एवं f-ब्लॉक के तत्व')],
  ['coordination-compounds',B('Coordination Compounds','उपसहसंयोजन यौगिक')],
  ['haloalkanes-and-haloarenes',B('Haloalkanes and Haloarenes','हैलोऐल्केन तथा हैलोएरीन')],
  ['alcohols-phenols-and-ethers',B('Alcohols, Phenols and Ethers','ऐल्कोहॉल, फीनॉल तथा ईथर')],
  ['aldehydes-ketones-and-carboxylic-acids',B('Aldehydes, Ketones and Carboxylic Acids','ऐल्डिहाइड, कीटोन तथा कार्बोक्सिलिक अम्ल')],
  ['amines',B('Amines','ऐमीन')],
  ['biomolecules',B('Biomolecules','जैव-अणु')]
],maths:[
  ['relations-and-functions',B('Relations and Functions','संबंध एवं फलन')],
  ['inverse-trigonometric-functions',B('Inverse Trigonometric Functions','प्रतिलोम त्रिकोणमितीय फलन')],
  ['matrices',B('Matrices','आव्यूह')],
  ['determinants',B('Determinants','सारणिक')],
  ['continuity-and-differentiability',B('Continuity and Differentiability','सांतत्य तथा अवकलनीयता')],
  ['applications-of-derivatives',B('Applications of Derivatives','अवकलज के अनुप्रयोग')],
  ['integrals',B('Integrals','समाकलन')],
  ['applications-of-integrals',B('Applications of Integrals','समाकलनों के अनुप्रयोग')],
  ['differential-equations',B('Differential Equations','अवकल समीकरण')],
  ['vector-algebra',B('Vector Algebra','सदिश बीजगणित')],
  ['three-dimensional-geometry',B('Three-Dimensional Geometry','त्रिविमीय ज्यामिति')],
  ['linear-programming',B('Linear Programming','रैखिक प्रोग्रामन')],
  ['probability-class-12',B('Probability','प्रायिकता')]
]};

/* ---------- book model ---------- */
var SUBS=['physics','chemistry','maths'];
var model=window.VENU_BOOK_MODEL({CH:CH,D3ATT:D3ATT,PLAN11:PLAN11,PLAN12:PLAN12,B:B,SUBS:SUBS});
var BOOKS=model.BOOKS,classChapters=model.classChapters,book=model.book,pHref=model.pHref,numHref=model.numHref;





var page=window.VENU_PAGE_RENDERER({CLS:CLS,SUBJ:SUBJ,U:U,MOTIF:MOTIF,BRAND:BRAND,lang:lang,t:t,esc:esc,diagram2D:diagram2D,DG:DG,isDone:isDone,numHref:numHref});
var coverHTML=page.coverHTML,segHTML=page.segHTML,tlRow=page.tlRow,openerBody=page.openerBody,conceptBody=page.conceptBody,formulasBody=page.formulasBody,examplesBody=page.examplesBody,revisionBody=page.revisionBody,soonRow=page.soonRow,tocBody=page.tocBody,pageHTML=page.pageHTML;
window.addEventListener('venu:languagechange',function(){lang=rt.lang;page.setLanguage(lang)});

/* ---------- pieces ---------- */

function esc(s){return String(s).replace(/[&<>"]/g,function(m){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]})}



/* ---------- page bodies ---------- */










/* ---------- views ---------- */



function setPager(bk,idx){
  var last=bk.pages.length-1, pp=bk.pages[idx];
  var chapterEnd=pp.t==='notes';
  var prev=idx>0?pHref(bk,idx-1):'', next=chapterEnd?'#'+bk.base+'-toc':(idx<last?pHref(bk,idx+1):'#'+bk.base+'-toc');
  var a=document.getElementById('pg-prev'), m=document.getElementById('pg-mid'), n=document.getElementById('pg-next');
  a.textContent='‹ '+t(U.prev); a.setAttribute('href',prev||'#c'+bk.cls); a.setAttribute('aria-disabled',String(!prev));
  n.textContent=(chapterEnd?t(U.chapterIndex):t(U.nxt))+' ›'; n.setAttribute('href',next);
  var label=idx===0?t(U.cover):idx===1?t(U.contents):t(U.pageWord)+' '+pp.num+' / '+bk.total;
  var sub=idx>=2?t(bk.info[pp.ci].c.title):t(SUBJ[bk.sub])+' · '+t(CLS[bk.cls].name);
  m.innerHTML='<span class="pl">'+label+'</span><small>'+sub+'</small>';
  m.setAttribute('href','#'+bk.base+'-toc');
  pager.hidden=false;
  cur={book:true,prev:prev,next:next};
}

function bookView(cls,sub,which,numStr,anim){
  var bk=book(cls,sub), idx=0;
  if(which==='toc'){idx=1}else if(numStr){var nn=+numStr;if(nn>=1&&nn<=bk.total){idx=nn+1}}
  document.body.removeAttribute('data-subject');
  app.innerHTML='<div class="in page"><div class="pagehome"><a href="#home">⌂ '+t(U.homeWord)+'</a></div>'+pageHTML(bk,idx)+'</div>';
  if(window.mount3d)window.mount3d(app);
  setPager(bk,idx);
  if(idx>=2){LS.set('venu.last.'+bk.base,bk.base+'-p'+bk.pages[idx].num)}
  if(anim&&!reduce){var pp=app.querySelector('.paper');if(pp){pp.classList.add('turn')}}
}

function testView(cls,psub,chapter){
  pager.hidden=true;
  var hi=rt.lang==='hi',word=function(en,h){return hi?h:en;};
  if(cls===11&&psub==='maths'&&!chapter){
    app.innerHTML='<div class="in test"><h1>'+word('Class 11 · Mathematics','कक्षा 11 · गणित')+'</h1><p class="sub">'+word('Choose a chapter test.','अध्याय का टेस्ट चुनें।')+'</p><div class="mock-grid"><a class="mock-choice" href="#t11-maths-sets-relations"><b>Sets &amp; Relations</b><small>'+word('20-question bilingual mock test','20 प्रश्नों का द्विभाषी मॉक टेस्ट')+'</small></a></div></div>';return;
  }
  if(cls===11&&psub==='maths'&&chapter==='sets-relations'){
    var bank=window.VenuJEEQuestionBank||{},keys=window.VenuJEEAnswerKeys||{};
    if(!activeMockTest&&!loadClassTestState()){try{activeMockTest=window.VenuJEEMockTestGenerator.generateTest(bank,keys);activeMockAnswers={};activeMockSubmitted=false;activeMockPersisted=false;activeMockStartedAt=Date.now();activeMockFinishedAt=0;activeMockAttemptId='att_cls_sets_relations_'+activeMockStartedAt+'_'+Math.random().toString(36).slice(2,7);saveClassTestState();}catch(err){app.innerHTML='<div class="in test"><h1>Sets &amp; Relations</h1><div class="mock-instructions"><b>'+word('Test bank is not ready yet.','टेस्ट बैंक अभी तैयार नहीं है।')+'</b><p>'+esc(err.message)+'</p></div></div>';return;}}
    var lang=hi?'hi':'en',html='<div class="in test"><p class="crumb"><a href="#t11-maths">‹ '+word('Mathematics chapters','गणित के अध्याय')+'</a></p><h1>Sets &amp; Relations</h1><p class="sub">'+word('20 questions · Randomly selected from all available difficulty pools · No repeated question','20 प्रश्न · उपलब्ध सभी कठिनाई स्तरों से यादृच्छिक चयन · कोई प्रश्न दोहराया नहीं जाएगा')+'</p>';
    if(activeMockSubmitted){var score=0;activeMockTest.forEach(function(q){if(activeMockAnswers[q.id]===keys[q.id].correctOption)score++;});html+='<div class="mock-instructions"><b>'+word('Your score: ','तुम्हारा स्कोर: ')+score+' / 20</b><p>'+word('Correct answers are shown with explanations below.','नीचे सही उत्तर और उनकी व्याख्याएँ दी गई हैं।')+'</p></div>';}
    activeMockTest.forEach(function(q,i){var k=keys[q.id],selected=activeMockAnswers[q.id],correct=selected===k.correctOption;html+='<section class="vj-question-card" aria-labelledby="vj-'+q.id+'"><div class="vj-question-head"><b>'+word('Question','प्रश्न')+' '+(i+1)+'</b><span>'+word(q.difficulty==='Moderate'?'Moderate':q.difficulty==='Hard'?'Hard':q.difficulty==='Very Hard'?'Very Hard':q.difficulty==='Extreme'?'Extreme':q.difficulty==='easy'?'Easy':q.difficulty==='medium'?'Medium':'Hard',q.difficulty==='Moderate'?'मध्यम':q.difficulty==='Hard'?'कठिन':q.difficulty==='Very Hard'?'अति कठिन':q.difficulty==='Extreme'?'चरम':q.difficulty==='easy'?'आसान':q.difficulty==='medium'?'मध्यम':'कठिन')+'</span></div><h2 id="vj-'+q.id+'">'+esc(q.question[lang])+'</h2><div class="vj-options">';q.options.forEach(function(o,j){html+='<label class="vj-option"><input type="radio" name="'+esc(q.id)+'" value="'+j+'" data-vj-answer'+(selected===j?' checked':'')+(activeMockSubmitted?' disabled':'')+'><span><b>('+String.fromCharCode(65+j)+')</b> '+esc(o[lang])+'</span></label>';});html+='</div>';if(activeMockSubmitted){html+='<div class="vj-explanation '+(correct?'is-correct':'is-wrong')+'"><b>'+word(correct?'Correct':'Correct answer','सही उत्तर')+': ('+String.fromCharCode(65+k.correctOption)+')</b><p>'+esc(k.explanation[lang])+'</p></div>';}html+='</section>';});
    if(!activeMockSubmitted)html+='<button class="btn pri" type="button" data-vj-submit>'+word('Submit test','टेस्ट जमा करें')+'</button>';else html+='<button class="btn pri" type="button" data-vj-restart>'+word('Start a fresh test','नया टेस्ट शुरू करें')+'</button>';html+='</div>';app.innerHTML=html;return;
  }
  app.innerHTML='<div class="in test"><h1>'+t(U.testWord)+' · '+t(CLS[cls].name)+'</h1><div class="mock-instructions"><b>'+t(U.soon)+'</b><p>'+t(U.noQ)+'</p></div></div>';
}

/* ---------- routing ---------- */
function route(anim,top){
  if(window.VENU_AUTH_LOCKED||window.VENU_AUTH_SCREEN){pager.hidden=true;cur={book:false,prev:'',next:''};return;}
  var h=location.hash.slice(1), m;
  if(/^(mock|mock-|mock11|mock12|pyq|instructions)/.test(h)){pager.hidden=true;cur={book:false,prev:'',next:''};return;}
  if((m=/^b(11|12)-(physics|chemistry|maths)(?:-(toc|p(\d+)))?$/.exec(h))){
    bookView(+m[1],m[2],m[3]==='toc'?'toc':'',m[4],anim);
    }else if((m=/^t11-maths-(sets-relations)$/.exec(h))){
    testView(11,'maths',m[1]);
    }else if((m=/^t(11|12)(?:-(physics|chemistry|maths))?$/.exec(h))){
    testView(+m[1],m[2]||'');
  }else if((m=/^c(11|12)(?:-.*)?$/.exec(h))){
    window.VENU_CLASS_VIEW(+m[1],{app:app,pager:pager,cur:cur,SUBS:SUBS,book:book,LS:LS,t:t,U:U,coverHTML:coverHTML,brandHTML:brandHTML,CLS:CLS});
  }else{
    pager.hidden=true; cur={book:false,prev:'',next:''};
    window.VENU_HOME_VIEW({app:app,t:t,U:U,coverHTML:coverHTML,brandHTML:brandHTML});
  }
  if(top){window.scrollTo(0,0)}
}
function syncSeg(){
  var hb=document.getElementById('homebtn');
  if(hb){var hh=location.hash.slice(1);hb.textContent='\u2302 '+t(U.homeWord);hb.hidden=(hh===''||hh==='home')}
  var bs=document.querySelectorAll('[data-lang]');
  for(var i=0;i<bs.length;i++){bs[i].setAttribute('aria-pressed',String(bs[i].getAttribute('data-lang')===lang))}
  document.documentElement.lang=lang;
}
function go(href){
  if(!href)return;
  var target=href.charAt(0)==='#'?href.slice(1):href;
  if(!target)return;
  if(location.hash.slice(1)===target){route(true,true);syncSeg();return}
  location.hash=target;
}

window.addEventListener('venu:languagechange',function(){
  if(window.VENU_AUTH_SCREEN){syncSeg();return;}
  var h=location.hash.slice(1);
  if(/^(mock|mock-|mock11|mock12|pyq|instructions)/.test(h)){syncSeg();return}
  var y=window.scrollY;route(false,false);syncSeg();window.scrollTo(0,y);
});
app.addEventListener('change',function(e){var a=e.target&&e.target.closest?e.target.closest('[data-vj-answer]'):null;if(a&&!activeMockSubmitted){activeMockAnswers[a.name]=Number(a.value);saveClassTestState();}});
app.addEventListener('click',function(e){
  var elementButton=e.target&&e.target.closest?e.target.closest('[data-pt-element]'):null;
  if(elementButton){
    var atomicNumber=Number(elementButton.getAttribute('data-pt-element'));
    var element=(window.VENU_PERIODIC_TABLE_DATA||[]).find(function(x){return x.number===atomicNumber;});
    var panel=app.querySelector('[data-pt-detail]');
    if(element&&panel){
      var missing=lang==='hi'?'उपलब्ध नहीं':'Not available';
      var val=function(x){return x===null||x===undefined||x===''?missing:String(x);};
      var label=function(en,hi){return lang==='hi'?hi:en;};
      var blockName=element.block||missing, family=element.category||missing;
      var phase=element.phase||missing;
      var shells=Array.isArray(element.shells)?element.shells.join(' · '):missing;
      var densityText=element.density===null||element.density===undefined?missing:String(element.density)+(element.densityUnit?' '+element.densityUnit:'');
      var radiusText=element.atomicRadiusPm===null||element.atomicRadiusPm===undefined?missing:String(element.atomicRadiusPm)+' pm'+(element.atomicRadiusMethod?' ('+element.atomicRadiusMethod+')':'');
      var properties=[
        [label('Atomic number','परमाणु क्रमांक'),element.number],
        [label('Atomic mass (u)','परमाणु द्रव्यमान (u)'),element.atomicMass],
        [label('Group','समूह'),element.group],
        [label('Period','आवर्त'),element.period],
        [label('Block','ब्लॉक'),blockName],
        [label('Element family','तत्व परिवार'),family],
        [label('State at room temperature','कमरे के ताप पर अवस्था'),phase],
        [label('Electron configuration','इलेक्ट्रॉनिक विन्यास'),element.configuration],
        [label('Configuration status','विन्यास की स्थिति'),element.configurationConfirmed?label('Confirmed','पुष्ट'):label('Not confirmed','पुष्टि नहीं हुई')],
        [label('Shell-wise electrons','कोशवार इलेक्ट्रॉन'),shells],
        [label('Pauling electronegativity','पॉलिंग विद्युतऋणात्मकता'),element.electronegativity],
        [label('First ionisation energy (kJ/mol)','प्रथम आयनीकरण ऊर्जा (kJ/mol)'),element.firstIonizationEnergy],
        [label('Atomic radius','परमाणु त्रिज्या'),radiusText],
        [label('Electron detachment energy from anion (kJ/mol)','ऋणायन से इलेक्ट्रॉन पृथक्करण ऊर्जा (kJ/mol)'),element.electronDetachmentEnergy],
        [label('Melting point (K)','गलनांक (K)'),element.meltingPointK],
        [label('Boiling point (K)','क्वथनांक (K)'),element.boilingPointK],
        [label('Density','घनत्व'),densityText],
        [label('Density (g/cm³)','घनत्व (g/cm³)'),element.densityGcm3],
        [label('Molar heat capacity (J mol⁻¹ K⁻¹)','मोलर ऊष्मा धारिता (J mol⁻¹ K⁻¹)'),element.molarHeat],
        [label('Appearance','दिखावट'),element.appearance],
        [label('Discovered by','खोजकर्ता'),element.discoveredBy]
      ];
      panel.innerHTML='<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap"><b style="font-size:22px">'+esc(element.symbol)+'</b><strong>'+esc(element.name)+'</strong><span style="color:#64748b">Z = '+element.number+'</span></div><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:7px;margin-top:10px">'+properties.map(function(p){return '<div style="padding:7px;border:1px solid #e2e8f0;border-radius:7px"><small style="display:block;color:#64748b">'+esc(p[0])+'</small><b style="overflow-wrap:anywhere">'+esc(val(p[1]))+'</b></div>';}).join('')+'</div>'+(element.predicted?'<p style="margin:9px 0 0;color:#92400e;font-size:12px">'+label('Many properties of superheavy elements are theoretical predictions.','अति-भारी तत्वों के कई गुण सैद्धांतिक अनुमान हैं।')+'</p>':'');
      app.querySelectorAll('[data-pt-element]').forEach(function(button){button.setAttribute('aria-pressed',String(button===elementButton));button.style.outline=button===elementButton?'3px solid #0f172a':'none';});
    }
    return;
  }
  var submit=e.target&&e.target.closest?e.target.closest('[data-vj-submit]'):null;
  if(submit&&activeMockTest&&!activeMockSubmitted){
    activeMockSubmitted=true;
    activeMockFinishedAt=Date.now();
    if(!activeMockPersisted){
      activeMockPersisted=true;
      var keys=window.VenuJEEAnswerKeys||{};
      var correct=0,wrong=0,blank=0;
      activeMockTest.forEach(function(q){
        var k=keys[q.id],a=activeMockAnswers[q.id];
        if(a===undefined)blank++;
        else if(k&&a===k.correctOption)correct++;
        else wrong++;
      });
      var score=correct*4-wrong,totalMarks=activeMockTest.length*4,attempted=correct+wrong;
      var accuracy=attempted?Math.round(correct/attempted*100):0;
      var elapsedSec=activeMockStartedAt?Math.max(0,Math.floor((activeMockFinishedAt-activeMockStartedAt)/1000)):0;
      var ctx=getClassTestCtx();
      var payload={
        attemptId:activeMockAttemptId||('att_cls_'+Date.now()),
        uid:ctx.uid,isGuest:ctx.isGuest,kind:'classTest',chapterId:'sets-relations',
        routeHash:'t11-maths-sets-relations',title:'Sets & Relations',submitted:true,
        startedAt:activeMockStartedAt||activeMockFinishedAt,finishedAt:activeMockFinishedAt,
        elapsedSec:elapsedSec,score:score,totalMarks:totalMarks,correct:correct,wrong:wrong,
        blank:blank,attempted:attempted,accuracy:accuracy,totalQuestions:activeMockTest.length,
        answers:Object.assign({},activeMockAnswers),
        questionIds:activeMockTest.map(function(q){return q.id;})
      };
      saveClassTestState();
      if(window.VENU_DATA&&typeof window.VENU_DATA.recordAttempt==='function'){
        Promise.resolve(window.VENU_DATA.recordAttempt('classTest',payload)).catch(function(){});
      }
    }else{
      saveClassTestState();
    }
    route(false,false);
    return;
  }
  var restart=e.target&&e.target.closest?e.target.closest('[data-vj-restart]'):null;
  if(restart){clearClassTestState();activeMockTest=null;activeMockAnswers={};activeMockSubmitted=false;activeMockPersisted=false;activeMockAttemptId='';activeMockStartedAt=0;activeMockFinishedAt=0;testView(11,'maths','sets-relations');return;}
  var d=e.target.closest('[data-done]');
  if(d){var on=toggleDone(d.getAttribute('data-done'));d.setAttribute('aria-pressed',String(on));d.textContent=on?t(U.marked):t(U.mark);}
});
var tx=0,ty=0,tok=false;
app.addEventListener('touchstart',function(e){
  if(!e.touches||!e.touches.length)return;
  var target=e.target,p0=e.touches[0];tx=p0.clientX;ty=p0.clientY;
  tok=!!(target&&target.closest)&&!target.closest('a,button,input,textarea,select,.fx,.eq,.mx,.dt,.d3,.fig2,.diagram2d');
},{passive:true});
app.addEventListener('touchend',function(e){
  if(!tok||!cur.book||!e.changedTouches||!e.changedTouches.length){tok=false;return}
  var p1=e.changedTouches[0],dx=p1.clientX-tx,dy=p1.clientY-ty;
  tok=false;
  if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.25){go(dx<0?cur.next:cur.prev)}
},{passive:true});
app.addEventListener('touchcancel',function(){tok=false},{passive:true});
pager.addEventListener('click',function(e){
  var target=e.target&&e.target.closest?e.target.closest('#pg-prev,#pg-next,#pg-mid'):null;
  if(!target)return;
  var href=target.getAttribute('href');
  if(!href||href==='#')return;
  e.preventDefault();
  go(href);
});
document.addEventListener('keydown',function(e){
  if(!cur.book)return;
  var tg=e.target&&e.target.tagName;
  if(tg==='INPUT'||tg==='TEXTAREA')return;
  if(e.key==='ArrowRight'){go(cur.next)}
  if(e.key==='ArrowLeft'){go(cur.prev)}
});
window.addEventListener('hashchange',function(){if(window.VENU_AUTH_LOCKED){syncSeg();return;}window.VENU_AUTH_SCREEN='';route(true,true);syncSeg()});

syncSeg();
route(false,false);

// Expose the existing chapter/test data to the separate Mock Test navigation layer.
window.VENU_TESTS={11:[],12:[]};
window.VENU_CHBY=CHBY;
window.VENU_CHAPTERS=classChapters(11).concat(classChapters(12)).map(function(c){return {id:c.id,cls:c.cls,subject:c.subject,title:c.title,pending:true};});

})();
