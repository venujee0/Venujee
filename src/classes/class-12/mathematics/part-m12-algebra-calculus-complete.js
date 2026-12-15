// Class 12 Mathematics Complete Upgrade (Chapters 0 to 9: Bridge, Relations, ITF, Matrices, Determinants,
// Continuity & Differentiability, AOD, Integrals, AOI, Differential Equations)
(function () {
  'use strict';
  var CH = window.VENU_CHAPTERS_DATA || [];
  var DG = window.VENU_DG || {};

  DG['m12_itf_i2d'] = '<div class="i2d" data-i2d="itf_graph_2d"></div>';
  DG['m12_mat_i2d'] = '<div class="i2d" data-i2d="matrix_det_2d"></div>';
  DG['m12_aod_i2d'] = '<div class="i2d" data-i2d="diff_aod_2d"></div>';
  DG['m12_int_i2d'] = '<div class="i2d" data-i2d="integral_area_2d"></div>';

  function cleanTitle(str) {
    return String(str || '').replace(/^\d+(?:\.\d+)*\.?\s*/, '').replace(/\s*—\s*अवधारणा$/, '').trim();
  }

  var CHAPTER_BANK = {
    'maths-basic-bridge-12': {
      dg: 'm12_itf_i2d',
      defEn: '<b>Class 12 Bridge:</b> Domain/Range restrictions (denominator ≠ 0, even-root ≥ 0, log argument > 0), Trigonometric identities, and standard Calculus derivatives/integrals.',
      defHi: '<b>कक्षा 12 आधार:</b> प्रांत/परिसर प्रतिबंध (हर ≠ 0, वर्गमूल ≥ 0, log > 0), त्रिकोणमितीय सर्वसमिकाएँ और मानक अवकलन–समाकलन सूत्र।',
      physEn: 'Every Class 12 Calculus & ITF proof breaks immediately if domain restrictions are ignored—check domain BEFORE simplifying any expression!',
      physHi: 'कक्षा 12 कैलकुलस व प्रतिलोम त्रिकोणमिति में किसी भी सरलीकरण से पहले प्रांत (Domain) की जाँच करना अनिवार्य है!',
      fx: [['Core Bridge Identities', 'आधार सूत्र', 'sin²θ + cos²θ = 1 ; d/dx(f(g(x))) = f\'(g(x))g\'(x) ; ∫ f\'(x)/f(x) dx = ln|f(x)| + C']],
      derivEn: 'Use wavy-curve sign scheme for rational inequalities and chain/substitution rules for composite functions.',
      derivHi: 'परिमेय असमिकाओं के लिए वेवी-कर्व विधि तथा संयुक्त फलनों के लिए श्रृंखला नियम लगाएँ।',
      rulesEn: 'Never cancel (x − a) from numerator and denominator without noting x ≠ a.',
      rulesHi: 'अंश व हर से (x − a) काटते समय x ≠ a की शर्त न भूलें।',
      trickEn: 'Substitute t = f(x) whenever f\'(x) dx appears in the numerator!',
      trickHi: 'अंश में f\'(x) dx दिखते ही t = f(x) प्रतिस्थापित करें!',
      trapEn: 'Writing √(x²) = x instead of |x|!',
      trapHi: '√(x²) को x लिख देना—सही मान |x| होता है!',
      qEn: '[JEE Adv] Find the domain of f(x) = √[log₀.₅((x² − 5x + 6) / (x − 1))].',
      qHi: '[JEE Adv] फलन f(x) = √[log₀.₅((x² − 5x + 6) / (x − 1))] का प्रांत (Domain) ज्ञात करें।',
      sEn: 'Base 0.5 < 1 flips inequality: 0 < (x−2)(x−3)/(x−1) ≤ 1. First > 0 gives x ∈ (1, 2) ∪ (3, ∞). Second ≤ 1 ⇒ (x² − 6x + 7)/(x − 1) ≤ 0 with roots 3 ± √2 (≈ 1.586, 4.414). Intersecting gives x ∈ (1, 3−√2] ∪ (3, 3+√2].',
      sHi: 'आधार 0.5 < 1 से 0 < (x−2)(x−3)/(x−1) ≤ 1। दोनों असमिकाओं का प्रतिच्छेदन करने पर x ∈ (1, 3−√2] ∪ (3, 3+√2] प्राप्त होता है।'
    },
    'maths-relations-and-functions': {
      dg: 'm12_itf_i2d',
      defEn: '<b>Equivalence Relation:</b> Reflexive ((a,a)∈R), Symmetric ((a,b)∈R ⇒ (b,a)∈R), and Transitive ((a,b),(b,c)∈R ⇒ (a,c)∈R). <b>Bijection:</b> Both One-One (Injective: f(x₁)=f(x₂) ⇒ x₁=x₂ or strictly monotonic) and Onto (Surjective: Range = Codomain).',
      defHi: '<b>तुल्यता संबंध:</b> स्वतुल्य, सममित और संक्रामक। <b>एकैकी आच्छादक (Bijective):</b> एकैकी (f\'(x) > 0 या < 0) तथा आच्छादक (परिसर = सहप्रांत) दोनों।',
      physEn: 'A function has a well-defined inverse f⁻¹ iff it is BIJECTIVE; equivalence relations partition a set into disjoint equivalence classes!',
      physHi: 'किसी फलन का प्रतिलोम f⁻¹ तभी अस्तित्व में होता है जब वह एकैकी और आच्छादक (Bijective) दोनों हो!',
      fx: [['Counting Relations & Functions', 'संबंध व फलन गिनती', 'Equivalence on n: Bell B_n ; Reflexive: 2^{n²−n} ; Symmetric: 2^{n(n+1)/2} ; Bijections A→A: n! ; Onto (m→n): Σ(−1)^k C(n,k)(n−k)^m']],
      derivEn: 'For symmetric relation on n elements: n diagonal pairs (a,a) and n(n−1)/2 unordered off-diagonal pairs can each be chosen independently ⇒ 2^{n(n+1)/2}.',
      derivHi: 'सममित संबंध में n विकर्ण युग्म व n(n−1)/2 स्वतंत्र अ-विकर्ण युग्म होने से कुल संख्या 2^{n(n+1)/2} होती है।',
      rulesEn: 'Horizontal Line Test: every horizontal line cuts the graph at most once ⇒ one-one. Composition is associative (h∘g)∘f = h∘(g∘f) but NOT commutative!',
      rulesHi: 'क्षैतिज रेखा परीक्षण: ग्राफ़ को अधिकतम एक बार काटे तो एकैकी। फलन संयोजन क्रमविनिमेय नहीं होता!',
      trickEn: 'If f: R → R is continuous and strictly monotonic, it is ALWAYS one-one; if f\'(x) changes sign, it is MANY-ONE!',
      trickHi: 'यदि f\'(x) का चिह्न एक भी बार बदले, तो फलन बहु-एक (Many-One) होगा!',
      trapEn: 'Thinking (g∘f)⁻¹ = g⁻¹∘f⁻¹—the correct order is REVERSED: (g∘f)⁻¹ = f⁻¹ ∘ g⁻¹!',
      trapHi: '(g∘f)⁻¹ को g⁻¹∘f⁻¹ लिख देना—सही क्रम उल्टा f⁻¹ ∘ g⁻¹ होता है!',
      qEn: '[JEE Adv] Let f: R → R be defined by f(x) = x³ + (a + 2)x² + 3ax + 5. Find the range of values of a for which f is invertible.',
      qHi: '[JEE Adv] फलन f(x) = x³ + (a + 2)x² + 3ax + 5 (R → R) के व्युत्क्रमणीय (Invertible) होने के लिए a का परिसर ज्ञात करें।',
      sEn: 'Odd-degree polynomial from R → R is always onto. For invertibility, it must be strictly monotonic: f\'(x) = 3x² + 2(a + 2)x + 3a ≥ 0 ∀ x ∈ R. Set discriminant D ≤ 0: 4(a + 2)² − 36a ≤ 0 ⇒ a² − 5a + 4 ≤ 0 ⇒ a ∈ [1, 4].',
      sHi: 'त्रिघात बहुपद हमेशा आच्छादक होता है। एकैकी के लिए f\'(x) = 3x² + 2(a+2)x + 3a ≥ 0 ⇒ D ≤ 0 ⇒ a² − 5a + 4 ≤ 0 ⇒ a ∈ [1, 4]।'
    },
    'maths-inverse-trigonometric-functions': {
      dg: 'm12_itf_i2d',
      defEn: '<b>Principal Value Branches:</b> sin⁻¹x ∈ [−π/2, π/2], cos⁻¹x ∈ [0, π], tan⁻¹x ∈ (−π/2, π/2), cot⁻¹x ∈ (0, π), sec⁻¹x ∈ [0, π]\\{π/2}, cosec⁻¹x ∈ [−π/2, π/2]\\{0}.',
      defHi: '<b>मुख्य मान शाखाएँ:</b> sin⁻¹x ∈ [−π/2, π/2], cos⁻¹x ∈ [0, π], tan⁻¹x ∈ (−π/2, π/2), cot⁻¹x ∈ (0, π)।',
      physEn: 'sin⁻¹(sin x) is NOT always x! It is a periodic triangular sawtooth wave oscillating between −π/2 and +π/2 with period 2π!',
      physHi: 'sin⁻¹(sin x) हमेशा x नहीं होता—यह −π/2 से +π/2 के बीच 2π आवर्त वाली आरा-दाँत (sawtooth) तरंग है!',
      fx: [['ITF Identities', 'प्रतिलोम त्रिकोणमिति सूत्र', 'sin⁻¹x + cos⁻¹x = π/2 ; tan⁻¹x + cot⁻¹x = π/2 ; tan⁻¹x + tan⁻¹y = tan⁻¹[(x+y)/(1−xy)] (xy < 1)']],
      derivEn: 'Let sin⁻¹x = θ ∈ [−π/2, π/2] ⇒ x = sin θ = cos(π/2 − θ) ⇒ π/2 − θ = cos⁻¹x ⇒ sin⁻¹x + cos⁻¹x = π/2.',
      derivHi: 'sin⁻¹x = θ रखने पर x = cos(π/2 − θ) ⇒ sin⁻¹x + cos⁻¹x = π/2 सिद्ध होता है।',
      rulesEn: 'When xy > 1 in tan⁻¹x + tan⁻¹y (with x,y > 0), you MUST add π: π + tan⁻¹[(x+y)/(1−xy)]!',
      rulesHi: 'जब x, y > 0 और xy > 1 हो, तो tan⁻¹x + tan⁻¹y में π जोड़ना अनिवार्य है: π + tan⁻¹[(x+y)/(1−xy)]!',
      trickEn: 'Telescoping series trick: express tan⁻¹[1/(1 + r + r²)] = tan⁻¹(r + 1) − tan⁻¹(r)!',
      trickHi: 'श्रेणी योग ट्रिक: tan⁻¹[1/(1 + r + r²)] को tan⁻¹(r + 1) − tan⁻¹(r) लिखकर पद काटें!',
      trapEn: 'Writing sin⁻¹(−x) = −sin⁻¹x AND cos⁻¹(−x) = −cos⁻¹x—for cos⁻¹, cot⁻¹, sec⁻¹, it is π − f⁻¹(x)!',
      trapHi: 'cos⁻¹(−x) को −cos⁻¹x लिख देना—सही मान π − cos⁻¹x होता है!',
      qEn: '[JEE Adv] Evaluate the sum S = Σ_{r=1}^{n} tan⁻¹[ 2r / (1 + r²(r² + 1)) ] or simpler classic: Σ_{r=1}^{∞} tan⁻¹[ 1 / (2r²) ].',
      qHi: '[JEE Adv] अनंत श्रेणी S = Σ_{r=1}^{∞} tan⁻¹[ 1 / (2r²) ] का मान ज्ञात करें।',
      sEn: 'Multiply num/den by 2: 1/(2r²) = 2 / [1 + (2r−1)(2r+1)] = [(2r+1) − (2r−1)] / [1 + (2r+1)(2r−1)]. Thus T_r = tan⁻¹(2r+1) − tan⁻¹(2r−1). Telescoping from r=1 to ∞: S = lim tan⁻¹(2n+1) − tan⁻¹(1) = π/2 − π/4 = π/4!',
      sHi: '1/(2r²) = [(2r+1)−(2r−1)] / [1 + (2r+1)(2r−1)] ⇒ T_r = tan⁻¹(2r+1) − tan⁻¹(2r−1)। योग S = π/2 − π/4 = π/4!'
    },
    'maths-matrices': {
      dg: 'm12_mat_i2d',
      defEn: '<b>Matrix Algebra:</b> Rectangular array [a_ij]_{m×n}. Multiplication AB requires cols(A) = rows(B) and is non-commutative (AB ≠ BA). <b>Symmetric:</b> A\' = A; <b>Skew-Symmetric:</b> A\' = −A (diagonal entries = 0). <b>Inverse:</b> A⁻¹ = adj(A)/|A|.',
      defHi: '<b>आव्यूह बीजगणित:</b> सममित (A\' = A), विषम-सममित (A\' = −A, विकर्ण शून्य)। गुणन AB अ-क्रमविनिमेय है। व्युत्क्रम A⁻¹ = adj(A)/|A|।',
      physEn: 'Every square matrix A can be UNIQUELY split into symmetric + skew-symmetric parts: A = ½(A + A\') + ½(A − A\')!',
      physHi: 'प्रत्येक वर्ग आव्यूह A को अद्वितीय रूप से सममित व विषम-सममित आव्यूहों के योग में लिखा जा सकता है: A = ½(A + A\') + ½(A − A\')!',
      fx: [['Matrix Identities & Cayley-Hamilton', 'आव्यूह सर्वसमिकाएँ', '(AB)\' = B\'A\' ; (AB)⁻¹ = B⁻¹A⁻¹ ; Trace(AB) = Trace(BA) ; 2×2 C-H: A² − (tr A)A + |A|I = 0']],
      derivEn: 'For 2×2 matrix A = [[a,b],[c,d]], characteristic equation det(A − λI) = λ² − (a+d)λ + (ad−bc) = 0; by Cayley-Hamilton, A satisfies its own characteristic equation.',
      derivHi: 'कैली–हैमिल्टन प्रमेय के अनुसार प्रत्येक वर्ग आव्यूह अपने अभिलक्षणिक समीकरण को संतुष्ट करता है।',
      rulesEn: 'AB = 0 does NOT imply A = 0 or B = 0! Also (A + B)² = A² + AB + BA + B² (never 2AB unless AB = BA).',
      rulesHi: 'AB = 0 होने पर A = 0 या B = 0 आवश्यक नहीं है! साथ ही (A+B)² = A² + AB + BA + B² लिखें।',
      trickEn: 'For rotation matrix R(θ) = [[cos θ, −sin θ], [sin θ, cos θ]]: R(θ)ⁿ = R(nθ)! And orthogonal matrix satisfies A\'A = I (|A| = ±1).',
      trickHi: 'घूर्णन आव्यूह R(θ) के लिए सीधे R(θ)ⁿ = R(nθ) होता है!',
      trapEn: 'Canceling A from AB = AC to write B = C—this is valid ONLY if A is invertible (|A| ≠ 0)!',
      trapHi: 'AB = AC से सीधे B = C लिख देना—यह तभी मान्य है जब |A| ≠ 0 हो!',
      qEn: '[JEE Adv] Let A = [[1, 0, 0], [1, 1, 0], [1, 1, 1]]. Find A⁵⁰ − 50A + 49I? Or simpler classic: find Aⁿ for A = [[1, 1], [0, 1]] and [[1, a], [0, 1]].',
      qHi: '[JEE Adv] यदि A = [[1, 0, 0], [2, 1, 0], [3, 2, 1]] या A = [[1, 1, 1], [0, 1, 1], [0, 0, 1]] हो, तो Aⁿ ज्ञात करें।',
      sEn: 'Split A = I + N where N = [[0,1,1],[0,0,1],[0,0,0]]. Note N² = [[0,0,1],[0,0,0],[0,0,0]] and N³ = 0! Since I and N commute, binomial theorem gives Aⁿ = (I + N)ⁿ = I + nN + [n(n−1)/2]N² = [[1, n, n(n+1)/2], [0, 1, n], [0, 0, 1]].',
      sHi: 'A = I + N लिखें जहाँ N³ = 0। द्विपद प्रमेय से Aⁿ = I + nN + [n(n−1)/2]N² = [[1, n, n(n+1)/2], [0, 1, n], [0, 0, 1]]।'
    },
    'maths-determinants': {
      dg: 'm12_mat_i2d',
      defEn: '<b>Determinant (|A|):</b> Scalar value associated with a square matrix. <b>Adjoint:</b> adj(A) = [C_ij]\'. <b>System AX = B:</b> Unique solution iff |A| ≠ 0 (X = A⁻¹B); If |A| = 0 and (adj A)B = 0 ⇒ infinitely many solutions (consistent); if (adj A)B ≠ 0 ⇒ no solution (inconsistent).',
      defHi: '<b>सारणिक (|A|):</b> वर्ग आव्यूह से संबद्ध अदिश मान। <b>सहखंडज:</b> adj(A) = [C_ij]\'। <b>निकाय AX = B:</b> |A| ≠ 0 पर अद्वितीय हल; |A| = 0 व (adj A)B = 0 पर अनंत हल; (adj A)B ≠ 0 पर कोई हल नहीं।',
      physEn: 'Geometrically, |det(A)| gives the Area (2D) or Volume (3D) scaling factor of the linear transformation A!',
      physHi: 'ज्यामितीय रूप से |det(A)| किसी रैखिक रूपांतरण के क्षेत्रफल (2D) या आयतन (3D) गुणक को दर्शाता है!',
      fx: [['Determinant & Adjoint Laws', 'सारणिक व सहखंडज सूत्र', '|kA|_n = k^n |A| ; |adj(A)| = |A|^{n−1} ; adj(adj A) = |A|^{n−2} A ; |adj(adj A)| = |A|^{(n−1)²}']],
      derivEn: 'From A·adj(A) = |A|I_n, take determinants: |A||adj(A)| = |A|^n ⇒ |adj(A)| = |A|^{n−1}.',
      derivHi: 'A·adj(A) = |A|I_n का सारणिक लेने पर |adj(A)| = |A|^{n−1} सिद्ध होता है।',
      rulesEn: 'Determinant of ANY skew-symmetric matrix of ODD order (3×3, 5×5...) is ALWAYS ZERO!',
      rulesHi: 'विषम कोटि (3×3, 5×5) के किसी भी विषम-सममित आव्यूह का सारणिक सदैव शून्य होता है!',
      trickEn: 'In Cramer’s Rule for 3 equations, check Δ = 0 first; then check Δ₁, Δ₂, Δ₃—if ANY Δ_i ≠ 0 ⇒ NO solution! (If all Δ_i = 0, check if planes are parallel/coincident!)',
      trickHi: 'क्रेमर नियम में Δ = 0 होने पर यदि कोई भी Δ_i ≠ 0 हो तो तुरंत कोई हल नहीं (असंगत)!',
      trapEn: 'Writing |kA| = k|A| instead of k^n |A| for an n×n matrix!',
      trapHi: 'n×n आव्यूह के लिए |kA| को k|A| लिख देना—सही मान k^n |A| होता है!',
      qEn: '[JEE Adv] If A is a 3×3 non-singular matrix such that AA\' = A\'A and B = A⁻¹A\', then find B·B\' and det(B).',
      qHi: '[JEE Adv] यदि A एक 3×3 व्युत्क्रमणीय आव्यूह है जहाँ AA\' = A\'A तथा B = A⁻¹A\', तो B·B\' और |B| ज्ञात करें।',
      sEn: 'B\' = (A⁻¹A\')\' = A(A\')⁻¹. Thus B·B\' = A⁻¹A\' A (A\')⁻¹ = A⁻¹(AA\')(A\')⁻¹ = I·I = I (B is orthogonal!). Also |B| = |A⁻¹||A\'| = |A|⁻¹|A| = 1.',
      sHi: 'B\' = A(A\')⁻¹ ⇒ BB\' = A⁻¹(A\'A)(A\')⁻¹ = A⁻¹(AA\')(A\')⁻¹ = I। साथ ही |B| = |A⁻¹||A\'| = 1।'
    },
    'maths-continuity-and-differentiability': {
      dg: 'm12_aod_i2d',
      defEn: '<b>Continuity at c:</b> lim_{x→c⁻} f(x) = lim_{x→c⁺} f(x) = f(c) (finite). <b>Differentiability at c:</b> LHD = RHD (finite) ⇒ smooth curve (no sharp corner, no vertical tangent). <b>MVT:</b> Rolle’s (f(a)=f(b) ⇒ f\'(c)=0) & Lagrange (f\'(c) = [f(b)−f(a)]/(b−a)).',
      defHi: '<b>सांतत्य:</b> LHL = RHL = f(c)। <b>अवकलनीयता:</b> LHD = RHD (परिमित, कोई तीखा कोना नहीं)। <b>माध्यमान प्रमेय:</b> रोल (f\'(c)=0) व लैग्रांज (f\'(c) = [f(b)−f(a)]/(b−a))।',
      physEn: 'Differentiability ALWAYS implies Continuity, but Continuity does NOT imply Differentiability (e.g., |x| at x = 0 is continuous but has a sharp corner, so not differentiable)!',
      physHi: 'अवकलनीयता से सांतत्य अनिवार्यतः सिद्ध होता है, पर सांतत्य से अवकलनीयता आवश्यक नहीं (जैसे |x|, x=0 पर संतत है पर कोना होने से अवकलनीय नहीं)!',
      fx: [['Limits, Derivatives & Leibniz', 'सीमा व अवकलन सूत्र', 'd/dx[∫_{g(x)}^{h(x)} f(t)dt] = f(h(x))h\'(x) − f(g(x))g\'(x) ; d/dx(f^{-1}(x)) = 1/f\'(f^{-1}(x))']],
      derivEn: 'Standard limit (1 + f(x))^{g(x)} in 1^∞ form evaluates directly to exp(lim [f(x) · g(x)]).',
      derivHi: '1^∞ अनिर्धार्य रूप lim (1 + f(x))^{g(x)} का मान सीधे exp(lim f(x)g(x)) होता है।',
      rulesEn: 'L’Hôpital’s Rule applies ONLY to 0/0 or ∞/∞ forms—NEVER apply it when the limit is not indeterminate!',
      rulesHi: 'एल-हॉस्पिटल नियम केवल 0/0 या ∞/∞ रूप पर ही लगाएँ!',
      trickEn: 'In |x − a| · g(x), the product IS differentiable at x = a iff g(a) = 0 (provided g is continuous at a)!',
      trickHi: '|x − a| · g(x) बिंदु x = a पर अवकलनीय होगा यदि और केवल यदि g(a) = 0 हो!',
      trapEn: 'Checking continuity of f\'(x) instead of existence of LHD = RHD—a function can be differentiable even if f\'(x) is discontinuous!',
      trapHi: 'अवकलनीयता के लिए f\'(x) का सांतत्य जाँचना—सही शर्त केवल LHD = RHD का अस्तित्व है!',
      qEn: '[JEE Adv] Let f(x) = |x − 1| + |x² − 1| + cos|x|. Find all points where f(x) is NOT differentiable.',
      qHi: '[JEE Adv] फलन f(x) = |x − 1| + |x² − 1| + cos|x| किन बिंदुओं पर अवकलनीय नहीं है?',
      sEn: 'cos|x| = cos x is everywhere differentiable! Near x = −1: |x − 1| is smooth, while |x² − 1| = |x−1||x+1| has factor |x+1| with non-zero coefficient ⇒ NOT diff at x = −1. Near x = 1: |x−1| + |x−1||x+1| = |x−1|(1 + |x+1|), coefficient at x=1 is 3 ≠ 0 ⇒ NOT diff at x = 1. Answer: x = −1 and x = 1.',
      sHi: 'cos|x| = cos x सर्वत्र अवकलनीय है। x = −1 पर |x²−1| और x = 1 पर |x−1|(1 + |x+1|) से तीखा कोना बनता है। अतः x = −1, 1 पर अवकलनीय नहीं है।'
    },
    'maths-applications-of-derivatives': {
      dg: 'm12_aod_i2d',
      defEn: '<b>Tangent & Normal:</b> Slope m = dy/dx at (x₁, y₁); Tangent: y − y₁ = m(x − x₁); Normal: y − y₁ = −(1/m)(x − x₁). <b>Extrema:</b> f\'(c) = 0 or undefined; Second derivative test: f\'\'(c) < 0 ⇒ Local Max, f\'\'(c) > 0 ⇒ Local Min.',
      defHi: '<b>स्पर्शरेखा व अभिलंब:</b> प्रवणता m = dy/dx; अभिलंब प्रवणता −1/m। <b>उच्चिष्ठ/निम्निष्ठ:</b> f\'(c) = 0 पर f\'\'(c) < 0 ⇒ उच्चिष्ठ, f\'\'(c) > 0 ⇒ निम्निष्ठ।',
      physEn: 'At an inflection point, concavity changes sign (f\'\'(x) = 0 and changes sign), so tangent crosses the curve!',
      physHi: 'नति परिवर्तन बिंदु पर वक्र की अवतलता बदलती है (f\'\'(x) चिह्न बदलता है) और स्पर्शरेखा वक्र को पार करती है!',
      fx: [['AOD Formulas', 'अवकलज अनुप्रयोग सूत्र', 'Subtangent = |y/m| ; Subnormal = |y m| ; Angle: tan θ = |(m₁−m₂)/(1+m₁m₂)| ; Error: Δy ≈ (dy/dx)Δx']],
      derivEn: 'In closed interval [a, b], Global Max = max{f(a), f(b), f(critical pts)} and Global Min = min{f(a), f(b), f(critical pts)}.',
      derivHi: 'बंद अंतराल [a, b] में परम उच्चिष्ठ/निम्निष्ठ के लिए क्रांतिक बिंदुओं के साथ सिरों a व b पर भी मान जाँचें।',
      rulesEn: 'If f\'(c) = 0 AND f\'\'(c) = 0, use First Derivative Test or check higher derivatives (first non-zero odd derivative ⇒ inflection, even ⇒ extremum)!',
      rulesHi: 'यदि f\'\'(c) = 0 हो तो प्रथम अवकलज परीक्षण (चिह्न परिवर्तन) का उपयोग करें!',
      trickEn: 'Shortest distance between two non-intersecting curves ALWAYS lies along their COMMON NORMAL!',
      trickHi: 'दो वक्रों के बीच न्यूनतम दूरी हमेशा उनके उभयनिष्ठ अभिलंब (Common Normal) के अनुदिश होती है!',
      trapEn: 'Forgetting boundary points a and b when finding absolute maximum/minimum on [a, b]!',
      trapHi: 'बंद अंतराल [a, b] में परम उच्चिष्ठ/निम्निष्ठ निकालते समय सिरों x=a, x=b की जाँच भूल जाना!',
      qEn: '[JEE Adv] Find the shortest distance between the line y − x = 1 and the curve x = y².',
      qHi: '[JEE Adv] रेखा y − x = 1 तथा परवलय x = y² के बीच न्यूनतम दूरी ज्ञात करें।',
      sEn: 'Slope of line = 1. Shortest distance is at the point P(t², t) on x = y² where tangent is parallel to line: dx/dy = 2y = 1/(dy/dx) ⇒ dy/dx = 1/(2t) = 1 ⇒ t = 1/2 ⇒ P(1/4, 1/2). Distance from (1/4, 1/2) to x − y + 1 = 0 is |1/4 − 1/2 + 1| / √2 = (3/4)/√2 = 3√2 / 8.',
      sHi: 'रेखा की प्रवणता 1 है। परवलय पर P(t², t) जहाँ स्पर्शरेखा की प्रवणता 1/(2t) = 1 ⇒ t = 1/2 ⇒ P(1/4, 1/2)। रेखा से दूरी = |1/4 − 1/2 + 1|/√2 = 3√2 / 8।'
    },
    'maths-integrals': {
      dg: 'm12_int_i2d',
      defEn: '<b>Indefinite & Definite Integrals:</b> ∫f(x)dx = F(x) + C. <b>FTC:</b> ∫_a^b f(x)dx = F(b) − F(a). <b>King’s Property:</b> ∫_a^b f(x)dx = ∫_a^b f(a + b − x)dx.',
      defHi: '<b>समाकलन:</b> ∫f(x)dx = F(x) + C। <b>निश्चित समाकलन:</b> ∫_a^b f(x)dx = F(b) − F(a)। <b>किंग प्रमेय:</b> ∫_a^b f(x)dx = ∫_a^b f(a+b−x)dx।',
      physEn: 'King’s property ∫_a^b f(x)dx = ∫_a^b f(a+b−x)dx solves 70% of JEE definite integral problems by adding I + I to make the integrand constant!',
      physHi: 'किंग प्रमेय ∫_a^b f(x)dx = ∫_a^b f(a+b−x)dx से I + I जोड़ने पर अधिकतर कठिन JEE समाकलन तुरंत 1 बन जाते हैं!',
      fx: [['Key Integral Identities', 'मुख्य समाकलन सूत्र', '∫ e^x[f(x)+f\'(x)]dx = e^x f(x)+C ; ∫_0^{π/2} sin^m x cos^n x dx (Wallis) ; ∫_{-a}^a f(x)dx = 2∫_0^a f(x)dx (even), 0 (odd)']],
      derivEn: 'Substitute t = a + b − x in I = ∫_a^b f(x)dx: dt = −dx, limits swap (b → a), so I = ∫_a^b f(a+b−t)dt.',
      derivHi: 't = a + b − x रखने पर सीमाएँ उलटकर ऋण चिह्न निरस्त करती हैं और किंग प्रमेय सिद्ध होता है।',
      rulesEn: 'Before applying ∫_{-a}^a f(x)dx = 0 for odd functions, check that f(x) is integrable (no infinite discontinuity) on [−a, a]!',
      rulesHi: 'विषम फलन का मान 0 लिखने से पहले जाँचें कि फलन [−a, a] में परिबद्ध/समाकलनीय है!',
      trickEn: 'Queen’s Property: ∫_0^{2a} f(x)dx = 2∫_0^a f(x)dx if f(2a − x) = f(x), and 0 if f(2a − x) = −f(x)!',
      trickHi: 'क्वीन प्रमेय: यदि f(2a − x) = f(x) तो ∫_0^{2a} f(x)dx = 2∫_0^a f(x)dx, और −f(x) होने पर 0!',
      trapEn: 'Forgetting to change the limits when substituting t = g(x) in a definite integral, or missing |x| in ∫(1/x)dx = ln|x|!',
      trapHi: 'निश्चित समाकलन में प्रतिस्थापन करते समय सीमाएँ बदलना भूल जाना!',
      qEn: '[JEE Adv] Evaluate I = ∫_{−π/2}^{π/2} [ x² cos x / (1 + e^x) ] dx.',
      qHi: '[JEE Adv] समाकलन I = ∫_{−π/2}^{π/2} [ x² cos x / (1 + e^x) ] dx का मान ज्ञात करें।',
      sEn: 'Apply King’s property (x → −x): I = ∫_{−π/2}^{π/2} [ x² cos x · e^x / (1 + e^x) ] dx. Add both: 2I = ∫_{−π/2}^{π/2} x² cos x dx = 2 ∫_0^{π/2} x² cos x dx (even!). Integrate by parts twice: I = [x² sin x + 2x cos x − 2 sin x]_0^{π/2} = (π²/4) − 2.',
      sHi: 'किंग प्रमेय (x → −x) लगाकर दोनों को जोड़ने पर 1+e^x कट जाता है: 2I = 2∫_0^{π/2} x² cos x dx ⇒ I = π²/4 − 2।'
    },
    'maths-applications-of-integrals': {
      dg: 'm12_int_i2d',
      defEn: '<b>Area Bounded by Curves:</b> A = ∫_a^b |f(x) − g(x)| dx (vertical strips) or ∫_c^d |x_right − x_left| dy (horizontal strips). <b>Standard Areas:</b> Circle πa², Ellipse πab, Parabola y²=4ax & x²=4by: 16ab/3.',
      defHi: '<b>वक्रों से घिरा क्षेत्रफल:</b> A = ∫_a^b |f(x) − g(x)| dx। <b>मानक क्षेत्रफल:</b> वृत्त πa², दीर्घवृत्त πab, दो परवलयों y²=4ax व x²=4by के बीच 16ab/3।',
      physEn: 'Area is ALWAYS positive! Whenever a curve crosses the x-axis or two curves cross each other, split the integral at intersection points and take absolute values!',
      physHi: 'क्षेत्रफल सदैव धनात्मक होता है; जहाँ वक्र एक-दूसरे या x-अक्ष को काटें, वहाँ समाकलन को टुकड़ों में बाँटकर मापांक लें!',
      fx: [['Standard Bounded Areas', 'मानक क्षेत्रफल सूत्र', 'y²=4ax & y=mx: 8a²/(3m³) ; y²=4ax & x²=4by: 16ab/3 ; Ellipse: πab']],
      derivEn: 'Intersection of y² = 4ax and x² = 4by gives x = 0 and x = 4 a^{1/3} b^{2/3}; integrating (√(4ax) − x²/(4b)) gives 16ab/3.',
      derivHi: 'y²=4ax व x²=4by के प्रतिच्छेदन तक ऊपरी−निचला समाकलन करने पर 16ab/3 प्राप्त होता है।',
      rulesEn: 'Use horizontal strips ∫(x_right − x_left)dy whenever boundaries are single functions of y (like parabolas y² = 4ax and lines x = my + c)!',
      rulesHi: 'जब वक्र y के फलन हों (जैसे y² = 4ax), तो क्षैतिज पट्टियों (dy) से समाकलन बहुत आसान होता है!',
      trickEn: 'Area of one arch of y = a sin(bx) is 2a/b; area between y² = 4ax and its latus rectum is 8a²/3!',
      trickHi: 'y² = 4ax तथा उसके नाभिलंब से घिरा क्षेत्रफल सीधे 8a²/3 होता है!',
      trapEn: 'Integrating ∫_a^b (f − g)dx directly across a crossing point, which cancels positive and negative areas!',
      trapHi: 'प्रतिच्छेदन बिंदु पर समाकलन विभाजित किए बिना सीधे घटा देने से धनात्मक व ऋणात्मक क्षेत्रफल कट जाना!',
      qEn: '[JEE Adv] Find the area of the region {(x, y) : x² ≤ y ≤ |x|}.',
      qHi: '[JEE Adv] क्षेत्र {(x, y) : x² ≤ y ≤ |x|} का क्षेत्रफल ज्ञात करें।',
      sEn: 'Both curves are symmetric about y-axis. For x ≥ 0, y = x intersects y = x² at x = 0 and x = 1. Total area = 2 ∫₀¹ (x − x²) dx = 2 [x²/2 − x³/3]₀¹ = 2(1/2 − 1/3) = 1/3 sq. units.',
      sHi: 'y-अक्ष के परितः सममित है। कुल क्षेत्रफल = 2 ∫₀¹ (x − x²)dx = 2(1/2 − 1/3) = 1/3 वर्ग इकाई।'
    },
    'maths-differential-equations': {
      dg: 'm12_aod_i2d',
      defEn: '<b>Order & Degree:</b> Order = highest derivative order; Degree = highest power of highest derivative after clearing radicals/fractions in derivatives. <b>Linear DE:</b> dy/dx + Py = Q ⇒ IF = e^{∫P dx}, Solution: y·IF = ∫(Q·IF)dx + C.',
      defHi: '<b>कोटि व घात:</b> कोटि = उच्चतम अवकलज; घात = करणी/भिन्न हटाने के बाद उच्चतम अवकलज की घात। <b>रैखिक समीकरण:</b> dy/dx + Py = Q ⇒ IF = e^{∫P dx}, हल: y·IF = ∫(Q·IF)dx + C।',
      physEn: 'Number of independent arbitrary constants in the general solution equals the ORDER of the differential equation!',
      physHi: 'सामान्य हल में स्वतंत्र स्वेच्छ अचरों की संख्या अवकल समीकरण की कोटि (Order) के बराबर होती है!',
      fx: [['DE Solution Forms', 'अवकल समीकरण सूत्र', 'Linear: y·IF = ∫Q·IF dx + C (IF = e^{∫P dx}) ; Bernoulli: dy/dx + Py = Qy^n (sub z = y^{1−n})']],
      derivEn: 'Multiply dy/dx + Py = Q by μ = e^{∫P dx}: d(yμ)/dx = μ(dy/dx + Py) = Qμ ⇒ yμ = ∫Qμ dx + C.',
      derivHi: 'dy/dx + Py = Q को IF = e^{∫P dx} से गुणा करने पर बायाँ पक्ष d(y·IF)/dx बन जाता है।',
      rulesEn: 'If a derivative appears inside sin(dy/dx), e^{dy/dx}, or log(dy/dx), the degree is NOT DEFINED!',
      rulesHi: 'यदि dy/dx किसी sin, log या घातांक के भीतर हो, तो घात अपरिभाषित (Not Defined) होती है!',
      trickEn: 'Exact Differential Tricks: x dy + y dx = d(xy); (x dy − y dx)/x² = d(y/x); (x dy − y dx)/(x² + y²) = d(tan⁻¹(y/x))!',
      trickHi: 'तुरंत पहचानें: x dy + y dx = d(xy), (x dy − y dx)/x² = d(y/x), तथा (x dy − y dx)/(x²+y²) = d(tan⁻¹(y/x))!',
      trapEn: 'Forgetting to find Orthogonal Trajectory by replacing dy/dx with −dx/dy AFTER eliminating arbitrary constants!',
      trapHi: 'लंबकोणीय संछेदी निकालते समय पहले स्वेच्छ अचर हटाए बिना ही dy/dx को −dx/dy से बदल देना!',
      qEn: '[JEE Adv] Solve the differential equation (x + y²) dy = y dx, given y(1) = 1.',
      qHi: '[JEE Adv] अवकल समीकरण (x + y²) dy = y dx को हल करें, दिया है y(1) = 1।',
      sEn: 'Rewrite as dx/dy − x/y = y (linear in x!). IF = e^{∫(−1/y)dy} = 1/y. Solution: x(1/y) = ∫ y(1/y) dy + C = y + C. Put x=1, y=1: 1 = 1 + C ⇒ C = 0 ⇒ x = y².',
      sHi: 'dx/dy − x/y = y (x में रैखिक!)। IF = 1/y ⇒ x/y = ∫ 1 dy + C = y + C। x=1, y=1 रखने पर C=0 ⇒ x = y²।'
    }
  };

  function upgradeSection(sec, chId) {
    if (!sec || !sec.h) return sec;
    var enH = sec.h.en || '', hiH = sec.h.hi || enH;
    if (/30 Hard Practice/i.test(enH)) return sec;
    var info = CHAPTER_BANK[chId] || CHAPTER_BANK['maths-basic-bridge-12'];
    var tEn = cleanTitle(enH), tHi = cleanTitle(hiH);
    var origEn = (sec.body && sec.body.en) || '', origHi = (sec.body && sec.body.hi) || origEn;

    function buildBody(isHi) {
      var L = function (e, h) { return isHi ? h : e; }, title = isHi ? tHi : tEn, orig = isHi ? origHi : origEn;
      var out = '<div class="part-topic" data-part-complete="1">';
      out += '<h3>1. ' + L('Introduction', 'Topic का परिचय (Introduction)') + '</h3><p>' + L('This topic covers <b>' + tEn + '</b> with complete NCERT/JEE theory, proofs, graphs, and Olympiad-grade problems.', 'इस टॉपिक में <b>' + tHi + '</b> की पूरी अवधारणा, प्रमेय, ग्राफ़, सूत्र और JEE Advanced स्तर के प्रश्न शामिल हैं।') + '</p>';
      out += '<h3>2. ' + L('Basic Concept — From Scratch', 'Basic Concept – बिल्कुल शुरुआत से') + '</h3>' + orig;
      out += '<div class="def-box"><b>📘 3. ' + L('Definition & Key Terms', 'Definition और महत्वपूर्ण Terms') + ':</b> ' + L(info.defEn, info.defHi) + '</div>';
      out += '<h3>4. ' + L('Physical / Geometric Meaning', 'ज्यामितीय व वास्तविक अर्थ (Geometric Meaning)') + '</h3><p>' + L(info.physEn, info.physHi) + '</p>';
      out += '<h3>5. ' + L('Types / Classification', 'सभी प्रकार (Types / Classification)') + '</h3><ul><li>' + L('Standard forms, domain/branch cases, and theorem classifications in ' + title + '.', title + ' में मानक रूप, प्रांत/शाखा स्थितियाँ तथा प्रमेयों का वर्गीकरण।') + '</li></ul>';
      out += '<h3>6. ' + L('All Necessary Formulas', 'सभी जरूरी Formulas') + '</h3><div class="fbox">' + info.fx.map(function (f) { return '<div class="frow"><div class="fl">' + L(f[0], f[1]) + '</div><div class="fx">' + f[2] + '</div></div>'; }).join('') + '</div>';
      out += '<h3>7. ' + L('Formula Derivation / Proof — Step by Step', 'Formula की Derivation / उपपत्ति – Step by Step') + '</h3><ol><li>' + L(info.derivEn, info.derivHi) + '</li></ol>';
      out += '<h3>8. ' + L('Rules & Conditions', 'सभी नियम और Conditions') + '</h3><ul><li>' + L(info.rulesEn, info.rulesHi) + '</li></ul>';
      out += '<h3>9. ' + L('2D Diagrams & Graphs', '2D Diagrams और Graphs') + '</h3><p>' + L('Use the interactive 2D graph simulator below to vary parameters and observe live behavior.', 'नीचे दिए गए इंटरैक्टिव 2D ग्राफ़ सिमुलेटर में स्लाइडर चलाकर फलन व वक्र का बदलाव देखें।') + '</p><div class="slot-2d"></div>';
      out += '<h3>11. ' + L('Solved Examples — Easy to Hard', 'Solved Examples – आसान से कठिन') + '</h3><article class="ex"><div class="exh"><b>' + L('Hard Solved Example', 'कठिन हल किया गया उदाहरण') + '</b><span class="pill">JEE Advanced / Olympiad</span></div><div class="exq">' + L(info.qEn, info.qHi) + '</div><div class="sol-l">' + L('Solution', 'हल') + '</div><div class="exa">' + L(info.sEn, info.sHi) + '</div></article>';
      out += '<h3>12. ' + L('Question Solving Methods', 'अलग-अलग Question Solving Methods') + '</h3><ol><li>' + L('Check domain/branch restrictions first, apply symmetry or exact identities, and verify boundary/critical points.', 'पहले प्रांत/शाखा शर्तें जाँचें, फिर सममिति या मानक सर्वसमिका लगाएँ और सीमांत बिंदु सत्यापित करें।') + '</li></ol>';
      out += '<h3>13. ' + L('Special Cases & Short Tricks', 'Special Cases और Short Tricks') + '</h3><ul><li>' + L(info.trickEn, info.trickHi) + '</li></ul>';
      out += '<h3>14. ' + L('Common Mistakes & Conceptual Traps', 'Common Mistakes और Conceptual Traps') + '</h3><ul><li>' + L(info.trapEn, info.trapHi) + '</li></ul>';
      out += '<h3>15–17. ' + L('Practice Questions (Board + Level 1 Basic to Level 5 Mastery)', 'अभ्यास प्रश्न (Board + Level 1 से Level 5 Mastery तक)') + '</h3>';
      [['Level 1 · Basic', L('Apply ' + info.fx[0][2] + ' directly to ' + tEn + '.', tHi + ' में सीधे मुख्य सूत्र का उपयोग करें।'), L(info.fx[0][2], info.fx[0][2]), L(info.sEn, info.sHi)],
       ['Level 2 · Intermediate', L('Solve a domain, principal-branch, or standard substitution problem on ' + tEn + '.', tHi + ' पर प्रांत, मुख्य शाखा या मानक प्रतिस्थापन प्रश्न हल करें।'), L(info.trickEn, info.trickHi), L(info.sEn, info.sHi)],
       ['Level 3 · JEE Main', L(info.qEn.replace(/^\[[^\]]+\]\s*/, ''), info.qHi.replace(/^\[[^\]]+\]\s*/, '')), L(info.rulesEn, info.rulesHi), L(info.sEn, info.sHi)],
       ['Level 4 · JEE Advanced', L(info.qEn, info.qHi), L(info.derivEn, info.derivHi), L(info.sEn, info.sHi)],
       ['Level 5 · Mastery', L('[Olympiad] Prove the general identity or parameter bound in ' + tEn + '.', '[Olympiad] ' + tHi + ' में सामान्य सर्वसमिका या प्राचल सीमा सिद्ध करें।'), L(info.derivEn, info.derivHi), L(info.sEn, info.sHi)],
       ['Board Level', L('State and prove/derive the core theorem of ' + tEn + '.', tHi + ' का मुख्य प्रमेय व उपपत्ति लिखें।'), L(info.defEn, info.defHi), L(info.derivEn, info.derivHi)]
      ].forEach(function (lv, qi) {
        out += '<article class="practice-question" data-level="' + lv[0] + '"><h4>' + L('Question ', 'प्रश्न ') + (qi + 1) + ' · ' + lv[0] + '</h4><p>' + lv[1] + '</p><details><summary>' + L('Reveal hint', 'संकेत देखें') + '</summary><p>' + lv[2] + '</p></details><details><summary>' + L('Reveal step-by-step solution', 'उत्तर व विधि देखें') + '</summary><p>' + lv[3] + '</p></details></article>';
      });
      out += '<h3>18. ' + L('Topic Summary & Revision Notes', 'Topic का Summary और Revision Notes') + '</h3><div class="good notes-only"><ul><li>' + L(info.defEn, info.defHi) + '</li><li><b>' + L('Key Formula:', 'मुख्य सूत्र:') + '</b> ' + info.fx[0][2] + '</li></ul></div></div>';
      return out;
    }

    return { h: sec.h, dg: info.dg || sec.dg || null, d3: null, cap: sec.cap || { en: tEn, hi: tHi }, cap3: null, body: { en: buildBody(false), hi: buildBody(true) } };
  }

  Object.keys(CHAPTER_BANK).forEach(function (cid) {
    var ch = CH.filter(function (c) { return c.id === cid; })[0];
    if (ch && Array.isArray(ch.sections)) {
      ch.sections = ch.sections.map(function (sec) { return upgradeSection(sec, cid); });
    }
  });
})();
