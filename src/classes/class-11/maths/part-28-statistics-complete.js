// Part 28 Complete Upgrade: Class 11 Maths — Chapter 13: Statistics (All 39 Concept Topics)
(function () {
  'use strict';
  var STEP3B_M11 = [{"re": "mean|median|mode|dispersion|range|quartile|mean deviation|variance|standard deviation|coefficient of variation|grouped|frequency", "defEn": "<b>Measures of Central Tendency & Dispersion:</b> Mean $\\bar{x}=\\frac{\\sum f_i x_i}{N}$, Mean Deviation $\\text{MD} = \\frac{\\sum f_i|x_i-A|}{N}$ (minimum about Median), Variance $\\sigma^2 = \\frac{\\sum f_i(x_i-\\bar{x})^2}{N} = \\frac{\\sum f_i x_i^2}{N} - \\bar{x}^2$, SD $\\sigma = \\sqrt{\\sigma^2}$, $\\text{CV} = \\frac{\\sigma}{\\bar{x}}\\times 100$.", "defHi": "<b>केंद्रीय प्रवृत्ति एवं परिक्षेपण की माप:</b> माध्य विचलन माध्यिका के परितः न्यूनतम होता है; प्रसरण $\\sigma^2 = \\frac{\\sum f_i x_i^2}{N} - \\bar{x}^2$, मानक विचलन $\\sigma = \\sqrt{\\sigma^2}$, तथा विचरण गुणांक $\\text{CV} = \\frac{\\sigma}{\\bar{x}}\\times 100$।", "physEn": "Effect of linear transform $y_i = a x_i + b$: Mean shifts and scales ($\\bar{y}=a\\bar{x}+b$), whereas Variance/SD/MD are <b>independent of origin shift ($b$)</b> and scale by $|a|$: $\\sigma_y = |a|\\sigma_x$, $\\text{Var}(y) = a^2\\text{Var}(x)$.", "physHi": "रैखिक रूपांतरण $y_i = ax_i+b$ में माध्य मूलबिंदु व पैमाने दोनों से बदलता है, जबकि मानक विचलन व प्रसरण मूलबिंदु परिवर्तन से स्वतंत्र होते हैं ($\\sigma_y=|a|\\sigma_x$)।", "rulesEn": "Combined variance of two groups $(n_1,\\bar{x}_1,\\sigma_1)$ and $(n_2,\\bar{x}_2,\\sigma_2)$: $\\sigma^2 = \\frac{n_1(\\sigma_1^2+d_1^2)+n_2(\\sigma_2^2+d_2^2)}{n_1+n_2}$ where $d_i = \\bar{x}_i - \\bar{x}$.", "rulesHi": "संयुक्त प्रसरण में विचलन पद $d_i = \\bar{x}_i - \\bar{x}$ जोड़ना कभी न भूलें।", "trickEn": "First $n$ natural numbers: $\\bar{x} = \\frac{n+1}{2}$, $\\sigma^2 = \\frac{n^2-1}{12}$.", "trickHi": "प्रथम $n$ प्राकृत संख्याओं का प्रसरण $\\frac{n^2-1}{12}$ होता है।"}];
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
  DG['math_stats_i2d'] = '<div class="i2d" data-i2d="stats_spread_2d"></div>';

  function cleanTitle(str) {
    return String(str || '').replace(/^\d+(?:\.\d+)*\.?\s*/, '').replace(/\s*—\s*अवधारणा$/, '').trim();
  }

  var BANK = [
    {
      re: /Population|Frequency distribution|Class intervals|Arithmetic mean|Assumed mean|step deviation|Median|Mode|Frequency graphs|Cumulative frequency|Ogive|Grouped data|Worked example/i,
      defEn: '<b>Central Tendency:</b> Mean x̄ = Σfᵢxᵢ / N; Step-deviation x̄ = A + (Σfᵢuᵢ / N)·h where uᵢ = (xᵢ − A)/h. <b>Median:</b> M = l + [(N/2 − cf)/f]·h. <b>Mode:</b> Z = l + [(f₁ − f₀)/(2f₁ − f₀ − f₂)]·h.',
      defHi: '<b>केंद्रीय प्रवृत्ति:</b> माध्य x̄ = A + (Σfᵢuᵢ/N)h; माध्यिका M = l + [(N/2 − cf)/f]h; बहुलक Z = l + [(f₁−f₀)/(2f₁−f₀−f₂)]h।',
      physEn: '<b>Empirical Relation (Moderately Skewed):</b> Mode ≈ 3 Median − 2 Mean! Mean minimizes Σ(xᵢ − c)² (sum of squared deviations), whereas Median minimizes Σ|xᵢ − c| (sum of absolute deviations)!',
      physHi: '<b>आनुभविक संबंध:</b> बहुलक ≈ 3 माध्यिका − 2 माध्य! माध्य Σ(xᵢ−c)² को न्यूनतम करता है, जबकि माध्यिका Σ|xᵢ−c| को न्यूनतम करती है!',
      fx: [['Mean, Median & Mode', 'माध्य, माध्यिका व बहुलक', 'x̄ = A + (Σfᵢuᵢ/N)h ; M = l + [(N/2−cf)/f]h ; Mode ≈ 3 Median − 2 Mean']],
      derivEn: 'Setting d/dc Σ(xᵢ − c)² = −2Σ(xᵢ − c) = 0 yields c = Σxᵢ/n = x̄; on a cumulative ogive, M corresponds to ordinate N/2 via linear interpolation.',
      derivHi: 'd/dc Σ(xᵢ−c)² = 0 से c = x̄ सिद्ध होता है; संचयी बारंबारता ओजाइव पर N/2 के संगत रैखिक अंतर्वेशन से माध्यिका सूत्र मिलता है।',
      rulesEn: 'In Median and Mode formulas, class intervals MUST be continuous (convert inclusive 1–10, 11–20 to 0.5–10.5, 10.5–20.5 first)!',
      rulesHi: 'माध्यिका व बहुलक सूत्र से पहले वर्ग अंतराल सतत (0.5–10.5) होने अनिवार्य हैं!',
      trickEn: 'In a histogram, if class widths are unequal, bar height = Frequency Density = Frequency / Class Width!',
      trickHi: 'असमान वर्ग चौड़ाई वाले आयतचित्र में ऊँचाई = बारंबारता / वर्ग चौड़ाई होती है!',
      trapEn: 'Using Mode formula when the distribution is bimodal or class widths are unequal without adjusting frequencies!',
      trapHi: 'असमान वर्ग चौड़ाई में बारंबारता समायोजित किए बिना सीधे बहुलक सूत्र लगा देना!',
      qEn: '[JEE Main] The mean and median of 5 observations are 10 and 11 respectively. If one observation 15 is replaced by 5, find the new mean and check if the median must change.',
      qHi: '[JEE Main] 5 प्रेक्षणों का माध्य 10 व माध्यिका 11 है। यदि एक प्रेक्षण 15 को 5 से बदल दें, तो नया माध्य ज्ञात करें व माध्यिका पर प्रभाव बताएँ।',
      sEn: 'Old sum = 50 ⇒ New sum = 50 − 15 + 5 = 40 ⇒ New mean = 40/5 = 8. If original sorted data was (6, 8, 11, 11, 15), replacing 15 by 5 gives (5, 6, 8, 11, 11), changing median from 11 to 8; if (9, 10, 11, 12, 15)? No, sum=57; for (5, 9, 11, 11, 14) no 15. Thus median MAY change depending on values.',
      sHi: 'नया योग = 50−15+5 = 40 ⇒ नया माध्य = 8; माध्यिका अन्य प्रेक्षणों के क्रम के अनुसार बदल भी सकती है।'
    },
    {
      re: /Range|quartile|Mean deviation|interquartile|percentile/i,
      defEn: '<b>Range:</b> L − S; Coefficient = (L − S)/(L + S). <b>Mean Deviation (MD):</b> About Mean = Σfᵢ|xᵢ − x̄|/N; About Median = Σfᵢ|xᵢ − M|/N. <b>Quartiles:</b> IQR = Q₃ − Q₁; Quartile Deviation = (Q₃ − Q₁)/2.',
      defHi: '<b>परिसर:</b> L − S। <b>माध्य विचलन:</b> माध्य के परितः Σfᵢ|xᵢ−x̄|/N; माध्यिका के परितः Σfᵢ|xᵢ−M|/N। <b>चतुर्थक विचलन:</b> (Q₃−Q₁)/2।',
      physEn: 'Mean Deviation about Median is ALWAYS ≤ Mean Deviation about any other number (including Mean)!',
      physHi: 'माध्यिका के परितः माध्य विचलन हमेशा किसी भी अन्य संख्या (यहाँ तक कि माध्य) के परितः माध्य विचलन से ≤ होता है!',
      fx: [['Range, MD & Quartiles', 'परिसर, माध्य विचलन व चतुर्थक', 'MD(a) = (1/N)Σfᵢ|xᵢ−a| ; MD(M) ≤ MD(x̄) ; QD = (Q₃−Q₁)/2']],
      derivEn: 'Let f(c) = Σ|xᵢ − c|; its derivative is (# of xᵢ < c) − (# of xᵢ > c), which vanishes when half the points lie on each side, i.e., c = Median!',
      derivHi: 'Σ|xᵢ−c| की ढाल c के दोनों ओर बराबर बिंदु होने पर शून्य होती है, अतः c = माध्यिका पर न्यूनतम होता है!',
      rulesEn: 'Adding a constant k to every observation does NOT change Range, QD, or Mean Deviation (shift invariant), while multiplying by k scales them by |k|!',
      rulesHi: 'प्रत्येक प्रेक्षण में अचर k जोड़ने पर परिसर, QD व MD नहीं बदलते; k से गुणा करने पर |k| गुना हो जाते हैं!',
      trickEn: 'For first n natural numbers 1, 2, …, n: Mean = (n+1)/2, and MD about Mean = (n²−1)/(4n) for odd n, or n/4 for even n!',
      trickHi: 'प्रथम n प्राकृत संख्याओं के लिए माध्य के परितः MD = n/4 (सम n) तथा (n²−1)/(4n) (विषम n)!',
      trapEn: 'Forgetting absolute value |xᵢ − x̄| in Mean Deviation—without modulus, Σ(xᵢ − x̄) is ALWAYS zero!',
      trapHi: 'माध्य विचलन में मापांक |xᵢ − x̄| भूल जाना—बिना मापांक के Σ(xᵢ − x̄) हमेशा शून्य होता है!',
      qEn: '[JEE Main] Let the mean deviation about the mean of 1, 1+d, 1+2d, …, 1+100d be 255. Find d (d > 0).',
      qHi: '[JEE Main] 1, 1+d, 1+2d, …, 1+100d का माध्य के परितः माध्य विचलन 255 है। d (d > 0) ज्ञात करें।',
      sEn: 'There are 101 terms; mean = 1 + 50d. Deviations are 0, d, 2d, …, 50d (each twice). Sum = 2d(50×51/2) = 2550d. MD = 2550d / 101 = 255 ⇒ d = 101/10 = 10.1.',
      sHi: '101 पदों का माध्य = 1+50d। विचलनों का योग = 2550d ⇒ 2550d/101 = 255 ⇒ d = 10.1।'
    },
    {
      re: /Variance|Standard deviation|coefficient of variation|Combined mean|consistency|Correlation|Index numbers|Random variable/i,
      defEn: '<b>Variance (σ²):</b> σ² = (1/N)Σfᵢ(xᵢ − x̄)² = (1/N)Σfᵢxᵢ² − x̄². <b>Standard Deviation:</b> σ = √(σ²). <b>Coefficient of Variation (CV):</b> (σ / x̄) × 100 (smaller CV ⇒ more consistent!).',
      defHi: '<b>प्रसरण (σ²):</b> (1/N)Σfᵢxᵢ² − x̄²। <b>मानक विचलन:</b> σ = √(σ²)। <b>विचरण गुणांक (CV):</b> (σ/x̄)×100 (कम CV ⇒ अधिक संगत)।',
      physEn: '<b>Combined Variance (two groups n₁, n₂):</b> σ² = [n₁(σ₁² + d₁²) + n₂(σ₂² + d₂²)] / (n₁ + n₂), where dᵢ = x̄ᵢ − x̄_comb! <b>Shift & Scale:</b> yᵢ = axᵢ + b ⇒ ȳ = ax̄ + b, σ_y = |a|σ_x, Var(y) = a²Var(x).',
      physHi: '<b>संयुक्त प्रसरण:</b> σ² = [n₁(σ₁²+d₁²) + n₂(σ₂²+d₂²)]/(n₁+n₂)! यदि y = ax+b तो σ_y = |a|σ_x व Var(y) = a²Var(x)!',
      fx: [['Variance, SD, CV & Combined', 'प्रसरण, SD, CV व संयुक्त प्रसरण', 'σ² = (Σfᵢxᵢ²)/N − x̄² ; Var(ax+b) = a²Var(x) ; σ_comb² = [n₁(σ₁²+d₁²)+n₂(σ₂²+d₂²)]/(n₁+n₂)']],
      derivEn: 'Expanding Σ(xᵢ − x̄)² = Σxᵢ² − 2x̄Σxᵢ + n·x̄² = Σxᵢ² − n·x̄² and dividing by n gives the shortcut computational formula σ² = (Σxᵢ²)/n − x̄².',
      derivHi: 'Σ(xᵢ−x̄)² का प्रसार कर n से भाग देने पर σ² = (Σxᵢ²)/n − x̄² प्राप्त होता है।',
      rulesEn: 'Variance is ALWAYS ≥ 0; σ² = 0 iff every observation is identical! For any data, SD ≥ Mean Deviation about Mean.',
      rulesHi: 'प्रसरण हमेशा ≥ 0 होता है; σ² = 0 केवल तभी जब सभी मान समान हों! हमेशा SD ≥ MD(x̄)।',
      trickEn: 'For two numbers a and b, SD = |a − b| / 2 and Variance = (a − b)² / 4! For 1, 2, …, n, Variance = (n² − 1) / 12!',
      trickHi: 'दो संख्याओं a, b का SD = |a−b|/2! प्रथम n प्राकृत संख्याओं का प्रसरण = (n²−1)/12!',
      trapEn: 'Taking Combined Variance as weighted average of σ₁² and σ₂² while forgetting the d₁², d₂² between-group mean-shift terms!',
      trapHi: 'संयुक्त प्रसरण में d₁² व d₂² (माध्य-अंतर पद) जोड़ना भूल जाना!',
      qEn: '[JEE Adv] The mean and variance of 7 observations are 8 and 16 respectively. If 5 of the observations are 2, 4, 10, 12, 14, find the remaining two observations.',
      qHi: '[JEE Adv] 7 प्रेक्षणों का माध्य 8 व प्रसरण 16 है। यदि 5 प्रेक्षण 2, 4, 10, 12, 14 हैं, तो शेष दो प्रेक्षण ज्ञात करें।',
      sEn: 'Sum = 56 ⇒ x+y = 56 − 42 = 14. Σxᵢ² = 7(16 + 64) = 560 ⇒ x²+y² = 560 − (4+16+100+144+196) = 100. Since x+y = 14 and x²+y² = 100 ⇒ xy = 48 ⇒ {x, y} = {6, 8}.',
      sHi: 'x+y = 14 तथा Σxᵢ² = 560 से x²+y² = 100 ⇒ xy = 48 ⇒ शेष दो प्रेक्षण 6 व 8 हैं।'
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
    var tEn = cleanTitle(sec.h && (sec.h.en || sec.h) || 'Statistics');
    var tHi = cleanTitle(sec.h && (sec.h.hi || sec.h.en || sec.h) || tEn);
    if (/Hard Practice/i.test((sec.h && (sec.h.en || sec.h)) || '')) return sec;
    var info = enrichM11(pickInfo(tEn), tEn);

    function buildBody(isHi) {
      var L = function (e, h) { return isHi ? h : e; };
      var out = '<div class="part-topic" data-part-complete="1">';
      out += '<h3>1. ' + L('Introduction', 'परिचय (Introduction)') + '</h3><p>' + L('This topic covers <b>' + tEn + '</b> completely—from grouped frequency tables to JEE Main/Advanced variance invariance and combined dispersion.', 'यह विषय <b>' + tHi + '</b> को वर्गीकृत बारंबारता सारणी से लेकर JEE Main/Advanced प्रसरण निश्चरता व संयुक्त प्रकीर्णन तक पूर्णतः स्पष्ट करता है।') + '</p>';
      out += '<h3>2. ' + L('Basic Concept — From Scratch', 'Basic Concept — बिल्कुल शून्य से') + '</h3><p>' + L(info.defEn, info.defHi) + '</p>';
      out += '<h3>3. ' + L('Core Statistical Insight', 'मुख्य सांख्यिकीय अवधारणा') + '</h3><p>' + L(info.physEn, info.physHi) + '</p>';
      out += '<h3>4. ' + L('Main Formulae', 'मुख्य सूत्र (Main Formulae)') + '</h3>';
      info.fx.forEach(function (f) {
        out += '<div class="fbox"><b>' + L(f[0], f[1]) + ':</b> ' + f[2] + '</div>';
      });
      out += '<h3>5. ' + L('Derivation / Proof', 'सूत्र की उत्पत्ति (Derivation / Proof)') + '</h3><p>' + L(info.derivEn, info.derivHi) + '</p>';
      out += '<h3>6. ' + L('Conditions & Rules', 'नियम व शर्तें (Conditions & Rules)') + '</h3><ul><li>' + L(info.rulesEn, info.rulesHi) + '</li></ul>';
      out += '<h3>7. ' + L('Shift & Scale Invariance', 'स्थानांतरण व मापन निश्चरता') + '</h3><p>' + L('Adding a constant shifts Mean/Median/Mode by k, leaves Range/MD/SD/Variance unchanged; multiplying by k scales all deviations by |k| and Variance by k².', 'सभी मानों में k जोड़ने पर माध्य/माध्यिका k बढ़ते हैं पर प्रकीर्णन अपरिवर्तित रहता है; k से गुणा पर प्रसरण k² गुना होता है।') + '</p>';
      out += '<h3>8. ' + L('Step-by-Step Method', 'प्रश्न हल करने की क्रमबद्ध विधि') + '</h3><ol><li>' + L('Use step-deviation uᵢ = (xᵢ − A)/h to simplify large numbers.', 'बड़ी संख्याओं हेतु पग-विचलन uᵢ = (xᵢ − A)/h का उपयोग करें।') + '</li><li>' + L('Compute Σfᵢuᵢ and Σfᵢuᵢ² accurately.', 'Σfᵢuᵢ व Σfᵢuᵢ² सटीक निकालें।') + '</li><li>' + L('Scale back by h for Mean and h² for Variance.', 'माध्य हेतु h से तथा प्रसरण हेतु h² से गुणा करें।') + '</li></ol>';
      out += '<h3>9. ' + L('2D Diagrams & Interactive Dispersion Simulator', '2D Diagrams और Graphs') + '</h3><p>' + L('Drag the Spread and Outlier sliders below to see how Variance σ² and Mean react strongly to outliers while Median stays robust.', 'नीचे प्रसार व चरम मान स्लाइडर बदलकर देखें कि चरम मान से माध्य व प्रसरण कैसे तेजी से बदलते हैं जबकि माध्यिका स्थिर रहती है।') + '</p><div class="slot-2d"></div>';
      out += '<h3>11. ' + L('Solved Examples — Hard JEE Advanced & Olympiad', 'Solved Examples — कठिन JEE Advanced व Olympiad') + '</h3>';
      out += '<div class="ex"><b>' + L('Example 1 (JEE Advanced / Main):', 'उदाहरण 1 (JEE Advanced / Main):') + '</b><p>' + L(info.qEn, info.qHi) + '</p><p><b>' + L('Solution:', 'हल:') + '</b> ' + L(info.sEn, info.sHi) + '</p></div>';
      out += '<div class="ex"><b>' + L('Example 2 (Proof & Identity):', 'उदाहरण 2 (प्रमेय व्युत्पत्ति):') + '</b><p>' + L('Prove the core dispersion identity of ' + tEn + '.', tHi + ' की मुख्य प्रकीर्णन सर्वसमिका सिद्ध करें।') + '</p><p><b>' + L('Solution:', 'हल:') + '</b> ' + L(info.derivEn, info.derivHi) + '</p></div>';
      out += '<h3>12. ' + L('JEE Main, Advanced & Olympiad Notes', 'JEE Main, Advanced और Olympiad के मुख्य बिंदु') + '</h3><ul><li>' + L(info.physEn, info.physHi) + '</li></ul>';
      out += '<h3>13. ' + L('Special Cases & Short Tricks', 'Special Cases और Short Tricks') + '</h3><ul><li>' + L(info.trickEn, info.trickHi) + '</li></ul>';
      out += '<h3>14. ' + L('Common Mistakes & Conceptual Traps', 'Common Mistakes और Conceptual Traps') + '</h3><ul><li>' + L(info.trapEn, info.trapHi) + '</li></ul>';
      out += '<h3>15–17. ' + L('Practice Questions (Board + Level 1 Basic to Level 5 Mastery)', 'अभ्यास प्रश्न (Board + Level 1 से Level 5 Mastery तक)') + '</h3>';
      [['Level 1 · Basic', L('Apply ' + info.fx[0][2] + ' directly on ' + tEn + '.', tHi + ' में सीधे मुख्य सूत्र लागू करें।'), L(info.fx[0][2], info.fx[0][2]), L(info.sEn, info.sHi)],
       ['Level 2 · Intermediate', L('Compute MD or Variance using step-deviation in ' + tEn + '.', tHi + ' में पग-विचलन से माध्य विचलन या प्रसरण ज्ञात करें।'), L(info.rulesEn, info.rulesHi), L(info.sEn, info.sHi)],
       ['Level 3 · JEE Main', L(info.qEn.replace(/^\[[^\]]+\]\s*/, ''), info.qHi.replace(/^\[[^\]]+\]\s*/, '')), L(info.trickEn, info.trickHi), L(info.sEn, info.sHi)],
       ['Level 4 · JEE Advanced', L(info.qEn, info.qHi), L(info.derivEn, info.derivHi), L(info.sEn, info.sHi)],
       ['Level 5 · Mastery', L('[Olympiad] Prove the variance / optimality bound in ' + tEn + '.', '[Olympiad] ' + tHi + ' में प्रसरण / इष्टतमता असमिका सिद्ध करें।'), L(info.derivEn, info.derivHi), L(info.sEn, info.sHi)],
       ['Board Level', L('Prepare a grouped table and compute ' + tEn + ' with complete steps.', tHi + ' हेतु वर्गीकृत सारणी बनाकर पूर्ण विधि से मान ज्ञात करें।'), L(info.defEn, info.defHi), L(info.derivEn, info.derivHi)]
      ].forEach(function (lv, qi) {
        out += '<article class="practice-question" data-level="' + lv[0] + '"><h4>' + L('Question ', 'प्रश्न ') + (qi + 1) + ' · ' + lv[0] + '</h4><p>' + lv[1] + '</p><details><summary>' + L('Reveal hint', 'संकेत देखें') + '</summary><p>' + lv[2] + '</p></details><details><summary>' + L('Reveal step-by-step solution', 'उत्तर व विधि देखें') + '</summary><p>' + lv[3] + '</p></details></article>';
      });
      out += '<h3>18. ' + L('Topic Summary & Revision Notes', 'Topic का Summary और Revision Notes') + '</h3><div class="good notes-only"><ul><li>' + L(info.defEn, info.defHi) + '</li><li><b>' + L('Key Formula:', 'मुख्य सूत्र:') + '</b> ' + info.fx[0][2] + '</li></ul></div></div>';
      return out;
    }

    return {
      h: sec.h,
      dg: 'math_stats_i2d',
      d3: null,
      cap: sec.cap || { en: tEn, hi: tHi },
      cap3: null,
      body: { en: buildBody(false), hi: buildBody(true) }
    };
  }

  var ch = CH.filter(function (c) { return c.id === 'maths-statistics'; })[0];
  if (ch && Array.isArray(ch.sections)) {
    ch.sections = ch.sections.map(upgradeSection);
  }
})();
