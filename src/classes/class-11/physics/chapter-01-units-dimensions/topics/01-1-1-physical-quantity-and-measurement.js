(function(){'use strict';
var ch=window.VENU_CHAPTERS_DATA.filter(function(x){return x.id==='physics-units-dimensions';})[0];
if(!ch)throw new Error('Missing chapter physics-units-dimensions');
var B=function(en,hi){return {en:en,hi:hi};};
ch.sections.push({
 h:B('1.1 Physical quantity and measurement','1.1 भौतिक राशि एवं मापन'),
 importance:'high',
 examTags:['CBSE','NCERT','JEE Main','JEE Advanced','ISC'],
 body:B(
 '<p>Physics is an experimental science. An experiment becomes useful only when observations can be compared, recorded and repeated. A <b>physical quantity</b> is a property of a body or phenomenon that can be measured and expressed by a number together with a unit. Examples include length, mass, time, temperature and electric current. A description such as “the rod is long” is qualitative; “the rod is 2.00 m long” is quantitative because it gives a value and a unit.</p>'+
 '<p><b>Measurement</b> means comparing an unknown quantity with an agreed standard of the same kind. The chosen standard is called a <b>unit</b>. Every measured quantity is written as Q = n × u, where Q is the physical quantity, n is its numerical value and u is its unit. The number alone is incomplete: writing “5” does not tell us whether the length is 5 m, 5 cm or 5 km.</p>'+
 '<p class="fx">Q = n u &nbsp; and &nbsp; n = Q/u</p>'+
 '<p><b>Why does the numerical value change when the unit changes?</b> The physical quantity itself remains the same. If a length is expressed using a smaller unit, more such units fit into it, so the numerical value becomes larger. For two units u<sub>1</sub> and u<sub>2</sub> used for the same quantity:</p>'+
 '<p class="fx">n<sub>1</sub>u<sub>1</sub> = n<sub>2</sub>u<sub>2</sub></p>'+
 '<p>This relation is a unit-conversion identity, not a change in the object. For example, 1 m = 100 cm; therefore 2 m = 200 cm. The length has not increased—only the unit has become one hundred times smaller.</p>'+
 '<p><b>Worked example:</b> A ribbon has length 3.6 m. Express it in centimetres. <b>Step 1:</b> Write the given value: Q = 3.6 m. <b>Step 2:</b> Use the conversion 1 m = 100 cm. <b>Step 3:</b> Multiply by the conversion factor so the metre unit cancels: 3.6 m × (100 cm / 1 m). <b>Step 4:</b> Calculate and write the unit: Q = 360 cm. <b>Check:</b> centimetres are smaller than metres, so the numerical value must be larger; 360 is therefore sensible.</p>'+
 '<p><b>How to solve unit-based questions:</b> (1) Identify the physical quantity being measured. (2) Write the given value with its unit. (3) Write the required unit conversion as a fraction equal to one. (4) Arrange the fraction so the unwanted unit cancels. (5) Perform the arithmetic and retain the final unit. (6) Check whether the size of the number is reasonable.</p>'+
 '<p><b>Common mistakes:</b> never omit the unit; never add or subtract unlike physical quantities; do not change the physical quantity while converting its unit; and do not write a converted number without showing the conversion factor in multi-step problems. A measurement also has finite precision: the final digits depend on the instrument and method, which are studied later under least count, uncertainty and significant figures.</p>'+
 '<p><b>Key idea:</b> a physical quantity is represented by both a numerical value and a unit. A correct answer must include both, and a unit conversion must leave the physical quantity unchanged.</p>',
 '<p>भौतिकी एक प्रयोगात्मक विज्ञान है। प्रयोग तभी उपयोगी होता है जब प्रेक्षणों की तुलना की जा सके, उन्हें लिखा जा सके और दोबारा जाँचा जा सके। <b>भौतिक राशि</b> किसी वस्तु या घटना का ऐसा गुण है जिसे मापा जा सके और संख्या तथा मात्रक के साथ व्यक्त किया जा सके। लंबाई, द्रव्यमान, समय, तापमान और विद्युत धारा इसके उदाहरण हैं। “छड़ लंबी है” केवल गुणात्मक कथन है, जबकि “छड़ की लंबाई 2.00 m है” मात्रात्मक कथन है क्योंकि इसमें संख्या और मात्रक दोनों हैं।</p>'+
 '<p><b>मापन</b> का अर्थ है किसी अज्ञात राशि की तुलना उसी प्रकार की स्वीकृत मानक राशि से करना। चुने हुए मानक को <b>मात्रक</b> कहते हैं। प्रत्येक मापी गई राशि को Q = n × u के रूप में लिखते हैं। यहाँ Q भौतिक राशि, n संख्यात्मक मान और u मात्रक है। केवल संख्या अधूरी जानकारी देती है: “5” लिखने से यह पता नहीं चलता कि लंबाई 5 m, 5 cm या 5 km है।</p>'+
 '<p class="fx">Q = n u &nbsp; तथा &nbsp; n = Q/u</p>'+
 '<p><b>मात्रक बदलने पर संख्यात्मक मान क्यों बदलता है?</b> वास्तविक भौतिक राशि वही रहती है। यदि उसी राशि को छोटे मात्रक में व्यक्त करें, तो उसमें ऐसे अधिक छोटे मात्रक समा सकते हैं; इसलिए संख्या बड़ी हो जाती है। एक ही राशि को u<sub>1</sub> और u<sub>2</sub> मात्रकों में लिखने पर:</p>'+
 '<p class="fx">n<sub>1</sub>u<sub>1</sub> = n<sub>2</sub>u<sub>2</sub></p>'+
 '<p>यह मात्रक-परिवर्तन का संबंध है, वस्तु में बदलाव नहीं। उदाहरण के लिए 1 m = 100 cm, इसलिए 2 m = 200 cm। लंबाई नहीं बढ़ी; केवल मात्रक सौ गुना छोटा हुआ है।</p>'+
 '<p><b>हल किया हुआ उदाहरण:</b> एक फीते की लंबाई 3.6 m है। इसे centimetre में लिखिए। <b>चरण 1:</b> दिया गया मान लिखें: Q = 3.6 m। <b>चरण 2:</b> रूपांतरण लिखें: 1 m = 100 cm। <b>चरण 3:</b> ऐसे गुणा करें कि metre मात्रक कट जाए: 3.6 m × (100 cm / 1 m)। <b>चरण 4:</b> गणना करके मात्रक लिखें: Q = 360 cm। <b>जाँच:</b> centimetre, metre से छोटा मात्रक है, इसलिए संख्या बड़ी होनी चाहिए; 360 उचित है।</p>'+
 '<p><b>मात्रक वाले प्रश्न हल करने की विधि:</b> (1) पहचानें कि कौन-सी भौतिक राशि मापी जा रही है। (2) दिया गया मान मात्रक सहित लिखें। (3) आवश्यक रूपांतरण को एक के बराबर भिन्न के रूप में लिखें। (4) भिन्न को इस प्रकार रखें कि अनचाहा मात्रक कट जाए। (5) गणना करके अंतिम मात्रक अवश्य लिखें। (6) जाँचें कि संख्या का परिमाण उचित है या नहीं।</p>'+
 '<p><b>आम गलतियाँ:</b> मात्रक कभी न छोड़ें; अलग-अलग प्रकार की भौतिक राशियों को सीधे जोड़ें या घटाएँ नहीं; मात्रक बदलते समय वास्तविक राशि न बदलें; और कई चरण वाले प्रश्न में रूपांतरण गुणक दिखाए बिना केवल नई संख्या न लिखें। प्रत्येक मापन की परिशुद्धता सीमित होती है। अंतिम अंक यंत्र और विधि पर निर्भर करते हैं; इसे आगे least count, uncertainty और significant figures में पढ़ेंगे।</p>'+
 '<p><b>मुख्य बात:</b> भौतिक राशि को संख्या और मात्रक दोनों से व्यक्त किया जाता है। सही उत्तर में दोनों होने चाहिए और मात्रक बदलने पर वास्तविक भौतिक राशि अपरिवर्तित रहनी चाहिए।</p>'
 )
});
})();