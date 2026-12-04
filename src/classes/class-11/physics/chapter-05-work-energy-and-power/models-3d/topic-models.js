(function(){'use strict';var D3=window.VENU_D3;
var a=[
['work3_work_meaning_work','Work and its physical meaning','कार्य और उसका भौतिक अर्थ'],
['work3_work_constant_force','Work by a constant force','नियत बल द्वारा कार्य'],
['work3_work_sign_work','Positive, negative and zero work','धनात्मक, ऋणात्मक और शून्य कार्य'],
['work3_work_variable_force','Work by a variable force','परिवर्ती बल द्वारा कार्य'],
['work3_work_force_position_graph','Force–displacement graph and area','बल–विस्थापन ग्राफ और क्षेत्रफल'],
['work3_work_kinetic_energy','Kinetic energy','गतिज ऊर्जा'],
['work3_work_work_energy_theorem','Work–energy theorem','कार्य–ऊर्जा प्रमेय'],
['work3_work_potential_energy','Potential energy and reference level','स्थितिज ऊर्जा और संदर्भ स्तर'],
['work3_work_gravitational_energy','Gravitational potential energy near Earth','पृथ्वी के पास गुरुत्वीय स्थितिज ऊर्जा'],
['work3_work_spring_force',"Spring force and Hooke's law",'स्प्रिंग बल और हुक का नियम'],
['work3_work_elastic_energy','Elastic potential energy in a spring','स्प्रिंग की प्रत्यास्थ स्थितिज ऊर्जा'],
['work3_work_conservative_force','Conservative forces','संरक्षी बल'],
['work3_work_nonconservative_force','Non-conservative forces','असंरक्षी बल'],
['work3_work_mechanical_conservation','Conservation of mechanical energy','यांत्रिक ऊर्जा संरक्षण'],
['work3_work_energy_transform','Energy transformations and bar charts','ऊर्जा रूपांतरण और स्तंभ-चित्र'],
['work3_work_power','Power: rate of doing work','शक्ति: कार्य करने की दर'],
['work3_work_average_power','Average power','औसत शक्ति'],
['work3_work_instant_power','Instantaneous power and P=F·v','तात्क्षणिक शक्ति और P=F·v'],
['work3_work_spring_work','Work done by and on a spring','स्प्रिंग द्वारा और स्प्रिंग पर कार्य'],
['work3_work_collisions','Collisions: momentum and energy','टक्कर: संवेग और ऊर्जा'],
['work3_work_elastic_collision','Elastic collision','प्रत्यास्थ टक्कर'],
['work3_work_inelastic_collision','Inelastic and perfectly inelastic collision','अप्रत्यास्थ और पूर्णतः अप्रत्यास्थ टक्कर'],
['work3_work_one_dimensional_collision','One-dimensional collision equations','एक-विमीय टक्कर के समीकरण'],
['work3_work_two_dimensional_collision','Two-dimensional collision','द्वि-विमीय टक्कर'],
['work3_work_vertical_loop_energy','Energy in vertical motion and loops','ऊर्ध्वाधर गति और लूप में ऊर्जा'],
['work3_work_advanced_energy','Advanced energy methods and mixed problems','उन्नत ऊर्जा विधियाँ और मिश्रित प्रश्न']
];
function draw(S,key,P,t,l){
var m=+(P.m||2),v=+(P.v||4),h=+(P.h||3),K=.5*m*v*v,U=m*9.8*h,q=t*1.6;
S.floor([[-2,-1.1,-1.5],[2,-1.1,-1.5],[2,-1.1,1.5],[-2,-1.1,1.5]],'#9bbd83',.9,'#658b58');
switch(key){
case 'work3_work_meaning_work':S.box([0,0,0],[.9,.7,.8],'phys');S.arrow([.5,.3,0],[1.5,.3,0],'good',3);break;
case 'work3_work_constant_force':S.box([0,0,0],[.8,.7,.8],'phys');S.arrow([0,.4,0],[1,.9,0],'warn',3);S.arrow([0,-.5,0],[1,-.5,0],'good',2);break;
case 'work3_work_sign_work':S.arrow([-1,0,0],[0,0,0],'good',3);S.arrow([1,0,0],[0,0,0],'warn',3);S.rod([0,-.3,0],[0,.3,0],.04,'muted');break;
case 'work3_work_variable_force':var curve=[];for(var i=0;i<=20;i++)curve.push([-1+i/10,.45*Math.sin(i/20*Math.PI*2)+.2,0]);S.axes(1.2,['x','F','']);S.path(curve,'phys',3);break;
case 'work3_work_force_position_graph':S.axes(1.3,['x','F','']);S.path([[-1,.7,0],[1,-.2,0]],'phys',3);S.box([0,.25,0],[1,.45,.05],'good');break;
case 'work3_work_kinetic_energy':S.ball([-.8,.2,0],.2,'gold');S.arrow([-.5,.2,0],[1.2,.2,0],'phys',3);S.text([0,.7,0],'K = ½mv²','ink',10,'center',true);break;
case 'work3_work_work_energy_theorem':S.box([-1,0,0],[.55,.7,.6],'phys');S.box([1,0,0],[.55,.7,.6],'good');S.arrow([-.4,.2,0],[.4,.2,0],'gold',3);S.text([0,.9,0],'Wnet = ΔK','ink',10,'center',true);break;
case 'work3_work_potential_energy':S.rod([-1,-.7,0],[1,-.7,0],.04,'muted');S.ball([.4,.65,0],.18,'gold');S.arrow([.4,.4,0],[.4,-.55,0],'warn',2);break;
case 'work3_work_gravitational_energy':S.ball([0,1,0],.2,'gold');S.ball([0,-.8,0],.45,'phys');S.arrow([0,.7,0],[0,-.25,0],'good',2);break;
case 'work3_work_spring_force':S.box([-1,0,0],[.2,.8,.7],'muted');var pts=[];for(var n=0;n<=20;n++)pts.push([-.8+n*.08,.35*Math.sin(n*Math.PI),0]);S.path(pts,'phys',3);S.box([.95,0,0],[.3,.7,.7],'gold');break;
case 'work3_work_elastic_energy':S.rod([-1,0,0],[-.7,0,0],.08,'muted');for(var z=0;z<6;z++)S.rod([-.7+z*.22,0,0],[-.48+z*.22,.25,0],.035,'phys');S.box([.75,0,0],[.25,.7,.7],'gold');break;
case 'work3_work_conservative_force':S.path([[-1,0,0],[0,.8,0],[1,0,0],[0,-.8,0],[-1,0,0]],'good',3);S.ball([0,0,0],.12,'gold');break;
case 'work3_work_nonconservative_force':S.rod([-1,0,0],[1,0,0],.05,'warn');for(var a=0;a<5;a++)S.arrow([-.8+a*.4,.45,0],[-.8+a*.4,.1,0],'warn',1.5);break;
case 'work3_work_mechanical_conservation':S.box([-.55,.35,0],[.55,.5,.55],'phys');S.box([.55,-.35,0],[.55,.5,.55],'good');S.text([0,.95,0],'K + U = constant','ink',9,'center',true);break;
case 'work3_work_energy_transform':S.ball([-1,0,0],.25,'gold');S.arrow([-.7,0,0],[0,0,0],'phys',3);S.box([.5,0,0],[.7,.6,.6],'good');S.arrow([0,.5,0],[.5,.5,0],'warn',2);break;
case 'work3_work_power':S.box([0,0,0],[.8,.6,.8],'phys');S.arrow([0,.4,0],[1,.4,0],'good',3);S.text([0,.9,0],'P = dW/dt','ink',10,'center',true);break;
case 'work3_work_average_power':S.box([-1,0,0],[.5,.8,.6],'phys');S.box([1,0,0],[.5,.8,.6],'good');S.rod([-.5,0,0],[.5,0,0],.08,'gold');S.text([0,.9,0],'W / Δt','ink',10,'center',true);break;
case 'work3_work_instant_power':S.axes(1.2,['t','W','']);S.path([[-1,-.4,0],[1,.8,0]],'phys',3);S.ball([0,.2,0],.1,'gold');break;
case 'work3_work_spring_work':S.box([-1,0,0],[.2,.7,.6],'muted');for(var b=0;b<7;b++)S.rod([-.8+b*.2,0,0],[-.6+b*.2,.25,0],.03,'phys');S.box([.8,0,0],[.25,.7,.6],'gold');S.arrow([1.2,0,0],[.6,0,0],'warn',2);break;
case 'work3_work_collisions':S.ball([-1,0,0],.2,'phys');S.ball([1,0,0],.2,'warn');S.arrow([-.7,0,0],[0,0,0],'good',2);S.arrow([.7,0,0],[0,0,0],'good',2);break;
case 'work3_work_elastic_collision':S.ball([-1,0,0],.22,'phys');S.ball([1,0,0],.22,'warn');S.arrow([-1.2,.4,0],[-.3,.4,0],'phys',2);S.arrow([1.2,.4,0],[.3,.4,0],'warn',2);break;
case 'work3_work_inelastic_collision':S.ball([-.2,0,0],.24,'phys');S.ball([.2,0,0],.24,'warn');S.box([0,-.35,0],[.45,.12,.5],'gold');S.arrow([-1,.5,0],[0,.5,0],'good',2);break;
case 'work3_work_one_dimensional_collision':S.rod([-1,0,0],[1,0,0],.025,'muted');S.ball([-.65,0,0],.18,'phys');S.ball([.65,0,0],.18,'warn');S.arrow([-.5,.4,0],[.4,.4,0],'good',2);break;
case 'work3_work_two_dimensional_collision':S.ball([0,0,0],.22,'gold');S.arrow([-1,0,0],[0,0,0],'phys',2);S.arrow([0,0,0],[.7,.7,0],'good',3);S.arrow([0,0,0],[.8,-.5,0],'warn',2);break;
case 'work3_work_vertical_loop_energy':S.ring([0,0,0],.85,'xy','phys',4);S.ball([0,.85,0],.14,'gold');S.arrow([0,.65,0],[0,.2,0],'good',2);break;
case 'work3_work_advanced_energy':S.axes(1.2,['x','E','']);S.path([[-1,-.4,0],[-.5,.5,0],[0,-.1,0],[.5,.8,0],[1,.1,0]],'phys',3);S.ball([0,-.1,0],.1,'gold');break;
}
S.hud(.5,.93,l==='hi'?'कार्य और ऊर्जा का विषय-विशिष्ट मॉडल':'Topic-specific work-energy model','accent',10,'center',true);
}
a.forEach(function(it){D3[it[0]]={en:it[1],hi:it[2],h:1.2,duration:10,view:{yaw:-.4,pitch:.12,zoom:1},params:[{k:'m',en:'Mass (kg)',hi:'द्रव्यमान (kg)',min:1,max:10,val:2,step:.5},{k:'v',en:'Speed (m/s)',hi:'चाल (m/s)',min:0,max:12,val:4,step:.5},{k:'h',en:'Height (m)',hi:'ऊँचाई (m)',min:0,max:8,val:3,step:.5}],frame:function(S,t,P,l){draw(S,it[0],P,t,l);}};});
})();