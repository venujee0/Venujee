(function(w){'use strict';w.VENU_PAGE_RENDERER=function(ctx){
var CLS=ctx.CLS,SUBJ=ctx.SUBJ,U=ctx.U,MOTIF=ctx.MOTIF,BRAND=ctx.BRAND,lang=ctx.lang,t=ctx.t,esc=ctx.esc,diagram2D=ctx.diagram2D,DG=ctx.DG,isDone=ctx.isDone,numHref=ctx.numHref;
function formatMathHTML(value){
 var source=String(value==null?'':value);
 if(lang==='hi'){
  source=source.replace(/\bO\s*\/\s*H\b/gi,'लंब/कर्ण').replace(/\bA\s*\/\s*H\b/gi,'आधार/कर्ण').replace(/\bO\s*\/\s*A\b/gi,'लंब/आधार');
  source=source.replace(/\bOpposite\b/gi,'लंब').replace(/\bAdjacent\b/gi,'आधार').replace(/\bHypotenuse\b/gi,'कर्ण');
 }
 /* Format only HTML text nodes: tags, attributes, links and existing markup stay intact. */
 return source.split(/(<\/?[A-Za-z][A-Za-z0-9-]*(?:\s[^<>]*)?\/?>)/g).map(function(part,index){
  if(index%2===1)return part;
  var s=part;
  s=s.replace(/(लंब|आधार)\s*\/\s*(कर्ण|आधार)/g,function(_,n,d){
   return '<span class="fr" role="math" aria-label="'+n+' over '+d+'"><span>'+n+'</span><span>'+d+'</span></span>';
  });
  s=s.replace(/\\frac\s*\{([^{}]+)\}\s*\{([^{}]+)\}/g,function(_,n,d){
   return '<span class="fr" role="math" aria-label="'+n+' over '+d+'"><span>'+n+'</span><span>'+d+'</span></span>';
  });
  s=s.replace(/(\([^()]+\)|[A-Za-z0-9π√][A-Za-z0-9_π√²³⁻₀₁₂₃₄₅₆₇₈₉]*)\s*\/\s*(\([^()]+\)|[A-Za-z0-9π√][A-Za-z0-9_π√²³⁻₀₁₂₃₄₅₆₇₈₉]*)(?!\s*\()/g,function(_,n,d){
   /* Keep standard physical units inline rather than stacking them as fractions. */
   if(/^(and|or|either|neither|etc)$/i.test(n) || /^(and|or|either|neither|etc)$/i.test(d))return n+'/'+d;
   if(/^(km|cm|mm|m|kg|g|mg|N|J|W|Pa|Hz|A|V|s|min|h|mol|rad|L|mL|dL|dm3|cm3|m3|M)$/i.test(n) && /^(s|min|h|kg|mol|K|L|mL|dL|dm3|cm3|m3)$/i.test(d))return n+'/'+d;
   return '<span class="fr" role="math" aria-label="'+n+' over '+d+'"><span>'+n+'</span><span>'+d+'</span></span>';
  });
  s=s.replace(/\b([A-Za-z][⃗→])_\{?([A-Za-z0-9]+)\}?/g,'$1<sub>$2</sub>');
  s=s.replace(/\b([A-Za-z])_\{([A-Za-z0-9]+)\}/g,'$1<sub>$2</sub>');
  s=s.replace(/\b([A-Za-z])_([A-Za-z0-9]+)\b/g,'$1<sub>$2</sub>');
  s=s.replace(/\b([A-Za-z0-9])\^\{([^{}]+)\}/g,'$1<sup>$2</sup>');
  s=s.replace(/\b([A-Za-z0-9])\^([0-9]+|[−-][0-9]+)\b/g,'$1<sup>$2</sup>');
  return s;
 }).join('');
}

function coverHTML(cls,lg,href,sub){
  var k=CLS[cls];
  var mid=sub
    ?'<div class="cv-mid"><div class="cv-word">'+t(k.name)+'</div><div class="cv-num sm">'+t(SUBJ[sub])+'</div><div class="cv-rule"></div></div>'
    :'<div class="cv-mid"><div class="cv-word">'+t(U.classWord)+'</div><div class="cv-num">'+k.num+'</div><div class="cv-rule"></div><div class="cv-sub">'+t(k.sub)+'</div></div>';
  var inner=MOTIF[cls]+'<div class="cv-top"><div class="cv-brand">'+BRAND+'</div></div>'+mid
    +'<div class="cv-bot"><div class="cv-for">'+t(U.forJee)+'</div></div>';
  var cc=sub?'cvs-'+sub:k.cov;
  var lab=esc(BRAND+' '+(sub?t(SUBJ[sub])+' ':'')+t(k.name));
  if(href){return '<a class="cover '+cc+'" href="'+href+'" aria-label="'+lab+'">'+inner+'</a>'}
  return '<div class="cover '+cc+(lg?' lg':'')+'">'+inner+'</div>';
}

function segHTML(){
  return '<div class="seg" role="group" aria-label="Language"><button type="button" data-lang="en" aria-pressed="'+(lang==='en')+'">EN</button><button type="button" data-lang="hi" aria-pressed="'+(lang==='hi')+'">हिं</button></div>';
}

function tlRow(href,tn,tag,title,pg,ck,subj){
  return '<a class="tl"'+(subj?' data-subject="'+subj+'"':'')+' href="'+href+'">'+(tn?'<span class="tn">'+tn+'</span>':'')
    +'<span class="tx">'+(tag?'<span class="tg">'+tag+'</span>':'')+title+'</span>'
    +'<span class="dots"></span><span class="pg">'+pg+(ck?'<span class="ck">✓</span>':'')+'</span></a>';
}

function openerBody(bk,p){
  var rec=bk.info[p.ci], c=rec.c, alt=lang==='en'?'hi':'en', cls=bk.base;
  var tabs='';
  /* Scope the new section tabs to Class 11 Mathematics only; leave Class 12 and other subjects unchanged. */
  if(rec.c.cls===11&&rec.c.subject==='maths'){
    var firstSection=rec.c.sections[0]||null;
    var diagramSection=rec.c.sections.filter(function(s){return !!(s.dg||s.d3)})[0]||firstSection;
    var graphSection=rec.c.sections.filter(function(s){return /graph|plot|curve|function|trigonometric|parabola|ellipse|hyperbola|histogram|frequency polygon|ogive/i.test((s.h&&s.h.en)||'')})[0]||diagramSection;
    var practiceSection=rec.c.sections.filter(function(s){return /additional 10 hardest challenge|अतिरिक्त 10 कठिन चुनौती प्रश्न/i.test((s.h&&s.h.en||'')+' '+(s.h&&s.h.hi||''))})[0]||rec.c.sections.filter(function(s){return /complete 40-question practice bank|40 प्रश्नों का संपूर्ण अभ्यास-संग्रह/i.test((s.h&&s.h.en||'')+' '+(s.h&&s.h.hi||''))})[0]||rec.c.sections.filter(function(s){return /practice bank|practice exercise|अभ्यास-संग्रह|अभ्यास प्रश्न/i.test((s.h&&s.h.en||'')+' '+(s.h&&s.h.hi||''))})[0];
    var tabItems=[
      {en:'Notes',hi:'नोट्स',href:numHref(cls,rec.rev)},
      {en:'Examples',hi:'उदाहरण',href:rec.ex.length?numHref(cls,rec.ex[0]):numHref(cls,rec.fx)},
      {en:'Diagrams',hi:'आरेख',href:diagramSection?numHref(cls,rec.secs[rec.c.sections.indexOf(diagramSection)].num):numHref(cls,rec.fx)},
      {en:'Graphs',hi:'ग्राफ',href:graphSection?numHref(cls,rec.secs[rec.c.sections.indexOf(graphSection)].num):numHref(cls,rec.fx)},
      {en:'Practice',hi:'अभ्यास',href:practiceSection?numHref(cls,rec.secs[rec.c.sections.indexOf(practiceSection)].num):numHref(cls,rec.fx)}
    ];
    tabs='<nav class="chapter-tabs" aria-label="'+(lang==='hi'?'अध्याय अनुभाग':'Chapter sections')+'">'+tabItems.map(function(x){return '<a class="btn" href="'+x.href+'">'+(lang==='hi'?x.hi:x.en)+'</a>';}).join('')+'</nav>';
  }
  var rows=rec.secs.map(function(s){return tlRow(numHref(cls,s.num),'','',t(s.h),s.num)}).join('')
    +tlRow(numHref(cls,rec.fx),'','',t(U.formulaPage),rec.fx)
    +tlRow(numHref(cls,rec.ex[0]),'','',t(U.examples),rec.ex[0]+(rec.ex.length>1?'–'+rec.ex[rec.ex.length-1]:''))
    +tlRow(numHref(cls,rec.rev),'','',t(U.revPage),rec.rev);
  return '<div class="op-no">'+t(U.chapterWord)+' '+rec.no+' · '+t(SUBJ[c.subject])+'</div>'
    +'<h1 class="op-t">'+t(c.title)+'</h1><p class="op-alt">'+c.title[alt]+'</p>'
    +'<p class="lead">'+t(c.blurb)+'</p>'
    +tabs+'<h3 class="mini">'+t(U.inThis)+'</h3><div class="tl-list">'+rows+'</div>';
}

function conceptBody(bk,p){
  var c=bk.info[p.ci].c, s=c.sections[p.si], ownDiagram=!!(s.dg&&DG[s.dg]);
  var newPhysicsDiagrams=c.cls===11&&c.subject==='physics';
  var hasNew3D=!!(s.d3&&(!newPhysicsDiagrams||(window.VENU_D3&&window.VENU_D3[s.d3])));
  return '<h2 class="ph">'+t(s.h)+'</h2><div class="sec">'+formatMathHTML(t(s.body))
    +(ownDiagram?'<figure class="fig2"><figcaption><b>'+(lang==='hi'?'2D नामांकित आरेख':'2D labelled schematic')+'</b></figcaption>'+DG[s.dg](lang)+'<figcaption><b>'+t(U.fig)+' '+(p.fig2||p.fig)+'.</b> '+t(s.cap)+'</figcaption></figure>':(!newPhysicsDiagrams&&s.d3?'<figure class="fig2"><figcaption><b>'+(lang==='hi'?'2D नामांकित आरेख':'2D labelled schematic')+'</b></figcaption>'+diagram2D(s.d3,lang)+'</figure>':''))
    +(s.photo?'<figure class="realphoto"><img src="'+s.photo.url+'" alt="'+esc(t(s.photo.alt))+'" loading="lazy"><figcaption>'+t(s.photo.caption)+' · <a href="'+s.photo.source+'" target="_blank" rel="noopener">Image source / licence</a></figcaption></figure>':'')
    +(hasNew3D?'<figure class="fig3">'+window.d3HTML(s.d3)+'<figcaption><b>'+t(U.fig)+' '+(ownDiagram?(p.fig||p.fig2):p.fig)+'.</b> '+t(s.cap3||s.cap)+'</figcaption></figure>':'')
    +(!newPhysicsDiagrams&&!ownDiagram&&s.dg&&DG[s.dg]?'<figure>'+DG[s.dg](lang)+'<figcaption><b>'+t(U.fig)+' '+(p.fig2||p.fig)+'.</b> '+t(s.cap)+'</figcaption></figure>':'')
    +'</div>';
}

function formulasBody(bk,p){
  var c=bk.info[p.ci].c;
  return '<h2 class="ph">'+t(U.formulaPage)+'</h2><div class="fbox">'
    +c.formulas.map(function(f){return '<div class="frow"><div class="fl">'+formatMathHTML(t(f[0]))+'</div><div class="fx">'+formatMathHTML(f[1])+'</div></div>'}).join('')+'</div>';
}

function examplesBody(bk,p){
  return '<h2 class="ph">'+t(U.examples)+'</h2><div class="exs">'
    +p.items.map(function(it){
      return '<article class="ex"><div class="exh"><b>'+t(U.exWord)+' '+it.no+'</b><span class="pill">'+t(U[it.x.lv])+'</span></div>'
        +'<div class="exq">'+formatMathHTML(t(it.x.q))+'</div><div class="sol-l">'+t(U.sol)+'</div><div class="exa">'+formatMathHTML(t(it.x.a))+'</div></article>';
    }).join('')+'</div>';
}

function revisionBody(bk,p){
  var c=bk.info[p.ci].c;
  return '<h2 class="ph">'+t(U.notesWord)+'</h2><div class="good notes-only"><ul>'
    +c.rev[lang].map(function(x){return '<li>'+formatMathHTML(x)+'</li>'}).join('')+'</ul></div>';
}

function soonRow(no,title){return '<div class="tl soon"><span class="tn">'+no+'</span><span class="tx">'+title+'</span><span class="dots"></span><span class="pg">'+t(U.soon)+'</span></div>'}

function tocBody(bk){
  var base=bk.base, rows='';
  bk.info.forEach(function(r){
    rows+=r.pending?soonRow(r.no,t(r.c.title)):tlRow(numHref(base,r.start),r.no,'',t(r.c.title),r.start,isDone(r.c.id));
  });
  return '<h2 class="ph plain">'+t(U.contents)+'</h2>'+(rows?'<div class="tl-list">'+rows+'</div>':'<div class="mock-instructions"><b>'+t(U.soon)+'</b></div>');
}

function pageHTML(bk,idx){
  var p=bk.pages[idx], cls=bk.cls;
  var hd=BRAND+' · '+t(SUBJ[bk.sub])+' · '+t(CLS[cls].name);
  if(p.t==='cover'){
    return '<div class="cvwrap">'+coverHTML(cls,true,'',bk.sub)
      +'<div class="cvact">'+segHTML()+'</div>'
      +'<div class="cvact"><a class="btn pri" href="'+numHref(bk.base,1)+'">'+t(U.start)+'</a><a class="btn" href="#'+bk.base+'-toc">'+t(U.contents)+'</a></div></div>';
  }
  var odd, head, subj='', body;
  if(p.t==='toc'){
    odd=false; head=hd; body=tocBody(bk);
  }else{
    var c=bk.info[p.ci].c; subj=c.subject;
    odd=p.num%2===1;
    head=odd?t(c.title):hd;
    body=p.t==='opener'?openerBody(bk,p):p.t==='concept'?conceptBody(bk,p):p.t==='formulas'?formulasBody(bk,p):p.t==='examples'?examplesBody(bk,p):revisionBody(bk,p);
  }
  return '<div class="paper '+(odd?'odd':'even')+'"'+(subj?' data-subject="'+subj+'"':'')+'><div class="run"><span>'+head+'</span></div><div class="pbody">'+body+'</div><div class="pnum">'+p.label+'</div></div>';
}
return {coverHTML,segHTML,tlRow,openerBody,conceptBody,formulasBody,examplesBody,revisionBody,soonRow,tocBody,pageHTML,setLanguage:function(next){lang=next}};
};})(window);
