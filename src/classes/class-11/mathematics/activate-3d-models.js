/* Attach topic-matched interactive 3D models to spatial and conic topics. */
(function(){
'use strict';
var CH=window.VENU_CHAPTERS_DATA||[];
function chapter(id){return CH.filter(function(c){return c.id===id;})[0];}
var c3=chapter('maths-introduction-3d-geometry');
if(c3){
 c3.sections.forEach(function(s){
  var h=((s.h&&s.h.en)||'').toLowerCase();
  if(/coordinate|octant|projection/.test(h))s.d3='spacecoordinates';
  else if(/direction|cosine|ratio|angle between/.test(h))s.d3='spacevector';
  else if(/skew|shortest distance|common perpendicular/.test(h))s.d3='skewlines';
  else if(/plane|normal vector/.test(h))s.d3='plane3d';
  else if(/section formula|midpoint|centroid|distance/.test(h))s.d3='section3d';
  /* No generic 3D fallback: only attach a model when its geometry matches the topic. */
 });
}
var c10=chapter('maths-conic-sections');
if(c10&&c10.sections.length)c10.sections[0].d3='conicsections';
})();