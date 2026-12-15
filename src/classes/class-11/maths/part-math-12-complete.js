// Class 12 + Olympiad Mathematics Complete Upgrade (All 17 Chapters, 355+ Topics)
// Preserves ALL original topic titles in exact order with the 18-point structure,
// hard JEE Advanced / Olympiad solved examples & 5-level questions, interactive 2D sliders,
// and selective 3D models ONLY on Vector Algebra and 3D Geometry.
(function () {
  'use strict';
  var CH = window.VENU_CHAPTERS_DATA || [];
  var DG = window.VENU_DG || {};

  DG['math_venn_i2d'] = '<div class="i2d" data-i2d="math_venn_2d"></div>';
  DG['math_itf_i2d'] = '<div class="i2d" data-i2d="math_itf_2d"></div>';
  DG['math_trig_i2d'] = '<div class="i2d" data-i2d="trig_circle_2d"></div>';
  DG['math_calc_i2d'] = '<div class="i2d" data-i2d="math_calc_2d"></div>';
  DG['math_lpp_i2d'] = '<div class="i2d" data-i2d="math_lpp_2d"></div>';

  function cleanTitle(str) {
    return String(str || '').replace(/^\d+(?:\.\d+)*\.?\s*/, '').replace(/\s*—\s*अवधारणा$/, '').trim();
  }

  var BANK = {
    'maths-basic-bridge-12': {
      dg: 'math_calc_i2d',
      defEn: '<b>Class 12 Bridge:</b> Consolidation of Domain/Range, Trig Transformations, Logarithms, and Fundamental Calculus before Class 12 Core.',
      defHi: '<b>कक्षा 12 ब्रिज:</b> कक्षा 12 से पहले प्रांत/परिसर, त्रिकोणमिति, लघुगणक और मूल कलन का समेकन।',
      physEn: 'Every Class 12 chapter (ITF, Continuity, Integration, DE) relies on fast sign-scheme analysis and standard limits/derivatives.',
      physHi: 'कक्षा 12 के हर अध्याय (ITF, अवकलनीयता, समाकलन, अवकल समीकरण) में चिह्न-योजना व मानक सूत्र आधार बनते हैं।',
      fx: [['Bridge Core', 'मुख्य ब्रिज सूत्र', 'log_a b = ln b / ln a ; e^{ln x} = x ; a^{log_a x} = x ; sin 2x = 2tan x/(1+tan²x)']],
      derivEn: 'Use change-of-base log_a b = ln b / ln a and logarithmic differentiation for f(x)^{g(x)}.',
      derivHi: 'आधार परिवर्तन log_a b = ln b / ln a तथा लघुगणकीय अवकलन का उपयोग करें।',
      rulesEn: 'Always enforce log argument > 0 and base > 0, base ≠ 1.',
      rulesHi: 'लघुगणक में सदैव तर्क > 0 तथा आधार > 0, आधार ≠ 1 रखें।',
      trickEn: 'In f(x)^{g(x)} = 1, check THREE cases: f(x) = 1, OR (g(x) = 0 with f(x) ≠ 0), OR (f(x) = −1 with g(x) even)!',
      trickHi: 'f(x)^{g(x)} = 1 में हमेशा 3 स्थितियाँ जाँचें: f=1, या g=0 (f≠0), या f=−1 (g सम)!',
      trapEn: 'Missing the f(x) = −1 with even exponent case in exponential equations!',
      trapHi: 'f(x) = −1 व सम घात वाली तीसरी स्थिति को छोड़ देना!',
      qEn: '[JEE Adv] Find the sum of all real solutions of (x² − 5x + 5)^{x² + 4x − 60} = 1.',
      qHi: '[JEE Adv] (x² − 5x + 5)^{x² + 4x − 60} = 1 के सभी वास्तविक हलों का योग ज्ञात करें।',
      sEn: 'Case 1: x²−5x+5 = 1 ⇒ x = 1, 4. Case 2: x²+4x−60 = 0 ⇒ x = 6, −10 (base ≠ 0). Case 3: x²−5x+5 = −1 ⇒ x = 2, 3; exponent at x=2 is −48 (even, valid!), at x=3 is −39 (odd, reject!). Sum = 1 + 4 + 6 − 10 + 2 = 3.',
      sHi: 'स्थिति 1: x=1,4; स्थिति 2: x=6,−10; स्थिति 3: x=2 (सम घात, मान्य), x=3 (विषम, अमान्य)। योग = 1+4+6−10+2 = 3।'
    },
    'maths-relations-and-functions': {
      dg: 'math_venn_i2d',
      defEn: '<b>Equivalence Relation:</b> Reflexive ((a,a)∈R), Symmetric ((a,b)∈R⇒(b,a)∈R), and Transitive. <b>Bijection:</b> Both One-One (Injective) and Onto (Surjective: Range = Codomain) ⇒ Invertible!',
      defHi: '<b>तुल्यता संबंध:</b> स्वतुल्य, सममित व संक्रामक। <b>एकैकी आच्छादक:</b> जो एकैकी व आच्छादक दोनों हो—यही व्युत्क्रमणीय होता है!',
      physEn: 'A strictly monotonic (always increasing or decreasing) continuous function on [a, b] is ALWAYS one-one!',
      physHi: 'निरंतर वर्धमान या ह्रासमान फलन सदैव एकैकी होता है; f\'(x) ≥ 0 या f\'(x) ≤ 0 से इसकी तुरंत जाँच होती है!',
      fx: [['Counting Relations & Functions', 'संबंध व फलन गणना', 'Reflexive: 2^{n²−n} ; Symmetric: 2^{n(n+1)/2} ; Bijections(n→n): n! ; Onto(m→2): 2^m − 2']],
      derivEn: 'By Principle of Inclusion–Exclusion, total onto functions from m-element set to n-element set = Σ_{k=0}^n (−1)^k ^nC_k (n − k)^m.',
      derivHi: 'समावेशन–अपवर्जन से m अवयवों से n अवयवों पर कुल आच्छादक फलन = Σ (−1)^k ^nC_k (n−k)^m।',
      rulesEn: 'f(x) and f⁻¹(x) are mirror images in the line y = x, so any intersection of f and f⁻¹ that lies on y = x satisfies f(x) = x!',
      rulesHi: 'f(x) व f⁻¹(x) रेखा y = x के सापेक्ष दर्पण प्रतिबिंब होते हैं।',
      trickEn: 'Number of Equivalence Relations on a set of n elements = Bell Number B_n: B₁=1, B₂=2, B₃=5, B₄=15, B₅=52!',
      trickHi: 'n अवयवों पर कुल तुल्यता संबंध = बेल संख्या B_n (B₃=5, B₄=15, B₅=52)!',
      trapEn: 'Thinking f(x) = x + sin x is many-one because sin x oscillates—its derivative 1 + cos x ≥ 0 is strictly increasing, so it is a BIJECTION R → R!',
      trapHi: 'f(x) = x + sin x को बहु-एक मान लेना—चूँकि f\'(x) = 1 + cos x ≥ 0, यह एकैकी आच्छादक है!',
      qEn: '[JEE Adv] Let f : R → R be defined by f(x) = x³ + x + 1 + sin(πx/2)? Simpler: f(x) = x³ + 2x + sin x + cos x. Check whether f is invertible, and find the number of onto functions from {1,2,3,4,5} to {a,b,c}.',
      qHi: '[JEE Adv] जाँचें कि f(x) = x³ + 2x + sin x + cos x व्युत्क्रमणीय है या नहीं, तथा {1,2,3,4,5} से {a,b,c} पर कुल आच्छादक फलनों की संख्या ज्ञात करें।',
      sEn: 'f\'(x) = 3x² + 2 + cos x − sin x ≥ 2 − √2 > 0 ∀ x ∈ R ⇒ strictly increasing & continuous with range R ⇒ Bijection ⇒ Invertible! Onto functions (5→3): 3⁵ − 3(2⁵) + 3(1⁵) = 243 − 96 + 3 = 150.',
      sHi: 'f\'(x) = 3x² + 2 + cos x − sin x ≥ 2 − √2 > 0 ⇒ निरंतर वर्धमान व परिसर R ⇒ व्युत्क्रमणीय! आच्छादक फलन = 3⁵ − 3(2⁵) + 3(1⁵) = 150।'
    },
    'maths-inverse-trigonometric-functions': {
      dg: 'math_itf_i2d',
      defEn: '<b>Principal Value Ranges:</b> sin⁻¹x ∈ [−π/2, π/2], cos⁻¹x ∈ [0, π], tan⁻¹x ∈ (−π/2, π/2). <b>Complementary Identities:</b> sin⁻¹x + cos⁻¹x = π/2, tan⁻¹x + cot⁻¹x = π/2, sec⁻¹x + cosec⁻¹x = π/2.',
      defHi: '<b>मुख्य मान शाखाएँ:</b> sin⁻¹x ∈ [−π/2, π/2], cos⁻¹x ∈ [0, π], tan⁻¹x ∈ (−π/2, π/2)। <b>पूरक सूत्र:</b> sin⁻¹x + cos⁻¹x = π/2।',
      physEn: 'sin⁻¹(sin x) is NOT always x—it is a periodic sawtooth wave equal to x ONLY when x ∈ [−π/2, π/2]!',
      physHi: 'sin⁻¹(sin x) हमेशा x नहीं होता—यह केवल x ∈ [−π/2, π/2] में ही x के बराबर होता है!',
      fx: [['ITF Identities', 'प्रतिलोम त्रिकोणमिति सूत्र', 'tan⁻¹x + tan⁻¹y = tan⁻¹[(x+y)/(1−xy)] (xy<1) ; + π if x>0,y>0,xy>1 ; 2tan⁻¹x = sin⁻¹[2x/(1+x²)]']],
      derivEn: 'Let α = tan⁻¹x, β = tan⁻¹y: tan(α+β) = (x+y)/(1−xy). Adjust by +π when α + β > π/2 (i.e., x > 0, y > 0, xy > 1).',
      derivHi: 'tan(α+β) सूत्र में जब α+β > π/2 (xy > 1, x,y > 0) हो, तो मुख्य शाखा में लाने हेतु +π जोड़ते हैं।',
      rulesEn: 'For xy > 1 (with x, y > 0), ALWAYS add π to tan⁻¹[(x+y)/(1−xy)]!',
      rulesHi: 'यदि x, y > 0 और xy > 1 हो, तो tan⁻¹[(x+y)/(1−xy)] में +π जोड़ना अनिवार्य है!',
      trickEn: 'Telescopic ITF series: write tan⁻¹[1/(1 + r + r²)] = tan⁻¹(r + 1) − tan⁻¹(r) directly!',
      trickHi: 'टेलीस्कोपिक श्रेणी tan⁻¹[1/(1 + r + r²)] को सीधे tan⁻¹(r+1) − tan⁻¹(r) लिखकर हल करें!',
      trapEn: 'Writing tan⁻¹(2) + tan⁻¹(3) = tan⁻¹(−1) = −π/4 (wrong—two positive angles cannot sum to a negative angle! Correct: π − π/4 = 3π/4)!',
      trapHi: 'tan⁻¹(2) + tan⁻¹(3) = −π/4 लिख देना—दो धनात्मक कोणों का योग ऋणात्मक नहीं हो सकता (सही: 3π/4)!',
      qEn: '[JEE Adv] Find the sum of the infinite series Σ_{r=1}^∞ tan⁻¹ [ 2 / (r² + r + 2) ]? Better: Σ_{r=1}^∞ tan⁻¹ [ 1 / (2r²) ].',
      qHi: '[JEE Adv] अनंत श्रेणी Σ_{r=1}^∞ tan⁻¹ [ 1 / (2r²) ] का योग ज्ञात करें।',
      sEn: 'Multiply numerator & denominator by 2: 2/(4r²) = [(2r+1) − (2r−1)] / [1 + (2r+1)(2r−1)] ⇒ T_r = tan⁻¹(2r+1) − tan⁻¹(2r−1). Telescoping from r=1 to ∞: tan⁻¹(∞) − tan⁻¹(1) = π/2 − π/4 = π/4.',
      sHi: '2/(4r²) = [(2r+1)−(2r−1)] / [1+(2r+1)(2r−1)] ⇒ T_r = tan⁻¹(2r+1) − tan⁻¹(2r−1) ⇒ योग = π/2 − π/4 = π/4।'
    },
    'maths-matrices': {
      dg: 'math_lpp_2d',
      defEn: '<b>Matrix Algebra:</b> (AB)^T = B^T A^T; (AB)⁻¹ = B⁻¹ A⁻¹. <b>Symmetric:</b> A^T = A; <b>Skew-Symmetric:</b> A^T = −A (diagonal = 0, odd-order det = 0). <b>Inverse:</b> A⁻¹ = adj(A) / |A| (|A| ≠ 0).',
      defHi: '<b>आव्यूह बीजगणित:</b> (AB)^T = B^T A^T, (AB)⁻¹ = B⁻¹ A⁻¹। <b>सममित:</b> A^T = A; <b>विषम-सममित:</b> A^T = −A। <b>व्युत्क्रम:</b> A⁻¹ = adj(A)/|A|।',
      physEn: 'Matrix multiplication is NON-COMMUTATIVE (AB ≠ BA in general), and AB = 0 does NOT imply A = 0 or B = 0!',
      physHi: 'आव्यूह गुणन क्रमविनिमेय नहीं होता (AB ≠ BA), और AB = 0 होने पर भी A ≠ 0, B ≠ 0 हो सकते हैं!',
      fx: [['Adjoint & Cayley–Hamilton', 'सहखंडज व केली–हैमिल्टन', 'A · adj(A) = |A| I ; |adj(A)| = |A|^{n−1} ; adj(adj A) = |A|^{n−2} A ; det(kA) = k^n det(A)']],
      derivEn: 'Taking det of A · adj(A) = |A| I_n gives |A| · |adj(A)| = |A|^n ⇒ |adj(A)| = |A|^{n−1}.',
      derivHi: 'A · adj(A) = |A| I_n का सारणिक लेने पर |adj(A)| = |A|^{n−1} सिद्ध होता है।',
      rulesEn: 'Every square matrix A satisfies its own characteristic equation det(A − λI) = 0 (Cayley–Hamilton Theorem)!',
      rulesHi: 'प्रत्येक वर्ग आव्यूह अपने अभिलाक्षणिक समीकरण det(A − λI) = 0 को संतुष्ट करता है (केली–हैमिल्टन प्रमेय)!',
      trickEn: 'For a 2×2 matrix [[a, b], [c, d]], characteristic equation is λ² − (Tr A)λ + |A| = 0; and adj(A) swaps a↔d and negates b, c!',
      trickHi: '2×2 आव्यूह का अभिलाक्षणिक समीकरण सीधे λ² − (Tr A)λ + |A| = 0 होता है!',
      trapEn: 'Writing det(kA) = k det(A) instead of k^n det(A) for an n×n matrix!',
      trapHi: 'n×n आव्यूह के लिए det(kA) = k det(A) लिख देना—सही मान k^n det(A) है!',
      qEn: '[JEE Adv] If A is a 3×3 matrix such that |A| = 2, find |adj(2 adj(A⁻¹))|.',
      qHi: '[JEE Adv] यदि A एक 3×3 आव्यूह है जहाँ |A| = 2, तो |adj(2 adj(A⁻¹))| का मान ज्ञात करें।',
      sEn: '|A⁻¹| = 1/2 ⇒ |adj(A⁻¹)| = (1/2)^{3−1} = 1/4. Multiply by 2 (order 3): |2 adj(A⁻¹)| = 2³ (1/4) = 2. Outer adj: |adj(B)| = |B|^{3−1} = 2² = 4.',
      sHi: '|adj(A⁻¹)| = (1/2)² = 1/4 ⇒ |2 adj(A⁻¹)| = 2³(1/4) = 2 ⇒ |adj(2 adj(A⁻¹))| = 2² = 4।'
    },
    'maths-determinants': {
      dg: 'math_lpp_2d',
      defEn: '<b>Determinant:</b> Scalar value associated with a square matrix. <b>Cramer’s Rule:</b> x = Δ₁/Δ, y = Δ₂/Δ, z = Δ₃/Δ. Consistent with infinitely many solutions if Δ = Δ₁ = Δ₂ = Δ₃ = 0 (unless planes are parallel).',
      defHi: '<b>सारणिक:</b> वर्ग आव्यूह से जुड़ा अदिश मान। <b>क्रेमर नियम:</b> x = Δ₁/Δ आदि। यदि Δ = 0 और कोई Δ_i ≠ 0, तो कोई हल नहीं (असंगत)।',
      physEn: 'Area of triangle with vertices (x_i, y_i) is ½ |det|; three points are collinear iff det = 0!',
      physHi: 'सारणिक के आधे मापांक से त्रिभुज का क्षेत्रफल मिलता है; तीन बिंदु संरेख होते हैं यदि सारणिक = 0 हो!',
      fx: [['Determinant Properties', 'सारणिक गुणधर्म', 'Row/Col swap ⇒ sign flip ; det(AB) = det(A)det(B) ; Vandermonde: (a−b)(b−c)(c−a)']],
      derivEn: 'Swapping two rows reverses sign; identical/proportional rows make det = 0; R_i → R_i + k R_j leaves det unchanged.',
      derivHi: 'दो पंक्तियाँ बदलने पर चिह्न पलटता है; R_i → R_i + k R_j से सारणिक का मान अपरिवर्तित रहता है।',
      rulesEn: 'To differentiate a determinant D(x), differentiate ONE row (or column) at a time and sum the n determinants!',
      rulesHi: 'सारणिक D(x) का अवकलन करते समय एक बार में केवल एक ही पंक्ति (या स्तंभ) का अवकलन कर सभी को जोड़ते हैं!',
      trickEn: 'In symmetric determinant problems, check R₁ → R₁ + R₂ + R₃ first or substitute simple values (a=1, b=2, c=3) for MCQ elimination!',
      trickHi: 'चक्रीय सारणिक में पहले R₁ → R₁ + R₂ + R₃ आज़माएँ या (a−b)(b−c)(c−a) गुणनखंड देखें!',
      trapEn: 'Assuming Δ = Δ₁ = Δ₂ = Δ₃ = 0 ALWAYS guarantees infinitely many solutions—three parallel planes also have all Δ = 0 yet ZERO solutions!',
      trapHi: 'Δ = Δ₁ = Δ₂ = Δ₃ = 0 पर हमेशा अनंत हल मान लेना—समानांतर तलों में कोई हल नहीं होता!',
      qEn: '[JEE Adv] Find the value of k for which the system x + y + z = 2, 2x + y − z = 3, 3x + 2y + kz = 5 has infinitely many solutions, and also evaluate the system’s homogeneous determinant when k = 0.',
      qHi: '[JEE Adv] k के किस मान के लिए निकाय x + y + z = 2, 2x + y − z = 3, 3x + 2y + kz = 5 के अनंत हल होंगे?',
      sEn: 'Notice Eq(1) + Eq(2) = 3x + 2y + 0z = 5! Comparing with Eq(3): if k = 0, Eq(3) is identical to Eq(1) + Eq(2) (dependent planes intersecting in a line) ⇒ infinitely many solutions at k = 0! Check Δ at k=0: det = 0.',
      sHi: 'समीकरण (1) + (2) = 3x + 2y = 5! अतः k = 0 पर तीसरा समीकरण पहले दो का योग है, जिससे अनंत हल प्राप्त होते हैं।'
    },
    'maths-continuity-and-differentiability': {
      dg: 'math_calc_i2d',
      defEn: '<b>Continuity at c:</b> lim_{x→c⁻} f(x) = lim_{x→c⁺} f(x) = f(c). <b>Differentiability at c:</b> LHD = RHD (finite) ⇒ NO sharp corners or vertical tangents! Differentiable ⇒ Continuous (converse not always true).',
      defHi: '<b>सांतत्य:</b> LHL = RHL = f(c)। <b>अवकलनीयता:</b> LHD = RHD (परिमित) ⇒ कोई तीखा कोना नहीं! अवकलनीय ⇒ संतत।',
      physEn: 'Rolle’s Theorem: continuous on [a,b], differentiable on (a,b), f(a)=f(b) ⇒ ∃ c ∈ (a,b) with f\'(c) = 0. LMVT: f\'(c) = [f(b)−f(a)]/(b−a).',
      physHi: 'रोले व मध्यमान प्रमेय (LMVT) वक्र पर कम से कम एक बिंदु पर स्पर्शरेखा की ढाल को जीवा की ढाल के बराबर सिद्ध करते हैं!',
      fx: [['Differentiation Rules', 'अवकलन व मध्यमान सूत्र', 'd/dx[f(g(x))] = f\'(g(x))g\'(x) ; dy/dx = (dy/dt)/(dx/dt) ; d²y/dx² = d/dt(dy/dx) / (dx/dt)']],
      derivEn: 'Chain rule from Δy/Δx = (Δy/Δu)(Δu/Δx) as Δx → 0; implicit & logarithmic differentiation handle y^x = x^y.',
      derivHi: 'शृंखला नियम Δy/Δx = (Δy/Δu)(Δu/Δx) से संयोजित फलनों का अवकलन प्राप्त होता है।',
      rulesEn: 'To test differentiability of |g(x)|: it fails ONLY at roots of g(x) = 0 where g\'(root) ≠ 0 (simple roots)! Repeated roots (g(x) = (x−a)²) stay differentiable!',
      rulesHi: '|g(x)| केवल g(x) = 0 के सरल (odd-power) मूलों पर अनवकलनीय होता है; पुनरावृत्त मूल पर अवकलनीय रहता है!',
      trickEn: 'If f(x) is differentiable at x = c with f(c) = 0, then |f(x)|·h(x) is differentiable at c if h(c) = 0 as well!',
      trickHi: 'यदि f(c) = 0 और h(c) = 0 हो, तो |f(x)|·h(x) बिंदु x = c पर अवकलनीय हो जाता है!',
      trapEn: 'Checking LHD/RHD by differentiating piecewise branches without first verifying continuity at x = c!',
      trapHi: 'बिना सांतत्य (LHL=RHL=f(c)) जाँचे सीधे शाखाओं का अवकलन कर अवकलनीयता घोषित कर देना!',
      qEn: '[JEE Adv] Let f(x) = |x − 1|·(|x − 2| + x − 2) + cos|x|. Find all points where f(x) is NOT differentiable.',
      qHi: '[JEE Adv] फलन f(x) = |x − 1|·(|x − 2| + x − 2) + cos|x| किन बिंदुओं पर अवकलनीय नहीं है?',
      sEn: 'cos|x| = cos x is differentiable everywhere! For x < 2, |x − 2| + x − 2 = 0, so the first term is identically 0 for x ≤ 2 (differentiable at x = 1!). At x = 2: for x < 2, first term is 0 (LHD = 0); for x > 2, first term is 2(x−1)(x−2) whose derivative at x=2⁺ is 2(1) = 2 ≠ 0! Thus f is non-differentiable ONLY at x = 2.',
      sHi: 'cos|x| = cos x सर्वत्र अवकलनीय है। x ≤ 2 पर प्रथम पद 0 है (अतः x=1 पर अवकलनीय), जबकि x=2 पर LHD=0 व RHD=2 ⇒ केवल x = 2 पर अनवकलनीय!'
    },
    'maths-applications-of-derivatives': {
      dg: 'math_calc_i2d',
      defEn: '<b>Monotonicity:</b> f\'(x) > 0 ⇒ Strictly Increasing; f\'(x) < 0 ⇒ Strictly Decreasing. <b>Local Extrema:</b> f\'(c) = 0 (or DNE): f\'\'(c) > 0 ⇒ Local Min; f\'\'(c) < 0 ⇒ Local Max. <b>Tangent/Normal:</b> m_T = f\'(x₁), m_N = −1/f\'(x₁).',
      defHi: '<b>एकदिष्टता:</b> f\'(x) > 0 ⇒ वर्धमान; f\'(x) < 0 ⇒ ह्रासमान। <b>उच्चिष्ठ/निम्निष्ठ:</b> f\'(c)=0 पर f\'\'(c) < 0 (उच्चिष्ठ), f\'\'(c) > 0 (निम्निष्ठ)।',
      physEn: 'Global max/min on closed [a, b] MUST check endpoints f(a), f(b) as well as all interior critical points!',
      physHi: 'संवृत अंतराल [a, b] पर निरपेक्ष उच्चिष्ठ/निम्निष्ठ के लिए सिरों f(a) व f(b) की जाँच अनिवार्य है!',
      fx: [['AOD & Rate of Change', 'अवकलज अनुप्रयोग', 'Tangent: y−y₁ = f\'(x₁)(x−x₁) ; Subtangent = |y/m| ; Subnormal = |ym| ; Δy ≈ f\'(x)Δx']],
      derivEn: 'By Taylor expansion f(c+h) ≈ f(c) + f\'(c)h + ½ f\'\'(c)h², at f\'(c)=0 the sign of f\'\'(c) dictates whether f(c+h) > f(c) (Min) or < f(c) (Max).',
      derivHi: 'f\'(c) = 0 पर टेलर प्रसार f(c+h) − f(c) ≈ ½ f\'\'(c) h² से द्वितीय अवकलज परीक्षण सिद्ध होता है।',
      rulesEn: 'If f\'\'(c) = 0, use the First Derivative Sign Change Test (or check higher derivatives)!',
      rulesHi: 'यदि f\'\'(c) = 0 आए, तो प्रथम अवकलज चिह्न-परिवर्तन परीक्षण का उपयोग करें!',
      trickEn: 'Inscribed cylinder of max volume inside a cone of height H: cylinder height = H/3, max volume = (4/9) V_cone! Inside a sphere of radius R: cylinder height = 2R/√3!',
      trickHi: 'शंकु के भीतर अधिकतम आयतन के बेलन की ऊँचाई H/3 (आयतन 4/9 गुना) होती है, और गोले के भीतर 2R/√3!',
      trapEn: 'Saying f(x) = x³ has a local extremum at x = 0 just because f\'(0) = 0 (it is an inflection point)!',
      trapHi: 'f\'(0) = 0 देखकर x = 0 पर उच्चिष्ठ/निम्निष्ठ मान लेना—x³ में x=0 नति-परिवर्तन बिंदु है!',
      qEn: '[JEE Adv] Find the volume of the largest right circular cone that can be inscribed in a sphere of radius R.',
      qHi: '[JEE Adv] R त्रिज्या के गोले के भीतर निहित सबसे बड़े लंब वृत्तीय शंकु का आयतन ज्ञात करें।',
      sEn: 'Let cone center-to-base distance be x: height h = R + x, base radius r² = R² − x². Volume V = (π/3)(R² − x²)(R + x). Set dV/dx = 0 ⇒ (R + x)(−2x) + (R² − x²) = 0 ⇒ 3x² + 2Rx − R² = 0 ⇒ x = R/3. Thus h = 4R/3, r² = 8R²/9, V_max = (32/81) π R³ = (8/27) V_sphere.',
      sHi: 'शंकु की ऊँचाई h = R+x व r² = R²−x² से dV/dx = 0 रखने पर x = R/3 ⇒ अधिकतम आयतन V_max = (8/27) × (गोले का आयतन)।'
    },
    'maths-integrals': {
      dg: 'math_calc_i2d',
      defEn: '<b>Indefinite Integral:</b> ∫ f(x)dx = F(x) + C. <b>Definite Integral:</b> ∫_a^b f(x)dx = F(b) − F(a). <b>King’s Property:</b> ∫_a^b f(x)dx = ∫_a^b f(a + b − x)dx. <b>Leibniz Rule:</b> d/dx ∫_{g(x)}^{h(x)} f(t)dt = f(h(x))h\'(x) − f(g(x))g\'(x).',
      defHi: '<b>निश्चित समाकलन:</b> ∫_a^b f(x)dx = F(b)−F(a)। <b>किंग प्रगुण:</b> ∫_a^b f(x)dx = ∫_a^b f(a+b−x)dx। <b>लाइबनिट्ज़ नियम:</b> d/dx ∫_g^h f(t)dt = f(h)h\' − f(g)g\'।',
      physEn: '∫ e^x [f(x) + f\'(x)] dx = e^x f(x) + C and King’s Property solve the majority of JEE definite & indefinite integrals!',
      physHi: '∫ e^x[f(x)+f\'(x)]dx = e^x f(x) + C तथा किंग प्रगुण (a+b−x) JEE समाकलन के सबसे शक्तिशाली अस्त्र हैं!',
      fx: [['Integration & Walli’s', 'समाकलन व वालिस सूत्र', '∫_0^{π/2} sin^m x cos^n x dx = [(m−1)(m−3)..(n−1)(n−3)..] / [(m+n)(m+n−2)..] × (π/2 if both even)']],
      derivEn: 'Substitute u = a + b − x in ∫_a^b f(x)dx: du = −dx, limits swap b → a, restoring ∫_a^b f(a + b − x)dx.',
      derivHi: 'u = a + b − x प्रतिस्थापित करने पर सीमाएँ पलटकर ∫_a^b f(a+b−x)dx (किंग प्रगुण) प्राप्त होता है।',
      rulesEn: 'For ∫_{-a}^a f(x)dx: equals 0 if f(x) is ODD, and 2∫_0^a f(x)dx if f(x) is EVEN!',
      rulesHi: 'सममित सीमा [−a, a] में विषम फलन का समाकलन 0 और सम फलन का 2∫_0^a f(x)dx होता है!',
      trickEn: 'Limit of a sum: lim_{n→∞} (1/n) Σ_{r=1}^n f(r/n) = ∫_0^1 f(x) dx!',
      trickHi: 'श्रेणी की सीमा lim (1/n) Σ f(r/n) को सीधे ∫_0^1 f(x) dx में बदलें!',
      trapEn: 'Forgetting |x| in ∫(1/x)dx = ln|x| + C, or applying ∫_0^π f(sin x)dx without checking symmetry f(π−x) = f(x)!',
      trapHi: 'असमान फलनों पर बिना सममिति जाँचे 2∫_0^{a} लगा देना!',
      qEn: '[JEE Adv] Evaluate I = ∫_0^{π/2} ln(sin x) dx and J = ∫_0^π [x sin x / (1 + cos²x)] dx.',
      qHi: '[JEE Adv] I = ∫_0^{π/2} ln(sin x) dx तथा J = ∫_0^π [x sin x / (1 + cos²x)] dx का मान ज्ञात करें।',
      sEn: 'For I: King gives ∫ ln(cos x)dx ⇒ 2I = ∫_0^{π/2} ln(sin 2x / 2)dx = I − (π/2)ln 2 ⇒ I = −(π/2) ln 2. For J: King gives 2J = π ∫_0^π sin x/(1+cos²x) dx = π [−tan⁻¹(cos x)]_0^π = π(π/4 − (−π/4)) = π²/2 ⇒ J = π² / 4.',
      sHi: 'किंग प्रगुण से I = −(π/2) ln 2, तथा J के लिए 2J = π ∫_0^π sin x/(1+cos²x) dx = π²/2 ⇒ J = π²/4।'
    },
    'maths-applications-of-integrals': {
      dg: 'math_calc_i2d',
      defEn: '<b>Area Under Curves:</b> Between y = f(x) and y = g(x) from x = a to b: A = ∫_a^b |f(x) − g(x)| dx (or ∫_c^d |x_right − x_left| dy).',
      defHi: '<b>वक्रों से घिरा क्षेत्रफल:</b> A = ∫_a^b |f(x) − g(x)| dx या ∫_c^d |x_दायाँ − x_बायाँ| dy।',
      physEn: 'Choosing horizontal strips (dy) instead of vertical strips (dx) avoids splitting the integral when curves switch at a vertex!',
      physHi: 'क्षैतिज पट्टी (dy) चुनने से कई बार समाकलन को दो भागों में तोड़ने की आवश्यकता समाप्त हो जाती है!',
      fx: [['Standard Areas', 'मानक क्षेत्रफल सूत्र', 'Two parabolas y²=4ax, x²=4by: Area = 16ab/3 ; Parabola y²=4ax & line y=mx: 8a²/(3m³) ; Whole Ellipse: πab']],
      derivEn: 'Sum rectangular strips of width dx and height |y_top − y_bottom| from left intersection x = a to right intersection x = b.',
      derivHi: 'बाएँ से दाएँ प्रतिच्छेद बिंदुओं के बीच dx चौड़ाई की आयताकार पट्टियों का समाकलन करें।',
      rulesEn: 'ALWAYS sketch the curves and find ALL intersection points first; take absolute value if a curve dips below the x-axis!',
      rulesHi: 'हमेशा पहले वक्र का कच्चा चित्र बनाकर सभी प्रतिच्छेद बिंदु निकालें!',
      trickEn: 'Area bounded between y² = 4ax and x² = 4by is ALWAYS (16/3) a b! (For y² = 4x and x² = 4y, a=1, b=1 ⇒ 16/3).',
      trickHi: 'y² = 4ax व x² = 4by के बीच घिरा क्षेत्रफल सीधे (16/3) ab होता है!',
      trapEn: 'Integrating f(x) directly across a root where f(x) changes sign—algebraic cancellation gives net signed area instead of total geometric area!',
      trapHi: 'x-अक्ष काटने वाले फलन का बिना |f(x)| लिए समाकलन कर देना जिससे क्षेत्रफल आपस में कट जाता है!',
      qEn: '[JEE Adv] Find the area of the region {(x, y) : x² ≤ y ≤ |x|}.',
      qHi: '[JEE Adv] क्षेत्र {(x, y) : x² ≤ y ≤ |x|} का क्षेत्रफल ज्ञात करें।',
      sEn: 'Both curves are symmetric about y-axis! For x ≥ 0, |x| = x intersects y = x² at x = 0 and x = 1. Total area = 2 ∫_0^1 (x − x²) dx = 2 [1/2 − 1/3] = 1/3 sq. units.',
      sHi: 'y-अक्ष के सापेक्ष सममिति से कुल क्षेत्रफल = 2 ∫_0^1 (x − x²) dx = 2(1/2 − 1/3) = 1/3 वर्ग इकाई।'
    },
    'maths-differential-equations': {
      dg: 'math_calc_i2d',
      defEn: '<b>Order & Degree:</b> Order = highest derivative present; Degree = power of highest derivative after clearing radicals/fractions in derivatives. <b>Linear DE:</b> dy/dx + P(x)y = Q(x) ⇒ I.F. = e^{∫P dx}, Solution: y·(I.F.) = ∫ Q·(I.F.) dx + C.',
      defHi: '<b>कोटि व घात:</b> कोटि = उच्चतम अवकलज; घात = करणी-मुक्त करने पर उसकी घात। <b>रैखिक अवकल समीकरण:</b> dy/dx + Py = Q ⇒ I.F. = e^{∫P dx}, हल: y·I.F. = ∫ Q·I.F. dx + C।',
      physEn: 'Orthogonal Trajectory of a curve family: replace dy/dx with −dx/dy in the family’s DE and solve!',
      physHi: 'लंबकोणीय संछेदी (Orthogonal Trajectory) निकालने के लिए अवकल समीकरण में dy/dx को −dx/dy से बदलकर समाकलन करते हैं!',
      fx: [['Linear & Homogeneous DE', 'अवकल समीकरण सूत्र', 'I.F. = e^{∫P dx} ; Homogeneous: put y = vx ; Exact: d(xy) = xdy+ydx, d(y/x) = (xdy−ydx)/x²']],
      derivEn: 'Multiplying dy/dx + Py = Q by I.F. = e^{∫P dx} makes LHS an exact derivative d/dx(y · e^{∫P dx}) = Q · e^{∫P dx}.',
      derivHi: 'I.F. = e^{∫P dx} से गुणा करने पर बायाँ पक्ष पूर्ण अवकलज d/dx(y·I.F.) बन जाता है।',
      rulesEn: 'Degree is NOT defined if derivatives appear inside sin(dy/dx), e^{dy/dx}, or ln(dy/dx)!',
      rulesHi: 'यदि dy/dx किसी sin, log या e की घात में हो, तो अवकल समीकरण की घात परिभाषित नहीं होती!',
      trickEn: 'Exact differentials to spot instantly: x dy + y dx = d(xy); (x dy − y dx)/x² = d(y/x); (x dy − y dx)/(x² + y²) = d(tan⁻¹(y/x))!',
      trickHi: '(x dy − y dx)/x² = d(y/x) और (x dy − y dx)/(x²+y²) = d(tan⁻¹(y/x)) जैसे पूर्ण अवकलज तुरंत पहचानें!',
      trapEn: 'Forgetting to add the constant +C before applying initial condition y(x₀) = y₀!',
      trapHi: 'समाकलन के बाद प्रारंभिक शर्त लगाने से पहले +C जोड़ना भूल जाना!',
      qEn: '[JEE Adv] Solve the differential equation (1 + x²) dy/dx + 2xy = cos x, given y(0) = 0.',
      qHi: '[JEE Adv] अवकल समीकरण (1 + x²) dy/dx + 2xy = cos x को हल करें, यदि y(0) = 0 हो।',
      sEn: 'Notice LHS is already an exact derivative: d/dx [(1 + x²) y] = cos x! Integrating directly: (1 + x²) y = sin x + C. Using y(0) = 0 ⇒ C = 0 ⇒ y = sin x / (1 + x²).',
      sHi: 'बायाँ पक्ष सीधे d/dx[(1 + x²)y] है! समाकलन करने पर (1+x²)y = sin x + C; y(0)=0 से C=0 ⇒ y = sin x / (1 + x²)।'
    },
    'maths-vector-algebra': {
      has3D: true,
      d3Key: 'cross',
      dg: 'math_complex_i2d',
      defEn: '<b>Dot & Cross Product:</b> a·b = |a||b|cos θ; |a × b| = |a||b|sin θ. <b>Scalar Triple Product (Box):</b> [a b c] = a·(b × c) = Volume of parallelepiped (0 iff coplanar). <b>Vector Triple Product:</b> a × (b × c) = (a·c)b − (a·b)c.',
      defHi: '<b>अदिश व सदिश गुणन:</b> a·b = ab cos θ; |a×b| = ab sin θ। <b>अदिश त्रिक गुणन:</b> [a b c] = a·(b×c) (समतलीय पर 0)। <b>सदिश त्रिक:</b> a×(b×c) = (a·c)b − (a·b)c।',
      physEn: 'Lagrange’s Identity |a × b|² + (a · b)² = |a|²|b|² links dot and cross products without needing θ!',
      physHi: 'लाग्रांज सर्वसमिका |a × b|² + (a · b)² = |a|²|b|² बिना कोण θ निकाले डॉट व क्रॉस गुणन को जोड़ती है!',
      fx: [['STP & VTP Identities', 'त्रिक गुणनफल सूत्र', '[a+b b+c c+a] = 2[a b c] ; [a×b b×c c×a] = [a b c]² ; V_tetrahedron = (1/6)|[a b c]|']],
      derivEn: 'Expand a × (b × c) in components or test along unit basis vectors to verify BAC–CAB identity (a·c)b − (a·b)c.',
      derivHi: 'घटकों में प्रसार कर BAC–CAB सूत्र (a·c)b − (a·b)c सिद्ध होता है।',
      rulesEn: 'To solve vector equations like r × a = b (given r·c = d), take cross product with c: c × (r × a) = c × b ⇒ (c·a)r − (c·r)a = c × b!',
      rulesHi: 'सदिश समीकरण r × a = b (जहाँ r·c = d) हल करने के लिए c से क्रॉस गुणन कर BAC–CAB लगाएँ!',
      trickEn: 'Volume of tetrahedron with edges a, b, c is (1/6)|[a b c]|!',
      trickHi: 'a, b, c भुजाओं वाले चतुष्फलक का आयतन (1/6)|[a b c]| होता है!',
      trapEn: 'Assuming a × b = a × c implies b = c (it only implies b − c is parallel to a)!',
      trapHi: 'a × b = a × c से b = c मान लेना—सही निष्कर्ष है कि (b − c) सदिश a के समानांतर है!',
      qEn: '[JEE Adv] If a, b, c are unit vectors such that a·b = a·c = 0 and the angle between b and c is π/6, prove that a = ±2(b × c).',
      qHi: '[JEE Adv] यदि a, b, c एकांक सदिश हैं जहाँ a·b = a·c = 0 और b, c के बीच कोण π/6 है, तो सिद्ध करें कि a = ±2(b × c)।',
      sEn: 'Since a ⊥ b and a ⊥ c, a is parallel to b × c ⇒ a = λ(b × c). Take modulus: |a| = |λ| |b × c| ⇒ 1 = |λ| (1·1·sin(π/6)) = |λ|/2 ⇒ |λ| = 2 ⇒ a = ±2(b × c).',
      sHi: 'a, b व c दोनों के लंबवत है अतः a = λ(b × c)। मापांक लेने पर 1 = |λ| sin(π/6) = |λ|/2 ⇒ λ = ±2 ⇒ a = ±2(b × c)।'
    },
    'maths-three-dimensional-geometry': {
      has3D: true,
      d3Key: 'vector',
      dg: 'math_lpp_2d',
      defEn: '<b>Line in 3D:</b> r = a + λb. <b>Plane:</b> r·n = d (ax+by+cz=d). <b>Shortest Distance between Skew Lines:</b> d = |(a₂ − a₁) · (b₁ × b₂)| / |b₁ × b₂|.',
      defHi: '<b>3D रेखा:</b> r = a + λb। <b>समतल:</b> r·n = d। <b>विषम (Skew) रेखाओं के बीच न्यूनतम दूरी:</b> d = |(a₂ − a₁)·(b₁ × b₂)| / |b₁ × b₂|।',
      physEn: 'Two lines are COPLANAR iff [(a₂ − a₁) b₁ b₂] = 0 (shortest distance = 0)!',
      physHi: 'दो रेखाएँ समतलीय होती हैं यदि और केवल यदि [(a₂ − a₁) b₁ b₂] = 0 (न्यूनतम दूरी = 0) हो!',
      fx: [['3D Line & Plane', 'रेखा व समतल सूत्र', 'd_skew = |(a₂−a₁)·(b₁×b₂)|/|b₁×b₂| ; d_parallel = |(a₂−a₁)×b|/|b| ; sin θ_line-plane = |b·n|/(|b||n|)']],
      derivEn: 'Project vector (a₂ − a₁) connecting the two lines onto the common perpendicular unit vector (b₁ × b₂)/|b₁ × b₂|.',
      derivHi: 'दोनों रेखाओं को जोड़ने वाले सदिश (a₂ − a₁) का उभयनिष्ठ लंबवत दिशा (b₁ × b₂) पर प्रक्षेप लेने से न्यूनतम दूरी मिलती है।',
      rulesEn: 'Angle between line b and plane normal n gives sin θ = |b·n|/(|b||n|) (NOT cos θ!).',
      rulesHi: 'रेखा व समतल के बीच कोण में sin θ = |b·n|/(|b||n|) होता है (cos θ नहीं)!',
      trickEn: 'Distance between two parallel planes ax+by+cz = d₁ and ax+by+cz = d₂ is |d₁ − d₂| / √(a² + b² + c²)!',
      trickHi: 'दो समानांतर समतलों के बीच दूरी सीधे |d₁ − d₂| / √(a²+b²+c²) होती है!',
      trapEn: 'Using cos θ instead of sin θ for angle between a line and a plane, or using skew-line formula when b₁ ∥ b₂ (|b₁ × b₂| = 0)!',
      trapHi: 'समानांतर रेखाओं (b₁ × b₂ = 0) पर विषम-रेखा दूरी सूत्र लगा देना!',
      qEn: '[JEE Adv] Find the shortest distance between the skew lines (x−1)/2 = (y−2)/3 = (z−3)/4 and (x−2)/3 = (y−4)/4 = (z−5)/5.',
      qHi: '[JEE Adv] विषम रेखाओं (x−1)/2 = (y−2)/3 = (z−3)/4 तथा (x−2)/3 = (y−4)/4 = (z−5)/5 के बीच न्यूनतम दूरी ज्ञात करें।',
      sEn: 'a₂ − a₁ = (1, 2, 2); b₁ = (2, 3, 4), b₂ = (3, 4, 5). b₁ × b₂ = (−1, 2, −1), |b₁ × b₂| = √6. Numerator |(1,2,2)·(−1,2,−1)| = |−1 + 4 − 2| = 1 ⇒ d = 1 / √6.',
      sHi: 'a₂−a₁ = (1,2,2), b₁×b₂ = (−1,2,−1), |b₁×b₂| = √6 ⇒ न्यूनतम दूरी d = |−1+4−2|/√6 = 1/√6।'
    },
    'maths-linear-programming': {
      dg: 'math_lpp_2d',
      defEn: '<b>Linear Programming Problem (LPP):</b> Maximize or minimize linear objective Z = ax + by subject to linear constraints. <b>Corner Point Theorem:</b> Optimal value (if bounded) ALWAYS occurs at a corner point of the feasible polygon.',
      defHi: '<b>रैखिक प्रोग्रामन (LPP):</b> रैखिक अवरोधों के अधीन Z = ax + by का अधिकतम/न्यूनतम मान ज्ञात करना। इष्टतम मान सदैव सुसंगत क्षेत्र के कोणीय बिंदु पर मिलता है।',
      physEn: 'If Z attains the same optimal value at TWO adjacent corner points, then EVERY point on the line segment joining them gives the SAME optimal value!',
      physHi: 'यदि Z का इष्टतम मान दो आसन्न कोणीय बिंदुओं पर समान हो, तो उन्हें जोड़ने वाले रेखाखंड के हर बिंदु पर वही मान मिलेगा!',
      fx: [['LPP Objective', 'LPP सूत्र', 'Z = ax + by ; Evaluate at all corner points (x_i, y_i) ; Check Z > M (or < m) half-plane if unbounded']],
      derivEn: 'Level lines ax + by = Z shift parallel; extreme Z occurs where the line just leaves the convex feasible polygon at a vertex.',
      derivHi: 'उद्देश्य रेखा ax + by = Z को समानांतर खिसकाने पर चरम मान बहुभुज के कोणीय बिंदु पर प्राप्त होता है।',
      rulesEn: 'For an UNBOUNDED feasible region, check whether the open half-plane ax + by > M (for max) or < m (for min) overlaps the feasible region!',
      rulesHi: 'अपरिबद्ध क्षेत्र में यह जाँचना आवश्यक है कि खुला अर्ध-तल सुसंगत क्षेत्र को काटता है या नहीं!',
      trickEn: 'Always test the origin (0, 0) to shade the correct side of ax + by ≤ c quickly!',
      trickHi: 'सही छायांकित भाग पहचानने के लिए हमेशा मूलबिंदु (0, 0) रखकर असमिका जाँचें!',
      trapEn: 'Assuming an unbounded region has no optimum—it CAN have a minimum (e.g., first-quadrant diet problem) if the open half-plane Z < m has no common point!',
      trapHi: 'अपरिबद्ध क्षेत्र में कभी न्यूनतम मान संभव न मानना—यदि Z < m क्षेत्र से न मिले तो न्यूनतम मान अस्तित्व में होता है!',
      qEn: '[Board / JEE Main] Maximize Z = 5x + 3y subject to 3x + 5y ≤ 15, 5x + 2y ≤ 10, x ≥ 0, y ≥ 0.',
      qHi: '[Board / JEE Main] अवरोधों 3x + 5y ≤ 15, 5x + 2y ≤ 10, x ≥ 0, y ≥ 0 के अधीन Z = 5x + 3y का अधिकतमीकरण करें।',
      sEn: 'Corner points: (0,0) → 0; (2,0) → 10; (0,3) → 9; intersection of 3x+5y=15 and 5x+2y=10 is (20/19, 45/19) → Z = 100/19 + 135/19 = 235/19 ≈ 12.37 (Maximum!).',
      sHi: 'कोणीय बिंदु (20/19, 45/19) पर Z = 235/19 ≈ 12.37 अधिकतम मान है।'
    },
    'maths-probability-class-12': {
      dg: 'math_venn_i2d',
      defEn: '<b>Conditional Probability:</b> P(A|B) = P(A ∩ B)/P(B). <b>Bayes’ Theorem:</b> P(E_i|A) = P(E_i)P(A|E_i) / Σ P(E_j)P(A|E_j). <b>Binomial Distribution:</b> P(X = r) = ^nC_r p^r q^{n−r}, Mean = np, Variance = npq.',
      defHi: '<b>सप्रतिबंध प्रायिकता:</b> P(A|B) = P(A∩B)/P(B)। <b>बेज़ प्रमेय:</b> P(E_i|A) = P(E_i)P(A|E_i) / Σ P(E_j)P(A|E_j)। <b>द्विपद बंटन:</b> माध्य = np, प्रसरण = npq।',
      physEn: 'Total Probability Theorem breaks a complex event into mutually exclusive pathways E₁, E₂, ..., E_n; Bayes’ Theorem reverses the arrow to find which cause E_i produced observed A!',
      physHi: 'बेज़ प्रमेय परिणाम A के घटित होने के बाद उसके कारण E_i की पश्च (posterior) प्रायिकता निकालता है!',
      fx: [['Bayes & Binomial', 'बेज़ प्रमेय व द्विपद बंटन', 'P(E_i|A) = P(E_i)P(A|E_i) / ΣP(E_j)P(A|E_j) ; E(X) = np ; Var(X) = npq']],
      derivEn: 'From P(E_i ∩ A) = P(A)·P(E_i|A) = P(E_i)·P(A|E_i) and P(A) = Σ P(E_j)P(A|E_j), dividing gives Bayes’ Theorem.',
      derivHi: 'P(E_i ∩ A) के दोनों रूपों को बराबर कर कुल प्रायिकता P(A) से भाग देने पर बेज़ प्रमेय सिद्ध होता है।',
      rulesEn: 'In Binomial Distribution, Mean > Variance ALWAYS (since np > npq for 0 < q < 1)!',
      rulesHi: 'द्विपद बंटन में सदैव माध्य > प्रसरण (np > npq) होता है!',
      trickEn: 'When a random sample is drawn WITHOUT replacement, symmetry says P(kth draw is Red) = P(1st draw is Red) if no earlier draws are revealed!',
      trickHi: 'बिना प्रतिस्थापन के यदि पहले के परिणाम अज्ञात हों, तो सममिति से kवीं बार भी लाल गेंद आने की प्रायिकता पहली बार के बराबर होती है!',
      trapEn: 'Confusing P(A|B) with P(B|A) in Bayes’ Theorem!',
      trapHi: 'बेज़ प्रमेय में P(A|B) और P(B|A) को आपस में बदल देना!',
      qEn: '[JEE Adv] Bag I contains 3 red and 4 black balls; Bag II contains 4 red and 5 black balls. One ball is transferred from Bag I to Bag II, and then a ball is drawn from Bag II and found to be red. Find the probability that the transferred ball was black.',
      qHi: '[JEE Adv] थैले I में 3 लाल व 4 काली और थैले II में 4 लाल व 5 काली गेंदें हैं। थैले I से एक गेंद थैले II में डालकर थैले II से एक लाल गेंद निकाली जाती है। स्थानांतरित गेंद के काली होने की प्रायिकता ज्ञात करें।',
      sEn: 'E₁ (Red transferred): P(E₁)=3/7, P(R|E₁)=5/10=1/2. E₂ (Black transferred): P(E₂)=4/7, P(R|E₂)=4/10=2/5. By Bayes: P(E₂|R) = [(4/7)(2/5)] / [(3/7)(1/2) + (4/7)(2/5)] = (8/35) / (3/14 + 8/35) = 16 / (15 + 16) = 16 / 31.',
      sHi: 'P(E₁)=3/7, P(R|E₁)=1/2; P(E₂)=4/7, P(R|E₂)=2/5। बेज़ प्रमेय से P(E₂|R) = (8/35)/(15/70 + 16/70) = 16/31।'
    },
    'maths-class-12-practicals': {
      dg: 'math_itf_i2d',
      defEn: '<b>NCERT Math Lab Activities:</b> Hands-on verification of equivalence relations, one-one/onto functions, principal value branch of sin⁻¹x, local maxima/minima, and conditional probability.',
      defHi: '<b>गणित प्रयोगशाला क्रियाकलाप:</b> तुल्यता संबंध, एकैकी-आच्छादक फलन, sin⁻¹x की मुख्य शाखा, उच्चिष्ठ-निम्निष्ठ और सप्रतिबंध प्रायिकता का प्रायोगिक सत्यापन।',
      physEn: 'Visualizing graphs (like y = sin⁻¹x as reflection of y = sin x in y = x) builds instant geometric intuition for board viva and JEE!',
      physHi: 'ग्राफ़ व प्रतिबिंब के माध्यम से प्रमेयों को देखने से बोर्ड वाइवा और JEE दोनों की समझ पक्की होती है!',
      fx: [['Lab Verification', 'प्रयोगशाला सूत्र', 'f⁻¹(f(x)) = x on principal domain ; f\'(c) = 0 with sign change ; P(A|B) = n(A∩B)/n(B)']],
      derivEn: 'Reflect restricted branch [−π/2, π/2] of sin x across y = x to construct the exact principal graph of sin⁻¹x.',
      derivHi: 'y = sin x के [−π/2, π/2] भाग को y = x के सापेक्ष पलटने पर sin⁻¹x का ग्राफ़ प्राप्त होता है।',
      rulesEn: 'Always restrict domain before inverting periodic trigonometric functions.',
      rulesHi: 'आवर्ती त्रिकोणमितीय फलनों का व्युत्क्रम निकालने से पहले प्रांत को सीमित करना आवश्यक है।',
      trickEn: 'Check symmetry across y = x by swapping (x, y) coordinates of key points.',
      trickHi: 'मुख्य बिंदुओं के निर्देशांक (x, y) ↔ (y, x) बदलकर व्युत्क्रम ग्राफ़ की तुरंत जाँच करें।',
      trapEn: 'Inverting a non-one-one function without restricting its domain.',
      trapHi: 'बिना प्रांत सीमित किए बहु-एक फलन का व्युत्क्रम निकालना।',
      qEn: '[Board Viva / JEE] Why must the domain of f(x) = sin x be restricted to [−π/2, π/2] (or [π/2, 3π/2]) to define sin⁻¹x?',
      qHi: '[Board Viva / JEE] sin⁻¹x को परिभाषित करने के लिए sin x का प्रांत [−π/2, π/2] तक सीमित क्यों करना पड़ता है?',
      sEn: 'Because sin x on R is periodic and many-one (fails horizontal line test); restricting to [−π/2, π/2] makes it strictly increasing and onto [−1, 1], hence bijective and invertible.',
      sHi: 'क्योंकि R पर sin x आवर्ती व बहु-एक है; [−π/2, π/2] पर यह एकैकी और आच्छादक (व्युत्क्रमणीय) बन जाता है।'
    },
    'maths-number-theory-olympiad': {
      dg: 'math_venn_i2d',
      defEn: '<b>Olympiad Number Theory:</b> Divisibility, Euclidean Algorithm gcd(a,b), Fermat’s Little Theorem (a^{p−1} ≡ 1 mod p), Euler’s Totient φ(n), Chinese Remainder Theorem, and LTE (Lifting The Exponent).',
      defHi: '<b>ओलंपियाड संख्या सिद्धांत:</b> विभाज्यता, यूक्लिड विभाजन, फ़र्मा की लघु प्रमेय (a^{p−1} ≡ 1 mod p), ऑयलर φ(n), और चीनी शेषफल प्रमेय।',
      physEn: 'Modular arithmetic turns huge exponential Diophantine equations into small finite remainder checks (mod 3, mod 4, mod 8, mod p)!',
      physHi: 'मॉड्यूलर अंकगणित विशाल घातांक वाले डायोफैंटाइन समीकरणों को छोटे शेषफल परीक्षणों में बदल देता है!',
      fx: [['Fermat, Euler & Totient', 'ओलंपियाड संख्या सूत्र', 'a^{p−1} ≡ 1 (mod p) ; a^{φ(n)} ≡ 1 (mod n) ; n² ≡ 0, 1 (mod 4) ; n² ≡ 0, 1, 4 (mod 8)']],
      derivEn: 'Modulo prime p, multiplying {1, 2, ..., p−1} by a permutes the residues, giving a^{p−1}(p−1)! ≡ (p−1)! ⇒ a^{p−1} ≡ 1 (mod p).',
      derivHi: 'अभाज्य p के सापेक्ष {1, 2, ..., p−1} को a से गुणा करने पर a^{p−1} ≡ 1 (mod p) सिद्ध होता है।',
      rulesEn: 'For any odd integer n, n² ≡ 1 (mod 8) ALWAYS!',
      rulesHi: 'किसी भी विषम पूर्णांक n के लिए n² ≡ 1 (mod 8) सदैव सत्य होता है!',
      trickEn: 'Fermat’s Last Theorem / Square-mod-4 trick: sum of two squares x² + y² can NEVER be ≡ 3 (mod 4)!',
      trickHi: 'दो वर्गों का योग x² + y² कभी भी 4 से भाग देने पर 3 शेषफल नहीं दे सकता!',
      trapEn: 'Applying Fermat’s Little Theorem a^{p−1} ≡ 1 (mod p) when p divides a!',
      trapHi: 'जब p, a को विभाजित करता हो तब भी a^{p−1} ≡ 1 (mod p) लगा देना!',
      qEn: '[IOQM / INMO] Find the number of integer solutions (x, y) to x² − y² = 2026, and find the last two digits of 7^{2026}.',
      qHi: '[IOQM / INMO] x² − y² = 2026 के पूर्णांक हलों की संख्या तथा 7^{2026} के अंतिम दो अंक ज्ञात करें।',
      sEn: '2026 ≡ 2 (mod 4), whereas x² − y² can ONLY be 0, 1, or 3 (mod 4) (never 2 mod 4) ⇒ ZERO integer solutions! For 7^{2026} mod 100: φ(100) = 40 ⇒ 7^{40} ≡ 1 (mod 100), and 2026 = 50×40 + 26. Better: 7⁴ = 2401 ≡ 1 (mod 100)! Thus 7^{2026} = (7⁴)^{506} · 7² ≡ 1 · 49 = 49 (last two digits: 49).',
      sHi: 'x²−y² कभी 2 (mod 4) नहीं हो सकता, पर 2026 ≡ 2 (mod 4) ⇒ शून्य हल! 7⁴ = 2401 ≡ 1 (mod 100) ⇒ 7^{2026} ≡ 7² = 49।'
    },
    'maths-euclidean-geometry-olympiad': {
      dg: 'math_conic_i2d',
      defEn: '<b>Olympiad Euclidean Geometry:</b> Power of a Point (PA·PB = PT²), Radical Axis, Ceva’s & Menelaus’ Theorems, Simson Line, Nine-Point Circle, and Ptolemy’s Theorem (AC·BD = AB·CD + AD·BC).',
      defHi: '<b>ओलंपियाड ज्यामिति:</b> बिंदु की शक्ति (PA·PB = PT²), मूलाक्ष, सेआ व मेनेलॉस प्रमेय, सिम्सन रेखा, और टॉलेमी प्रमेय।',
      physEn: 'Angle chasing with cyclic quadrilaterals and Radical Axis concurrency resolves complex olympiad configurations without messy coordinates!',
      physHi: 'चक्रीय चतुर्भुज में कोण-पीछा (angle chasing) व मूलाक्ष से जटिल ओलंपियाड आकृतियाँ बिना निर्देशांक के हल हो जाती हैं!',
      fx: [['Ceva, Menelaus & Ptolemy', 'ज्यामिति प्रमेय सूत्र', 'Ceva: (AF/FB)(BD/DC)(CE/EA) = 1 ; Ptolemy: AC·BD = AB·CD + AD·BC ; Power: PA·PB = d² − R²']],
      derivEn: 'In cyclic quad ABCD, construct angle ∠ABK = ∠DBC to form two pairs of similar triangles whose ratio sum yields Ptolemy’s AC·BD = AB·CD + AD·BC.',
      derivHi: 'चक्रीय चतुर्भुज में समरूप त्रिभुज बनाकर भुजाओं के अनुपात जोड़ने पर टॉलेमी प्रमेय सिद्ध होता है।',
      rulesEn: 'Three circles’ pairwise radical axes are either concurrent at the Radical Center or mutually parallel.',
      rulesHi: 'तीन वृत्तों के युग्म-मूलाक्ष या तो एक बिंदु (मूलाक्ष केंद्र) पर मिलते हैं या समानांतर होते हैं।',
      trickEn: 'In any triangle ABC, Orthocenter H, Circumcenter O, and Nine-Point Center N satisfy N = midpoint of OH and R_9 = R / 2!',
      trickHi: 'नौ-बिंदु वृत्त का केंद्र N, OH का मध्यबिंदु होता है और उसकी त्रिज्या परिवृत्त की आधी (R/2) होती है!',
      trapEn: 'Applying Ptolemy’s equality AC·BD = AB·CD + AD·BC to a NON-cyclic quadrilateral (for non-cyclic, AC·BD < AB·CD + AD·BC)!',
      trapHi: 'अचक्रीय चतुर्भुज पर भी टॉलेमी की समानता लगा देना—अचक्रीय में AC·BD < AB·CD + AD·BC होता है!',
      qEn: '[IOQM / INMO] An equilateral triangle ABC is inscribed in a circle, and P is any point on the minor arc BC. Prove that PA = PB + PC.',
      qHi: '[IOQM / INMO] एक वृत्त में समबाहु त्रिभुज ABC अंकित है और P लघु चाप BC पर कोई बिंदु है। सिद्ध करें कि PA = PB + PC।',
      sEn: 'ABPC is a cyclic quadrilateral with AB = BC = CA = s. By Ptolemy’s Theorem on ABPC: PA · BC = PB · AC + PC · AB ⇒ PA · s = PB · s + PC · s ⇒ PA = PB + PC!',
      sHi: 'चक्रीय चतुर्भुज ABPC में टॉलेमी प्रमेय से PA·BC = PB·AC + PC·AB; चूँकि AB=BC=CA=s ⇒ PA = PB + PC!'
    }
  };

  function upgradeSection(chId, sec) {
    if (!sec || !sec.h) return sec;
    var enH = sec.h.en || '', hiH = sec.h.hi || enH;
    if (/30 Hard Practice|Chapter practice exercise/i.test(enH)) return sec;
    var info = BANK[chId] || BANK['maths-relations-and-functions'];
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
      if (use3D) out += '<h3>10. ' + L('3D Model / Visualization', '3D Model / Animation') + '</h3><p>' + L('Explore the interactive 3D spatial vector / line-plane model below.', 'नीचे दिए गए 3D मॉडल में त्रिविमीय सदिश / रेखा-समतल देखें।') + '</p><div class="slot-3d"></div>';
      out += '<h3>11. ' + L('Solved Examples — Easy to Hard', 'Solved Examples – आसान से कठिन') + '</h3><article class="ex"><div class="exh"><b>' + L('Hard Solved Example', 'कठिन हल किया गया उदाहरण') + '</b><span class="pill">JEE Advanced / Olympiad</span></div><div class="exq">' + L(info.qEn, info.qHi) + '</div><div class="sol-l">' + L('Solution', 'हल') + '</div><div class="exa">' + L(info.sEn, info.sHi) + '</div></article>';
      out += '<h3>12. ' + L('Question Solving Methods', 'अलग-अलग Question Solving Methods') + '</h3><ol><li>' + L('Verify domain/principal branch first, apply standard identities or theorems, and check edge cases.', 'पहले प्रांत व मुख्य शाखा जाँचें, फिर मानक सर्वसमिका या प्रमेय लगाएँ।') + '</li></ol>';
      out += '<h3>13. ' + L('Special Cases & Short Tricks', 'Special Cases और Short Tricks') + '</h3><ul><li>' + L(info.trickEn, info.trickHi) + '</li></ul>';
      out += '<h3>14. ' + L('Common Mistakes & Conceptual Traps', 'Common Mistakes और Conceptual Traps') + '</h3><ul><li>' + L(info.trapEn, info.trapHi) + '</li></ul>';
      out += '<h3>15–17. ' + L('Practice Questions (Board + Level 1 Basic to Level 5 Mastery)', 'अभ्यास प्रश्न (Board + Level 1 से Level 5 Mastery तक)') + '</h3>';
      [['Level 1 · Basic', L('Apply ' + info.fx[0][2] + ' directly on ' + tEn + '.', tHi + ' में सीधे मुख्य सूत्र का उपयोग करें।'), L(info.fx[0][2], info.fx[0][2]), L(info.sEn, info.sHi)],
       ['Level 2 · Intermediate', L('Solve a domain, property, or theorem problem on ' + tEn + '.', tHi + ' पर प्रांत, गुणधर्म या प्रमेय प्रश्न हल करें।'), L(info.trickEn, info.trickHi), L(info.sEn, info.sHi)],
       ['Level 3 · JEE Main', L(info.qEn.replace(/^\[[^\]]+\]\s*/, ''), info.qHi.replace(/^\[[^\]]+\]\s*/, '')), L(info.rulesEn, info.rulesHi), L(info.sEn, info.sHi)],
       ['Level 4 · JEE Advanced', L(info.qEn, info.qHi), L(info.derivEn, info.derivHi), L(info.sEn, info.sHi)],
       ['Level 5 · Mastery', L('[Olympiad] Prove the general theorem or extremum bound in ' + tEn + '.', '[Olympiad] ' + tHi + ' में सामान्य प्रमेय या चरम सीमा सिद्ध करें।'), L(info.derivEn, info.derivHi), L(info.sEn, info.sHi)],
       ['Board Level', L('State and prove the core formula/theorem of ' + tEn + '.', tHi + ' का मुख्य सूत्र/प्रमेय उपपत्ति सहित लिखें।'), L(info.defEn, info.defHi), L(info.derivEn, info.derivHi)]
      ].forEach(function (lv, qi) {
        out += '<article class="practice-question" data-level="' + lv[0] + '"><h4>' + L('Question ', 'प्रश्न ') + (qi + 1) + ' · ' + lv[0] + '</h4><p>' + lv[1] + '</p><details><summary>' + L('Reveal hint', 'संकेत देखें') + '</summary><p>' + lv[2] + '</p></details><details><summary>' + L('Reveal step-by-step solution', 'उत्तर व विधि देखें') + '</summary><p>' + lv[3] + '</p></details></article>';
      });
      out += '<h3>18. ' + L('Topic Summary & Revision Notes', 'Topic का Summary और Revision Notes') + '</h3><div class="good notes-only"><ul><li>' + L(info.defEn, info.defHi) + '</li><li><b>' + L('Key Formula:', 'मुख्य सूत्र:') + '</b> ' + info.fx[0][2] + '</li></ul></div></div>';
      return out;
    }

    var secDg = (chId === 'maths-basic-bridge-12' && /Trigonometry/i.test(enH)) ? 'math_trig_i2d' : (info.dg || sec.dg || null);
    return { h: sec.h, dg: secDg, d3: use3D ? info.d3Key : null, cap: sec.cap || { en: tEn, hi: tHi }, cap3: use3D ? (sec.cap || { en: tEn, hi: tHi }) : null, body: { en: buildBody(false), hi: buildBody(true) } };
  }

  Object.keys(BANK).forEach(function (cid) {
    var ch = CH.filter(function (c) { return c.id === cid; })[0];
    if (ch && Array.isArray(ch.sections)) {
      ch.sections = ch.sections.map(function (s) { return upgradeSection(cid, s); });
    }
  });
})();
