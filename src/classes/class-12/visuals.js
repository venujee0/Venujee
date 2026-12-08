/* Class XII topic visual atlas: one paired 2D schematic and interactive 3D model per lesson. */
(function(w){
'use strict';
var chapters=w.VENU_CHAPTERS_DATA||[],DG=w.VENU_DG||(w.VENU_DG={}),D3=w.VENU_D3||(w.VENU_D3={});
function esc(v){return String(v||'').replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function kind(subject,title){
 var t=String(title||'').toLowerCase();
 if(subject==='physics'){
  if(/circuit|resistor|current|kirchhoff|diode|semiconductor|galvanometer/.test(t))return 'circuit';
  if(/lens|mirror|refraction|reflection|prism|optical|ray|wavefront|interference|diffraction|polar/.test(t))return 'optics';
  if(/wave|frequency|wavelength|sound|electromagnetic/.test(t))return 'wave';
  if(/nucleus|nuclear|radioactiv|fission|fusion|atom|bohr|photoelectric|photon/.test(t))return 'atomic';
  if(/magnet|induct|flux|solenoid|field|charge|electric|capacitor|potential/.test(t))return 'field';
  return 'mechanics';
 }
 if(subject==='chemistry'){
  if(/organic|alkane|alkene|alkyne|alcohol|phenol|ether|amine|aldehyde|ketone|acid|halo|benz|reaction|mechanism|isomer|biomolecule|protein|sugar|carbohydrate|amino|nucleic/.test(t))return 'organic';
  if(/coordination|ligand|complex|crystal field|isomerism/.test(t))return 'complex';
  if(/electrochem|cell|electrode|redox|conductance|nernst/.test(t))return 'cell';
  if(/kinetic|rate|order|half.life|activation|catalyst/.test(t))return 'kinetics';
  return 'solution';
 }
 if(/vector|three.dim|coordinate|line|plane|distance|direction/.test(t))return 'geometry';
 if(/matrix|determinant|inverse/.test(t))return 'matrix';
 if(/integral|differential|derivative|continuity|limit|tangent|normal|area/.test(t))return 'calculus';
 if(/probab|event|bayes|distribution/.test(t))return 'probability';
 if(/linear programming|constraint|feasible/.test(t))return 'linear';
 if(/trigonometric|angle|sine|cosine/.test(t))return 'trig';
 return 'algebra';
}
function svgFor(title,subject,k,lang){
 var hi=lang==='hi',name=esc(title),tag=hi?'विषय-विशिष्ट 2D आरेख':'Topic-specific 2D schematic',shape='',labels=hi?['मुख्य भाग','संबंध / दिशा','परिणाम']:['Main part','Relation / direction','Result'];
 if(subject==='physics'){
  if(k==='circuit')shape='<path d="M140 90H250V55H390V90H500V210H140Z" fill="none" stroke="#2563eb" stroke-width="5"/><path d="M270 55V90M290 55V90M390 90V210" stroke="#d97706" stroke-width="5"/><rect x="300" y="175" width="90" height="35" rx="5" fill="#dbeafe" stroke="#2563eb" stroke-width="3"/><text x="345" y="198" text-anchor="middle">R</text>';
  else if(k==='optics')shape='<path d="M70 150H570" stroke="#64748b" stroke-width="3"/><path d="M160 55Q220 150 160 245M180 55Q120 150 180 245" fill="#bfdbfe" fill-opacity=".55" stroke="#2563eb" stroke-width="4"/><path d="M90 90L160 150L480 65M90 210L160 150L480 235" stroke="#d97706" stroke-width="3" fill="none"/><circle cx="480" cy="150" r="9" fill="#dc2626"/>';
  else if(k==='wave')shape='<path d="M70 150C130 35 190 35 250 150S370 265 430 150S550 35 570 150" stroke="#2563eb" stroke-width="5" fill="none"/><path d="M70 150H570" stroke="#64748b" stroke-width="2" stroke-dasharray="6 5"/><path d="M250 150V75M430 150V225" stroke="#d97706" stroke-width="3"/>';
  else if(k==='atomic')shape='<circle cx="320" cy="150" r="28" fill="#f59e0b"/><circle cx="320" cy="150" r="85" fill="none" stroke="#2563eb" stroke-width="3"/><circle cx="320" cy="150" r="135" fill="none" stroke="#16a34a" stroke-width="3"/><circle cx="405" cy="150" r="9" fill="#2563eb"/><circle cx="185" cy="150" r="9" fill="#2563eb"/>';
  else shape='<circle cx="320" cy="150" r="55" fill="#dbeafe" stroke="#2563eb" stroke-width="4"/><path d="M320 30V95M320 205V270M200 150H265M375 150H440" stroke="#d97706" stroke-width="4"/><path d="M320 30l-9 14m9 -14 9 14M440 150l-14 -9m14 9-14 9" stroke="#d97706" stroke-width="4" fill="none"/>';
 }else if(subject==='chemistry'){
  if(k==='organic')shape='<g stroke="#334155" stroke-width="5" fill="none"><path d="M210 150L265 65L365 65L420 150L365 235L265 235Z"/><path d="M265 65L365 65M210 150L265 235"/></g><g fill="#2563eb"><circle cx="210" cy="150" r="13"/><circle cx="265" cy="65" r="13"/><circle cx="365" cy="65" r="13"/><circle cx="420" cy="150" r="13"/><circle cx="365" cy="235" r="13"/><circle cx="265" cy="235" r="13"/></g><text x="320" y="155" text-anchor="middle" font-size="18">R</text>';
  else if(k==='complex')shape='<circle cx="320" cy="150" r="34" fill="#f59e0b" stroke="#92400e" stroke-width="3"/><g stroke="#2563eb" stroke-width="4" fill="#bfdbfe"><path d="M320 116V55M354 150H430M320 184V245M286 150H210"/><circle cx="320" cy="45" r="16"/><circle cx="440" cy="150" r="16"/><circle cx="320" cy="255" r="16"/><circle cx="200" cy="150" r="16"/></g>';
  else if(k==='cell')shape='<rect x="100" y="70" width="440" height="170" rx="14" fill="#dbeafe" fill-opacity=".5" stroke="#2563eb" stroke-width="3"/><path d="M230 85V220M410 85V220" stroke="#64748b" stroke-width="7"/><path d="M230 150H410" stroke="#d97706" stroke-width="4"/><text x="190" y="55" text-anchor="middle">Anode</text><text x="450" y="55" text-anchor="middle">Cathode</text>';
  else if(k==='kinetics')shape='<path d="M90 235V55M90 235H555" stroke="#64748b" stroke-width="3"/><path d="M105 70Q180 190 540 225" stroke="#2563eb" stroke-width="5" fill="none"/><path d="M105 70V235" stroke="#d97706" stroke-width="2" stroke-dasharray="5 5"/>';
  else shape='<path d="M120 80H520L470 230H170Z" fill="#bfdbfe" fill-opacity=".45" stroke="#2563eb" stroke-width="4"/><g fill="#2563eb"><circle cx="220" cy="135" r="8"/><circle cx="280" cy="175" r="8"/><circle cx="350" cy="125" r="8"/><circle cx="420" cy="180" r="8"/></g>';
 }else{
  if(k==='geometry')shape='<path d="M320 225V45M320 225H545M320 225L145 100" stroke="#334155" stroke-width="3"/><path d="M320 225L450 100" stroke="#2563eb" stroke-width="5"/><circle cx="450" cy="100" r="8" fill="#d97706"/><text x="465" y="95">P(x,y,z)</text>';
  else if(k==='matrix')shape='<g fill="#dbeafe" stroke="#2563eb" stroke-width="3"><rect x="175" y="85" width="120" height="120"/><rect x="345" y="85" width="120" height="120"/></g><g font-size="20" fill="#172033" text-anchor="middle"><text x="235" y="125">a b</text><text x="235" y="165">c d</text><text x="405" y="125">e f</text><text x="405" y="165">g h</text></g>';
  else if(k==='calculus')shape='<path d="M85 225V50M85 225H560" stroke="#64748b" stroke-width="3"/><path d="M110 205Q200 190 270 120T520 65" stroke="#2563eb" stroke-width="5" fill="none"/><path d="M270 120L390 55" stroke="#d97706" stroke-width="3"/><circle cx="270" cy="120" r="7" fill="#dc2626"/>';
  else if(k==='probability')shape='<rect x="130" y="65" width="380" height="180" rx="12" fill="#dbeafe" stroke="#2563eb" stroke-width="3"/><path d="M320 65V245M130 155H510" stroke="#64748b" stroke-width="2"/><text x="225" y="120" text-anchor="middle">P(A)</text><text x="415" y="120" text-anchor="middle">P(B)</text><text x="225" y="205" text-anchor="middle">P(A|B)</text><text x="415" y="205" text-anchor="middle">P(A∩B)</text>';
  else if(k==='linear')shape='<path d="M100 230V55M100 230H550" stroke="#64748b" stroke-width="3"/><path d="M150 60L470 230M150 230L470 60" stroke="#2563eb" stroke-width="3"/><path d="M150 60L470 60L470 230Z" fill="#86efac" fill-opacity=".4"/>';
  else if(k==='trig')shape='<circle cx="320" cy="150" r="95" fill="none" stroke="#2563eb" stroke-width="4"/><path d="M200 150H440M320 35V265M320 150L385 80" stroke="#64748b" stroke-width="3"/><path d="M320 150A65 65 0 0 0 366 104" fill="none" stroke="#d97706" stroke-width="4"/>';
  else shape='<path d="M95 230V55M95 230H555" stroke="#64748b" stroke-width="3"/><path d="M115 215L520 75" stroke="#2563eb" stroke-width="5"/><circle cx="320" cy="145" r="8" fill="#d97706"/>';
 }
 return '<svg class="diagram2d" viewBox="0 0 640 300" role="img" aria-label="'+name+'"><text x="320" y="25" text-anchor="middle" font-size="16" font-weight="700" fill="#172033">'+name+'</text>'+shape+'<g font-size="13" fill="#172033" text-anchor="middle"><text x="150" y="280">'+labels[0]+'</text><text x="320" y="280">'+labels[1]+'</text><text x="490" y="280">'+labels[2]+'</text></g><text x="320" y="297" text-anchor="middle" font-size="10" fill="#64748b">'+tag+'</text></svg>';
}
chapters.filter(function(ch){return ch.cls===12&&['physics','chemistry','maths'].indexOf(ch.subject)>=0;}).forEach(function(ch){
 (ch.sections||[]).forEach(function(s,i){
  if(!s||!s.h)return;
  var title=s.h.en||('Topic '+(i+1)),hi=s.h.hi||title,k=kind(ch.subject,title);
  var key='c12_'+ch.subject+'_'+ch.ord+'_'+(i+1);
  s.dg=key+'_2d';s.d3=key+'_3d';
  DG[s.dg]=function(lang){return svgFor(lang==='hi'?hi:title,ch.subject,k,lang);};
  D3[s.d3]={en:title,hi:hi,h:1.35,duration:10,view:{yaw:-.35,pitch:.16,zoom:1},params:[{k:'scale',en:'Model scale',hi:'मॉडल पैमाना',min:.7,max:1.6,val:1,step:.1}],frame:function(S,t,P,l){
   var z=+(P.scale||1),q=t*1.15;
   S.floor([[-2,-1.1,-1.5],[2,-1.1,-1.5],[2,-1.1,1.5],[-2,-1.1,1.5]],'#9bbd83',.9,'#658b58');
   S.axes(1.15,['x','y','z']);
   if(ch.subject==='physics'){
    if(k==='circuit'){S.rod([-1,0,0],[-.35,0,0],.045,'phys');S.box([-.1,0,0],[.55,.28,.42],'gold');S.rod([.18,0,0],[1,0,0],.045,'phys');S.box([0,.52,0],[.4,.2,.3],'muted');S.text([0,.85,0],'R / V / I','ink',10,'center',true);}
    else if(k==='optics'){S.rod([-1,0,0],[1,0,0],.025,'muted');S.ball([-1,.35,0],.1,'gold');S.ball([1,.35,0],.13,'good');S.path([[-1,.35,0],[0,0,0],[1,.35,0]],'phys',2);S.text([0,.65,0],'Ray path','ink',10,'center',true);}
    else if(k==='wave'){var pts=[];for(var n=0;n<=36;n++){var x=-1.5+n/12;pts.push([x,.42*Math.sin(n/36*Math.PI*4-q),0]);}S.path(pts,'phys',3);S.line([-1.5,0,0],[1.5,0,0],'muted',1);}
    else if(k==='atomic'){S.ball([0,0,0],.25,'gold');S.ring([0,0,0],.75,'xz','phys',2);S.ring([0,0,0],1.15,'xz','good',2);S.ball([Math.cos(q)*.75,0,Math.sin(q)*.75],.09,'accent');}
    else if(k==='field'){S.ball([0,0,0],.22,'gold');for(var a=0;a<8;a++){var ang=a*Math.PI/4;S.arrow([.35*Math.cos(ang),0,.35*Math.sin(ang)],[1.1*Math.cos(ang),0,1.1*Math.sin(ang)],'phys',1.7);}S.ring([0,0,0],.45,'xz','good',1.2);}
    else{S.box([0,0,0],[.8*z,.6*z,.7*z],'phys');S.arrow([0,.35,0],[.9,.35,0],'good',2);S.arrow([0,-.35,0],[0,-.95,0],'warn',2);}
   }else if(ch.subject==='chemistry'){
    if(k==='organic'||k==='complex'){var count=k==='complex'?6:5;for(var b=0;b<count;b++){var an=b*Math.PI*2/count;var x=Math.cos(an)*.75*z,y=Math.sin(an)*.55*z;S.rod([0,0,0],[x,y,0],.035,'muted');S.ball([x,y,0],.16,k==='complex'?'good':'phys');}S.ball([0,0,0],.23,'gold');S.text([0,.95,0],k==='complex'?'Central ion':'Molecular centre','ink',9,'center',true);}
    else if(k==='cell'){S.box([-.45,0,0],[.16,1,.55],'phys');S.box([.45,0,0],[.16,1,.55],'good');S.rod([-.45,.55,0],[.45,.55,0],.035,'gold');S.text([0,.85,0],'e⁻ flow','ink',10,'center',true);}
    else if(k==='kinetics'){for(var p=0;p<8;p++){var a=p*2.4;S.ball([Math.sin(a+q)*.85,Math.cos(a*1.3+q)*.5,Math.sin(a*.7)*.65],.09,'phys');}S.box([0,-.55,0],[1.8,.08,1.3],'muted');}
    else{S.box([0,-.05,0],[1.5,1.1,1.05],'phys');for(var p2=0;p2<7;p2++)S.ball([-.5+(p2%4)*.32,.2+Math.floor(p2/4)*.35,0],.08,'gold');}
   }else{
    if(k==='geometry'){S.axes(1.4,['x','y','z']);S.arrow([0,0,0],[.9,.7,.8],'phys',3);S.ball([.9,.7,.8],.09,'gold');}
    else if(k==='matrix'){for(var r=0;r<2;r++)for(var c=0;c<2;c++)S.box([-.45+c*.9,.35-r*.7,0],[.65,.5,.12],(r+c)%2?'good':'phys');}
    else if(k==='calculus'){S.axes(1.4,['x','f(x)','z']);var pts=[];for(var p3=0;p3<=24;p3++){var x=-1.2+p3/10;pts.push([x,.35*x*x-.25,0]);}S.path(pts,'phys',3);S.ball([0,-.25,0],.09,'gold');}
    else if(k==='probability'){S.box([0,0,0],[1.2,1.1,.8],'phys');for(var p4=0;p4<8;p4++)S.ball([-.4+(p4%4)*.27,-.25+Math.floor(p4/4)*.5,.45],.08,'gold');}
    else if(k==='trig'){S.ring([0,0,0],1,'xz','phys',2);S.rod([0,0,0],[Math.cos(q),0,Math.sin(q)],.035,'gold');S.ball([Math.cos(q),0,Math.sin(q)],.09,'good');}
    else{S.box([0,0,0],[1.2,.8,.8],'phys');S.arrow([-1,.5,0],[1,.5,0],'good',2);}
   }
   S.hud(.5,.92,title.slice(0,46),'accent',10,'center',true);
  }};
 });
});
w.VENU_CLASS12_VISUALS={enabled:true,subjects:['physics','chemistry','maths'],paired:true};
})(window);
