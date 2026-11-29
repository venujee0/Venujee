(function(){
'use strict';
var D3=window.VENU_D3;
var T=function(l,e,h){return l==='hi'?h:e};
D3.vernier={
 en:'Vernier calipers — realistic instrument model',
 hi:'वर्नियर कैलिपर्स — वास्तविक उपकरण का मॉडल',
 h:0.78,scale:1.12,view:{yaw:-0.18,pitch:0.22,zoom:1},
 params:[{k:'p',en:'Jaw opening (cm)',hi:'जबड़ों का खुलाव (cm)',min:0.5,max:4.5,val:3.27,step:0.01,unit:' cm'}],
 frame:function(S,t,P,l){
  var p=Math.max(0.5,Math.min(4.5,P.p)),x0=-2.72,xm=x0+p,beamEnd=2.85,i;
  var msr=Math.floor(p*10+1e-7)/10,vsr=Math.round((p-msr)*100);
  /* One-piece stainless-steel main beam with a visible raised measuring edge. */
  S.box([0,0.08,0],[5.85,0.20,0.34],'muted');
  S.box([0,0.19,0.015],[5.78,0.055,0.31],'soft');
  S.box([0,-0.045,0.015],[5.78,0.035,0.30],'line');
  /* Fixed jaw: upper inside jaw and lower outside jaw are integral to the frame. */
  S.box([x0+0.10,0.47,0],[0.20,0.72,0.40],'muted');
  S.box([x0+0.30,0.79,0],[0.52,0.10,0.40],'muted');
  S.box([x0+0.30,-0.54,0],[0.52,1.02,0.40],'muted');
  S.box([x0+0.30,-1.02,0],[0.52,0.10,0.40],'muted');
  /* Sliding carriage wraps around the beam; the movable jaw follows the slider. */
  S.box([xm+0.12,0.10,0],[0.92,0.42,0.54],'hi');
  S.box([xm+0.12,0.29,0],[0.86,0.055,0.56],'soft');
  S.box([xm+0.12,-0.13,0],[0.86,0.055,0.56],'muted');
  S.box([xm+0.42,0.48,0],[0.18,0.72,0.40],'hi');
  S.box([xm+0.22,0.80,0],[0.56,0.10,0.40],'hi');
  S.box([xm+0.42,-0.54,0],[0.18,1.02,0.40],'hi');
  S.box([xm+0.22,-1.02,0],[0.56,0.10,0.40],'hi');
  /* Measuring faces are parallel. The brass cylinder represents the measured rod. */
  S.box([x0+0.57,-0.52,0],[0.035,0.78,0.30],'gold');
  S.box([xm+0.31,-0.52,0],[0.035,0.78,0.30],'gold');
  S.rod([x0+0.59,-0.52,0.04],[xm+0.29,-0.52,0.04],0.115,'gold');
  /* Main scale: 1 mm divisions, 5 mm half marks and centimetre labels. */
  for(i=0;i<=55;i++){
   var x=x0+i*0.1,major=i%10===0,mid=i%5===0;
   S.line([x,0.235,0.205],[x,0.235-(major?0.23:mid?0.16:0.095),0.205],'ink',major?1.9:mid?1.25:0.8);
   if(major)S.text([x,0.49,0.22],String(i/10),'ink',9,'center',true);
  }
  /* Vernier: ten divisions span nine main-scale millimetres (LC = 0.1 mm). */
  for(i=0;i<=10;i++){
   var vx=xm+0.12+i*0.09,coincident=i===vsr;
   S.line([vx,-0.19,0.29],[vx,coincident?-0.43:-0.34,0.29],coincident?'gold':'ink',coincident?2.8:1.05);
   if(i%2===0)S.text([vx,-0.49,0.30],String(i),'ink',7,'center',true);
  }
  /* Lock screw, clamp and depth rod at the far end. */
  S.rod([xm+0.12,0.36,0.28],[xm+0.12,0.60,0.28],0.055,'muted');
  S.ball([xm+0.12,0.64,0.28],0.095,'gold');
  S.rod([xm+0.12,0.64,0.28],[xm+0.12,0.76,0.28],0.04,'ink');
  S.box([xm+0.12,-0.18,-0.28],[0.25,0.12,0.12],'muted');
  S.rod([beamEnd-0.12,0.08,-0.02],[beamEnd+0.42,0.08,-0.02],0.035,'muted');
  S.text([-1.65,1.03,0],T(l,'Inside jaws','आंतरिक जबड़े'),'muted',9,'center',true);
  S.text([-1.65,-1.25,0],T(l,'Outside jaws','बाहरी जबड़े'),'muted',9,'center',true);
  S.text([0.15,0.60,0.23],T(l,'Main scale (mm)','मुख्य पैमाना (mm)'),'ink',9,'center',true);
  S.text([xm+0.58,-0.64,0.31],T(l,'Vernier scale','वर्नियर पैमाना'),'accent',8,'center',true);
  S.text([xm+0.48,0.94,0],T(l,'Lock screw','लॉक स्क्रू'),'muted',8,'center',true);
  S.text([2.55,0.34,-0.18],T(l,'Depth rod','गहराई छड़'),'muted',8,'center',true);
  S.hud(0.5,0.91,T(l,'10 VSD = 9 MSD · LC = 0.1 mm','10 वर्नियर भाग = 9 मुख्य भाग · अल्पतमांक = 0.1 mm'),'accent',10,'center',true);
  S.hud(0.5,0.97,T(l,'MSR ','मुख्य पाठ्यांक ')+msr.toFixed(1)+' cm + '+vsr+' × 0.01 cm = '+p.toFixed(2)+' cm','ink',11,'center',true);
 }
};
})();