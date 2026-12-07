(function(){
'use strict';
var chapters=window.VENU_CHAPTERS_DATA||[],DG=window.VENU_DG||(window.VENU_DG={}),D3=window.VENU_D3||(window.VENU_D3={});
var targets={'physics-units-dimensions':1,'physics-motion-straight-line':2,'physics-motion-in-a-plane':3,'physics-laws-of-motion':4};
function esc(x){return String(x||'').replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function kind(t){t=String(t||'').toLowerCase();
if(/vernier|caliper/.test(t))return'vernier';if(/screw gauge|micrometer|backlash/.test(t))return'screw';if(/pendulum/.test(t))return'pendulum';if(/projectile/.test(t))return'projectile';if(/circular|centripetal|banked road|conical/.test(t))return'circular';if(/vector|component|resultant|dot product|cross product/.test(t))return'vector';if(/graph|slope|area/.test(t))return'graph';if(/friction|inclined plane|repose/.test(t))return'friction';if(/collision|impulse|momentum|recoil/.test(t))return'collision';if(/force|newton|inertia|tension|normal|equilibrium|pulley|wedge|lift/.test(t))return'force';if(/dimension|unit|significant|error|measurement|parsec|angle/.test(t))return'measure';if(/free fall|fall|vertical motion/.test(t))return'fall';return'motion';}
function svg(title,hi,k,n,lang){var label=lang==='hi'?(hi||title):title,shape='';
if(k==='vernier'||k==='screw')shape='<path d="M90 150H550M150 95V205M150 95H420V205H150" fill="none" stroke="#2563eb" stroke-width="7"/><path d="M250 110V190M275 110V190M300 110V190M325 110V190M350 110V190" stroke="#d97706" stroke-width="3"/>';
else if(k==='pendulum')shape='<path d="M320 55L410 210" stroke="#2563eb" stroke-width="5"/><circle cx="410" cy="210" r="24" fill="#d97706"/><path d="M320 55A165 165 0 0 1 410 210" fill="none" stroke="#16a34a" stroke-width="3"/><text x="430" y="145" fill="#172033">L</text>';
else if(k==='projectile')shape='<path d="M90 250H570" stroke="#64748b" stroke-width="3"/><path d="M110 240Q330 -15 540 240" fill="none" stroke="#2563eb" stroke-width="5"/><path d="M110 240H540" stroke="#d97706" stroke-dasharray="6 5" stroke-width="2"/><text x="320" y="100" fill="#172033">R, H, T</text>';
else if(k==='circular')shape='<circle cx="320" cy="160" r="95" fill="none" stroke="#2563eb" stroke-width="5"/><circle cx="415" cy="160" r="14" fill="#d97706"/><path d="M320 160H415M415 160V65" stroke="#16a34a" stroke-width="3"/><text x="330" y="145" fill="#172033">r</text>';
else if(k==='vector')shape='<path d="M320 235L500 80M320 235L110 95M320 235V45" stroke="#2563eb" stroke-width="5"/><path d="M500 80l-18 4 8 14M110 95l18 -1 -9 15" stroke="#2563eb" stroke-width="3" fill="none"/><text x="510" y="75" fill="#172033">A</text><text x="90" y="90" fill="#172033">B</text>';
else if(k==='graph')shape='<path d="M90 250V45M90 250H570" stroke="#64748b" stroke-width="3"/><path d="M110 225L500 70" stroke="#2563eb" stroke-width="5"/><path d="M110 225L500 225L500 70Z" fill="#93c5fd" opacity=".45"/><text x="320" y="190" fill="#172033">slope / area</text>';
else if(k==='friction')shape='<path d="M100 235H560" stroke="#64748b" stroke-width="4"/><path d="M170 235L440 100L510 235Z" fill="#dbeafe" stroke="#2563eb" stroke-width="4"/><rect x="300" y="130" width="80" height="55" transform="rotate(-27 340 157)" fill="#fbbf24" stroke="#92400e" stroke-width="3"/><path d="M340 155V70M340 155L430 195" stroke="#dc2626" stroke-width="4"/>';
else if(k==='collision')shape='<circle cx="190" cy="160" r="38" fill="#bfdbfe" stroke="#2563eb" stroke-width="4"/><circle cx="470" cy="160" r="38" fill="#fde68a" stroke="#d97706" stroke-width="4"/><path d="M230 160H410" stroke="#16a34a" stroke-width="5"/><path d="M395 150L410 160L395 170" fill="none" stroke="#16a34a" stroke-width="4"/><text x="190" y="165" text-anchor="middle">m₁</text><text x="470" y="165" text-anchor="middle">m₂</text>';
else if(k==='force')shape='<rect x="265" y="145" width="110" height="90" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="4"/><path d="M320 145V55M375 190H520M265 190H120M320 235V285" stroke="#dc7a16" stroke-width="4"/><text x="330" y="48" fill="#172033">N</text><text x="525" y="195" fill="#172033">F</text><text x="85" y="195" fill="#172033">f</text><text x="330" y="300" fill="#172033">mg</text>';
else if(k==='fall')shape='<path d="M320 45V265" stroke="#64748b" stroke-width="3"/><circle cx="320" cy="85" r="20" fill="#d97706"/><path d="M320 110V225M307 210L320 225L333 210" stroke="#dc2626" stroke-width="5" fill="none"/><text x="355" y="180" fill="#172033">g</text>';
else if(k==='measure')shape='<rect x="110" y="120" width="420" height="75" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="4"/><path d="M150 120V85M200 120V100M250 120V85M300 120V100M350 120V85M400 120V100M450 120V85" stroke="#d97706" stroke-width="3"/><text x="320" y="235" text-anchor="middle" fill="#172033">SI · dimensions · uncertainty</text>';
else shape='<path d="M90 250H570" stroke="#64748b" stroke-width="3"/><circle cx="180" cy="220" r="20" fill="#2563eb"/><path d="M205 220H470l-16 -10m16 10l-16 10" stroke="#16a34a" stroke-width="5" fill="none"/><text x="330" y="185" fill="#172033">position → motion</text>';
return '<svg class="diagram2d" viewBox="0 0 640 310" role="img" aria-label="'+esc(label)+'"><text x="320" y="28" text-anchor="middle" font-size="17" font-weight="700" fill="#172033">'+esc(label)+'</text>'+shape+'<text x="320" y="290" text-anchor="middle" font-size="12" fill="#64748b">'+(lang==='hi'?'विषय-विशिष्ट 2D चित्र':'Dedicated topic diagram')+' · '+n+'</text></svg>';}
chapters.forEach(function(ch){var num=targets[ch.id];if(!num)return;
(ch.sections||[]).forEach(function(s,i){if(!s||!s.h||!s.h.en||/practice exercise|answer key|solutions$/i.test(s.h.en))return;
var en=s.h.en,hi=s.h.hi||en,k=kind(en),id='phy'+num+'_'+String(i+1).padStart(3,'0');
var dg='dedicated_'+id,d3='dedicated3d_'+id;s.dg=dg;s.d3=d3;
DG[dg]=function(lang){return svg(en,hi,k,id,lang==='hi'?hi:en);};
D3[d3]={en:en,hi:hi,h:1.3,duration:10,view:{yaw:-.42,pitch:.15,zoom:1},params:[{k:'v',en:'Speed / rate',hi:'चाल / दर',min:1,max:10,val:4,step:.5},{k:'m',en:'Mass / scale',hi:'द्रव्यमान / पैमाना',min:1,max:10,val:2,step:.5}],frame:function(S,t,P,l){var q=t*1.2,v=+(P.v||4),m=+(P.m||2);
S.floor([[-3,-1,-2],[3,-1,-2],[3,-1,2],[-3,-1,2]],'#8ab56c',.95,'#5b914a');S.axes(1.25,['x','y','z']);
if(k==='vernier'){S.box([0,-.05,0],[2.4,.16,.55],'phys');S.box([-.65,.3,0],[.16,.8,.55],'gold');S.box([.65,.3,0],[.16,.8,.55],'gold');S.line([-1,.15,0],[1,.15,0],'accent',2);}
else if(k==='screw'){S.box([-.3,0,0],[1.8,.35,.65],'phys');S.box([.9,0,0],[.4,.8,.8],'gold');S.rod([-.7,.2,0],[.7,.2,0],.04,'accent');}
else if(k==='pendulum'){S.rod([0,1,0],[.8*Math.sin(q),1-.95*Math.cos(q),0],.035,'phys');S.ball([.8*Math.sin(q),1-.95*Math.cos(q),0],.2,'gold');S.path([[0,1,0],[.8,1,0],[.8*Math.sin(q),1-.95*Math.cos(q),0]],'muted',1.5,true,false);}
else if(k==='projectile'){var x=-1.2+q%2.4,y=.85*Math.max(0,Math.sin(q*1.2));S.ball([x,y,0],.18,'gold');S.path(Array.from({length:30},(_,j)=>{var a=j/29*Math.PI;return[-1.2+2.4*j/29,.9*Math.sin(a),0];}),'phys',2);S.arrow([x,y,0],[x+.5,y+.35,0],'good',2);}
else if(k==='circular'){S.ring([0,0,0],1.1,'xz','accent',3,false,64);S.ball([Math.cos(q)*1.1,.15,Math.sin(q)*1.1],.2,'gold');S.arrow([Math.cos(q)*1.1,.15,Math.sin(q)*1.1],[0,.15,0],'warn',2);}
else if(k==='vector'){S.arrow([0,0,0],[1.2,.7,.2],'phys',3);S.arrow([0,0,0],[-.7,.8,.2],'good',3);S.arrow([0,0,0],[.5,1.2,0],'warn',2);S.text([1.25,.8,.2],'A','ink',11,'left',true);}
else if(k==='graph'){S.axes(1.5,['t','x / v','z']);S.path([[-1.3,-.5,0],[-.6,-.2,0],[.1,.1,0],[.8,.45,0],[1.3,.8,0]],'phys',3);S.box([0,-.75,0],[1.2,.06,.08],'gold');}
else if(k==='friction'){S.box([0,-.55,0],[2.6,.15,1],'muted');S.box([-.1,-.02,0],[.8,.8,.8],'gold');S.arrow([-.1,.4,0],[-1.1,.4,0],'warn',2);S.arrow([.3,.4,0],[1.1,.4,0],'good',2);S.arrow([-.1,.4,0],[-.1,1.2,0],'phys',2);}
else if(k==='collision'){S.ball([-1+Math.sin(q)*.3,.1,0],.28,'phys');S.ball([1-Math.sin(q)*.3,.1,0],.28,'gold');S.arrow([-.65,.1,0],[.2,.1,0],'good',2);S.arrow([.65,.1,0],[-.2,.1,0],'warn',2);}
else if(k==='force'){S.box([0,0,0],[.9,.8,.8],'gold');S.arrow([0,.4,0],[0,1.3,0],'phys',2);S.arrow([.45,0,0],[1.4,0,0],'good',2);S.arrow([-.45,0,0],[-1.3,0,0],'warn',2);}
else if(k==='fall'){S.ball([0,1.2-(q%2)*.8,0],.22,'gold');S.arrow([0,.9-(q%2)*.8,0],[0,-.2-(q%2)*.8,0],'warn',3);}
else{S.box([0,0,0],[1.2,.8,.8],'phys');S.arrow([-1,.4,0],[1,.4,0],'good',2);S.text([0,1,0],'SI / dimensions','ink',10,'center',true);}
S.hud(.5,.92,'m='+m+'   v='+v+'   t='+q.toFixed(1)+' s','accent',10,'center',true);
}};
});
});
window.VENU_CH1_4_VISUALS={enabled:true,chapters:4,topicSpecific:true};
})();