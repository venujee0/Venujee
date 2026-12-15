(function(){
  'use strict';
  var CH = window.VENU_CHAPTERS_DATA || [];
  var ch11 = CH.filter(function(x){ return x.id === 'physics-experimental-skills'; })[0];
  var ch12 = CH.filter(function(x){ return x.id === 'physics-class-12-practicals'; })[0];
  if (!ch11 || !ch12 || !Array.isArray(ch11.sections) || !Array.isArray(ch12.sections)) return;
  var B = function(en, hi){ return { en: en, hi: hi }; };
  var c11Tag = B('Class 12 Physics Practical (Mapped to Class 12 Ch. 15) · JEE Main + Adv','कक्षा 12 भौतिकी प्रायोगिक (कक्षा 12 अध्याय 15 से मैप्ड) · JEE Main + Adv');
  var c12Tag = B('Mapped from P10–P19 · Class 12 Physics Practicals (JEE Main + Adv)','P10–P19 से मैप्ड · कक्षा 12 भौतिकी प्रायोगिक (JEE Main + Adv)');
  ch11.sections.forEach(function(src){
    var titleEn = (src.h && src.h.en) || '';
    var m = titleEn.match(/^(P1[0-9])\b/);
    if (!m) return;
    if (!src.syllabusTag) src.syllabusTag = c11Tag;
    var pCode = m[1];
    if (ch12.sections.some(function(s){ return s.h && s.h.en && s.h.en.indexOf(pCode + ' ') === 0; })) return;
    var clone = Object.assign({}, src, {
      id: 'c12-mapped-' + pCode.toLowerCase(),
      syllabusTag: c12Tag
    });
    ch12.sections.push(clone);
  });
})();
