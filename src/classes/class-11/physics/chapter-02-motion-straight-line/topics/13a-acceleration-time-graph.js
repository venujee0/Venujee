(function(){
'use strict';
var ch=(window.VENU_CHAPTERS_DATA||[]).filter(function(x){return x.id==='physics-motion-straight-line';})[0];
if(!ch)throw new Error('Missing chapter 2');
var B=function(en,hi){return {en:en,hi:hi};};
ch.sections.push({
 h:B('2.13 Acceleration-time graph and change in velocity','2.13 त्वरण-समय ग्राफ और वेग में परिवर्तन'),
 body:B(
  '<p>An acceleration–time (a–t) graph shows how acceleration changes with time. Its <b>signed area</b> between t₁ and t₂ is the change in velocity, not displacement: Δv = ∫ₜ₁ᵗ₂ a(t) dt. The sign matters: area above the time axis increases velocity in the chosen positive direction; area below it decreases the signed velocity.</p><p>For constant acceleration, the graph is horizontal and the area is a rectangle: Δv = aΔt, so v = u + a(t−t₀). For piecewise-constant acceleration, add the signed rectangular areas interval by interval. If acceleration varies continuously, use the signed integral.</p><p><b>Example:</b> a = +2 m/s² for 3 s, then a = −1 m/s² for 2 s. The net change is Δv = (2)(3) + (−1)(2) = +4 m/s. If u = 5 m/s, the final velocity is 9 m/s. The object has not necessarily moved 4 m; 4 m/s is the change in velocity.</p><p><b>Common trap:</b> area under an a–t graph gives Δv; area under a v–t graph gives displacement. Their units expose the difference: (m/s²)·s = m/s, while (m/s)·s = m.</p><p class="fx">Δv = ∫ a(t) dt ; for constant a, Δv = aΔt ; v = u + aΔt</p>',
  '<p>त्वरण–समय (a–t) ग्राफ समय के साथ त्वरण का परिवर्तन दिखाता है। t₁ से t₂ तक इसके नीचे का <b>चिह्न सहित क्षेत्रफल</b> वेग में परिवर्तन देता है, विस्थापन नहीं: Δv = ∫ₜ₁ᵗ₂ a(t) dt। चिह्न महत्त्वपूर्ण है: समय-अक्ष के ऊपर का क्षेत्र चुनी हुई धन दिशा में वेग बढ़ाता है; नीचे का क्षेत्र चिह्न सहित वेग घटाता है।</p><p>नियत त्वरण के लिए ग्राफ क्षैतिज रेखा होता है और क्षेत्रफल आयत के बराबर: Δv = aΔt, इसलिए v = u + a(t−t₀)। खंडों में नियत त्वरण हो तो हर अंतराल के चिह्न सहित आयताकार क्षेत्रफल जोड़ें। लगातार बदलते त्वरण के लिए समाकलन करें।</p><p><b>उदाहरण:</b> 3 s तक a = +2 m/s² और अगले 2 s तक a = −1 m/s²। कुल परिवर्तन Δv = (2)(3) + (−1)(2) = +4 m/s। यदि u = 5 m/s है, तो अंतिम वेग 9 m/s होगा। वस्तु का विस्थापन आवश्यक नहीं कि 4 m हो; 4 m/s वेग में परिवर्तन है।</p><p><b>सामान्य भूल:</b> a–t ग्राफ का क्षेत्रफल Δv देता है; v–t ग्राफ का क्षेत्रफल विस्थापन देता है। मात्रक से अंतर पहचानें: (m/s²)·s = m/s, जबकि (m/s)·s = m।</p><p class="fx">Δv = ∫ a(t) dt ; नियत a के लिए Δv = aΔt ; v = u + aΔt</p>'
  ),
 dg:'accelerationTime'
});
})();