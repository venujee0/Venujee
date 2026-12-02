(function(){'use strict';
var CH=window.VENU_CHAPTERS_DATA||[];
function patch(id,index,qEn,qHi,aEn,aHi){
 CH.filter(function(c){return c.id===id;}).forEach(function(c){
  c.examples=c.examples||[];
  c.examples[index]={lv:'fnd',q:{en:qEn,hi:qHi},a:{en:aEn,hi:aHi}};
 });
}
patch('maths-trigonometric-functions',0,
'Convert 135 degrees to radians and show the conversion using the standard relation.',
'135 डिग्री को रेडियन में बदलें और मानक संबंध से रूपांतरण के चरण दिखाएँ।',
'Use radians = degrees × π/180. Thus 135×π/180=(135/180)π=<span class="math-frac"><span class="math-frac-num">3π</span><span class="math-frac-den">4</span></span> radians. Since 180 degrees equals π radians, the conversion is consistent.',
'रेडियन = डिग्री × π/180 लगाएँ। 135×π/180=(135/180)π=<span class="math-frac"><span class="math-frac-num">3π</span><span class="math-frac-den">4</span></span> रेडियन मिलता है। क्योंकि 180 डिग्री का मान π रेडियन है, इसलिए रूपांतरण सही है।');
patch('maths-complex-numbers',1,
'Find the modulus of the complex number z=3−4i and explain why the result is non-negative.',
'सम्मिश्र संख्या z=3−4i का मापांक निकालें और बताएँ कि परिणाम गैर-ऋणात्मक क्यों होता है।',
'For z=a+ib, |z|=√(a²+b²). Here a=3 and b=−4, so |z|=√(3²+(−4)²)=√(9+16)=√25=5. A modulus is a distance from the origin, so it cannot be negative.',
'z=a+ib के लिए |z|=√(a²+b²) होता है। यहाँ a=3 और b=−4 हैं, इसलिए |z|=√(3²+(−4)²)=√(9+16)=√25=5। मापांक मूल बिंदु से दूरी है, इसलिए यह ऋणात्मक नहीं हो सकता।');
})();