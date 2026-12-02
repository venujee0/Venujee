(function(){'use strict';
var ch=window.VENU_CHAPTERS_DATA.filter(function(x){return x.id==='physics-motion-in-a-plane';})[0];
if(!ch)return;
var unrelated=/<details\b[^>]*>[\s\S]*?(?:straight lines|vertical asymptotes)[\s\S]*?<\/details>/gi;
(ch.sections||[]).forEach(function(section){
 if(!section.body)return;
 section.body.en=String(section.body.en).replace(unrelated,'');
 section.body.hi=String(section.body.hi).replace(unrelated,'');
});
})();