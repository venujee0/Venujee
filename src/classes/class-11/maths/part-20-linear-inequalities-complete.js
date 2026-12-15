// Part 20 Complete Upgrade: Class 11 Maths — Chapter 5: Linear Inequalities (All 26 Topics)
(function () {
  'use strict';
  var STEP3B_M11 = [{"re": "inequalit|algebraic|number line|solution set|interval|linear", "defEn": "<b>Linear Inequalities & Operations:</b> Multiplying or dividing both sides of an inequality by a <i>negative</i> real number reverses the inequality sign; never multiply/divide by an expression whose sign is unknown.", "defHi": "<b>रैखिक असमिकाएँ एवं संक्रियाएँ:</b> किसी ऋणात्मक संख्या से गुणा या भाग करने पर असमिका का चिह्न पलट जाता है; अज्ञात चिह्न वाले चर व्यंजक से कभी तिरछा गुणा न करें।", "physEn": "Solution sets on $\\mathbb{R}$ are represented as open $(a,b)$, closed $[a,b]$, or half-open intervals, whereas solutions over $\\mathbb{N}$ or $\\mathbb{Z}$ are discrete points.", "physHi": "वास्तविक संख्याओं $\\mathbb{R}$ पर हल अंतरालों के रूप में और $\\mathbb{N}/\\mathbb{Z}$ पर विविक्त बिंदुओं के रूप में लिखे जाते हैं।", "rulesEn": "In $a \\lt  f(x) \\lt  b$, solve $a \\lt  f(x)$ AND $f(x) \\lt  b$ simultaneously and take their intersection.", "rulesHi": "दोहरी असमिका $a \\lt  f(x) \\lt  b$ में दोनों भागों को अलग हल कर उनका प्रतिच्छेदन (intersection) लें।", "trickEn": "Graphical half-plane: test $(0,0)$ if the boundary line does not pass through the origin; use dashed line for $\\lt , >$ and solid line for $\\le, \\ge$.", "trickHi": "अर्ध-तल के लिए मूलबिंदु $(0,0)$ से परीक्षण करें; $\\lt ,>$ के लिए टूटी रेखा और $\\le,\\ge$ के लिए ठोस रेखा खींचें।"}, {"re": "modulus|sign-chart|wavy|parameter|am-gm", "defEn": "<b>Modulus, Wavy Curve & AM–GM:</b> $|x-a| \\lt  r \\iff a-r \\lt  x \\lt  a+r$; wavy-curve sign chart tracks sign changes across simple/odd-multiplicity roots while preserving sign at even-multiplicity roots.", "defHi": "<b>मापांक, तरंगित वक्र एवं AM–GM:</b> $|x-a|\\lt r \\iff a-r\\lt x\\lt a+r$; तरंगित वक्र विधि में विषम घात गुणनखंड पर चिह्न बदलता है और सम घात पर नहीं बदलता।", "physEn": "For $a,b \\ge 0$, $\\frac{a+b}{2} \\ge \\sqrt{ab}$ with equality iff $a=b$; generalized to $n$ positive reals: $\\text{AM} \\ge \\text{GM} \\ge \\text{HM}$.", "physHi": "अऋणात्मक संख्याओं के लिए $\\text{AM} \\ge \\text{GM} \\ge \\text{HM}$ तथा समता केवल सभी संख्याओं के बराबर होने पर होती है।", "rulesEn": "Always exclude denominator zeros even for $\\le$ or $\\ge$ inequalities.", "rulesHi": "$\\le$ या $\\ge$ असमिकाओं में भी हर के शून्यांक सदैव हल से बाहर रखें।", "trickEn": "For $|f(x)| + |g(x)| = |f(x)+g(x)|$, the exact condition is $f(x)g(x) \\ge 0$.", "trickHi": "$|f(x)|+|g(x)|=|f(x)+g(x)|$ की सटीक शर्त $f(x)g(x)\\ge 0$ है।"}];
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
  DG['math_ineq_i2d'] = '<div class="i2d" data-i2d="ineq_wavy_2d"></div>';

  function cleanTitle(str) {
    return String(str || '').replace(/^\d+(?:\.\d+)*\.?\s*/, '').replace(/\s*—\s*अवधारणा$/, '').trim();
  }

  var BANK = [
    {
      re: /Meaning and symbols|Properties of inequalities|Linear inequalities in one variable|Compound inequalities|Intervals and number-line|Word problems|Worked example — Compound/i,
      dgOverride: 'math_ineq_i2d',
      defEn: '<b>Inequality:</b> Comparison using &lt;, &gt;, ≤, ≥. <b>Golden Flip Rule:</b> Multiplying or dividing BOTH sides by a negative number (k &lt; 0) REVERSES the inequality sign! <b>Intervals:</b> Open (a, b), Closed [a, b], Half-open [a, b).',
      defHi: '<b>असमिका:</b> &lt;, &gt;, ≤, ≥ द्वारा तुलना। <b>मुख्य नियम:</b> ऋणात्मक संख्या से गुणा/भाग करने पर असमिका का चिह्न पलट जाता है! <b>अंतराल:</b> (a, b), [a, b]।',
      physEn: 'NEVER multiply an inequality by a variable expression (like x − 2) whose sign is unknown—split into positive/negative cases or bring all terms to one side and factor!',
      physHi: 'जिस व्यंजक का चिह्न अज्ञात हो (जैसे x − 2) उससे कभी भी असमिका को सीधे गुणा न करें—सब कुछ एक पक्ष में लाकर गुणनखंड करें!',
      fx: [['Inequality & Reciprocal Rules', 'असमिका व व्युत्क्रम नियम', 'a < b, c < 0 ⇒ ac > bc ; a < b (ab > 0) ⇒ 1/a > 1/b ; |x| ≤ a ⇔ −a ≤ x ≤ a']],
      derivEn: 'If a < b and ab > 0, dividing by ab (> 0) preserves direction: a/(ab) < b/(ab) ⇒ 1/b < 1/a, i.e., 1/a > 1/b.',
      derivHi: 'यदि a < b और ab > 0, तो ab से भाग देने पर 1/b < 1/a अर्थात् 1/a > 1/b प्राप्त होता है।',
      rulesEn: 'For compound inequalities f(x) < g(x) < h(x), solve BOTH f(x) < g(x) AND g(x) < h(x) separately and take their INTERSECTION!',
      rulesHi: 'संयुक्त असमिका f(x) < g(x) < h(x) में दोनों भागों को अलग हल करके उनका सर्वनिष्ठ (Intersection) लें!',
      trickEn: 'Squaring is ONLY valid when BOTH sides are guaranteed ≥ 0; if RHS < 0 in √A < B, no solution exists; if RHS < 0 in √A > B, every A ≥ 0 works!',
      trickHi: 'दोनों पक्ष ≥ 0 होने पर ही वर्ग करें; √A > (ऋणात्मक) हमेशा सत्य होता है बशर्ते A ≥ 0 हो!',
      trapEn: 'Writing 1/x < 2 ⇒ x > 1/2—forgetting x < 0 ALSO satisfies 1/x < 2! Correct answer: (−∞, 0) ∪ (1/2, ∞).',
      trapHi: '1/x < 2 से सीधे x > 1/2 लिख देना—जबकि हर x < 0 भी 1/x < 2 को संतुष्ट करता है!',
      qEn: '[JEE Adv] Solve for x ∈ ℝ: (x − 1)/(x + 2) < (x + 1)/(x − 2) and find the sum of all integer solutions in [−5, 5].',
      qHi: '[JEE Adv] x ∈ ℝ के लिए (x − 1)/(x + 2) < (x + 1)/(x − 2) हल करें और [−5, 5] में सभी पूर्णांक हलों का योग ज्ञात करें।',
      sEn: 'Bring to LHS: [(x−1)(x−2) − (x+1)(x+2)] / [(x+2)(x−2)] < 0 ⇒ (−6x) / [(x+2)(x−2)] < 0 ⇒ x / [(x+2)(x−2)] > 0. Critical points: −2, 0, 2. Sign chart gives x ∈ (−2, 0) ∪ (2, ∞). Integers in [−5, 5]: {−1, 3, 4, 5}, sum = −1 + 3 + 4 + 5 = 11.',
      sHi: 'LHS में लाने पर x/[(x+2)(x−2)] > 0 ⇒ x ∈ (−2, 0) ∪ (2, ∞)। [−5, 5] में पूर्णांक {−1, 3, 4, 5}, योग = 11।'
    },
    {
      re: /Linear inequalities in two variables|Boundary lines|Half-planes|Testing points|Systems of linear|Feasible regions|Unbounded regions|Linear programming/i,
      dgOverride: 'math_ineq_i2d',
      defEn: '<b>Half-Plane:</b> ax + by &lt; c (dashed boundary, open half-plane) or ax + by ≤ c (solid boundary, closed half-plane). <b>Feasible Region:</b> Intersection of all half-planes in a system.',
      defHi: '<b>अर्ध-तल:</b> ax + by &lt; c (टूटी रेखा, खुला अर्ध-तल) या ≤ c (ठोस रेखा, बंद अर्ध-तल)। <b>सुसंगत क्षेत्र:</b> सभी अर्ध-तलों का सर्वनिष्ठ।',
      physEn: 'Every feasible region formed by linear inequalities is ALWAYS a convex polygon (or unbounded convex set), so linear extrema ALWAYS occur at corner points!',
      physHi: 'रैखिक असमिकाओं का सुसंगत क्षेत्र सदैव उत्तल बहुभुज होता है, इसलिए रैखिक फलन का चरम मान हमेशा कोनीय बिंदुओं पर मिलता है!',
      fx: [['Half-Plane & Corner Point Rule', 'अर्ध-तल व कोनीय बिंदु', 'Test (0,0): if 0 ≤ c true ⇒ origin side ; Optimal Z = px+qy occurs at vertices']],
      derivEn: 'Because Z = px + qy is affine, moving the line px + qy = k parallel across a convex polygon hits its extreme k values at the first and last boundary vertices.',
      derivHi: 'Z = px + qy एक रैखिक फलन होने से समांतर रेखा को उत्तल क्षेत्र पर खिसकाने पर न्यूनतम व अधिकतम मान शीर्षों पर ही मिलते हैं।',
      rulesEn: 'If boundary line passes through (0, 0) (i.e. c = 0), NEVER test (0, 0)—use a clear off-line point like (1, 0) or (0, 1)!',
      rulesHi: 'यदि रेखा मूल बिंदु (0, 0) से गुजरती है, तो परीक्षण बिंदु के रूप में (1, 0) या (0, 1) चुनें!',
      trickEn: 'For an unbounded feasible region, check the open half-plane Z > M_max (or Z < m_min): if it overlaps the feasible region, NO finite optimum exists!',
      trickHi: 'अपिरिबद्ध क्षेत्र में यदि खुला अर्ध-तल Z > M_max सुसंगत क्षेत्र को काटता है, तो कोई परिमित अधिकतम मान नहीं होता!',
      trapEn: 'Assuming a strict inequality ax + by < c includes its boundary line—strict (<, >) ALWAYS uses dashed lines and excludes boundary vertices!',
      trapHi: 'कठोर असमिका (<, >) में सीमा रेखा के बिंदुओं को हल में शामिल कर लेना—सीमा रेखा टूटी (dashed) होती है!',
      qEn: '[JEE Main / Adv] Find the area of the bounded region defined by |x| + |y| ≤ 4 and x + 2y ≥ 2.',
      qHi: '[JEE Main / Adv] |x| + |y| ≤ 4 तथा x + 2y ≥ 2 द्वारा परिबद्ध क्षेत्र का क्षेत्रफल ज्ञात करें।',
      sEn: '|x| + |y| ≤ 4 is a square with vertices (4,0), (0,4), (−4,0), (0,−4) of side 4√2 and total area 32. Line x + 2y = 2 passes through (2,0) on x-axis, cutting edge (0,4)−(−4,0) [y−x=4 ⇒ x=−2, y=2] and edge (4,0)−(0,−4) [x−y=4 ⇒ x=10/3, y=−2/3]. Area above x+2y=2 is polygon (0,4),(4,0),(10/3,−2/3),(−2,2) = 32 − area below. Vertices below: (0,−4),(−4,0),(−2,2),(10/3,−2/3). Shoelace gives area above = 56/3.',
      sHi: 'वर्ग |x|+|y|≤4 (क्षेत्रफल 32) को रेखा x+2y=2 बिंदुओं (−2,2) व (10/3,−2/3) पर काटती है। ऊपर वाले सुसंगत क्षेत्र का क्षेत्रफल = 56/3।'
    },
    {
      re: /Quadratic, rational and modulus|Quadratic and rational|Modulus inequalities|Sign-chart method/i,
      dgOverride: 'math_ineq_i2d',
      defEn: '<b>Wavy Curve (Sign-Chart) Method:</b> Factor numerator & denominator into (x − aᵢ)^kᵢ with positive leading coefficients. Moving right-to-left from +∞, sign flips across odd-power roots and STAYS SAME across even-power roots!',
      defHi: '<b>वेवी कर्व (चिह्न-चार्ट) विधि:</b> अंश व हर के गुणनखंड बनाकर दाएँ (+) से बाएँ चलें—विषम घात पर चिह्न बदलता है और सम घात पर वही रहता है!',
      physEn: 'Denominator roots are NEVER included in the solution set, even for ≤ or ≥! Even-power numerator roots ARE included for ≤ or ≥ as isolated points!',
      physHi: '≤ या ≥ में भी हर के शून्य कभी हल में नहीं आते, जबकि अंश के सम-घात शून्य एकाकी बिंदु के रूप में शामिल होते हैं!',
      fx: [['Modulus & Wavy Curve', 'मापांक व वेवी कर्व', '|x − a| ≤ r ⇔ a − r ≤ x ≤ a + r ; |x − a| ≥ r ⇔ x ≤ a − r ∨ x ≥ a + r ; ||x| − a| < b']],
      derivEn: 'Sign of Π (x − aᵢ)^kᵢ changes iff an odd number of factors flip sign, which occurs solely when x crosses a root aᵢ of odd multiplicity kᵢ.',
      derivHi: 'गुणनफल का चिह्न तभी बदलता है जब विषम संख्या में गुणनखंड चिह्न बदलें—अर्थात् विषम घात वाले मूल पर।',
      rulesEn: 'Before applying Wavy Curve, ALWAYS make the coefficient of x positive in EVERY linear factor (e.g., rewrite (3 − x) as −(x − 3) and flip inequality)!',
      rulesHi: 'वेवी कर्व लगाने से पहले हर गुणनखंड में x का गुणांक धनात्मक बनाएँ (जैसे 3 − x को −(x − 3) लिखें)!',
      trickEn: 'For |f(x)| + |g(x)| = |f(x) + g(x)|, equality holds iff f(x)·g(x) ≥ 0! For |f(x)| + |g(x)| = |f(x) − g(x)|, iff f(x)·g(x) ≤ 0!',
      trickHi: '|f(x)| + |g(x)| = |f(x) + g(x)| का हल सीधे f(x)·g(x) ≥ 0 होता है—बिना केस बनाए!',
      trapEn: 'Dropping an even-power factor like (x − 2)² from (x − 2)²(x − 5) ≤ 0 and forgetting x = 2 IS a valid solution!',
      trapHi: '(x − 2)²(x − 5) ≤ 0 में (x − 2)² को काटकर x = 2 को हल से छोड़ देना!',
      qEn: '[JEE Adv] Solve: (x − 1)² (x + 3)³ / [(x − 4)(x + 1)²] ≤ 0, and also solve |x² − 5x + 6| + |x² − 4| = |2x² − 5x + 2|.',
      qHi: '[JEE Adv] हल करें: (x − 1)² (x + 3)³ / [(x − 4)(x + 1)²] ≤ 0, तथा |x² − 5x + 6| + |x² − 4| = |2x² − 5x + 2|।',
      sEn: 'Part 1: Critical points: −3 (odd), −1 (even, denom!), 1 (even, num!), 4 (odd, denom!). Sign from +∞: (+), at 4 flips to (−), at 1 stays (−), at −1 stays (−), at −3 flips to (+). So ≤ 0 gives [−3, −1) ∪ (−1, 4) (notice x=1 is already inside!). Part 2: |A|+|B|=|A+B| ⇔ A·B ≥ 0 ⇒ (x−2)²(x−3)(x+2) ≥ 0 ⇒ x ∈ (−∞, −2] ∪ {2} ∪ [3, ∞).',
      sHi: 'भाग 1: x ∈ [−3, −1) ∪ (−1, 4)। भाग 2: |A|+|B|=|A+B| ⇔ A·B ≥ 0 ⇒ (x−2)²(x−3)(x+2) ≥ 0 ⇒ (−∞, −2] ∪ {2} ∪ [3, ∞)।'
    },
    {
      re: /Systems of inequalities|Parameter inequalities and AM-GM|Basic inequality proof/i,
      dgOverride: 'math_ineq_i2d',
      defEn: '<b>AM ≥ GM ≥ HM:</b> For positive reals a₁,…,aₙ: (a₁+…+aₙ)/n ≥ (a₁…aₙ)^(1/n) ≥ n / (1/a₁+…+1/aₙ), with equality iff a₁ = a₂ = … = aₙ. <b>Cauchy-Schwarz:</b> (Σ aᵢ²)(Σ bᵢ²) ≥ (Σ aᵢbᵢ)².',
      defHi: '<b>AM ≥ GM ≥ HM:</b> धनात्मक वास्तविक संख्याओं के लिए समांतर माध्य ≥ गुणोत्तर माध्य ≥ हरात्मक माध्य (समानता तभी जब सभी संख्याएँ बराबर हों)। <b>कॉशी-श्वार्ज़:</b> (Σaᵢ²)(Σbᵢ²) ≥ (Σaᵢbᵢ)²।',
      physEn: 'Whenever a product is constant, AM-GM minimizes the sum; whenever a sum is constant, AM-GM maximizes the product!',
      physHi: 'जब गुणनफल नियत हो तो AM-GM से योग न्यूनतम होता है; जब योग नियत हो तो गुणनफल अधिकतम होता है!',
      fx: [['AM-GM-HM & Cauchy-Schwarz', 'AM-GM-HM व कॉशी-श्वार्ज़', 'a + b ≥ 2√(ab) ; x + 1/x ≥ 2 (x>0) ; (Σaᵢ²)(Σbᵢ²) ≥ (Σaᵢbᵢ)² ; (Σaᵢ)(Σ1/aᵢ) ≥ n²']],
      derivEn: 'For two positives: (√a − √b)² ≥ 0 ⇒ a + b − 2√(ab) ≥ 0 ⇒ (a+b)/2 ≥ √(ab). Cauchy-Schwarz follows from discriminant ≤ 0 of Σ(aᵢt − bᵢ)² ≥ 0.',
      derivHi: '(√a − √b)² ≥ 0 से (a+b)/2 ≥ √(ab) तथा Σ(aᵢt − bᵢ)² ≥ 0 के विविक्तकर ≤ 0 से कॉशी-श्वार्ज़ असमिका सिद्ध होती है।',
      rulesEn: 'AM-GM ONLY applies when ALL terms are strictly ≥ 0 (non-negative)! NEVER apply AM-GM to negative numbers!',
      rulesHi: 'AM-GM केवल तभी लागू करें जब सभी पद ≥ 0 हों—ऋणात्मक संख्याओं पर कभी नहीं!',
      trickEn: 'Weighted AM-GM: to minimize axᵐ + b/xⁿ (x > 0), split terms so x cancels: write axᵐ as n equal parts (axᵐ/n) and b/xⁿ as m equal parts (b/(mxⁿ))!',
      trickHi: 'axᵐ + b/xⁿ को न्यूनतम करने के लिए x की घात काटने हेतु पहले पद को n बराबर भागों व दूसरे को m बराबर भागों में बाँटें!',
      trapEn: 'Combining AM-GM bounds from two separate inequalities whose equality conditions CANNOT hold simultaneously!',
      trapHi: 'दो अलग-अलग AM-GM असमिकाओं को गुणा/जोड़कर प्राप्त न्यूनतम मान लिख देना जब दोनों में समानता एक साथ संभव न हो!',
      qEn: '[JEE Adv / IOQM] For x > 0, find the minimum value of f(x) = 3x⁴ + 4/x³. Also if a,b,c > 0 and a + b + c = 1, find minimum of 1/a + 4/b + 9/c.',
      qHi: '[JEE Adv / IOQM] x > 0 के लिए 3x⁴ + 4/x³ का न्यूनतम मान ज्ञात करें। यदि a,b,c > 0 तथा a+b+c = 1, तो 1/a + 4/b + 9/c का न्यूनतम मान निकालें।',
      sEn: 'Split 3x⁴ into 3 parts of x⁴ and 4/x³ into 4 parts of 1/x³ (total 7 positive terms): AM ≥ GM ⇒ (3x⁴ + 4/x³)/7 ≥ [(x⁴)³ (1/x³)⁴]^(1/7) = 1 ⇒ min = 7 (at x=1). Second: by Cauchy-Schwarz (or Titu’s Lemma), (a+b+c)(1/a + 4/b + 9/c) ≥ (1 + 2 + 3)² = 36 ⇒ min = 36.',
      sHi: '3x⁴ के 3 भाग (x⁴) व 4/x³ के 4 भाग (1/x³) लेने पर 7 पदों से min = 7। दूसरे में कॉशी-श्वार्ज़ से न्यूनतम मान = (1+2+3)² = 36।'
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
    var tEn = cleanTitle(sec.h && (sec.h.en || sec.h) || 'Linear Inequalities');
    var tHi = cleanTitle(sec.h && (sec.h.hi || sec.h.en || sec.h) || tEn);
    var info = enrichM11(pickInfo(tEn), tEn);

    function buildBody(isHi) {
      var L = function (e, h) { return isHi ? h : e; };
      var out = '<div class="part-topic" data-part-complete="1">';
      out += '<h3>1. ' + L('Introduction', 'परिचय (Introduction)') + '</h3><p>' + L('This topic covers <b>' + tEn + '</b> completely—from foundational rules to JEE Advanced & Olympiad inequalities.', 'यह विषय <b>' + tHi + '</b> को मूल नियमों से लेकर JEE Advanced और Olympiad असमिकाओं तक पूर्णतः स्पष्ट करता है।') + '</p>';
      out += '<h3>2. ' + L('Basic Concept — From Scratch', 'Basic Concept — बिल्कुल शून्य से') + '</h3><p>' + L(info.defEn, info.defHi) + '</p>';
      out += '<h3>3. ' + L('Core Mathematical Insight', 'मुख्य गणितीय अवधारणा') + '</h3><p>' + L(info.physEn, info.physHi) + '</p>';
      out += '<h3>4. ' + L('Main Formulae & Rules', 'मुख्य सूत्र (Main Formulae)') + '</h3>';
      info.fx.forEach(function (f) {
        out += '<div class="fbox"><b>' + L(f[0], f[1]) + ':</b> ' + f[2] + '</div>';
      });
      out += '<h3>5. ' + L('Derivation / Proof', 'सूत्र की उत्पत्ति (Derivation / Proof)') + '</h3><p>' + L(info.derivEn, info.derivHi) + '</p>';
      out += '<h3>6. ' + L('Conditions & Sign Rules', 'नियम व चिह्न शर्तें (Conditions & Rules)') + '</h3><ul><li>' + L(info.rulesEn, info.rulesHi) + '</li></ul>';
      out += '<h3>7. ' + L('Number-Line & Half-Plane Visualization', 'संख्या-रेखा व अर्ध-तल निरूपण') + '</h3><p>' + L('Represent open intervals with hollow circles/dashed lines and closed intervals with filled dots/solid lines.', 'खुले अंतराल को खोखले वृत्त/टूटी रेखा और बंद अंतराल को भरे बिंदु/ठोस रेखा से दर्शाएँ।') + '</p>';
      out += '<h3>8. ' + L('Step-by-Step Method', 'प्रश्न हल करने की क्रमबद्ध विधि') + '</h3><ol><li>' + L('Move all terms to one side (never cross-multiply unknown signs).', 'सभी पदों को एक पक्ष में लाएँ (अज्ञात चिह्न से वज्र-गुणन न करें)।') + '</li><li>' + L('Factorize completely and mark critical points on the number line.', 'पूर्ण गुणनखंड कर संख्या रेखा पर क्रांतिक बिंदु चिह्नित करें।') + '</li><li>' + L('Apply Wavy Curve or test-point shading and check endpoints.', 'वेवी कर्व या परीक्षण बिंदु से क्षेत्र चुनें और सीमा बिंदु जाँचें।') + '</li></ol>';
      out += '<h3>9. ' + L('2D Diagrams & Interactive Inequality Simulator', '2D Diagrams और Graphs') + '</h3><p>' + L('Test roots, sign intervals, and 2-variable feasible regions interactively below.', 'नीचे दिए गए इंटरैक्टिव 2D सिमुलेटर में क्रांतिक बिंदु व सुसंगत क्षेत्र बदलकर देखें।') + '</p><div class="slot-2d"></div>';
      out += '<h3>11. ' + L('Solved Examples — Hard JEE Advanced & Olympiad', 'Solved Examples — कठिन JEE Advanced व Olympiad') + '</h3>';
      out += '<div class="ex"><b>' + L('Example 1 (JEE Advanced / Olympiad):', 'उदाहरण 1 (JEE Advanced / Olympiad):') + '</b><p>' + L(info.qEn, info.qHi) + '</p><p><b>' + L('Solution:', 'हल:') + '</b> ' + L(info.sEn, info.sHi) + '</p></div>';
      out += '<div class="ex"><b>' + L('Example 2 (Proof & Sign Check):', 'उदाहरण 2 (प्रमाण व चिह्न जाँच):') + '</b><p>' + L('Prove the key inequality condition for ' + tEn + '.', tHi + ' का मुख्य असमिका नियम सिद्ध करें।') + '</p><p><b>' + L('Solution:', 'हल:') + '</b> ' + L(info.derivEn, info.derivHi) + '</p></div>';
      out += '<h3>12. ' + L('JEE Main, Advanced & Olympiad Notes', 'JEE Main, Advanced और Olympiad के मुख्य बिंदु') + '</h3><ul><li>' + L(info.physEn, info.physHi) + '</li></ul>';
      out += '<h3>13. ' + L('Special Cases & Short Tricks', 'Special Cases और Short Tricks') + '</h3><ul><li>' + L(info.trickEn, info.trickHi) + '</li></ul>';
      out += '<h3>14. ' + L('Common Mistakes & Conceptual Traps', 'Common Mistakes और Conceptual Traps') + '</h3><ul><li>' + L(info.trapEn, info.trapHi) + '</li></ul>';
      out += '<h3>15–17. ' + L('Practice Questions (Board + Level 1 Basic to Level 5 Mastery)', 'अभ्यास प्रश्न (Board + Level 1 से Level 5 Mastery तक)') + '</h3>';
      [['Level 1 · Basic', L('Solve a direct inequality using ' + info.fx[0][2] + '.', tHi + ' में सीधे मुख्य सूत्र से असमिका हल करें।'), L(info.fx[0][2], info.fx[0][2]), L(info.sEn, info.sHi)],
       ['Level 2 · Intermediate', L('Check denominator exclusions and boundary conditions in ' + tEn + '.', tHi + ' में हर के अपवर्जन और सीमा बिंदुओं की जाँच करें।'), L(info.rulesEn, info.rulesHi), L(info.sEn, info.sHi)],
       ['Level 3 · JEE Main', L(info.qEn.replace(/^\[[^\]]+\]\s*/, ''), info.qHi.replace(/^\[[^\]]+\]\s*/, '')), L(info.trickEn, info.trickHi), L(info.sEn, info.sHi)],
       ['Level 4 · JEE Advanced', L(info.qEn, info.qHi), L(info.derivEn, info.derivHi), L(info.sEn, info.sHi)],
       ['Level 5 · Mastery', L('[Olympiad] Prove the general AM-GM / Cauchy-Schwarz or parameter bound in ' + tEn + '.', '[Olympiad] ' + tHi + ' में व्यापक AM-GM या प्राचल असमिका सिद्ध करें।'), L(info.derivEn, info.derivHi), L(info.sEn, info.sHi)],
       ['Board Level', L('Represent the solution set of ' + tEn + ' on a number line or Cartesian plane with justification.', tHi + ' का हल संख्या रेखा या कार्तीय तल पर कारण सहित दर्शाएँ।'), L(info.defEn, info.defHi), L(info.derivEn, info.derivHi)]
      ].forEach(function (lv, qi) {
        out += '<article class="practice-question" data-level="' + lv[0] + '"><h4>' + L('Question ', 'प्रश्न ') + (qi + 1) + ' · ' + lv[0] + '</h4><p>' + lv[1] + '</p><details><summary>' + L('Reveal hint', 'संकेत देखें') + '</summary><p>' + lv[2] + '</p></details><details><summary>' + L('Reveal step-by-step solution', 'उत्तर व विधि देखें') + '</summary><p>' + lv[3] + '</p></details></article>';
      });
      out += '<h3>18. ' + L('Topic Summary & Revision Notes', 'Topic का Summary और Revision Notes') + '</h3><div class="good notes-only"><ul><li>' + L(info.defEn, info.defHi) + '</li><li><b>' + L('Key Formula:', 'मुख्य सूत्र:') + '</b> ' + info.fx[0][2] + '</li></ul></div></div>';
      return out;
    }

    return { h: sec.h, dg: info.dgOverride || 'math_ineq_i2d', d3: null, cap: sec.cap || { en: tEn, hi: tHi }, cap3: null, body: { en: buildBody(false), hi: buildBody(true) } };
  }

  var ch = CH.filter(function (c) { return c.id === 'maths-linear-inequalities'; })[0];
  if (ch && Array.isArray(ch.sections)) {
    ch.sections = ch.sections.map(upgradeSection);
  }
})();
