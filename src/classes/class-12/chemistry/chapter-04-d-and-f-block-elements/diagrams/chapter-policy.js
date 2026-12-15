(function(){
'use strict';
  var ch=(window.VENU_CHAPTERS_DATA||[]).find(function(c){return c.id==="chemistry-d-and-f-block-elements";});
  if(!ch||!ch.sections)return;
  [1,2,3,4,6,7,8,9,11,12,13,15,18,19,20,21,22,23,24,25,26].forEach(function(i){var s=ch.sections[i];if(s){s.dg=null;}});
  [0,1,2,3,4,5,6,10,12,13,15,17,18,19,20,21,22,23,24,25,26].forEach(function(i){var s=ch.sections[i];if(s){s.dm=null;}});
  [0,1,2,3,4,5,6,7,8,9,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26].forEach(function(i){var s=ch.sections[i];if(s){s.d3=null;}});
})();
