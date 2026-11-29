(function(){'use strict';
var D3=window.VENU_D3;
D3.graph3d={
 en:'Interactive 3D motion graphs: position, velocity and acceleration',
 hi:'इंटरैक्टिव 3D गति ग्राफ: स्थिति, वेग और त्वरण',
 h:0.94,view:{yaw:-0.58,pitch:0.34,zoom:1},
 params:[
  {k:'u',en:'Initial velocity (m/s)',hi:'प्रारंभिक वेग (m/s)',min:-8,max:8,val:2,step:0.5,unit:''},
  {k:'a',en:'Acceleration (m/s²)',hi:'त्वरण (m/s²)',min:-4,max:4,val:1,step:0.25,unit:''},
  {k:'T',en:'Time window (s)',hi:'समय-अंतराल (s)',min:2,max:8,val:5,step:0.5,unit:''}
 ],
 frame:function(S,t,P,l){
  var u=P.u||0,a=P.a||0,T=P.T||5,scale=1/Math.max(1,Math.abs(u*T+0.5*a*T*T)*0.12);
  function X(q){return -2.6+5.2*q/T}
  function Y(v){return Math.max(-2.15,Math.min(2.15,v*0.18))}
  S.grid(-1.7,2.6,10,'line');
  S.axes(2.75,['time (s)','value','graph type']);
  // Three parallel graph planes: x-t (z=-1), v-t (z=0), a-t (z=1).
  S.hud(0.05,0.08,l==='hi'?'तीन ग्राफ एक साथ: x–t, v–t, a–t':'Three graph planes: x–t, v–t, a–t','accent',12,'left',true);
  var px=[],pv=[],pa=[];
  for(var i=0;i<=64;i++){
   var q=T*i/64,x=u*q+0.5*a*q*q,v=u+a*q;
   px.push([X(q),Y(x),-1.05]);pv.push([X(q),Y(v),0]);pa.push([X(q),Y(a),1.05]);
  }
  S.path(px,'phys',2.8,false);S.path(pv,'good',2.8,false);S.path(pa,'bad',2.8,false);
  S.hud(0.06,0.15,l==='hi'?'नीला: स्थिति  |  हरा: वेग  |  लाल: त्वरण':'Blue: position  |  Green: velocity  |  Red: acceleration','ink',10,'left',false);
  var q=(t%T),x=u*q+0.5*a*q*q,v=u+a*q;
  S.ball([X(q),Y(x),-1.05],0.075,'phys');
  S.ball([X(q),Y(v),0],0.075,'good');
  S.ball([X(q),Y(a),1.05],0.075,'bad');
  S.hud(0.5,0.91,'t='+q.toFixed(2)+' s   x='+x.toFixed(2)+' m   v='+v.toFixed(2)+' m/s   a='+a.toFixed(2)+' m/s²','accent',11,'center',true);
  S.hud(0.5,0.97,l==='hi'?'स्लाइडर बदलें: तीनों ग्राफ तुरंत बदलेंगे':'Move sliders: all three graphs update instantly','ink',10,'center',false);
 }
};
})();