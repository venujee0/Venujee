(function(){
'use strict';
var ch=(window.VENU_CHAPTERS_DATA||[]).filter(function(x){return x.id==='physics-motion-in-a-plane';})[0];
if(!ch)return;
var B=function(en,hi){return {en:en,hi:hi};};
ch.sections.forEach(function(s){
 var t=s.h&&s.h.en||'';
 delete s.dg;delete s.d3;delete s.cap;delete s.cap3;
 if(/scalars and vectors/i.test(t)){
  s.dg='scalarvector2d';
  s.cap=B('A scalar has magnitude only; a vector has magnitude and direction.','अदिश में केवल परिमाण होता है; सदिश में परिमाण और दिशा दोनों होते हैं।');
 }else if(/vector representation/i.test(t)){
  s.dg='vectorcomponents2d';s.d3='vectorops';
  s.cap=B('A vector is represented by an arrow: its length gives magnitude and its arrowhead gives direction.','सदिश को तीर से दिखाते हैं: तीर की लंबाई परिमाण और नोक दिशा बताती है।');
  s.cap3=B('The coordinate axes show the components of each vector and the resultant in one common frame.','निर्देशांक अक्ष एक ही निर्देश तंत्र में प्रत्येक सदिश के घटक और परिणामी दिखाते हैं।');
 }else if(/types of vectors/i.test(t)){
  s.dg='vectorTypes2d';
  s.cap=B('Equal vectors have equal magnitude and direction; opposite vectors have equal magnitude and reverse directions.','समान सदिशों का परिमाण और दिशा समान होते हैं; विपरीत सदिशों का परिमाण समान और दिशाएँ उलटी होती हैं।');
 }else if(/components of a vector|unit vectors|resolution along/i.test(t)){
  s.dg='vectorcomponents2d';s.d3='vectorops';
  s.cap=B('Resolve a vector into perpendicular x- and y-components; their vector sum reconstructs the original.','सदिश को परस्पर लंबवत x और y घटकों में बाँटें; उनका सदिश योग मूल सदिश देता है।');
  s.cap3=B('Change the components and observe the original vectors and resultant against the x, y and z axes.','घटक बदलें और x, y तथा z अक्षों के सापेक्ष मूल सदिश तथा परिणामी देखें।');
 }else if(/triangle law|parallelogram law/i.test(t)){
  s.dg='vector2d';s.d3='vectorops';
  s.cap=B('The head-to-tail construction gives the resultant; subtraction is addition of the reversed vector.','सिरा-से-पूँछ विधि से परिणामी मिलता है; घटाव में दूसरे सदिश का उलटा जोड़ते हैं।');
  s.cap3=B('Change both vectors and compare A, B and A + B in the coordinate frame.','दोनों सदिश बदलकर निर्देशांक तंत्र में A, B और A + B की तुलना करें।');
 }else if(/vector subtraction/i.test(t)){
  s.dg='vectorSubtraction2d';s.d3='vectorsub3d';
  s.cap=B('Vector subtraction is addition of the reversed vector: A − B = A + (−B).','सदिश घटाव, उलटे सदिश को जोड़ना है: A − B = A + (−B)।');
  s.cap3=B('The green arrow is −B drawn from the tip of A; the gold arrow is the resultant A − B.','हरा तीर A के सिरे से खींचा गया −B है; सुनहरा तीर परिणामी A − B है।');
 }else if(/dot product/i.test(t)){
  s.dg='dotproduct2d';s.d3='dotproduct3d';
  s.cap=B('The dot product equals the magnitude of A multiplied by the projection of B along A: A · B = AB cos θ.','अदिश गुणनफल A के परिमाण और A की दिशा में B के प्रक्षेप का गुणनफल है: A · B = AB cos θ।');
  s.cap3=B('The gold segment is the projection of B onto A; change magnitudes and θ to see the dot product change.','सुनहरा भाग A पर B का प्रक्षेप है; परिमाण और θ बदलकर अदिश गुणनफल में परिवर्तन देखें।');
 }else if(/cross product/i.test(t)){
  s.dg='crossproduct2d';s.d3='crossproduct3d';
  s.cap=B('The cross product is perpendicular to the plane of A and B; use the right-hand rule for its direction.','सदिश गुणनफल A और B के तल के लंबवत होता है; दिशा के लिए दाएँ हाथ का नियम लगाएँ।');
  s.cap3=B('Rotate B through 0°–360°; the normal vector changes direction according to the right-hand rule.','B को 0°–360° घुमाएँ; अभिलंब सदिश की दिशा दाएँ हाथ के नियम के अनुसार बदलती है।');
 }else if(/position, velocity and acceleration/i.test(t)){
  s.dg='vectorcomponents2d';s.d3='vectorops';
  s.cap=B('Position, velocity and acceleration are vectors; their directions are shown relative to the coordinate axes.','स्थिति, वेग और त्वरण सदिश हैं; उनकी दिशाएँ निर्देशांक अक्षों के सापेक्ष दिखाई गई हैं।');
  s.cap3=B('Observe vector components in a common coordinate frame; the z-axis is shown separately for spatial orientation.','एक ही निर्देशांक तंत्र में सदिश घटक देखें; स्थानिक दिशा के लिए z-अक्ष अलग दिखाया गया है।');
 }else if(/two-dimensional motion/i.test(t)){
  s.dg='projectile2d';s.d3='vectorplane';
  s.cap=B('Horizontal and vertical motions are independent; gravity changes only the vertical velocity.','क्षैतिज और ऊर्ध्वाधर गतियाँ स्वतंत्र हैं; गुरुत्व केवल ऊर्ध्वाधर वेग बदलता है।');
  s.cap3=B('The launch point is the origin; the trajectory stays in the vertical x-y plane.','प्रक्षेपण बिंदु मूल बिंदु है; पथ ऊर्ध्वाधर x-y तल में रहता है।');
 }else if(/horizontal projection/i.test(t)){
  s.dg='horizontalProjection2d';s.d3='horizontal3d';
  s.cap=B('A horizontally projected body has constant horizontal velocity and downward vertical acceleration g.','क्षैतिज रूप से प्रक्षेपित वस्तु का क्षैतिज वेग स्थिर और ऊर्ध्वाधर त्वरण g नीचे की ओर होता है।');
  s.cap3=B('The object is launched horizontally from height h. Its initial vertical velocity is zero; gravity bends the path downward.','वस्तु को h ऊँचाई से क्षैतिज दिशा में छोड़ा जाता है। प्रारंभिक ऊर्ध्वाधर वेग शून्य है; गुरुत्व पथ को नीचे मोड़ता है।');
 }else if(/projectile/i.test(t)){
  s.dg='projectile2d';s.d3='vectorplane';
  s.cap=B('The projectile follows a parabola; horizontal velocity stays constant while vertical velocity changes by g.','प्रक्षेप्य परवलयाकार पथ पर चलता है; क्षैतिज वेग स्थिर रहता है और ऊर्ध्वाधर वेग g से बदलता है।');
  s.cap3=B('The axes meet at the launch point. Change speed and angle to inspect the path, range and maximum height.','अक्ष प्रक्षेपण बिंदु पर मिलते हैं। चाल और कोण बदलकर पथ, परास और अधिकतम ऊँचाई देखें।');
 }else if(/relative velocity/i.test(t)){
  s.dg='vectorSubtraction2d';s.d3='vectorsub3d';
  s.cap=B('Relative velocity is a vector difference: v_AB = v_A − v_B.','सापेक्ष वेग सदिश अंतर है: v_AB = v_A − v_B।');
  s.cap3=B('The green arrow is −v_B drawn from the tip of v_A; the gold arrow is v_AB = v_A − v_B.','हरा तीर v_A के सिरे से खींचा गया −v_B है; सुनहरा तीर v_AB = v_A − v_B है।');
 }else if(/uniform circular|circular motion/i.test(t)){
  s.dg='circular2d';s.d3='circular3d';
  s.cap=B('Velocity is tangent to the circular path; centripetal acceleration points toward the centre.','वेग वृत्तीय पथ की स्पर्शरेखा पर होता है; अभिकेन्द्रीय त्वरण केंद्र की ओर होता है।');
  s.cap3=B('The circular path lies in one plane; tangential velocity and inward centripetal acceleration are shown at the moving point.','वृत्तीय पथ एक तल में है; गतिमान बिंदु पर स्पर्शरेखीय वेग और अंदर की ओर अभिकेन्द्रीय त्वरण दिखाए गए हैं।');
 }else{
  s.dg='vectorcomponents2d';
  s.cap=B('Use the labelled axes to read vector direction and components.','सदिश की दिशा और घटक पढ़ने के लिए नामांकित अक्षों का उपयोग करें।');
 }
});
})();