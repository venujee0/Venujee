/* 3D bridge between unit-circle rotation and sine/cosine waves. */
(function(){
'use strict';
var D3=window.VENU_D3;
if(!D3)throw new Error('VENU_D3 renderer is unavailable');
D3.trigCircleWave={
 en:'Unit circle rotation generates sine and cosine waves',
 hi:'एकक वृत्त का घूर्णन ज्या और कोज्या तरंगें बनाता है',
 h:0.82,
 view:{yaw:-0.55,pitch:0.48,zoom:1.05},
 params:[{k:'angle',en:'Angle θ',hi:'कोण θ',min:0,max:360,step:5,val:45,unit:'°'}],
 frame:function(S,t,P,l){
  var angle=P&&P.angle!==undefined?P.angle:360*((t%1+1)%1),phase=2*Math.PI*angle/360,cx=-2.0,r=1.0;
  S.ring([cx,0,0],r,'xy','accent',2.6);
  S.arrow([cx-1.55,0,0],[cx+1.55,0,0],'muted',1.2);
  S.arrow([cx,-1.55,0],[cx,1.55,0],'muted',1.2);
  S.arrow([cx,0,-0.35],[cx,0,0.6],'gold',1.1);
  var px=cx+r*Math.cos(phase),py=r*Math.sin(phase),point=[px,py,0];
  S.path([[cx,0,0],point],'gold',3,false,false);
  S.path([point,[px,0,0]],'chem',2,false,false);
  S.ball(point,0.09,'gold');
  S.ball([px,0,0],0.065,'chem');
  S.text([cx-0.05,1.55,0],'sin θ = y','chem',11,'center',true);
  S.text([cx+1.55,-0.08,0],'cos θ = x − x₀','accent',11,'left',true);
  var sine=[],cosine=[];
  for(var i=0;i<=120;i++){
   var a=4*Math.PI*i/120,x=0.45*a;
   sine.push([x,0,r*Math.sin(a)]);
   cosine.push([x,1.25,r*Math.cos(a)]);
  }
  S.path(sine,'chem',2.7,false,false);
  S.path(cosine,'accent',2.7,false,false);
  var wx=0.45*phase,sp=[wx,0,r*Math.sin(phase)],cp=[wx,1.25,r*Math.cos(phase)];
  S.ball(sp,0.085,'chem');S.ball(cp,0.085,'accent');
  S.path([point,sp],'gold',1.6,false,false);
  S.text([4.9,0,1.45],'sin θ','chem',12,'left',true);
  S.text([4.9,1.25,1.45],'cos θ','accent',12,'left',true);
  S.hud(0.5,0.92,l==='hi'?'वृत्त पर बिंदु का y-निर्देशांक sinθ और x-निर्देशांक cosθ देता है':'The rotating point gives y=sinθ and x=cosθ; the traces form the waves','accent',11,'center',true);
 }
};
})();

/* Topic-matched 3D companions for the six-function atlas, equation roots and extrema. */
(function(){
'use strict';
var D3=window.VENU_D3;
if(!D3)throw new Error('VENU_D3 renderer is unavailable');
D3.trigSixFunctions3D={
 en:'Six trigonometric functions on separate, labelled 3D graph planes',
 hi:'अलग-अलग नामांकित 3D तलों पर छह त्रिकोणमितीय फलन',
 h:0.95,view:{yaw:-0.62,pitch:0.42,zoom:1.05},params:[{k:'phase',en:'Probe angle x',hi:'जाँच कोण x',min:0,max:360,step:5,val:45,unit:'°'}],
 frame:function(S,t,P,l){
  var specs=[
   {n:'sin x',f:Math.sin,z:-1.55,c:'accent'},
   {n:'cos x',f:Math.cos,z:-.95,c:'chem'},
   {n:'tan x',f:Math.tan,z:-.35,c:'gold'},
   {n:'cot x',f:function(x){return 1/Math.tan(x)},z:.25,c:'math'},
   {n:'sec x',f:function(x){return 1/Math.cos(x)},z:.85,c:'phys'},
   {n:'cosec x',f:function(x){return 1/Math.sin(x)},z:1.45,c:'bad'}
  ];
  S.line([-2.55,0,0],[2.55,0,0],'ink',1.6);
  S.line([-2.55,0,-1.8],[-2.55,0,1.8],'muted',1.1);
  specs.forEach(function(q){
   var pts=[],open=[];
   for(var i=0;i<=180;i++){
    var x=2*Math.PI*i/180,y=q.f(x);
    if(!isFinite(y)||Math.abs(y)>1.55){if(open.length>1)S.path(open,q.c,2.4,false,false);open=[];continue;}
    open.push([-2.4+x/(2*Math.PI)*4.8,y,q.z]);
   }
   if(open.length>1)S.path(open,q.c,2.4,false,false);
   S.line([-2.4,0,q.z],[2.4,0,q.z],'muted',.7);
   S.text([-2.35,1.72,q.z],q.n,q.c,10,'left',true);
  });
  var phase=(P&&P.phase!==undefined?P.phase:45)*Math.PI/180,probeX=-2.4+phase/(2*Math.PI)*4.8;specs.forEach(function(q){var probeY=q.f(phase);if(isFinite(probeY)&&Math.abs(probeY)<=1.55)S.ball([probeX,probeY,q.z],.075,q.c);});
  S.hud(.5,.94,l==='hi'?'हर तल पर अलग फलन है; स्लाइडर कोण बदलने पर उसी x पर बिंदु दिखता है।':'Each plane is one function; move the angle slider to compare all six values at the same x.','accent',10,'center',true);
 }
};
D3.trigEquationSolutions3D={
 en:'Solve sin x = 1/2 on the sine curve',
 hi:'साइन वक्र पर sin x = 1/2 के हल',
 h:.9,view:{yaw:-.55,pitch:.38,zoom:1.08},
 params:[{k:'level',en:'Target value',hi:'लक्षित मान',min:-1,max:1,step:.1,val:.5,unit:''}],
 frame:function(S,t,P,l){
  var level=P&&P.level!==undefined?P.level:.5,curve=[],a0=Math.asin(level),r1=(a0+2*Math.PI)%(2*Math.PI),r2=(Math.PI-a0+2*Math.PI)%(2*Math.PI),roots=[r1];if(Math.abs(r1-r2)>1e-6)roots.push(r2);
  S.line([-2.5,0,0],[2.5,0,0],'ink',1.5);S.line([0,-1.35,0],[0,1.35,0],'muted',1.2);
  for(var i=0;i<=240;i++){var x=2*Math.PI*i/240;curve.push([-2.4+x/(2*Math.PI)*4.8,Math.sin(x),0]);}
  S.path(curve,'accent',2.8,false,false);
  S.line([-2.4,level,.08],[2.4,level,.08],'gold',1.8,true);
  roots.forEach(function(x){if(x>=0&&x<2*Math.PI){var p=[-2.4+x/(2*Math.PI)*4.8,level,.12];S.ball(p,.085,'bad');S.text([p[0],p[1]+.18,.12],(x/Math.PI).toFixed(3)+'π','ink',9,'center',true);}});
  S.text([-2.35,1.2,0],'y = sin x','accent',11,'left',true);
  S.hud(.5,.94,l==='hi'?'क्षैतिज रेखा और साइन वक्र के प्रतिच्छेद ही हल हैं।':'The intersections of the horizontal level and sine curve are the solutions.','accent',10,'center',true);
 }
};
D3.trigExtrema3D={
 en:'Maximum and minimum of a sin x + b cos x',
 hi:'a sin x + b cos x का अधिकतम और न्यूनतम',
 h:.9,view:{yaw:-.55,pitch:.38,zoom:1.08},
 params:[{k:'a',en:'Coefficient a',hi:'गुणांक a',min:-5,max:5,step:.5,val:3,unit:''},{k:'b',en:'Coefficient b',hi:'गुणांक b',min:-5,max:5,step:.5,val:4,unit:''}],
 frame:function(S,t,P,l){
  var a=P&&P.a!==undefined?P.a:3,b=P&&P.b!==undefined?P.b:4,R=Math.sqrt(a*a+b*b),pts=[];
  S.line([-2.5,0,0],[2.5,0,0],'ink',1.5);S.line([0,-1.7,0],[0,1.7,0],'muted',1.1);
  for(var i=0;i<=240;i++){var x=2*Math.PI*i/240,y=(a*Math.sin(x)+b*Math.cos(x))/(R||1);pts.push([-2.4+x/(2*Math.PI)*4.8,y,0]);}
  S.path(pts,'accent',2.8,false,false);
  S.line([-2.4,1,0],[2.4,1,0],'gold',1.1,true);S.line([-2.4,-1,0],[2.4,-1,0],'gold',1.1,true);
  S.text([-2.3,1.3,0],'max = +1 × R','gold',10,'left',true);S.text([-2.3,-1.3,0],'min = −1 × R','gold',10,'left',true);
  S.hud(.5,.94,'R = √(a² + b²) = '+R.toFixed(2),'accent',11,'center',true);
 }
};

})();
