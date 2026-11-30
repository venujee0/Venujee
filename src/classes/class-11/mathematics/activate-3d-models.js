/* Attach working interactive 3D scenes to the topics that need spatial visualization. */
(function(){
'use strict';
var CH=window.VENU_CHAPTERS_DATA||[];
function chapter(id){return CH.filter(function(c){return c.id===id;})[0];}
var c3=chapter('maths-introduction-3d-geometry');
if(c3){
 c3.sections.forEach(function(s){
  if(/coordinate|octant|projection|distance|midpoint|centroid|direction|angle|line|plane|skew|section/i.test(s.h.en))s.d3='spacecoordinates';
 });
}
var c10=chapter('maths-conic-sections');
if(c10){
 c10.sections.forEach(function(s){
  if(/conic|circle|parabola|ellipse|hyperbola|cone/i.test(s.h.en))s.d3='conicsections';
 });
}
})();