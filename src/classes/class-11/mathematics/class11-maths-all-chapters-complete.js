// Class 11 Mathematics Complete Upgrade (All 14 Chapters, All Original Topics Preserved)
// Upgrades every topic with 18-point structure (EN & HI), single-line formulas, hard JEE Advanced / Olympiad
// examples & 5-level practice questions, interactive 2D simulators, and selective 3D models.
(function () {
  'use strict';
  var CH = window.VENU_CHAPTERS_DATA || [];
  var DG = window.VENU_DG || {};

  DG['math11_trig_i2d'] = '<div class="i2d" data-i2d="trig_circle_2d"></div>';
  DG['math11_comp_i2d'] = '<div class="i2d" data-i2d="complex_argand_2d"></div>';
  DG['math11_conic_i2d'] = '<div class="i2d" data-i2d="conic_2d"></div>';
  DG['math11_calc_i2d'] = '<div class="i2d" data-i2d="limit_deriv_2d"></div>';

  function cleanTitle(str) {
    return String(str || '').replace(/^\d+(?:\.\d+)*\.?\s*/, '').replace(/\s*—\s*अवधारणा$/, '').trim();
  }

  var CHAPTER_BANK = {
    'maths-sets': {
      defEn: '<b>Set:</b> Well-defined collection of distinct objects. <b>Cardinality:</b> n(A ∪ B) = n(A) + n(B) − n(A ∩ B); Power Set |P(A)| = 2ⁿ; De Morgan’s Laws: (A ∪ B)\' = A\' ∩ B\', (A ∩ B)\' = A\' ∪ B\'.',
      defHi: '<b>समुच्चय:</b> सुपरिभाषित एवं भिन्न अवयवों का संग्रह। <b>गणन संख्या:</b> n(A∪B) = n(A)+n(B)−n(A∩B); घात समुच्चय |P(A)| = 2ⁿ; डी-मॉर्गन नियम: (A∪B)\' = A\'∩B\'।',
      physEn: 'Venn diagrams convert abstract set algebra into visual region counting—every inclusion–exclusion identity is just counting non-overlapping regions once!',
      physHi: 'वेन आरेख समुच्चय बीजगणित को दृश्य क्षेत्र-गणना में बदल देते हैं—समावेशन–अपवर्जन का हर सूत्र अनतिव्यापी क्षेत्रों की गिनती मात्र है!',
      fx: [['Set Identities', 'समुच्चय सूत्र', 'n(A∪B∪C) = Σn(A) − Σn(A∩B) + n(A∩B∩C) ; |P(A)| = 2ⁿ ; A − B = A ∩ B\'']],
      derivEn: 'Counting elements in A ∪ B adds A ∩ B twice (once in A, once in B), so subtracting n(A ∩ B) once gives n(A ∪ B) = n(A) + n(B) − n(A ∩ B).',
      derivHi: 'A व B के अवयव जोड़ने पर A∩B दो बार जुड़ जाता है, अतः एक बार घटाने पर n(A∪B) = n(A)+n(B)−n(A∩B) मिलता है।',
      rulesEn: 'Empty set φ is a subset of EVERY set (φ ⊆ A), and a proper subset of every non-empty set.',
      rulesHi: 'रिक्त समुच्चय φ प्रत्येक समुच्चय का उपसमुच्चय (φ ⊆ A) होता है।',
      trickEn: 'Number of elements in EXACTLY TWO of three sets A, B, C = n(A∩B) + n(B∩C) + n(C∩A) − 3 n(A∩B∩C)!',
      trickHi: 'तीन समुच्चयों में से ठीक दो में आने वाले अवयवों की संख्या = n(A∩B) + n(B∩C) + n(C∩A) − 3n(A∩B∩C)!',
      trapEn: 'Confusing ∈ (element of) with ⊆ (subset of)—if A = {1, {2}}, then {2} ∈ A is TRUE while {2} ⊆ A is FALSE ({{2}} ⊆ A is TRUE)!',
      trapHi: '∈ (अवयव) व ⊆ (उपसमुच्चय) में भ्रम—यदि A = {1, {2}}, तो {2} ∈ A सत्य है जबकि {2} ⊆ A असत्य!',
      qEn: '[JEE Adv] Two finite sets have m and n elements. The total number of subsets of the first set is 56 more than the total number of subsets of the second set. Find m and n.',
      qHi: '[JEE Adv] दो परिमित समुच्चयों में m व n अवयव हैं। पहले समुच्चय के कुल उपसमुच्चयों की संख्या दूसरे से 56 अधिक है। m व n ज्ञात करें।',
      sEn: '2ᵐ − 2ⁿ = 56 ⇒ 2ⁿ(2^{m−n} − 1) = 8 × 7 = 2³(2³ − 1) ⇒ n = 3, m − n = 3 ⇒ m = 6, n = 3.',
      sHi: '2ᵐ − 2ⁿ = 56 ⇒ 2ⁿ(2^{m−n} − 1) = 2³(2³ − 1) ⇒ n = 3, m = 6।'
    },
    'maths-relations-functions': {
      defEn: '<b>Relation:</b> Subset of Cartesian product A × B (total relations = 2^{mn}). <b>Function:</b> Relation where EVERY x ∈ A has a UNIQUE y ∈ B. Domain, Co-domain, Range (Range ⊆ Co-domain).',
      defHi: '<b>संबंध:</b> कार्तीय गुणन A × B का उपसमुच्चय (कुल संबंध 2^{mn})। <b>फलन:</b> ऐसा संबंध जिसमें प्रत्येक x ∈ A का ठीक एक अद्वितीय प्रतिबिंब y ∈ B हो।',
      physEn: 'Vertical Line Test: a graph represents a function iff no vertical line cuts it more than once; Horizontal Line Test checks one-one (injective)!',
      physHi: 'ऊर्ध्वाधर रेखा परीक्षण से फलन की पहचान होती है, और क्षैतिज रेखा परीक्षण से एकैकी (one-one) फलन की!',
      fx: [['Relations & Functions', 'संबंध व फलन सूत्र', 'n(A×B) = mn ; Total relations = 2^{mn} ; Total functions A→B = n(B)^{n(A)} ; |x| ≥ 0, [x] ≤ x < [x]+1']],
      derivEn: 'Each of the m elements in A has n independent choices in B for a function, yielding n × n × ... × n = nᵐ total functions.',
      derivHi: 'प्रांत के प्रत्येक m अवयव के पास सहप्रांत में n विकल्प होने से कुल फलन = nᵐ होते हैं।',
      rulesEn: 'For domain of √f(x): f(x) ≥ 0; for 1/f(x): f(x) ≠ 0; for log_g(x) f(x): f(x) > 0, g(x) > 0, g(x) ≠ 1!',
      rulesHi: 'प्रांत निकालते समय हर ≠ 0, करणी के भीतर ≥ 0 और लघुगणक का आधार > 0, ≠ 1 सुनिश्चित करें!',
      trickEn: 'Signum & Greatest Integer shortcut: [x] + [−x] = 0 if x ∈ ℤ, and −1 if x ∉ ℤ! Also {x} + {−x} = 1 for x ∉ ℤ.',
      trickHi: '[x] + [−x] का मान पूर्णांक पर 0 और अपूर्णांक पर −1 होता है!',
      trapEn: 'Cancelling common factors like (x−2)/(x−2) BEFORE finding the domain—x = 2 must still be excluded from the domain!',
      trapHi: 'प्रांत निकालने से पहले अंश व हर से (x−2) काट देना—x = 2 प्रांत से बाहर ही रहेगा!',
      qEn: '[JEE Adv] Find the domain and range of f(x) = 1 / √(|x| − x) and g(x) = √(sin x − cos x) for x ∈ [0, 2π].',
      qHi: '[JEE Adv] f(x) = 1 / √(|x| − x) का प्रांत व परिसर ज्ञात करें।',
      sEn: '|x| − x > 0 ⇒ |x| > x ⇒ x < 0! Thus Domain = (−∞, 0). For x < 0, |x| − x = −2x ∈ (0, ∞) ⇒ f(x) = 1/√(−2x) ∈ (0, ∞), so Range = (0, ∞).',
      sHi: '|x| − x > 0 केवल x < 0 पर होता है, अतः प्रांत = (−∞, 0) और परिसर = (0, ∞)।'
    },
    'maths-trigonometric-functions': {
      dgOverride: 'math11_trig_i2d',
      defEn: '<b>Radian & Trig Identities:</b> π rad = 180° (θ = l/r). sin²θ + cos²θ = 1; sin(A±B) = sin A cos B ± cos A sin B; cos 2θ = cos²θ − sin²θ = 2cos²θ − 1 = 1 − 2sin²θ.',
      defHi: '<b>त्रिकोणमितीय सर्वसमिकाएँ:</b> π rad = 180° (θ = l/r)। sin²θ + cos²θ = 1; sin(A±B) = sin A cos B ± cos A sin B; cos 2θ = 2cos²θ − 1।',
      physEn: 'ASTC Quadrant Rule + Transformation formulas (2 sin A cos B = sin(A+B) + sin(A−B)) turn messy products into telescoping sums!',
      physHi: 'ASTC चतुर्थांश नियम और रूपांतरण सूत्र गुणनफल को सरल योग–अंतर (टेलीस्कोपिक श्रेणी) में बदल देते हैं!',
      fx: [['Trig Identities & Equations', 'त्रिकोणमिति सूत्र', 'a cos θ + b sin θ ∈ [−√(a²+b²), +√(a²+b²)] ; sin θ = sin α ⇒ θ = nπ + (−1)ⁿα ; cos θ = cos α ⇒ θ = 2nπ ± α']],
      derivEn: 'Write a cos θ + b sin θ = R cos(θ − φ) with R = √(a² + b²), proving extreme values ±√(a² + b²).',
      derivHi: 'a cos θ + b sin θ = √(a²+b²) cos(θ − φ) लिखने से अधिकतम व न्यूनतम मान ±√(a²+b²) सिद्ध होते हैं।',
      rulesEn: 'Never square a trigonometric equation without checking for extraneous roots at the end!',
      rulesHi: 'त्रिकोणमितीय समीकरण का वर्ग करने पर अंतिम उत्तरों को मूल समीकरण में रखकर अतिरिक्त मूल अवश्य जाँचें!',
      trickEn: 'Telescoping product: cos θ · cos 2θ · cos 4θ ··· cos(2^{n−1} θ) = sin(2ⁿ θ) / (2ⁿ sin θ)!',
      trickHi: 'गुणनफल ट्रिक: cos θ · cos 2θ · cos 4θ ··· cos(2^{n−1}θ) = sin(2ⁿθ) / (2ⁿ sin θ)!',
      trapEn: 'Cancelling sin θ from both sides (losing solutions where sin θ = 0)! Always factor instead of dividing by a variable trig term.',
      trapHi: 'समीकरण के दोनों पक्षों से sin θ काट देना—इससे sin θ = 0 वाले हल छूट जाते हैं!',
      qEn: '[JEE Adv] Find the exact value of cos(π/7) · cos(2π/7) · cos(4π/7) and sin²(π/18) + sin²(2π/9) + sin²(7π/18) + sin²(4π/9).',
      qHi: '[JEE Adv] cos(π/7) · cos(2π/7) · cos(4π/7) का सटीक मान ज्ञात करें।',
      sEn: 'Using product formula with θ = π/7, n = 3: sin(8π/7) / (8 sin(π/7)) = −sin(π/7) / (8 sin(π/7)) = −1/8! For the sum, pair complementary angles: π/18 + 4π/9 = π/2 and 2π/9 + 7π/18 = π/2 ⇒ 1 + 1 = 2.',
      sHi: 'सूत्र sin(2ⁿθ)/(2ⁿ sin θ) में n=3, θ=π/7 रखने पर sin(8π/7)/(8 sin(π/7)) = −1/8!'
    },
    'maths-complex-numbers': {
      dgOverride: 'math11_comp_i2d',
      defEn: '<b>Complex Number:</b> z = x + iy (i = √−1, i⁴ = 1). <b>Modulus & Conjugate:</b> |z| = √(x² + y²), z·z̄ = |z|². <b>Polar / Euler:</b> z = r(cos θ + i sin θ) = r e^{iθ}. <b>Triangle Inequality:</b> ||z₁| − |z₂|| ≤ |z₁ + z₂| ≤ |z₁| + |z₂|.',
      defHi: '<b>सम्मिश्र संख्या:</b> z = x + iy (i² = −1)। <b>मापांक व संयुग्मी:</b> |z| = √(x²+y²), z·z̄ = |z|²। <b>ध्रुवीय रूप:</b> z = r(cos θ + i sin θ) = r e^{iθ}।',
      physEn: 'Multiplying a complex number z by e^{iα} simply ROTATES its vector on the Argand plane counterclockwise by angle α without changing its length!',
      physHi: 'किसी सम्मिश्र संख्या z को e^{iα} से गुणा करने पर आर्गंड तल में उसका सदिश बिना लंबाई बदले α कोण वामावर्त घूम जाता है!',
      fx: [['Complex Algebra & Geometry', 'सम्मिश्र संख्या सूत्र', 'z·z̄ = |z|² ; |z₁z₂| = |z₁||z₂| ; arg(z₁z₂) = arg z₁ + arg z₂ ; Cube roots: 1 + ω + ω² = 0, ω³ = 1']],
      derivEn: 'z = x + iy ⇒ z̄ = x − iy ⇒ z·z̄ = x² − i²y² = x² + y² = |z|². Sum of consecutive 4 powers iⁿ + i^{n+1} + i^{n+2} + i^{n+3} = 0.',
      derivHi: 'z·z̄ = (x+iy)(x−iy) = x² + y² = |z|²; i की 4 क्रमागत घातों का योग शून्य होता है।',
      rulesEn: 'Principal Argument θ ∈ (−π, π]: check quadrant of (x, y) before writing tan⁻¹(y/x)! Inequalities like z₁ > z₂ are MEANINGLESS for non-real complex numbers.',
      rulesHi: 'मुख्य कोणांक (−π, π] के लिए पहले चतुर्थांश जाँचें। काल्पनिक संख्याओं में बड़ा–छोटा (<, >) परिभाषित नहीं होता!',
      trickEn: 'Geometry on Argand plane: |z − z₀| = r is a Circle; |z − z₁| = |z − z₂| is Perpendicular Bisector; |z − z₁| + |z − z₂| = 2a is Ellipse!',
      trickHi: 'आर्गंड तल: |z − z₀| = r वृत्त है, |z − z₁| = |z − z₂| लंब समद्विभाजक है, और |z − z₁| + |z − z₂| = 2a दीर्घवृत्त है!',
      trapEn: 'Writing √(−4)·√(−9) = √36 = +6! √a·√b = √(ab) fails when BOTH a, b < 0; correct value is (2i)(3i) = −6!',
      trapHi: '√(−4)·√(−9) = +6 लिख देना—जब दोनों ऋणात्मक हों तो √a·√b = −√(ab) = −6 होता है!',
      qEn: '[JEE Adv] If |z − 4/z| = 2, find the maximum and minimum values of |z|.',
      qHi: '[JEE Adv] यदि |z − 4/z| = 2 हो, तो |z| का अधिकतम व न्यूनतम मान ज्ञात करें।',
      sEn: 'By triangle inequality: ||z| − 4/|z|| ≤ |z − 4/z| = 2 ⇒ r − 4/r ≤ 2 and 4/r − r ≤ 2 (where r = |z|). Solving r² − 2r − 4 ≤ 0 gives r ≤ 1 + √5; solving r² + 2r − 4 ≥ 0 gives r ≥ √5 − 1. Thus |z|_max = √5 + 1, |z|_min = √5 − 1.',
      sHi: 'त्रिभुज असमिका से ||z| − 4/|z|| ≤ 2 ⇒ r² − 2r − 4 ≤ 0 से r_max = √5 + 1 व r² + 2r − 4 ≥ 0 से r_min = √5 − 1।'
    },
    'maths-linear-inequalities': {
      defEn: '<b>Linear Inequality:</b> Algebraic relation involving <, >, ≤, ≥. Multiplying or dividing by a NEGATIVE number REVERSES the inequality sign! <b>Wavy Curve Method:</b> Solves rational inequalities P(x)/Q(x) ≷ 0.',
      defHi: '<b>रैखिक असमिका:</b> <, >, ≤, ≥ वाले संबंध। ऋणात्मक संख्या से गुणा/भाग करने पर असमिका का चिह्न पलट जाता है! <b>वेवी कर्व विधि</b> परिमेय असमिकाओं को हल करती है।',
      physEn: 'Wavy Curve Method tracks sign flips across odd-power roots while keeping sign unchanged across even-power roots!',
      physHi: 'वेवी कर्व विधि में विषम घात वाले मूलों पर चिह्न बदलता है और सम घात वाले मूलों पर चिह्न वही रहता है!',
      fx: [['Modulus & Wavy Curve', 'मापांक व असमिका सूत्र', '|x| < a ⇒ −a < x < a ; |x| > a ⇒ x < −a or x > a ; |x − a| ≤ |x − b|']],
      derivEn: 'Sign of (x − r₁)(x − r₂)... changes whenever an odd-multiplicity factor crosses zero from right to left.',
      derivHi: 'प्रत्येक विषम घात वाले गुणनखंड (x − r) को पार करने पर व्यंजक का चिह्न + से − या − से + बदलता है।',
      rulesEn: 'NEVER cross-multiply an inequality by a variable denominator (x − 2) whose sign is unknown! Move everything to LHS and take LCM.',
      rulesHi: 'अज्ञात चिह्न वाले चर हर (जैसे x − 2) से कभी वज्र-गुणन (cross-multiply) न करें—सब कुछ बाईं ओर लाकर LCM लें!',
      trickEn: 'Always exclude denominator roots from the final interval with open brackets "(" or ")" even when ≤ or ≥ is present!',
      trickHi: '≤ या ≥ होने पर भी हर (denominator) के मूलों को हमेशा खुले कोष्ठक ( ) में बाहर रखें!',
      trapEn: 'Dividing by x or cancelling (x − 1) on both sides of an inequality without knowing its sign.',
      trapHi: 'बिना चिह्न जाने दोनों पक्षों को x या (x − 1) से भाग दे देना।',
      qEn: '[JEE Adv] Solve for real x: (x² − 5x + 6) / (x² + x + 1) < 0 and |(x² − 3x − 1)/(x² + x + 1)| < 3.',
      qHi: '[JEE Adv] वास्तविक x के लिए हल करें: (x − 1)²(x − 3) / [(x − 2)(x + 4)] ≤ 0।',
      sEn: 'Critical points: −4 (denom), 1 (even power!), 2 (denom), 3 (num). Sign on (+∞): +. Signs alternate at 3 (−), 2 (+), keep + at 1 (+), flip at −4 (−). Include 1 and 3, exclude −4 and 2 ⇒ x ∈ (−∞, −4) ∪ (2, 3] ∪ {1}!',
      sHi: 'क्रांतिक बिंदु: −4, 1 (सम घात), 2, 3। वेवी कर्व से हल: x ∈ (−∞, −4) ∪ (2, 3] ∪ {1} (1 को शामिल करना न भूलें)।'
    },
    'maths-permutations-combinations': {
      defEn: '<b>Permutation (Order Matters):</b> ⁿP_r = n!/(n−r)!. <b>Combination (Selection):</b> ⁿC_r = n!/[r!(n−r)!]. <b>Beggar’s / Stars & Bars:</b> Non-negative integer solutions of x₁+x₂+...+x_r = n is ^{n+r−1}C_{r−1}.',
      defHi: '<b>क्रमचय (क्रम महत्वपूर्ण):</b> ⁿP_r = n!/(n−r)!। <b>संचय (चयन):</b> ⁿC_r = n!/[r!(n−r)!]। <b>समान वस्तु वितरण:</b> ^{n+r−1}C_{r−1}।',
      physEn: 'Circular permutations of n distinct items = (n − 1)!; for a necklace/garland (clockwise = anticlockwise) = (n − 1)!/2!',
      physHi: 'वृत्तीय मेज पर n व्यक्तियों के बैठने के तरीके (n − 1)!, और माला/हार में (n − 1)!/2 होते हैं!',
      fx: [['P & C Master Formulas', 'क्रमचय–संचय सूत्र', 'ⁿC_r + ⁿC_{r−1} = ^{n+1}C_r ; Derangement D_n = n![1 − 1/1! + 1/2! − ... + (−1)ⁿ/n!] ; Positive sol: ^{n−1}C_{r−1}']],
      derivEn: 'To select r items from n: fix order (ⁿP_r) and divide by r! internal arrangements to get ⁿC_r = ⁿP_r / r!.',
      derivHi: 'n में से r के क्रमचय ⁿP_r को r! आंतरिक क्रमों से भाग देने पर संचय ⁿC_r = ⁿP_r / r! मिलता है।',
      rulesEn: 'For "Gap Method" (no two girls sit together): seat m boys first (m!), then place k girls in (m + 1) gaps in ^{m+1}P_k ways!',
      rulesHi: 'अंतराल विधि: यदि कोई दो वस्तुएँ साथ न हों, तो पहले शेष m वस्तुएँ रखें और (m+1) खाली स्थानों में चुनें!',
      trickEn: 'Memorize Derangement values: D₁ = 0, D₂ = 1, D₃ = 2, D₄ = 9, D₅ = 44!',
      trickHi: 'विस्थापन (Derangement) मान याद रखें: D₁=0, D₂=1, D₃=2, D₄=9, D₅=44!',
      trapEn: 'Overcounting in grouping! Dividing 2n distinct items into 2 equal groups of size n has (2n)! / [(n!)² · 2!] ways (divide by 2! when groups are unlabeled)!',
      trapHi: 'बराबर समूहों में बाँटते समय समूहों के क्रम से भाग देना (2! या 3!) भूल जाना!',
      qEn: '[JEE Adv] Find the number of ways of distributing 5 identical balls into 3 distinct boxes such that no box remains empty, and also find the rank of the word "SMALL" in dictionary order.',
      qHi: '[JEE Adv] 5 समान गेंदों को 3 भिन्न बक्सों में इस प्रकार रखने के तरीके ज्ञात करें कि कोई बक्सा खाली न रहे।',
      sEn: 'Positive integer solutions of x₁ + x₂ + x₃ = 5: ^{5−1}C_{3−1} = ⁴C₂ = 6 ways! (Alternatively, for distinct balls into 3 non-empty distinct boxes: 3⁵ − 3·2⁵ + 3·1⁵ = 150). Rank of SMALL (A,L,L,M,S): A___(4!/2!=12), L___(4!=24), M___(4!/2!=12), SA__(3!/2!=3), SLA_(2!=2), SLL_(2!=2), Counting before SMALL: A___(12) + L___(24) + M___(12) + SA__(3) + SL__(6) + SMAL(1) = 58th!',
      sHi: '5 समान गेंदें, 3 भिन्न अरिक्त बक्से: ^{5−1}C_{3−1} = ⁴C₂ = 6 तरीके!'
    },
    'maths-binomial-theorem': {
      defEn: '<b>Binomial Expansion:</b> (a + b)ⁿ = Σ_{r=0}^n ⁿC_r a^{n−r} bʳ. <b>General Term:</b> T_{r+1} = ⁿC_r a^{n−r} bʳ. <b>Sum of Coefficients:</b> Put all variables = 1 ⇒ 2ⁿ.',
      defHi: '<b>द्विपद प्रमेय:</b> (a + b)ⁿ = Σ ⁿC_r a^{n−r} bʳ। <b>व्यापक पद:</b> T_{r+1} = ⁿC_r a^{n−r} bʳ। <b>गुणांकों का योग:</b> चर = 1 रखें ⇒ 2ⁿ।',
      physEn: 'Middle term is T_{(n/2)+1} when n is even; T_{(n+1)/2} and T_{(n+3)/2} when n is odd.',
      physHi: 'यदि n सम हो तो एक मध्य पद T_{(n/2)+1}, और विषम होने पर दो मध्य पद होते हैं।',
      fx: [['Binomial Identities', 'द्विपद प्रमेय सूत्र', 'T_{r+1} = ⁿC_r a^{n−r} bʳ ; C₀ + C₂ + ... = C₁ + C₃ + ... = 2^{n−1} ; Σ C_r² = ^{2n}C_n']],
      derivEn: 'Multiplying (a + b) n times and picking b from r brackets (in ⁿC_r ways) and a from (n − r) brackets produces ⁿC_r a^{n−r} bʳ.',
      derivHi: '(a+b) के n गुणनखंडों में से r से b चुनने के ⁿC_r तरीके होने से व्यापक पद ⁿC_r a^{n−r} bʳ प्राप्त होता है।',
      rulesEn: 'To find the term independent of x, equate the net exponent of x in T_{r+1} to 0 and check that r is a non-negative integer ≤ n.',
      rulesHi: 'x से स्वतंत्र पद के लिए T_{r+1} में x की कुल घात शून्य रखकर जाँचें कि r एक पूर्ण संख्या ≤ n हो।',
      trickEn: 'Multinomial general term in (x₁ + x₂ + ... + x_k)ⁿ: [n! / (r₁! r₂! ... r_k!)] x₁^{r₁} ... x_k^{r_k} with Σr_i = n!',
      trickHi: 'बहुपद प्रसार में गुणांक सीधे [n! / (r₁! r₂! ... r_k!)] से निकालें!',
      trapEn: 'Calling T_r instead of T_{r+1} the general term ⁿC_r a^{n−r} bʳ!',
      trapHi: 'ⁿC_r a^{n−r} bʳ को rवाँ पद समझ लेना—यह (r+1)वाँ पद T_{r+1} होता है!',
      qEn: '[JEE Adv] Find the coefficient of x⁵ in (1 + 2x − x²)⁶ and the remainder when 7¹⁰³ is divided by 25.',
      qHi: '[JEE Adv] 7¹⁰³ को 25 से भाग देने पर शेषफल ज्ञात करें।',
      sEn: '7¹⁰³ = 7 · (7²)⁵¹ = 7 · (50 − 1)⁵¹ = 7 · [50k − 1] = 350k − 7 = 350k − 25 + 18 ⇒ Remainder = 18!',
      sHi: '7¹⁰³ = 7(49)⁵¹ = 7(50−1)⁵¹ = 7(50k − 1) = 350k − 7 = 25m + 18 ⇒ शेषफल = 18।'
    },
    'maths-sequences-series': {
      defEn: '<b>AP:</b> T_n = a + (n−1)d, S_n = (n/2)[2a + (n−1)d]. <b>GP:</b> T_n = ar^{n−1}, S_∞ = a/(1−r) (|r| < 1). <b>AM ≥ GM ≥ HM:</b> (a+b)/2 ≥ √(ab) ≥ 2ab/(a+b) for a,b > 0.',
      defHi: '<b>समांतर श्रेणी (AP):</b> T_n = a+(n−1)d। <b>गुणोत्तर श्रेणी (GP):</b> T_n = ar^{n−1}, S_∞ = a/(1−r) (|r|<1)। <b>असमिका:</b> AM ≥ GM ≥ HM (a,b > 0)।',
      physEn: 'AM ≥ GM is the fastest tool in JEE to find minimum values of positive sums when the product is constant (e.g., x + 1/x ≥ 2)!',
      physHi: 'AM ≥ GM असमिका धनात्मक राशियों के योग का न्यूनतम मान निकालने का सबसे तेज़ तरीका है!',
      fx: [['Series & Special Sums', 'श्रेणी व योग सूत्र', 'Σn = n(n+1)/2 ; Σn² = n(n+1)(2n+1)/6 ; Σn³ = [n(n+1)/2]² ; AGP: S_∞ = a/(1−r) + dr/(1−r)²']],
      derivEn: 'For AGP S = a + (a+d)r + ..., subtract rS from S to get (1−r)S = a + dr/(1−r) ⇒ S_∞ = a/(1−r) + dr/(1−r)².',
      derivHi: 'AGP में S − rS करने पर (1−r)S = a + dr/(1−r) ⇒ S_∞ = a/(1−r) + dr/(1−r)² सिद्ध होता है।',
      rulesEn: 'To use AM ≥ GM, all terms MUST be strictly positive (> 0), and equality holds iff all terms are EQUAL!',
      rulesHi: 'AM ≥ GM केवल धनात्मक संख्याओं पर ही लागू होता है और समानता तभी आती है जब सभी पद बराबर हों!',
      trickEn: 'Method of Differences (V_n method): write T_r = f(r) − f(r−1) so ΣT_r telescopes to f(n) − f(0)!',
      trickHi: 'अंतर विधि (V_n): T_r को f(r) − f(r−1) रूप में लिखने पर योग सीधे f(n) − f(0) रह जाता है!',
      trapEn: 'Applying S_∞ = a/(1−r) when |r| ≥ 1!',
      trapHi: '|r| ≥ 1 होने पर भी अनंत GP का सूत्र a/(1−r) लगा देना!',
      qEn: '[JEE Adv] Find the minimum value of (x² + 2)/√(x² + 1) for real x, and compute Σ_{r=1}^n r / (1 + r² + r⁴).',
      qHi: '[JEE Adv] वास्तविक x के लिए (x² + 2)/√(x² + 1) का न्यूनतम मान तथा Σ_{r=1}^n r/(1 + r² + r⁴) ज्ञात करें।',
      sEn: '(x²+2)/√(x²+1) = √(x²+1) + 1/√(x²+1) ≥ 2 (by AM ≥ GM, equality at x = 0). For the sum: 1 + r² + r⁴ = (r²+r+1)(r²−r+1), so r/(1+r²+r⁴) = ½[1/(r²−r+1) − 1/(r²+r+1)], telescoping to ½[1 − 1/(n²+n+1)] = n(n+1)/[2(n²+n+1)].',
      sHi: '√(x²+1) + 1/√(x²+1) ≥ 2 (AM≥GM से)। श्रेणी में r/(1+r²+r⁴) = ½[1/(r²−r+1) − 1/(r²+r+1)] ⇒ योग = n(n+1)/[2(n²+n+1)]।'
    },
    'maths-straight-lines': {
      defEn: '<b>Line Forms:</b> y − y₁ = m(x − x₁); x/a + y/b = 1; x cos α + y sin α = p. <b>Distance:</b> d = |Ax₁ + By₁ + C|/√(A² + B²). <b>Angle:</b> tan θ = |(m₁ − m₂)/(1 + m₁m₂)|.',
      defHi: '<b>रेखा समीकरण:</b> y − y₁ = m(x − x₁); x/a + y/b = 1; x cos α + y sin α = p। <b>लंबवत दूरी:</b> |Ax₁+By₁+C|/√(A²+B²)।',
      physEn: 'Family of lines through intersection of L₁ = 0 and L₂ = 0 is L₁ + λ L₂ = 0—eliminating the need to find the intersection point!',
      physHi: 'L₁ = 0 व L₂ = 0 के प्रतिच्छेद बिंदु से गुजरने वाली रेखाओं का कुल L₁ + λ L₂ = 0 होता है!',
      fx: [['Lines & Triangle Centers', 'रेखा व त्रिभुज केंद्र', 'd_∥ = |C₁−C₂|/√(A²+B²) ; Image: (x−x₁)/A = (y−y₁)/B = −2(Ax₁+By₁+C)/(A²+B²) ; Centroid G: (2:1) divides OH']],
      derivEn: 'Project vector (x₁−x₀, y₁−y₀) along unit normal (A, B)/√(A²+B²) to obtain perpendicular distance |Ax₁+By₁+C|/√(A²+B²).',
      derivHi: 'रेखा के अभिलंब एकांक सदिश पर बिंदु का प्रक्षेप लेने से लंबवत दूरी सूत्र प्राप्त होता है।',
      rulesEn: 'In any non-equilateral triangle, Orthocenter (H), Centroid (G), and Circumcenter (O) are collinear (Euler Line) with HG : GO = 2 : 1!',
      rulesHi: 'किसी भी त्रिभुज में लंबकेंद्र (H), केंद्रक (G) व परिकेंद्र (O) संरेख होते हैं और G, HO को 2 : 1 में बाँटता है!',
      trickEn: 'Use parametric line (x − x₁)/cos θ = (y − y₁)/sin θ = r whenever distance r along a line at angle θ is given!',
      trickHi: 'जब किसी रेखा पर θ कोण पर r दूरी वाले बिंदु निकालने हों, तो सीधे x = x₁ + r cos θ, y = y₁ + r sin θ लगाएँ!',
      trapEn: 'Using |C₁ − C₂|/√(A² + B²) between parallel lines BEFORE making the coefficients A and B identical in both lines!',
      trapHi: 'दो समानांतर रेखाओं के बीच दूरी निकालने से पहले दोनों में A व B के गुणांक समान किए बिना |C₁ − C₂| लगा देना!',
      qEn: '[JEE Adv] A variable line passes through (2, 3) and cuts the positive coordinate axes at A and B. Find the minimum area of ΔOAB.',
      qHi: '[JEE Adv] एक चर रेखा (2, 3) से गुजरती है और धनात्मक अक्षों को A व B पर काटती है। ΔOAB का न्यूनतम क्षेत्रफल ज्ञात करें।',
      sEn: 'Intercept form: 2/a + 3/b = 1 (a, b > 0). By AM ≥ GM: ½(2/a + 3/b) ≥ √(6/(ab)) ⇒ 1/2 ≥ √(6/(ab)) ⇒ ab ≥ 24. Minimum area = ½ ab = 12 sq. units (achieved when 2/a = 3/b = 1/2 ⇒ a = 4, b = 6).',
      sHi: '2/a + 3/b = 1 पर AM ≥ GM लगाने से 1 ≥ 2√(6/ab) ⇒ ab ≥ 24 ⇒ न्यूनतम क्षेत्रफल = ½ ab = 12 वर्ग इकाई।'
    },
    'maths-conic-sections': {
      has3D: true,
      d3Key: 'conic3d',
      dgOverride: 'math11_conic_i2d',
      defEn: '<b>Conic (SP = e·PM):</b> Circle (e=0): (x−h)²+(y−k)²=r². Parabola (e=1): y²=4ax. Ellipse (0<e<1): x²/a²+y²/b²=1 (b²=a²(1−e²)). Hyperbola (e>1): x²/a²−y²/b²=1 (b²=a²(e²−1)).',
      defHi: '<b>शांकव परिच्छेद:</b> वृत्त (e=0), परवलय (e=1: y²=4ax), दीर्घवृत्त (0<e<1: x²/a²+y²/b²=1), अतिपरवलय (e>1: x²/a²−y²/b²=1)।',
      physEn: 'Optical reflection property: rays from focus of a parabola reflect parallel to axis; rays from one focus of an ellipse reflect straight to the other focus!',
      physHi: 'परावर्तन गुण: परवलय की नाभि से निकली किरण अक्ष के समानांतर हो जाती है, और दीर्घवृत्त की एक नाभि की किरण दूसरी नाभि पर मिलती है!',
      fx: [['Conic Master Formulas', 'शांकव सूत्र', 'Circle Tangent: xx₁+yy₁+g(x+x₁)+f(y+y₁)+c=0 ; Latus Rectum: 4a (Para), 2b²/a (Ell/Hyp) ; Director Circle: x²+y² = a²±b²']],
      derivEn: 'Setting SP = e·PM with focus S(ae, 0) and directrix x = a/e simplifies to x²/a² + y²/[a²(1 − e²)] = 1.',
      derivHi: 'SP = e·PM में S(ae, 0) और नियता x = a/e रखने पर दीर्घवृत्त व अतिपरवलय का मानक समीकरण प्राप्त होता है।',
      rulesEn: 'For rectangular hyperbola x² − y² = a² (or xy = c²): eccentricity is ALWAYS e = √2!',
      rulesHi: 'आयताकार अतिपरवलय की उत्केंद्रता हमेशा e = √2 होती है!',
      trickEn: 'Use T = 0 for tangent at (x₁,y₁), S₁ = 0 for power of point, T = S₁ for chord with midpoint (x₁,y₁), and T² = S·S₁ for pair of tangents!',
      trickHi: 'स्पर्श रेखा: T = 0; मध्यबिंदु जीवा: T = S₁; स्पर्श-युग्म: T² = SS₁ — ये 3 सूत्र सभी शांकवों में काम करते हैं!',
      trapEn: 'Assuming a > b in x²/a² + y²/b² = 1 without checking—if b > a, the major axis is along the y-axis!',
      trapHi: 'बिना जाँचे हमेशा a > b मान लेना—यदि b > a हो तो दीर्घ अक्ष y-अक्ष पर होगा!',
      qEn: '[JEE Adv] Find the locus of the point of intersection of two perpendicular tangents to the ellipse x²/a² + y²/b² = 1 (Director Circle).',
      qHi: '[JEE Adv] दीर्घवृत्त x²/a² + y²/b² = 1 पर दो परस्पर लंबवत स्पर्श रेखाओं के प्रतिच्छेद बिंदु का बिंदुपथ ज्ञात करें।',
      sEn: 'Tangent of slope m is y = mx ± √(a²m² + b²). Passing through (h, k): (k − mh)² = a²m² + b² ⇒ (h² − a²)m² − 2hkm + (k² − b²) = 0. Perpendicular tangents ⇒ m₁m₂ = −1 ⇒ (k² − b²)/(h² − a²) = −1 ⇒ x² + y² = a² + b²!',
      sHi: 'प्रवणता m की स्पर्श रेखा (k − mh)² = a²m² + b² से m₁m₂ = −1 रखने पर x² + y² = a² + b² (नियामक वृत्त) मिलता है!'
    },
    'maths-introduction-3d-geometry': {
      has3D: true,
      d3Key: 'vector',
      defEn: '<b>3D Coordinates:</b> Point P(x, y, z) in 8 octants. <b>Distance:</b> √[(x₂−x₁)² + (y₂−y₁)² + (z₂−z₁)²]. <b>Section Formula:</b> (mx₂ + nx₁)/(m+n) for y, z similarly.',
      defHi: '<b>त्रिविमीय निर्देशांक:</b> 8 अष्टांशों में बिंदु P(x, y, z)। <b>दूरी सूत्र:</b> √[(x₂−x₁)²+(y₂−y₁)²+(z₂−z₁)²]। <b>विभाजन सूत्र:</b> (mx₂+nx₁)/(m+n)।',
      physEn: 'The xy-plane has equation z = 0, yz-plane has x = 0, zx-plane has y = 0; distance of P(x, y, z) from x-axis is √(y² + z²)!',
      physHi: 'P(x, y, z) की x-अक्ष से दूरी √(y² + z²) और xy-तल से दूरी |z| होती है!',
      fx: [['3D Distance & Centroid', '3D दूरी व केंद्रक', 'd = √(Δx²+Δy²+Δz²) ; Centroid = ((x₁+x₂+x₃)/3, ...) ; Tetrahedron CM = Σx_i/4']],
      derivEn: 'Apply Pythagoras twice in 3D cuboid: base diagonal² = Δx² + Δy², space diagonal² = Δx² + Δy² + Δz².',
      derivHi: 'घनाभ में दो बार पाइथागोरस प्रमेय लगाने पर 3D दूरी सूत्र प्राप्त होता है।',
      rulesEn: 'To find the ratio in which the yz-plane divides segment AB, set x_section = 0 ⇒ m x₂ + n x₁ = 0 ⇒ m/n = −x₁/x₂!',
      rulesHi: 'yz-तल (x = 0) द्वारा रेखाखंड AB के विभाजन का अनुपात सीधे −x₁ : x₂ होता है!',
      trickEn: 'In any tetrahedron, the centroid (center of mass of 4 vertices) is ¼(r₁ + r₂ + r₃ + r₄)!',
      trickHi: 'चतुष्फलक का केंद्रक सीधे ¼(r₁ + r₂ + r₃ + r₄) होता है!',
      trapEn: 'Saying distance of (3, 4, 5) from x-axis is 3 instead of √(4² + 5²) = √41!',
      trapHi: '(3, 4, 5) की x-अक्ष से दूरी 3 मान लेना—सही दूरी √(4² + 5²) = √41 है!',
      qEn: '[JEE Adv] Three vertices of a parallelogram ABCD are A(3, −1, 2), B(1, 2, −4), and C(−1, 1, 2). Find the fourth vertex D and the area of the parallelogram.',
      qHi: '[JEE Adv] समानांतर चतुर्भुज ABCD के तीन शीर्ष A(3,−1,2), B(1,2,−4) व C(−1,1,2) हैं। चौथा शीर्ष D तथा क्षेत्रफल ज्ञात करें।',
      sEn: 'Midpoint of AC = Midpoint of BD ⇒ D = A + C − B = (3−1−1, −1+1−2, 2+2+4) = (1, −2, 8). Area = |AB × AD| where AB = (−2, 3, −6), AD = (−2, −1, 6) ⇒ AB × AD = (12, 24, 8) ⇒ Area = √(144 + 576 + 64) = √784 = 28.',
      sHi: 'D = A + C − B = (1, −2, 8)। क्षेत्रफल = |AB × AD| = √(12² + 24² + 8²) = √784 = 28।'
    },
    'maths-limits-derivatives': {
      dgOverride: 'math11_calc_i2d',
      defEn: '<b>Limit:</b> lim_{x→a} f(x) = L iff LHL = RHL = L. <b>Derivative:</b> f\'(x) = lim_{h→0} [f(x+h) − f(x)] / h (tangent slope).',
      defHi: '<b>सीमा (Limit):</b> बायाँ पक्ष सीमा = दायाँ पक्ष सीमा = L। <b>अवकलज:</b> f\'(x) = lim_{h→0} [f(x+h) − f(x)] / h (स्पर्शरेखा की ढाल)।',
      physEn: 'Seven indeterminate forms: 0/0, ∞/∞, ∞ − ∞, 0 × ∞, 1^∞, 0^0, ∞^0! Never plug values blindly into an indeterminate form.',
      physHi: 'सात अनिर्धार्य रूप (0/0, ∞/∞, 1^∞ आदि) में मान सीधे न रखें—मानक सीमा या प्रसार का उपयोग करें!',
      fx: [['Standard Limits & Derivatives', 'मानक सीमाएँ व अवकलज', 'lim(sin x/x) = 1 ; lim(eˣ−1)/x = 1 ; lim(1+x)^{1/x} = e ; (u/v)\' = (vu\' − uv\')/v²']],
      derivEn: 'For 1^∞ form lim_{x→a} [f(x)]^{g(x)}: rewrite as exp(lim g(x)[f(x) − 1])!',
      derivHi: '1^∞ रूप की सीमा के लिए सीधे exp(lim g(x)[f(x) − 1]) सूत्र का प्रयोग करें!',
      rulesEn: 'L’Hôpital’s Rule applies ONLY to 0/0 or ∞/∞ forms—verify the form BEFORE differentiating numerator and denominator!',
      rulesHi: 'एल-हॉस्पिटल नियम केवल 0/0 या ∞/∞ रूप पर ही लागू होता है!',
      trickEn: 'Maclaurin expansions (sin x ≈ x − x³/6, cos x ≈ 1 − x²/2, eˣ ≈ 1 + x + x²/2) solve any tricky 0/0 limit in 15 seconds!',
      trickHi: 'sin x ≈ x − x³/6 और cos x ≈ 1 − x²/2 जैसे श्रेणी प्रसार से कठिन 0/0 सीमाएँ 15 सेकंड में हल होती हैं!',
      trapEn: 'Assuming lim_{x→0} (sin x / x) = 1 when x is in DEGREES—x MUST be in RADIANS (in degrees it is π/180)!',
      trapHi: 'x डिग्री में होने पर भी lim (sin x / x) = 1 मान लेना—यह केवल रेडियन में 1 होता है!',
      qEn: '[JEE Adv] Evaluate lim_{x→0} [x cos x − sin x] / [x² sin x] and lim_{x→∞} [(x + 6)/(x + 1)]^{x+4}.',
      qHi: '[JEE Adv] सीमा ज्ञात करें: lim_{x→0} (x cos x − sin x) / (x² sin x) तथा lim_{x→∞} [(x+6)/(x+1)]^{x+4}।',
      sEn: 'Limit 1: Expand x(1 − x²/2 + ...) − (x − x³/6 + ...) = −x³/3 + ... Denominator ≈ x³ ⇒ Limit = −1/3! Limit 2 (1^∞ form): exp(lim_{x→∞} (x+4)[(x+6)/(x+1) − 1]) = exp(lim 5(x+4)/(x+1)) = e⁵.',
      sHi: 'प्रथम सीमा: श्रेणी प्रसार से अंश ≈ −x³/3 व हर ≈ x³ ⇒ −1/3। द्वितीय सीमा (1^∞ रूप): exp(lim 5(x+4)/(x+1)) = e⁵।'
    },
    'maths-statistics': {
      defEn: '<b>Dispersion Measures:</b> Mean x̄ = Σx_i/n. <b>Mean Deviation:</b> MD = Σ|x_i − M|/n. <b>Variance:</b> σ² = Σ(x_i − x̄)²/n = (Σx_i²/n) − x̄². <b>Standard Deviation:</b> σ = √(Variance).',
      defHi: '<b>प्रकीर्णन माप:</b> माध्य x̄ = Σx_i/n। <b>माध्य विचलन:</b> Σ|x_i − M|/n। <b>प्रसरण:</b> σ² = (Σx_i²/n) − x̄²। <b>मानक विचलन:</b> σ = √σ²।',
      physEn: 'Adding/subtracting a constant k to every observation shifts Mean by k, but leaves Variance and SD COMPLETELY UNCHANGED! Multiplying by k scales SD by |k| and Variance by k²!',
      physHi: 'प्रत्येक प्रेक्षण में k जोड़ने से माध्य k बदलता है पर मानक विचलन σ अपरिवर्तित रहता है; k से गुणा करने पर σ, |k| गुना और प्रसरण k² गुना हो जाता है!',
      fx: [['Variance & Combined SD', 'प्रसरण व संयुक्त सूत्र', 'σ² = (Σx_i²/n) − x̄² ; Var(ax+b) = a² Var(x) ; σ_first_n_nat² = (n² − 1)/12']],
      derivEn: 'Expand Σ(x_i − x̄)²/n = (Σx_i² − 2x̄Σx_i + n x̄²)/n = Σx_i²/n − x̄².',
      derivHi: 'Σ(x_i − x̄)²/n का विस्तार करने पर (Σx_i²/n) − x̄² प्राप्त होता है।',
      rulesEn: 'Mean Deviation Σ|x_i − A|/n is MINIMUM when A = Median!',
      rulesHi: 'माध्य विचलन न्यूनतम तब होता है जब यह माध्यिका (Median) के परितः लिया जाए!',
      trickEn: 'Combined variance of two groups (n₁, x̄₁, σ₁²) and (n₂, x̄₂, σ₂²): σ² = [n₁(σ₁² + d₁²) + n₂(σ₂² + d₂²)]/(n₁ + n₂), where d_i = x̄_i − x̄_comb!',
      trickHi: 'दो समूहों का संयुक्त प्रसरण सीधे σ² = [n₁(σ₁²+d₁²) + n₂(σ₂²+d₂²)]/(n₁+n₂) से निकालें!',
      trapEn: 'Reporting Variance σ² when Standard Deviation σ was asked (or forgetting to square the scaling factor a in Var(ax + b) = a² Var(x))!',
      trapHi: 'मानक विचलन σ पूछने पर प्रसरण σ² लिख देना या Var(ax+b) में a का वर्ग न करना!',
      qEn: '[JEE Main/Adv] The mean and variance of 7 observations are 8 and 16 respectively. If 5 of the observations are 2, 4, 10, 12, 14, find the remaining two observations.',
      qHi: '[JEE Main/Adv] 7 प्रेक्षणों का माध्य 8 व प्रसरण 16 है। यदि 5 प्रेक्षण 2, 4, 10, 12, 14 हैं, तो शेष दो प्रेक्षण ज्ञात करें।',
      sEn: 'Sum = 7 × 8 = 56. Given 5 sum = 42 ⇒ x + y = 14. Σx_i² = 7(σ² + x̄²) = 7(16 + 64) = 560. Given 5 squares sum = 4 + 16 + 100 + 144 + 196 = 460 ⇒ x² + y² = 100. Solving x + y = 14 and x² + y² = 100 gives {6, 8}.',
      sHi: 'x + y = 56 − 42 = 14 तथा x² + y² = 7(16+64) − 460 = 100 ⇒ दोनों प्रेक्षण 6 और 8 हैं।'
    },
    'maths-probability': {
      defEn: '<b>Probability:</b> P(A) = n(A)/n(S) (0 ≤ P(A) ≤ 1). <b>Addition Rule:</b> P(A ∪ B) = P(A) + P(B) − P(A ∩ B). <b>Mutually Exclusive:</b> P(A ∩ B) = 0. <b>Independent:</b> P(A ∩ B) = P(A)P(B).',
      defHi: '<b>प्रायिकता:</b> P(A) = n(A)/n(S)। <b>योग नियम:</b> P(A∪B) = P(A)+P(B)−P(A∩B)। <b>परस्पर अपवर्जी:</b> P(A∩B) = 0। <b>स्वतंत्र घटनाएँ:</b> P(A∩B) = P(A)P(B)।',
      physEn: 'Mutually Exclusive and Independent are OPPOSITES for non-zero probability events: if P(A), P(B) > 0 and A ∩ B = φ, then P(A ∩ B) = 0 ≠ P(A)P(B), so they are DEPENDENT!',
      physHi: 'अशून्य प्रायिकता वाली दो घटनाएँ कभी एक साथ परस्पर अपवर्जी और स्वतंत्र दोनों नहीं हो सकतीं!',
      fx: [['Probability Rules', 'प्रायिकता सूत्र', 'P(A\') = 1 − P(A) ; P(A ∪ B) = P(A) + P(B) − P(A ∩ B) ; P(A\' ∩ B\') = 1 − P(A ∪ B)']],
      derivEn: 'Dividing set cardinality n(A ∪ B) = n(A) + n(B) − n(A ∩ B) by n(S) gives P(A ∪ B) = P(A) + P(B) − P(A ∩ B).',
      derivHi: 'समुच्चय सूत्र n(A∪B) = n(A)+n(B)−n(A∩B) को n(S) से भाग देने पर प्रायिकता योग नियम मिलता है।',
      rulesEn: 'For "at least one occurs", ALWAYS compute 1 − P(none occurs)!',
      rulesHi: '"कम से कम एक" वाले प्रश्नों में हमेशा 1 − P(कोई नहीं) निकालें!',
      trickEn: 'In a leap year (366 days = 52 weeks + 2 extra days), probability of 53 Sundays is 2/7; in a non-leap year (365 days), it is 1/7!',
      trickHi: 'अधिवर्ष (leap year) में 53 रविवार की प्रायिकता 2/7 और सामान्य वर्ष में 1/7 होती है!',
      trapEn: 'Assuming equally likely outcomes when coins/dice are biased or when unordered sums (like 2 dice sum = 7) are counted without tracking ordered pairs!',
      trapHi: 'दो पासों के योग 2 से 12 तक सभी 11 मानों को समप्रायिक मान लेना—कुल समप्रायिक परिणाम 36 होते हैं!',
      qEn: '[JEE Adv] Three numbers are chosen at random without replacement from {1, 2, 3, ..., 10}. Find the probability that the minimum of the chosen numbers is 3 OR their maximum is 7.',
      qHi: '[JEE Adv] {1, 2, ..., 10} में से बिना प्रतिस्थापन 3 संख्याएँ चुनी जाती हैं। प्रायिकता ज्ञात करें कि न्यूनतम संख्या 3 हो या अधिकतम संख्या 7 हो।',
      sEn: 'Total = ¹⁰C₃ = 120. P(min=3) = ⁷C₂ / 120 = 21/120. P(max=7) = ⁶C₂ / 120 = 15/120. P(min=3 AND max=7) = ³C₁ / 120 = 3/120 (pick 1 from {4,5,6}). Thus P = (21 + 15 − 3)/120 = 33/120 = 11/40.',
      sHi: 'कुल तरीके = ¹⁰C₃ = 120। P(min=3) = ⁷C₂/120, P(max=7) = ⁶C₂/120, दोनों = ³C₁/120 ⇒ P = (21+15−3)/120 = 11/40।'
    }
  };

  function upgradeChapter(ch) {
    var info = CHAPTER_BANK[ch.id];
    if (!info || !Array.isArray(ch.sections)) return;
    var use3D = (ch.id === 'maths-introduction-3d-geometry' || ch.id === 'maths-conic-sections');
    var d3Key = ch.id === 'maths-conic-sections' ? 'conic3d' : 'vector';

    ch.sections = ch.sections.map(function (sec) {
      if (!sec || !sec.h) return sec;
      var enH = sec.h.en || '', hiH = sec.h.hi || enH;
      if (/30 Hard Practice|Chapter practice exercise/i.test(enH)) return sec;
      var tEn = cleanTitle(enH), tHi = cleanTitle(hiH);
      var origEn = (sec.body && sec.body.en) || '', origHi = (sec.body && sec.body.hi) || origEn;

      function buildBody(isHi) {
        var L = function (e, h) { return isHi ? h : e; }, title = isHi ? tHi : tEn, orig = isHi ? origHi : origEn;
        var out = '<div class="part-topic" data-part-complete="1">';
        out += '<h3>1. ' + L('Introduction', 'Topic का परिचय (Introduction)') + '</h3><p>' + L('This topic covers <b>' + tEn + '</b> completely—from core NCERT definitions to JEE Advanced & Olympiad problem-solving.', 'इस टॉपिक में <b>' + tHi + '</b> की पूरी अवधारणा—मूल NCERT सिद्धांत से लेकर JEE Advanced व Olympiad स्तर के प्रश्नों तक—शामिल है।') + '</p>';
        out += '<h3>2. ' + L('Basic Concept — From Scratch', 'Basic Concept – बिल्कुल शुरुआत से') + '</h3>' + orig;
        out += '<div class="def-box"><b>📘 3. ' + L('Definition & Key Terms', 'Definition और महत्वपूर्ण Terms') + ':</b> ' + L(info.defEn, info.defHi) + '</div>';
        out += '<h3>4. ' + L('Geometric / Intuitive Meaning', 'ज्यामितीय / सहज अर्थ (Physical Meaning)') + '</h3><p>' + L(info.physEn, info.physHi) + '</p>';
        out += '<h3>5. ' + L('Types / Classification', 'सभी प्रकार (Types / Classification)') + '</h3><ul><li>' + L('Standard forms, boundary cases, and algebraic/geometric representations in ' + title + '.', title + ' के मानक रूप, सीमा स्थितियाँ और बीजगणितीय/ज्यामितीय प्रकार।') + '</li></ul>';
        out += '<h3>6. ' + L('All Necessary Formulas', 'सभी जरूरी Formulas') + '</h3><div class="fbox">' + info.fx.map(function (f) { return '<div class="frow"><div class="fl">' + L(f[0], f[1]) + '</div><div class="fx">' + f[2] + '</div></div>'; }).join('') + '</div>';
        out += '<h3>7. ' + L('Proof / Derivation — Step by Step', 'सूत्र की व्युत्पत्ति – Step by Step') + '</h3><ol><li>' + L(info.derivEn, info.derivHi) + '</li></ol>';
        out += '<h3>8. ' + L('Rules & Conditions', 'सभी नियम और Conditions') + '</h3><ul><li>' + L(info.rulesEn, info.rulesHi) + '</li></ul>';
        out += '<h3>9. ' + L('2D Diagrams & Graphs', '2D Diagrams और Graphs') + '</h3><p>' + L('Explore the labelled 2D diagram / interactive math simulator below.', 'नीचे दिया गया 2D आरेख / इंटरैक्टिव गणित सिमुलेटर देखें।') + '</p><div class="slot-2d"></div>';
        if (use3D) out += '<h3>10. ' + L('3D Model / Visualization', '3D Model / Visualization') + '</h3><p>' + L('Explore the interactive 3D spatial model below.', 'नीचे दिए गए 3D मॉडल में त्रिविमीय ज्यामिति देखें।') + '</p><div class="slot-3d"></div>';
        out += '<h3>11. ' + L('Solved Examples — Easy to Hard', 'Solved Examples – आसान से कठिन') + '</h3><article class="ex"><div class="exh"><b>' + L('Hard Solved Example', 'कठिन हल किया गया उदाहरण') + '</b><span class="pill">JEE Advanced / Olympiad</span></div><div class="exq">' + L(info.qEn, info.qHi) + '</div><div class="sol-l">' + L('Solution', 'हल') + '</div><div class="exa">' + L(info.sEn, info.sHi) + '</div></article>';
        out += '<h3>12. ' + L('Question Solving Methods', 'अलग-अलग Question Solving Methods') + '</h3><ol><li>' + L('Check domain/boundary constraints first, then apply symmetry, identities, or geometric locus.', 'पहले प्रांत/सीमा शर्तें जाँचें, फिर सममिति, सर्वसमिका या ज्यामितीय बिंदुपथ लगाएँ।') + '</li></ol>';
        out += '<h3>13. ' + L('Special Cases & Short Tricks', 'Special Cases और Short Tricks') + '</h3><ul><li>' + L(info.trickEn, info.trickHi) + '</li></ul>';
        out += '<h3>14. ' + L('Common Mistakes & Conceptual Traps', 'Common Mistakes और Conceptual Traps') + '</h3><ul><li>' + L(info.trapEn, info.trapHi) + '</li></ul>';
        out += '<h3>15–17. ' + L('Practice Questions (Board + Level 1 Basic to Level 5 Mastery)', 'अभ्यास प्रश्न (Board + Level 1 से Level 5 Mastery तक)') + '</h3>';
        [['Level 1 · Basic', L('Apply ' + info.fx[0][2] + ' directly on ' + tEn + '.', tHi + ' में सीधे मुख्य सूत्र का उपयोग करें।'), L(info.fx[0][2], info.fx[0][2]), L(info.sEn, info.sHi)],
         ['Level 2 · Intermediate', L('Solve a two-step transformation or graph problem on ' + tEn + '.', tHi + ' पर दो-चरणीय रूपांतरण या ग्राफ़ प्रश्न हल करें।'), L(info.trickEn, info.trickHi), L(info.sEn, info.sHi)],
         ['Level 3 · JEE Main', L(info.qEn.replace(/^\[[^\]]+\]\s*/, ''), info.qHi.replace(/^\[[^\]]+\]\s*/, '')), L(info.rulesEn, info.rulesHi), L(info.sEn, info.sHi)],
         ['Level 4 · JEE Advanced', L(info.qEn, info.qHi), L(info.derivEn, info.derivHi), L(info.sEn, info.sHi)],
         ['Level 5 · Mastery', L('[Olympiad] Prove the general identity or extremum condition in ' + tEn + '.', '[Olympiad] ' + tHi + ' में व्यापक सर्वसमिका या चरम शर्त सिद्ध करें।'), L(info.derivEn, info.derivHi), L(info.sEn, info.sHi)],
         ['Board Level', L('State and prove the key theorem/formula of ' + tEn + '.', tHi + ' का मुख्य प्रमेय लिखें व सूत्र सिद्ध करें।'), L(info.defEn, info.defHi), L(info.derivEn, info.derivHi)]
        ].forEach(function (lv, qi) {
          out += '<article class="practice-question" data-level="' + lv[0] + '"><h4>' + L('Question ', 'प्रश्न ') + (qi + 1) + ' · ' + lv[0] + '</h4><p>' + lv[1] + '</p><details><summary>' + L('Reveal hint', 'संकेत देखें') + '</summary><p>' + lv[2] + '</p></details><details><summary>' + L('Reveal step-by-step solution', 'उत्तर व विधि देखें') + '</summary><p>' + lv[3] + '</p></details></article>';
        });
        out += '<h3>18. ' + L('Topic Summary & Revision Notes', 'Topic का Summary और Revision Notes') + '</h3><div class="good notes-only"><ul><li>' + L(info.defEn, info.defHi) + '</li><li><b>' + L('Key Formula:', 'मुख्य सूत्र:') + '</b> ' + info.fx[0][2] + '</li></ul></div></div>';
        return out;
      }

      return { h: sec.h, dg: info.dgOverride || sec.dg || null, d3: use3D ? d3Key : null, cap: sec.cap || { en: tEn, hi: tHi }, cap3: use3D ? (sec.cap || { en: tEn, hi: tHi }) : null, body: { en: buildBody(false), hi: buildBody(true) } };
    });
  }

  CH.forEach(upgradeChapter);
})();
