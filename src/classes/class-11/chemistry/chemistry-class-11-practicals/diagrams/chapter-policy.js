(function(){
'use strict';
  var ch=(window.VENU_CHAPTERS_DATA||[]).find(function(c){return c.id==="chemistry-class-11-practicals";});
  if(!ch||!ch.sections)return;
  [2,3].forEach(function(i){var s=ch.sections[i];if(s){s.dg=null;}});
  [0,1,2,3].forEach(function(i){var s=ch.sections[i];if(s){s.dm=null;}});
  [0,1,2,3].forEach(function(i){var s=ch.sections[i];if(s){s.d3=null;}});
})();
