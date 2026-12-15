(function(){
'use strict';
  var ch=(window.VENU_CHAPTERS_DATA||[]).find(function(c){return c.id==="chemistry-class-12-practicals";});
  if(!ch||!ch.sections)return;
  [2].forEach(function(i){var s=ch.sections[i];if(s){s.dg=null;}});
  [0,2].forEach(function(i){var s=ch.sections[i];if(s){s.dm=null;}});
  [0,1,2].forEach(function(i){var s=ch.sections[i];if(s){s.d3=null;}});
})();
