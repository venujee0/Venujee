/* Final bilingual safeguard: retain the full 0°–360° six-function table after all topic augmenters run. */
(function(){
'use strict';
var chapters=window.VENU_CHAPTERS_DATA||[];
var ch=chapters.filter(function(c){return c.id==='maths-trigonometric-functions';})[0];
if(!ch)throw new Error('Missing trigonometry chapter for final value-table restore');
var section=(ch.sections||[]).filter(function(s){return s.h&&s.h.en==='3.8 Standard-angle values';})[0];
if(!section)throw new Error('Missing standard-angle values topic');
if(!section.body||typeof section.body!=='object')section.body={en:String(section.body||''),hi:String(section.body||'')};
var rows=[
['0°','0','1','0','Undefined (±∞ limit)','1','Undefined (±∞ limit)','अपरिभाषित (सीमा ±∞)','अपरिभाषित (सीमा ±∞)'],
['30°','1/2','√3/2','1/√3','√3','2/√3','2','',''],
['45°','1/√2','1/√2','1','1','√2','√2','',''],
['60°','√3/2','1/2','√3','1/√3','2','2/√3','',''],
['90°','1','0','Undefined (±∞ limit)','0','Undefined (±∞ limit)','1','अपरिभाषित (सीमा ±∞)',''],
['120°','√3/2','−1/2','−√3','−1/√3','−2','2/√3','',''],
['135°','1/√2','−1/√2','−1','−1','−√2','√2','',''],
['150°','1/2','−√3/2','−1/√3','−√3','−2','2','',''],
['180°','0','−1','0','Undefined (±∞ limit)','−1','Undefined (±∞ limit)','अपरिभाषित (सीमा ±∞)','अपरिभाषित (सीमा ±∞)'],
['210°','−1/2','−√3/2','1/√3','√3','−2/√3','−2','',''],
['225°','−1/√2','−1/√2','1','1','−√2','−√2','',''],
['240°','−√3/2','−1/2','√3','1/√3','−2','−2/√3','',''],
['270°','−1','0','Undefined (±∞ limit)','0','Undefined (±∞ limit)','−1','अपरिभाषित (सीमा ±∞)',''],
['300°','−√3/2','1/2','−√3','−1/√3','2','−2/√3','',''],
['315°','−1/√2','1/√2','−1','−1','√2','−√2','',''],
['330°','−1/2','√3/2','−1/√3','−√3','2/√3','−2','',''],
['360°','0','1','0','Undefined (±∞ limit)','1','Undefined (±∞ limit)','अपरिभाषित (सीमा ±∞)','अपरिभाषित (सीमा ±∞)']
];
function build(lang){
 var hi=lang==='hi';
 var headers=hi?['कोण','ज्या θ (sin θ)','कोज्या θ (cos θ)','स्पर्शज्या θ (tan θ)','कोटिस्पर्शज्या θ (cot θ)','छेदज्या θ (sec θ)','कोटिछेदज्या θ (cosec θ)']:['Angle','Sine · sin θ','Cosine · cos θ','Tangent · tan θ','Cotangent · cot θ','Secant · sec θ','Cosecant · cosec θ'];
 var out='<h3>'+(hi?'0° से 360° तक छहों त्रिकोणमितीय फलनों के सटीक मान':'Exact values of all six trigonometric functions from 0° to 360°')+'</h3><div class="math-table-wrap trig-values-scroll"><table class="math-table"><thead><tr>';
 headers.forEach(function(x){out+='<th>'+x+'</th>';});
 out+='</tr></thead><tbody>';
 rows.forEach(function(r){out+='<tr>';for(var k=0;k<7;k++){var value=r[k];if(hi&&value.indexOf('Undefined')===0)value='अपरिभाषित (सीमा ±∞)';out+='<td>'+value+'</td>';}out+='</tr>';});
 out+='</tbody></table></div>';
 out+='<p><b>'+(hi?'फलनों के नाम:':'Function names:')+'</b> '+(hi?'ज्या (sin θ), कोज्या (cos θ), स्पर्शज्या (tan θ), कोटिस्पर्शज्या (cot θ), छेदज्या (sec θ), कोटिछेदज्या (cosec θ)।':'Sine (sin θ), Cosine (cos θ), Tangent (tan θ), Cotangent (cot θ), Secant (sec θ), Cosecant (cosec θ).')+'</p>';
 out+='<p><b>'+(hi?'महत्त्वपूर्ण:':'Important:')+'</b> '+(hi?'जहाँ हर शून्य होता है, वहाँ फलन अपरिभाषित होता है। ±∞ केवल सीमा के व्यवहार को दर्शाता है, उस कोण पर फलन का मान नहीं।':'When a denominator is zero, the function is undefined. ±∞ describes limiting behaviour, not the function value at that angle.')+'</p>';
 return out;
}
function ensure(existing,html){
 if(existing&&existing.indexOf('trig-values-scroll')>=0)return existing;
 var p=(existing||'').indexOf('</p>');
 return p>=0?(existing.slice(0,p+4)+html+existing.slice(p+4)):(html+(existing||''));
}
section.body.en=ensure(section.body.en,build('en'));
section.body.hi=ensure(section.body.hi,build('hi'));
})();
(function(){
 'use strict';
 var ch=(window.VENU_CHAPTERS_DATA||[]).find(function(x){return x.id==='maths-trigonometric-functions';});
 if(!ch)return;
 var pairs=[
  [/\\breference\\s+angle\\b/gi,'संदर्भ कोण'],
  [/\\bopposite\\b/gi,'लंब'],
  [/\\badjacent\\b/gi,'आधार'],
  [/\\bhypotenuse\\b/gi,'कर्ण'],
  [/\\bcosecant\\b/gi,'कोटिछेदज्या'],
  [/\\bcotangent\\b/gi,'कोटिस्पर्शज्या'],
  [/\\bsecant\\b/gi,'छेदज्या'],
  [/\\btangent\\b/gi,'स्पर्शज्या'],
  [/\\bcosine\\b/gi,'कोज्या'],
  [/\\bsine\\b/gi,'ज्या'],
  [/\\bdomain\\b/gi,'प्रांत'],
  [/\\brange\\b/gi,'परिसर'],
  [/\\bperiodicity\\b/gi,'आवर्तिता']
 ];
 function clean(value){
  return String(value||'').split(/(<[^>]*>)/g).map(function(part,i){
   if(i%2)return part;
   pairs.forEach(function(pair){part=part.replace(pair[0],pair[1]);});
   return part;
  }).join('');
 }
 ch.sections.forEach(function(s){
  if(s.h&&s.h.hi)s.h.hi=clean(s.h.hi);
  if(s.body&&s.body.hi)s.body.hi=clean(s.body.hi);
  if(s.cap&&s.cap.hi)s.cap.hi=clean(s.cap.hi);
 });
})();