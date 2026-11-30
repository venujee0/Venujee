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
D3.spacevector={en:'Direction vector and direction cosines',hi:'दिशा सदिश और दिक्-कोसाइन',h:0.7,view:{yaw:-0.5,pitch:0.42,zoom:1.05},frame:function(S,t,P,l){
 S.arrow([-2,0,0],[2,0,0],'accent',1.8);S.arrow([0,-2,0],[0,2,0],'teal',1.8);S.arrow([0,0,-1.7],[0,0,1.8],'gold',1.8);
 var A=[1.5,1.1,1.25];S.arrow([0,0,0],A,'gold',2.8);S.ball(A,0.13,'gold');S.text([1.7,1.2,1.35],'v=(a,b,c)','ink',12,'left',true);
 S.path([[1.5,1.1,1.25],[1.5,1.1,0],[1.5,0,0],[0,0,0]],'muted',1.4,false,false);
 S.text([1.6,0.9,0],'a','accent',11,'left',true);S.text([0.8,1.2,0],'b','teal',11,'left',true);S.text([1.55,1.1,0.7],'c','gold',11,'left',true);
 S.hud(0.5,0.92,l==='hi'?'दिशा अनुपात और दिशा कोण':'Direction ratios and direction angles','accent',12,'center',true);
}};
D3.section3d={en:'Section formula on a 3D segment',hi:'त्रिविमीय रेखाखंड पर विभाजन सूत्र',h:0.68,view:{yaw:-0.5,pitch:0.38,zoom:1.05},frame:function(S,t,P,l){
 var A=[-1.8,-1.1,-0.8],B=[1.8,1.2,1.4],Q=[0.6,0.4,0.48];
 S.arrow(A,B,'accent',2.2);S.ball(A,0.13,'teal');S.ball(B,0.13,'teal');S.ball(Q,0.15,'gold');
 S.text([-2,-1.25,-0.8],'A','ink',13,'center',true);S.text([2,1.3,1.5],'B','ink',13,'center',true);S.text([0.8,0.55,0.55],'P','gold',14,'left',true);
 S.path([A,Q],'gold',2,false,false);S.path([Q,B],'gold',2,false,false);
 S.hud(0.5,0.92,l==='hi'?'A–P और P–B के अनुपात को देखें':'Compare AP and PB in space','accent',12,'center',true);
}};
D3.skewlines={en:'Skew lines and their common perpendicular',hi:'विषम रेखाएँ और उनका उभयनिष्ठ लंब',h:0.72,view:{yaw:-0.48,pitch:0.38,zoom:1.1},frame:function(S,t,P,l){
 var A=[-1.8,-1,0],B=[1.8,-1,0],C=[-0.7,1.2,-1.2],D=[-0.7,1.2,1.4];
 S.arrow(A,B,'accent',2.5);S.arrow(C,D,'teal',2.5);
 S.path([[0.4,-1,0],[-0.7,1.2,0]],'gold',2.5,false,false);
 S.ball([0.4,-1,0],0.12,'gold');S.ball([-0.7,1.2,0],0.12,'gold');
 S.text([1.85,-1,0],'l₁','accent',13,'left',true);S.text([-0.65,1.25,1.5],'l₂','teal',13,'left',true);
 S.hud(0.5,0.92,l==='hi'?'समानांतर नहीं, प्रतिच्छेद भी नहीं':'Not parallel and do not intersect','accent',12,'center',true);
}};
D3.plane3d={en:'Plane with a normal vector',hi:'अभिलंब सदिश सहित तल',h:0.72,view:{yaw:-0.5,pitch:0.4,zoom:1.08},frame:function(S,t,P,l){
 S.path([[-1.6,-1.2,0],[1.6,-1.2,0],[1.6,1.2,0],[-1.6,1.2,0]],'teal',1.8,true,true);
 S.arrow([0,0,0],[0.9,1.1,1.6],'gold',2.8);S.ball([0,0,0],0.1,'ink');S.text([1,1.2,1.7],'n=(a,b,c)','gold',12,'left',true);
 S.ball([1.1,0.6,1.2],0.13,'accent');S.path([[1.1,0.6,1.2],[1.1,0.6,0]],'muted',1.5,false,false);
 S.hud(0.5,0.92,l==='hi'?'तल और उसका अभिलंब सदिश':'Plane and its normal vector','accent',12,'center',true);
}};
})();