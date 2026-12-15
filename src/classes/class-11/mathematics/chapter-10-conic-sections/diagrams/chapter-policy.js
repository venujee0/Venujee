(function(){
'use strict';
  var ch=(window.VENU_CHAPTERS_DATA||[]).find(function(c){return c.id==="maths-conic-sections";});
  if(!ch||!ch.sections)return;
  [28,29,30,41].forEach(function(i){var s=ch.sections[i];if(s){s.dg=null;}});
  [0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,26,27,28,29,30,31,33,34,35,36,37,38,39,40,41].forEach(function(i){var s=ch.sections[i];if(s){s.dm=null;}});
  [1,2,3,4,5,6,7,8,10,11,12,13,14,15,16,17,19,20,21,22,23,24,25,26,27,28,29,30,32,33,35,36,37,38,39,40,41].forEach(function(i){var s=ch.sections[i];if(s){s.d3=null;}});
})();
