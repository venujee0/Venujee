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
 else if(title.indexOf('1.2.1 Plane angle and solid angle')===0){s.dg='solidangle2d';}
 else if(title.indexOf('1.3.1 How is a parsec defined?')===0){s.dg='parsec2d';}
 else if(title.indexOf('1.4 Dimensions')===0){s.dg='physdims';}
 else if(title.indexOf('1.8 Significant figures')===0){s.dg='physigfig';}
 else if(title.indexOf('1.9 Errors in measurement')===0){s.dg='target2d';}
 else if(title.indexOf('1.9.4 Picture: measuring g with a pendulum')===0){s.dg='pendulum2d';}
 if(title.indexOf('1.10 Vernier calipers')===0){
  s.dg='vernier';
  s.d3='vernier';
  s.photo=window.VENU_PHOTOS&&window.VENU_PHOTOS.vernier;
  s.cap=B('The fixed and movable jaws measure an external diameter; the upper small jaws measure an internal diameter, and the depth rod measures depth. The complete main and vernier scales are shown.','बड़े जबड़े बाहरी व्यास, ऊपर के छोटे जबड़े आंतरिक व्यास और गहराई छड़ गहराई मापती है। मुख्य और वर्नियर दोनों पैमाने पूरे दिखाए गए हैं।');
  s.cap3=B('Move the slider to open and close the parallel measuring jaws. The carriage, lock screw, main scale, vernier divisions and depth rod are modelled as parts of one real instrument.','स्लाइडर चलाकर समानांतर मापने वाले जबड़े खोलें और बंद करें। स्लाइडर, लॉक स्क्रू, मुख्य पैमाना, वर्नियर भाग और गहराई छड़ एक ही वास्तविक उपकरण के हिस्सों की तरह दिखते हैं।');
 }
 if(title.indexOf('1.11 Screw gauge (micrometer)')===0){
  s.dg='screw';
  s.d3='screw';
  s.photo=window.VENU_PHOTOS&&window.VENU_PHOTOS.screw;
  s.cap=B('The object sits between the anvil and spindle. The sleeve carries the main scale, the thimble carries the circular scale, and the ratchet applies a nearly constant measuring force.','वस्तु एनविल और स्पिंडल के बीच रखी जाती है। स्लीव पर मुख्य पैमाना, थिम्बल पर वृत्ताकार पैमाना होता है और रैचेट लगभग समान मापन बल लगाता है।');
  s.cap3=B('Rotate the thimble to advance or retract the spindle. The frame, anvil, spindle, sleeve scale, thimble divisions and ratchet are shown as connected mechanical parts.','थिम्बल घुमाकर स्पिंडल को आगे या पीछे करें। फ्रेम, एनविल, स्पिंडल, स्लीव पैमाना, थिम्बल के भाग और रैचेट जुड़े हुए यांत्रिक हिस्सों के रूप में दिखते हैं।');
 }
});
})();