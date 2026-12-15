(function(){'use strict';
var ch=window.VENU_CHAPTERS_DATA.filter(function(x){return x.id==='physics-motion-straight-line';})[0];
if(!ch)throw new Error('Missing chapter 2');
var B=function(en,hi){return {en:en,hi:hi};};
var items=[
  {
    qEn:'Explain with an example why distance can be non-zero while displacement is zero.',
    qHi:'उदाहरण देकर समझाएँ कि दूरी अशून्य और विस्थापन शून्य कैसे हो सकता है।',
    hEn:'Compare total path length with net change in position vector when returning to the starting point.',
    hHi:'प्रारंभिक बिंदु पर लौटने पर कुल पथ लंबाई और स्थिति सदिश में शुद्ध परिवर्तन की तुलना करें।',
    sEn:'Distance is the total path length (a scalar ≥ 0), whereas displacement is Δx = x_final − x_initial. If a runner completes one 400 m circular lap and returns to the start, distance = 400 m (non-zero) while x_final = x_initial gives displacement = 0 m.',
    sHi:'दूरी कुल पथ लंबाई (अदिश ≥ 0) है, जबकि विस्थापन Δx = x_अंतिम − x_प्रारंभिक है। यदि कोई धावक 400 m का एक वृत्ताकार चक्कर लगाकर प्रारंभिक बिंदु पर लौट आता है, तो दूरी = 400 m (अशून्य) और विस्थापन = 0 m होता है।'
  },
  {
    qEn:'A person walks 30 m east and 18 m west in 12 s. Find distance, displacement, average speed and average velocity.',
    qHi:'व्यक्ति 12 s में 30 m पूर्व और 18 m पश्चिम चलता है। दूरी, विस्थापन, औसत चाल और औसत वेग निकालें।',
    hEn:'Add magnitudes for distance; subtract opposite displacements taking east as +x.',
    hHi:'दूरी के लिए परिमाण जोड़ें; पूर्व को +x मानकर विपरीत विस्थापन घटाएँ।',
    sEn:'Distance = 30 + 18 = 48 m. Displacement = +30 − 18 = +12 m (12 m east). Average speed = 48 / 12 = 4 m/s. Average velocity = 12 / 12 = 1 m/s east.',
    sHi:'दूरी = 30 + 18 = 48 m। विस्थापन = +30 − 18 = +12 m (12 m पूर्व)। औसत चाल = 48 / 12 = 4 m/s। औसत वेग = 12 / 12 = 1 m/s पूर्व।'
  },
  {
    qEn:'A car covers equal distances at 20 km/h and 30 km/h. Find average speed.',
    qHi:'कार समान दूरियाँ 20 km/h और 30 km/h से तय करती है। औसत चाल निकालें।',
    hEn:'For two equal distances, average speed equals the harmonic mean 2v₁v₂ / (v₁ + v₂).',
    hHi:'दो समान दूरियों के लिए औसत चाल हरात्मक माध्य 2v₁v₂ / (v₁ + v₂) होती है।',
    sEn:'Let each segment be d. Total time t = d/20 + d/30 = 5d/60 = d/12. Average speed = 2d / (d/12) = 24 km/h.',
    sHi:'प्रत्येक भाग की दूरी d मानें। कुल समय t = d/20 + d/30 = 5d/60 = d/12। औसत चाल = 2d / (d/12) = 24 km/h।'
  },
  {
    qEn:'For x = 3t² − 5t + 4, find velocity v and acceleration a at t = 3 s.',
    qHi:'x = 3t² − 5t + 4 के लिए t = 3 s पर वेग v और त्वरण a निकालें।',
    hEn:'Differentiate x(t) once for v(t) and twice for a(t).',
    hHi:'v(t) के लिए x(t) का प्रथम अवकलज और a(t) के लिए द्वितीय अवकलज निकालें।',
    sEn:'v(t) = dx/dt = 6t − 5 ⇒ v(3) = 6(3) − 5 = 13 m/s. a(t) = dv/dt = 6 m/s² (constant at t = 3 s).',
    sHi:'v(t) = dx/dt = 6t − 5 ⇒ v(3) = 6(3) − 5 = 13 m/s। a(t) = dv/dt = 6 m/s² (t = 3 s पर भी 6 m/s²)।'
  },
  {
    qEn:'A body starts at 4 m/s and accelerates at 3 m/s² for 6 s. Find final velocity and displacement.',
    qHi:'पिंड 4 m/s से शुरू होकर 3 m/s² से 6 s त्वरित होता है। अंतिम वेग और विस्थापन निकालें।',
    hEn:'Use v = u + at and s = ut + ½at².',
    hHi:'v = u + at और s = ut + ½at² का उपयोग करें।',
    sEn:'v = 4 + 3(6) = 22 m/s. s = 4(6) + ½(3)(6²) = 24 + 54 = 78 m.',
    sHi:'v = 4 + 3(6) = 22 m/s। s = 4(6) + ½(3)(6²) = 24 + 54 = 78 m।'
  },
  {
    qEn:'A vehicle at 25 m/s stops with retardation 5 m/s². Find stopping time and distance.',
    qHi:'25 m/s से चलती गाड़ी 5 m/s² के मंदन से रुकती है। समय और दूरी निकालें।',
    hEn:'Set v = 0 and a = −5 m/s² in v = u + at and v² = u² + 2as.',
    hHi:'v = u + at और v² = u² + 2as में v = 0 तथा a = −5 m/s² रखें।',
    sEn:'0 = 25 − 5t ⇒ t = 5 s. 0 = 25² − 2(5)s ⇒ s = 625 / 10 = 62.5 m.',
    sHi:'0 = 25 − 5t ⇒ t = 5 s। 0 = 25² − 2(5)s ⇒ s = 625 / 10 = 62.5 m।'
  },
  {
    qEn:'A ball is thrown upward at 30 m/s. Find maximum height and total time of flight (g = 10 m/s²).',
    qHi:'गेंद 30 m/s से ऊपर फेंकी गई। अधिकतम ऊँचाई और कुल समय निकालें (g = 10 m/s²)।',
    hEn:'Use H = u² / (2g) and T = 2u / g.',
    hHi:'H = u² / (2g) और T = 2u / g का उपयोग करें।',
    sEn:'H = 30² / (2 × 10) = 900 / 20 = 45 m. T = 2 × 30 / 10 = 6 s.',
    sHi:'H = 30² / (2 × 10) = 900 / 20 = 45 m। T = 2 × 30 / 10 = 6 s।'
  },
  {
    qEn:'Two runners 400 m apart run towards each other at 6 m/s and 4 m/s. Find meeting time.',
    qHi:'400 m दूर दो धावक 6 m/s और 4 m/s से आमने-सामने दौड़ते हैं। मिलने का समय निकालें।',
    hEn:'Relative speed of approach is v₁ + v₂.',
    hHi:'सापेक्ष उपगमन चाल v₁ + v₂ होती है।',
    sEn:'Relative speed = 6 + 4 = 10 m/s. Meeting time t = 400 / 10 = 40 s.',
    sHi:'सापेक्ष चाल = 6 + 4 = 10 m/s। मिलने का समय t = 400 / 10 = 40 s।'
  },
  {
    qEn:'Describe an x–t graph for rest followed by uniform positive velocity and explain the slopes.',
    qHi:'विराम के बाद स्थिर धन वेग वाली वस्तु के x–t ग्राफ का वर्णन करें और ढाल समझाएँ।',
    hEn:'Slope dx/dt equals instantaneous velocity.',
    hHi:'ढाल dx/dt तात्क्षणिक वेग के बराबर होती है।',
    sEn:'During rest (0 to t₁), x(t) is a horizontal straight line with slope dx/dt = 0 (v = 0). From t₁ onward, x(t) is an upward-sloping straight line with constant positive slope dx/dt = v > 0.',
    sHi:'विराम (0 से t₁) के दौरान x(t) एक क्षैतिज सरल रेखा होती है जिसकी ढाल dx/dt = 0 (v = 0) है। t₁ के बाद x(t) ऊपर की ओर जाती सरल रेखा होती है जिसकी ढाल dx/dt = v > 0 स्थिर रहती है।'
  },
  {
    qEn:'A v–t graph rises uniformly from 0 to 12 m/s in 4 s and stays constant for 3 s. Find acceleration and displacement.',
    qHi:'v–t ग्राफ 4 s में 0 से 12 m/s तक बढ़ता है और 3 s स्थिर रहता है। त्वरण और विस्थापन निकालें।',
    hEn:'Acceleration is slope of v–t; displacement is total area under v–t.',
    hHi:'त्वरण v–t की ढाल है; विस्थापन v–t वक्र के नीचे का कुल क्षेत्रफल है।',
    sEn:'For 0–4 s: a = (12 − 0)/4 = 3 m/s² (and 0 for 4–7 s). Total displacement = Area(triangle) + Area(rectangle) = ½(4)(12) + 3(12) = 24 + 36 = 60 m (displacement=60 m).',
    sHi:'0–4 s के लिए: a = (12 − 0)/4 = 3 m/s² (और 4–7 s में 0)। कुल विस्थापन = त्रिभुज क्षेत्रफल + आयत क्षेत्रफल = ½(4)(12) + 3(12) = 24 + 36 = 60 m।'
  },
  {
    qEn:'For a = 4t, v(0) = −1 m/s and x(0) = 2 m, obtain v(t), x(t) and x at t = 3 s.',
    qHi:'a = 4t, v(0) = −1 m/s और x(0) = 2 m से v(t), x(t) और t = 3 s पर x निकालें।',
    hEn:'Integrate a(t) = dv/dt first, then integrate v(t) = dx/dt using initial conditions.',
    hHi:'पहले a(t) = dv/dt का समाकलन करें, फिर प्रारंभिक शर्तों से v(t) = dx/dt का समाकलन करें।',
    sEn:'v(t) = −1 + ∫₀ᵗ 4τ dτ = 2t² − 1. x(t) = 2 + ∫₀ᵗ (2τ² − 1) dτ = (2/3)t³ − t + 2. At t = 3 s: x(3) = (2/3)(27) − 3 + 2 = 18 − 1 = 17 m.',
    sHi:'v(t) = −1 + ∫₀ᵗ 4τ dτ = 2t² − 1। x(t) = 2 + ∫₀ᵗ (2τ² − 1) dτ = (2/3)t³ − t + 2। t = 3 s पर: x(3) = (2/3)(27) − 3 + 2 = 17 m।'
  },
  {
    qEn:'For x = t³ − 6t² + 9t, find direction intervals and total distance from t = 0 to 4 s.',
    qHi:'x = t³ − 6t² + 9t के लिए t = 0 से 4 s तक दिशा के अंतराल और कुल दूरी निकालें।',
    hEn:'Find roots of v(t) = dx/dt = 0 to locate turning points, then sum |Δx| across sub-intervals.',
    hHi:'मोड़ बिंदु निकालने के लिए v(t) = dx/dt = 0 हल करें, फिर प्रत्येक उप-अंतराल में |Δx| जोड़ें।',
    sEn:'v(t) = 3t² − 12t + 9 = 3(t − 1)(t − 3). Thus v > 0 (+x) on [0, 1) and (3, 4], and v &lt; 0 (−x) on (1, 3). Positions: x(0)=0, x(1)=4, x(3)=0, x(4)=4. Total distance = |4−0| + |0−4| + |4−0| = 4 + 4 + 4 = 12 m.',
    sHi:'v(t) = 3t² − 12t + 9 = 3(t − 1)(t − 3)। अतः [0, 1) व (3, 4] में +x दिशा और (1, 3) में −x दिशा। स्थितियाँ: x(0)=0, x(1)=4, x(3)=0, x(4)=4। कुल दूरी = |4−0| + |0−4| + |4−0| = 12 m।'
  },
  {
    qEn:'Explain why acceleration is not zero at the highest point of a vertical throw.',
    qHi:'ऊर्ध्वाधर प्रक्षेप के उच्चतम बिंदु पर त्वरण शून्य क्यों नहीं है?',
    hEn:'Distinguish instantaneous velocity v = 0 from rate of change of velocity dv/dt.',
    hHi:'तात्क्षणिक वेग v = 0 और वेग परिवर्तन की दर dv/dt में अंतर करें।',
    sEn:'At the highest point, instantaneous velocity is momentarily zero, but gravity still acts downward with constant force mg, producing constant downward acceleration a = −g (≈ −9.8 m/s²). If a were also zero there, the ball would remain suspended.',
    sHi:'उच्चतम बिंदु पर तात्क्षणिक वेग क्षणिक रूप से शून्य होता है, परंतु गुरुत्वाकर्षण बल mg लगातार नीचे की ओर लगता रहता है, जिससे त्वरण a = −g (≈ −9.8 m/s²) बना रहता है। यदि वहाँ a भी शून्य होता, तो गेंद हवा में ही रुक जाती।'
  },
  {
    qEn:'Derive v = u + at, s = ut + ½at² and v² = u² + 2as using a v–t graph.',
    qHi:'v–t ग्राफ से तीनों गति समीकरण v = u + at, s = ut + ½at² और v² = u² + 2as सिद्ध करें।',
    hEn:'Use the slope of the linear v–t segment from (0, u) to (t, v) and the trapezoid area under it.',
    hHi:'(0, u) से (t, v) तक की रेखीय v–t रेखा की ढाल और उसके नीचे के समलंब का क्षेत्रफल उपयोग करें।',
    sEn:'Slope a = (v − u)/t ⇒ v = u + at. Displacement s = Area of trapezoid = ½(u + v)t. Substituting v = u + at gives s = ut + ½at². Eliminating t = (v − u)/a in s = ½(u + v)t gives 2as = v² − u² ⇒ v² = u² + 2as.',
    sHi:'ढाल a = (v − u)/t ⇒ v = u + at। विस्थापन s = समलंब का क्षेत्रफल = ½(u + v)t। v = u + at रखने पर s = ut + ½at²। t = (v − u)/a रखने पर 2as = v² − u² ⇒ v² = u² + 2as।'
  },
  {
    qEn:'A 180 m train passes a pole in 12 s. Find its speed and time to pass a 270 m platform.',
    qHi:'180 m लंबी ट्रेन खंभे को 12 s में पार करती है। चाल और 270 m प्लेटफॉर्म पार करने का समय निकालें।',
    hEn:'Passing a pole covers train length L; passing a platform covers L + L_platform.',
    hHi:'खंभे को पार करने में दूरी L और प्लेटफॉर्म को पार करने में दूरी L + L_प्लेटफॉर्म तय होती है।',
    sEn:'Speed v = 180 / 12 = 15 m/s. Total distance for platform = 180 + 270 = 450 m. Time = 450 / 15 = 30 s.',
    sHi:'चाल v = 180 / 12 = 15 m/s। प्लेटफॉर्म पार करने की कुल दूरी = 180 + 270 = 450 m। समय = 450 / 15 = 30 s।'
  },
  {
    qEn:'Challenge: x_A = 2t² + 4t and x_B = 40 − 4t. Find meeting time, position and relative velocity at meeting.',
    qHi:'चुनौती: x_A = 2t² + 4t और x_B = 40 − 4t। मिलने का समय, स्थिति और सापेक्ष वेग निकालें।',
    hEn:'Set x_A = x_B for meeting time (t ≥ 0), then compute v_A − v_B = dx_A/dt − dx_B/dt.',
    hHi:'मिलने के समय के लिए x_A = x_B (t ≥ 0) हल करें, फिर v_A − v_B निकालें।',
    sEn:'2t² + 4t = 40 − 4t ⇒ 2t² + 8t − 40 = 0 ⇒ t² + 4t − 20 = 0 ⇒ t = −2 + √24 = 2(√6 − 1) ≈ 2.90 s. Position x = 40 − 4(2√6 − 2) = 48 − 8√6 ≈ 28.4 m. Velocities: v_A = 4t + 4 = 8√6 m/s, v_B = −4 m/s ⇒ v_AB = 8√6 + 4 ≈ 23.6 m/s.',
    sHi:'2t² + 4t = 40 − 4t ⇒ t² + 4t − 20 = 0 ⇒ t = 2(√6 − 1) ≈ 2.90 s। स्थिति x = 48 − 8√6 ≈ 28.4 m। वेग: v_A = 4t + 4 = 8√6 m/s, v_B = −4 m/s ⇒ v_AB = 8√6 + 4 ≈ 23.6 m/s।'
  },
  {
    qEn:'An a–t graph has a = +2 m/s² for 3 s followed by a = −1 m/s² for 2 s. If u = 5 m/s, find Δv, final velocity and total displacement.',
    qHi:'a–t ग्राफ में पहले 3 s तक a = +2 m/s² और अगले 2 s तक a = −1 m/s² है। यदि u = 5 m/s है, तो Δv, अंतिम वेग और कुल विस्थापन निकालें।',
    hEn:'Δv equals area under a–t; compute displacement separately in each constant-acceleration interval.',
    hHi:'Δv, a–t ग्राफ के नीचे का क्षेत्रफल है; प्रत्येक नियत त्वरण अंतराल में विस्थापन अलग-अलग निकालें।',
    sEn:'Δv = (+2)(3) + (−1)(2) = 6 − 2 = +4 m/s. Final velocity = 5 + 4 = 9 m/s. Velocity at t = 3 s is v₁ = 5 + 2(3) = 11 m/s. s₁ = 5(3) + ½(2)(3²) = 24 m; s₂ = 11(2) + ½(−1)(2²) = 20 m. Total displacement = 24 + 20 = 44 m (displacement=44 m).',
    sHi:'Δv = (+2)(3) + (−1)(2) = +4 m/s। अंतिम वेग = 5 + 4 = 9 m/s। t = 3 s पर वेग v₁ = 11 m/s। s₁ = 5(3) + ½(2)(9) = 24 m; s₂ = 11(2) + ½(−1)(4) = 20 m। कुल विस्थापन = 24 + 20 = 44 m।'
  }
];
function buildList(isHi){
  var out='';
  for(var i=0;i<items.length;i++){
    var it=items[i];
    var num=i+1;
    var tag=i<8?(isHi?'आधारभूत':'Foundation'):(i===15?(isHi?'JEE चुनौती':'JEE Challenge'):(isHi?'ग्राफ एवं JEE स्तर':'Graphs & JEE Level'));
    out+='<article class="practice-question" data-q="'+num+'">'
      +'<h4>'+(isHi?'प्रश्न ':'Q')+num+' · '+tag+'</h4>'
      +'<p>'+(isHi?it.qHi:it.qEn)+'</p>'
      +'<details><summary>'+(isHi?'संकेत देखें':'Show hint')+'</summary><p>'+(isHi?it.hHi:it.hEn)+'</p></details>'
      +'<details><summary>'+(isHi?'चरण-दर-चरण हल देखें':'Reveal step-by-step solution')+'</summary><p>'+(isHi?it.sHi:it.sEn)+'</p></details>'
      +'</article>';
  }
  return out;
}
ch.sections.push({
  h:B('2.22 Chapter practice exercise and JEE challenge','2.22 अध्याय अभ्यास प्रश्न और JEE चुनौती'),
  body:B(buildList(false),buildList(true))
});
})();