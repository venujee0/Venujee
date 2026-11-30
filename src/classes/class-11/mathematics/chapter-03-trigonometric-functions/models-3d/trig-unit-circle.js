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