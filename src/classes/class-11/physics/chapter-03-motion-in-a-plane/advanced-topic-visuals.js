(function(){'use strict';var ch=(window.VENU_CHAPTERS_DATA||[]).filter(function(x){return x.id==='physics-motion-in-a-plane';})[0];if(!ch)return;ch.sections.forEach(function(s){if(s.id==='motion-plane-3d'){window.VENU_DG.c3_motionSpace3d2d=window.VENU_DG.motionSpace3d2d;window.VENU_D3.c3_motionSpace3d=window.VENU_D3.motionSpace3d;s.dg='c3_motionSpace3d2d';s.d3='c3_motionSpace3d';s.cap={en:'Position vector and x, y, z components',hi:'स्थिति सदिश और x, y, z घटक'};s.cap3={en:'Rotate the coordinate frame and vary velocity components',hi:'निर्देशांक तंत्र घुमाएँ और वेग घटक बदलें'};}if(s.id==='inclined-projectile'){window.VENU_DG.c3_inclinedProjectile2d=window.VENU_DG.inclinedProjectile2d;window.VENU_D3.c3_inclinedProjectile3d=window.VENU_D3.inclinedProjectile3d;s.dg='c3_inclinedProjectile2d';s.d3='c3_inclinedProjectile3d';s.cap={en:'Projectile path and range measured along the inclined plane',hi:'प्रक्षेप्य पथ और झुके तल के अनुदिश परास'};s.cap3={en:'Adjust incline angle, launch angle and speed',hi:'तल का कोण, प्रक्षेपण कोण और चाल बदलें'};}});})();
/* Master-plan extension topics: unique bilingual diagrams and dedicated interactive 3D wrappers. */
(function(){
 'use strict';
 var DG=window.VENU_DG||(window.VENU_DG={}),D3=window.VENU_D3||(window.VENU_D3={});
 var specs={
  c3_polygonLaw:['Polygon law of vector addition','सदिश योग का बहुभुज नियम','triangleAddition','Head-to-tail chain','सिर-से-पूँछ सदिश श्रृंखला'],
  c3_scalarComponents:['Scalar multiplication and components','अदिश गुणन एवं घटक','components','Scale and resolve each component','हर घटक का मापन और वियोजन'],
  c3_dotGeometry:['Projection from dot product','डॉट गुणनफल से प्रक्षेप','dotProduct','Projection length along A','A की दिशा में प्रक्षेप लंबाई'],
  c3_crossGeometry:['Cross product area and direction','क्रॉस गुणनफल का क्षेत्रफल और दिशा','crossProduct','Area and right-hand direction','क्षेत्रफल एवं दाएँ हाथ की दिशा'],
  c3_rainMan:['Rain-man relative velocity','वर्षा-व्यक्ति सापेक्ष वेग','relativeVelocity','Subtract observer velocity','प्रेक्षक का वेग घटाओ'],
  c3_boatRiver:['Boat and river velocity triangle','नाव एवं नदी वेग त्रिभुज','relativeVelocity','Across speed and downstream drift','नदी-पार चाल एवं बहाव'],
  c3_obliqueProjectile:['Oblique projectile components','तिर्यक प्रक्षेप्य के घटक','projectileIntro','Horizontal and vertical components','क्षैतिज एवं ऊर्ध्वाधर घटक'],
  c3_maxRange:['Maximum range at 45 degrees','45° पर अधिकतम परास','projectileMetrics','Complementary angles give equal range','पूरक कोण समान परास देते हैं'],
  c3_projectileHeight:['Horizontal launch from height','ऊँचाई से क्षैतिज प्रक्षेपण','horizontalProjection','Independent horizontal and vertical motion','स्वतंत्र क्षैतिज एवं ऊर्ध्वाधर गति'],
  c3_angularKinematics:['Angular displacement and velocity','कोणीय विस्थापन एवं वेग','uniformCircular','Rotation angle and angular speed','घूर्णन कोण एवं कोणीय चाल'],
  c3_tangentialAcceleration:['Radial and tangential acceleration','अरीय एवं स्पर्शरेखीय त्वरण','circularAnalysis','Two perpendicular acceleration components','दो परस्पर लंबवत त्वरण घटक'],
  c3_olympiadVector:['Olympiad vector and projectile strategy','ओलंपियाड सदिश एवं प्रक्षेप्य रणनीति','projectileIntro','Resolve, compare and verify','वियोजित करो, तुलना करो, जाँचो'],
  c3_vector3dComponents:['Three-dimensional vector components','तीन विमाओं में सदिश घटक','components','x, y and z axes','x, y और z अक्ष'],
  c3_relativeProjectiles:['Relative motion of two projectiles','दो प्रक्षेप्यों की सापेक्ष गति','relativeVelocity','Common gravity cancels','समान गुरुत्वीय त्वरण कट जाता है'],
  c3_tripleProduct:['Vector triple product','सदिश त्रिगुण गुणनफल','crossProduct','Scalar volume and vector direction','अदिश आयतन एवं सदिश दिशा']
 };
 Object.keys(specs).forEach(function(key,i){
  var a=specs[key],base=D3['c3_'+a[2]];if(!base)return;
  DG[key]=function(lang){
   var h=lang==='hi',title=h?a[1]:a[0],label=h?a[4]:a[3];
   var shapes=[
    '<path d="M95 230L230 100L360 210L515 80" fill="none" stroke="#2563eb" stroke-width="4"/><path d="M95 230L515 80" stroke="#16a34a" stroke-width="4" stroke-dasharray="7 4"/>',
    '<path d="M110 240H530M110 240V65" stroke="#64748b" stroke-width="2"/><path d="M160 210L320 120L480 65" stroke="#2563eb" stroke-width="4" fill="none"/><path d="M160 210H480" stroke="#16a34a" stroke-width="3"/>',
    '<path d="M120 220H520" stroke="#64748b" stroke-width="2"/><path d="M170 220L430 95" stroke="#2563eb" stroke-width="4"/><path d="M170 220L430 220" stroke="#16a34a" stroke-width="3"/><path d="M430 220V95" stroke="#d97706" stroke-width="3" stroke-dasharray="5 4"/>',
    '<path d="M150 235L330 90L500 235Z" fill="#dbeafe" stroke="#2563eb" stroke-width="3"/><path d="M150 235L500 235" stroke="#16a34a" stroke-width="3"/><path d="M330 90V235" stroke="#d97706" stroke-width="3" stroke-dasharray="5 4"/>',
    '<path d="M100 230H530" stroke="#64748b" stroke-width="2"/><path d="M130 215L480 85" stroke="#2563eb" stroke-width="4"/><path d="M130 215L130 85" stroke="#d97706" stroke-width="3"/><path d="M130 215L480 215" stroke="#16a34a" stroke-width="3"/>',
    '<path d="M100 230H530" stroke="#64748b" stroke-width="2"/><path d="M130 220L400 90" stroke="#2563eb" stroke-width="4"/><path d="M130 220L130 100" stroke="#d97706" stroke-width="3"/><path d="M130 100L400 100" stroke="#16a34a" stroke-width="3"/>',
    '<path d="M95 240V55M95 240H550" stroke="#64748b" stroke-width="2"/><path d="M105 225Q240 30 520 210" stroke="#2563eb" stroke-width="4" fill="none"/><path d="M105 225H520" stroke="#16a34a" stroke-dasharray="6 4"/>',
    '<path d="M95 240V55M95 240H550" stroke="#64748b" stroke-width="2"/><path d="M110 225Q300 35 520 225" stroke="#2563eb" stroke-width="4" fill="none"/><path d="M300 55V240" stroke="#d97706" stroke-dasharray="5 4"/>',
    '<path d="M100 240V55M100 240H550" stroke="#64748b" stroke-width="2"/><path d="M115 80L510 80L510 235" stroke="#2563eb" stroke-width="4" fill="none"/><path d="M115 80V235" stroke="#d97706" stroke-dasharray="5 4"/>',
    '<circle cx="320" cy="170" r="105" fill="#eff6ff" stroke="#2563eb" stroke-width="3"/><path d="M320 170L420 100" stroke="#16a34a" stroke-width="4"/><path d="M320 170L320 65" stroke="#d97706" stroke-width="3"/>',
    '<circle cx="320" cy="170" r="105" fill="#eff6ff" stroke="#2563eb" stroke-width="3"/><path d="M320 170L425 170" stroke="#16a34a" stroke-width="4"/><path d="M320 170V65" stroke="#d97706" stroke-width="4"/>',
    '<path d="M100 230H540" stroke="#64748b" stroke-width="2"/><path d="M130 215Q260 50 520 190" stroke="#2563eb" stroke-width="4" fill="none"/><circle cx="330" cy="112" r="6" fill="#16a34a"/>',
    '<path d="M130 240V65M130 240H535" stroke="#64748b" stroke-width="2"/><path d="M130 240L460 85" stroke="#2563eb" stroke-width="4"/><path d="M130 240L130 85M130 240H460" stroke="#d97706" stroke-width="2"/>',
    '<path d="M100 230H530" stroke="#64748b" stroke-width="2"/><path d="M120 205L490 80" stroke="#2563eb" stroke-width="4"/><path d="M120 80L490 205" stroke="#d97706" stroke-width="4"/><circle cx="305" cy="143" r="7" fill="#16a34a"/>',
    '<path d="M145 230L320 75L495 230" fill="none" stroke="#2563eb" stroke-width="4"/><path d="M145 230H495" stroke="#16a34a" stroke-width="3"/><path d="M320 75V230" stroke="#d97706" stroke-width="3" stroke-dasharray="5 4"/>'
   ];
   return '<svg class="diagram2d" viewBox="0 0 640 300" role="img" aria-label="'+title+'"><rect x="8" y="8" width="624" height="284" rx="12" fill="#fff" stroke="#cbd5e1"/><text x="320" y="34" text-anchor="middle" font-size="19" font-weight="700">'+title+'</text>'+shapes[i]+'<text x="320" y="270" text-anchor="middle" font-size="14">'+label+'</text></svg>';
  };
  D3[key]={en:a[0],hi:a[1],h:base.h||1.1,duration:base.duration||10,view:base.view,params:base.params||[],frame:function(S,t,P,l){base.frame(S,t,P,l);S.hud(.5,.78,l==='hi'?a[1]:a[0],'accent',11,'center',true);}};
 });
})();