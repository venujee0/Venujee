/* Topic-matched interactive 3D conic sections for Class XI Mathematics.
   The cone is z²=x²+y². Each scene shows the plane and its actual intersection curve. */
(function(){
'use strict';
var D3=window.VENU_D3;
if(!D3)throw new Error('VENU_D3 renderer is unavailable');
function cone(S){
 var zs=[-1.8,-1.4,-1.0,-0.6,-0.25,0.25,0.6,1.0,1.4,1.8];
 zs.forEach(function(z){S.ring([0,0,z],Math.abs(z),'xy',z>0?'accent':'chem',1.25);});
 for(var k=0;k<16;k++){
  var a=k*Math.PI/8,x=Math.cos(a),y=Math.sin(a);
  S.path([[0,0,0],[1.8*x,1.8*y,1.8]],'muted',1.0,false,false);
  S.path([[0,0,0],[1.8*x,1.8*y,-1.8]],'muted',1.0,false,false);
 }
}
function axes(S){
 S.arrow([-2.1,0,0],[2.1,0,0],'accent',1.6);
 S.arrow([0,-2.1,0],[0,2.1,0],'chem',1.6);
 S.arrow([0,0,-1.9],[0,0,2.0],'gold',1.6);
 S.text([2.2,0,0],'X','accent',11,'left',true);
 S.text([0,2.2,0],'Y','chem',11,'left',true);
 S.text([0,0,2.1],'Z','gold',11,'left',true);
}
function base(en,hi,frame,view){
 return {en:en,hi:hi,h:0.82,view:view||{yaw:-0.5,pitch:0.42,zoom:1.02},frame:frame};
}
D3.conicCircle=base('Horizontal plane: circle section','क्षैतिज तल: वृत्तीय परिच्छेद',function(S,t,P,l){
 cone(S);axes(S);
 var z=0.82,r=z;
 S.poly([[-1.35,-1.35,z],[1.35,-1.35,z],[1.35,1.35,z],[-1.35,1.35,z]],'gold',0.12,'gold');
 S.ring([0,0,z],r,'xy','gold',3);
 S.text([0,0,z+0.18],'z = 0.82','gold',12,'center',true);
 S.hud(0.5,0.92,l==='hi'?'अक्ष के लंबवत काटने पर वृत्त बनता है':'A plane perpendicular to the axis gives a circle','accent',12,'center',true);
});
D3.conicEllipse=base('Oblique plane: ellipse section','तिरछा तल: दीर्घवृत्तीय परिच्छेद',function(S,t,P,l){
 cone(S);axes(S);
 var pts1=[],pts2=[];
 for(var i=0;i<=80;i++){
  var x=-0.66+2.0*i/80;
  var q=0.81+0.63*x-0.8775*x*x;
  if(q>=0){var y=Math.sqrt(q),z=0.9+0.35*x;pts1.push([x,y,z]);pts2.push([x,-y,z]);}
 }
 if(pts1.length>1){S.path(pts1,'gold',3,false,false);S.path(pts2,'gold',3,false,false);}
 S.poly([[-0.8,-1.45,0.62],[1.45,-1.45,1.4075],[1.45,1.45,1.4075],[-0.8,1.45,0.62]],'gold',0.12,'gold');
 S.hud(0.5,0.92,l==='hi'?'तिरछा तल एक बंद दीर्घवृत्त बनाता है':'An oblique plane cuts one nappe in a closed ellipse','accent',12,'center',true);
});
D3.conicParabola=base('Plane parallel to a generator: parabola','जनित्र के समानांतर तल: परवलय',function(S,t,P,l){
 cone(S);axes(S);
 var pts=[];
 for(var i=0;i<=100;i++){
  var y=-1.2+2.4*i/100,x=(y*y-0.64)/1.6,z=0.8+x;
  pts.push([x,y,z]);
 }
 S.path(pts,'gold',3,false,false);
 S.poly([[-0.45,-1.4,0.35],[0.75,-1.4,1.55],[0.75,1.4,1.55],[-0.45,1.4,0.35]],'gold',0.12,'gold');
 S.ball([-0.4,0,0.4],0.09,'gold');
 S.text([-0.52,0,0.58],'V','gold',12,'left',true);
 S.hud(0.5,0.92,l==='hi'?'जनित्र के समानांतर काटने पर परवलय बनता है':'A plane parallel to a cone generator gives a parabola','accent',12,'center',true);
});
D3.conicHyperbola=base('Vertical plane: hyperbola section','ऊर्ध्वाधर तल: अतिपरवलयीय परिच्छेद',function(S,t,P,l){
 cone(S);axes(S);
 var top=[],bottom=[];
 for(var i=0;i<=100;i++){
  var y=-1.7+3.4*i/100,z=Math.sqrt(0.55*0.55+y*y);
  top.push([0.55,y,z]);bottom.push([0.55,y,-z]);
 }
 S.path(top,'gold',3,false,false);S.path(bottom,'gold',3,false,false);
 S.poly([[0.55,-1.85,-1.9],[0.55,1.85,-1.9],[0.55,1.85,1.9],[0.55,-1.85,1.9]],'gold',0.1,'gold');
 S.hud(0.5,0.92,l==='hi'?'दोनों शंकुओं को काटने वाला तल अतिपरवलय बनाता है':'A plane cutting both nappes gives a hyperbola','accent',12,'center',true);
});

D3.conicOverview=base('Compare all four conic sections on a double cone','द्विशंकु पर चारों शंकु परिच्छेदों की तुलना',function(S,t,P,l){
 cone(S);axes(S);
 S.ring([0,0,0.78],0.78,'xy','accent',2.4);
 var parabola=[];for(var j=0;j<=70;j++){var py=-1.05+2.1*j/70,px=(py*py-0.64)/1.6,pz=0.8+px;parabola.push([px,py,pz]);}S.path(parabola,'ink',2.6,false,false);
 S.poly([[-0.4,-1.05,0.4],[0.8,-1.05,1.6],[0.8,1.05,1.6],[-0.4,1.05,0.4]],'ink',0.08,'ink');
 S.poly([[-0.66,-0.95,0.67],[1.25,-0.95,1.34],[1.25,0.95,1.34],[-0.66,0.95,0.67]],'gold',0.12,'gold');
 S.poly([[0.55,-1.4,-1.55],[0.55,1.4,-1.55],[0.55,1.4,1.55],[0.55,-1.4,1.55]],'chem',0.1,'chem');
 S.hud(0.5,0.92,l==='hi'?'तल का झुकाव बदलने से वृत्त, दीर्घवृत्त, परवलय और अतिपरवलय बनते हैं':'Changing plane orientation produces circle, ellipse, parabola and hyperbola','accent',11,'center',true);
});
})();