/* Final bilingual safeguard: full 0°–360° + JEE special-angle (15°,18°,22.5°,36°,54°,72°,75°) six-function table with stacked fractions. */
(function(){
'use strict';
var chapters=window.VENU_CHAPTERS_DATA||[];
var ch=chapters.filter(function(c){return c.id==='maths-trigonometric-functions';})[0];
if(!ch)throw new Error('Missing trigonometry chapter for final value-table restore');
var section=(ch.sections||[]).filter(function(s){return s.h&&s.h.en==='3.8 Standard-angle values';})[0];
if(!section)throw new Error('Missing standard-angle values topic');
if(!section.body||typeof section.body!=='object')section.body={en:String(section.body||''),hi:String(section.body||'')};
function FR(n,d){return '<span class="fr"><span>'+n+'</span><span>'+d+'</span></span>';}
var UNDEF='Undefined (±∞ limit)';
var rows=[
['0° (0)', '0', '1', '0', UNDEF, '1', UNDEF],
['15° ('+FR('π','12')+')', FR('√6−√2','4'), FR('√6+√2','4'), '2−√3', '2+√3', '√6−√2', '√6+√2'],
['18° ('+FR('π','10')+')', FR('√5−1','4'), FR('√(10+2√5)','4'), FR('√(25−10√5)','5'), '√(5+2√5)', FR('4','√(10+2√5)'), '√5+1'],
['22.5° ('+FR('π','8')+')', FR('√(2−√2)','2'), FR('√(2+√2)','2'), '√2−1', '√2+1', '√(4−2√2)', '√(4+2√2)'],
['30° ('+FR('π','6')+')', FR('1','2'), FR('√3','2'), FR('1','√3'), '√3', FR('2','√3'), '2'],
['36° ('+FR('π','5')+')', FR('√(10−2√5)','4'), FR('√5+1','4'), '√(5−2√5)', FR('√(25+10√5)','5'), '√5−1', FR('4','√(10−2√5)')],
['45° ('+FR('π','4')+')', FR('1','√2'), FR('1','√2'), '1', '1', '√2', '√2'],
['54° ('+FR('3π','10')+')', FR('√5+1','4'), FR('√(10−2√5)','4'), FR('√(25+10√5)','5'), '√(5−2√5)', FR('4','√(10−2√5)'), '√5−1'],
['60° ('+FR('π','3')+')', FR('√3','2'), FR('1','2'), '√3', FR('1','√3'), '2', FR('2','√3')],
['72° ('+FR('2π','5')+')', FR('√(10+2√5)','4'), FR('√5−1','4'), '√(5+2√5)', FR('√(25−10√5)','5'), '√5+1', FR('4','√(10+2√5)')],
['75° ('+FR('5π','12')+')', FR('√6+√2','4'), FR('√6−√2','4'), '2+√3', '2−√3', '√6+√2', '√6−√2'],
['90° ('+FR('π','2')+')', '1', '0', UNDEF, '0', UNDEF, '1'],
['120° ('+FR('2π','3')+')', FR('√3','2'), '−'+FR('1','2'), '−√3', '−'+FR('1','√3'), '−2', FR('2','√3')],
['135° ('+FR('3π','4')+')', FR('1','√2'), '−'+FR('1','√2'), '−1', '−1', '−√2', '√2'],
['150° ('+FR('5π','6')+')', FR('1','2'), '−'+FR('√3','2'), '−'+FR('1','√3'), '−√3', '−'+FR('2','√3'), '2'],
['180° (π)', '0', '−1', '0', UNDEF, '−1', UNDEF],
['210° ('+FR('7π','6')+')', '−'+FR('1','2'), '−'+FR('√3','2'), FR('1','√3'), '√3', '−'+FR('2','√3'), '−2'],
['225° ('+FR('5π','4')+')', '−'+FR('1','√2'), '−'+FR('1','√2'), '1', '1', '−√2', '−√2'],
['240° ('+FR('4π','3')+')', '−'+FR('√3','2'), '−'+FR('1','2'), '√3', FR('1','√3'), '−2', '−'+FR('2','√3')],
['270° ('+FR('3π','2')+')', '−1', '0', UNDEF, '0', UNDEF, '−1'],
['300° ('+FR('5π','3')+')', '−'+FR('√3','2'), FR('1','2'), '−√3', '−'+FR('1','√3'), '2', '−'+FR('2','√3')],
['315° ('+FR('7π','4')+')', '−'+FR('1','√2'), FR('1','√2'), '−1', '−1', '√2', '−√2'],
['330° ('+FR('11π','6')+')', '−'+FR('1','2'), FR('√3','2'), '−'+FR('1','√3'), '−√3', FR('2','√3'), '−2'],
['360° (2π)', '0', '1', '0', UNDEF, '1', UNDEF]
];
function build(lang){
 var hi=lang==='hi';
 var headers=hi?['कोण (रेडियन)','ज्या θ (sin θ)','कोज्या θ (cos θ)','स्पर्शज्या θ (tan θ)','कोटिस्पर्शज्या θ (cot θ)','छेदज्या θ (sec θ)','कोटिछेदज्या θ (cosec θ)']:['Angle (Rad)','Sine · sin θ','Cosine · cos θ','Tangent · tan θ','Cotangent · cot θ','Secant · sec θ','Cosecant · cosec θ'];
 var out='<h3>'+(hi?'0° से 360° (तथा 15°, 18°, 22.5°, 36°, 54°, 72°, 75°) तक छहों त्रिकोणमितीय फलनों के सटीक मान':'Exact values of all six trigonometric functions (0°–360° including 15°, 18°, 22.5°, 36°, 54°, 72°, 75°)')+'</h3><div class="math-table-wrap trig-values-scroll"><table class="math-table"><thead><tr>';
 headers.forEach(function(x){out+='<th>'+x+'</th>';});
 out+='</tr></thead><tbody>';
 rows.forEach(function(r){out+='<tr>';for(var k=0;k<7;k++){var value=r[k];if(hi&&value===UNDEF)value='अपरिभाषित (सीमा ±∞)';out+='<td>'+value+'</td>';}out+='</tr>';});
 out+='</tbody></table></div>';
 out+='<p><b>'+(hi?'फलनों के नाम:':'Function names:')+'</b> '+(hi?'ज्या (sin θ), कोज्या (cos θ), स्पर्शज्या (tan θ), कोटिस्पर्शज्या (cot θ), छेदज्या (sec θ), कोटिछेदज्या (cosec θ)।':'Sine (sin θ), Cosine (cos θ), Tangent (tan θ), Cotangent (cot θ), Secant (sec θ), Cosecant (cosec θ).')+'</p>';
 out+='<p><b>'+(hi?'महत्त्वपूर्ण:':'Important:')+'</b> '+(hi?'जहाँ हर शून्य होता है, वहाँ फलन अपरिभाषित होता है। ±∞ केवल सीमा के व्यवहार को दर्शाता है, उस कोण पर फलन का मान नहीं।':'When a denominator is zero, the function is undefined. ±∞ describes limiting behaviour, not the function value at that angle.')+'</p>';
 return out;
}
function ensure(existing,html){
 if(existing&&existing.indexOf('trig-values-scroll')>=0){
  return existing.replace(/<div class="math-table-wrap trig-values-scroll">[\s\S]*?<\/div>/, html.match(/<div class="math-table-wrap trig-values-scroll">[\s\S]*?<\/div>/)[0]);
 }
 var p=(existing||'').indexOf('</p>');
 return p>=0?(existing.slice(0,p+4)+html+existing.slice(p+4)):(html+(existing||''));
}
section.body.en=ensure(section.body.en,build('en'));
section.body.hi=ensure(section.body.hi,build('hi'));
})();
