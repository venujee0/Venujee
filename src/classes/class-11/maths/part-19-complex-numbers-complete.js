// Part 19 Complete Upgrade: Class 11 Maths — Chapter 4: Complex Numbers and Quadratic Equations (All 37 Topics)
(function () {
  'use strict';
  var STEP3B_M11 = [{"re": "iota|imaginary|integral powers|algebra of complex|addition|subtraction|multiplication|division|equality", "defEn": "<b>Complex Numbers & Algebra:</b> $z = x + iy$ ($x, y \\in \\mathbb{R}$, $i^2 = -1$); powers of $i$ are cyclic with period 4 ($i^{4k}=1$, $i^n+i^{n+1}+i^{n+2}+i^{n+3}=0$). Equality $a+ib=c+id \\iff a=c, b=d$ (for real $a,b,c,d$).", "defHi": "<b>सम्मिश्र संख्याएँ एवं बीजगणित:</b> $z = x + iy$ ($x, y \\in \\mathbb{R}$, $i^2 = -1$); $i$ की घातें 4 के आवर्त में दोहराती हैं और 4 क्रमागत घातों का योग शून्य होता है।", "physEn": "Complex numbers form a field $\\mathbb{C}$ without ordering — inequalities like $z_1 > z_2$ are meaningless unless both are purely real.", "physHi": "सम्मिश्र संख्याओं में क्रम-संबंध ($z_1 > z_2$) परिभाषित नहीं होता जब तक दोनों शुद्ध वास्तविक न हों।", "rulesEn": "Never apply $\\sqrt{a}\\sqrt{b}=\\sqrt{ab}$ when BOTH $a\\lt 0$ and $b\\lt 0$ (e.g., $\\sqrt{-2}\\sqrt{-3} = -\\sqrt{6}$).", "rulesHi": "जब $a\\lt 0$ और $b\\lt 0$ दोनों ऋणात्मक हों, तो $\\sqrt{a}\\sqrt{b}=\\sqrt{ab}$ कभी न लगाएँ।", "trickEn": "Purely real $\\iff z = \\bar{z}$; purely imaginary $\\iff z + \\bar{z} = 0$ ($z\\neq 0$).", "trickHi": "शुद्ध वास्तविक $\\iff z = \\bar{z}$; शुद्ध काल्पनिक $\\iff z + \\bar{z} = 0$।"}, {"re": "conjugate|modulus|triangle inequality|multiplicative inverse", "defEn": "<b>Conjugate & Modulus:</b> $\\bar{z} = x - iy$, $|z| = \\sqrt{x^2+y^2}$, and $z\\bar{z} = |z|^2$. Multiplicative inverse is $z^{-1} = \\frac{\\bar{z}}{|z|^2}$ ($z\\neq 0$).", "defHi": "<b>संयुग्मी एवं मापांक:</b> $\\bar{z} = x - iy$, $|z| = \\sqrt{x^2+y^2}$, तथा $z\\bar{z} = |z|^2$; गुणात्मक प्रतिलोम $z^{-1} = \\bar{z}/|z|^2$ होता है।", "physEn": "Triangle inequalities: $||z_1|-|z_2|| \\le |z_1 \\pm z_2| \\le |z_1|+|z_2|$, with equality when $z_1, z_2$ are collinear with the origin in the same/opposite ray.", "physHi": "त्रिभुज असमिका $||z_1|-|z_2|| \\le |z_1\\pm z_2| \\le |z_1|+|z_2|$ में समता तब होती है जब दोनों सदिश मूलबिंदु से संरेख हों।", "rulesEn": "$|z_1+z_2|^2 + |z_1-z_2|^2 = 2(|z_1|^2+|z_2|^2)$ (parallelogram law).", "rulesHi": "समांतर चतुर्भुज नियम: $|z_1+z_2|^2 + |z_1-z_2|^2 = 2(|z_1|^2+|z_2|^2)$।", "trickEn": "Unimodular trick: if $|z|=1$, substitute $\\bar{z} = 1/z$ to simplify locus/algebraic equations rapidly.", "trickHi": "यदि $|z|=1$ हो तो $\\bar{z}=1/z$ रखने से पथ व बीजीय समीकरण तुरंत सरल होते हैं।"}, {"re": "argand|polar|argument|amplitude|euler|de moivre|cube roots|unity|rotation|locus|quadratic", "defEn": "<b>Argand Plane, Polar/Euler Form & Roots of Unity:</b> $z = r(\\cos\\theta + i\\sin\\theta) = r e^{i\\theta}$ with principal argument $\\theta \\in (-\\pi, \\pi]$. Cube roots of unity $1, \\omega, \\omega^2$ satisfy $1+\\omega+\\omega^2=0$ and $\\omega^3=1$.", "defHi": "<b>आर्गंड तल, ध्रुवीय/ऑयलर रूप एवं इकाई के घनमूल:</b> $z = r e^{i\\theta}$ जहाँ मुख्य कोणांक $\\theta \\in (-\\pi, \\pi]$; $1+\\omega+\\omega^2=0, \\omega^3=1$।", "physEn": "Multiplying by $e^{i\\alpha}$ rotates a vector counter-clockwise by angle $\\alpha$ (Coni’s theorem); $|z-z_1|=|z-z_2|$ is the perpendicular bisector, and $|z-z_0|=R$ is a circle.", "physHi": "$e^{i\\alpha}$ से गुणा करने पर सदिश $\\alpha$ कोण से वामावर्त घूमता है (कोनी प्रमेय); $|z-z_0|=R$ वृत्त और $|z-z_1|=|z-z_2|$ लंब समद्विभाजक दर्शाता है।", "rulesEn": "Always check the quadrant of $(x,y)$ before computing $\\arg(z)$ — never use $\\tan^{-1}(y/x)$ blindly.", "rulesHi": "$\\arg(z)$ निकालते समय पहले $(x,y)$ का चतुर्थांश जाँचें।", "trickEn": "$n$-th roots of unity form a regular $n$-gon on $|z|=1$ with sum $=0$ and product $=(-1)^{n-1}$.", "trickHi": "इकाई के $n$-वें मूल $|z|=1$ पर सम बहुभुज बनाते हैं जिनका योग $0$ होता है।"}];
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
  DG['math_argand_i2d'] = '<div class="i2d" data-i2d="argand_rot_2d"></div>';

  function cleanTitle(str) {
    return String(str || '').replace(/^\d+(?:\.\d+)*\.?\s*/, '').replace(/\s*—\s*अवधारणा$/, '').trim();
  }

  var BANK = [
    {
      re: /Imaginary unit i|Integral powers of i|Square roots of negative/i,
      dgOverride: 'math_argand_i2d',
      defEn: '<b>Imaginary Unit (i):</b> i = √(−1) so i² = −1. <b>Cyclic Powers:</b> i⁴ⁿ = 1, i⁴ⁿ⁺¹ = i, i⁴ⁿ⁺² = −1, i⁴ⁿ⁺³ = −i. Sum of any 4 consecutive powers of i is 0.',
      defHi: '<b>काल्पनिक इकाई (i):</b> i = √(−1), i² = −1। <b>चक्रीय घातें:</b> i⁴ⁿ = 1, i⁴ⁿ⁺¹ = i, i⁴ⁿ⁺² = −1, i⁴ⁿ⁺³ = −i। चार क्रमागत घातों का योग शून्य होता है।',
      physEn: 'Multiplying by i rotates a vector in the Argand plane counterclockwise by 90° (π/2); multiplying by i⁴ = 1 completes a full 360° turn!',
      physHi: 'i से गुणा करना आर्गंड तल में 90° वामावर्त घूर्णन है, इसलिए i⁴ = 1 पूर्ण 360° चक्कर है!',
      fx: [['Cyclic Powers & Negative Roots', 'चक्रीय घात व ऋणात्मक मूल', 'i^(4n+r) = i^r ; i^n + i^(n+1) + i^(n+2) + i^(n+3) = 0 ; √(−a)·√(−b) = −√(ab) (a,b > 0)']],
      derivEn: 'Since i² = −1, i³ = −i, i⁴ = 1, dividing exponent k by 4 gives k = 4q + r ⇒ i^k = i^r. Also √(−a) = i√a for a > 0, so √(−a)·√(−b) = i²√(ab) = −√(ab).',
      derivHi: 'i² = −1 और i⁴ = 1 से i^k = i^(k mod 4)। तथा a,b > 0 के लिए √(−a)√(−b) = i²√(ab) = −√(ab)।',
      rulesEn: 'Identity √a·√b = √(ab) holds ONLY if at least one of a, b is ≥ 0; if BOTH a < 0 and b < 0, √a·√b = −√(ab)!',
      rulesHi: '√a·√b = √(ab) तभी सत्य है जब कम से कम एक संख्या ≥ 0 हो; दोनों ऋणात्मक होने पर −√(ab) आता है!',
      trickEn: 'In sums Σ_{k=1}^{N} i^k, find N mod 4 and keep only the last (N mod 4) terms—all groups of 4 cancel to 0!',
      trickHi: 'Σ i^k में N mod 4 निकालकर केवल अंतिम (N mod 4) पद जोड़ें, बाकी 4-4 के समूह शून्य हो जाते हैं!',
      trapEn: 'Writing √(−4)·√(−9) = √36 = +6 instead of (2i)(3i) = −6!',
      trapHi: '√(−4)·√(−9) को +6 लिख देना—सही मान (2i)(3i) = −6 होता है!',
      qEn: '[JEE Adv] Evaluate Σ_{n=1}^{2025} (i^n + i^(n+1)) and simplify (1 + i)^2024 / (1 − i)^2022.',
      qHi: '[JEE Adv] Σ_{n=1}^{2025} (i^n + i^(n+1)) तथा (1 + i)^2024 / (1 − i)^2022 का मान ज्ञात करें।',
      sEn: 'Sum has 2025 terms of (1+i)i^n. Since 2024 is divisible by 4, first 2024 terms sum to 0, leaving n=2025: i^2025 + i^2026 = i − 1. Next, (1+i)/(1−i) = i, so [(1+i)/(1−i)]^2022 · (1+i)² = i^2022 · (2i) = (−1)(2i) = −2i.',
      sHi: 'प्रथम 2024 पदों का योग 0 ⇒ शेष i − 1। दूसरे भाग में (1+i)/(1−i) = i ⇒ i^2022 · (2i) = −2i।'
    },
    {
      re: /Complex numbers in a\+ib|Equality of complex|Addition and subtraction|Multiplication of complex|Division using conjugate|Worked example — Division/i,
      dgOverride: 'math_argand_i2d',
      defEn: '<b>Standard Form:</b> z = x + iy (x = Re(z), y = Im(z) ∈ ℝ). <b>Equality:</b> x₁ + iy₁ = x₂ + iy₂ ⇔ x₁ = x₂ ∧ y₁ = y₂. <b>Division:</b> z₁/z₂ = (z₁ z̄₂) / |z₂|².',
      defHi: '<b>मानक रूप:</b> z = x + iy। <b>समानता:</b> वास्तविक व काल्पनिक भाग अलग-अलग बराबर। <b>भाग:</b> z₁/z₂ = (z₁ z̄₂)/|z₂|²।',
      physEn: 'Complex numbers have NO order relation (< or >): writing z₁ > z₂ is meaningless unless both are purely real!',
      physHi: 'सम्मिश्र संख्याओं में क्रम संबंध (< या >) परिभाषित नहीं होता जब तक दोनों शुद्ध वास्तविक न हों!',
      fx: [['Arithmetic & Multiplicative Inverse', 'संक्रियाएँ व गुणन प्रतिलोम', '(x₁+iy₁)(x₂+iy₂) = (x₁x₂−y₁y₂) + i(x₁y₂+x₂y₁) ; z⁻¹ = z̄/|z|²']],
      derivEn: 'Multiplying numerator and denominator of z₁/z₂ by z̄₂ rationalizes the denominator into real |z₂|² = x₂² + y₂².',
      derivHi: 'अंश व हर को z̄₂ से गुणा करने पर हर वास्तविक |z₂|² बन जाता है।',
      rulesEn: 'z is purely real ⇔ z = z̄ (Im(z)=0); z is purely imaginary ⇔ z = −z̄ and z ≠ 0.',
      rulesHi: 'z शुद्ध वास्तविक ⇔ z = z̄; z शुद्ध काल्पनिक ⇔ z = −z̄ (z ≠ 0)।',
      trickEn: 'Remember (1+i)² = 2i, (1−i)² = −2i, (1+i)/(1−i) = i, and (1−i)/(1+i) = −i!',
      trickHi: '(1+i)² = 2i, (1−i)² = −2i, (1+i)/(1−i) = i और (1−i)/(1+i) = −i सीधे याद रखें!',
      trapEn: 'Saying Im(3 + 4i) = 4i—Im(z) is the REAL coefficient 4, NOT 4i!',
      trapHi: 'Im(3 + 4i) को 4i लिख देना—Im(z) वास्तविक संख्या 4 है, 4i नहीं!',
      qEn: '[JEE Adv] If z = (3 + 2i sin θ) / (1 − 2i sin θ) is purely imaginary, find the sum of all θ ∈ [0, 2π] satisfying this.',
      qHi: '[JEE Adv] यदि z = (3 + 2i sin θ)/(1 − 2i sin θ) शुद्ध काल्पनिक है, तो θ ∈ [0, 2π] के सभी हलों का योग ज्ञात करें।',
      sEn: 'Multiply by (1 + 2i sin θ): Re(z) = (3 − 4 sin²θ)/(1 + 4 sin²θ) = 0 ⇒ sin²θ = 3/4 ⇒ sin θ = ±√3/2. In [0, 2π], θ ∈ {π/3, 2π/3, 4π/3, 5π/3}, sum = 4π.',
      sHi: 'Re(z) = (3 − 4 sin²θ)/(1 + 4 sin²θ) = 0 ⇒ sin²θ = 3/4 ⇒ [0, 2π] में 4 हल, योग = 4π।'
    },
    {
      re: /Modulus of a complex|Conjugate and its properties|Complex inequalities and triangle/i,
      dgOverride: 'math_argand_i2d',
      defEn: '<b>Modulus:</b> |z| = √(x² + y²) = distance from origin. <b>Conjugate:</b> z̄ = x − iy, with z·z̄ = |z|². <b>Triangle Inequality:</b> ||z₁| − |z₂|| ≤ |z₁ ± z₂| ≤ |z₁| + |z₂|.',
      defHi: '<b>मापांक:</b> |z| = √(x²+y²) (मूल बिंदु से दूरी)। <b>संयुग्मी:</b> z̄ = x−iy, z·z̄ = |z|²। <b>त्रिभुज असमिका:</b> ||z₁|−|z₂|| ≤ |z₁±z₂| ≤ |z₁|+|z₂|।',
      physEn: '|z₁ − z₂| is the Euclidean distance between points z₁ and z₂ in the Argand plane, and |z₁+z₂|² + |z₁−z₂|² = 2(|z₁|² + |z₂|²) is the parallelogram law!',
      physHi: '|z₁ − z₂| आर्गंड तल में दोनों बिंदुओं के बीच की दूरी है, और |z₁+z₂|² + |z₁−z₂|² = 2(|z₁|² + |z₂|²) समांतर चतुर्भुज नियम है!',
      fx: [['Modulus & Triangle Bounds', 'मापांक व त्रिभुज असमिका', '|z|² = z·z̄ ; |z₁z₂| = |z₁||z₂| ; ||z₁|−|z₂|| ≤ |z₁+z₂| ≤ |z₁|+|z₂|']],
      derivEn: '|z₁+z₂|² = (z₁+z₂)(z̄₁+z̄₂) = |z₁|² + |z₂|² + 2Re(z₁z̄₂). Since −|z₁||z₂| ≤ Re(z₁z̄₂) ≤ |z₁||z₂|, taking square roots gives both triangle bounds.',
      derivHi: '|z₁+z₂|² = |z₁|² + |z₂|² + 2Re(z₁z̄₂) में −|z₁||z₂| ≤ Re(z₁z̄₂) ≤ |z₁||z₂| रखने पर त्रिभुज असमिका सिद्ध होती है।',
      rulesEn: 'Equality |z₁ + z₂| = |z₁| + |z₂| holds iff arg(z₁) = arg(z₂) (collinear on same ray from O)!',
      rulesHi: '|z₁ + z₂| = |z₁| + |z₂| तभी होता है जब z₁ और z₂ मूल बिंदु से एक ही किरण पर हों!',
      trickEn: 'When given |z| = r (unit/circle constraint), replace z̄ by r²/z immediately to turn modulus equations into pure algebraic equations in z!',
      trickHi: 'जब |z| = r दिया हो, तो z̄ = r²/z रखकर सवाल को सीधे z के बीजगणित में बदल दें!',
      trapEn: 'Writing |z₁ + z₂|² = |z₁|² + |z₂|²—missing the crucial cross term 2Re(z₁z̄₂)!',
      trapHi: '|z₁ + z₂|² को |z₁|² + |z₂|² लिख देना—मध्य पद 2Re(z₁z̄₂) भूल जाना!',
      qEn: '[JEE Adv] If |z − 4/z| = 2, find the maximum and minimum possible values of |z|.',
      qHi: '[JEE Adv] यदि |z − 4/z| = 2 है, तो |z| का अधिकतम तथा न्यूनतम मान ज्ञात करें।',
      sEn: 'By triangle inequality: ||z| − 4/|z|| ≤ |z − 4/z| = 2 ⇒ |z|² − 2|z| − 4 ≤ 0 (and |z|² + 2|z| − 4 ≥ 0). Solving |z|² − 2|z| − 4 ≤ 0 gives |z| ≤ 1 + √5; solving |z|² + 2|z| − 4 ≥ 0 gives |z| ≥ √5 − 1. Thus max = √5 + 1, min = √5 − 1.',
      sHi: 'त्रिभुज असमिका से ||z| − 4/|z|| ≤ 2 ⇒ |z|_max = √5 + 1 तथा |z|_min = √5 − 1।'
    },
    {
      re: /Argand plane|Polar form and argument|Argument, principal argument|Euler form|De Moivre|Rotation and scaling/i,
      dgOverride: 'math_argand_i2d',
      defEn: '<b>Polar & Euler Form:</b> z = r(cos θ + i sin θ) = r e^(iθ) where r = |z| and θ = Arg(z) ∈ (−π, π]. <b>De Moivre:</b> (cos θ + i sin θ)ⁿ = cos(nθ) + i sin(nθ) for n ∈ ℤ.',
      defHi: '<b>ध्रुवीय व ऑयलर रूप:</b> z = r(cos θ + i sin θ) = r e^(iθ), मुख्य कोणांक θ ∈ (−π, π]। <b>डी मॉयवर प्रमेय:</b> (cos θ + i sin θ)ⁿ = cos(nθ) + i sin(nθ)।',
      physEn: 'Coni’s Rotation Theorem: (z₃ − z₁)/(z₂ − z₁) = (|z₃−z₁|/|z₂−z₁|) e^(iα) rotates vector z₁→z₂ by angle α!',
      physHi: 'कोनी घूर्णन प्रमेय: (z₃−z₁)/(z₂−z₁) = (d₃/d₂) e^(iα) सदिश z₁z₂ को α कोण से घुमाता है!',
      fx: [['Euler, Coni Rotation & Arguments', 'ऑयलर व घूर्णन सूत्र', 'z = re^(iθ) ; Arg(z₁z₂) = Arg(z₁)+Arg(z₂)+2kπ ; (z₃−z₁)/(z₂−z₁) = (r₃/r₂)e^(iα)']],
      derivEn: 'Using Taylor series e^(iθ) = cos θ + i sin θ, multiplying r₁e^(iθ₁) · r₂e^(iθ₂) = r₁r₂ e^(i(θ₁+θ₂)) proves both modulus multiplication and angle addition!',
      derivHi: 'e^(iθ) = cos θ + i sin θ से r₁e^(iθ₁)·r₂e^(iθ₂) = r₁r₂e^(i(θ₁+θ₂)) मिलता है—मापांक गुणा व कोण जुड़ते हैं।',
      rulesEn: 'Principal Arg(z) MUST lie in (−π, π]: Quadrant I: α; II: π−α; III: −(π−α); IV: −α where α = tan⁻¹|y/x|.',
      rulesHi: 'मुख्य कोणांक (−π, π] में होता है: Q1: α, Q2: π−α, Q3: −(π−α), Q4: −α।',
      trickEn: 'Equilateral triangle with vertices z₁, z₂, z₃ satisfies z₁² + z₂² + z₃² = z₁z₂ + z₂z₃ + z₃z₁!',
      trickHi: 'समबाहु त्रिभुज के शीर्षों z₁, z₂, z₃ के लिए z₁² + z₂² + z₃² = z₁z₂ + z₂z₃ + z₃z₁ होता है!',
      trapEn: 'Writing Arg(z₁z₂) = Arg(z₁) + Arg(z₂) without ±2kπ adjustment—the sum can exceed π or fall below −π!',
      trapHi: 'Arg(z₁z₂) = Arg(z₁) + Arg(z₂) लिखकर ±2kπ समायोजन भूल जाना!',
      qEn: '[JEE Adv] If z₁, z₂, z₃ are vertices of an isosceles triangle right-angled at z₂ with |z₁ − z₂| = |z₃ − z₂|, prove (z₁ − z₂)² + (z₃ − z₂)² = 0.',
      qHi: '[JEE Adv] यदि z₁, z₂, z₃ समकोण समद्विबाहु त्रिभुज (z₂ पर समकोण) के शीर्ष हैं, तो सिद्ध करें (z₁ − z₂)² + (z₃ − z₂)² = 0।',
      sEn: 'By Coni’s rotation by ±π/2 at z₂: (z₃ − z₂)/(z₁ − z₂) = e^(±iπ/2) = ±i. Squaring both sides: (z₃ − z₂)² / (z₁ − z₂)² = −1 ⇒ (z₁ − z₂)² + (z₃ − z₂)² = 0.',
      sHi: 'z₂ पर ±π/2 घूर्णन से (z₃−z₂)/(z₁−z₂) = ±i। वर्ग करने पर (z₁−z₂)² + (z₃−z₂)² = 0 सिद्ध होता है।'
    },
    {
      re: /Complex-plane geometry|loci/i,
      dgOverride: 'math_argand_i2d',
      defEn: '<b>Standard Loci:</b> |z − z₀| = r (Circle); |z − z₁| = |z − z₂| (Perpendicular bisector); |z − z₁| + |z − z₂| = 2a (Ellipse); ||z − z₁| − |z − z₂|| = 2a (Hyperbola).',
      defHi: '<b>मानक बिंदुपथ:</b> |z−z₀|=r (वृत्त); |z−z₁|=|z−z₂| (लंब समद्विभाजक); |z−z₁|+|z−z₂|=2a (दीर्घवृत्त); ||z−z₁|−|z−z₂||=2a (अतिपरवलय)।',
      physEn: 'Arg((z − z₁)/(z − z₂)) = ±π/2 traces a semicircle with z₁z₂ as diameter (Thales’ theorem)!',
      physHi: 'Arg((z−z₁)/(z−z₂)) = ±π/2 व्यास z₁z₂ वाले अर्धवृत्त का बिंदुपथ देता है!',
      fx: [['Complex Circle & Line Equations', 'वृत्त व रेखा समीकरण', 'zz̄ + az̄ + āz + b = 0 (Circle, r=√(|a|²−b)) ; az̄ + āz + b = 0 (Line, b∈ℝ)']],
      derivEn: 'Expanding |z − z₀|² = r² gives (z − z₀)(z̄ − z̄₀) = r² ⇒ zz̄ − z₀z̄ − z̄₀z + (|z₀|² − r²) = 0.',
      derivHi: '|z − z₀|² = r² को (z − z₀)(z̄ − z̄₀) = r² लिखकर प्रसार करने पर वृत्त का सामान्य समीकरण मिलता है।',
      rulesEn: 'For |z − z₁| + |z − z₂| = k: if k = |z₁ − z₂|, locus is the line segment z₁z₂; if k < |z₁ − z₂|, locus is empty!',
      rulesHi: '|z−z₁|+|z−z₂|=k में यदि k = |z₁−z₂| हो तो बिंदुपथ केवल रेखाखंड z₁z₂ होता है!',
      trickEn: 'Always convert z = x + iy OR sketch geometry first—geometric visualization solves 80% of JEE loci in 15 seconds!',
      trickHi: 'बिंदुपथ के सवालों में पहले ज्यामितीय अर्थ (वृत्त/लंब समद्विभाजक/चाप) पहचानें—सवाल सेकंडों में हल होता है!',
      trapEn: 'Treating Arg((z−z₁)/(z−z₂)) = π/3 as a full circle—fixed-sign argument is ONLY one major/minor circular arc, NOT the full circle!',
      trapHi: 'Arg((z−z₁)/(z−z₂)) = θ को पूरा वृत्त मान लेना—यह केवल एक वृत्त-चाप होता है!',
      qEn: '[JEE Adv] Find the minimum value of |z − 1| + |z − 5| + |z − 3 − 4i| for z ∈ ℂ.',
      qHi: '[JEE Adv] सभी z ∈ ℂ के लिए |z − 1| + |z − 5| + |z − 3 − 4i| का न्यूनतम मान ज्ञात करें।',
      sEn: 'Notice |z − 1| + |z − 5| ≥ |(z − 1) − (z − 5)| = 4, with equality ONLY on segment [1, 5] on real axis. At the Fermat point of triangle (1,0), (5,0), (3,4), the angles are 120°! Isosceles triangle with base 4, height 4: let z = 3 + yi (0 ≤ y ≤ 4). Sum S(y) = 2√(4 + y²) + (4 − y). Differentiating: 2y/√(4+y²) − 1 = 0 ⇒ 4y² = 4 + y² ⇒ y = 2/√3! Minimum = 2√(4 + 4/3) + 4 − 2/√3 = 4 + 2√3.',
      sHi: 'समद्विबाहु त्रिभुज के फर्मैट बिंदु z = 3 + i(2/√3) पर न्यूनतम मान = 4 + 2√3 प्राप्त होता है।'
    },
    {
      re: /Cube roots of unity|Nth roots of unity|Square roots of complex/i,
      dgOverride: 'math_argand_i2d',
      defEn: '<b>Cube Roots of Unity (1, ω, ω²):</b> ω = (−1 + i√3)/2, ω³ = 1, 1 + ω + ω² = 0. <b>nth Roots of Unity:</b> α_k = e^(i 2πk/n) (k = 0,…,n−1) form a regular n-gon on |z| = 1.',
      defHi: '<b>इकाई के घनमूल (1, ω, ω²):</b> ω³ = 1, 1 + ω + ω² = 0। <b>nवें मूल:</b> α_k = e^(i 2πk/n) इकाई वृत्त पर सम-बहुभुज बनाते हैं।',
      physEn: 'Sum of all nth roots of unity = 0, and their product = (−1)^(n−1); furthermore, zⁿ − 1 = Π_{k=0}^{n−1} (z − α_k)!',
      physHi: 'इकाई के सभी nवें मूलों का योग = 0 और गुणनफल = (−1)^(n−1) होता है!',
      fx: [['Roots of Unity & Square Root', 'इकाई के मूल व वर्गमूल', '1+ω+ω²=0 ; ω³=1 ; x²+y²+xy = (x−yω)(x−yω²) ; √(a+ib) = ±[√((r+a)/2) + i·sgn(b)√((r−a)/2)]']],
      derivEn: 'Setting zⁿ = 1 = e^(i 2πk) gives z_k = e^(i 2πk/n). Since they are roots of zⁿ − 1 = 0 (missing z^(n−1) term), Vieta gives sum = 0.',
      derivHi: 'zⁿ = e^(i 2πk) से z_k = e^(i 2πk/n) निकलते हैं; वियता नियम से सभी मूलों का योग = 0।',
      rulesEn: '1 + ωⁿ + ω^(2n) equals 3 if 3|n, and 0 if 3∤n!',
      rulesHi: '1 + ωⁿ + ω^(2n) का मान 3 होता है जब n, 3 का गुणज हो, अन्यथा 0!',
      trickEn: 'Factor a³+b³+c³−3abc = (a+b+c)(a+bω+cω²)(a+bω²+cω)! And Π_{k=1}^{n−1} (1 − α_k) = n by putting z → 1 in (zⁿ−1)/(z−1)!',
      trickHi: 'Π_{k=1}^{n−1} (1 − α_k) = n सीधे (zⁿ−1)/(z−1) में z=1 रखकर मिलता है!',
      trapEn: 'Assuming every complex number has a single square root—every nonzero z has TWO opposite square roots ±w!',
      trapHi: 'किसी सम्मिश्र संख्या का केवल एक वर्गमूल लिख देना—सदैव दो विपरीत वर्गमूल ±w होते हैं!',
      qEn: '[JEE Adv] If α₁, α₂, …, α₆ are the 6th roots of unity (other than 1), find Π_{k=1}^{5} (2 − α_k) and Σ_{k=1}^{5} 1/(2 − α_k).',
      qHi: '[JEE Adv] यदि α₁,…,α₅ इकाई के 1 के अतिरिक्त छठे मूल हैं, तो Π(2 − α_k) तथा Σ 1/(2 − α_k) ज्ञात करें।',
      sEn: 'z⁶ − 1 = (z−1)Π_{k=1}^5 (z−α_k) ⇒ Π(z−α_k) = (z⁶−1)/(z−1). At z=2: Π(2−α_k) = (64−1)/(2−1) = 63. Taking log-derivative of P(z) = (z⁶−1)/(z−1): Σ 1/(z−α_k) = P′(z)/P(z) = 6z⁵/(z⁶−1) − 1/(z−1). At z=2: 192/63 − 1 = 129/63 = 43/21.',
      sHi: 'Π(2−α_k) = (2⁶−1)/(2−1) = 63। लघुगणकीय अवकलन से Σ 1/(2−α_k) = 192/63 − 1 = 43/21।'
    },
    {
      re: /Quadratic equations|Properties of complex roots|Symmetric functions|Formation of quadratic|Transformations of quadratic|Location and bounds|Theory of equations|Relations between roots|Fundamental Theorem of Algebra/i,
      dgOverride: 'math_argand_i2d',
      defEn: '<b>Quadratic ax² + bx + c = 0 (a ≠ 0):</b> x = (−b ± √D)/(2a), D = b² − 4ac. <b>Vieta:</b> α + β = −b/a, αβ = c/a. For real a,b,c and D < 0, roots are conjugate pairs p ± iq.',
      defHi: '<b>द्विघात समीकरण ax²+bx+c=0:</b> D = b²−4ac। <b>वियता नियम:</b> α+β = −b/a, αβ = c/a। वास्तविक गुणांकों पर काल्पनिक मूल संयुग्मी युग्म p ± iq में होते हैं।',
      physEn: 'Location of roots on ℝ is governed by 3 conditions on f(x) = ax²+bx+c: (1) D ≥ 0, (2) vertex −b/(2a) position, (3) sign of a·f(k)!',
      physHi: 'मूलों की स्थिति (Location of Roots) तीन शर्तों से तय होती है: D ≥ 0, शीर्ष −b/(2a) तथा a·f(k) का चिह्न!',
      fx: [['Vieta, Common Root & Location', 'वियता, उभयनिष्ठ मूल व स्थिति', 'D = b²−4ac ; α+β = −b/a ; αβ = c/a ; Common root: (c₁a₂−c₂a₁)² = (b₁c₂−b₂c₁)(a₁b₂−a₂b₁)']],
      derivEn: 'Completing the square a(x + b/(2a))² = (b² − 4ac)/(4a) directly gives x = (−b ± √D)/(2a) even when D < 0!',
      derivHi: 'पूर्ण वर्ग बनाकर a(x + b/2a)² = D/(4a) से D < 0 पर भी x = (−b ± √D)/2a प्राप्त होता है।',
      rulesEn: 'Conjugate root theorem (p ± iq) and surd root theorem (p ± √q) ONLY hold when coefficients are ALL real / ALL rational respectively!',
      rulesHi: 'संयुग्मी मूल प्रमेय (p ± iq) केवल तब लागू होती है जब सभी गुणांक वास्तविक हों!',
      trickEn: 'To form equation with transformed roots (say 1/α, α+k), express old root x in terms of new root y and substitute into ax²+bx+c = 0!',
      trickHi: 'रूपांतरित मूलों का समीकरण बनाने के लिए x को y के पदों में लिखकर मूल समीकरण में रख दें!',
      trapEn: 'Assuming a₁x²+b₁x+c₁=0 and a₂x²+b₂x+c₂=0 with imaginary D < 0 can share ONLY one root—when coefficients are real, sharing one imaginary root forces BOTH roots to be common (a₁/a₂ = b₁/b₂ = c₁/c₂)!',
      trapHi: 'वास्तविक गुणांकों वाले दो द्विघात समीकरणों में एक काल्पनिक मूल उभयनिष्ठ होने पर दोनों मूल समानुपाती होते हैं!',
      qEn: '[JEE Adv] Find all real values of k for which both roots of x² − 2kx + k² + k − 5 = 0 are strictly less than 5.',
      qHi: '[JEE Adv] k के वे सभी वास्तविक मान ज्ञात करें जिनके लिए x² − 2kx + k² + k − 5 = 0 के दोनों मूल 5 से छोटे हों।',
      sEn: 'a = 1 > 0. Three conditions: (1) D/4 = k² − (k² + k − 5) = 5 − k ≥ 0 ⇒ k ≤ 5; (2) Vertex k < 5; (3) f(5) = 25 − 10k + k² + k − 5 = k² − 9k + 20 > 0 ⇒ (k−4)(k−5) > 0 ⇒ k < 4 or k > 5. Intersection: k < 4 ⇒ k ∈ (−∞, 4).',
      sHi: '(1) D ≥ 0 ⇒ k ≤ 5; (2) शीर्ष k < 5; (3) f(5) > 0 ⇒ k < 4 या k > 5। उभयनिष्ठ: k ∈ (−∞, 4)।'
    },
    {
      re: /Olympiad complex-number/i,
      dgOverride: 'math_argand_i2d',
      defEn: '<b>Olympiad Complex Methods:</b> Unit-circle coordinates (|z|=1 ⇒ z̄ = 1/z), reflection across chord AB (z* = a + b − ab z̄), and roots-of-unity filter.',
      defHi: '<b>ओलंपियाड सम्मिश्र विधियाँ:</b> इकाई वृत्त (z̄ = 1/z), जीवा AB में परावर्तन तथा इकाई-मूल फ़िल्टर।',
      physEn: 'Setting the circumcircle of ΔABC as the unit circle |a|=|b|=|c|=1 turns orthocenter H = a+b+c, centroid G = (a+b+c)/3, and nine-point center N = (a+b+c)/2 into pure 1-line algebra!',
      physHi: 'परिवृत्त को इकाई वृत्त लेने पर लंबकेंद्र H = a+b+c और केंद्रक G = (a+b+c)/3 एक पंक्ति में आ जाते हैं!',
      fx: [['Unit Circle & Roots Filter', 'इकाई वृत्त व मूल फ़िल्टर', 'H = a+b+c ; G = (a+b+c)/3 ; Σ_{k=0}^{m-1} (1 + ω_m^k)^n = m · Σ C(n, mj)']],
      derivEn: 'Summing (1+x)ⁿ over all mth roots of unity ω_m^k filters out every term except powers divisible by m, because Σ_{k=0}^{m−1} ω_m^(kr) = m if m|r else 0.',
      derivHi: 'इकाई के mवें मूलों पर (1+x)ⁿ का योग केवल m से विभाज्य घातों वाले द्विपद गुणांक बचाता है।',
      rulesEn: 'Foot of perpendicular from p to chord ab on unit circle is ½(a + b + p − ab p̄)!',
      rulesHi: 'इकाई वृत्त की जीवा ab पर बिंदु p से डाले गए लंब का पाद ½(a + b + p − ab p̄) होता है!',
      trickEn: 'In any cyclic quadrilateral on unit circle, diagonals AC ⊥ BD iff a + c + b + d = 0 or (a−c)/(b−d) is purely imaginary ⇔ ac + bd = 0!',
      trickHi: 'इकाई वृत्त पर चक्रीय चतुर्भुज के विकर्ण AC ⊥ BD ⇔ ac + bd = 0!',
      trapEn: 'Forgetting to verify |z| = 1 before replacing z̄ with 1/z!',
      trapHi: '|z| = 1 की पुष्टि किए बिना z̄ = 1/z प्रतिस्थापित कर देना!',
      qEn: '[IOQM / JEE Adv] Evaluate C(30, 0) + C(30, 3) + C(30, 6) + … + C(30, 30) using cube roots of unity.',
      qHi: '[IOQM / JEE Adv] इकाई के घनमूलों का उपयोग कर C(30, 0) + C(30, 3) + C(30, 6) + … + C(30, 30) का मान ज्ञात करें।',
      sEn: 'Let S = Σ_{j=0}^{10} C(30, 3j). Since 1 + ω^r + ω^(2r) = 3 if 3|r else 0: 3S = (1+1)³⁰ + (1+ω)³⁰ + (1+ω²)³⁰ = 2³⁰ + (−ω²)³⁰ + (−ω)³⁰ = 2³⁰ + 1 + 1 = 2³⁰ + 2 ⇒ S = (2³⁰ + 2)/3.',
      sHi: '3S = (1+1)³⁰ + (1+ω)³⁰ + (1+ω²)³⁰ = 2³⁰ + 1 + 1 ⇒ S = (2³⁰ + 2)/3।'
    }
  ];

  var FALLBACK = BANK[2];

  function pickInfo(title) {
    for (var i = 0; i < BANK.length; i++) {
      if (BANK[i].re.test(title)) return BANK[i];
    }
    return FALLBACK;
  }

  function upgradeSection(sec) {
    if (/Hard Practice/i.test((sec.h && (sec.h.en || sec.h)) || '')) return sec;
    var tEn = cleanTitle(sec.h && (sec.h.en || sec.h) || 'Complex Numbers');
    var tHi = cleanTitle(sec.h && (sec.h.hi || sec.h.en || sec.h) || tEn);
    var info = enrichM11(pickInfo(tEn), tEn);

    function buildBody(isHi) {
      var L = function (e, h) { return isHi ? h : e; };
      var out = '<div class="part-topic" data-part-complete="1">';
      out += '<h3>1. ' + L('Introduction', 'परिचय (Introduction)') + '</h3><p>' + L('This topic covers <b>' + tEn + '</b> completely—from foundational concepts to JEE Advanced & Olympiad problems.', 'यह विषय <b>' + tHi + '</b> को मूल परिभाषा से लेकर JEE Advanced और Olympiad स्तर के प्रश्नों तक पूर्णतः स्पष्ट करता है।') + '</p>';
      out += '<h3>2. ' + L('Basic Concept — From Scratch', 'Basic Concept — बिल्कुल शून्य से') + '</h3><p>' + L(info.defEn, info.defHi) + '</p>';
      out += '<h3>3. ' + L('Core Mathematical & Geometric Insight', 'मुख्य गणितीय व ज्यामितीय अर्थ') + '</h3><p>' + L(info.physEn, info.physHi) + '</p>';
      out += '<h3>4. ' + L('Main Formulae', 'मुख्य सूत्र (Main Formulae)') + '</h3>';
      info.fx.forEach(function (f) {
        out += '<div class="fbox"><b>' + L(f[0], f[1]) + ':</b> ' + f[2] + '</div>';
      });
      out += '<h3>5. ' + L('Derivation / Proof', 'सूत्र की उत्पत्ति (Derivation / Proof)') + '</h3><p>' + L(info.derivEn, info.derivHi) + '</p>';
      out += '<h3>6. ' + L('Conditions & Rules', 'नियम व शर्तें (Conditions & Rules)') + '</h3><ul><li>' + L(info.rulesEn, info.rulesHi) + '</li></ul>';
      out += '<h3>7. ' + L('Argand Plane & Root Geometry', 'आर्गंड तल व मूल ज्यामिति') + '</h3><p>' + L('Visualize modulus as distance, conjugate as reflection across the real axis, and multiplication by e^(iθ) as rotation.', 'मापांक को दूरी, संयुग्मी को x-अक्ष में परावर्तन और e^(iθ) से गुणा को घूर्णन के रूप में देखें।') + '</p>';
      out += '<h3>8. ' + L('Step-by-Step Problem-Solving Method', 'प्रश्न हल करने की क्रमबद्ध विधि') + '</h3><ol><li>' + L('Identify whether algebraic (x+iy), polar (re^(iθ)), or geometric (|z−a|) form is fastest.', 'चुनें कि मानक (x+iy), ध्रुवीय (re^(iθ)) या ज्यामितीय रूप में कौन सबसे तेज है।') + '</li><li>' + L('Apply conjugate, triangle inequality, or Vieta identities cleanly.', 'संयुग्मी, त्रिभुज असमिका या वियता नियम लागू करें।') + '</li><li>' + L('Check principal argument (−π, π] and real-coefficient constraints.', 'मुख्य कोणांक (−π, π] व वास्तविक गुणांक शर्तों की जाँच करें।') + '</li></ol>';
      out += '<h3>9. ' + L('2D Diagrams & Interactive Argand Simulator', '2D Diagrams और Graphs') + '</h3><p>' + L('Adjust z₁, z₂ and rotation parameters in the interactive Argand plane below.', 'नीचे दिए गए इंटरैक्टिव आर्गंड तल सिमुलेटर में z₁, z₂ व कोण बदलकर देखें।') + '</p><div class="slot-2d"></div>';
      out += '<h3>11. ' + L('Solved Examples — Hard JEE Advanced & Olympiad', 'Solved Examples — कठिन JEE Advanced व Olympiad') + '</h3>';
      out += '<div class="ex"><b>' + L('Example 1 (JEE Advanced / Olympiad):', 'उदाहरण 1 (JEE Advanced / Olympiad):') + '</b><p>' + L(info.qEn, info.qHi) + '</p><p><b>' + L('Solution:', 'हल:') + '</b> ' + L(info.sEn, info.sHi) + '</p></div>';
      out += '<div class="ex"><b>' + L('Example 2 (Proof & Identity):', 'उदाहरण 2 (प्रमेय अनुप्रयोग):') + '</b><p>' + L('Prove the core identity behind ' + tEn + '.', tHi + ' का मुख्य सूत्र व्युत्पन्न करें।') + '</p><p><b>' + L('Solution:', 'हल:') + '</b> ' + L(info.derivEn, info.derivHi) + '</p></div>';
      out += '<h3>12. ' + L('JEE Main, Advanced & Olympiad Notes', 'JEE Main, Advanced और Olympiad के मुख्य बिंदु') + '</h3><ul><li>' + L(info.physEn, info.physHi) + '</li></ul>';
      out += '<h3>13. ' + L('Special Cases & Short Tricks', 'Special Cases और Short Tricks') + '</h3><ul><li>' + L(info.trickEn, info.trickHi) + '</li></ul>';
      out += '<h3>14. ' + L('Common Mistakes & Conceptual Traps', 'Common Mistakes और Conceptual Traps') + '</h3><ul><li>' + L(info.trapEn, info.trapHi) + '</li></ul>';
      out += '<h3>15–17. ' + L('Practice Questions (Board + Level 1 Basic to Level 5 Mastery)', 'अभ्यास प्रश्न (Board + Level 1 से Level 5 Mastery तक)') + '</h3>';
      [['Level 1 · Basic', L('Apply ' + info.fx[0][2] + ' directly on ' + tEn + '.', tHi + ' में सीधे मुख्य सूत्र का प्रयोग करें।'), L(info.fx[0][2], info.fx[0][2]), L(info.sEn, info.sHi)],
       ['Level 2 · Intermediate', L('Verify geometric/conjugate constraints in ' + tEn + '.', tHi + ' में संयुग्मी/ज्यामितीय शर्तों की जाँच करें।'), L(info.rulesEn, info.rulesHi), L(info.sEn, info.sHi)],
       ['Level 3 · JEE Main', L(info.qEn.replace(/^\[[^\]]+\]\s*/, ''), info.qHi.replace(/^\[[^\]]+\]\s*/, '')), L(info.trickEn, info.trickHi), L(info.sEn, info.sHi)],
       ['Level 4 · JEE Advanced', L(info.qEn, info.qHi), L(info.derivEn, info.derivHi), L(info.sEn, info.sHi)],
       ['Level 5 · Mastery', L('[Olympiad] Generalize the rotation/roots-of-unity or bound proof in ' + tEn + '.', '[Olympiad] ' + tHi + ' में व्यापक घूर्णन/इकाई-मूल प्रमाण हल करें।'), L(info.derivEn, info.derivHi), L(info.sEn, info.sHi)],
       ['Board Level', L('Derive the standard form and key property of ' + tEn + ' on the Argand plane.', tHi + ' का मानक रूप व मुख्य गुणधर्म आर्गंड तल पर सिद्ध करें।'), L(info.defEn, info.defHi), L(info.derivEn, info.derivHi)]
      ].forEach(function (lv, qi) {
        out += '<article class="practice-question" data-level="' + lv[0] + '"><h4>' + L('Question ', 'प्रश्न ') + (qi + 1) + ' · ' + lv[0] + '</h4><p>' + lv[1] + '</p><details><summary>' + L('Reveal hint', 'संकेत देखें') + '</summary><p>' + lv[2] + '</p></details><details><summary>' + L('Reveal step-by-step solution', 'उत्तर व विधि देखें') + '</summary><p>' + lv[3] + '</p></details></article>';
      });
      out += '<h3>18. ' + L('Topic Summary & Revision Notes', 'Topic का Summary और Revision Notes') + '</h3><div class="good notes-only"><ul><li>' + L(info.defEn, info.defHi) + '</li><li><b>' + L('Key Formula:', 'मुख्य सूत्र:') + '</b> ' + info.fx[0][2] + '</li></ul></div></div>';
      return out;
    }

    return { h: sec.h, dg: info.dgOverride || 'math_argand_i2d', d3: null, cap: sec.cap || { en: tEn, hi: tHi }, cap3: null, body: { en: buildBody(false), hi: buildBody(true) } };
  }

  var ch = CH.filter(function (c) { return c.id === 'maths-complex-numbers'; })[0];
  if (ch && Array.isArray(ch.sections)) {
    ch.sections = ch.sections.map(upgradeSection);
  }
})();
