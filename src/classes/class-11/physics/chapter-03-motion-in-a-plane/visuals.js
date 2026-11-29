(function(){
'use strict';
var ch=(window.VENU_CHAPTERS_DATA||[]).filter(function(x){return x.id==='physics-motion-in-a-plane';})[0];
if(!ch)return;
var B=function(en,hi){return {en:en,hi:hi};};
ch.sections.forEach(function(s){
 var title=s.h&&s.h.en||'';
 delete s.dg;delete s.d3;
 if(/scalars and vectors/i.test(title)){
  s.dg='scalarvector2d';
  s.cap=B('A scalar has magnitude only; a vector has both magnitude and direction.','अदिश में केवल परिमाण होता है; सदिश में परिमाण और दिशा दोनों होते हैं।');
 }else if(/types of vectors/i.test(title)){
  s.dg='vectorTypes2d';
  s.cap=B('Compare equal, parallel and opposite vectors; a zero vector has zero magnitude.','समान, समांतर और विपरीत सदिशों की तुलना करें; शून्य सदिश का परिमाण शून्य होता है।');
 }else if(/dot product/i.test(title)){
  s.dg='dotproduct2d';s.d3='dotproduct3d';
  s.cap=B('The dot product uses the projection of one vector on the other: A · B = AB cos θ.','अदिश गुणनफल में एक सदिश का दूसरे पर प्रक्षेप लेते हैं: A · B = AB cos θ।');
  s.cap3=B('Change the magnitudes and angle. The gold segment shows the projection and the HUD gives the scalar dot product.','परिमाण और कोण बदलें। सुनहरा भाग प्रक्षेप दिखाता है और HUD अदिश गुणनफल बताता है।');
 }else if(/cross product/i.test(title)){
  s.dg='crossproduct2d';s.d3='crossproduct3d';
  s.cap=B('The cross product is perpendicular to the plane of A and B; its direction follows the right-hand rule.','सदिश गुणनफल A और B के तल के लंबवत होता है; इसकी दिशा दाएँ हाथ के नियम से मिलती है।');
  s.cap3=B('Rotate B through 0°–360°. The resultant A × B changes between +z and −z according to the right-hand rule.','B को 0°–360° तक घुमाएँ। दाएँ हाथ के नियम के अनुसार A × B की दिशा +z और −z में बदलती है।');
 }else if(/projectile|horizontal projection/i.test(title)){
  s.dg='projectile2d';s.d3='vectorplane';
  s.cap=B('Resolve the launch velocity into horizontal and vertical components; the path is parabolic.','प्रक्षेपण वेग को क्षैतिज और ऊर्ध्वाधर घटकों में बाँटें; पथ परवलयाकार होता है।');
  s.cap3=B('The launch point is the origin. Change speed and angle to see the trajectory, range and maximum height in the same coordinate plane.','प्रक्षेपण बिंदु मूल बिंदु है। चाल और कोण बदलकर उसी निर्देशांक तल में पथ, परास और अधिकतम ऊँचाई देखें।');
 }else if(/uniform circular|circular motion/i.test(title)){
  s.dg='circular2d';s.d3='circular3d';
  s.cap=B('Velocity is tangent to the circle; centripetal acceleration points toward the centre.','वेग वृत्त की स्पर्शरेखा पर और अभिकेन्द्रीय त्वरण केंद्र की ओर होता है।');
  s.cap3=B('The circular path lies in the x-z plane. Tangential velocity follows the tangent to the path and centripetal acceleration points inward.','वृत्तीय पथ x-z तल में है। स्पर्शरेखीय वेग पथ की स्पर्शरेखा की दिशा में और अभिकेन्द्रीय त्वरण केंद्र की ओर है।');
 }else if(/relative velocity/i.test(title)){
  s.dg='vector2d';s.d3='vectorops';
  s.cap=B('Resolve both velocities into components, then subtract vectorially to obtain relative velocity.','दोनों वेगों को घटकों में बाँटकर सदिश रूप से घटाएँ और सापेक्ष वेग पाएँ।');
  s.cap3=B('Adjust both velocity vectors. The resultant model shows vector addition; reverse the second vector to represent subtraction.','दोनों वेग सदिश बदलें। परिणामी मॉडल सदिश जोड़ दिखाता है; दूसरे सदिश की दिशा उलटकर घटाव समझें।');
 }else if(/vector addition|parallelogram law|vector subtraction/i.test(title)){
  s.dg='vector2d';s.d3='vectorops';
  s.cap=B('Use the head-to-tail triangle or parallelogram construction to obtain the resultant vector.','परिणामी सदिश पाने के लिए सिरा-से-पूँछ त्रिभुज या समांतर चतुर्भुज विधि अपनाएँ।');
  s.cap3=B('Change the x and y components of A and B. Observe both vectors and their resultant in the same plane.','A और B के x तथा y घटक बदलें। उसी तल में दोनों सदिश और उनका परिणामी देखें।');
 }else if(/components|unit vectors|resolution|vector representation|position, velocity and acceleration/i.test(title)){
  s.dg='vectorcomponents2d';s.d3='vectorops';
  s.cap=B('Resolve the vector into x and y components; the components add to reproduce the original vector.','सदिश को x और y घटकों में बाँटें; दोनों घटकों का योग मूल सदिश देता है।');
  s.cap3=B('Move the components of A and B and observe the resultant in the coordinate plane.','A और B के घटक बदलें और निर्देशांक तल में परिणामी देखें।');
 }else{
  s.dg='vectorcomponents2d';s.d3='vectorops';
  s.cap=B('Use the coordinate axes to identify vector direction and components.','सदिश की दिशा और घटक पहचानने के लिए निर्देशांक अक्षों का उपयोग करें।');
  s.cap3=B('Explore the x and y components of vectors in the coordinate plane.','निर्देशांक तल में सदिशों के x और y घटकों को समझें।');
 }
});
})();