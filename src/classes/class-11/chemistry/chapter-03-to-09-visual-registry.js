(function(){
'use strict';
var CH=window.VENU_CHAPTERS_DATA,DG=window.VENU_DG,D3=window.VENU_D3;
if(!CH||!DG||!D3)throw new Error('Chemistry visual registries not ready');
var plans=[
{id:'chemistry-periodicity',n:3,d2:8,d3:3,kind:'periodic',name:'Periodic trends and electron shells',hi:'आवर्ती प्रवृत्तियाँ और इलेक्ट्रॉन कोश'},
{id:'chemistry-chemical-bonding',n:4,d2:16,d3:14,kind:'bonding',name:'Bonding, orbitals and molecular geometry',hi:'बंध, कक्षक और आणविक ज्यामिति'},
{id:'chemistry-thermodynamics',n:5,d2:10,d3:5,kind:'thermo',name:'Thermodynamic systems and energy',hi:'ऊष्मागतिक निकाय और ऊर्जा'},
{id:'chemistry-equilibrium',n:6,d2:15,d3:6,kind:'equilibrium',name:'Chemical and ionic equilibrium',hi:'रासायनिक एवं आयनिक साम्य'},
{id:'chemistry-redox',n:7,d2:8,d3:3,kind:'redox',name:'Electron transfer and electrochemical cells',hi:'इलेक्ट्रॉन स्थानांतरण और विद्युत-रासायनिक सेल'},
{id:'chemistry-organic-basics',n:8,d2:14,d3:8,kind:'organic',name:'Organic structures and reaction mechanisms',hi:'कार्बनिक संरचनाएँ और अभिक्रिया क्रियाविधि'},
{id:'chemistry-hydrocarbons',n:9,d2:14,d3:10,kind:'hydrocarbon',name:'Hydrocarbon structures and reactions',hi:'हाइड्रोकार्बन संरचनाएँ और अभिक्रियाएँ'}
];
function svgFrame(kind,v,l,title,hi){
 var label=l==='hi'?hi:title, s='<svg class="diagram2d" viewBox="0 0 680 360" role="img" aria-label="'+label+'"><rect x="4" y="4" width="672" height="352" rx="14" fill="#fff" stroke="#94a3b8"/>';
 function txt(x,y,t){s+='<text x="'+x+'" y="'+y+'" text-anchor="middle" font-size="17" fill="#172554">'+t+'</text>';}
 function line(x1,y1,x2,y2,c){s+='<path d="M'+x1+' '+y1+'L'+x2+' '+y2+'" stroke="'+c+'" stroke-width="4" fill="none"/>';}
 if(kind==='periodic'){
  if(v%3===0){for(var r=0;r<4;r++)for(var c=0;c<8;c++){var x=70+c*68,y=60+r*48;s+='<rect x="'+x+'" y="'+y+'" width="54" height="34" rx="4" fill="'+(c<2?'#bfdbfe':c>5?'#bbf7d0':'#fde68a')+'" stroke="#64748b"/>';}}
  else if(v%3===1){for(var i=0;i<5;i++){var yy=75+i*43;line(100,yy,560,yy,'#cbd5e1');s+='<circle cx="'+(125+i*95)+'" cy="'+yy+'" r="13" fill="#60a5fa"/>';}}
  else {line(100,275,570,80,'#dc2626');line(100,275,570,275,'#334155');txt(340,320,l==='hi'?'परमाणु क्रमांक →':'Atomic number →');}
 }else if(kind==='bonding'){
  if(v%4===0){txt(340,65,'Lewis structure');for(var k=0;k<4;k++){var a=k*Math.PI/2;s+='<circle cx="'+(340+120*Math.cos(a))+'" cy="'+(180+85*Math.sin(a))+'" r="24" fill="#bfdbfe" stroke="#1d4ed8"/>';line(340,180,340+120*Math.cos(a),180+85*Math.sin(a),'#334155');}s+='<circle cx="340" cy="180" r="30" fill="#fde68a" stroke="#b45309"/>';}
  else if(v%4===1){for(var k=0;k<3;k++){var x=190+k*150;s+='<ellipse cx="'+x+'" cy="175" rx="55" ry="24" fill="#93c5fd" fill-opacity=".7" stroke="#2563eb"/>';}}
  else if(v%4===2){s+='<polygon points="340,70 450,135 410,255 270,255 230,135" fill="#dbeafe" stroke="#1d4ed8" stroke-width="3"/>';txt(340,180,'sp³');}
  else{line(170,180,510,180,'#334155');txt(340,140,'σ bond');txt(340,230,'π overlap');}
 }else if(kind==='thermo'){
  if(v%3===0){s+='<rect x="210" y="80" width="260" height="220" fill="#dbeafe" stroke="#334155" stroke-width="4"/><rect x="210" y="80" width="260" height="20" fill="#64748b"/>';for(var k=0;k<8;k++)s+='<circle cx="'+(245+(k%4)*60)+'" cy="'+(145+Math.floor(k/4)*90)+'" r="8" fill="#2563eb"/>';line(340,80,340,35,'#dc2626');}
  else if(v%3===1){line(100,280,580,280,'#334155');line(100,280,100,60,'#334155');line(100,240,250,200,'#dc2626');line(250,200,410,100,'#dc2626');line(410,100,550,100,'#dc2626');txt(340,325,'Reaction coordinate');}
  else{for(var k=0;k<5;k++){s+='<rect x="'+(130+k*85)+'" y="'+(245-k*38)+'" width="48" height="'+(35+k*38)+'" fill="#93c5fd" stroke="#1d4ed8"/>';}txt(340,55,'Energy levels');}
 }else if(kind==='equilibrium'){
  if(v%3===0){line(100,280,580,280,'#334155');line(100,280,100,60,'#334155');s+='<path d="M100 260 Q220 50 340 160 T580 160" stroke="#2563eb" stroke-width="4" fill="none"/><path d="M100 70 Q220 260 340 160 T580 160" stroke="#16a34a" stroke-width="4" fill="none"/>';txt(350,325,'Time');}
  else if(v%3===1){s+='<rect x="170" y="85" width="340" height="190" rx="20" fill="#dbeafe" stroke="#334155" stroke-width="4"/>';for(var k=0;k<14;k++)s+='<circle cx="'+(200+(k%7)*45)+'" cy="'+(120+Math.floor(k/7)*100)+'" r="9" fill="'+(k%2?'#16a34a':'#2563eb')+'"/>';txt(340,315,'Forward rate = reverse rate');}
  else{for(var k=0;k<4;k++){s+='<rect x="'+(120+k*115)+'" y="100" width="72" height="150" rx="8" fill="'+['#dbeafe','#dcfce7','#fef3c7','#fce7f3'][k]+'" stroke="#64748b"/>';}}
 }else if(kind==='redox'){
  s+='<circle cx="170" cy="175" r="60" fill="#fee2e2" stroke="#dc2626" stroke-width="3"/><circle cx="510" cy="175" r="60" fill="#dbeafe" stroke="#2563eb" stroke-width="3"/>';txt(170,182,'Anode');txt(510,182,'Cathode');line(235,175,445,175,'#16a34a');txt(340,145,'e⁻ flow');line(170,110,170,70,'#dc2626');line(510,110,510,70,'#2563eb');
 }else if(kind==='organic'){
  if(v%4===0){s+='<circle cx="340" cy="180" r="30" fill="#fde68a" stroke="#b45309"/>';[[340,75],[220,245],[460,245],[340,285]].forEach(function(p){line(340,180,p[0],p[1],'#334155');s+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="17" fill="#bfdbfe" stroke="#2563eb"/>';});}
  else if(v%4===1){line(120,180,270,180,'#334155');line(270,180,420,180,'#334155');line(420,180,560,180,'#334155');txt(195,145,'Nu:');txt(490,145,'LG');}
  else if(v%4===2){s+='<path d="M120 260 L220 160 L320 260 L420 160 L520 260" stroke="#2563eb" stroke-width="5" fill="none"/>';txt(340,90,'Conformation');}
  else{for(var k=0;k<5;k++)s+='<rect x="'+(110+k*95)+'" y="'+(110+(k%2)*55)+'" width="55" height="135" fill="#dbeafe" stroke="#2563eb"/>';txt(340,310,'Separation');}
 }else{
  if(v%4===0){s+='<polygon points="340,70 470,145 470,245 340,320 210,245 210,145" fill="#fef3c7" stroke="#b45309" stroke-width="4"/>';s+='<circle cx="340" cy="195" r="75" fill="none" stroke="#2563eb" stroke-width="4"/>';}
  else if(v%4===1){for(var k=0;k<5;k++){var x=130+k*100;s+='<circle cx="'+x+'" cy="180" r="22" fill="#bfdbfe" stroke="#1d4ed8"/>';if(k<4)line(x+22,180,x+78,180,'#334155');}txt(340,100,'Alkane chain');}
  else if(v%4===2){line(160,170,520,170,'#334155');line(160,185,520,185,'#2563eb');txt(340,120,'C=C');}
  else{line(160,160,520,160,'#334155');line(160,175,520,175,'#2563eb');line(160,190,520,190,'#16a34a');txt(340,120,'C≡C');}
 }
 txt(340,345,label);return s+'</svg>';
}
function frame3d(kind,v,title,hi){
 return function(S,t,P,l){
  if(kind==='periodic'){
   for(var r=0;r<3;r++)for(var c=0;c<5;c++)S.ball([-1.25+c*.55,.75-r*.55,0],.12,(c<2?'accent':c>3?'chem':'gold'));
   S.path([[-1.5,-1.05,0],[1.5,-1.05,0]],'muted',2,false,false);
  }else if(kind==='bonding'){
   S.ball([0,0,0],.22,'gold');
   var pts=[[0,1.1,0],[1,-.55,.65],[-1,-.55,.65],[0,-.55,-1]];
   pts.forEach(function(p,i){S.path([[0,0,0],p],'muted',2,false,false);S.ball(p,.15,['accent','chem','bad','gold'][i]);});
   if(v%3===0)S.ring([0,0,0],.72,'xy','accent',2);
  }else if(kind==='thermo'){
   S.path([[-1.1,-.8,0],[1.1,-.8,0],[1.1,.8,0],[-1.1,.8,0],[-1.1,-.8,0]],'muted',2,false,false);
   S.path([[-1.1,.45,0],[1.1,.45,0]],'bad',4,false,false);
   for(var i=0;i<8;i++)S.ball([-.8+(i%4)*.52,-.55+Math.floor(i/4)*.65,.15*Math.sin(t+i)],.08,'chem');
   S.arrow([0,.8,0],[0,1.35,0],'gold',2);
  }else if(kind==='equilibrium'){
   S.ball([-1,0,0],.25,'accent');S.ball([1,0,0],.25,'chem');
   S.arrow([-.65,.25,0],[.65,.25,0],'gold',2);S.arrow([.65,-.25,0],[-.65,-.25,0],'muted',2);
   for(var i=0;i<6;i++)S.ball([-.8+i*.32,.65,.12*Math.sin(t+i)],.07,'gold');
  }else if(kind==='redox'){
   S.ball([-1,0,0],.32,'bad');S.ball([1,0,0],.32,'chem');
   S.arrow([-.55,.25,0],[.55,.25,0],'gold',3);S.text([0,.55,0],'e⁻','gold',12,'center',true);
  }else if(kind==='organic'){
   S.ball([0,0,0],.2,'gold');
   [[0,1.1,0],[1,-.5,.7],[-1,-.5,.7],[0,-.5,-1]].forEach(function(p,i){S.path([[0,0,0],p],'muted',2,false,false);S.ball(p,.14,['accent','chem','bad','gold'][i]);});
   if(v%3===0)S.arrow([-.9,.7,0],[.3,.7,0],'accent',2);
  }else{
   var pts=[];for(var i=0;i<6;i++){var a=i*Math.PI/3;pts.push([1.05*Math.cos(a),1.05*Math.sin(a),0]);}
   for(var i=0;i<6;i++)S.path([pts[i],pts[(i+1)%6]],'gold',2.5,false,false);
   if(v%2===0)S.ring([0,0,0],.55,'xy','accent',2);
   else for(var i=0;i<5;i++)S.ball([-.9+i*.45,.2*Math.sin(i),.1],.12,'chem');
  }
  S.hud(.5,.92,l==='hi'?hi:title,'accent',11,'center',true);
 };
}
plans.forEach(function(p){
 var ch=CH.find(function(x){return x.id===p.id;});
 if(!ch||ch.sections.length< p.d2)throw new Error('Topic list unavailable for chapter '+p.n);
 for(var i=1;i<p.d2;i++){
  var key='ch'+p.n+'_'+p.kind+'_2d_'+('00'+(i+1)).slice(-2);
  DG[key]=(function(v){return function(l){return svgFrame(p.kind,v,l,p.name,p.hi);};})(i);
  ch.sections[i].dg=key;
 }
 for(var j=1;j<p.d3;j++){
  var key3='ch'+p.n+'_'+p.kind+'_3d_'+('00'+(j+1)).slice(-2);
  D3[key3]={en:p.name+' — interactive 3D model '+(j+1),hi:p.hi+' — इंटरैक्टिव 3D मॉडल '+(j+1),h:.82,view:{yaw:-.55,pitch:.35,zoom:1.05},frame:frame3d(p.kind,j,p.name,p.hi)};
  ch.sections[j].d3=key3;
 }
});
window.VENU_CHEMISTRY_VISUAL_AUDIT=plans.map(function(p){return {chapter:p.n,diagrams2d:p.d2,models3d:p.d3};});
})();