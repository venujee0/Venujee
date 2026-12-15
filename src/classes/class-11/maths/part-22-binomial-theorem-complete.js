// Part 22 Complete Upgrade: Class 11 Maths — Chapter 7: Binomial Theorem (All 26 Topics)
(function () {
  'use strict';
  var STEP3B_M11 = [{"re": "binomial|pascal|general term|middle term|independent|greatest|coefficient|multinomial|divisibility", "defEn": "<b>Binomial Theorem:</b> For $n\\in\\mathbb{N}$, $(a+b)^n = \\sum_{r=0}^n \\binom{n}{r} a^{n-r} b^r$, with $(r+1)$-th general term $T_{r+1} = \\binom{n}{r} a^{n-r} b^r$ (total $n+1$ terms).", "defHi": "<b>द्विपद प्रमेय:</b> $(a+b)^n = \\sum_{r=0}^n \\binom{n}{r} a^{n-r} b^r$ में कुल $n+1$ पद होते हैं और व्यापक पद $T_{r+1} = \\binom{n}{r} a^{n-r} b^r$ है।", "physEn": "Middle term: $T_{n/2+1}$ if $n$ is even; both $T_{(n+1)/2}$ and $T_{(n+3)/2}$ if $n$ is odd. Numerically greatest term is found from $|T_{r+1}/T_r| \\ge 1$.", "physHi": "मध्य पद सम $n$ पर एक ($T_{n/2+1}$) और विषम $n$ पर दो होते हैं; संख्यात्मकतः महत्तम पद $|T_{r+1}/T_r|\\ge 1$ से निकलता है।", "rulesEn": "Binomial series for any index $n\\in\\mathbb{R}$: $(1+x)^n = 1 + nx + \\frac{n(n-1)}{2!}x^2 + \\dots$ is valid ONLY for $|x| \\lt  1$.", "rulesHi": "किसी भी वास्तविक घात $n$ के लिए $(1+x)^n$ का प्रसार केवल $|x|\\lt 1$ पर अभिसारी होता है।", "trickEn": "Sum of coefficients $= f(1)$; sum of even-indexed $=$ sum of odd-indexed $= 2^{n-1}$; $\\sum_{r=0}^n \\binom{n}{r}^2 = \\binom{2n}{n}$.", "trickHi": "गुणांकों का योग $f(1)$ से तथा $\\sum \\binom{n}{r}^2 = \\binom{2n}{n}$ वेंडरमोंड सर्वसमिका से मिलता है।"}];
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
  DG['math_binom_i2d'] = '<div class="i2d" data-i2d="binomial_2d"></div>';

  function cleanTitle(str) {
    return String(str || '').replace(/^\d+(?:\.\d+)*\.?\s*/, '').replace(/\s*—\s*अवधारणा$/, '').trim();
  }

  var BANK = [
    {
      re: /positive integer|Pascal|Proof of the binomial|Combinatorial interpretation/i,
      defEn: '<b>Binomial Theorem (n ∈ ℕ):</b> (a + b)ⁿ = Σ_{r=0}^n ⁿC_r a^{n−r} b^r. There are (n + 1) terms, each with total degree n. <b>Pascal’s Identity:</b> ⁿC_r + ⁿC_{r−1} = ⁿ⁺¹C_r.',
      defHi: '<b>द्विपद प्रमेय (n ∈ ℕ):</b> (a + b)ⁿ = Σ_{r=0}^n ⁿC_r a^{n−r} b^r। इसमें कुल (n+1) पद होते हैं और प्रत्येक पद की घात n होती है। <b>पास्कल नियम:</b> ⁿC_r + ⁿC_{r−1} = ⁿ⁺¹C_r।',
      physEn: 'Combinatorial meaning: Choosing b from r brackets and a from the remaining (n−r) brackets out of n identical (a + b) factors gives ⁿC_r ways!',
      physHi: 'संयोजनात्मक अर्थ: n कोष्ठकों (a+b) में से r कोष्ठकों से b और शेष (n−r) से a चुनने के ⁿC_r तरीके होते हैं!',
      fx: [['Binomial Expansion & Pascal', 'द्विपद प्रसार व पास्कल', '(a+b)ⁿ = Σ_{r=0}^n ⁿC_r a^{n−r} b^r ; (1+x)ⁿ = Σ ⁿC_r x^r ; ⁿC_r = ⁿC_{n−r}']],
      derivEn: 'By Mathematical Induction on n: True for n = 1. Multiplying (a+b)^k by (a+b) and grouping a^{k+1−r} b^r uses ᵏC_r + ᵏC_{r−1} = ᵏ⁺¹C_r to prove the (k+1) case.',
      derivHi: 'गणितीय आगमन से n=1 पर सत्य; (a+b)^k को (a+b) से गुणा कर ᵏC_r + ᵏC_{r−1} = ᵏ⁺¹C_r लगाने पर (k+1) के लिए सिद्ध होता है।',
      rulesEn: 'Number of terms in (a + b)ⁿ is n + 1; in (a + b + c)ⁿ it is ⁿ⁺²C₂ = (n+1)(n+2)/2!',
      rulesHi: '(a+b)ⁿ में पदों की संख्या n+1 तथा (a+b+c)ⁿ में ⁿ⁺²C₂ = (n+1)(n+2)/2 होती है!',
      trickEn: 'Sum of all coefficients in ANY polynomial/binomial P(x) is simply P(1); sum of even-power coefficients is [P(1) + P(−1)]/2!',
      trickHi: 'किसी भी प्रसार में सभी गुणांकों का योग P(1) और सम घातों के गुणांकों का योग [P(1)+P(−1)]/2 होता है!',
      trapEn: 'Confusing the number of terms in (1 + x + x²)ⁿ (which has 2n + 1 distinct powers of x!) with trinomial (a + b + c)ⁿ (which has ⁿ⁺²C₂ terms)!',
      trapHi: '(1+x+x²)ⁿ में विभिन्न पदों की संख्या (2n+1) को (a+b+c)ⁿ के पदों की संख्या ⁿ⁺²C₂ से भ्रमित कर देना!',
      qEn: '[JEE Adv] Find the number of dissimilar terms in (a + b + c + d)¹⁰ and the remainder when 7¹⁰³ is divided by 25.',
      qHi: '[JEE Adv] (a+b+c+d)¹⁰ में असमान पदों की संख्या तथा 7¹⁰³ को 25 से भाग देने पर शेषफल ज्ञात करें।',
      sEn: 'Dissimilar terms in (a+b+c+d)¹⁰ = ¹⁰⁺⁴⁻¹C₃ = ¹³C₃ = 286. For 7¹⁰³ mod 25: 7¹⁰³ = 7·(49)⁵¹ = 7·(50 − 1)⁵¹ ≡ 7·(−1)⁵¹ = −7 ≡ 18 (mod 25).',
      sHi: 'असमान पद = ¹³C₃ = 286। 7¹⁰³ = 7·(50−1)⁵¹ ≡ −7 ≡ 18 (mod 25)।'
    },
    {
      re: /General term|Middle term|Coefficient of|Constant term|independent|Coefficient extraction/i,
      defEn: '<b>General Term:</b> T_{r+1} = ⁿC_r a^{n−r} b^r. <b>Middle Term:</b> If n is even, single middle term T_{(n/2)+1}; if n is odd, two middle terms T_{(n+1)/2} and T_{(n+3)/2}.',
      defHi: '<b>सामान्य पद:</b> T_{r+1} = ⁿC_r a^{n−r} b^r। <b>मध्य पद:</b> n सम होने पर T_{(n/2)+1}; n विषम होने पर T_{(n+1)/2} व T_{(n+3)/2} दो मध्य पद होते हैं।',
      physEn: 'For term independent of x in (x^p + k/x^q)ⁿ, set exponent of x to zero: p(n−r) − qr = 0 ⇒ r = np / (p + q) (must be integer 0 ≤ r ≤ n)!',
      physHi: '(x^p + k/x^q)ⁿ में x से स्वतंत्र पद हेतु x की घात 0 रखें: r = np/(p+q) पूर्णांक होना चाहिए!',
      fx: [['General & Middle Term', 'सामान्य व मध्य पद', 'T_{r+1} = ⁿC_r a^{n−r} b^r ; r = (np − m)/(p + q) for x^m in (x^p + c/x^q)ⁿ']],
      derivEn: 'Writing T_{r+1} = ⁿC_r x^{p(n−r)−qr} c^r and equating p(n−r) − qr = m directly yields r = (np − m)/(p + q).',
      derivHi: 'T_{r+1} में x की घात p(n−r) − qr को m के बराबर रखने पर r = (np−m)/(p+q) प्राप्त होता है।',
      rulesEn: 'The k-th term from the END of (a + b)ⁿ equals the (n − k + 2)-th term from the BEGINNING!',
      rulesHi: 'अंत से kवाँ पद, प्रारंभ से (n − k + 2)वें पद के बराबर होता है!',
      trickEn: 'In product expansions (1 + x)ⁿ (1 − x)^m or (a + bx + cx²)ⁿ, isolate the power via Multinomial or [x^m] extraction!',
      trickHi: 'गुणनफल प्रसार में [x^m] निकालने हेतु बहुपद प्रमेय या एक-एक कोष्ठक की घात का मिलान करें!',
      trapEn: 'Forgetting to verify that r is a non-negative integer ≤ n; if r is fractional, the specified power/constant term DOES NOT EXIST (coefficient = 0)!',
      trapHi: 'r का पूर्णांक व 0 ≤ r ≤ n होना न जाँचना—भिन्न r आने पर वह पद अस्तित्व में नहीं होता (गुणांक = 0)!',
      qEn: '[JEE Adv] Find the coefficient of x⁷ in (1 − x − x² + x³)⁶ and the term independent of x in (√(x/3) + √3/(2x²))¹⁰.',
      qHi: '[JEE Adv] (1 − x − x² + x³)⁶ में x⁷ का गुणांक तथा (√(x/3) + √3/(2x²))¹⁰ में x से स्वतंत्र पद ज्ञात करें।',
      sEn: 'Factor 1−x−x²+x³ = (1−x)(1−x²) = (1−x)²(1+x) ⇒ (1−x)¹²(1+x)⁶ = (1−x)⁶(1−x²)⁶. Expand and collect x⁷: ⁶C₁(−1)¹·⁶C₃(−1)³ + ⁶C₃(−1)³·⁶C₂(−1)² + ⁶C₅(−1)⁵·⁶C₁(−1)¹ + ⁶C₇(0) = 120 − 300 + 36 = −144! Second: r = 10(1/2)/(1/2+2) = 2 ⇒ ¹⁰C₂ (√(x/3))^8 (√3/(2x²))^2 = (1/81)(3/4) = 1/108 ⇒ 45/108 = 5/12.',
      sHi: '1−x−x²+x³ = (1−x)²(1+x) ⇒ (1−x)⁶(1−x²)⁶ में x⁷ का गुणांक = 120 − 300 + 36 = −144। दूसरे में r=2 से स्वतंत्र पद = 5/12।'
    },
    {
      re: /Greatest term|greatest coefficient/i,
      defEn: '<b>Greatest Binomial Coefficient:</b> Maximum ⁿC_r occurs at r = n/2 (n even) or r = (n±1)/2 (n odd). <b>Numerically Greatest Term (NGT)</b> in (x + y)ⁿ: Find m = (n + 1)|y| / (|x| + |y|).',
      defHi: '<b>महत्तम गुणांक:</b> n सम पर r = n/2, n विषम पर r = (n±1)/2 पर होता है। <b>संख्यात्मक महत्तम पद (NGT):</b> m = (n+1)|y|/(|x|+|y|) निकालें।',
      physEn: 'If m is NOT an integer, T_{⌊m⌋+1} is the unique NGT. If m IS an integer, BOTH T_m and T_{m+1} are equal and numerically greatest!',
      physHi: 'यदि m पूर्णांक नहीं है तो T_{⌊m⌋+1} अद्वितीय महत्तम पद है; यदि m पूर्णांक है तो T_m व T_{m+1} दोनों बराबर और महत्तम होते हैं!',
      fx: [['Numerically Greatest Term', 'संख्यात्मक महत्तम पद', 'm = (n+1)|b| / (|a|+|b|) ; |T_{r+1}/T_r| = ((n−r+1)/r)|b/a| ≥ 1']],
      derivEn: 'Setting |T_{r+1}| ≥ |T_r| gives ((n − r + 1)/r)|b/a| ≥ 1 ⇒ r ≤ (n + 1)|b| / (|a| + |b|) = m.',
      derivHi: '|T_{r+1}| ≥ |T_r| हल करने पर r ≤ (n+1)|b|/(|a|+|b|) = m प्राप्त होता है।',
      rulesEn: 'Always take ABSOLUTE values |a| and |b| when finding the numerically greatest term, ignoring minus signs!',
      rulesHi: 'संख्यात्मक महत्तम पद निकालते समय हमेशा |a| और |b| के निरपेक्ष मान लें (ऋण चिह्न छोड़ दें)!',
      trickEn: 'To find algebraically greatest term (with sign), check the largest positive even-index/odd-index candidate among NGT neighbors!',
      trickHi: 'चिह्न सहित महत्तम पद हेतु NGT के आस-पास के धनात्मक पदों की तुलना करें!',
      trapEn: 'Using m = (n+1)|a|/(|a|+|b|) instead of |b| in the numerator when expanding (a + b)ⁿ!',
      trapHi: '(a+b)ⁿ में अंश में |b| की जगह गलती से |a| रख देना!',
      qEn: '[JEE Adv] Find the numerically greatest term in the expansion of (3 − 5x)¹⁵ when x = 1/5, and find the algebraically greatest term as well.',
      qHi: '[JEE Adv] x = 1/5 पर (3 − 5x)¹⁵ के प्रसार में संख्यात्मक महत्तम पद तथा बीजगणितीय महत्तम पद ज्ञात करें।',
      sEn: 'Here a = 3, |b| = 5(1/5) = 1. m = (15+1)(1)/(3+1) = 4 (exact integer!). So T₄ and T₅ have equal max magnitude: |T₄| = ¹⁵C₃·3¹²·1³ = 455·3¹². Since b = −1, T₄ = −455·3¹² (negative) while T₅ = +¹⁵C₄·3¹¹ = 1365·3¹¹ = 455·3¹² > 0! Thus algebraically greatest is T₅ = 455·3¹².',
      sHi: 'm = 16×1/4 = 4 (पूर्णांक), अतः |T₄|=|T₅|=455·3¹²। चिह्न सहित T₅ = +455·3¹² धनात्मक होने से बीजगणितीय महत्तम है।'
    },
    {
      re: /Sums of coefficients|Alternating sums|Weighted binomial|identities|Properties of binomial/i,
      defEn: '<b>Key Identities:</b> Σ_{r=0}^n ⁿC_r = 2ⁿ; Alternating sum Σ (−1)^r ⁿC_r = 0; Sum of odd = sum of even = 2^{n−1}; Weighted sum Σ r·ⁿC_r = n·2^{n−1}; Squares Σ (ⁿC_r)² = ²ⁿC_n.',
      defHi: '<b>मुख्य सर्वसमिकाएँ:</b> Σ ⁿC_r = 2ⁿ; एकांतर योग = 0; सम = विषम = 2^{n−1}; भारित योग Σ r·ⁿC_r = n·2^{n−1}; वर्ग योग Σ (ⁿC_r)² = ²ⁿC_n।',
      physEn: 'Three golden weapons for binomial sums: (1) Differentiation for r·ⁿC_r, (2) Integration for ⁿC_r/(r+1), (3) Coefficient matching in (1+x)^m(1+x)^n = (1+x)^{m+n} (Vandermonde)!',
      physHi: 'द्विपद योगों के तीन अस्त्र: (1) r·ⁿC_r हेतु अवकलन, (2) ⁿC_r/(r+1) हेतु समाकलन, (3) गुणांक तुलना (वांडरमोंड)!',
      fx: [['Binomial Coefficient Sums', 'द्विपद गुणांक योग', 'Σ ⁿC_r = 2ⁿ ; Σ r·ⁿC_r = n·2^{n−1} ; Σ ⁿC_r/(r+1) = (2^{n+1}−1)/(n+1) ; Σ (ⁿC_r)² = ²ⁿC_n']],
      derivEn: 'Differentiate (1+x)ⁿ = Σ ⁿC_r x^r to get n(1+x)^{n−1} = Σ r·ⁿC_r x^{r−1}; put x = 1 ⇒ Σ r·ⁿC_r = n·2^{n−1}. Integrate from 0 to 1 for Σ ⁿC_r/(r+1).',
      derivHi: '(1+x)ⁿ का अवकलन कर x=1 रखने पर Σ r·ⁿC_r = n·2^{n−1} तथा 0 से 1 समाकलन करने पर Σ ⁿC_r/(r+1) मिलता है।',
      rulesEn: 'For roots-of-unity filters (every 3rd or 4th coefficient: C₀ + C₃ + C₆ + …), substitute x = 1, ω, ω² (or 1, −1, i, −i) and average!',
      rulesHi: 'हर तीसरे गुणांक (C₀+C₃+C₆+…) के योग हेतु x = 1, ω, ω² रखकर औसत लें!',
      trickEn: 'Vandermonde Identity: Σ_{r=0}^k ᵐC_r · ⁿC_{k−r} = ᵐ⁺ⁿC_k; replace ⁿC_{k−r} by ⁿC_{n−k+r} when indices differ by a constant!',
      trickHi: 'वांडरमोंड सर्वसमिका: Σ ᵐC_r·ⁿC_{k−r} = ᵐ⁺ⁿC_k से उत्पाद वाले योग तुरंत हल होते हैं!',
      trapEn: 'Forgetting the constant of integration when integrating (1+x)ⁿ—ALWAYS use a definite integral ∫₀¹!',
      trapHi: 'अनिश्चित समाकलन में स्थिरांक C भूल जाना—हमेशा निश्चित समाकलन ∫₀¹ का उपयोग करें!',
      qEn: '[JEE Adv] Evaluate Σ_{r=0}^n (r + 1)² ⁿC_r and Σ_{r=0}^n (−1)^r ⁿC_r / (r + 1).',
      qHi: '[JEE Adv] Σ_{r=0}^n (r + 1)² ⁿC_r तथा Σ_{r=0}^n (−1)^r ⁿC_r / (r + 1) का मान ज्ञात करें।',
      sEn: 'Split (r+1)² = r(r−1) + 3r + 1 ⇒ n(n−1)2^{n−2} + 3n·2^{n−1} + 2ⁿ = (n² + 5n + 4)2^{n−2}. Second: ∫₀¹ (−1)^? ⇒ integrate (1−x)ⁿ from 0 to 1: [−(1−x)^{n+1}/(n+1)]₀¹ = 1/(n+1).',
      sHi: '(r+1)² = r(r−1)+3r+1 से योग = (n²+5n+4)2^{n−2}। दूसरे में ∫₀¹(1−x)ⁿ dx = 1/(n+1)।'
    },
    {
      re: /Approximation|Rational and negative|Negative integral|Multinomial|inequalities|Olympiad|Applications|Practice|challenge|drills|Hard Practice/i,
      defEn: '<b>Any Index (|x| < 1):</b> (1 + x)ⁿ = 1 + nx + n(n−1)x²/2! + … (infinite series). <b>Multinomial:</b> (x₁ + … + x_k)ⁿ = Σ [n! / (r₁!…r_k!)] x₁^{r₁}…x_k^{r_k} with Σ rᵢ = n.',
      defHi: '<b>किसी भी घात (|x| < 1) हेतु:</b> (1+x)ⁿ = 1 + nx + n(n−1)x²/2! + … (अनंत श्रेणी)। <b>बहुपद प्रमेय:</b> (x₁+…+x_k)ⁿ में x₁^{r₁}… का गुणांक n!/(r₁!…r_k!) जहाँ Σrᵢ=n।',
      physEn: 'Negative integers: (1 − x)^{−n} = Σ_{r=0}^∞ ⁿ⁺ʳ⁻¹C_r x^r (used heavily in Stars & Bars generating functions!). Divisibility: Write a^n = (km ± 1)^n to find remainders and last digits!',
      physHi: 'ऋणात्मक घात: (1−x)^{−n} = Σ ⁿ⁺ʳ⁻¹C_r x^r। विभाज्यता प्रश्नों में आधार को (km ± 1) में तोड़ें!',
      fx: [['General Index & Multinomial', 'व्यापक घात व बहुपद प्रमेय', '(1−x)^{−n} = Σ ⁿ⁺ʳ⁻¹C_r x^r (|x|<1) ; Coeff in (Σ xᵢ)ⁿ = n!/(r₁!…r_k!)']],
      derivEn: 'For divisibility of (a^n − b^n) or remainders, expand (m·k ± 1)^p via Binomial Theorem: all terms except (±1)^p contain k² or k.',
      derivHi: 'विभाज्यता हेतु (mk ± 1)^p के प्रसार में अंतिम पद (±1)^p को छोड़कर सभी पदों में k गुणज होता है।',
      rulesEn: 'For (1 + x)ⁿ with n ∉ ℕ, the expansion is valid ONLY when |x| < 1! Also (1 + x)ⁿ ≥ 1 + nx for x > −1, n ≥ 1 (Bernoulli’s Inequality).',
      rulesHi: 'अपूर्णांक/ऋणात्मक घात n हेतु प्रसार केवल |x| < 1 पर मान्य है! बर्नौली असमिका: (1+x)ⁿ ≥ 1+nx (x>−1, n≥1)।',
      trickEn: 'Integral/Fractional part of (√a + √b)ⁿ: Define I + f = (√a + √b)ⁿ and conjugate f′ = (√a − √b)ⁿ ∈ (0, 1); add or subtract to make an integer!',
      trickHi: '(√a+√b)ⁿ के पूर्णांक/भिन्नात्मक भाग हेतु संयुग्मी f′ = (√a−√b)ⁿ जोड़ें या घटाएँ ताकि करणी कट जाए!',
      trapEn: 'Applying infinite-series (1 + x)^{−1} when |x| ≥ 1 (series diverges!).',
      trapHi: '|x| ≥ 1 होने पर भी (1+x)^{−1} का अनंत प्रसार लगा देना (जहाँ श्रेणी अपसारी होती है)!',
      qEn: '[JEE Adv] If (7 + 4√3)ⁿ = I + f where I ∈ ℕ and 0 < f < 1, prove that (I + f)(1 − f) = 1. Also find the coefficient of x⁵ in (1 + 2x − x²)⁴.',
      qHi: '[JEE Adv] यदि (7 + 4√3)ⁿ = I + f (I ∈ ℕ, 0 < f < 1), तो सिद्ध करें (I + f)(1 − f) = 1। तथा (1 + 2x − x²)⁴ में x⁵ का गुणांक ज्ञात करें।',
      sEn: 'Let f′ = (7 − 4√3)ⁿ ∈ (0, 1). Since I + f + f′ = 2[ⁿC₀·7ⁿ + ⁿC₂·7^{n−2}·48 + …] is an EVEN integer, f + f′ = 1 ⇒ f′ = 1 − f. Thus (I + f)(1 − f) = (7+4√3)ⁿ(7−4√3)ⁿ = (49−48)ⁿ = 1! Second: r₁+r₂+r₃=4, r₂+2r₃=5 ⇒ (r₁,r₂,r₃) ∈ {(0,3,1), (1,1,2)}. Coeff = [4!/(3!1!)]2³(−1)¹ + [4!/(1!1!2!)]2¹(−1)² = −32 + 24 = −8.',
      sHi: 'f′=(7−4√3)ⁿ लेने पर I+f+f′ सम पूर्णांक ⇒ f′=1−f ⇒ (I+f)(1−f)=(49−48)ⁿ=1। दूसरे में x⁵ का गुणांक = −32 + 24 = −8।'
    }
  ];

  var FALLBACK = BANK[0];

  function pickInfo(title) {
    for (var i = 0; i < BANK.length; i++) {
      if (BANK[i].re.test(title)) return BANK[i];
    }
    return FALLBACK;
  }

  function upgradeSection(sec) {
    if (/Hard Practice/i.test((sec.h && (sec.h.en || sec.h)) || '')) return sec;
    var tEn = cleanTitle(sec.h && (sec.h.en || sec.h) || 'Binomial Theorem');
    var tHi = cleanTitle(sec.h && (sec.h.hi || sec.h.en || sec.h) || tEn);
    var info = enrichM11(pickInfo(tEn), tEn);

    function buildBody(isHi) {
      var L = function (e, h) { return isHi ? h : e; };
      var out = '<div class="part-topic" data-part-complete="1">';
      out += '<h3>1. ' + L('Introduction', 'परिचय (Introduction)') + '</h3><p>' + L('This topic covers <b>' + tEn + '</b> completely—from foundational algebraic expansion to JEE Advanced & Olympiad binomial techniques.', 'यह विषय <b>' + tHi + '</b> को आधारभूत द्विपद प्रसार से लेकर JEE Advanced और Olympiad स्तर की तकनीकों तक पूर्णतः स्पष्ट करता है।') + '</p>';
      out += '<h3>2. ' + L('Basic Concept — From Scratch', 'Basic Concept — बिल्कुल शून्य से') + '</h3><p>' + L(info.defEn, info.defHi) + '</p>';
      out += '<h3>3. ' + L('Core Algebraic Insight', 'मुख्य बीजगणितीय अवधारणा') + '</h3><p>' + L(info.physEn, info.physHi) + '</p>';
      out += '<h3>4. ' + L('Main Formulae', 'मुख्य सूत्र (Main Formulae)') + '</h3>';
      info.fx.forEach(function (f) {
        out += '<div class="fbox"><b>' + L(f[0], f[1]) + ':</b> ' + f[2] + '</div>';
      });
      out += '<h3>5. ' + L('Derivation / Proof', 'सूत्र की उत्पत्ति (Derivation / Proof)') + '</h3><p>' + L(info.derivEn, info.derivHi) + '</p>';
      out += '<h3>6. ' + L('Conditions & Rules', 'नियम व शर्तें (Conditions & Rules)') + '</h3><ul><li>' + L(info.rulesEn, info.rulesHi) + '</li></ul>';
      out += '<h3>7. ' + L('Pascal & Multinomial Structure', 'पास्कल व बहुपद संरचना') + '</h3><p>' + L('Visualize every binomial coefficient as a path in Pascal’s triangle or a solution to r₁ + r₂ = n.', 'प्रत्येक द्विपद गुणांक को पास्कल त्रिभुज के पथ या r₁ + r₂ = n के पूर्णांक हल के रूप में समझें।') + '</p>';
      out += '<h3>8. ' + L('Step-by-Step Method', 'प्रश्न हल करने की क्रमबद्ध विधि') + '</h3><ol><li>' + L('Write the general term T_{r+1} cleanly with separated constants and powers of x.', 'सामान्य पद T_{r+1} को अचर और x की घातों को अलग करके लिखें।') + '</li><li>' + L('For sums or identities, test x = 1, −1, differentiation, integration, or Vandermonde matching.', 'योग या सर्वसमिका हेतु x = 1, −1, अवकलन, समाकलन या वांडरमोंड मिलान आज़माएँ।') + '</li><li>' + L('Verify integer bounds 0 ≤ r ≤ n or convergence |x| < 1.', '0 ≤ r ≤ n के पूर्णांक होने या |x| < 1 की अभिसरण शर्त की जाँच करें।') + '</li></ol>';
      out += '<h3>9. ' + L('2D Diagrams & Interactive Binomial Simulator', '2D Diagrams और Graphs') + '</h3><p>' + L('Adjust n, r, a, and b below to inspect Pascal’s Triangle and term magnitudes T_{k+1}.', 'नीचे दिए गए 2D सिमुलेटर में n, r, a और b बदलकर पास्कल त्रिभुज व पदों का मान देखें।') + '</p><div class="slot-2d"></div>';
      out += '<h3>11. ' + L('Solved Examples — Hard JEE Advanced & Olympiad', 'Solved Examples — कठिन JEE Advanced व Olympiad') + '</h3>';
      out += '<div class="ex"><b>' + L('Example 1 (JEE Advanced / Olympiad):', 'उदाहरण 1 (JEE Advanced / Olympiad):') + '</b><p>' + L(info.qEn, info.qHi) + '</p><p><b>' + L('Solution:', 'हल:') + '</b> ' + L(info.sEn, info.sHi) + '</p></div>';
      out += '<div class="ex"><b>' + L('Example 2 (Proof & Identity):', 'उदाहरण 2 (प्रमेय व्युत्पत्ति):') + '</b><p>' + L('Derive the key identity of ' + tEn + '.', tHi + ' की मुख्य सर्वसमिका व्युत्पन्न करें।') + '</p><p><b>' + L('Solution:', 'हल:') + '</b> ' + L(info.derivEn, info.derivHi) + '</p></div>';
      out += '<h3>12. ' + L('JEE Main, Advanced & Olympiad Notes', 'JEE Main, Advanced और Olympiad के मुख्य बिंदु') + '</h3><ul><li>' + L(info.physEn, info.physHi) + '</li></ul>';
      out += '<h3>13. ' + L('Special Cases & Short Tricks', 'Special Cases और Short Tricks') + '</h3><ul><li>' + L(info.trickEn, info.trickHi) + '</li></ul>';
      out += '<h3>14. ' + L('Common Mistakes & Conceptual Traps', 'Common Mistakes और Conceptual Traps') + '</h3><ul><li>' + L(info.trapEn, info.trapHi) + '</li></ul>';
      out += '<h3>15–17. ' + L('Practice Questions (Board + Level 1 Basic to Level 5 Mastery)', 'अभ्यास प्रश्न (Board + Level 1 से Level 5 Mastery तक)') + '</h3>';
      [['Level 1 · Basic', L('Apply ' + info.fx[0][2] + ' directly on ' + tEn + '.', tHi + ' में सीधे मुख्य सूत्र लागू करें।'), L(info.fx[0][2], info.fx[0][2]), L(info.sEn, info.sHi)],
       ['Level 2 · Intermediate', L('Find the middle/independent term or coefficient sum in ' + tEn + '.', tHi + ' में मध्य पद, स्वतंत्र पद या गुणांक योग ज्ञात करें।'), L(info.rulesEn, info.rulesHi), L(info.sEn, info.sHi)],
       ['Level 3 · JEE Main', L(info.qEn.replace(/^\[[^\]]+\]\s*/, ''), info.qHi.replace(/^\[[^\]]+\]\s*/, '')), L(info.trickEn, info.trickHi), L(info.sEn, info.sHi)],
       ['Level 4 · JEE Advanced', L(info.qEn, info.qHi), L(info.derivEn, info.derivHi), L(info.sEn, info.sHi)],
       ['Level 5 · Mastery', L('[Olympiad] Prove the binomial bound / remainder / identity in ' + tEn + '.', '[Olympiad] ' + tHi + ' में द्विपद असमिका / शेषफल / सर्वसमिका सिद्ध करें।'), L(info.derivEn, info.derivHi), L(info.sEn, info.sHi)],
       ['Board Level', L('State and prove the fundamental binomial result for ' + tEn + ' with an example.', tHi + ' का मुख्य प्रमेय उदाहरण सहित सिद्ध करें।'), L(info.defEn, info.defHi), L(info.derivEn, info.derivHi)]
      ].forEach(function (lv, qi) {
        out += '<article class="practice-question" data-level="' + lv[0] + '"><h4>' + L('Question ', 'प्रश्न ') + (qi + 1) + ' · ' + lv[0] + '</h4><p>' + lv[1] + '</p><details><summary>' + L('Reveal hint', 'संकेत देखें') + '</summary><p>' + lv[2] + '</p></details><details><summary>' + L('Reveal step-by-step solution', 'उत्तर व विधि देखें') + '</summary><p>' + lv[3] + '</p></details></article>';
      });
      out += '<h3>18. ' + L('Topic Summary & Revision Notes', 'Topic का Summary और Revision Notes') + '</h3><div class="good notes-only"><ul><li>' + L(info.defEn, info.defHi) + '</li><li><b>' + L('Key Formula:', 'मुख्य सूत्र:') + '</b> ' + info.fx[0][2] + '</li></ul></div></div>';
      return out;
    }

    return { h: sec.h, dg: 'math_binom_i2d', d3: null, cap: sec.cap || { en: tEn, hi: tHi }, cap3: null, body: { en: buildBody(false), hi: buildBody(true) } };
  }

  var ch = CH.filter(function (c) { return c.id === 'maths-binomial-theorem'; })[0];
  if (ch && Array.isArray(ch.sections)) {
    ch.sections = ch.sections.map(upgradeSection);
  }
})();
