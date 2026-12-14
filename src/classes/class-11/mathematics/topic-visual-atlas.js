/* Topic-matched 2D visual fallback: every numbered topic section receives a labelled schematic
   when its authored DG key is absent. Curves use mathematically appropriate families per topic. */
(function(){
'use strict';
var CH=window.VENU_CHAPTERS_DATA||[],DG=window.VENU_DG||{};
var esc=function(s){return String(s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});};
var HI_TEXT=[
 ['Lower and upper bounds','न्यूनतम और अधिकतम सीमाएँ'],['Check: lower bound ≤ upper bound','जाँचें: न्यूनतम सीमा ≤ अधिकतम सीमा'],['Compare shape · domain · range · period','आकृति · प्रांत · परिसर · आवर्त की तुलना करें'],
 ['Order matters · nPᵣ','क्रम महत्त्वपूर्ण · nPᵣ'],['Repeated objects: n!/(p!q!…)','दोहराई वस्तुएँ: n!/(p!q!…)'],['Use blocks and gaps for restrictions','प्रतिबंधों के लिए ब्लॉक और रिक्त स्थान उपयोग करें'],['Forbidden pair / required member','निषिद्ध युग्म / आवश्यक सदस्य'],['Count total − invalid cases','कुल − अमान्य स्थितियाँ'],['Fixed seat','एक स्थान स्थिर रखें'],['Choose r of n','n में से r चुनें'],['Practice routine: model → calculate → check','अभ्यास क्रम: मॉडल → गणना → जाँच'],
 ['Add adjacent entries to obtain the next row','अगली पंक्ति के लिए आसन्न पद जोड़ें'],['Odd n: one middle term · Even n: two','विषम n: एक मध्य पद · सम n: दो मध्य पद'],['Match the exponent of x','x की घात का मिलान करें'],['Set the total exponent equal to zero','कुल घात शून्य के बराबर रखें'],['Locate the largest adjacent term ratio crossing 1','1 को पार करने वाले आसन्न पदों का अनुपात देखें'],['Evaluate the expansion at special values','विशेष मानों पर प्रसार का मान निकालें'],['Translate the condition into a coefficient equation','शर्त को गुणांक समीकरण में बदलें'],
 ['Constant first difference d','स्थिर प्रथम अंतर d'],['Pair first + last, second + second-last','पहला + अंतिम, दूसरा + अंतिम से दूसरा पद जोड़ें'],['AM ≥ GM for positive numbers','धनात्मक संख्याओं के लिए AM ≥ GM'],['Compare additive and multiplicative growth','योगात्मक और गुणात्मक वृद्धि की तुलना करें'],['growth','वृद्धि'],['decay','क्षय'],['Class interval → class mark → frequency','वर्ग अंतराल → वर्ग चिह्न → बारंबारता'],['Range = maximum − minimum','परास = अधिकतम − न्यूनतम'],['Average absolute distance from x̄','x̄ से औसत निरपेक्ष दूरी'],['Average absolute distance from M','M से औसत निरपेक्ष दूरी'],['Square each deviation from the mean','माध्य से प्रत्येक विचलन का वर्ग करें'],['Standard deviation is the square root of variance','मानक विचलन, प्रसरण का वर्गमूल है'],['Scale deviations to simplify arithmetic','गणना सरल करने के लिए विचलनों का पैमाना बदलें'],['Less-than ogive','निम्न संचयी आवृत्ति वक्र'],['Same centre · different spread','समान केंद्र · अलग-अलग फैलाव'],['Categorical vs numerical observations','श्रेणीगत और संख्यात्मक प्रेक्षण'],['Collinear points lie on one straight line','संरेख बिंदु एक ही सीधी रेखा पर होते हैं'],['Shortest distance is perpendicular','न्यूनतम दूरी लंबवत होती है'],['All three points lie on the same straight line','तीनों बिंदु एक ही सीधी रेखा पर हैं'],['Three medians meet at centroid G','तीनों माध्यिकाएँ केन्द्रक G पर मिलती हैं'],['Direction ratios are proportional components','दिशा अनुपात समानुपाती घटक हैं'],['Dot product of two direction vectors','दो दिशा सदिशों का डॉट गुणनफल'],['A fixed point and direction vector define the line','एक स्थिर बिंदु और दिशा सदिश रेखा निर्धारित करते हैं'],['Shortest distance along common perpendicular','उभयनिष्ठ लंब के अनुदिश न्यूनतम दूरी'],['Combine point, line and plane constraints','बिंदु, रेखा और तल की शर्तें साथ हल करें'],['Perpendicular foot H; reflection H is midpoint of PP′','लंबपाद H; प्रतिबिंब H, PP′ का मध्यबिंदु है'],['Distance from three perpendicular components','तीन परस्पर लंबवत घटकों से दूरी'],['Derivative = instantaneous rate / tangent slope','अवकलज = तात्कालिक दर / स्पर्शरेखा की ढाल'],['Left limit = right limit = f(a)','बायाँ सांत = दायाँ सांत = f(a)'],['Apply chain rule and domain restrictions','श्रृंखला नियम और प्रांत की शर्तें लागू करें'],['One event does not change the other','एक घटना दूसरी घटना को प्रभावित नहीं करती'],['Reverse the conditional probability','सशर्त प्रायिकता को उलटकर ज्ञात करें'],['Count arrangements or selections first','पहले विन्यास या चयन की संख्या गिनें'],['List outcomes before counting','गिनने से पहले सभी परिणाम लिखें'],['favourable outcomes / total outcomes','अनुकूल परिणाम / कुल परिणाम'],['Focus','नाभि'],['Directrix','नियता'],['Major axis','दीर्घ अक्ष'],['Minor axis','लघु अक्ष'],['Asymptotes','अनंतस्पर्शी'],['Tangent','स्पर्शरेखा'],['Normal','अभिलंब'],['Chord','जीवा'],['Radical axis','मूलाक्ष'],['Focal chord','नाभीय जीवा'],['Pair of lines','रेखाओं का युग्म'],['Foci lie on the transverse axis','नाभियाँ अनुप्रस्थ अक्ष पर स्थित होती हैं'],['Tangent ⟂ normal at the point','स्पर्शरेखा ⟂ बिंदु पर अभिलंब'],['Mean','माध्य'],['Median','माध्यिका'],['Mode','बहुलक'],['Read','पढ़ें'],['condition','शर्त'],['Choose','चुनें'],['Count','गिनें'],['cases','स्थितियाँ'],['Verify','जाँचें'],['answer','उत्तर'],['Outcome','परिणाम'],['Sample space','प्रतिदर्श समष्टि'],['line','रेखा'],['plane','तल'],['undefined','अपरिभाषित'],['zero','शून्य'],['positive','धनात्मक'],['negative','ऋणात्मक'],['Focus','फोकस'],['Directrix','नियता'],['Circle','वृत्त'],['Parabola','परवलय'],['Ellipse','दीर्घवृत्त'],['Hyperbola','अतिपरवलय'],['Tangent','स्पर्शरेखा'],['Normal','अभिलंब'],['Chord','जीवा'],['Intersection','प्रतिच्छेद'],['Distance','दूरी'],['Midpoint','मध्यबिंदु'],['Slope','ढाल'],['Major axis','दीर्घ अक्ष'],['Minor axis','लघु अक्ष'],['growth','वृद्धि'],['decay','क्षय'],['Domain','प्रांत'],['Range','परिसर'],['Mean','माध्य'],['Median','माध्यिका'],['Mode','बहुलक'],['Frequency','बारंबारता'],['perpendicular','लंबवत'],['parallel','समांतर'],['feasible region','संगत क्षेत्र'],['Practice routine','अभ्यास क्रम'],['Order matters','क्रम महत्त्वपूर्ण'],['Choose','चुनें'],['Count','गिनें'],['Read','पढ़ें'],['answer','उत्तर'],['point','बिंदु'],['Case A','स्थिति A'],['Case B','स्थिति B'],['choices','विकल्प'],['Mutually exclusive alternatives','परस्पर अपवर्जी विकल्प'],['Population','समष्टि'],['Sample','नमूना'],['Class interval','वर्ग-अंतराल'],['Class mark','वर्ग-चिह्न'],['Mode','बहुलक'],['Highest frequency','सर्वाधिक बारंबारता'],['Reference angle','संदर्भ कोण'],['Special triangles','विशेष त्रिभुज'],['Geometric meaning','ज्यामितीय अर्थ'],['Physical meaning','भौतिक अर्थ'],['Secant','छेदक'],['Derivative','अवकलज'],['Total','कुल'],['Euler line','एउलर रेखा'],['Incentre','अंतःकेन्द्र'],['Circumcentre','परिकेन्द्र'],['Orthocentre','लंबकेन्द्र'],['Centroid','केन्द्रक'],['tangent','स्पर्शरेखा'],['normal','अभिलंब'],['radical axis','मूलाक्ष']
];
function hindiBody(body){return String(body).replace(/(<text\b[^>]*>)([\s\S]*?)(<\/text>)/gi,function(all,open,label,close){var out=label;HI_TEXT.forEach(function(pair){out=out.split(pair[0]).join(pair[1]);});return open+out+close;});}
function svg(title,hiTitle,body){return function(lang){var content=lang==='hi'?hindiBody(body):body;return '<svg class="diagram2d" viewBox="0 0 680 340" role="img" aria-label="'+esc(lang==='hi'?hiTitle:title)+'"><rect x="5" y="5" width="670" height="330" rx="14" fill="#fff" stroke="#cbd5e1"/>'+content+'</svg>';};}
DG.math3_standard_values_visual=svg('Standard-angle values and special triangles','मानक कोणों के मान और विशेष त्रिभुज',"<circle cx=\"230\" cy=\"175\" r=\"95\" fill=\"#eff6ff\" stroke=\"#2563eb\" stroke-width=\"3\"/><path d=\"M120 175H340M230 55V295\" stroke=\"#334155\" stroke-width=\"2\"/><path d=\"M230 175L325 175M230 175L312 127M230 175L297 108M230 175L277.5 82.7M230 175L230 80M230 175L182.5 82.7M230 175L163 108M230 175L147.7 127M230 175L135 175\" stroke=\"#dc2626\" stroke-width=\"2.2\"/><g fill=\"#dc2626\"><circle cx=\"325\" cy=\"175\" r=\"4\"/><circle cx=\"312\" cy=\"127\" r=\"4\"/><circle cx=\"297\" cy=\"108\" r=\"4\"/><circle cx=\"277.5\" cy=\"82.7\" r=\"4\"/><circle cx=\"230\" cy=\"80\" r=\"4\"/></g><g font-size=\"15\" text-anchor=\"middle\"><text x=\"335\" y=\"166\">0°</text><text x=\"325\" y=\"119\">30°</text><text x=\"308\" y=\"96\">45°</text><text x=\"289\" y=\"73\">60°</text><text x=\"230\" y=\"65\">90°</text><text x=\"145\" y=\"164\">180°</text></g><g fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2\"><path d=\"M405 250L545 250L545 110Z\" fill-opacity=\".55\"/><path d=\"M405 250L545 250L475 128Z\" fill-opacity=\".55\"/></g><g font-size=\"17\" text-anchor=\"middle\"><text x=\"475\" y=\"285\">30–60–90 triangle</text><text x=\"475\" y=\"305\">45–45–90 triangle</text><text x=\"475\" y=\"70\">Special triangles</text></g>");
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
 t=String(t||'').toLowerCase();
 if(ch===1){
  if(/what is a set|set definition/.test(t))return 'math1_definition';
  if(/standard sets/.test(t))return 'math1_number_sets';
  if(/ways of writing|roster|set.builder/.test(t))return 'math1_roster';
  if(/types of sets/.test(t))return 'math1_types';
  if(/quick visual proof/.test(t))return 'math1_power_tree';
  if(/interval notation/.test(t))return 'math1_interval_inequality';
  if(/interval/.test(t))return 'math1_intervals';
  if(/subsets/.test(t)&&/counting|power set/.test(t))return 'math1_power_set';
  if(/subsets/.test(t))return 'math1_subsets';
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
  if(/equivalence relations/.test(t))return 'math2_equivalence';
  if(/one.one|onto|bijection|inverse functions/.test(t))return 'math2_bijection';
  if(/piecewise|modulus|signum|greatest.integer/.test(t))return 'math2_specialgraphs';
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
  if(/general solutions of trigonometric equations/.test(t))return 'math3_general_solutions';
  if(/product.to.sum|sum.to.product|trigonometric extrema/.test(t))return 'math3_productsum';
  if(/graphs of all six trigonometric functions/.test(t))return null;
  if(/angles and rotation/.test(t))return 'math3_angles_and_rotation';
  if(/degree measure/.test(t))return 'math3_degree_measure';
  if(/radian measure/.test(t))return 'math3_radian_measure';
  if(/degree.radian conversion/.test(t))return 'math3_degree_radian_conversion';
  if(/trigonometric ratios/.test(t))return 'math3_trigonometric_ratios';
  if(/unit circle/.test(t))return 'math3_unit_circle';
  if(/quadrant/.test(t))return 'math3_quadrant_signs';
  if(/standard.angle values/.test(t))return 'math3_standard_values_visual';
  if(/six trigonometric functions/.test(t))return 'math3_six_functions';
  if(/domain and range/.test(t))return 'math3_domain_range';
  if(/periodicity/.test(t))return 'math3_periodicity';
  if(/even and odd/.test(t))return 'math3_even_odd';
  if(/allied angles/.test(t))return 'math3_allied_angles';
  if(/sum and difference/.test(t))return 'math3_sum_difference';
  if(/multiple.angle|half.angle/.test(t))return 'math3_multiple_half_angle';
  if(/trigonometric equations/.test(t))return 'math3_trigonometric_equations';
  if(/trigonometric graphs and identities/.test(t))return null;
 }
 if(ch===4){
  if(/argument, principal argument|polar operations/.test(t))return null;
  if(/complex.plane geometry|loci|modulus inequalities/.test(t))return 'math4_locus';
  if(/square roots of complex numbers|quadratic.root analysis/.test(t))return 'math4_squareroots';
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
  if(/quadratic, rational and modulus inequalities/.test(t))return 'math5_nonlinear';
  if(/systems of inequalities, intersections/.test(t))return 'math5_systemcases';
  if(/unbounded regions, empty sets/.test(t))return 'math5_regions';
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
function topicSpecific(ch,t,index){
 t=String(t||'').toLowerCase();
 function tree(){return '<path d="M340 55L180 145M340 55L500 145M180 145L110 245M180 145L250 245M500 145L430 245M500 145L570 245" stroke="#2563eb" stroke-width="3" fill="none"/><g fill="#dbeafe" stroke="#2563eb"><circle cx="340" cy="55" r="22"/><circle cx="180" cy="145" r="22"/><circle cx="500" cy="145" r="22"/><circle cx="110" cy="245" r="18"/><circle cx="250" cy="245" r="18"/><circle cx="430" cy="245" r="18"/><circle cx="570" cy="245" r="18"/></g>';}
 function discrete(){return '<path d="M75 265H610M90 290V35" stroke="#334155" stroke-width="2"/><g fill="#2563eb"><circle cx="130" cy="225" r="7"/><circle cx="220" cy="190" r="7"/><circle cx="310" cy="155" r="7"/><circle cx="400" cy="120" r="7"/><circle cx="490" cy="85" r="7"/></g><path d="M130 225L220 190L310 155L400 120L490 85" stroke="#2563eb" stroke-dasharray="5 4" fill="none"/>';}
 function geometric(){return '<path d="M75 265H610M90 290V35" stroke="#334155" stroke-width="2"/><path d="M110 250Q250 240 330 180T580 40" stroke="#2563eb" stroke-width="4" fill="none"/>';}
 function vector3(){return '<path d="M130 260L520 260M130 260L130 45M130 260L245 320" stroke="#334155" stroke-width="2"/><path d="M130 260L420 90" stroke="#dc2626" stroke-width="4"/><path d="M420 90L420 260L130 260" stroke="#059669" stroke-dasharray="5 4" stroke-width="2" fill="none"/><text x="435" y="90">a,b,c</text>';}
 function stats(){return '<path d="M75 275H610M90 290V35" stroke="#334155" stroke-width="2"/><g fill="#93c5fd" stroke="#2563eb"><rect x="135" y="205" width="55" height="70"/><rect x="190" y="150" width="55" height="125"/><rect x="245" y="85" width="55" height="190"/><rect x="300" y="115" width="55" height="160"/><rect x="355" y="185" width="55" height="90"/></g>';}
 function boxplot(){return '<path d="M80 165H610" stroke="#334155" stroke-width="2"/><path d="M140 165H540M140 125V205M540 125V205" stroke="#2563eb" stroke-width="3"/><rect x="250" y="105" width="170" height="120" fill="#dbeafe" stroke="#2563eb" stroke-width="3"/><path d="M330 105V225" stroke="#dc2626" stroke-width="4"/>';}
 function sampleSpace(){return '<rect x="100" y="55" width="480" height="235" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/><g fill="#dbeafe" stroke="#2563eb"><rect x="130" y="85" width="95" height="70"/><rect x="240" y="85" width="95" height="70"/><rect x="350" y="85" width="95" height="70"/><rect x="460" y="85" width="95" height="70"/><rect x="130" y="175" width="95" height="70"/><rect x="240" y="175" width="95" height="70"/><rect x="350" y="175" width="95" height="70"/><rect x="460" y="175" width="95" height="70"/></g>';}
 function venn(){return '<rect x="95" y="45" width="490" height="245" rx="12" fill="#f8fafc" stroke="#64748b" stroke-width="2"/><circle cx="285" cy="165" r="95" fill="#93c5fd" fill-opacity=".55" stroke="#2563eb" stroke-width="3"/><circle cx="395" cy="165" r="95" fill="#86efac" fill-opacity=".55" stroke="#059669" stroke-width="3"/><text x="235" y="160">A</text><text x="445" y="160">B</text>';}
 var panel=function(label,formula){return '<rect x="90" y="55" width="500" height="220" rx="16" fill="#eff6ff" stroke="#2563eb" stroke-width="3"/><text x="340" y="115" text-anchor="middle" font-size="24">'+label+'</text><path d="M160 145H520" stroke="#64748b" stroke-width="2"/><text x="340" y="210" text-anchor="middle" font-size="22">'+formula+'</text>';};
 if(ch===4&&/argument, principal argument|polar operations/.test(t))return '<path d="M70 170H620M340 300V30" stroke="#334155" stroke-width="2"/><circle cx="340" cy="170" r="5" fill="#334155"/><path d="M340 170L500 70" stroke="#2563eb" stroke-width="4"/><path d="M420 170A80 80 0 0 0 405 126" stroke="#d97706" stroke-width="3" fill="none"/><circle cx="500" cy="70" r="7" fill="#dc2626"/><text x="515" y="65">z = a + ib</text><text x="415" y="155">θ</text><text x="340" y="315" text-anchor="middle">−π &lt; Arg(z) ≤ π</text>';
 if(ch===6){
  if(/factorial/.test(t))return '<g fill="#dbeafe" stroke="#2563eb" stroke-width="2"><rect x="95" y="65" width="85" height="70" rx="9"/><rect x="205" y="65" width="85" height="70" rx="9"/><rect x="315" y="65" width="85" height="70" rx="9"/><rect x="425" y="65" width="85" height="70" rx="9"/></g><g font-size="22" text-anchor="middle"><text x="137" y="108">4!</text><text x="247" y="108">4×3!</text><text x="357" y="108">4×3×2!</text><text x="467" y="108">24</text></g><text x="340" y="220" text-anchor="middle" font-size="23">n! = n(n−1)…2·1</text>';
  if(/permutations of distinct/.test(t))return '<g fill="#dbeafe" stroke="#2563eb" stroke-width="2"><rect x="75" y="90" width="100" height="75" rx="8"/><rect x="205" y="90" width="100" height="75" rx="8"/><rect x="335" y="90" width="100" height="75" rx="8"/><rect x="465" y="90" width="100" height="75" rx="8"/></g><g font-size="21" text-anchor="middle"><text x="125" y="135">n</text><text x="255" y="135">n−1</text><text x="385" y="135">n−2</text><text x="515" y="135">…</text></g><path d="M125 185H515" stroke="#059669" stroke-width="3"/><text x="340" y="245" text-anchor="middle" font-size="23">Order matters · nPᵣ</text>';
  if(/repeated objects|blocks and gaps/.test(t))return '<g fill="#fde68a" stroke="#d97706" stroke-width="2"><rect x="70" y="95" width="80" height="65"/><rect x="150" y="95" width="80" height="65"/><rect x="270" y="95" width="80" height="65"/><rect x="390" y="95" width="80" height="65"/><rect x="470" y="95" width="80" height="65"/></g><g font-size="21" text-anchor="middle"><text x="110" y="135">A</text><text x="190" y="135">A</text><text x="310" y="135">B</text><text x="430" y="135">C</text><text x="510" y="135">C</text></g><text x="340" y="225" text-anchor="middle" font-size="22">Repeated objects: n!/(p!q!…)</text><text x="340" y="265" text-anchor="middle">Use blocks and gaps for restrictions</text>';
  if(/restricted selections/.test(t))return '<g fill="#dcfce7" stroke="#059669" stroke-width="2"><circle cx="150" cy="105" r="28"/><circle cx="260" cy="105" r="28"/><circle cx="370" cy="105" r="28"/><circle cx="480" cy="105" r="28"/></g><path d="M115 170H515" stroke="#334155" stroke-width="2"/><rect x="185" y="195" width="310" height="55" rx="10" fill="#fee2e2" stroke="#dc2626"/><text x="340" y="230" text-anchor="middle" font-size="20">Forbidden pair / required member</text><text x="340" y="285" text-anchor="middle">Count total − invalid cases</text>';
  if(/circular/.test(t))return '<circle cx="340" cy="145" r="95" fill="none" stroke="#2563eb" stroke-width="4"/><g fill="#dcfce7" stroke="#059669" stroke-width="2"><circle cx="340" cy="50" r="22"/><circle cx="430" cy="115" r="22"/><circle cx="395" cy="230" r="22"/><circle cx="285" cy="230" r="22"/><circle cx="250" cy="115" r="22"/></g><path d="M340 85V110" stroke="#dc2626" stroke-width="3"/><text x="340" y="155" text-anchor="middle" font-size="19">Fix one seat</text><text x="340" y="290" text-anchor="middle">(n−1)! distinct rotations</text>';
  if(/combinations/.test(t))return '<g fill="#dbeafe" stroke="#2563eb" stroke-width="2"><circle cx="125" cy="100" r="25"/><circle cx="225" cy="100" r="25"/><circle cx="325" cy="100" r="25"/><circle cx="425" cy="100" r="25"/><circle cx="525" cy="100" r="25"/></g><path d="M225 145L325 205L425 145" stroke="#059669" stroke-width="3" fill="none"/><rect x="215" y="205" width="210" height="48" rx="10" fill="#dcfce7" stroke="#16a34a"/><text x="320" y="235" text-anchor="middle" font-size="20">Choose r of n</text><text x="320" y="290" text-anchor="middle">nCᵣ = n!/[r!(n−r)!]</text>';
  if(/practice exercise/.test(t))return '<g fill="#dbeafe" stroke="#2563eb" stroke-width="2"><rect x="45" y="100" width="125" height="75" rx="10"/><rect x="195" y="100" width="125" height="75" rx="10"/><rect x="345" y="100" width="125" height="75" rx="10"/><rect x="495" y="100" width="125" height="75" rx="10"/></g><g font-size="18" text-anchor="middle"><text x="107" y="130">Read</text><text x="107" y="153">condition</text><text x="257" y="130">Choose</text><text x="257" y="153">P or C</text><text x="407" y="130">Count</text><text x="407" y="153">cases</text><text x="557" y="130">Verify</text><text x="557" y="153">answer</text></g><path d="M170 138H195M320 138H345M470 138H495" stroke="#059669" stroke-width="3"/><text x="340" y="250" text-anchor="middle">Practice routine: model → calculate → check</text>';
  if(/addition principle|sum rule/.test(t))return '<g fill="#dbeafe" stroke="#2563eb" stroke-width="2"><rect x="75" y="85" width="190" height="90" rx="12"/><rect x="415" y="85" width="190" height="90" rx="12"/></g><g font-size="21" text-anchor="middle"><text x="170" y="120">Case A</text><text x="170" y="150">m choices</text><text x="510" y="120">Case B</text><text x="510" y="150">n choices</text></g><path d="M170 180L285 235M510 180L395 235" stroke="#059669" stroke-width="3"/><rect x="225" y="230" width="230" height="65" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/><text x="340" y="270" text-anchor="middle" font-size="24">m + n choices</text><text x="340" y="45" text-anchor="middle">Mutually exclusive alternatives</text>';
  if(/fundamental counting/.test(t))return tree();
  if(/jee advanced reasoning/.test(t))return '<path d="M340 55L180 140M340 55L500 140M180 140L105 245M180 140L255 245M500 140L425 245M500 140L575 245" stroke="#2563eb" stroke-width="3" fill="none"/><g fill="#dbeafe" stroke="#2563eb" stroke-width="2"><circle cx="340" cy="55" r="25"/><circle cx="180" cy="140" r="25"/><circle cx="500" cy="140" r="25"/><circle cx="105" cy="245" r="20"/><circle cx="255" cy="245" r="20"/><circle cx="425" cy="245" r="20"/><circle cx="575" cy="245" r="20"/></g><text x="340" y="315" text-anchor="middle">Split into disjoint cases; avoid double counting</text>';
 }
 if(ch===7){
  if(/pascal triangle/.test(t))return '<g font-size="23" text-anchor="middle"><text x="340" y="55">1</text><text x="290" y="105">1</text><text x="390" y="105">1</text><text x="240" y="155">1</text><text x="340" y="155" fill="#dc2626">2</text><text x="440" y="155">1</text><text x="190" y="205">1</text><text x="290" y="205">3</text><text x="390" y="205">3</text><text x="490" y="205">1</text></g><text x="340" y="270" text-anchor="middle">Add adjacent entries to obtain the next row</text>';
  if(/binomial theorem for/.test(t))return panel('(a+b)ⁿ','Σ ⁿCᵣ aⁿ⁻ʳ bʳ');
  if(/properties of binomial coefficients/.test(t))return '<path d="M90 105H590" stroke="#64748b" stroke-width="2"/><g fill="#dbeafe" stroke="#2563eb"><rect x="100" y="120" width="90" height="60"/><rect x="205" y="120" width="90" height="60"/><rect x="310" y="120" width="90" height="60"/><rect x="415" y="120" width="90" height="60"/></g><g font-size="19" text-anchor="middle"><text x="145" y="158">ⁿC₀</text><text x="250" y="158">ⁿC₁</text><text x="355" y="158">ⁿC₂</text><text x="460" y="158">ⁿCₙ</text></g><text x="340" y="245" text-anchor="middle" font-size="22">ⁿCᵣ = ⁿCₙ₋ᵣ</text>';
  if(/general term/.test(t))return panel('Term index r starts at zero','Tᵣ₊₁ = ⁿCᵣ aⁿ⁻ʳ bʳ');
  if(/middle term/.test(t))return '<g fill="#dbeafe" stroke="#2563eb"><rect x="80" y="95" width="100" height="70"/><rect x="195" y="95" width="100" height="70"/><rect x="310" y="85" width="100" height="90" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/><rect x="425" y="95" width="100" height="70"/></g><g font-size="21" text-anchor="middle"><text x="130" y="138">T₁</text><text x="245" y="138">T₂</text><text x="360" y="138">Middle</text><text x="475" y="138">Tₙ</text></g><text x="340" y="245" text-anchor="middle">Odd n: one middle term · Even n: two</text>';
  if(/specified power/.test(t))return panel('Match the exponent of x','2n − 3r = target power');
  if(/constant term/.test(t))return panel('Set the total exponent equal to zero','2(n−r) − r = 0');
  if(/greatest term/.test(t))return '<path d="M80 275H600M90 290V40" stroke="#334155" stroke-width="2"/><g fill="#93c5fd" stroke="#2563eb"><rect x="135" y="230" width="38" height="45"/><rect x="180" y="185" width="38" height="90"/><rect x="225" y="120" width="38" height="155"/><rect x="270" y="65" width="38" height="210" fill="#86efac"/><rect x="315" y="95" width="38" height="180"/><rect x="360" y="155" width="38" height="120"/><rect x="405" y="220" width="38" height="55"/></g><text x="340" y="315" text-anchor="middle">Locate the largest adjacent term ratio crossing 1</text>';
  if(/sums of coefficients/.test(t))return panel('Evaluate the expansion at special values','x = 1: sum · x = −1: alternating sum');
  if(/applications and jee advanced/.test(t))return panel('Translate the condition into a coefficient equation','Identify r → match power → solve');
 }
 if(ch===8){
  if(/sequences:/.test(t))return discrete();
  if(/series and sigma/.test(t))return '<g fill="#dbeafe" stroke="#2563eb"><rect x="70" y="105" width="85" height="65"/><rect x="165" y="105" width="85" height="65"/><rect x="260" y="105" width="85" height="65"/><rect x="355" y="105" width="85" height="65"/><rect x="450" y="105" width="85" height="65"/></g><g font-size="20" text-anchor="middle"><text x="112" y="145">a₁</text><text x="207" y="145">a₂</text><text x="302" y="145">a₃</text><text x="397" y="145">…</text><text x="492" y="145">aₙ</text></g><text x="340" y="235" text-anchor="middle" font-size="23">Σₖ₌₁ⁿ aₖ = a₁+a₂+…+aₙ</text>';
  if(/arithmetic progression:/.test(t))return '<path d="M75 265H610M90 290V35" stroke="#334155" stroke-width="2"/><polyline points="120,245 220,205 320,165 420,125 520,85" stroke="#2563eb" stroke-width="3" fill="none"/><g fill="#2563eb"><circle cx="120" cy="245" r="7"/><circle cx="220" cy="205" r="7"/><circle cx="320" cy="165" r="7"/><circle cx="420" cy="125" r="7"/><circle cx="520" cy="85" r="7"/></g><text x="340" y="315" text-anchor="middle">Constant first difference d</text>';
  if(/sum of first n terms of an ap/.test(t))return '<path d="M100 250H580M100 250V75" stroke="#334155" stroke-width="2"/><path d="M140 220L500 80L500 220Z" fill="#bfdbfe" stroke="#2563eb" stroke-width="3"/><path d="M140 80L500 220" stroke="#059669" stroke-width="2" stroke-dasharray="5 4"/><text x="320" y="290" text-anchor="middle">Pair first + last, second + second-last</text>';
  if(/arithmetic mean/.test(t))return '<path d="M100 170H580" stroke="#334155" stroke-width="3"/><circle cx="150" cy="170" r="10" fill="#2563eb"/><circle cx="530" cy="170" r="10" fill="#2563eb"/><circle cx="340" cy="170" r="12" fill="#16a34a"/><path d="M150 135H530" stroke="#64748b" stroke-width="2"/><text x="150" y="115" text-anchor="middle">x</text><text x="530" y="115" text-anchor="middle">y</text><text x="340" y="220" text-anchor="middle">A = (x+y)/2</text>';
  if(/geometric progression and/.test(t))return geometric();
  if(/sum of a finite gp/.test(t))return '<g fill="#bfdbfe" stroke="#2563eb"><rect x="90" y="205" width="70" height="60"/><rect x="170" y="165" width="70" height="100"/><rect x="250" y="125" width="70" height="140"/><rect x="330" y="85" width="70" height="180"/><rect x="410" y="45" width="70" height="220"/></g><text x="340" y="305" text-anchor="middle">Sₙ = a(rⁿ−1)/(r−1), r ≠ 1</text>';
  if(/infinite gp/.test(t))return '<path d="M90 250H590" stroke="#334155" stroke-width="2"/><g fill="#93c5fd" stroke="#2563eb"><rect x="110" y="95" width="240" height="45"/><rect x="110" y="150" width="120" height="45"/><rect x="110" y="205" width="60" height="45"/></g><text x="420" y="125">a</text><text x="270" y="180">ar</text><text x="190" y="235">ar²</text><text x="340" y="300" text-anchor="middle">|r| &lt; 1 ⇒ terms approach 0</text>';
  if(/geometric mean/.test(t))return '<path d="M110 230H570" stroke="#334155" stroke-width="3"/><circle cx="150" cy="230" r="9" fill="#2563eb"/><circle cx="530" cy="230" r="9" fill="#2563eb"/><circle cx="340" cy="230" r="11" fill="#16a34a"/><path d="M150 230Q340 40 530 230" fill="none" stroke="#059669" stroke-width="3"/><text x="340" y="285" text-anchor="middle">G = √(xy)</text>';
  if(/relation between am and gm/.test(t))return '<path d="M140 245L340 65L540 245Z" fill="#dbeafe" stroke="#2563eb" stroke-width="3"/><path d="M340 65V245" stroke="#16a34a" stroke-width="3"/><text x="340" y="285" text-anchor="middle">AM ≥ GM for positive numbers</text>';
  if(/sums of natural numbers/.test(t))return '<g fill="#93c5fd" stroke="#2563eb"><rect x="110" y="220" width="55" height="45"/><rect x="165" y="175" width="55" height="90"/><rect x="220" y="130" width="55" height="135"/><rect x="275" y="85" width="55" height="180"/></g><text x="430" y="135" font-size="22">Σk = n(n+1)/2</text><text x="430" y="180" font-size="20">Σk² = n(n+1)(2n+1)/6</text>';
  if(/advanced patterns/.test(t))return '<path d="M90 250L200 200L310 150L420 100L530 50" stroke="#2563eb" stroke-width="3" fill="none"/><path d="M90 250Q250 235 530 55" stroke="#059669" stroke-width="3" fill="none"/><text x="340" y="300" text-anchor="middle">Compare additive and multiplicative growth</text>';
  if(/recurrence relations and fibonacci/.test(t))return '<g fill="#dbeafe" stroke="#2563eb" stroke-width="2"><rect x="80" y="200" width="80" height="80"/><rect x="160" y="120" width="80" height="160"/><rect x="240" y="40" width="160" height="240"/><rect x="400" y="40" width="160" height="240"/></g><text x="340" y="315" text-anchor="middle">Fₙ = Fₙ₋₁ + Fₙ₋₂</text>';
  if(/growth, decay/.test(t))return '<path d="M75 275H610M90 290V35" stroke="#334155" stroke-width="2"/><path d="M110 255Q250 245 330 200T570 45" stroke="#2563eb" stroke-width="4" fill="none"/><path d="M110 55Q250 65 330 115T570 255" stroke="#dc2626" stroke-width="4" fill="none"/><text x="520" y="35">growth</text><text x="520" y="285">decay</text>';
 }
 if(ch===9){
  if(/distance, section and midpoint/.test(t))return '<path d="M90 250L590 70" stroke="#2563eb" stroke-width="4"/><circle cx="90" cy="250" r="7" fill="#16a34a"/><circle cx="340" cy="160" r="9" fill="#dc2626"/><circle cx="590" cy="70" r="7" fill="#16a34a"/><path d="M90 250L590 70" stroke="#059669" stroke-dasharray="5 5" stroke-width="2"/><text x="80" y="280">A</text><text x="340" y="135" text-anchor="middle">M</text><text x="595" y="65">B</text><text x="340" y="310" text-anchor="middle">Midpoint M divides AB in 1:1</text>';
  if(/point.line and parallel.line distances|distance of a point from a line|point.line distance/.test(t))return '<path d="M90 90L570 250" stroke="#2563eb" stroke-width="4"/><circle cx="350" cy="75" r="8" fill="#dc2626"/><path d="M350 75L390 190" stroke="#16a34a" stroke-width="3"/><path d="M374 184L390 190L395 174" fill="none" stroke="#16a34a" stroke-width="2"/><text x="340" y="300" text-anchor="middle">Shortest distance is perpendicular</text>';
  if(/foot and reflection/.test(t))return '<path d="M80 265L570 65" stroke="#2563eb" stroke-width="4"/><circle cx="350" cy="55" r="8" fill="#dc2626"/><path d="M350 55L390 140L430 225" stroke="#16a34a" stroke-width="3"/><circle cx="390" cy="140" r="7" fill="#16a34a"/><circle cx="430" cy="225" r="7" fill="#d97706"/><text x="340" y="310" text-anchor="middle">Perpendicular foot H; reflection H is midpoint of PP′</text>';
  if(/jee advanced.*patterns/.test(t))return panel('Combine slope, distance and concurrency','Check each condition independently');
 }
 if(ch===10){
  if(/conics and eccentricity/.test(t))return '<g fill="none" stroke-width="4"><circle cx="145" cy="160" r="55" stroke="#2563eb"/><path d="M250 215Q310 35 370 215" stroke="#059669"/><ellipse cx="470" cy="160" rx="80" ry="45" stroke="#d97706"/></g><text x="340" y="285" text-anchor="middle">Circle · parabola · ellipse · hyperbola</text>';
  if(/circle: centre.radius/.test(t))return '<circle cx="340" cy="155" r="100" fill="#dbeafe" fill-opacity=".35" stroke="#2563eb" stroke-width="4"/><circle cx="340" cy="155" r="6" fill="#dc2626"/><path d="M340 155H440" stroke="#059669" stroke-width="3"/><text x="390" y="145">r</text><text x="340" y="285" text-anchor="middle">(x−h)²+(y−k)²=r²</text>';
  if(/general circle equation/.test(t))return panel('Complete squares in x and y','x²+y²+2gx+2fy+c=0');
  if(/parabola: focus/.test(t))return '<path d="M340 55Q520 160 340 265Q160 160 340 55" fill="none" stroke="#2563eb" stroke-width="4"/><path d="M340 35V285" stroke="#d97706" stroke-dasharray="5 5"/><circle cx="390" cy="160" r="7" fill="#dc2626"/><text x="405" y="155">Focus</text><text x="340" y="310" text-anchor="middle">Focus · directrix · latus rectum</text>';
  if(/translated and vertical parabolas/.test(t))return '<path d="M80 250H600M340 35V295" stroke="#334155" stroke-width="2"/><path d="M170 70Q340 390 510 70" stroke="#2563eb" stroke-width="3" fill="none"/><path d="M260 70Q430 390 600 70" stroke="#059669" stroke-width="3" fill="none"/><text x="340" y="315" text-anchor="middle">Shift vertex (h,k): y−k = a(x−h)²</text>';
  if(/ellipse: standard equation/.test(t))return '<ellipse cx="340" cy="155" rx="190" ry="95" fill="#dbeafe" fill-opacity=".3" stroke="#2563eb" stroke-width="4"/><circle cx="255" cy="155" r="7" fill="#dc2626"/><circle cx="425" cy="155" r="7" fill="#dc2626"/><path d="M150 155H530M340 60V250" stroke="#64748b" stroke-dasharray="5 4"/><text x="340" y="285" text-anchor="middle">Major axis 2a · minor axis 2b</text>';
  if(/ellipse: foci/.test(t))return '<ellipse cx="340" cy="155" rx="190" ry="95" fill="none" stroke="#2563eb" stroke-width="4"/><circle cx="255" cy="155" r="8" fill="#dc2626"/><circle cx="425" cy="155" r="8" fill="#dc2626"/><path d="M255 155L340 60L425 155" fill="none" stroke="#059669" stroke-width="3"/><text x="340" y="285" text-anchor="middle">PF₁ + PF₂ = 2a</text>';
  if(/hyperbola: standard equation/.test(t))return '<path d="M340 160Q370 45 590 35M340 160Q370 275 590 285M340 160Q310 45 90 35M340 160Q310 275 90 285" stroke="#2563eb" stroke-width="4" fill="none"/><path d="M80 25L600 295M80 295L600 25" stroke="#d97706" stroke-dasharray="6 5" stroke-width="2"/><text x="340" y="320" text-anchor="middle">Asymptotes guide the branches</text>';
  if(/hyperbola: foci/.test(t))return '<path d="M340 160Q370 55 590 35M340 160Q370 265 590 285M340 160Q310 55 90 35M340 160Q310 265 90 285" stroke="#2563eb" stroke-width="4" fill="none"/><circle cx="120" cy="160" r="7" fill="#dc2626"/><circle cx="560" cy="160" r="7" fill="#dc2626"/><text x="340" y="320" text-anchor="middle">Foci lie on the transverse axis</text>';
  if(/identify conics/.test(t))return '<g fill="#dbeafe" stroke="#2563eb" stroke-width="2"><rect x="70" y="75" width="500" height="55" rx="8"/><rect x="110" y="165" width="420" height="55" rx="8"/></g><text x="320" y="110" text-anchor="middle">Compare coefficients of x² and y²</text><text x="320" y="200" text-anchor="middle">Equal? Opposite signs? One zero?</text><text x="320" y="275" text-anchor="middle">Classify: circle · ellipse · hyperbola · parabola</text>';
  if(/mixed conic problems/.test(t))return panel('Parameter changes alter the conic','Track centre · axes · eccentricity');
  if(/intersection of a line and a circle/.test(t))return '<circle cx="340" cy="155" r="100" fill="#dbeafe" fill-opacity=".3" stroke="#2563eb" stroke-width="4"/><path d="M100 205L580 105" stroke="#dc2626" stroke-width="3"/><circle cx="220" cy="180" r="6" fill="#16a34a"/><circle cx="460" cy="130" r="6" fill="#16a34a"/><text x="340" y="290" text-anchor="middle">0, 1 or 2 intersections</text>';
  if(/circle: tangent|tangent, chord of contact|power of a point/.test(t))return '<circle cx="320" cy="170" r="105" fill="#dbeafe" fill-opacity=".28" stroke="#2563eb" stroke-width="4"/><circle cx="320" cy="170" r="5" fill="#0f172a"/><path d="M320 170L410 100M330 5L520 185" stroke="#059669" stroke-width="3"/><circle cx="410" cy="100" r="7" fill="#dc2626"/><path d="M398 115L410 100L425 110" stroke="#d97706" stroke-width="2" fill="none"/><text x="425" y="90">T</text><text x="335" y="160">C</text><text x="340" y="300" text-anchor="middle">Radius ⟂ tangent at contact</text>';
  if(/radical axis|coaxal circles|common chord/.test(t))return '<circle cx="255" cy="165" r="112" fill="#bfdbfe" fill-opacity=".25" stroke="#2563eb" stroke-width="4"/><circle cx="420" cy="165" r="88" fill="#bbf7d0" fill-opacity=".2" stroke="#059669" stroke-width="4"/><path d="M340 65V265" stroke="#dc2626" stroke-width="3"/><circle cx="340" cy="95" r="6" fill="#dc2626"/><circle cx="340" cy="235" r="6" fill="#dc2626"/><text x="340" y="315" text-anchor="middle">Radical axis = common chord line</text>';
  if(/parabola: focal chords|focal chord/.test(t))return '<path d="M90 170H610M220 30V310" stroke="#64748b" stroke-width="2"/><path d="M220 170Q470 20 470 170Q470 320 220 170" fill="none" stroke="#2563eb" stroke-width="4"/><circle cx="320" cy="170" r="7" fill="#dc2626"/><path d="M145 65L520 275" stroke="#d97706" stroke-width="3"/><circle cx="205" cy="98" r="6" fill="#059669"/><circle cx="455" cy="238" r="6" fill="#059669"/><text x="330" y="155">Focus</text><text x="340" y="315" text-anchor="middle">Focal chord: t₁t₂ = −1</text>';
  if(/ellipse: parametric point|ellipse.*tangent.*normal/.test(t))return '<ellipse cx="340" cy="165" rx="205" ry="105" fill="#dbeafe" fill-opacity=".22" stroke="#2563eb" stroke-width="4"/><path d="M425 80L505 225" stroke="#059669" stroke-width="3"/><path d="M425 80L270 95" stroke="#d97706" stroke-width="3"/><circle cx="425" cy="80" r="7" fill="#dc2626"/><text x="440" y="70">P(θ)</text><text x="515" y="230">Tangent</text><text x="245" y="90">Normal</text>';
  if(/hyperbola: tangent|hyperbola.*tangent.*normal/.test(t))return '<path d="M340 165Q370 55 590 35M340 165Q370 275 590 295M340 165Q310 55 90 35M340 165Q310 275 90 295" stroke="#2563eb" stroke-width="4" fill="none"/><path d="M80 20L600 310M80 310L600 20" stroke="#d97706" stroke-width="2" stroke-dasharray="6 5"/><circle cx="445" cy="90" r="7" fill="#dc2626"/><path d="M330 55L560 155" stroke="#059669" stroke-width="3"/><text x="340" y="325" text-anchor="middle">Tangent at a parametric point</text>';
  if(/degenerate conics|general second.degree equation/.test(t))return '<g fill="none" stroke-width="4"><path d="M100 250L280 70M100 70L280 250" stroke="#2563eb"/><path d="M350 80V260M430 80V260" stroke="#059669"/><circle cx="555" cy="170" r="7" fill="#dc2626"/></g><g font-size="16" text-anchor="middle"><text x="190" y="295">Intersecting lines</text><text x="390" y="295">Parallel lines</text><text x="555" y="205">Point</text></g>';
  if(/parametric points|tangents and normals/.test(t))return '<path d="M340 45Q520 155 340 265Q160 155 340 45" fill="none" stroke="#2563eb" stroke-width="4"/><circle cx="430" cy="100" r="7" fill="#dc2626"/><path d="M320 45L540 155" stroke="#059669" stroke-width="3"/><path d="M430 100L380 245" stroke="#d97706" stroke-width="3"/><text x="340" y="310" text-anchor="middle">Tangent ⟂ normal at the point</text>';
 }
 if(ch===11){
  if(/three perpendicular axes/.test(t))return vector3();
  if(/octants/.test(t))return '<path d="M320 170L570 80M320 170L95 260M320 170L320 35" stroke="#334155" stroke-width="3"/><g font-size="18"><text x="500" y="75">(+,+,+)</text><text x="75" y="275">(−,+,+)</text><text x="335" y="35">z</text></g><path d="M320 170L500 265M320 170L140 75" stroke="#64748b" stroke-dasharray="5 4" stroke-width="2"/><text x="340" y="315" text-anchor="middle">Eight sign combinations form 8 octants</text>';
  if(/coordinate planes/.test(t))return '<path d="M150 220L370 220L520 120L300 120Z" fill="#bfdbfe" stroke="#2563eb" stroke-width="2"/><path d="M300 120L300 285L520 185L520 120Z" fill="#bbf7d0" stroke="#059669" stroke-width="2"/><path d="M150 220L300 120L300 285L150 320Z" fill="#fde68a" stroke="#d97706" stroke-width="2"/><text x="390" y="110">XY</text><text x="525" y="180">YZ</text><text x="160" y="315">ZX</text>';
  if(/distance between two points in space/.test(t))return '<path d="M120 250L500 80" stroke="#2563eb" stroke-width="4"/><circle cx="120" cy="250" r="7" fill="#16a34a"/><circle cx="500" cy="80" r="7" fill="#dc2626"/><path d="M120 250L500 250L500 80" stroke="#64748b" stroke-dasharray="5 4" fill="none"/><text x="340" y="305" text-anchor="middle">d = √[(Δx)²+(Δy)²+(Δz)²]</text>';
  if(/midpoint and section formula/.test(t))return '<path d="M100 245L570 65" stroke="#2563eb" stroke-width="4"/><circle cx="100" cy="245" r="7" fill="#16a34a"/><circle cx="570" cy="65" r="7" fill="#16a34a"/><circle cx="335" cy="155" r="9" fill="#dc2626"/><text x="335" y="130" text-anchor="middle">M</text><text x="340" y="300" text-anchor="middle">M = ((x₁+x₂)/2,(y₁+y₂)/2,(z₁+z₂)/2)</text>';
  if(/centroid/.test(t))return '<path d="M130 260L540 245L300 55Z" fill="#dbeafe" stroke="#2563eb" stroke-width="3"/><path d="M130 260L420 150M540 245L215 158M300 55L335 252" stroke="#059669" stroke-width="2"/><circle cx="323" cy="165" r="8" fill="#dc2626"/><text x="340" y="310" text-anchor="middle">Three medians meet at centroid G</text>';
  if(/direction ratios/.test(t))return '<path d="M130 260L520 260M130 260L130 45M130 260L245 320" stroke="#334155" stroke-width="2"/><path d="M130 260L420 90" stroke="#dc2626" stroke-width="4"/><path d="M420 90L420 260L130 260" stroke="#059669" stroke-dasharray="5 4" stroke-width="2" fill="none"/><text x="435" y="90">a,b,c</text><text x="340" y="315" text-anchor="middle">Direction ratios are proportional components</text>';
  if(/direction cosines/.test(t))return '<path d="M130 260L520 260M130 260L130 45M130 260L245 320" stroke="#334155" stroke-width="2"/><path d="M130 260L420 90" stroke="#dc2626" stroke-width="4"/><path d="M420 90L420 260L130 260" stroke="#059669" stroke-dasharray="5 4" stroke-width="2" fill="none"/><text x="260" y="245">cos α</text><text x="435" y="190">cos β</text><text x="145" y="150">cos γ</text><text x="340" y="315" text-anchor="middle">l² + m² + n² = 1</text>';
  if(/angle between two directions/.test(t))return '<path d="M320 230L120 80M320 230L560 75" stroke="#2563eb" stroke-width="4"/><path d="M255 180A85 85 0 0 1 390 180" stroke="#dc2626" stroke-width="3" fill="none"/><text x="330" y="145">θ</text><text x="340" y="300" text-anchor="middle">cos θ = (a₁a₂+b₁b₂+c₁c₂)/(|a₁||a₂|)</text>';
  if(/line segment, collinearity/.test(t))return '<path d="M100 230L540 70" stroke="#2563eb" stroke-width="4"/><circle cx="100" cy="230" r="7" fill="#16a34a"/><circle cx="320" cy="150" r="7" fill="#dc2626"/><circle cx="540" cy="70" r="7" fill="#16a34a"/><text x="340" y="300" text-anchor="middle">Collinear points lie on one straight line</text>';
  if(/jee mixed 3d/.test(t))return panel('Use coordinates to combine geometry constraints','Distance · section · direction · line');
  if(/equation of a line in three dimensions/.test(t))return '<path d="M120 260L520 70" stroke="#2563eb" stroke-width="4"/><circle cx="120" cy="260" r="7" fill="#16a34a"/><path d="M120 260L520 70" stroke="#dc2626" stroke-width="2" stroke-dasharray="5 5"/><text x="340" y="305" text-anchor="middle">r = a + λd</text>';
  if(/skew lines/.test(t))return '<path d="M100 230L540 70M170 55L420 275" stroke="#2563eb" stroke-width="4"/><path d="M290 160L335 170" stroke="#dc2626" stroke-width="4"/><text x="340" y="305" text-anchor="middle">Shortest distance along common perpendicular</text>';
  if(/planes, point.plane/.test(t))return '<path d="M130 240L420 240L560 145L270 145Z" fill="#bfdbfe" stroke="#2563eb" stroke-width="3"/><path d="M345 195L345 55" stroke="#dc2626" stroke-width="4"/><text x="360" y="65">normal n</text><text x="340" y="300" text-anchor="middle">Plane: ax + by + cz + d = 0</text>';
 }
 if(ch===12){
  if(/direct substitution/.test(t))return panel('Substitute x = a directly','If f(a) exists, the limit may equal f(a)');
  if(/factorization/.test(t))return panel('Factor numerator and denominator','Cancel common factor only for x ≠ a');
  if(/rationalization/.test(t))return panel('Multiply by the conjugate','(√A−√B)(√A+√B) = A−B');
  if(/standard trigonometric limits/.test(t))return '<path d="M75 265H610M110 290V35" stroke="#334155" stroke-width="2"/><path d="M110 265Q250 80 390 45" stroke="#2563eb" stroke-width="4" fill="none"/><path d="M110 265L390 45" stroke="#dc2626" stroke-dasharray="5 4" stroke-width="2"/><text x="420" y="70">sin x / x → 1</text>';
  if(/derivative from first principles/.test(t))return '<path d="M75 265H610M110 290V35" stroke="#334155" stroke-width="2"/><path d="M130 240Q310 20 560 80" stroke="#2563eb" stroke-width="4" fill="none"/><path d="M230 200L480 65" stroke="#dc2626" stroke-width="3"/><circle cx="355" cy="130" r="7" fill="#16a34a"/><text x="340" y="310" text-anchor="middle">limₕ→₀ [f(a+h)−f(a)]/h</text>';
  if(/power rule/.test(t))return panel('Differentiate each power','d(xⁿ)/dx = n xⁿ⁻¹');
  if(/derivatives of sine and cosine/.test(t))return '<path d="M70 170H610M340 295V35" stroke="#334155" stroke-width="2"/><path d="M80 170Q150 60 220 170T360 170T500 170T610 170" fill="none" stroke="#2563eb" stroke-width="3"/><path d="M80 60Q150 170 220 60T360 60T500 60T610 60" fill="none" stroke="#059669" stroke-width="3"/><text x="520" y="40">d(sin x)=cos x</text><text x="520" y="200">d(cos x)=−sin x</text>';
  if(/product, quotient and chain/.test(t))return '<g fill="#dbeafe" stroke="#2563eb" stroke-width="2"><rect x="65" y="70" width="160" height="70" rx="10"/><rect x="260" y="70" width="160" height="70" rx="10"/><rect x="455" y="70" width="160" height="70" rx="10"/></g><g font-size="18" text-anchor="middle"><text x="145" y="110">Product</text><text x="340" y="110">Quotient</text><text x="535" y="110">Chain</text></g><text x="340" y="220" text-anchor="middle" font-size="21">u′v+uv′ · (u′v−uv′)/v² · f′(g)g′</text>';
  if(/geometric and physical meaning/.test(t))return '<path d="M75 265H610M110 290V35" stroke="#334155" stroke-width="2"/><path d="M130 245Q300 20 560 75" stroke="#2563eb" stroke-width="4" fill="none"/><path d="M180 210L470 85" stroke="#dc2626" stroke-width="3"/><path d="M340 150V265" stroke="#059669" stroke-width="2" stroke-dasharray="5 4"/><circle cx="340" cy="150" r="7" fill="#16a34a"/><text x="475" y="65">Tangent</text><text x="340" y="310" text-anchor="middle">Geometric meaning: tangent slope · Physical meaning: instantaneous rate</text>';
  if(/tangent slope and rate.of.change/.test(t))return '<path d="M75 265H610M110 290V35" stroke="#334155" stroke-width="2"/><path d="M130 240Q310 20 560 80" stroke="#2563eb" stroke-width="4" fill="none"/><path d="M200 220L480 70" stroke="#dc2626" stroke-width="3"/><text x="340" y="310" text-anchor="middle">Derivative = instantaneous rate / tangent slope</text>';
  if(/continuity at a point/.test(t))return '<path d="M75 265H610M340 290V35" stroke="#334155" stroke-width="2"/><path d="M100 235L340 135L580 35" stroke="#2563eb" stroke-width="4" fill="none"/><circle cx="340" cy="135" r="7" fill="#16a34a"/><text x="340" y="310" text-anchor="middle">Left limit = right limit = f(a)</text>';
  if(/l’hôpital|lhopital/.test(t))return panel('Indeterminate forms 0/0 or ∞/∞','lim f/g = lim f′/g′ (conditions apply)');
  if(/second and higher derivatives/.test(t))return '<path d="M75 265H610M110 290V35" stroke="#334155" stroke-width="2"/><path d="M110 230Q240 15 360 150T580 65" stroke="#2563eb" stroke-width="4" fill="none"/><text x="340" y="310" text-anchor="middle">f′ measures slope · f″ measures curvature change</text>';
  if(/inverse trigonometric, exponential and logarithmic/.test(t))return '<g fill="#dbeafe" stroke="#2563eb" stroke-width="2"><rect x="70" y="75" width="155" height="70" rx="10"/><rect x="260" y="75" width="155" height="70" rx="10"/><rect x="450" y="75" width="155" height="70" rx="10"/></g><g font-size="19" text-anchor="middle"><text x="147" y="118">sin⁻¹x</text><text x="337" y="118">eˣ</text><text x="527" y="118">ln x</text></g><text x="340" y="220" text-anchor="middle">Apply chain rule and domain restrictions</text>';
 }
 if(ch===13){
  if(/population and sample/.test(t))return '<rect x="70" y="45" width="540" height="250" rx="18" fill="#eff6ff" stroke="#2563eb" stroke-width="3"/><text x="340" y="78" text-anchor="middle" font-size="22">Population</text><ellipse cx="340" cy="190" rx="165" ry="85" fill="#dcfce7" stroke="#059669" stroke-width="3"/><text x="340" y="155" text-anchor="middle" font-size="21">Sample</text><g fill="#2563eb"><circle cx="245" cy="195" r="8"/><circle cx="300" cy="220" r="8"/><circle cx="360" cy="185" r="8"/><circle cx="420" cy="215" r="8"/></g><path d="M340 95V120" stroke="#dc2626" stroke-width="3"/><text x="340" y="275" text-anchor="middle">Select a representative subset</text>';
  if(/class intervals and class marks/.test(t))return '<path d="M75 270H610M90 290V35" stroke="#334155" stroke-width="2"/><g fill="#bfdbfe" stroke="#2563eb" stroke-width="2"><rect x="130" y="155" width="110" height="115"/><rect x="240" y="95" width="110" height="175"/><rect x="350" y="130" width="110" height="140"/></g><g stroke="#dc2626" stroke-width="3"><path d="M185 140V285M295 80V285M405 115V285"/></g><g font-size="17" text-anchor="middle"><text x="185" y="125">15</text><text x="295" y="65">25</text><text x="405" y="100">35</text><text x="185" y="310">10–20</text><text x="295" y="310">20–30</text><text x="405" y="310">30–40</text></g><text x="520" y="55">Class mark</text>';
  if(/mode/.test(t))return '<path d="M75 270H610M90 290V35" stroke="#334155" stroke-width="2"/><g fill="#bfdbfe" stroke="#2563eb" stroke-width="2"><rect x="135" y="205" width="65" height="65"/><rect x="200" y="145" width="65" height="125"/><rect x="265" y="70" width="65" height="200" fill="#86efac" stroke="#059669"/><rect x="330" y="120" width="65" height="150"/><rect x="395" y="195" width="65" height="75"/></g><path d="M297 65V285" stroke="#dc2626" stroke-width="3" stroke-dasharray="5 4"/><text x="297" y="45" text-anchor="middle">Mode</text><text x="340" y="315" text-anchor="middle">Modal class = highest frequency</text>';
  if(/data, variables/.test(t))return '<g fill="#dbeafe" stroke="#2563eb"><rect x="85" y="80" width="210" height="70" rx="10"/><rect x="385" y="80" width="210" height="70" rx="10"/></g><text x="190" y="122" text-anchor="middle">Qualitative</text><text x="490" y="122" text-anchor="middle">Quantitative</text><text x="340" y="225" text-anchor="middle">Categorical vs numerical observations</text>';
  if(/grouped data and class intervals/.test(t))return '<g fill="#dbeafe" stroke="#2563eb" stroke-width="2"><rect x="85" y="70" width="155" height="55"/><rect x="245" y="70" width="155" height="55"/><rect x="405" y="70" width="155" height="55"/></g><g font-size="18" text-anchor="middle"><text x="162" y="105">0–10</text><text x="322" y="105">10–20</text><text x="482" y="105">20–30</text></g><g fill="#dcfce7" stroke="#059669" stroke-width="2"><rect x="85" y="150" width="155" height="65"/><rect x="245" y="150" width="155" height="65"/><rect x="405" y="150" width="155" height="65"/></g><g font-size="20" text-anchor="middle"><text x="162" y="190">f₁</text><text x="322" y="190">f₂</text><text x="482" y="190">f₃</text></g><text x="340" y="275" text-anchor="middle">Class interval → class mark → frequency</text>';
  if(/grouped data/.test(t))return stats();
  if(/range and coefficient/.test(t))return '<path d="M100 180H580" stroke="#334155" stroke-width="3"/><circle cx="150" cy="180" r="9" fill="#2563eb"/><circle cx="530" cy="180" r="9" fill="#dc2626"/><path d="M150 140H530" stroke="#059669" stroke-width="3"/><text x="340" y="230" text-anchor="middle">Range = maximum − minimum</text>';
  if(/mean deviation about the mean/.test(t))return '<path d="M100 230H580" stroke="#334155" stroke-width="2"/><circle cx="150" cy="230" r="7" fill="#2563eb"/><circle cx="270" cy="230" r="7" fill="#2563eb"/><circle cx="390" cy="230" r="7" fill="#2563eb"/><circle cx="510" cy="230" r="7" fill="#2563eb"/><path d="M330 170V255" stroke="#dc2626" stroke-width="3"/><text x="340" y="120" text-anchor="middle">Mean x̄</text><text x="340" y="295" text-anchor="middle">Average absolute distance from x̄</text>';
  if(/mean deviation about the median/.test(t))return '<path d="M100 230H580" stroke="#334155" stroke-width="2"/><circle cx="150" cy="230" r="7" fill="#2563eb"/><circle cx="270" cy="230" r="7" fill="#2563eb"/><circle cx="390" cy="230" r="7" fill="#2563eb"/><circle cx="510" cy="230" r="7" fill="#2563eb"/><path d="M330 170V255" stroke="#16a34a" stroke-width="3"/><text x="340" y="120" text-anchor="middle">Median M</text><text x="340" y="295" text-anchor="middle">Average absolute distance from M</text>';
  if(/variance for ungrouped/.test(t))return '<path d="M90 235H590" stroke="#334155" stroke-width="2"/><circle cx="160" cy="235" r="7" fill="#2563eb"/><circle cx="270" cy="235" r="7" fill="#2563eb"/><circle cx="390" cy="235" r="7" fill="#2563eb"/><circle cx="500" cy="235" r="7" fill="#2563eb"/><path d="M330 80V250" stroke="#dc2626" stroke-dasharray="5 4" stroke-width="2"/><g fill="#bfdbfe"><rect x="150" y="145" width="20" height="90"/><rect x="260" y="175" width="20" height="60"/><rect x="380" y="175" width="20" height="60"/><rect x="490" y="145" width="20" height="90"/></g><text x="340" y="300" text-anchor="middle">Square each deviation from the mean</text>';
  if(/variance for frequency/.test(t))return '<g fill="#dbeafe" stroke="#2563eb"><rect x="110" y="100" width="90" height="135"/><rect x="250" y="145" width="90" height="90"/><rect x="390" y="65" width="90" height="170"/></g><g font-size="18" text-anchor="middle"><text x="155" y="90">f₁</text><text x="295" y="135">f₂</text><text x="435" y="55">f₃</text></g><text x="340" y="290" text-anchor="middle">Variance = Σf(x−x̄)² / Σf</text>';
  if(/standard deviation/.test(t))return panel('Standard deviation is the square root of variance','σ = √variance');
  if(/step.deviation/.test(t))return '<g fill="#dbeafe" stroke="#2563eb"><rect x="90" y="85" width="110" height="65" rx="8"/><rect x="265" y="85" width="110" height="65" rx="8"/><rect x="440" y="85" width="110" height="65" rx="8"/></g><g font-size="20" text-anchor="middle"><text x="145" y="125">x</text><text x="320" y="125">u=(x−a)/h</text><text x="495" y="125">Σfu</text></g><path d="M200 118H265M375 118H440" stroke="#059669" stroke-width="3"/><text x="340" y="230" text-anchor="middle">Scale deviations to simplify arithmetic</text>';
  if(/frequency graphs/.test(t))return stats();
  if(/cumulative frequency/.test(t))return '<path d="M75 265H610M90 290V35" stroke="#334155" stroke-width="2"/><path d="M110 250L210 230L310 180L410 115L540 55" fill="none" stroke="#2563eb" stroke-width="4"/><text x="520" y="35">Less-than ogive</text>';
  if(/comparing distributions/.test(t))return boxplot();
  if(/mean, median and mode/.test(t))return '<path d="M75 265H610M90 290V35" stroke="#334155" stroke-width="2"/><path d="M110 245Q230 40 350 100T580 230" stroke="#2563eb" stroke-width="3" fill="none"/><path d="M280 45V265M340 45V265M400 45V265" stroke="#dc2626" stroke-dasharray="5 4" stroke-width="2"/><text x="280" y="35">Mode</text><text x="340" y="285">Median</text><text x="400" y="35">Mean</text>';
  if(/random variable and probability distribution/.test(t))return '<path d="M75 265H610M90 290V35" stroke="#334155" stroke-width="2"/><g fill="#93c5fd" stroke="#2563eb"><rect x="140" y="190" width="55" height="75"/><rect x="245" y="120" width="55" height="145"/><rect x="350" y="80" width="55" height="185"/><rect x="455" y="165" width="55" height="100"/></g><text x="340" y="315" text-anchor="middle">x ↦ P(X=x)</text>';
  if(/same mean, different variance/.test(t))return '<path d="M75 265H610M90 290V35" stroke="#334155" stroke-width="2"/><path d="M110 250Q300 10 580 250" stroke="#2563eb" stroke-width="4" fill="none"/><path d="M110 245Q300 130 580 245" stroke="#dc2626" stroke-width="4" fill="none"/><text x="340" y="315" text-anchor="middle">Same centre · different spread</text>';
 }
 if(ch===14){
  if(/random experiments and outcomes/.test(t))return '<rect x="90" y="55" width="500" height="225" rx="14" fill="#eff6ff" stroke="#2563eb" stroke-width="3"/><text x="340" y="100" text-anchor="middle" font-size="22">Experiment</text><path d="M340 115V150M340 150L190 205M340 150L490 205" stroke="#334155" stroke-width="3" fill="none"/><text x="190" y="245" text-anchor="middle">Outcome 1</text><text x="490" y="245" text-anchor="middle">Outcome 2</text>';
  if(/sample space and events/.test(t))return sampleSpace();
  if(/types of events/.test(t))return venn();
  if(/equally likely/.test(t))return '<g fill="#dbeafe" stroke="#2563eb"><circle cx="160" cy="140" r="38"/><circle cx="280" cy="140" r="38"/><circle cx="400" cy="140" r="38"/><circle cx="520" cy="140" r="38"/></g><g font-size="20" text-anchor="middle"><text x="160" y="147">1</text><text x="280" y="147">2</text><text x="400" y="147">3</text><text x="520" y="147">4</text></g><text x="340" y="245" text-anchor="middle">P(E) = favourable outcomes / total outcomes</text>';
  if(/basic properties and bounds/.test(t))return '<path d="M110 170H570" stroke="#334155" stroke-width="5"/><path d="M110 150V190M570 150V190" stroke="#334155" stroke-width="3"/><circle cx="110" cy="170" r="9" fill="#16a34a"/><circle cx="570" cy="170" r="9" fill="#16a34a"/><text x="110" y="130" text-anchor="middle">0</text><text x="570" y="130" text-anchor="middle">1</text><text x="340" y="240" text-anchor="middle">0 ≤ P(E) ≤ 1</text>';
  if(/complementary events/.test(t))return '<circle cx="340" cy="165" r="105" fill="#dbeafe" stroke="#2563eb" stroke-width="3"/><path d="M340 60A105 105 0 0 1 340 270Z" fill="#bbf7d0" stroke="#059669" stroke-width="2"/><text x="285" y="165" text-anchor="middle">E</text><text x="405" y="165" text-anchor="middle">E′</text><text x="340" y="310" text-anchor="middle">P(E′) = 1 − P(E)</text>';
  if(/addition theorem/.test(t))return venn()+'<text x="340" y="325" text-anchor="middle">P(A∪B)=P(A)+P(B)−P(A∩B)</text>';
  if(/mutually exclusive/.test(t))return '<circle cx="220" cy="155" r="85" fill="#bfdbfe" fill-opacity=".65" stroke="#2563eb" stroke-width="3"/><circle cx="460" cy="155" r="85" fill="#bbf7d0" fill-opacity=".65" stroke="#059669" stroke-width="3"/><text x="220" y="160" text-anchor="middle">A</text><text x="460" y="160" text-anchor="middle">B</text><text x="340" y="300" text-anchor="middle">A∩B=∅</text>';
  if(/coins, dice and cards/.test(t))return '<g fill="#dbeafe" stroke="#2563eb"><rect x="90" y="75" width="90" height="90" rx="12"/><rect x="200" y="75" width="90" height="90" rx="12"/><rect x="310" y="75" width="90" height="90" rx="12"/><rect x="420" y="75" width="90" height="90" rx="12"/></g><g font-size="28" text-anchor="middle"><text x="135" y="130">1</text><text x="245" y="130">2</text><text x="355" y="130">3</text><text x="465" y="130">4</text></g><text x="340" y="245" text-anchor="middle">List outcomes before counting</text>';
  if(/using permutations and combinations/.test(t))return panel('Count arrangements or selections first','Favourable count / total count');
  if(/independent events/.test(t))return '<path d="M120 160H520" stroke="#334155" stroke-width="3"/><circle cx="150" cy="160" r="30" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><circle cx="490" cy="160" r="30" fill="#dcfce7" stroke="#059669" stroke-width="2"/><path d="M180 160H460" stroke="#64748b" stroke-dasharray="5 5" stroke-width="2"/><text x="340" y="105" text-anchor="middle">P(A∩B)=P(A)P(B)</text><text x="340" y="235" text-anchor="middle">One event does not change the other</text>';
  if(/mixed probability/.test(t))return panel('Choose a model: cases, tree or event sets','Draw outcomes → count → calculate');
  if(/conditional probability/.test(t))return '<rect x="100" y="60" width="480" height="220" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/><circle cx="330" cy="170" r="80" fill="#bfdbfe" stroke="#2563eb" stroke-width="2"/><circle cx="410" cy="170" r="55" fill="#bbf7d0" stroke="#059669" stroke-width="2"/><text x="275" y="170">B</text><text x="430" y="175">A∩B</text><text x="340" y="310" text-anchor="middle">P(A|B)=P(A∩B)/P(B)</text>';
  if(/multiplication theorem/.test(t))return '<path d="M340 55L180 150M340 55L500 150M180 150L110 255M180 150L250 255M500 150L430 255M500 150L570 255" stroke="#2563eb" stroke-width="3" fill="none"/><g fill="#dbeafe" stroke="#2563eb"><circle cx="340" cy="55" r="22"/><circle cx="180" cy="150" r="22"/><circle cx="500" cy="150" r="22"/><circle cx="110" cy="255" r="18"/><circle cx="250" cy="255" r="18"/><circle cx="430" cy="255" r="18"/><circle cx="570" cy="255" r="18"/></g><text x="340" y="315" text-anchor="middle">P(A∩B)=P(A)P(B|A)</text>';
  if(/total probability/.test(t))return '<path d="M340 55L180 145M340 55L500 145M180 145L110 250M180 145L250 250M500 145L430 250M500 145L570 250" stroke="#2563eb" stroke-width="3" fill="none"/><g fill="#dbeafe" stroke="#2563eb"><circle cx="340" cy="55" r="22"/><circle cx="180" cy="145" r="22"/><circle cx="500" cy="145" r="22"/><circle cx="110" cy="250" r="18"/><circle cx="250" cy="250" r="18"/><circle cx="430" cy="250" r="18"/><circle cx="570" cy="250" r="18"/></g><text x="340" y="315" text-anchor="middle">P(A)=Σ P(Bᵢ)P(A|Bᵢ)</text>';
  if(/bayes theorem/.test(t))return '<path d="M340 55L180 145M340 55L500 145M180 145L110 250M180 145L250 250M500 145L430 250M500 145L570 250" stroke="#2563eb" stroke-width="3" fill="none"/><g fill="#dcfce7" stroke="#059669"><circle cx="340" cy="55" r="22"/><circle cx="180" cy="145" r="22"/><circle cx="500" cy="145" r="22"/><circle cx="110" cy="250" r="18"/><circle cx="250" cy="250" r="18"/><circle cx="430" cy="250" r="18"/><circle cx="570" cy="250" r="18"/></g><text x="340" y="315" text-anchor="middle">Reverse the conditional probability</text>';
  if(/random variable and probability distribution/.test(t))return '<path d="M75 265H610M90 290V35" stroke="#334155" stroke-width="2"/><g fill="#93c5fd" stroke="#2563eb"><rect x="140" y="190" width="55" height="75"/><rect x="245" y="120" width="55" height="145"/><rect x="350" y="80" width="55" height="185"/><rect x="455" y="165" width="55" height="100"/></g><text x="340" y="315" text-anchor="middle">X takes values xᵢ with probabilities pᵢ</text>';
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
  if(/graphs of all six trigonometric functions/.test(t))return '<g><rect x="35" y="35" width="190" height="115" rx="8" fill="#eff6ff" stroke="#2563eb"/><rect x="245" y="35" width="190" height="115" rx="8" fill="#eff6ff" stroke="#059669"/><rect x="455" y="35" width="190" height="115" rx="8" fill="#fff7ed" stroke="#d97706"/><rect x="35" y="175" width="190" height="115" rx="8" fill="#eff6ff" stroke="#2563eb"/><rect x="245" y="175" width="190" height="115" rx="8" fill="#eff6ff" stroke="#059669"/><rect x="455" y="175" width="190" height="115" rx="8" fill="#fff7ed" stroke="#d97706"/><g font-size="18" text-anchor="middle"><text x="130" y="60">sin x</text><text x="340" y="60">cos x</text><text x="550" y="60">tan x</text><text x="130" y="200">cot x</text><text x="340" y="200">sec x</text><text x="550" y="200">cosec x</text></g><path d="M55 110Q130 35 205 110M265 110Q340 35 415 110M475 115Q500 115 515 90T550 75T585 50" fill="none" stroke="#2563eb" stroke-width="2.5"/><path d="M55 250Q130 175 205 250M265 250Q340 175 415 250M475 250Q510 225 550 210T625 185" fill="none" stroke="#059669" stroke-width="2.5"/><text x="340" y="320" text-anchor="middle">Compare shape · domain · range · period</text></g>';
  if(/trigonometric graphs and identities/.test(t)){
   var gd1='',gd2='';for(var gi2=0;gi2<=100;gi2++){var ga2=2*Math.PI*gi2/100,gx2=70+550*gi2/100;gd1+=(gi2?'L':'M')+gx2.toFixed(2)+' '+(170-85*Math.sin(ga2)).toFixed(2);gd2+=(gi2?'L':'M')+gx2.toFixed(2)+' '+(170-85*Math.cos(ga2)).toFixed(2);}
   return axes()+'<path d="'+gd1+'" fill="none" stroke="#2563eb" stroke-width="3"/><path d="'+gd2+'" fill="none" stroke="#059669" stroke-width="3"/><path d="M207.5 30V305M482.5 30V305" stroke="#dc2626" stroke-dasharray="5 5"/><text x="555" y="50">sin x</text><text x="555" y="285">cos x</text><text x="340" y="325" text-anchor="middle">sin²x + cos²x = 1</text>';
  }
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
DG['math_itf_2d']=DG['math_itf_2d']||svg("Inverse trigonometric functions and principal range","प्रतिलोम त्रिकोणमितीय फलन एवं मुख्य परास",'<path d="M55 175H625M340 300V35" stroke="#64748b" stroke-width="2"/><path d="M120 270Q190 170 340 95Q490 20 560 15" fill="none" stroke="#2563eb" stroke-width="4"/><path d="M120 270L560 15" stroke="#dc2626" stroke-width="2" stroke-dasharray="6 5"/><text x="470" y="55">y = sin⁻¹x</text><text x="340" y="325" text-anchor="middle">−1 ≤ x ≤ 1,  −π/2 ≤ y ≤ π/2</text>');
DG['math_lpp_2d']=DG['math_lpp_2d']||svg("Linear programming feasible region","रैखिक प्रोग्रामन का संभव क्षेत्र",'<path d="M55 285H620M75 300V35" stroke="#64748b" stroke-width="2"/><path d="M110 285L110 95L280 35L470 35L470 285Z" fill="#60a5fa" fill-opacity=".2" stroke="#2563eb" stroke-width="2"/><path d="M110 95L470 285M110 285L470 35" stroke="#dc2626" stroke-width="2"/><circle cx="110" cy="95" r="5" fill="#dc2626"/><circle cx="470" cy="35" r="5" fill="#dc2626"/><text x="330" y="315" text-anchor="middle">Feasible region: intersection of all half-planes</text>');
if(typeof DG['oly_jensen']!=='function')DG['oly_jensen']=svg("Jensen's inequality and convexity","जेन्सेन असमता एवं उत्तलता",'<path d="M55 275H625M75 290V35" stroke="#64748b" stroke-width="2"/><path d="M90 245 Q330 20 590 245" fill="none" stroke="#2563eb" stroke-width="4"/><path d="M160 180L510 180" stroke="#dc2626" stroke-width="3" stroke-dasharray="6 4"/><circle cx="160" cy="180" r="6" fill="#dc2626"/><circle cx="510" cy="180" r="6" fill="#dc2626"/><text x="340" y="315" text-anchor="middle">f(λx+(1−λ)y) ≤ λf(x)+(1−λ)f(y)</text>');
if(typeof DG['math15_mod_clock']!=='function')DG['math15_mod_clock']=svg("Modular arithmetic clock","मॉड्यूलर अंकगणित घड़ी",'<circle cx="340" cy="175" r="112" fill="none" stroke="#2563eb" stroke-width="3"/><g font-size="15" font-weight="700" text-anchor="middle">'+Array.from({length:12},(_,i)=>'<text x="'+(340+88*Math.sin(i*Math.PI/6))+'" y="'+(180-88*Math.cos(i*Math.PI/6))+'">'+(i===0?12:i)+'</text>').join('')+'</g><path d="M340 175L416 131" stroke="#dc2626" stroke-width="4"/><path d="M340 175L340 75" stroke="#059669" stroke-width="3"/><text x="340" y="315" text-anchor="middle">7 + 8 ≡ 3 (mod 12)</text>');
if(typeof DG['math16_radical_axis']!=='function')DG['math16_radical_axis']=svg("Radical axis of two circles","दो वृत्तों का मूल-अक्ष",'<circle cx="245" cy="175" r="105" fill="#60a5fa" fill-opacity=".12" stroke="#2563eb" stroke-width="3"/><circle cx="430" cy="175" r="82" fill="#f59e0b" fill-opacity=".10" stroke="#d97706" stroke-width="3"/><path d="M330 45V305" stroke="#dc2626" stroke-width="3" stroke-dasharray="7 5"/><circle cx="330" cy="175" r="5" fill="#dc2626"/><text x="340" y="315" text-anchor="middle">Power from both centres is equal on the radical axis</text>');
CH.forEach(function(ch){
 if(ch.subject!=='maths')return;
 var n=Number(ch.ord),count=0,keyCounts={};
 (ch.sections||[]).forEach(function(s){if(s.dg&&typeof DG[s.dg]==='function')keyCounts[s.dg]=(keyCounts[s.dg]||0)+1;});
 (ch.sections||[]).forEach(function(s,i){
  var heading=(s.h&&s.h.en)||'';
  var numbered=/^\s*\d+(?:\.\d+)*\s+/.test(heading);
  var exact=authoredKey(n,heading);
  var duplicate=s.dg&&typeof DG[s.dg]==='function'&&keyCounts[s.dg]>1;
  var body=null;
  if(!numbered&&!exact){
   body=topicSpecific(n,heading,i)||choose(n,heading,i);
   if(!body)return;
  }
  if(exact&&typeof DG[exact]==='function'){s.dg=exact;return;}
  if(s.dg&&typeof DG[s.dg]==='function'&&keyCounts[s.dg]===1)return;
  if(!body)body=(duplicate||!s.dg||typeof DG[s.dg]!=='function')?topicSpecific(n,heading,i):null;
  if(!body)body=choose(n,heading,i);
  if(!body&&s.dg&&typeof DG[s.dg]==='function')return;
  if(!body)return;
  var key='topic_auto_'+n+'_'+i;
  DG[key]=svg(heading,(s.h&&s.h.hi)||heading,body);
  s.dg=key;count++;
 });
 ch._topicDiagramFallbacks=count;
});

/* Apply the same Hindi SVG-label dictionary to all chapter-authored visuals. */
Object.keys(DG).forEach(function(key){
 var original=DG[key];
 if(typeof original!=='function'||original._venuHindiWrapped)return;
 var wrapped=function(lang){
  var output=original(lang);
  return lang==='hi'?hindiBody(output):output;
 };
 wrapped._venuHindiWrapped=true;
 DG[key]=wrapped;
});
})();