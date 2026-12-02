(function(){'use strict';
var ch=window.VENU_CHAPTERS_DATA.filter(function(x){return x.id==='physics-motion-in-a-plane';})[0];
if(!ch)return;
var section=(ch.sections||[]).find(function(s){return s.h&&s.h.en==='3.1 Scalars and vectors';});
if(!section||!section.body)return;
var unrelated=/<details\\b[^>]*>[\\s\\S]*?(?:straight lines|vertical asymptotes)[\\s\\S]*?<\\/details>/gi;
section.body.en=String(section.body.en).replace(unrelated,'');
section.body.hi=String(section.body.hi).replace(unrelated,'');
})();