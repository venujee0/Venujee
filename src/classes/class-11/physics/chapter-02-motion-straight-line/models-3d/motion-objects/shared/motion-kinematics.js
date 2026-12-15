// Deterministic motion helpers shared by the GLB viewer and physics topics.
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
  var GEAR_PROFILE={
    R:{min:-8,max:0,accelFactor:0.75},
    N:{min:-8,max:35,accelFactor:0},
    '1':{min:0,max:12,accelFactor:1.15},
    '2':{min:0,max:24,accelFactor:0.9},
    '3':{min:0,max:35,accelFactor:0.7},
    F:{min:0,max:35,accelFactor:1.0}
  };
  function stepDrive(d,dt){
    dt=clamp(finite(dt),0,0.05);
    var old=finite(d.speed),acc=0;
    var gear=GEAR_PROFILE[d.gear]||GEAR_PROFILE.F;
    var baseAccel=clamp(finite(d.throttleAccel,3.2),0.5,8.0);
    d.elapsed=finite(d.elapsed)+dt;
    if(d.brake){acc=old===0?0:-Math.sign(old)*7.5;}
    else if(d.throttle&&gear.accelFactor>0){acc=d.gear==='R'?-baseAccel*gear.accelFactor:baseAccel*gear.accelFactor;}
    else if(Math.abs(old)>0.001){acc=-Math.sign(old)*0.22;}
    var nextSpeed=old+acc*dt;
    if(!d.brake&&d.throttle&&gear.accelFactor>0){
      if(d.gear==='R')nextSpeed=clamp(nextSpeed,gear.min,35);
      else if(nextSpeed>gear.max&&old<=gear.max)nextSpeed=gear.max;
    }
    d.speed=clamp(nextSpeed,-8,35);
    if(d.brake&&old*d.speed<=0)d.speed=0;
    d.acceleration=dt>0?(d.speed-old)/dt:0;
    var step=(old+d.speed)*0.5*dt;
    d.displacement=finite(d.displacement)+step;
    d.distance=finite(d.distance)+Math.abs(step);
    d.sceneX=clamp(-5+d.displacement*0.42,-10,10);
    if(Array.isArray(d.history)){
      var last=d.history[d.history.length-1];
      if(!last||(d.elapsed-last.t)>=0.08){
        d.history.push({t:d.elapsed,x:d.displacement,v:d.speed,a:d.acceleration});
        if(d.history.length>180)d.history.shift();
      }
    }
    return d;
  }
  root.VENU_MOTION_KINEMATICS={wheelAngle:wheelAngle,wheelAngularSpeed:wheelAngularSpeed,gait:gait,poseAtTime:poseAtTime,stepDrive:stepDrive,GEAR_PROFILE:GEAR_PROFILE};
})(window);
