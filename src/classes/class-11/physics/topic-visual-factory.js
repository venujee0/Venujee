(function(){
'use strict';
var chapters=window.VENU_CHAPTERS_DATA||[];
var DG=window.VENU_DG=window.VENU_DG||{};
var D3=window.VENU_D3=window.VENU_D3||{};
var targetIds=['physics-laws-of-motion','physics-work-energy-power','physics-system-particles-rotation','physics-gravitation','physics-mechanical-solids','physics-mechanical-fluids','physics-thermal-properties','physics-thermodynamics','physics-kinetic-theory','physics-oscillations','physics-waves'];
function esc(v){return String(v||'').replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function kindFor(cid,title){
 var t=String(title||'').toLowerCase();
 if(cid==='physics-thermodynamics')return 'thermo';
 if(cid==='physics-kinetic-theory')return 'gas';
 if(cid==='physics-oscillations')return 'oscillation';
 if(cid==='physics-waves')return 'wave';
 if(cid==='physics-gravitation'){if(/escape/.test(t))return 'escape';if(/potential/.test(t))return 'potential';if(/field/.test(t))return 'field';if(/altitude|depth|latitude|weight/.test(t))return 'gvariation';return 'gravitation';}
 if(cid==='physics-mechanical-solids'){if(/stress|strain|elastic limit|plasticity/.test(t))return 'stressstrain';if(/young|wire|stretching wire/.test(t))return 'wire';if(/bulk/.test(t))return 'bulk';if(/shear/.test(t))return 'shear';if(/poisson/.test(t))return 'poisson';if(/elastic energy/.test(t))return 'energy';return 'solid';}
 if(cid==='physics-mechanical-fluids'){if(/pascal|hydraulic|pressure/.test(t))return 'hydraulic';if(/buoyancy|archimedes/.test(t))return 'buoyancy';if(/viscosity|stokes|terminal/.test(t))return 'viscosity';if(/bernoulli|venturi|atomizer|dynamic lift|magnus/.test(t))return 'bernoulli';if(/poiseuille/.test(t))return 'poiseuille';if(/surface tension|surface energy|capillary|drop pressure|bubble pressure|contact angle/.test(t))return 'surface';return 'fluid';}
 if(cid==='physics-thermal-properties'){if(/blackbody|radiation|wien|stefan|kirchhoff|emissiv|absorpt/.test(t))return 'radiation';if(/conduction|thermal conductivity|temperature gradient/.test(t))return 'conduction';if(/convection/.test(t))return 'convection';if(/cooling|heating curve/.test(t))return 'cooling';if(/calorimetry|specific heat|latent heat|phase change/.test(t))return 'calorimetry';if(/expansion|anomalous/.test(t))return 'expansion';return 'thermal';}
 if(cid==='physics-system-particles-rotation'){if(/collision/.test(t))return 'collision';if(/centre of mass|center of mass|centre of gravity/.test(t))return 'com';if(/moment of inertia|radius of gyration/.test(t))return 'inertia';if(/rolling/.test(t))return 'rolling';if(/equilibrium|ladder/.test(t))return 'balance';return 'rotation';}
 if(cid==='physics-work-energy-power'){if(/collision/.test(t))return 'collision';if(/vertical circle/.test(t))return 'verticalcircle';if(/spring/.test(t))return 'spring';if(/variable force|force-displacement/.test(t))return 'workgraph';if(/power/.test(t))return 'power';return 'energy';}
 if(cid==='physics-laws-of-motion'){if(/connected bod|pulley/.test(t))return 'pulley';if(/pseudo/.test(t))return 'pseudo';if(/third law|action.reaction/.test(t))return 'actionreaction';if(/impulse|momentum/.test(t))return 'momentum';if(/friction|inclined plane|rough plane|rolling resistance|lubrication|repose/.test(t))return 'friction';if(/centripetal|circular motion|banked road|vertical circle/.test(t))return 'circular';return 'force';}
 if(cid==='physics-kinetic-theory'){if(/rms|average speed|molecular motion/.test(t))return 'moleculespeed';if(/mean free path/.test(t))return 'meanfree';if(/degree|equipartition|specific heat/.test(t))return 'equipartition';if(/pressure|collision/.test(t))return 'gaspressure';return 'gas';}
 if(cid==='physics-oscillations'){if(/angular|torsional/.test(t))return 'angular';if(/pendulum/.test(t))return 'pendulum';if(/spring/.test(t))return 'spring';if(/damped/.test(t))return 'damping';if(/forced|resonance/.test(t))return 'forced';if(/energy/.test(t))return 'energy';return 'oscillation';}
 if(cid==='physics-waves'){if(/doppler/.test(t))return 'doppler';if(/beats/.test(t))return 'beats';if(/standing|nodes|antinodes/.test(t))return 'standing';if(/organ pipe|open pipe|closed pipe|harmonics|fundamental/.test(t))return 'pipes';if(/sonometer|string/.test(t))return 'string';if(/reflection/.test(t))return 'reflection';if(/superposition|interference/.test(t))return 'interference';if(/sound speed|speed of sound|newton|laplace|ultrasonic|supersonic/.test(t))return 'sound';return 'wave';}
 if(/collision|recoil|explosion/.test(t))return 'collision';
 if(/friction|inclined plane|rough plane|rolling resistance|lubrication|repose/.test(t))return 'friction';
 if(/centripetal|circular motion|banked road|vertical circle/.test(t))return 'circular';
 if(/free.body|force|newton|tension|normal reaction|impulse|momentum|connected bod|pseudo.force|equilibrium of concurrent/.test(t))return 'force';
 if(/work|energy|power|spring force|elastic potential/.test(t))return 'energy';
 if(/centre of mass|center of mass|centre of gravity|system of particles/.test(t))return 'com';
 if(/torque|angular|moment of inertia|radius of gyration|rolling motion|rigid body|rotation/.test(t))return 'rotation';
 if(/gravitation|orbit|satellite|kepler|escape velocity|gravitational field|potential/.test(t))return 'gravitation';
 if(/stress|strain|young|bulk modulus|shear|poisson|elastic|wire extension/.test(t))return 'solid';
 if(/fluid|pressure|pascal|buoyancy|bernoulli|venturi|viscosity|stokes|surface tension|capillary|poiseuille|streamline|reynolds/.test(t))return 'fluid';
 if(/blackbody|radiation|wien|stefan|kirchhoff|emissiv|absorpt/.test(t))return 'radiation';
 if(/conduction|convection|thermal conductivity|temperature gradient|heat transfer/.test(t))return 'conduction';
 if(/thermodynamic|carnot|adiabatic|isothermal|entropy|heat engine|first law|second law|pv diagram/.test(t)||cid==='physics-thermodynamics')return 'thermo';
 if(/kinetic theory|rms|molecular|gas pressure|degrees of freedom|equipartition|mean free path|avogadro/.test(t)||cid==='physics-kinetic-theory')return 'gas';
 if(/oscillation|shm|pendulum|damped|forced|resonance|amplitude/.test(t)||cid==='physics-oscillations')return 'oscillation';
 if(/wave|doppler|sound|beats|standing|string|organ pipe|node|antinode/.test(t)||cid==='physics-waves')return 'wave';
 if(/thermal|temperature|heat|calorimetry|latent|phase|expansion|cooling/.test(t)||cid==='physics-thermal-properties')return 'thermal';
 return 'force';
}
function shape(kind,l){
 var h=l==='hi';
 var labels={
 force:h?'बलों का संतुलन':'Force balance',
 friction:h?'घर्षण और अभिलंब बल':'Friction and normal force',
 circular:h?'वृत्तीय पथ':'Circular path',
 collision:h?'टक्कर से पहले और बाद':'Before and after collision',
 energy:h?'ऊर्जा रूपांतरण':'Energy transformation',
 com:h?'द्रव्यमान केंद्र':'Centre of mass',
 rotation:h?'घूर्णन और बल आघूर्ण':'Rotation and torque',
 gravitation:h?'गुरुत्वीय कक्षा':'Gravitational orbit',
 solid:h?'प्रतिबल और विकृति':'Stress and strain',
 fluid:h?'द्रव प्रवाह':'Fluid flow',
 radiation:h?'वर्णक्रमीय विकिरण':'Spectral radiation',
 conduction:h?'गर्म से ठंडे सिरे तक चालन':'Heat conduction',
 thermo:h?'दाब-आयतन प्रक्रिया':'Pressure-volume process',
 gas:h?'गैस अणुओं की गति':'Molecular motion',
 oscillation:h?'दोलन और पुनर्स्थापन बल':'Oscillation and restoring force',
 wave:h?'तरंग प्रोफाइल':'Wave profile',
 thermal:h?'तापीय परिवर्तन':'Thermal change'
 };
 var svg='';
 if(kind==='force')svg='<rect x="260" y="125" width="110" height="85" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="4"/><path d="M315 125V55M305 68L315 50L325 68M370 165H510M495 155L515 165L495 175M260 165H115M130 155L110 165L130 175M315 210V270" stroke="#059669" stroke-width="5" fill="none"/><text x="330" y="50" fill="#172033" font-size="16">N</text><text x="330" y="285" fill="#172033" font-size="16">mg</text><text x="520" y="165" fill="#172033" font-size="16">F</text>';
 else if(kind==='friction')svg='<path d="M95 245L545 245L545 75Z" fill="#e2e8f0" stroke="#475569" stroke-width="4"/><rect x="270" y="130" width="85" height="65" transform="rotate(-22 312 162)" fill="#d97706" stroke="#92400e" stroke-width="3"/><path d="M305 150L395 115M385 108L402 112L394 127M305 150L230 185M242 171L225 188L248 188" stroke="#2563eb" stroke-width="4" fill="none"/><text x="400" y="110" fill="#172033" font-size="16">N</text><text x="210" y="205" fill="#172033" font-size="16">f</text>';
 else if(kind==='circular')svg='<circle cx="320" cy="160" r="105" fill="none" stroke="#2563eb" stroke-width="5"/><circle cx="425" cy="160" r="16" fill="#d97706"/><path d="M425 160L320 160M410 130L455 105" stroke="#059669" stroke-width="4"/><path d="M405 110L458 100L443 130" stroke="#059669" stroke-width="3" fill="none"/><text x="330" y="145" fill="#172033" font-size="16">r</text><text x="455" y="95" fill="#172033" font-size="16">v</text>';
 else if(kind==='collision')svg='<circle cx="175" cy="165" r="34" fill="#bfdbfe" stroke="#2563eb" stroke-width="4"/><circle cx="465" cy="165" r="34" fill="#fde68a" stroke="#d97706" stroke-width="4"/><path d="M80 165H135M120 153L140 165L120 177M505 165H560M545 153L565 165L545 177" stroke="#059669" stroke-width="4" fill="none"/><path d="M175 210H465" stroke="#64748b" stroke-width="2" stroke-dasharray="7 5"/><text x="175" y="225" text-anchor="middle" fill="#172033" font-size="15">m₁</text><text x="465" y="225" text-anchor="middle" fill="#172033" font-size="15">m₂</text>';
 else if(kind==='energy')svg='<path d="M90 235L270 80L545 235Z" fill="#e2e8f0" stroke="#475569" stroke-width="4"/><circle cx="245" cy="112" r="20" fill="#d97706"/><path d="M245 135V210M235 200L245 220L255 200" stroke="#2563eb" stroke-width="4"/><rect x="375" y="100" width="38" height="90" fill="#2563eb"/><rect x="430" y="140" width="38" height="50" fill="#d97706"/><text x="395" y="88" text-anchor="middle" fill="#172033" font-size="15">U</text><text x="450" y="128" text-anchor="middle" fill="#172033" font-size="15">K</text>';
 else if(kind==='com')svg='<path d="M125 160H515" stroke="#475569" stroke-width="5"/><circle cx="175" cy="160" r="32" fill="#bfdbfe" stroke="#2563eb" stroke-width="4"/><circle cx="460" cy="160" r="45" fill="#fde68a" stroke="#d97706" stroke-width="4"/><path d="M310 85V235" stroke="#059669" stroke-width="4" stroke-dasharray="6 4"/><circle cx="310" cy="160" r="10" fill="#059669"/><text x="310" y="65" text-anchor="middle" fill="#172033" font-size="16">x_cm</text>';
 else if(kind==='rotation')svg='<circle cx="320" cy="160" r="82" fill="#dbeafe" stroke="#2563eb" stroke-width="5"/><circle cx="320" cy="160" r="10" fill="#475569"/><path d="M320 78V242M238 160H402M320 78L385 50" stroke="#475569" stroke-width="3"/><path d="M385 50L382 72L366 57" stroke="#d97706" stroke-width="4" fill="none"/><text x="400" y="45" fill="#172033" font-size="16">τ</text>';
 else if(kind==='gravitation')svg='<circle cx="320" cy="155" r="55" fill="#bfdbfe" stroke="#2563eb" stroke-width="4"/><ellipse cx="320" cy="155" rx="220" ry="78" fill="none" stroke="#059669" stroke-width="4"/><circle cx="520" cy="155" r="15" fill="#d97706"/><path d="M520 155L375 155M390 145L370 155L390 165" stroke="#d97706" stroke-width="3" fill="none"/><text x="320" y="160" text-anchor="middle" fill="#172033" font-size="17">M</text>';
 else if(kind==='solid')svg='<path d="M100 235V55M100 235H550" stroke="#475569" stroke-width="3"/><path d="M105 230L200 205L290 170L360 95L400 70L520 70" stroke="#2563eb" stroke-width="5" fill="none"/><text x="80" y="45" fill="#172033" font-size="15">σ</text><text x="550" y="255" fill="#172033" font-size="15">ε</text><path d="M130 85H520" stroke="#d97706" stroke-width="2" stroke-dasharray="6 5"/>';
 else if(kind==='fluid')svg='<path d="M65 105H240V75H400V105H575V205H400V235H240V205H65Z" fill="#bfdbfe" stroke="#2563eb" stroke-width="4"/><path d="M90 155H210M195 143L215 155L195 167M260 155H380M365 143L385 155L365 167M420 155H550M535 143L555 155L535 167" stroke="#059669" stroke-width="4" fill="none"/><text x="150" y="90" fill="#172033" font-size="15">P₁,v₁</text><text x="450" y="90" fill="#172033" font-size="15">P₂,v₂</text>';
 else if(kind==='radiation')svg='<path d="M85 235V55M85 235H560" stroke="#475569" stroke-width="3"/><path d="M90 230C150 210 175 85 245 95S335 185 555 230" stroke="#2563eb" stroke-width="4" fill="none"/><path d="M90 230C125 205 150 65 200 65S310 180 555 230" stroke="#d97706" stroke-width="4" fill="none"/><path d="M90 230C110 195 130 40 165 42S290 185 555 230" stroke="#059669" stroke-width="4" fill="none"/><text x="570" y="250" fill="#172033" font-size="15">λ</text><text x="60" y="45" fill="#172033" font-size="15">R</text>';
 else if(kind==='conduction')svg='<rect x="120" y="105" width="400" height="90" rx="8" fill="#e2e8f0" stroke="#475569" stroke-width="4"/><rect x="120" y="105" width="90" height="90" fill="#f97316"/><rect x="430" y="105" width="90" height="90" fill="#60a5fa"/><path d="M220 150H420M405 138L425 150L405 162" stroke="#059669" stroke-width="5" fill="none"/><text x="165" y="90" text-anchor="middle" fill="#172033" font-size="15">T₁</text><text x="475" y="90" text-anchor="middle" fill="#172033" font-size="15">T₂</text>';
 else if(kind==='thermo')svg='<path d="M105 235V55M105 235H555" stroke="#475569" stroke-width="3"/><path d="M120 220C170 105 260 95 530 85" stroke="#2563eb" stroke-width="4" fill="none"/><path d="M120 220C170 160 280 145 530 140" stroke="#d97706" stroke-width="4" fill="none"/><text x="85" y="50" fill="#172033" font-size="16">P</text><text x="560" y="255" fill="#172033" font-size="16">V</text>';
 else if(kind==='gas')svg='<rect x="150" y="65" width="340" height="175" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="4"/><g fill="#d97706"><circle cx="205" cy="105" r="10"/><circle cx="300" cy="145" r="10"/><circle cx="430" cy="100" r="10"/><circle cx="240" cy="205" r="10"/><circle cx="390" cy="190" r="10"/><circle cx="455" cy="215" r="10"/></g><path d="M205 105L240 80M300 145L340 120M430 100L460 70M240 205L200 220M390 190L420 160" stroke="#059669" stroke-width="3"/>';
 else if(kind==='oscillation')svg='<path d="M280 55V80L250 95L310 115L250 135L310 155L250 175L280 190V205" stroke="#2563eb" stroke-width="5" fill="none"/><rect x="240" y="205" width="80" height="55" rx="6" fill="#d97706" stroke="#92400e" stroke-width="3"/><path d="M80 260Q150 185 220 260T360 260T500 260" stroke="#059669" stroke-width="3" fill="none"/>';
 else if(kind==='wave')svg='<path d="M75 155Q115 55 155 155T235 155T315 155T395 155T475 155T555 155" stroke="#2563eb" stroke-width="5" fill="none"/><path d="M75 155H555" stroke="#64748b" stroke-width="2" stroke-dasharray="6 5"/><path d="M155 55V245M315 55V245M475 55V245" stroke="#d97706" stroke-width="2" stroke-dasharray="5 5"/><text x="315" y="45" text-anchor="middle" fill="#172033" font-size="15">λ</text>';
 else if(kind==='thermal')svg='<rect x="210" y="100" width="220" height="145" rx="14" fill="#bfdbfe" stroke="#2563eb" stroke-width="4"/><path d="M320 40V170" stroke="#d97706" stroke-width="8"/><circle cx="320" cy="185" r="20" fill="#d97706"/><path d="M255 90H385" stroke="#059669" stroke-width="3"/><text x="320" y="270" text-anchor="middle" fill="#172033" font-size="15">ΔT</text>';
 else svg='<rect x="235" y="115" width="170" height="100" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="4"/><path d="M320 115V45M310 58L320 40L330 58M405 165H535M520 155L540 165L520 175" stroke="#059669" stroke-width="4" fill="none"/>';
 return '<g>'+svg+'</g>';
}
function svgFor(s,kind,i,l){
 var title=l==='hi'?(s.h.hi||'विषय'):(s.h.en||'Topic');
 var label=l==='hi'?'विषय के अनुसार भौतिक मॉडल':'Physics model matched to the topic';
 return '<svg class="diagram2d topic-specific" viewBox="0 0 640 300" role="img" aria-label="'+esc(title)+'"><text x="320" y="28" text-anchor="middle" font-size="17" font-weight="700" fill="#172033">'+esc(title)+'</text>'+shape(kind,l)+'<text x="320" y="286" text-anchor="middle" font-size="12" fill="#64748b">'+label+'</text><text x="610" y="18" text-anchor="end" font-size="10" fill="#94a3b8">'+(i+1)+'</text></svg>';
}
function frame(S,kind,s,l,t,P){
 var x=P&&P.x||.5, amp=P&&P.A||.35;
 if(kind==='force'){S.box([0,-.1,0],[.8,.65,.7],'gold');S.arrow([0,.35,0],[0,1.1,0],'accent',3);S.arrow([0,-.4,0],[0,-1.1,0],'warn',3);S.arrow([.45,0,0],[1.25,0,0],'phys',3);}
 else if(kind==='friction'){S.box([0,-.45,0],[2.5,.15,1.3],'muted');S.box([-.1,.05,0],[.65,.55,.65],'gold');S.arrow([-.1,.2,0],[.8,.65,0],'accent',2);S.arrow([-.1,-.1,0],[-.95,-.45,0],'warn',2);}
 else if(kind==='circular'||kind==='gravitation'){var pts=[];for(var q=0;q<=40;q++){var a=q/40*Math.PI*2;pts.push([1.15*Math.cos(a),.05,0.75*Math.sin(a)]);}S.path(pts,'accent',2,false,true);S.ball([0,0,0],.38,kind==='gravitation'?'phys':'gold');S.ball([1.15*Math.cos(t),.05,.75*Math.sin(t)],.13,'warn');}
 else if(kind==='collision'){S.ball([-1+.18*Math.sin(t*2),0,0],.22,'phys');S.ball([1-.18*Math.sin(t*2),0,0],.3,'gold');S.arrow([-1.3,.5,0],[-.55,.5,0],'accent',2);S.arrow([1.3,.5,0],[.55,.5,0],'warn',2);}
 else if(kind==='energy'){S.box([0,-.6,0],[2.5,.12,1.4],'muted');S.line([-1,.2,0],[.3,-.6,0],'phys',4);S.ball([.3,-.45,0],.2,'gold');S.arrow([.3,-.15,0],[.3,.5,0],'accent',2);}
 else if(kind==='com'){S.line([-1.2,0,0],[1.2,0,0],'muted',3);S.ball([-.8,0,0],.24,'phys');S.ball([.8,0,0],.35,'gold');S.ball([-.05,0,0],.1,'accent');S.line([-.05,-.6,0],[-.05,.6,0],'accent',2);}
 else if(kind==='rotation'){S.ball([0,0,0],.62,'gold');S.line([0,-1,0],[0,1,0],'muted',3);S.arrow([.45,.2,0],[1,.8,0],'accent',3);S.line([-.9,0,0],[.9,0,0],'phys',2);}
 else if(kind==='solid'){S.box([0,0,0],[1.8,.45,.5],'gold');S.arrow([-1.5,0,0],[-.7,0,0],'warn',2);S.arrow([1.5,0,0],[.7,0,0],'accent',2);S.line([-.8,.4,0],[.8,.4,0],'phys',2);}
 else if(kind==='fluid'){S.box([0,0,0],[2.5,.65,.7],'muted');for(var q=0;q<4;q++)S.arrow([-1.2+q*.65,0,0],[-.7+q*.65,0,0],'accent',2);S.box([.45,0,0],[.55,.35,.75],'phys');}
 else if(kind==='radiation'){S.box([0,0,0],[1.4,1.1,1.1],'muted');for(var q=0;q<5;q++)S.arrow([.75,-.4+q*.2,0],[1.35,-.4+q*.2,0],'warn',2);S.ball([0,0,0],.2,'gold');}
 else if(kind==='conduction'){S.box([0,0,0],[2.5,.45,.7],'muted');S.box([-1.1,0,0],[.25,.55,.75],'warn');S.box([1.1,0,0],[.25,.55,.75],'phys');S.arrow([-.7,0,0],[.7,0,0],'accent',3);}
 else if(kind==='thermo'){S.box([0,-.1,0],[1.5,1.3,1.1],'muted');S.box([0,.55,0],[1.4,.12,1],'gold');S.arrow([0,1,0],[0,1.45,0],'accent',2);S.arrow([-1.1,-.5,0],[-1.1,.2,0],'warn',2);}
 else if(kind==='gas'){S.box([0,0,0],[2.3,1.6,1.3],'muted');for(var q=0;q<7;q++)S.ball([-.8+(q%3)*.75,-.45+Math.floor(q/3)*.45,.15*Math.sin(q)],.09,'gold');}
 else if(kind==='oscillation'){S.line([0,1,0],[0,.55,0],'muted',3);for(var q=0;q<5;q++)S.line([-.28,.55-q*.2,0],[.28,.45-q*.2,0],'phys',3);S.box([0,-.55+.12*Math.sin(t*2),0],[.55,.45,.55],'gold');}
 else if(kind==='wave'){var pts=[];for(var q=0;q<=30;q++){var xx=-1.3+q*.087;pts.push([xx,amp*Math.sin(xx*4-t*2),0]);}S.path(pts,'accent',3,false,false);S.line([-1.3,0,0],[1.3,0,0],'muted',2);}
 else if(kind==='thermal'){S.box([0,-.1,0],[1.1,1.3,.9],'phys');S.ball([0,.6,0],.12,'warn');S.line([0,.5,0],[0,-.6,0],'accent',3);}
 else{S.box([0,0,0],[1.2,.8,.8],'gold');S.arrow([-1,0,0],[1,0,0],'accent',2);}
}
chapters.forEach(function(ch){
 if(targetIds.indexOf(ch.id)<0)return;
 ch.sections.forEach(function(s,i){
  if(!s.h||/practice exercise/i.test(s.h.en||''))return;
  var kind=kindFor(ch.id,s.h.en);
  var id=String(s.id||('topic-'+i)).replace(/[^A-Za-z0-9_]/g,'_');
  var dk='physics_topic2d_'+id,mk='physics_topic3d_'+id;
  s.dg=dk;s.d3=mk;
  DG[dk]=function(l){return svgFor(s,kind,i,l==='hi'?'hi':'en');};
  var params=kind==='oscillation'||kind==='wave'?[{k:'A',en:'Amplitude',hi:'आयाम',min:.1,max:1,val:.35,step:.05}]:[];
  D3[mk]={en:s.h.en,hi:s.h.hi,h:1.25,duration:8,view:{yaw:-.42,pitch:.14,zoom:1},params:params,frame:function(S,t,P,l){frame(S,kind,s,l,t,P||{});S.hud(.5,.9,l==='hi'?s.h.hi:s.h.en,'accent',10,'center',true);S.hud(.5,.96,l==='hi'?'विषय-विशिष्ट त्रि-विमीय मॉडल':'Topic-specific 3D model','ink',10,'center',true);}};
  s.cap={en:'Topic-specific 2D schematic: '+s.h.en,hi:'विषय-विशिष्ट द्वि-विमीय चित्र: '+s.h.hi};
  s.cap3={en:'Topic-specific 3D schematic: '+s.h.en,hi:'विषय-विशिष्ट त्रि-विमीय मॉडल: '+s.h.hi};
 });
});
})();