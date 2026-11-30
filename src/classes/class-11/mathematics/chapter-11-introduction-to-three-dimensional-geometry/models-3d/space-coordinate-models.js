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
  S.path([[0,-2.2,0],[0,2.2,0]],'chem',2.4,false,false);
  S.path([[0,0,-1.9],[0,0,2.1]],'gold',2.4,false,false);
  S.arrow([-2.5,0,0],[2.5,0,0],'accent',2);
  S.arrow([0,-2.2,0],[0,2.2,0],'chem',2);
  S.arrow([0,0,-1.9],[0,0,2.1],'gold',2);
  S.text([2.65,0,0],'X','accent',15,'center',true);
  S.text([0,2.35,0],'Y','chem',15,'center',true);
  S.text([0,0,2.28],'Z','gold',15,'center',true);
  S.text([0,0,0],'O','ink',13,'left',true);
  /* Coordinate planes are translucent parallelograms. */
  S.poly([[-2,-2,0],[2,-2,0],[2,2,0],[-2,2,0]],'muted',0.10,'muted');
  S.poly([[0,-2,-1.7],[0,2,-1.7],[0,2,1.7],[0,-2,1.7]],'muted',0.10,'muted');
  S.poly([[-2,0,-1.7],[2,0,-1.7],[2,0,1.7],[-2,0,1.7]],'muted',0.10,'muted');
  /* Point P and its perpendicular projections onto coordinate planes. */
  S.path([[0,0,0],[px,py,pz]],'gold',2.8,false,false);
  S.ball([px,py,pz],0.14,'gold');
  S.text([px+0.18,py+0.12,pz+0.12],'P(x,y,z)','ink',13,'left',true);
  S.path([[px,py,pz],[px,py,0]],'accent',1.8,false,false);
  S.path([[px,py,0],[px,0,0]],'chem',1.5,false,false);
  S.path([[px,py,0],[0,py,0]],'chem',1.5,false,false);
  S.path([[px,py,pz],[0,py,pz]],'muted',1.4,false,false);
  S.path([[px,py,pz],[px,0,pz]],'muted',1.4,false,false);
  S.ball([px,py,0],0.08,'chem');
  S.ball([0,py,pz],0.08,'muted');
  S.ball([px,0,pz],0.08,'muted');
  S.text([px+0.08,py+0.1,0],'(x,y,0)','chem',10,'left',true);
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
   S.ring([0,0,z],r,'xy',z>0?'accent':'chem',1.5);
  });
  for(var k=0;k<12;k++){
   var ang=k*Math.PI/6, x=Math.cos(ang),y=Math.sin(ang);
   S.path([[0,0,0],[x*1.12,y*1.12,1.8]],'muted',1.2,false,false);
   S.path([[0,0,0],[x*1.12,y*1.12,-1.8]],'muted',1.2,false,false);
  }
  /* A horizontal plane cuts the cone in a true circle. */
  S.poly([[-0.8,-0.8,0.65],[0.8,-0.8,0.65],[0.8,0.8,0.65],[-0.8,0.8,0.65]],'gold',0.16,'gold');
  S.ring([0,0,0.65],0.403,'xy','gold',2.8);
  S.text([0,0,2.05],'Double cone','ink',13,'center',true);
  S.hud(0.5,0.92,l==='hi'?'क्षैतिज तल से वृत्तीय परिच्छेद बनता है':'Horizontal plane gives a circle section','accent',12,'center',true);
 }
};
D3.spacevector={en:'Direction vector and direction cosines',hi:'दिशा सदिश और दिक्-कोसाइन',h:0.7,view:{yaw:-0.5,pitch:0.42,zoom:1.05},frame:function(S,t,P,l){
 S.arrow([-2,0,0],[2,0,0],'accent',1.8);S.arrow([0,-2,0],[0,2,0],'chem',1.8);S.arrow([0,0,-1.7],[0,0,1.8],'gold',1.8);
 var A=[1.5,1.1,1.25];S.arrow([0,0,0],A,'gold',2.8);S.ball(A,0.13,'gold');S.text([1.7,1.2,1.35],'v=(a,b,c)','ink',12,'left',true);
 S.path([[1.5,1.1,1.25],[1.5,1.1,0],[1.5,0,0],[0,0,0]],'muted',1.4,false,false);
 S.text([1.6,0.9,0],'a','accent',11,'left',true);S.text([0.8,1.2,0],'b','chem',11,'left',true);S.text([1.55,1.1,0.7],'c','gold',11,'left',true);
 S.hud(0.5,0.92,l==='hi'?'दिशा अनुपात और दिशा कोण':'Direction ratios and direction angles','accent',12,'center',true);
}};
D3.section3d={en:'Section formula on a 3D segment',hi:'त्रिविमीय रेखाखंड पर विभाजन सूत्र',h:0.68,view:{yaw:-0.5,pitch:0.38,zoom:1.05},frame:function(S,t,P,l){
 var A=[-1.8,-1.1,-0.8],B=[1.8,1.2,1.4],Q=[0.6,0.4,0.48];
 S.arrow(A,B,'accent',2.2);S.ball(A,0.13,'chem');S.ball(B,0.13,'chem');S.ball(Q,0.15,'gold');
 S.text([-2,-1.25,-0.8],'A','ink',13,'center',true);S.text([2,1.3,1.5],'B','ink',13,'center',true);S.text([0.8,0.55,0.55],'P','gold',14,'left',true);
 S.path([A,Q],'gold',2,false,false);S.path([Q,B],'gold',2,false,false);
 S.hud(0.5,0.92,l==='hi'?'A–P और P–B के अनुपात को देखें':'Compare AP and PB in space','accent',12,'center',true);
}};
D3.skewlines={en:'Skew lines and their common perpendicular',hi:'विषम रेखाएँ और उनका उभयनिष्ठ लंब',h:0.72,view:{yaw:-0.48,pitch:0.38,zoom:1.1},frame:function(S,t,P,l){
 var A=[-1.8,-1,0],B=[1.8,-1,0],C=[-0.7,1.2,-1.2],D=[-0.7,1.2,1.4];
 S.arrow(A,B,'accent',2.5);S.arrow(C,D,'chem',2.5);
 S.path([[0.4,-1,0],[-0.7,1.2,0]],'gold',2.5,false,false);
 S.ball([0.4,-1,0],0.12,'gold');S.ball([-0.7,1.2,0],0.12,'gold');
 S.text([1.85,-1,0],'l₁','accent',13,'left',true);S.text([-0.65,1.25,1.5],'l₂','chem',13,'left',true);
 S.hud(0.5,0.92,l==='hi'?'समानांतर नहीं, प्रतिच्छेद भी नहीं':'Not parallel and do not intersect','accent',12,'center',true);
}};
D3.plane3d={en:'Plane with a normal vector',hi:'अभिलंब सदिश सहित तल',h:0.72,view:{yaw:-0.5,pitch:0.4,zoom:1.08},frame:function(S,t,P,l){
 S.path([[-1.6,-1.2,0],[1.6,-1.2,0],[1.6,1.2,0],[-1.6,1.2,0]],'chem',1.8,true,true);
 S.arrow([0,0,0],[0.9,1.1,1.6],'gold',2.8);S.ball([0,0,0],0.1,'ink');S.text([1,1.2,1.7],'n=(a,b,c)','gold',12,'left',true);
 S.ball([1.1,0.6,1.2],0.13,'accent');S.path([[1.1,0.6,1.2],[1.1,0.6,0]],'muted',1.5,false,false);
 S.hud(0.5,0.92,l==='hi'?'तल और उसका अभिलंब सदिश':'Plane and its normal vector','accent',12,'center',true);
}};

D3.octants3d={en:'Eight octants and coordinate signs',hi:'आठ अष्टांश और निर्देशांकों के चिह्न',h:0.72,view:{yaw:-0.58,pitch:0.42,zoom:1.08},frame:function(S,t,P,l){
 S.arrow([-2,0,0],[2,0,0],'accent',2);S.arrow([0,-2,0],[0,2,0],'chem',2);S.arrow([0,0,-1.8],[0,0,1.8],'gold',2);
 [[1,1,1],[-1,1,1],[-1,-1,1],[1,-1,1],[1,1,-1],[-1,1,-1],[-1,-1,-1],[1,-1,-1]].forEach(function(v,k){var p=[v[0]*1.2,v[1]*1.1,v[2]*1.05];S.ball(p,0.1,k%2?'chem':'accent');});
 S.text([2.15,0,0],'X','accent',12,'center',true);S.text([0,2.15,0],'Y','chem',12,'center',true);S.text([0,0,2.0],'Z','gold',12,'center',true);
 S.hud(0.5,0.92,l==='hi'?'आठों अष्टांश में x, y, z के चिह्न देखें':'Inspect x, y, z signs in all eight octants','accent',12,'center',true);
}};
D3.coordinateplanes3d={en:'XY, YZ and ZX coordinate planes',hi:'XY, YZ और ZX निर्देशांक तल',h:0.75,view:{yaw:-0.55,pitch:0.42,zoom:1.1},frame:function(S,t,P,l){
 S.poly([[-1.8,-1.8,0],[1.8,-1.8,0],[1.8,1.8,0],[-1.8,1.8,0]],'accent',0.22,'accent');
 S.poly([[0,-1.8,-1.7],[0,1.8,-1.7],[0,1.8,1.7],[0,-1.8,1.7]],'chem',0.18,'chem');
 S.poly([[-1.8,0,-1.7],[1.8,0,-1.7],[1.8,0,1.7],[-1.8,0,1.7]],'gold',0.16,'gold');
 S.text([1.5,1.5,0],'XY','accent',13,'center',true);S.text([0,1.5,1.45],'YZ','chem',13,'center',true);S.text([1.5,0,1.45],'ZX','gold',13,'center',true);
 S.hud(0.5,0.92,l==='hi'?'तीनों निर्देशांक तलों को अलग-अलग देखें':'Inspect the three coordinate planes','accent',12,'center',true);
}};
D3.distance3d={en:'Distance between two points in 3D',hi:'त्रिविमीय में दो बिंदुओं के बीच दूरी',h:0.72,view:{yaw:-0.52,pitch:0.4,zoom:1.1},frame:function(S,t,P,l){
 var A=[-1.6,-1.1,-0.8],B=[1.6,1.25,1.35];
 S.arrow(A,B,'gold',2.8);S.ball(A,0.13,'accent');S.ball(B,0.13,'chem');S.text([-1.9,-1.25,-0.85],'A','accent',13,'left',true);S.text([1.8,1.35,1.45],'B','chem',13,'left',true);
 S.path([A,[B[0],A[1],A[2]],[B[0],B[1],A[2]],B],'muted',1.8,false,false);
 S.text([0.1,-1.25,-0.8],'Δx','accent',11,'center',true);S.text([1.75,0.1,-0.7],'Δy','chem',11,'center',true);S.text([1.75,1.3,0.2],'Δz','gold',11,'left',true);
 S.hud(0.5,0.92,l==='hi'?'तीन लम्बवत घटकों से दूरी बनती है':'Distance from three perpendicular components','accent',12,'center',true);
}};
D3.centroid3d={en:'Centroid of a triangle in space',hi:'अंतरिक्ष में त्रिभुज का केन्द्रक',h:0.72,view:{yaw:-0.5,pitch:0.38,zoom:1.08},frame:function(S,t,P,l){
 var A=[-1.7,-1,-0.5],B=[1.7,-0.8,0.8],C=[0.2,1.6,1.25],G=[(A[0]+B[0]+C[0])/3,(A[1]+B[1]+C[1])/3,(A[2]+B[2]+C[2])/3];
 S.poly([A,B,C],'accent',0.12,'accent');S.ball(A,0.12,'accent');S.ball(B,0.12,'accent');S.ball(C,0.12,'accent');S.ball(G,0.15,'gold');
 S.path([A,[(B[0]+C[0])/2,(B[1]+C[1])/2,(B[2]+C[2])/2]],'chem',2,false,false);S.path([B,[(A[0]+C[0])/2,(A[1]+C[1])/2,(A[2]+C[2])/2]],'chem',2,false,false);S.path([C,[(A[0]+B[0])/2,(A[1]+B[1])/2,(A[2]+B[2])/2]],'chem',2,false,false);
 S.text([G[0]+0.15,G[1]+0.15,G[2]+0.15],'G','gold',14,'left',true);S.hud(0.5,0.92,l==='hi'?'तीन माध्यिकाएँ केन्द्रक पर मिलती हैं':'Three medians meet at the centroid','accent',12,'center',true);
}};
D3.directioncosines3d={en:'Direction cosines and the unit direction vector',hi:'दिशा कोसाइन और एकांक दिशा सदिश',h:0.72,view:{yaw:-0.52,pitch:0.42,zoom:1.08},frame:function(S,t,P,l){
 S.arrow([0,0,0],[1.65,1.25,1.35],'gold',2.8);S.path([[1.65,1.25,1.35],[1.65,0,0],[0,0,0]],'accent',1.8,false,false);S.path([[1.65,1.25,1.35],[0,1.25,0],[0,0,0]],'chem',1.8,false,false);
 S.text([1.85,1.3,1.45],'u','gold',13,'left',true);S.text([1.5,0.1,0],'cos α','accent',11,'left',true);S.text([0,1.4,0],'cos β','chem',11,'left',true);S.text([0.1,0.1,1.5],'cos γ','gold',11,'left',true);
 S.hud(0.5,0.92,l==='hi'?'l² + m² + n² = 1':'l² + m² + n² = 1','accent',12,'center',true);
}};
D3.angle3d={en:'Angle between two directions in space',hi:'अंतरिक्ष में दो दिशाओं के बीच कोण',h:0.72,view:{yaw:-0.5,pitch:0.4,zoom:1.08},frame:function(S,t,P,l){
 var O=[0,0,0],A=[1.8,0.3,1.2],B=[0.3,1.8,1.3];S.arrow(O,A,'accent',2.8);S.arrow(O,B,'chem',2.8);S.ball(O,0.12,'ink');S.ball(A,0.1,'accent');S.ball(B,0.1,'chem');
 S.text([2,0.35,1.3],'a','accent',13,'left',true);S.text([0.4,2,1.4],'b','chem',13,'left',true);S.text([0.35,0.35,0.3],'θ','gold',15,'left',true);
 S.hud(0.5,0.92,l==='hi'?'दो दिशा सदिशों का डॉट गुणनफल':'Dot product of two direction vectors','accent',12,'center',true);
}};
D3.collinear3d={en:'Collinear points on a line in space',hi:'अंतरिक्ष में एक रेखा पर संरेख बिंदु',h:0.7,view:{yaw:-0.55,pitch:0.38,zoom:1.08},frame:function(S,t,P,l){
 var A=[-1.8,-1.2,-0.9],B=[1.8,1.2,1.35],M=[0,0,0.225];S.path([A,B],'accent',3,false,false);S.ball(A,0.13,'chem');S.ball(M,0.14,'gold');S.ball(B,0.13,'chem');S.text([-2,-1.35,-0.95],'A','chem',13,'left',true);S.text([0.1,0.15,0.35],'P','gold',13,'left',true);S.text([2,1.3,1.45],'B','chem',13,'left',true);
 S.hud(0.5,0.92,l==='hi'?'तीनों बिंदु एक ही सीधी रेखा पर हैं':'All three points lie on the same straight line','accent',12,'center',true);
}};
D3.mixedspace3d={en:'Mixed 3D coordinate geometry: point, line and plane',hi:'मिश्रित त्रिविमीय निर्देशांक ज्यामिति: बिंदु, रेखा और तल',h:0.74,view:{yaw:-0.52,pitch:0.4,zoom:1.08},frame:function(S,t,P,l){
 S.poly([[-1.5,-1.2,0],[1.5,-1.2,0],[1.5,1.2,0],[-1.5,1.2,0]],'muted',0.12,'muted');
 S.arrow([-1.8,-0.8,-0.6],[1.7,1.2,1.4],'accent',2.7);S.ball([0.8,0.55,0.65],0.14,'gold');
 S.path([[-1.3,1.4,-0.8],[1.3,1.4,1.2]],'chem',2.4,false,false);
 S.text([0.95,0.65,0.8],'P','gold',13,'left',true);S.text([1.8,1.25,1.5],'line','accent',12,'left',true);S.text([0,1.55,0.1],'plane','chem',12,'left',true);
 S.hud(0.5,0.92,l==='hi'?'बिंदु, रेखा और तल की शर्तें एक साथ जाँचें':'Combine point, line and plane constraints','accent',12,'center',true);
}};
D3.lineequation3d={en:'Vector equation of a line in 3D',hi:'त्रिविमीय रेखा का सदिश समीकरण',h:0.72,view:{yaw:-0.5,pitch:0.4,zoom:1.08},frame:function(S,t,P,l){
 var A=[-1.5,-0.8,-0.6],B=[1.7,1.2,1.4],D=[1,0.62,0.62];S.arrow(A,B,'accent',2.8);S.ball(A,0.13,'gold');S.ball(B,0.13,'gold');S.arrow(A,[A[0]+D[0],A[1]+D[1],A[2]+D[2]],'chem',2.4);S.text([-1.8,-1,-0.7],'a','gold',13,'left',true);S.text([1.9,1.3,1.5],'r=a+λd','accent',13,'left',true);S.hud(0.5,0.92,l==='hi'?'स्थिर बिंदु और दिशा सदिश से रेखा बनती है':'A fixed point and direction vector define the line','accent',12,'center',true);
}};
})();