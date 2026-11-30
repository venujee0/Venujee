// Deterministic motion helpers shared by the future GLB viewer and physics topics.
(function(root){
  'use strict';
  function finite(n,fallback){n=Number(n);return Number.isFinite(n)?n:(fallback||0);}
  function clamp(n,a,b){return Math.max(a,Math.min(b,n));}
  function wheelAngle(distance,radius){radius=Math.max(0.001,Math.abs(finite(radius,0.3)));return finite(distance)/radius;}
  function wheelAngularSpeed(speed,radius){radius=Math.max(0.001,Math.abs(finite(radius,0.3)));return finite(speed)/radius;}
  function gait(speed,walkSpeed,runSpeed){
    speed=Math.abs(finite(speed));walkSpeed=Math.max(0.01,finite(walkSpeed,1.35));runSpeed=Math.max(walkSpeed,finite(runSpeed,3.2));
    if(speed<0.05)return {clip:'idle',rate:0,weight:1};
    if(speed<runSpeed)return {clip:'walk',rate:clamp(speed/walkSpeed,0.35,1.6),weight:1};
    return {clip:'run',rate:clamp(speed/runSpeed,0.65,1.8),weight:1};
  }
  function poseAtTime(samples,time){
    if(!Array.isArray(samples)||!samples.length)return null;
    time=Math.max(0,finite(time));
    if(time<=finite(samples[0].t))return samples[0];
    for(var i=1;i<samples.length;i++){
      var a=samples[i-1],b=samples[i],ta=finite(a.t),tb=finite(b.t);
      if(time<=tb){var f=tb===ta?0:clamp((time-ta)/(tb-ta),0,1),out={t:time};Object.keys(b).forEach(function(k){if(k==='t')return;out[k]=typeof a[k]==='number'&&typeof b[k]==='number'?a[k]+(b[k]-a[k])*f:b[k]});return out;}
    }
    return samples[samples.length-1];
  }
  root.VENU_MOTION_KINEMATICS={wheelAngle:wheelAngle,wheelAngularSpeed:wheelAngularSpeed,gait:gait,poseAtTime:poseAtTime};
})(window);
