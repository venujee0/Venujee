(function(){
'use strict';
  var ch=(window.VENU_CHAPTERS_DATA||[]).find(function(c){return c.id==="chemistry-practical-organic-analysis-advanced";});
  if(!ch||!ch.sections)return;
  [0,1,4,6,8,9].forEach(function(i){var s=ch.sections[i];if(s){s.dg=null;}});
  [0,1,2,3,5,7,8,9].forEach(function(i){var s=ch.sections[i];if(s){s.dm=null;}});
  [0,1,2,3,4,5,6,7,8,9].forEach(function(i){var s=ch.sections[i];if(s){s.d3=null;}});
})();
