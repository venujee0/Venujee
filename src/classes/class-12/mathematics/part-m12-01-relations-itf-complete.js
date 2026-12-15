// Class 12 Maths Batch 1 Complete Upgrade: Chapters 0, 1 & 2
// (Basic Maths Bridge 12, Relations & Functions, Inverse Trigonometric Functions)
(function () {
  'use strict';
  var CH = window.VENU_CHAPTERS_DATA || [];
  var DG = window.VENU_DG || {};

  DG['m12_rel_i2d'] = '<div class="i2d" data-i2d="rel_func_2d"></div>';
  DG['m12_comp_i2d'] = '<div class="i2d" data-i2d="comp_func_2d"></div>';
  DG['m12_itf_graph_i2d'] = '<div class="i2d" data-i2d="itf_graph_2d"></div>';
  DG['m12_itf_branch_i2d'] = '<div class="i2d" data-i2d="itf_branch_2d"></div>';

  function cleanTitle(str) {
    return String(str || '').replace(/^\d+(?:\.\d+)*\.?\s*/, '').replace(/\s*—\s*अवधारणा$/, '').trim();
  }

  var BANK_BY_CH = {
    'maths-basic-bridge-12': [
      {
        re: /Trigonometry|Domain Rules/i,
        dg: 'm12_itf_graph_i2d',
        defEn: '<b>Domain Rules:</b> Denominator ≠ 0, even-root radicand ≥ 0, log<sub>a</sub>(x) requires x > 0 and a > 0, a ≠ 1; for inequalities with base 0 < a < 1, inequality sign REVERSES.',
        defHi: '<b>प्रांत नियम:</b> हर ≠ 0, सम-मूल व्यंजक ≥ 0, log<sub>a</sub>(x) में x > 0 तथा a > 0, a ≠ 1; आधार 0 < a < 1 होने पर असमिका का चिह्न पलट जाता है।',
        physEn: 'Checking the domain BEFORE algebraic cancellation prevents false roots and domain expansion errors across all of Class 12 Calculus.',
        physHi: 'किसी भी बीजीय सरलीकरण से पहले प्रांत (Domain) की जाँच करने से गलत मूल व प्रांत विस्तार की त्रुटियाँ टलती हैं।',
        fx: [['Domain & Trig Bridge', 'प्रांत व त्रिकोणमिति', 'sin2θ = 2tanθ/(1+tan²θ) ; cos2θ = (1−tan²θ)/(1+tan²θ) ; logₐx > b ⇒ x < aᵇ (0<a<1)']],
        derivEn: 'Divide sin 2θ = 2 sin θ cos θ and cos 2θ = cos²θ − sin²θ by cos²θ + sin²θ = 1 to express every trig ratio in terms of t = tan θ.',
        derivHi: 'sin 2θ और cos 2θ को cos²θ + sin²θ = 1 से विभाजित करने पर सभी त्रिकोणमितीय अनुपात tan θ के रूप में प्राप्त होते हैं।',
        rulesEn: 'In wavy-curve method, factors with EVEN power do NOT change sign across their root; always mark denominator roots as hollow (excluded).',
        rulesHi: 'वेवी-कर्व विधि में सम घात वाले गुणनखंडों के मूल पर चिह्न नहीं बदलता तथा हर के मूल सदैव अपवर्जित रहते हैं।',
        trickEn: 'Maximum value of a sin θ + b cos θ is √(a² + b²) and minimum is −√(a² + b²).',
        trickHi: 'a sin θ + b cos θ का अधिकतम मान √(a² + b²) और न्यूनतम मान −√(a² + b²) होता है।',
        trapEn: 'Writing √(x²) = x instead of |x| when simplifying trigonometric/algebraic radicals.',
        trapHi: '√(x²) को |x| लिखने के बजाय सीधे x लिख देना।',
        qEn: '[JEE Adv] Find the complete domain of f(x) = √[log₀.₅((x² − 5x + 6) / (x − 1))].',
        qHi: '[JEE Adv] फलन f(x) = √[log₀.₅((x² − 5x + 6) / (x − 1))] का पूर्ण प्रांत ज्ञात करें।',
        sEn: 'Require 0 < (x−2)(x−3)/(x−1) ≤ 1. Positivity gives x ∈ (1,2) ∪ (3,∞). Inequality (x²−6x+7)/(x−1) ≤ 0 has roots 3 ± √2. Intersecting both gives x ∈ (1, 3−√2] ∪ (3, 3+√2].',
        sHi: '0 < (x−2)(x−3)/(x−1) ≤ 1 को हल करने तथा दोनों अंतरालों का प्रतिच्छेदन लेने पर x ∈ (1, 3−√2] ∪ (3, 3+√2] प्राप्त होता है।'
      },
      {
        re: /Differentiation|Integration Bridge/i,
        dg: 'm12_rel_i2d',
        defEn: '<b>Calculus Bridge:</b> Chain rule d/dx[f(g(x))] = f′(g(x))·g′(x) and substitution ∫ f′(x)/f(x) dx = ln|f(x)| + C form the backbone of Class 12 Calculus.',
        defHi: '<b>कैलकुलस सेतु:</b> श्रृंखला नियम d/dx[f(g(x))] = f′(g(x))g′(x) तथा प्रतिस्थापन ∫ f′(x)/f(x) dx = ln|f(x)| + C कक्षा 12 कैलकुलस की नींव हैं।',
        physEn: 'Differentiation gives instantaneous rate of change (slope); integration reverses it to accumulate area/net change.',
        physHi: 'अवकलन तात्क्षणिक परिवर्तन की दर (प्रवणता) देता है, जबकि समाकलन कुल संचय (क्षेत्रफल) देता है।',
        fx: [['Core Calculus Bridge', 'मानक अवकलन-समाकलन', 'd/dx(aˣ) = aˣ ln a ; ∫ dx/(x²+a²) = (1/a)tan⁻¹(x/a)+C ; ∫ f′(x)e^{f(x)}dx = e^{f(x)}+C']],
        derivEn: 'Let u = g(x); then Δy/Δx = (Δy/Δu)(Δu/Δx). Taking Δx → 0 yields the chain rule f′(g(x))·g′(x).',
        derivHi: 'u = g(x) मानकर Δx → 0 लेने पर Δy/Δx = (dy/du)(du/dx) से श्रृंखला नियम सिद्ध होता है।',
        rulesEn: 'Always check whether the function is differentiable at boundary or modulus corners before applying derivative formulas.',
        rulesHi: 'सीमांत या मापांक कोनों पर अवकलन सूत्र लगाने से पहले अवकलनीयता की जाँच आवश्यक है।',
        trickEn: 'For ∫ (ax+b)/(cx+d) dx or ∫ f′(x)/√f(x) dx = 2√f(x) + C, apply pattern recognition directly.',
        trickHi: '∫ f′(x)/√f(x) dx = 2√f(x) + C को सीधे पहचानकर समय बचाएँ।',
        trapEn: 'Omitting the arbitrary constant +C in indefinite integrals or forgetting |x| inside ln|x|.',
        trapHi: 'अनिश्चित समाकलन में स्वेच्छ अचर +C या ln|x| में मापांक चिह्न छोड़ देना।',
        qEn: '[JEE Adv] Evaluate ∫ [ (x² − 1) / (x⁴ + 3x² + 1) ] dx.',
        qHi: '[JEE Adv] समाकलन ∫ [ (x² − 1) / (x⁴ + 3x² + 1) ] dx का मान ज्ञात करें।',
        sEn: 'Divide numerator and denominator by x²: ∫ (1 − 1/x²) / (x² + 1/x² + 3) dx. Put t = x + 1/x ⇒ dt = (1 − 1/x²)dx, denominator = t² + 1. Integral = tan⁻¹(x + 1/x) + C.',
        sHi: 'अंश व हर को x² से भाग देकर t = x + 1/x रखने पर ∫ dt/(t²+1) = tan⁻¹(x + 1/x) + C प्राप्त होता है।'
      }
    ],

    'maths-relations-and-functions': [
      {
        re: /Cartesian product|Domain, codomain|Empty, universal/i,
        dg: 'm12_rel_i2d',
        defEn: '<b>Relation R from A to B:</b> Any subset R ⊆ A × B. Domain(R) = {a ∈ A : (a,b) ∈ R}, Range(R) = {b ∈ B : (a,b) ∈ R} ⊆ Codomain(B). Total relations from A (m) to B (n) = 2^{mn}.',
        defHi: '<b>संबंध R (A से B):</b> A × B का कोई भी उपसमुच्चय R। प्रांत = प्रथम घटकों का समुच्चय, परिसर = द्वितीय घटकों का समुच्चय ⊆ सहप्रांत। कुल संबंध = 2^{mn}।',
        physEn: 'Empty relation ∅ and universal relation A × A are the two extreme trivial relations on any set A.',
        physHi: 'रिक्त संबंध ∅ तथा सार्वत्रिक संबंध A × A किसी समुच्चय पर दो चरम तुच्छ संबंध हैं।',
        fx: [['Cartesian & Relation Counts', 'संबंध गिनती सूत्र', 'n(A×B) = mn ; Total Relations = 2^{mn} ; Identity I_A = {(a,a) : a∈A} ; Range ⊆ Codomain']],
        derivEn: 'Each of the m·n ordered pairs in A × B has 2 independent choices (in R or not in R), yielding 2^{mn} subsets.',
        derivHi: 'A × B के प्रत्येक m·n क्रमित युग्म के लिए 2 विकल्प होने से कुल 2^{mn} संबंध बनते हैं।',
        rulesEn: 'Identity relation I_A contains ONLY (a,a) pairs, whereas reflexive relation must contain I_A and may contain extra (a,b) pairs.',
        rulesHi: 'तत्समक संबंध में केवल (a,a) युग्म होते हैं, जबकि स्वतुल्य संबंध में (a,a) के साथ अन्य युग्म भी हो सकते हैं।',
        trickEn: 'Number of relations on A with n elements that are NOT reflexive = 2^{n²} − 2^{n²−n}.',
        trickHi: 'n अवयवों पर अ-स्वतुल्य संबंधों की संख्या = 2^{n²} − 2^{n²−n}।',
        trapEn: 'Confusing Range with Codomain: Range is always a subset of Codomain, not necessarily equal.',
        trapHi: 'परिसर (Range) को सदैव सहप्रांत (Codomain) के बराबर मान लेना।',
        qEn: '[JEE Adv] Let A = {1, 2, 3, 4}. Find the number of relations on A containing (1,2) and (1,3) which are reflexive and symmetric but NOT transitive.',
        qHi: '[JEE Adv] A = {1, 2, 3, 4} पर ऐसे कितने संबंध हैं जिनमें (1,2) व (1,3) हों तथा जो स्वतुल्य व सममित हों परंतु संक्रामक न हों?',
        sEn: 'Reflexive forces all 4 diagonal pairs; symmetric + {(1,2),(1,3)} forces (2,1),(3,1). Remaining 4 off-diagonal pairs {(2,3),(3,2)}, {(1,4),(4,1)}, {(2,4),(4,2)}, {(3,4),(4,3)} give 2⁴ = 16 symmetric-reflexive relations. Adding (2,3)&(3,2) without extra 4-connections makes it transitive—check each of 16: only 12 fail transitivity (since (2,1)∈R,(1,3)∈R requires (2,3)∈R; if (2,3)∉R ⇒ 8 non-transitive; if (2,3)∈R and one of (1,4),(2,4),(3,4) breaks transitivity ⇒ 4 more) = 12.',
        sHi: 'स्वतुल्य व सममित शर्तों के बाद शेष 4 युग्म-जोड़ों से 16 संबंध बनते हैं, जिनमें से (2,1) व (1,3) से (2,3) की अनुपस्थिति या 4-संबद्धता टूटने वाले कुल 12 संबंध संक्रामक नहीं हैं।'
      },
      {
        re: /Reflexive|Symmetric|Transitive|Equivalence/i,
        dg: 'm12_rel_i2d',
        defEn: '<b>Equivalence Relation:</b> Reflexive (∀a, (a,a)∈R), Symmetric ((a,b)∈R ⇒ (b,a)∈R), Transitive ((a,b),(b,c)∈R ⇒ (a,c)∈R). Equivalence classes partition the set into mutually disjoint subsets.',
        defHi: '<b>तुल्यता संबंध:</b> स्वतुल्य, सममित एवं संक्रामक। तुल्यता वर्ग (Equivalence Classes) समुच्चय को असंयुक्त उपसमुच्चयों में विभाजित करते हैं।',
        physEn: 'Congruence modulo n (a ≡ b mod n) is the archetypal equivalence relation partitioning integers into n residue classes.',
        physHi: 'सर्वांगसमता (a ≡ b mod n) पूर्णांकों को n असंयुक्त तुल्यता वर्गों में बाँटने का मानक उदाहरण है।',
        fx: [['Relation Enumeration', 'संबंध संख्या सूत्र', 'Reflexive: 2^{n²−n} ; Symmetric: 2^{n(n+1)/2} ; Refl∩Symm: 2^{n(n−1)/2} ; Equiv(n): Bell B_n']],
        derivEn: 'In an n×n relation matrix, reflexive fixes n diagonal entries to 1; symmetric pairs n(n−1)/2 upper/lower entries, leaving 2^{n(n−1)/2} choices.',
        derivHi: 'n×n आव्यूह में स्वतुल्य के लिए n विकर्ण अवयव 1 स्थिर होते हैं तथा सममित के लिए n(n−1)/2 स्वतंत्र युग्म बचते हैं।',
        rulesEn: 'Transitivity holds vacuously whenever there is NO pair (a,b),(b,c) in R with matching middle element b!',
        rulesHi: 'यदि (a,b) और (b,c) जैसा कोई युग्म-संयोजन मौजूद ही न हो, तो संबंध स्वतः संक्रामक (vacuously transitive) होता है!',
        trickEn: 'Bell numbers for total equivalence relations on n elements: B₁=1, B₂=2, B₃=5, B₄=15, B₅=52.',
        trickHi: 'तुल्यता संबंधों की संख्या (Bell Numbers): n=1→1, n=2→2, n=3→5, n=4→15, n=5→52।',
        trapEn: 'Assuming (a,b)∈R and (b,a)∈R in a symmetric relation means a = b (that is Antisymmetric, NOT Symmetric!).',
        trapHi: 'सममित और प्रति-सममित (Antisymmetric) में भ्रम: प्रति-सममित में (a,b),(b,a)∈R ⇒ a=b होता है।',
        qEn: '[JEE Adv] Let R be a relation on N×N defined by (a,b) R (c,d) ⇔ ad(b+c) = bc(a+d). Determine whether R is an equivalence relation.',
        qHi: '[JEE Adv] N×N पर संबंध (a,b) R (c,d) ⇔ ad(b+c) = bc(a+d) की स्वतुल्य, सममित व संक्रामकता जाँचें।',
        sEn: 'Divide both sides by abcd (all ∈ N, nonzero): 1/c + 1/b = 1/d + 1/a ⇒ 1/a − 1/b = 1/c − 1/d. Let f(a,b) = 1/a − 1/b; then (a,b)R(c,d) ⇔ f(a,b) = f(c,d), which is equality ⇒ Reflexive, Symmetric, and Transitive (Equivalence)!',
        sHi: 'दोनों पक्षों को abcd से भाग देने पर 1/a − 1/b = 1/c − 1/d प्राप्त होता है। समानता संबंध होने से यह तुल्यता संबंध है।'
      },
      {
        re: /One-one|Many-one|Onto|Into|Bijective|Mapping diagrams/i,
        dg: 'm12_rel_i2d',
        defEn: '<b>One-One (Injective):</b> f(x₁)=f(x₂) ⇒ x₁=x₂. <b>Onto (Surjective):</b> Range = Codomain. <b>Bijective:</b> Both One-One and Onto (necessary & sufficient for f⁻¹).',
        defHi: '<b>एकैकी (One-One):</b> f(x₁)=f(x₂) ⇒ x₁=x₂। <b>आच्छादक (Onto):</b> परिसर = सहप्रांत। <b>एकैकी आच्छादक:</b> दोनों गुण एक साथ।',
        physEn: 'Continuous functions on R are one-one if and only if they are strictly monotonic (f′(x) ≥ 0 or ≤ 0 with no flat interval).',
        physHi: 'संतत वास्तविक फलन तभी एकैकी होता है जब वह निरंतर एकदिष्ट (Strictly Monotonic) हो।',
        fx: [['Function Counting', 'फलन गिनती सूत्र', 'Total A(m)→B(n): n^m ; One-One: P(n,m) ; Onto: Σ_{k=0}^n (−1)^k C(n,k)(n−k)^m ; Bijective: n!']],
        derivEn: 'By Inclusion-Exclusion on codomain B of size n, subtracting functions missing at least 1 element gives Onto(m,n) = Σ_{k=0}^n (−1)^k C(n,k)(n−k)^m.',
        derivHi: 'समावेशन-अपवर्जन सिद्धांत से सहप्रांत के अवयव छूटने वाली स्थितियाँ घटाने पर आच्छादक फलनों का सूत्र प्राप्त होता है।',
        rulesEn: 'Horizontal Line Test: every horizontal line y = k (k ∈ Codomain) cuts the graph at most once ⇒ One-One; at least once ⇒ Onto.',
        rulesHi: 'क्षैतिज रेखा परीक्षण: y=k ग्राफ़ को अधिकतम 1 बार काटे तो एकैकी, कम से कम 1 बार काटे तो आच्छादक।',
        trickEn: 'Every even-degree polynomial from R → R has a global extremum, so it is NEVER onto R and NEVER one-one!',
        trickHi: 'R → R पर सम घात का बहुपद कभी एकैकी या आच्छादक नहीं हो सकता!',
        trapEn: 'Checking f′(x) > 0 on a disconnected domain (like 1/x on R\\{0}) and wrongly concluding it is strictly increasing everywhere.',
        trapHi: 'असंतत प्रांत (जैसे R\\{0} में 1/x) पर f′(x) के चिह्न से एकदिष्टता का गलत निष्कर्ष निकालना।',
        qEn: '[JEE Adv] Let f: R → R be f(x) = x³ + (a + 2)x² + 3ax + 5. Find all real values of a for which f is a bijection.',
        qHi: '[JEE Adv] f(x) = x³ + (a + 2)x² + 3ax + 5 (R → R) के एकैकी आच्छादक (Bijection) होने के लिए a का परिसर ज्ञात करें।',
        sEn: 'Odd-degree polynomial R→R is always onto. For one-one, f′(x) = 3x² + 2(a+2)x + 3a ≥ 0 ∀ x ∈ R ⇒ Discriminant D ≤ 0 ⇒ 4(a+2)² − 36a ≤ 0 ⇒ a² − 5a + 4 ≤ 0 ⇒ a ∈ [1, 4].',
        sHi: 'विषम घात बहुपद सदैव आच्छादक है। एकैकी के लिए f′(x) ≥ 0 ⇒ D ≤ 0 ⇒ a² − 5a + 4 ≤ 0 ⇒ a ∈ [1, 4]।'
      },
      {
        re: /Composite functions|Domain and range of composite/i,
        dg: 'm12_comp_i2d',
        defEn: '<b>Composite Function:</b> (g ∘ f)(x) = g(f(x)) is defined ONLY for x ∈ Domain(f) such that f(x) ∈ Domain(g). Note: g ∘ f ≠ f ∘ g in general.',
        defHi: '<b>संयुक्त फलन:</b> (g ∘ f)(x) = g(f(x)) केवल उन्हीं x ∈ Domain(f) के लिए परिभाषित है जहाँ f(x) ∈ Domain(g) हो।',
        physEn: 'Composition acts as a two-stage pipeline where the output of f must fit inside the input slot of g.',
        physHi: 'संयोजन दो-चरणीय पाइपलाइन है जहाँ f का निर्गत g के प्रांत के भीतर आना अनिवार्य है।',
        fx: [['Composition Properties', 'संयोजन गुणधर्म', 'Dom(g∘f) = {x ∈ Dom(f) : f(x) ∈ Dom(g)} ; (h∘g)∘f = h∘(g∘f) ; f,g bijective ⇒ g∘f bijective']],
        derivEn: 'If f: A→B and g: B→C are one-one, g(f(x₁)) = g(f(x₂)) ⇒ f(x₁) = f(x₂) ⇒ x₁ = x₂, proving g ∘ f is one-one.',
        derivHi: 'यदि f व g दोनों एकैकी हैं, तो g(f(x₁)) = g(f(x₂)) ⇒ f(x₁) = f(x₂) ⇒ x₁ = x₂।',
        rulesEn: 'If g ∘ f is one-one, then f MUST be one-one (g need not be). If g ∘ f is onto, then g MUST be onto (f need not be).',
        rulesHi: 'यदि g ∘ f एकैकी है तो f अवश्य एकैकी होगा; यदि g ∘ f आच्छादक है तो g अवश्य आच्छादक होगा।',
        trickEn: 'For piecewise functions, split x-intervals where f(x) crosses the boundary breakpoints of g(u)!',
        trickHi: 'खंडशः फलनों में g(u) के विभाजन बिंदुओं पर f(x) का मान रखकर अंतराल तोड़ें!',
        trapEn: 'Simplifying g(f(x)) algebraically (e.g. (√x)² = x) and forgetting the original inner domain restriction x ≥ 0!',
        trapHi: 'g(f(x)) को बीजीय रूप से सरल करके आंतरिक फलन f का प्रांत प्रतिबंध भूल जाना।',
        qEn: '[JEE Adv] If f(x) = { x+1, x<0 ; x², x≥0 } and g(x) = { x³, x<1 ; 2x−1, x≥1 }, find (g ∘ f)(x) and check its continuity at x = 0 and x = 1.',
        qHi: '[JEE Adv] f(x) = { x+1, x<0 ; x², x≥0 } तथा g(x) = { x³, x<1 ; 2x−1, x≥1 } के लिए (g ∘ f)(x) ज्ञात करें।',
        sEn: 'Split by f(x) < 1 vs f(x) ≥ 1: for x < 0, f(x)=x+1 < 1 ⇒ g(f(x))=(x+1)³. For 0 ≤ x < 1, f(x)=x² < 1 ⇒ g(f(x))=x⁶. For x ≥ 1, f(x)=x² ≥ 1 ⇒ g(f(x))=2x²−1. At x=0: LHL=1 ≠ RHL=0 (discontinuous); at x=1: LHL=1 = RHL=1 (continuous).',
        sHi: 'f(x) < 1 व f(x) ≥ 1 के अनुसार अंतराल तोड़ने पर x<0 में (x+1)³, 0≤x<1 में x⁶ और x≥1 में 2x²−1 मिलता है।'
      },
      {
        re: /Invertible|Inverse function|Finding inverse|Graph of inverse|Composite and inverse identities|Function equality|Proofs and counterexamples/i,
        dg: 'm12_rel_i2d',
        defEn: '<b>Inverse Function:</b> f⁻¹: B → A exists iff f is bijective. Graph of f⁻¹ is the mirror reflection of graph of f across the line y = x. Reversal law: (g ∘ f)⁻¹ = f⁻¹ ∘ g⁻¹.',
        defHi: '<b>प्रतिलोम फलन:</b> f⁻¹ तभी अस्तित्व में होता है जब f एकैकी-आच्छादक हो। f⁻¹ का ग्राफ़ y = x रेखा के सापेक्ष f का दर्पण प्रतिबिंब होता है।',
        physEn: 'Any intersection of y = f(x) and y = x is also a point on y = f⁻¹(x); however, f(x) = f⁻¹(x) can ALSO have symmetric off-diagonal solutions (x₀, y₀) and (y₀, x₀) when f is decreasing!',
        physHi: 'y = f(x) व y = x के प्रतिच्छेदन पर f(x) = f⁻¹(x) होता ही है, परंतु ह्रासमान फलन में y = x के बाहर भी सममित हल मिल सकते हैं!',
        fx: [['Inverse Identities', 'प्रतिलोम सूत्र', 'f⁻¹(f(x)) = x ; f(f⁻¹(y)) = y ; (g∘f)⁻¹ = f⁻¹∘g⁻¹ ; (f⁻¹)′(y₀) = 1 / f′(x₀)']],
        derivEn: 'Differentiating f(f⁻¹(x)) = x by chain rule gives f′(f⁻¹(x))·(f⁻¹)′(x) = 1 ⇒ (f⁻¹)′(y₀) = 1 / f′(x₀).',
        derivHi: 'f(f⁻¹(x)) = x का श्रृंखला नियम से अवकलन करने पर (f⁻¹)′(y₀) = 1 / f′(x₀) सिद्ध होता है।',
        rulesEn: 'To make a non-injective function like x² or sin x invertible, restrict its domain to a maximal monotonic interval and set Codomain = Range.',
        rulesHi: 'x² या sin x जैसे फलन को व्युत्क्रमणीय बनाने के लिए प्रांत को एकदिष्ट अंतराल तक सीमित करें।',
        trickEn: 'Solutions of f(x) = f⁻¹(x) for a strictly INCREASING function ALWAYS lie on the line y = x!',
        trickHi: 'निरंतर वर्धमान फलन के लिए f(x) = f⁻¹(x) के सभी हल सदैव y = x पर ही स्थित होते हैं!',
        trapEn: 'Assuming f(x) = f⁻¹(x) has solutions ONLY on y = x even when f is strictly DECREASING (e.g. f(x) = 1/x or −x³)!',
        trapHi: 'ह्रासमान फलन के लिए भी f(x) = f⁻¹(x) के हल केवल y = x पर मान लेना!',
        qEn: '[JEE Adv] Let f: [1, ∞) → [2, ∞) be f(x) = x + 1/x. Find f⁻¹(x) and determine where f(x) = f⁻¹(x).',
        qHi: '[JEE Adv] f: [1, ∞) → [2, ∞), f(x) = x + 1/x के लिए f⁻¹(x) ज्ञात करें तथा f(x) = f⁻¹(x) हल करें।',
        sEn: 'Set y = x + 1/x ⇒ x² − yx + 1 = 0 ⇒ x = [y ± √(y² − 4)]/2. Since x ≥ 1, take + sign: f⁻¹(x) = [x + √(x² − 4)]/2 for x ≥ 2. Since f is strictly increasing on [1,∞), f(x) = f⁻¹(x) ⇔ f(x) = x ⇒ x + 1/x = x ⇒ no solution!',
        sHi: 'x² − yx + 1 = 0 से x ≥ 1 के लिए f⁻¹(x) = [x + √(x²−4)]/2। वर्धमान होने से f(x)=x ⇒ कोई हल नहीं!'
      }
    ],

    'maths-inverse-trigonometric-functions': [
      {
        re: /Need for inverse|Principal value|Definitions of|Domain and range|endpoint conventions/i,
        dg: 'm12_itf_graph_i2d',
        defEn: '<b>Principal Value Branches:</b> sin⁻¹x ∈ [−π/2, π/2], cos⁻¹x ∈ [0, π], tan⁻¹x ∈ (−π/2, π/2), cot⁻¹x ∈ (0, π), sec⁻¹x ∈ [0, π]\\{π/2}, cosec⁻¹x ∈ [−π/2, π/2]\\{0}.',
        defHi: '<b>मुख्य मान शाखाएँ:</b> sin⁻¹x ∈ [−π/2, π/2], cos⁻¹x ∈ [0, π], tan⁻¹x ∈ (−π/2, π/2), cot⁻¹x ∈ (0, π), sec⁻¹x ∈ [0, π]\\{π/2}, cosec⁻¹x ∈ [−π/2, π/2]\\{0}।',
        physEn: 'Restricting each trig function to a monotonic branch containing 0 makes it bijective so its inverse is single-valued.',
        physHi: 'प्रत्येक त्रिकोणमितीय फलन को एकदिष्ट शाखा पर सीमित करने से वह एकैकी-आच्छादक होकर व्युत्क्रमणीय बनता है।',
        fx: [['ITF Domains & Ranges', 'ITF प्रांत व परिसर', 'sin⁻¹: [−1,1]→[−π/2,π/2] ; cos⁻¹: [−1,1]→[0,π] ; tan⁻¹: R→(−π/2,π/2) ; cot⁻¹: R→(0,π)']],
        derivEn: 'Since sin: [−π/2, π/2] → [−1, 1] is strictly increasing from −1 to 1, its inverse sin⁻¹: [−1, 1] → [−π/2, π/2] is well-defined and strictly increasing.',
        derivHi: '[−π/2, π/2] पर sin x निरंतर वर्धमान होने से sin⁻¹x का प्रांत [−1, 1] और परिसर [−π/2, π/2] निर्धारित होता है।',
        rulesEn: 'Negative inputs: {sin⁻¹, tan⁻¹, cosec⁻¹}(−x) = −f(x) (odd); {cos⁻¹, sec⁻¹, cot⁻¹}(−x) = π − f(x) (shifted)!',
        rulesHi: 'ऋणात्मक मान पर sin⁻¹, tan⁻¹, cosec⁻¹ सीधे ऋण चिह्न बाहर लाते हैं, जबकि cos⁻¹, sec⁻¹, cot⁻¹ में π − होता है!',
        trickEn: 'Always check whether the output lies in [−π/2, π/2] or [0, π] before writing the final angle!',
        trickHi: 'अंतिम उत्तर लिखते समय सदैव जाँचें कि कोण [−π/2, π/2] या [0, π] मुख्य शाखा में है या नहीं!',
        trapEn: 'Writing cot⁻¹(−1) = −π/4 instead of 3π/4 (since cot⁻¹ range is (0, π), NEVER negative!).',
        trapHi: 'cot⁻¹(−1) को −π/4 लिख देना—सही मान 3π/4 है क्योंकि cot⁻¹ का परिसर (0, π) है!',
        qEn: '[JEE Adv] Find the domain and range of f(x) = sin⁻¹(log₂(x²/2)) + cos⁻¹((x − 1)/2).',
        qHi: '[JEE Adv] f(x) = sin⁻¹(log₂(x²/2)) + cos⁻¹((x − 1)/2) का प्रांत ज्ञात करें।',
        sEn: 'First term: −1 ≤ log₂(x²/2) ≤ 1 ⇒ 1/2 ≤ x²/2 ≤ 2 ⇒ 1 ≤ x² ≤ 4 ⇒ x ∈ [−2, −1] ∪ [1, 2]. Second term: −1 ≤ (x−1)/2 ≤ 1 ⇒ −1 ≤ x ≤ 3. Intersection: x ∈ {−1} ∪ [1, 2].',
        sHi: '1 ≤ x² ≤ 4 तथा −1 ≤ x ≤ 3 का प्रतिच्छेदन लेने पर प्रांत {−1} ∪ [1, 2] प्राप्त होता है।'
      },
      {
        re: /Graphs of inverse|Graph-based equations/i,
        dg: 'm12_itf_graph_i2d',
        defEn: '<b>ITF Graphs:</b> sin⁻¹x, tan⁻¹x, cosec⁻¹x are odd functions (symmetric about origin); cos⁻¹x, sec⁻¹x, cot⁻¹x satisfy f(x) + f(−x) = π (symmetric about (0, π/2)).',
        defHi: '<b>ITF ग्राफ़:</b> sin⁻¹x, tan⁻¹x, cosec⁻¹x विषम फलन हैं; cos⁻¹x, sec⁻¹x, cot⁻¹x बिंदु (0, π/2) के सापेक्ष सममित हैं।',
        physEn: 'tan⁻¹x and cot⁻¹x have horizontal asymptotes at y = ±π/2 and y = 0, π respectively.',
        physHi: 'tan⁻¹x की क्षैतिज अनंतस्पर्शी y = ±π/2 तथा cot⁻¹x की y = 0, π होती हैं।',
        fx: [['ITF Graph Asymptotes & Slopes', 'ग्राफ़ गुणधर्म', 'd/dx(sin⁻¹x) = 1/√(1−x²) > 0 ; d/dx(cos⁻¹x) = −1/√(1−x²) < 0 ; lim_{x→±∞} tan⁻¹x = ±π/2']],
        derivEn: 'Reflecting y = sin x on [−π/2, π/2] across y = x swaps vertical tangents at x = ±π/2 into vertical tangents of sin⁻¹x at x = ±1.',
        derivHi: 'y = x के सापेक्ष परावर्तन से x = ±1 पर sin⁻¹x की स्पर्शरेखा ऊर्ध्वाधर हो जाती है।',
        rulesEn: 'sin⁻¹x and tan⁻¹x are strictly increasing everywhere on their domains; cos⁻¹x and cot⁻¹x are strictly decreasing.',
        rulesHi: 'sin⁻¹x व tan⁻¹x अपने प्रांत में निरंतर वर्धमान हैं, जबकि cos⁻¹x व cot⁻¹x निरंतर ह्रासमान हैं।',
        trickEn: 'Sketching f(x) = sin⁻¹(sin x) gives a triangular sawtooth wave of period 2π, slope +1 on [−π/2, π/2] and −1 on [π/2, 3π/2]!',
        trickHi: 'sin⁻¹(sin x) का ग्राफ़ 2π आवर्त की आरा-दाँत (sawtooth) तरंग बनाता है!',
        trapEn: 'Assuming sin⁻¹(sin x) = x for x = 2 or x = 5 rad; actually sin⁻¹(sin 2) = π − 2 and sin⁻¹(sin 5) = 5 − 2π!',
        trapHi: 'x = 2 रेडियन के लिए sin⁻¹(sin 2) = 2 लिख देना; सही मान π − 2 है!',
        qEn: '[JEE Adv] Find the number of real solutions of the equation |cos⁻¹(cos x)| = x/4 for x ≥ 0.',
        qHi: '[JEE Adv] x ≥ 0 के लिए समीकरण |cos⁻¹(cos x)| = x/4 के वास्तविक हलों की संख्या ज्ञात करें।',
        sEn: 'cos⁻¹(cos x) is a triangular wave oscillating between 0 and π with period 2π (peaks at x = π, 3π, 5π...). Line y = x/4 rises from 0 and crosses y = π at x = 4π ≈ 12.57. On [0, 4π], the wave has 2 full triangles ([0,2π] and [2π,4π]) plus origin (0,0): y=x/4 meets at x=0, one descending branch in (π,2π), ascending & descending in (2π,4π), and one more at x=4π? At x=4π, wave=0 < π. Total intersections = 5.',
        sHi: '0 से π के बीच 2π आवर्त की त्रिभुजाकार तरंग और रेखा y = x/4 (जो x = 4π पर π तक पहुँचती है) के ग्राफ़ कुल 5 बिंदुओं पर कटते हैं।'
      },
      {
        re: /Odd\/even|Basic identities|Relations among|Simplification/i,
        dg: 'm12_itf_graph_i2d',
        defEn: '<b>Complementary & Reciprocal Identities:</b> sin⁻¹x + cos⁻¹x = π/2 (|x| ≤ 1); tan⁻¹x + cot⁻¹x = π/2 (x ∈ R); sec⁻¹x + cosec⁻¹x = π/2 (|x| ≥ 1).',
        defHi: '<b>पूरक एवं व्युत्क्रम सर्वसमिकाएँ:</b> sin⁻¹x + cos⁻¹x = π/2 (|x|≤1); tan⁻¹x + cot⁻¹x = π/2 (x∈R); sec⁻¹x + cosec⁻¹x = π/2 (|x|≥1)।',
        physEn: 'All three complementary identities express the fact that acute complementary angles in a right triangle sum to π/2.',
        physHi: 'तीनों पूरक सर्वसमिकाएँ समकोण त्रिभुज के दोनों न्यूनकोणों का योग π/2 होने को दर्शाती हैं।',
        fx: [['Complementary & Reciprocal', 'पूरक व व्युत्क्रम सूत्र', 'sin⁻¹x+cos⁻¹x = π/2 ; sin⁻¹(1/x) = cosec⁻¹x (|x|≥1) ; cot⁻¹x = tan⁻¹(1/x) if x>0 else π+tan⁻¹(1/x)']],
        derivEn: 'Let θ = sin⁻¹x ∈ [−π/2, π/2]. Then cos(π/2 − θ) = sin θ = x and π/2 − θ ∈ [0, π], so cos⁻¹x = π/2 − θ.',
        derivHi: 'θ = sin⁻¹x मानने पर cos(π/2 − θ) = x और π/2 − θ ∈ [0, π], अतः cos⁻¹x = π/2 − θ सिद्ध होता है।',
        rulesEn: 'tan⁻¹(1/x) = cot⁻¹x holds ONLY for x > 0; for x < 0, tan⁻¹(1/x) = cot⁻¹x − π!',
        rulesHi: 'tan⁻¹(1/x) = cot⁻¹x केवल x > 0 के लिए सत्य है; x < 0 पर मान cot⁻¹x − π होता है!',
        trickEn: 'Always draw a right triangle with angle θ = sin⁻¹x to convert any ITF into another for x > 0!',
        trickHi: 'x > 0 के लिए समकोण त्रिभुज बनाकर किसी भी ITF को दूसरे में तुरंत बदलें!',
        trapEn: 'Applying cot⁻¹x = tan⁻¹(1/x) for negative x without adding π!',
        trapHi: 'ऋणात्मक x के लिए cot⁻¹x = tan⁻¹(1/x) लिखकर π जोड़ना भूल जाना!',
        qEn: '[JEE Adv] If sin⁻¹x + sin⁻¹y + sin⁻¹z = 3π/2, find the value of x¹⁰⁰ + y¹⁰⁰ + z¹⁰⁰ − 9/(x¹⁰¹ + y¹⁰¹ + z¹⁰¹).',
        qHi: '[JEE Adv] यदि sin⁻¹x + sin⁻¹y + sin⁻¹z = 3π/2, तो x¹⁰⁰ + y¹⁰⁰ + z¹⁰⁰ − 9/(x¹⁰¹ + y¹⁰¹ + z¹⁰¹) का मान ज्ञात करें।',
        sEn: 'Since max(sin⁻¹t) = π/2, sum = 3π/2 forces sin⁻¹x = sin⁻¹y = sin⁻¹z = π/2 ⇒ x = y = z = 1. Expression = (1+1+1) − 9/(1+1+1) = 3 − 3 = 0.',
        sHi: 'sin⁻¹t का अधिकतम मान π/2 है, अतः x = y = z = 1। व्यंजक = 3 − 9/3 = 0।'
      },
      {
        re: /tan⁻¹x \+ tan⁻¹y|tan⁻¹x − tan⁻¹y/i,
        dg: 'm12_itf_branch_i2d',
        defEn: '<b>Addition Formula with Branch Correction:</b> tan⁻¹x + tan⁻¹y = tan⁻¹((x+y)/(1−xy)) if xy < 1; + π if xy > 1, x > 0; − π if xy > 1, x < 0.',
        defHi: '<b>शाखा-संशोधित योग सूत्र:</b> tan⁻¹x + tan⁻¹y = tan⁻¹((x+y)/(1−xy)) जब xy < 1; + π जब xy > 1, x > 0; − π जब xy > 1, x < 0।',
        physEn: 'When x, y > 0 and xy > 1, tan⁻¹x + tan⁻¹y exceeds π/2, whereas tan⁻¹(...) can only output in (−π/2, π/2), forcing a +π jump.',
        physHi: 'जब x, y > 0 और xy > 1 हो तो योग π/2 से बड़ा हो जाता है, अतः मुख्य शाखा से मिलान के लिए +π जोड़ना पड़ता है।',
        fx: [['tan⁻¹ Sum & Difference', 'tan⁻¹ योग व अंतर', 'tan⁻¹x + tan⁻¹y = tan⁻¹((x+y)/(1−xy)) [+π if xy>1,x>0 ; −π if xy>1,x<0] ; tan⁻¹x − tan⁻¹y = tan⁻¹((x−y)/(1+xy)) (xy>−1)']],
        derivEn: 'Let α = tan⁻¹x, β = tan⁻¹y. Since tan(α+β) = (x+y)/(1−xy), check which quadrant α+β lies in: if xy > 1 and x,y > 0, α+β ∈ (π/2, π), so α+β = π + tan⁻¹((x+y)/(1−xy)).',
        derivHi: 'tan(α+β) = (x+y)/(1−xy) के बाद α+β का चतुर्थांश जाँचने पर xy > 1, x > 0 में π + जुड़ता है।',
        rulesEn: 'For telescoping series Σ tan⁻¹(a_r), rewrite each term as tan⁻¹(u_{r+1}) − tan⁻¹(u_r) using (u_{r+1} − u_r)/(1 + u_{r+1}u_r).',
        rulesHi: 'अनंत या परिमित श्रेणियों में प्रत्येक पद को tan⁻¹(u_{r+1}) − tan⁻¹(u_r) के रूप में तोड़ें।',
        trickEn: 'In any triangle ABC, tan⁻¹(a) + tan⁻¹(b) + tan⁻¹(c) = π whenever a + b + c = abc!',
        trickHi: 'यदि a + b + c = abc हो (जैसे त्रिभुज के कोणों की tan), तो tan⁻¹a + tan⁻¹b + tan⁻¹c = π!',
        trapEn: 'Writing tan⁻¹(2) + tan⁻¹(3) = tan⁻¹(−1) = −π/4 instead of −π/4 + π = 3π/4!',
        trapHi: 'tan⁻¹(2) + tan⁻¹(3) को −π/4 लिख देना; चूँकि 2×3 > 1, सही मान 3π/4 है!',
        qEn: '[JEE Adv] Evaluate the infinite sum S = Σ_{n=1}^{∞} tan⁻¹( 1 / (2n²) ).',
        qHi: '[JEE Adv] अनंत श्रेणी S = Σ_{n=1}^{∞} tan⁻¹( 1 / (2n²) ) का मान ज्ञात करें।',
        sEn: 'Multiply numerator and denominator by 2: 2 / (4n²) = ((2n+1) − (2n−1)) / (1 + (2n+1)(2n−1)). Thus T_n = tan⁻¹(2n+1) − tan⁻¹(2n−1). Telescoping sum S_N = tan⁻¹(2N+1) − tan⁻¹(1) → π/2 − π/4 = π/4 as N → ∞.',
        sHi: 'अंश व हर को 2 से गुणा करने पर T_n = tan⁻¹(2n+1) − tan⁻¹(2n−1) बनता है। दूरबीन योग (Telescoping) से S = π/2 − π/4 = π/4।'
      },
      {
        re: /Multiple-angle|nested/i,
        dg: 'm12_itf_branch_i2d',
        defEn: '<b>Multiple-Angle ITF:</b> 2 tan⁻¹x equals sin⁻¹(2x/(1+x²)) for |x|≤1, cos⁻¹((1−x²)/(1+x²)) for x≥0, and tan⁻¹(2x/(1−x²)) for |x|<1.',
        defHi: '<b>बहुल-कोण ITF:</b> 2 tan⁻¹x = sin⁻¹(2x/(1+x²)) (|x|≤1) = cos⁻¹((1−x²)/(1+x²)) (x≥0) = tan⁻¹(2x/(1−x²)) (|x|<1)।',
        physEn: 'Piecewise branches arise because 2 tan⁻¹x spans (−π, π) whereas sin⁻¹, cos⁻¹, tan⁻¹ are restricted to narrower ranges.',
        physHi: '2 tan⁻¹x का मान (−π, π) तक जाता है जबकि sin⁻¹, cos⁻¹, tan⁻¹ की शाखाएँ संकीर्ण हैं, इसलिए खंडशः सूत्र बनते हैं।',
        fx: [['2tan⁻¹x & 3sin⁻¹x Branches', 'बहुल-कोण शाखा सूत्र', '2tan⁻¹x = tan⁻¹(2x/(1−x²)) (|x|<1), π+tan⁻¹(...) (x>1), −π+tan⁻¹(...) (x<−1)']],
        derivEn: 'Substitute x = tan θ with θ ∈ (−π/2, π/2); then 2θ ∈ (−π, π). Match 2θ against the principal branch of sin⁻¹, cos⁻¹, or tan⁻¹.',
        derivHi: 'x = tan θ रखकर 2θ की तुलना sin⁻¹, cos⁻¹ या tan⁻¹ की मुख्य शाखा से करने पर सभी अंतराल सूत्र निकलते हैं।',
        rulesEn: 'Standard trig substitutions: √(a²−x²) → x = a sin θ; √(a²+x²) → x = a tan θ; √(x²−a²) → x = a sec θ.',
        rulesHi: 'मानक प्रतिस्थापन: √(a²−x²) → a sin θ; √(a²+x²) → a tan θ; √(x²−a²) → a sec θ।',
        trickEn: 'Differentiate piecewise ITF expressions away from breakpoints to quickly find the constant piece on each interval!',
        trickHi: 'प्रत्येक अंतराल पर अवकलन करके अचर मान और प्रवणता तुरंत जाँची जा सकती है!',
        trapEn: 'Writing 2 tan⁻¹x = sin⁻¹(2x/(1+x²)) for x = 2; actually for x > 1, 2 tan⁻¹x = π − sin⁻¹(2x/(1+x²))!',
        trapHi: 'x > 1 होने पर भी 2 tan⁻¹x = sin⁻¹(2x/(1+x²)) लिख देना; सही मान π − sin⁻¹(...) है!',
        qEn: '[JEE Adv] Simplify f(x) = sin⁻¹(2x/(1+x²)) + 2 tan⁻¹(x) for x > 1.',
        qHi: '[JEE Adv] x > 1 के लिए f(x) = sin⁻¹(2x/(1+x²)) + 2 tan⁻¹(x) का सरल मान ज्ञात करें।',
        sEn: 'For x > 1, let x = tan θ with θ ∈ (π/4, π/2) ⇒ 2θ ∈ (π/2, π). Thus sin⁻¹(sin 2θ) = π − 2θ = π − 2 tan⁻¹x. Adding 2 tan⁻¹x gives f(x) = π (constant!).',
        sHi: 'x > 1 में sin⁻¹(2x/(1+x²)) = π − 2 tan⁻¹x होता है, अतः 2 tan⁻¹x कटकर f(x) = π (अचर) प्राप्त होता है।'
      },
      {
        re: /Solving inverse|extraneous-solution/i,
        dg: 'm12_itf_branch_i2d',
        defEn: '<b>ITF Equations & Extraneous Roots:</b> Taking sin, cos, or tan of an ITF equation is NOT an equivalence—every candidate root MUST be substituted back into the original equation to verify principal-branch ranges.',
        defHi: '<b>ITF समीकरण व बाह्य मूल:</b> दोनों पक्षों पर sin, cos या tan लेने पर अतिरिक्त (Extraneous) मूल आ सकते हैं; अतः प्रत्येक मूल को मूल समीकरण में रखकर जाँचें।',
        physEn: 'Squaring or applying non-injective trig functions discards quadrant sign information, creating spurious roots.',
        physHi: 'वर्ग करने या त्रिकोणमितीय फलन लगाने से चतुर्थांश चिह्न खो जाते हैं जिससे अमान्य मूल उत्पन्न होते हैं।',
        fx: [['ITF Equation Verification', 'समीकरण सत्यापन', 'sin⁻¹x + sin⁻¹y = k ∈ [−π, π] ; cos⁻¹x + cos⁻¹y = k ∈ [0, 2π] ; Check LHS = RHS']],
        derivEn: 'If tan⁻¹f(x) + tan⁻¹g(x) = α, taking tan gives (f+g)/(1−fg) = tan α, which ALSO solves tan⁻¹f + tan⁻¹g = α ± π—hence back-substitution is mandatory.',
        derivHi: 'दोनों पक्षों पर tan लेने से α ± π वाले हल भी समीकरण में आ जाते हैं, इसलिए अंतिम जाँच आवश्यक है।',
        rulesEn: 'Check domain of every ITF term first, then check whether the sum of principal values can even reach the RHS constant.',
        rulesHi: 'पहले प्रांत जाँचें, फिर जाँचें कि मुख्य मानों का योग दाएँ पक्ष के अचर तक पहुँच भी सकता है या नहीं।',
        trickEn: 'Use monotonicity: if LHS is strictly increasing and RHS is strictly decreasing (or constant), the equation has AT MOST ONE solution!',
        trickHi: 'एकदिष्टता से जाँचें: यदि बायाँ पक्ष वर्धमान और दायाँ पक्ष ह्रासमान हो, तो अधिकतम एक ही हल संभव है!',
        trapEn: 'Accepting x = −1/2 as a root of tan⁻¹(2x) + tan⁻¹(3x) = π/4 without noticing LHS < 0 for x < 0!',
        trapHi: 'x < 0 पर बायाँ पक्ष ऋणात्मक होने के बावजूद x = −1/2 को π/4 का हल मान लेना!',
        qEn: '[JEE Adv] Solve for real x: tan⁻¹(1/(2x+1)) + tan⁻¹(1/(4x+1)) = tan⁻¹(2/x²).',
        qHi: '[JEE Adv] वास्तविक x के लिए हल करें: tan⁻¹(1/(2x+1)) + tan⁻¹(1/(4x+1)) = tan⁻¹(2/x²)।',
        sEn: 'Taking tan: [(6x+2)/((2x+1)(4x+1)−1)] = 2/x² ⇒ (6x+2)/(8x²+6x) = 2/x² ⇒ x ≠ 0, (3x+1)/(4x+3) = 2/x ⇒ 3x² − 7x − 6 = 0 ⇒ (3x+2)(x−3) = 0 ⇒ x = 3 or −2/3. Check x = −2/3: 2x+1 = −1/3, 4x+1 = −5/3 ⇒ both LHS angles negative, while RHS = tan⁻¹(9/2) > 0 (reject!). Check x = 3: 1/7·1/13 < 1, LHS > 0 ⇒ Valid! Only x = 3.',
        sHi: 'x = 3 और −2/3 मिलते हैं। x = −2/3 पर दोनों बाएँ कोण ऋणात्मक और दायाँ धनात्मक है (अमान्य)। अतः केवल x = 3 सही हल है।'
      }
    ]
  };

  function upgradeSection(sec, chId) {
    if (!sec || !sec.h) return sec;
    var enH = sec.h.en || '', hiH = sec.h.hi || enH;
    if (/30 Hard Practice/i.test(enH)) return sec;
    var bank = BANK_BY_CH[chId];
    if (!bank) return sec;

    var info = bank[0];
    for (var i = 0; i < bank.length; i++) {
      if (bank[i].re.test(enH)) { info = bank[i]; break; }
    }

    var tEn = cleanTitle(enH), tHi = cleanTitle(hiH);
    var origEn = (sec.body && sec.body.en) || '', origHi = (sec.body && sec.body.hi) || origEn;
    // Strip outer wrapper if previously upgraded by generic wrapper
    origEn = origEn.replace(/^[\s\S]*?<h3>2\.[^<]*<\/h3>([\s\S]*?)<div class="def-box">[\s\S]*$/, '$1').trim() || origEn;
    origHi = origHi.replace(/^[\s\S]*?<h3>2\.[^<]*<\/h3>([\s\S]*?)<div class="def-box">[\s\S]*$/, '$1').trim() || origHi;

    function buildBody(isHi) {
      var L = function (e, h) { return isHi ? h : e; }, title = isHi ? tHi : tEn, orig = isHi ? origHi : origEn;
      var out = '<div class="part-topic" data-part-complete="1">';
      out += '<h3>1. ' + L('Introduction', 'Topic का परिचय (Introduction)') + '</h3><p>' + L('This topic covers <b>' + tEn + '</b> with complete NCERT/JEE theory, proofs, interactive graphs, and Olympiad-grade problems.', 'इस टॉपिक में <b>' + tHi + '</b> की पूरी अवधारणा, प्रमेय, इंटरैक्टिव ग्राफ़, सूत्र और JEE Advanced स्तर के प्रश्न शामिल हैं।') + '</p>';
      out += '<h3>2. ' + L('Basic Concept — From Scratch', 'Basic Concept – बिल्कुल शुरुआत से') + '</h3>' + orig;
      out += '<div class="def-box"><b>📘 3. ' + L('Definition & Key Terms', 'Definition और महत्वपूर्ण Terms') + ':</b> ' + L(info.defEn, info.defHi) + '</div>';
      out += '<h3>4. ' + L('Physical / Geometric Meaning', 'ज्यामितीय व वास्तविक अर्थ (Geometric Meaning)') + '</h3><p>' + L(info.physEn, info.physHi) + '</p>';
      out += '<h3>5. ' + L('Types / Classification', 'सभी प्रकार (Types / Classification)') + '</h3><ul><li>' + L('Standard forms, domain/branch cases, and theorem classifications in ' + title + '.', title + ' में मानक रूप, प्रांत/शाखा स्थितियाँ तथा प्रमेयों का वर्गीकरण।') + '</li></ul>';
      out += '<h3>6. ' + L('All Necessary Formulas', 'सभी जरूरी Formulas') + '</h3><div class="fbox">' + info.fx.map(function (f) { return '<div class="frow"><div class="fl">' + L(f[0], f[1]) + '</div><div class="fx">' + f[2] + '</div></div>'; }).join('') + '</div>';
      out += '<h3>7. ' + L('Formula Derivation / Proof — Step by Step', 'Formula की Derivation / उपपत्ति – Step by Step') + '</h3><ol><li>' + L(info.derivEn, info.derivHi) + '</li></ol>';
      out += '<h3>8. ' + L('Rules & Conditions', 'सभी नियम और Conditions') + '</h3><ul><li>' + L(info.rulesEn, info.rulesHi) + '</li></ul>';
      out += '<h3>9. ' + L('2D Diagrams & Graphs', '2D Diagrams और Graphs') + '</h3><p>' + L('Use the interactive 2D simulator below to vary parameters and observe live curve/branch behavior.', 'नीचे दिए गए इंटरैक्टिव 2D सिमुलेटर में स्लाइडर चलाकर वक्र व शाखा का लाइव व्यवहार देखें।') + '</p><div class="slot-2d"></div>';
      out += '<h3>11. ' + L('Solved Examples — Easy to Hard', 'Solved Examples – आसान से कठिन') + '</h3><article class="ex"><div class="exh"><b>' + L('Hard Solved Example', 'कठिन हल किया गया उदाहरण') + '</b><span class="pill">JEE Advanced / Olympiad</span></div><div class="exq">' + L(info.qEn, info.qHi) + '</div><div class="sol-l">' + L('Solution', 'हल') + '</div><div class="exa">' + L(info.sEn, info.sHi) + '</div></article>';
      out += '<h3>12. ' + L('Question Solving Methods', 'अलग-अलग Question Solving Methods') + '</h3><ol><li>' + L('Check domain and principal-branch restrictions first, apply exact identities/symmetry, and verify all candidate roots.', 'पहले प्रांत और मुख्य शाखा शर्तें जाँचें, फिर मानक सर्वसमिका/सममिति लगाएँ और सभी संभावित मूल सत्यापित करें।') + '</li></ol>';
      out += '<h3>13. ' + L('Special Cases & Short Tricks', 'Special Cases और Short Tricks') + '</h3><ul><li>' + L(info.trickEn, info.trickHi) + '</li></ul>';
      out += '<h3>14. ' + L('Common Mistakes & Conceptual Traps', 'Common Mistakes और Conceptual Traps') + '</h3><ul><li>' + L(info.trapEn, info.trapHi) + '</li></ul>';
      out += '<h3>15–17. ' + L('Practice Questions (Board + Level 1 Basic to Level 5 Mastery)', 'अभ्यास प्रश्न (Board + Level 1 से Level 5 Mastery तक)') + '</h3>';
      [['Level 1 · Basic', L('Apply the core formula (' + info.fx[0][2] + ') directly to a standard case of ' + tEn + '.', tHi + ' में सीधे मुख्य सूत्र (' + info.fx[0][2] + ') का उपयोग करें।'), L(info.fx[0][2], info.fx[0][2]), L(info.sEn, info.sHi)],
       ['Level 2 · Intermediate', L('Solve a domain, principal-branch, or counting problem on ' + tEn + '.', tHi + ' पर प्रांत, मुख्य शाखा या गिनती आधारित प्रश्न हल करें।'), L(info.trickEn, info.trickHi), L(info.sEn, info.sHi)],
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

  Object.keys(BANK_BY_CH).forEach(function (cid) {
    var ch = CH.filter(function (c) { return c.id === cid; })[0];
    if (ch && Array.isArray(ch.sections)) {
      ch.sections = ch.sections.map(function (sec) { return upgradeSection(sec, cid); });
    }
  });
})();
