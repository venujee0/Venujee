(function(){
'use strict';
var DG=window.VENU_DG=window.VENU_DG||{},D3=window.VENU_D3=window.VENU_D3||{};
var topics=[
['work_meaning_work','Work and its physical meaning','कार्य और उसका भौतिक अर्थ','block'],
['work_constant_force','Work by a constant force','नियत बल द्वारा कार्य','force'],
['work_sign_work','Positive, negative and zero work','धनात्मक, ऋणात्मक और शून्य कार्य','sign'],
['work_variable_force','Work by a variable force','परिवर्ती बल द्वारा कार्य','curve'],
['work_force_position_graph','Force–displacement graph and area','बल–विस्थापन ग्राफ और क्षेत्रफल','graph'],
['work_kinetic_energy','Kinetic energy','गतिज ऊर्जा','kinetic'],
['work_work_energy_theorem','Work–energy theorem','कार्य–ऊर्जा प्रमेय','theorem'],
['work_potential_energy','Potential energy and reference level','स्थितिज ऊर्जा और संदर्भ स्तर','height'],
['work_gravitational_energy','Gravitational potential energy near Earth','पृथ्वी के पास गुरुत्वीय स्थितिज ऊर्जा','gravity'],
['work_spring_force','Spring force and Hooke\'s law','स्प्रिंग बल और हुक का नियम','spring'],
['work_elastic_energy','Elastic potential energy in a spring','स्प्रिंग की प्रत्यास्थ स्थितिज ऊर्जा','elastic'],
['work_conservative_force','Conservative forces','रूढ़िवादी बल','closed'],
['work_nonconservative_force','Non-conservative forces','अरूढ़िवादी बल','friction'],
['work_mechanical_conservation','Conservation of mechanical energy','यांत्रिक ऊर्जा संरक्षण','conserve'],
['work_energy_transform','Energy transformations and bar charts','ऊर्जा रूपांतरण और बार-चार्ट','bars'],
['work_power','Power: rate of doing work','शक्ति: कार्य करने की दर','power'],
['work_average_power','Average power','औसत शक्ति','average'],
['work_instant_power','Instantaneous power and P=F·v','तात्क्षणिक शक्ति और P=F·v','instant'],
['work_spring_work','Work done by and on a spring','स्प्रिंग द्वारा और स्प्रिंग पर कार्य','springwork'],
['work_collisions','Collisions: momentum and energy','टक्कर: संवेग और ऊर्जा','collision'],
['work_elastic_collision','Elastic collision','प्रत्यास्थ टक्कर','elasticcollision'],
['work_inelastic_collision','Inelastic and perfectly inelastic collision','अप्रत्यास्थ और पूर्णतः अप्रत्यास्थ टक्कर','inelastic'],
['work_one_dimensional_collision','One-dimensional collision equations','एक-विमीय टक्कर के समीकरण','oneD'],
['work_two_dimensional_collision','Two-dimensional collision','द्वि-विमीय टक्कर','twoD'],
['work_vertical_loop_energy','Energy in vertical motion and loops','ऊर्ध्वाधर गति और लूप में ऊर्जा','loop'],
['work_advanced_energy','Advanced energy methods and mixed problems','उन्नत ऊर्जा विधियाँ और मिश्रित प्रश्न','advanced']
];
function svg(i,it,hi){
var title=hi?it[2]:it[1],sub=hi?'ऊर्जा का स्थानांतरण और मापन':'Energy transfer and measurement';
var head='<svg class="diagram2d" viewBox="0 0 680 340" role="img" aria-label="'+title+'"><defs><marker id="wo'+i+'" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0L8 4L0 8Z" fill="#2563eb"/></marker><marker id="wr'+i+'" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0L8 4L0 8Z" fill="#dc7a16"/></marker></defs><text x="340" y="30" text-anchor="middle" font-size="19" font-weight="700" fill="#172033">'+title+'</text>';
var base='<path d="M55 285H625" stroke="#64748b" stroke-width="3"/>';
var s=[
'<rect x="265" y="155" width="120" height="90" rx="12" fill="#dbeafe" stroke="#2563eb" stroke-width="3"/><text x="325" y="205" text-anchor="middle" fill="#172033" font-size="17">Body</text><path d="M385 195H540" stroke="#2563eb" stroke-width="5" marker-end="url(#wo'+i+')"/><text x="455" y="178" fill="#2563eb">F · s</text><text x="325" y="265" text-anchor="middle" fill="#475569">W = F s cos θ</text>',
'<rect x="270" y="170" width="105" height="80" fill="#dbeafe" stroke="#2563eb" stroke-width="3"/><path d="M375 205H540" stroke="#2563eb" stroke-width="5" marker-end="url(#wo'+i+')"/><path d="M325 170V90" stroke="#dc7a16" stroke-width="4" marker-end="url(#wr'+i+')"/><text x="550" y="210" fill="#2563eb">F</text><text x="340" y="85" fill="#dc7a16">N</text><text x="320" y="270" text-anchor="middle" fill="#475569">θ = 0°</text>',
'<circle cx="160" cy="170" r="52" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/><path d="M160 170H245" stroke="#16a34a" stroke-width="4" marker-end="url(#wo'+i+')"/><path d="M420 170H335" stroke="#dc7a16" stroke-width="4" marker-end="url(#wr'+i+')"/><circle cx="500" cy="170" r="52" fill="#fee2e2" stroke="#dc2626" stroke-width="3"/><text x="160" y="178" text-anchor="middle" fill="#166534">+W</text><text x="500" y="178" text-anchor="middle" fill="#991b1b">−W</text><text x="340" y="275" text-anchor="middle" fill="#475569">W = 0 when θ = 90°</text>',
'<path d="M80 260Q190 250 260 210T420 120T600 70" fill="none" stroke="#2563eb" stroke-width="5"/><path d="M80 260V70M80 260H610" stroke="#64748b" stroke-width="2"/><path d="M80 260L600 260L600 70Z" fill="#bfdbfe" opacity=".65"/><text x="610" y="280" fill="#475569">x</text><text x="65" y="65" fill="#475569">F</text><text x="330" y="180" fill="#1d4ed8">Area = work</text>',
'<path d="M90 260V70M90 260H610" stroke="#64748b" stroke-width="2"/><path d="M90 260L570 90" stroke="#2563eb" stroke-width="5"/><path d="M90 260L570 260L570 90Z" fill="#bfdbfe"/><text x="330" y="180" fill="#1d4ed8">½mv²</text><circle cx="570" cy="90" r="12" fill="#f59e0b"/>',
'<rect x="90" y="95" width="180" height="130" rx="10" fill="#dbeafe" stroke="#2563eb" stroke-width="3"/><text x="180" y="145" text-anchor="middle" fill="#1d4ed8">W net</text><path d="M270 160H390" stroke="#2563eb" stroke-width="4" marker-end="url(#wo'+i+')"/><rect x="395" y="95" width="190" height="130" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/><text x="490" y="145" text-anchor="middle" fill="#166534">ΔK</text><text x="340" y="270" text-anchor="middle" fill="#475569">W net = Kf − Ki</text>',
'<path d="M120 250V95M120 250H560" stroke="#64748b" stroke-width="3"/><rect x="180" y="150" width="120" height="100" fill="#bfdbfe" stroke="#2563eb" stroke-width="2"/><rect x="390" y="85" width="120" height="165" fill="#fde68a" stroke="#d97706" stroke-width="2"/><text x="240" y="135" text-anchor="middle" fill="#1d4ed8">K</text><text x="450" y="70" text-anchor="middle" fill="#92400e">U</text><text x="340" y="285" text-anchor="middle" fill="#475569">Reference level: U = 0</text>',
'<circle cx="340" cy="180" r="24" fill="#f59e0b"/><path d="M340 156V65M340 204V285" stroke="#d97706" stroke-width="3"/><path d="M340 180L465 90" stroke="#2563eb" stroke-width="3"/><path d="M465 90L450 120M465 90L430 90" stroke="#2563eb" stroke-width="3"/><text x="480" y="90" fill="#1d4ed8">mgh</text><path d="M110 260H570" stroke="#64748b" stroke-width="2"/><text x="340" y="315" text-anchor="middle" fill="#475569">U = mgh</text>',
'<path d="M120 170H560" stroke="#64748b" stroke-width="5"/><path d="M180 170L180 100L250 100" stroke="#2563eb" stroke-width="6" fill="none"/><path d="M250 100L320 100" stroke="#2563eb" stroke-width="6"/><rect x="320" y="65" width="90" height="70" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="3"/><text x="365" y="105" text-anchor="middle" fill="#1d4ed8">m</text><text x="340" y="260" text-anchor="middle" fill="#475569">F = kx</text>',
'<path d="M140 180H540" stroke="#64748b" stroke-width="4"/><path d="M180 180l20 -35 20 70 20 -70 20 70 20 -70 20 35" fill="none" stroke="#2563eb" stroke-width="4"/><rect x="300" y="130" width="85" height="100" fill="#fde68a" stroke="#d97706" stroke-width="3"/><text x="340" y="260" text-anchor="middle" fill="#92400e">U = ½kx²</text>',
'<path d="M130 250Q340 40 550 250" fill="none" stroke="#16a34a" stroke-width="5"/><circle cx="130" cy="250" r="10" fill="#16a34a"/><circle cx="550" cy="250" r="10" fill="#16a34a"/><text x="340" y="125" text-anchor="middle" fill="#166534">Closed path</text><text x="340" y="285" text-anchor="middle" fill="#475569">∮ F · dr = 0</text>',
'<path d="M110 250H570" stroke="#64748b" stroke-width="3"/><rect x="170" y="170" width="100" height="80" fill="#dbeafe" stroke="#2563eb" stroke-width="3"/><path d="M270 210H410" stroke="#dc7a16" stroke-width="4" marker-end="url(#wr'+i+')"/><path d="M410 210L450 175" stroke="#dc7a16" stroke-width="4"/><text x="340" y="120" text-anchor="middle" fill="#92400e">Energy dissipated</text><text x="340" y="285" text-anchor="middle" fill="#475569">Path dependent work</text>',
'<rect x="100" y="80" width="140" height="170" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><rect x="270" y="130" width="140" height="120" fill="#fde68a" stroke="#d97706" stroke-width="2"/><rect x="440" y="180" width="140" height="70" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/><text x="170" y="65" text-anchor="middle" fill="#1d4ed8">K</text><text x="340" y="115" text-anchor="middle" fill="#92400e">U</text><text x="510" y="165" text-anchor="middle" fill="#166534">Total</text><text x="340" y="285" text-anchor="middle" fill="#475569">K + U = constant</text>',
'<rect x="90" y="110" width="110" height="140" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><path d="M200 180H280" stroke="#2563eb" stroke-width="4" marker-end="url(#wo'+i+')"/><rect x="285" y="110" width="110" height="140" fill="#fde68a" stroke="#d97706" stroke-width="2"/><path d="M395 180H475" stroke="#d97706" stroke-width="4" marker-end="url(#wr'+i+')"/><rect x="480" y="110" width="110" height="140" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/><text x="145" y="185" text-anchor="middle" fill="#1d4ed8">Chemical</text><text x="340" y="185" text-anchor="middle" fill="#92400e">Kinetic</text><text x="535" y="185" text-anchor="middle" fill="#166534">Heat</text>',
'<circle cx="340" cy="165" r="65" fill="#dbeafe" stroke="#2563eb" stroke-width="3"/><path d="M340 165L440 85" stroke="#d97706" stroke-width="5" marker-end="url(#wr'+i+')"/><text x="340" y="175" text-anchor="middle" fill="#1d4ed8">P</text><text x="455" y="80" fill="#92400e">W / t</text><text x="340" y="270" text-anchor="middle" fill="#475569">P = dW/dt</text>',
'<path d="M100 250H590M100 250V70" stroke="#64748b" stroke-width="2"/><path d="M120 240L560 90" stroke="#2563eb" stroke-width="5"/><circle cx="120" cy="240" r="7" fill="#2563eb"/><circle cx="560" cy="90" r="7" fill="#2563eb"/><text x="350" y="165" fill="#1d4ed8">ΔW / Δt</text><text x="350" y="285" text-anchor="middle" fill="#475569">Average power</text>',
'<path d="M90 250H590M90 250V70" stroke="#64748b" stroke-width="2"/><path d="M100 230Q220 210 300 160T570 80" fill="none" stroke="#2563eb" stroke-width="5"/><path d="M340 140V250" stroke="#dc7a16" stroke-width="2" stroke-dasharray="5 4"/><text x="355" y="125" fill="#92400e">t₀</text><text x="350" y="285" text-anchor="middle" fill="#475569">P = F · v at an instant</text>',
'<path d="M100 180H580" stroke="#64748b" stroke-width="4"/><path d="M180 180l15 -28 15 56 15 -56 15 56 15 -28" fill="none" stroke="#2563eb" stroke-width="4"/><rect x="270" y="135" width="100" height="90" rx="8" fill="#fde68a" stroke="#d97706" stroke-width="3"/><text x="320" y="185" text-anchor="middle" fill="#92400e">Spring</text><path d="M370 180H510" stroke="#16a34a" stroke-width="4" marker-end="url(#wo'+i+')"/>',
'<circle cx="190" cy="190" r="35" fill="#dbeafe" stroke="#2563eb" stroke-width="3"/><circle cx="490" cy="190" r="35" fill="#fde68a" stroke="#d97706" stroke-width="3"/><path d="M230 190H450" stroke="#64748b" stroke-width="3" stroke-dasharray="8 6"/><path d="M340 130V250" stroke="#dc7a16" stroke-width="2" stroke-dasharray="5 4"/><text x="190" y="195" text-anchor="middle" fill="#1d4ed8">m₁</text><text x="490" y="195" text-anchor="middle" fill="#92400e">m₂</text><text x="340" y="285" text-anchor="middle" fill="#475569">Before → after collision</text>',
'<circle cx="200" cy="190" r="36" fill="#dbeafe" stroke="#2563eb" stroke-width="3"/><circle cx="480" cy="190" r="36" fill="#fde68a" stroke="#d97706" stroke-width="3"/><path d="M240 190H430" stroke="#2563eb" stroke-width="4" marker-end="url(#wo'+i+')"/><path d="M440 190H260" stroke="#16a34a" stroke-width="3" stroke-dasharray="5 5"/><text x="200" y="195" text-anchor="middle" fill="#1d4ed8">m₁</text><text x="480" y="195" text-anchor="middle" fill="#92400e">m₂</text><text x="340" y="285" text-anchor="middle" fill="#475569">e = 1, kinetic energy conserved</text>',
'<circle cx="200" cy="190" r="36" fill="#dbeafe" stroke="#2563eb" stroke-width="3"/><circle cx="480" cy="190" r="36" fill="#fde68a" stroke="#d97706" stroke-width="3"/><path d="M240 190H430" stroke="#2563eb" stroke-width="4" marker-end="url(#wo'+i+')"/><rect x="290" y="150" width="100" height="80" rx="14" fill="#bbf7d0" opacity=".7" stroke="#16a34a" stroke-width="2"/><text x="340" y="195" text-anchor="middle" fill="#166534">join</text><text x="340" y="285" text-anchor="middle" fill="#475569">e = 0, bodies move together</text>',
'<path d="M100 250H590" stroke="#64748b" stroke-width="2"/><circle cx="190" cy="200" r="30" fill="#dbeafe" stroke="#2563eb" stroke-width="3"/><circle cx="480" cy="200" r="30" fill="#fde68a" stroke="#d97706" stroke-width="3"/><path d="M220 200H360M450 200H330" stroke="#2563eb" stroke-width="4" marker-end="url(#wo'+i+')"/><text x="190" y="205" text-anchor="middle" fill="#1d4ed8">u₁</text><text x="480" y="205" text-anchor="middle" fill="#92400e">u₂</text><text x="340" y="285" text-anchor="middle" fill="#475569">m₁u₁ + m₂u₂ = m₁v₁ + m₂v₂</text>',
'<path d="M100 250H590" stroke="#64748b" stroke-width="2"/><circle cx="180" cy="190" r="30" fill="#dbeafe" stroke="#2563eb" stroke-width="3"/><path d="M210 190L390 100" stroke="#2563eb" stroke-width="4" marker-end="url(#wo'+i+')"/><path d="M210 190L390 270" stroke="#dc7a16" stroke-width="4" marker-end="url(#wr'+i+')"/><text x="410" y="100" fill="#1d4ed8">v₁</text><text x="410" y="275" fill="#92400e">v₂</text><text x="340" y="315" text-anchor="middle" fill="#475569">Momentum components conserved</text>',
'<path d="M100 250H590" stroke="#64748b" stroke-width="2"/><circle cx="340" cy="170" r="100" fill="none" stroke="#2563eb" stroke-width="5"/><circle cx="340" cy="70" r="15" fill="#f59e0b"/><circle cx="440" cy="170" r="15" fill="#f59e0b"/><circle cx="340" cy="270" r="15" fill="#f59e0b"/><path d="M340 170L340 70" stroke="#dc7a16" stroke-width="2" stroke-dasharray="4 4"/><text x="480" y="165" fill="#1d4ed8">v</text><text x="340" y="320" text-anchor="middle" fill="#475569">K + U = constant along loop</text>',
'<path d="M90 250H590M90 250V70" stroke="#64748b" stroke-width="2"/><path d="M120 240Q250 60 380 160T570 80" fill="none" stroke="#2563eb" stroke-width="4"/><rect x="140" y="100" width="120" height="65" rx="8" fill="#dbeafe" stroke="#2563eb"/><rect x="420" y="175" width="130" height="65" rx="8" fill="#dcfce7" stroke="#16a34a"/><text x="200" y="140" text-anchor="middle" fill="#1d4ed8">Energy map</text><text x="485" y="215" text-anchor="middle" fill="#166534">Check limits</text>'
];
return head+base+s[i]+'<text x="340" y="325" text-anchor="middle" font-size="12" fill="#64748b">'+sub+'</text></svg>';
}
topics.forEach(function(it,i){
DG[it[0]]=function(lang){return svg(i,it,lang==='hi');};
var key='work3_'+it[0];
D3[key]={en:it[1],hi:it[2],h:1.25,duration:10,view:{yaw:-.42,pitch:.12,zoom:1},params:[{k:'m',en:'Mass (kg)',hi:'द्रव्यमान (kg)',min:1,max:10,val:2,step:.5},{k:'v',en:'Speed (m/s)',hi:'चाल (m/s)',min:0,max:12,val:4,step:.5},{k:'h',en:'Height (m)',hi:'ऊँचाई (m)',min:0,max:8,val:3,step:.5}],frame:function(S,t,P,l){
var m=+(P.m||2),v=+(P.v||4),h=+(P.h||3),q=t*1.2,energy=.5*m*v*v+m*9.8*h;
S.floor([[-3,-1,-2],[3,-1,-2],[3,-1,2],[-3,-1,2]],'#8ab56c',.95,'#5b914a');
S.axes(1.3,['x','y','z']);
switch(i){
case 0:S.box([0,0,0],[1.4,.8,1],'gold');S.arrow([-1,.1,0],[1,.1,0],'phys',2);break;
case 1:S.box([0,0,0],[1.3,.8,1],'gold');S.arrow([0,.4,0],[1.5,.4,0],'phys',3);S.arrow([0,.4,0],[0,1.5,0],'warn',2);break;
case 2:S.box([0,0,0],[1.1,.8,1],'gold');S.arrow([-.7,.1,0],[-1.7,.1,0],'warn',2);S.arrow([.7,.1,0],[1.7,.1,0],'phys',2);break;
case 3:var pts=[];for(var a=0;a<=30;a++){var x=-1.5+a/10;pts.push([x,.35*Math.sin(x*1.4+q),0]);}S.path(pts,'phys',3,false,false);S.box([0,-.35,0],[1,.35,.8],'gold');break;
case 4:S.axes(1.5,['x (s)','F (N)','z']);S.box([0,.45,0],[2,.9,.08],'phys');S.text([0,1,0],'Area = W','ink',11,'center',true);break;
case 5:S.ball([Math.sin(q)*1.2,.2,0],.3,'gold');S.arrow([-.7,.2,0],[.7,.2,0],'phys',2);S.text([0,.8,0],'K = ½mv²','ink',12,'center',true);break;
case 6:S.box([-1,0,0],[.8,.8,.8],'phys');S.arrow([-.4,0,0],[.5,0,0],'accent',2);S.box([1,0,0],[.8,.8,.8],'gold');S.text([0,1,0],'W net = ΔK','ink',11,'center',true);break;
case 7:S.box([0,-.5,0],[2,.15,1],'muted');S.box([0,h/2,0],[.7,.7,.7],'gold');S.line([0,-.4,0],[0,h+.2,0],'phys',2);S.text([.2,h/2,0],'mgh','ink',11,'left',true);break;
case 8:S.ball([0,.35,0],.28,'gold');for(var n=0;n<8;n++){var ang=n*Math.PI/4;S.arrow([Math.cos(ang)*.5,.35+Math.sin(ang)*.5,0],[Math.cos(ang)*1.2,.35+Math.sin(ang)*1.2,0],'phys',1.5);}break;
case 9:case 10:case 18:S.rod([-1.5,0,0],[1.2,0,0],.07,'phys');for(var n=0;n<6;n++)S.rod([-1.3+n*.4,0,0],[-1.1+n*.4,.28*Math.sin(q+n*.4),0],.035,'gold');S.box([1.4,0,0],[.5,.6,.5],'warn');break;
case 11:case 12:case 13:S.ring([0,0,0],1.15,'xz','accent',3,false,64);S.ball([Math.cos(q)*1.15,.15,Math.sin(q)*1.15],.18,'gold');S.arrow([0,0,0],[Math.cos(q)*.8,0,Math.sin(q)*.8],'phys',2);break;
case 14:S.box([-1,0,0],[.55,1.1,.5],'phys');S.box([0,0,0],[.55,.75,.5],'gold');S.box([1,0,0],[.55,.4,.5],'warn');break;
case 15:case 16:case 17:S.cylinder([0,0,0],.48,1.3,'phys');S.arrow([0,.8,0],[1.2,.8,0],'accent',2);S.text([0,1.2,0],'P = W/t','ink',11,'center',true);break;
case 19:case 20:case 21:case 22:case 23:S.ball([-1.2,.2,0],.27,'phys');S.ball([1.2,.2,0],.27,'gold');S.arrow([-0.8,.2,0],[0,.2,0],'accent',2);S.arrow([.8,.2,0],[1.8,.2,0],'warn',2);S.line([0,-.5,0],[0,1,0],'muted',1);break;
case 24:S.ring([0,0,0],1.2,'yz','accent',3,false,64);S.ball([Math.sin(q)*1.2,Math.cos(q)*1.2,0],.2,'gold');S.arrow([0,0,0],[0,-.9,0],'warn',2);break;
default:S.box([-.8,0,0],[.7,.7,.7],'phys');S.ball([.8,.3,0],.28,'gold');S.arrow([-.2,.2,0],[.4,.2,0],'accent',2);S.text([0,1,0],'K + U','ink',12,'center',true);
}
S.hud(.5,.9,'K='+(.5*m*v*v).toFixed(1)+' J   U='+(m*9.8*h).toFixed(1)+' J','accent',11,'center',true);
S.hud(.5,.96,'E='+energy.toFixed(1)+' J','phys',11,'center',true);
}};
});
})();