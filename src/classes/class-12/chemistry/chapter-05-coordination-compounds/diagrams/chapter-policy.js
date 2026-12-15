(function(){
'use strict';
  var ch=(window.VENU_CHAPTERS_DATA||[]).find(function(c){return c.id==="chemistry-coordination-compounds";});
  if(!ch||!ch.sections)return;
  [29].forEach(function(i){var s=ch.sections[i];if(s){s.dg=null;}});
  [0,1,2,3,4,5,6,7,8,10,11,12,13,14,15,16,17,18,19,20,22,25,26,27,28,29].forEach(function(i){var s=ch.sections[i];if(s){s.dm=null;}});
  [0,1,2,3,4,5,7,8,10,11,12,15,17,21,22,23,24,25,26,27,29].forEach(function(i){var s=ch.sections[i];if(s){s.d3=null;}});
})();
