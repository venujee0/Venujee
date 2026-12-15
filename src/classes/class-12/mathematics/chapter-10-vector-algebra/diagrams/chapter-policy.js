(function(){
'use strict';
  var ch=(window.VENU_CHAPTERS_DATA||[]).find(function(c){return c.id==="maths-vector-algebra";});
  if(!ch||!ch.sections)return;
  [0,1,2,3,5,6,7,8,9,10,12,13,14,15,16,19,20,21,23,24,25,26,28].forEach(function(i){var s=ch.sections[i];if(s){s.dg=null;}});
  [0,1,2,3,4,5,6,7,8,9,10,11,12,14,15,16,17,18,19,21,22,23,24,25,26,27,28].forEach(function(i){var s=ch.sections[i];if(s){s.dm=null;}});
  [28].forEach(function(i){var s=ch.sections[i];if(s){s.d3=null;}});
})();
