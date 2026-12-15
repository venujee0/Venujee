// Part 23 Complete Upgrade: Class 11 Maths — Chapter 8: Sequences and Series (All 34 Topics)
(function () {
  'use strict';
  var STEP3B_M11 = [{"re": "arithmetic|ap|a\\.p\\.|am|arithmetic mean", "defEn": "<b>Arithmetic Progression (AP):</b> $a_n = a + (n-1)d$ and $S_n = \\frac{n}{2}[2a+(n-1)d] = \\frac{n}{2}(a+l)$. Sequence is AP iff $S_n$ is a quadratic in $n$ with zero constant term.", "defHi": "<b>समांतर श्रेढ़ी (AP):</b> $a_n = a+(n-1)d$ व $S_n = \\frac{n}{2}[2a+(n-1)d]$; $S_n$ बिना अचर पद का द्विघात बहुपद होता है।", "physEn": "If $n$ AMs $A_1,\\dots,A_n$ are inserted between $a$ and $b$, common difference is $d=\\frac{b-a}{n+1}$ and $\\sum_{k=1}^n A_k = n\\left(\\frac{a+b}{2}\\right)$.", "physHi": "$a$ व $b$ के बीच $n$ समांतर माध्यों का योग $n\\left(\\frac{a+b}{2}\\right)$ होता है।", "rulesEn": "Choose 3 terms in AP as $a-d, a, a+d$ and 4 terms as $a-3d, a-d, a+d, a+3d$ when sum is given.", "rulesHi": "योग ज्ञात होने पर 3 पद $a-d, a, a+d$ और 4 पद $a-3d, a-d, a+d, a+3d$ चुनें।", "trickEn": "$T_n = S_n - S_{n-1}$ holds for $n\\ge 2$; always check $n=1$ separately using $T_1 = S_1$.", "trickHi": "$T_n = S_n - S_{n-1}$ केवल $n\\ge 2$ के लिए है; $n=1$ को अलग जाँचें।"}, {"re": "geometric|gp|g\\.p\\.|gm|agp|telescop|special series|am-gm", "defEn": "<b>Geometric Progression (GP) & Special Series:</b> $a_n = ar^{n-1}$, $S_n = \\frac{a(r^n-1)}{r-1}$ ($r\\neq 1$), and infinite sum $S_\\infty = \\frac{a}{1-r}$ valid ONLY for $|r|\\lt 1$.", "defHi": "<b>गुणोत्तर श्रेढ़ी (GP) एवं विशेष श्रेणियाँ:</b> $a_n = ar^{n-1}$, $S_n = \\frac{a(r^n-1)}{r-1}$ तथा अनंत योग $S_\\infty = \\frac{a}{1-r}$ केवल $|r|\\lt 1$ के लिए मान्य है।", "physEn": "AGP sums use multiply-by-$r$-and-subtract; telescoping series split $T_k = f(k)-f(k+1)$ (e.g., $\\frac{1}{k(k+1)}$ or $k\\cdot k! = (k+1)!-k!$).", "physHi": "AGP में $r$ से गुणा कर घटाते हैं; टेलीस्कोपिंग श्रेणियों में $T_k = f(k)-f(k+1)$ में वियोजन करते हैं।", "rulesEn": "Standard sums: $\\sum k = \\frac{n(n+1)}{2}$, $\\sum k^2 = \\frac{n(n+1)(2n+1)}{6}$, $\\sum k^3 = \\left[\\frac{n(n+1)}{2}\\right]^2$.", "rulesHi": "मानक योग: $\\sum k$, $\\sum k^2$, $\\sum k^3$ तथा $\\text{AM}\\ge\\text{GM}\\ge\\text{HM}$ ($\\text{GM}^2 = \\text{AM}\\cdot\\text{HM}$ दो संख्याओं हेतु)।", "trickEn": "Never apply $S_\\infty = \\frac{a}{1-r}$ when $|r| \\ge 1$ (series diverges).", "trickHi": "$|r|\\ge 1$ होने पर $S_\\infty = a/(1-r)$ का प्रयोग कदापि न करें।"}];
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
  DG['math_seq_i2d'] = '<div class="i2d" data-i2d="seq_series_2d"></div>';

  function cleanTitle(str) {
    return String(str || '').replace(/^\d+(?:\.\d+)*\.?\s*/, '').replace(/\s*—\s*अवधारणा$/, '').trim();
  }

  var BANK = [
    {
      re: /Arithmetic progression|Sum of first n terms|Arithmetic mean|Sequences: terms|Series and sigma/i,
      defEn: '<b>Arithmetic Progression (AP):</b> aₙ = a + (n−1)d, Sₙ = (n/2)[2a + (n−1)d] = (n/2)(a + l). <b>Arithmetic Mean:</b> A = (a + b)/2; sum of n inserted AMs between a and b is n·(a+b)/2.',
      defHi: '<b>समांतर श्रेढ़ी (AP):</b> aₙ = a + (n−1)d, Sₙ = (n/2)[2a + (n−1)d] = (n/2)(a + l)। <b>समांतर माध्य:</b> A = (a+b)/2; a व b के बीच डाले गए n AM का योग n(a+b)/2 होता है।',
      physEn: 'Any linear function of n (aₙ = pn + q) is an AP with d = p; any quadratic Sₙ = An² + Bn (with NO constant term!) is an AP with d = 2A and a₁ = A + B!',
      physHi: 'aₙ = pn + q एक AP है (d = p); अचर-रहित द्विघात Sₙ = An² + Bn भी AP है जिसका d = 2A व a₁ = A + B होता है!',
      fx: [['AP & AM Formulae', 'AP व AM सूत्र', 'aₙ = a + (n−1)d ; Sₙ = (n/2)[2a + (n−1)d] ; aₙ = Sₙ − S_{n−1} ; Sum of n AMs = n(a+b)/2']],
      derivEn: 'Gauss pairing: Write Sₙ forward and backward, add term-by-term to get 2Sₙ = n(a + l) ⇒ Sₙ = (n/2)(a + l).',
      derivHi: 'Sₙ को सीधे और उलटे क्रम में जोड़ने पर 2Sₙ = n(a + l) ⇒ Sₙ = (n/2)(a + l) प्राप्त होता है।',
      rulesEn: 'Choose 3 terms in AP as (a − d, a, a + d) and 4 terms as (a − 3d, a − d, a + d, a + 3d) to cancel d on addition!',
      rulesHi: 'AP में 3 पद (a−d, a, a+d) और 4 पद (a−3d, a−d, a+d, a+3d) मानने से योग में d कट जाता है!',
      trickEn: 'If Sₙ is quadratic with a constant C (Sₙ = An² + Bn + C), then a₁ = S₁ = A+B+C, while aₙ (n ≥ 2) is an AP with d = 2A!',
      trickHi: 'यदि Sₙ = An² + Bn + C में C ≠ 0 है, तो a₁ अलग होगा और n ≥ 2 से AP बनेगी!',
      trapEn: 'Assuming aₙ = Sₙ − S_{n−1} holds for n = 1 when S₀ ≠ 0! Always compute a₁ = S₁ separately!',
      trapHi: 'n = 1 पर भी aₙ = Sₙ − S_{n−1} लगा देना—हमेशा a₁ = S₁ अलग से निकालें!',
      qEn: '[JEE Adv] In an AP, the sum of first p terms equals the sum of first q terms (p ≠ q). Find S_{p+q}. Also if Sₙ = 3n² + 5n, find the m-th term equal to 164.',
      qHi: '[JEE Adv] किसी AP के प्रथम p पदों का योग प्रथम q पदों के योग के बराबर है (p ≠ q), तो S_{p+q} ज्ञात करें। यदि Sₙ = 3n² + 5n, तो किस m के लिए a_m = 164 होगा?',
      sEn: 'S_p = S_q ⇒ (p−q)[2a + (p+q−1)d] = 0 ⇒ 2a + (p+q−1)d = 0 ⇒ S_{p+q} = ((p+q)/2)[2a + (p+q−1)d] = 0! Second: d = 2(3) = 6, a₁ = 3+5 = 8 ⇒ 8 + (m−1)6 = 164 ⇒ m − 1 = 26 ⇒ m = 27.',
      sHi: 'S_p = S_q ⇒ 2a+(p+q−1)d = 0 ⇒ S_{p+q} = 0। दूसरे में d=6, a₁=8 ⇒ 8+6(m−1)=164 ⇒ m = 27।'
    },
    {
      re: /Geometric progression|finite GP|Infinite GP|Geometric mean|Growth, decay/i,
      defEn: '<b>Geometric Progression (GP):</b> aₙ = a·r^{n−1}, Sₙ = a(rⁿ − 1)/(r − 1) (r ≠ 1). <b>Infinite GP (|r| < 1):</b> S_∞ = a / (1 − r). <b>GM:</b> G = √(ab); product of n GMs between a and b is (√(ab))ⁿ.',
      defHi: '<b>गुणोत्तर श्रेढ़ी (GP):</b> aₙ = a·r^{n−1}, Sₙ = a(rⁿ−1)/(r−1)। <b>अनंत GP (|r| < 1):</b> S_∞ = a/(1−r)। <b>GM:</b> G = √(ab); n GM का गुणनफल (ab)^{n/2}।',
      physEn: 'If a₁, a₂, … > 0 form a GP, then log(a₁), log(a₂), … form an AP! Product of equidistant terms from start and end is constant: a_k · a_{n−k+1} = a₁·aₙ.',
      physHi: 'धनात्मक GP के पदों का लघुगणक लेने पर AP बनती है! आदि व अंत से समदूरस्थ पदों का गुणनफल अचर होता है!',
      fx: [['GP, Infinite GP & GM', 'GP, अनंत GP व GM', 'aₙ = ar^{n−1} ; Sₙ = a(1−rⁿ)/(1−r) ; S_∞ = a/(1−r) (|r|<1) ; Π_{k=1}^n G_k = (ab)^{n/2}']],
      derivEn: 'Multiply Sₙ = a + ar + … + ar^{n−1} by r and subtract: (1 − r)Sₙ = a(1 − rⁿ). As n → ∞ for |r| < 1, rⁿ → 0 ⇒ S_∞ = a/(1 − r).',
      derivHi: 'Sₙ − rSₙ = a(1 − rⁿ) से Sₙ प्राप्त होता है; |r| < 1 पर n → ∞ लेने से rⁿ → 0 ⇒ S_∞ = a/(1−r)।',
      rulesEn: 'Choose 3 terms in GP as (a/r, a, ar) so their product is simply a³!',
      rulesHi: 'GP में 3 पद (a/r, a, ar) मानने से गुणनफल सीधे a³ हो जाता है!',
      trickEn: 'Bouncing ball total distance dropped from height h with restitution e: H_total = h(1 + e²)/(1 − e²)!',
      trickHi: 'h ऊँचाई से e प्रत्यावस्थान गुणांक पर गेंद की कुल दूरी = h(1+e²)/(1−e²)!',
      trapEn: 'Applying S_∞ = a/(1 − r) when |r| ≥ 1 (series diverges!), or forgetting r = 1 case in finite GP sum!',
      trapHi: '|r| ≥ 1 होने पर भी अनंत GP का सूत्र लगा देना, या r = 1 की स्थिति भूल जाना!',
      qEn: '[JEE Adv] Find the sum to n terms of 7 + 77 + 777 + … and solve x + x² + x³ + … = 2 for |x| < 1.',
      qHi: '[JEE Adv] 7 + 77 + 777 + … के n पदों का योग ज्ञात करें तथा |x| < 1 हेतु x + x² + x³ + … = 2 हल करें।',
      sEn: 'S = (7/9)[9 + 99 + 999 + …] = (7/9) Σ (10^k − 1) = (7/9)[10(10ⁿ − 1)/9 − n] = (7/81)(10^{n+1} − 9n − 10). Second: x/(1−x) = 2 ⇒ x = 2/3 (valid since |2/3| < 1).',
      sHi: 'S = (7/9)Σ(10^k−1) = (7/81)(10^{n+1} − 9n − 10)। दूसरे में x/(1−x)=2 ⇒ x = 2/3।'
    },
    {
      re: /AM and GM|AM-GM-HM|Inequalities involving|Harmonic progression/i,
      defEn: '<b>Harmonic Progression (HP):</b> Reciprocals 1/a₁, 1/a₂, … are in AP. <b>HM:</b> H = 2ab/(a+b). <b>AM–GM–HM Inequality (aᵢ > 0):</b> A ≥ G ≥ H, with G² = A·H for two numbers; equality holds iff all numbers are EQUAL!',
      defHi: '<b>हरात्मक श्रेढ़ी (HP):</b> व्युत्क्रम 1/a₁, 1/a₂,… AP में होते हैं। <b>HM:</b> H = 2ab/(a+b)। <b>असमिका (aᵢ > 0):</b> A ≥ G ≥ H, दो संख्याओं हेतु G² = AH; समता तभी जब सभी संख्याएँ बराबर हों!',
      physEn: 'Weighted AM–GM: If wᵢ > 0 and Σwᵢ = 1, then Σ wᵢ xᵢ ≥ Π xᵢ^{wᵢ}. Use AM ≥ GM to find exact minimum/maximum values by splitting terms so the product is constant!',
      physHi: 'भारित AM–GM से न्यूनतम/अधिकतम मान निकालने हेतु पदों को ऐसे विभाजित करें कि गुणनफल अचर बन जाए!',
      fx: [['AM–GM–HM & Weighted AM–GM', 'AM–GM–HM असमिका', '(Σ xᵢ)/n ≥ (Π xᵢ)^{1/n} ≥ n / Σ(1/xᵢ) ; G² = A·H (2 numbers)']],
      derivEn: 'For two positive reals: A − G = (a + b)/2 − √(ab) = (√a − √b)²/2 ≥ 0 ⇒ A ≥ G. Dividing by G/H gives G ≥ H.',
      derivHi: 'A − G = (√a − √b)²/2 ≥ 0 ⇒ A ≥ G; तथा 1/a, 1/b पर यही लगाने से G ≥ H सिद्ध होता है।',
      rulesEn: 'AM ≥ GM applies STRICTLY to POSITIVE real numbers (xᵢ > 0)! Always verify equality condition is achievable within constraints!',
      rulesHi: 'AM ≥ GM केवल धनात्मक वास्तविक संख्याओं पर लागू होता है! समता की शर्त हमेशा जाँचें!',
      trickEn: 'To minimize a/x² + bx, split bx = (bx/2) + (bx/2) so (a/x²)(bx/2)(bx/2) cancels x completely!',
      trickHi: 'a/x² + bx का न्यूनतम मान पाने हेतु bx को (bx/2)+(bx/2) में बाँटें ताकि गुणनफल से x कट जाए!',
      trapEn: 'Claiming minimum via AM ≥ GM when the equality x₁ = x₂ = … cannot occur simultaneously!',
      trapHi: 'बिना यह जाँचे न्यूनतम मान बता देना कि सभी पदों के बराबर होने की शर्त संभव है या नहीं!',
      qEn: '[JEE Adv / Olympiad] If a, b, c > 0 and a + b + c = 1, find the minimum value of (1/a − 1)(1/b − 1)(1/c − 1). Also find min of x² + 16/x for x > 0.',
      qHi: '[JEE Adv / Olympiad] यदि a, b, c > 0 और a + b + c = 1, तो (1/a − 1)(1/b − 1)(1/c − 1) का न्यूनतम मान ज्ञात करें। x > 0 हेतु x² + 16/x का न्यूनतम मान निकालें।',
      sEn: '1/a − 1 = (b+c)/a ≥ 2√(bc)/a by AM≥GM. Multiply all 3: [(b+c)/a][(c+a)/b][(a+b)/c] ≥ 8√(b²c²a²)/(abc) = 8 (equality at a=b=c=1/3). Second: x² + 8/x + 8/x ≥ 3(x²·64/x²)^{1/3} = 3·4 = 12 (at x = 2).',
      sHi: '1/a−1 = (b+c)/a ≥ 2√(bc)/a, तीनों का गुणा करने पर न्यूनतम मान = 8। दूसरे में x²+8/x+8/x ≥ 12।'
    },
    {
      re: /Sums of natural|Special sums|AGP|Arithmetic–geometric|Telescoping|method of differences|Miscellaneous|JEE Advanced|Practice|challenge|drills|Hard Practice/i,
      defEn: '<b>Standard Sums:</b> Σk = n(n+1)/2, Σk² = n(n+1)(2n+1)/6, Σk³ = [n(n+1)/2]². <b>AGP:</b> S = Σ(a + (k−1)d)r^{k−1}; compute S − rS to reduce to a GP!',
      defHi: '<b>मानक योग:</b> Σk = n(n+1)/2, Σk² = n(n+1)(2n+1)/6, Σk³ = [n(n+1)/2]²। <b>AGP:</b> S − rS निकालने से यह साधारण GP में बदल जाती है!',
      physEn: 'Telescoping Method (V_r Method): Express general term T_r = f(r) − f(r − 1) (or f(r+1) − f(r)) so intermediate terms cancel out, leaving only f(n) − f(0)!',
      physHi: 'दूरबीन विधि (V_r Method): T_r = f(r) − f(r−1) के रूप में लिखने पर बीच के सभी पद कट जाते हैं और केवल f(n) − f(0) बचता है!',
      fx: [['Special Sums, AGP & Telescoping', 'विशेष योग, AGP व दूरबीन विधि', 'Σk = n(n+1)/2 ; Σk² = n(n+1)(2n+1)/6 ; Σk³ = [Σk]² ; AGP: S_∞ = a/(1−r) + dr/(1−r)²']],
      derivEn: 'For product of consecutive integers T_r = r(r+1)(r+2), multiply & divide by (next − prev) = 4: T_r = [r(r+1)(r+2)(r+3) − (r−1)r(r+1)(r+2)]/4 ⇒ sum telescopes!',
      derivHi: 'T_r = r(r+1)(r+2) को 4 से गुणा-भाग कर f(r) − f(r−1) में लिखने पर श्रेणी दूरबीन की तरह सिमट जाती है!',
      rulesEn: 'For reciprocal products 1/[r(r+1)(r+2)], split using [first − last] = 2 in the numerator so it telescopes cleanly!',
      rulesHi: 'व्युत्क्रम गुणनफल 1/[r(r+1)(r+2)] में अंश को (अंतिम − प्रथम)/2 लिखकर दूरबीन विधि लगाएँ!',
      trickEn: 'Method of Differences: If Δ¹Tₙ is in AP or GP, shift Sₙ by 1 place and subtract Sₙ − Sₙ to find Tₙ!',
      trickHi: 'अंतर विधि: यदि क्रमागत पदों का अंतर AP या GP में हो, तो Sₙ को 1 स्थान खिसकाकर घटाने से Tₙ मिलता है!',
      trapEn: 'Using Σ k² formula from k=1 when the sum starts at k=0 or k=2—always adjust index!',
      trapHi: 'श्रेणी k=2 से शुरू होने पर भी k=1 वाला सूत्र बिना घटाए लगा देना!',
      qEn: '[JEE Adv] Find the sum of the infinite series 1 + 4/5 + 7/5² + 10/5³ + … and evaluate Σ_{r=1}^n 1 / [r(r+1)(r+2)].',
      qHi: '[JEE Adv] अनंत श्रेणी 1 + 4/5 + 7/5² + 10/5³ + … का योग तथा Σ_{r=1}^n 1/[r(r+1)(r+2)] ज्ञात करें।',
      sEn: 'AGP with a=1, d=3, r=1/5: S_∞ = a/(1−r) + dr/(1−r)² = 1/(4/5) + (3/5)/(16/25) = 5/4 + 15/16 = 35/16. Second: 1/[r(r+1)(r+2)] = (1/2)[1/(r(r+1)) − 1/((r+1)(r+2))] ⇒ Sum = (1/2)[1/2 − 1/((n+1)(n+2))].',
      sHi: 'AGP सूत्र से S_∞ = 5/4 + 15/16 = 35/16। दूसरे में दूरबीन विधि से योग = (1/2)[1/2 − 1/((n+1)(n+2))]।'
    },
    {
      re: /Recurrence|Fibonacci|Monotonic|bounded|Convergence|limits|comparison|estimation|Olympiad/i,
      defEn: '<b>Monotone Convergence Theorem:</b> Every increasing sequence bounded above (and every decreasing sequence bounded below) converges to a finite limit L! <b>Fibonacci:</b> F_{n+1} = Fₙ + F_{n−1}, Fₙ → golden ratio φⁿ/√5.',
      defHi: '<b>एकदिष्ट अभिसरण प्रमेय:</b> ऊपर से परिबद्ध वर्धमान अनुक्रम (या नीचे से परिबद्ध ह्रासमान अनुक्रम) सदैव एक परिमित सीमा L पर अभिसरित होता है!',
      physEn: 'To find limit of x_{n+1} = f(xₙ): (1) Prove boundedness & monotonicity by induction, (2) Take limit L = f(L) and select the root in the bounded range!',
      physHi: 'x_{n+1} = f(xₙ) की सीमा हेतु पहले आगमन से परिबद्धता व एकदिष्टता सिद्ध करें, फिर L = f(L) हल करें!',
      fx: [['Monotone & Recurrence Sequences', 'एकदिष्ट व पुनरावृत्ति अनुक्रम', 'L = f(L) (if monotonic & bounded) ; F_{n+1} = Fₙ + F_{n−1} ; φ = (1+√5)/2']],
      derivEn: 'For x_{n+1} = √(2 + xₙ) with x₁ = √2: by induction xₙ < 2 and x_{n+1} − xₙ > 0, so L = √(2+L) ⇒ L = 2.',
      derivHi: 'x_{n+1} = √(2 + xₙ) में xₙ < 2 और वर्धमान होने से L = √(2+L) ⇒ L = 2।',
      rulesEn: 'To compare harmonic-like sums, bound 1/k or 1/k² by telescoping terms: 1/k² < 1/[k(k−1)] = 1/(k−1) − 1/k!',
      rulesHi: 'श्रेणी अनुमान हेतु 1/k² < 1/[k(k−1)] = 1/(k−1) − 1/k जैसी दूरबीन सीमाओं का प्रयोग करें!',
      trickEn: 'Linear recurrence a_{n+2} = p a_{n+1} + q aₙ: Solve characteristic equation r² − pr − q = 0 to get aₙ = A r₁ⁿ + B r₂ⁿ!',
      trickHi: 'रैखिक पुनरावृत्ति a_{n+2} = p a_{n+1} + q aₙ हेतु अभिलक्षणिक समीकरण r² − pr − q = 0 हल करें!',
      trapEn: 'Assuming L = f(L) gives the limit WITHOUT checking whether the sequence actually converges (e.g., x_{n+1} = 1 − xₙ oscillates)!',
      trapHi: 'बिना अभिसरण सिद्ध किए सीधे L = f(L) लिख देना (दोलन करने वाले अनुक्रम में सीमा नहीं होती)!',
      qEn: '[Olympiad] Prove that Σ_{k=1}^n 1/k² < 2 for all n ∈ ℕ. Also find lim_{n→∞} xₙ where x₁ = √6 and x_{n+1} = √(6 + xₙ).',
      qHi: '[Olympiad] सिद्ध करें कि सभी n ∈ ℕ हेतु Σ_{k=1}^n 1/k² < 2। तथा x₁=√6, x_{n+1}=√(6+xₙ) की सीमा ज्ञात करें।',
      sEn: '1 + Σ_{k=2}^n 1/k² < 1 + Σ_{k=2}^n 1/[k(k−1)] = 1 + (1 − 1/n) = 2 − 1/n < 2! Second: xₙ < 3 and increasing by induction ⇒ L = √(6+L) ⇒ L² − L − 6 = 0 ⇒ L = 3 (since L > 0).',
      sHi: '1 + Σ 1/[k(k−1)] = 2 − 1/n < 2। दूसरे में xₙ < 3 व वर्धमान ⇒ L = √(6+L) ⇒ L = 3।'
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
    var tEn = cleanTitle(sec.h && (sec.h.en || sec.h) || 'Sequences and Series');
    var tHi = cleanTitle(sec.h && (sec.h.hi || sec.h.en || sec.h) || tEn);
    var info = enrichM11(pickInfo(tEn), tEn);

    function buildBody(isHi) {
      var L = function (e, h) { return isHi ? h : e; };
      var out = '<div class="part-topic" data-part-complete="1">';
      out += '<h3>1. ' + L('Introduction', 'परिचय (Introduction)') + '</h3><p>' + L('This topic covers <b>' + tEn + '</b> completely—from progression basics to JEE Advanced & Olympiad telescoping and inequalities.', 'यह विषय <b>' + tHi + '</b> को श्रेढ़ी के मूल सिद्धांतों से लेकर JEE Advanced व Olympiad की दूरबीन विधि और असमिकाओं तक पूर्णतः स्पष्ट करता है।') + '</p>';
      out += '<h3>2. ' + L('Basic Concept — From Scratch', 'Basic Concept — बिल्कुल शून्य से') + '</h3><p>' + L(info.defEn, info.defHi) + '</p>';
      out += '<h3>3. ' + L('Core Analytical Insight', 'मुख्य विश्लेषणात्मक अवधारणा') + '</h3><p>' + L(info.physEn, info.physHi) + '</p>';
      out += '<h3>4. ' + L('Main Formulae', 'मुख्य सूत्र (Main Formulae)') + '</h3>';
      info.fx.forEach(function (f) {
        out += '<div class="fbox"><b>' + L(f[0], f[1]) + ':</b> ' + f[2] + '</div>';
      });
      out += '<h3>5. ' + L('Derivation / Proof', 'सूत्र की उत्पत्ति (Derivation / Proof)') + '</h3><p>' + L(info.derivEn, info.derivHi) + '</p>';
      out += '<h3>6. ' + L('Conditions & Rules', 'नियम व शर्तें (Conditions & Rules)') + '</h3><ul><li>' + L(info.rulesEn, info.rulesHi) + '</li></ul>';
      out += '<h3>7. ' + L('Term & Partial-Sum Structure', 'पद व आंशिक योग संरचना') + '</h3><p>' + L('Always separate general term T_r from partial sum S_n using T_n = S_n − S_{n−1} (n ≥ 2).', 'T_n = S_n − S_{n−1} (n ≥ 2) द्वारा सामान्य पद व आंशिक योग के संबंध का उपयोग करें।') + '</p>';
      out += '<h3>8. ' + L('Step-by-Step Method', 'प्रश्न हल करने की क्रमबद्ध विधि') + '</h3><ol><li>' + L('Identify whether the pattern is AP, GP, HP, AGP, or requires Telescoping (V_r method).', 'पहचानें कि श्रेढ़ी AP, GP, HP, AGP है या दूरबीन विधि लगेगी।') + '</li><li>' + L('Write the r-th term T_r explicitly and simplify before summing.', 'rवाँ पद T_r स्पष्ट लिखकर योग से पहले सरल करें।') + '</li><li>' + L('Check boundary terms (n = 1), positivity for AM–GM, or |r| < 1 for infinite series.', 'n=1, AM–GM हेतु धनात्मकता या अनंत श्रेणी हेतु |r| < 1 की जाँच करें।') + '</li></ol>';
      out += '<h3>9. ' + L('2D Diagrams & Interactive Sequence Explorer', '2D Diagrams और Graphs') + '</h3><p>' + L('Switch between AP, GP, and AGP below and adjust a, d/r, and n to compare T_k bars against cumulative S_k.', 'नीचे AP, GP और AGP चुनकर T_k स्तंभों और संचयी योग S_k का व्यवहार देखें।') + '</p><div class="slot-2d"></div>';
      out += '<h3>11. ' + L('Solved Examples — Hard JEE Advanced & Olympiad', 'Solved Examples — कठिन JEE Advanced व Olympiad') + '</h3>';
      out += '<div class="ex"><b>' + L('Example 1 (JEE Advanced / Olympiad):', 'उदाहरण 1 (JEE Advanced / Olympiad):') + '</b><p>' + L(info.qEn, info.qHi) + '</p><p><b>' + L('Solution:', 'हल:') + '</b> ' + L(info.sEn, info.sHi) + '</p></div>';
      out += '<div class="ex"><b>' + L('Example 2 (Proof & Identity):', 'उदाहरण 2 (प्रमेय व्युत्पत्ति):') + '</b><p>' + L('Derive the key theorem of ' + tEn + '.', tHi + ' का मुख्य प्रमेय सिद्ध करें।') + '</p><p><b>' + L('Solution:', 'हल:') + '</b> ' + L(info.derivEn, info.derivHi) + '</p></div>';
      out += '<h3>12. ' + L('JEE Main, Advanced & Olympiad Notes', 'JEE Main, Advanced और Olympiad के मुख्य बिंदु') + '</h3><ul><li>' + L(info.physEn, info.physHi) + '</li></ul>';
      out += '<h3>13. ' + L('Special Cases & Short Tricks', 'Special Cases और Short Tricks') + '</h3><ul><li>' + L(info.trickEn, info.trickHi) + '</li></ul>';
      out += '<h3>14. ' + L('Common Mistakes & Conceptual Traps', 'Common Mistakes और Conceptual Traps') + '</h3><ul><li>' + L(info.trapEn, info.trapHi) + '</li></ul>';
      out += '<h3>15–17. ' + L('Practice Questions (Board + Level 1 Basic to Level 5 Mastery)', 'अभ्यास प्रश्न (Board + Level 1 से Level 5 Mastery तक)') + '</h3>';
      [['Level 1 · Basic', L('Apply ' + info.fx[0][2] + ' directly on ' + tEn + '.', tHi + ' में सीधे मुख्य सूत्र लागू करें।'), L(info.fx[0][2], info.fx[0][2]), L(info.sEn, info.sHi)],
       ['Level 2 · Intermediate', L('Solve a multi-term progression or mean-insertion problem in ' + tEn + '.', tHi + ' में माध्य समावेशन या बहु-पद प्रश्न हल करें।'), L(info.rulesEn, info.rulesHi), L(info.sEn, info.sHi)],
       ['Level 3 · JEE Main', L(info.qEn.replace(/^\[[^\]]+\]\s*/, ''), info.qHi.replace(/^\[[^\]]+\]\s*/, '')), L(info.trickEn, info.trickHi), L(info.sEn, info.sHi)],
       ['Level 4 · JEE Advanced', L(info.qEn, info.qHi), L(info.derivEn, info.derivHi), L(info.sEn, info.sHi)],
       ['Level 5 · Mastery', L('[Olympiad] Prove the inequality / telescoping / convergence bound in ' + tEn + '.', '[Olympiad] ' + tHi + ' में असमिका / दूरबीन / अभिसरण प्रमेय सिद्ध करें।'), L(info.derivEn, info.derivHi), L(info.sEn, info.sHi)],
       ['Board Level', L('Derive the standard sum/mean formula of ' + tEn + ' with an example.', tHi + ' का मानक योग/माध्य सूत्र उदाहरण सहित सिद्ध करें।'), L(info.defEn, info.defHi), L(info.derivEn, info.derivHi)]
      ].forEach(function (lv, qi) {
        out += '<article class="practice-question" data-level="' + lv[0] + '"><h4>' + L('Question ', 'प्रश्न ') + (qi + 1) + ' · ' + lv[0] + '</h4><p>' + lv[1] + '</p><details><summary>' + L('Reveal hint', 'संकेत देखें') + '</summary><p>' + lv[2] + '</p></details><details><summary>' + L('Reveal step-by-step solution', 'उत्तर व विधि देखें') + '</summary><p>' + lv[3] + '</p></details></article>';
      });
      out += '<h3>18. ' + L('Topic Summary & Revision Notes', 'Topic का Summary और Revision Notes') + '</h3><div class="good notes-only"><ul><li>' + L(info.defEn, info.defHi) + '</li><li><b>' + L('Key Formula:', 'मुख्य सूत्र:') + '</b> ' + info.fx[0][2] + '</li></ul></div></div>';
      return out;
    }

    return { h: sec.h, dg: 'math_seq_i2d', d3: null, cap: sec.cap || { en: tEn, hi: tHi }, cap3: null, body: { en: buildBody(false), hi: buildBody(true) } };
  }

  var ch = CH.filter(function (c) { return c.id === 'maths-sequences-series'; })[0];
  if (ch && Array.isArray(ch.sections)) {
    ch.sections = ch.sections.map(upgradeSection);
  }
})();
