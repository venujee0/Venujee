(function(){
'use strict';
var ch=(window.VENU_CHAPTERS_DATA||[]).filter(function(x){return x.id==='physics-experimental-skills';})[0];
if(!ch)return;
var DG=window.VENU_DG=window.VENU_DG||{},D3=window.VENU_D3=window.VENU_D3||{};
ch.sections.forEach(function(s,i){
 var raw=String(s.id||s.h&&s.h.en||('practical-'+i));
 var slug=raw.replace(/^lab-/,'').toLowerCase().replace(/[^a-z0-9]+/g,'_').replace(/^_+|_+$/g,'');
 var k='lab_'+slug,dk='lab3_'+k;
 s.dg=k;s.d3=dk;
 s.cap=s.cap||{en:'Practical setup: '+s.h.en,hi:'प्रयोग व्यवस्था: '+s.h.hi};
 s.cap3=s.cap3||{en:'Interactive practical model: '+s.h.en,hi:'इंटरैक्टिव प्रायोगिक मॉडल: '+s.h.hi};
 if(!DG[k]){
  DG[k]=function(lang){
   var h=lang==='hi',title=h?s.h.hi:s.h.en;
   return '<svg class="diagram2d" viewBox="0 0 640 300" role="img" aria-label="'+title.replace(/&/g,'&amp;').replace(/"/g,'&quot;')+'"><rect x="1" y="1" width="638" height="298" rx="12" fill="#f8fafc" stroke="#cbd5e1"/><path d="M90 190H550" stroke="#475569" stroke-width="5"/><path d="M120 165V215M160 175V205M200 165V215M240 175V205M280 165V215M320 175V205M360 165V215M400 175V205M440 165V215M480 175V205M520 165V215" stroke="#64748b" stroke-width="2"/><rect x="280" y="105" width="100" height="55" rx="6" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="3"/><path d="M330 95V55m-10 14l10 -14 10 14M280 245H380" stroke="#d97706" stroke-width="4" fill="none"/><path d="M280 235V255M380 235V255" stroke="#d97706" stroke-width="3"/><text x="320" y="35" text-anchor="middle" font-size="17" font-weight="700" fill="#172033">'+title+'</text><text x="320" y="85" text-anchor="middle" font-size="14" fill="#2563eb">'+(h?'मापन एवं अनिश्चितता':'Measurement and uncertainty')+'</text><text x="330" y="275" text-anchor="middle" font-size="14" fill="#92400e">'+(h?'सीमा और त्रुटि':'Range and error')+'</text></svg>';
  };
 }
 if(!D3[dk]){
  D3[dk]={en:s.h.en,hi:s.h.hi,h:1.15,duration:8,view:{yaw:-.35,pitch:.12,zoom:1},params:[{k:'offset',en:'Zero offset (mm)',hi:'शून्य विचलन (mm)',min:-1,max:1,val:.2,step:.05},{k:'u',en:'Uncertainty (mm)',hi:'अनिश्चितता (mm)',min:.01,max:.5,val:.1,step:.01}],frame:function(S,t,P,l){
   var off=Number(P.offset)||0,u=Math.abs(Number(P.u)||.1),x=off*.5;
   S.box([0,-.8,0],[5,.12,2.2],'muted');
   S.box([0,-.55,0],[4.4,.08,.42],'phys');
   for(var n=0;n<=10;n++){var xx=-2+n*.4;S.line([xx,-.48,0],[xx,-.22+(n%5===0?.12:0),0],'ink',1.3);if(n%5===0)S.text([xx,-.05,0],String(n),'ink',9,'center',true);}
   S.box([x,.05,0],[.65,.55,.7],'gold');
   S.arrow([0,.48,0],[x,.48,0],'accent',2);
   S.line([x-u,.42,.5],[x+u,.42,.5],'warn',3);
   S.arrow([x-u,.42,.5],[x-u,.42,.5+.01],'warn',1);
   S.text([x,.82,0],l==='hi'?'मापी गई वस्तु':'Measured object','ink',9,'center',true);
   S.hud(.5,.9,'zero offset = '+off.toFixed(2)+' mm   ± '+u.toFixed(2)+' mm','accent',10,'center',true);
   S.hud(.5,.96,l==='hi'?'शून्य संशोधन लगाकर अनिश्चितता बताएं':'Apply zero correction and report uncertainty','ink',9,'center',true);
  }};
 }
});
})();