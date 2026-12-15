(function(){
'use strict';
var chapters=window.VENU_CHAPTERS_DATA||[];
var chapter=chapters.filter(function(c){return c.id==='physics-units-dimensions';})[0];
if(!chapter)return;
var B=function(en,hi){return {en:en,hi:hi};};
chapter.sections.forEach(function(s){
 var title=s.h&&s.h.en||'';
 if(title.indexOf('1.1 Physical quantity and measurement')===0){s.dg='measurement2d';}
 if(title.indexOf('1.2 SI system of units')===0){s.dg='siunits';}
 if(title.indexOf('1.2.2 Prefixes')===0){s.dg='prefixesC1';}
 if(title.indexOf('1.2.1 Plane angle and solid angle')===0){s.dg='solidangle2d';s.d3='solidangle';}
 if(title.indexOf('1.3.1 How is a parsec defined?')===0){s.dg='parsec2d';s.d3='parsec';}
 if(title.indexOf('1.6.4 Picture: frequency of a stretched string')===0){s.dg='stringFrequency';s.d3='string';}
 if(/accuracy|precision/.test(title.toLowerCase())){s.dg='target2d';s.d3='target';}
 if(title.indexOf('1.9.4 Picture: measuring g with a pendulum')===0){s.dg='pendulum2d';s.d3='pendulum';}
 if(title.indexOf('1.10 Vernier calipers')===0){s.dg='vernier';s.d3='vernier';}
 if(title.indexOf('1.10.1 Zero error')===0){s.dg='vernier';s.d3='vzero';}
 if(title.indexOf('1.11 Screw gauge (micrometer)')===0){s.dg='screw';s.d3='screw';}
 if(/backlash|screw gauge zero error/.test(title.toLowerCase())){s.dg='screw';s.d3='szero';}

 else if(title.indexOf('1.2.1 Plane angle and solid angle')===0){s.dg='solidangle2d';}
 else if(title.indexOf('1.3.1 How is a parsec defined?')===0){s.dg='parsec2d';}
 else if(title.indexOf('1.4 Dimensions')===0){s.dg='physdims';}
 else if(title.indexOf('1.8 Significant figures')===0){s.dg='physigfig';}
 else if(title.indexOf('1.9 Errors in measurement')===0){s.dg='physerrors';}
 else if(title.indexOf('1.9.4 Picture: measuring g with a pendulum')===0){s.dg='pendulum2d';}
 if(title.indexOf('1.10 Vernier calipers')===0){
  s.dg='vernier';
  s.d3='vernier';
  if(window.VENU_PHOTOS&&window.VENU_PHOTOS.vernier)s.photo=window.VENU_PHOTOS.vernier;
  s.cap=B('The fixed and movable jaws measure an external diameter; the upper small jaws measure an internal diameter, and the depth rod measures depth. The complete main and vernier scales are shown.','बड़े जबड़े बाहरी व्यास, ऊपर के छोटे जबड़े आंतरिक व्यास और गहराई छड़ गहराई मापती है। मुख्य और वर्नियर दोनों पैमाने पूरे दिखाए गए हैं।');
  s.cap3=B('Move the slider to open and close the parallel measuring jaws. The carriage, lock screw, main scale, vernier divisions and depth rod are modelled as parts of one real instrument.','स्लाइडर चलाकर समानांतर मापने वाले जबड़े खोलें और बंद करें। स्लाइडर, लॉक स्क्रू, मुख्य पैमाना, वर्नियर भाग और गहराई छड़ एक ही वास्तविक उपकरण के हिस्सों की तरह दिखते हैं।');
 }
 if(title.indexOf('1.11 Screw gauge (micrometer)')===0){
  s.dg='screw';
  s.d3='screw';
  if(window.VENU_PHOTOS&&window.VENU_PHOTOS.screw)s.photo=window.VENU_PHOTOS.screw;
  s.cap=B('The object sits between the anvil and spindle. The sleeve carries the main scale, the thimble carries the circular scale, and the ratchet applies a nearly constant measuring force.','वस्तु एनविल और स्पिंडल के बीच रखी जाती है। स्लीव पर मुख्य पैमाना, थिम्बल पर वृत्ताकार पैमाना होता है और रैचेट लगभग समान मापन बल लगाता है।');
  s.cap3=B('Rotate the thimble to advance or retract the spindle. The frame, anvil, spindle, sleeve scale, thimble divisions and ratchet are shown as connected mechanical parts.','थिम्बल घुमाकर स्पिंडल को आगे या पीछे करें। फ्रेम, एनविल, स्पिंडल, स्लीव पैमाना, थिम्बल के भाग और रैचेट जुड़े हुए यांत्रिक हिस्सों के रूप में दिखते हैं।');
 }
});
/* Complete one-to-one topic visual coverage. Preserve existing instrument and measurement diagrams;
   create a distinct labelled schematic only where a section has no visual or reuses another section's key. */
var DG=window.VENU_DG||{},D3=window.VENU_D3||{};
var used2={},used3={};
function escText(v){return String(v||'').replace(/[&<>"]/g,function(ch){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[ch];});}
function visualKind(title){var t=String(title||'').toLowerCase();if(/pendulum|measuring g/.test(t))return 'pendulum';if(/vernier/.test(t))return 'vernier';if(/screw gauge|micrometer|backlash/.test(t))return 'screw';if(/angle|solid angle/.test(t))return 'angle';if(/parsec|parallax/.test(t))return 'parsec';if(/types of quantities/.test(t))return 'types';if(/significant figures|rounding|order of magnitude/.test(t))return 'significant';if(/dimension|homogeneity|formula|equation/.test(t))return 'dimensions';if(/error|accuracy|precision|uncertainty|resolution|common mistakes/.test(t))return 'error';if(/frequency|stretched string/.test(t))return 'string';if(/prefix|unit|quantity/.test(t))return 'units';return 'measurement';}
function svgFor(title,titleHi,kind,n,lang){var shapes={
pendulum:'<path d="M320 55V205" stroke="#475569" stroke-width="5"/><path d="M320 55L395 205" stroke="#2563eb" stroke-width="4"/><circle cx="395" cy="205" r="22" fill="#d97706"/><path d="M320 55A165 165 0 0 1 395 205" stroke="#059669" stroke-width="3" fill="none"/>',
vernier:'<path d="M95 160H545M150 115V205M150 115H240M150 205H240M240 95V225M240 95H455M240 225H455" stroke="#2563eb" stroke-width="7" fill="none"/><path d="M270 125V195M290 125V195M310 125V195M330 125V195M350 125V195M370 125V195M390 125V195" stroke="#d97706" stroke-width="3"/>',
screw:'<path d="M130 70V230H210V190H420V110H210V70Z" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="6"/><circle cx="455" cy="150" r="50" fill="#e2e8f0" stroke="#475569" stroke-width="6"/><path d="M210 150H405M435 105V195" stroke="#d97706" stroke-width="5"/>',
angle:'<path d="M160 230L320 230L320 65Z" fill="#bfdbfe" stroke="#2563eb" stroke-width="4"/><path d="M220 230A60 60 0 0 0 320 170" stroke="#d97706" stroke-width="4" fill="none"/><path d="M320 230L475 95" stroke="#059669" stroke-width="4"/>',
parsec:'<circle cx="135" cy="85" r="12" fill="#d97706"/><circle cx="505" cy="85" r="12" fill="#d97706"/><circle cx="320" cy="220" r="12" fill="#2563eb"/><path d="M135 85L320 220L505 85M135 85H505" stroke="#475569" stroke-width="3" fill="none"/><path d="M320 220V85" stroke="#059669" stroke-width="3" stroke-dasharray="7 5"/>',
dimensions:'<path d="M320 235V55M320 235H535M320 235L160 105" stroke="#475569" stroke-width="4"/><path d="M320 235L420 135" stroke="#2563eb" stroke-width="5"/><text x="540" y="245" font-size="16" fill="#172033">L</text><text x="300" y="48" font-size="16" fill="#172033">M</text><text x="135" y="100" font-size="16" fill="#172033">T</text>',
error:'<circle cx="320" cy="150" r="65" fill="#dbeafe" stroke="#2563eb" stroke-width="4"/><path d="M120 150H520M320 45V255" stroke="#475569" stroke-width="3" stroke-dasharray="6 5"/><path d="M250 150H390" stroke="#d97706" stroke-width="5"/>',
string:'<path d="M80 150Q140 40 200 150T320 150T440 150T560 150" stroke="#2563eb" stroke-width="5" fill="none"/><path d="M80 150H560" stroke="#475569" stroke-width="2" stroke-dasharray="6 5"/>',
units:'<rect x="100" y="100" width="440" height="90" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="4"/><path d="M140 100V75M200 100V85M260 100V75M320 100V85M380 100V75M440 100V85M500 100V75" stroke="#d97706" stroke-width="3"/>',
measurement:'<rect x="110" y="125" width="420" height="75" rx="8" fill="#bfdbfe" stroke="#2563eb" stroke-width="4"/><path d="M140 125V95M180 125V108M220 125V95M260 125V108M300 125V95M340 125V108M380 125V95M420 125V108M460 125V95" stroke="#475569" stroke-width="3"/><path d="M115 225H525M115 215V235M525 215V235" stroke="#d97706" stroke-width="3"/>',
types:'<circle cx="180" cy="150" r="42" fill="#bfdbfe" stroke="#2563eb" stroke-width="4"/><path d="M300 205L490 75l-13 2m13 -2l-2 13" stroke="#059669" stroke-width="6" fill="none"/><text x="180" y="158" text-anchor="middle" font-size="16" fill="#172033">m</text><text x="390" y="230" text-anchor="middle" font-size="15" fill="#172033">magnitude + direction</text>',
significant:'<path d="M90 220H550" stroke="#475569" stroke-width="4"/><path d="M120 220V125M190 220V150M260 220V125M330 220V150M400 220V125M470 220V150" stroke="#2563eb" stroke-width="4"/><rect x="115" y="70" width="360" height="35" rx="5" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><text x="295" y="94" text-anchor="middle" font-size="18" fill="#172033">0.004560</text><path d="M120 50H470" stroke="#d97706" stroke-width="3"/>'
};var isHi=lang==='hi',display=isHi?(titleHi||'विषय चित्र'):title,footer=isHi?'मापन का विषय-विशिष्ट चित्र':'Topic-specific measurement diagram',drawing=shapes[kind]||shapes.measurement;if(isHi)drawing=drawing.replace('magnitude + direction','परिमाण और दिशा');return '<svg class="diagram2d" viewBox="0 0 640 300" role="img" aria-label="'+escText(display)+'"><text x="320" y="28" text-anchor="middle" font-size="17" font-weight="700" fill="#172033">'+escText(display)+'</text>'+drawing+'<text x="320" y="278" text-anchor="middle" font-size="13" fill="#64748b">'+escText(footer)+'</text><text x="30" y="285" font-size="10" fill="#94a3b8">#'+n+'</text></svg>';}
chapter.sections.forEach(function(s,i){var en=s.h&&s.h.en||('Topic '+(i+1)),hi=s.h&&s.h.hi||('विषय '+(i+1)),kind=visualKind(en),n=String(i+1).padStart(2,'0');
if(!s.dg||used2[s.dg]){var dk='units_topic2d_'+n;s.dg=dk;DG[dk]=function(l){return svgFor(en,hi,kind,n,l);};}used2[s.dg]=true;
if(!s.d3||used3[s.d3]){var mk='units_topic3d_'+n;s.d3=mk;D3[mk]={en:en,hi:hi,h:1.2,duration:7,view:{yaw:-.45,pitch:.15,zoom:1},params:[],frame:function(S,t,P,l){S.box([0,-.65,0],[2.6,.12,1.5],'muted');if(kind==='pendulum'){S.line([0,1,0],[.55,-.35,0],'phys',4);S.ball([.55+.15*Math.sin(t),-.35,0],.22,'gold');S.line([0,1,0],[0,-.5,0],'muted',2);}else if(kind==='vernier'){S.box([0,-.1,0],[2.5,.18,.55],'gold');S.box([-.55,.25,0],[.18,.75,.55],'phys');S.line([-.45,.05,0],[.95,.05,0],'accent',3);}else if(kind==='screw'){S.box([-.35,0,0],[1.7,.35,.65],'phys');S.box([.85,0,0],[.35,.8,.8],'gold');S.line([-.7,.2,0],[.7,.2,0],'accent',3);}else if(kind==='angle'){S.line([-1,-.5,0],[1,-.5,0],'phys',3);S.line([-1,-.5,0],[.65,.8,0],'accent',3);S.ball([-.75,-.35,0],.12,'gold');}else if(kind==='parsec'){S.ball([-1,.65,0],.16,'gold');S.ball([1,.65,0],.16,'gold');S.ball([0,-.55,0],.16,'accent');S.line([-1,.65,0],[0,-.55,0],'phys',2);S.line([1,.65,0],[0,-.55,0],'phys',2);}else if(kind==='dimensions'){S.arrow([0,-.55,0],[1.1,-.55,0],'accent',2);S.arrow([0,-.55,0],[0,1,0],'warn',2);S.arrow([0,-.55,0],[-.7,.35,.7],'phys',2);}else if(kind==='error'){S.ball([0,0,0],.35,'gold');S.box([-.9,0,0],[.12,1.2,.12],'phys');S.box([.9,0,0],[.12,1.2,.12],'accent');}else if(kind==='string'){S.line([-1.2,0,0],[1.2,0,0],'phys',4);S.ball([.25,.2*Math.sin(t*2),0],.14,'gold');S.line([-.2,-.45,0],[.2,.45,0],'accent',2);}else if(kind==='types'){S.ball([-.65,0,0],.35,'phys');S.arrow([.15,-.45,0],[1.1,.65,0],'accent',3);S.hud(.5,.75,l==='hi'?'अदिश और सदिश':'Scalar and vector','warn',11,'center',true);}else if(kind==='significant'){for(var q=0;q<6;q++)S.box([-.95+q*.38,-.2,0],[.18,.35+(q%2)*.25,.35],'phys');S.box([0,.55,0],[2,.2,.35],'gold');}else if(kind==='units'){for(var q=0;q<7;q++)S.box([-.95+q*.32,-.25,0],[.18,.35+(q%2)*.35,.35],'phys');}else{S.box([-.45,-.1,0],[.8,.65,.6],'gold');S.line([-1.2,.35,0],[1.2,.35,0],'phys',3);S.arrow([.7,.35,0],[1.2,.35,0],'accent',2);}S.hud(.5,.88,l==='hi'?hi:en,'accent',11,'center',true);S.hud(.5,.96,l==='hi'?'विषय-विशिष्ट मापन मॉडल':'Topic-specific measurement model','ink',10,'center',true);}};}
used3[s.d3]=true;
if(!s.cap)s.cap=B('Topic-specific measurement schematic for '+en,'इस विषय का मापन-आधारित चित्र: '+hi);
if(!s.cap3)s.cap3=B('Interactive 3D schematic for '+en,'इस विषय का त्रि-विमीय मॉडल: '+hi);
});
})();