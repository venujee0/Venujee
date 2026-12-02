/* Textbook-style notation for Class XI Mathematics only; Class XII and other subjects remain untouched. */
(function(){
'use strict';
var CH=window.VENU_CHAPTERS_DATA||[];
function notation(value){
 if(typeof value!=='string')return value;
 var s=value;
 /* Convert simple radicals to a true overbarred radical instead of a bare √ character. */
 s=s.replace(/√\(([^()<>]+)\)/g,function(_,inside){
  return '<span class="math-radical" role="math" aria-label="square root of '+inside+'"><span class="math-root-sign">√</span><span class="math-radicand">'+inside+'</span></span>';
 });
 /* Textbook limit layout: lim with x→a directly underneath. */
 s=s.replace(/\blim\s*\(\s*([^()]+?)\s*\)/g,function(_,sub){
  return '<span class="math-limit" role="math" aria-label="limit as '+sub+'"><span>lim</span><span class="math-limit-sub">'+sub+'</span></span>';
 });
 /* Render compact algebraic fractions as stacked textbook numerator/denominator. */
 s=s.replace(/(^|[=,(;\s])([−-]?\\d+[A-Za-z0-9₀-₉⁰-⁹²³⁴⁵⁶⁷⁸⁹_]*|[A-Za-z][₀-₉⁰-⁹²³⁴⁵⁶⁷⁸⁹_]*|\\([^()<>]+\\)|\\[[^\\[\\]<>]+\\])\\s*\\/\\s*([−-]?\\d+[A-Za-z0-9₀-₉⁰-⁹²³⁴⁵⁶⁷⁸⁹_]*|[A-Za-z][₀-₉⁰-⁹²³⁴⁵⁶⁷⁸⁹_]*|\\([^()<>]+\\)|\\[[^\\[\\]<>]+\\])/g,
  function(_,prefix,num,den){return prefix+'<span class="math-frac" role="math"><span class="math-frac-num">'+num+'</span><span class="math-frac-den">'+den+'</span></span>';});
 return s;
}
CH.forEach(function(ch){
 if(ch.cls!==11||ch.subject!=='maths')return;
 (ch.sections||[]).forEach(function(section){
  if(section.h){section.h.en=notation(section.h.en);section.h.hi=notation(section.h.hi);}
  if(section.body){section.body.en=notation(section.body.en);section.body.hi=notation(section.body.hi);}
  if(section.cap&&typeof section.cap==='object'){section.cap.en=notation(section.cap.en);section.cap.hi=notation(section.cap.hi);}
  if(section.cap3&&typeof section.cap3==='object'){section.cap3.en=notation(section.cap3.en);section.cap3.hi=notation(section.cap3.hi);}
 });
 (ch.formulas||[]).forEach(function(row){
  if(Array.isArray(row)){if(row[0]){row[0].en=notation(row[0].en);row[0].hi=notation(row[0].hi);}if(typeof row[1]==='string')row[1]=notation(row[1]);}
 });
 (ch.examples||[]).forEach(function(example){
  ['q','a','solution','explain'].forEach(function(k){if(example[k]&&typeof example[k]==='object'){example[k].en=notation(example[k].en);example[k].hi=notation(example[k].hi);}});
 });
});
})();