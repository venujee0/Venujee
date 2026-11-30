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
 if(kind==='sine'||kind==='cosine'){
  var d='';for(var si=0;si<=100;si++){var theta=2*Math.PI*si/100,xp=70+550*si/100,yp=170-110*(kind==='sine'?Math.sin(theta):Math.cos(theta));d+=(si?'L':'M')+xp.toFixed(2)+' '+yp.toFixed(2);}
  return a+'<path d="'+d+'" fill="none" stroke="'+(kind==='sine'?'#2563eb':'#059669')+'" stroke-width="3"/><g font-size="14" text-anchor="middle"><text x="70" y="195">0</text><text x="207.5" y="195">π/2</text><text x="345" y="195">π</text><text x="482.5" y="195">3π/2</text><text x="620" y="195">2π</text></g><text x="570" y="'+(kind==='sine'?'55':'285')+'">'+(kind==='sine'?'sin x':'cos x')+'</text>';
 }

 if(kind==='tan'){
  var paths=[],segments=[[0.035,Math.PI/2-0.035],[Math.PI/2+0.035,3*Math.PI/2-0.035],[3*Math.PI/2+0.035,2*Math.PI-0.035]];for(var seg=0;seg<segments.length;seg++){var lo=segments[seg][0],hi=segments[seg][1],td='';for(var ti=0;ti<=55;ti++){var th=lo+(hi-lo)*ti/55,tx=70+550*th/(2*Math.PI),ty=170-72*Math.tan(th);ty=Math.max(35,Math.min(305,ty));td+=(ti?'L':'M')+tx.toFixed(2)+' '+ty.toFixed(2);}paths.push('<path d="'+td+'" fill="none" stroke="#d97706" stroke-width="3"/>');}
  return a+paths.join('')+'<path d="M207.5 30V305M482.5 30V305" stroke="#dc2626" stroke-dasharray="6 5"/><g font-size="14" text-anchor="middle"><text x="70" y="195">0</text><text x="207.5" y="25">π/2</text><text x="345" y="195">π</text><text x="482.5" y="25">3π/2</text><text x="620" y="195">2π</text></g><text x="560" y="55">tan x</text>';
 }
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

function argand(){return '<path d="M70 170H610M340 30V305" stroke="#334155" stroke-width="2"/><circle cx="340" cy="170" r="95" fill="#dbeafe" fill-opacity=".25" stroke="#94a3b8" stroke-width="2"/><path d="M340 170L445 90" stroke="#2563eb" stroke-width="4"/><circle cx="445" cy="90" r="7" fill="#dc2626"/><path d="M445 90V170H340" stroke="#059669" stroke-width="2" stroke-dasharray="5 4"/><text x="455" y="82">z=a+bi</text><text x="390" y="188">a</text><text x="450" y="135">b</text><text x="350" y="185">O</text>';}
function geometric(){return '<path d="M75 265H610M90 290V35" stroke="#334155" stroke-width="2"/><path d="M120 250L190 230L260 195L330 145L400 90L470 55L540 40" stroke="#2563eb" stroke-width="3" fill="none"/><g fill="#2563eb"><circle cx="120" cy="250" r="6"/><circle cx="190" cy="230" r="6"/><circle cx="260" cy="195" r="6"/><circle cx="330" cy="145" r="6"/><circle cx="400" cy="90" r="6"/><circle cx="470" cy="55" r="6"/></g><text x="540" y="30">GP · a rⁿ⁻¹</text>';}
function boxplot(){return '<path d="M80 165H610" stroke="#334155" stroke-width="2"/><path d="M140 165H540M140 125V205M540 125V205" stroke="#2563eb" stroke-width="3"/><rect x="250" y="105" width="170" height="120" fill="#dbeafe" stroke="#2563eb" stroke-width="3"/><path d="M330 105V225" stroke="#dc2626" stroke-width="4"/><g font-size="17" text-anchor="middle"><text x="140" y="245">Min</text><text x="250" y="245">Q₁</text><text x="330" y="245">Median</text><text x="420" y="245">Q₃</text><text x="540" y="245">Max</text></g>';}
function scatter(){return '<path d="M70 265H610M90 290V35" stroke="#334155" stroke-width="2"/><g fill="#2563eb"><circle cx="130" cy="245" r="6"/><circle cx="190" cy="225" r="6"/><circle cx="250" cy="185" r="6"/><circle cx="310" cy="175" r="6"/><circle cx="370" cy="135" r="6"/><circle cx="430" cy="105" r="6"/><circle cx="500" cy="70" r="6"/></g><path d="M110 255L530 55" stroke="#059669" stroke-width="3"/><text x="520" y="35">positive correlation</text>';}

function authoredKey(ch,t){
 if(ch===1){
  if(/what is a set|set definition/.test(t))return 'math1_definition';
  if(/standard sets/.test(t))return 'math1_number_sets';
  if(/ways of writing|roster|set.builder/.test(t))return 'math1_roster';
  if(/types of sets/.test(t))return 'math1_types';
  if(/subsets/.test(t)&&/counting|power set/.test(t))return 'math1_power_set';
  if(/subsets/.test(t))return 'math1_subsets';
  if(/interval/.test(t))return 'math1_intervals';
  if(/universal set|venn/.test(t))return 'math1_venn';
  if(/operations on sets/.test(t))return 'math1_operations';
  if(/laws of set algebra/.test(t))return 'math1_laws';
  if(/proof|element method/.test(t))return 'math1_element_proof';
  if(/cardinality bounds/.test(t))return 'math1_feasibility';
  if(/cardinality|inclusion/.test(t))return 'math1_cardinality';
  if(/three sets/.test(t))return 'math1_three_sets';
  if(/survey/.test(t))return 'math1_survey';
  if(/maximum and minimum/.test(t))return 'math1_bounds';
  if(/advanced counting/.test(t))return 'math1_advanced_counting';
  if(/common mistakes/.test(t))return 'math1_common_mistakes';
  if(/practice exercise/.test(t))return 'math1_practice';
  if(/answers and solutions/.test(t))return 'math1_solutions';
  if(/empty set|singleton/.test(t))return 'math1_empty_set';
  if(/quick visual proof/.test(t))return 'math1_power_tree';
  if(/disjoint|overlapping|equivalent/.test(t))return 'math1_disjoint';
 }
 if(ch===2){
  if(/ordered pairs/.test(t))return 'math2_ordered';
  if(/cartesian product/.test(t)&&/number of elements/.test(t))return 'math2_count';
  if(/cartesian product/.test(t))return 'math2_cartesian';
  if(/domain.*range.*relation|domain, codomain/.test(t))return 'math2_domainrange';
  if(/domain and range of a function/.test(t))return 'math2_domainfunction';
  if(/types of functions/.test(t))return 'math2_types';
  if(/composition/.test(t))return 'math2_composition';
  if(/algebra of functions/.test(t))return 'math2_algebra';
  if(/real-valued functions/.test(t))return 'math2_realgraphs';
  if(/graphs of functions/.test(t))return 'math2_graphs';
  if(/advanced relations and functions/.test(t))return 'math2_equivalence';
  if(/relations/.test(t))return 'math2_relation';
  if(/functions/.test(t))return 'math2_function';
 }
 if(ch===3){
  if(/angles and rotation/.test(t))return 'math3_angles_and_rotation';
  if(/degree measure/.test(t))return 'math3_degree_measure';
  if(/radian measure/.test(t))return 'math3_radian_measure';
  if(/degree.radian conversion/.test(t))return 'math3_degree_radian_conversion';
  if(/trigonometric ratios/.test(t))return 'math3_trigonometric_ratios';
  if(/unit circle/.test(t))return 'math3_unit_circle';
  if(/quadrant/.test(t))return 'math3_quadrant_signs';
  if(/standard.angle values/.test(t))return 'math3_standard_values';
  if(/six trigonometric functions/.test(t))return 'math3_six_functions';
  if(/domain and range/.test(t))return 'math3_domain_range';
  if(/periodicity/.test(t))return 'math3_periodicity';
  if(/even and odd/.test(t))return 'math3_even_odd';
  if(/allied angles/.test(t))return 'math3_allied_angles';
  if(/sum and difference/.test(t))return 'math3_sum_difference';
  if(/multiple.angle|half.angle/.test(t))return 'math3_multiple_half_angle';
  if(/trigonometric equations/.test(t))return 'math3_trigonometric_equations';
  if(/trigonometric graphs and identities/.test(t))return 'math3_sixgraphs_advanced';
 }
 if(ch===4){
  if(/imaginary unit/.test(t))return 'math4_imaginary_unit';
  if(/complex numbers in/.test(t))return 'math4_complex_form';
  if(/equality of complex/.test(t))return 'math4_equality';
  if(/addition and subtraction/.test(t))return 'math4_addition_subtraction';
  if(/multiplication/.test(t))return 'math4_multiplication';
  if(/division/.test(t))return 'math4_division';
  if(/integral powers/.test(t))return 'math4_powers';
  if(/square roots of negative/.test(t))return 'math4_negative_square_roots';
  if(/modulus/.test(t))return 'math4_modulus';
  if(/conjugate/.test(t))return 'math4_conjugate';
  if(/argand plane/.test(t))return 'math4_argand_plane';
  if(/polar form/.test(t))return 'math4_polar_form';
  if(/quadratic equations/.test(t))return 'math4_quadratic_equations';
  if(/complex roots/.test(t))return 'math4_complex_roots';
  if(/advanced complex/.test(t))return 'math4_locus';
 }
 if(ch===5){
  if(/meaning and symbols/.test(t))return 'math5_meaning';
  if(/properties of inequalities/.test(t))return 'math5_properties';
  if(/one variable/.test(t))return 'math5_one_variable';
  if(/compound inequalities/.test(t))return 'math5_compound_inequalities';
  if(/intervals/.test(t))return 'math5_intervals';
  if(/word problems/.test(t))return 'math5_word_problems';
  if(/two variables/.test(t))return 'math5_two_variable';
  if(/boundary lines/.test(t))return 'math5_boundary_lines';
  if(/half.planes/.test(t))return 'math5_half_planes';
  if(/testing points/.test(t))return 'math5_test_points';
  if(/systems/.test(t))return 'math5_systems';
  if(/feasible regions/.test(t))return 'math5_feasible_region';
  if(/advanced inequalities/.test(t))return 'math5_nonlinear';
 }
 return null;
}
function choose(ch,title,index){
 var t=String(title||'').toLowerCase();
 function numberLine(){return '<path d="M80 170H600" stroke="#334155" stroke-width="3"/><path d="M100 160V180M200 160V180M300 160V180M400 160V180M500 160V180" stroke="#334155" stroke-width="2"/><g font-size="17" text-anchor="middle"><text x="100" y="205">−2</text><text x="200" y="205">−1</text><text x="300" y="205">0</text><text x="400" y="205">1</text><text x="500" y="205">2</text></g>';}
 function halfPlane(){return axes()+'<path d="M115 285L570 285L570 55Z" fill="#93c5fd" fill-opacity=".35" stroke="#2563eb" stroke-width="3"/><text x="455" y="245">feasible region</text>';}
 function unitCircle(){return axes()+'<circle cx="340" cy="170" r="105" fill="#dbeafe" fill-opacity=".25" stroke="#2563eb" stroke-width="3"/><path d="M340 170L430 117" stroke="#dc2626" stroke-width="3"/><path d="M430 117V170H340" stroke="#059669" stroke-width="2" stroke-dasharray="5 4"/><path d="M380 170A40 40 0 0 0 374 150" fill="none" stroke="#d97706" stroke-width="3"/><text x="438" y="110">(cos θ, sin θ)</text><text x="370" y="160">θ</text>';}
 function triangle(){return '<path d="M140 270L530 270L330 65Z" fill="#dbeafe" fill-opacity=".5" stroke="#2563eb" stroke-width="3"/><path d="M330 65V270" stroke="#dc2626" stroke-width="2" stroke-dasharray="5 4"/><path d="M315 255H330V270" fill="none" stroke="#059669" stroke-width="2"/><text x="325" y="48">hypotenuse</text><text x="170" y="295">base</text><text x="345" y="190">height</text>';}
 function vector3(){return '<path d="M130 265L520 265M130 265L130 55M130 265L255 325" stroke="#334155" stroke-width="2"/><path d="M130 265L420 95" stroke="#dc2626" stroke-width="4"/><path d="M420 95L397 101L410 119Z" fill="#dc2626"/><path d="M420 95V265H130" stroke="#059669" stroke-width="2" stroke-dasharray="5 4"/><text x="430" y="90">v = (a,b,c)</text><text x="425" y="280">x</text><text x="110" y="48">z</text><text x="260" y="320">y</text>';}
 if(ch===1){
  if(/interval|number line|real line/.test(t))return numberLine()+'<path d="M200 170H500" stroke="#2563eb" stroke-width="7"/><circle cx="200" cy="170" r="7" fill="#fff" stroke="#2563eb" stroke-width="3"/><circle cx="500" cy="170" r="7" fill="#2563eb"/>';
  if(/venn|union|intersection|complement|difference|de morgan/.test(t))return venn();
  if(/subset|power set/.test(t))return tree();
  if(/element|roster|set.builder|cardinality|what is a set|set definition|set notation/.test(t))return '<rect x="100" y="70" width="480" height="210" rx="18" fill="#eff6ff" stroke="#2563eb" stroke-width="3"/><g fill="#dbeafe" stroke="#2563eb"><circle cx="210" cy="150" r="35"/><circle cx="340" cy="150" r="35"/><circle cx="470" cy="150" r="35"/></g><g font-size="22" text-anchor="middle"><text x="210" y="158">a</text><text x="340" y="158">b</text><text x="470" y="158">c</text></g><text x="340" y="245" text-anchor="middle">A = {a, b, c}</text>';
  return null;
 }
 if(ch===2){
  if(/ordered pair|cartesian product/.test(t))return axes()+'<path d="M340 170L470 85M470 85V170H340" fill="none" stroke="#059669" stroke-width="3"/><circle cx="470" cy="85" r="7" fill="#dc2626"/><text x="485" y="80">P(a,b)</text><text x="405" y="190">a</text><text x="350" y="125">b</text>';
  if(/mapping|domain|codomain|range|relation/.test(t))return mapping();
  if(/logarith/.test(t))return curve('log');
  if(/exponential/.test(t))return curve('exp');
  if(/rational|reciprocal/.test(t))return curve('reciprocal');
  if(/absolute.value|modulus function/.test(t))return curve('abs');
  if(/quadratic|polynomial|parabola/.test(t))return curve('parabola');
  if(/composition|composite|inverse function/.test(t))return mapping()+'<text x="340" y="315" text-anchor="middle">f ∘ g : x → g(x) → f(g(x))</text>';
  if(/graph|function/.test(t))return curve('line');
  return null;
 }
 if(ch===3){
  if(/sine.*cosine|cosine.*sine|sin.*cos/.test(t)){
   var sd='',cd='';for(var gi=0;gi<=100;gi++){var ga=2*Math.PI*gi/100,gx=70+550*gi/100;sd+=(gi?'L':'M')+gx.toFixed(2)+' '+(170-110*Math.sin(ga)).toFixed(2);cd+=(gi?'L':'M')+gx.toFixed(2)+' '+(170-110*Math.cos(ga)).toFixed(2);}
   return axes()+'<path d="'+sd+'" fill="none" stroke="#2563eb" stroke-width="3"/><path d="'+cd+'" fill="none" stroke="#059669" stroke-width="3"/><g font-size="14" text-anchor="middle"><text x="70" y="195">0</text><text x="207.5" y="195">π/2</text><text x="345" y="195">π</text><text x="482.5" y="195">3π/2</text><text x="620" y="195">2π</text></g><text x="565" y="50">sin x</text><text x="565" y="285">cos x</text>';
  }
  if(/unit circle|radian|angle|rotation/.test(t))return unitCircle();
  if(/tangent|cotangent|\btan\b|\bcot\b/.test(t))return curve('tan');
  if(/cosine|\bcos\b/.test(t))return curve('cosine');
  if(/sine|\bsin\b|trigonometric graph/.test(t))return curve('sine');
  if(/identity|sum.to.product|product.to.sum|triple.angle|double.angle/.test(t))return triangle()+'<text x="340" y="320" text-anchor="middle">sin²θ + cos²θ = 1 · angle identities</text>';
  if(/equation|general solution/.test(t))return unitCircle()+'<text x="340" y="320" text-anchor="middle">Solutions repeat every 2π</text>';
  return null;
 }
 if(ch===4){
  if(/argand|complex plane|imaginary unit|complex number|modulus|conjugate|polar form|cube roots|roots of unity/.test(t))return argand();
  if(/quadratic|root|discriminant|fundamental theorem/.test(t))return curve('parabola')+'<text x="340" y="320" text-anchor="middle">Real roots = x-axis intersections</text>';
  if(/locus|triangle inequality|geometry/.test(t))return unitCircle();
  return null;
 }
 if(ch===5){
  if(/two.variable|two variable|half.plane|feasible|boundary|linear programming/.test(t))return halfPlane();
  if(/number line|interval|solution set|one.variable|one variable/.test(t))return numberLine()+'<path d="M200 170H500" stroke="#2563eb" stroke-width="7"/><circle cx="200" cy="170" r="7" fill="#fff" stroke="#2563eb" stroke-width="3"/><path d="M500 170L485 160V180Z" fill="#2563eb"/>';
  if(/inequalit|constraint|shading/.test(t))return halfPlane();
  return null;
 }
 if(ch===6){
  if(/circular/.test(t))return '<circle cx="340" cy="160" r="100" fill="none" stroke="#2563eb" stroke-width="4"/><g fill="#dcfce7" stroke="#059669"><circle cx="340" cy="60" r="22"/><circle cx="435" cy="130" r="22"/><circle cx="400" cy="250" r="22"/><circle cx="280" cy="250" r="22"/><circle cx="245" cy="130" r="22"/></g><text x="340" y="315" text-anchor="middle">(n−1)! after fixing one seat</text>';
  if(/combination|selection|choose/.test(t))return venn()+'<text x="340" y="315" text-anchor="middle">Order does not matter</text>';
  if(/factorial|permutation|slot|arrangement|repetition/.test(t))return slots();
  if(/counting|fundamental principle|tree|outcome/.test(t))return tree();
  return null;
 }
 if(ch===7){
  if(/pascal/.test(t))return '<g font-size="21" text-anchor="middle"><text x="340" y="55">1</text><text x="300" y="105">1</text><text x="380" y="105">1</text><text x="260" y="155">1</text><text x="340" y="155">2</text><text x="420" y="155">1</text><text x="220" y="205">1</text><text x="300" y="205">3</text><text x="380" y="205">3</text><text x="460" y="205">1</text></g>';
  if(/general term|middle term|constant term|coefficient|binomial|expansion|greatest term/.test(t))return slots()+'<text x="340" y="315" text-anchor="middle">Tᵣ₊₁ = ⁿCᵣ aⁿ⁻ʳ bʳ</text>';
  return null;
 }
 if(ch===8){
  if(/geometric|\bgp\b|common ratio|infinite series/.test(t))return geometric();
  if(/arithmetic|\bap\b|common difference/.test(t))return discrete()+'<text x="340" y="315" text-anchor="middle">aₙ = a + (n−1)d</text>';
  if(/sigma|summation|special sums|series|sequence|recurrence|fibonacci/.test(t))return discrete();
  return null;
 }
 if(ch===9){
  if(/distance|foot|reflection|perpendicular/.test(t))return curve('line')+'<path d="M350 95L350 170" stroke="#dc2626" stroke-width="3" stroke-dasharray="5 4"/><circle cx="350" cy="95" r="7" fill="#dc2626"/><text x="365" y="120">perpendicular</text>';
  if(/slope|inclination|angle between|parallel|intersection|concurr|point.slope|two.point|intercept|normal|general form|straight line|line family/.test(t))return curve('line');
  if(/triangle|centroid|orthocentre|circumcentre/.test(t))return triangle();
  if(/coordinate|cartesian/.test(t))return axes()+'<circle cx="430" cy="90" r="7" fill="#dc2626"/><text x="445" y="85">P(x₁,y₁)</text>';
  return null;
 }
 if(ch===10){
  if(/ellipse/.test(t))return curve('ellipse');
  if(/hyperbola/.test(t))return curve('hyperbola');
  if(/parabola/.test(t))return curve('parabola');
  if(/circle/.test(t))return curve('circle');
  if(/conic|focus|directrix|eccentricity|degenerate/.test(t))return curve('ellipse')+'<text x="340" y="315" text-anchor="middle">Focus · directrix · eccentricity</text>';
  return null;
 }
 if(ch===11){
  if(/skew|shortest distance|common perpendicular/.test(t))return '<path d="M115 255L520 255M180 65L180 300" stroke="#64748b" stroke-width="2"/><path d="M125 235L500 70" stroke="#2563eb" stroke-width="4"/><path d="M240 65L240 270" stroke="#dc2626" stroke-width="4"/><path d="M240 180L320 145" stroke="#059669" stroke-width="3" stroke-dasharray="5 4"/><text x="330" y="135">common perpendicular</text>';
  if(/direction cosine|direction ratio|vector/.test(t))return vector3();
  if(/section formula|midpoint|internal division|external division/.test(t))return '<path d="M120 210L560 70" stroke="#2563eb" stroke-width="4"/><circle cx="120" cy="210" r="7" fill="#059669"/><circle cx="560" cy="70" r="7" fill="#059669"/><circle cx="296" cy="154" r="8" fill="#dc2626"/><text x="105" y="240">A</text><text x="570" y="65">B</text><text x="285" y="135">P</text><text x="340" y="315" text-anchor="middle">AP : PB = m : n</text>';
  if(/plane|normal/.test(t))return '<path d="M140 250L430 250L570 150L280 150Z" fill="#93c5fd" fill-opacity=".4" stroke="#2563eb" stroke-width="3"/><path d="M350 200L350 65" stroke="#dc2626" stroke-width="4"/><path d="M350 65L338 85H362Z" fill="#dc2626"/><text x="365" y="70">normal vector n</text>';
  if(/coordinate|octant|axis|axes|projection/.test(t))return vector3();
  return null;
 }
 if(ch===12){
  if(/limit|continuity|one.sided|infinite/.test(t))return curve('limit');
  if(/implicit|product|quotient|chain|derivative|tangent|first principle/.test(t))return curve('tangent');
  if(/maximum|minimum|monotonic|increasing|decreasing|stationary|extremum/.test(t))return curve('parabola')+'<text x="340" y="315" text-anchor="middle">Stationary point: f′(x)=0</text>';
  return null;
 }
 if(ch===13){
  if(/quartile|median|box plot|boxplot|five.number/.test(t))return boxplot();
  if(/correlation|covariance|scatter/.test(t))return scatter();
  if(/ogive|cumulative frequency/.test(t))return '<path d="M75 275H610M90 290V35" stroke="#334155" stroke-width="2"/><path d="M110 265L210 245L310 200L410 130L520 70" fill="none" stroke="#2563eb" stroke-width="4"/><text x="520" y="45">cumulative frequency</text>';
  if(/histogram|frequency polygon|frequency|grouped|mean|variance|standard deviation|data|distribution/.test(t))return stats();
  return null;
 }
 if(ch===14){
  if(/tree|conditional|bayes|multiplication|total probability/.test(t))return tree();
  if(/event|union|complement|mutually|intersection/.test(t))return venn();
  if(/sample space|equally likely|dice|coin|random experiment|axiom|probability/.test(t))return sampleSpace();
  return null;
 }
 return null;
}
CH.forEach(function(ch){
 var n=Number(ch.ord),count=0,keyCounts={};
 (ch.sections||[]).forEach(function(s){if(s.dg&&DG[s.dg])keyCounts[s.dg]=(keyCounts[s.dg]||0)+1;});
 (ch.sections||[]).forEach(function(s,i){
  var heading=(s.h&&s.h.en)||'';
  if(!/^\s*\d+(?:\.\d+)*\s+/.test(heading))return;
  var exact=authoredKey(n,heading);
  if(exact&&DG[exact]){s.dg=exact;return;}
  if(s.dg&&DG[s.dg]&&keyCounts[s.dg]===1)return;
  var body=choose(n,heading,i);
  if(!body&&s.dg&&DG[s.dg])return;
  if(!body)return;
  var key='topic_auto_'+n+'_'+i;
  DG[key]=svg(heading,(s.h&&s.h.hi)||heading,body);
  s.dg=key;count++;
 });
 ch._topicDiagramFallbacks=count;
});
})();