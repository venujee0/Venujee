/* Topic-matched 2D visual fallback: every numbered topic section receives a labelled schematic
   when its authored DG key is absent. Curves use mathematically appropriate families per topic. */
(function(){
'use strict';
var CH=window.VENU_CHAPTERS_DATA||[],DG=window.VENU_DG||{};
var esc=function(s){return String(s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});};
function svg(title,hiTitle,body){return function(lang){return '<svg class="diagram2d" viewBox="0 0 680 340" role="img" aria-label="'+esc(lang==='hi'?hiTitle:title)+'"><rect x="5" y="5" width="670" height="330" rx="14" fill="#fff" stroke="#cbd5e1"/>'+body+'</svg>';};}
function axes(){var s='<path d="M70 170H620M340 30V305" stroke="#334155" stroke-width="2"/>';for(var x=100;x<=600;x+=50)s+='<path d="M'+x+' 165V175" stroke="#94a3b8"/>';for(var y=45;y<=295;y+=50)s+='<path d="M335 '+y+'H345" stroke="#94a3b8"/>';return s+'<text x="625" y="175">x</text><text x="350" y="28">y</text><text x="348" y="188">O</text>';}
function curve(kind){
 var a=axes();
 if(kind==='line')return a+'<path d="M105 270L575 65" fill="none" stroke="#2563eb" stroke-width="4"/><text x="500" y="55">y=mx+c</text>';
 if(kind==='parabola')return a+'<path d="M180 55Q340 420 500 55" fill="none" stroke="#2563eb" stroke-width="4"/><text x="510" y="60">y=x²</text>';
 if(kind==='abs')return a+'<path d="M150 45L340 170L530 45" fill="none" stroke="#059669" stroke-width="4"/><text x="535" y="45">|x|</text>';
 if(kind==='reciprocal')return a+'<path d="M95 45Q165 110 245 150M435 190Q520 230 590 295M95 295Q165 230 245 190M435 150Q520 110 590 45" fill="none" stroke="#2563eb" stroke-width="3"/><path d="M340 30V305M70 170H620" stroke="#dc2626" stroke-dasharray="5 5"/><text x="520" y="45">1/x</text>';
 if(kind==='sine')return a+'<path d="M70 170Q105 45 140 170T210 170T280 170T350 170T420 170T490 170T560 170T620 170" fill="none" stroke="#2563eb" stroke-width="3"/><text x="600" y="150">sin x</text><text x="130" y="195">π/2</text><text x="275" y="195">π</text><text x="420" y="195">3π/2</text><text x="555" y="195">2π</text>';
 if(kind==='cosine')return a+'<path d="M70 70Q105 170 140 270T210 270T280 170T350 70T420 70T490 170T560 270T620 270" fill="none" stroke="#059669" stroke-width="3"/><text x="570" y="285">cos x</text>';
 if(kind==='tan')return a+'<path d="M95 270Q165 170 225 70M455 270Q515 170 585 70" fill="none" stroke="#d97706" stroke-width="3"/><path d="M230 30V305M450 30V305" stroke="#dc2626" stroke-dasharray="6 5"/><text x="230" y="25">−π/2</text><text x="445" y="25">π/2</text><text x="545" y="60">tan x</text>';
 if(kind==='exp')return a+'<path d="M100 285Q220 280 300 235T560 45" fill="none" stroke="#2563eb" stroke-width="4"/><text x="520" y="35">aˣ</text>';
 if(kind==='log')return a+'<path d="M380 285Q390 220 420 180T580 55" fill="none" stroke="#059669" stroke-width="4"/><path d="M340 30V305" stroke="#dc2626" stroke-dasharray="5 5"/><text x="555" y="45">logₐx</text>';
 if(kind==='limit')return a+'<path d="M120 260Q250 260 340 170T560 65" fill="none" stroke="#2563eb" stroke-width="4"/><path d="M340 170V305" stroke="#d97706" stroke-dasharray="5 5"/><circle cx="340" cy="170" r="7" fill="#dc2626"/><text x="350" y="160">limit point</text>';
 if(kind==='tangent')return a+'<path d="M120 270Q260 35 430 180T590 80" fill="none" stroke="#2563eb" stroke-width="4"/><path d="M225 80L455 250" stroke="#dc2626" stroke-width="3"/><circle cx="340" cy="165" r="6" fill="#0f172a"/><text x="460" y="245">tangent</text>';
 if(kind==='circle')return a+'<circle cx="340" cy="170" r="95" fill="#dbeafe" fill-opacity=".45" stroke="#2563eb" stroke-width="4"/><path d="M340 170L435 170" stroke="#dc2626" stroke-width="3"/><text x="390" y="155">r</text>';
 if(kind==='ellipse')return a+'<ellipse cx="340" cy="170" rx="190" ry="95" fill="#dbeafe" fill-opacity=".35" stroke="#2563eb" stroke-width="4"/><circle cx="255" cy="170" r="5" fill="#dc2626"/><circle cx="425" cy="170" r="5" fill="#dc2626"/><text x="250" y="150">F₁</text><text x="430" y="150">F₂</text>';
 if(kind==='hyperbola')return a+'<path d="M340 170Q365 65 590 35M340 170Q365 275 590 305M340 170Q315 65 90 35M340 170Q315 275 90 305" fill="none" stroke="#2563eb" stroke-width="4"/><path d="M80 25L600 315M80 315L600 25" stroke="#d97706" stroke-dasharray="6 5"/>';
 return a+'<path d="M140 250L340 70L540 250Z" fill="#dbeafe" stroke="#2563eb" stroke-width="3"/>';
}
function venn(){return '<rect x="95" y="45" width="490" height="245" rx="12" fill="#f8fafc" stroke="#64748b" stroke-width="2"/><circle cx="285" cy="165" r="95" fill="#93c5fd" fill-opacity=".55" stroke="#2563eb" stroke-width="3"/><circle cx="395" cy="165" r="95" fill="#86efac" fill-opacity=".55" stroke="#059669" stroke-width="3"/><text x="235" y="160" font-size="24">A</text><text x="445" y="160" font-size="24">B</text><text x="340" y="315" text-anchor="middle">A ∩ B · A ∪ B · A − B</text>';}
function mapping(){return '<g fill="#dbeafe" stroke="#2563eb" stroke-width="2"><rect x="110" y="65" width="150" height="210" rx="12"/><rect x="420" y="65" width="150" height="210" rx="12"/></g><g font-size="21" text-anchor="middle"><text x="185" y="105">Domain</text><text x="495" y="105">Codomain</text><text x="185" y="150">1</text><text x="185" y="200">2</text><text x="185" y="250">3</text><text x="495" y="150">a</text><text x="495" y="200">b</text><text x="495" y="250">c</text></g><path d="M220 145L460 145M220 195L460 245M220 245L460 195" stroke="#059669" stroke-width="3"/>';}
function tree(){return '<g stroke="#64748b" stroke-width="2" fill="none"><path d="M340 55L190 145M340 55L490 145M190 145L115 240M190 145L265 240M490 145L415 240M490 145L565 240"/></g><g fill="#dbeafe" stroke="#2563eb" stroke-width="2"><circle cx="340" cy="55" r="24"/><circle cx="190" cy="145" r="24"/><circle cx="490" cy="145" r="24"/><circle cx="115" cy="240" r="20"/><circle cx="265" cy="240" r="20"/><circle cx="415" cy="240" r="20"/><circle cx="565" cy="240" r="20"/></g><text x="340" y="315" text-anchor="middle">Branching choices / outcomes</text>';}
function slots(){return '<g fill="#dbeafe" stroke="#2563eb" stroke-width="2"><rect x="65" y="95" width="115" height="95" rx="10"/><rect x="205" y="95" width="115" height="95" rx="10"/><rect x="345" y="95" width="115" height="95" rx="10"/><rect x="485" y="95" width="115" height="95" rx="10"/></g><g font-size="22" text-anchor="middle"><text x="122" y="150">n</text><text x="262" y="150">n−1</text><text x="402" y="150">n−2</text><text x="542" y="150">…</text></g><text x="340" y="250" text-anchor="middle" font-size="23">nPr = n(n−1)…(n−r+1)</text>';}
function discrete(){return '<path d="M75 265H610M90 285V35" stroke="#334155" stroke-width="2"/><path d="M130 225L220 195L310 165L400 135L490 105L580 75" fill="none" stroke="#2563eb" stroke-width="2" stroke-dasharray="5 5"/><g fill="#2563eb"><circle cx="130" cy="225" r="7"/><circle cx="220" cy="195" r="7"/><circle cx="310" cy="165" r="7"/><circle cx="400" cy="135" r="7"/><circle cx="490" cy="105" r="7"/><circle cx="580" cy="75" r="7"/></g><text x="530" y="55">aₙ</text><text x="610" y="285">n</text>';}
function stats(){return '<path d="M75 275H610M90 290V35" stroke="#334155" stroke-width="2"/><g fill="#93c5fd" stroke="#2563eb" stroke-width="2"><rect x="135" y="205" width="55" height="70"/><rect x="190" y="150" width="55" height="125"/><rect x="245" y="85" width="55" height="190"/><rect x="300" y="115" width="55" height="160"/><rect x="355" y="185" width="55" height="90"/><rect x="410" y="225" width="55" height="50"/></g><path d="M135 255L217 210L272 140L327 95L382 75L465 55" fill="none" stroke="#059669" stroke-width="3"/><text x="500" y="45">frequency</text>';}
function sampleSpace(){return '<rect x="100" y="55" width="480" height="235" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/><g fill="#dbeafe" stroke="#2563eb"><rect x="130" y="85" width="95" height="70"/><rect x="240" y="85" width="95" height="70"/><rect x="350" y="85" width="95" height="70"/><rect x="460" y="85" width="95" height="70"/><rect x="130" y="175" width="95" height="70"/><rect x="240" y="175" width="95" height="70"/><rect x="350" y="175" width="95" height="70"/><rect x="460" y="175" width="95" height="70"/></g><g font-size="22" text-anchor="middle"><text x="177" y="130">1</text><text x="287" y="130">2</text><text x="397" y="130">3</text><text x="507" y="130">4</text><text x="177" y="220">5</text><text x="287" y="220">6</text><text x="397" y="220">…</text><text x="507" y="220">n</text></g>';}
function choose(ch,title,index){
 var t=title.toLowerCase();
 if(ch===1)return /interval|number line|bound/.test(t)?curve('line'):venn();
 if(ch===2)return /cartesian|ordered pair|relation|domain|range|mapping/.test(t)?mapping():/log/.test(t)?curve('log'):/exponential/.test(t)?curve('exp'):/rational/.test(t)?curve('reciprocal'):/absolute/.test(t)?curve('abs'):curve(index%3===0?'parabola':'line');
 if(ch===3)return /tangent|tan|cot/.test(t)?curve('tan'):/cos/.test(t)?curve('cosine'):curve('sine');
 if(ch===4)return /quadratic|parabola|root/.test(t)?curve('parabola'):curve('line')+'<circle cx="420" cy="90" r="5" fill="#dc2626"/><text x="435" y="85">a+bi</text>';
 if(ch===5)return /two.variable|half.plane|feasible|boundary/.test(t)?curve('line')+'<path d="M150 260L430 260L430 90Z" fill="#93c5fd" fill-opacity=".35"/>':curve('line')+'<circle cx="170" cy="170" r="8" fill="#dc2626"/>';
 if(ch===6)return /circular/.test(t)?'<circle cx="340" cy="160" r="100" fill="none" stroke="#2563eb" stroke-width="4"/><g fill="#dcfce7" stroke="#059669"><circle cx="340" cy="60" r="22"/><circle cx="435" cy="130" r="22"/><circle cx="400" cy="250" r="22"/><circle cx="280" cy="250" r="22"/><circle cx="245" cy="130" r="22"/></g><text x="340" y="315" text-anchor="middle">(n−1)! after fixing one seat</text>':/combination|selection/.test(t)?venn():/factorial|permutation|slot/.test(t)?slots():tree();
 if(ch===7)return /pascal|coefficient/.test(t)?'<g font-size="21" text-anchor="middle"><text x="340" y="55">1</text><text x="300" y="105">1</text><text x="380" y="105">1</text><text x="260" y="155">1</text><text x="340" y="155">2</text><text x="420" y="155">1</text><text x="220" y="205">1</text><text x="300" y="205">3</text><text x="380" y="205">3</text><text x="460" y="205">1</text></g>':slots();
 if(ch===8)return discrete();
 if(ch===9)return /distance|foot|reflection/.test(t)?curve('line')+'<path d="M350 95L350 170" stroke="#dc2626" stroke-width="3" stroke-dasharray="5 4"/><circle cx="350" cy="95" r="7" fill="#dc2626"/>':curve('line');
 if(ch===10)return /ellipse/.test(t)?curve('ellipse'):/hyperbola/.test(t)?curve('hyperbola'):/parabola/.test(t)?curve('parabola'):curve('circle');
 if(ch===11)return '<path d="M150 265L480 265L560 205M150 265L150 75M150 75L480 75L560 15M480 265V75M560 205V15" fill="#dbeafe" fill-opacity=".35" stroke="#64748b" stroke-width="2"/><path d="M150 265L430 105" stroke="#dc2626" stroke-width="4"/><circle cx="430" cy="105" r="7" fill="#dc2626"/><text x="440" y="95">P(x,y,z)</text><text x="340" y="315" text-anchor="middle">Projection onto coordinate planes</text>';
 if(ch===12)return /limit|continuity/.test(t)?curve('limit'):curve('tangent');
 if(ch===13)return stats();
 if(ch===14)return /tree|conditional|bayes|multiplication/.test(t)?tree():/event|union|complement|mutually/.test(t)?venn():sampleSpace();
 return axes();
}
CH.forEach(function(ch){
 var n=Number(ch.ord),count=0;
 (ch.sections||[]).forEach(function(s,i){
  var heading=(s.h&&s.h.en)||'';
  if(!/^\s*\d+(?:\.\d+)?\s+/.test(heading))return;
  if(s.dg&&DG[s.dg])return;
  var key='topic_auto_'+n+'_'+i;
  DG[key]=svg(heading,(s.h&&s.h.hi)||heading,choose(n,heading,i));
  s.dg=key;count++;
 });
 ch._topicDiagramFallbacks=count;
});
})();