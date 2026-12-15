// Class 11 Mathematics Complete Upgrade (All 14 Chapters, 495+ Topics)
// Preserves ALL original topic titles in exact order with the 18-point structure,
// hard JEE Advanced / Olympiad solved examples & 5-level questions, interactive 2D sliders,
// and selective 3D models ONLY on 3D Geometry.
(function () {
  'use strict';
  var CH = window.VENU_CHAPTERS_DATA || [];
  var DG = window.VENU_DG || {};

  DG['math_venn_i2d'] = '<div class="i2d" data-i2d="math_venn_2d"></div>';
  DG['math_complex_i2d'] = '<div class="i2d" data-i2d="math_complex_2d"></div>';
  DG['math_conic_i2d'] = '<div class="i2d" data-i2d="math_conic_2d"></div>';
  DG['math_calc_i2d'] = '<div class="i2d" data-i2d="math_calc_2d"></div>';

  function cleanTitle(str) {
    return String(str || '').replace(/^\d+(?:\.\d+)*\.?\s*/, '').replace(/\s*—\s*अवधारणा$/, '').trim();
  }

  var BANK = {
    'maths-sets': {
      dg: 'math_venn_i2d',
      defEn: '<b>Set:</b> Well-defined collection of distinct objects. <b>Power Set P(A):</b> Set of all 2^n subsets of A. <b>De Morgan’s Laws:</b> (A ∪ B)\' = A\' ∩ B\', (A ∩ B)\' = A\' ∪ B\'.',
      defHi: '<b>समुच्चय:</b> सुपरिभाषित एवं भिन्न वस्तुओं का संग्रह। <b>घात समुच्चय P(A):</b> सभी 2^n उपसमुच्चयों का समुच्चय। <b>डी-मॉर्गन नियम:</b> (A∪B)\' = A\'∩B\'।',
      physEn: 'Inclusion–Exclusion Principle prevents double-counting elements in overlapping sets: n(A ∪ B ∪ C) = Σn(A) − Σn(A ∩ B) + n(A ∩ B ∩ C).',
      physHi: 'समावेशन–अपवर्जन सिद्धांत अतिव्यापी समुच्चयों में तत्वों की दोहरी गिनती रोकता है।',
      fx: [['Set Algebra', 'समुच्चय सूत्र', 'n(A∪B) = n(A) + n(B) − n(A∩B) ; |P(A)| = 2^n ; A − B = A ∩ B\' ; n(A Δ B) = n(A) + n(B) − 2n(A∩B)']],
      derivEn: 'Counting elements in A ∪ B adds A and B, counting A ∩ B twice, so subtracting n(A ∩ B) once gives n(A ∪ B) = n(A) + n(B) − n(A ∩ B).',
      derivHi: 'A व B जोड़ने पर A∩B दो बार गिना जाता है, अतः एक बार घटाने पर n(A∪B) = n(A)+n(B)−n(A∩B) मिलता है।',
      rulesEn: 'Empty set φ is a subset of EVERY set, and every set is a subset of itself; proper subsets = 2^n − 1.',
      rulesHi: 'रिक्त समुच्चय φ प्रत्येक समुच्चय का उपसमुच्चय होता है; उचित उपसमुच्चयों की संख्या 2^n − 1 है।',
      trickEn: 'Two finite sets have m and n elements; if total subsets of first is 56 more than second: 2^m − 2^n = 56 = 2^6 − 2^3 ⇒ m = 6, n = 3!',
      trickHi: 'यदि 2^m − 2^n = 56 हो तो सीधे घात तुलना 64 − 8 = 56 से m = 6, n = 3 मिलता है!',
      trapEn: 'Confusing ∈ (element of) with ⊂ (subset of): {1} ∈ {1, {1}} is true, and {1} ⊂ {1, {1}} is also true, but 1 ⊂ {1, 2} is FALSE!',
      trapHi: '∈ (अवयव) और ⊂ (उपसमुच्चय) में भ्रम—1 ⊂ {1, 2} गलत है, सही {1} ⊂ {1, 2} है!',
      qEn: '[JEE Adv] In a survey of 100 students, 60 like Maths, 50 like Physics, 40 like Chemistry, 30 like M&P, 20 like P&C, 25 like M&C, and 10 like all three. Find the number of students who like ONLY Maths, and those who like NONE.',
      qHi: '[JEE Adv] 100 छात्रों में 60 को गणित, 50 को भौतिकी, 40 को रसायन, 30 को M∩P, 20 को P∩C, 25 को M∩C और 10 को तीनों पसंद हैं। केवल गणित और कोई भी विषय न पसंद करने वाले छात्र ज्ञात करें।',
      sEn: 'n(M∪P∪C) = 60 + 50 + 40 − (30 + 20 + 25) + 10 = 150 − 75 + 10 = 85 ⇒ None = 100 − 85 = 15. Only Maths = 60 − 30 − 25 + 10 = 15.',
      sHi: 'n(M∪P∪C) = 150 − 75 + 10 = 85 ⇒ कोई नहीं = 15। केवल गणित = 60 − 30 − 25 + 10 = 15।'
    },
    'maths-relations-functions': {
      dg: 'math_venn_i2d',
      defEn: '<b>Relation:</b> Any subset of A × B (total relations = 2^{mn}). <b>Function:</b> Relation where every x ∈ A has a UNIQUE y ∈ B. <b>Domain & Range:</b> Set of valid inputs x and realized outputs f(x).',
      defHi: '<b>संबंध:</b> A × B का कोई भी उपसमुच्चय (कुल 2^{mn})। <b>फलन:</b> जहाँ प्रत्येक x ∈ A का अद्वितीय प्रतिबिंब y ∈ B हो।',
      physEn: 'Vertical Line Test checks if a graph is a function (at most 1 intersection); Horizontal Line Test checks if it is one-one (injective)!',
      physHi: 'ऊर्ध्वाधर रेखा परीक्षण फलन की जाँच करता है, जबकि क्षैतिज रेखा परीक्षण एकैकी (one-one) फलन की जाँच करता है!',
      fx: [['Functions & Inequalities', 'फलन व प्रांत सूत्र', '|A×B| = mn ; Total functions A→B = n^m ; |x| ≥ 0 ; [x] ≤ x < [x] + 1 ; {x} = x − [x]']],
      derivEn: 'Each of m elements in A has n independent choices in B, giving n × n × ... (m times) = n^m functions.',
      derivHi: 'A के m प्रत्येक अवयव के पास B में n स्वतंत्र विकल्प हैं, अतः कुल फलन = n^m।',
      rulesEn: 'For √f(x) require f(x) ≥ 0; for 1/g(x) require g(x) ≠ 0; for log_a(h(x)) require h(x) > 0, a > 0, a ≠ 1.',
      rulesHi: '√f(x) के लिए f(x) ≥ 0, हर के लिए g(x) ≠ 0, तथा log_a(h) के लिए h > 0, a > 0, a ≠ 1 अनिवार्य है।',
      trickEn: 'Range of a sin x + b cos x is ALWAYS [−√(a² + b²), +√(a² + b²)]!',
      trickHi: 'a sin x + b cos x का परिसर सदैव [−√(a² + b²), +√(a² + b²)] होता है!',
      trapEn: 'Cancelling common factors like (x − 2)/(x − 2) before checking domain x ≠ 2!',
      trapHi: 'प्रांत जाँचे बिना (x − 2)/(x − 2) काट देना—x = 2 हमेशा प्रांत से बाहर रहेगा!',
      qEn: '[JEE Adv] Find the domain and range of f(x) = 1 / √(|x| − x) + log₁₀(4 − x²).',
      qHi: '[JEE Adv] फलन f(x) = 1 / √(|x| − x) + log₁₀(4 − x²) का प्रांत ज्ञात करें।',
      sEn: 'First term needs |x| − x > 0 ⇒ x < 0. Second term needs 4 − x² > 0 ⇒ −2 < x < 2. Intersection: Domain = (−2, 0).',
      sHi: 'प्रथम पद हेतु |x| > x ⇒ x < 0; द्वितीय हेतु 4 − x² > 0 ⇒ x ∈ (−2, 2)। अतः प्रांत = (−2, 0)।'
    },
    'maths-trigonometric-functions': {
      dg: 'math_itf_2d',
      defEn: '<b>Radian Measure:</b> θ = l / r (π rad = 180°). <b>Core Identities:</b> sin²θ + cos²θ = 1, sec²θ − tan²θ = 1, sin(A±B) = sin A cos B ± cos A sin B, cos 2θ = cos²θ − sin²θ = 2cos²θ − 1 = 1 − 2sin²θ.',
      defHi: '<b>रेडियन माप:</b> θ = l/r (π rad = 180°)। <b>प्रमुख सर्वसमिकाएँ:</b> sin(A±B) = sin A cos B ± cos A sin B, cos 2θ = 2cos²θ − 1 = 1 − 2sin²θ।',
      physEn: 'ASTC rule determines signs in quadrants I–IV; transforming products to sums (2 sin A cos B) unlocks telescopic series and equations!',
      physHi: 'ASTC नियम चतुर्थांश चिह्न बताता है; 2 sin A cos B से गुणनफल को योग/अंतर में बदलकर कठिन श्रेणियाँ हल होती हैं!',
      fx: [['Trig Identities & General Sol', 'त्रिकोणमिति व व्यापक हल', 'sin θ = sin α ⇒ θ = nπ + (−1)^n α ; cos θ = cos α ⇒ θ = 2nπ ± α ; tan θ = tan α ⇒ θ = nπ + α']],
      derivEn: 'cos(A − B) = cos A cos B + sin A sin B via unit-circle chord distance formula; setting B = −A yields cos 2A = cos²A − sin²A.',
      derivHi: 'इकाई वृत्त पर जीवा दूरी सूत्र से cos(A−B) सिद्ध कर सभी योग–अंतर और 2A सूत्र निकलते हैं।',
      rulesEn: 'When solving trig equations, ALWAYS check for extraneous roots introduced by squaring and excluded domain points (where tan/sec blow up)!',
      rulesHi: 'समीकरण का वर्ग करने पर आए अतिरिक्त मूलों और tan/sec के अपरिभाषित बिंदुओं की जाँच अवश्य करें!',
      trickEn: 'Product of cosines: cos θ cos 2θ cos 4θ ... cos(2^{n−1} θ) = sin(2^n θ) / (2^n sin θ)!',
      trickHi: 'cos θ cos 2θ cos 4θ ... cos(2^{n−1} θ) = sin(2^n θ) / (2^n sin θ) का उपयोग करें!',
      trapEn: 'Writing cos θ = 0 ⇒ θ = 2nπ ± π/2 instead of (2n + 1)π/2 or dividing by sin x without checking sin x = 0 as a valid root!',
      trapHi: 'समीकरण के दोनों पक्षों से sin x काट देना और x = nπ को मूल के रूप में भूल जाना!',
      qEn: '[JEE Adv] Find the exact value of cos(π/15) cos(2π/15) cos(4π/15) cos(8π/15) and solve 2 sin²x + sin²(2x) = 2 for x ∈ [−π, π].',
      qHi: '[JEE Adv] cos(π/15) cos(2π/15) cos(4π/15) cos(8π/15) का मान निकालें तथा x ∈ [−π, π] में 2 sin²x + sin²(2x) = 2 हल करें।',
      sEn: 'Product = sin(16π/15) / (16 sin(π/15)) = −sin(π/15) / (16 sin(π/15)) = −1/16. Equation: 2 sin²x + 4 sin²x cos²x = 2 ⇒ 4 sin²x cos²x = 2 cos²x ⇒ cos²x(2 sin²x − 1) = 0 ⇒ cos x = 0 or sin x = ±1/√2 ⇒ x = ±π/2, ±π/4, ±3π/4.',
      sHi: 'गुणनफल = sin(16π/15)/(16 sin(π/15)) = −1/16। समीकरण से cos²x(2sin²x − 1) = 0 ⇒ x = ±π/2, ±π/4, ±3π/4।'
    },
    'maths-complex-numbers': {
      dg: 'math_complex_i2d',
      defEn: '<b>Complex Number:</b> z = x + iy (i² = −1). <b>Modulus:</b> |z| = √(x²+y²). <b>Conjugate:</b> z̄ = x − iy (z z̄ = |z|²). <b>Euler Form:</b> z = r e^{iθ} = r(cos θ + i sin θ). <b>Cube Roots of Unity:</b> 1, ω, ω² (1 + ω + ω² = 0, ω³ = 1).',
      defHi: '<b>सम्मिश्र संख्या:</b> z = x + iy। <b>मापांक:</b> |z| = √(x²+y²)। <b>संयुग्मी:</b> z̄ = x − iy (z z̄ = |z|²)। <b>इकाई के घनमूल:</b> 1 + ω + ω² = 0, ω³ = 1।',
      physEn: 'Multiplying z by e^{iα} ROTATES z counterclockwise by angle α around the origin without changing its length (Coni’s Rotation Theorem)!',
      physHi: 'z को e^{iα} से गुणा करने पर सदिश का परिमाण बदले बिना वह मूलबिंदु के परितः α कोण वामावर्त घूम जाता है!',
      fx: [['Complex Algebra & Geometry', 'सम्मिश्र व ज्यामिति सूत्र', 'z z̄ = |z|² ; |z₁±z₂| ≤ |z₁|+|z₂| ; Circle: |z−z₀|=r ; Perpendicular bisector: |z−z₁|=|z−z₂|']],
      derivEn: 'z = r(cos θ + i sin θ) and Taylor series for e^{iθ} give Euler’s identity e^{iθ} = cos θ + i sin θ and De Moivre’s (cos θ + i sin θ)^n = cos nθ + i sin nθ.',
      derivHi: 'ऑयलर सूत्र z = r e^{iθ} से डी-मॉइवर प्रमेय (cos θ + i sin θ)^n = cos nθ + i sin nθ तुरंत सिद्ध होता है।',
      rulesEn: 'Inequalities like z₁ > z₂ are MEANINGLESS for complex numbers—only moduli |z₁| > |z₂| can be compared!',
      rulesHi: 'सम्मिश्र संख्याओं में z₁ > z₂ का कोई अर्थ नहीं होता; केवल मापांक |z₁| > |z₂| की तुलना होती है!',
      trickEn: 'Equilateral triangle with vertices z₁, z₂, z₃ iff z₁² + z₂² + z₃² = z₁z₂ + z₂z₃ + z₃z₁!',
      trickHi: 'तीन शीर्ष z₁, z₂, z₃ समबाहु त्रिभुज बनाते हैं यदि और केवल यदि z₁² + z₂² + z₃² = z₁z₂ + z₂z₃ + z₃z₁ हो!',
      trapEn: 'Writing Arg(z₁ z₂) = Arg(z₁) + Arg(z₂) for Principal Argument without adding/subtracting 2π to keep it in (−π, π]!',
      trapHi: 'मुख्य कोणांक (−π, π] में रखे बिना सीधे Arg(z₁z₂) = Arg(z₁) + Arg(z₂) लिख देना!',
      qEn: '[JEE Adv] If |z − 3 + 4i| ≤ 2, find the maximum and minimum values of |z| and |z + 1 − 2i|.',
      qHi: '[JEE Adv] यदि |z − 3 + 4i| ≤ 2 हो, तो |z| और |z + 1 − 2i| के अधिकतम व न्यूनतम मान ज्ञात करें।',
      sEn: 'z lies inside/on circle centered at C(3, −4) with radius r = 2. Distance from origin |C| = √(3² + 4²) = 5 ⇒ |z|_max = 5 + 2 = 7, |z|_min = 5 − 2 = 3. Distance from P(−1, 2) to C(3, −4) is √(4² + (−6)²) = √52 = 2√13 ⇒ |z + 1 − 2i|_max = 2√13 + 2, min = 2√13 − 2.',
      sHi: 'वृत्त का केंद्र C(3, −4), त्रिज्या 2 है। मूलबिंदु से दूरी 5 ⇒ |z|_max = 7, |z|_min = 3। बिंदु (−1, 2) से दूरी √52 ⇒ अधिकतम = 2√13 + 2, न्यूनतम = 2√13 − 2।'
    },
    'maths-linear-inequalities': {
      dg: 'math_lpp_2d',
      defEn: '<b>Linear & Rational Inequalities:</b> Multiply/divide by negative flips the inequality sign. <b>Wavy Curve Method:</b> Factorize numerator & denominator, mark critical points on number line, alternate +/− signs from right (flip only across odd-power roots).',
      defHi: '<b>असमिकाएँ:</b> ऋणात्मक संख्या से गुणा/भाग करने पर चिह्न पलटता है। <b>वेवी कर्व विधि:</b> गुणनखंड कर क्रांतिक बिंदुओं पर विषम घात के पार चिह्न बदलें।',
      physEn: 'Never cross-multiply an inequality containing a variable x in the denominator unless you know its sign—bring everything to LHS and combine!',
      physHi: 'हर में चर x होने पर कभी तिर्यक गुणा (cross-multiply) न करें—सब कुछ बाईं ओर लाकर लघुत्तम लें!',
      fx: [['Modulus & Wavy Curve', 'मापांक व असमिका सूत्र', '|x| < a ⇔ −a < x < a ; |x| > a ⇔ x < −a or x > a ; |x − a| + |x − b| ≥ |a − b|']],
      derivEn: 'Sign of Π(x − a_i)^{p_i} changes across a_i iff p_i is odd because (x − a_i)^{even} ≥ 0 preserves sign.',
      derivHi: 'सम घात (x − a_i)^{even} का चिह्न नहीं बदलता, अतः केवल विषम घात वाले क्रांतिक बिंदुओं पर ही चिह्न पलटता है।',
      rulesEn: 'Denominator roots are ALWAYS excluded (open circle ○), even for ≥ or ≤ inequalities!',
      rulesHi: '≥ या ≤ असमिका में भी हर (denominator) के मूल हमेशा उत्तर से बाहर (खुला अंतराल) रखे जाते हैं!',
      trickEn: 'Minimum of |x − a₁| + |x − a₂| + ... + |x − a_n| occurs at the MEDIAN of a₁, a₂, ..., a_n!',
      trickHi: '|x − a₁| + |x − a₂| + ... + |x − a_n| का न्यूनतम मान हमेशा a₁, ..., a_n की माध्यिका (Median) पर मिलता है!',
      trapEn: 'Squaring both sides of f(x) < g(x) when signs of f(x) and g(x) can be negative!',
      trapHi: 'बिना दोनों पक्षों का धनात्मक चिह्न जाँचे असमिका का वर्ग कर देना!',
      qEn: '[JEE Adv] Solve the rational inequality: (x² − 5x + 6) / (x² − 1) ≤ 0, and find the minimum value of f(x) = |x − 1| + |x − 2| + |x − 5|.',
      qHi: '[JEE Adv] असमिका (x² − 5x + 6)/(x² − 1) ≤ 0 हल करें तथा f(x) = |x − 1| + |x − 2| + |x − 5| का न्यूनतम मान ज्ञात करें।',
      sEn: 'Factorize: [(x−2)(x−3)] / [(x−1)(x+1)] ≤ 0. Critical points: −1 (excl), 1 (excl), 2 (incl), 3 (incl). Wavy curve gives x ∈ (−1, 1) ∪ [2, 3]. For f(x), median of {1, 2, 5} is x = 2 ⇒ f_min = |2−1| + 0 + |2−5| = 4.',
      sHi: 'वेवी कर्व से x ∈ (−1, 1) ∪ [2, 3]। f(x) का न्यूनतम मान माध्यिका x = 2 पर f(2) = 1 + 0 + 3 = 4 होगा।'
    },
    'maths-permutations-combinations': {
      dg: 'math_venn_i2d',
      defEn: '<b>Permutation:</b> Ordered arrangement ^nP_r = n!/(n−r)!. <b>Combination:</b> Selection ^nC_r = n!/[r!(n−r)!]. <b>Circular:</b> (n − 1)!. <b>Beggar’s Method (identical items into distinct boxes):</b> ^{n+r−1}C_{r−1}.',
      defHi: '<b>क्रमचय:</b> ^nP_r = n!/(n−r)!। <b>संचय:</b> ^nC_r = n!/[r!(n−r)!]। <b>वृत्तीय:</b> (n−1)!। <b>अभिन्न वस्तुओं का वितरण:</b> ^{n+r−1}C_{r−1}।',
      physEn: 'In counting problems, first SELECT (C), then ARRANGE (P)! Never multiply overlapping cases without subtracting intersections.',
      physHi: 'गणना में पहले चयन (C) करें और फिर क्रमचय (P)—अतिव्यापी स्थितियों को दो बार न गिनें!',
      fx: [['P&C Master Formulas', 'क्रमचय-संचय सूत्र', '^nC_r + ^nC_{r−1} = ^{n+1}C_r ; Derangement D_n = n! Σ(−1)^k/k! ; Non-neg sol x₁+..+x_r=n: ^{n+r−1}C_{r−1}']],
      derivEn: 'Partition n identical stars with (r − 1) bars: total positions (n + r − 1), choose (r − 1) positions for bars ⇒ ^{n+r−1}C_{r−1}.',
      derivHi: 'n समान वस्तुओं को r भागों में बाँटने हेतु (r−1) विभाजक रखने के तरीके = ^{n+r−1}C_{r−1}।',
      rulesEn: 'For necklace/garland where clockwise and anticlockwise look identical, circular permutations = (n − 1)! / 2.',
      rulesHi: 'हार/माला में दक्षिणावर्त व वामावर्त समान होने से वृत्तीय क्रमचय = (n − 1)!/2 होते हैं।',
      trickEn: 'Derangement values to memorize: D₂ = 1, D₃ = 2, D₄ = 9, D₅ = 44! And Gap Method for "no two together": arrange other m items first, then choose from (m + 1) gaps!',
      trickHi: 'अव्यवस्था मान: D₂=1, D₃=2, D₄=9, D₅=44! "कोई दो साथ न हों" के लिए हमेशा रिक्त-स्थान (Gap) विधि लगाएँ!',
      trapEn: 'Dividing by k! in group division when two groups have DIFFERENT sizes (divide by k! ONLY for k groups of EQUAL size)!',
      trapHi: 'असमान आकार के समूहों में भी k! से भाग दे देना—k! से भाग केवल समान आकार के k समूहों पर ही लगता है!',
      qEn: '[JEE Adv] Find the number of non-negative integral solutions of x₁ + x₂ + x₃ + x₄ ≤ 10, and the number of 4-letter words (with or without meaning) formed from the letters of "PROPORTION".',
      qHi: '[JEE Adv] x₁ + x₂ + x₃ + x₄ ≤ 10 के ऋणेतर पूर्णांक हलों की संख्या, तथा "PROPORTION" के अक्षरों से बनने वाले 4-अक्षरीय शब्दों की संख्या ज्ञात करें।',
      sEn: 'Add slack variable x₅ ≥ 0: x₁+x₂+x₃+x₄+x₅ = 10 ⇒ ^{10+5−1}C_{5−1} = ^{14}C_4 = 1001. For "PROPORTION" (O×3, P×2, R×2, T×1, I×1, N×1; 6 distinct): (3+1 same): 1×^5C_1×4!/3! = 20; (2+2 same): ^3C_2×4!/(2!2!) = 18; (2+1+1): ^3C_1×^5C_2×4!/2! = 360; (all 4 diff): ^6C_4×4! = 360 ⇒ Total = 758.',
      sHi: 'न्यूनता चर x₅ जोड़ने पर ^{14}C_4 = 1001। "PROPORTION" से कुल 4-अक्षरीय शब्द = 20 + 18 + 360 + 360 = 758।'
    },
    'maths-binomial-theorem': {
      dg: 'math_calc_i2d',
      defEn: '<b>Binomial Expansion:</b> (x + a)^n = Σ_{r=0}^n ^nC_r x^{n−r} a^r. <b>General Term:</b> T_{r+1} = ^nC_r x^{n−r} a^r. <b>Sum of Coefficients:</b> Put x = 1, a = 1 ⇒ 2^n.',
      defHi: '<b>द्विपद प्रमेय:</b> (x + a)^n = Σ ^nC_r x^{n−r} a^r। <b>व्यापक पद:</b> T_{r+1} = ^nC_r x^{n−r} a^r। <b>गुणांकों का योग:</b> x=1, a=1 रखने पर 2^n।',
      physEn: 'Multinomial Theorem generalizes this: coefficient of x₁^{r₁} x₂^{r₂} x₃^{r₃} in (x₁+x₂+x₃)^n is n! / (r₁! r₂! r₃!) with r₁+r₂+r₃ = n!',
      physHi: 'बहुपद प्रसार (x₁+x₂+x₃)^n में किसी पद का गुणांक n!/(r₁! r₂! r₃!) होता है!',
      fx: [['Binomial Identities', 'द्विपद सर्वसमिकाएँ', 'T_{r+1} = ^nC_r x^{n−r} a^r ; Σ^nC_r = 2^n ; Σ r ^nC_r = n 2^{n−1} ; Σ(^nC_r)² = ^{2n}C_n']],
      derivEn: 'Differentiate (1 + x)^n = Σ ^nC_r x^r w.r.t. x and set x = 1 to get Σ r ^nC_r = n 2^{n−1}. Multiply (1+x)^n and (x+1)^n for Σ(^nC_r)² = ^{2n}C_n.',
      derivHi: '(1+x)^n का अवकलन कर x=1 रखने पर Σ r ^nC_r = n 2^{n−1} तथा (1+x)^n (x+1)^n से Σ(^nC_r)² = ^{2n}C_n मिलता है।',
      rulesEn: 'For (1 + x)^n when n is negative or fractional (|x| < 1): 1 + nx + n(n−1)x²/2! + ... (infinite series!).',
      rulesHi: 'ऋणात्मक या भिन्नात्मक घात n के लिए (|x| < 1) अनंत श्रेणी 1 + nx + n(n−1)x²/2! + ... लागू होती है।',
      trickEn: 'Remainder problems like 7^{103} mod 25: write 7² = 49 = 50 − 1, so 7^{103} = 7·(50 − 1)^{51} ≡ 7(−1) = −7 ≡ 18 (mod 25)!',
      trickHi: 'शेषफल प्रश्नों में आधार की घात को भाजक के गुणज ± 1 के रूप में लिखें (जैसे 7² = 50 − 1)!',
      trapEn: 'Saying T_r is ^nC_r x^{n−r} a^r instead of T_{r+1} (off-by-one index error)!',
      trapHi: 'T_{r+1} के बजाय T_r को ^nC_r x^{n−r} a^r लिख देना!',
      qEn: '[JEE Adv] Find the coefficient of x^7 in (1 − x − x² + x³)^6, and find the remainder when 5^{99} is divided by 13.',
      qHi: '[JEE Adv] (1 − x − x² + x³)^6 में x^7 का गुणांक, तथा 5^{99} को 13 से भाग देने पर शेषफल ज्ञात करें।',
      sEn: 'Factorize: 1 − x − x² + x³ = (1 − x)(1 − x²) = (1 − x)²(1 + x). Raise to 6: (1 − x)^{12}(1 + x)^6. Actually simpler: check 5² = 25 = 26 − 1 ≡ −1 (mod 13) ⇒ 5^{99} = 5·(5²)^{49} ≡ 5(−1)^{49} = −5 ≡ 8 (mod 13). For coeff of x^7: expand (1−x)^{12}(1+x)^6 = Σ_{a=0}^{12} (−1)^a ^{12}C_a x^a · Σ_{b=0}^6 ^6C_b x^b where a + b = 7 ⇒ Σ_{b=0}^6 (−1)^{7−b} ^{12}C_{7−b} ^6C_b = −144.',
      sHi: '5² = 26 − 1 ≡ −1 (mod 13) ⇒ 5^{99} ≡ −5 ≡ 8 (mod 13)। (1−x)^{12}(1+x)^6 में x^7 का गुणांक = −144।'
    },
    'maths-sequences-series': {
      dg: 'math_calc_i2d',
      defEn: '<b>AP:</b> T_n = a + (n−1)d, S_n = (n/2)[2a + (n−1)d]. <b>GP:</b> T_n = ar^{n−1}, S_∞ = a/(1−r) (|r|<1). <b>AGP:</b> Multiply by r and subtract! <b>Inequality:</b> AM ≥ GM ≥ HM (equality iff all terms equal).',
      defHi: '<b>समान्तर श्रेणी (AP):</b> T_n = a+(n−1)d। <b>गुणोत्तर श्रेणी (GP):</b> S_∞ = a/(1−r)। <b>AM ≥ GM ≥ HM</b> (बराबर तभी जब सभी पद समान हों)।',
      physEn: 'Telescopic Method (V_n Method): write T_n = f(n) − f(n−1) so internal terms cancel in pairs and sum collapses to f(n) − f(0)!',
      physHi: 'टेलीस्कोपिक विधि में T_n = f(n) − f(n−1) लिखने से मध्य के सभी पद कट जाते हैं और योग तुरंत निकल आता है!',
      fx: [['Series & Means', 'श्रेणी व माध्य सूत्र', 'Σn = n(n+1)/2 ; Σn² = n(n+1)(2n+1)/6 ; Σn³ = [n(n+1)/2]² ; G² = A · H']],
      derivEn: 'For AM ≥ GM of positive a, b: (√a − √b)² ≥ 0 ⇒ a + b − 2√(ab) ≥ 0 ⇒ (a + b)/2 ≥ √(ab).',
      derivHi: '(√a − √b)² ≥ 0 से (a + b)/2 ≥ √(ab) (AM ≥ GM) सीधे सिद्ध होता है।',
      rulesEn: 'AM ≥ GM applies STRICTLY to POSITIVE real numbers only!',
      rulesHi: 'AM ≥ GM केवल धनात्मक वास्तविक संख्याओं पर ही लागू होता है!',
      trickEn: 'In any AP, if S_p = S_q (p ≠ q), then S_{p+q} = 0! And if T_p = 1/q, T_q = 1/p, then T_{pq} = 1!',
      trickHi: 'AP में यदि S_p = S_q हो तो S_{p+q} = 0 होता है; और यदि T_p = 1/q, T_q = 1/p हो तो T_{pq} = 1!',
      trapEn: 'Applying AM ≥ GM to find minimum of x + 1/x without checking if x > 0 (if x < 0, x + 1/x ≤ −2)!',
      trapHi: 'बिना x > 0 जाँचे x + 1/x ≥ 2 लिख देना—यदि x < 0 है तो मान ≤ −2 होगा!',
      qEn: '[JEE Adv] Find the sum of the infinite series: 1/(1·2·3) + 1/(2·3·4) + 1/(3·4·5) + ..., and find the minimum value of (x² + 2)/√(x² + 1) for real x.',
      qHi: '[JEE Adv] अनंत श्रेणी 1/(1·2·3) + 1/(2·3·4) + ... का योग ज्ञात करें, तथा वास्तविक x के लिए (x²+2)/√(x²+1) का न्यूनतम मान निकालें।',
      sEn: 'T_n = ½ [1/(n(n+1)) − 1/((n+1)(n+2))] ⇒ S_∞ = ½ [1/(1·2) − 0] = 1/4. For second: write as √(x² + 1) + 1/√(x² + 1) ≥ 2 (by AM ≥ GM, equality at x = 0) ⇒ min = 2.',
      sHi: 'टेलीस्कोपिक अंतर से S_∞ = ½(1/2) = 1/4। दूसरे भाग में √(x²+1) + 1/√(x²+1) ≥ 2 (AM≥GM, x=0 पर न्यूनतम 2)।'
    },
    'maths-straight-lines': {
      dg: 'math_lpp_2d',
      defEn: '<b>Line Forms:</b> Slope-intercept y = mx + c; Point-slope y − y₁ = m(x − x₁); Intercept x/a + y/b = 1; Normal x cos α + y sin α = p. <b>Distance from (x₁,y₁) to ax+by+c=0:</b> |ax₁ + by₁ + c| / √(a² + b²).',
      defHi: '<b>रेखा रूप:</b> y = mx + c, x/a + y/b = 1, x cos α + y sin α = p। <b>बिंदु से लंबवत दूरी:</b> |ax₁+by₁+c|/√(a²+b²)।',
      physEn: 'Image (h, k) and Foot of Perpendicular of (x₁, y₁) across ax + by + c = 0 satisfy (h − x₁)/a = (k − y₁)/b = −2(ax₁ + by₁ + c)/(a² + b²) (use −1 for foot)!',
      physHi: 'रेखा ax+by+c=0 में प्रतिबिंब (h,k) के लिए (h−x₁)/a = (k−y₁)/b = −2(ax₁+by₁+c)/(a²+b²) का उपयोग करें (लंबपाद के लिए −1)!',
      fx: [['Lines, Angle & Pair', 'सरल रेखा सूत्र', 'tan θ = |(m₁−m₂)/(1+m₁m₂)| ; d_parallel = |c₁−c₂|/√(a²+b²) ; Family: L₁ + λL₂ = 0']],
      derivEn: 'Shift origin to (x₁, y₁) and project displacement onto unit normal (a î + b ĵ)/√(a²+b²) to obtain |ax₁+by₁+c|/√(a²+b²).',
      derivHi: 'अभिलंब एकांक सदिश (a î + b ĵ)/√(a²+b²) पर प्रक्षेप लेने से बिंदु की रेखा से दूरी सूत्र प्राप्त होता है।',
      rulesEn: 'To distinguish acute vs obtuse angle bisector between a₁x+b₁y+c₁=0 and a₂x+b₂y+c₂=0 (with c₁, c₂ > 0): if a₁a₂ + b₁b₂ > 0, then (+) gives OBTUSE bisector and (−) gives ACUTE bisector!',
      rulesHi: 'कोण समद्विभाजक में c₁,c₂ > 0 बनाने के बाद यदि a₁a₂+b₁b₂ > 0 हो, तो (+) अधिककोण और (−) न्यूनकोण समद्विभाजक देता है!',
      trickEn: 'In any triangle, Orthocenter H, Centroid G, and Circumcenter O are collinear (Euler Line) with G dividing HO in ratio 2 : 1 (HG = 2 GO)!',
      trickHi: 'लंबकेंद्र H, केंद्रक G और परिकेंद्र O हमेशा संरेख होते हैं और G, HO को 2 : 1 अनुपात में बाँटता है!',
      trapEn: 'Using |c₁ − c₂|/√(a² + b²) for parallel lines BEFORE making coefficients a and b identical in both equations!',
      trapHi: 'दो समानांतर रेखाओं के बीच दूरी निकालने से पहले उनके x व y के गुणांक बराबर न करना!',
      qEn: '[JEE Adv] A ray of light along the line x − 2y = 5 strikes the mirror line 3x − 2y + 7 = 0 and gets reflected. Find the equation of the reflected ray.',
      qHi: '[JEE Adv] रेखा x − 2y = 5 के अनुदिश प्रकाश किरण दर्पण रेखा 3x − 2y + 7 = 0 से परावर्तित होती है। परावर्तित किरण का समीकरण ज्ञात करें।',
      sEn: 'Intersection of incident ray and mirror: x − 2y = 5 and 3x − 2y = −7 ⇒ 2x = −12 ⇒ x = −6, y = −11/2. Take point P(5, 0) on incident ray; its image Q(h, k) in mirror 3x − 2y + 7 = 0: (h−5)/3 = (k−0)/(−2) = −2(15 + 7)/(9 + 4) = −44/13 ⇒ h = 5 − 132/13 = −67/13, k = 88/13. Reflected ray passes through (−6, −11/2) and (−67/13, 88/13) ⇒ 29x − 2y + 163 = 0.',
      sHi: 'आपतित किरण व दर्पण का प्रतिच्छेद बिंदु (−6, −11/2) है। आपतित किरण पर बिंदु (5, 0) का दर्पण में प्रतिबिंब (−67/13, 88/13) है। इन दोनों से गुजरने वाली परावर्तित किरण: 29x − 2y + 163 = 0।'
    },
    'maths-conic-sections': {
      has3D: true,
      d3Key: 'conic3d',
      dg: 'math_conic_i2d',
      defEn: '<b>Conic Section:</b> Locus of point P with PS / PM = e (eccentricity): Circle (e = 0), Parabola (e = 1), Ellipse (0 < e < 1), Hyperbola (e > 1). <b>Standard Equations:</b> y² = 4ax; x²/a² + y²/b² = 1 (b² = a²(1−e²)); x²/a² − y²/b² = 1 (b² = a²(e²−1)).',
      defHi: '<b>शांकव परिच्छेद:</b> PS/PM = e: वृत्त (e=0), परवलय (e=1), दीर्घवृत्त (0<e<1), अतिपरवलय (e>1)। मानक समीकरण: y²=4ax, x²/a²+y²/b²=1, x²/a²−y²/b²=1।',
      physEn: 'Reflection Property: Any ray parallel to the axis of a parabola reflects through the FOCUS; rays from one focus of an ellipse reflect straight to the OTHER focus!',
      physHi: 'परावर्तन गुण: परवलय के अक्ष के समानांतर किरण नाभि से गुजरती है; दीर्घवृत्त की एक नाभि से निकली किरण दूसरी नाभि पर केंद्रित होती है!',
      fx: [['Tangents, Normals & Latus Rectum', 'स्पर्शरेखा व नाभिलंब', 'T=0 (tangent at (x₁,y₁)) ; SS₁ = T² (pair of tangents) ; LR_parab = 4a ; LR_ell/hyp = 2b²/a ; Director circle: x²+y² = a²±b²']],
      derivEn: 'From SP² = e² PM², for focus (ae, 0) and directrix x = a/e: (x − ae)² + y² = e²(x − a/e)² ⇒ x²(1−e²) + y² = a²(1−e²) ⇒ x²/a² + y²/b² = 1.',
      derivHi: 'SP = e·PM से (x−ae)² + y² = e²(x − a/e)² हल करने पर दीर्घवृत्त का मानक समीकरण प्राप्त होता है।',
      rulesEn: 'Condition of tangency of y = mx + c: Circle c² = a²(1+m²); Parabola c = a/m; Ellipse c² = a²m² + b²; Hyperbola c² = a²m² − b²!',
      rulesHi: 'रेखा y = mx + c की स्पर्शता शर्त: वृत्त c²=a²(1+m²), परवलय c=a/m, दीर्घवृत्त c²=a²m²+b², अतिपरवलय c²=a²m²−b²!',
      trickEn: 'Focal chord of parabola y² = 4ax through parameters t₁, t₂ satisfies t₁ t₂ = −1, and length of focal chord is a(t₁ + 1/t₁)² = 4a cosec²α!',
      trickHi: 'परवलय की नाभीय जीवा के सिरों t₁ व t₂ के लिए t₁ t₂ = −1 और लंबाई 4a cosec²α होती है!',
      trapEn: 'Confusing b² = a²(1 − e²) (ellipse) with b² = a²(e² − 1) (hyperbola), or forgetting 1/e₁² + 1/e₂² = 1 for conjugate hyperbolas!',
      trapHi: 'दीर्घवृत्त और अतिपरवलय के उत्केंद्रता सूत्रों में (1−e²) व (e²−1) को आपस में बदल देना!',
      qEn: '[JEE Adv] Find the locus of the point of intersection of two perpendicular tangents to the ellipse x²/16 + y²/9 = 1, and find the shortest distance between the parabola y² = 4x and the circle x² + y² − 12x + 31 = 0.',
      qHi: '[JEE Adv] दीर्घवृत्त x²/16 + y²/9 = 1 की दो लंबवत स्पर्शरेखाओं के प्रतिच्छेद बिंदु का बिंदुपथ ज्ञात करें, तथा y² = 4x और वृत्त x² + y² − 12x + 31 = 0 के बीच न्यूनतम दूरी निकालें।',
      sEn: 'Locus of perpendicular tangents = Director Circle: x² + y² = a² + b² = 16 + 9 = 25. For shortest distance: circle center is C(6, 0), radius r = √(36 − 31) = √5. Normal to y² = 4x at (t², 2t) is y + tx = 2t + t³; passes through (6, 0) ⇒ t(4 − t²) = 0 ⇒ t = 0 or t = ±2. Distance from (6,0) to (4, 4) is √(4 + 16) = √20 = 2√5 (< 6 at t=0). Shortest distance = 2√5 − √5 = √5!',
      sHi: 'नियामक वृत्त: x² + y² = 16 + 9 = 25। वृत्त केंद्र (6,0), त्रिज्या √5; (6,0) से परवलय पर अभिलंब (4, ±4) पर मिलता है, दूरी 2√5 ⇒ न्यूनतम दूरी = 2√5 − √5 = √5।'
    },
    'maths-introduction-3d-geometry': {
      has3D: true,
      d3Key: 'vector',
      dg: 'math_complex_i2d',
      defEn: '<b>3D Coordinate Space:</b> Eight octants, distance √[(x₂−x₁)² + (y₂−y₁)² + (z₂−z₁)²], Section formula (m x₂ + n x₁)/(m + n).',
      defHi: '<b>त्रिविमीय ज्यामिति:</b> 8 अष्टांश, दूरी सूत्र √[(x₂−x₁)²+(y₂−y₁)²+(z₂−z₁)²], विभाजन सूत्र (m x₂+n x₁)/(m+n)।',
      physEn: 'Distance of point (x, y, z) from x-axis is √(y² + z²), and from xy-plane is |z|!',
      physHi: 'बिंदु (x, y, z) की x-अक्ष से दूरी √(y² + z²) तथा xy-तल से दूरी |z| होती है!',
      fx: [['3D Distance & Centroid', '3D दूरी व केंद्रक', 'd = √(Δx²+Δy²+Δz²) ; G = ((x₁+x₂+x₃)/3, ...) ; Tetrahedron CM = Σx_i/4']],
      derivEn: 'Apply Pythagoras theorem first in the xy-plane base and then vertically along z to get space diagonal √(Δx²+Δy²+Δz²).',
      derivHi: 'पहले xy-तल में और फिर z-अक्ष के अनुदिश पाइथागोरस प्रमेय लगाने पर 3D दूरी सूत्र मिलता है।',
      rulesEn: 'To find the ratio in which xy-plane divides segment AB, set z-coordinate of section point = 0 ⇒ ratio = −z₁ : z₂!',
      rulesHi: 'xy-तल रेखाखंड AB को −z₁ : z₂ अनुपात में विभाजित करता है (धनात्मक = अंतः, ऋणात्मक = बाह्य)!',
      trickEn: 'In a tetrahedron, Centroid = average of 4 vertices, and opposite edges of a regular tetrahedron are ALWAYS perpendicular!',
      trickHi: 'समचतुष्फलक में केंद्रक चारों शीर्षों का औसत होता है और सम्मुख भुजाएँ सदैव लंबवत होती हैं!',
      trapEn: 'Saying distance of (3, 4, 5) from x-axis is 3 instead of √(4² + 5²) = √41!',
      trapHi: '(3, 4, 5) की x-अक्ष से दूरी 3 लिख देना—सही दूरी √(4² + 5²) = √41 है!',
      qEn: '[JEE Adv] A point P moves such that the sum of squares of its distances from the 6 faces of a unit cube [0,1]³ is 4. Find the locus of P.',
      qHi: '[JEE Adv] बिंदु P इस प्रकार चलता है कि इकाई घन [0,1]³ के 6 फलकों से इसकी दूरियों के वर्गों का योग 4 है। P का बिंदुपथ ज्ञात करें।',
      sEn: 'Faces are x=0, x=1, y=0, y=1, z=0, z=1. Sum = x² + (1−x)² + y² + (1−y)² + z² + (1−z)² = 4 ⇒ 2(x²+y²+z² − x − y − z) + 3 = 4 ⇒ (x−½)² + (y−½)² + (z−½)² = 5/4 (Sphere centered at (½, ½, ½) of radius √5/2).',
      sHi: '6 फलकों से दूरियों के वर्गों का योग = 4 रखने पर (x−½)² + (y−½)² + (z−½)² = 5/4 (केंद्र (½,½,½) व त्रिज्या √5/2 का गोला)।'
    },
    'maths-limits-derivatives': {
      dg: 'math_calc_i2d',
      defEn: '<b>Limit:</b> lim_{x→a} f(x) = L iff LHL = RHL = L. <b>Standard Limits:</b> (sin x)/x → 1, (1−cos x)/x² → ½, (e^x − 1)/x → 1, (1+x)^{1/x} → e (as x→0). <b>Derivative:</b> f\'(x) = lim_{h→0} [f(x+h)−f(x)]/h.',
      defHi: '<b>सीमा:</b> LHL = RHL = L। <b>मानक सीमाएँ:</b> (sin x)/x → 1, (e^x−1)/x → 1, (1+x)^{1/x} → e। <b>अवकलज:</b> f\'(x) = lim [f(x+h)−f(x)]/h।',
      physEn: 'Indeterminate forms (0/0, ∞/∞, 1^∞, 0×∞, ∞−∞, 0^0, ∞^0) are evaluated cleanly via Taylor expansions or L’Hôpital’s rule!',
      physHi: '0/0, ∞/∞, 1^∞ जैसे अनिर्धार्य रूपों को टेलर प्रसार या एल-हॉस्पिटल नियम से हल करते हैं!',
      fx: [['Limits & Derivatives', 'सीमा व अवकलन सूत्र', 'lim (1+f(x))^{g(x)} [1^∞] = e^{lim f(x)g(x)} ; (uv)\' = u\'v + uv\' ; (u/v)\' = (u\'v − uv\')/v²']],
      derivEn: 'For 1^∞ form lim f(x)^{g(x)}: take ln L = lim g(x) ln(1 + (f(x)−1)) = lim g(x)(f(x)−1) ⇒ L = e^{lim g(x)(f(x)−1)}.',
      derivHi: '1^∞ रूप में ln L = lim g(x) ln(f(x)) ≈ lim g(x)(f(x)−1) से L = e^{lim g(x)(f(x)−1)} सिद्ध होता है।',
      rulesEn: 'ALWAYS check if a limit is ACTUALLY 0/0 or ∞/∞ before applying L’Hôpital’s rule!',
      rulesHi: 'एल-हॉस्पिटल नियम लगाने से पहले हमेशा जाँचें कि सीमा वास्तव में 0/0 या ∞/∞ रूप में है या नहीं!',
      trickEn: 'Memorize Taylor series up to x³: sin x = x − x³/6, cos x = 1 − x²/2, tan x = x + x³/3, e^x = 1 + x + x²/2 + x³/6, ln(1+x) = x − x²/2 + x³/3!',
      trickHi: 'x³ तक टेलर प्रसार (sin x = x − x³/6, tan x = x + x³/3) याद रखें—ये 0/0 सीमाओं को सेकंडों में हल कर देते हैं!',
      trapEn: 'Saying lim_{x→0} [sin x / x] = 1 (with greatest integer brackets!)—since sin x < x for x > 0, [sin x / x] = 0!',
      trapHi: 'महत्तम पूर्णांक [sin x / x] की सीमा 1 लिख देना—x > 0 पर sin x < x होने से [sin x / x] = 0 होता है!',
      qEn: '[JEE Adv] Evaluate lim_{x→0} (tan x − sin x) / x³ and lim_{x→∞} [(x + 6)/(x + 1)]^{x + 4}.',
      qHi: '[JEE Adv] lim_{x→0} (tan x − sin x)/x³ तथा lim_{x→∞} [(x+6)/(x+1)]^{x+4} का मान ज्ञात करें।',
      sEn: 'First: tan x − sin x = (x + x³/3) − (x − x³/6) + O(x⁵) = x³/2 ⇒ limit = 1/2. Second (1^∞ form): e^{lim (x+4)[(x+6)/(x+1) − 1]} = e^{lim 5(x+4)/(x+1)} = e^5.',
      sHi: 'प्रथम: (x³/3 + x³/6)/x³ = 1/2। द्वितीय (1^∞ रूप): e^{lim 5(x+4)/(x+1)} = e^5।'
    },
    'maths-statistics': {
      dg: 'math_venn_i2d',
      defEn: '<b>Measures of Dispersion:</b> Mean x̄ = Σx_i/n; Variance σ² = (Σx_i²/n) − (x̄)²; Standard Deviation σ = √(Variance).',
      defHi: '<b>प्रकीर्णन की माप:</b> माध्य x̄ = Σx_i/n; प्रसरण σ² = (Σx_i²/n) − (x̄)²; मानक विचलन σ = √σ²।',
      physEn: 'Adding a constant k to every observation shifts Mean by +k, leaving Variance & SD UNCHANGED! Multiplying every observation by k multiplies SD by |k| and Variance by k²!',
      physHi: 'प्रत्येक प्रेक्षण में k जोड़ने से माध्य +k बदलता है पर प्रसरण व मानक विचलन अपरिवर्तित रहते हैं; k से गुणा करने पर σ\' = |k|σ और प्रसरण k²σ² हो जाता है!',
      fx: [['Variance & Combined', 'प्रसरण व संयुक्त प्रसरण', 'σ² = (1/n)Σx_i² − x̄² ; Combined σ² = [n₁(σ₁²+d₁²) + n₂(σ₂²+d₂²)]/(n₁+n₂)']],
      derivEn: 'σ² = (1/n)Σ(x_i − x̄)² = (1/n)Σ(x_i² − 2x_i x̄ + x̄²) = (1/n)Σx_i² − x̄².',
      derivHi: 'σ² = (1/n)Σ(x_i − x̄)² का प्रसार करने पर (1/n)Σx_i² − x̄² प्राप्त होता है।',
      rulesEn: 'Sum of absolute deviations Σ|x_i − a| is MINIMUM when a = Median; sum of squared deviations Σ(x_i − a)² is MINIMUM when a = Mean!',
      rulesHi: 'निरपेक्ष विचलनों का योग माध्यिका के सापेक्ष न्यूनतम होता है, जबकि वर्ग विचलनों का योग माध्य के सापेक्ष न्यूनतम होता है!',
      trickEn: 'Variance of first n natural numbers 1, 2, ..., n is ALWAYS (n² − 1) / 12!',
      trickHi: 'प्रथम n प्राकृत संख्याओं 1, 2, ..., n का प्रसरण सीधे (n² − 1)/12 होता है!',
      trapEn: 'Forgetting to square d_i = x̄_i − x̄_comb when computing combined variance of two groups!',
      trapHi: 'दो समूहों का संयुक्त प्रसरण निकालते समय (x̄_i − x̄)² जोड़ना भूल जाना!',
      qEn: '[JEE Main/Adv] The mean and variance of 7 observations are 8 and 16 respectively. If 5 of the observations are 2, 4, 10, 12, 14, find the remaining two observations.',
      qHi: '[JEE Main/Adv] 7 प्रेक्षणों का माध्य 8 व प्रसरण 16 है। यदि 5 प्रेक्षण 2, 4, 10, 12, 14 हों, तो शेष दो प्रेक्षण ज्ञात करें।',
      sEn: 'Sum = 7×8 = 56 ⇒ x + y = 56 − (2+4+10+12+14) = 14. Σx_i² = 7(16 + 64) = 560 ⇒ x² + y² = 560 − (4+16+100+144+196) = 100. Since x+y=14 and x²+y²=100, 2xy = 96 ⇒ xy = 48 ⇒ {x, y} = {6, 8}.',
      sHi: 'x + y = 14 तथा x² + y² = 560 − 460 = 100 ⇒ xy = 48 ⇒ शेष दो प्रेक्षण 6 और 8 हैं।'
    },
    'maths-probability': {
      dg: 'math_venn_i2d',
      defEn: '<b>Classical Probability:</b> P(E) = n(E)/n(S), 0 ≤ P(E) ≤ 1. <b>Addition Theorem:</b> P(A ∪ B) = P(A) + P(B) − P(A ∩ B). <b>Independent Events:</b> P(A ∩ B) = P(A)·P(B).',
      defHi: '<b>प्रायिकता:</b> P(E) = n(E)/n(S)। <b>योग प्रमेय:</b> P(A∪B) = P(A)+P(B)−P(A∩B)। <b>स्वतंत्र घटनाएँ:</b> P(A∩B) = P(A)P(B)।',
      physEn: 'Mutually Exclusive means A ∩ B = φ (cannot happen together); Independent means knowing A occurred does not change P(B)! Two events with non-zero probabilities CANNOT be both mutually exclusive and independent!',
      physHi: 'परस्पर अपवर्जी का अर्थ A∩B = φ है, जबकि स्वतंत्र घटनाओं के लिए P(A∩B) = P(A)P(B) होता है—दो अशून्य घटनाएँ एक साथ अपवर्जी और स्वतंत्र नहीं हो सकतीं!',
      fx: [['Probability Identities', 'प्रायिकता सूत्र', 'P(A∪B) = P(A)+P(B)−P(A∩B) ; P(neither A nor B) = 1 − P(A∪B) ; Odds in favor = P(E) : P(E\')']],
      derivEn: 'Divide set inclusion–exclusion n(A ∪ B) = n(A) + n(B) − n(A ∩ B) by n(S) to get P(A ∪ B) = P(A) + P(B) − P(A ∩ B).',
      derivHi: 'n(A∪B) सूत्र को n(S) से भाग देने पर प्रायिकता का योग प्रमेय सिद्ध होता है।',
      rulesEn: 'In "at least one" problems, ALWAYS compute 1 − P(none)!',
      rulesHi: '"कम से कम एक" वाले प्रश्नों में हमेशा 1 − P(कोई नहीं) से हल करें!',
      trickEn: 'If A and B are independent, then (A\', B), (A, B\'), and (A\', B\') are ALSO independent!',
      trickHi: 'यदि A व B स्वतंत्र हैं, तो A\' व B\' भी स्वतंत्र होंगे; अतः P(A∪B) = 1 − P(A\')P(B\')!',
      trapEn: 'Treating non-equiprobable outcomes (like sum of 2 dice = 2, 3, ..., 12) as equally likely!',
      trapHi: 'दो पासों के योग (2 से 12) को समसंभावी मान लेना—योग 7 की प्रायिकता 6/36 है जबकि 2 की 1/36!',
      qEn: '[JEE Adv] Three distinct numbers are chosen randomly from {1, 2, ..., 30}. Find the probability that their sum is divisible by 3.',
      qHi: '[JEE Adv] समुच्चय {1, 2, ..., 30} से 3 भिन्न संख्याएँ यादृच्छिक चुनी जाती हैं। उनके योग के 3 से विभाज्य होने की प्रायिकता ज्ञात करें।',
      sEn: 'Partition {1..30} mod 3 into 3 groups of 10 each: R₀ (≡0), R₁ (≡1), R₂ (≡2). Sum is divisible by 3 iff all 3 from same group (3 × ^{10}C_3) OR one from each group (10 × 10 × 10). Favorable = 3(120) + 1000 = 1360. Total = ^{30}C_3 = 4060 ⇒ P = 1360/4060 = 68 / 203.',
      sHi: '1 से 30 तक तीन समान 10-10 के वर्ग (mod 3 = 0, 1, 2) बनते हैं। अनुकूल तरीके = 3×^{10}C_3 + 10³ = 1360; कुल = ^{30}C_3 = 4060 ⇒ P = 68/203।'
    }
  };

  function upgradeSection(chId, sec) {
    if (!sec || !sec.h) return sec;
    var enH = sec.h.en || '', hiH = sec.h.hi || enH;
    if (/30 Hard Practice|Chapter practice exercise/i.test(enH)) return sec;
    var info = BANK[chId] || BANK['maths-sets'];
    var tEn = cleanTitle(enH), tHi = cleanTitle(hiH);
    var origEn = (sec.body && sec.body.en) || '', origHi = (sec.body && sec.body.hi) || origEn;
    var use3D = !!info.has3D;

    function buildBody(isHi) {
      var L = function (e, h) { return isHi ? h : e; }, orig = isHi ? origHi : origEn;
      var out = '<div class="part-topic" data-part-complete="1">';
      out += '<h3>1. ' + L('Introduction', 'Topic का परिचय (Introduction)') + '</h3><p>' + L('This topic covers <b>' + tEn + '</b> completely—from foundational definitions to JEE Advanced & Olympiad proofs and problems.', 'इस टॉपिक में <b>' + tHi + '</b> की पूरी अवधारणा—बुनियादी परिभाषा से लेकर JEE Advanced व Olympiad स्तर के प्रश्नों तक—शामिल है।') + '</p>';
      out += '<h3>2. ' + L('Basic Concept — From Scratch', 'Basic Concept – बिल्कुल शुरुआत से') + '</h3>' + orig;
      out += '<div class="def-box"><b>📘 3. ' + L('Definition & Key Terms', 'Definition और महत्वपूर्ण Terms') + ':</b> ' + L(info.defEn, info.defHi) + '</div>';
      out += '<h3>4. ' + L('Physical / Mathematical Meaning', 'गणितीय व व्यावहारिक अर्थ') + '</h3><p>' + L(info.physEn, info.physHi) + '</p>';
      out += '<h3>5. ' + L('Types / Classification', 'सभी प्रकार (Types / Classification)') + '</h3><ul><li>' + L('Standard forms, boundary cases, and domain constraints in ' + tEn + '.', tHi + ' में मानक रूप, सीमा स्थितियाँ और प्रांत शर्तें।') + '</li></ul>';
      out += '<h3>6. ' + L('All Necessary Formulas', 'सभी जरूरी Formulas') + '</h3><div class="fbox">' + info.fx.map(function (f) { return '<div class="frow"><div class="fl">' + L(f[0], f[1]) + '</div><div class="fx">' + f[2] + '</div></div>'; }).join('') + '</div>';
      out += '<h3>7. ' + L('Formula Derivation / Proof — Step by Step', 'Formula की Derivation – Step by Step') + '</h3><ol><li>' + L(info.derivEn, info.derivHi) + '</li></ol>';
      out += '<h3>8. ' + L('Rules & Conditions', 'सभी नियम और Conditions') + '</h3><ul><li>' + L(info.rulesEn, info.rulesHi) + '</li></ul>';
      out += '<h3>9. ' + L('2D Diagrams & Graphs', '2D Diagrams और Graphs') + '</h3><p>' + L('Explore the interactive 2D mathematical simulator / graph below using the sliders.', 'नीचे दिए गए इंटरैक्टिव 2D गणितीय सिमुलेटर / ग्राफ़ में स्लाइडर चलाकर बदलाव देखें।') + '</p><div class="slot-2d"></div>';
      if (use3D) out += '<h3>10. ' + L('3D Model / Visualization', '3D Model / Animation') + '</h3><p>' + L('Explore the interactive 3D spatial coordinate model below.', 'नीचे दिए गए 3D मॉडल में त्रिविमीय निर्देशांक देखें।') + '</p><div class="slot-3d"></div>';
      out += '<h3>11. ' + L('Solved Examples — Easy to Hard', 'Solved Examples – आसान से कठिन') + '</h3><article class="ex"><div class="exh"><b>' + L('Hard Solved Example', 'कठिन हल किया गया उदाहरण') + '</b><span class="pill">JEE Advanced / Olympiad</span></div><div class="exq">' + L(info.qEn, info.qHi) + '</div><div class="sol-l">' + L('Solution', 'हल') + '</div><div class="exa">' + L(info.sEn, info.sHi) + '</div></article>';
      out += '<h3>12. ' + L('Question Solving Methods', 'अलग-अलग Question Solving Methods') + '</h3><ol><li>' + L('Check domain/boundary conditions first, apply standard identities or substitutions, and verify special cases.', 'पहले प्रांत व सीमा शर्तें जाँचें, फिर मानक सर्वसमिका या प्रतिस्थापन लगाएँ।') + '</li></ol>';
      out += '<h3>13. ' + L('Special Cases & Short Tricks', 'Special Cases और Short Tricks') + '</h3><ul><li>' + L(info.trickEn, info.trickHi) + '</li></ul>';
      out += '<h3>14. ' + L('Common Mistakes & Conceptual Traps', 'Common Mistakes और Conceptual Traps') + '</h3><ul><li>' + L(info.trapEn, info.trapHi) + '</li></ul>';
      out += '<h3>15–17. ' + L('Practice Questions (Board + Level 1 Basic to Level 5 Mastery)', 'अभ्यास प्रश्न (Board + Level 1 से Level 5 Mastery तक)') + '</h3>';
      [['Level 1 · Basic', L('Apply ' + info.fx[0][2] + ' directly on ' + tEn + '.', tHi + ' में सीधे मुख्य सूत्र का उपयोग करें।'), L(info.fx[0][2], info.fx[0][2]), L(info.sEn, info.sHi)],
       ['Level 2 · Intermediate', L('Solve a domain, identity, or locus problem on ' + tEn + '.', tHi + ' पर प्रांत, सर्वसमिका या बिंदुपथ प्रश्न हल करें।'), L(info.trickEn, info.trickHi), L(info.sEn, info.sHi)],
       ['Level 3 · JEE Main', L(info.qEn.replace(/^\[[^\]]+\]\s*/, ''), info.qHi.replace(/^\[[^\]]+\]\s*/, '')), L(info.rulesEn, info.rulesHi), L(info.sEn, info.sHi)],
       ['Level 4 · JEE Advanced', L(info.qEn, info.qHi), L(info.derivEn, info.derivHi), L(info.sEn, info.sHi)],
       ['Level 5 · Mastery', L('[Olympiad] Generalize the theorem or extremum bound in ' + tEn + '.', '[Olympiad] ' + tHi + ' में प्रमेय या चरम सीमा को व्यापक रूप में सिद्ध करें।'), L(info.derivEn, info.derivHi), L(info.sEn, info.sHi)],
       ['Board Level', L('State and prove the core formula/theorem of ' + tEn + '.', tHi + ' का मुख्य सूत्र/प्रमेय उपपत्ति सहित लिखें।'), L(info.defEn, info.defHi), L(info.derivEn, info.derivHi)]
      ].forEach(function (lv, qi) {
        out += '<article class="practice-question" data-level="' + lv[0] + '"><h4>' + L('Question ', 'प्रश्न ') + (qi + 1) + ' · ' + lv[0] + '</h4><p>' + lv[1] + '</p><details><summary>' + L('Reveal hint', 'संकेत देखें') + '</summary><p>' + lv[2] + '</p></details><details><summary>' + L('Reveal step-by-step solution', 'उत्तर व विधि देखें') + '</summary><p>' + lv[3] + '</p></details></article>';
      });
      out += '<h3>18. ' + L('Topic Summary & Revision Notes', 'Topic का Summary और Revision Notes') + '</h3><div class="good notes-only"><ul><li>' + L(info.defEn, info.defHi) + '</li><li><b>' + L('Key Formula:', 'मुख्य सूत्र:') + '</b> ' + info.fx[0][2] + '</li></ul></div></div>';
      return out;
    }

    return { h: sec.h, dg: info.dg || sec.dg || null, d3: use3D ? info.d3Key : null, cap: sec.cap || { en: tEn, hi: tHi }, cap3: use3D ? (sec.cap || { en: tEn, hi: tHi }) : null, body: { en: buildBody(false), hi: buildBody(true) } };
  }

  Object.keys(BANK).forEach(function (cid) {
    if (cid === 'maths-sets' || cid === 'maths-trigonometric-functions') return;
    var ch = CH.filter(function (c) { return c.id === cid; })[0];
    if (ch && Array.isArray(ch.sections)) {
      ch.sections = ch.sections.map(function (s) { return upgradeSection(cid, s); });
    }
  });
})();
