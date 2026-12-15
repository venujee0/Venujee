// Part 15 Math Complete Upgrade: Class 11 Mathematics — Chapter 15: Olympiad Number Theory (IOQM / INMO / IMO)
(function () {
  'use strict';
  var CH = window.VENU_CHAPTERS_DATA || [];
  var DG = window.VENU_DG || {};
  DG['math_nt_euclid_i2d'] = '<div class="i2d" data-i2d="num_euclid_2d"></div>';
  DG['math_nt_lte_i2d'] = '<div class="i2d" data-i2d="num_lte_crt_2d"></div>';

  function cleanTitle(str) {
    return String(str || '').replace(/^\d+(?:\.\d+)*\.?\s*/, '').replace(/\s*—\s*अवधारणा$/, '').trim();
  }

  var BANK = [
    {
      re: /Divisibility|Euclidean Algorithm|Linear Diophantine/i,
      dgOverride: 'math_nt_euclid_i2d',
      defEn: '<b>Divisibility &amp; Bézout’s Identity:</b> a | b iff b = ak (k ∈ ℤ). For a, b ∈ ℤ not both zero, gcd(a, b) = d is the smallest positive integer expressible as ax + by = d. <b>Linear Diophantine Equation:</b> ax + by = c has integer solutions iff gcd(a, b) | c.',
      defHi: '<b>विभाज्यता एवं बेज़ू सर्वसमिका:</b> a | b ⇔ b = ak (k ∈ ℤ)। दो पूर्णांकों a, b के लिए d = gcd(a, b) वह न्यूनतम धनात्मक पूर्णांक है जिसे ax + by = d रूप में लिखा जा सके। <b>रैखिक डायोफैंटाइन समीकरण:</b> ax + by = c का पूर्णांक हल तभी होगा जब gcd(a, b) | c हो।',
      physEn: 'The Euclidean algorithm repeatedly strips multiples of the smaller number from the larger without changing their common divisors, because gcd(a, b) = gcd(b, a mod b). Geometrically, ax + by = c represents lattice points on a line, which exist only when the step-size d divides c; Chicken McNugget Theorem gives the largest unrepresentable sum ab − a − b for coprime positive a, b!',
      physHi: 'यूक्लिड एल्गोरिदम बड़े पूर्णांक में से छोटे के गुणज घटाकर gcd(a, b) = gcd(b, a mod b) से उभयनिष्ठ भाजक को सुरक्षित रखता है। ज्यामितीय रूप से ax + by = c रेखा पर जालक बिंदु (lattice points) तभी मिलते हैं जब d | c हो; सह-अभाज्य धनात्मक a, b के लिए सबसे बड़ी अप्राप्य संख्या ab − a − b होती है!',
      fx: [
        ['Bézout &amp; General Solution', 'बेज़ू एवं व्यापक हल', 'd = gcd(a,b) = ax₀ + by₀ ; x = x₀ + (b/d)t, y = y₀ − (a/d)t ; ab = gcd(a,b)·lcm(a,b)'],
        ['Frobenius Coin (2 coins)', 'फ्रोबेनियस सिक्का प्रमेय', 'gcd(a,b)=1 ⇒ Largest impossible (ax+by, x,y≥0) = ab − a − b ; Count = (a−1)(b−1)/2']
      ],
      derivEn: 'Let S = {ax + by &gt; 0 : x, y ∈ ℤ}. By Well-Ordering Principle, S has a minimum element d = ax₀ + by₀. Dividing a = qd + r (0 ≤ r &lt; d) gives r = a(1 − qx₀) + b(−qy₀) ∈ S if r &gt; 0, contradicting minimality of d. Thus r = 0 ⇒ d | a and similarly d | b. Any common divisor c | a, b divides ax₀ + by₀ = d, so d = gcd(a, b).',
      derivHi: 'मान लें S = {ax + by &gt; 0} का न्यूनतम अवयव d = ax₀ + by₀ है। a = qd + r (0 ≤ r &lt; d) लिखने पर r = a(1 − qx₀) + b(−qy₀); यदि r &gt; 0 तो यह d की न्यूनतमता का विरोध करेगा। अतः r = 0 ⇒ d | a, d | b, और हर उभयनिष्ठ भाजक d को विभाजित करता है।',
      rulesEn: 'Never divide a congruence or Diophantine equation blindly without checking gcd! For ax + by = c, first divide all coefficients by d = gcd(a, b) to reduce to coprime a\', b\'; then find one particular solution (x₀, y₀) via back-substitution in Euclidean steps.',
      rulesHi: 'समीकरण ax + by = c में पहले d = gcd(a, b) से भाग देकर गुणांकों को सह-अभाज्य बनाएँ, फिर यूक्लिड के उलटे प्रतिस्थापन से एक विशिष्ट हल (x₀, y₀) निकालें।',
      trickEn: '<b>Euclidean Cancellation Trick:</b> gcd(ma + nb, a) = gcd(nb, a). Also for Fibonacci numbers, gcd(F_m, F_n) = F_{gcd(m, n)}, and gcd(a^m − 1, a^n − 1) = a^{gcd(m, n)} − 1!',
      trickHi: '<b>यूक्लिड सरलीकरण ट्रिक:</b> gcd(ma + nb, a) = gcd(nb, a)। फिबोनाची संख्याओं के लिए gcd(F_m, F_n) = F_{gcd(m,n)} तथा gcd(a^m − 1, a^n − 1) = a^{gcd(m,n)} − 1!',
      trapEn: 'Assuming ax + by = c has non-negative integer solutions whenever gcd(a, b) | c—non-negativity imposes an extra bound on parameter t (requiring c &gt; ab − a − b to guarantee existence)!',
      trapHi: 'यह मान लेना कि gcd(a, b) | c होने पर अऋणात्मक पूर्णांक हल (x, y ≥ 0) हमेशा मिलेंगे—अऋणात्मकता के लिए c का ab − a − b से बड़ा होना आवश्यक शर्त है!',
      qEn: '[INMO / IMO Shortlist] Find the greatest common divisor of 2^{2025} − 1 and 2^{1935} − 1, and determine the number of positive divisors of this gcd if 45 = 3² × 5.',
      qHi: '[INMO / IMO Shortlist] 2^{2025} − 1 और 2^{1935} − 1 का महत्तम समापवर्तक (gcd) ज्ञात करें, तथा इस gcd के धनात्मक भाजकों की संख्या पर टिप्पणी करें।',
      sEn: 'Using gcd(a^m − 1, a^n − 1) = a^{gcd(m, n)} − 1: first compute gcd(2025, 1935). 2025 = 1×1935 + 90; 1935 = 21×90 + 45; 90 = 2×45 + 0 ⇒ gcd(2025, 1935) = 45. Hence gcd(2^{2025} − 1, 2^{1935} − 1) = 2^{45} − 1. Factoring: 2^{45} − 1 = (2^{15} − 1)(2^{30} + 2^{15} + 1), and 2^{45} − 1 = 31 × 151 × 331 × 631 × 23311 × 7 × 73 (with 35184372088831 = 2^{45} − 1).',
      sHi: 'सर्वसमिका gcd(a^m − 1, a^n − 1) = a^{gcd(m, n)} − 1 से: पहले gcd(2025, 1935) = 45 (यूक्लिड एल्गोरिदम द्वारा)। अतः अभीष्ट gcd = 2^{45} − 1।',
      l1En: 'Find gcd(252, 198) using the Euclidean algorithm and express it as 252x + 198y.',
      l1Hi: 'यूक्लिड एल्गोरिदम से gcd(252, 198) ज्ञात करें और इसे 252x + 198y के रूप में लिखें।',
      l1sEn: '252 = 1×198 + 54; 198 = 3×54 + 36; 54 = 1×36 + 18; 36 = 2×18 ⇒ gcd = 18. Back-substituting: 18 = 54 − 36 = 54 − (198 − 3×54) = 4×54 − 198 = 4(252 − 198) − 198 = 4(252) − 5(198).',
      l1sHi: 'gcd = 18 तथा उलटे प्रतिस्थापन से 18 = 4(252) − 5(198)।',
      l2En: 'Find the number of non-negative integer solutions (x, y) to 7x + 11y = 175.',
      l2Hi: '7x + 11y = 175 के अऋणात्मक पूर्णांक हलों (x, y) की संख्या ज्ञात करें।',
      l2sEn: 'Notice 7(25) + 11(0) = 175 ⇒ x = 25 − 11t, y = 7t. For x, y ≥ 0: 0 ≤ t ≤ 25/11 ⇒ t ∈ {0, 1, 2}, giving 3 solutions: (25,0), (14,7), (3,14).',
      l2sHi: 'x = 25 − 11t, y = 7t ≥ 0 से t ∈ {0, 1, 2}, कुल 3 हल: (25,0), (14,7), (3,14)।',
      l3En: '[IOQM] What is the largest positive integer that CANNOT be written in the form 11a + 13b where a, b are non-negative integers?',
      l3Hi: '[IOQM] वह सबसे बड़ा धनात्मक पूर्णांक क्या है जिसे 11a + 13b (जहाँ a, b ≥ 0 पूर्णांक हैं) के रूप में नहीं लिखा जा सकता?',
      l3sEn: 'Since gcd(11, 13) = 1, by Frobenius Coin Theorem the largest impossible integer is 11×13 − 11 − 13 = 143 − 24 = 119.',
      l3sHi: 'gcd(11, 13) = 1 होने से सबसे बड़ी अप्राप्य संख्या = 11×13 − 11 − 13 = 119।',
      l5En: '[IMO / Putnam Style] Prove that for every integer n ≥ 1, the fraction (21n + 4) / (14n + 3) is irreducible.',
      l5Hi: '[IMO 1959] सिद्ध करें कि प्रत्येक पूर्णांक n ≥ 1 के लिए भिन्न (21n + 4) / (14n + 3) सदैव असंक्षिप्त (irreducible) होती है।',
      l5sEn: 'Compute 3(14n + 3) − 2(21n + 4) = 42n + 9 − 42n − 8 = 1! Since a linear combination of (21n + 4) and (14n + 3) equals 1, any common divisor divides 1, so gcd(21n + 4, 14n + 3) = 1.'
      ,l5sHi: '3(14n + 3) − 2(21n + 4) = 1। चूँकि दोनों संख्याओं का एक रैखिक संयोजन 1 है, अतः उनका gcd सदैव 1 होगा।'
    },
    {
      re: /Modular Arithmetic|Fermat|Euler/i,
      dgOverride: 'math_nt_euclid_i2d',
      defEn: '<b>Congruence &amp; Totient Theorems:</b> a ≡ b (mod m) means m | (a − b). <b>Fermat’s Little Theorem (FLT):</b> For prime p and p ∤ a, a^{p−1} ≡ 1 (mod p). <b>Euler’s Theorem:</b> If gcd(a, n) = 1, then a^{φ(n)} ≡ 1 (mod n), where φ(n) = n ∏_{p|n}(1 − 1/p).',
      defHi: '<b>सर्वांगसमता एवं टोटिएंट प्रमेय:</b> a ≡ b (mod m) का अर्थ है m | (a − b)। <b>फर्मा का लघु प्रमेय (FLT):</b> अभाज्य p व p ∤ a के लिए a^{p−1} ≡ 1 (mod p)। <b>यूलर प्रमेय:</b> gcd(a, n) = 1 होने पर a^{φ(n)} ≡ 1 (mod n), जहाँ φ(n) = n ∏_{p|n}(1 − 1/p)।',
      physEn: 'Modular arithmetic wraps the infinite integer line onto a finite clock of size m! Multiplication by a coprime a merely permutes the φ(n) coprime residues around the clock, so repeating it φ(n) times (or a divisor of φ(n), called the multiplicative order ord_n(a)) brings 1 back to 1.',
      physHi: 'मॉड्यूलर अंकगणित अनंत संख्या रेखा को m आकार की वृत्ताकार घड़ी पर लपेट देता है! सह-अभाज्य a से गुणा करने पर φ(n) सह-अभाज्य शेषफल आपस में क्रमचयित होते हैं, जिससे ord_n(a) | φ(n) चरणों में मान पुनः 1 पर लौट आता है।',
      fx: [
        ['FLT, Euler &amp; Wilson', 'फर्मा, यूलर व विल्सन', 'a^{p−1} ≡ 1 (mod p) ; a^{φ(n)} ≡ 1 (mod n) ; (p−1)! ≡ −1 (mod p)'],
        ['Euler Totient &amp; Order', 'यूलर टोटिएंट व कोटि', 'φ(p^k) = p^{k−1}(p−1) ; a^k ≡ 1 (mod n) ⇔ ord_n(a) | k']
      ],
      derivEn: 'Let R = {r₁, r₂, ..., r_{φ(n)}} be a reduced residue system mod n. Since gcd(a, n) = 1, the set aR = {ar₁, ..., ar_{φ(n)}} is also a reduced residue system mod n (all distinct mod n and coprime to n). Multiplying all elements: a^{φ(n)} ∏ r_i ≡ ∏ r_i (mod n). Cancelling ∏ r_i (coprime to n) yields a^{φ(n)} ≡ 1 (mod n).',
      derivHi: 'मान लें R = {r₁, ..., r_{φ(n)}} mod n के सभी सह-अभाज्य शेषफल हैं। gcd(a, n) = 1 से समुच्चय aR भी उन्हीं शेषफलों का क्रमचय होगा। दोनों समुच्चयों के गुणनफल बराबर करने पर a^{φ(n)} ∏ r_i ≡ ∏ r_i (mod n) ⇒ a^{φ(n)} ≡ 1 (mod n)।',
      rulesEn: 'You can cancel c from ca ≡ cb (mod m) ONLY as a ≡ b (mod m / gcd(c, m))! Also, when reducing an exponent a^E (mod n) with gcd(a, n) = 1, reduce E modulo φ(n) (NOT modulo n!).',
      rulesHi: 'ca ≡ cb (mod m) से c काटने पर नया मापांक m / gcd(c, m) होता है! साथ ही a^E (mod n) में घात E को φ(n) से mod करें, n से नहीं!',
      trickEn: '<b>Quadratic Residue &amp; Order Trap-Buster:</b> For prime p ≡ 3 (mod 4), if p | (a² + b²), then BOTH p | a and p | b! Also, every prime divisor p of a^{2^k} + 1 satisfies p ≡ 1 (mod 2^{k+1}) (or p = 2).',
      trickHi: '<b>द्विघात शेषफल ट्रिक:</b> यदि अभाज्य p ≡ 3 (mod 4) और p | (a² + b²), तो अनिवार्यतः p | a व p | b! साथ ही a^{2^k} + 1 के हर विषम अभाज्य गुणनखंड p के लिए p ≡ 1 (mod 2^{k+1})!',
      trapEn: 'Applying Euler’s theorem a^{φ(n)} ≡ 1 (mod n) when gcd(a, n) ≠ 1! Always split n into coprime prime-power factors first when gcd(a, n) &gt; 1.',
      trapHi: 'gcd(a, n) ≠ 1 होने पर भी यूलर प्रमेय a^{φ(n)} ≡ 1 (mod n) लगा देना! यदि उभयनिष्ठ गुणनखंड हो तो पहले n को सह-अभाज्य भागों में तोड़कर CRT लगाएँ।',
      qEn: '[INMO / USAMO Style] Find the last three digits of 7^{2026} (i.e., 7^{2026} mod 1000).',
      qHi: '[INMO / USAMO] 7^{2026} के अंतिम तीन अंक (अर्थात् 7^{2026} mod 1000) ज्ञात करें।',
      sEn: 'Note gcd(7, 1000) = 1 and φ(1000) = 1000(1 − 1/2)(1 − 1/5) = 400. Better yet, 7⁴ = 2401 ≡ 401 (mod 1000), and by Binomial Theorem (400 + 1)⁵ = 1 + 5(400) + ... ≡ 1 (mod 1000) ⇒ 7^{20} ≡ 1 (mod 1000)! Since 2026 = 20 × 101 + 6, 7^{2026} ≡ 7⁶ (mod 1000). Now 7⁴ = 2401 ≡ 401 and 7² = 49, so 7⁶ ≡ 401 × 49 = 19649 ≡ 649 (mod 1000). Last three digits: 649.',
      sHi: 'φ(1000) = 400, और 7⁴ = 2401 ≡ 401 (mod 1000) ⇒ 7^{20} = (400 + 1)⁵ ≡ 1 (mod 1000)। चूँकि 2026 ≡ 6 (mod 20), अतः 7^{2026} ≡ 7⁶ ≡ 401 × 49 ≡ 649 (mod 1000)।',
      l1En: 'Find the remainder when 3^{100} is divided by 7.',
      l1Hi: '3^{100} को 7 से भाग देने पर शेषफल ज्ञात करें।',
      l1sEn: 'By FLT, 3⁶ ≡ 1 (mod 7). Since 100 = 6 × 16 + 4, 3^{100} ≡ 3⁴ = 81 ≡ 4 (mod 7).',
      l1sHi: 'FLT से 3⁶ ≡ 1 (mod 7) और 100 ≡ 4 (mod 6) ⇒ 3^{100} ≡ 3⁴ = 81 ≡ 4 (mod 7)।',
      l2En: 'Compute φ(360) and find the remainder of 7^{φ(360) + 2} mod 360.',
      l2Hi: 'φ(360) का मान निकालें और 7^{φ(360)+2} mod 360 ज्ञात करें।',
      l2sEn: '360 = 2³·3²·5 ⇒ φ(360) = 360(1/2)(2/3)(4/5) = 96. Since gcd(7, 360) = 1, 7^{96} ≡ 1 ⇒ 7^{98} ≡ 7² = 49 (mod 360).',
      l2sHi: 'φ(360) = 96; चूँकि gcd(7, 360) = 1, 7^{96} ≡ 1 ⇒ 7^{98} ≡ 49 (mod 360)।',
      l3En: '[JEE Adv / IOQM] Find the remainder when 29! is divided by 31.',
      l3Hi: '[JEE Adv / IOQM] 29! को 31 से भाग देने पर शेषफल ज्ञात करें।',
      l3sEn: 'By Wilson’s Theorem, 30! ≡ −1 (mod 31). Since 30 ≡ −1 (mod 31), we have 30 · 29! ≡ (−1) · 29! ≡ −1 (mod 31) ⇒ 29! ≡ 1 (mod 31).',
      l3sHi: 'विल्सन प्रमेय से 30! ≡ −1 (mod 31) तथा 30 ≡ −1 ⇒ (−1)·29! ≡ −1 ⇒ 29! ≡ 1 (mod 31)।',
      l5En: '[INMO / IMO Shortlist] Find all primes p such that p | all primes p such that (2^p + 1) / p is an integer.',
      l5Hi: '[INMO] वे सभी अभाज्य संख्याएँ p ज्ञात करें जिनके लिए p | (2^p + 1) हो।',
      l5sEn: 'If p = 2, 2² + 1 = 5 (not divisible). For odd prime p, by FLT 2^p ≡ 2 (mod p), so 2^p + 1 ≡ 2 + 1 = 3 (mod p). Thus p | 3, giving p = 3 as the ONLY prime solution!'
      ,l5sHi: 'p = 2 पर 5 अभाज्य से विभाज्य नहीं। विषम अभाज्य p के लिए FLT से 2^p ≡ 2 (mod p) ⇒ 2^p + 1 ≡ 3 (mod p) ⇒ p | 3 ⇒ केवल p = 3!'
    },
    {
      re: /Lifting the Exponent|LTE|Chinese Remainder|CRT/i,
      dgOverride: 'math_nt_lte_i2d',
      defEn: '<b>p-adic Valuation v_p(n):</b> Highest power of prime p dividing n. <b>LTE Lemma (odd prime p):</b> If p | (x − y) and p ∤ x, y, then v_p(x^n − y^n) = v_p(x − y) + v_p(n). <b>CRT:</b> If m₁, ..., m_k are pairwise coprime, x ≡ a_i (mod m_i) has a unique solution modulo M = ∏ m_i.',
      defHi: '<b>p-ऐडिक कोटि v_p(n):</b> n को विभाजित करने वाली अभाज्य p की अधिकतम घात। <b>LTE प्रमेयिका (विषम अभाज्य p):</b> यदि p | (x − y) और p ∤ x, y, तो v_p(x^n − y^n) = v_p(x − y) + v_p(n)। <b>चीनी शेषफल प्रमेय (CRT):</b> यदि m₁, ..., m_k युग्मवार सह-अभाज्य हैं, तो x ≡ a_i (mod m_i) का अद्वितीय हल mod M = ∏ m_i होता है।',
      physEn: 'LTE acts like a logarithmic magnifying glass for prime powers: instead of expanding huge binomials like (1 + kp)^n, it reads off the exact exponent of p in one line! Meanwhile, CRT proves that a remainder mod (m₁ m₂) is uniquely encoded by its coordinate pair (r₁ mod m₁, r₂ mod m₂).',
      physHi: 'LTE अभाज्य घातों के लिए लघुगणकीय आवर्धक का काम करता है—बिना (1 + kp)^n खोले सीधे p की सटीक घात बता देता है! वहीं CRT सिद्ध करता है कि mod (m₁m₂) का प्रत्येक शेषफल (r₁ mod m₁, r₂ mod m₂) युग्म से अद्वितीय रूप से जुड़ता है।',
      fx: [
        ['LTE (p odd &amp; p = 2)', 'LTE सूत्र (विषम p व p = 2)', 'p odd, p|(x−y): v_p(x^n−y^n) = v_p(x−y)+v_p(n) ; p=2, 4|(x−y): v_2(x^n−y^n) = v_2(x−y)+v_2(n)'],
        ['LTE (p = 2, even n) &amp; CRT', 'p = 2 (सम n) व CRT', 'p=2, 2|(x−y), 2|n: v_2(x^n−y^n) = v_2(x−y)+v_2(x+y)+v_2(n)−1 ; x ≡ Σ a_i M_i M_i^{-1} (mod M)']
      ],
      derivEn: 'Write x = y + kp where p ∤ y. By Binomial Theorem, x^p − y^p = Σ_{j=1}^p C(p, j) y^{p−j} (kp)^j = p · (y^{p−1} kp) + C(p, 2) y^{p−2} k² p² + ... For odd p ≥ 3, p | C(p, 2), so every term after the first is divisible by p^{v_p(x−y)+2}. Hence v_p(x^p − y^p) = v_p(x − y) + 1. Inducting on v_p(n) gives v_p(x^n − y^n) = v_p(x − y) + v_p(n).',
      derivHi: 'x = y + kp (p ∤ y) रखकर द्विपद प्रमेय से x^p − y^p का प्रसार करने पर पहला पद p·y^{p−1}(x−y) है तथा विषम p ≥ 3 के लिए C(p, 2) भी p से विभाज्य होता है, जिससे बाद के सभी पद p^{v_p(x−y)+2} से कटते हैं। अतः v_p(x^p − y^p) = v_p(x − y) + 1; गणितीय आगमन से LTE सिद्ध होता है।',
      rulesEn: 'For x^n + y^n with odd prime p: LTE applies ONLY when n is ODD and p | (x + y) (set y → −y): v_p(x^n + y^n) = v_p(x + y) + v_p(n). For even n, x^n + y^n has NO LTE formula (and p | (x + y) doesn\'t even imply p | (x^n + y^n))!',
      rulesHi: 'x^n + y^n के लिए LTE केवल तब लागू होता है जब n विषम हो और p | (x + y): v_p(x^n + y^n) = v_p(x + y) + v_p(n)! सम n के लिए LTE लागू नहीं होता।',
      trickEn: '<b>p = 2 Shortcut:</b> When x, y are odd and n is even, instead of memorizing the extra −1 formula, just factor x^n − y^n = (x^{n/2} − y^{n/2})(x^{n/2} + y^{n/2}) or check v_2(x² − y²) = v_2(x−y) + v_2(x+y)!',
      trickHi: '<b>p = 2 शॉर्टकट:</b> जब x, y विषम व n सम हो, तो x^n − y^n = (x^{n/2}−y^{n/2})(x^{n/2}+y^{n/2}) या v_2(x² − y²) = v_2(x−y) + v_2(x+y) से सीधे हल करें!',
      trapEn: 'Using odd-prime LTE directly for p = 2 when x − y ≡ 2 (mod 4) (e.g., 3² − 1² = 8 has v_2 = 3, NOT v_2(3−1)+v_2(2) = 1+1 = 2)!',
      trapHi: 'p = 2 और x − y ≡ 2 (mod 4) होने पर सीधे v_2(x−y)+v_2(n) लगा देना (जैसे 3² − 1² = 8 में v_2 = 3 होता है, 1 + 1 = 2 नहीं)!',
      qEn: '[INMO / IMO Shortlist] Find the largest integer k such that 3^k divides 7^{2025} − 1, and find the smallest positive integer x satisfying x ≡ 2 (mod 3), x ≡ 3 (mod 5), x ≡ 4 (mod 7).',
      qHi: '[INMO / IMO Shortlist] वह अधिकतम पूर्णांक k ज्ञात करें जिसके लिए 3^k | (7^{2025} − 1), तथा x ≡ 2 (mod 3), x ≡ 3 (mod 5), x ≡ 4 (mod 7) को संतुष्ट करने वाला न्यूनतम धनात्मक x ज्ञात करें।',
      sEn: 'Part 1 (LTE): Note 3 | (7 − 1) = 6 and 3 ∤ 7, 1. So by LTE for odd p = 3: v_3(7^{2025} − 1^{2025}) = v_3(7 − 1) + v_3(2025) = v_3(6) + v_3(3⁴ × 25) = 1 + 4 = 5! Hence k = 5. Part 2 (CRT): Rewrite congruences as x ≡ −1 (mod 3), x ≡ −2 (mod 5), x ≡ −3 (mod 7)? Better: M = 105; M₁=35 (35⁻¹ ≡ 2 mod 3), M₂=21 (21⁻¹ ≡ 1 mod 5), M₃=15 (15⁻¹ ≡ 1 mod 7) ⇒ x ≡ 2(35)(2) + 3(21)(1) + 4(15)(1) = 140 + 63 + 60 = 263 ≡ 53 (mod 105). Check: 53 = 3·17+2 = 5·10+3 = 7·7+4!',
      sHi: 'भाग 1 (LTE): 3 | (7 − 1) तथा 3 ∤ 7 ⇒ v_3(7^{2025} − 1) = v_3(6) + v_3(2025) = 1 + 4 = 5 ⇒ k = 5। भाग 2 (CRT): x ≡ 2·35·2 + 3·21·1 + 4·15·1 = 263 ≡ 53 (mod 105)।',
      l1En: 'Using LTE, compute v_5(11^{50} − 1).',
      l1Hi: 'LTE का उपयोग करके v_5(11^{50} − 1) ज्ञात करें।',
      l1sEn: '5 | (11 − 1) = 10 and 5 ∤ 11. Thus v_5(11^{50} − 1) = v_5(10) + v_5(50) = 1 + 2 = 3.',
      l1sHi: 'v_5(11^{50} − 1) = v_5(10) + v_5(50) = 1 + 2 = 3।',
      l2En: 'Solve the system x ≡ 3 (mod 4) and x ≡ 2 (mod 9).',
      l2Hi: 'समीकरण निकाय x ≡ 3 (mod 4) तथा x ≡ 2 (mod 9) को हल करें।',
      l2sEn: 'Let x = 9k + 2 ≡ k + 2 ≡ 3 (mod 4) ⇒ k ≡ 1 (mod 4) ⇒ x = 11 (mod 36).',
      l2sHi: 'x = 9k + 2 ≡ k + 2 ≡ 3 (mod 4) ⇒ k = 1 ⇒ x ≡ 11 (mod 36)।',
      l3En: '[IOQM] Find the highest power of 2 dividing 5^{128} − 3^{128}.',
      l3Hi: '[IOQM] 5^{128} − 3^{128} को विभाजित करने वाली 2 की अधिकतम घात ज्ञात करें।',
      l3sEn: 'Both 5, 3 are odd and n = 128 is even: v_2(5^{128} − 3^{128}) = v_2(5 − 3) + v_2(5 + 3) + v_2(128) − 1 = v_2(2) + v_2(8) + 7 − 1 = 1 + 3 + 7 − 1 = 10.',
      l3sHi: 'p = 2 व सम n = 128 के लिए v_2 = v_2(2) + v_2(8) + v_2(128) − 1 = 1 + 3 + 7 − 1 = 10।',
      l5En: '[IMO 1990 / INMO] Find all positive integers n ≥ 1 such that n² | (2^n + 1).',
      l5Hi: '[IMO 1990] वे सभी धनात्मक पूर्णांक n ≥ 1 ज्ञात करें जिनके लिए n² | (2^n + 1) हो।',
      l5sEn: 'Clearly n is odd. For n = 1, 1 | 3 works. If n &gt; 1, let p be the smallest prime dividing n. Since p | 2^{2n} − 1 and p | 2^{p−1} − 1, p | 2^{gcd(2n, p−1)} − 1. By minimality of p, gcd(n, p−1) = 1 ⇒ gcd(2n, p−1) = 2 ⇒ p | (2² − 1) = 3 ⇒ p = 3. Write n = 3^k m (3 ∤ m). By LTE: 2k ≤ v_3(n²) ≤ v_3(2^n + 1) = v_3(2+1) + v_3(n) = 1 + k ⇒ k ≤ 1 ⇒ k = 1. If m &gt; 1, take smallest prime q | m; since 2^{3m} ≡ −1 (mod q) and ord_q(2) | 6m while ord_q(2) | q−1, we get ord_q(2) | 6 ⇒ q = 7 (impossible since 2³ ≡ 1, not −1 mod 7). Thus m = 1, giving ONLY n = 1 and n = 3!'
      ,l5sHi: 'n विषम होगा; न्यूनतम अभाज्य गुणनखंड p = 3 निकलता है। n = 3^k m में LTE से 2k ≤ 1 + k ⇒ k = 1, और आगे सिद्ध होता है कि m = 1। अतः केवल n = 1 तथा n = 3!'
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
      out += '<h3>1. ' + L('Introduction', 'Topic का परिचय (Introduction)') + '</h3><p>' + L('This topic covers <b>' + tEn + '</b> from first principles up to IOQM, INMO, and IMO Olympiad problem-solving.', 'इस टॉपिक में <b>' + tHi + '</b> की पूरी अवधारणा—बुनियादी सिद्धांतों से लेकर IOQM, INMO व IMO ओलंपियाड स्तर के प्रश्नों तक—शामिल है।') + '</p>';
      out += '<h3>2. ' + L('Basic Concept — From Scratch', 'Basic Concept – बिल्कुल शुरुआत से') + '</h3>' + orig;
      out += '<div class="def-box"><b>📘 3. ' + L('Definition &amp; Key Terms', 'Definition और महत्वपूर्ण Terms') + ':</b> ' + L(info.defEn, info.defHi) + '</div>';
      out += '<h3>4. ' + L('Conceptual Meaning — What Really Happens', 'Conceptual Meaning – असल में क्या हो रहा है') + '</h3><p>' + L(info.physEn, info.physHi) + '</p>';
      out += '<h3>5. ' + L('Types / Classification', 'सभी प्रकार (Types / Classification)') + '</h3><ul><li>' + L('Core theorem variants, modular/divisibility cases, and Olympiad reductions in ' + title + '.', title + ' के मुख्य प्रमेय प्रकार, मॉड्यूलर स्थितियाँ व ओलंपियाड रूपांतरण।') + '</li></ul>';
      out += '<h3>6. ' + L('All Necessary Formulas', 'सभी जरूरी Formulas') + '</h3><div class="fbox">' + info.fx.map(function (f) { return '<div class="frow"><div class="fl">' + L(f[0], f[1]) + '</div><div class="fx">' + f[2] + '</div></div>'; }).join('') + '</div>';
      out += '<h3>7. ' + L('Theorem Proof — Step by Step', 'प्रमेय की व्युत्पत्ति (Proof – Step by Step)') + '</h3><ol><li>' + L(info.derivEn, info.derivHi) + '</li></ol>';
      out += '<h3>8. ' + L('Rules &amp; Conditions', 'सभी नियम और Conditions') + '</h3><ul><li>' + L(info.rulesEn, info.rulesHi) + '</li></ul>';
      out += '<h3>9. ' + L('2D Diagrams &amp; Interactive Visualizers', '2D Diagrams और Interactive Visualizers') + '</h3><p>' + L('Explore the interactive Number Theory visualizer below by adjusting parameters.', 'नीचे दिए गए इंटरैक्टिव संख्या सिद्धांत विज़ुअलाइज़र में मान बदलकर पैटर्न देखें।') + '</p><div class="slot-2d"></div>';
      out += '<h3>11. ' + L('Solved Examples — Easy to Hard', 'Solved Examples – आसान से कठिन') + '</h3><article class="ex"><div class="exh"><b>' + L('Hard Solved Example', 'कठिन हल किया गया उदाहरण') + '</b><span class="pill">IOQM / INMO / IMO</span></div><div class="exq">' + L(info.qEn, info.qHi) + '</div><div class="sol-l">' + L('Solution', 'हल') + '</div><div class="exa">' + L(info.sEn, info.sHi) + '</div></article>';
      out += '<h3>12. ' + L('Question Solving Methods', 'अलग-अलग Question Solving Methods') + '</h3><ol><li>' + L('Check gcd/coprimality conditions first, look for small prime moduli (mod 3, 4, 8, p), and apply Euclidean/FLT/LTE reductions cleanly.', 'पहले gcd व सह-अभाज्यता शर्तें जाँचें, उपयुक्त मापांक (mod 3, 4, 8, p) चुनें और यूक्लिड/FLT/LTE लगाएँ।') + '</li></ol>';
      out += '<h3>13. ' + L('Special Cases &amp; Short Tricks', 'Special Cases और Short Tricks') + '</h3><ul><li>' + L(info.trickEn, info.trickHi) + '</li></ul>';
      out += '<h3>14. ' + L('Common Mistakes &amp; Conceptual Traps', 'Common Mistakes और Conceptual Traps') + '</h3><ul><li>' + L(info.trapEn, info.trapHi) + '</li></ul>';
      out += '<h3>15–17. ' + L('Practice Questions (Board + Level 1 Basic to Level 5 Mastery)', 'अभ्यास प्रश्न (Board + Level 1 से Level 5 Mastery तक)') + '</h3>';

      var fx0 = (info.fx && info.fx[0] && info.fx[0][2]) || '';
      var levels = [
        ['Level 1 · Basic', L(info.l1En, info.l1Hi), L('Apply: ' + fx0, 'सूत्र लगाएँ: ' + fx0), L(info.l1sEn, info.l1sHi)],
        ['Level 2 · Intermediate', L(info.l2En, info.l2Hi), L(info.trickEn, info.trickHi), L(info.l2sEn, info.l2sHi)],
        ['Level 3 · IOQM / JEE Main', L(info.l3En, info.l3Hi), L(info.rulesEn, info.rulesHi), L(info.l3sEn, info.l3sHi)],
        ['Level 4 · JEE Advanced / INMO', L(info.qEn, info.qHi), L(info.trickEn, info.trickHi), L(info.sEn, info.sHi)],
        ['Level 5 · IMO Mastery', L(info.l5En, info.l5Hi), L(info.derivEn, info.derivHi), L(info.l5sEn, info.l5sHi)],
        ['Board / Proof Level', L('State and prove the core theorem of ' + tEn + ': ' + fx0, tHi + ' के मुख्य प्रमेय का कथन लिखें और चरणबद्ध सिद्ध करें: ' + fx0), L(info.defEn, info.defHi), L(info.derivEn, info.derivHi)]
      ];
      levels.forEach(function (lv, qi) {
        out += '<article class="practice-question" data-level="' + lv[0] + '"><h4>' + L('Question ', 'प्रश्न ') + (qi + 1) + ' · ' + lv[0] + '</h4><p>' + lv[1] + '</p>' +
          '<details><summary>' + L('Reveal hint', 'संकेत देखें') + '</summary><p>' + lv[2] + '</p></details>' +
          '<details><summary>' + L('Reveal step-by-step solution', 'उत्तर व विधि देखें') + '</summary><p>' + lv[3] + '</p></details></article>';
      });
      out += '<h3>18. ' + L('Topic Summary &amp; Revision Notes', 'Topic का Summary और Revision Notes') + '</h3><div class="good notes-only"><ul><li>' + L(info.defEn, info.defHi) + '</li><li><b>' + L('Key Formula:', 'मुख्य सूत्र:') + '</b> ' + info.fx[0][2] + '</li></ul></div></div>';
      return out;
    }

    return { h: sec.h, dg: info.dgOverride || sec.dg || null, d3: null, cap: sec.cap || { en: tEn, hi: tHi }, cap3: null, body: { en: buildBody(false), hi: buildBody(true) } };
  }

  var ch = CH.filter(function (c) { return c.id === 'maths-number-theory-olympiad'; })[0];
  if (ch && Array.isArray(ch.sections)) ch.sections = ch.sections.map(upgradeSection);
})();
