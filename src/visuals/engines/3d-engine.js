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
  function updateDriveUI(m){
    if(!m.drive||!m.el)return;
    var root=m.el,d=m.drive;
    function put(key,value){var node=root.querySelector('[data-drive="'+key+'"]');if(node)node.textContent=value;}
    put('speed',Math.abs(d.speed).toFixed(1)+' m/s  ·  '+(Math.abs(d.speed)*3.6).toFixed(1)+' km/h');
    put('velocity',(d.speed>0?'+':'')+d.speed.toFixed(1)+' m/s');
    put('acceleration',(d.acceleration>0?'+':'')+d.acceleration.toFixed(2)+' m/s²');
    put('displacement',(d.displacement>0?'+':'')+d.displacement.toFixed(2)+' m');
    put('distance',d.distance.toFixed(2)+' m');
    put('time',d.elapsed.toFixed(2)+' s');
    var inReverse=d.gear==='R';var gear=root.querySelector('[data-drive-gear-label]');if(gear)gear.textContent=inReverse?'R':'F';root.querySelectorAll('[data-drive-gear]').forEach(function(button){button.setAttribute('aria-pressed',String(button.getAttribute('data-drive-gear')===d.gear));});
    var gearTxt=d.gear==='R'?'R':(d.gear==='N'?'N':(d.gear==='1'?'1':(d.gear==='2'?'2':(d.gear==='3'?'3':'1'))));
    if(gear)gear.textContent=gearTxt;
    var status=root.querySelector('[data-drive-status]');if(status)status.textContent=m.l==='hi'?(d.brake?'ब्रेक लग रहा है':(inReverse?'रिवर्स':(d.gear==='N'?'न्यूट्रल (मुक्त)':(d.throttle?'गति बढ़ रही है':'मुक्त गति')))):(d.brake?'Braking':(inReverse?'Reverse':(d.gear==='N'?'Neutral (Coasting)':(d.throttle?'Accelerating':'Coasting'))));
    drawDriveGraphs(m);
  }
  function drawDriveGraphs(m){
    if(!m.el||!m.drive)return;
    var cv=m.el.querySelector('.d3-car-graphs');if(!cv)return;
    var ctx=cv.getContext('2d');if(!ctx)return;
    var W=600,H=140;
    if(cv.width!==W)cv.width=W;if(cv.height!==H)cv.height=H;
    ctx.clearRect(0,0,W,H);
    ctx.fillStyle='#f8fafc';ctx.fillRect(0,0,W,H);
    var hist=m.drive.history||[];
    if(m.drive.mode==='auto'&&m.t>0){
      var av=Number(m.P.v)||4,aa=Number(m.P.a)||0;
      hist=[];for(var k=0;k<=24;k++){var tt=(m.t*k)/24;hist.push({t:tt,x:av*tt+0.5*aa*tt*tt,v:av+aa*tt,a:aa});}
    }
    var panels=[
      {key:'x',label:m.l==='hi'?'स्थिति x (m)':'Position x (m)',col:'#2563eb',x0:8,w:186},
      {key:'v',label:m.l==='hi'?'वेग v (m/s)':'Velocity v (m/s)',col:'#059669',x0:206,w:186},
      {key:'a',label:m.l==='hi'?'त्वरण a (m/s²)':'Accel a (m/s²)',col:'#d97706',x0:404,w:188}
    ];
    panels.forEach(function(pn){
      ctx.fillStyle='#ffffff';ctx.strokeStyle='#cbd5e1';ctx.lineWidth=1;
      ctx.fillRect(pn.x0,6,pn.w,H-12);ctx.strokeRect(pn.x0,6,pn.w,H-12);
      ctx.fillStyle='#0f172a';ctx.font='bold 11px system-ui';ctx.fillText(pn.label,pn.x0+8,20);
      var gx=pn.x0+10,gy=26,gw=pn.w-20,gh=H-42,mid=gy+gh/2;
      ctx.strokeStyle='#e2e8f0';ctx.beginPath();ctx.moveTo(gx,mid);ctx.lineTo(gx+gw,mid);ctx.moveTo(gx,gy);ctx.lineTo(gx,gy+gh);ctx.stroke();
      if(hist.length<2){ctx.fillStyle='#64748b';ctx.font='10px system-ui';ctx.fillText('0.0',gx+4,mid-4);return;}
      var maxAbs=1;
      hist.forEach(function(pt){var av=Math.abs(pt[pn.key]||0);if(av>maxAbs)maxAbs=av;});
      ctx.strokeStyle=pn.col;ctx.lineWidth=2;ctx.beginPath();
      hist.forEach(function(pt,idx){
        var px=gx+(idx/(hist.length-1))*gw;
        var py=mid-((pt[pn.key]||0)/maxAbs)*(gh*0.44);
        if(idx===0)ctx.moveTo(px,py);else ctx.lineTo(px,py);
      });
      ctx.stroke();
      var cur=hist[hist.length-1][pn.key]||0;
      ctx.fillStyle=pn.col;ctx.font='bold 10.5px system-ui';ctx.fillText(cur.toFixed(1),pn.x0+pn.w-38,20);
    });
  }
  function updateEngineAudio(m){
    var bike=m.object==='bike',car=m.object==='car',audible=m.soundOn&&(bike||car);
    var manual=m.drive&&m.drive.mode==='manual';
    var moving=manual?Math.abs(m.drive.speed)>0.08:(m.play&&m.t>(m.P.rest||0));
    var manifest=window.VENU_MOTION_MODELS||{},audioMap=manifest.audio||{};
    var source=bike?audioMap.bike:audioMap.car;
    // Do not fetch engine audio for stationary models or when the sound toggle is off.
    // This avoids repeated network requests while users browse/switch 3D objects.
    if(!audible||!moving||!source){
      if(m.sampleAudio)m.sampleAudio.pause();
      return;
    }
    if(!m.sampleAudio){
      m.sampleAudio=new Audio();
      m.sampleAudio.loop=true;
      m.sampleAudio.preload='none';
    }
    var resolvedSource=new URL(source,document.baseURI).href;
    if(m.sampleAudio.src!==resolvedSource){
      m.sampleAudio.pause();
      m.sampleAudio.src=resolvedSource;
      m.sampleAudio.preload='auto';
      m.sampleAudio.load();
    }
    var speed=manual?Math.abs(m.drive.speed):Math.max(0.5,Math.abs(Number(m.P.v)||4));
    m.sampleAudio.playbackRate=Math.max(0.72,Math.min(1.65,0.78+speed/24));
    m.sampleAudio.volume=0.82;
    var playPromise=m.sampleAudio.play();
    if(playPromise&&playPromise.catch)playPromise.catch(function(error){console.warn('[VenuJEE] Engine audio could not start:',error);});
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
    if(def.houseScene){
      S.floor([[-7,-1.28,-6],[7,-1.28,-6],[7,-1.28,6],[-7,-1.28,6]],'#78b85a',1,'#4b9141');
      for(var gx=-6.5;gx<7;gx+=.48){for(var gz=-5.5;gz<6;gz+=.72){S.line([gx,-1.255,gz],[gx+.055,-1.17,gz+.025],(gx+gz)%2?'#4b9141':'#5b9f45',1);}}
      S.box([-2.35,-.28,-1.05],[2.25,1.95,1.45],'#e8d6b6');
      S.poly([[-3.62,.72,-1.82],[-2.35,1.72,-1.82],[-1.08,.72,-1.82]],'#9b3e32',1,'#713329');
      S.poly([[-3.62,.72,-.28],[-2.35,1.72,-.28],[-1.08,.72,-.28]],'#b54c3d',1,'#713329');
      S.box([-2.35,-.68,-1.795],[.48,1.15,.055],'#79513a');
      S.box([-3.02,-.12,-1.805],[.52,.52,.06],'#8dc8df');S.box([-1.68,-.12,-1.805],[.52,.52,.06],'#8dc8df');
      S.line([-3.28,-.12,-1.76],[-2.76,-.12,-1.76],'#f4eee0',3);S.line([-3.02,-.38,-1.76],[-3.02,.14,-1.76],'#f4eee0',3);
      S.line([-1.94,-.12,-1.76],[-1.42,-.12,-1.76],'#f4eee0',3);S.line([-1.68,-.38,-1.76],[-1.68,.14,-1.76],'#f4eee0',3);
      var px=.25,gy=-1.2;S.shadow([px,gy,0],.34,-1.27);
      S.rod([px,-.22,0],[px,-.68,0],.15,'#244f7c');S.box([px,-.43,0],[.38,.48,.28],'#244f7c');
      S.sphere([px,.02,0],.17,'#b97850');S.sphere([px,.105,-.012],.16,'#24262c');
      S.rod([px-.19,-.27,0],[px-.27,-.56,.02],.065,'#b97850');S.rod([px+.19,-.27,0],[px+.28,-.55,-.02],.065,'#b97850');
      S.rod([px-.09,-.67,0],[px-.11,-1.08,.02],.085,'#34445a');S.rod([px+.09,-.67,0],[px+.11,-1.08,-.02],.085,'#34445a');
      S.box([px-.12,-1.12,.07],[.24,.09,.25],'#242b34');S.box([px+.12,-1.12,-.07],[.24,.09,.25],'#242b34');
      var flight=Math.sqrt(8.4/9.8),q=m.t%(flight+1.2),fallY=Math.max(0,4.2-.5*9.8*Math.min(q,flight)*Math.min(q,flight));
      if(q>flight)fallY=Math.max(0,.22*Math.exp(-(q-flight)*3.4));
      S.line([1.75,3.9,.1],[1.75,-1.12,.1],'muted',1,true);S.ball([1.75,-1.08+fallY,.1],.22,'#e6a52e',true);
      S.text([-2.35,1.95,-1.05],m.l==='hi'?'घर':'HOUSE','ink',10,'center',true);
      S.hud(.5,.9,m.l==='hi'?'ऊपर से गिरती गेंद · गुरुत्वाकर्षण':'Ball falling from above · gravity','accent',12,'center',true);
    }else if(def.roadScene){
      // Roadside outdoor set: visible asphalt, lane markings, grass verges and trees.
      S.floor([[-12,-1.28,-7],[12,-1.28,-7],[12,-1.28,7],[-12,-1.28,7]],'#70ad55',1,'#4c8e40');
      S.floor([[-12,-1.245,-1.72],[12,-1.245,-1.72],[12,-1.245,1.72],[-12,-1.245,1.72]],'#303943',1,'#202a32');
      S.floor([[-12,-1.23,-1.82],[12,-1.23,-1.82],[12,-1.23,-1.68],[-12,-1.23,-1.68]],'#c7cdd0',1);
      S.floor([[-12,-1.23,1.68],[12,-1.23,1.68],[12,-1.23,1.82],[-12,-1.23,1.82]],'#c7cdd0',1);
      for(var rx=-11.5;rx<12;rx+=2)S.floor([[rx,-1.228,-.045],[rx+.98,-1.228,-.045],[rx+.98,-1.228,.045],[rx,-1.228,.045]],'#f7f5df',1);
      for(var gx=-11;gx<=11;gx+=1.05){[-4,-3.1,3.1,4].forEach(function(gz){S.line([gx,-1.26,gz],[gx+.08,-1.13,gz+.04],'#4b8f42',1);});}
      for(var tx=-10;tx<=10;tx+=3.35){[-3.25,3.25].forEach(function(tz){S.rod([tx,-1.22,tz],[tx,-.38,tz],.095,'#76502f');S.sphere([tx,-.12,tz],.66,'#287a42');S.sphere([tx-.28,.12,tz+.08],.43,'#3b9650');S.sphere([tx+.28,.06,tz-.08],.45,'#348b48');});}
      S.sphere([-8,1.7,-6.4],2.1,'#8dbd79');S.sphere([-4,1.55,-6.8],1.65,'#9bc985');S.sphere([6,1.65,-6.5],2,'#8dbd79');S.sphere([9,1.8,-6.8],1.55,'#9bc985');
      var obj=m.object||'car',rest=m.P.rest||0,dur=m.def.duration||8,moveT=Math.max(0,m.t-rest),span=Math.max(.1,dur-rest),ox=m.drive&&m.drive.mode==='manual'?m.drive.sceneX:-5+10*Math.min(1,moveT/span),gait=Math.sin((m.drive&&m.drive.mode==='manual'?m.drive.elapsed:m.t)*8),wheelPhase=m.drive&&m.drive.mode==='manual'?-m.drive.displacement/.285:-m.t*3.8;
      S.sceneObject=true;
      function spokes(wx,wy,wz,R,phase){
        for(var wi=0;wi<8;wi++){var wa=wi*Math.PI/4+phase;S.line([wx,wy,wz],[wx,wy+Math.cos(wa)*R,wz+Math.sin(wa)*R],'#aeb8c2',1.05);}
      }
      if(obj==='car'){
        S.shadow([ox,-1.12,0],1.18,-1.2);
        S.box([ox,-.78,0],[2.55,.42,1.08],'#171d26');S.box([ox+.08,-.66,0],[2.28,.43,1.02],'#b51f2b');
        S.box([ox+.56,-.49,0],[.94,.49,.91],'#a91e2a');S.box([ox-.48,-.48,0],[.82,.48,.91],'#b51f2b');
        S.box([ox+.02,-.285,0],[1.43,.055,.94],'#202a35');S.box([ox+.02,-.27,0],[1.25,.035,.86],'#83b8cc');
        S.box([ox+1.22,-.73,0],[.14,.23,1.12],'#8b929b');S.box([ox-1.22,-.73,0],[.14,.23,1.12],'#555d68');
        S.box([ox+1.292,-.65,-.34],[.035,.13,.23],'#fff1b5');S.box([ox+1.292,-.65,.34],[.035,.13,.23],'#fff1b5');
        S.box([ox-1.292,-.66,-.34],[.035,.12,.23],'#ef515a');S.box([ox-1.292,-.66,.34],[.035,.12,.23],'#ef515a');
        [-.78,.78].forEach(function(wx){[-.56,.56].forEach(function(wz){S.ring([ox+wx,-.94,wz],.285,'yz','#111820',5,false,40);S.disc([ox+wx,-.94,wz],.17,'yz','#aeb8c2',1,32);S.ring([ox+wx,-.94,wz],.105,'yz','#59636e',2,false,24);spokes(ox+wx,-.94,wz,.16,wheelPhase);});});
        S.box([ox+.2,-.89,0],[.72,.12,.7],'#c4c9cc');S.text([ox,-.04,1],'MUSTANG GT','ink',9,'center',true);
      }else if(obj==='man'){
        S.shadow([ox,-1.12,0],.45,-1.2);S.rod([ox,-.34,0],[ox,-.78,0],.17,'#1d4774');S.box([ox,-.56,0],[.42,.47,.3],'#234f7d');
        S.sphere([ox,-.12,0],.205,'#b97850');S.sphere([ox,-.045,-.015],.19,'#24262c');
        S.rod([ox-.21,-.4,0],[ox-.32,-.62,.035+gait*.055],.07,'#b97850');S.rod([ox-.32,-.62,.035+gait*.055],[ox-.25-gait*.06,-.79,.04],.065,'#b97850');
        S.rod([ox+.21,-.4,0],[ox+.32,-.62,-.035-gait*.055],.07,'#b97850');S.rod([ox+.32,-.62,-.035-gait*.055],[ox+.25+gait*.06,-.79,-.04],.065,'#b97850');
        S.rod([ox-.11,-.79,0],[ox-.15-gait*.13,-1.02,.035],.092,'#26364b');S.rod([ox-.15-gait*.13,-1.02,.035],[ox-.24-gait*.18,-1.17,.035],.075,'#aeb7c0');
        S.rod([ox+.11,-.79,0],[ox+.15+gait*.13,-1.02,-.035],.092,'#26364b');S.rod([ox+.15+gait*.13,-1.02,-.035],[ox+.24+gait*.18,-1.17,-.035],.075,'#aeb7c0');
        S.box([ox-.24-gait*.18,-1.19,.1],[.29,.075,.22],'#20252b');S.box([ox+.24+gait*.18,-1.19,-.1],[.29,.075,.22],'#20252b');
      }else if(obj==='bike'){
        S.shadow([ox,-1.12,0],1.05,-1.2);S.ring([ox-.72,-.91,0],.39,'yz','#111820',5,false,48);S.ring([ox+.72,-.91,0],.39,'yz','#111820',5,false,48);
        S.disc([ox-.72,-.91,0],.25,'yz','#aeb8c2',1,36);S.disc([ox+.72,-.91,0],.25,'yz','#aeb8c2',1,36);spokes(ox-.72,-.91,0,.23,m.drive&&m.drive.mode==='manual'?-m.drive.displacement/.39:-m.t*5);spokes(ox+.72,-.91,0,.23,m.drive&&m.drive.mode==='manual'?-m.drive.displacement/.39:-m.t*5);
        S.rod([ox-.72,-.91,0],[ox-.12,-.55,0],.055,'#c6cbd0');S.rod([ox-.12,-.55,0],[ox+.72,-.91,0],.055,'#c6cbd0');
        S.rod([ox-.72,-.91,0],[ox+.25,-.91,0],.05,'#d5d9dc');S.rod([ox+.25,-.91,0],[ox-.12,-.55,0],.05,'#d5d9dc');
        S.rod([ox+.72,-.91,0],[ox+.38,-.45,0],.055,'#9da6ad');S.rod([ox+.38,-.45,0],[ox+.52,-.28,0],.045,'#252b31');
        S.box([ox+.02,-.67,0],[.58,.34,.42],'#bd3035');S.sphere([ox+.02,-.73,0],.18,'#59616b');S.box([ox-.42,-.48,0],[.42,.13,.34],'#242a31');
        S.rod([ox-.4,-.84,.22],[ox+.4,-.84,.22],.035,'#c7cbd0');S.rod([ox-.38,-.84,-.22],[ox+.4,-.84,-.22],.035,'#c7cbd0');
        S.sphere([ox+.86,-.36,0],.115,'#fff0b2');S.rod([ox+.22,-.68,.23],[ox+.5,-.78,.23],.045,'#aeb8c2');
        // Helmeted rider seated forward over the cafe-racer tank.
        S.rod([ox-.12,-.42,0],[ox+.2,-.63,0],.13,'#252f3c');S.rod([ox+.2,-.63,0],[ox+.48,-.55,0],.09,'#252f3c');
        S.sphere([ox-.23,-.31,0],.19,'#e4a72e');S.sphere([ox-.23,-.31,.025],.15,'#263746');
        S.rod([ox-.04,-.46,.1],[ox+.46,-.37,.12],.055,'#303d4b');S.rod([ox+.46,-.37,.12],[ox+.66,-.35,.08],.045,'#303d4b');
        S.rod([ox-.06,-.46,-.1],[ox+.46,-.37,-.12],.055,'#303d4b');
      }
      if(m.drive&&m.drive.mode==='manual'&&obj!=='man'){
        var vv=m.drive.speed,aa=m.drive.acceleration,base=[ox,.28,.72];
        if(Math.abs(m.drive.displacement)>.02){
          S.line([-5,-1.02,1.05],[ox,-1.02,1.05],'gold',3);
          S.arrow([-5,-.78,1.05],[ox,-.78,1.05],'phys',2);
          S.text([(ox-5)/2,-.55,1.12],'Δx  '+m.drive.displacement.toFixed(1)+' m','phys',9,'center',true);
        }
        if(Math.abs(vv)>.08)S.arrow(base,[ox+(vv>0?1:-1)*Math.min(1.35,.45+Math.abs(vv)*.035),.28,.72],'good',4);
        if(Math.abs(aa)>.08)S.arrow([ox,.72,.72],[ox+(aa>0?1:-1)*Math.min(1.1,.35+Math.abs(aa)*.08),.72,.72],'gold',3);
        S.text([ox,.55,1.05],'v  '+vv.toFixed(1)+' m/s','good',9,'center',true);
        S.text([ox,.93,1.05],'a  '+aa.toFixed(1)+' m/s²','gold',9,'center',true);
      }
      S.hud(.5,.90,obj==='man'?(m.l==='hi'?'आदमी की गति':'Person motion'):obj==='bike'?(m.l==='hi'?'बाइक की गति':'Motorcycle motion'):(m.l==='hi'?'मसल कार':'Black muscle car'),'ink',12,'center',true);
    }
    if(!def.houseScene)def.frame(S,m.t,m.P,m.l);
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
      if(m.def.objectPicker&&m.drive&&m.drive.mode==='manual'){
        var d=m.drive,kin=window.VENU_MOTION_KINEMATICS;
        if(m.object==='man'){
          var target=(d.joystick||0)*5.5,oldMan=d.speed,deltaMan=Math.max(-7.5*dt,Math.min(7.5*dt,target-oldMan));
          d.speed=oldMan+deltaMan;d.acceleration=dt>0?deltaMan/dt:0;d.elapsed+=dt;
          var manStep=(oldMan+d.speed)*0.5*dt;d.displacement+=manStep;d.distance+=Math.abs(manStep);d.sceneX=Math.max(-10,Math.min(10,-5+d.displacement*.42));
        }else
        if(kin&&typeof kin.stepDrive==='function')kin.stepDrive(d,dt);
        else{
          var old=d.speed,acc=0;d.elapsed+=dt;
          if(d.brake){acc=old===0?0:-Math.sign(old)*7.5;}
          else if(d.throttle){acc=d.gear==='R'?-2.4:3.2;}
          else if(Math.abs(old)>0.001){acc=-Math.sign(old)*0.22;}
          d.speed=Math.max(-8,Math.min(35,old+acc*dt));if(d.brake&&old*d.speed<=0)d.speed=0;
          d.acceleration=dt>0?(d.speed-old)/dt:0;var step=(old+d.speed)*0.5*dt;
          d.displacement+=step;d.distance+=Math.abs(step);d.sceneX=Math.max(-10,Math.min(10,-5+d.displacement*.42));
        }
        m.t=d.elapsed;updateDriveUI(m);if(window.VENU_WEBGL_MODELS&&window.VENU_WEBGL_MODELS.setMotion)window.VENU_WEBGL_MODELS.setMotion(m.el,d.displacement,d.speed,d.acceleration);
      }else if(m.play){m.t+=dt;var dur=m.def.duration||m.P.T||10;if(m.t>dur)m.t=0;var tr=m.cv.parentNode.querySelector('[data-d3-time]'),to=m.cv.parentNode.querySelector('[data-d3-time-label]');if(tr)tr.value=String(m.t);if(to)to.textContent=m.t.toFixed(2)+' s';if(m.def.objectPicker){drawDriveGraphs(m);if(window.VENU_WEBGL_MODELS&&window.VENU_WEBGL_MODELS.setMotion){var autoV=Number(m.P.v)||0;window.VENU_WEBGL_MODELS.setMotion(m.el,autoV*m.t,autoV,0);}}}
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
    var tp=(d.params||[]).filter(function(p){return p.k==='T'})[0],timelineMax=d.duration||(tp&&tp.val)||10,showTimeline=d.timeline!==false;
    var pars=(d.params||[]).map(function(p){
      return '<div class="d3control"><label class="d3p"><span>'+(rt.lang==='hi'?p.hi:p.en)+'</span><input type="range" data-k="'+p.k+'" min="'+p.min+'" max="'+p.max+'" step="'+(p.step||1)+'" value="'+p.val+'"><output>'+p.val+(p.unit||'')+'</output></label><div class="d3stepper" aria-label="'+(rt.lang==='hi'?'एक-एक चरण में मान बदलें':'Adjust by one step')+'"><button type="button" data-d3step="-1" data-k="'+p.k+'" aria-label="'+(rt.lang==='hi'?'एक चरण घटाएँ':'Decrease one step')+'">−</button><span>'+(rt.lang==='hi'?'एक चरण':'1 step')+'</span><button type="button" data-d3step="1" data-k="'+p.k+'" aria-label="'+(rt.lang==='hi'?'एक चरण बढ़ाएँ':'Increase one step')+'">+</button></div></div>';
    }).join('');
    return '<div class="d3'+(d.objectPicker?' d3-real-world':'')+'" data-d3="'+name+'" data-drive-mode="auto"><div class="d3instrument"><div class="d3instrument-title">'+(rt.lang==='hi'?'गति मापक':'LIVE MOTION METERS')+'</div><div class="d3instrument-grid"><div><small>V · '+(rt.lang==='hi'?'वेग':'Velocity')+'</small><strong data-drive="velocity">0.0 m/s</strong></div><div><small>A · '+(rt.lang==='hi'?'त्वरण':'Acceleration')+'</small><strong data-drive="acceleration">0.00 m/s²</strong></div><div><small>D · '+(rt.lang==='hi'?'विस्थापन':'Displacement')+'</small><strong data-drive="displacement">0.00 m</strong></div></div></div><canvas class="d3c" role="img" aria-label="'+rt.esc(rt.lang==='hi'?(d.hi||name):(d.en||name))+'"></canvas>'+(d.objectPicker?'<section class="d3drive"><div class="d3drive-mode"><b>'+(rt.lang==='hi'?'ड्राइव मोड':'Driving mode')+'</b><div><button type="button" class="btn sm" data-drive-mode="auto" aria-pressed="true">'+(rt.lang==='hi'?'स्वचालित':'Automatic')+'</button><button type="button" class="btn sm" data-drive-mode="manual" aria-pressed="false">'+(rt.lang==='hi'?'मैनुअल':'Manual / Self')+'</button></div></div><div class="d3drive-ui" data-drive-controls><div class="d3man-joystick" data-man-joystick hidden><b>MAN MOVEMENT</b><div class="d3joy-base" data-joy-base role="application" aria-label="Drag up to walk or run; drag down to turn and move backward"><div class="d3joy-knob" data-joy-knob></div></div><small data-joy-status>Drag up to walk/run · down to turn back</small></div><div class="d3pedal-row"><button type="button" data-drive-hold="throttle" class="d3pedal d3accelerator">▲ '+(rt.lang==='hi'?'एक्सीलेरेटर · गति बढ़ाएँ':'ACCELERATOR · HOLD TO GO')+'</button><button type="button" data-drive-hold="brake" class="d3pedal d3brake">▣ '+(rt.lang==='hi'?'ब्रेक · रोकें':'BRAKE · HOLD TO STOP')+'</button></div><div class="d3gearbox"><b>'+(rt.lang==='hi'?'गियर बॉक्स और त्वरण':'GEAR BOX & ACCELERATION')+'</b><div class="d3gear-select"><button type="button" data-drive-gear="R" aria-pressed="false">⬇ R</button><button type="button" data-drive-gear="N" aria-pressed="false">○ N</button><button type="button" data-drive-gear="1" aria-pressed="true">⬆ 1</button><button type="button" data-drive-gear="2" aria-pressed="false">⬆ 2</button><button type="button" data-drive-gear="3" aria-pressed="false">⬆ 3</button></div><label class="d3p" style="margin-top:6px"><span>'+(rt.lang==='hi'?'त्वरण दर (a)':'Throttle Accel (a)')+'</span><input type="range" data-drive-accel min="1.0" max="6.0" step="0.2" value="3.2"><output data-drive-accel-out>3.2 m/s²</output></label></div><canvas class="d3-car-graphs" width="600" height="140" style="width:100%;max-width:600px;height:auto;margin:8px auto 0;display:block;border-radius:8px"></canvas><div class="d3drive-readings"><div><small>'+(rt.lang==='hi'?'गियर':'Gear')+'</small><strong data-drive-gear-label>F</strong><small data-drive-status>Coasting</small></div><div><small>'+(rt.lang==='hi'?'चाल':'Speed')+'</small><strong data-drive="speed">0.0 m/s</strong></div><div><small>'+(rt.lang==='hi'?'दूरी':'Distance')+'</small><strong data-drive="distance">0.00 m</strong></div><div><small>'+(rt.lang==='hi'?'समय':'Time')+'</small><strong data-drive="time">0.00 s</strong></div></div><p class="d3drive-note">'+(rt.lang==='hi'?'पहले F या R गियर चुनें, फिर एक्सीलेरेटर दबाकर रखें। ब्रेक दबाकर रखने से गाड़ी रुकेगी।':'Select F or R, then hold the accelerator. Hold the brake to slow down or stop.')+'</p></div><p class="d3drive-unavailable" data-drive-unavailable>'+(rt.lang==='hi'?'मैनुअल ड्राइविंग के लिए कार या बाइक चुनें।':'Choose Car or Bike to use manual driving.')+'</p></section>':'')+(d.objectPicker?'<div class="d3object"><b>'+(rt.lang==='hi'?'3D वस्तु चुनें':'Choose 3D object')+'</b><div class="d3object-options"><button type="button" data-object="car" aria-pressed="true">🚗 '+(rt.lang==='hi'?'कार':'Car')+'</button><button type="button" data-object="man" aria-pressed="false">🚶 '+(rt.lang==='hi'?'आदमी':'Man')+'</button><button type="button" data-object="bike" aria-pressed="false">🏍️ '+(rt.lang==='hi'?'बाइक':'Bike')+'</button></div></div>':'')+(d.objectPicker?'<div class="d3sound"><button type="button" class="btn sm" data-d3-sound aria-pressed="false">'+(rt.lang==='hi'?'🔇 ध्वनि बंद':'🔇 Sound Off')+'</button><span class="d3hint">'+(rt.lang==='hi'?'इंजन की ध्वनि':'Engine sound')+'</span></div>':'')+(showTimeline?'<div class="d3time"><label><span>'+(rt.lang==='hi'?'समय':'Time')+'</span><input type="range" data-d3-time min="0" max="'+timelineMax+'" step="0.01" value="0" aria-label="'+(rt.lang==='hi'?'समय आगे-पीछे करें':'Scrub animation time')+'"><output data-d3-time-label>0.00 s</output></label></div>':'')
      +'<div class="d3bar">'+(showTimeline?'<button type="button" class="btn sm" data-d3a="play">'+rt.t(rt.U.pauseW)+'</button>':'')+'<button type="button" class="btn sm" data-d3a="reset">'+rt.t(rt.U.resetW)+'</button><span class="d3hint">'+rt.t(rt.U.dragHint)+'</span></div>'+'<div class="d3camera" role="group" aria-label="'+(rt.lang==='hi'?'कैमरा दृश्य':'Camera views')+'"><button type="button" class="btn sm" data-d3a="front" aria-label="'+(rt.lang==='hi'?'सामने का दृश्य':'Front view')+'">'+(rt.lang==='hi'?'सामने':'Front')+'</button><button type="button" class="btn sm" data-d3a="side" aria-label="'+(rt.lang==='hi'?'बगल का दृश्य':'Side view')+'">'+(rt.lang==='hi'?'बगल':'Side')+'</button><button type="button" class="btn sm" data-d3a="center" aria-label="'+(rt.lang==='hi'?'केंद्रित दृश्य':'Centered view')+'">'+(rt.lang==='hi'?'केंद्र':'Center')+'</button></div>'+'<div class="d3zoom" role="group" aria-label="'+(rt.lang==='hi'?'3D ज़ूम नियंत्रण':'3D zoom controls')+'"><button type="button" class="btn sm" data-zoom-out aria-label="'+(rt.lang==='hi'?'ज़ूम कम करें':'Zoom out')+'">−</button><input type="range" data-zoom-range min="0.2" max="8" step="0.1" value="'+(d.view&&d.view.zoom||1)+'" aria-label="'+(rt.lang==='hi'?'ज़ूम स्तर':'Zoom level')+'"><button type="button" class="btn sm" data-zoom-in aria-label="'+(rt.lang==='hi'?'ज़ूम बढ़ाएँ':'Zoom in')+'">+</button><output data-zoom-label>'+(d.view&&d.view.zoom||1).toFixed(1)+'×</output></div>'
      +(pars?'<div class="d3pars">'+pars+'</div>':'')+'</div>';
  };
  window.mount3d=function(root){
    var rt=window.VENU_RUNTIME;
    if(typeof root.querySelectorAll!=='function')return;
    var nodes=root.querySelectorAll('.d3[data-d3]');
    for(var i=0;i<nodes.length;i++){(function(el){
      var def=window.VENU_D3[el.getAttribute('data-d3')];if(!def)return;
      var cv=el.querySelector('canvas'),v=def.view||{yaw:-0.6,pitch:0.32,zoom:1};
      if(cv)cv.style.display='block';
      var m={cv:cv,ctx:cv.getContext('2d'),def:def,el:el,w:0,h:0,dpr:1,yaw:v.yaw,pitch:v.pitch,zoom:v.zoom||1,panX:0,panY:0,t:0,play:def.timeline!==false&&!rt.reduce,drag:false,P:{},l:rt.lang,object:'car',soundOn:false,audio:null,sampleAudio:null,drive:{mode:'auto',gear:'1',throttle:false,brake:false,reverse:false,joystick:0,throttleAccel:3.2,speed:0,acceleration:0,distance:0,displacement:0,elapsed:0,sceneX:-5,history:[]}};
      (def.params||[]).forEach(function(p){m.P[p.k]=p.val});
      var pb=el.querySelector('[data-d3a="play"]');
      function pl(){if(pb)pb.textContent=m.play?rt.t(rt.U.pauseW):rt.t(rt.U.playW)}
      pl();
      if(pb)pb.addEventListener('click',function(){m.play=!m.play;pl()});
      var soundBtn=el.querySelector('[data-d3-sound]');
      function soundUI(){if(!soundBtn)return;soundBtn.textContent=m.soundOn?(rt.lang==='hi'?'🔊 ध्वनि चालू':'🔊 Sound On'):(rt.lang==='hi'?'🔇 ध्वनि बंद':'🔇 Sound Off');soundBtn.setAttribute('aria-pressed',String(m.soundOn));}
      if(soundBtn){soundBtn.addEventListener('click',function(){m.soundOn=!m.soundOn;if(m.soundOn&&m.sampleAudio&&m.sampleAudio.paused)m.sampleAudio.play().catch(function(){});soundUI();updateEngineAudio(m);});soundUI();}
      function camera(yaw,pitch,name){m.yaw=yaw;m.pitch=pitch;m.panX=0;m.panY=0;el.setAttribute('data-camera-view',name);if(!m.play)render(m);}
      el.setAttribute('data-camera-view','center');
      el.querySelector('[data-d3a="front"]').addEventListener('click',function(){camera(0,0.16,'front')});
      el.querySelector('[data-d3a="side"]').addEventListener('click',function(){camera(Math.PI/2,0.16,'side')});
      el.querySelector('[data-d3a="center"]').addEventListener('click',function(){camera(v.yaw,v.pitch,'center')});
      function zoomUI(){var zr=el.querySelector('[data-zoom-range]'),zo=el.querySelector('[data-zoom-label]');if(zr)zr.value=String(m.zoom);if(zo)zo.textContent=m.zoom.toFixed(1)+'×';}function timeUI(){var tr=el.querySelector('[data-d3-time]'),to=el.querySelector('[data-d3-time-label]');if(tr)tr.value=String(Math.min(+tr.max,m.t));if(to)to.textContent=m.t.toFixed(2)+' s';}function setZoom(z,ax,ay){var old=m.zoom,n=Math.max(0.2,Math.min(8,z));if(ax!==undefined&&ay!==undefined&&old!==n){var r=n/old;m.panX+=(ax-m.w/2-m.panX)*(1-r);m.panY+=(m.h/2+m.panY-ay)*(r-1);}m.zoom=n;zoomUI();if(!m.play)render(m);}el.querySelector('[data-zoom-in]').addEventListener('click',function(){setZoom(m.zoom+0.1)});el.querySelector('[data-zoom-out]').addEventListener('click',function(){setZoom(m.zoom-0.1)});el.querySelector('[data-zoom-range]').addEventListener('input',function(e){setZoom(+e.target.value)});var timeSlider=el.querySelector('[data-d3-time]');if(timeSlider)timeSlider.addEventListener('input',function(e){m.t=+e.target.value;m.play=false;pl();timeUI();if(m.def.objectPicker&&window.VENU_WEBGL_MODELS&&window.VENU_WEBGL_MODELS.setMotion){var scrubV=Number(m.P.v)||0;window.VENU_WEBGL_MODELS.setMotion(m.el,scrubV*m.t,scrubV,0);}render(m)});el.querySelector('[data-d3a="reset"]').addEventListener('click',function(){m.yaw=v.yaw;m.pitch=v.pitch;m.panX=0;m.panY=0;m.t=0;m.drive.speed=0;m.drive.acceleration=0;m.drive.distance=0;m.drive.displacement=0;m.drive.elapsed=0;m.drive.sceneX=-5;m.drive.throttle=false;m.drive.brake=false;m.drive.reverse=false;m.drive.history=[];updateDriveUI(m);if(window.VENU_WEBGL_MODELS&&window.VENU_WEBGL_MODELS.setMotion)window.VENU_WEBGL_MODELS.setMotion(m.el,0,0,0);updateEngineAudio(m);el.setAttribute('data-camera-view','center');setZoom(v.zoom||1);timeUI()});
      var inp=el.querySelectorAll('input[type=range][data-k]');
      for(var j=0;j<inp.length;j++){(function(r){r.addEventListener('input',function(){m.P[r.getAttribute('data-k')]=+r.value;if(r.getAttribute('data-k')==='T'){var tr=el.querySelector('[data-d3-time]');if(tr){tr.max=String(m.def.duration||m.P.T||10);if(m.t>+tr.max)m.t=+tr.max;timeUI();}}var o=r.parentNode.querySelector('output');var pp=def.params.filter(function(q){return q.k===r.getAttribute('data-k')})[0];if(o)o.textContent=r.value+((pp&&pp.unit)||'');if(!m.play)render(m)})})(inp[j])}
      el.querySelectorAll('[data-d3step]').forEach(function(btn){btn.addEventListener('click',function(){var key=btn.getAttribute('data-k'),dir=+btn.getAttribute('data-d3step'),r=el.querySelector('input[data-k="'+key+'"]');if(!r)return;var step=+(r.step||1),min=+(r.min||0),max=+(r.max||100),next=Math.max(min,Math.min(max,+(r.value)+dir*step));r.value=String(+next.toFixed(8));r.dispatchEvent(new Event('input',{bubbles:true}));});});
      el.querySelectorAll('[data-object]').forEach(function(btn){btn.addEventListener('click',function(){m.object=btn.getAttribute('data-object');m.t=0;updateEngineAudio(m);el.querySelectorAll('[data-object]').forEach(function(b){b.setAttribute('aria-pressed',String(b===btn))});m.drive.speed=0;m.drive.acceleration=0;m.drive.distance=0;m.drive.displacement=0;m.drive.elapsed=0;m.drive.sceneX=-5;var unavailable=el.querySelector('[data-drive-unavailable]'),driveControls=el.querySelector('[data-drive-controls]'),joystick=el.querySelector('[data-man-joystick]'),pedals=el.querySelector('.d3pedal-row'),gearbox=el.querySelector('.d3gearbox'),isManualMan=m.drive.mode==='manual'&&m.object==='man';if(unavailable)unavailable.style.display='none';if(driveControls)driveControls.style.display='';if(joystick)joystick.hidden=!isManualMan;if(pedals)pedals.style.display=isManualMan?'none':'';if(gearbox)gearbox.style.display=isManualMan?'none':'';updateDriveUI(m);if(window.VENU_WEBGL_MODELS&&window.VENU_WEBGL_MODELS.setMotion)window.VENU_WEBGL_MODELS.setMotion(m.el,0,0,0);render(m);});});
      function setDriveMode(mode){
        m.drive.mode=mode;m.drive.gear='1';m.drive.history=[];m.drive.throttle=false;m.drive.brake=false;m.drive.reverse=false;
        el.setAttribute('data-drive-mode',mode);
        el.querySelectorAll('button[data-drive-mode]').forEach(function(b){b.setAttribute('aria-pressed',String(b.getAttribute('data-drive-mode')===mode))});
        if(mode==='auto'){m.play=!rt.reduce;m.t=0;pl();timeUI();if(window.VENU_WEBGL_MODELS&&window.VENU_WEBGL_MODELS.setMotion)window.VENU_WEBGL_MODELS.setMotion(m.el,0,0,0);}
        else{m.play=false;m.t=0;m.drive.speed=0;m.drive.acceleration=0;m.drive.distance=0;m.drive.displacement=0;m.drive.elapsed=0;m.drive.sceneX=-5;pl();updateDriveUI(m);if(window.VENU_WEBGL_MODELS&&window.VENU_WEBGL_MODELS.setMotion)window.VENU_WEBGL_MODELS.setMotion(m.el,0,0,0);}
        var unavailable=el.querySelector('[data-drive-unavailable]'),driveControls=el.querySelector('[data-drive-controls]'),joystick=el.querySelector('[data-man-joystick]'),pedals=el.querySelector('.d3pedal-row'),gearbox=el.querySelector('.d3gearbox'),isManualMan=mode==='manual'&&m.object==='man';if(unavailable)unavailable.style.display='none';if(driveControls)driveControls.style.display='';if(joystick)joystick.hidden=!isManualMan;if(pedals)pedals.style.display=isManualMan?'none':'';if(gearbox)gearbox.style.display=isManualMan?'none':'';
        updateEngineAudio(m);render(m);
      }
      el.querySelectorAll('button[data-drive-mode]').forEach(function(btn){btn.addEventListener('click',function(){setDriveMode(btn.getAttribute('data-drive-mode'));});});
      var accelInp=el.querySelector('[data-drive-accel]'),accelOut=el.querySelector('[data-drive-accel-out]');if(accelInp){accelInp.addEventListener('input',function(){m.drive.throttleAccel=+accelInp.value;if(accelOut)accelOut.textContent=Number(accelInp.value).toFixed(1)+' m/s²';});}
      el.querySelectorAll('[data-drive-gear]').forEach(function(btn){btn.addEventListener('click',function(){if(m.drive.mode!=='manual')setDriveMode('manual');if(m.object==='man')return;m.drive.gear=btn.getAttribute('data-drive-gear');m.drive.throttle=false;el.querySelectorAll('[data-drive-hold="throttle"]').forEach(function(p){p.setAttribute('aria-pressed','false')});updateDriveUI(m);});});
      el.querySelectorAll('[data-drive-hold]').forEach(function(btn){
        var key=btn.getAttribute('data-drive-hold');
        function down(e){e.preventDefault();if(m.object==='man')return;if(m.drive.mode!=='manual')setDriveMode('manual');try{btn.setPointerCapture(e.pointerId)}catch(x){}m.drive[key]=true;btn.setAttribute('aria-pressed','true');}
        function up(){m.drive[key]=false;btn.setAttribute('aria-pressed','false');}
        btn.addEventListener('pointerdown',down);btn.addEventListener('pointerup',up);btn.addEventListener('pointercancel',up);btn.addEventListener('lostpointercapture',up);btn.addEventListener('pointerleave',function(e){if(e.buttons===0)up();});
        btn.addEventListener('keydown',function(e){if(e.code==='Space'||e.code==='Enter'){e.preventDefault();if(m.object==='man')return;if(m.drive.mode!=='manual')setDriveMode('manual');m.drive[key]=true;btn.setAttribute('aria-pressed','true');}});
        btn.addEventListener('keyup',up);btn.addEventListener('blur',up);
      });
      var joyBase=el.querySelector('[data-joy-base]'),joyKnob=el.querySelector('[data-joy-knob]'),joyStatus=el.querySelector('[data-joy-status]');
      if(joyBase&&joyKnob){
        var joyPointer=null;
        function moveJoy(ev){var r=joyBase.getBoundingClientRect(),dy=Math.max(-r.height*.34,Math.min(r.height*.34,ev.clientY-(r.top+r.height/2))),norm=-dy/(r.height*.34);m.drive.joystick=Math.max(-1,Math.min(1,norm));joyKnob.style.transform='translate(-50%,calc(-50% + '+(-norm*34)+'px))';if(joyStatus)joyStatus.textContent=Math.abs(norm)<.08?'Stopping':(norm<0?'Turned around · moving backward':(Math.abs(norm)>.55?'Running':'Walking'));}
        joyBase.addEventListener('pointerdown',function(ev){if(m.object!=='man')return;if(m.drive.mode!=='manual')setDriveMode('manual');joyPointer=ev.pointerId;joyBase.setPointerCapture(ev.pointerId);moveJoy(ev);});
        joyBase.addEventListener('pointermove',function(ev){if(ev.pointerId===joyPointer)moveJoy(ev);});
        function releaseJoy(ev){if(joyPointer!==null&&(!ev||ev.pointerId===joyPointer)){joyPointer=null;m.drive.joystick=0;m.drive.speed=0;m.drive.acceleration=0;joyKnob.style.transform='translate(-50%, -50%)';if(joyStatus)joyStatus.textContent='Stopped';if(window.VENU_WEBGL_MODELS&&window.VENU_WEBGL_MODELS.setMotion)window.VENU_WEBGL_MODELS.setMotion(m.el,m.drive.displacement,0,0);updateDriveUI(m);}}
        joyBase.addEventListener('pointerup',releaseJoy);joyBase.addEventListener('pointercancel',releaseJoy);joyBase.addEventListener('lostpointercapture',releaseJoy);
      }
      var unavailable=el.querySelector('[data-drive-unavailable]');if(unavailable)unavailable.style.display='none';updateDriveUI(m);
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
