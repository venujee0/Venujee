// Part 16 Complete Upgrade: Class 11 Maths — Chapter 1: Sets (All 37 Topics)
(function () {
  'use strict';
  var CH = window.VENU_CHAPTERS_DATA || [];
  var DG = window.VENU_DG || {};
  DG['math_venn_i2d'] = '<div class="i2d" data-i2d="math_venn_2d"></div>';
  DG['math_interval_i2d'] = '<div class="i2d" data-i2d="math_interval_2d"></div>';

  function cleanTitle(str) {
    return String(str || '').replace(/^\d+(?:\.\d+)*\.?\s*/, '').replace(/\s*—\s*अवधारणा$/, '').trim();
  }

  var BANK = [
    {
      re: /What is a set|Standard sets|Ways of writing a set/i,
      dgOverride: 'math_venn_i2d',
      defEn: '<b>Set:</b> A well-defined collection of distinct objects (elements). <b>Roster Form:</b> Lists elements in braces, e.g., {2, 3, 5}. <b>Set-Builder Form:</b> {x : P(x)}. <b>Standard Sets:</b> ℕ ⊂ W ⊂ ℤ ⊂ ℚ ⊂ ℝ ⊂ ℂ.',
      defHi: '<b>समुच्चय:</b> सुपरिभाषित एवं भिन्न वस्तुओं का संग्रह। <b>रोस्टर रूप:</b> अवयवों की सूची {2, 3, 5}। <b>समुच्चय-निर्माण रूप:</b> {x : P(x)}। <b>मानक समुच्चय:</b> ℕ ⊂ W ⊂ ℤ ⊂ ℚ ⊂ ℝ ⊂ ℂ।',
      physEn: '"Well-defined" means there is ZERO ambiguity whether an object belongs to the collection—subjective collections like "top 5 cricketers" are NOT sets!',
      physHi: '"सुपरिभाषित" का अर्थ है किसी वस्तु के समुच्चय में होने या न होने पर कोई संदेह न हो—व्यक्तिगत राय वाले संग्रह समुच्चय नहीं होते!',
      fx: [['Set Membership & Standard Sets', 'अवयव व मानक समुच्चय', 'x ∈ A (belongs) ; x ∉ A ; ℕ = {1,2,3,…} ; ℤ = {0,±1,…} ; ℚ = {p/q : p,q∈ℤ, q≠0}']],
      derivEn: 'Order of elements and repetition do NOT change a set: {1, 2, 2, 3} = {3, 1, 2}. Set-builder {x ∈ ℤ : x² − 5x + 6 = 0} uniquely converts to roster {2, 3}.',
      derivHi: 'समुच्चय में अवयवों का क्रम और पुनरावृत्ति मायने नहीं रखती: {1, 2, 2, 3} = {3, 1, 2}।',
      rulesEn: 'In set-builder form, ALWAYS check the universal domain (x ∈ ℕ vs x ∈ ℤ vs x ∈ ℝ) before listing elements!',
      rulesHi: 'समुच्चय-निर्माण रूप से रोस्टर रूप लिखते समय हमेशा x के डोमेन (ℕ, ℤ या ℝ) की जाँच करें!',
      trickEn: 'For Diophantine set-builder equations like x² − y² = p (prime), factor (x−y)(x+y) = p directly in integers!',
      trickHi: 'पूर्णांक समुच्चय समीकरणों में गुणनखंड (x−y)(x+y) = k बनाकर सीधे सभी पूर्णांक युग्म प्राप्त किए जाते हैं!',
      trapEn: 'Writing {0} as an empty set—{0} has 1 element (0), whereas φ = {} has 0 elements!',
      trapHi: '{0} को रिक्त समुच्चय समझ लेना—{0} में एक अवयव 0 है, जबकि φ = {} में 0 अवयव होते हैं!',
      qEn: '[JEE Adv / IOQM] Express A = {(x, y) ∈ ℤ × ℤ : x² + y² ≤ 25 and |x − y| = 1} in roster form and find n(A).',
      qHi: '[JEE Adv / IOQM] समुच्चय A = {(x, y) ∈ ℤ × ℤ : x² + y² ≤ 25 तथा |x − y| = 1} को रोस्टर रूप में लिखें व n(A) ज्ञात करें।',
      sEn: 'If y = x − 1: x² + (x−1)² ≤ 25 ⇒ 2x² − 2x − 24 ≤ 0 ⇒ x² − x − 12 ≤ 0 ⇒ −3 ≤ x ≤ 4 (8 integer values). Similarly y = x + 1 gives x ∈ [−4, 3] (8 integer values). No overlap since x−1 ≠ x+1 ⇒ n(A) = 16.',
      sHi: 'y = x − 1 रखने पर x² − x − 12 ≤ 0 ⇒ x ∈ [−3, 4] (8 मान)। y = x + 1 से x ∈ [−4, 3] (8 मान)। कुल n(A) = 16।'
    },
    {
      re: /Types of sets|Empty set|Disjoint|overlapping|equivalent/i,
      dgOverride: 'math_venn_i2d',
      defEn: '<b>Empty Set (φ):</b> Zero elements. <b>Singleton:</b> Exactly 1 element. <b>Equal Sets (A = B):</b> Identical elements. <b>Equivalent Sets (A ~ B):</b> Same cardinality n(A) = n(B). <b>Disjoint:</b> A ∩ B = φ.',
      defHi: '<b>रिक्त समुच्चय (φ):</b> शून्य अवयव। <b>एकल समुच्चय:</b> ठीक 1 अवयव। <b>समान समुच्चय:</b> ठीक वही अवयव। <b>समतुल्य समुच्चय:</b> n(A) = n(B)। <b>असंयुक्त:</b> A ∩ B = φ।',
      physEn: 'Every pair of equal sets is automatically equivalent, but equivalent sets need NOT be equal ({1,2} ~ {a,b} yet {1,2} ≠ {a,b})!',
      physHi: 'समान समुच्चय हमेशा समतुल्य होते हैं, पर समतुल्य समुच्चयों का समान होना जरूरी नहीं है!',
      fx: [['Cardinality & Equivalence', 'गणनांक व समतुल्यता', 'n(φ) = 0 ; n({φ}) = 1 ; A = B ⇔ (A⊆B ∧ B⊆A) ; A ~ B ⇔ n(A) = n(B)']],
      derivEn: 'Two sets A and B are equivalent iff there exists a bijection (one-to-one correspondence) between them; for finite sets this reduces to n(A) = n(B).',
      derivHi: 'दो समुच्चय समतुल्य तब होते हैं जब उनके बीच एकैकी आच्छादक संगति हो; परिमित समुच्चयों में n(A) = n(B)।',
      rulesEn: 'φ, {φ}, and {0} are ALL distinct: n(φ) = 0, while n({φ}) = 1 and n({0}) = 1!',
      rulesHi: 'φ, {φ} और {0} तीनों भिन्न हैं: φ में 0 अवयव हैं जबकि {φ} व {0} में 1 अवयव है!',
      trickEn: 'To test whether {x ∈ ℝ : f(x) = 0} is empty, check discriminant D < 0 or range mismatch (e.g. sin x = 2 ⇒ φ)!',
      trickHi: 'समुच्चय रिक्त है या नहीं यह जाँचने के लिए D < 0 या परिसर सीमा (जैसे sin x = 2 ⇒ φ) देखें!',
      trapEn: 'Assuming {x ∈ ℝ : x² + 1 = 0} = {x ∈ ℂ : x² + 1 = 0}—the first is φ, the second is {i, −i}!',
      trapHi: 'वास्तविक संख्याओं में x² + 1 = 0 का समुच्चय φ है, जबकि सम्मिश्र संख्याओं में {i, −i} है!',
      qEn: '[JEE Adv] Let A = {x ∈ ℝ : |x − 1| + |x − 2| + |x − 3| = 1} and B = {x ∈ ℝ : sin²x − 3 sin x + 2 = 0}. Check whether A and B are empty, singleton, or disjoint.',
      qHi: '[JEE Adv] A = {x ∈ ℝ : |x − 1| + |x − 2| + |x − 3| = 1} तथा B = {x ∈ ℝ : sin²x − 3 sin x + 2 = 0}। जाँचें कि A व B रिक्त, एकल या असंयुक्त हैं।',
      sEn: 'Minimum of |x−1|+|x−2|+|x−3| occurs at median x = 2 and equals 1 + 0 + 1 = 2 > 1 ⇒ A = φ! For B, (sin x − 1)(sin x − 2) = 0 ⇒ sin x = 1 ⇒ B is infinite ({2nπ + π/2 : n ∈ ℤ}). Thus A = φ and A ∩ B = φ.',
      sHi: '|x−1|+|x−2|+|x−3| का न्यूनतम मान x = 2 पर 2 है, अतः A = φ! B में sin x = 1 से अनंत हल हैं, और A ∩ B = φ है।'
    },
    {
      re: /Subsets|Counting subsets|power set|Nested sets/i,
      dgOverride: 'math_venn_i2d',
      defEn: '<b>Subset (A ⊆ B):</b> Every x ∈ A implies x ∈ B. <b>Proper Subset (A ⊂ B):</b> A ⊆ B and A ≠ B. <b>Power Set P(A):</b> Collection of all subsets of A; if n(A) = m, then n(P(A)) = 2^m.',
      defHi: '<b>उपसमुच्चय (A ⊆ B):</b> प्रत्येक x ∈ A के लिए x ∈ B। <b>घात समुच्चय P(A):</b> A के सभी उपसमुच्चयों का समुच्चय; n(P(A)) = 2^m।',
      physEn: 'Each of the m elements has 2 independent binary choices: "IN the subset" or "OUT of the subset", giving 2 × 2 × … × 2 = 2^m subsets!',
      physHi: 'प्रत्येक अवयव के पास 2 विकल्प ("शामिल" या "बाहर") होते हैं, अतः कुल 2^m उपसमुच्चय बनते हैं!',
      fx: [['Power Set & Subsets', 'घात समुच्चय सूत्र', 'n(P(A)) = 2^m ; Proper subsets = 2^m − 1 ; Non-empty proper = 2^m − 2 ; n(P(P(φ))) = 2^(2^0) = 2']],
      derivEn: 'Summing subsets of size k from 0 to m gives Σ C(m, k) = (1 + 1)^m = 2^m by Binomial Theorem.',
      derivHi: 'सभी आकार k = 0 से m के उपसमुच्चयों का योग Σ C(m, k) = (1 + 1)^m = 2^m होता है।',
      rulesEn: 'For nested chains φ ⊆ A₁ ⊆ A₂ ⊆ … ⊆ A_k ⊆ S where |S| = n, each element of S independently chooses the FIRST set A_i it enters (k + 1 choices total) ⇒ (k + 1)^n chains!',
      rulesHi: 'यदि A₁ ⊆ A₂ ⊆ … ⊆ A_k ⊆ S (|S| = n) हो, तो प्रत्येक अवयव के पास k + 1 विकल्प होते हैं ⇒ कुल (k + 1)^n श्रृंखलाएँ!',
      trickEn: 'Number of ordered pairs (A, B) of subsets of S (|S|=n) with A ⊆ B is 3^n; with A ∩ B = φ is ALSO 3^n!',
      trickHi: 'S (|S|=n) के उपसमुच्चय युग्म (A, B) जहाँ A ⊆ B हो, या A ∩ B = φ हो, की संख्या सीधे 3^n होती है!',
      trapEn: 'Confusing ∈ and ⊆: if A = {1, {2, 3}}, then {2, 3} ∈ A is TRUE, while {2, 3} ⊆ A is FALSE (correct: {{2, 3}} ⊆ A)!',
      trapHi: 'यदि A = {1, {2, 3}} हो तो {2, 3} ∈ A सत्य है पर {2, 3} ⊆ A असत्य (सही {{2, 3}} ⊆ A है)!',
      qEn: '[JEE Adv] Let S = {1, 2, 3, 4, 5}. Find the number of ordered triples (A, B, C) of subsets of S such that A ∪ B ∪ C = S and A ∩ B ∩ C = φ.',
      qHi: '[JEE Adv] S = {1, 2, 3, 4, 5} के उपसमुच्चयों के ऐसे क्रमित त्रिक (A, B, C) की संख्या ज्ञात करें जिनके लिए A ∪ B ∪ C = S और A ∩ B ∩ C = φ हो।',
      sEn: 'Each element x ∈ S has 2³ = 8 membership patterns in (A, B, C). A ∪ B ∪ C = S forbids (0,0,0), and A ∩ B ∩ C = φ forbids (1,1,1), leaving 8 − 2 = 6 valid patterns per element. Total triples = 6⁵ = 7776.',
      sHi: 'प्रत्येक अवयव के 8 में से (0,0,0) व (1,1,1) वर्जित हैं, अतः 6 विकल्प बचते हैं। कुल त्रिक = 6⁵ = 7776।'
    },
    {
      re: /Intervals|Interval notation and inequalities/i,
      dgOverride: 'math_interval_i2d',
      defEn: '<b>Open Interval (a, b):</b> {x ∈ ℝ : a < x < b}. <b>Closed [a, b]:</b> {x ∈ ℝ : a ≤ x ≤ b}. <b>Semi-open [a, b) or (a, b]:</b> includes one endpoint. Infinite intervals use ( ) at ±∞ ALWAYS.',
      defHi: '<b>विवृत अंतराल (a, b):</b> a < x < b। <b>संवृत [a, b]:</b> a ≤ x ≤ b। अनंत (±∞) पर हमेशा छोटा कोष्ठक ( ) लगता है।',
      physEn: 'Length of every bounded interval (a, b), [a, b], [a, b), (a, b] is b − a; endpoints only affect boundary inclusion and max/min existence!',
      physHi: 'चारों परिबद्ध अंतरालों की लंबाई b − a होती है; कोष्ठक केवल अंतिम बिंदुओं के शामिल होने या न होने को दर्शाते हैं!',
      fx: [['Intervals & Wavy Curve', 'अंतराल व असमिका', '[a,b] ∩ (b,c] = φ ; [a,b] ∩ [b,c] = {b} ; (a,b)\' = (−∞,a] ∪ [b,∞)']],
      derivEn: 'In wavy-curve method for P(x)/Q(x) ≥ 0, factorize numerator and denominator, mark roots on ℝ, flip sign across odd-power factors and keep sign across even-power factors.',
      derivHi: 'वेवी-कर्व विधि में विषम घात वाले गुणनखंड पर चिह्न बदलता है और सम घात वाले पर अपरिवर्तित रहता है।',
      rulesEn: 'Denominator roots are NEVER included in [ ]—always mark them with hollow circle ( )!',
      rulesHi: 'हर (denominator) के मूल कभी भी उत्तर में शामिल नहीं होते—उन पर हमेशा विवृत कोष्ठक ( ) रखें!',
      trickEn: 'If (x − α)²ⁿ appears in numerator with ≥ 0, remember x = α is an isolated valid point {α} even if adjacent intervals are negative!',
      trickHi: 'यदि अंश में (x − α)²ⁿ हो और असमिका ≥ 0 हो, तो x = α को एकाकी बिंदु {α} के रूप में जोड़ना न भूलें!',
      trapEn: 'Writing [−∞, ∞] instead of (−∞, ∞), or multiplying an inequality by a variable x without knowing the sign of x!',
      trapHi: 'असमिका को बिना चिह्न जाने चर x से गुणा कर देना, या ∞ पर [ ] लगा देना!',
      qEn: '[JEE Adv] Let A = {x ∈ ℝ : (x² − 4)(x − 1)² / (x² − x − 6) ≤ 0} and B = [−2, 3). Find A ∩ B and A − B.',
      qHi: '[JEE Adv] A = {x ∈ ℝ : (x² − 4)(x − 1)² / (x² − x − 6) ≤ 0} तथा B = [−2, 3) हो, तो A ∩ B और A − B ज्ञात करें।',
      sEn: 'Factor: (x−2)(x+2)(x−1)² / [(x−3)(x+2)] ≤ 0. Note x ≠ −2, 3. Cancel (x+2) for x ≠ −2: (x−2)(x−1)²/(x−3) ≤ 0 ⇒ A = [2, 3) ∪ {1}. Since 1 ∈ [−2, 3) and [2, 3) ⊂ [−2, 3), A ∩ B = [2, 3) ∪ {1} and A − B = φ!',
      sHi: 'गुणनखंड से (x−2)(x−1)²/(x−3) ≤ 0 (x ≠ −2, 3) ⇒ A = [2, 3) ∪ {1}। अतः A ∩ B = [2, 3) ∪ {1} और A − B = φ!'
    },
    {
      re: /Universal set|Operations on sets|Union of sets|Intersection of sets|Difference of sets|Complement of a set|Symmetric difference/i,
      dgOverride: 'math_venn_i2d',
      defEn: '<b>Union (A ∪ B):</b> x ∈ A or x ∈ B. <b>Intersection (A ∩ B):</b> x ∈ A and x ∈ B. <b>Difference (A − B):</b> A ∩ B\'. <b>Symmetric Difference (A Δ B):</b> (A − B) ∪ (B − A) = (A ∪ B) − (A ∩ B).',
      defHi: '<b>संघ (A ∪ B):</b> x ∈ A या B। <b>प्रतिच्छेद (A ∩ B):</b> दोनों में। <b>अंतर (A − B):</b> A ∩ B\'। <b>सममित अंतर (A Δ B):</b> (A ∪ B) − (A ∩ B)।',
      physEn: 'Venn diagrams partition U into 2^k disjoint regions for k sets (4 regions for 2 sets, 8 regions for 3 sets)—any set expression is just a subset of these atomic regions!',
      physHi: 'वेन आरेख सार्वत्रिक समुच्चय U को k समुच्चयों के लिए 2^k असंयुक्त भागों में बाँटता है—हर व्यंजक इन्हीं भागों का योग है!',
      fx: [['Set Operations', 'समुच्चय संक्रियाएँ', 'A − B = A ∩ B\' ; A Δ B = (A∪B) − (A∩B) ; (A\')\' = A ; A ∩ A\' = φ']],
      derivEn: 'A Δ B = (A − B) ∪ (B − A) = (A ∩ B\') ∪ (B ∩ A\') contains elements in EXACTLY one of A or B.',
      derivHi: 'A Δ B में वे अवयव होते हैं जो A और B में से ठीक एक में हों: (A ∩ B\') ∪ (B ∩ A\')।',
      rulesEn: 'Symmetric difference Δ is BOTH commutative and associative: (A Δ B) Δ C = A Δ (B Δ C), with identity φ and A Δ A = φ!',
      rulesHi: 'सममित अंतर Δ क्रमविनिमेय और साहचर्य दोनों है: (A Δ B) Δ C = A Δ (B Δ C) तथा A Δ A = φ!',
      trickEn: 'In (A Δ B) Δ C, an element belongs to the result iff it belongs to an ODD number (1 or 3) of the sets A, B, C!',
      trickHi: '(A Δ B) Δ C में वे अवयव आते हैं जो A, B, C में से विषम संख्या (1 या 3) बार उपस्थित हों!',
      trapEn: 'Assuming A − B = B − A (set difference is NOT commutative) or (A − B) ∪ B = A (false unless B ⊆ A)!',
      trapHi: 'A − B = B − A मान लेना या (A − B) ∪ B = A लिख देना (यह तभी सत्य है जब B ⊆ A हो)!',
      qEn: '[JEE Adv] If A, B, C are sets such that A Δ B = A Δ C, prove or disprove whether B = C, and find (A Δ B) Δ (B Δ C) Δ (C Δ A).',
      qHi: '[JEE Adv] यदि A Δ B = A Δ C हो तो क्या B = C होगा? साथ ही (A Δ B) Δ (B Δ C) Δ (C Δ A) का मान ज्ञात करें।',
      sEn: 'Take Δ with A on both sides: A Δ (A Δ B) = A Δ (A Δ C) ⇒ (A Δ A) Δ B = (A Δ A) Δ C ⇒ φ Δ B = φ Δ C ⇒ B = C (cancellation holds!). Second: (A Δ A) Δ (B Δ B) Δ (C Δ C) = φ Δ φ Δ φ = φ.',
      sHi: 'दोनों ओर A से Δ लेने पर (A Δ A) Δ B = (A Δ A) Δ C ⇒ B = C! तथा दूसरे व्यंजक में प्रत्येक पद दो बार आने से उत्तर φ होगा।'
    },
    {
      re: /Laws of set algebra|How to write a proof/i,
      dgOverride: 'math_venn_i2d',
      defEn: '<b>Distributive Laws:</b> A ∪ (B ∩ C) = (A ∪ B) ∩ (A ∪ C); A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C). <b>De Morgan’s Laws:</b> (A ∪ B)\' = A\' ∩ B\'; (A ∩ B)\' = A\' ∪ B\'. <b>Absorption:</b> A ∪ (A ∩ B) = A.',
      defHi: '<b>बंटन नियम:</b> A ∪ (B ∩ C) = (A ∪ B) ∩ (A ∪ C)। <b>डी-मॉर्गन नियम:</b> (A ∪ B)\' = A\' ∩ B\'। <b>अवशोषण नियम:</b> A ∪ (A ∩ B) = A।',
      physEn: 'By Duality Principle, swapping ∪ ↔ ∩ and U ↔ φ in any valid set identity produces another valid set identity!',
      physHi: 'द्वैतता सिद्धांत से किसी भी सत्य समुच्चय सर्वसमिका में ∪ ↔ ∩ और U ↔ φ बदलने पर नया सत्य सूत्र मिलता है!',
      fx: [['Laws of Set Algebra', 'समुच्चय बीजगणित नियम', '(A∪B)\' = A\'∩B\' ; (A∩B)\' = A\'∪B\' ; A − (B∪C) = (A−B) ∩ (A−C) ; A − (B∩C) = (A−B) ∪ (A−C)']],
      derivEn: 'Element method: x ∈ (A ∪ B)\' ⇔ x ∉ (A ∪ B) ⇔ (x ∉ A) ∧ (x ∉ B) ⇔ (x ∈ A\') ∧ (x ∈ B\') ⇔ x ∈ A\' ∩ B\'.',
      derivHi: 'अवयव विधि: x ∈ (A∪B)\' ⇔ x ∉ A तथा x ∉ B ⇔ x ∈ A\' ∩ B\'।',
      rulesEn: 'To prove X = Y by element method, you MUST prove BOTH X ⊆ Y and Y ⊆ X!',
      rulesHi: 'अवयव विधि से X = Y सिद्ध करने के लिए X ⊆ Y और Y ⊆ X दोनों सिद्ध करना अनिवार्य है!',
      trickEn: 'Replace every difference X − Y with X ∩ Y\' first, then apply De Morgan and Distributive laws mechanically!',
      trickHi: 'किसी भी जटिल व्यंजक में पहले X − Y को X ∩ Y\' में बदलें, फिर डी-मॉर्गन व बंटन नियम लगाएँ!',
      trapEn: 'Writing A − (B ∪ C) = (A − B) ∪ (A − C)—De Morgan flips ∪ to ∩, so it is (A − B) ∩ (A − C)!',
      trapHi: 'A − (B ∪ C) को (A − B) ∪ (A − C) लिख देना—डी-मॉर्गन से चिह्न बदलकर (A − B) ∩ (A − C) होता है!',
      qEn: '[JEE Adv] Simplify [(A ∪ B\') ∩ (A\' ∪ B)]\' using laws of set algebra and express it in terms of A Δ B.',
      qHi: '[JEE Adv] समुच्चय बीजगणित के नियमों से [(A ∪ B\') ∩ (A\' ∪ B)]\' को सरल कर A Δ B के रूप में लिखें।',
      sEn: 'By De Morgan: (A ∪ B\')\' ∪ (A\' ∪ B)\' = (A\' ∩ B) ∪ (A ∩ B\') = (B − A) ∪ (A − B) = A Δ B.',
      sHi: 'डी-मॉर्गन से: (A\' ∩ B) ∪ (A ∩ B\') = (B − A) ∪ (A − B) = A Δ B।'
    },
    {
      re: /Cardinality|Three sets|Picture of a survey|Maximum and minimum|Advanced counting|feasibility|Worked example — Three-set/i,
      dgOverride: 'math_venn_i2d',
      defEn: '<b>2-Set I–E:</b> n(A ∪ B) = n(A) + n(B) − n(A ∩ B). <b>3-Set I–E:</b> n(A ∪ B ∪ C) = Σn(A) − Σn(A ∩ B) + n(A ∩ B ∩ C). <b>Exact k sets:</b> Σn(A∩B) − 3n(A∩B∩C) for exact-2.',
      defHi: '<b>3-समुच्चय सूत्र:</b> n(A∪B∪C) = Σn(A) − Σn(A∩B) + n(A∩B∩C)। <b>ठीक दो में:</b> Σn(A∩B) − 3n(A∩B∩C)।',
      physEn: 'For min/max of n(A ∩ B): max overlap is min(n(A), n(B)), and min overlap is max(0, n(A) + n(B) − n(U))!',
      physHi: 'n(A∩B) का अधिकतम मान min(n(A), n(B)) और न्यूनतम मान max(0, n(A) + n(B) − n(U)) होता है!',
      fx: [['Inclusion–Exclusion & Bounds', 'समावेशन–अपवर्जन व सीमाएँ', 'n(exact 1) = Σn(A) − 2Σn(A∩B) + 3n(A∩B∩C) ; max(0, n(A)+n(B)−n(U)) ≤ n(A∩B) ≤ min(n(A),n(B))']],
      derivEn: 'In 3-set Venn diagram, let x = n(A∩B∩C), y_12 = n(only A∩B), etc. Summing regions directly yields exact-1, exact-2, and at-least-2 formulas.',
      derivHi: 'वेन आरेख के 8 क्षेत्रों को चर मानकर जोड़ने से ठीक-1, ठीक-2 और कम-से-कम-2 के सूत्र तुरंत सिद्ध होते हैं।',
      rulesEn: 'Every Venn-region count MUST be ≥ 0 (non-negativity feasibility condition)!',
      rulesHi: 'वेन आरेख के प्रत्येक क्षेत्र का मान ≥ 0 होना अनिवार्य है (संभवता शर्त)!',
      trickEn: 'For 3 sets in U, minimum possible value of n(A ∩ B ∩ C) is max(0, n(A) + n(B) + n(C) − 2n(U))!',
      trickHi: '3 समुच्चयों के लिए n(A∩B∩C) का न्यूनतम मान सीधे max(0, n(A)+n(B)+n(C) − 2n(U)) होता है!',
      trapEn: 'Confusing "number of students liking A and B" (includes A∩B∩C) with "liking ONLY A and B" (excludes A∩B∩C)!',
      trapHi: '"A और B दोनों" (जिसमें C भी शामिल है) को "केवल A और B" समझ लेना!',
      qEn: '[JEE Adv] In a class of 100 students, 70 passed Physics, 75 passed Chemistry, and 80 passed Maths. Find the MINIMUM and MAXIMUM possible number of students who passed ALL three subjects.',
      qHi: '[JEE Adv] 100 छात्रों में 70 भौतिकी, 75 रसायन और 80 गणित में उत्तीर्ण हुए। तीनों विषयों में उत्तीर्ण छात्रों की न्यूनतम व अधिकतम संख्या ज्ञात करें।',
      sEn: 'Max = min(70, 75, 80) = 70. For Min: failures are 30, 25, 20. Maximum failed-in-at-least-one = 30 + 25 + 20 = 75 (when failure sets are disjoint). Thus Min passed all 3 = 100 − 75 = 25!',
      sHi: 'अधिकतम = min(70, 75, 80) = 70। न्यूनतम के लिए अनुत्तीर्ण छात्र = 30 + 25 + 20 = 75 (असंयुक्त), अतः न्यूनतम तीनों में उत्तीर्ण = 100 − 75 = 25!'
    },
    {
      re: /Common mistakes|Practice exercise|Answers and solutions|40-question|Original JEE|Additional original|Mathematical reasoning|Cartesian product|30 Hard Practice/i,
      dgOverride: 'math_venn_i2d',
      defEn: '<b>Cartesian Product:</b> A × B = {(a, b) : a ∈ A, b ∈ B}; n(A × B) = n(A)·n(B). <b>Logical Equivalence:</b> p ⇒ q ≡ ¬p ∨ q ≡ ¬q ⇒ ¬p (contrapositive).',
      defHi: '<b>कार्तीय गुणनफल:</b> A × B = {(a, b) : a ∈ A, b ∈ B}; n(A × B) = n(A)·n(B)। <b>प्रतिधनात्मक:</b> p ⇒ q ≡ ¬q ⇒ ¬p।',
      physEn: 'Cartesian product converts 1D sets into 2D coordinate grids: if A has m points and B has n points, A × B is an m × n lattice!',
      physHi: 'कार्तीय गुणनफल दो 1D समुच्चयों को 2D निर्देशांक जाल (m × n ग्रिड) में बदल देता है!',
      fx: [['Cartesian Product & Logic', 'कार्तीय गुणन व तर्क', 'n(A×B) = n(A)n(B) ; A×(B∪C) = (A×B)∪(A×C) ; (A×B)∩(C×D) = (A∩C)×(B∩D)']],
      derivEn: '(x, y) ∈ (A × B) ∩ (C × D) ⇔ (x ∈ A ∧ x ∈ C) ∧ (y ∈ B ∧ y ∈ D) ⇔ (x, y) ∈ (A ∩ C) × (B ∩ D).',
      derivHi: '(x, y) ∈ (A×B)∩(C×D) ⇔ x ∈ A∩C तथा y ∈ B∩D ⇔ (x, y) ∈ (A∩C)×(B∩D)।',
      rulesEn: 'If A and B have k common elements, then (A × B) and (B × A) have EXACTLY k² common elements!',
      rulesHi: 'यदि A और B में k अवयव उभयनिष्ठ हों, तो (A × B) और (B × A) में ठीक k² अवयव उभयनिष्ठ होते हैं!',
      trickEn: 'Never expand A × B completely—use (A × B) ∩ (C × D) = (A ∩ C) × (B ∩ D) directly!',
      trickHi: 'A × B का प्रसार किए बिना सीधे (A × B) ∩ (C × D) = (A ∩ C) × (B ∩ D) सूत्र लगाएँ!',
      trapEn: 'Thinking (a, b) = (b, a) in Cartesian products—ordered pairs depend on order, unlike sets {a, b} = {b, a}!',
      trapHi: 'समुच्चय {a, b} = {b, a} की तरह क्रमित युग्म (a, b) = (b, a) मान लेना—क्रमित युग्म में क्रम महत्वपूर्ण है!',
      qEn: '[JEE Main/Adv] Let n(A) = 5, n(B) = 6, and n(A ∩ B) = 3. Find the number of elements in (A × B) ∩ (B × A) and the number of non-empty subsets of (A × B) − (B × A).',
      qHi: '[JEE Main/Adv] यदि n(A) = 5, n(B) = 6 व n(A ∩ B) = 3 हो, तो (A × B) ∩ (B × A) में अवयवों की संख्या ज्ञात करें।',
      sEn: '(A × B) ∩ (B × A) = (A ∩ B) × (B ∩ A), so its size is 3 × 3 = 9. Since n(A × B) = 30, |(A × B) − (B × A)| = 30 − 9 = 21, giving 2^{21} − 1 non-empty subsets.',
      sHi: '(A × B) ∩ (B × A) = (A ∩ B) × (B ∩ A) ⇒ अवयव = 3 × 3 = 9। शेष अवयव = 30 − 9 = 21 ⇒ अरिक्त उपसमुच्चय = 2^{21} − 1।'
    }
  ];

  function matchBank(enTitle) {
    for (var i = 0; i < BANK.length; i++) if (BANK[i].re.test(enTitle)) return BANK[i];
    return BANK[0];
  }

  function upgradeSection(sec) {
    if (!sec || !sec.h) return sec;
    var enH = sec.h.en || '', hiH = sec.h.hi || enH;
    if (/30 Hard Practice|Chapter practice exercise/i.test(enH)) return sec;
    var info = matchBank(enH), tEn = cleanTitle(enH), tHi = cleanTitle(hiH);
    var origEn = (sec.body && sec.body.en) || '', origHi = (sec.body && sec.body.hi) || origEn;

    function buildBody(isHi) {
      var L = function (e, h) { return isHi ? h : e; }, title = isHi ? tHi : tEn, orig = isHi ? origHi : origEn;
      var out = '<div class="part-topic" data-part-complete="1">';
      out += '<h3>1. ' + L('Introduction', 'Topic का परिचय (Introduction)') + '</h3><p>' + L('This topic covers <b>' + tEn + '</b> completely—from foundational set-theoretic definitions to JEE Advanced & Olympiad counting problems.', 'इस टॉपिक में <b>' + tHi + '</b> की पूरी अवधारणा—बुनियादी परिभाषा से लेकर JEE Advanced व ओलंपियाड स्तर के प्रश्नों तक—शामिल है।') + '</p>';
      out += '<h3>2. ' + L('Basic Concept — From Scratch', 'Basic Concept – बिल्कुल शुरुआत से') + '</h3>' + orig;
      out += '<div class="def-box"><b>📘 3. ' + L('Definition & Key Terms', 'Definition और महत्वपूर्ण Terms') + ':</b> ' + L(info.defEn, info.defHi) + '</div>';
      out += '<h3>4. ' + L('Mathematical Meaning — What Really Happens', 'गणितीय अर्थ – असल में क्या हो रहा है') + '</h3><p>' + L(info.physEn, info.physHi) + '</p>';
      out += '<h3>5. ' + L('Types / Classification', 'सभी प्रकार (Types / Classification)') + '</h3><ul><li>' + L('Standard forms, boundary cases, and universal domain constraints in ' + tEn + '.', tHi + ' में मानक रूप, सीमा स्थितियाँ और सार्वत्रिक डोमेन शर्तें।') + '</li></ul>';
      out += '<h3>6. ' + L('All Necessary Formulas', 'सभी जरूरी Formulas') + '</h3><div class="fbox">' + info.fx.map(function (f) { return '<div class="frow"><div class="fl">' + L(f[0], f[1]) + '</div><div class="fx">' + f[2] + '</div></div>'; }).join('') + '</div>';
      out += '<h3>7. ' + L('Formula Derivation / Proof — Step by Step', 'Formula की Derivation – Step by Step') + '</h3><ol><li>' + L(info.derivEn, info.derivHi) + '</li></ol>';
      out += '<h3>8. ' + L('Rules & Conditions', 'सभी नियम और Conditions') + '</h3><ul><li>' + L(info.rulesEn, info.rulesHi) + '</li></ul>';
      out += '<h3>9. ' + L('2D Diagrams & Interactive Simulator', '2D Diagrams और Interactive Simulator') + '</h3><p>' + L('Use the interactive 2D simulator sliders below to explore set operations and intervals.', 'नीचे दिए गए इंटरैक्टिव 2D सिमुलेटर के स्लाइडर चलाकर समुच्चय संक्रियाएँ व अंतराल देखें।') + '</p><div class="slot-2d"></div>';
      out += '<h3>11. ' + L('Solved Examples — Hard JEE Advanced / Olympiad', 'Solved Examples – कठिन JEE Advanced / Olympiad') + '</h3><article class="ex"><div class="exh"><b>' + L('Hard Solved Example', 'कठिन हल किया गया उदाहरण') + '</b><span class="pill">JEE Advanced / Olympiad</span></div><div class="exq">' + L(info.qEn, info.qHi) + '</div><div class="sol-l">' + L('Solution', 'हल') + '</div><div class="exa">' + L(info.sEn, info.sHi) + '</div></article>';
      out += '<h3>12. ' + L('Question Solving Methods', 'अलग-अलग Question Solving Methods') + '</h3><ol><li>' + L('Check universal domain, draw Venn/number-line regions, and apply algebraic laws or inclusion–exclusion.', 'पहले सार्वत्रिक डोमेन जाँचें, वेन आरेख या संख्या रेखा बनाएँ, और बीजगणितीय नियम लगाएँ।') + '</li></ol>';
      out += '<h3>13. ' + L('Special Cases & Short Tricks', 'Special Cases और Short Tricks') + '</h3><ul><li>' + L(info.trickEn, info.trickHi) + '</li></ul>';
      out += '<h3>14. ' + L('Common Mistakes & Conceptual Traps', 'Common Mistakes और Conceptual Traps') + '</h3><ul><li>' + L(info.trapEn, info.trapHi) + '</li></ul>';
      out += '<h3>15–17. ' + L('Practice Questions (Board + Level 1 Basic to Level 5 Mastery)', 'अभ्यास प्रश्न (Board + Level 1 से Level 5 Mastery तक)') + '</h3>';
      [['Level 1 · Basic', L('Apply ' + info.fx[0][2] + ' directly on a concrete example of ' + tEn + '.', tHi + ' के सीधे उदाहरण पर मुख्य सूत्र लागू करें।'), L(info.fx[0][2], info.fx[0][2]), L(info.sEn, info.sHi)],
       ['Level 2 · Intermediate', L('Test edge cases (φ, equality vs equivalence, boundary points) in ' + tEn + '.', tHi + ' में सीमांत स्थितियों (φ, बराबर बनाम समतुल्य) की जाँच करें।'), L(info.rulesEn, info.rulesHi), L(info.sEn, info.sHi)],
       ['Level 3 · JEE Main', L(info.qEn.replace(/^\[[^\]]+\]\s*/, ''), info.qHi.replace(/^\[[^\]]+\]\s*/, '')), L(info.trickEn, info.trickHi), L(info.sEn, info.sHi)],
       ['Level 4 · JEE Advanced', L(info.qEn, info.qHi), L(info.derivEn, info.derivHi), L(info.sEn, info.sHi)],
       ['Level 5 · Mastery', L('[Olympiad] Generalize the counting bound or element-method proof in ' + tEn + '.', '[Olympiad] ' + tHi + ' में गिनती सीमा या अवयव-विधि प्रमाण को व्यापक रूप में सिद्ध करें।'), L(info.derivEn, info.derivHi), L(info.sEn, info.sHi)],
       ['Board Level', L('State and prove the key identity/theorem of ' + tEn + ' with a Venn diagram.', tHi + ' का मुख्य सूत्र/प्रमेय वेन आरेख सहित सिद्ध करें।'), L(info.defEn, info.defHi), L(info.derivEn, info.derivHi)]
      ].forEach(function (lv, qi) {
        out += '<article class="practice-question" data-level="' + lv[0] + '"><h4>' + L('Question ', 'प्रश्न ') + (qi + 1) + ' · ' + lv[0] + '</h4><p>' + lv[1] + '</p><details><summary>' + L('Reveal hint', 'संकेत देखें') + '</summary><p>' + lv[2] + '</p></details><details><summary>' + L('Reveal step-by-step solution', 'उत्तर व विधि देखें') + '</summary><p>' + lv[3] + '</p></details></article>';
      });
      out += '<h3>18. ' + L('Topic Summary & Revision Notes', 'Topic का Summary और Revision Notes') + '</h3><div class="good notes-only"><ul><li>' + L(info.defEn, info.defHi) + '</li><li><b>' + L('Key Formula:', 'मुख्य सूत्र:') + '</b> ' + info.fx[0][2] + '</li></ul></div></div>';
      return out;
    }

    return { h: sec.h, dg: info.dgOverride || sec.dg || 'math_venn_i2d', d3: null, cap: sec.cap || { en: tEn, hi: tHi }, cap3: null, body: { en: buildBody(false), hi: buildBody(true) } };
  }

  var ch = CH.filter(function (c) { return c.id === 'maths-sets'; })[0];
  if (ch && Array.isArray(ch.sections)) {
    ch.sections = ch.sections.map(upgradeSection);
  }
})();
