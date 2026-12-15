(function(){
  'use strict';
  var ch = (window.VENU_CHAPTERS_DATA || []).filter(function(x){ return x.id === 'maths-probability-class-12'; })[0];
  if (!ch || !Array.isArray(ch.sections)) return;
  if (ch.sections.some(function(s){ return s.id === 'math12-bernoulli-binomial'; })) return;
  var B = function(en, hi){ return { en: en, hi: hi }; };
  ch.sections.push({
    id: 'math12-bernoulli-binomial',
    syllabusTag: B('JEE Main & JEE Adv 2026–27 · Legacy/Optional in CBSE','JEE Main एवं JEE Adv 2026–27 · CBSE में लीगेसी/वैकल्पिक'),
    h: B('13.21 Bernoulli Trials and Binomial Distribution','13.21 बर्नौली परीक्षण एवं द्विपद बंटन'),
    body: B(
      '<p><b>Core Concept:</b> Repeated trials of a random experiment are called <b>Bernoulli trials</b> if: (1) the number of trials n is finite, (2) trials are mutually independent, (3) each trial has exactly two outcomes—Success (S) with probability p and Failure (F) with probability q = 1 − p, and (4) p stays constant across all trials.</p>' +
      '<h3>Binomial Probability Mass Function & Moments</h3>' +
      '<p class="fx">P(X = r) = ⁿCᵣ pʳ qⁿ⁻ʳ &nbsp;(r = 0, 1, 2, …, n), &nbsp; p + q = 1</p>' +
      '<p class="fx">Mean: μ = E(X) = np &nbsp;|&nbsp; Variance: σ² = Var(X) = npq &nbsp;|&nbsp; Std. Dev.: σ = √(npq) &nbsp;|&nbsp; Note: Mean &gt; Variance (since q &lt; 1)</p>' +
      '<h3>Mode (Most Probable Number of Successes)</h3>' +
      '<p>Compute (n + 1)p. If (n + 1)p is not an integer, the unique mode is ⌊(n + 1)p⌋. If (n + 1)p = m is an integer, the distribution is bimodal with equal maximum probabilities at m − 1 and m.</p>' +
      '<h3>Worked Example (JEE Main / Advanced)</h3>' +
      '<p><b>Q:</b> For a binomial variate X ~ B(n, p), Mean + Variance = 15 and Mean × Variance = 54. Find n, p and P(X ≥ 1).</p>' +
      '<p><b>Solution:</b> np + npq = 15 and (np)(npq) = 54. Solving the quadratic t² − 15t + 54 = 0 gives {np, npq} = {9, 6}. Since Mean &gt; Variance, np = 9 and npq = 6 ⇒ q = 6/9 = 2/3 ⇒ p = 1 − 2/3 = <b>1/3</b>, and n = 9/(1/3) = <b>27</b>. Therefore P(X ≥ 1) = 1 − P(X = 0) = <b>1 − (2/3)²⁷</b>.</p>' +
      '<h3>Common Mistakes</h3>' +
      '<ul><li>Applying Binomial distribution to sampling <i>without replacement</i> (trials are not independent; use hypergeometric or direct combinatorics).</li><li>Confusing "at least r" P(X ≥ r) with "at most r" P(X ≤ r).</li></ul>',
      '<p><b>मुख्य अवधारणा:</b> किसी यादृच्छिक प्रयोग के दोहराए गए परीक्षण <b>बर्नौली परीक्षण</b> कहलाते हैं यदि: (1) परीक्षणों की संख्या n सीमित हो, (2) सभी परीक्षण स्वतंत्र हों, (3) प्रत्येक परीक्षण में केवल दो परिणाम—सफलता (प्रायिकता p) और असफलता (प्रायिकता q = 1 − p) हों, तथा (4) हर परीक्षण में p स्थिर रहे।</p>' +
      '<h3>द्विपद प्रायिकता बंटन व सूत्र</h3>' +
      '<p class="fx">P(X = r) = ⁿCᵣ pʳ qⁿ⁻ʳ &nbsp;(r = 0, 1, 2, …, n), &nbsp; p + q = 1</p>' +
      '<p class="fx">माध्य: μ = np &nbsp;|&nbsp; प्रसरण: σ² = npq &nbsp;|&nbsp; मानक विचलन: σ = √(npq) &nbsp;|&nbsp; सदैव माध्य &gt; प्रसरण</p>' +
      '<h3>बहुलक (सर्वाधिक संभावित सफलताओं की संख्या)</h3>' +
      '<p>(n + 1)p निकालें। यदि यह पूर्णांक नहीं है तो अद्वितीय बहुलक ⌊(n + 1)p⌋ है; यदि (n + 1)p = m पूर्णांक हो तो m − 1 तथा m दोनों पर अधिकतम प्रायिकता समान होती है।</p>' +
      '<h3>हल किया हुआ उदाहरण (JEE Main / Advanced)</h3>' +
      '<p><b>प्रश्न:</b> एक द्विपद चर X ~ B(n, p) के लिए माध्य + प्रसरण = 15 तथा माध्य × प्रसरण = 54 है। n, p तथा P(X ≥ 1) ज्ञात करें।</p>' +
      '<p><b>हल:</b> np + npq = 15 और (np)(npq) = 54। द्विघात समीकरण t² − 15t + 54 = 0 से {9, 6} मिलता है। चूँकि माध्य &gt; प्रसरण, np = 9 और npq = 6 ⇒ q = 2/3 ⇒ p = <b>1/3</b> तथा n = <b>27</b>। अतः P(X ≥ 1) = 1 − P(X = 0) = <b>1 − (2/3)²⁷</b>।</p>' +
      '<h3>सामान्य त्रुटियाँ</h3>' +
      '<ul><li>बिना प्रतिस्थापन (without replacement) चयन में द्विपद बंटन लगाना (यहाँ परीक्षण स्वतंत्र नहीं होते)।</li><li>"कम से कम r" P(X ≥ r) और "अधिक से अधिक r" P(X ≤ r) में भ्रम।</li></ul>'
    )
  });
})();
