(function(){
'use strict';
var chapters=window.VENU_CHAPTERS_DATA||[],D3=window.VENU_D3=window.VENU_D3||{};
function esc(v){return String(v||'').replace(/[&<>\"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function sceneFor(cid,title){
 var t=String(title||'').toLowerCase();
 if(cid==='physics-units-dimensions'){
  if(/vernier|caliper/.test(t))return 'vernier';
  if(/screw gauge|micrometer|backlash/.test(t))return 'micrometer';
  if(/pendulum|measuring g/.test(t))return 'pendulum';
  if(/parsec|parallax/.test(t))return 'parallax';
  if(/angle|solid angle/.test(t))return 'angle';
  if(/significant figure|rounding/.test(t))return 'precision';
  if(/error|accuracy|uncertainty/.test(t))return 'error';
  if(/dimension|homogeneity/.test(t))return 'dimension';
  return 'measurement';
 }
 if(cid==='physics-motion-straight-line'){
  if(/free fall|vertical throw/.test(t))return 'freefall';
  if(/graph|slope|area/.test(t))return 'motiongraph';
  if(/relative/.test(t))return 'relative';
  if(/uniform/.test(t))return 'uniformmotion';
  return 'motion';
 }
 if(cid==='physics-motion-in-a-plane'){
  if(/projectile|horizontal projection/.test(t))return 'projectile';
  if(/circular/.test(t))return 'circular';
  if(/cross product/.test(t))return 'cross';
  if(/dot product/.test(t))return 'dot';
  if(/relative/.test(t))return 'relative';
  return 'vector';
 }
 if(cid==='physics-laws-of-motion'){
  if(/pulley|connected bod|tension/.test(t))return 'pulley';
  if(/friction|rough|repose|lubric/.test(t))return 'friction';
  if(/circular|centripetal|banked|vertical circle/.test(t))return 'circular';
  if(/action|reaction|third law/.test(t))return 'actionreaction';
  if(/momentum|impulse|recoil|collision/.test(t))return 'momentum';
  return 'forces';
 }
 if(cid==='physics-work-energy-power'){
  if(/spring|hooke/.test(t))return 'spring';
  if(/collision/.test(t))return 'collision';
  if(/power/.test(t))return 'power';
  if(/graph|variable force/.test(t))return 'workgraph';
  if(/vertical circle|loop/.test(t))return 'loop';
  return 'energy';
 }
 if(cid==='physics-system-particles-rotation'){
  if(/centre of mass|center of mass|centre of gravity/.test(t))return 'com';
  if(/moment of inertia|radius of gyration/.test(t))return 'inertia';
  if(/torque|lever/.test(t))return 'torque';
  if(/rolling/.test(t))return 'rolling';
  if(/angular momentum|conservation/.test(t))return 'angularmomentum';
  return 'rotation';
 }
 if(cid==='physics-gravitation'){
  if(/escape/.test(t))return 'escape';
  if(/potential/.test(t))return 'potential';
  if(/field/.test(t))return 'field';
  if(/altitude|depth|latitude|weight/.test(t))return 'gravityvariation';
  if(/kepler|orbit|satellite/.test(t))return 'orbit';
  return 'gravitation';
 }
 if(cid==='physics-mechanical-solids'){
  if(/stress.strain|curve|elastic limit/.test(t))return 'stresscurve';
  if(/young|wire|extension/.test(t))return 'wire';
  if(/bulk/.test(t))return 'bulk';
  if(/shear/.test(t))return 'shear';
  if(/poisson/.test(t))return 'poisson';
  return 'solid';
 }
 if(cid==='physics-mechanical-fluids'){
  if(/hydraulic|pascal|brake/.test(t))return 'hydraulic';
  if(/buoyancy|archimedes/.test(t))return 'buoyancy';
  if(/bernoulli|venturi|atomizer|lift|magnus/.test(t))return 'bernoulli';
  if(/viscosity|stokes|terminal/.test(t))return 'viscosity';
  if(/surface tension|capillary|drop|bubble/.test(t))return 'surface';
  if(/poiseuille/.test(t))return 'poiseuille';
  return 'fluidflow';
 }
 if(cid==='physics-thermal-properties'){
  if(/radiation|blackbody|wien|stefan/.test(t))return 'radiation';
  if(/conduction|conductivity/.test(t))return 'conduction';
  if(/convection/.test(t))return 'convection';
  if(/calorimetry|specific heat|latent|phase|heating curve/.test(t))return 'calorimetry';
  if(/expansion/.test(t))return 'expansion';
  if(/cooling/.test(t))return 'cooling';
  return 'thermal';
 }
 if(cid==='physics-thermodynamics'){
  if(/engine|carnot|refrigerator/.test(t))return 'heatengine';
  if(/isothermal|adiabatic|isobaric|isochoric|pv|cycle/.test(t))return 'pvprocess';
  if(/first law|internal energy/.test(t))return 'firstlaw';
  return 'thermo';
 }
 if(cid==='physics-kinetic-theory'){
  if(/mean free/.test(t))return 'meanfree';
  if(/speed|rms|maxwell/.test(t))return 'moleculespeed';
  if(/degree|equipartition|specific heat/.test(t))return 'equipartition';
  if(/pressure|collision/.test(t))return 'gaspressure';
  return 'gas';
 }
 if(cid==='physics-oscillations'){
  if(/pendulum/.test(t))return 'pendulum';
  if(/spring/.test(t))return 'spring';
  if(/damp/.test(t))return 'damping';
  if(/forced|resonance/.test(t))return 'resonance';
  if(/energy/.test(t))return 'oscenergy';
  if(/graph|phase|velocity|acceleration/.test(t))return 'shmgraph';
  return 'shm';
 }
 if(cid==='physics-waves'){
  if(/doppler/.test(t))return 'doppler';
  if(/beats/.test(t))return 'beats';
  if(/standing|node|antinode/.test(t))return 'standing';
  if(/pipe|harmonic|overtone|fundamental/.test(t))return 'pipe';
  if(/string|sonometer/.test(t))return 'stringwave';
  if(/interference|superposition/.test(t))return 'interference';
  if(/reflection/.test(t))return 'reflection';
  if(/sound/.test(t))return 'sound';
  return 'wave';
 }
 return 'general';
}
function makeFrame(kind,title,hi,seed){
 var phase=(seed%13)*.19,shift=(seed%5)*.07;
 return function(S,t,P,l){
  P=P||{};var A=+(P.A||.45),v=+(P.v||4),m=+(P.m||2),F=+(P.F||12),r=+(P.r||1),q=t+phase;
  function label(p,s,c){S.text(p,s,c||'ink',10,'center',true);}
  function ground(){S.floor([[-2,-1.05,-1.7],[2,-1.05,-1.7],[2,-1.05,1.7],[-2,-1.05,1.7]],'#77ad58',.96,'#4d8c42');S.grid(-1.035,1.8,8,'line');}
  function axis(){S.axes(1.45,['x','y','z']);}
  function wave(y,z,amp,freq,phase0,color){var pts=[];for(var i=0;i<=40;i++){var x=-1.55+i*3.1/40;pts.push([x,y+amp*Math.sin(x*freq-phase0),z]);}S.path(pts,color||'accent',3,false,false);}
  function orbit(R,plane,color){S.ring([0,0,0],R,plane||'xz',color||'accent',2.5,false,64);}
  if(kind==='vernier'||kind==='micrometer'||kind==='measurement'||kind==='precision'||kind==='error'||kind==='dimension'||kind==='angle'||kind==='parallax'){
   S.box([-.1,-.35,0],[2.1,.12,.28],'muted');
   if(kind==='vernier'){S.box([-.45,.05,0],[1.2,.14,.42],'phys');S.box([.45,.35,0],[.16,.75,.48],'gold');S.box([-.75,.3,0],[.12,.65,.48],'gold');for(var i=0;i<9;i++)S.line([-.95+i*.19,-.27,0],[-.95+i*.19,-.12,0],'ink',1);S.rod([-.55,.15,0],[.35,.15,0],.035,'warn');label([0,.9,0],'Main scale + vernier','ink');}
   else if(kind==='micrometer'){S.rod([-1,.45,0],[-1,-.55,0],.13,'phys');S.rod([-1,.45,0],[.7,.45,0],.13,'phys');S.rod([-.85,-.25,0],[.55,-.25,0],.08,'gold');S.rod([.55,-.25,0],[.55,.25,0],.08,'gold');S.ring([.8,-.25,0],.34,'yz','accent',3);label([0,.9,0],'Anvil · spindle · thimble','ink');}
   else if(kind==='pendulum'){S.rod([0,1,0],[.65*Math.sin(q),-.65*Math.cos(q),0],.035,'phys');S.ball([.65*Math.sin(q),-.65*Math.cos(q),0],.18,'gold');S.line([0,1,0],[0,-.9,0],'muted',1,true);S.path([[0,.7,0],[.3,.65,0],[.55,.5,0]],'accent',2);}
   else if(kind==='parallax'){S.ball([-1,0,0],.12,'warn');S.ball([1,0,0],.12,'warn');S.ball([0,.65,0],.2,'phys');S.line([-1,0,0],[0,.65,0],'accent',2);S.line([1,0,0],[0,.65,0],'good',2);S.line([-1,0,0],[1,0,0],'muted',1,true);}
   else if(kind==='angle'){S.ring([0,0,0],.9,'xy','muted',1.5);S.rod([0,0,0],[1.25,0,0],.035,'phys');S.rod([0,0,0],[.7,.9,0],.035,'accent');S.disc([0,0,.02],.38,'xy','gold',.3);S.rod([0,0,0],[0,0,1.1],.025,'warn');}
   else if(kind==='dimension'){S.box([0,0,0],[1.2,.8,.65],'gold');S.arrow([-1,.5,0],[1,.5,0],'accent',2);S.arrow([0,-.9,0],[0,.9,0],'warn',2);label([0,1.1,0],'[M L T]');}
   else {S.box([0,0,0],[1.1,.85,.8],'gold');for(var i=0;i<5;i++){S.ball([-.75+i*.38,.65,0],.055,'accent');}S.arrow([-1,-.7,0],[1,-.7,0],'phys',2);label([0,1.05,0],kind==='error'?'Δx / uncertainty':kind==='precision'?'significant digits':'measurement');}
  }
  else if(kind==='motion'||kind==='uniformmotion'||kind==='freefall'||kind==='relative'){
   ground();var x=-1.25+((q*.42)%2.5);if(kind==='freefall'){S.rod([0,.8,0],[0,-.7,0],.04,'muted');S.ball([.1,.55-((q*.55)%1.35),0],.15,'gold');S.arrow([.1,.4-((q*.55)%1.35),0],[.1,-.25-((q*.55)%1.35),0],'warn',2);label([.5,.8,0],'g ↓');}
   else {S.box([x,-.75,0],[.48,.24,.3],'gold');S.ball([x+.2,-.53,0],.09,'warn');S.arrow([x-.25,-.35,0],[x+.55,-.35,0],'accent',2);if(kind==='relative'){S.box([-.8,-.75,.7],[.38,.22,.3],'phys');S.arrow([-.8,-.3,.7],[.15,-.3,.7],'good',2);}}
   S.line([-1.7,-.9,0],[1.7,-.9,0],'ink',2);for(var i=0;i<7;i++)S.line([-1.5+i*.5,-.94,0],[-1.5+i*.5,-.82,0],'ink',1);
   if(kind==='motiongraph'){axis();wave(-.1,.4,.45,2,q,'accent');}
  }
  else if(kind==='motiongraph'){axis();S.path([[-1.35,-.55,0],[-.6,-.55,0],[-.1,.1,0],[.55,.55,0],[1.35,.55,0]],'accent',3);S.poly([[-.6,-.55,0],[-.1,.1,0],[.55,.55,0],[.55,-.55,0]],'good',.2,'good');label([0,.95,0],'slope = velocity');}
  else if(kind==='vector'||kind==='dot'||kind==='cross'){
   axis();var a=[1.05,.35,.15],b=[.35,.9,.75];S.arrow([0,0,0],a,'accent',3);S.arrow([0,0,0],b,'warn',3);S.arrow([0,0,0],[a[0]+b[0],a[1]+b[1],a[2]+b[2]],'good',3);
   if(kind==='dot'){S.disc([0,0,.03],.55,'xy','gold',.2);label([.6,.65,0],'A · B = AB cos θ');}
   if(kind==='cross'){S.arrow([0,0,0],[-.45,.35,1.15],'good',3);label([-.3,.9,1.1],'A × B');}
   if(kind==='vector'){S.line(a,b,'muted',2,true);label([.9,1.15,.2],'A + B');}
  }
  else if(kind==='projectile'||kind==='circular'){
   ground();if(kind==='projectile'){var pts=[];for(var i=0;i<=40;i++){var u=i/40;pts.push([-1.4+2.8*u,-.85+1.5*u-1.5*u*u,0]);}S.path(pts,'accent',3);S.ball([-1.4+2.8*((q*.12)%1),-.85+1.5*((q*.12)%1)-1.5*Math.pow((q*.12)%1,2),0],.12,'gold');S.arrow([-1.4,-.85,0],[-.7,-.25,0],'warn',2);label([0,.95,0],'v₀ · θ · range');}
   else{orbit(1,'xz','accent');S.ball([Math.cos(q)*1,0,Math.sin(q)*1],.16,'gold');S.ball([0,0,0],.2,'phys');S.arrow([Math.cos(q),0,Math.sin(q)],[0,0,0],'warn',2);S.arrow([Math.cos(q),0,Math.sin(q)],[Math.cos(q)-.4*Math.sin(q),0,Math.sin(q)+.4*Math.cos(q)],'good',2);}
  }
  else if(kind==='forces'||kind==='friction'||kind==='pulley'||kind==='actionreaction'||kind==='momentum'){
   ground();
   if(kind==='pulley'){S.ring([0,.65,0],.34,'yz','muted',5);S.rod([-.34,.65,0],[-.34,-.45,0],.025,'phys');S.rod([.34,.65,0],[.34,-.65,0],.025,'phys');S.box([-.34,-.65,0],[.38,.38,.38],'gold');S.box([.34,-.85,0],[.38,.38,.38],'warn');S.arrow([-.34,-.4,0],[-.34,-.9,0],'accent',2);S.arrow([.34,-.5,0],[.34,-1,0],'good',2);}
   else if(kind==='actionreaction'){S.box([-.55,-.65,0],[.65,.45,.55],'phys');S.box([.55,-.65,0],[.65,.45,.55],'gold');S.arrow([-.2,-.2,0],[-1.2,-.2,0],'accent',3);S.arrow([.2,-.45,0],[1.2,-.45,0],'warn',3);label([0,.65,0],'F₁₂ = −F₂₁');}
   else if(kind==='momentum'){S.ball([-.75,-.55,0],.2,'phys');S.ball([.75,-.55,0],.27,'gold');S.arrow([-.65,-.1,0],[.2,-.1,0],'accent',3);S.arrow([.75,.1,0],[-.1,.1,0],'warn',3);label([0,.65,0],'Σp before = Σp after');}
   else{S.box([0,-.58,0],[.9,.55,.75],'gold');S.arrow([0,-.3,0],[0,.75,0],'good',3);S.arrow([0,-.85,0],[0,-1.3,0],'warn',3);S.arrow([.45,-.58,0],[1.3,-.58,0],'accent',3);if(kind==='friction'){S.arrow([-.45,-.58,0],[-1.25,-.58,0],'warn',3);S.ring([0,-.58,0],.65,'xz','muted',1.5);}}
  }
  else if(kind==='energy'||kind==='spring'||kind==='power'||kind==='workgraph'||kind==='loop'||kind==='collision'){
   ground();
   if(kind==='spring'){for(var i=0;i<9;i++){var xx=-1.2+i*.15;S.line([xx,-.5+(i%2?.18:-.18),0],[xx+.15,-.5+(i%2?-.18:.18),0],'accent',2);}S.box([.25,-.55,0],[.55,.5,.5],'gold');S.arrow([.25,.05,0],[.95,.05,0],'warn',2);label([0,.85,0],'F = −kx');}
   else if(kind==='loop'){S.ring([0,-.2,0],.85,'xy','accent',4);S.ball([.85*Math.cos(q),-.2+.85*Math.sin(q),0],.13,'gold');S.arrow([.85*Math.cos(q),-.2+.85*Math.sin(q),0],[.85*Math.cos(q)-.3*Math.cos(q),-.2+.85*Math.sin(q)-.3*Math.sin(q),0],'warn',2);label([0,.95,0],'K + U = constant');}
   else if(kind==='collision'){S.ball([-.9+.28*Math.sin(q*2),-.55,0],.23,'phys');S.ball([.9-.28*Math.sin(q*2),-.55,0],.3,'gold');S.arrow([-1.3,-.05,0],[-.4,-.05,0],'accent',2);S.arrow([1.3,.05,0],[.4,.05,0],'warn',2);}
   else{S.ring([0,-.25,0],.5,'xy','muted',2);S.ball([-.8,-.55,0],.15,'gold');S.arrow([-.8,-.2,0],[.2,.65,0],'accent',3);S.box([.8,-.45,0],[.35,.85,.35],'phys');S.box([1.2,-.7,0],[.35,.35,.35],'warn');label([0,.95,0],kind==='power'?'P = F · v':kind==='workgraph'?'W = ∫ F dx':'K + U');}
  }
  else if(kind==='com'||kind==='inertia'||kind==='torque'||kind==='rolling'||kind==='angularmomentum'||kind==='rotation'){
   ground();
   if(kind==='com'){S.rod([-1,-.2,0],[1,-.2,0],.08,'muted');S.ball([-.75,-.2,0],.22,'phys');S.ball([.7,-.2,0],.35,'gold');S.ball([-.05,-.2,0],.09,'good');S.line([-.05,-.8,0],[-.05,.65,0],'good',2,true);label([-.05,.9,0],'COM');}
   else if(kind==='torque'){S.rod([-.9,-.55,0],[.9,-.55,0],.07,'muted');S.ball([-.9,-.55,0],.1,'warn');S.arrow([.6,-.55,0],[.6,.55,0],'accent',3);S.arrow([0,.6,0],[.9,.6,0],'good',2);label([0,.95,0],'τ = r × F');}
   else if(kind==='inertia'){S.disc([0,-.45,0],.75,'xy','phys',.65);S.rod([0,-.45,0],[.75*Math.cos(q),-.45+.75*Math.sin(q),0],.035,'gold');for(var i=0;i<8;i++){var a=i*Math.PI/4;S.ball([.68*Math.cos(a),-.45+.68*Math.sin(a),0],.07,'warn');}S.arrow([0,-.45,0],[0,.75,0],'accent',2);label([0,.95,0],'I = Σmr²');}
   else if(kind==='rolling'){S.ring([0,-.3,0],.6,'xy','gold',4);S.rod([0,-.3,0],[0,.3,0],.04,'muted');S.line([-1,-.95,0],[1,-.95,0],'ink',3);S.arrow([0,-.3,0],[.55,.1,0],'accent',2);label([0,.85,0],'v = Rω');}
   else if(kind==='angularmomentum'){S.ring([0,-.25,0],.7,'xy','accent',3);S.ball([.7*Math.cos(q),-.25+.7*Math.sin(q),0],.12,'gold');S.arrow([0,-.25,0],[0,-.25,1.1],'good',3);label([0,.9,0],'L = r × p');}
   else{S.disc([0,-.35,0],.7,'xy','phys',.55);S.ring([0,-.35,0],.9,'xy','accent',2);S.arrow([0,-.35,0],[0,.8,0],'warn',3);label([0,.95,0],'ω · α · τ');}
  }
  else if(kind==='gravitation'||kind==='orbit'||kind==='escape'||kind==='potential'||kind==='field'||kind==='gravityvariation'){
   S.sphere([0,0,0],.38,'phys',true);
   if(kind==='orbit'||kind==='gravitation'){orbit(1.2,'xz','accent');orbit(.8,'xz','muted');S.sphere([1.2*Math.cos(q),0,1.2*Math.sin(q)],.12,'gold');S.arrow([1.2*Math.cos(q),0,1.2*Math.sin(q)],[0,0,0],'warn',2);label([0,1.2,0],'F = GMm/r²');}
   else if(kind==='escape'){S.path([[.25,.25,0],[.6,.55,0],[1,.82,0],[1.45,1.15,0]],'good',3);S.sphere([1.45,1.15,0],.12,'gold');S.arrow([.4,.4,0],[.9,.7,0],'accent',2);label([0,1.25,0],'vₑ = √(2GM/R)');}
   else if(kind==='potential'){for(var i=1;i<=4;i++)orbit(i*.25,'xy',i%2?'accent':'muted');label([0,1.2,0],'V = −GM/r');}
   else if(kind==='field'){for(var i=0;i<8;i++){var a=i*Math.PI/4;S.arrow([.55*Math.cos(a),.55*Math.sin(a),0],[1.25*Math.cos(a),1.25*Math.sin(a),0],'warn',2);}label([0,1.2,0],'g = GM/r²');}
   else{S.ring([0,0,0],.75,'xz','muted',2);S.rod([0,0,0],[0,1.25,0],.035,'accent');S.ball([0,1.25,0],.1,'gold');label([0,1.45,0],'g(r)');}
  }
  else if(kind==='solid'||kind==='stresscurve'||kind==='wire'||kind==='bulk'||kind==='shear'||kind==='poisson'){
   if(kind==='stresscurve'){S.axes(1.35,['ε','σ','z']);var pts=[[0,0,0],[.25,.25,0],[.55,.48,0],[.8,.62,0],[1,.95,0],[1.25,1.05,0]];S.path(pts,'accent',3);S.line([.55,0,0],[.55,.48,0],'warn',1.5,true);label([.8,1.25,0],'yield / ultimate');}
   else{S.box([0,0,0],[1.35,.7,.8],'gold');if(kind==='bulk'){S.arrow([0,1.15,0],[0,.42,0],'accent',3);S.arrow([0,-1.15,0],[0,-.42,0],'warn',3);S.arrow([-.95,.2,0],[-.42,.2,0],'accent',2);S.arrow([.95,.2,0],[.42,.2,0],'warn',2);}
    else if(kind==='shear'){S.arrow([-.8,.75,0],[.2,.75,0],'accent',3);S.arrow([.8,-.75,0],[-.2,-.75,0],'warn',3);S.box([.25,.3,0],[1.35,.15,.8],'phys');}
    else if(kind==='poisson'){S.arrow([-1.25,0,0],[-.5,0,0],'warn',3);S.arrow([1.25,0,0],[.5,0,0],'accent',3);S.arrow([0,.75,0],[0,1.2,0],'good',2);}
    else{S.arrow([-1.2,0,0],[-.45,0,0],'warn',3);S.arrow([1.2,0,0],[.45,0,0],'accent',3);S.line([-.6,.55,0],[.6,.55,0],'good',2);}
    label([0,1.15,0],kind==='wire'?'ΔL / L':kind==='poisson'?'ν = −εₜ/εₗ':'stress = F/A');}
  }
  else if(kind==='hydraulic'||kind==='buoyancy'||kind==='bernoulli'||kind==='viscosity'||kind==='surface'||kind==='poiseuille'||kind==='fluidflow'){
   if(kind==='hydraulic'){S.box([-.8,-.2,0],[.5,1.15,.5],'phys');S.box([.8,-.2,0],[.85,1.65,.8],'gold');S.rod([-.8,-.82,0],[.8,-.82,0],.09,'accent');S.arrow([-.8,.5,0],[-.8,1.05,0],'warn',3);S.arrow([.8,.7,0],[.8,1.35,0],'good',3);label([0,1.25,0],'F₁/A₁ = F₂/A₂');}
   else if(kind==='buoyancy'){S.box([0,-.1,0],[2,1.5,1.1],'muted');S.box([.15,.35,0],[.7,.55,.65],'gold');S.arrow([.15,.2,0],[.15,1.05,0],'good',3);S.arrow([.15,.55,0],[.15,-.65,0],'warn',3);label([0,1.25,0],'Fᵦ = ρgV');}
   else if(kind==='bernoulli'||kind==='poiseuille'||kind==='fluidflow'){S.rod([-1.4,-.25,0],[-.65,-.25,0],.32,'muted');S.rod([-.65,-.25,0],[.65,-.25,0],kind==='bernoulli'?.13:.24,'phys');S.rod([.65,-.25,0],[1.4,-.25,0],.32,'muted');for(var i=0;i<5;i++)S.arrow([-1.2+i*.55,-.25,0],[-.7+i*.55,-.25,0],'good',2);label([0,.75,0],kind==='bernoulli'?'P + ½ρv² + ρgh = const':'Q = Av');}
   else if(kind==='viscosity'){S.box([0,0,0],[1.8,1.4,1],'muted');for(var i=0;i<5;i++)S.arrow([-.65,-.45+i*.22,0],[.65,-.45+i*.22,0],'accent',2);S.sphere([0,.2,0],.18,'gold');label([0,1.05,0],'τ = η dv/dy');}
   else if(kind==='surface'){S.ring([0,0,0],.55,'xy','accent',4);S.sphere([0,0,0],.25,'phys');S.arrow([0,.6,0],[0,1.2,0],'good',2);label([0,1.35,0],'surface tension');}
   else{S.rod([-.9,-.4,0],[.9,-.4,0],.05,'muted');S.ring([0,-.4,0],.4,'yz','accent',3);S.arrow([0,.2,0],[0,1,0],'warn',2);label([0,1.2,0],'η · r⁴ · ΔP');}
  }
  else if(kind==='thermal'||kind==='conduction'||kind==='convection'||kind==='radiation'||kind==='calorimetry'||kind==='expansion'||kind==='cooling'){
   if(kind==='expansion'){S.rod([-1.2,-.4,0],[1.2,-.4,0],.12,'muted');S.arrow([-1.25,.05,0],[-.55,.05,0],'warn',3);S.arrow([1.25,.05,0],[.55,.05,0],'warn',3);label([0,.8,0],'ΔL = αLΔT');}
   else if(kind==='convection'){S.box([0,-.2,0],[1.45,1.25,1],'muted');orbit(.48,'xy','warn');S.arrow([-.45,-.2,0],[-.45,.45,0],'accent',2);S.arrow([.45,.45,0],[.45,-.2,0],'good',2);label([0,1.1,0],'convection current');}
   else if(kind==='radiation'){S.sphere([0,0,0],.32,'warn',true);for(var i=0;i<8;i++){var a=i*Math.PI/4;S.arrow([.45*Math.cos(a),.45*Math.sin(a),0],[1.2*Math.cos(a),1.2*Math.sin(a),0],'accent',2);}label([0,1.25,0],'P = εσAT⁴');}
   else if(kind==='calorimetry'){S.box([0,-.1,0],[1.35,1.2,1],'muted');S.sphere([0,.25,0],.18,'warn');S.rod([0,.6,0],[0,1.1,0],.035,'accent');label([0,1.3,0],'Q = mcΔT');}
   else if(kind==='cooling'){wave(-.3,0,.55,1.2,q,'accent');S.box([0,-.85,0],[.7,.2,.7],'muted');label([0,.85,0],'T − Tₛ ∝ e⁻ᵏᵗ');}
   else{S.box([0,0,0],[1.5,1.05,1],'muted');S.box([-1,0,0],[.3,1.05,1],'warn');S.box([1,0,0],[.3,1.05,1],'phys');S.arrow([-.75,0,0],[.75,0,0],'good',3);label([0,1.1,0],kind==='conduction'?'Q/t = kAΔT/L':'Heat transfer');}
  }
  else if(kind==='thermo'||kind==='pvprocess'||kind==='firstlaw'||kind==='heatengine'){
   if(kind==='heatengine'){S.box([-.15,0,0],[1.1,1.15,.9],'muted');S.box([-.15,.7,0],[1,.12,.85],'gold');S.arrow([-.15,1.05,0],[-.15,1.5,0],'warn',3);S.arrow([.5,-.35,0],[1.2,-.35,0],'good',3);S.arrow([-.8,-.35,0],[-1.3,-.35,0],'accent',3);label([0,1.7,0],'QH → W → QC');}
   else{S.box([0,-.1,0],[1.3,1.15,1],'muted');S.box([0,.48,0],[1.2,.13,.95],'gold');S.arrow([0,1.05,0],[0,1.45,0],'warn',2);S.arrow([0,-.75,0],[0,-1.15,0],'good',2);label([0,1.35,0],kind==='pvprocess'?'P–V process':kind==='firstlaw'?'ΔU = Q − W':'ΔQ = ΔU + W');}
  }
  else if(kind==='gas'||kind==='gaspressure'||kind==='moleculespeed'||kind==='meanfree'||kind==='equipartition'){
   S.box([0,0,0],[2.3,1.55,1.35],'muted');for(var i=0;i<12;i++){var a=i*2.399+q*.3,x=.85*Math.cos(a),y=.52*Math.sin(a*1.31),z=.48*Math.sin(a*2.1);S.sphere([x,y,z],.065+(i%3)*.012,i%2?'gold':'accent');S.arrow([x,y,z],[x+.22*Math.cos(a+q),y+.2*Math.sin(a+q),z+.16],'good',1.5);}if(kind==='meanfree'){S.path([[-.85,-.5,0],[-.4,.35,.1],[.15,-.3,.15],[.8,.45,.2]],'warn',2);label([0,1.05,0],'λ = 1/(√2πd²n)');}else if(kind==='equipartition'){S.axes(.8,['x','y','z']);label([0,1.05,0],'f degrees of freedom');}else label([0,1.05,0],'pV = NkBT');
  }
  else if(kind==='shm'||kind==='pendulum'||kind==='spring'||kind==='damping'||kind==='resonance'||kind==='oscenergy'||kind==='shmgraph'){
   if(kind==='pendulum'){S.rod([0,1,0],[.8*Math.sin(q),1-.95*Math.cos(q),0],.035,'phys');S.sphere([.8*Math.sin(q),1-.95*Math.cos(q),0],.16,'gold');S.path([[0,1,0],[.8,1,0],[.8*Math.sin(q),1-.95*Math.cos(q),0]],'muted',1.5,true,false);label([0,-.1,0],'T = 2π√(L/g)');}
   else if(kind==='spring'||kind==='shm'){for(var i=0;i<8;i++){var x=-.65+i*.16;S.line([x,.65-i*.03,0],[x+.16,.65-i*.03+(i%2?.14:-.14),0],'accent',2);}S.box([.35+Math.sin(q)*.4,-.05,0],[.5,.48,.5],'gold');S.arrow([.35+Math.sin(q)*.4,.4,0],[.35,.4,0],'warn',2);label([0,1.05,0],'F = −kx');}
   else if(kind==='damping'||kind==='resonance'){wave(0,0,.55*Math.exp(-q*.035),2.4,q*2,'accent');S.box([0,-.75,0],[.7,.18,.7],'muted');label([0,1.05,0],kind==='resonance'?'A peaks at ω ≈ ω₀':'Amplitude decays with time');}
   else if(kind==='oscenergy'){S.ring([0,0,0],.65,'xy','accent',2);S.sphere([.65*Math.cos(q),.65*Math.sin(q),0],.12,'gold');S.box([-.9,-.65,0],[.32,.5,.32],'warn');S.box([.9,-.35,0],[.32,.8,.32],'good');label([0,1.05,0],'K + U = constant');}
   else{axis();wave(0,.15,.55,2.4,q*2,'accent');label([0,1.05,0],'x = A sin(ωt + φ)');}
  }
  else if(kind==='wave'||kind==='standing'||kind==='stringwave'||kind==='pipe'||kind==='beats'||kind==='doppler'||kind==='interference'||kind==='reflection'||kind==='sound'){
   if(kind==='doppler'){S.sphere([Math.sin(q)*.6,0,0],.14,'warn');for(var j=1;j<=4;j++){orbit(j*.27,'xy',j%2?'accent':'good');}S.arrow([Math.sin(q)*.6,0,0],[Math.sin(q)*.6+.65,0,0],'warn',2);label([0,1.25,0],'f′ ≠ f');}
   else if(kind==='pipe'){S.rod([-.95,-.5,0],[.95,-.5,0],.08,'muted');wave(0,0,.38,Math.PI,q,'accent');S.ball([-.95,-.5,0],.1,'warn');S.ball([.95,-.5,0],.1,'good');label([0,.9,0],'nodes / antinodes');}
   else if(kind==='standing'){var pts=[];for(var i=0;i<=40;i++){var x=-1.4+i*2.8/40;pts.push([x,.48*Math.sin(x*2.25)*Math.cos(q),0]);}S.path(pts,'accent',3);for(var j=0;j<5;j++)S.sphere([-1.4+j*.7,0,0],.06,'warn');label([0,1.05,0],'Nodes · Antinodes');}
   else if(kind==='beats'){wave(0,0,.4*Math.cos(q*.15),8,q*4,'accent');wave(.06,.08,.38,8.4,q*4,'warn');label([0,1.05,0],'fbeat = |f₁ − f₂|');}
   else if(kind==='interference'){wave(-.3,0,.22,4,q,'accent');wave(.3,.08,.22,4,-q,'warn');wave(0,.16,.42,4,0,'good');label([0,1.05,0],'y = y₁ + y₂');}
   else if(kind==='reflection'){S.box([1.35,0,0],[.1,1.5,.9],'muted');wave(0,0,.38,4,q,'accent');wave(.02,.12,.38,4,-q,'warn');label([0,1.05,0],'incident ↔ reflected');}
   else if(kind==='sound'){S.box([0,0,0],[2.3,.8,.8],'muted');for(var j=0;j<7;j++)S.rod([-1+j*.3,-.4,0],[-1+j*.3,.4,0],.02,'accent');label([0,1.05,0],'longitudinal pressure wave');}
   else{wave(0,0,.45,3.4,q,'accent');S.line([-1.55,0,0],[1.55,0,0],'muted',1.5);S.arrow([-1.1,.75,0],[-.4,.75,0],'good',2);label([0,1.05,0],'v = fλ');}
  }
  else{axis();S.box([0,0,0],[.8,.8,.8],'gold');S.sphere([.8,.35,.2],.16,'accent');S.arrow([-1,0,0],[1,0,0],'good',2);label([0,1.1,0],title.slice(0,28));}
  S.hud(.5,.91,l==='hi'?hi:title,'accent',10,'center',true);
  S.hud(.5,.97,l==='hi'?'इंटरैक्टिव उन्नत 3D मॉडल':'Interactive advanced 3D model','ink',10,'center',true);
 };
}
chapters.forEach(function(ch){
 if(!/^physics-/.test(ch.id||''))return;
 var chapterSlug=String(ch.id).replace(/[^a-z0-9-]/gi,'-');
 (ch.sections||[]).forEach(function(s,i){
  if(!s||!s.h||!s.h.en||/practice exercise|answer key|solutions$/i.test(s.h.en))return;
  if(s.body&&/data-part-complete/.test(s.body.en||'')&&!s.d3)return;
  if(ch.id==='physics-motion-straight-line'&&(s.d3==='motiontrack'||s.d3==='graph3d'||s.d3==='piecewise3d'||s.d3==='positionTimePiecewise3d'))return;
  var isPart=(s.body&&s.body.en&&/data-part-complete/.test(s.body.en));
  if(isPart&&!s.d3)return;
  if(s.d3&&D3[s.d3])return;
  if(ch.id==='physics-laws-of-motion'&&!isPart)return;
  var title=s.h.en,hi=s.h.hi||title;
  var id=String(s.id||('section-'+i)).replace(/[^a-z0-9_-]/gi,'-');
  var key=s.d3||('physics_advanced3d_'+chapterSlug+'_'+id);
  var kind=sceneFor(ch.id,title);
  s.d3=key;
  s.cap3={en:'A dedicated advanced 3D model for '+title+'. Rotate, zoom and observe the concept in motion.',hi:title+' के लिए अलग उन्नत 3D मॉडल। घुमाएँ, ज़ूम करें और अवधारणा को गति में देखें।'};
  function paramsFor(k){
  if(k==='vernier'||k==='micrometer')return [];
  if(/pendulum|shm|damping|resonance|wave/.test(k))return [{k:'A',en:'Amplitude (m)',hi:'आयाम (m)',min:.1,max:1.2,val:.45,step:.05},{k:'v',en:'Frequency (Hz)',hi:'आवृत्ति (Hz)',min:1,max:10,val:3,step:.5},{k:'m',en:'Length / L (m)',hi:'लंबाई / L (m)',min:.5,max:5,val:2,step:.25}];
  if(/projectile|circular|motion|freefall|relative|uniform/.test(k))return [{k:'v',en:'Velocity (m/s)',hi:'वेग (m/s)',min:1,max:20,val:8,step:.5},{k:'A',en:'Angle / Scale',hi:'कोण / पैमाना',min:.2,max:1.5,val:.7,step:.05},{k:'m',en:'Acceleration (m/s²)',hi:'त्वरण (m/s²)',min:1,max:12,val:9.8,step:.2}];
  if(/pulley|friction|forces|momentum|collision|actionreaction|com|torque|inertia|rolling|angular/.test(k))return [{k:'m',en:'Mass m₁ (kg)',hi:'द्रव्यमान m₁ (kg)',min:1,max:20,val:5,step:.5},{k:'v',en:'Speed / Force',hi:'चाल / बल',min:1,max:15,val:6,step:.5},{k:'A',en:'Friction / Angle',hi:'घर्षण / कोण',min:.1,max:1.2,val:.35,step:.05}];
  if(/spring|energy|power|loop|work/.test(k))return [{k:'m',en:'Mass (kg)',hi:'द्रव्यमान (kg)',min:1,max:15,val:3,step:.5},{k:'A',en:'Extension / x (m)',hi:'खिंचाव / x (m)',min:.1,max:1.2,val:.5,step:.05},{k:'v',en:'Spring k / Speed',hi:'स्प्रिंग k / चाल',min:1,max:10,val:4,step:.5}];
  if(/gravitation|orbit|escape|potential|field|gravity/.test(k))return [{k:'m',en:'Planet Mass (M)',hi:'ग्रह द्रव्यमान (M)',min:1,max:10,val:5,step:.5},{k:'A',en:'Orbit Radius (r)',hi:'कक्षा त्रिज्या (r)',min:.3,max:1.4,val:.8,step:.05},{k:'v',en:'Orbital Speed (v)',hi:'कक्षीय चाल (v)',min:1,max:12,val:6,step:.5}];
  if(/hydraulic|buoyancy|bernoulli|viscosity|surface|poiseuille|fluid/.test(k))return [{k:'v',en:'Flow Speed (m/s)',hi:'प्रवाह वेग (m/s)',min:1,max:12,val:4,step:.5},{k:'m',en:'Density ρ (g/cm³)',hi:'घनत्व ρ (g/cm³)',min:.5,max:5,val:1,step:.25},{k:'A',en:'Area / Pressure',hi:'क्षेत्रफल / दाब',min:.2,max:1.2,val:.6,step:.05}];
  return [{k:'A',en:'Parameter Scale',hi:'मुख्य पैमाना',min:.2,max:1.2,val:.6,step:.05},{k:'v',en:'Rate / Speed',hi:'दर / वेग',min:1,max:10,val:4,step:.5}];
 }
 D3[key]={en:title,hi:hi,h:1.35,duration:12,view:{yaw:-.48,pitch:.16,zoom:1},params:paramsFor(kind),frame:makeFrame(kind,title,hi,i+chapterSlug.length*7)};
 });
});
window.VENU_ADVANCED_PHYSICS_3D={enabled:true,chapters:14,mode:'topic-dedicated',replacedLegacyFrames:true};
})();