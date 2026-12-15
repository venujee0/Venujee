/* Adds an expandable, bilingual problem-solving path and common-mistake note to every numbered topic. */
(function(){
'use strict';
var CH=window.VENU_CHAPTERS_DATA||[];
var base=[
['First read what the question gives and what it asks. Rewrite the data using the symbols used in the chapter.','प्रश्न में दी गई जानकारी और पूछा गया मान अलग-अलग पहचानें। दिए गए मानों को अध्याय के संकेतों में लिखें।'],
['Choose the definition or formula that directly connects the given data to the required result. Do not select a formula only because it looks familiar.','ऐसी परिभाषा या सूत्र चुनें जो दिए गए मानों को माँगे गए परिणाम से सीधे जोड़ता हो। केवल पहचान देखकर सूत्र न चुनें।'],
['Substitute values carefully, keep signs and units visible, and simplify one line at a time.','मान सावधानी से रखें, चिह्न और इकाइयाँ स्पष्ट रखें तथा हर पंक्ति को अलग सरल करें।'],
['Check the domain, boundary condition or special case before writing the final answer.','अंतिम उत्तर लिखने से पहले प्रांत, सीमा-शर्त या विशेष स्थिति की जाँच करें।']
];
var rules={
1:['For sets, first decide whether the question asks for an element, a subset, a union, an intersection or a complement. Draw a Venn diagram for overlapping groups.','समुच्चय के प्रश्न में पहले तय करें कि अवयव, उपसमुच्चय, संघ, प्रतिच्छेद या पूरक पूछा है। समूहों में overlap हो तो वेन आरेख बनाएँ।','Do not count an element in an overlap twice. The complement is always relative to the stated universal set.','प्रतिच्छेद वाले अवयव को दो बार न गिनें। पूरक हमेशा दिए गए सार्वत्रिक समुच्चय के सापेक्ष होता है।'],
2:['For a relation, list ordered pairs and identify the first- and second-coordinate sets. For a function, every input must have exactly one output. For composition, work from the inside function outward.','संबंध में क्रमित युग्म लिखकर पहले और दूसरे निर्देशांक के समुच्चय पहचानें। फलन में हर input का ठीक एक output होना चाहिए। संयोजन में अंदर वाले फलन से शुरुआत करें।','Do not interchange domain and range, and do not reverse the order in f(g(x)).','प्रांत और परिसर को न बदलें तथा f(g(x)) में फलनों का क्रम उलटा न करें।'],
3:['Convert degrees to radians before using calculus or radian-based graph rules. For equations, find the reference angle, determine the correct quadrants, then add the period.','कलन या रेडियन-आधारित आलेख नियम लगाने से पहले डिग्री को रेडियन में बदलें। समीकरण में संदर्भ कोण, सही चतुर्थांश और फिर आवर्त जोड़ें।','Do not draw tan/cot as straight lines; mark their vertical asymptotes and undefined points.','tan/cot को सीधी रेखा न बनाएँ; उनके ऊर्ध्वाधर अनंतस्पर्शी और अपरिभाषित बिंदु दिखाएँ।'],
4:['Write z=a+bi and keep real and imaginary parts separate. For division, multiply by the denominator’s conjugate. For a quadratic, inspect the discriminant before classifying roots.','z=a+bi लिखें और वास्तविक तथा काल्पनिक भाग अलग रखें। भाग में हर के संयुग्मी से गुणा करें। द्विघात मूलों का प्रकार बताने से पहले विविक्तकर देखें।','Do not treat i² as +1; it is −1.','i² को +1 न मानें; इसका मान −1 है।'],
5:['Move all terms to one side, factor if possible, mark critical points on a number line and test one point in each interval.','सभी पद एक ओर लाएँ, संभव हो तो गुणनखंड करें, महत्त्वपूर्ण बिंदु संख्या रेखा पर रखें और हर अंतराल में एक बिंदु जाँचें।','Reverse the inequality sign only when multiplying or dividing by a negative number. Exclude denominator zeros.','असमिका चिह्न केवल ऋणात्मक संख्या से गुणा/भाग करने पर पलटें। हर के शून्य हटाएँ।'],
6:['Ask whether order matters. If yes, use permutations; if no, use combinations. For repeated letters, divide by the factorials of repetition counts.','पहले पूछें कि क्रम महत्त्वपूर्ण है या नहीं। हाँ हो तो क्रमचय, नहीं हो तो संचय लें। दोहराए अक्षरों के लिए दोहराव की factorial से भाग दें।','Do not use nPr when the task is only a selection. Treat a leading zero separately in digit problems.','केवल चयन में nPr न लगाएँ। अंकों से संख्या बनाते समय शुरुआती शून्य अलग संभालें।'],
7:['Identify n, a and b in (a+b)^n. For a required power x^k, match the x-exponent in the general term before calculating the coefficient.','(a+b)^n में n, a और b पहचानें। x^k का गुणांक निकालने से पहले सामान्य पद में x की घात k के बराबर रखें।','The term index is r+1, not r. Check whether the middle term is single or there are two middle terms.','पद का क्रम r+1 होता है, r नहीं। मध्य पद एक है या दो, यह n की समता से जाँचें।'],
8:['First decide whether the sequence is AP or GP. Use the nth-term formula for one term and the sum formula when the question asks for a total.','पहले तय करें कि अनुक्रम AP है या GP। एक पद के लिए nवाँ पद सूत्र और कुल योग के लिए श्रेणी का योग सूत्र लें।','Do not use the finite GP sum for an infinite series unless |r|<1.','अनंत GP में |r|<1 की शर्त के बिना अनंत योग सूत्र न लगाएँ।'],
9:['Find slope from two points, then choose point-slope, intercept or general form. For distance, normalize by √(A²+B²).','दो बिंदुओं से ढाल निकालें, फिर बिंदु-ढाल, अंतःखंड या सामान्य रूप चुनें। दूरी में √(A²+B²) से भाग दें।','A vertical line has undefined slope. Check the final equation by substituting a known point.','ऊर्ध्वाधर रेखा की ढाल अपरिभाषित होती है। अंतिम समीकरण में ज्ञात बिंदु रखकर जाँचें।'],
10:['Compare the equation with the standard circle, parabola, ellipse or hyperbola form. Identify a, b, c and e before finding foci, directrices or tangents.','समीकरण की तुलना वृत्त, परवलय, दीर्घवृत्त या अतिपरवलय के मानक रूप से करें। फोकस, नियता या स्पर्शरेखा निकालने से पहले a, b, c और e पहचानें।','For ellipse c²=a²−b²; for hyperbola c²=a²+b². Do not interchange them.','दीर्घवृत्त में c²=a²−b² और अतिपरवलय में c²=a²+b² होता है। इन्हें आपस में न बदलें।'],
11:['Keep x, y and z coordinates in order. For distance use all three coordinate differences; for direction cosines normalize the direction-ratio vector.','x, y और z निर्देशांक का क्रम बनाए रखें। दूरी में तीनों निर्देशांकों के अंतर लें; दिक्-कोसाइन के लिए दिक्-अनुपात सदिश को normalize करें।','Do not omit the z-coordinate or assume a 3D point lies in the xy-plane.','z-निर्देशांक न छोड़ें और यह न मानें कि हर 3D बिंदु xy-तल में है।'],
12:['For a limit, try direct substitution first. If it gives 0/0, factor, rationalize or use a standard limit. For derivatives, state the rule before applying it.','सीमा में पहले सीधा मान रखें। 0/0 मिले तो गुणनखंड, परिमेयकरण या मानक सीमा लगाएँ। अवकलज में नियम लगाने से पहले उसका नाम लिखें।','0/0 is an indeterminate form, not the answer. A stationary point is not automatically a maximum or minimum.','0/0 अनिर्धारित रूप है, उत्तर नहीं। स्थिर बिंदु अपने-आप उच्चिष्ठ या निम्निष्ठ नहीं होता।'],
13:['Organize data in a frequency table. For grouped data use class midpoints; for spread calculate deviations from the mean and square them for variance.','आँकड़ों को आवृत्ति सारणी में रखें। वर्गीकृत आँकड़ों में वर्ग-मध्य लें; फैलाव के लिए माध्य से विचलन निकालकर प्रसरण हेतु उनका वर्ग करें।','Do not confuse standard deviation with variance; standard deviation is the square root of variance.','मानक विचलन और प्रसरण अलग हैं; मानक विचलन, प्रसरण का वर्गमूल है।'],
14:['Write the sample space first. Decide whether events are mutually exclusive, independent or dependent before choosing an addition or multiplication rule.','पहले नमूना समष्टि लिखें। योग या गुणन नियम चुनने से पहले तय करें कि घटनाएँ परस्पर अपवर्जी, स्वतंत्र या आश्रित हैं।','Do not multiply probabilities for dependent events without using conditional probability.','आश्रित घटनाओं में सशर्त प्रायिकता के बिना प्रायिकताएँ गुणा न करें।']
};
function extra(ch,t){
 if(ch===2&&/composition|composite/.test(t))return ['Evaluate the inner function first, simplify it, and only then substitute into the outer function.','पहले अंदर वाला फलन निकालें, उसे सरल करें और फिर बाहरी फलन में रखें।'];
 if(ch===3&&/graph|period|tan|cot/.test(t))return ['Mark zeros, maxima/minima and asymptotes from the function definition; use π-based ticks for radian graphs.','फलन की परिभाषा से शून्य, उच्चतम/न्यूनतम और अनंतस्पर्शी अंकित करें; रेडियन आलेख में π वाले चिह्न रखें।'];
 if(ch===4&&/argand|polar|modulus/.test(t))return ['Plot the real part on the horizontal axis and the imaginary part on the vertical axis; modulus is the distance from the origin.','वास्तविक भाग क्षैतिज और काल्पनिक भाग ऊर्ध्वाधर अक्ष पर रखें; मापांक मूलबिंदु से दूरी है।'];
 if(ch===6&&/circular/.test(t))return ['Fix one person to remove rotations that represent the same circular arrangement.','एक व्यक्ति स्थिर रखें ताकि घूर्णन से बनी समान वृत्तीय व्यवस्थाएँ दोबारा न गिनी जाएँ।'];
 if(ch===7&&/middle/.test(t))return ['For even n there is one middle term; for odd n there are two middle terms.','सम n में एक मध्य पद और विषम n में दो मध्य पद होते हैं।'];
 if(ch===10&&/tangent|normal/.test(t))return ['Locate the point of contact first, then use the relevant tangent/normal formula and verify the point satisfies the conic.','पहले स्पर्श-बिंदु पहचानें, फिर स्पर्शरेखा/अभिलंब सूत्र लगाएँ और जाँचें कि बिंदु शंकु परिच्छेद पर है।'];
 if(ch===12&&/implicit/.test(t))return ['Differentiate both sides with respect to x and multiply every derivative of a y-expression by dy/dx.','दोनों पक्षों का x के सापेक्ष अवकलन करें और y वाले प्रत्येक पद के अवकलज में dy/dx गुणा करें।'];
 if(ch===13&&/correlation/.test(t))return ['Inspect the scatter plot for direction and outliers before interpreting the correlation coefficient.','सहसंबंध गुणांक का अर्थ निकालने से पहले बिखराव आलेख की दिशा और अपवाद बिंदु देखें।'];
 if(ch===14&&/bayes/.test(t))return ['Write the prior probability, likelihood and total probability of the evidence separately before applying Bayes’ theorem.','बेयज़ प्रमेय लगाने से पहले पूर्व प्रायिकता, likelihood और साक्ष्य की कुल प्रायिकता अलग-अलग लिखें।'];
 return null;
}
var fallbackMistake=['','','Do not skip units, sign conventions or the stated assumptions. Check that the final result is physically meaningful.','इकाइयाँ, चिह्न परंपरा और दी गई मान्यताएँ न छोड़ें। अंतिम परिणाम भौतिक रूप से उचित है या नहीं, जाँचें।'];
var subjRules={
 physics:['Identify the physical system, draw a clean free-body/circuit/ray diagram, and define coordinate axes or sign convention for '+'"TITLE"'+'.','भौतिक निकाय पहचानें, स्पष्ट आरेख बनाएँ और निर्देशांक अक्ष/चिह्न परिपाटी तय करें।','Check vector directions, SI units, and limiting cases (e.g. θ→0, m→∞) before finalising.','सदिश दिशा, SI मात्रक और सीमांत स्थितियाँ जाँचें।'],
 chemistry:['Write the balanced chemical species/equation, state phase and medium, and track moles, charge, or electron transfer.','संतुलित रासायनिक समीकरण, अवस्था व माध्यम लिखें तथा मोल/आवेश/इलेक्ट्रॉन स्थानांतरण ट्रैक करें।','Verify stoichiometry, sign of ΔH/ΔG/E°, and reaction conditions (T, P, catalyst/solvent).','स्टॉइकियोमेट्री, ΔH/ΔG/E° के चिह्न और अभिक्रिया शर्तें सत्यापित करें।'],
 maths:['State the domain, principal branch, or parameter constraints before manipulating algebraic/geometric expressions.','बीजगणितीय या ज्यामितीय व्यंजक हल करने से पहले प्रांत, मुख्य शाखा या प्राचल शर्तें लिखें।','Test boundary values, extraneous roots, and special cases against the original condition.','सीमांत मान, अतिरिक्त मूल और मूल शर्त से उत्तर की पुष्टि करें।']
};
CH.forEach(function(ch){
 var isMath=ch.cls===11&&ch.subject==='maths';
 var n=Number(ch.ord),r=isMath?(rules[n]||subjRules.maths):(subjRules[ch.subject]||subjRules.physics);
 (ch.sections||[]).forEach(function(s){
  var title=(s.h&&s.h.en)||'';
  if(!/^\s*\d+(?:\.\d+)*\s+/.test(title))return;
  if(s._depthGuideAdded)return;
  var bodyEn=(s.body&&s.body.en)||'';
  if(/data-part-complete=["']1["']|<h3>12\./i.test(bodyEn))return;
  var x=isMath?extra(n,title.toLowerCase()):null;
  var cleanT=title.replace(/^\s*\d+(?:\.\d+)*\s+/,'').trim();
  var enSteps=(x?[x[0]]:[]).concat(['Identify the given quantities and constraints specific to '+cleanT+'.',r[0],'Verify units, domain, and limiting cases for '+cleanT+'.']);
  var hiSteps=(x?[x[1]]:[]).concat([cleanT+' से संबंधित दी गई राशियाँ व शर्तें पहचानें।',r[1],cleanT+' के मात्रक, प्रांत और सीमांत स्थितियाँ जाँचें।']);
  var en='<details class="topic-solve-guide"><summary>How to solve questions from this topic</summary><ol>'+enSteps.map(function(v){return '<li>'+v+'</li>';}).join('')+'</ol><p><b>Common mistake:</b> '+r[2]+'</p></details>';
  var hi='<details class="topic-solve-guide"><summary>इस विषय के प्रश्न कैसे हल करें</summary><ol>'+hiSteps.map(function(v){return '<li>'+v+'</li>';}).join('')+'</ol><p><b>सामान्य गलती:</b> '+r[3]+'</p></details>';
  if(s.body&&typeof s.body==='object'){s.body.en=(s.body.en||'')+en;s.body.hi=(s.body.hi||'')+hi;}
  else s.body={en:String(s.body||'')+en,hi:String(s.body||'')+hi};
  s._depthGuideAdded=true;
 });
});
})();