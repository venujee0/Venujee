(function(){
'use strict';
  var ch=(window.VENU_CHAPTERS_DATA||[]).find(function(c){return c.id==="physics-electromagnetic-waves";});
  if(!ch||!ch.sections)return;
  [17].forEach(function(i){var s=ch.sections[i];if(s){s.dg=null;}});
  [1,2,3,4,5,6,7,9,10,11,12,13,14,15,16,17].forEach(function(i){var s=ch.sections[i];if(s){s.dm=null;}});
  [0,1,17].forEach(function(i){var s=ch.sections[i];if(s){s.d3=null;}});
})();
