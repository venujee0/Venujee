(function(w){'use strict';w.VENU_PAGE_RENDERER=function(ctx){
var CLS=ctx.CLS,SUBJ=ctx.SUBJ,U=ctx.U,MOTIF=ctx.MOTIF,BRAND=ctx.BRAND,lang=ctx.lang,t=ctx.t,esc=ctx.esc,diagram2D=ctx.diagram2D,DG=ctx.DG,isDone=ctx.isDone,numHref=ctx.numHref;
function renderDG(k){var v=DG&&DG[k];return typeof v==='function'?v(lang):(v||'');}
function formatMathHTML(value){
 var source=String(value==null?'':value);
 if(lang==='hi'){
  source=source.replace(/\bO\s*\/\s*H\b/gi,'लंब/कर्ण').replace(/\bA\s*\/\s*H\b/gi,'आधार/कर्ण').replace(/\bO\s*\/\s*A\b/gi,'लंब/आधार');
  source=source.replace(/\bOpposite\b/gi,'लंब').replace(/\bAdjacent\b/gi,'आधार').replace(/\bHypotenuse\b/gi,'कर्ण');
 }
 function mkFr(n,d){return '<span class="fr"><span>'+n+'</span><span>'+d+'</span></span>';}
 /* Protect SVG, script, and style blocks so diagrams and mind-maps stay untouched. */
 var protectedBlocks=[];
 source=source.replace(/<(svg|script|style)\b[^>]*>[\s\S]*?<\/\1>/gi,function(m){
  var tok='@@VJ_BLK_'+(protectedBlocks.length)+'@@';
  protectedBlocks.push(m);
  return tok;
 });

 /* Convert ; separated formulas inside .fx into point-wise single-line items */
 source=source.replace(/<div class="fx">([\s\S]*?)<\/div>/g,function(_,inner){
  if(inner.indexOf(';')===-1)return '<div class="fx">'+inner+'</div>';
  var pts=inner.split(/\s*;\s*/).map(function(x){return x.trim();}).filter(Boolean);
  if(pts.length<=1)return '<div class="fx">'+inner+'</div>';
  return pts.map(function(p){return '<div class="fx fx-pt">• '+p+'</div>';}).join('');
 });
 /* Stack fractions that contain inline <sub>/<sup> tags like M<sub>1</sub>/M<sub>2</sub> before splitting HTML tags. */
 source=source.replace(/([A-Za-z0-9π√Δ]+<(?:sub|sup)>[^<]+<\/(?:sub|sup)>)\s*\/\s*([A-Za-z0-9π√Δ]+(?:<(?:sub|sup)>[^<]+<\/(?:sub|sup)>)?)/g,function(_,n,d){return mkFr(n,d);});

 var TEX_SYM={
  alpha:'α',beta:'β',gamma:'γ',delta:'δ',epsilon:'ϵ',varepsilon:'ε',zeta:'ζ',eta:'η',
  theta:'θ',vartheta:'ϑ',iota:'ι',kappa:'κ',lambda:'λ',mu:'μ',nu:'ν',xi:'ξ',
  pi:'π',varpi:'ϖ',rho:'ρ',varrho:'ϱ',sigma:'σ',varsigma:'ς',tau:'τ',upsilon:'υ',
  phi:'φ',varphi:'ϕ',chi:'χ',psi:'ψ',omega:'ω',
  Gamma:'Γ',Delta:'Δ',Theta:'Θ',Lambda:'Λ',Xi:'Ξ',Pi:'Π',Sigma:'Σ',Upsilon:'Υ',
  Phi:'Φ',Psi:'Ψ',Omega:'Ω',
  times:'×',cdot:'·',div:'÷',pm:'±',mp:'∓',ast:'∗',star:'⋆',circ:'°',bullet:'•',
  neq:'≠',ne:'≠',le:'≤',leq:'≤',ge:'≥',geq:'≥',approx:'≈',equiv:'≡',sim:'∼',simeq:'≃',cong:'≅',propto:'∝',
  ll:'≪',gg:'≫',lesssim:'≲',gtrsim:'≳',
  'in':'∈',notin:'∉',ni:'∋',subset:'⊂',subseteq:'⊆',supset:'⊃',supseteq:'⊇',
  cup:'∪',cap:'∩',setminus:'∖',emptyset:'∅',varnothing:'∅',forall:'∀',exists:'∃',neg:'¬',
  to:'→',rightarrow:'→',leftarrow:'←',leftrightarrow:'↔',Rightarrow:'⇒',Leftarrow:'⇐',Leftrightarrow:'⇔',
  iff:'⟺',implies:'⟹',mapsto:'↦',uparrow:'↑',downarrow:'↓',
  infty:'∞',partial:'∂',nabla:'∇',perp:'⊥',parallel:'∥',angle:'∠',triangle:'△',
  lfloor:'⌊',rfloor:'⌋',lceil:'⌈',rceil:'⌉',langle:'⟨',rangle:'⟩',
  dots:'…',ldots:'…',cdots:'⋯',vdots:'⋮',ddots:'⋱',
  sum:'∑',prod:'∏',int:'∫',iint:'∬',iiint:'∭',oint:'∮',bigcup:'⋃',bigcap:'⋂',
  AA:'Å',deg:'°',prime:'′',hbar:'ℏ',ell:'ℓ',Re:'ℜ',Im:'ℑ',aleph:'ℵ',
  lt:'&lt;',gt:'&gt;',mid:'|',odot:'⊙',oplus:'⊕',bmod:' mod ',
  quad:'\u2003',qquad:'\u2003\u2003'
 };
 var TEX_FN={
  sin:1,cos:1,tan:1,cot:1,sec:1,csc:1,arcsin:1,arccos:1,arctan:1,
  sinh:1,cosh:1,tanh:1,ln:1,log:1,exp:1,lim:1,max:1,min:1,sup:1,inf:1,arg:1,det:1,gcd:1
 };
 var BB_MAP={R:'ℝ',N:'ℕ',Z:'ℤ',Q:'ℚ',C:'ℂ',E:'𝔼',P:'ℙ',F:'𝔽',H:'ℍ'};

 function skipWs(str,i){while(i<str.length&&/\s/.test(str[i]))i++;return i;}
 function readGroup(str,i){
  i=skipWs(str,i);
  if(i>=str.length)return null;
  if(str[i]!=='{'){
   if(str[i]==='\\'){
    var cm=/^\\[A-Za-z]+/.exec(str.slice(i));
    if(cm)return {content:cm[0],end:i+cm[0].length};
   }
   return {content:str[i],end:i+1};
  }
  var depth=0,start=i+1;
  for(var j=i;j<str.length;j++){
   if(str[j]==='\\'&&j+1<str.length){j++;continue;}
   if(str[j]==='{')depth++;
   else if(str[j]==='}'){depth--;if(depth===0)return {content:str.slice(start,j),end:j+1};}
  }
  return null;
 }
 function readOpt(str,i){
  i=skipWs(str,i);
  if(str[i]!=='[')return null;
  var depth=0,start=i+1;
  for(var j=i;j<str.length;j++){
   if(str[j]==='[')depth++;
   else if(str[j]===']'){depth--;if(depth===0)return {content:str.slice(start,j),end:j+1};}
  }
  return null;
 }
 function renderTex(str){
  if(!str||str.indexOf('\\')===-1)return str;
  var out='',i=0,n=str.length;
  while(i<n){
   var ch=str[i];
   if(ch!=='\\'){out+=ch;i++;continue;}
   if(i+1>=n){out+=ch;i++;continue;}
   var nx=str[i+1];
   if(nx==='{'||nx==='}'||nx==='%'||nx==='&'||nx==='#'||nx==='_'||nx==='|'){
    out+=(nx==='|'?'∥':nx);i+=2;continue;
   }
   if(nx===','||nx===':'||nx===';'){out+=' ';i+=2;continue;}
   if(nx==='!'){i+=2;continue;}
   if(nx==='\\'){out+='<br>';i+=2;continue;}
   var m=/^([A-Za-z]+)/.exec(str.slice(i+1));
   if(!m){out+=ch;i++;continue;}
   var cmd=m[1],pos=i+1+cmd.length;
   /* Keep set-difference notation like A\B, B\A untouched when not a known LaTeX command */
   if(i>0&&/[A-Za-z0-9_)\]]/.test(str[i-1])&&!TEX_SYM[cmd]&&!TEX_FN[cmd]&&cmd!=='frac'&&cmd!=='dfrac'&&cmd!=='tfrac'&&cmd!=='sqrt'&&cmd!=='text'&&cmd!=='mathrm'&&cmd!=='mathbf'&&cmd!=='mathit'&&cmd!=='operatorname'&&cmd!=='mathbb'&&cmd!=='mathcal'&&cmd!=='binom'&&cmd!=='vec'&&cmd!=='bar'&&cmd!=='overline'&&cmd!=='hat'&&cmd!=='dot'&&cmd!=='ddot'&&cmd!=='tilde'&&cmd!=='left'&&cmd!=='right'&&cmd!=='pmod'&&cmd!=='xrightarrow'&&cmd!=='begin'&&cmd!=='end'){
    out+=ch;i++;continue;
   }
   if(cmd==='left'||cmd==='right'){
    pos=skipWs(str,pos);
    if(pos<n){
     if(str[pos]==='.'){pos++;}
     else if(str[pos]==='\\'&&pos+1<n){
      if(str[pos+1]==='{'||str[pos+1]==='}'||str[pos+1]==='|'){out+=(str[pos+1]==='|'?'∥':str[pos+1]);pos+=2;}
      else{
       var dm=/^([A-Za-z]+)/.exec(str.slice(pos+1));
       if(dm&&TEX_SYM[dm[1]]){out+=TEX_SYM[dm[1]];pos+=1+dm[1].length;}
      }
     }else if('()[]|/'.indexOf(str[pos])!==-1){out+=str[pos];pos++;}
    }
    i=pos;continue;
   }
   if(cmd==='frac'||cmd==='dfrac'||cmd==='tfrac'){
    var g1=readGroup(str,pos);
    var g2=g1?readGroup(str,g1.end):null;
    if(g1&&g2){
     out+=mkFr(renderTex(g1.content),renderTex(g2.content));
     i=g2.end;continue;
    }
   }
   if(cmd==='pmod'){
    var pg=readGroup(str,pos);
    if(pg){
     out+=' (<span class="vj-fn">mod</span> '+renderTex(pg.content)+')';
     i=pg.end;continue;
    }
   }
   if(cmd==='xrightarrow'){
    var xopt=readOpt(str,pos);
    var xg=readGroup(str,xopt?xopt.end:pos);
    if(xg){
     var topTxt=renderTex(xg.content).trim();
     var botTxt=xopt?renderTex(xopt.content).trim():'';
     out+='<span class="vj-xarrow" style="display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.05;margin:0 3px">'
      +(topTxt?'<span class="vj-xarrow-top" style="font-size:0.75em">'+topTxt+'</span>':'')
      +'<span class="vj-xarrow-arr">→</span>'
      +(botTxt?'<span class="vj-xarrow-bot" style="font-size:0.75em">'+botTxt+'</span>':'')
      +'</span>';
     i=xg.end;continue;
    }
   }
   if(cmd==='begin'){
    var envG=readGroup(str,pos);
    if(envG){
     var envName=envG.content.trim();
     if(envName==='pmatrix'||envName==='bmatrix'||envName==='vmatrix'||envName==='matrix'||envName==='cases'){
      var openTok='\\begin{'+envName+'}',closeTok='\\end{'+envName+'}';
      var depth=1,cur=envG.end,endIdx=-1;
      while(cur<n){
       var nextOpen=str.indexOf(openTok,cur);
       var nextClose=str.indexOf(closeTok,cur);
       if(nextClose===-1)break;
       if(nextOpen!==-1&&nextOpen<nextClose){depth++;cur=nextOpen+openTok.length;}
       else{depth--;if(depth===0){endIdx=nextClose;break;}cur=nextClose+closeTok.length;}
      }
      if(endIdx!==-1){
       var body=str.slice(envG.end,endIdx);
       var rows=[],rowStart=0,bDepth=0,envDepth=0;
       for(var k=0;k<body.length;k++){
        if(body[k]==='{'){bDepth++;continue;}
        if(body[k]==='}'){if(bDepth>0)bDepth--;continue;}
        if(body.slice(k,k+6)==='\\begin'){envDepth++;k+=5;continue;}
        if(body.slice(k,k+4)==='\\end'){if(envDepth>0)envDepth--;k+=3;continue;}
        if(bDepth===0&&envDepth===0&&body[k]==='\\'&&body[k+1]==='\\'){
         rows.push(body.slice(rowStart,k));rowStart=k+2;k++;
        }
       }
       rows.push(body.slice(rowStart));
       var splitCells=function(row){
        var cs=[],csStart=0,bd=0,ed=0;
        for(var c=0;c<row.length;c++){
         if(row[c]==='{'){bd++;continue;}
         if(row[c]==='}'){if(bd>0)bd--;continue;}
         if(row.slice(c,c+6)==='\\begin'){ed++;c+=5;continue;}
         if(row.slice(c,c+4)==='\\end'){if(ed>0)ed--;c+=3;continue;}
         if(bd===0&&ed===0&&row[c]==='&'){cs.push(row.slice(csStart,c));csStart=c+1;}
        }
        cs.push(row.slice(csStart));
        return cs;
       };
       var parsedRows=rows.map(function(r){return r.trim();}).filter(function(r){return r.length>0;}).map(splitCells);
       if(envName==='cases'){
        var caseHtml=parsedRows.map(function(cols){
         return '<span style="display:block;white-space:nowrap">'+cols.map(function(c){return renderTex(c.trim());}).join(' &nbsp; ')+'</span>';
        }).join('');
        out+='<span class="vj-cases" style="display:inline-flex;align-items:center;gap:4px;vertical-align:middle"><span style="font-size:1.6em;line-height:1">{</span><span class="vj-cases-rows" style="display:inline-flex;flex-direction:column;text-align:left;gap:2px">'+caseHtml+'</span></span>';
       }else{
        var maxCols=parsedRows.reduce(function(m,r){return Math.max(m,r.length);},1);
        var cellsHtml=[];
        parsedRows.forEach(function(r){
         for(var c=0;c<maxCols;c++){
          cellsHtml.push('<span>'+(r[c]!==undefined?renderTex(r[c].trim()):'')+'</span>');
         }
        });
        if(envName==='pmatrix'){
         out+='<span class="mtx-wrap vj-pmatrix">(<span class="mtx" style="grid-template-columns:repeat('+maxCols+',auto)">'+cellsHtml.join('')+'</span>)</span>';
        }else if(envName==='vmatrix'){
         out+='<span class="mtx-wrap vj-vmatrix"><span class="mtx det" style="grid-template-columns:repeat('+maxCols+',auto)">'+cellsHtml.join('')+'</span></span>';
        }else{
         out+='<span class="mtx-wrap vj-bmatrix"><span class="mtx" style="grid-template-columns:repeat('+maxCols+',auto)">'+cellsHtml.join('')+'</span></span>';
        }
       }
       i=endIdx+closeTok.length;continue;
      }
     }
    }
   }
   if(cmd==='binom'){
    var b1=readGroup(str,pos);
    var b2=b1?readGroup(str,b1.end):null;
    if(b1&&b2){
     out+='<span class="vj-binom">(<span class="fr vj-binom-fr"><span>'+renderTex(b1.content)+'</span><span>'+renderTex(b2.content)+'</span></span>)</span>';
     i=b2.end;continue;
    }
   }
   if(cmd==='sqrt'){
    var opt=readOpt(str,pos);
    var sg=readGroup(str,opt?opt.end:pos);
    if(sg){
     out+=(opt?'<sup class="vj-root-idx">'+renderTex(opt.content)+'</sup>':'')+'<span class="sq">√<span>'+renderTex(sg.content)+'</span></span>';
     i=sg.end;continue;
    }
   }
   if(cmd==='text'||cmd==='mathrm'||cmd==='mathbf'||cmd==='mathit'||cmd==='operatorname'){
    var tg=readGroup(str,pos);
    if(tg){
     var innerT=renderTex(tg.content);
     if(cmd==='operatorname'||cmd==='mathrm')out+='<span class="vj-fn">'+innerT+'</span>';
     else if(cmd==='mathbf')out+='<b>'+innerT+'</b>';
     else out+='<span class="vj-txt">'+innerT+'</span>';
     i=tg.end;continue;
    }
   }
   if(cmd==='mathbb'){
    var bg=readGroup(str,pos);
    if(bg){
     var key=bg.content.trim();
     out+=(BB_MAP[key]||('<b>'+renderTex(key)+'</b>'));
     i=bg.end;continue;
    }
   }
   if(cmd==='mathcal'){
    var cg=readGroup(str,pos);
    if(cg){
     out+='<span class="vj-cal">'+renderTex(cg.content)+'</span>';
     i=cg.end;continue;
    }
   }
   if(cmd==='vec'||cmd==='bar'||cmd==='overline'||cmd==='hat'||cmd==='dot'||cmd==='ddot'||cmd==='tilde'){
    var ag=readGroup(str,pos);
    if(ag){
     var clsName=cmd==='overline'?'bar':cmd;
     out+='<span class="vj-'+clsName+'">'+renderTex(ag.content)+'</span>';
     i=ag.end;continue;
    }
   }
   if(TEX_SYM[cmd]!==undefined){
    out+=TEX_SYM[cmd];
    if(pos<n&&/[A-Za-z0-9]/.test(str[pos])&&/^[A-Za-z]+$/.test(cmd)&&!/^(quad|qquad|AA|deg)$/.test(cmd)){/* keep tight */}
    i=pos;continue;
   }
   if(TEX_FN[cmd]){
    out+='<span class="vj-fn">'+cmd+'</span>';
    i=pos;continue;
   }
   out+=ch;i++;
  }
  return out;
 }

 /* Format only HTML text nodes: tags, attributes, links and existing markup stay intact. */
 var rendered=source.split(/(<\/?[A-Za-z][A-Za-z0-9-]*(?:\s[^<>]*)?\/?>)/g).map(function(part,index){
  if(index%2===1)return part;
  var s=part;
  s=s.replace(/½/g,'1/2').replace(/⅓/g,'1/3').replace(/⅔/g,'2/3').replace(/¼/g,'1/4').replace(/¾/g,'3/4');
  s=s.replace(/(लंब|आधार)\s*\/\s*(कर्ण|आधार)/g,function(_,n,d){return mkFr(n,d);});
  /* Render delimited $$...$$, \[...\], \(...\) and $...$ math if present */
  s=s.replace(/\$\$([\s\S]+?)\$\$/g,function(_,expr){return '<div class="eq vj-math-display">'+renderTex(expr.trim())+'</div>';});
  s=s.replace(/\\\[([\s\S]+?)\\\]/g,function(_,expr){return '<div class="eq vj-math-display">'+renderTex(expr.trim())+'</div>';});
  s=s.replace(/\\\(([\s\S]+?)\\\)/g,function(_,expr){return '<span class="vj-math-inline">'+renderTex(expr.trim())+'</span>';});
  s=s.replace(/\$([^$\n]{1,300}?)\$/g,function(full,expr){if(!/[\\^_=+*/<>]|\b[A-Za-z]\b/.test(expr)||/^\s|\s$/.test(expr))return full;return '<span class="vj-math-inline">'+renderTex(expr.trim())+'</span>';});
  s=renderTex(s);
  s=s.replace(/(\[[^\[\]]+\]|\([^()]+\)|[A-Za-z0-9π√Δωαβγθλμρσητφχψ][A-Za-z0-9_π√²³⁴⁻₀₁₂₃₄₅₆₇₈₉'′°]*)\s*\/\s*(\[[^\[\]]+\]|\([^()]+\)|[A-Za-z0-9π√Δωαβγθλμρσητφχψ][A-Za-z0-9_π√²³⁴⁻₀₁₂₃₄₅₆₇₈₉'′°]*)(?!\s*\()/g,function(_,n,d){
   if(/^(and|or|either|neither|etc|per|vs|Basic|Main|Adv|EN|HI)$/i.test(n) || /^(and|or|either|neither|etc|s|min|h|hr|kg|g|mg|mol|K|L|mL|dL|dm3|cm3|m3|°C|K|Pa|Hz|N|J|W|V|A)$/i.test(d)){
    if(/^[0-9]+$/.test(n) && /^[0-9]+$/.test(d))return mkFr(n,d);
    if(/^(km|cm|mm|m|kg|g|mg|N|J|W|Pa|Hz|A|V|s|min|h|mol|rad|L|mL|dL|dm3|cm3|m3|M|cal|kcal)$/i.test(n))return n+'/'+d;
    if(/^(and|or|either|neither|etc)$/i.test(n)||/^(and|or|either|neither|etc)$/i.test(d))return n+'/'+d;
   }
   if(/^[A-Za-z]{4,}$/.test(n)&&/^[A-Za-z]{4,}$/.test(d)&&!/^(sin|cos|tan|cot|sec|cosec|log|ln|exp|lim|area|work|time)$/i.test(n))return n+'/'+d;
   return mkFr(n.replace(/^\(([^()]+)\)$/,'$1'),d.replace(/^\(([^()]+)\)$/,'$1'));
  });
  s=s.replace(/([∫∮∑∏⋃⋂])\s*_\{([^{}]+)\}\s*\^\{([^{}]+)\}/g,'$1<sub>$2</sub><sup>$3</sup>');
  s=s.replace(/([∫∮∑∏⋃⋂])\s*_([A-Za-z0-9₀₁₂₃₄₅₆₇₈₉∞−-]+)\^([A-Za-z0-9₀₁₂₃₄₅₆₇₈₉∞−-]+)/g,'$1<sub>$2</sub><sup>$3</sup>');
  s=s.replace(/([∫∮∑∏⋃⋂]|<\/span>)\s*_\{([^{}]+)\}/g,'$1<sub>$2</sub>');
  s=s.replace(/([∫∮∑∏⋃⋂]|<\/span>)\s*\^\{([^{}]+)\}/g,'$1<sup>$2</sup>');
  s=s.replace(/([A-Za-zΑ-Ωα-ωμσθλωτργηενφχδΔ][⃗→]?|<\/span>)_\{([^{}]+)\}/g,'$1<sub>$2</sub>');
  s=s.replace(/([A-Za-zΑ-Ωα-ωμσθλωτργηενφχδΔ0-9]+)_\(([^()]+)\)/g,'$1<sub>$2</sub>');
  s=s.replace(/([A-Za-zΑ-Ωα-ωμσθλωτργηενφχδΔ0-9]+)_([A-Za-z0-9⊥∥∞,]+)(?![A-Za-z0-9_])/g,'$1<sub>$2</sub>');
  s=s.replace(/([A-Za-z0-9\)\]]|<\/span>|<\/sub>)\^\{([^{}]+)\}/g,'$1<sup>$2</sup>');
  s=s.replace(/([A-Za-z0-9\)\]])\^\(([^()]+)\)/g,'$1<sup>$2</sup>');
  s=s.replace(/([A-Za-z0-9\)\]])\^([A-Za-z0-9]+|[−-][A-Za-z0-9]+)/g,'$1<sup>$2</sup>');
  s=s.replace(/√\(([^()]+)\)/g,'<span class="sq">√<span>$1</span></span>');
  s=s.replace(/\[(\[[^\[\]]+\](?:\s*,\s*\[[^\[\]]+\])+)\]/g,function(_,inner){
   var rows=inner.match(/\[([^\[\]]+)\]/g)||[];
   if(rows.length<2)return '['+inner+']';
   var cols=0,cells=[];
   rows.forEach(function(r){
    var items=r.slice(1,-1).split(',').map(function(x){return x.trim();});
    if(items.length>cols)cols=items.length;
    items.forEach(function(x){cells.push('<span>'+x+'</span>');});
   });
   return '<span class="mtx-wrap"><span class="mtx" style="grid-template-columns:repeat('+cols+',auto)">'+cells.join('')+'</span><sub class="mtx-ord">'+rows.length+'×'+cols+'</sub></span>';
  });
  s=s.replace(/\|([^|;<>\n]{3,70};[^|<>\n]{2,70})\|/g,function(_,inner){
   if(/[=()]/.test(inner)||/\.\s/.test(inner))return '|'+inner+'|';
   var rows=inner.split(';').map(function(r){return r.trim().split(/\s+/);}).filter(function(r){return r.length>=2;});
   if(rows.length<2)return '|'+inner+'|';
   var cols=rows[0].length;
   if(!rows.every(function(r){return r.length===cols;}))return '|'+inner+'|';
   var cells=[];
   rows.forEach(function(r){r.forEach(function(x){cells.push('<span>'+x+'</span>');});});
   return '<span class="mtx-wrap"><span class="mtx det" style="grid-template-columns:repeat('+cols+',auto)">'+cells.join('')+'</span><sub class="mtx-ord">'+rows.length+'×'+cols+'</sub></span>';
  });
  if(s.indexOf('=')>-1&&s.indexOf('<span class="fr"')>-1){s=s.replace(/([A-Za-z0-9_]+\s*=\s*(?:[^<>.;,]*<span class="fr"[^>]*><span>[^<]+<\/span><span>[^<]+<\/span><\/span>)+[^<>.;,]*)/g,'<span style="white-space:nowrap;display:inline-block;max-width:100%;overflow-x:auto;vertical-align:middle">$1</span>');}
  return s;
 }).join('');

 return rendered.replace(/@@VJ_BLK_(\d+)@@/g,function(_,idx){return protectedBlocks[Number(idx)]||'';});
}
function subjEmblem(sub){
  if(sub==='physics'){
    return '<div class="vj-book-emblem" aria-hidden="true"><svg class="vj-book-atom" viewBox="0 0 88 88"><defs><radialGradient id="vjNuc3d" cx="35%" cy="35%" r="65%"><stop offset="0%" stop-color="#fff"/><stop offset="40%" stop-color="#38bdf8"/><stop offset="100%" stop-color="#ec4899"/></radialGradient><linearGradient id="vjRing3d" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#38bdf8"/><stop offset="50%" stop-color="#ec4899"/><stop offset="100%" stop-color="#facc15"/></linearGradient></defs><g class="o1"><ellipse cx="44" cy="44" rx="34" ry="12" fill="none" stroke="url(#vjRing3d)" stroke-width="2.2"/><circle cx="78" cy="44" r="3" fill="#38bdf8"/></g><g class="o2"><ellipse cx="44" cy="44" rx="34" ry="12" transform="rotate(60 44 44)" fill="none" stroke="url(#vjRing3d)" stroke-width="2.2"/><circle cx="27" cy="14" r="3" fill="#ec4899"/></g><g class="o3"><ellipse cx="44" cy="44" rx="34" ry="12" transform="rotate(120 44 44)" fill="none" stroke="url(#vjRing3d)" stroke-width="2.2"/><circle cx="27" cy="74" r="3" fill="#facc15"/></g><circle cx="44" cy="44" r="7.5" fill="url(#vjNuc3d)"/></svg></div>';
  }
  if(sub==='chemistry'){
    return '<div class="vj-book-emblem" aria-hidden="true"><svg viewBox="0 0 88 88"><defs><linearGradient id="vjChemLiq" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#7dd3fc"/><stop offset="100%" stop-color="#0284c7"/></linearGradient></defs><path d="M35,12 L53,12 M38,12 L38,32 L21,67 C19,71 22,76 27,76 L61,76 C66,76 69,71 67,67 L50,32 L50,12" fill="rgba(255,255,255,.16)" stroke="#e2e8f0" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M27,54 L61,54 L66,66 C67.5,70 65,74 60.5,74 L27.5,74 C23,74 20.5,70 22,66 Z" fill="url(#vjChemLiq)"/><path d="M27,54 Q44,50 61,54 L59,58 Q44,55 29,58 Z" fill="#bae6fd" opacity=".9"/><line x1="39" y1="20" x2="31" y2="56" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" opacity=".8"/><circle class="vj-bubble" cx="38" cy="66" r="2.6" fill="#e0f2fe"/><circle class="vj-bubble" cx="49" cy="69" r="2" fill="#e0f2fe" style="animation-delay:.35s"/><circle class="vj-bubble" cx="44" cy="61" r="1.8" fill="#ffffff" style="animation-delay:.7s"/></svg></div>';
  }
  if(sub==='maths'){
    return '<div class="vj-book-emblem" aria-hidden="true"><svg class="vj-book-tri" viewBox="0 0 88 88"><polygon points="21,75 21,19 77,75" fill="#a16207" opacity=".65"/><polygon points="16,71 16,15 72,71" fill="#facc15" stroke="#fef08a" stroke-width="2" stroke-linejoin="round"/><polygon points="27,61 27,37 51,61" fill="var(--cv,#6B3410)" stroke="#ca8a04" stroke-width="1.6" stroke-linejoin="round"/><g stroke="#713f12" stroke-width="1.5"><line x1="25" y1="71" x2="25" y2="66"/><line x1="33" y1="71" x2="33" y2="65"/><line x1="41" y1="71" x2="41" y2="66"/><line x1="49" y1="71" x2="49" y2="65"/><line x1="57" y1="71" x2="57" y2="66"/><line x1="16" y1="61" x2="21" y2="61"/><line x1="16" y1="51" x2="22" y2="51"/><line x1="16" y1="41" x2="21" y2="41"/><line x1="16" y1="31" x2="22" y2="31"/></g><g class="vj-scale-needle"><polygon points="40,18 44,44 36,44" fill="#ef4444"/><polygon points="40,66 44,44 36,44" fill="#f8fafc"/><circle cx="40" cy="44" r="4" fill="#0f172a" stroke="#fff" stroke-width="1.4"/></g></svg></div>';
  }
  return '';
}
function coverHTML(cls,lg,href,sub){
  var k=CLS[cls];
  var mid=sub
    ?'<div class="cv-mid"><div class="cv-word">'+t(k.name)+'</div><div class="cv-num sm">'+t(SUBJ[sub])+'</div><div class="cv-rule"></div></div>'
    :'<div class="cv-mid"><div class="cv-word">'+t(U.classWord)+'</div><div class="cv-num">'+k.num+'</div><div class="cv-rule"></div><div class="cv-sub">'+t(k.sub)+'</div></div>';
  var inner=MOTIF[cls]+'<div class="cv-top"><div class="cv-brand">'+BRAND+'</div></div>'+mid+subjEmblem(sub)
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
  var rows=rec.secs.map(function(s,idx){return tlRow(numHref(cls,s.num),(idx+1)+'.','',formatMathHTML(t(s.h)),'p. '+s.num)}).join('')
    +tlRow(numHref(cls,rec.fx),'','',t(U.formulaPage),'p. '+rec.fx)
    +(rec.ex.length?tlRow(numHref(cls,rec.ex[0]),'','',t(U.examples),'p. '+rec.ex[0]+(rec.ex.length>1?'–'+rec.ex[rec.ex.length-1]:'')):'')
    +tlRow(numHref(cls,rec.rev),'','',t(U.revPage),'p. '+rec.rev);
  var firstTopicPg=rec.secs.length?rec.secs[0].num:rec.fx;
  var startLbl=lang==='hi'?'पेज '+firstTopicPg+' से पढ़ना शुरू करें →':'Start Reading from Page '+firstTopicPg+' →';
  var clsLbl=lang==='hi'?'कक्षा '+c.cls:'Class '+c.cls;
  var chOrd=(c.ord===0)?0:rec.no;
  return '<div class="vj-mod-hero" data-subject="'+c.subject+'">'
    +'<div class="vj-mod-badges"><span class="vj-mb">'+clsLbl+' · '+t(U.chapterWord)+' '+chOrd+'</span><span class="vj-mb gold">'+(c.syllabusTag?(typeof c.syllabusTag==='object'?t(c.syllabusTag):c.syllabusTag):'NCERT + JEE Main + Adv')+'</span></div>'
    +'<h1 class="vj-mod-t">'+t(c.title)+'</h1><p class="vj-mod-alt">'+c.title[alt]+'</p>'
    +'<p class="vj-mod-lead">'+t(c.blurb)+'</p>'
    +'<a class="vj-mod-start" href="'+numHref(cls,firstTopicPg)+'">'+startLbl+'</a>'
    +'</div>'
    +tabs+'<h3 class="mini">'+t(U.inThis)+'</h3><div class="tl-list">'+rows+'</div>';
}

function conceptBody(bk,p){
  function escAttr(v){return String(v==null?'':v).replace(/[&<>"']/g,function(c){return({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c];});}
  function escHTML(v){return String(v==null?'':v).replace(/[&<>]/g,function(c){return({'&':'&amp;','<':'&lt;','>':'&gt;'})[c];});}
  var c=bk.info[p.ci].c, s=c.sections[p.si], own1D=!!(s.d1&&DG[s.d1]), ownDiagram=!!(s.dg&&DG[s.dg]), ownMindMap=!!(s.dm&&DG[s.dm]), keep3D=!!(s.d3&&((window.VENU_D3&&window.VENU_D3[s.d3]&&(window.VENU_D3[s.d3].objectPicker||window.VENU_D3[s.d3].pro3d))||/vernier|screw|section-24|section-26|grad3d|vector|cross|projectile|pulley|incline|banked|loop|pendulum|spring|collision2d|torque3d|moi3d|rolling3d|gyro3d|orbit3d|kepler3d|bernoulli3d|capillary3d|wave3d|field3d|dipole3d|gauss3d|shielding3d|cap3d|circuit3d|galvo3d|helix3d|cyclotron3d|solenoid3d|magnet3d|emi3d|transformer3d|ac3d|emwave3d|optics3d|ydse3d|photo3d|bohr3d|atom3d|nuclei3d|semi3d|cft3d|mol3d|vsepr3d|orbital3d|mo3d|organic3d|crystal3d|conic3d|lab3_lab_|c12_|^d3_/i.test(s.d3)));
  var bodyHtml=formatMathHTML(t(s.body));
  var dgHtml=ownDiagram?renderDG(s.dg):'';
  var isI2d=dgHtml.indexOf('data-i2d')!==-1;
  var fig1Html=own1D?('<figure class="fig2 fig1"><figcaption><b>'+(lang==='hi'?'1D नामांकित आरेख':'1D Labelled Diagram')+'</b></figcaption>'+renderDG(s.d1)+'<figcaption><b>'+t(U.fig)+' '+(p.fig1||p.fig2||p.fig)+'.</b> '+formatMathHTML(t(s.cap1||s.cap))+'</figcaption></figure>'):'';
  var fig2Html=ownDiagram?('<figure class="fig2"><figcaption><b>'+(isI2d?(lang==='hi'?'2D इंटरैक्टिव सिमुलेटर (स्लाइडर चलाकर देखें)':'2D Interactive Simulator (Adjust sliders live)'):(lang==='hi'?'2D नामांकित आरेख':'2D labelled schematic'))+'</b></figcaption>'+dgHtml+'<figcaption><b>'+t(U.fig)+' '+(p.fig2||p.fig)+'.</b> '+formatMathHTML(t(s.cap))+'</figcaption></figure>'):(keep3D?'<figure class="fig2"><figcaption><b>'+(lang==='hi'?'2D नामांकित आरेख':'2D labelled schematic')+'</b></figcaption>'+diagram2D(s.d3,lang)+'</figure>':'');
  var fig3Html=keep3D?('<figure class="fig3">'+window.d3HTML(s.d3)+'<figcaption><b>'+t(U.fig)+' '+(ownDiagram?(p.fig||p.fig2):p.fig)+'.</b> '+formatMathHTML(t(s.cap3||s.cap))+'</figcaption></figure>'):'';
  var mmHtml=ownMindMap?('<figure class="fig2 fig-mm"><figcaption><b>'+(lang==='hi'?'इंटरैक्टिव माइंड-मैप / फ्लोचार्ट':'Interactive Mind-Map / Flowchart')+'</b></figcaption>'+renderDG(s.dm)+'</figure>'):'';
  var extra2Html=(!ownDiagram&&s.dg&&DG[s.dg])?('<figure>'+dgHtml+'<figcaption><b>'+t(U.fig)+' '+(p.fig2||p.fig)+'.</b> '+formatMathHTML(t(s.cap))+'</figcaption></figure>'):'';
  if(bodyHtml.indexOf('slot-1d')!==-1){
    bodyHtml=bodyHtml.replace('<div class="slot-1d"></div>', fig1Html);
    fig1Html='';
  }
  if(bodyHtml.indexOf('slot-2d')!==-1){
    bodyHtml=bodyHtml.replace('<div class="slot-2d"></div>', fig2Html||extra2Html);
    fig2Html=''; extra2Html='';
  }
  if(bodyHtml.indexOf('slot-3d')!==-1){
    bodyHtml=bodyHtml.replace('<div class="slot-3d"></div>', fig3Html);
    fig3Html='';
  }
  if(bodyHtml.indexOf('slot-mindmap')!==-1){
    bodyHtml=bodyHtml.replace('<div class="slot-mindmap"></div>', mmHtml);
    mmHtml='';
  }
  var effTag=s.syllabusTag||(c.id==='physics-experimental-skills'&&/^P1[0-9]\b/.test((s.h&&s.h.en)||'')?{en:'Class 12 Physics Practical (Mapped to Class 12 Ch. 15) · JEE Main + Adv',hi:'कक्षा 12 भौतिकी प्रायोगिक (कक्षा 12 अध्याय 15 से मैप्ड) · JEE Main + Adv'}:(c.id==='physics-class-12-practicals'&&/^P1[0-9]\b/.test((s.h&&s.h.en)||'')?{en:'Mapped from P10–P19 · Class 12 Physics Practicals (JEE Main + Adv)',hi:'P10–P19 से मैप्ड · कक्षा 12 भौतिकी प्रायोगिक (JEE Main + Adv)'}:(c.id==='maths-probability'&&/(Conditional probability|Multiplication|Total probability|Bayes|Random variable|Bernoulli|Expectation)/i.test((s.h&&s.h.en)||'')?{en:'Class 12 Preview / JEE Bridge (Mapped to Class 12 Probability)',hi:'कक्षा 12 प्रीव्यू / JEE ब्रिज (कक्षा 12 प्रायिकता से मैप्ड)'}:null)));
  var secTagHtml=effTag?('<div class="vj-mod-badges" style="margin:4px 0 10px"><span class="vj-mb gold">'+(typeof effTag==='object'?t(effTag):effTag)+'</span></div>'):'';
  var photoHtml=(s.photo&&s.photo.url)?('<figure class="realphoto"><img src="'+escAttr(s.photo.url)+'" alt="'+escAttr(t(s.photo.alt))+'"><figcaption>'+escHTML(t(s.photo.caption))+(s.photo.source?(' <a href="'+escAttr(s.photo.source)+'" target="_blank" rel="noopener">Wikimedia Commons</a>'):'')+'</figcaption></figure>'):'';
  return '<h2 class="ph">'+formatMathHTML(t(s.h))+'</h2>'+secTagHtml+'<div class="sec">'+bodyHtml+photoHtml+fig1Html+fig2Html+mmHtml+fig3Html+extra2Html+'</div>';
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
    var chNo=(r.c&&r.c.ord===0)?'00':String(r.no).padStart(2,'0');
    var endPg=r.rev||r.fx||r.start;
    var pgRange=r.start===endPg?('p. '+r.start):('p. '+r.start+'–'+endPg);
    rows+=r.pending?soonRow(chNo,t(r.c.title)):tlRow(numHref(base,r.start),chNo+'.','',t(r.c.title),pgRange,isDone(r.c.id));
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
  var dRoute=p.t==='toc'?(bk.base+'-toc'):numHref(bk.base,p.num).replace(/^#/,'');
  var dBtn=p.t==='toc'?'':'<button type="button" class="vj-doubt-btn" data-doubt-route="'+esc(dRoute)+'" data-doubt-title="'+esc(head+' (p.'+p.label+')')+'" data-doubt-subj="'+esc(subj||bk.sub||'')+'">🔖 '+(lang==='hi'?'डाउट':'Doubt')+'</button>';
  return '<div class="paper '+(odd?'odd':'even')+'"'+(subj?' data-subject="'+subj+'"':'')+'><div class="run"><span>'+head+'</span>'+dBtn+'</div><div class="pbody">'+body+'</div><div class="pnum">'+p.label+'</div></div>';
}
return {coverHTML,segHTML,tlRow,openerBody,conceptBody,formulasBody,examplesBody,revisionBody,soonRow,tocBody,pageHTML,setLanguage:function(next){lang=next}};
};})(window);
