// Class 12 Mathematics Complete Upgrade (Chapters 10 to 14: Vector Algebra, 3D Geometry,
// Linear Programming, Probability, and Class 12 NCERT Maths Practicals)
(function () {
  'use strict';
  var CH = window.VENU_CHAPTERS_DATA || [];
  var DG = window.VENU_DG || {};

  DG['m12_vec_i2d'] = '<div class="i2d" data-i2d="vec_add"></div>';
  DG['m12_lpp_i2d'] = '<div class="i2d" data-i2d="lpp_2d"></div>';
  DG['m12_bayes_i2d'] = '<div class="i2d" data-i2d="bayes_2d"></div>';
  DG['m12_prac_i2d'] = '<div class="i2d" data-i2d="diff_aod_2d"></div>';

  function cleanTitle(str) {
    return String(str || '').replace(/^\d+(?:\.\d+)*\.?\s*/, '').replace(/\s*—\s*अवधारणा$/, '').trim();
  }

  var CHAPTER_BANK = {
    'maths-vector-algebra': {
      dg: 'm12_vec_i2d',
      has3D: true,
      d3Key: 'cross',
      defEn: '<b>Vector Algebra:</b> Position vector r = xî + yĵ + zk̂; Dot Product a·b = |a||b|cos θ; Cross Product a × b = (|a||b|sin θ)n̂; Scalar Triple Product [a b c] = a·(b × c) (Parallelepiped volume); Vector Triple Product a × (b × c) = (a·c)b − (a·b)c.',
      defHi: '<b>सदिश बीजगणित:</b> अदिश गुणनफल a·b = |a||b|cos θ; सदिश गुणनफल a × b = (|a||b|sin θ)n̂; अदिश त्रिक गुणनफल [a b c] = समांतरषट्फलक आयतन; a × (b × c) = (a·c)b − (a·b)c।',
      physEn: 'Three vectors a, b, c are COPLANAR iff [a b c] = 0; volume of tetrahedron with edges a, b, c is (1/6)|[a b c]|!',
      physHi: 'तीन सदिश समतलीय होते हैं यदि [a b c] = 0 हो; तथा चतुष्फलक का आयतन (1/6)|[a b c]| होता है!',
      fx: [['Vector Products & STP', 'सदिश गुणनफल व त्रिक', 'Proj_b(a) = (a·b)/|b| ; Area_Δ = ½|a×b| ; Vol_tetra = (1/6)|[a b c]| ; a×(b×c) = (a·c)b − (a·b)c']],
      derivEn: 'Lagrange identity: |a × b|² + (a · b)² = |a|²|b|²(sin²θ + cos²θ) = |a|²|b|².',
      derivHi: 'लैग्रांज सर्वसमिका: |a × b|² + (a · b)² = |a|²|b|²(sin²θ + cos²θ) = |a|²|b|²।',
      rulesEn: 'Dot product is commutative, Cross product is ANTI-commutative (a × b = −b × a), and STP is cyclically invariant ([a b c] = [b c a] = [c a b]).',
      rulesHi: 'सदिश गुणनफल प्रति-क्रमविनिमेय है (a × b = −b × a), जबकि अदिश त्रिक चक्रीय रूप से समान रहता है।',
      trickEn: 'Reciprocal system of vectors: a\' = (b × c)/[a b c], b\' = (c × a)/[a b c], c\' = (a × b)/[a b c], satisfying [a\' b\' c\'] = 1/[a b c]!',
      trickHi: 'व्युत्क्रम सदिश तंत्र में [a\' b\' c\'] = 1 / [a b c] तथा a·a\' = 1, a·b\' = 0 होता है!',
      trapEn: 'Assuming (a × b) × c = a × (b × c)—cross product is NOT associative!',
      trapHi: '(a × b) × c को a × (b × c) के बराबर मान लेना—सदिश गुणनफल साहचर्य नहीं है!',
      qEn: '[JEE Adv] Let a, b, c be three unit vectors such that a × (b × c) = ½(b + c). If b is not parallel to c, find the angle between a and b, and between a and c.',
      qHi: '[JEE Adv] यदि तीन एकांक सदिश a, b, c इस प्रकार हैं कि a × (b × c) = ½(b + c) और b ∦ c, तो a व b तथा a व c के बीच कोण ज्ञात करें।',
      sEn: 'Expand: (a·c)b − (a·b)c = ½b + ½c. Since b and c are linearly independent (non-parallel), compare coefficients: a·c = 1/2 ⇒ cos θ_ac = 1/2 ⇒ θ_ac = 60°, and a·b = −1/2 ⇒ cos θ_ab = −1/2 ⇒ θ_ab = 120°.',
      sHi: '(a·c)b − (a·b)c = ½b + ½c। b व c असमांतर हैं अतः गुणांक तुलना से a·c = 1/2 (60°) व a·b = −1/2 (120°)।'
    },
    'maths-three-dimensional-geometry': {
      dg: 'm12_vec_i2d',
      has3D: true,
      d3Key: 'vector',
      defEn: '<b>3D Lines & Planes:</b> Line: r = a + λb (Cartesian: (x−x₁)/a = (y−y₁)/b = (z−z₁)/c). <b>Skew Lines Shortest Distance:</b> d = |(a₂ − a₁)·(b₁ × b₂)| / |b₁ × b₂|. <b>Plane:</b> r·n = d (Cartesian: ax + by + cz = d); Distance from point P(x₁,y₁,z₁) = |ax₁ + by₁ + cz₁ − d|/√(a² + b² + c²).',
      defHi: '<b>3D रेखा व समतल:</b> रेखा r = a + λb; <b>विषमतलीय रेखाओं की न्यूनतम दूरी:</b> d = |(a₂−a₁)·(b₁×b₂)| / |b₁×b₂|। <b>समतल:</b> ax + by + cz = d; बिंदु से दूरी = |ax₁+by₁+cz₁−d|/√(a²+b²+c²)।',
      physEn: 'Two lines in 3D are coplanar iff [(a₂ − a₁) b₁ b₂] = 0; if non-zero, they are SKEW (non-parallel, non-intersecting)!',
      physHi: '3D में दो रेखाएँ समतलीय होती हैं यदि [(a₂ − a₁) b₁ b₂] = 0 हो; अन्यथा वे विषमतलीय (skew) होती हैं!',
      fx: [['3D Distance & Angles', '3D दूरी व कोण सूत्र', 'd_skew = |(a₂−a₁)·(b₁×b₂)|/|b₁×b₂| ; d_parallel = |(a₂−a₁)×b|/|b| ; Line-Plane: sin φ = |b·n|/(|b||n|)']],
      derivEn: 'Shortest distance segment between skew lines is perpendicular to both b₁ and b₂, hence parallel to n = b₁ × b₂; projecting (a₂ − a₁) onto n̂ gives d = |(a₂ − a₁)·n̂|.',
      derivHi: 'न्यूनतम दूरी खंड दोनों रेखाओं b₁, b₂ के लंबवत (b₁ × b₂ की दिशा में) होता है; (a₂ − a₁) का इस पर प्रक्षेप d देता है।',
      rulesEn: 'Notice Line–Plane angle uses SIN φ = |b·n|/(|b||n|), whereas Line–Line and Plane–Plane angles use COS θ!',
      rulesHi: 'रेखा–समतल कोण में sin φ = |b·n|/(|b||n|) आता है, जबकि रेखा–रेखा व समतल–समतल में cos θ आता है!',
      trickEn: 'Image (x\', y\', z\') of point (x₁, y₁, z₁) in plane ax + by + cz + d = 0: (x\'−x₁)/a = (y\'−y₁)/b = (z\'−z₁)/c = −2(ax₁+by₁+cz₁+d)/(a²+b²+c²)!',
      trickHi: 'समतल ax+by+cz+d=0 में प्रतिबिंब बिंदु का 1-लाइन सूत्र: (x\'−x₁)/a = ... = −2(ax₁+by₁+cz₁+d)/(a²+b²+c²)!',
      trapEn: 'Using the skew-line formula when b₁ ∥ b₂ (which gives 0/0)—for parallel lines ALWAYS use |(a₂ − a₁) × b| / |b|!',
      trapHi: 'समानांतर रेखाओं पर विषमतलीय सूत्र लगा देना (जो 0/0 देता है)—समानांतर के लिए |(a₂ − a₁) × b| / |b| लगाएँ!',
      qEn: '[JEE Adv] Find the shortest distance between the lines (x − 1)/2 = (y − 2)/3 = (z − 3)/4 and (x − 2)/3 = (y − 4)/4 = (z − 5)/5.',
      qHi: '[JEE Adv] रेखाओं (x−1)/2 = (y−2)/3 = (z−3)/4 और (x−2)/3 = (y−4)/4 = (z−5)/5 के बीच न्यूनतम दूरी ज्ञात करें।',
      sEn: 'a₂ − a₁ = (1, 2, 2). b₁ = (2, 3, 4), b₂ = (3, 4, 5) ⇒ b₁ × b₂ = (−1, 2, −1), |b₁ × b₂| = √6. Numerator |(1,2,2)·(−1,2,−1)| = |−1 + 4 − 2| = 1. Shortest distance d = 1 / √6.',
      sHi: 'a₂−a₁ = (1,2,2), b₁×b₂ = (−1,2,−1), |b₁×b₂| = √6। अतः न्यूनतम दूरी d = |−1+4−2|/√6 = 1/√6।'
    },
    'maths-linear-programming': {
      dg: 'm12_lpp_i2d',
      defEn: '<b>Linear Programming Problem (LPP):</b> Optimize linear objective Z = ax + by subject to linear inequality constraints and non-negativity (x ≥ 0, y ≥ 0). <b>Corner Point Theorem:</b> Optimal value (if bounded) ALWAYS occurs at a vertex of the convex feasible polygon!',
      defHi: '<b>रैखिक प्रोग्रामन (LPP):</b> रैखिक असमिकाओं के अंतर्गत रैखिक फलन Z = ax + by का अधिकतमीकरण/न्यूनतमीकरण। <b>कोणीय बिंदु प्रमेय:</b> परिबद्ध सुसंगत क्षेत्र में इष्टतम मान सदैव शीर्ष पर मिलता है!',
      physEn: 'If the feasible region is UNBOUNDED, a corner point gives only a candidate M; you MUST test whether ax + by > M (for max) or < m (for min) overlaps the feasible region!',
      physHi: 'यदि सुसंगत क्षेत्र अपरिबद्ध (Unbounded) हो, तो कोणीय बिंदु के बाद यह जाँचना अनिवार्य है कि ax + by > M (या < m) क्षेत्र को काटता है या नहीं!',
      fx: [['LPP Corner Method', 'LPP कोणीय बिंदु विधि', 'Z = ax + by ; Optimal at Corner Points ; Multiple Optima if Z-line is parallel to boundary edge']],
      derivEn: 'Because Z = ax + by is linear, level lines ax + by = c sweep parallel across the convex polygon and first/last touch at a vertex (or an entire edge for multiple optima).',
      derivHi: 'Z = ax + by रैखिक होने से समानांतर रेखाएँ उत्तल बहुभुज को अंततः शीर्ष पर ही स्पर्श करती हैं।',
      rulesEn: 'If two adjacent vertices yield the SAME optimal Z, EVERY point on the line segment joining them is also optimal (infinitely many solutions)!',
      rulesHi: 'यदि दो आसन्न शीर्षों पर Z का इष्टतम मान समान आए, तो उन्हें मिलाने वाले रेखाखंड का प्रत्येक बिंदु इष्टतम हल होता है!',
      trickEn: 'Test (0, 0) in each inequality ax + by ≤ c to decide which half-plane to shade; if line passes through (0,0), test (1, 0)!',
      trickHi: 'अर्ध-तल छायांकित करने के लिए (0, 0) रखकर जाँचें; यदि रेखा मूलबिंदु से गुजरे तो (1, 0) रखें!',
      trapEn: 'Declaring the largest corner value as Maximum when the feasible region is unbounded and Z actually grows to +∞!',
      trapHi: 'अपरिबद्ध क्षेत्र में भी बिना अर्ध-तल जाँचे अधिकतम कोणीय मान को ही परम अधिकतम मान लेना!',
      qEn: '[JEE Main / Board] Maximize Z = 3x + 9y subject to x + 3y ≤ 60, x + y ≥ 10, x ≤ y, x ≥ 0, y ≥ 0. Identify all optimal points.',
      qHi: '[JEE Main / Board] प्रतिबंधों x + 3y ≤ 60, x + y ≥ 10, x ≤ y, x ≥ 0, y ≥ 0 के अंतर्गत Z = 3x + 9y का अधिकतम मान व सभी इष्टतम बिंदु ज्ञात करें।',
      sEn: 'Corner points: A(0, 10) → Z=90; B(5, 5) → Z=60; C(15, 15) → Z=180; D(0, 20) → Z=180. Maximum Z = 180 occurs at BOTH C(15, 15) and D(0, 20), and at every point on the segment CD!',
      sHi: 'शीर्ष: A(0,10)→90, B(5,5)→60, C(15,15)→180, D(0,20)→180। अधिकतम Z = 180 रेखाखंड CD के सभी बिंदुओं पर मिलता है!'
    },
    'maths-probability-class-12': {
      dg: 'm12_bayes_i2d',
      defEn: '<b>Conditional Probability:</b> P(A|B) = P(A∩B)/P(B). <b>Independence:</b> P(A∩B) = P(A)P(B). <b>Total Probability:</b> P(A) = Σ P(E_i)P(A|E_i). <b>Bayes’ Theorem:</b> P(E_k|A) = P(E_k)P(A|E_k) / Σ P(E_i)P(A|E_i). <b>Binomial/Poisson:</b> E(X) = np, Var(X) = npq.',
      defHi: '<b>सप्रतिबंध प्रायिकता:</b> P(A|B) = P(A∩B)/P(B)। <b>स्वतंत्र घटनाएँ:</b> P(A∩B) = P(A)P(B)। <b>बेज़ प्रमेय:</b> P(E_k|A) = P(E_k)P(A|E_k) / ΣP(E_i)P(A|E_i)।',
      physEn: 'Mutually Exclusive (P(A∩B) = 0) and Independent (P(A∩B) = P(A)P(B)) are COMPLETELY different—two non-zero-probability events CANNOT be both mutually exclusive and independent!',
      physHi: 'परस्पर अपवर्जी (P(A∩B) = 0) और स्वतंत्र घटनाएँ (P(A∩B) = P(A)P(B)) बिल्कुल अलग हैं—अशून्य प्रायिकता वाली दो घटनाएँ कभी दोनों साथ नहीं हो सकतीं!',
      fx: [['Bayes, Expectation & Regression', 'बेज़, माध्य व समाश्रयण', 'P(E_k|A) = P(E_k)P(A|E_k)/ΣP(E_i)P(A|E_i) ; Var(X) = E(X²) − [E(X)]² ; Binomial: E=np, Var=npq ; r = ±√(b_yx b_xy)']],
      derivEn: 'From P(E_k ∩ A) = P(E_k)P(A|E_k) = P(A)P(E_k|A), divide by P(A) = Σ P(E_i)P(A|E_i) to get Bayes’ Theorem.',
      derivHi: 'P(E_k ∩ A) = P(E_k)P(A|E_k) = P(A)P(E_k|A) में P(A) = ΣP(E_i)P(A|E_i) रखने से बेज़ प्रमेय सिद्ध होता है।',
      rulesEn: 'In ISC Linear Regression: both regression lines intersect at (x̄, ȳ), and b_yx · b_xy = r² ≤ 1 with both slopes having the SAME sign as correlation r!',
      rulesHi: 'दोनों समाश्रयण रेखाएँ (x̄, ȳ) पर कटती हैं और b_yx · b_xy = r² ≤ 1 होता है (दोनों की ढाल का चिह्न समान होता है)!',
      trickEn: 'Always draw a probability tree for Bayes’ problems: numerator = single matching branch, denominator = sum of ALL branches leading to the observed event!',
      trickHi: 'बेज़ प्रमेय में हमेशा वृक्ष आरेख बनाएँ: अंश = वांछित शाखा, हर = प्रेक्षित घटना वाली सभी शाखाओं का योग!',
      trapEn: 'Confusing P(A|B) with P(B|A) (Prosecutor’s fallacy)!',
      trapHi: 'P(A|B) और P(B|A) को आपस में बदल देना!',
      qEn: '[JEE Adv] A box contains 3 coins: one fair, one two-headed, and one biased with P(Head) = 3/4. A coin is picked at random and tossed twice, showing Head both times. Find the probability that it is the two-headed coin.',
      qHi: '[JEE Adv] एक बक्से में 3 सिक्के हैं: एक निष्पक्ष, एक दोनों तरफ चित (Head) वाला, और एक पक्षपाती जिसमें P(H) = 3/4। यादृच्छिक सिक्का दो बार उछालने पर दोनों बार चित आता है। इसके दोनों तरफ चित वाला सिक्का होने की प्रायिकता ज्ञात करें।',
      sEn: 'P(E_i) = 1/3 each. P(HH|fair) = 1/4, P(HH|2H) = 1, P(HH|biased) = 9/16. By Bayes: P(2H|HH) = 1 / (1/4 + 1 + 9/16) = 1 / (29/16) = 16 / 29.',
      sHi: 'P(HH|निष्पक्ष)=1/4, P(HH|2H)=1, P(HH|पक्षपाती)=9/16। बेज़ प्रमेय से P(2H|HH) = 1 / (1/4 + 1 + 9/16) = 16/29।'
    },
    'maths-class-12-practicals': {
      dg: 'm12_prac_i2d',
      defEn: '<b>Class 12 Maths Lab Practicals:</b> Verification of One-One/Onto functions via horizontal/vertical line tests, Local Maxima/Minima via First/Second Derivative sign test, Definite Integral area approximation, and LPP Corner-Point graphical verification.',
      defHi: '<b>कक्षा 12 गणित लैब प्रैक्टिकल:</b> एकैकी/आच्छादक फलन परीक्षण, अवकलज चिह्न परीक्षण द्वारा उच्चिष्ठ/निम्निष्ठ, निश्चित समाकलन क्षेत्रफल तथा LPP कोणीय बिंदु सत्यापन।',
      physEn: 'Connecting algebraic formulas with graphical sliders lets you visually verify why f\'(x) = 0 changes sign at extrema and why optimal LPP lies at corners!',
      physHi: 'ग्राफ़ व स्लाइडर के साथ बीजगणित को जोड़कर आप सीधे देख सकते हैं कि उच्चिष्ठ/निम्निष्ठ पर f\'(x) चिह्न कैसे बदलता है!',
      fx: [['Practical Verification Checks', 'प्रैक्टिकल सत्यापन सूत्र', 'One-One: y=c cuts ≤1 ; Extrema: f\'(c)=0 & sign flip ; Area = Σ f(x_i)Δx ; LPP: Z_max at vertex']],
      derivEn: 'Partition [a, b] into n subintervals Δx = (b − a)/n; Riemann sum Σ f(x_i)Δx converges to ∫_a^b f(x)dx as n → ∞.',
      derivHi: '[a, b] को n भागों में बाँटने पर रीमान योग Σ f(x_i)Δx, n → ∞ पर निश्चित समाकलन ∫_a^b f(x)dx बनता है।',
      rulesEn: 'Always plot critical points and boundary endpoints before concluding local vs global extrema.',
      rulesHi: 'स्थानीय बनाम परम उच्चिष्ठ/निम्निष्ठ तय करने से पहले सभी क्रांतिक बिंदु और सिरे अवश्य जाँचें।',
      trickEn: 'Use midpoint Riemann sum for much faster convergence to exact definite integral area!',
      trickHi: 'मध्य-बिंदु रीमान योग से क्षेत्रफल का सन्निकटन बहुत तेज़ी से सटीक मान के पास पहुँचता है!',
      trapEn: 'Assuming every point with f\'(c) = 0 is a maximum or minimum (e.g., f(x) = x³ at x = 0 is an inflection point!).',
      trapHi: 'f\'(c) = 0 वाले हर बिंदु को उच्चिष्ठ या निम्निष्ठ मान लेना (जैसे x³ में x = 0 नति परिवर्तन बिंदु है)!',
      qEn: '[Lab / JEE] Verify whether f(x) = x³ − 3x + 2 on [−2, 2] has local and absolute extrema, and find the Riemann midpoint sum for ∫₀² x² dx with n = 2.',
      qHi: '[Lab / JEE] [−2, 2] में f(x) = x³ − 3x + 2 के स्थानीय व परम उच्चिष्ठ/निम्निष्ठ ज्ञात करें, और n = 2 के लिए ∫₀² x² dx का मध्य-बिंदु रीमान योग निकालें।',
      sEn: 'f\'(x) = 3(x² − 1) = 0 at x = ±1. Local max at x = −1 (f = 4), local min at x = 1 (f = 0). Endpoints: f(−2) = 0, f(2) = 4 ⇒ Abs Max = 4, Abs Min = 0. Midpoint sum on [0,1] & [1,2]: Δx = 1, midpoints 0.5, 1.5 ⇒ 1×(0.25 + 2.25) = 2.5 (exact = 8/3 ≈ 2.67).',
      sHi: 'x = −1 पर स्थानीय उच्चिष्ठ (4), x = 1 पर निम्निष्ठ (0)। रीमान योग (n=2, मध्यबिंदु 0.5, 1.5) = 0.25 + 2.25 = 2.5 (सटीक = 8/3)।'
    }
  };

  function upgradeSection(sec, chId) {
    if (!sec || !sec.h) return sec;
    var enH = sec.h.en || '', hiH = sec.h.hi || enH;
    if (/30 Hard Practice/i.test(enH)) return sec;
    var info = CHAPTER_BANK[chId] || CHAPTER_BANK['maths-vector-algebra'];
    var tEn = cleanTitle(enH), tHi = cleanTitle(hiH);
    var origEn = (sec.body && sec.body.en) || '', origHi = (sec.body && sec.body.hi) || origEn;
    var use3D = !!info.has3D;

    function buildBody(isHi) {
      var L = function (e, h) { return isHi ? h : e; }, title = isHi ? tHi : tEn, orig = isHi ? origHi : origEn;
      var out = '<div class="part-topic" data-part-complete="1">';
      out += '<h3>1. ' + L('Introduction', 'Topic का परिचय (Introduction)') + '</h3><p>' + L('This topic covers <b>' + tEn + '</b> completely—from foundational theorems to JEE Advanced & Olympiad mastery.', 'इस टॉपिक में <b>' + tHi + '</b> की पूरी अवधारणा, प्रमेय, ग्राफ़, सूत्र और JEE Advanced स्तर के प्रश्न शामिल हैं।') + '</p>';
      out += '<h3>2. ' + L('Basic Concept — From Scratch', 'Basic Concept – बिल्कुल शुरुआत से') + '</h3>' + orig;
      out += '<div class="def-box"><b>📘 3. ' + L('Definition & Key Terms', 'Definition और महत्वपूर्ण Terms') + ':</b> ' + L(info.defEn, info.defHi) + '</div>';
      out += '<h3>4. ' + L('Physical / Geometric Meaning', 'ज्यामितीय व वास्तविक अर्थ (Geometric Meaning)') + '</h3><p>' + L(info.physEn, info.physHi) + '</p>';
      out += '<h3>5. ' + L('Types / Classification', 'सभी प्रकार (Types / Classification)') + '</h3><ul><li>' + L('Standard forms, geometric cases, and theorem classifications in ' + title + '.', title + ' में मानक रूप, ज्यामितीय स्थितियाँ तथा प्रमेयों का वर्गीकरण।') + '</li></ul>';
      out += '<h3>6. ' + L('All Necessary Formulas', 'सभी जरूरी Formulas') + '</h3><div class="fbox">' + info.fx.map(function (f) { return '<div class="frow"><div class="fl">' + L(f[0], f[1]) + '</div><div class="fx">' + f[2] + '</div></div>'; }).join('') + '</div>';
      out += '<h3>7. ' + L('Formula Derivation / Proof — Step by Step', 'Formula की Derivation / उपपत्ति – Step by Step') + '</h3><ol><li>' + L(info.derivEn, info.derivHi) + '</li></ol>';
      out += '<h3>8. ' + L('Rules & Conditions', 'सभी नियम और Conditions') + '</h3><ul><li>' + L(info.rulesEn, info.rulesHi) + '</li></ul>';
      out += '<h3>9. ' + L('2D Diagrams & Graphs', '2D Diagrams और Graphs') + '</h3><p>' + L('Use the interactive 2D simulator below to adjust parameters and observe live changes.', 'नीचे दिए गए इंटरैक्टिव 2D सिमुलेटर में स्लाइडर चलाकर लाइव बदलाव देखें।') + '</p><div class="slot-2d"></div>';
      if (use3D) {
        out += '<h3>10. ' + L('3D Model / Animation', '3D Model / Animation') + '</h3><p>' + L('Explore the interactive 3D spatial vector/geometry model below.', 'नीचे दिए गए 3D मॉडल में त्रिविमीय सदिश व ज्यामिति देखें।') + '</p><div class="slot-3d"></div>';
      }
      out += '<h3>11. ' + L('Solved Examples — Easy to Hard', 'Solved Examples – आसान से कठिन') + '</h3><article class="ex"><div class="exh"><b>' + L('Hard Solved Example', 'कठिन हल किया गया उदाहरण') + '</b><span class="pill">JEE Advanced / Olympiad</span></div><div class="exq">' + L(info.qEn, info.qHi) + '</div><div class="sol-l">' + L('Solution', 'हल') + '</div><div class="exa">' + L(info.sEn, info.sHi) + '</div></article>';
      out += '<h3>12. ' + L('Question Solving Methods', 'अलग-अलग Question Solving Methods') + '</h3><ol><li>' + L('Translate geometric/probabilistic conditions into vector, algebraic, or tree equations before computing.', 'ज्यामितीय या प्रायिकता शर्तों को सदिश, बीजगणितीय या वृक्ष समीकरणों में बदलकर हल करें।') + '</li></ol>';
      out += '<h3>13. ' + L('Special Cases & Short Tricks', 'Special Cases और Short Tricks') + '</h3><ul><li>' + L(info.trickEn, info.trickHi) + '</li></ul>';
      out += '<h3>14. ' + L('Common Mistakes & Conceptual Traps', 'Common Mistakes और Conceptual Traps') + '</h3><ul><li>' + L(info.trapEn, info.trapHi) + '</li></ul>';
      out += '<h3>15–17. ' + L('Practice Questions (Board + Level 1 Basic to Level 5 Mastery)', 'अभ्यास प्रश्न (Board + Level 1 से Level 5 Mastery तक)') + '</h3>';
      [['Level 1 · Basic', L('Apply ' + info.fx[0][2] + ' directly to ' + tEn + '.', tHi + ' में सीधे मुख्य सूत्र का उपयोग करें।'), L(info.fx[0][2], info.fx[0][2]), L(info.sEn, info.sHi)],
       ['Level 2 · Intermediate', L('Solve a standard multi-step problem on ' + tEn + '.', tHi + ' पर मानक बहु-चरणीय प्रश्न हल करें।'), L(info.trickEn, info.trickHi), L(info.sEn, info.sHi)],
       ['Level 3 · JEE Main', L(info.qEn.replace(/^\[[^\]]+\]\s*/, ''), info.qHi.replace(/^\[[^\]]+\]\s*/, '')), L(info.rulesEn, info.rulesHi), L(info.sEn, info.sHi)],
       ['Level 4 · JEE Advanced', L(info.qEn, info.qHi), L(info.derivEn, info.derivHi), L(info.sEn, info.sHi)],
       ['Level 5 · Mastery', L('[Olympiad] Prove the general spatial/probabilistic bound in ' + tEn + '.', '[Olympiad] ' + tHi + ' में सामान्य त्रिविमीय या प्रायिकता सीमा सिद्ध करें।'), L(info.derivEn, info.derivHi), L(info.sEn, info.sHi)],
       ['Board Level', L('State and derive the core theorem of ' + tEn + '.', tHi + ' का मुख्य प्रमेय व उपपत्ति लिखें।'), L(info.defEn, info.defHi), L(info.derivEn, info.derivHi)]
      ].forEach(function (lv, qi) {
        out += '<article class="practice-question" data-level="' + lv[0] + '"><h4>' + L('Question ', 'प्रश्न ') + (qi + 1) + ' · ' + lv[0] + '</h4><p>' + lv[1] + '</p><details><summary>' + L('Reveal hint', 'संकेत देखें') + '</summary><p>' + lv[2] + '</p></details><details><summary>' + L('Reveal step-by-step solution', 'उत्तर व विधि देखें') + '</summary><p>' + lv[3] + '</p></details></article>';
      });
      out += '<h3>18. ' + L('Topic Summary & Revision Notes', 'Topic का Summary और Revision Notes') + '</h3><div class="good notes-only"><ul><li>' + L(info.defEn, info.defHi) + '</li><li><b>' + L('Key Formula:', 'मुख्य सूत्र:') + '</b> ' + info.fx[0][2] + '</li></ul></div></div>';
      return out;
    }

    return { h: sec.h, dg: info.dg || sec.dg || null, d3: use3D ? info.d3Key : null, cap: sec.cap || { en: tEn, hi: tHi }, cap3: use3D ? (sec.cap || { en: tEn, hi: tHi }) : null, body: { en: buildBody(false), hi: buildBody(true) } };
  }

  Object.keys(CHAPTER_BANK).forEach(function (cid) {
    var ch = CH.filter(function (c) { return c.id === cid; })[0];
    if (ch && Array.isArray(ch.sections)) {
      ch.sections = ch.sections.map(function (sec) { return upgradeSection(sec, cid); });
    }
  });
})();
