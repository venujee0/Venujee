/* Accurate interactive 3D models for Class XI Mathematics. */
(function(){
'use strict';
var D3=window.VENU_D3;
if(!D3)throw new Error('VENU_D3 renderer is unavailable');
function ease(x){x=Math.max(0,Math.min(1,x));return x*x*(3-2*x);}
D3.spacecoordinates={
 en:'3D coordinate space, planes and point projections',
 hi:'त्रिविमीय निर्देशांक, तल और बिंदु के प्रक्षेप',
 h:0.78,
 view:{yaw:-0.55,pitch:0.38,zoom:1.12},
 frame:function(S,t,P,l){
  var a=2.2,b=1.55,c=1.25;
  var px=1.35,py=0.9,pz=1.45;
  S.path([[-2.5,0,0],[2.5,0,0]],'accent',2.4,false,false);
  S.path([[0,-2.2,0],[0,2.2,0]],'teal',2.4,false,false);
  S.path([[0,0,-1.9],[0,0,2.1]],'gold',2.4,false,false);
  S.arrow([-2.5,0,0],[2.5,0,0],'accent',2);
  S.arrow([0,-2.2,0],[0,2.2,0],'teal',2);
  S.arrow([0,0,-1.9],[0,0,2.1],'gold',2);
  S.text([2.65,0,0],'X','accent',15,'center',true);
  S.text([0,2.35,0],'Y','teal',15,'center',true);
  S.text([0,0,2.28],'Z','gold',15,'center',true);
  S.text([0,0,0],'O','ink',13,'left',true);
  /* Coordinate planes are translucent parallelograms. */
  S.path([[-2,-2,0],[2,-2,0],[2,2,0],[-2,2,0]],'muted',1.1,true,true);
  S.path([[0,-2,-1.7],[0,2,-1.7],[0,2,1.7],[0,-2,1.7]],'muted',1.1,true,true);
  S.path([[-2,0,-1.7],[2,0,-1.7],[2,0,1.7],[-2,0,1.7]],'muted',1.1,true,true);
  /* Point P and its perpendicular projections onto coordinate planes. */
  S.path([[0,0,0],[px,py,pz]],'gold',2.8,false,false);
  S.ball([px,py,pz],0.14,'gold');
  S.text([px+0.18,py+0.12,pz+0.12],'P(x,y,z)','ink',13,'left',true);
  S.path([[px,py,pz],[px,py,0]],'accent',1.8,false,false);
  S.path([[px,py,0],[px,0,0]],'teal',1.5,false,false);
  S.path([[px,py,0],[0,py,0]],'teal',1.5,false,false);
  S.path([[px,py,pz],[0,py,pz]],'muted',1.4,false,false);
  S.path([[px,py,pz],[px,0,pz]],'muted',1.4,false,false);
  S.ball([px,py,0],0.08,'teal');
  S.ball([0,py,pz],0.08,'muted');
  S.ball([px,0,pz],0.08,'muted');
  S.text([px+0.08,py+0.1,0],'(x,y,0)','teal',10,'left',true);
  S.text([0,py+0.15,pz],'(0,y,z)','ink',10,'left',true);
  S.hud(0.5,0.92,l==='hi'?'घुमाएँ • ज़ूम करें • प्रक्षेप देखें':'Rotate • zoom • inspect projections','accent',13,'center',true);
 }
};
D3.conicsections={
 en:'Double cone and plane sections',
 hi:'द्विशंकु और तल द्वारा बने परिच्छेद',
 h:0.72,
 view:{yaw:-0.38,pitch:0.42,zoom:1.08},
 frame:function(S,t,P,l){
  var zs=[-1.8,-1.35,-0.9,-0.45,0.45,0.9,1.35,1.8];
  zs.forEach(function(z){
   var r=Math.abs(z)*0.62;
   S.ring([0,0,z],r,'xy',z>0?'accent':'teal',1.5);
  });
  for(var k=0;k<12;k++){
   var ang=k*Math.PI/6, x=Math.cos(ang),y=Math.sin(ang);
   S.path([[0,0,0],[x*1.12,y*1.12,1.8]],'muted',1.2,false,false);
   S.path([[0,0,0],[x*1.12,y*1.12,-1.8]],'muted',1.2,false,false);
  }
  /* A horizontal plane cuts the cone in a true circle. */
  S.path([[-0.8,-0.8,0.65],[0.8,-0.8,0.65],[0.8,0.8,0.65],[-0.8,0.8,0.65]],'gold',1.2,true,true);
  S.ring([0,0,0.65],0.403,'xy','gold',2.8);
  S.text([0,0,2.05],'Double cone','ink',13,'center',true);
  S.hud(0.5,0.92,l==='hi'?'क्षैतिज तल से वृत्तीय परिच्छेद बनता है':'Horizontal plane gives a circle section','accent',12,'center',true);
 }
};
})();