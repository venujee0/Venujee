/* Class XI Physics: topic-specific 4D time-animation layer.
   Runs after topic-visual-factory.js and enhances only its generated topic models.
   Chapter 1 models and Chapter 2's first motiontrack + advanced graph3d scenes are untouched. */
(function(){
'use strict';
var D3=window.VENU_D3||{};
function family(title){
 var t=String(title||'').toLowerCase();
 if(/wave|sound|doppler|beat|standing|interference|organ pipe|sonometer|ultrasonic/.test(t))return 'wave';
 if(/free fall|freefall|vertical throw/.test(t))return 'fall';
 if(/projectile|vector|relative velocity|rain|boat|river crossing|dot product|cross product/.test(t))return 'vector';
 if(/oscillat|shm|pendulum|spring|resonance|damped|torsional/.test(t))return 'oscillation';
 if(/gravitation|orbit|satellite|kepler|escape velocity/.test(t))return 'orbit';
 if(/fluid|bernoulli|venturi|viscosity|stokes|poiseuille|capillary|buoyan|surface tension|streamline/.test(t))return 'fluid';
 if(/kinetic theory|molecule|gas|mean free path|equipartition|rms speed/.test(t))return 'gas';
 if(/thermo|heat engine|carnot|piston|isothermal|adiabatic|calorimetry|temperature|thermal|conduction|convection|radiation|cooling|expansion/.test(t))return 'thermal';
 if(/rotation|torque|angular|moment of inertia|rolling|rigid body|gyroscope/.test(t))return 'rotation';
 if(/collision|recoil|explosion|impulse/.test(t))return 'collision';
 if(/stress|strain|young|elastic|wire|shear|bulk modulus|poisson/.test(t))return 'deformation';
 if(/friction|pulley|force|newton|momentum|tension|normal reaction|banked road|circular/.test(t))return 'dynamics';
 if(/work|energy|power|potential|kinetic/.test(t))return 'energy';
 return 'motion';
}
function draw4D(S,kind,t,l,title){
 var p=t*1.25, x,pts=[],i;
 if(kind==='vector'){
  var va=.65*Math.sin(p*.7),vb=.55*Math.cos(p*.55);
  S.arrow([0,0,0],[1.05*Math.cos(va),1.05*Math.sin(va),.2*Math.sin(p)],'accent',2.5);
  S.arrow([0,0,0],[.75*Math.cos(vb),.75*Math.sin(vb),.35],'warn',2.2);
  S.arrow([1.05*Math.cos(va),1.05*Math.sin(va),.2*Math.sin(p)],[1.05*Math.cos(va)+.75*Math.cos(vb),1.05*Math.sin(va)+.75*Math.sin(vb),.35+.2*Math.sin(p)],'good',2);
  var vp=[];for(i=0;i<=32;i++){var q=i/32*2.8;vp.push([-1.35+q,.72*Math.sin(q*1.05),.12*Math.sin(q+p)]);}S.path(vp,'muted',1.2,true,false);
 }else if(kind==='fall'){
  var fy=1.1-.5*.18*Math.min(t,3.2)*Math.min(t,3.2);
  if(fy<-.9)fy=1.1;
  S.line([0,1.35,0],[0,-1.15,0],'muted',1.2,true);
  S.ball([0,fy,0],.16,'gold');
  S.arrow([.45,fy+.35,0],[.45,fy-.35,0],'warn',2);
 }else if(kind==='wave'){
  for(i=0;i<=48;i++){x=-1.7+i*(3.4/48);pts.push([x,.34*Math.sin(x*3.1-p),.28*Math.cos(x*1.7-p*.55)]);}
  S.path(pts,'accent',3,false,false);
  S.line([-1.8,0,0],[1.8,0,0],'muted',1.2,true);
  S.ball([.34*Math.sin(p),.34*Math.sin(-p),0],.075,'gold');
 }else if(kind==='oscillation'){
  var bx=.62*Math.sin(p),by=-.42+.16*Math.cos(p);
  S.line([0,1.15,0],[0,.72,0],'muted',2);
  for(i=0;i<6;i++){var yy=.72-i*.18;S.line([-.19,yy,0],[.19,yy-.09,0],'phys',2);}
  S.line([0,-.25,0],[bx,by+.28,0],'accent',2);
  S.box([bx,by,0],[.42,.34,.42],'gold');
  S.path([[-.85,-.72,0],[.85,-.72,0]],'muted',1.2,false,false);
 }else if(kind==='orbit'){
  for(i=0;i<=64;i++){var a=i/64*Math.PI*2;pts.push([1.25*Math.cos(a),.08*Math.sin(a),.78*Math.sin(a)]);}
  S.path(pts,'accent',2,false,true);
  S.ball([0,0,0],.34,'phys');
  S.ball([1.25*Math.cos(p*.55),.08*Math.sin(p*.55),.78*Math.sin(p*.55)],.13,'gold');
  S.arrow([1.25*Math.cos(p*.55),.08*Math.sin(p*.55),.78*Math.sin(p*.55)],[0,0,0],'warn',1.5);
 }else if(kind==='fluid'){
  S.box([0,0,0],[3.35,.72,.72],'muted');
  for(i=0;i<6;i++){
   x=-1.42+((i*.53+p*.42)%2.84);
   S.ball([x,.13*Math.sin(p+i),.12*Math.cos(i*1.7)],.075,i%2?'accent':'gold');
  }
  S.arrow([-1.25,.58,0],[1.25,.58,0],'accent',2);
 }else if(kind==='gas'){
  S.glassBox([0,0,0],[2.8,1.65,1.25]);
  for(i=0;i<8;i++){
   var gx=-.95+((i*.61+p*(.18+(i%3)*.045))%1.9);
   var gy=-.48+((i*.37+p*(.11+(i%2)*.06))% .96);
   var gz=-.38+((i*.29+p*.13)% .76);
   S.ball([gx,gy,gz],.075,i%3===0?'warn':(i%3===1?'gold':'accent'));
   S.arrow([gx,gy,gz],[gx+.16*Math.sin(p+i),gy+.13*Math.cos(p*1.1+i),gz+.12*Math.sin(p*.8+i)],'phys',1.1);
  }
 }else if(kind==='thermal'){
  S.box([0,-.05,0],[1.45,1.35,1.05],'muted');
  var py=.28+.16*Math.sin(p*.7);
  S.box([0,py,0],[1.34,.12,.96],'gold');
  for(i=0;i<5;i++){
   var hx=-.48+i*.24,hy=-.38+.1*Math.sin(p*1.8+i);
   S.ball([hx,hy,.1*Math.sin(i+p)],.055,'warn');
   S.arrow([hx,hy+.08,0],[hx,hy+.25,0],'accent',1);
  }
  S.hud(.5,.86,l==='hi'?'ऊष्मा मिलने पर कणों की गति बढ़ती है':'Particles gain motion as heat is supplied','warn',9,'center',true);
 }else if(kind==='rotation'){
  S.ring([0,0,0],.88,'xy','muted',2.2);
  S.ball([0,0,0],.12,'muted');
  var ra=p*.9;
  S.ball([.88*Math.cos(ra),.88*Math.sin(ra),.08*Math.sin(ra)],.12,'gold');
  S.arrow([0,0,0],[.88*Math.cos(ra),.88*Math.sin(ra),.08*Math.sin(ra)],'accent',2);
  S.arrow([0,0,0],[0,0,1.15],'warn',2);
 }else if(kind==='collision'){
  var cyc=(t%4)/4,sep=Math.abs(cyc-.5)*2;
  var c1=-1.05+2.1*cyc,c2=1.05-2.1*cyc;
  if(cyc>.5){c1=-1.05+2.1*(1-cyc);c2=1.05-2.1*(1-cyc);}
  S.ball([c1,-.08,0],.22,'phys');
  S.ball([c2,.08,0],.28,'gold');
  S.arrow([c1-.34,.48,0],[c1+.22,.48,0],'accent',2);
  S.arrow([c2+.34,-.48,0],[c2-.22,-.48,0],'warn',2);
 }else if(kind==='deformation'){
  var stretch=1.15+.2*Math.sin(p*.65);
  S.box([0,0,0],[2*stretch,.28,.38],'gold');
  S.arrow([-1.5,0,0],[-stretch,0,0],'warn',2);
  S.arrow([1.5,0,0],[stretch,0,0],'accent',2);
  S.hud(.5,.86,l==='hi'?'समय के साथ लंबाई में परिवर्तन':'Length changes with the applied load','accent',9,'center',true);
 }else if(kind==='dynamics'){
  var dx=.48*Math.sin(p*.6);
  S.path([[-1.65,-.67,0],[1.65,-.67,0]],'muted',2,false,false);
  S.box([dx,-.28,0],[.55,.45,.5],'gold');
  S.arrow([dx,.08,0],[dx+.62*Math.cos(p*.6),.08,0],'accent',2);
  S.arrow([dx,-.52,0],[dx-.5,-.52,0],'warn',2);
 }else if(kind==='energy'){
  var ex=-1.1+2.2*((t%6)/6),ey=-.35+.52*Math.abs(Math.sin(p*.5));
  S.path([[-1.5,-.72,0],[1.5,-.72,0]],'muted',2,false,false);
  S.ball([ex,ey,0],.17,'gold');
  S.arrow([ex,ey+.28,0],[ex+.25,ey+.28,0],'accent',2);
  S.hud(.5,.86,l==='hi'?'गतिज और स्थितिज ऊर्जा एक-दूसरे में बदलती हैं':'Kinetic and potential energy transform into each other','accent',9,'center',true);
 }else{
  var mx=-1.35+2.7*((t%6)/6);
  S.path([[-1.55,-.68,0],[1.55,-.68,0]],'muted',2,false,false);
  S.ball([mx,-.38+.1*Math.sin(p),0],.15,'gold');
  S.path([[-1.35,-.38,0],[mx,-.38+.1*Math.sin(p),0]],'accent',1.8,true,false);
  S.arrow([mx,.02,0],[mx+.42,.02,0],'accent',1.8);
 }
 S.hud(.5,.055,(l==='hi'?'समय t = ':'Time t = ')+t.toFixed(2)+' s  ·  4D','accent',10,'center',true);
}
var chapterPrefixes=[
 'physics_topic3d_physics_laws_of_motion_',
 'physics_topic3d_physics_work_energy_power_',
 'physics_topic3d_physics_system_particles_rotation_',
 'physics_topic3d_physics_gravitation_',
 'physics_topic3d_physics_mechanical_solids_',
 'physics_topic3d_physics_mechanical_fluids_',
 'physics_topic3d_physics_thermal_properties_',
 'physics_topic3d_physics_thermodynamics_',
 'physics_topic3d_physics_kinetic_theory_',
 'physics_topic3d_physics_oscillations_',
 'physics_topic3d_physics_waves_'
];
Object.keys(D3).forEach(function(key){
 var chapterPrefix=null;
 for(var i=0;i<chapterPrefixes.length;i++){
  if(key.indexOf(chapterPrefixes[i])===0){chapterPrefix=chapterPrefixes[i];break;}
 }
 if(!chapterPrefix)return;
 var model=D3[key];
 if(!model||typeof model.frame!=='function'||model.fourD)return;
 var original=model.frame,kind=family(model.en||key),title=model.en||key;
 model.frame=function(S,t,P,l){
  original(S,t,P,l);
  draw4D(S,kind,t,l,title);
 };
 model.fourD=true;
 model.animationDimension='time';
 model.animationChapter=chapterPrefix.replace('physics_topic3d_','').replace(/_$/,'').replace(/_/g,'-');
 model.animationDescription={en:'Topic-matched time-dependent 3D animation with a synchronized timeline',hi:'विषय के अनुसार समय-आधारित त्रि-विमीय एनिमेशन और समकालिक समयरेखा'};
});
window.VENU_PHYSICS_4D={enabled:true,scope:'Only Class XI Physics chapters 4–14 topic models',excluded:['Chapter 1 measurement models','Chapter 2 motiontrack first scene','Chapter 2 graph3d advanced scene']};
})();