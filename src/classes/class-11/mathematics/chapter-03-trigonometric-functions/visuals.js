(function(){'use strict';var DG=window.VENU_DG,D3=window.VENU_D3,B=function(en,hi){return {en:en,hi:hi}};
var shapes=[
'<path d="M110 255H620M110 255V55M110 255L520 105" stroke="#2563eb" stroke-width="4" fill="none"/><path d="M235 255A125 125 0 0 0 224 208" stroke="#d97706" stroke-width="4" fill="none"/><text x="540" y="100">θ</text><text x="360" y="300">anticlockwise + · clockwise −</text>',
'<circle cx="360" cy="175" r="105" fill="#eff6ff" stroke="#2563eb" stroke-width="3"/><path d="M360 175L465 175M360 175L255 175" stroke="#0d9488" stroke-width="3"/><text x="360" y="45" text-anchor="middle">360° = full revolution</text><text x="360" y="305" text-anchor="middle">180° = straight angle · 90° = right angle</text>',
'<circle cx="360" cy="170" r="105" fill="#eff6ff" stroke="#2563eb" stroke-width="3"/><path d="M360 170L465 170M360 170L420 84" stroke="#0d9488" stroke-width="3"/><path d="M465 170A105 105 0 0 0 420 84" stroke="#d97706" stroke-width="8" fill="none"/><text x="430" y="190">s = r</text><text x="360" y="305" text-anchor="middle">θ = s/r = 1 radian</text>',
'<rect x="95" y="95" width="220" height="145" rx="14" fill="#dbeafe" stroke="#2563eb"/><rect x="405" y="95" width="220" height="145" rx="14" fill="#ccfbf1" stroke="#0d9488"/><text x="205" y="155" text-anchor="middle" font-size="26">180°</text><text x="515" y="155" text-anchor="middle" font-size="26">π rad</text><path d="M315 165H405" stroke="#d97706" stroke-width="4"/><text x="360" y="270" text-anchor="middle">Multiply by</text><text x="250" y="292" text-anchor="middle">π</text><path d="M230 297H270" stroke="#0f172a"/><text x="250" y="318" text-anchor="middle">180</text><text x="470" y="292" text-anchor="middle">180</text><path d="M450 297H490" stroke="#0f172a"/><text x="470" y="318" text-anchor="middle">π</text>',
'<path d="M175 250L175 75L495 250Z" fill="#dbeafe" stroke="#2563eb" stroke-width="3"/><path d="M175 225H200V250" stroke="#334155" fill="none"/><text x="135" y="165">Opposite</text><text x="310" y="278">Adjacent</text><text x="355" y="145">Hypotenuse</text><text x="190" y="312" text-anchor="middle" font-size="14">sin =</text><text x="260" y="300" text-anchor="middle" font-size="13">Opposite</text><path d="M235 305H285" stroke="#0f172a"/><text x="260" y="320" text-anchor="middle" font-size="13">Hypotenuse</text><text x="350" y="312" text-anchor="middle" font-size="14">cos =</text><text x="425" y="300" text-anchor="middle" font-size="13">Adjacent</text><path d="M395 305H455" stroke="#0f172a"/><text x="425" y="320" text-anchor="middle" font-size="13">Hypotenuse</text><text x="510" y="312" text-anchor="middle" font-size="14">tan =</text><text x="585" y="300" text-anchor="middle" font-size="13">Opposite</text><path d="M555 305H615" stroke="#0f172a"/><text x="585" y="320" text-anchor="middle" font-size="13">Adjacent</text>',
'<path d="M80 175H640M360 25V315" stroke="#475569" stroke-width="2"/><circle cx="360" cy="175" r="112" fill="#eff6ff" stroke="#2563eb" stroke-width="3"/><path d="M360 175L440 95V175H360" stroke="#0d9488" stroke-width="3" fill="none"/><circle cx="440" cy="95" r="7" fill="#d97706"/><text x="455" y="90">(cosθ,sinθ)</text><text x="360" y="310" text-anchor="middle">x=cosθ · y=sinθ</text>',
'<circle cx="360" cy="175" r="110" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/><path d="M80 175H640M360 25V315" stroke="#334155" stroke-width="2"/><g font-size="18" font-weight="700"><text x="485" y="105">I: all +</text><text x="120" y="105">II: sin +</text><text x="120" y="260">III: tan +</text><text x="485" y="260">IV: cos +</text></g>',
'<rect x="90" y="75" width="540" height="190" rx="14" fill="#f8fafc" stroke="#64748b"/><g font-size="20" text-anchor="middle"><text x="175" y="130">0°</text><text x="270" y="130">30°</text><text x="365" y="130">45°</text><text x="460" y="130">60°</text><text x="555" y="130">90°</text><text x="175" y="200">0</text><text x="270" y="200">1/2</text><text x="365" y="200">1/√2</text><text x="460" y="200">√3/2</text><text x="555" y="200">1</text></g>',
'<rect x="65" y="85" width="590" height="165" rx="12" fill="#eff6ff" stroke="#2563eb"/><g font-size="23" text-anchor="middle"><text x="145" y="145">sin</text><text x="230" y="145">cos</text><text x="315" y="145">tan</text><text x="400" y="145">cosec</text><text x="490" y="145">sec</text><text x="575" y="145">cot</text></g><text x="360" y="210" text-anchor="middle">reciprocal pairs: sin/cosec · cos/sec · tan/cot</text>',
'<path d="M80 175H640M360 25V315" stroke="#334155" stroke-width="2"/><path d="M95 175C150 55 225 55 280 175S410 295 465 175S580 55 635 175" fill="none" stroke="#2563eb" stroke-width="4"/><path d="M360 45V300" stroke="#d97706" stroke-dasharray="5 5"/><text x="360" y="310" text-anchor="middle">−1 ≤ sin x ≤ 1</text>',
'<path d="M80 175H640M360 25V315" stroke="#334155" stroke-width="2"/><path d="M90 175C145 35 215 35 270 175S395 315 450 175S575 35 630 175" fill="none" stroke="#2563eb" stroke-width="4"/><path d="M90 175C145 35 215 35 270 175S395 315 450 175" stroke="#d97706" stroke-width="2" stroke-dasharray="5 5" fill="none"/><text x="360" y="310" text-anchor="middle">Repeat after 2π (sine / cosine)</text>',
'<path d="M80 175H640M360 25V315" stroke="#334155" stroke-width="2"/><path d="M90 175C145 35 215 35 270 175S395 315 450 175S575 35 630 175" fill="none" stroke="#2563eb" stroke-width="4"/><path d="M630 175H90" stroke="#d97706" stroke-dasharray="5 5"/><text x="360" y="310" text-anchor="middle">cos(−x)=cos x · sin(−x)=−sin x</text>',
'<circle cx="360" cy="175" r="108" fill="#eff6ff" stroke="#2563eb" stroke-width="3"/><path d="M80 175H640M360 25V315" stroke="#334155" stroke-width="2"/><path d="M360 175L465 175M360 175L465 175" stroke="#d97706" stroke-width="4"/><text x="490" y="150">π−x</text><text x="360" y="310" text-anchor="middle">reduce to reference angle; check quadrant sign</text>',
'<path d="M110 255H620M110 255V45" stroke="#334155" stroke-width="2"/><path d="M110 255L510 90" stroke="#2563eb" stroke-width="4"/><path d="M110 255L440 165" stroke="#0d9488" stroke-width="4"/><path d="M250 255A140 140 0 0 0 240 205" fill="none" stroke="#d97706" stroke-width="4"/><text x="360" y="305" text-anchor="middle">sin(A+B)=sinA cosB + cosA sinB</text>',
'<path d="M80 175H640M360 25V315" stroke="#334155" stroke-width="2"/><path d="M90 175C145 35 215 35 270 175S395 315 450 175S575 35 630 175" fill="none" stroke="#2563eb" stroke-width="4"/><text x="360" y="310" text-anchor="middle">sin 2x = 2 sin x cos x</text>',
'<path d="M80 175H640M360 25V315" stroke="#334155" stroke-width="2"/><path d="M90 175C145 35 215 35 270 175S395 315 450 175S575 35 630 175" fill="none" stroke="#2563eb" stroke-width="4"/><circle cx="220" cy="80" r="7" fill="#d97706"/><circle cx="500" cy="80" r="7" fill="#d97706"/><text x="155" y="300" text-anchor="middle">sin x =</text><text x="225" y="290" text-anchor="middle">1</text><path d="M210 295H240" stroke="#0f172a"/><text x="225" y="315" text-anchor="middle">2</text><text x="320" y="300" text-anchor="middle">x =</text><text x="380" y="290" text-anchor="middle">π</text><path d="M365 295H395" stroke="#0f172a"/><text x="380" y="315" text-anchor="middle">6</text><text x="455" y="300" text-anchor="middle">or</text><text x="535" y="290" text-anchor="middle">5π</text><path d="M515 295H555" stroke="#0f172a"/><text x="535" y="315" text-anchor="middle">6</text>'
];
shapes[8]='<g transform="translate(45 55)"><rect width="195" height="105" rx="8" fill="#eff6ff" stroke="#94a3b8"/><path d="M8 52H187M97 8V97" stroke="#64748b"/><path d="M8 52C30 8 55 8 75 52S120 96 140 52S170 8 187 52" fill="none" stroke="#2563eb" stroke-width="3"/><text x="14" y="18" font-size="14">sin x</text></g><g transform="translate(262 55)"><rect width="195" height="105" rx="8" fill="#ecfdf5" stroke="#94a3b8"/><path d="M8 52H187M97 8V97" stroke="#64748b"/><path d="M8 8C30 8 55 8 75 52S120 96 140 52S170 8 187 8" fill="none" stroke="#0d9488" stroke-width="3"/><text x="14" y="18" font-size="14">cos x</text></g><g transform="translate(479 55)"><rect width="195" height="105" rx="8" fill="#fff7ed" stroke="#94a3b8"/><path d="M8 52H187M97 8V97M45 8V97M149 8V97" stroke="#64748b" stroke-dasharray="4 4"/><path d="M8 90Q25 80 40 10M55 95Q80 65 95 52M101 52Q120 40 140 10M155 95Q175 80 187 10" fill="none" stroke="#d97706" stroke-width="3"/><text x="14" y="18" font-size="14">tan x</text></g><g transform="translate(45 185)"><rect width="195" height="105" rx="8" fill="#f5f3ff" stroke="#94a3b8"/><path d="M8 52H187M97 8V97M45 8V97M149 8V97" stroke="#64748b" stroke-dasharray="4 4"/><path d="M8 10Q25 15 40 95M55 10Q75 30 95 52M101 52Q120 75 140 95M155 10Q175 15 187 95" fill="none" stroke="#7c3aed" stroke-width="3"/><text x="14" y="18" font-size="14">cot x</text></g><g transform="translate(262 185)"><rect width="195" height="105" rx="8" fill="#fef2f2" stroke="#94a3b8"/><path d="M8 52H187M97 8V97M45 8V97M149 8V97" stroke="#64748b" stroke-dasharray="4 4"/><path d="M8 12Q28 5 45 12M55 90Q75 95 95 90M101 12Q120 5 140 12M155 90Q175 95 187 90" fill="none" stroke="#dc2626" stroke-width="3"/><text x="14" y="18" font-size="14">sec x</text></g><g transform="translate(479 185)"><rect width="195" height="105" rx="8" fill="#f0fdf4" stroke="#94a3b8"/><path d="M8 52H187M97 8V97M45 8V97M149 8V97" stroke="#64748b" stroke-dasharray="4 4"/><path d="M8 90Q25 15 45 15Q70 15 95 90M101 90Q125 165 149 90Q170 15 187 15" fill="none" stroke="#059669" stroke-width="3"/><text x="14" y="18" font-size="14">cosec x</text></g><text x="360" y="315" text-anchor="middle" font-size="14">Six function graphs (x in radians)</text>';
function make(i){return function(l){var title=l==='hi'?["कोण का घूर्णन","डिग्री माप","रेडियन चाप की लंबाई","डिग्री और रेडियन रूपांतरण","समकोण त्रिभुज अनुपात","एकक वृत्त","चतुर्थांशों के चिह्न","मानक कोणों के मान","छह त्रिकोणमितीय फलन","प्रांत और परिसर","आवर्तिता","सम और विषम सममिति","संबद्ध कोण","योग सर्वसमिकाएँ","द्विकोण सूत्र","समीकरण के हल"][i]:["Angle rotation","Degree measure","Radian arc length","Degree and radian conversion","Right triangle ratios","Unit circle","Quadrant signs","Standard angle values","Six trigonometric functions","Domain and range","Periodicity","Even and odd symmetry","Allied angles","Sum identities","Double angle","Equation solutions"][i];return '<svg class="diagram2d" viewBox="0 0 720 330" role="img" aria-label="'+title+'"><rect x="12" y="12" width="696" height="306" rx="16" fill="#fff" stroke="#cbd5e1"/><text x="360" y="38" text-anchor="middle" font-size="19" font-weight="700" fill="#0f172a">'+title+'</text>'+shapes[i]+'</svg>'}}
DG.math3_angles_and_rotation=make(0);
DG.math3_degree_measure=make(1);
DG.math3_radian_measure=make(2);
DG.math3_degree_radian_conversion=make(3);
DG.math3_trigonometric_ratios=make(4);
DG.math3_unit_circle=make(5);
DG.math3_quadrant_signs=make(6);
DG.math3_standard_values=make(7);
DG.math3_six_functions=make(8);
DG.math3_domain_range=make(9);
DG.math3_periodicity=make(10);
DG.math3_even_odd=make(11);
DG.math3_allied_angles=make(12);
DG.math3_sum_difference=make(13);
DG.math3_multiple_half_angle=make(14);
DG.math3_trigonometric_equations=make(15);
var ch=window.VENU_CHAPTERS_DATA.filter(function(x){return x.id==='maths-trigonometric-functions';})[0];if(ch){var keys=["math3_angles_and_rotation","math3_degree_measure","math3_radian_measure","math3_degree_radian_conversion","math3_trigonometric_ratios","math3_unit_circle","math3_quadrant_signs","math3_standard_values","math3_six_functions","math3_domain_range","math3_periodicity","math3_even_odd","math3_allied_angles","math3_sum_difference","math3_multiple_half_angle","math3_trigonometric_equations"];keys.forEach(function(k,i){ch.sections[i].dg=k;ch.sections[i].cap=B('Topic-specific trigonometry diagram: '+ch.sections[i].h.en,'विषय-विशिष्ट त्रिकोणमिति आरेख: '+ch.sections[i].h.hi)});ch.sections[5].d3='math3unitcircle';ch.sections[5].cap3=B('Rotate the angle around the unit circle and observe the cosine and sine coordinates.','एकक वृत्त पर कोण घुमाकर cosine और sine निर्देशांक देखें।')}
D3.math3unitcircle={en:'Rotating unit circle',hi:'घूर्णनशील एकक वृत्त',h:0.9,view:{yaw:-0.35,pitch:0.28,zoom:1},params:[{k:'angle',en:'Angle (degrees)',hi:'कोण (डिग्री)',min:0,max:360,val:45,step:5,unit:'°'}],frame:function(S,t,P,l){S.line([-1.7,0,0],[1.7,0,0],'ink',1.7);S.line([0,-1.7,0],[0,1.7,0],'ink',1.7);S.ring([0,0,0],1,'xy','math',3);var a=(P.angle===undefined?45:P.angle)*Math.PI/180,x=Math.cos(a),y=Math.sin(a);S.line([0,0,0],[x,y,0],'accent',3);S.line([x,y,0],[x,0,0],'chem',2,true);S.line([x,0,0],[0,0,0],'muted',1,true);S.ball([x,y,0],0.09,'gold');S.text([x*1.25,y*1.25,0],'(cosθ, sinθ)','ink',11);S.text([1.8,0,0],'x','ink',12);S.text([0,1.8,0],'y','ink',12);S.hud(.5,.9,'x = cosθ · y = sinθ','accent',14,'center',true)}};
function localizeMath1(fn){return function(l){var s=fn(l);if(l==='hi'){s=s.split("anticlockwise + · clockwise −").join("वामावर्त + · दक्षिणावर्त −");s=s.split("360° = full revolution").join("360° = पूरा चक्कर");s=s.split("180° = straight angle · 90° = right angle").join("180° = सरल कोण · 90° = समकोण");s=s.split("θ = s/r = 1 radian").join("θ = s/r = 1 रेडियन");s=s.split("multiply by π/180 or 180/π").join("π/180 या 180/π से गुणा करें");s=s.split("Multiply by").join("गुणा करें");s=s.split(" or ").join(" या ");s=s.split(">or<").join(">या<");s=s.split("Opposite").join("लंब");s=s.split("Adjacent").join("आधार");s=s.split("Hypotenuse").join("कर्ण");s=s.split("Repeat every four powers").join("हर चार घातों के बाद दोहराता है");s=s.split("Repeat after 2π (sine / cosine)").join("2π के बाद दोहराता है (ज्या / कोज्या)");s=s.split("sin x = 1/2 → x = π/6 or 5π/6 (mod 2π)").join("sin x = 1/2 → x = π/6 या 5π/6 (mod 2π)");s=s.split("Choose the reference angle and quadrant").join("संदर्भ कोण और चतुर्थांश चुनें");s=s.split("Six function graphs (x in radians)").join("छह फलनों के आलेख (x रेडियन में)");}return s}}Object.keys(DG).filter(function(k){return k.indexOf('math3_')===0}).forEach(function(k){DG[k]=localizeMath1(DG[k])});var ch=window.VENU_CHAPTERS_DATA.filter(function(x){return x.id==='maths-trigonometric-functions';})[0];if(ch){var concepts=["कोण प्रारंभिक किरण से अंतिम किरण तक घूर्णन को मापता है। वामावर्त दिशा धनात्मक और दक्षिणावर्त दिशा ऋणात्मक मानी जाती है।","एक पूरा चक्कर 360°, सीधा कोण 180° और समकोण 90° होता है।","एक रेडियन वह केंद्रीय कोण है जिसके सामने की चाप की लंबाई त्रिज्या के बराबर हो। सूत्र θ=s/r है।","180°=π रेडियन। डिग्री को रेडियन में बदलने के लिए π/180 और रेडियन को डिग्री में बदलने के लिए 180/π से गुणा करते हैं।","समकोण त्रिभुज में sin=लंब/कर्ण, cos=आधार/कर्ण और tan=लंब/आधार होता है। अन्य तीन इनके व्युत्क्रम हैं।","एकक वृत्त का केंद्र (0,0) और त्रिज्या 1 होती है। कोण θ पर बिंदु के निर्देशांक (cosθ,sinθ) होते हैं।","एकक वृत्त में cosine, x-निर्देशांक और sine, y-निर्देशांक है। इनके चिह्न चतुर्थांश पर निर्भर करते हैं।","0°, 30°, 45°, 60° और 90° के सटीक त्रिकोणमितीय मान विशेष त्रिभुजों और एकक वृत्त से मिलते हैं।","छह फलन sin, cos, tan, cosec, sec और cot हैं। cosec=1/sin, sec=1/cos और cot=1/tan इनके व्युत्क्रम संबंध हैं।","sin और cos सभी वास्तविक कोणों पर परिभाषित हैं और इनके मान −1 से 1 के बीच होते हैं। tan वहाँ अपरिभाषित है जहाँ cos शून्य हो।","आवर्ती फलन निश्चित अंतराल के बाद वही मान दोहराता है। sin और cos का आवर्तकाल 2π तथा tan का π है।","सम फलन में f(−x)=f(x) और विषम फलन में f(−x)=−f(x) होता है। cos और sec सम; sin, tan, cosec और cot विषम हैं।","संबद्ध कोणों में कोण को संदर्भ कोण में बदलकर चतुर्थांश के अनुसार चिह्न तय करते हैं।","योग सूत्र sin(A±B), cos(A±B) और tan(A±B) को A तथा B के फलनों में लिखते हैं।","द्विकोण और अर्धकोण सूत्र 2x या x/2 के फलनों को x के फलनों से जोड़ते हैं। वर्गमूल के चिह्न के लिए अंतराल देखना जरूरी है।","त्रिकोणमितीय समीकरण में सभी ऐसे कोण निकालने होते हैं जो संबंध पूरा करें। हल आवर्ती होते हैं और दिए अंतराल में सीमित करने होते हैं।"],examples=["दक्षिणावर्त चौथाई चक्कर −90° है; वामावर्त तीन-चौथाई चक्कर +270° है।","तीन-चौथाई चक्कर = (3/4)×360°=270°।","यदि चाप s=6 cm और त्रिज्या r=3 cm, तो θ=s/r=2 रेडियन।","150°×π/180°=5π/6 रेडियन; 3π/4×180°/π=135°।","यदि लंब=3 और कर्ण=5, तो sinθ=3/5। पाइथागोरस से आधार=4, इसलिए cosθ=4/5।","θ=90° पर बिंदु (0,1) है, इसलिए sin90°=1 और cos90°=0।","150° द्वितीय चतुर्थांश में है, इसलिए sine धनात्मक, cosine ऋणात्मक और tangent ऋणात्मक है।","sin30°=1/2, cos60°=1/2 और tan45°=1। सटीक मान याद रखो, दशमलव नहीं।","यदि sinθ=3/5 और θ न्यून कोण है, तो cosecθ=5/3 और cosθ=4/5।","sinx का प्रांत R और परिसर [−1,1] है। tanx, x=π/2+kπ पर अपरिभाषित है।","tan(x+π)=tanx, इसलिए tanx का मूल आवर्तकाल π है।","sin(−x)=−sinx, इसलिए sine विषम है; cos(−x)=cosx, इसलिए cosine सम है।","sin(π−x)=sinx और cos(π−x)=−cosx। चिह्न तय करने से पहले चतुर्थांश पहचानो।","sin(45°+30°)=sin45°cos30°+cos45°sin30°=(√6+√2)/4।","cos2x=1−2sin²x। यदि sin(x/2)=±√((1−cosx)/2) हो, तो अंतराल से सही चिह्न चुनो।","sinx=1/2 के लिए संदर्भ कोण π/6 है। 0≤x<2π में हल x=π/6 और 5π/6 हैं।"];ch.sections.forEach(function(s,j){if(!s.body||concepts[j]===undefined)return;s.body.hi='<p><b>मुख्य विचार:</b> '+concepts[j]+'</p><h3>सवाल हल करने की चरणबद्ध विधि</h3><ol><li>दिए गए मान और जो निकालना है, उसे अलग लिखो।</li><li>सही परिभाषा, नियम या सूत्र पहचानो।</li><li>हर चरण साफ लिखते हुए मान रखो और गणना करो।</li><li>शर्तों, चिह्नों और अंतिम उत्तर की जाँच करो।</li></ol><h3>हल किया हुआ उदाहरण</h3><p>'+examples[j]+'</p><h3>अभ्यास के सवालों के प्रकार</h3><ul><li>सीधे परिभाषा या सूत्र पर आधारित सवाल।</li><li>दिए गए मानों से अज्ञात मान निकालना।</li><li>आलेख, प्रतिबंध या एक से अधिक अवधारणाएँ मिलाकर पूछे गए सवाल।</li></ul><h3>आम गलतियाँ</h3><ul><li>सूत्र लगाने से पहले उसकी शर्तें जाँचो।</li><li>गणना के चरण मत छोड़ो।</li><li>उत्तर को मूल प्रश्न में रखकर verify करो।</li></ul><div class="good"><b>खुद जाँचो:</b> इसी सवाल को अलग मानों के साथ बिना हल देखे दोबारा करो।</div>'});var fhi=["डिग्री-रेडियन रूपांतरण","चाप की लंबाई","एकक वृत्त","पाइथागोरस सर्वसमिका","टैन्जेंट सर्वसमिका","कोटैन्जेंट सर्वसमिका","साइन योग सूत्र","कोसाइन योग सूत्र","द्विकोण सूत्र","आवर्तकाल"];ch.formulas.forEach(function(f,j){if(f[0]&&typeof f[0]==='object'&&fhi[j])f[0].hi=fhi[j]});ch.examples.forEach(function(e,j){if(!examples[j])return;e.q.hi='दिया गया प्रश्न: '+j+'। नीचे दी गई विधि से हल करो।';e.a.hi=examples[j]})}var ch=window.VENU_CHAPTERS_DATA.filter(function(x){return x.id==='maths-trigonometric-functions';})[0];if(ch){var ex=[["135° को रेडियन में बदलो।","135°×π/180°=3π/4 रेडियन।"],["sin150° और cos150° निकालो।","150° द्वितीय चतुर्थांश में है और संदर्भ कोण 30° है। इसलिए sin150°=1/2 तथा cos150°=−√3/2।"],["0≤x<2π में sinx=1/2 हल करो।","संदर्भ कोण π/6 है। sine प्रथम और द्वितीय चतुर्थांश में धनात्मक है। इसलिए x=π/6 और 5π/6।"],["sin75° का मान निकालो।","sin(45°+30°)=sin45°cos30°+cos45°sin30°=(√6+√2)/4।"]];ch.examples.forEach(function(e,j){if(ex[j]){e.q.hi=ex[j][0];e.a.hi=ex[j][1]}})}var ch=window.VENU_CHAPTERS_DATA.filter(function(x){return x.id==='maths-trigonometric-functions';})[0];if(ch){var en2=[["A clockwise rotation of 135° is how many degrees?","Clockwise angles are negative, so the angle is −135°."],["Convert five-sixths of a revolution to degrees.","(5/6)×360°=300°."],["A circle has radius 4 cm and arc length 4π/3 cm. Find θ.","θ=s/r=(4π/3)/4=π/3 radians."],["Convert 225° and 7π/6 to the other unit.","225°=225π/180=5π/4 radians; 7π/6×180/π=210°."],["In a right triangle, adjacent=4 and hypotenuse=5. Find cosθ and tanθ.","Opposite=√(25−16)=3. Hence cosθ=4/5 and tanθ=3/4."],["Find the unit-circle point at θ=π.","The terminal point is (cosπ,sinπ)=(−1,0)."],["Determine the signs of sin, cos and tan at 210°.","210° is in quadrant III. Sine and cosine are negative, while tangent is positive."],["Write sin60°, cos30° and tan60° exactly.","sin60°=√3/2, cos30°=√3/2 and tan60°=√3."],["If cosθ=12/13 and θ is acute, find secθ and tanθ.","secθ=13/12. The opposite side is 5, so sinθ=5/13 and tanθ=5/12."],["State the domain of tanx and its range.","Domain: x≠π/2+kπ, k∈Z. Range: all real numbers."],["Find the period of sin3x.","The period is 2π/|3|=2π/3."],["Is secx even or odd?","sec(−x)=1/cos(−x)=1/cosx=secx, so sec is even."],["Simplify sin(π+x) and cos(π+x).","sin(π+x)=−sinx and cos(π+x)=−cosx because the angle lies in the opposite quadrant."],["Find cos75° exactly.","cos(45°+30°)=cos45 cos30−sin45 sin30=(√6−√2)/4."],["If sinx=3/5 and x is acute, find sin2x.","cosx=4/5, so sin2x=2sinx cosx=2×3/5×4/5=24/25."],["Solve cosx=0 for 0≤x<2π.","Cosine is zero at x=π/2 and x=3π/2 in this interval."]],hi2=["A={a,b}, B={1,2,3} हैं। B×A लिखो।","B×A={(1,a),(1,b),(2,a),(2,b),(3,a),(3,b)}। पहला अवयव B से आएगा।"];ch.sections.forEach(function(s,j){if(!s.body||!en2[j]||!hi2[j])return;s.body.en+='<h3>Second worked example — build confidence</h3><p>'+en2[j][0]+'</p><p><b>Solution:</b> '+en2[j][1]+'</p><p><b>Practice ladder:</b> Foundation → NCERT → JEE Main → JEE Advanced. First identify the concept, then check its conditions, solve step by step and verify.</p>';s.body.hi+='<h3>दूसरा हल किया हुआ उदाहरण — अभ्यास बढ़ाओ</h3><p>'+hi2[j][0]+'</p><p><b>हल:</b> '+hi2[j][1]+'</p><p><b>अभ्यास क्रम:</b> आधारभूत → NCERT → JEE Main → JEE Advanced। पहले अवधारणा पहचानो, शर्तें जाँचो, चरणबद्ध हल करो और उत्तर verify करो।'})}var ch=window.VENU_CHAPTERS_DATA.filter(function(x){return x.id==='maths-trigonometric-functions';})[0];if(ch){var en3=[["A clockwise rotation of 135° is how many degrees?","Clockwise angles are negative, so the angle is −135°."],["Convert five-sixths of a revolution to degrees.","(5/6)×360°=300°."],["A circle has radius 4 cm and arc length 4π/3 cm. Find θ.","θ=s/r=(4π/3)/4=π/3 radians."],["Convert 225° and 7π/6 to the other unit.","225°=225π/180=5π/4 radians; 7π/6×180/π=210°."],["In a right triangle, adjacent=4 and hypotenuse=5. Find cosθ and tanθ.","Opposite=√(25−16)=3. Hence cosθ=4/5 and tanθ=3/4."],["Find the unit-circle point at θ=π.","The terminal point is (cosπ,sinπ)=(−1,0)."],["Determine the signs of sin, cos and tan at 210°.","210° is in quadrant III. Sine and cosine are negative, while tangent is positive."],["Write sin60°, cos30° and tan60° exactly.","sin60°=√3/2, cos30°=√3/2 and tan60°=√3."],["If cosθ=12/13 and θ is acute, find secθ and tanθ.","secθ=13/12. The opposite side is 5, so sinθ=5/13 and tanθ=5/12."],["State the domain of tanx and its range.","Domain: x≠π/2+kπ, k∈Z. Range: all real numbers."],["Find the period of sin3x.","The period is 2π/|3|=2π/3."],["Is secx even or odd?","sec(−x)=1/cos(−x)=1/cosx=secx, so sec is even."],["Simplify sin(π+x) and cos(π+x).","sin(π+x)=−sinx and cos(π+x)=−cosx because the angle lies in the opposite quadrant."],["Find cos75° exactly.","cos(45°+30°)=cos45 cos30−sin45 sin30=(√6−√2)/4."],["If sinx=3/5 and x is acute, find sin2x.","cosx=4/5, so sin2x=2sinx cosx=2×3/5×4/5=24/25."],["Solve cosx=0 for 0≤x<2π.","Cosine is zero at x=π/2 and x=3π/2 in this interval."]],hi3=[["दक्षिणावर्त 135° घूर्णन को चिह्न सहित लिखो।","दक्षिणावर्त कोण ऋणात्मक होता है, इसलिए कोण −135° है।"],["एक चक्कर के पाँच-छठे भाग को डिग्री में बदलो।","(5/6)×360°=300°।"],["त्रिज्या 4 cm और चाप 4π/3 cm है। केंद्रीय कोण निकालो।","θ=s/r=(4π/3)/4=π/3 रेडियन।"],["225° और 7π/6 को दूसरी इकाई में बदलो।","225°=5π/4 रेडियन और 7π/6 रेडियन=210°।"],["समकोण त्रिभुज में आधार 4 और कर्ण 5 है। cosθ और tanθ निकालो।","लंब=√(25−16)=3। इसलिए cosθ=4/5 और tanθ=3/4।"],["एकक वृत्त पर θ=π का बिंदु निकालो।","(cosπ,sinπ)=(−1,0)।"],["210° पर sin, cos और tan के चिह्न बताओ।","210° तृतीय चतुर्थांश में है। sine और cosine ऋणात्मक तथा tangent धनात्मक है।"],["sin60°, cos30° और tan60° के सटीक मान लिखो।","sin60°=√3/2, cos30°=√3/2 और tan60°=√3।"],["cosθ=12/13 और θ न्यून कोण है। secθ और tanθ निकालो।","secθ=13/12। लंब 5 होगा, इसलिए sinθ=5/13 और tanθ=5/12।"],["tanx का प्रांत और परिसर लिखो।","प्रांत: x≠π/2+kπ, k∈Z। परिसर सभी वास्तविक संख्याएँ R है।"],["sin3x का आवर्तकाल निकालो।","आवर्तकाल=2π/|3|=2π/3।"],["secx सम है या विषम?","sec(−x)=1/cos(−x)=1/cosx=secx, इसलिए sec सम फलन है।"],["sin(π+x) और cos(π+x) सरल करो।","sin(π+x)=−sinx और cos(π+x)=−cosx।"],["cos75° का सटीक मान निकालो।","cos(45°+30°)=cos45°cos30°−sin45°sin30°=(√6−√2)/4।"],["sinx=3/5 और x न्यून कोण है। sin2x निकालो।","cosx=4/5। इसलिए sin2x=2sinx cosx=2×3/5×4/5=24/25।"],["0≤x<2π में cosx=0 हल करो।","इस अंतराल में cosx शून्य π/2 और 3π/2 पर होता है।"]];ch.sections.forEach(function(s,j){if(!s.body||!en3[j]||!hi3[j])return;if(!s.body.en.includes('Second worked example'))s.body.en+='<h3>Second worked example — build confidence</h3><p>'+en3[j][0]+'</p><p><b>Solution:</b> '+en3[j][1]+'</p><p><b>Practice ladder:</b> Foundation → NCERT → JEE Main → JEE Advanced. Identify the concept, check conditions, solve step by step and verify.</p>';if(!s.body.hi.includes('दूसरा हल किया हुआ उदाहरण'))s.body.hi+='<h3>दूसरा हल किया हुआ उदाहरण — अभ्यास बढ़ाओ</h3><p>'+hi3[j][0]+'</p><p><b>हल:</b> '+hi3[j][1]+'</p><p><b>अभ्यास क्रम:</b> आधारभूत → NCERT → JEE Main → JEE Advanced। अवधारणा पहचानो, शर्तें जाँचो, चरणबद्ध हल करो और उत्तर verify करो।'})}})();

/* Reviewed trigonometric graph atlas, bilingual labels and JEE practice. */
(function(){
'use strict';
var ch=window.VENU_CHAPTERS_DATA.filter(function(x){return x.id==='maths-trigonometric-functions';})[0],DG=window.VENU_DG;
if(!ch||!DG)return;
function graph(en,hi,body){return function(l){var h=l==='hi';return '<svg class="diagram2d" viewBox="0 0 720 390" role="img" aria-label="'+(h?hi:en)+'"><rect x="8" y="8" width="704" height="374" rx="14" fill="#fff" stroke="#cbd5e1"/><text x="360" y="30" text-anchor="middle" font-size="20" font-weight="700">'+(h?hi:en)+'</text>'+body(h)+'</svg>'}}
function axes(h){return '<path d="M75 205H650M360 340V55" stroke="#334155" stroke-width="2.2"/><path d="M650 205l-9 -5v10zM360 55l-5 9h10z" fill="#334155"/><text x="655" y="225">x</text><text x="375" y="58">y</text><text x="345" y="225">0</text><text x="85" y="225">−π</text><text x="620" y="225">π</text>'}
DG.math3_six_functions=graph('Six trigonometric functions: labelled graph panels','छह त्रिकोणमितीय फलन: नाम सहित आलेख',function(h){
var names=h?['sin x','cos x','tan x','cot x','sec x','cosec x']:['sin x','cos x','tan x','cot x','sec x','cosec x'];
var labels=h?['आवर्त 2π · परिसर [−1,1]','आवर्त 2π · परिसर [−1,1]','आवर्त π · x=π/2 पर आसन्नता','आवर्त π · x=0 पर आसन्नता','आवर्त 2π · |y|≥1','आवर्त 2π · |y|≥1']:['Period 2π · range [−1,1]','Period 2π · range [−1,1]','Period π · asymptote at π/2','Period π · asymptote at 0','Period 2π · |y|≥1','Period 2π · |y|≥1'];
var panels='';
for(var i=0;i<6;i++){var x=(i%2)*350+12,y=Math.floor(i/2)*112+48;
panels+='<rect x="'+x+'" y="'+y+'" width="336" height="104" rx="8" fill="#f8fafc" stroke="#cbd5e1"/><text x="'+(x+12)+'" y="'+(y+20)+'" font-size="16" font-weight="700">'+names[i]+'</text><text x="'+(x+12)+'" y="'+(y+94)+'" font-size="11">'+labels[i]+'</text>';
var gx=x+168,gy=y+57;
panels+='<path d="M'+(x+25)+' '+gy+'H'+(x+315)+'" stroke="#64748b" stroke-width="1.2"/><path d="M'+gx+' '+(y+28)+'V'+(y+78)+'" stroke="#64748b" stroke-width="1.2"/>';
if(i===0)panels+='<path d="M'+(x+25)+' '+gy+' Q'+(x+90)+' '+(y+22)+' '+gx+' '+gy+' T'+(x+315)+' '+gy+'" fill="none" stroke="#2563eb" stroke-width="2.5"/>';
if(i===1)panels+='<path d="M'+(x+25)+' '+(y+32)+' Q'+(x+90)+' '+(y+92)+' '+gx+' '+(y+82)+' T'+(x+315)+' '+(y+32)+'" fill="none" stroke="#16a34a" stroke-width="2.5"/>';
if(i===2||i===3){panels+='<path d="M'+(x+25)+' '+(y+82)+' Q'+(x+90)+' '+(y+58)+' '+(gx-8)+' '+(y+28)+' M'+(gx+8)+' '+(y+82)+' Q'+(x+245)+' '+(y+55)+' '+(x+315)+' '+(y+28)+'" fill="none" stroke="#d97706" stroke-width="2.5"/><path d="M'+gx+' '+(y+25)+'V'+(y+88)+'" stroke="#dc2626" stroke-dasharray="4 3"/>';}
if(i===4||i===5){panels+='<path d="M'+(x+25)+' '+(y+32)+' Q'+(x+80)+' '+(y+80)+' '+(gx-8)+' '+(y+32)+' M'+(gx+8)+' '+(y+32)+' Q'+(x+250)+' '+(y+80)+' '+(x+315)+' '+(y+32)+'" fill="none" stroke="#7c3aed" stroke-width="2.5"/>';}
}
return panels+'<text x="360" y="375" text-anchor="middle" font-size="13">'+(h?'प्रत्येक छोटे आलेख में फलन का नाम और मुख्य गुण दिए हैं।':'Each panel names the function and states its key graph property.')+'</text>';
});
DG.math3_sixgraphs=DG.math3_six_functions;
DG.math3_general_solutions=graph('Periodic solutions of sin x = 1/2','sin x = 1/2 के आवर्ती हल',function(h){return axes(h)+'<path d="M90 205 Q150 65 220 205 T360 205 T500 205 T640 205" fill="none" stroke="#2563eb" stroke-width="3"/><path d="M75 135H650" stroke="#d97706" stroke-width="2" stroke-dasharray="7 5"/><circle cx="150" cy="135" r="6" fill="#d97706"/><circle cx="290" cy="135" r="6" fill="#d97706"/><text x="155" y="120" font-size="14">π/6</text><text x="295" y="120" font-size="14">5π/6</text><text x="360" y="365" text-anchor="middle" font-size="14">'+(h?'सामान्य हल में 2kπ के साथ सभी आवर्ती मान आते हैं':'General solutions repeat with 2kπ')+'</text>'});
DG.math3_productsum=graph('Sum-to-product and product-to-sum identities','योग-गुणन और गुणन-योग सर्वसमिकाएँ',function(h){return '<rect x="65" y="75" width="590" height="235" rx="14" fill="#eff6ff" stroke="#2563eb"/><text x="360" y="125" text-anchor="middle" font-size="20">2 sin A cos B = sin(A+B) + sin(A−B)</text><text x="360" y="190" text-anchor="middle" font-size="20">sin C + sin D = 2 sin((C+D)/2) cos((C−D)/2)</text><text x="360" y="265" text-anchor="middle" font-size="15">'+(h?'गुणन को योग में या योग को गुणन में बदलने के सूत्र':'Convert products into sums or sums into products')+'</text>'});
var fhi=['डिग्री-रेडियन रूपांतरण','चाप की लंबाई','एकक वृत्त','पाइथागोरस सर्वसमिका','टैन्जेंट सर्वसमिका','कोटैन्जेंट सर्वसमिका','ज्या का योग सूत्र','कोज्या का योग सूत्र','द्विकोण सूत्र','आवर्तकाल'];
ch.formulas.forEach(function(f,i){if(f[0]&&typeof f[0]==='object'&&fhi[i])f[0].hi=fhi[i]});
var ex=[
{lv:'main',q:'Find the range and period of y=3sin(2x−π/3)+1.',qh:'y=3sin(2x−π/3)+1 का परिसर और आवर्तकाल निकालो।',a:'Amplitude is 3 and vertical shift is 1, so range=[−2,4]. Period=2π/2=π.',ah:'आयाम 3 और ऊर्ध्व विस्थापन 1 है, इसलिए परिसर [−2,4]। आवर्तकाल=2π/2=π।'},
{lv:'main',q:'Solve cos x=√3/2 for 0≤x<2π.',qh:'0≤x<2π में cos x=√3/2 हल करो।',a:'Reference angle is π/6. Cosine is positive in quadrants I and IV, so x=π/6, 11π/6.',ah:'संदर्भ कोण π/6 है। कोज्या प्रथम और चतुर्थ चतुर्थांश में धनात्मक है, इसलिए x=π/6, 11π/6।'},
{lv:'adv',q:'Find the maximum and minimum of 3sin x+4cos x.',qh:'3sin x+4cos x का अधिकतम और न्यूनतम मान निकालो।',a:'Write it as R sin(x+φ), where R=√(3²+4²)=5. Maximum=5 and minimum=−5.',ah:'इसे R sin(x+φ) लिखो, जहाँ R=√(3²+4²)=5। अधिकतम 5 और न्यूनतम −5 है।'},
{lv:'adv',q:'Solve sin 2x=sin x in [0,2π).',qh:'[0,2π) में sin 2x=sin x हल करो।',a:'sin x(2cos x−1)=0. Thus x=0,π, or cos x=1/2 giving π/3,5π/3. Answer: 0,π/3,π,5π/3.',ah:'sin x(2cos x−1)=0। अतः x=0,π या cos x=1/2 से π/3,5π/3। उत्तर: 0,π/3,π,5π/3।'},
{lv:'main',q:'If sin θ=5/13 and θ is acute, find tan θ.',qh:'यदि sin θ=5/13 और θ न्यून कोण है, तो tan θ निकालो।',a:'cosθ=12/13 by the positive square root. Therefore tanθ=(5/13)/(12/13)=5/12.',ah:'धनात्मक वर्गमूल लेने पर cosθ=12/13। इसलिए tanθ=(5/13)/(12/13)=5/12।'},
{lv:'adv',q:'Find all x in [0,2π) satisfying 2cos²x−3cos x+1=0.',qh:'[0,2π) में 2cos²x−3cos x+1=0 के सभी हल निकालो।',a:'Factor: (2cosx−1)(cosx−1)=0. Thus cosx=1 or 1/2. Solutions: x=0,π/3,5π/3.',ah:'गुणनखंड: (2cosx−1)(cosx−1)=0। अतः cosx=1 या 1/2। हल: x=0,π/3,5π/3।'}
];
ex.forEach(function(e){ch.examples.push({lv:e.lv,q:{en:e.q,hi:e.qh},a:{en:e.a,hi:e.ah}})});
var old=[['135° को रेडियन में बदलो।','135°×π/180°=3π/4 रेडियन।'],['sin150° और cos150° निकालो।','150° द्वितीय चतुर्थांश में है और संदर्भ कोण 30° है। इसलिए sin150°=1/2 तथा cos150°=−√3/2।'],['0≤x<2π में sinx=1/2 हल करो।','संदर्भ कोण π/6 है। ज्या प्रथम और द्वितीय चतुर्थांश में धनात्मक है, इसलिए x=π/6,5π/6।'],['sin75° का मान निकालो।','sin(45°+30°)=sin45°cos30°+cos45°sin30°=(√6+√2)/4।']];
ch.examples.slice(0,4).forEach(function(e,i){e.q.hi=old[i][0];e.a.hi=old[i][1]});
})();

/* Attach the chapter's interactive 3D model to every advanced subtopic. */
(function(){var ch=window.VENU_CHAPTERS_DATA.filter(function(x){return x.id==='maths-trigonometric-functions';})[0];if(!ch)return;ch.sections.slice(-3).forEach(function(s){s.d3='math3unitcircle';s.cap3={en:'Interactive 3D unit-circle model for trigonometric functions',hi:'त्रिकोणमितीय फलनों का घूर्णनशील 3D एकक वृत्त मॉडल'};});})();


/* Draw mathematically sampled curves; break at every trigonometric asymptote. */
(function(){'use strict';var DG=window.VENU_DG,old=DG.math3_six_functions;
DG.math3_six_functions=function(l){var h=l==='hi',names=['sin x','cos x','tan x','cot x','sec x','cosec x'],props=h?['प्रांत R · परिसर [−1,1] · आवर्त 2π','प्रांत R · परिसर [−1,1] · आवर्त 2π','x=π/2+kπ पर अपरिभाषित · आवर्त π','x=kπ पर अपरिभाषित · आवर्त π','परिसर (−∞,−1]∪[1,∞)','परिसर (−∞,−1]∪[1,∞)']:['Domain R · Range [−1,1] · Period 2π','Domain R · Range [−1,1] · Period 2π','Undefined at π/2+kπ · Period π','Undefined at kπ · Period π','Range (−∞,−1]∪[1,∞)','Range (−∞,−1]∪[1,∞)'];
var f=[Math.sin,Math.cos,Math.tan,function(x){return 1/Math.tan(x)},function(x){return 1/Math.cos(x)},function(x){return 1/Math.sin(x)}];
var out='<svg class="diagram2d" viewBox="0 0 720 390" role="img" aria-label="'+(h?'छह त्रिकोणमितीय फलनों के सही नाम सहित आलेख':'Accurately sampled graphs of all six trigonometric functions')+'"><rect x="8" y="8" width="704" height="374" rx="14" fill="#fff" stroke="#cbd5e1"/><text x="360" y="28" text-anchor="middle" font-size="19" font-weight="700">'+(h?'छह त्रिकोणमितीय फलनों के आलेख':'Graphs of the six trigonometric functions')+'</text>';
for(var i=0;i<6;i++){var x=(i%2)*350+12,y=Math.floor(i/2)*112+45,w=336,hh=104,x0=x+168,y0=y+53,scale=25;
out+='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+hh+'" rx="8" fill="#f8fafc" stroke="#cbd5e1"/><text x="'+(x+10)+'" y="'+(y+18)+'" font-size="15" font-weight="700">'+names[i]+'</text><text x="'+(x+10)+'" y="'+(y+99)+'" font-size="10">'+props[i]+'</text><path d="M'+(x+20)+' '+y0+'H'+(x+w-12)+'M'+x0+' '+(y+25)+'V'+(y+82)+'" stroke="#64748b" stroke-width="1.1"/>';
var d='',open=false;
for(var j=0;j<=180;j++){var xx=-Math.PI+2*Math.PI*j/180,v=f[i](xx);if(!isFinite(v)||Math.abs(v)>1.35){open=false;continue;}var px=x+20+(w-32)*j/180,py=y0-v*scale;d+=(open?'L':'M')+px.toFixed(1)+' '+py.toFixed(1)+' ';open=true;}
out+='<path d="'+d+'" fill="none" stroke="'+['#2563eb','#16a34a','#d97706','#9333ea','#0d9488','#db2777'][i]+'" stroke-width="2.4"/>';
var singular=i===2?[x0-(w-32)/2,x0+(w-32)/2]:i===3||i===5?[x+20,x0,x+w-12]:i===4?[x0-(w-32)/2,x0+(w-32)/2]:[];
singular.forEach(function(px){out+='<path d="M'+px+' '+(y+25)+'V'+(y+82)+'" stroke="#dc2626" stroke-dasharray="3 3" opacity=".75"/>'});
}
out+='<text x="360" y="382" text-anchor="middle" font-size="11">'+(h?'लाल खंडित रेखाएँ वे मान दिखाती हैं जहाँ फलन अपरिभाषित है।':'Red dashed lines mark values where the function is undefined.')+'</text></svg>';return out;};
})();


/* Final verified graph atlas: six separate full-size plots and a complete value table. */
(function(){
'use strict';
var DG=window.VENU_DG;
var specs=[
 {key:'sin',name:'sin x',hi:'ज्या फलन',fn:Math.sin,period:'2π',range:'[−1, 1]',domain:'सभी वास्तविक x',asym:[],scale:72},
 {key:'cos',name:'cos x',hi:'कोज्या फलन',fn:Math.cos,period:'2π',range:'[−1, 1]',domain:'सभी वास्तविक x',asym:[],scale:72},
 {key:'tan',name:'tan x',hi:'स्पर्शज्या फलन',fn:Math.tan,period:'π',range:'सभी वास्तविक मान',domain:'x ≠ π/2 + kπ',asym:[-Math.PI/2,Math.PI/2],scale:42},
 {key:'cot',name:'cot x',hi:'कोटिस्पर्शज्या फलन',fn:function(x){return 1/Math.tan(x)},period:'π',range:'सभी वास्तविक मान',domain:'x ≠ kπ',asym:[-Math.PI,0,Math.PI],scale:42},
 {key:'sec',name:'sec x',hi:'छेदज्या फलन',fn:function(x){return 1/Math.cos(x)},period:'2π',range:'(−∞,−1] ∪ [1,∞)',domain:'x ≠ π/2 + kπ',asym:[-Math.PI/2,Math.PI/2],scale:42},
 {key:'cosec',name:'cosec x',hi:'कोटिछेदज्या फलन',fn:function(x){return 1/Math.sin(x)},period:'2π',range:'(−∞,−1] ∪ [1,∞)',domain:'x ≠ kπ',asym:[-Math.PI,0,Math.PI],scale:42}
];
function oneGraph(s,h){
 var top=8, left=88, right=680, mid=166, plotTop=54, plotBottom=278, maxY=s.scale===72?1.5:2.65;
 var X=function(v){return left+(v+Math.PI)/(2*Math.PI)*(right-left)};
 var Y=function(v){return mid-v*s.scale};
 var out='<svg class="diagram2d" viewBox="0 0 720 320" role="img" aria-label="'+(h?s.hi+' का बड़ा आलेख':'Large graph of '+s.name)+'"><rect x="6" y="6" width="708" height="308" rx="12" fill="#fff" stroke="#cbd5e1"/>';
 out+='<text x="360" y="30" text-anchor="middle" font-size="22" font-weight="700">'+(h?s.hi:s.name+' graph')+'</text>';
 out+='<text x="360" y="48" text-anchor="middle" font-size="13">'+(h?'प्रांत: '+s.domain+' · परिसर: '+s.range+' · आवर्तकाल: '+s.period:'Domain: '+s.domain+' · Range: '+s.range+' · Period: '+s.period)+'</text>';
 out+='<path d="M'+left+' '+mid+'H'+right+' M390 '+plotTop+'V'+plotBottom+'" stroke="#334155" stroke-width="2"/>';
 out+='<text x="690" y="'+(mid+5)+'" font-size="14">x</text><text x="398" y="58" font-size="14">y</text>';
 [-Math.PI,-Math.PI/2,0,Math.PI/2,Math.PI].forEach(function(v,i){var xx=X(v),lab=['−π','−π/2','0','π/2','π'][i];out+='<path d="M'+xx+' '+(mid-5)+'v10" stroke="#334155"/><text x="'+xx+'" y="298" text-anchor="middle" font-size="14">'+lab+'</text>';});
 if(s.scale===72){[-1,1].forEach(function(v){out+='<path d="M'+(left-5)+' '+Y(v)+'H'+(right+2)+'" stroke="#cbd5e1" stroke-dasharray="4 4"/><text x="72" y="'+(Y(v)+5)+'" text-anchor="end" font-size="13">'+v+'</text>';});}
 else {[-2, -1, 1, 2].forEach(function(v){out+='<path d="M'+(left-4)+' '+Y(v)+'H'+(right+2)+'" stroke="#e2e8f0" stroke-dasharray="3 5"/><text x="72" y="'+(Y(v)+4)+'" text-anchor="end" font-size="12">'+v+'</text>';});}
 s.asym.forEach(function(v){var xx=X(v);out+='<path d="M'+xx+' '+plotTop+'V'+plotBottom+'" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="7 5"/>';});
 var d='',open=false,N=1200;
 for(var j=0;j<=N;j++){var xx=-Math.PI+2*Math.PI*j/N,v=s.fn(xx);if(!isFinite(v)||Math.abs(v)>maxY){open=false;continue;}var px=X(xx),py=Y(v);if(py<plotTop||py>plotBottom){open=false;continue;}d+=(open?'L':'M')+px.toFixed(2)+' '+py.toFixed(2)+' ';open=true;}
 out+='<path d="'+d+'" fill="none" stroke="#2563eb" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>';
 out+='<text x="360" y="313" text-anchor="middle" font-size="12">'+(h?'लाल खंडित रेखा: अपरिभाषित बिंदु':'Red dashed lines: vertical asymptotes')+'</text></svg>';
 return out;
}
DG.math3_six_functions=function(l){
 var h=l==='hi',out='<div class="trig-graph-atlas">';
 specs.forEach(function(s){out+=oneGraph(s,h);});
 out+='</div>';return out;
};
DG.math3_sixgraphs=DG.math3_six_functions;
DG.math3_standard_values=function(l){
 var h=l==='hi',rows=[
 ['sin θ','ज्या θ',['0','1/2','1/√2','√3/2','1']],
 ['cos θ','कोज्या θ',['1','√3/2','1/√2','1/2','0']],
 ['tan θ','स्पर्शज्या θ',['0','1/√3','1','√3','अपरिभाषित']],
 ['cot θ','कोटिस्पर्शज्या θ',['अपरिभाषित','√3','1','1/√3','0']],
 ['sec θ','छेदज्या θ',['1','2/√3','√2','2','अपरिभाषित']],
 ['cosec θ','कोटिछेदज्या θ',['अपरिभाषित','2','√2','2/√3','1']]
 ];
 var angles=['0°','30°','45°','60°','90°'],radians=['0','π/6','π/4','π/3','π/2'];
 var x0=150, col=108, y0=105, rh=36;
 var out='<svg class="diagram2d" viewBox="0 0 720 390" role="img" aria-label="'+(h?'छहों त्रिकोणमितीय फलनों की मानक कोण तालिका':'Standard-angle values of all six trigonometric functions')+'"><rect x="8" y="8" width="704" height="374" rx="12" fill="#fff" stroke="#cbd5e1"/><text x="360" y="35" text-anchor="middle" font-size="20" font-weight="700">'+(h?'छहों त्रिकोणमितीय फलनों के मान':'Values of all six trigonometric functions')+'</text>';
 out+='<text x="26" y="82" font-size="14" font-weight="700">'+(h?'कोण':'Angle')+'</text><text x="26" y="101" font-size="12">'+(h?'रेडियन':'Radians')+'</text>';
 angles.forEach(function(a,i){var x=x0+i*col;out+='<text x="'+x+'" y="80" text-anchor="middle" font-size="15" font-weight="700">'+a+'</text><text x="'+x+'" y="99" text-anchor="middle" font-size="12">'+radians[i]+'</text>';});
 rows.forEach(function(r,j){var y=y0+j*rh;out+='<rect x="18" y="'+(y-20)+'" width="684" height="34" rx="5" fill="'+(j%2?'#f8fafc':'#eff6ff')+'"/><text x="28" y="'+y+'" font-size="14" font-weight="700">'+(h?r[1]:r[0])+'</text>';r[2].forEach(function(v,i){out+='<text x="'+(x0+i*col)+'" y="'+y+'" text-anchor="middle" font-size="14">'+v+'</text>';});});
 out+='<text x="360" y="355" text-anchor="middle" font-size="12">'+(h?'अपरिभाषित का अर्थ है कि उस कोण पर हर शून्य हो जाता है।':'Undefined means the denominator is zero at that angle.')+'</text></svg>';
 return out;
};
var ch=window.VENU_CHAPTERS_DATA.filter(function(x){return x.id==='maths-trigonometric-functions';})[0];
if(ch){
 ch.sections.forEach(function(s){if(s.d3==='math3unitcircle'){delete s.d3;delete s.cap3;}});
 ch.sections[5].d3='math3unitcircle';
 ch.sections[5].cap3={en:'Two-dimensional unit circle with an angle slider; the coordinates show cosine and sine.',hi:'कोण बदलने वाला द्विविमीय एकक वृत्त; निर्देशांक cosine और sine के मान दिखाते हैं।'};
 var replacements=[
 [/Core idea:/g,'मुख्य विचार:'],[/Second worked example — build confidence/g,'दूसरा हल किया हुआ उदाहरण — अभ्यास बढ़ाओ'],[/Practice ladder:/g,'अभ्यास क्रम:'],[/Foundation/g,'आधारभूत स्तर'],[/verify/g,'जाँचो'],[/sine/g,'ज्या'],[/cosine/g,'कोज्या'],[/tangent/g,'स्पर्शज्या'],[/Domain/g,'प्रांत'],[/Range/g,'परिसर'],[/Period/g,'आवर्तकाल'],[/Undefined/g,'अपरिभाषित'],[/reference angle/g,'संदर्भ कोण'],[/quadrant/g,'चतुर्थांश'],[/Amplitude/g,'आयाम'],[/vertical shift/g,'ऊर्ध्व विस्थापन'],[/Maximum/g,'अधिकतम'],[/minimum/g,'न्यूनतम'],[/cm/g,'सेमी']];
 ch.sections.forEach(function(s){
  if(s.body&&s.body.hi){replacements.forEach(function(pair){s.body.hi=s.body.hi.replace(pair[0],pair[1]);});}
 });
 if(ch.formulas){var names=['डिग्री-रेडियन रूपांतरण','चाप की लंबाई','एकक वृत्त','पाइथागोरस सर्वसमिका','स्पर्शज्या सर्वसमिका','कोटिस्पर्शज्या सर्वसमिका','ज्या का योग सूत्र','कोज्या का योग सूत्र','द्विकोण सूत्र','आवर्तकाल'];ch.formulas.forEach(function(f,i){if(f[0]&&typeof f[0]==='object')f[0].hi=names[i]||f[0].hi;});}
}
})();


/* Full-cycle trig atlas: graph x-axis is 0..2π and the value table covers 0°..360°. */
(function(){
'use strict';var DG=window.VENU_DG;
var angles=[
['0°','0','0','1','0','अपरिभाषित','1','अपरिभाषित'],
['30°','π/6','1/2','√3/2','1/√3','√3','2/√3','2'],
['45°','π/4','1/√2','1/√2','1','1','√2','√2'],
['60°','π/3','√3/2','1/2','√3','1/√3','2','2/√3'],
['90°','π/2','1','0','अपरिभाषित','0','अपरिभाषित','1'],
['120°','2π/3','√3/2','−1/2','−√3','−1/√3','−2','2/√3'],
['135°','3π/4','1/√2','−1/√2','−1','−1','−√2','√2'],
['150°','5π/6','1/2','−√3/2','−1/√3','−√3','−2/√3','2'],
['180°','π','0','−1','0','अपरिभाषित','−1','अपरिभाषित'],
['210°','7π/6','−1/2','−√3/2','1/√3','√3','−2/√3','−2'],
['225°','5π/4','−1/√2','−1/√2','1','1','−√2','−√2'],
['240°','4π/3','−√3/2','−1/2','√3','1/√3','−2','−2/√3'],
['270°','3π/2','−1','0','अपरिभाषित','0','अपरिभाषित','−1'],
['300°','5π/3','−√3/2','1/2','−√3','−1/√3','2','−2/√3'],
['315°','7π/4','−1/√2','1/√2','−1','−1','√2','−√2'],
['330°','11π/6','−1/2','√3/2','−1/√3','−√3','2/√3','−2'],
['360°','2π','0','1','0','अपरिभाषित','1','अपरिभाषित']
];
DG.math3_standard_values=function(lang){
 var h=lang==='hi',headers=h?['कोण','रेडियन','ज्या θ','कोज्या θ','स्पर्शज्या θ','कोटिस्पर्शज्या θ','छेदज्या θ','कोटिछेदज्या θ']:['Angle','Radians','sin θ','cos θ','tan θ','cot θ','sec θ','cosec θ'];
 var out='<svg class="diagram2d" viewBox="0 0 720 770" role="img" aria-label="'+(h?'0° से 360° तक छह त्रिकोणमितीय फलनों की मान तालिका':'Six trigonometric functions from 0 to 360 degrees')+'"><rect x="5" y="5" width="710" height="760" rx="12" fill="#fff" stroke="#cbd5e1"/><text x="360" y="28" text-anchor="middle" font-size="19" font-weight="700">'+(h?'0° से 360° तक मानक कोणों की तालिका':'Standard-angle table from 0° to 360°')+'</text>';
 var widths=[62,74,78,78,86,100,78,100],xs=[10];for(var k=0;k<widths.length;k++)xs[k+1]=xs[k]+widths[k];
 out+='<rect x="10" y="42" width="700" height="34" fill="#dbeafe"/>';
 headers.forEach(function(v,i){out+='<text x="'+(xs[i]+widths[i]/2)+'" y="64" text-anchor="middle" font-size="11" font-weight="700">'+v+'</text>';});
 angles.forEach(function(row,r){var y=94+r*38;out+='<rect x="10" y="'+(y-22)+'" width="700" height="35" fill="'+(r%2?'#f8fafc':'#eff6ff')+'"/>';row.forEach(function(v,c){out+='<text x="'+(xs[c]+widths[c]/2)+'" y="'+y+'" text-anchor="middle" font-size="12"'+(c===0?' font-weight="700"':'')+'>'+v+'</text>';});});
 out+='<text x="360" y="755" text-anchor="middle" font-size="11">'+(h?'अपरिभाषित मान वहाँ हैं जहाँ संबंधित हर शून्य होता है।':'Undefined values occur where the corresponding denominator is zero.')+'</text></svg>';
 return out;
};
})();


/* Replot all six functions over the requested full turn, 0 to 2π, with correct asymptotes. */
(function(){'use strict';var DG=window.VENU_DG;
var specs=[
{name:'sin x',hi:'ज्या फलन',fn:Math.sin,period:'2π',range:'[−1,1]',domain:'सभी वास्तविक x',asym:[],scale:72},
{name:'cos x',hi:'कोज्या फलन',fn:Math.cos,period:'2π',range:'[−1,1]',domain:'सभी वास्तविक x',asym:[],scale:72},
{name:'tan x',hi:'स्पर्शज्या फलन',fn:Math.tan,period:'π',range:'सभी वास्तविक मान',domain:'x ≠ π/2 + kπ',asym:[Math.PI/2,3*Math.PI/2],scale:42},
{name:'cot x',hi:'कोटिस्पर्शज्या फलन',fn:function(x){return 1/Math.tan(x)},period:'π',range:'सभी वास्तविक मान',domain:'x ≠ kπ',asym:[0,Math.PI,2*Math.PI],scale:42},
{name:'sec x',hi:'छेदज्या फलन',fn:function(x){return 1/Math.cos(x)},period:'2π',range:'(−∞,−1]∪[1,∞)',domain:'x ≠ π/2 + kπ',asym:[Math.PI/2,3*Math.PI/2],scale:42},
{name:'cosec x',hi:'कोटिछेदज्या फलन',fn:function(x){return 1/Math.sin(x)},period:'2π',range:'(−∞,−1]∪[1,∞)',domain:'x ≠ kπ',asym:[0,Math.PI,2*Math.PI],scale:42}
];
DG.math3_six_functions=function(lang){var h=lang==='hi',out='<div class="trig-graph-atlas">';
specs.forEach(function(s){var left=82,right=680,mid=165,top=58,bottom=276,X=function(v){return left+v/(2*Math.PI)*(right-left)},Y=function(v){return mid-v*s.scale},max=s.scale===72?1.5:2.6;
out+='<svg class="diagram2d" viewBox="0 0 720 320" role="img" aria-label="'+(h?s.hi+' का 0 से 2π तक आलेख':'Graph of '+s.name+' from 0 to 2π')+'"><rect x="6" y="6" width="708" height="308" rx="12" fill="#fff" stroke="#cbd5e1"/><text x="360" y="29" text-anchor="middle" font-size="22" font-weight="700">'+(h?s.hi:s.name+' graph')+'</text><text x="360" y="48" text-anchor="middle" font-size="13">'+(h?'प्रांत: '+s.domain+' · परिसर: '+s.range+' · आवर्तकाल: '+s.period:'Domain: '+s.domain+' · Range: '+s.range+' · Period: '+s.period)+'</text><path d="M'+left+' '+mid+'H'+right+' M'+left+' '+top+'V'+bottom+'" stroke="#334155" stroke-width="2"/><text x="690" y="'+(mid+5)+'">y</text><text x="72" y="298">0</text>';
[0,Math.PI/2,Math.PI,3*Math.PI/2,2*Math.PI].forEach(function(v,i){var xx=X(v),lab=['0','π/2','π','3π/2','2π'][i];out+='<path d="M'+xx+' '+(mid-5)+'v10" stroke="#334155"/><text x="'+xx+'" y="298" text-anchor="middle" font-size="14">'+lab+'</text>';});
s.asym.forEach(function(v){var xx=X(v);out+='<path d="M'+xx+' '+top+'V'+bottom+'" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="7 5"/>';});
var d='',open=false,N=1400;for(var j=0;j<=N;j++){var xx=2*Math.PI*j/N,v=s.fn(xx);if(!isFinite(v)||Math.abs(v)>max){open=false;continue;}var py=Y(v);if(py<top||py>bottom){open=false;continue;}d+=(open?'L':'M')+X(xx).toFixed(2)+' '+py.toFixed(2)+' ';open=true;}
out+='<path d="'+d+'" fill="none" stroke="#2563eb" stroke-width="3.5" stroke-linecap="round"/><text x="360" y="314" text-anchor="middle" font-size="12">'+(h?'जहाँ लाल खंडित रेखाएँ दिखाई गई हैं, वे अपरिभाषित मान दर्शाती हैं।':'Red dashed lines, where shown, mark undefined x-values.')+'</text></svg>';});
out+='</div>';return out;};DG.math3_sixgraphs=DG.math3_six_functions;
})();


// Final QA repair: unit circle is 2D; add key-point labels and axis ticks to six function graphs.
(function(){
 var ch=window.VENU_CHAPTERS_DATA.find(function(c){return c.id==='maths-trigonometric-functions';});
 if(ch){ch.sections.forEach(function(s){delete s.d3;delete s.cap3;});}
 var DG=window.VENU_DG;
 var specs=[
  {n:'sin x',hi:'ज्या फलन',f:Math.sin,p:'2π',r:'[−1,1]',d:'R',a:[],pts:[[0,0],[Math.PI/2,1],[Math.PI,0],[3*Math.PI/2,-1],[2*Math.PI,0]]},
  {n:'cos x',hi:'कोज्या फलन',f:Math.cos,p:'2π',r:'[−1,1]',d:'R',a:[],pts:[[0,1],[Math.PI/2,0],[Math.PI,-1],[3*Math.PI/2,0],[2*Math.PI,1]]},
  {n:'tan x',hi:'स्पर्शज्या फलन',f:Math.tan,p:'π',r:'R',d:'x ≠ π/2+kπ',a:[Math.PI/2,3*Math.PI/2],pts:[[0,0],[Math.PI,0],[2*Math.PI,0]]},
  {n:'cot x',hi:'कोटिस्पर्शज्या फलन',f:function(x){return 1/Math.tan(x)},p:'π',r:'R',d:'x ≠ kπ',a:[0,Math.PI,2*Math.PI],pts:[[Math.PI/2,0],[3*Math.PI/2,0]]},
  {n:'sec x',hi:'छेदज्या फलन',f:function(x){return 1/Math.cos(x)},p:'2π',r:'(−∞,−1]∪[1,∞)',d:'x ≠ π/2+kπ',a:[Math.PI/2,3*Math.PI/2],pts:[[0,1],[Math.PI,-1],[2*Math.PI,1]]},
  {n:'cosec x',hi:'कोटिछेदज्या फलन',f:function(x){return 1/Math.sin(x)},p:'2π',r:'(−∞,−1]∪[1,∞)',d:'x ≠ kπ',a:[0,Math.PI,2*Math.PI],pts:[[Math.PI/2,1],[3*Math.PI/2,-1]]}
 ];
 DG.math3_six_functions=function(lang){
  var h=lang==='hi',out='<div class="trig-graph-atlas">';
  specs.forEach(function(s){
   var L=86,R=670,Y0=160,top=64,bottom=260,X=function(x){return L+x/(2*Math.PI)*(R-L)},Y=function(y){return Y0-y*42},d='',pen=false;
   for(var i=0;i<=1000;i++){var x=2*Math.PI*i/1000,y=s.f(x);if(!isFinite(y)||Math.abs(y)>2.35){pen=false;continue;}var px=X(x),py=Y(y);d+=(pen?'L':'M')+px.toFixed(1)+' '+py.toFixed(1)+' ';pen=true;}
   out+='<svg class="diagram2d" viewBox="0 0 720 320" role="img" aria-label="'+(h?s.hi+' का आलेख':s.n+' graph')+'"><rect x="6" y="5" width="708" height="310" rx="12" fill="#fff" stroke="#cbd5e1"/><text x="360" y="27" text-anchor="middle" font-size="21" font-weight="700">'+(h?s.hi:s.n+' graph')+'</text><text x="360" y="47" text-anchor="middle" font-size="12">'+(h?'प्रांत: '+s.d+' · परिसर: '+s.r+' · आवर्तकाल: '+s.p:'Domain: '+s.d+' · Range: '+s.r+' · Period: '+s.p)+'</text><path d="M'+L+' '+Y0+'H'+R+' M'+L+' '+top+'V'+bottom+'" stroke="#334155" stroke-width="2"/>';
   [-2,-1,0,1,2].forEach(function(v){var yy=Y(v);out+='<path d="M'+(L-4)+' '+yy+'H'+(L+4)+'" stroke="#64748b"/><text x="72" y="'+(yy+4)+'" text-anchor="end" font-size="11">'+v+'</text>';});
   [0,Math.PI/2,Math.PI,3*Math.PI/2,2*Math.PI].forEach(function(v,i){var xx=X(v);out+='<path d="M'+xx+' '+(Y0-4)+'V'+(Y0+4)+'" stroke="#334155"/>';if(i===1||i===3){var num=i===1?'π':'3π';out+='<text x="'+xx+'" y="279" text-anchor="middle" font-size="12"><tspan x="'+xx+'">'+num+'</tspan><tspan x="'+xx+'" dy="11">2</tspan></text>';}else out+='<text x="'+xx+'" y="287" text-anchor="middle" font-size="13">'+['0','','π','','2π'][i]+'</text>';});
   s.a.forEach(function(v){var xx=X(v);out+='<path d="M'+xx+' '+top+'V'+bottom+'" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="6 5"/>';});
   out+='<path d="'+d+'" fill="none" stroke="#2563eb" stroke-width="3.4"/>';
   s.pts.forEach(function(pt){var xx=X(pt[0]),yy=Y(pt[1]);out+='<circle cx="'+xx+'" cy="'+yy+'" r="4.5" fill="#d97706"/><text x="'+(xx+5)+'" y="'+(yy-8)+'" font-size="11">y='+pt[1]+'</text>';});
   out+='<text x="665" y="'+(Y0+4)+'" text-anchor="end" font-size="12">'+(h?'x (रेडियन)':'x (radians)')+'</text><text x="'+(L+8)+'" y="'+(top-5)+'" font-size="12">y</text><text x="360" y="307" text-anchor="middle" font-size="11">'+(h?'लाल खंडित रेखाएँ अपरिभाषित बिंदुओं पर अनंतस्पर्शी हैं':'Red dashed lines mark vertical asymptotes')+'</text></svg>';
  });out+='</div>';return out;
 };
})();


(function(){
 var c=window.VENU_CHAPTERS_DATA.find(function(x){return x.id==='maths-trigonometric-functions';});if(!c)return;
 var names=['डिग्री-रेडियन रूपांतरण','चाप की लंबाई','एकक वृत्त','पाइथागोरस सर्वसमिका','स्पर्शज्या सर्वसमिका','कोटिस्पर्शज्या सर्वसमिका','ज्या का योग सूत्र','कोज्या का योग सूत्र','द्विकोण सूत्र','आवर्तकाल'];
 c.formulas.forEach(function(f,i){if(f[0]&&typeof f[0]==='object')f[0].hi=names[i]||f[0].hi;});
 var map=[
 ['Convert 135° to radians.','135° को रेडियन में बदलो।','135°×π/180°=3π/4 रेडियन।'],
 ['Find sin150° and cos150°.','sin150° और cos150° के मान निकालो।','150° द्वितीय चतुर्थांश में है और संदर्भ कोण 30° है। इसलिए sin150°=1/2 तथा cos150°=−√3/2।'],
 ['Solve sinx=1/2 for 0≤x<2π.','0≤x<2π में sinx=1/2 हल करो।','संदर्भ कोण π/6 है। ज्या प्रथम और द्वितीय चतुर्थांश में धनात्मक होती है। इसलिए x=π/6, 5π/6।'],
 ['Evaluate sin75°.','sin75° का मान निकालो।','sin(45°+30°)=sin45°cos30°+cos45°sin30°=(√6+√2)/4।']
 ];
 c.examples.forEach(function(e){map.forEach(function(m){if(e.q&&e.q.en===m[0]){e.q.hi=m[1];e.a.hi=m[2];}});});
 var qs=[
 {q:'Solve sin x + sin 3x = sin 2x for 0≤x<2π.',h:'0≤x<2π में sin x + sin 3x = sin 2x हल करो।',a:'Use sin x+sin 3x=2sin 2x cos x. Then sin 2x(2cos x−1)=0. Thus x=0,π/2,π,3π/2 or cos x=1/2, giving x=π/3,5π/3. The complete set is {0,π/3,π/2,π,3π/2,5π/3}.',ah:'sin x+sin 3x=2sin 2x cos x का उपयोग करो। तब sin 2x(2cos x−1)=0। इसलिए sin 2x=0 से x=0,π/2,π,3π/2 और cos x=1/2 से x=π/3,5π/3। पूरा हल-समुच्चय {0,π/3,π/2,π,3π/2,5π/3} है।'},
 {q:'Find the maximum and minimum of 3sin x+4cos x.',h:'3sin x+4cos x का अधिकतम और न्यूनतम मान निकालो।',a:'Write 3sin x+4cos x=5 sin(x+α), where cosα=3/5 and sinα=4/5. Since −1≤sin(x+α)≤1, the range is [−5,5]. Maximum 5 and minimum −5.',ah:'3sin x+4cos x=5 sin(x+α) लिखो, जहाँ cosα=3/5 और sinα=4/5। क्योंकि −1≤sin(x+α)≤1, इसलिए परिसर [−5,5] है। अधिकतम 5 और न्यूनतम −5 हैं।'},
 {q:'If tan A=1/2 and tan B=1/3 for acute A,B, find A+B.',h:'यदि न्यूनकोण A,B के लिए tan A=1/2 और tan B=1/3 है, तो A+B निकालो।',a:'tan(A+B)=(tan A+tan B)/(1−tan A tan B)=((1/2)+(1/3))/(1−1/6)=1. Since A and B are acute and their sum is acute here, A+B=π/4.',ah:'tan(A+B)=(tan A+tan B)/(1−tan A tan B)=((1/2)+(1/3))/(1−1/6)=1। दोनों कोण न्यूनकोण हैं और उनका योग भी न्यूनकोण है, इसलिए A+B=π/4।'},
 {q:'Solve 2sin²x−3sin x+1=0 on [0,2π).',h:'[0,2π) में 2sin²x−3sin x+1=0 हल करो।',a:'Factor: (2sin x−1)(sin x−1)=0. Hence sin x=1/2 or 1. In [0,2π), x=π/6,5π/6,π/2.',ah:'गुणनखंड करो: (2sin x−1)(sin x−1)=0। इसलिए sin x=1/2 या 1। [0,2π) में x=π/6,5π/6,π/2 हैं।'}
 ];
 qs.forEach(function(e){c.examples.push({lv:'adv',q:{en:e.q,hi:e.h},a:{en:e.a,hi:e.ah}});});
})();


// Hindi-mode terminology pass for the user-facing chapter fields (mathematical notation is preserved).
(function(){var c=window.VENU_CHAPTERS_DATA.find(function(x){return x.id==='maths-trigonometric-functions';});if(!c)return;
 var pairs=[["degree-radian conversion","डिग्री-रेडियन रूपांतरण"],["unit circle","एकक वृत्त"],["reference angle","संदर्भ कोण"],["quadrant","चतुर्थांश"],["trigonometric functions","त्रिकोणमितीय फलन"],["trigonometric equation","त्रिकोणमितीय समीकरण"],["trigonometric identity","त्रिकोणमितीय सर्वसमिका"],["half angle","अर्धकोण"],["double angle","द्विकोण"],["sum-to-product","योग से गुणन"],["product-to-sum","गुणन से योग"],["cosecant","कोटिछेदज्या"],["cotangent","कोटिस्पर्शज्या"],["secant","छेदज्या"],["tangent","स्पर्शज्या"],["cosine","कोज्या"],["sine","ज्या"],["radian","रेडियन"],["degree","डिग्री"],["periodic","आवर्ती"],["period","आवर्तकाल"],["maximum","अधिकतम"],["minimum","न्यूनतम"],["domain","प्रांत"],["range","परिसर"],["graph","आलेख"],["equation","समीकरण"],["identity","सर्वसमिका"],["reference","संदर्भ"],["angle","कोण"],["quadrant","चतुर्थांश"],["solution","हल"],["solve","हल करो"],["example","उदाहरण"],["practice ladder","अभ्यास क्रम"],["practice","अभ्यास"],["period","आवर्तकाल"],["real","वास्तविक"],["undefined","अपरिभाषित"]];
 function tr(v){if(typeof v!=='string')return v;pairs.forEach(function(p){var esc=p[0].replace(/[.*+?^${}()|[\]\\]/g,'\\$&');v=v.replace(new RegExp('\\b'+esc+'\\b','gi'),p[1]);});return v;}
 if(c.blurb)c.blurb.hi=tr(c.blurb.hi);
 (c.formulas||[]).forEach(function(f){if(f[0]&&typeof f[0]==='object')f[0].hi=tr(f[0].hi);});
 (c.examples||[]).forEach(function(e){if(e.q)e.q.hi=tr(e.q.hi);if(e.a)e.a.hi=tr(e.a.hi);});
 if(c.rev)c.rev.hi=tr(c.rev.hi);
 (c.sections||[]).forEach(function(s){if(s.h)s.h.hi=tr(s.h.hi);if(s.body)s.body.hi=tr(s.body.hi);if(s.cap)s.cap.hi=tr(s.cap.hi);if(s.cap3)s.cap3.hi=tr(s.cap3.hi);});
})();


// Additional Hindi glossary coverage for headings, worked explanations and visual captions.
(function(){var c=window.VENU_CHAPTERS_DATA.find(function(x){return x.id==='maths-trigonometric-functions';});if(!c)return;var pairs=[["worked example","हल किया हुआ उदाहरण"],["second worked example","दूसरा हल किया हुआ उदाहरण"],["common mistake","सामान्य गलती"],["common trap","सामान्य गलती"],["quadrant signs","चतुर्थांशों में चिह्न"],["standard values","मानक मान"],["allied angles","संबद्ध कोण"],["sum and difference","योग और अंतर"],["multiple angle","बहुकोण"],["half angle","अर्धकोण"],["general solutions","व्यापक हल"],["trigonometric extrema","त्रिकोणमितीय अधिकतम-न्यूनतम"],["maximum and minimum","अधिकतम और न्यूनतम"],["amplitude","आयाम"],["periodicity","आवर्तिता"],["even and odd","सम और विषम"],["reference angle","संदर्भ कोण"],["quadrant","चतुर्थांश"],["undefined","अपरिभाषित"],["vertical asymptote","ऊर्ध्वाधर अनंतस्पर्शी"],["asymptote","अनंतस्पर्शी"],["domain restriction","प्रांत की शर्त"]];
 function tr(v){if(typeof v!=='string')return v;pairs.forEach(function(p){var esc=p[0].replace(/[.*+?^${}()|[\]\\]/g,'\\$&');v=v.replace(new RegExp('\\b'+esc+'\\b','gi'),p[1]);});return v;}
 (c.sections||[]).forEach(function(s){if(s.h)s.h.hi=tr(s.h.hi);if(s.body)s.body.hi=tr(s.body.hi);if(s.cap)s.cap.hi=tr(s.cap.hi);if(s.cap3)s.cap3.hi=tr(s.cap3.hi);});
 (c.examples||[]).forEach(function(e){if(e.q)e.q.hi=tr(e.q.hi);if(e.a)e.a.hi=tr(e.a.hi);});
 if(c.rev)c.rev.hi=tr(c.rev.hi);
})();


/* Verified full-turn trig graphs and fully named six-function value table. */
(function(){
'use strict';
var DG=window.VENU_DG;
var rows=[
['0°','0','0','1','0','undefined','1','undefined'],
['30°','π/6','1/2','√3/2','1/√3','√3','2/√3','2'],
['45°','π/4','1/√2','1/√2','1','1','√2','√2'],
['60°','π/3','√3/2','1/2','√3','1/√3','2','2/√3'],
['90°','π/2','1','0','undefined','0','undefined','1'],
['120°','2π/3','√3/2','−1/2','−√3','−1/√3','−2','2/√3'],
['135°','3π/4','1/√2','−1/√2','−1','−1','−√2','√2'],
['150°','5π/6','1/2','−√3/2','−1/√3','−√3','−2/√3','2'],
['180°','π','0','−1','0','undefined','−1','undefined'],
['210°','7π/6','−1/2','−√3/2','1/√3','√3','−2/√3','−2'],
['225°','5π/4','−1/√2','−1/√2','1','1','−√2','−√2'],
['240°','4π/3','−√3/2','−1/2','√3','1/√3','−2','−2/√3'],
['270°','3π/2','−1','0','undefined','0','undefined','−1'],
['300°','5π/3','−√3/2','1/2','−√3','−1/√3','2','−2/√3'],
['315°','7π/4','−1/√2','1/√2','−1','−1','√2','−√2'],
['330°','11π/6','−1/2','√3/2','−1/√3','−√3','2/√3','−2'],
['360°','2π','0','1','0','undefined','1','undefined']
];

/* Mobile-readable table: scroll horizontally rather than shrinking eight columns to illegible text. */
DG.math3_standard_values=function(lang){
 var h=lang==='hi',headers=h?[
 ['कोण','',''],['रेडियन','',''],
 ['ज्या θ','','sin θ'],['कोज्या θ','','cos θ'],
 ['स्पर्शज्या θ','','tan θ'],['कोटिस्पर्शज्या θ','','cot θ'],
 ['छेदज्या θ','','sec θ'],['कोटिछेदज्या θ','','cosec θ']
 ]:[
 ['Angle','',''],['Radians','',''],
 ['Sine','','sin θ'],['Cosine','','cos θ'],
 ['Tangent','','tan θ'],['Cotangent','','cot θ'],
 ['Secant','','sec θ'],['Cosecant','','cosec θ']
 ];
 var out='<div class="trig-values-scroll" style="width:100%;max-width:100%;overflow-x:auto;-webkit-overflow-scrolling:touch"><table style="border-collapse:collapse;min-width:900px;width:100%;font-size:13px;text-align:center"><thead><tr style="background:#dbeafe">';
 headers.forEach(function(v){out+='<th style="padding:9px 7px;border:1px solid #cbd5e1;white-space:nowrap"><span style="display:block;font-weight:700">'+v[0]+'</span><span style="display:block;font-size:11px;font-weight:400">'+v[1]+'</span>'+(v[2]?'<span style="display:block;font-weight:700">'+v[2]+'</span>':'')+'</th>';});
 out+='</tr></thead><tbody>';
 rows.forEach(function(row,r){out+='<tr style="background:'+(r%2?'#f8fafc':'#eff6ff')+'">';row.forEach(function(v){var value=v==='undefined'?(h?'अपरिभाषित (एकपक्षीय सीमाएँ ±∞)':'Undefined (one-sided limits ±∞)'):v;var m=String(value).match(/^(.+?)\/(.+)$/);var cell=m?'<span class="fr"><span>'+m[1]+'</span><span>'+m[2]+'</span></span>':value;out+='<td style="padding:7px 6px;border:1px solid #cbd5e1;white-space:nowrap">'+cell+'</td>';});out+='</tr>';});
 out+='</tbody></table></div><p style="font-size:12px;text-align:center">'+(h?'अपरिभाषित मान वहाँ हैं जहाँ संबंधित हर शून्य होता है। मोबाइल पर पूरी सारणी देखने के लिए दाएँ-बाएँ खिसकाएँ।':'Undefined values occur where the corresponding denominator is zero. Scroll horizontally to view all columns on mobile.')+'</p>';
 return out;
};

})();


/* Replace decorative trig sketches with equation-labelled, numerically sampled plots. */
(function(){var DG=window.VENU_DG;
 DG.math3_general_solutions=function(lang){var h=lang==='hi',L=95,R=665,Y0=185,top=60,bottom=280,X=function(x){return L+x/(2*Math.PI)*(R-L)},Y=function(y){return Y0-y*85},d='',pen=false;for(var i=0;i<=900;i++){var x=2*Math.PI*i/900,y=Math.sin(x);d+=(pen?'L':'M')+X(x).toFixed(2)+' '+Y(y).toFixed(2)+' ';pen=true;}var yline=Y(.5),p1=X(Math.PI/6),p2=X(5*Math.PI/6);var out='<svg class="diagram2d" viewBox="0 0 720 350" role="img" aria-label="'+(h?'sin x=1/2 के हल: π/6 और 5π/6':'Solutions of sin x=1/2: π/6 and 5π/6')+'"><rect x="8" y="8" width="704" height="334" rx="12" fill="#fff" stroke="#cbd5e1"/><text x="325" y="28" text-anchor="middle" font-size="20" font-weight="700">'+(h?'sin x = का आलेखीय हल':'Graphical solution of sin x =')+'</text><text x="405" y="18" text-anchor="middle" font-size="14">1</text><path d="M394 22H416" stroke="#0f172a"/><text x="405" y="36" text-anchor="middle" font-size="14">2</text><path d="M'+L+' '+Y0+'H'+R+' M'+L+' '+top+'V'+bottom+'" stroke="#334155" stroke-width="2"/><path d="M'+L+' '+yline+'H'+R+'" stroke="#d97706" stroke-width="2" stroke-dasharray="7 5"/><path d="'+d+'" fill="none" stroke="#2563eb" stroke-width="3.5"/><circle cx="'+p1+'" cy="'+yline+'" r="5" fill="#d97706"/><circle cx="'+p2+'" cy="'+yline+'" r="5" fill="#d97706"/>';
 [0,Math.PI/2,Math.PI,3*Math.PI/2,2*Math.PI].forEach(function(v,i){var xx=X(v);if(i===1||i===3){var num=i===1?'π':'3π';out+='<text x="'+xx+'" y="299" text-anchor="middle" font-size="11"><tspan x="'+xx+'">'+num+'</tspan><tspan x="'+xx+'" dy="11">2</tspan></text>';}else out+='<text x="'+xx+'" y="310" text-anchor="middle" font-size="12">'+['0','','π','','2π'][i]+'</text>';});
 out+='<text x="'+(p1-8)+'" y="'+(yline-12)+'" text-anchor="middle" font-size="12">x₁</text><text x="'+(p1-8)+'" y="'+(yline+8)+'" text-anchor="middle" font-size="11"><tspan x="'+(p1-8)+'">π</tspan><tspan x="'+(p1-8)+'" dy="10">6</tspan></text><text x="'+(p2+8)+'" y="'+(yline-12)+'" text-anchor="middle" font-size="12">x₂</text><text x="'+(p2+8)+'" y="'+(yline+8)+'" text-anchor="middle" font-size="11"><tspan x="'+(p2+8)+'">5π</tspan><tspan x="'+(p2+8)+'" dy="10">6</tspan></text><text x="360" y="333" text-anchor="middle" font-size="12">'+(h?'0≤x<2π में दो हल; सामान्य हल में 2kπ जोड़ें':'Two roots on [0,2π); add 2kπ for general solutions')+'</text></svg>';return out;};
 DG.math3_productsum=function(lang){var h=lang==='hi',phi=Math.atan2(4,3),L=90,R=665,Y0=180,top=60,bottom=290,X=function(x){return L+x/(2*Math.PI)*(R-L)},Y=function(y){return Y0-y*22},d='',pen=false;for(var i=0;i<=900;i++){var x=2*Math.PI*i/900,y=3*Math.sin(x)+4*Math.cos(x);d+=(pen?'L':'M')+X(x).toFixed(2)+' '+Y(y).toFixed(2)+' ';pen=true;}var xm=Math.PI/2-phi;if(xm<0)xm+=2*Math.PI;var xn=xm+Math.PI;var out='<svg class="diagram2d" viewBox="0 0 720 350" role="img" aria-label="'+(h?'3sin x+4cos x का आलेख; अधिकतम 5 और न्यूनतम −5':'Graph of 3sin x+4cos x; maximum 5 and minimum −5')+'"><rect x="8" y="8" width="704" height="334" rx="12" fill="#fff" stroke="#cbd5e1"/><text x="360" y="28" text-anchor="middle" font-size="20" font-weight="700">'+(h?'योग-रूपांतरण और अधिकतम-न्यूनतम':'Sum-to-product and trigonometric extrema')+'</text><text x="255" y="48" text-anchor="middle" font-size="13">3sin x + 4cos x = 5sin(x + φ), cosφ =</text><text x="440" y="39" text-anchor="middle" font-size="12">3</text><path d="M428 43H452" stroke="#0f172a"/><text x="440" y="56" text-anchor="middle" font-size="12">5</text><text x="500" y="48" text-anchor="middle" font-size="13">sinφ =</text><text x="560" y="39" text-anchor="middle" font-size="12">4</text><path d="M548 43H572" stroke="#0f172a"/><text x="560" y="56" text-anchor="middle" font-size="12">5</text><path d="M'+L+' '+Y0+'H'+R+' M'+L+' '+top+'V'+bottom+'" stroke="#334155" stroke-width="2"/><path d="M'+L+' '+Y(5)+'H'+R+' M'+L+' '+Y(-5)+'H'+R+'" stroke="#d97706" stroke-dasharray="6 5"/><path d="'+d+'" fill="none" stroke="#2563eb" stroke-width="3.5"/><circle cx="'+X(xm)+'" cy="'+Y(5)+'" r="5" fill="#16a34a"/><circle cx="'+X(xn)+'" cy="'+Y(-5)+'" r="5" fill="#dc2626"/>';
 [0,Math.PI/2,Math.PI,3*Math.PI/2,2*Math.PI].forEach(function(v,i){var xx=X(v);if(i===1||i===3){var num=i===1?'π':'3π';out+='<text x="'+xx+'" y="299" text-anchor="middle" font-size="11"><tspan x="'+xx+'">'+num+'</tspan><tspan x="'+xx+'" dy="11">2</tspan></text>';}else out+='<text x="'+xx+'" y="310" text-anchor="middle" font-size="12">'+['0','','π','','2π'][i]+'</text>';});
 out+='<text x="'+(X(xm)+5)+'" y="'+(Y(5)-10)+'" font-size="12">max 5</text><text x="'+(X(xn)+5)+'" y="'+(Y(-5)+18)+'" font-size="12">min −5</text><text x="360" y="333" text-anchor="middle" font-size="12">'+(h?'परिसर [−5,5] · अधिकतम 5 · न्यूनतम −5':'Range [−5,5] · maximum 5 · minimum −5')+'</text></svg>';return out;};
})();



/* Give the advanced six-graph topic its own registry key; it reuses the same six accurate plots. */
(function(){
 var c=window.VENU_CHAPTERS_DATA.find(function(x){return x.id==='maths-trigonometric-functions';}),DG=window.VENU_DG;
 DG.math3_sixgraphs_advanced=DG.math3_six_functions;
 if(c&&c.sections[16]){c.sections[16].dg='math3_sixgraphs_advanced';delete c.sections[16].d3;delete c.sections[16].cap3;}
})();
/* Final trig cleanup: keep the unit circle in 2D and use Hindi-only table headings in Hindi mode. */
(function(){
 var c=window.VENU_CHAPTERS_DATA.find(function(x){return x.id==='maths-trigonometric-functions';});
 if(c)c.sections.forEach(function(sec){delete sec.d3;delete sec.cap3;});
})();

/* Final Hindi terminology cleanup for the complete trigonometry chapter. */
(function(){
 var c=window.VENU_CHAPTERS_DATA.find(function(x){return x.id==='maths-trigonometric-functions';});
 if(!c)return;
 var pairs=[
  ['product-to-sum','गुणन से योग'],['sum-to-product','योग से गुणन'],['vertical asymptote','ऊर्ध्वाधर अनंतस्पर्शी'],
  ['phase shift','कला-स्थानांतरण'],['reference angle','संदर्भ कोण'],['general solution','व्यापक हल'],
  ['worked example','हल किया हुआ उदाहरण'],['unit circle','एकक वृत्त'],['half-sum','अर्ध-योग'],['half-difference','अर्ध-अंतर'],
  ['cotangent','कोटिस्पर्शज्या'],['cosecant','कोटिछेदज्या'],['secant','छेदज्या'],['tangent','स्पर्शज्या'],
  ['cosine','कोज्या'],['sine','ज्या'],['amplitude','आयाम'],['midline','मध्य रेखा'],['symmetry','सममिति'],
  ['intercepts','अक्ष-प्रतिच्छेद'],['intercept','अक्ष-प्रतिच्छेद'],['periodicity','आवर्तिता'],['periodic','आवर्ती'],
  ['domain','प्रांत'],['range','परिसर'],['period','आवर्तकाल'],['quadrant','चतुर्थांश'],['interval','अंतराल'],
  ['radians','रेडियन'],['degrees','डिग्री'],['maximum','अधिकतम'],['minimum','न्यूनतम'],
  ['transformation','रूपांतरण'],['transformations','रूपांतरण'],['verify','जाँचो'],['notes','नोट्स'],
  ['graphs','आलेख'],['graph','आलेख']
 ];
 function tr(v){if(typeof v!=='string')return v;pairs.forEach(function(p){var esc=p[0].replace(/[.*+?^|[\]\\]/g,'\\$&');v=v.replace(new RegExp('\\b'+esc+'\\b','gi'),p[1]);});return v;}
 c.sections.forEach(function(s){
  if(s.h)s.h.hi=tr(s.h.hi);
  if(s.body)s.body.hi=tr(s.body.hi);
  if(s.cap)s.cap.hi=tr(s.cap.hi);
  if(s.cap3)s.cap3.hi=tr(s.cap3.hi);
 });
 c.examples.forEach(function(e){if(e.q)e.q.hi=tr(e.q.hi);if(e.a)e.a.hi=tr(e.a.hi);});
 c.formulas.forEach(function(f){if(f[0]&&typeof f[0]==='object')f[0].hi=tr(f[0].hi);});
 if(c.rev&&Array.isArray(c.rev.hi))c.rev.hi=c.rev.hi.map(tr);
})();

/* Detailed JEE Advanced worked solutions for trigonometric functions. */
(function(){
 var c=window.VENU_CHAPTERS_DATA.find(function(x){return x.id==='maths-trigonometric-functions';});if(!c)return;
 c.examples.push(
 {lv:'adv',q:{en:'Solve sin x+sin 3x=sin 2x for 0≤x<2π.',hi:'0≤x<2π में sin x+sin 3x=sin 2x हल करो।'},a:{en:'Use sin x+sin 3x=2sin 2x cos x. Then sin 2x(2cos x−1)=0. So sin 2x=0 gives x=0,π/2,π,3π/2. Also cos x=1/2 gives x=π/3,5π/3. All six values lie in the interval.',hi:'sin x+sin 3x=2sin 2x cos x का उपयोग करो। तब sin 2x(2cos x−1)=0। sin 2x=0 से x=0,π/2,π,3π/2 मिलते हैं। cos x=1/2 से x=π/3,5π/3 मिलते हैं। ये सभी छह मान दिए गए अंतराल में हैं।'}},
 {lv:'adv',q:{en:'Find the range and the points of maximum and minimum of 3sin x+4cos x.',hi:'3sin x+4cos x का परिसर तथा अधिकतम और न्यूनतम के बिंदु निकालो।'},a:{en:'Write 3sin x+4cos x=5sin(x+φ), where cosφ=3/5 and sinφ=4/5. Since −1≤sin(x+φ)≤1, the range is [−5,5]. Maximum 5 occurs when x+φ=π/2+2kπ; minimum −5 occurs when x+φ=3π/2+2kπ.',hi:'3sin x+4cos x=5sin(x+φ) लिखो, जहाँ cosφ=3/5 और sinφ=4/5। −1≤sin(x+φ)≤1 से परिसर [−5,5] है। अधिकतम 5 तब मिलता है जब x+φ=π/2+2kπ और न्यूनतम −5 तब जब x+φ=3π/2+2kπ।'}},
 {lv:'adv',q:{en:'Solve tan x+cot x=4 for 0≤x<2π.',hi:'0≤x<2π में tan x+cot x=4 हल करो।'},a:{en:'The expression requires sin x≠0 and cos x≠0. Put t=tan x, so t+1/t=4 and t²−4t+1=0. Thus t=2±√3, which are tan(π/12) and tan(5π/12). Including the period π, x=π/12,5π/12,13π/12,17π/12.',hi:'इस व्यंजक के लिए sin x≠0 और cos x≠0 होना चाहिए। t=tan x रखो: t+1/t=4, इसलिए t²−4t+1=0। अतः t=2±√3, जो tan(π/12) और tan(5π/12) हैं। आवर्तकाल π लेने पर x=π/12,5π/12,13π/12,17π/12।'}}
 );
})();

/* Restore matched 3D companions after legacy cleanup blocks removed all d3 bindings. */
(function(){
'use strict';
var B=function(en,hi){return {en:en,hi:hi}};
(function(){
 var c=window.VENU_CHAPTERS_DATA.find(function(x){return x.id==='maths-trigonometric-functions';});
 if(!c)return;
 (c.sections||[]).forEach(function(s){
  var h=s.h&&s.h.en||'';
  if(/Unit circle/i.test(h)){
   s.d3='math3unitcircle';
   s.cap3=B('Rotate the point on the unit circle and compare its x- and y-coordinates with cosine and sine.','एकक वृत्त पर बिंदु घुमाकर उसके x- और y-निर्देशांकों की तुलना cosine और sine से करें।');
  }else if(/six trigonometric functions|graphs of all six trigonometric functions/i.test(h)){
   s.d3='trigSixFunctions3D';
   s.cap3=B('Six separate 3D graph planes show the correct curve, period, range and asymptote behaviour of each function.','छह अलग 3D ग्राफ तल प्रत्येक फलन का सही वक्र, आवर्तकाल, परिसर और अनंतस्पर्शी व्यवहार दिखाते हैं।');
  }else if(/general solutions of trigonometric equations/i.test(h)){
   s.d3='trigEquationSolutions3D';
   s.cap3=B('The 3D model marks the intersections that satisfy the trigonometric equation.','3D मॉडल उन प्रतिच्छेदों को चिह्नित करता है जो त्रिकोणमितीय समीकरण को संतुष्ट करते हैं।');
  }else if(/product-to-sum, sum-to-product and trigonometric extrema/i.test(h)){
   s.d3='trigExtrema3D';
   s.cap3=B('Adjust a and b and observe the resultant curve and its exact maximum and minimum ±√(a²+b²).','a और b बदलकर परिणामी वक्र तथा उसके सटीक अधिकतम और न्यूनतम ±√(a²+b²) देखें।');
  }
 });
})();

})();
