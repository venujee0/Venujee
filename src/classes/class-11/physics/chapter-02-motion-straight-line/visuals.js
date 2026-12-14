(function(){
'use strict';
var ch=(window.VENU_CHAPTERS_DATA||[]).filter(function(x){return x.id==='physics-motion-straight-line';})[0];
if(!ch)return;
var B=function(en,hi){return {en:en,hi:hi};};
var D3=window.VENU_D3=window.VENU_D3||{};
if(D3.piecewise3d&&!D3.positionTimePiecewise3d){
 var basePiecewise=D3.piecewise3d;
 D3.positionTimePiecewise3d=Object.assign({},basePiecewise,{
  en:'Position-time graph: rest from 0–2 s, then uniform motion',
  hi:'स्थिति-समय ग्राफ: 0–2 सेकंड विराम, फिर एकसमान गति',
  objectPicker:false,roadScene:false,
  frame:function(S,t,P,l){
   basePiecewise.frame(S,t,P,l);
   S.hud(.5,.82,l==='hi'?'स्थिति स्थिर रहती है, फिर समान दर से बदलती है':'Position stays constant, then changes at a constant rate','good',10,'center',true);
  }
 });
}
ch.sections.forEach(function(s){
 var t=s.h&&s.h.en||'';
 if(/practice exercise/i.test(t))return;
 var map=[
  [/reference frame/i,'referenceFrame','motiontrack','A signed one-dimensional axis defines position and direction.','चिह्नित एक-विमीय अक्ष स्थिति और दिशा बताता है।','A particle moves along the x-axis; reverse its velocity to reverse direction.','कण x-अक्ष पर चलता है; वेग का चिह्न बदलकर दिशा बदलें।'],
  [/distance.*displacement/i,'distanceDisplacement','distancepath3d','Distance is the full curved route; displacement is the straight vector from start to finish.','दूरी पूरे वक्र पथ की लंबाई है; विस्थापन प्रारंभ से अंत तक सीधा सदिश है।','The moving marker follows the curved route while the straight arrow remains the displacement.','गतिमान बिंदु वक्र पथ पर चलता है और सीधा तीर विस्थापन दिखाता है।'],
  [/average speed and average velocity/i,'averageSpeed',null,'Average speed uses total distance; average velocity uses displacement divided by elapsed time.','औसत चाल कुल दूरी से और औसत वेग विस्थापन को कुल समय से भाग देकर मिलता है।'],
  [/instantaneous velocity/i,'instantVelocity',null,'The tangent slope to the x–t curve at the selected point gives instantaneous velocity.','चुने हुए बिंदु पर x–t वक्र की स्पर्शरेखा का ढाल तात्क्षणिक वेग देता है।'],
  [/variable acceleration/i,'variableAcceleration','graph3d','When acceleration varies, the v–t graph is curved and its slope changes with time.','त्वरण बदलने पर v–t ग्राफ वक्र होता है और उसका ढाल समय के साथ बदलता है।','Compare x–t, v–t and a–t planes while the acceleration parameter changes.','त्वरण बदलने पर x–t, v–t और a–t तलों की तुलना करें।'],
  [/acceleration.time graph/i,'accelerationTime',null,'The signed area under an acceleration–time graph gives the change in velocity.','त्वरण–समय ग्राफ के नीचे का चिह्न सहित क्षेत्रफल वेग में परिवर्तन देता है.'],
  [/acceleration/i,'acceleration',null,'Acceleration is the rate of change of velocity; its sign gives its direction.','त्वरण वेग परिवर्तन की दर है; उसका चिह्न दिशा बताता है।'],
  [/uniform motion/i,'uniformMotion',null,'Equal displacements in equal time intervals indicate uniform motion.','समान समयांतराल में समान विस्थापन एकसमान गति दर्शाते हैं।'],
  [/position.time graphs/i,'positionTime','graph3d','Read velocity from the slope of the position–time graph; a horizontal segment means rest.','स्थिति–समय ग्राफ के ढाल से वेग पढ़ें; क्षैतिज भाग विराम दर्शाता है।','The 3D view separates x–t, v–t and a–t into parallel graph planes with independent axes.','3D दृश्य में x–t, v–t और a–t को अलग-अलग अक्षों वाले समानांतर ग्राफ तलों पर दिखाया है।'],
  [/velocity.time graphs/i,'velocityTime','graph3d','The v–t slope gives acceleration; signed area under the curve gives displacement.','v–t का ढाल त्वरण और वक्र के नीचे चिह्न सहित क्षेत्रफल विस्थापन देता है।','The 3D view separates x–t, v–t and a–t into parallel graph planes with independent axes.','3D दृश्य में x–t, v–t और a–t को अलग-अलग अक्षों वाले समानांतर ग्राफ तलों पर दिखाया है।'],
  [/derivation.*kinematic|three equations/i,'derivation',null,'Derive the equations using the slope and area of a velocity–time graph.','वेग–समय ग्राफ के ढाल और क्षेत्रफल से समीकरण निकालें।'],
  [/equations of uniformly accelerated motion|kinematic equations/i,'kinematicEquations','graph3d','The velocity–time trapezium gives displacement and leads to the kinematic equations.','वेग–समय समलंब से विस्थापन मिलता है और गति के समीकरण निकलते हैं।','Compare the position, velocity and acceleration graphs for the same constant-acceleration motion.','एक ही नियत-त्वरण गति के स्थिति, वेग और त्वरण ग्राफ की तुलना करें।'],
  [/free fall|vertical throw/i,'freeFall','freefall','Gravity acts downward throughout; velocity changes sign at the highest point of an upward throw.','गुरुत्व हमेशा नीचे की ओर लगता है; ऊपर फेंकी वस्तु के उच्चतम बिंदु पर वेग का चिह्न बदलता है।','The ball rises, momentarily stops, then falls while gravity remains downward.','गेंद ऊपर जाती है, क्षण भर रुकती है और नीचे आती है; गुरुत्व हमेशा नीचे रहता है।'],
  [/relative motion cases/i,'relativeCases','motiontrack','Same-direction and opposite-direction motion give different relative speeds.','समान और विपरीत दिशाओं की गति में सापेक्ष चाल अलग होती है।','Two particles move on the same axis; their velocity signs determine closing or separation.','दो कण एक ही अक्ष पर चलते हैं; वेग के चिह्न मिलने या दूर जाने का निर्णय करते हैं।'],
  [/relative motion/i,'relativeMotion','motiontrack','Relative velocity is the difference between the velocities measured in the same reference frame.','सापेक्ष वेग एक ही निर्देश तंत्र में मापे गए वेगों का अंतर है।','Compare two particles on the same signed track and observe their relative direction.','एक ही चिह्नित पथ पर दो कणों की तुलना करें और उनकी सापेक्ष दिशा देखें।'],
  [/average speed cases/i,'averageCases',null,'For equal distances use the harmonic mean; for equal time intervals use the arithmetic mean.','समान दूरियों के लिए हरात्मक माध्य और समान समयांतराल के लिए अंकगणितीय माध्य लें।'],
  [/slope and area/i,'slopeArea','graph3d','Slope and signed area have different meanings on x–t, v–t and a–t graphs.','x–t, v–t और a–t ग्राफ पर ढाल और चिह्न सहित क्षेत्रफल के अर्थ अलग-अलग हैं।','Each graph has its own quantity axis and a shared time interpretation.','हर ग्राफ का अपना राशि-अक्ष और समय की साझा व्याख्या है।'],
  [/vertical motion from a height/i,'verticalHeight','freefall','Choose upward as positive and apply the same constant-acceleration equations from the initial height.','ऊपर को धनात्मक चुनें और प्रारंभिक ऊँचाई से वही नियत-त्वरण समीकरण लगाएँ।','The initial height and vertical velocity set the motion; gravity points down.','प्रारंभिक ऊँचाई और ऊर्ध्वाधर वेग गति तय करते हैं; गुरुत्व नीचे की ओर है।'],
  [/piecewise motion/i,'piecewise','piecewise3d','A horizontal position-time segment means the particle is at rest; this model makes the two-second interval adjustable.','स्थिति-समय ग्राफ का क्षैतिज भाग विराम दर्शाता है; इस मॉडल में दो सेकंड की अवधि बदली जा सकती है।','The moving particle stops for the selected rest interval, then resumes motion.','कण चुनी हुई अवधि तक रुकता है और फिर गति शुरू करता है।'],
  [/stopping distance|reaction time/i,'stopping',null,'Stopping distance is reaction distance plus braking distance.','रुकने की दूरी = प्रतिक्रिया दूरी + ब्रेकिंग दूरी।'],
  [/common errors|graph interpretations/i,'commonErrors',null,'Check axis labels, signs, units, slope and signed area before interpreting a graph.','ग्राफ समझने से पहले अक्षों के नाम, चिह्न, मात्रक, ढाल और चिह्न सहित क्षेत्रफल जाँचें।']
 ];
 var found=null;for(var i=0;i<map.length;i++){if(map[i][0].test(t)){found=map[i];break;}}
 if(!found)return;
 var diagramKey='c2_'+found[1];
 if(typeof window.VENU_DG?.[diagramKey]==='function')s.dg=diagramKey;
 if(found[1]==='positionTime'&&D3.positionTimePiecewise3d){
  s.d3='positionTimePiecewise3d';
  s.cap3=B('A synchronized 3D position-time graph with a 2 s rest interval and 2 m/s motion.','2 सेकंड विराम और 2 m/s गति वाला समकालिक 3D स्थिति-समय ग्राफ।');
 }else if(found[2]){
  var keepSpecial=(found[2]!=='motiontrack'||found[1]==='referenceFrame')&&
   (found[2]!=='graph3d'||found[1]==='variableAcceleration')&&
   (found[2]!=='freefall'||found[1]==='freeFall');
  if(keepSpecial){s.d3=found[2];s.cap3=B(found[5],found[6]);}
 }
 s.cap=B(found[3],found[4]);
});
})();