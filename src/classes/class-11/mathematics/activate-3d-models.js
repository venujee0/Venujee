/* Attach topic-matched interactive 3D models to spatial and conic topics. */
(function(){
'use strict';
var CH=window.VENU_CHAPTERS_DATA||[];
function chapter(id){return CH.filter(function(c){return c.id===id;})[0];}
var c3=chapter('maths-introduction-3d-geometry');
if(c3){
 c3.sections.forEach(function(s){
  var h=((s.h&&s.h.en)||'').toLowerCase();
  if(/octants/.test(h))s.d3='octants3d';
  else if(/coordinate planes|projections/.test(h))s.d3='coordinateplanes3d';
  else if(/three perpendicular axes|coordinates$/.test(h))s.d3='spacecoordinates';
  else if(/distance between two points/.test(h))s.d3='distance3d';
  else if(/midpoint and section formula/.test(h))s.d3='section3d';
  else if(/centroid/.test(h))s.d3='centroid3d';
  else if(/direction ratios/.test(h))s.d3='spacevector';
  else if(/direction cosines/.test(h))s.d3='directioncosines3d';
  else if(/angle between two directions/.test(h))s.d3='angle3d';
  else if(/line segment|collinearity/.test(h))s.d3='collinear3d';
  else if(/jee mixed 3d/.test(h))s.d3='mixedspace3d';
  else if(/equation of a line in three dimensions/.test(h))s.d3='lineequation3d';
  else if(/skew lines|shortest distance|common perpendicular/.test(h))s.d3='skewlines';
  else if(/planes, point.plane|normal vector/.test(h))s.d3='plane3d';
  /* No generic 3D fallback: every assigned scene matches the topic geometry. */
 });
}
var cTrig=chapter('maths-trigonometric-functions');
if(cTrig){
 cTrig.sections.forEach(function(s){
  var h=((s.h&&s.h.en)||'').toLowerCase();
  if(/unit circle|trigonometric graphs/.test(h)){s.d3='trigCircleWave';s.cap3={en:'Adjust the angle to connect the rotating unit-circle point with the sine and cosine waves.',hi:'कोण बदलकर एकक वृत्त के घूमते बिंदु को ज्या और कोज्या तरंगों से जोड़कर समझें।'};}
 });
}
var c10=chapter('maths-conic-sections');
if(c10){
 c10.sections.forEach(function(s){
  var h=((s.h&&s.h.en)||'').toLowerCase();
  if(/conics and eccentricity|identify conics|mixed conic/.test(h)){s.d3='conicOverview';s.cap3={en:'Compare the four conic sections by changing the cutting plane on the double cone.',hi:'द्विशंकु पर काटने वाले तल को बदलकर चारों शंकु परिच्छेदों की तुलना करें।'};}
  else if(/circle: centre.radius|general circle equation|intersection of a line and a circle|circle: tangent|radical axis/.test(h)){s.d3='conicCircle';s.cap3={en:'Rotate the cutting plane and inspect the circular section and its centre/radius.',hi:'काटने वाले तल को घुमाकर वृत्तीय परिच्छेद तथा उसका केंद्र और त्रिज्या देखें।'};}
  else if(/parabola: focus|translated and vertical parabolas|parabola: focal chords/.test(h)){s.d3='conicParabola';s.cap3={en:'Explore the parabolic section, focus, directrix and focal chord in 3D.',hi:'3D में परवलयी परिच्छेद, फोकस, नियता और नाभीय जीवा देखें।'};}
  else if(/ellipse: standard|ellipse: foci|ellipse: parametric/.test(h)){s.d3='conicEllipse';s.cap3={en:'Explore the elliptical section, foci and major/minor axes.',hi:'दीर्घवृत्तीय परिच्छेद, दोनों फोकस और दीर्घ/लघु अक्ष देखें।'};}
  else if(/hyperbola: standard|hyperbola: foci|hyperbola: tangent/.test(h)){s.d3='conicHyperbola';s.cap3={en:'Explore both hyperbola branches and their asymptotic directions.',hi:'अतिपरवलय की दोनों शाखाएँ और उनकी अनंतस्पर्शी दिशाएँ देखें।'};}
 });
}
})();