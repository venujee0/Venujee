(function(){
'use strict';
  var ch=(window.VENU_CHAPTERS_DATA||[]).find(function(c){return c.id==="chemistry-haloalkanes-and-haloarenes";});
  if(!ch||!ch.sections)return;
  [25].forEach(function(i){var s=ch.sections[i];if(s){s.dg=null;}});
  [1,2,9,10,11,12,13,14,15,16,17,18,20,21,22,23,25].forEach(function(i){var s=ch.sections[i];if(s){s.dm=null;}});
  [0,1,2,3,4,5,6,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,25].forEach(function(i){var s=ch.sections[i];if(s){s.d3=null;}});
})();
