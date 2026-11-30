// Shared interactive 3D engine. Runtime values are resolved only when a model is mounted.
var D3R=window.VENU_D3R;
(function(){
  function readCols(el){
    var cs=getComputedStyle(el),g=function(n){return (cs.getPropertyValue(n)||'').trim()};
    D3R.COL={ink:g('--ink'),muted:g('--muted'),accent:g('--accent'),soft:g('--soft'),paper:g('--paper'),line:g('--line'),hi:g('--hi'),phys:g('--phys'),chem:g('--chem'),math:g('--math'),good:g('--good'),bad:g('--bad'),gold:'#E3B64F',white:'#ffffff'};
  }
  function rgb(c){
    var h=(D3R.COL[c]||c||'#888888');
    if(h.charAt(0)!=='#')return [128,128,128];
    if(h.length===4)h='#'+h[1]+h[1]+h[2]+h[2]+h[3]+h[3];
    return [parseInt(h.substr(1,2),16),parseInt(h.substr(3,2),16),parseInt(h.substr(5,2),16)];
  }
  function shade(c,f){
    var r=rgb(c),o;
    if(f>=1){o=r.map(function(v){return Math.round(v+(255-v)*(f-1))})}
    else{o=r.map(function(v){return Math.round(v*f)})}
    return 'rgb('+o[0]+','+o[1]+','+o[2]+')';
  }
  function col(c,a){var r=rgb(c);return 'rgba('+r[0]+','+r[1]+','+r[2]+','+(a===undefined?1:a)+')'}
  var FONT='Hind,"Noto Sans Devanagari",system-ui,sans-serif';

  function createEngineAudio(m){
    var AC=window.AudioContext||window.webkitAudioContext;if(!AC)return null;
    try{
      var ac=new AC(),master=ac.createGain(),compressor=ac.createDynamicsCompressor();
      var low=ac.createOscillator(),mid=ac.createOscillator(),high=ac.createOscillator();
      var pulse=ac.createOscillator(),pulseGain=ac.createGain(),body=ac.createBiquadFilter();
      var rasp=ac.createBiquadFilter(),raspGain=ac.createGain(),noise=ac.createBufferSource(),noiseGain=ac.createGain();
      var length=ac.sampleRate*2,buffer=ac.createBuffer(1,length,ac.sampleRate),data=buffer.getChannelData(0);
      for(var i=0;i<length;i++)data[i]=(Math.random()*2-1)*0.42;
      noise.buffer=buffer;noise.loop=true;
      low.type='sawtooth';mid.type='triangle';high.type='sawtooth';pulse.type='square';
      body.type='lowpass';body.frequency.value=1050;body.Q.value=0.7;
      rasp.type='bandpass';rasp.frequency.value=850;rasp.Q.value=0.65;
      pulseGain.gain.value=0.24;raspGain.gain.value=0.025;noiseGain.gain.value=0.018;
      low.connect(body);mid.connect(body);high.connect(body);body.connect(pulseGain);pulseGain.connect(master);
      pulse.connect(pulseGain.gain);
      noise.connect(rasp);rasp.connect(noiseGain);noiseGain.connect(master);
      master.connect(compressor);compressor.connect(ac.destination);
      master.gain.value=0;compressor.threshold.value=-20;compressor.knee.value=18;compressor.ratio.value=3.5;compressor.attack.value=0.012;compressor.release.value=0.16;
      low.start();mid.start();high.start();pulse.start();noise.start();
      return {ctx:ac,low:low,mid:mid,high:high,pulse:pulse,body:body,rasp:rasp,master:master,raspGain:raspGain,noiseGain:noiseGain};
    }catch(e){return null;}
  }
  function updateEngineAudio(m){
    var a=m.audio;if(!a)return;
    var bike=m.object==='bike',car=m.object==='car',audible=m.soundOn&&(bike||car);
    var moving=m.play&&m.t>(m.P.rest||0);
    var duration=m.def.duration||m.P.T||10,span=Math.max(0.1,duration-(m.P.rest||0));
    var progress=moving?Math.max(0,Math.min(1,(m.t-(m.P.rest||0))/span)):0;
    var idle=bike?22:38,rev=idle+progress*(bike?29:52);
    try{
      var now=a.ctx.currentTime;
      a.low.frequency.setTargetAtTime(rev,now,0.09);
      a.mid.frequency.setTargetAtTime(rev*(bike?2.02:2),now,0.09);
      a.high.frequency.setTargetAtTime(rev*(bike?3.04:3),now,0.09);
      a.pulse.frequency.setTargetAtTime(rev*(bike?0.98:1.96),now,0.08);
      a.body.frequency.setTargetAtTime((bike?780:1050)+progress*(bike?520:850),now,0.12);
      a.rasp.frequency.setTargetAtTime(bike?1150:920,now,0.12);
      a.master.gain.setTargetAtTime(audible?0.20:0,now,0.12);
      a.raspGain.gain.setTargetAtTime(audible?(bike?0.045:0.035):0,now,0.12);
      a.noiseGain.gain.setTargetAtTime(audible?(bike?0.025:0.018):0,now,0.12);
      a.pulseGain.gain.setTargetAtTime(bike?0.19:0.24,now,0.12);
    }catch(e){}
  }
  function render(m){
    var ctx=m.ctx,W=m.w,H=m.h,def=m.def,items=[];
    ctx.setTransform(m.dpr,0,0,m.dpr,0,0);ctx.clearRect(0,0,W,H);
    var cy=Math.cos(m.yaw),sy=Math.sin(m.yaw),cp=Math.cos(m.pitch),sp=Math.sin(m.pitch);
    var sc=Math.min(W,H*1.15)*0.42*m.zoom*(def.scale||1), ce=def.center||[0,0,0];
    function rot(x,y,z){var x1=x*cy+z*sy,z1=-x*sy+z*cy;return [x1,y*cp-z1*sp,y*sp+z1*cp]}
    function P(p){
      var r=rot(p[0]-ce[0],p[1]-ce[1],p[2]-ce[2]), k=1/(1-0.06*r[2]);
      if(k<0.2)k=0.2;if(k>4)k=4;
      return [W/2+(m.panX||0)+r[0]*sc*k, H/2+(m.panY||0)-r[1]*sc*k, r[2], k];
    }
    var S={};
    S.line=function(a,b,c,w,dash){var A=P(a),B=P(b);items.push({z:(A[2]+B[2])/2,f:function(){ctx.beginPath();ctx.moveTo(A[0],A[1]);ctx.lineTo(B[0],B[1]);ctx.strokeStyle=col(c);ctx.lineWidth=w||1.4;ctx.setLineDash(dash?[5,4]:[]);ctx.stroke();ctx.setLineDash([])}})};
    S.back=function(fn){items.push({z:-1e7,f:fn})};
    S.path=function(pts,c,w,dash,closed){
      var Q=pts.map(P),z=0;Q.forEach(function(q){z+=q[2]});z/=Q.length;
      items.push({z:z,f:function(){ctx.beginPath();Q.forEach(function(q,i){if(i)ctx.lineTo(q[0],q[1]);else ctx.moveTo(q[0],q[1])});if(closed)ctx.closePath();ctx.strokeStyle=col(c);ctx.lineWidth=w||1.8;ctx.lineJoin='round';ctx.setLineDash(dash?[5,4]:[]);ctx.stroke();ctx.setLineDash([])}});
    };
    S.arrow=function(a,b,c,w){
      var A=P(a),B=P(b),dx=B[0]-A[0],dy=B[1]-A[1],L=Math.sqrt(dx*dx+dy*dy)||1,ux=dx/L,uy=dy/L,h=Math.min(9,L*0.45);
      items.push({z:(A[2]+B[2])/2+0.01,f:function(){
        ctx.beginPath();ctx.moveTo(A[0],A[1]);ctx.lineTo(B[0]-ux*h*0.6,B[1]-uy*h*0.6);ctx.strokeStyle=col(c);ctx.lineWidth=w||2;ctx.stroke();
        ctx.beginPath();ctx.moveTo(B[0],B[1]);ctx.lineTo(B[0]-ux*h-uy*h*0.45,B[1]-uy*h+ux*h*0.45);ctx.lineTo(B[0]-ux*h+uy*h*0.45,B[1]-uy*h-ux*h*0.45);ctx.closePath();ctx.fillStyle=col(c);ctx.fill();
      }});
    };
    S.poly=function(pts,c,alpha,stroke,lit){
      var Q=pts.map(P),z=0;Q.forEach(function(q){z+=q[2]});z/=Q.length;
      items.push({z:z,f:function(){ctx.beginPath();Q.forEach(function(q,i){if(i)ctx.lineTo(q[0],q[1]);else ctx.moveTo(q[0],q[1])});ctx.closePath();ctx.fillStyle=lit?lit:col(c,alpha===undefined?1:alpha);ctx.fill();if(stroke){ctx.strokeStyle=col(stroke);ctx.lineWidth=1;ctx.stroke()}}});
    };
    S.floor=function(pts,c,alpha,stroke){var Q=pts.map(P);items.push({z:-2e6,f:function(){ctx.beginPath();Q.forEach(function(q,i){if(i)ctx.lineTo(q[0],q[1]);else ctx.moveTo(q[0],q[1])});ctx.closePath();ctx.fillStyle=col(c,alpha===undefined?1:alpha);ctx.fill();if(stroke){ctx.strokeStyle=col(stroke);ctx.lineWidth=1;ctx.stroke()}}})};
    S.sphere=function(c0,R,c,glow){
      var p=P(c0),r=Math.max(1.5,R*sc*p[3]);
      items.push({z:p[2],f:function(){
        var g=ctx.createRadialGradient(p[0]-r*0.35,p[1]-r*0.38,r*0.08,p[0],p[1],r);
        g.addColorStop(0,shade(c,1.65));g.addColorStop(0.55,shade(c,1));g.addColorStop(1,shade(c,0.55));
        ctx.beginPath();ctx.arc(p[0],p[1],r,0,6.2832);ctx.fillStyle=g;ctx.fill();
        if(glow){ctx.beginPath();ctx.arc(p[0],p[1],r*1.6,0,6.2832);ctx.fillStyle=col(c,0.18);ctx.fill()}
      }});
    };
    S.shadow=function(c0,R,y){
      var g=[c0[0],y,c0[2]],p=P(g),rx=R*sc*p[3];
      items.push({z:-1e6,f:function(){ctx.beginPath();ctx.ellipse(p[0],p[1],rx,Math.max(1,rx*Math.abs(sp)),0,0,6.2832);ctx.fillStyle=col('ink',0.2);ctx.fill()}});
    };
    S.rod=function(a,b,R,c){
      var A=P(a),B=P(b),dx=B[0]-A[0],dy=B[1]-A[1],L=Math.sqrt(dx*dx+dy*dy)||1,nx=-dy/L,ny=dx/L,w=Math.max(2,R*sc*(A[3]+B[3]));
      items.push({z:(A[2]+B[2])/2,f:function(){
        var g=ctx.createLinearGradient(A[0]+nx*w/2,A[1]+ny*w/2,A[0]-nx*w/2,A[1]-ny*w/2);
        g.addColorStop(0,shade(c,1.5));g.addColorStop(0.5,shade(c,1));g.addColorStop(1,shade(c,0.6));
        ctx.beginPath();ctx.moveTo(A[0],A[1]);ctx.lineTo(B[0],B[1]);ctx.strokeStyle=g;ctx.lineWidth=w;ctx.lineCap='round';ctx.stroke();ctx.lineCap='butt';
      }});
    };
    S.box=function(c0,sz,c){
      var hx=sz[0]/2,hy=sz[1]/2,hz=sz[2]/2,v=[];
      for(var i=0;i<8;i++){v.push([c0[0]+((i&1)?hx:-hx),c0[1]+((i&2)?hy:-hy),c0[2]+((i&4)?hz:-hz)])}
      var F=[[[0,2,6,4],[-1,0,0]],[[1,3,7,5],[1,0,0]],[[0,1,5,4],[0,-1,0]],[[2,3,7,6],[0,1,0]],[[0,1,3,2],[0,0,-1]],[[4,5,7,6],[0,0,1]]];
      F.forEach(function(f){
        var n=rot(f[1][0],f[1][1],f[1][2]), lit=0.62+0.5*Math.max(0,n[0]*-0.35+n[1]*0.7+n[2]*0.6);
        var Q=f[0].map(function(i){return P(v[i])}),z=0;Q.forEach(function(q){z+=q[2]});z/=4;
        items.push({z:z,f:function(){ctx.beginPath();Q.forEach(function(q,i){if(i)ctx.lineTo(q[0],q[1]);else ctx.moveTo(q[0],q[1])});ctx.closePath();ctx.fillStyle=shade(c,lit);ctx.fill();ctx.strokeStyle=col('ink',0.35);ctx.lineWidth=0.8;ctx.stroke()}});
      });
    };
    S.glassBox=function(c0,sz){var x=c0[0],y=c0[1],z=c0[2],a=sz[0]/2,b=sz[1]/2,d=sz[2]/2,v=[[-a,-b,-d],[a,-b,-d],[a,b,-d],[-a,b,-d],[-a,-b,d],[a,-b,d],[a,b,d],[-a,b,d]];[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]].forEach(function(e){S.line([x+v[e[0]][0],y+v[e[0]][1],z+v[e[0]][2]],[x+v[e[1]][0],y+v[e[1]][1],z+v[e[1]][2]],'#7dd3fc',1.35)});};
    S.ball=function(c0,R,c){var p=P(c0),r=Math.max(2.5,R*sc*p[3]);items.push({z:p[2],f:function(){var g=ctx.createRadialGradient(p[0]-r*.35,p[1]-r*.35,r*.1,p[0],p[1],r);g.addColorStop(0,shade(c,1.6));g.addColorStop(.6,shade(c,1));g.addColorStop(1,shade(c,.55));ctx.beginPath();ctx.arc(p[0],p[1],r,0,6.2832);ctx.fillStyle=g;ctx.fill()}})};
    S.text=function(p,s,c,size,al,bold){
      var A=P(p);items.push({z:1e7,f:function(){ctx.font=(bold?'700 ':'500 ')+(size||12)+'px '+FONT;ctx.fillStyle=col(c||'ink');ctx.textAlign=al||'center';ctx.textBaseline='middle';ctx.fillText(s,A[0],A[1])}});
    };
    S.hud=function(fx,fy,str,c,size,al,bold){items.push({z:2e7,f:function(){ctx.font=(bold?'700 ':'500 ')+(size||12)+'px '+FONT;ctx.fillStyle=col(c||'ink');ctx.textAlign=al||'left';ctx.textBaseline='middle';ctx.fillText(str,fx*W,fy*H)}})};
    S.grid=function(y,half,n,c){
      var step=2*half/n;
      for(var i=0;i<=n;i++){var u=-half+i*step;S.line2([u,y,-half],[u,y,half],c);S.line2([-half,y,u],[half,y,u],c)}
    };
    S.line2=function(a,b,c){var A=P(a),B=P(b);items.push({z:-1e6,f:function(){ctx.beginPath();ctx.moveTo(A[0],A[1]);ctx.lineTo(B[0],B[1]);ctx.strokeStyle=col(c||'line',0.8);ctx.lineWidth=1;ctx.stroke()}})};
    S.ring=function(c0,R,plane,c,w,dash,n){
      n=n||56;var pts=[];
      for(var i=0;i<n;i++){var a=i/n*6.2832,u=R*Math.cos(a),v=R*Math.sin(a);
        pts.push(plane==='xz'?[c0[0]+u,c0[1],c0[2]+v]:plane==='yz'?[c0[0],c0[1]+u,c0[2]+v]:[c0[0]+u,c0[1]+v,c0[2]])}
      S.path(pts,c,w,dash,true);
    };
    S.disc=function(c0,R,plane,c,alpha,n){
      n=n||40;var pts=[];
      for(var i=0;i<n;i++){var a=i/n*6.2832,u=R*Math.cos(a),v=R*Math.sin(a);
        pts.push(plane==='xz'?[c0[0]+u,c0[1],c0[2]+v]:plane==='yz'?[c0[0],c0[1]+u,c0[2]+v]:[c0[0]+u,c0[1]+v,c0[2]])}
      S.poly(pts,c,alpha,c);
    };
    S.axes=function(L,labels){
      S.arrow([0,0,0],[L,0,0],'muted',1.6);S.arrow([0,0,0],[0,L,0],'muted',1.6);S.arrow([0,0,0],[0,0,L],'muted',1.6);
      var lb=labels||['x','y','z'];
      S.text([L+0.12,0,0],lb[0],'muted',12,'center',true);S.text([0,L+0.12,0],lb[1],'muted',12,'center',true);S.text([0,0,L+0.12],lb[2],'muted',12,'center',true);
    };
    S.W=W;S.H=H;
    if(def.roadScene){
      S.floor([[-8,-1.28,-5],[8,-1.28,-5],[8,-1.28,5],[-8,-1.28,5]],'#65a94d',1,'#4d8b3d');
      S.floor([[-8,-1.24,-1.45],[8,-1.24,-1.45],[8,-1.24,1.45],[-8,-1.24,1.45]],'#343b43',1,'#252b31');
      for(var rx=-7.5;rx<8;rx+=1.8)S.line([rx,-1.22,0],[rx+0.9,-1.22,0],'#f8fafc',2.1);
      S.line([-8,-1.22,-1.25],[8,-1.22,-1.25],'#f8fafc',1.2);
      S.line([-8,-1.22,1.25],[8,-1.22,1.25],'#f8fafc',1.2);
      for(var tx=-7;tx<=7;tx+=3.5){S.rod([tx,-1.2,-3.1],[tx,-0.25,-3.1],0.09,'#76502f');S.sphere([tx,-0.05,-3.1],0.72,'#31834a');S.sphere([tx-0.35,0.2,-3.2],0.48,'#459b54');}
      var obj=m.object||'car',rest=m.P.rest||0,dur=m.def.duration||8,moveT=Math.max(0,m.t-rest),span=Math.max(0.1,dur-rest),ox=-5+10*Math.min(1,moveT/span),gait=Math.sin(m.t*8);
      if(obj==='car'){
        S.shadow([ox,-1.12,0],1.02,-1.2);
        S.box([ox,-.69,0],[2.12,.48,1.02],'#c92332');
        S.box([ox-.12,-.39,0],[1.13,.52,.82],'#c92332');
        S.box([ox-.12,-.31,0],[.92,.32,.76],'#9bd0e5');
        S.box([ox+.58,-.48,0],[.48,.22,.94],'#d82b39');
        S.box([ox-.72,-.49,0],[.48,.2,.94],'#d82b39');
        S.box([ox+1.04,-.7,0],[.12,.16,.9],'#aeb9c5');
        S.box([ox-1.04,-.7,0],[.12,.16,.9],'#aeb9c5');
        S.box([ox+1.075,-.65,-.29],[.055,.12,.16],'#fff1a8');
        S.box([ox+1.075,-.65,.29],[.055,.12,.16],'#fff1a8');
        S.box([ox-1.075,-.65,-.3],[.055,.11,.15],'#ef6670');
        S.box([ox-1.075,-.65,.3],[.055,.11,.15],'#ef6670');
        [-.65,.65].forEach(function(dx){[-.49,.49].forEach(function(dz){S.sphere([ox+dx,-1.0,dz],.255,'#171b20');S.sphere([ox+dx,-1.0,dz+.018],.13,'#aeb8c2');S.sphere([ox+dx,-1.0,dz+.03],.055,'#525d69');});});
        S.box([ox+.1,-.79,0],[.68,.045,.72],'#f4d35e');
      }else if(obj==='man'){
        S.shadow([ox,-1.12,0],.38,-1.2);
        S.sphere([ox,-.13,0],.235,'#b97850');
        S.sphere([ox,-.09,.17],.075,'#252b31');
        S.rod([ox,-.34,0],[ox,-.82,0],.16,'#2563a6');
        S.box([ox,-.58,0],[.38,.5,.27],'#2563a6');
        S.rod([ox-.16,-.43,0],[ox-.29,-.63,.03+gait*.035],.075,'#b97850');
        S.rod([ox-.29,-.63,.03+gait*.035],[ox-.22-gait*.08,-.84,.03],.07,'#b97850');
        S.rod([ox+.16,-.43,0],[ox+.29,-.63,-.03-gait*.035],.075,'#b97850');
        S.rod([ox+.29,-.63,-.03-gait*.035],[ox+.22+gait*.08,-.84,-.03],.07,'#b97850');
        S.rod([ox-.1,-.82,0],[ox-.13-gait*.13,-1.03,.03],.095,'#26364b');
        S.rod([ox-.13-gait*.13,-1.03,.03],[ox-.22-gait*.2,-1.18,.03],.085,'#26364b');
        S.rod([ox+.1,-.82,0],[ox+.13+gait*.13,-1.03,-.03],.095,'#26364b');
        S.rod([ox+.13+gait*.13,-1.03,-.03],[ox+.22+gait*.2,-1.18,-.03],.085,'#26364b');
        S.box([ox-.22-gait*.2,-1.19,.09],[.28,.07,.22],'#20252b');
        S.box([ox+.22+gait*.2,-1.19,-.09],[.28,.07,.22],'#20252b');
      }else if(obj==='bike'){
        S.shadow([ox,-1.12,0],.92,-1.2);
        S.ring([ox-.66,-.94,0],.39,'xy','#20252b',5,false,40);
        S.ring([ox+.68,-.94,0],.39,'xy','#20252b',5,false,40);
        S.sphere([ox-.66,-.94,0],.075,'#aeb8c2');S.sphere([ox+.68,-.94,0],.075,'#aeb8c2');
        S.rod([ox-.66,-.94,0],[ox-.12,-.57,0],.065,'#d92f32');
        S.rod([ox-.12,-.57,0],[ox+.68,-.94,0],.065,'#d92f32');
        S.rod([ox-.66,-.94,0],[ox+.3,-.94,0],.06,'#d92f32');
        S.rod([ox+.3,-.94,0],[ox-.12,-.57,0],.06,'#d92f32');
        S.box([ox+.18,-.7,0],[.68,.25,.36],'#d92f32');
        S.box([ox-.1,-.49,0],[.42,.12,.3],'#252b31');
        S.rod([ox+.48,-.7,0],[ox+.76,-.4,0],.045,'#9ca3af');
        S.rod([ox+.76,-.4,0],[ox+.98,-.4,0],.045,'#252b31');
        S.sphere([ox+.96,-.42,0],.11,'#fff1a8');
        S.box([ox+.05,-.83,0],[.3,.2,.3],'#59616b');
        S.rod([ox-.12,-.57,0],[ox-.22,-.4,0],.045,'#252b31');
        S.rod([ox-.22,-.4,0],[ox+.05,-.4,0],.045,'#252b31');
      }
      S.arrow([-5,-1.05,1.8],[5,-1.05,1.8],'good',2.4);
      S.text([0,-.88,2.05],obj==='man'?(m.l==='hi'?'आदमी की गति':'Person motion'):obj==='bike'?(m.l==='hi'?'बाइक की गति':'Bike motion'):(m.l==='hi'?'कार की गति':'Car motion'),'ink',11,'center',true);
    }
    def.frame(S,m.t,m.P,m.l);
    items.sort(function(a,b){return a.z-b.z});
    for(var i=0;i<items.length;i++){ctx.save();items[i].f();ctx.restore()}
  }

  function size(m){
    var w=Math.max(200,Math.round(m.cv.parentNode.clientWidth)),h=Math.round(w*(m.def.h||0.78)),dpr=Math.min(2,window.devicePixelRatio||1);
    if(w!==m.w||h!==m.h||dpr!==m.dpr){m.w=w;m.h=h;m.dpr=dpr;m.cv.width=Math.round(w*dpr);m.cv.height=Math.round(h*dpr);m.cv.style.height=h+'px'}
  }
  function tick(now){
    var dt=Math.max(0,Math.min(0.05,(now-D3R.last)/1000));D3R.last=now;
    if(!D3R.COL||(++D3R.colTick%45)===0){var any=D3R.mounts[0];if(any)readCols(any.cv)}
    D3R.mounts=D3R.mounts.filter(function(m){return m.cv.isConnected});
    D3R.mounts.forEach(function(m){
      size(m);
      if(m.play){m.t+=dt;var dur=m.def.duration||m.P.T||10;if(m.t>dur)m.t=0;var tr=m.cv.parentNode.querySelector('[data-d3-time]'),to=m.cv.parentNode.querySelector('[data-d3-time-label]');if(tr)tr.value=String(m.t);if(to)to.textContent=m.t.toFixed(2)+' s';}
      if(m.def.spin&&!m.drag&&m.play)m.yaw+=dt*0.3;
      updateEngineAudio(m);
      render(m);
    });
    if(D3R.mounts.length){requestAnimationFrame(tick)}else{D3R.running=false}
  }
  function start(){if(!D3R.running){D3R.running=true;D3R.last=performance.now();requestAnimationFrame(tick)}}

  window.d3HTML=function(name){
    var rt=window.VENU_RUNTIME;
    var d=window.VENU_D3[name];if(!d)return '';
    var tp=(d.params||[]).filter(function(p){return p.k==='T'})[0],timelineMax=d.duration||(tp&&tp.val)||10;
    var pars=(d.params||[]).map(function(p){
      return '<div class="d3control"><label class="d3p"><span>'+(rt.lang==='hi'?p.hi:p.en)+'</span><input type="range" data-k="'+p.k+'" min="'+p.min+'" max="'+p.max+'" step="'+(p.step||1)+'" value="'+p.val+'"><output>'+p.val+(p.unit||'')+'</output></label><div class="d3stepper" aria-label="'+(rt.lang==='hi'?'एक-एक चरण में मान बदलें':'Adjust by one step')+'"><button type="button" data-d3step="-1" data-k="'+p.k+'" aria-label="'+(rt.lang==='hi'?'एक चरण घटाएँ':'Decrease one step')+'">−</button><span>'+(rt.lang==='hi'?'एक चरण':'1 step')+'</span><button type="button" data-d3step="1" data-k="'+p.k+'" aria-label="'+(rt.lang==='hi'?'एक चरण बढ़ाएँ':'Increase one step')+'">+</button></div></div>';
    }).join('');
    return '<div class="d3" data-d3="'+name+'"><canvas class="d3c" role="img" aria-label="'+rt.esc(rt.lang==='hi'?(d.hi||name):(d.en||name))+'"></canvas>'+(d.objectPicker?'<div class="d3object"><b>'+(rt.lang==='hi'?'3D वस्तु चुनें':'Choose 3D object')+'</b><div class="d3object-options"><button type="button" data-object="car" aria-pressed="true">🚗 '+(rt.lang==='hi'?'कार':'Car')+'</button><button type="button" data-object="man" aria-pressed="false">🚶 '+(rt.lang==='hi'?'आदमी':'Man')+'</button><button type="button" data-object="bike" aria-pressed="false">🏍️ '+(rt.lang==='hi'?'बाइक':'Bike')+'</button></div></div>':'')
      +'<div class="d3sound"><button type="button" class="btn sm" data-d3-sound aria-pressed="false">'+(rt.lang==='hi'?'🔇 ध्वनि बंद':'🔇 Sound Off')+'</button><span class="d3hint">'+(rt.lang==='hi'?'इंजन की ध्वनि':'Engine sound')+'</span></div><div class="d3time"><label><span>'+(rt.lang==='hi'?'समय':'Time')+'</span><input type="range" data-d3-time min="0" max="'+timelineMax+'" step="0.01" value="0" aria-label="'+(rt.lang==='hi'?'समय आगे-पीछे करें':'Scrub animation time')+'"><output data-d3-time-label>0.00 s</output></label></div>'
      +'<div class="d3bar"><button type="button" class="btn sm" data-d3a="play">'+rt.t(rt.U.pauseW)+'</button><button type="button" class="btn sm" data-d3a="reset">'+rt.t(rt.U.resetW)+'</button><span class="d3hint">'+rt.t(rt.U.dragHint)+'</span></div>'+'<div class="d3camera" role="group" aria-label="'+(rt.lang==='hi'?'कैमरा दृश्य':'Camera views')+'"><button type="button" class="btn sm" data-d3a="front" aria-label="'+(rt.lang==='hi'?'सामने का दृश्य':'Front view')+'">'+(rt.lang==='hi'?'सामने':'Front')+'</button><button type="button" class="btn sm" data-d3a="side" aria-label="'+(rt.lang==='hi'?'बगल का दृश्य':'Side view')+'">'+(rt.lang==='hi'?'बगल':'Side')+'</button><button type="button" class="btn sm" data-d3a="center" aria-label="'+(rt.lang==='hi'?'केंद्रित दृश्य':'Centered view')+'">'+(rt.lang==='hi'?'केंद्र':'Center')+'</button></div>'+'<div class="d3zoom" role="group" aria-label="'+(rt.lang==='hi'?'3D ज़ूम नियंत्रण':'3D zoom controls')+'"><button type="button" class="btn sm" data-zoom-out aria-label="'+(rt.lang==='hi'?'ज़ूम कम करें':'Zoom out')+'">−</button><input type="range" data-zoom-range min="0.2" max="8" step="0.1" value="'+(d.view&&d.view.zoom||1)+'" aria-label="'+(rt.lang==='hi'?'ज़ूम स्तर':'Zoom level')+'"><button type="button" class="btn sm" data-zoom-in aria-label="'+(rt.lang==='hi'?'ज़ूम बढ़ाएँ':'Zoom in')+'">+</button><output data-zoom-label>'+(d.view&&d.view.zoom||1).toFixed(1)+'×</output></div>'
      +(pars?'<div class="d3pars">'+pars+'</div>':'')+'</div>';
  };
  window.mount3d=function(root){
    var rt=window.VENU_RUNTIME;
    if(typeof root.querySelectorAll!=='function')return;
    var nodes=root.querySelectorAll('.d3[data-d3]');
    for(var i=0;i<nodes.length;i++){(function(el){
      var def=window.VENU_D3[el.getAttribute('data-d3')];if(!def)return;
      var cv=el.querySelector('canvas'),v=def.view||{yaw:-0.6,pitch:0.32,zoom:1};
      var m={cv:cv,ctx:cv.getContext('2d'),def:def,w:0,h:0,dpr:1,yaw:v.yaw,pitch:v.pitch,zoom:v.zoom||1,panX:0,panY:0,t:0,play:!rt.reduce,drag:false,P:{},l:rt.lang,object:'car',soundOn:false,audio:null};
      (def.params||[]).forEach(function(p){m.P[p.k]=p.val});
      var pb=el.querySelector('[data-d3a="play"]');
      function pl(){pb.textContent=m.play?rt.t(rt.U.pauseW):rt.t(rt.U.playW)}
      pl();
      pb.addEventListener('click',function(){m.play=!m.play;pl()});
      var soundBtn=el.querySelector('[data-d3-sound]');
      function soundUI(){soundBtn.textContent=m.soundOn?(rt.lang==='hi'?'🔊 ध्वनि चालू':'🔊 Sound On'):(rt.lang==='hi'?'🔇 ध्वनि बंद':'🔇 Sound Off');soundBtn.setAttribute('aria-pressed',String(m.soundOn));}
      soundBtn.addEventListener('click',function(){m.soundOn=!m.soundOn;if(m.soundOn&&!m.audio)m.audio=createEngineAudio(m);if(m.audio&&m.audio.ctx.state==='suspended')m.audio.ctx.resume();soundUI();updateEngineAudio(m);});
      soundUI();
      function camera(yaw,pitch,name){m.yaw=yaw;m.pitch=pitch;m.panX=0;m.panY=0;el.setAttribute('data-camera-view',name);if(!m.play)render(m);}
      el.setAttribute('data-camera-view','center');
      el.querySelector('[data-d3a="front"]').addEventListener('click',function(){camera(0,0.16,'front')});
      el.querySelector('[data-d3a="side"]').addEventListener('click',function(){camera(Math.PI/2,0.16,'side')});
      el.querySelector('[data-d3a="center"]').addEventListener('click',function(){camera(v.yaw,v.pitch,'center')});
      function zoomUI(){var zr=el.querySelector('[data-zoom-range]'),zo=el.querySelector('[data-zoom-label]');if(zr)zr.value=String(m.zoom);if(zo)zo.textContent=m.zoom.toFixed(1)+'×';}function timeUI(){var tr=el.querySelector('[data-d3-time]'),to=el.querySelector('[data-d3-time-label]');if(tr)tr.value=String(Math.min(+tr.max,m.t));if(to)to.textContent=m.t.toFixed(2)+' s';}function setZoom(z,ax,ay){var old=m.zoom,n=Math.max(0.2,Math.min(8,z));if(ax!==undefined&&ay!==undefined&&old!==n){var r=n/old;m.panX+=(ax-m.w/2-m.panX)*(1-r);m.panY+=(m.h/2+m.panY-ay)*(r-1);}m.zoom=n;zoomUI();if(!m.play)render(m);}el.querySelector('[data-zoom-in]').addEventListener('click',function(){setZoom(m.zoom+0.1)});el.querySelector('[data-zoom-out]').addEventListener('click',function(){setZoom(m.zoom-0.1)});el.querySelector('[data-zoom-range]').addEventListener('input',function(e){setZoom(+e.target.value)});el.querySelector('[data-d3-time]').addEventListener('input',function(e){m.t=+e.target.value;m.play=false;pl();timeUI();render(m)});el.querySelector('[data-d3a="reset"]').addEventListener('click',function(){m.yaw=v.yaw;m.pitch=v.pitch;m.panX=0;m.panY=0;m.t=0;updateEngineAudio(m);el.setAttribute('data-camera-view','center');setZoom(v.zoom||1);timeUI()});
      var inp=el.querySelectorAll('input[type=range][data-k]');
      for(var j=0;j<inp.length;j++){(function(r){r.addEventListener('input',function(){m.P[r.getAttribute('data-k')]=+r.value;if(r.getAttribute('data-k')==='T'){var tr=el.querySelector('[data-d3-time]');if(tr){tr.max=String(m.def.duration||m.P.T||10);if(m.t>+tr.max)m.t=+tr.max;timeUI();}}var o=r.parentNode.querySelector('output');var pp=def.params.filter(function(q){return q.k===r.getAttribute('data-k')})[0];if(o)o.textContent=r.value+((pp&&pp.unit)||'');if(!m.play)render(m)})})(inp[j])}
      el.querySelectorAll('[data-d3step]').forEach(function(btn){btn.addEventListener('click',function(){var key=btn.getAttribute('data-k'),dir=+btn.getAttribute('data-d3step'),r=el.querySelector('input[data-k="'+key+'"]');if(!r)return;var step=+(r.step||1),min=+(r.min||0),max=+(r.max||100),next=Math.max(min,Math.min(max,+(r.value)+dir*step));r.value=String(+next.toFixed(8));r.dispatchEvent(new Event('input',{bubbles:true}));});});
      el.querySelectorAll('[data-object]').forEach(function(btn){btn.addEventListener('click',function(){m.object=btn.getAttribute('data-object');updateEngineAudio(m);el.querySelectorAll('[data-object]').forEach(function(b){b.setAttribute('aria-pressed',String(b===btn))});render(m);});});
      var ptrs={},pd=0;
      cv.addEventListener('pointerdown',function(e){try{cv.setPointerCapture(e.pointerId)}catch(x){}ptrs[e.pointerId]=[e.clientX,e.clientY];m.drag=true;pd=0});
      cv.addEventListener('pointermove',function(e){
        var o=ptrs[e.pointerId];if(!o)return;
        var ids=Object.keys(ptrs);
        if(ids.length===2){
          var a=ptrs[ids[0]],b=ptrs[ids[1]],d0=Math.hypot(a[0]-b[0],a[1]-b[1]);
          ptrs[e.pointerId]=[e.clientX,e.clientY];
          a=ptrs[ids[0]];b=ptrs[ids[1]];var d1=Math.hypot(a[0]-b[0],a[1]-b[1]);
          if(d0>0){var rect=cv.getBoundingClientRect(),ax=(a[0]+b[0])/2-rect.left,ay=(a[1]+b[1])/2-rect.top;setZoom(m.zoom*d1/d0,ax,ay);}
        }else{
          m.yaw+=(e.clientX-o[0])*0.011;m.pitch=Math.max(-1.45,Math.min(1.45,m.pitch+(e.clientY-o[1])*0.011));
          ptrs[e.pointerId]=[e.clientX,e.clientY];
        }
        if(!m.play)render(m);
      });
      var up=function(e){delete ptrs[e.pointerId];if(!Object.keys(ptrs).length)m.drag=false};
      cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
      cv.addEventListener('wheel',function(e){e.preventDefault();var rect=cv.getBoundingClientRect();setZoom(m.zoom*(e.deltaY<0?1.1:0.91),e.clientX-rect.left,e.clientY-rect.top);if(!m.play)render(m)},{passive:false});
      if(!D3R.COL)readCols(cv);
      size(m);render(m);
      D3R.mounts.push(m);
    })(nodes[i])}
    if(D3R.mounts.length){start()}
  };
})();
