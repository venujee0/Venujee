// Part 18 Complete Upgrade: Class 11 Maths — Chapter 2: Relations and Functions (All 39 Topics)
(function () {
  'use strict';
  var STEP3B_M11 = [{"re": "ordered pair|cartesian|relation|domain|range|function|polynomial|rational|modulus|signum|greatest integer|exponential|logarithm|algebra of functions", "defEn": "<b>Relations, Functions & Standard Real Functions:</b> A function $f:A\\to B$ assigns each $x\\in A$ a <i>unique</i> $y\\in B$ (vertical line test). Key functions: $|x|$ (continuous everywhere, non-diff at $0$), $\\lfloor x\\rfloor$ (step function, discontinuous at $\\mathbb{Z}$), $\\operatorname{sgn}(x)$, $\\ln x$ ($x>0$).", "defHi": "<b>संबंध, फलन एवं मानक वास्तविक फलन:</b> फलन $f:A\\to B$ प्रत्येक $x\\in A$ को अद्वितीय $y\\in B$ से जोड़ता है (ऊर्ध्वाधर रेखा परीक्षण); प्रमुख फलन: $|x|$, $\\lfloor x\\rfloor$, $\\operatorname{sgn}(x)$, $\\ln x$ ($x>0$)।", "physEn": "Domain rules: denominator $\\neq 0$, even-root radicand $\\ge 0$, $\\log_a g(x)$ requires $g(x)>0, a>0, a\\neq 1$.", "physHi": "प्रांत के नियम: हर $\\neq 0$, सम मूल के अंदर $\\ge 0$, और लघुगणक में $g(x)>0, a>0, a\\neq 1$ आवश्यक है।", "rulesEn": "Note $\\lfloor x\\rfloor + \\lfloor -x\\rfloor = 0$ if $x\\in\\mathbb{Z}$ and $-1$ if $x\\notin\\mathbb{Z}$; $\\{x\\}=x-\\lfloor x\\rfloor\\in[0,1)$.", "rulesHi": "$\\lfloor x\\rfloor + \\lfloor -x\\rfloor$ पूर्णांक पर $0$ तथा अपूर्णांक पर $-1$ होता है।", "trickEn": "For $f/g$, domain is $\\text{Dom}(f)\\cap\\text{Dom}(g)\\setminus\\{x: g(x)=0\\}$.", "trickHi": "$f/g$ के प्रांत में $g(x)=0$ वाले बिंदु सदैव हटाएँ।"}];
  function enrichM11(base, title) {
    for (var k = 0; k < STEP3B_M11.length; k++) {
      var r = STEP3B_M11[k];
      if (new RegExp(r.re, 'i').test(title)) {
        return Object.assign({}, base, {
          defEn: r.defEn, defHi: r.defHi,
          physEn: r.physEn, physHi: r.physHi,
          rulesEn: r.rulesEn, rulesHi: r.rulesHi,
          trickEn: r.trickEn, trickHi: r.trickHi
        });
      }
    }
    return base;
  }

  var CH = window.VENU_CHAPTERS_DATA || [];
  var DG = window.VENU_DG || {};
  DG['math_func_i2d'] = '<div class="i2d" data-i2d="func_map_2d"></div>';
  DG['math_venn_i2d'] = '<div class="i2d" data-i2d="math_venn_2d"></div>';

  function cleanTitle(str) {
    return String(str || '').replace(/^\d+(?:\.\d+)*\.?\s*/, '').replace(/\s*—\s*अवधारणा$/, '').trim();
  }

  var BANK = [
    {
      re: /Ordered pairs|Equality of ordered pairs/i,
      dgOverride: 'math_func_i2d',
      defEn: '<b>Ordered Pair (a, b):</b> A pair of elements grouped in a specific order, formally defined by Kuratowski as {{a}, {a, b}}. <b>Equality:</b> (a, b) = (c, d) ⇔ a = c AND b = d.',
      defHi: '<b>क्रमित युग्म (a, b):</b> एक निश्चित क्रम में लिखे गए दो अवयवों का युग्म। <b>समानता:</b> (a, b) = (c, d) ⇔ a = c तथा b = d।',
      physEn: 'Unlike a set {a, b} = {b, a}, order is strict in (a, b): (2, 3) ≠ (3, 2) unless a = b!',
      physHi: 'समुच्चय {a, b} = {b, a} के विपरीत, क्रमित युग्म में क्रम अनिवार्य है: (2, 3) ≠ (3, 2)!',
      fx: [['Equality & Kuratowski Form', 'समानता व रूप', '(a, b) = (c, d) ⇔ (a = c ∧ b = d) ; (a, a) = {{a}}']],
      derivEn: 'From {{a}, {a, b}} = {{c}, {c, d}}, the singleton {a} must match {c} ⇒ a = c, and then {a, b} = {a, d} ⇒ b = d.',
      derivHi: 'समुच्चय परिभाषा {{a}, {a, b}} = {{c}, {c, d}} से {a} = {c} ⇒ a = c और फिर b = d सिद्ध होता है।',
      rulesEn: 'Equating two ordered pairs ALWAYS produces two simultaneous equations (first = first, second = second).',
      rulesHi: 'दो क्रमित युग्मों की तुलना से हमेशा दो युगपत समीकरण बनते हैं।',
      trickEn: 'When ordered pairs involve trigonometric or exponential equations, solve the simpler coordinate first to restrict candidate values!',
      trickHi: 'त्रिकोणमितीय या घातांकीय क्रमित युग्मों में पहले सरल निर्देशांक को हल करके संभावित मान सीमित करें!',
      trapEn: 'Confusing (a, b) with the open interval (a, b) or set {a, b}—context determines whether (a, b) is a point or an interval.',
      trapHi: 'क्रमित युग्म (a, b) को विवृत अंतराल (a, b) या समुच्चय {a, b} समझ लेना।',
      qEn: '[JEE Adv / IOQM] Find all real pairs (x, y) such that (x² − 5x + 6, y² − 4) = (0, 3y).',
      qHi: '[JEE Adv / IOQM] सभी वास्तविक युग्म (x, y) ज्ञात करें यदि (x² − 5x + 6, y² − 4) = (0, 3y)।',
      sEn: 'Equating coordinates: x² − 5x + 6 = 0 ⇒ x ∈ {2, 3}; y² − 3y − 4 = 0 ⇒ y ∈ {−1, 4}. Hence 4 ordered pairs: (2, −1), (2, 4), (3, −1), (3, 4).',
      sHi: 'प्रथम घटक: x ∈ {2, 3}; द्वितीय घटक: y² − 3y − 4 = 0 ⇒ y ∈ {−1, 4}। अतः कुल 4 क्रमित युग्म प्राप्त होते हैं।'
    },
    {
      re: /Cartesian product|Number of elements in Cartesian|Cartesian product over real/i,
      dgOverride: 'math_func_i2d',
      defEn: '<b>Cartesian Product:</b> A × B = {(a, b) : a ∈ A, b ∈ B}. <b>Cardinality:</b> n(A × B) = n(A)·n(B). If A = φ or B = φ, then A × B = φ.',
      defHi: '<b>कार्तीय गुणन:</b> A × B = {(a, b) : a ∈ A, b ∈ B}। <b>अवयव संख्या:</b> n(A × B) = n(A)·n(B)। यदि A या B रिक्त है तो A × B = φ।',
      physEn: 'ℝ × ℝ = ℝ² is the entire 2D Euclidean coordinate plane; ℝ × ℝ × ℝ = ℝ³ is 3D space!',
      physHi: 'ℝ × ℝ = ℝ² संपूर्ण 2D निर्देशांक समतल है और ℝ³ त्रिविमीय आकाश है!',
      fx: [['Cartesian Product & Identities', 'कार्तीय गुणन व नियम', 'n(A×B) = n(A)n(B) ; A×(B∪C) = (A×B)∪(A×C) ; A×(B∩C) = (A×B)∩(A×C)']],
      derivEn: 'Each of the m elements of A can be paired with any of the n elements of B, giving m × n distinct ordered pairs by the multiplication principle.',
      derivHi: 'A के m अवयवों में से प्रत्येक को B के n अवयवों के साथ जोड़ने पर कुल m·n युग्म बनते हैं।',
      rulesEn: 'A × B ≠ B × A unless A = B or one of A, B is empty. Also n((A × B) ∩ (B × A)) = [n(A ∩ B)]²!',
      rulesHi: 'सामान्यतः A × B ≠ B × A। तथा n((A × B) ∩ (B × A)) = [n(A ∩ B)]² होता है!',
      trickEn: 'If A and B have k common elements, then A × B and B × A have EXACTLY k² common ordered pairs!',
      trickHi: 'यदि A और B में k अवयव उभयनिष्ठ हैं, तो A × B और B × A में ठीक k² युग्म उभयनिष्ठ होते हैं!',
      trapEn: 'Assuming (A × B) × C = A × (B × C)—strictly they differ in bracket nesting ((a,b),c) vs (a,(b,c)).',
      trapHi: '(A × B) × C को A × (B × C) के बिल्कुल समान मान लेना।',
      qEn: '[JEE Adv] Let n(A ∩ B) = 4, n(A) = 7, n(B) = 9. Find the number of elements in (A × B) ∩ (B × A) and the number of subsets of (A × B) containing at least one element of (B × A).',
      qHi: '[JEE Adv] यदि n(A∩B)=4, n(A)=7, n(B)=9 है, तो (A×B)∩(B×A) में अवयव संख्या तथा (A×B) के उन उपसमुच्चयों की संख्या ज्ञात करें जिनमें (B×A) का कम से कम एक अवयव हो।',
      sEn: 'n((A×B)∩(B×A)) = [n(A∩B)]² = 4² = 16. Total subsets of A×B = 2⁶³; subsets disjoint from B×A = 2^(63−16) = 2⁴⁷. Required = 2⁶³ − 2⁴⁷.',
      sHi: 'उभयनिष्ठ युग्म = 4² = 16। कुल उपसमुच्चय = 2⁶³, बिना उभयनिष्ठ अवयव वाले = 2⁴⁷ ⇒ अभीष्ट = 2⁶³ − 2⁴⁷।'
    },
    {
      re: /Relations|Domain, codomain and range|Arrow diagrams|Inverse relations|Empty, universal and identity/i,
      dgOverride: 'math_func_i2d',
      defEn: '<b>Relation:</b> Any subset R ⊆ A × B. <b>Domain(R):</b> {a ∈ A : (a,b) ∈ R}. <b>Range(R):</b> {b ∈ B : (a,b) ∈ R}. <b>Inverse:</b> R⁻¹ = {(b,a) : (a,b) ∈ R}.',
      defHi: '<b>संबंध:</b> A × B का कोई भी उपसमुच्चय R। <b>प्रांत:</b> प्रथम घटकों का समुच्चय। <b>परिसर:</b> द्वितीय घटकों का समुच्चय। <b>प्रतिलोम:</b> R⁻¹ = {(b,a) : (a,b) ∈ R}।',
      physEn: 'Total number of relations from A (size m) to B (size n) is 2^(mn), because every subset of A × B is a valid relation!',
      physHi: 'A (m अवयव) से B (n अवयव) तक कुल संबंधों की संख्या 2^(mn) होती है!',
      fx: [['Relation Count & Inverse', 'संबंध संख्या व प्रतिलोम', 'Total relations = 2^(n(A)·n(B)) ; Dom(R⁻¹) = Range(R) ; Range(R⁻¹) = Dom(R)']],
      derivEn: '|A × B| = mn, so the power set P(A × B) has 2^(mn) subsets; excluding φ leaves 2^(mn) − 1 non-empty relations.',
      derivHi: 'A × B में mn अवयव होते हैं, अतः इसके कुल 2^(mn) उपसमुच्चय = 2^(mn) संबंध बनते हैं।',
      rulesEn: 'Range(R) ⊆ Codomain(R) always, and (R⁻¹)⁻¹ = R. Empty relation R = φ has Domain = φ and Range = φ.',
      rulesHi: 'परिसर ⊆ सहप्रांत हमेशा सत्य है, तथा (R⁻¹)⁻¹ = R होता है।',
      trickEn: 'Symmetric relation check: R is symmetric iff R = R⁻¹. Identity relation I_A = {(a,a) : a ∈ A} satisfies I_A⁻¹ = I_A.',
      trickHi: 'सममित संबंध के लिए R = R⁻¹ होता है, और तत्समक संबंध I_A = {(a,a)} होता है।',
      trapEn: 'Confusing Codomain with Range—Codomain is the entire target set B, while Range is only the elements actually hit.',
      trapHi: 'सहप्रांत (Codomain) और परिसर (Range) को एक मान लेना।',
      qEn: '[JEE Main / Adv] Let R = {(x, y) ∈ ℕ × ℕ : 2x + y = 41}. Find n(R), Domain(R), Range(R), and check whether R is reflexive, symmetric, or transitive.',
      qHi: '[JEE Main / Adv] संबंध R = {(x, y) ∈ ℕ × ℕ : 2x + y = 41} के लिए n(R), प्रांत, परिसर तथा स्वतुल्यता/सममितता/संक्रामकता की जाँच करें।',
      sEn: 'Since x, y ∈ ℕ (x, y ≥ 1) and 2x + y = 41, we have 1 ≤ x ≤ 20 ⇒ Domain = {1, 2, …, 20}, Range = {1, 3, 5, …, 39}, and n(R) = 20. It is not reflexive because (1, 1) ∉ R, not symmetric because (1, 39) ∈ R while (39, 1) ∉ R, and not transitive because (15, 11) ∈ R and (11, 19) ∈ R while (15, 19) ∉ R.',
      sHi: 'x ∈ {1,…,20}, y ∈ {1,3,…,39}, n(R)=20। (1,1)∉R से स्वतुल्य नहीं; (1,39)∈R पर (39,1)∉R से सममित नहीं; (15,11),(11,19)∈R पर (15,19)∉R से संक्रामक नहीं।'
    },
    {
      re: /Equivalence relations|Reflexive, symmetric and transitive/i,
      dgOverride: 'math_venn_i2d',
      defEn: '<b>Equivalence Relation:</b> A relation R on set A that is Reflexive ((a,a)∈R ∀a), Symmetric ((a,b)∈R ⇒ (b,a)∈R), and Transitive ((a,b),(b,c)∈R ⇒ (a,c)∈R).',
      defHi: '<b>तुल्यता संबंध:</b> समुच्चय A पर ऐसा संबंध जो स्वतुल्य, सममित तथा संक्रामक तीनों हो।',
      physEn: 'Every equivalence relation partitions set A into mutually disjoint equivalence classes [a] = {x ∈ A : (x,a) ∈ R}!',
      physHi: 'प्रत्येक तुल्यता संबंध समुच्चय A को असंयुक्त तुल्यता वर्गों [a] में विभाजित करता है!',
      fx: [['Counting Special Relations (|A| = n)', 'विशेष संबंधों की संख्या', 'Reflexive = 2^(n²−n) ; Symmetric = 2^(n(n+1)/2) ; Equivalence = Bell(n)']],
      derivEn: 'In the n×n relation matrix: reflexive fixes n diagonal entries to 1 (2^(n²−n) choices); symmetric pairs off-diagonal entries (n(n−1)/2 + n = n(n+1)/2 free entries).',
      derivHi: 'n×n संबंध आव्यूह में स्वतुल्य हेतु n विकर्ण प्रविष्टियाँ 1 होती हैं (2^(n²−n) विकल्प); सममित हेतु n(n+1)/2 स्वतंत्र प्रविष्टियाँ।',
      rulesEn: 'Bell numbers for equivalence relations on n elements: B₁=1, B₂=2, B₃=5, B₄=15, B₅=52.',
      rulesHi: 'तुल्यता संबंधों की संख्या बेल संख्या Bₙ से मिलती है: B₁=1, B₂=2, B₃=5, B₄=15, B₅=52।',
      trickEn: 'To count equivalence relations containing specific pairs, merge those elements into blocks and take Bell(number of remaining blocks)!',
      trickHi: 'कुछ निश्चित युग्मों वाले तुल्यता संबंध गिनने के लिए उन अवयवों को एक ब्लॉक में मिलाकर बचे ब्लॉकों की बेल संख्या लें!',
      trapEn: 'Assuming if (a,b)∉R and (b,c)∉R then transitivity fails—transitivity ONLY triggers when BOTH (a,b)∈R AND (b,c)∈R!',
      trapHi: 'संक्रामकता की शर्त गलत समझना—यदि (a,b) और (b,c) दोनों R में हों तभी (a,c)∈R आवश्यक होता है!',
      qEn: '[JEE Adv] Let A = {1, 2, 3, 4, 5}. Find the number of equivalence relations on A that contain (1, 2) and (2, 3) but do NOT contain (1, 4).',
      qHi: '[JEE Adv] A = {1, 2, 3, 4, 5} पर ऐसे तुल्यता संबंधों की संख्या ज्ञात करें जिनमें (1, 2) व (2, 3) हों लेकिन (1, 4) न हो।',
      sEn: 'Since (1,2),(2,3)∈R, {1,2,3} must lie in one equivalence class C₁. Since (1,4)∉R, 4 ∉ C₁. Now element 5 can: (i) join C₁ (then {4} alone: 1 way), (ii) join {4} (1 way), or (iii) form {5} (1 way). The remaining items {C₁, 4, 5} form 3 items with C₁ ≠ class(4). Total equivalence relations on 3 items {C₁, 4, 5} = B₃ = 5; subtract those where C₁ and 4 are together (same as {C₁∪{4}, 5}: B₂ = 2). So 5 − 2 = 3!',
      sHi: '{1,2,3} एक वर्ग C₁ में होंगे और 4 ∉ C₁। {C₁, 4, 5} के कुल विभाजन B₃ = 5 में से वे घटाएँ जहाँ C₁ और 4 साथ हों (B₂ = 2) ⇒ 5 − 2 = 3।'
    },
    {
      re: /Functions|Domain and range of a function|Function notation|Algebra of functions/i,
      dgOverride: 'math_func_i2d',
      defEn: '<b>Function f: A → B:</b> A relation where EVERY element of A has a UNIQUE image in B. <b>Vertical Line Test:</b> A curve in ℝ² is a function iff no vertical line cuts it more than once.',
      defHi: '<b>फलन f: A → B:</b> ऐसा संबंध जिसमें A के प्रत्येक अवयव का B में ठीक एक अद्वितीय प्रतिबिंब हो। <b>ऊर्ध्वाधर रेखा परीक्षण:</b> कोई ऊर्ध्वाधर रेखा ग्राफ को एक से अधिक बार न काटे।',
      physEn: 'Total functions from A (m) to B (n) = nᵐ; algebra (f ± g, f·g) has domain Dom(f) ∩ Dom(g), while f/g excludes {x : g(x) = 0}!',
      physHi: 'A से B पर कुल फलन = nᵐ। संक्रियाओं (f ± g, f·g) का प्रांत Dom(f) ∩ Dom(g) होता है!',
      fx: [['Domain Rules & Count', 'प्रांत नियम व संख्या', 'Total f:A→B = n(B)^n(A) ; √u ⇒ u≥0 ; 1/u ⇒ u≠0 ; log_a(u) ⇒ u>0, a>0, a≠1']],
      derivEn: 'Each of the m inputs in A independently chooses 1 of n outputs in B, yielding n × n × … × n = nᵐ functions.',
      derivHi: 'प्रांत के m अवयवों में से प्रत्येक सहप्रांत के n अवयवों में से किसी एक को चुन सकता है ⇒ कुल nᵐ फलन।',
      rulesEn: 'To find Range of y = f(x): express x in terms of y and find allowed y, OR use monotonicity/calculus extrema + Intermediate Value Theorem!',
      rulesHi: 'परिसर ज्ञात करने के लिए x को y के पदों में लिखें या एकदिष्टता व चरम मानों की जाँच करें!',
      trickEn: 'Range of rational quadratic f(x) = (ax²+bx+c)/(px²+qx+r): set y = f(x), form quadratic in x, apply Δ ≥ 0 (and check leading coeff = 0 separately)!',
      trickHi: 'द्विघात परिमेय फलन का परिसर निकालने के लिए y = f(x) को x में द्विघात बनाकर Δ ≥ 0 लगाएँ!',
      trapEn: 'Canceling common factors like (x−2)/(x−2) before finding domain—x = 2 is STILL excluded from the domain!',
      trapHi: 'प्रांत निकालने से पहले (x−2)/(x−2) जैसे उभयनिष्ठ गुणनखंड काट देना—x = 2 प्रांत से बाहर ही रहेगा!',
      qEn: '[JEE Adv] Find the domain and range of f(x) = √(log₀.₅((x² − 3x + 2)/(x + 1))).',
      qHi: '[JEE Adv] f(x) = √(log₀.₅((x² − 3x + 2)/(x + 1))) का प्रांत तथा परिसर ज्ञात करें।',
      sEn: 'Inside log > 0 and log₀.₅(u) ≥ 0 ⇒ 0 < u ≤ 1. u = (x−1)(x−2)/(x+1) > 0 ⇒ x ∈ (−1, 1) ∪ (2, ∞). Also u ≤ 1 ⇒ (x²−4x+1)/(x+1) ≤ 0 ⇒ x ∈ (−∞, −1) ∪ [2−√3, 2+√3]. Intersection: Domain = [2−√3, 1) ∪ (2, 2+√3]. Since u takes all values in (0, 1], log₀.₅(u) ∈ [0, ∞) ⇒ Range = [0, ∞).',
      sHi: '0 < u ≤ 1 से डोमेन = [2−√3, 1) ∪ (2, 2+√3] तथा u ∈ (0, 1] पूरा लेने से परिसर = [0, ∞)।'
    },
    {
      re: /Types of functions|Real-valued|Constant, identity|Rational|Exponential and logarithmic|Even and odd|Many-one|One-one|Advanced injectivity/i,
      dgOverride: 'math_func_i2d',
      defEn: '<b>One-One (Injective):</b> f(x₁)=f(x₂) ⇒ x₁=x₂ (Horizontal Line Test: ≤1 hit; strictly monotonic ⇒ 1-1). <b>Onto (Surjective):</b> Range = Codomain. <b>Bijective:</b> Both 1-1 & onto (invertible).',
      defHi: '<b>एकैकी (One-One):</b> f(x₁)=f(x₂) ⇒ x₁=x₂ (क्षैतिज रेखा अधिकतम 1 बार काटे)। <b>आच्छादक (Onto):</b> परिसर = सहप्रांत। <b>एकैकी-आच्छादक:</b> व्युत्क्रमणीय।',
      physEn: 'If f: A → B has |A|=m, |B|=n: #Injections = ⁿP_m (m≤n); #Surjections = Σ (−1)ᵏ ⁿC_k (n−k)ᵐ (m≥n); #Bijections = n! (m=n)!',
      physHi: 'एकैकी फलन = ⁿP_m; आच्छादक फलन = Σ (−1)ᵏ ⁿC_k (n−k)ᵐ; एकैकी-आच्छादक = n! (जब m=n)!',
      fx: [['Injective, Surjective & Parity', 'एकैकी, आच्छादक व सम-विषम', 'f(-x)=f(x) Even ; f(-x)=-f(x) Odd ; f_even=(f(x)+f(-x))/2 ; Onto(m→n) = Σ(-1)^k C(n,k)(n-k)^m']],
      derivEn: 'By Principle of Inclusion-Exclusion, from nᵐ total functions subtract those missing ≥1 element of B: Σ_{k=0}^{n} (−1)ᵏ C(n,k)(n−k)ᵐ.',
      derivHi: 'समावेशन-अपवर्जन सिद्धांत से कुल nᵐ फलनों में से कम से कम एक अवयव छोड़ने वाले फलन घटाने पर आच्छादक सूत्र मिलता है।',
      rulesEn: 'For differentiable f: f′(x) ≥ 0 (or ≤ 0) with equality at isolated points only ⇒ strictly monotonic ⇒ One-One!',
      rulesHi: 'यदि अवकलनीय f के लिए f′(x) ≥ 0 (केवल पृथक बिंदुओं पर 0) हो, तो f निरंतर एकदिष्ट ⇒ एकैकी होता है!',
      trickEn: 'Every function f(x) on symmetric domain (−a, a) splits uniquely into Even + Odd: [f(x)+f(−x)]/2 + [f(x)−f(−x)]/2!',
      trickHi: 'सममित प्रांत पर प्रत्येक फलन एक सम व एक विषम फलन के अद्वितीय योग के रूप में लिखा जा सकता है!',
      trapEn: 'Assuming an even function can be one-one on ℝ—since f(−x) = f(x), any even function with domain containing ±x (x≠0) is ALWAYS many-one!',
      trapHi: 'सम फलन को एकैकी मान लेना—यदि प्रांत में ±x दोनों हैं, तो सम फलन कभी एकैकी नहीं हो सकता!',
      qEn: '[JEE Adv] Let f: ℝ → ℝ be f(x) = x³ + (a + 2)x² + 3ax + 5. Find all real values of a for which f is invertible (bijective). Also find the number of onto functions from {1,2,3,4,5} to {a,b,c}.',
      qHi: '[JEE Adv] f(x) = x³ + (a+2)x² + 3ax + 5 के व्युत्क्रमणीय होने के लिए a के सभी मान ज्ञात करें। साथ ही {1,2,3,4,5} से {a,b,c} पर आच्छादक फलनों की संख्या निकालें।',
      sEn: 'Odd-degree cubic on ℝ is always onto ℝ. For 1-1: f′(x) = 3x² + 2(a+2)x + 3a ≥ 0 ∀x ⇒ Δ/4 = (a+2)² − 9a ≤ 0 ⇒ a² − 5a + 4 ≤ 0 ⇒ a ∈ [1, 4]. Onto count (m=5, n=3): 3⁵ − 3·2⁵ + 3·1⁵ = 243 − 96 + 3 = 150.',
      sHi: 'f′(x) ≥ 0 ⇒ (a+2)² − 9a ≤ 0 ⇒ a ∈ [1, 4]। आच्छादक फलन = 3⁵ − 3·2⁵ + 3·1⁵ = 150।'
    },
    {
      re: /Composition of functions|Worked example — Function composition|Introductory functional equations/i,
      dgOverride: 'math_func_i2d',
      defEn: '<b>Composition (f∘g)(x) = f(g(x)):</b> Apply g first, then f. Exists iff Range(g) ⊆ Dom(f) (or restrict domain to {x ∈ Dom(g) : g(x) ∈ Dom(f)}).',
      defHi: '<b>संयोजन (f∘g)(x) = f(g(x)):</b> पहले g लगाएँ, फिर f। अस्तित्व हेतु g(x) ∈ Dom(f) आवश्यक है।',
      physEn: 'Composition is associative h∘(g∘f) = (h∘g)∘f, NOT commutative (f∘g ≠ g∘f), and (f∘g)⁻¹ = g⁻¹∘f⁻¹ (socks-and-shoes rule)!',
      physHi: 'संयोजन साहचर्य है पर क्रमविनिमेय नहीं (f∘g ≠ g∘f), और (f∘g)⁻¹ = g⁻¹∘f⁻¹ होता है!',
      fx: [['Composition & Functional Equations', 'संयोजन व फलनिक समीकरण', '(f∘g)(x) = f(g(x)) ; (f∘g)⁻¹ = g⁻¹∘f⁻¹ ; f(x+y)=f(x)+f(y) ⇒ f(x)=cx']],
      derivEn: 'Cauchy’s 4 equations (for continuous/monotonic f): f(x+y)=f(x)+f(y) ⇒ cx; f(x+y)=f(x)f(y) ⇒ aˣ; f(xy)=f(x)+f(y) ⇒ c ln x; f(xy)=f(x)f(y) ⇒ xⁿ.',
      derivHi: 'कॉशी के फलनिक समीकरण: f(x+y)=f(x)+f(y) ⇒ cx; f(x+y)=f(x)f(y) ⇒ aˣ; f(xy)=f(x)f(y) ⇒ xⁿ।',
      rulesEn: 'For piecewise compositions f(g(x)), split the domain by EVERY boundary where g(x) crosses a breakpoint of f!',
      rulesHi: 'खंडशः फलनों के संयोजन f(g(x)) में प्रांत को उन सभी बिंदुओं पर विभाजित करें जहाँ g(x), f के विच्छेद बिंदु को पार करता है!',
      trickEn: 'If f(x) + f(1 − x) = k or a·f(x) + b·f(1/x) = g(x), substitute x → 1−x or x → 1/x and solve the 2×2 linear system for f(x)!',
      trickHi: 'यदि a·f(x) + b·f(1/x) = g(x) हो, तो x → 1/x रखकर दो समीकरणों से सीधे f(x) हल करें!',
      trapEn: 'Assuming Dom(f∘g) = Dom(g) automatically—you MUST also enforce g(x) ∈ Dom(f)!',
      trapHi: 'Dom(f∘g) को हमेशा Dom(g) के बराबर मान लेना—g(x) ∈ Dom(f) की शर्त भी अनिवार्य है!',
      qEn: '[JEE Adv] If f(x) satisfies 2f(x) + 3f(1/x) = x² − 1 for all x ≠ 0, find f(2) and check if f(x) = 0 has any real root.',
      qHi: '[JEE Adv] यदि सभी x ≠ 0 के लिए 2f(x) + 3f(1/x) = x² − 1 है, तो f(2) ज्ञात करें और जाँचें कि f(x) = 0 का कोई वास्तविक मूल है या नहीं।',
      sEn: 'Replace x by 1/x: 2f(1/x) + 3f(x) = 1/x² − 1. Multiply first by 2, second by 3 and subtract: −5f(x) = 2x² − 2 − 3/x² + 3 ⇒ f(x) = (3/x² − 2x² − 1)/5. At x=2: f(2) = (3/4 − 8 − 1)/5 = −33/20. Setting f(x)=0 ⇒ 2x⁴ + x² − 3 = 0 ⇒ (2x²+3)(x²−1)=0 ⇒ x = ±1 (2 real roots!).',
      sHi: 'x → 1/x से f(x) = (3/x² − 2x² − 1)/5। अतः f(2) = −33/20, तथा f(x)=0 के दो वास्तविक मूल x = ±1 हैं।'
    },
    {
      re: /Piecewise, modulus, signum|Greatest-integer|Fractional-part|Graphs of functions|Domain and range under function transformations|Signum and greatest integer/i,
      dgOverride: 'math_func_i2d',
      defEn: '<b>Modulus:</b> |x| = x (x≥0), −x (x<0). <b>Signum:</b> sgn(x) = x/|x| (x≠0), 0 (x=0). <b>GIF [x]:</b> Greatest integer ≤ x. <b>Fractional Part {x}:</b> x − [x] ∈ [0, 1).',
      defHi: '<b>मापांक:</b> |x|; <b>चिह्न फलन:</b> sgn(x) ∈ {−1, 0, 1}; <b>महत्तम पूर्णांक [x]:</b> x से छोटा या बराबर सबसे बड़ा पूर्णांक; <b>भिन्नात्मक भाग:</b> {x} = x − [x] ∈ [0, 1)।',
      physEn: 'Every real number splits uniquely into x = [x] + {x}, where [−x] = −[x] − 1 (if x∉ℤ) and {−x} = 1 − {x} (if x∉ℤ)!',
      physHi: 'प्रत्येक वास्तविक संख्या x = [x] + {x} होती है; अपूर्णांक x के लिए [−x] = −[x] − 1 और {−x} = 1 − {x}!',
      fx: [['GIF, Fractional & Graph Shifts', 'GIF व ग्राफ रूपांतरण', 'x = [x]+{x} ; [x+n]=[x]+n (n∈ℤ) ; y=f(|x|) reflects right half ; |y|=f(x) reflects upper half']],
      derivEn: 'Hermite’s Identity: [x] + [x + 1/n] + … + [x + (n−1)/n] = [nx] for all n ∈ ℕ and x ∈ ℝ.',
      derivHi: 'हर्माइट सर्वसमिका: [x] + [x + 1/n] + … + [x + (n−1)/n] = [nx] सभी n ∈ ℕ के लिए।',
      rulesEn: 'Graph transformations: f(x−a) shifts right by a; f(−x) reflects across y-axis; |f(x)| flips negative part up; f(|x|) keeps x≥0 and mirrors to x<0!',
      rulesHi: 'ग्राफ रूपांतरण: f(x−a) दाएँ खिसकता है; |f(x)| नीचे का भाग ऊपर पलटता है; f(|x|) दायाँ भाग बाएँ प्रतिबिंबित करता है!',
      trickEn: 'In equations with [x] and {x}, ALWAYS write x = I + f (I ∈ ℤ, 0 ≤ f < 1) and bound f ∈ [0, 1) to isolate all possible integers I!',
      trickHi: '[x] व {x} वाले समीकरणों में x = I + f (0 ≤ f < 1) रखकर पहले पूर्णांक I के मान सीमित करें!',
      trapEn: 'Writing [−2.3] = −2! Remember [x] ≤ x, so [−2.3] = −3 and {−2.3} = −2.3 − (−3) = +0.7!',
      trapHi: '[−2.3] = −2 लिख देना—सही मान [−2.3] = −3 और {−2.3} = +0.7 है!',
      qEn: '[JEE Adv] Find the number of real solutions of 2[x] = x + 2{x}, and evaluate Σ_{k=0}^{99} [1/3 + k/100].',
      qHi: '[JEE Adv] 2[x] = x + 2{x} के वास्तविक हलों की संख्या तथा Σ_{k=0}^{99} [1/3 + k/100] का मान ज्ञात करें।',
      sEn: 'Put x = I + f: 2I = I + f + 2f ⇒ I = 3f. Since 0 ≤ f < 1, 0 ≤ I < 3 ⇒ I ∈ {0, 1, 2} ⇒ f ∈ {0, 1/3, 2/3} ⇒ x ∈ {0, 4/3, 8/3} (3 solutions). For sum, by Hermite’s identity with n=100, x=1/3: Σ = [100/3] = 33.',
      sHi: 'x = I + f से I = 3f ⇒ I ∈ {0, 1, 2} ⇒ 3 हल {0, 4/3, 8/3}। हर्माइट सर्वसमिका से योग = [100/3] = 33।'
    }
  ];

  var FALLBACK = {
    dgOverride: 'math_func_i2d',
    defEn: '<b>Relations & Functions Core:</b> Every function f: A → B assigns each x ∈ A a unique y = f(x) ∈ B, characterized by its domain, codomain, range, parity, monotonicity, and graph.',
    defHi: '<b>संबंध एवं फलन मूल सिद्धांत:</b> प्रत्येक फलन f: A → B प्रांत के हर अवयव को सहप्रांत के अद्वितीय अवयव से जोड़ता है।',
    physEn: 'Understanding domain restrictions, invertibility (bijection), and graph transformations unifies all of calculus and algebra!',
    physHi: 'प्रांत शर्तें, व्युत्क्रमणीयता और ग्राफ रूपांतरण संपूर्ण कलन और बीजगणित की आधारशिला हैं!',
    fx: [['Core Function Relations', 'मुख्य फलन सूत्र', 'Dom(f∘g) = {x∈Dom(g) : g(x)∈Dom(f)} ; n(A×B) = n(A)n(B) ; f⁻¹(f(x)) = x']],
    derivEn: 'Verifying f(x₁) = f(x₂) ⇒ x₁ = x₂ proves injectivity, while solving y = f(x) for x ∈ Dom(f) proves surjectivity and directly yields f⁻¹(y).',
    derivHi: 'f(x₁) = f(x₂) ⇒ x₁ = x₂ से एकैकी और y = f(x) से x निकालकर आच्छादक व प्रतिलोम सिद्ध होता है।',
    rulesEn: 'Always check domain boundaries and denominator zeros BEFORE simplifying algebraic expressions!',
    rulesHi: 'बीजगणितीय सरलीकरण से पहले हमेशा प्रांत की सीमाएँ व हर के शून्य जाँचें!',
    trickEn: 'Use monotonicity (f′(x) > 0 or < 0) and horizontal/vertical line tests for instant injectivity & range checks!',
    trickHi: 'एकदिष्टता (f′(x) > 0 या < 0) और क्षैतिज रेखा परीक्षण से तुरंत एकैकी व परिसर की जाँच करें!',
    trapEn: 'Forgetting to restrict codomain to range before claiming f⁻¹ exists!',
    trapHi: 'परिसर को सहप्रांत के बराबर किए बिना प्रतिलोम फलन लिख देना!',
    qEn: '[JEE Adv] Let f: ℝ\\{1} → ℝ\\{2} be f(x) = (2x + 3)/(x − 1). Prove f is bijective and find f⁻¹(x).',
    qHi: '[JEE Adv] f: ℝ\\{1} → ℝ\\{2}, f(x) = (2x+3)/(x−1) को एकैकी-आच्छादक सिद्ध कर f⁻¹(x) ज्ञात करें।',
    sEn: 'f(x) = 2 + 5/(x−1), strictly decreasing on (−∞,1) and (1,∞) with disjoint ranges (−∞,2) and (2,∞) ⇒ bijective! Setting y = (2x+3)/(x−1) ⇒ x(y−2) = y+3 ⇒ f⁻¹(x) = (x+3)/(x−2).',
    sHi: 'f(x) = 2 + 5/(x−1) दोनों अंतरालों पर निरंतर ह्रासमान व असंयुक्त परिसर वाला है ⇒ एकैकी-आच्छादक। f⁻¹(x) = (x+3)/(x−2)।'
  };

  function pickInfo(title) {
    for (var i = 0; i < BANK.length; i++) {
      if (BANK[i].re.test(title)) return BANK[i];
    }
    return FALLBACK;
  }

  function makeUniqueRelFuncQuestions(tEn, tHi, secIdx, info) {
    var k = secIdx + 1;
    var a = 2 + (secIdx % 5);
    var b = 3 + (secIdx % 4);
    var c = 1 + (secIdx % 6);
    var nA = 3 + (secIdx % 4), nB = 4 + (secIdx % 3);
    var relCnt = Math.pow(2, nA * nB);
    var fnCnt = Math.pow(nB, nA);
    var bell = [1, 1, 2, 5, 15, 52, 203];
    var bIdx = 2 + (secIdx % 4);
    var x0 = 1 + (secIdx % 4);
    var shift = 2 + (secIdx % 5);
    var p = 2 + (secIdx % 3);
    var q = 1 + (secIdx % 5);
    var rVal = 4 + (secIdx % 4);

    return [
      [
        'Level 1 · Basic',
        'Topic #' + k + ' (' + tEn + '): If set A has ' + nA + ' elements and set B has ' + nB + ' elements, find the total number of relations from A to B and the total number of functions from A to B.',
        'विषय #' + k + ' (' + tHi + '): यदि समुच्चय A में ' + nA + ' और B में ' + nB + ' अवयव हैं, तो A से B तक कुल संबंधों और कुल फलनों की संख्या ज्ञात करें।',
        'Relations = 2^(n(A)·n(B)); Functions = n(B)^n(A).',
        'संबंध = 2^(n(A)·n(B)); फलन = n(B)^n(A)।',
        'n(A×B) = ' + (nA*nB) + ', so total relations = 2^' + (nA*nB) + ' = ' + relCnt + '. Each of the ' + nA + ' elements of A has ' + nB + ' choices, so total functions = ' + nB + '^' + nA + ' = ' + fnCnt + '.',
        'n(A×B) = ' + (nA*nB) + ' ⇒ कुल संबंध = ' + relCnt + '। कुल फलन = ' + nB + '^' + nA + ' = ' + fnCnt + '।'
      ],
      [
        'Level 2 · Intermediate',
        'Topic #' + k + ' (' + tEn + '): Find the natural domain of f(x) = √(' + (a*a) + ' − x²) / (x − ' + c + ') and express it in interval notation.',
        'विषय #' + k + ' (' + tHi + '): फलन f(x) = √(' + (a*a) + ' − x²) / (x − ' + c + ') का वास्तविक प्रांत अंतराल रूप में ज्ञात करें।',
        'Require ' + (a*a) + ' − x² ≥ 0 AND denominator x − ' + c + ' ≠ 0.',
        (a*a) + ' − x² ≥ 0 तथा हर x − ' + c + ' ≠ 0 की शर्त लगाएँ।',
        (a*a) + ' − x² ≥ 0 ⇒ x ∈ [−' + a + ', ' + a + ']. Excluding x = ' + c + (c <= a ? ' gives [−' + a + ', ' + a + '] \ {' + c + '}' : ' (outside [−' + a + ', ' + a + ']) gives [−' + a + ', ' + a + ']') + '.',
        'x ∈ [−' + a + ', ' + a + ']' + (c <= a ? ' में से x = ' + c + ' हटाने पर [−' + a + ', ' + a + '] \ {' + c + '}' : ' (चूँकि ' + c + ' बाहर है)') + ' प्राप्त होता है।'
      ],
      [
        'Level 3 · JEE Main',
        'Topic #' + k + ' (' + tEn + '): Let f(x) = (' + a + 'x + ' + b + ')/(x − ' + c + ') for x ≠ ' + c + '. Find the range of f and compute f⁻¹(x).',
        'विषय #' + k + ' (' + tHi + '): x ≠ ' + c + ' के लिए f(x) = (' + a + 'x + ' + b + ')/(x − ' + c + ') का परिसर और प्रतिलोम f⁻¹(x) ज्ञात करें।',
        'Set y = (' + a + 'x + ' + b + ')/(x − ' + c + ') and solve for x in terms of y.',
        'y = (' + a + 'x + ' + b + ')/(x − ' + c + ') रखकर x को y के पदों में व्यक्त करें।',
        'y(x − ' + c + ') = ' + a + 'x + ' + b + ' ⇒ x(y − ' + a + ') = ' + c + 'y + ' + b + ' ⇒ x = (' + c + 'y + ' + b + ')/(y − ' + a + '). Thus Range = ℝ \ {' + a + '} and f⁻¹(x) = (' + c + 'x + ' + b + ')/(x − ' + a + ').',
        'x = (' + c + 'y + ' + b + ')/(y − ' + a + ') ⇒ परिसर = ℝ \ {' + a + '} और f⁻¹(x) = (' + c + 'x + ' + b + ')/(x − ' + a + ')।'
      ],
      [
        'Level 4 · JEE Advanced',
        'Topic #' + k + ' (' + tEn + '): Solve the equation ⌊x⌋ + 2{x} = ' + (x0 + 0.5).toFixed(1) + ' (where ⌊·⌋ is GIF and {·} is fractional part) and also find the range of g(x) = |x − ' + a + '| + |x + ' + b + '|.',
        'विषय #' + k + ' (' + tHi + '): समीकरण ⌊x⌋ + 2{x} = ' + (x0 + 0.5).toFixed(1) + ' को हल करें तथा g(x) = |x − ' + a + '| + |x + ' + b + '| का परिसर ज्ञात करें।',
        'Use {x} ∈ [0, 1) so 2{x} ∈ [0, 2); apply triangle inequality |u| + |v| ≥ |u − v|.',
        '{x} ∈ [0, 1) से 2{x} ∈ [0, 2) लें; त्रिभुज असमिका |u| + |v| ≥ |u − v| लगाएँ।',
        'Since ⌊x⌋ is an integer and 2{x} = ' + (x0 + 0.5).toFixed(1) + ' − ⌊x⌋ ∈ [0, 2), possible ⌊x⌋ are ' + (x0 - 1) + ' (2{x}=1.5 ⇒ {x}=0.75 ⇒ x=' + (x0 - 1 + 0.75).toFixed(2) + ') and ' + x0 + ' (2{x}=0.5 ⇒ {x}=0.25 ⇒ x=' + (x0 + 0.25).toFixed(2) + '). For g(x), minimum is |' + a + ' + ' + b + '| = ' + (a+b) + ', so Range = [' + (a+b) + ', ∞).',
        '⌊x⌋ = ' + (x0 - 1) + ' पर x = ' + (x0 - 1 + 0.75).toFixed(2) + ' तथा ⌊x⌋ = ' + x0 + ' पर x = ' + (x0 + 0.25).toFixed(2) + '। g(x) का परिसर = [' + (a+b) + ', ∞)।'
      ],
      [
        'Level 5 · Mastery',
        'Topic #' + k + ' (' + tEn + '): Find the number of equivalence relations on a set S with ' + bIdx + ' elements, and determine all real x satisfying log_' + p + '(x² − ' + q + 'x + ' + (q+2) + ') > 0.',
        'विषय #' + k + ' (' + tHi + '): ' + bIdx + ' अवयवों वाले समुच्चय S पर तुल्यता संबंधों की संख्या तथा असमिका log_' + p + '(x² − ' + q + 'x + ' + (q+2) + ') > 0 के सभी वास्तविक हल ज्ञात करें।',
        'Equivalence relations equal Bell number B_' + bIdx + '; since base ' + p + ' > 1, log_' + p + '(u) > 0 ⇔ u > 1.',
        'तुल्यता संबंध = बेल संख्या B_' + bIdx + '; आधार ' + p + ' > 1 के लिए log_' + p + '(u) > 0 ⇔ u > 1।',
        'Equivalence relations on ' + bIdx + ' elements = B_' + bIdx + ' = ' + bell[bIdx] + '. For the logarithm: x² − ' + q + 'x + ' + (q+2) + ' > 1 ⇒ x² − ' + q + 'x + ' + (q+1) + ' > 0. Check discriminant Δ = ' + (q*q - 4*(q+1)) + (q*q - 4*(q+1) < 0 ? ' < 0, so true for all x ∈ ℝ.' : ' ≥ 0, factor roots to get exterior union of intervals.'),
        'तुल्यता संबंध = B_' + bIdx + ' = ' + bell[bIdx] + '। असमिका से x² − ' + q + 'x + ' + (q+1) + ' > 0 ⇒ ' + (q*q - 4*(q+1) < 0 ? 'Δ < 0, अतः सभी x ∈ ℝ के लिए सत्य।' : 'मूलों के बाह्य अंतराल हल हैं।')
      ],
      [
        'Board Level',
        'Topic #' + k + ' (' + tEn + '): Determine whether f: ℝ → ℝ defined by f(x) = ' + shift + 'x + ' + c + ' and g: ℝ → ℝ defined by g(x) = x² + ' + rVal + ' are injective and/or surjective, and find (f ∘ g)(x).',
        'विषय #' + k + ' (' + tHi + '): जाँचें कि f(x) = ' + shift + 'x + ' + c + ' और g(x) = x² + ' + rVal + ' (ℝ → ℝ) एकैकी व आच्छादक हैं या नहीं, तथा (f ∘ g)(x) ज्ञात करें।',
        'Check f(x₁)=f(x₂) ⇒ x₁=x₂ and whether Range equals codomain ℝ.',
        'f(x₁)=f(x₂) ⇒ x₁=x₂ तथा परिसर = सहप्रांत ℝ की जाँच करें।',
        'f is linear with non-zero slope ' + shift + ', hence both one-one and onto (bijective). g(−1) = g(1) = ' + (1+rVal) + ' (not one-one) and Range(g) = [' + rVal + ', ∞) ≠ ℝ (not onto). (f∘g)(x) = ' + shift + '(x² + ' + rVal + ') + ' + c + ' = ' + shift + 'x² + ' + (shift*rVal + c) + '.',
        'f एकैकी तथा आच्छादक दोनों है। g न एकैकी है (g(1)=g(−1)) और न ही आच्छादक (परिसर [' + rVal + ', ∞))। (f∘g)(x) = ' + shift + 'x² + ' + (shift*rVal + c) + '।'
      ]
    ];
  }

  function upgradeSection(sec, secIdx) {
    if (/Hard Practice/i.test((sec.h && (sec.h.en || sec.h)) || '')) return sec;
    var tEn = cleanTitle(sec.h && (sec.h.en || sec.h) || 'Relations & Functions');
    var tHi = cleanTitle(sec.h && (sec.h.hi || sec.h.en || sec.h) || tEn);
    var info = enrichM11(pickInfo(tEn), tEn);
    var qs = makeUniqueRelFuncQuestions(tEn, tHi, secIdx || 0, info);

    function buildBody(isHi) {
      var L = function (e, h) { return isHi ? h : e; };
      var out = '<div class="part-topic" data-part-complete="1">';
      out += '<h3>1. ' + L('Introduction', 'परिचय (Introduction)') + '</h3><p>' + L('This topic covers <b>' + tEn + '</b> completely—from foundational definitions to JEE Advanced & Olympiad problems.', 'यह विषय <b>' + tHi + '</b> को मूल परिभाषा से लेकर JEE Advanced और Olympiad स्तर के प्रश्नों तक पूर्णतः स्पष्ट करता है।') + '</p>';
      out += '<h3>2. ' + L('Basic Concept — From Scratch', 'Basic Concept — बिल्कुल शून्य से') + '</h3><p>' + L(info.defEn, info.defHi) + '</p>';
      out += '<h3>3. ' + L('Core Mathematical Insight', 'मुख्य गणितीय अवधारणा') + '</h3><p>' + L(info.physEn, info.physHi) + '</p>';
      out += '<h3>4. ' + L('Main Formulae & Identities', 'मुख्य सूत्र (Main Formulae)') + '</h3>';
      info.fx.forEach(function (f) {
        out += '<div class="fbox"><b>' + L(f[0], f[1]) + ':</b> ' + f[2] + '</div>';
      });
      out += '<h3>5. ' + L('Derivation / Proof', 'सूत्र की उत्पत्ति (Derivation / Proof)') + '</h3><p>' + L(info.derivEn, info.derivHi) + '</p>';
      out += '<h3>6. ' + L('Conditions, Domain & Rules', 'नियम व शर्तें (Conditions & Rules)') + '</h3><ul><li>' + L(info.rulesEn, info.rulesHi) + '</li></ul>';
      out += '<h3>7. ' + L('Graphical & Mapping View', 'ग्राफीय व प्रतिचित्रण रूप') + '</h3><p>' + L('Use domain-codomain mapping diagrams and Cartesian graphs to verify vertical/horizontal line tests and transformations.', 'ऊर्ध्वाधर/क्षैतिज रेखा परीक्षण तथा रूपांतरण जाँचने के लिए प्रांत-सहप्रांत आरेख और कार्तीय ग्राफ का उपयोग करें।') + '</p>';
      out += '<h3>8. ' + L('Step-by-Step Problem-Solving Method', 'प्रश्न हल करने की क्रमबद्ध विधि') + '</h3><ol><li>' + L('Determine exact domain restrictions first.', 'सबसे पहले सटीक प्रांत शर्तें लिखें।') + '</li><li>' + L('Apply algebraic/monotonicity/symmetry criteria.', 'बीजगणितीय/एकदिष्टता/सममितता के नियम लागू करें।') + '</li><li>' + L('Verify boundary points and codomain conditions.', 'सीमा बिंदुओं और सहप्रांत की जाँच अवश्य करें।') + '</li></ol>';
      out += '<h3>9. ' + L('2D Diagrams & Interactive Graphs', '2D Diagrams और Graphs') + '</h3><p>' + L('Explore the interactive 2D function & mapping simulator below.', 'नीचे दिए गए इंटरैक्टिव 2D फलन व प्रतिचित्रण सिमुलेटर से मान बदलकर देखें।') + '</p><div class="slot-2d"></div>';
      out += '<h3>11. ' + L('Solved Examples — Hard JEE Advanced & Olympiad', 'Solved Examples — कठिन JEE Advanced व Olympiad') + '</h3>';
      out += '<div class="ex"><b>' + L('Example 1 (JEE Advanced / Olympiad):', 'उदाहरण 1 (JEE Advanced / Olympiad):') + '</b><p>' + L(info.qEn, info.qHi) + '</p><p><b>' + L('Solution:', 'हल:') + '</b> ' + L(info.sEn, info.sHi) + '</p></div>';
      out += '<div class="ex"><b>' + L('Example 2 (Concept & Trap Check):', 'उदाहरण 2 (अवधारणा परीक्षण):') + '</b><p>' + L('Verify edge cases of ' + tEn + ' using ' + info.fx[0][2] + '.', tHi + ' में सीमांत स्थितियों की जाँच करें।') + '</p><p><b>' + L('Solution:', 'हल:') + '</b> ' + L(info.derivEn, info.derivHi) + '</p></div>';
      out += '<h3>12. ' + L('JEE Main, Advanced & Olympiad Notes', 'JEE Main, Advanced और Olympiad के मुख्य बिंदु') + '</h3><ul><li>' + L(info.physEn, info.physHi) + '</li></ul>';
      out += '<h3>13. ' + L('Special Cases & Short Tricks', 'Special Cases और Short Tricks') + '</h3><ul><li>' + L(info.trickEn, info.trickHi) + '</li></ul>';
      out += '<h3>14. ' + L('Common Mistakes & Conceptual Traps', 'Common Mistakes और Conceptual Traps') + '</h3><ul><li>' + L(info.trapEn, info.trapHi) + '</li></ul>';
      out += '<h3>15–17. ' + L('Practice Questions (Board + Level 1 Basic to Level 5 Mastery)', 'अभ्यास प्रश्न (Board + Level 1 से Level 5 Mastery तक)') + '</h3>';
      qs.forEach(function (lv, qi) {
        out += '<article class="practice-question" data-level="' + lv[0] + '"><h4>' + L('Question ', 'प्रश्न ') + (qi + 1) + ' · ' + lv[0] + '</h4><p>' + L(lv[1], lv[2]) + '</p><details><summary>' + L('Reveal hint', 'संकेत देखें') + '</summary><p>' + L(lv[3], lv[4]) + '</p></details><details><summary>' + L('Reveal step-by-step solution', 'उत्तर व विधि देखें') + '</summary><p>' + L(lv[5], lv[6]) + '</p></details></article>';
      });
      out += '<h3>18. ' + L('Topic Summary & Revision Notes', 'Topic का Summary और Revision Notes') + '</h3><div class="good notes-only"><ul><li>' + L(info.defEn, info.defHi) + '</li><li><b>' + L('Key Formula:', 'मुख्य सूत्र:') + '</b> ' + info.fx[0][2] + '</li></ul></div></div>';
      return out;
    }

    return { h: sec.h, dg: info.dgOverride || 'math_func_i2d', d3: null, cap: sec.cap || { en: tEn, hi: tHi }, cap3: null, body: { en: buildBody(false), hi: buildBody(true) } };
  }

  var ch = CH.filter(function (c) { return c.id === 'maths-relations-functions'; })[0];
  if (ch && Array.isArray(ch.sections)) {
    ch.sections = ch.sections.map(upgradeSection);
  }
})();
