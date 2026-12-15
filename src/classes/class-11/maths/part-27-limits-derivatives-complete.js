// Part 27 Complete Upgrade: Class 11 Maths — Chapter 12: Limits and Derivatives (All 42 Concept Topics)
(function () {
  'use strict';
  var STEP3B_M11 = [{"re": "limit|sandwich|squeeze|lhl|rhl|algebraic|trigonometric|exponential|logarithmic|infinity", "defEn": "<b>Limits & Standard Forms:</b> $\\lim_{x\\to a} f(x) = L \\iff \\text{LHL} = \\text{RHL} = L$. Standard limits: $\\lim_{x\\to 0}\\frac{\\sin x}{x}=1$, $\\lim_{x\\to 0}\\frac{\\tan x}{x}=1$, $\\lim_{x\\to 0}\\frac{e^x-1}{x}=1$, $\\lim_{x\\to 0}\\frac{\\ln(1+x)}{x}=1$, $\\lim_{x\\to a}\\frac{x^n-a^n}{x-a}=na^{n-1}$.", "defHi": "<b>सीमाएँ एवं मानक रूप:</b> सीमा विद्यमान होने के लिए $\\text{LHL} = \\text{RHL} = L$ होना आवश्यक है; $\\lim_{x\\to 0}\\frac{\\sin x}{x}=1$, $\\lim_{x\\to 0}\\frac{e^x-1}{x}=1$, $\\lim_{x\\to 0}\\frac{\\ln(1+x)}{x}=1$।", "physEn": "Sandwich (Squeeze) theorem: if $g(x)\\le f(x)\\le h(x)$ near $a$ and $\\lim g = \\lim h = L$, then $\\lim f = L$.", "physHi": "सैंडविच प्रमेय: यदि $g(x)\\le f(x)\\le h(x)$ और दोनों सिरों की सीमा $L$ हो, तो मध्य फलन की सीमा भी $L$ होती है।", "rulesEn": "Angles in $\\frac{\\sin x}{x}\\to 1$ MUST be in radians! Always check one-sided limits for $\\lfloor x\\rfloor, |x|, 1/x$.", "rulesHi": "$\\frac{\\sin x}{x}\\to 1$ में कोण सदैव रेडियन में होना चाहिए; $\\lfloor x\\rfloor$ व $|x|$ पर एकपक्षीय सीमाएँ अलग निकालें।", "trickEn": "For $1^\\infty$ form, $\\lim [f(x)]^{g(x)} = \\exp(\\lim [f(x)-1]g(x))$.", "trickHi": "$1^\\infty$ रूप में $\\exp(\\lim [f(x)-1]g(x))$ सूत्र सीधे मान देता है।"}, {"re": "derivative|first principle|product|quotient|chain|implicit|tangent|differentiab", "defEn": "<b>Derivatives & Differentiation Rules:</b> $f'(x) = \\lim_{h\\to 0}\\frac{f(x+h)-f(x)}{h}$ measures instantaneous rate of change and tangent slope. Rules: $(uv)'=u'v+uv'$, $(u/v)'=\\frac{u'v-uv'}{v^2}$, chain rule $\\frac{d}{dx}f(g(x))=f'(g(x))g'(x)$.", "defHi": "<b>अवकलज एवं अवकलन नियम:</b> प्रथम सिद्धांत $f'(x) = \\lim_{h\\to 0}\\frac{f(x+h)-f(x)}{h}$ स्पर्श रेखा की ढाल देता है; गुणन, भागफल व शृंखला नियम लागू होते हैं।", "physEn": "Differentiability at $a$ requires LHD $= $ RHD (finite), which implies continuity at $a$, though continuity alone does not guarantee differentiability (e.g. $|x|$ at $0$).", "physHi": "अवकलनीयता (LHD = RHD) से सांतत्य सिद्ध होता है, परंतु सांतत्य से अवकलनीयता आवश्यक नहीं (जैसे $|x|$)।", "rulesEn": "Never apply derivative formulas across a jump or corner point without checking one-sided derivatives.", "rulesHi": "कोने या असंतत बिंदु पर सीधे सूत्र न लगाकर बायाँ व दायाँ अवकलज जाँचें।", "trickEn": "Logarithmic differentiation simplifies $[f(x)]^{g(x)}$ and multi-factor products.", "trickHi": "लघुगणकीय अवकलन $[f(x)]^{g(x)}$ को सरल बनाता है।"}];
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
  DG['math_limit_i2d'] = '<div class="i2d" data-i2d="calc_limit_deriv_2d"></div>';

  function cleanTitle(str) {
    return String(str || '').replace(/^\d+(?:\.\d+)*\.?\s*/, '').replace(/\s*—\s*अवधारणा$/, '').trim();
  }

  var BANK = [
    {
      re: /Limit: numerical|Direct substitution|factorization|rationalization|Left-hand and right-hand|Infinite limits|Continuity/i,
      defEn: '<b>Limit lim(x→a) f(x) = L:</b> Exists iff <b>LHL = RHL = L</b> (finite), independent of f(a). <b>7 Indeterminate Forms:</b> 0/0, ∞/∞, ∞−∞, 0×∞, 1^∞, 0^0, ∞^0. <b>Algebraic Methods:</b> Factorization, Rationalization, Standard Expansion, Sandwich Theorem.',
      defHi: '<b>सीमा lim(x→a) f(x) = L:</b> अस्तित्व तभी जब <b>LHL = RHL = L</b> (परिमित)। <b>7 अनिर्धार्य रूप:</b> 0/0, ∞/∞, ∞−∞, 0×∞, 1^∞, 0^0, ∞^0।',
      physEn: '<b>Sandwich (Squeeze) Theorem:</b> If g(x) ≤ f(x) ≤ h(x) near a and lim g(x) = lim h(x) = L, then lim f(x) = L! Essential for greatest integer [x], {x}, and oscillatory sin(1/x) limits.',
      physHi: '<b>सैंडविच प्रमेय:</b> यदि g(x) ≤ f(x) ≤ h(x) और lim g = lim h = L, तो lim f = L! [x] व sin(1/x) प्रश्नों में अत्यंत उपयोगी।',
      fx: [['Existence, Continuity & Sandwich', 'सीमा अस्तित्व व सांतत्य', 'LHL = RHL = L ; Continuous: LHL = RHL = f(a) ; (aⁿ − xⁿ)/(a − x) → n·aⁿ⁻¹']],
      derivEn: 'Factorizing (x − a) cancels the 0/0 removable hole without altering f(x) for x ≠ a; for radicals, multiply numerator and denominator by the conjugate.',
      derivHi: 'गुणनखंड (x−a) काटने से x≠a पर फलन का मान बदले बिना 0/0 छिद्र हट जाता है; करणी में संयुग्मी से गुणा करें।',
      rulesEn: 'For 1^∞ form lim f(x)^g(x) where f→1 and g→∞: the limit ALWAYS equals exp(lim g(x)·[f(x) − 1])!',
      rulesHi: '1^∞ रूप lim f(x)^g(x) हेतु सीधा सूत्र: exp(lim g(x)·[f(x) − 1])!',
      trickEn: 'In rational limits as x → ∞, compare highest powers of x; for √(ax²+bx+c) − √(ax²+px+q) as x → +∞, answer is directly (b − p)/(2√a)!',
      trickHi: 'x → +∞ पर √(ax²+bx+c) − √(ax²+px+q) का मान सीधे (b − p)/(2√a) होता है!',
      trapEn: 'Assuming lim(x→0) [sin x / x] = 1 when [·] is greatest integer! Since sin x < x for x > 0, (sin x)/x < 1 ⇒ [(sin x)/x] = 0!',
      trapHi: '[(sin x)/x] की सीमा को 1 लिख देना! x > 0 पर sin x < x होने से [(sin x)/x] = 0 होता है!',
      qEn: '[JEE Adv] Evaluate L = lim(x→0) [ (1 − cos 2x)(3 + cos x) / (x tan 4x) ] and find α if lim(x→∞) ((x²+5x+3)/(x²+x+2))^x = e^α.',
      qHi: '[JEE Adv] L = lim(x→0) [(1−cos 2x)(3+cos x)/(x tan 4x)] तथा lim(x→∞) ((x²+5x+3)/(x²+x+2))^x = e^α में α ज्ञात करें।',
      sEn: 'First: (2sin²x)(3+cos x)/(x·4x·(tan 4x/4x)) → 2(1)²(4)/4 = 2. Second (1^∞): α = lim(x→∞) x·[(4x+1)/(x²+x+2)] = 4.',
      sHi: 'प्रथम: (2sin²x)(4)/(4x²) → 2। द्वितीय (1^∞): α = lim x·(4x+1)/(x²+x+2) = 4।'
    },
    {
      re: /trigonometric limits|exponential and logarithmic|L’Hôpital|L'Hôpital/i,
      defEn: '<b>Standard Limits (x → 0):</b> sin x / x = 1, tan x / x = 1, (1 − cos x)/x² = 1/2, (eˣ − 1)/x = 1, (aˣ − 1)/x = ln a, ln(1+x)/x = 1, (1+x)^(1/x) = e.',
      defHi: '<b>मानक सीमाएँ (x → 0):</b> sin x/x = 1, tan x/x = 1, (1−cos x)/x² = 1/2, (eˣ−1)/x = 1, ln(1+x)/x = 1।',
      physEn: '<b>Taylor Expansions (near x = 0):</b> sin x = x − x³/6 + …, cos x = 1 − x²/2 + x⁴/24 − …, tan x = x + x³/3 + …, eˣ = 1 + x + x²/2 + …, ln(1+x) = x − x²/2 + …',
      physHi: '<b>टेलर प्रसार (x→0):</b> sin x = x − x³/6, cos x = 1 − x²/2 + x⁴/24, tan x = x + x³/3, eˣ = 1 + x + x²/2।',
      fx: [['Trig, Exp & L’Hôpital Limits', 'त्रिकोणमितीय व चरघातांकी सीमा', 'sin x/x→1 ; (1−cos x)/x²→1/2 ; (eˣ−1)/x→1 ; L’Hôpital (0/0, ∞/∞): lim f/g = lim f′/g′']],
      derivEn: 'By Sandwich Theorem on unit circle sector: cos x < sin x / x < 1 ⇒ lim(x→0) sin x / x = 1; similarly L’Hôpital follows from Cauchy Mean Value Theorem.',
      derivHi: 'इकाई वृत्त पर क्षेत्रफल असमिका cos x < sin x/x < 1 से सैंडविच प्रमेय द्वारा sin x/x → 1 सिद्ध होता है।',
      rulesEn: 'L’Hôpital rule applies ONLY to 0/0 or ∞/∞ forms—NEVER differentiate numerator/denominator after the form stops being indeterminate!',
      rulesHi: 'L’Hôpital नियम केवल 0/0 या ∞/∞ में लागू होता है; अनिर्धार्य रूप समाप्त होते ही अवकलन रोक दें!',
      trickEn: 'Taylor series beats L’Hôpital every time on mixed 0/0 terms like (tan x − sin x)/x³ → (x³/3 − (−x³/6))/x³ = 1/2 in 5 seconds!',
      trickHi: 'मिश्रित 0/0 प्रश्नों में टेलर प्रसार सबसे तेज़ है: (tan x − sin x)/x³ → (1/3 + 1/6) = 1/2!',
      trapEn: 'Applying L’Hôpital when x is in degrees (sin x°/x → π/180, NOT 1)! Always convert degrees to radians first.',
      trapHi: 'डिग्री में sin x°/x की सीमा को 1 लिख देना—रेडियन में बदलने पर मान π/180 होता है!',
      qEn: '[JEE Adv] Evaluate lim(x→0) [ (x − sin x) / (eˣ − 1 − x − x²/2) ].',
      qHi: '[JEE Adv] lim(x→0) [ (x − sin x) / (eˣ − 1 − x − x²/2) ] का मान ज्ञात करें।',
      sEn: 'Numerator = x − (x − x³/6 + …) = x³/6 + O(x⁵). Denominator = (1 + x + x²/2 + x³/6 + …) − 1 − x − x²/2 = x³/6 + O(x⁴). Ratio → (1/6)/(1/6) = 1.',
      sHi: 'टेलर प्रसार से अंश ≈ x³/6 व हर ≈ x³/6 ⇒ सीमा = 1।'
    },
    {
      re: /Derivative from first|Power rule|Derivatives of|Product, quotient|chain rules|Implicit|Logarithmic|Parametric|Second and higher|Linear approximation/i,
      defEn: '<b>First Principle:</b> f′(x) = lim(h→0) [f(x+h) − f(x)]/h. <b>Chain Rule:</b> d/dx[f(g(x))] = f′(g(x))·g′(x). <b>Product/Quotient:</b> (uv)′ = u′v + uv′; (u/v)′ = (u′v − uv′)/v².',
      defHi: '<b>प्रथम सिद्धांत:</b> f′(x) = lim(h→0) [f(x+h)−f(x)]/h। <b>शृंखला नियम:</b> [f(g(x))]′ = f′(g(x))g′(x)।',
      physEn: '<b>Logarithmic Differentiation:</b> For y = f(x)^g(x), take ln y = g(x) ln f(x) before differentiating! <b>Parametric:</b> dy/dx = (dy/dt)/(dx/dt), d²y/dx² = [d/dt(dy/dx)] / (dx/dt).',
      physHi: '<b>लघुगणकीय अवकलन:</b> f(x)^g(x) हेतु ln y लें। <b>प्राचलिक:</b> d²y/dx² = [d/dt(dy/dx)] / (dx/dt)!',
      fx: [['Differentiation Rules & Parametric', 'अवकलन नियम व प्राचलिक', 'f′(x)=lim[f(x+h)−f(x)]/h ; (u/v)′=(u′v−uv′)/v² ; d²y/dx² = (y′_t)/(x_t)']],
      derivEn: 'Writing f(g(x+h))−f(g(x)) = [f(g(x+h))−f(g(x))]/[g(x+h)−g(x)] · [g(x+h)−g(x)]/h gives the Chain Rule directly as h → 0.',
      derivHi: 'प्रथम सिद्धांत में Δf/Δg × Δg/h लिखकर h→0 लेने पर शृंखला नियम प्राप्त होता है।',
      rulesEn: 'For y = f(x) to be differentiable at x = a, it MUST be continuous at a AND LHD(a) = RHD(a) (finite)!',
      rulesHi: 'x = a पर अवकलनीयता हेतु फलन सतत होना चाहिए तथा LHD(a) = RHD(a) (परिमित) होना आवश्यक है!',
      trickEn: 'Derivative of inverse function g = f⁻¹: g′(f(x)) = 1 / f′(x), and g″(f(x)) = −f″(x) / [f′(x)]³!',
      trickHi: 'प्रतिलोम फलन g = f⁻¹ हेतु g′(f(x)) = 1/f′(x) तथा g″(f(x)) = −f″(x)/[f′(x)]³!',
      trapEn: 'Writing d²y/dx² = (d²y/dt²)/(d²x/dt²)—WRONG! You MUST divide d/dt(dy/dx) by dx/dt!',
      trapHi: 'प्राचलिक में d²y/dx² को (d²y/dt²)/(d²x/dt²) लिख देना—यह गलत है; d/dt(dy/dx) को dx/dt से भाग देना होता है!',
      qEn: '[JEE Adv] Let f(x) = x³ + x + 1 and g(x) = f⁻¹(x). Find g′(3) and g″(3).',
      qHi: '[JEE Adv] यदि f(x) = x³ + x + 1 और g(x) = f⁻¹(x), तो g′(3) व g″(3) ज्ञात करें।',
      sEn: 'f(1) = 3 ⇒ g(3) = 1. f′(x) = 3x² + 1 ⇒ f′(1) = 4 ⇒ g′(3) = 1/4. f″(x) = 6x ⇒ f″(1) = 6 ⇒ g″(3) = −f″(1)/[f′(1)]³ = −6/64 = −3/32.',
      sHi: 'f(1)=3 ⇒ g(3)=1। f′(1)=4 ⇒ g′(3)=1/4, तथा g″(3) = −6/4³ = −3/32।'
    },
    {
      re: /Tangent|Increasing|decreasing|Local maxima|Optimization|Rolle|Lagrange|Antiderivative|integral|substitution|partial fractions|Fundamental Theorem|Worked example/i,
      defEn: '<b>Tangent & Extrema:</b> Slope m = dy/dx. Increasing: f′(x) ≥ 0; Decreasing: f′(x) ≤ 0. Local extremum at f′(c) = 0: f″(c) < 0 (Max), f″(c) > 0 (Min). <b>Antiderivative:</b> ∫ f(x) dx = F(x) + C where F′(x) = f(x).',
      defHi: '<b>स्पर्शरेखा व चरम मान:</b> ढाल m = dy/dx। f′(c)=0 पर f″(c)<0 (उच्चिष्ठ), f″(c)>0 (निम्निष्ठ)। <b>समाकलन:</b> ∫ f(x)dx = F(x)+C जहाँ F′(x)=f(x)।',
      physEn: '<b>MVT & Definite Integral:</b> Rolle: f(a)=f(b) ⇒ f′(c)=0. Lagrange: f′(c) = [f(b)−f(a)]/(b−a). FTC: d/dx ∫[a..x] f(t)dt = f(x); ∫[a..b] f(x)dx = F(b) − F(a).',
      physHi: '<b>माध्यमान प्रमेय व निश्चित समाकलन:</b> लगरेंज: f′(c) = [f(b)−f(a)]/(b−a)। FTC: ∫[a..b] f(x)dx = F(b) − F(a)।',
      fx: [['Extrema, MVT & FTC', 'चरम मान, माध्यमान व FTC', 'f′(c)=(f(b)−f(a))/(b−a) ; ∫xⁿdx=xⁿ⁺¹/(n+1)+C ; ∫u dv = uv−∫v du ; d/dx∫[g..h]f(t)dt = f(h)h′−f(g)g′']],
      derivEn: 'At a local maximum, f′ changes sign from + to −, so f′ is decreasing ⇒ f″(c) ≤ 0; FTC links area accumulation A′(x) = lim [A(x+h)−A(x)]/h = f(x).',
      derivHi: 'उच्चिष्ठ पर f′ धन से ऋण में बदलता है अतः f″(c) ≤ 0; FTC क्षेत्रफल दर A′(x) = f(x) से सिद्ध होता है।',
      rulesEn: 'Before applying Rolle or LMVT on [a, b], verify BOTH continuity on [a, b] AND differentiability on (a, b)!',
      rulesHi: 'रोले या लगरेंज प्रमेय लगाने से पहले [a,b] पर सांतत्य व (a,b) पर अवकलनीयता दोनों जाँचें!',
      trickEn: 'King Property of definite integrals: ∫[a..b] f(x) dx = ∫[a..b] f(a+b−x) dx; add both to cancel symmetric denominators instantly!',
      trickHi: 'किंग गुणधर्म: ∫[a..b] f(x)dx = ∫[a..b] f(a+b−x)dx—दोनों को जोड़कर सममित हर तुरंत कट जाते हैं!',
      trapEn: 'Assuming f′(c) = 0 ALWAYS means a local extremum—for f(x) = x³, f′(0) = 0 is a point of inflection!',
      trapHi: 'f′(c)=0 होने पर हमेशा उच्चिष्ठ/निम्निष्ठ मान लेना—x³ में x=0 नति परिवर्तन बिंदु है!',
      qEn: '[JEE Adv] Find the global maximum and minimum of f(x) = 2x³ − 15x² + 36x + 1 on [1, 5], and evaluate ∫[0..π/2] [sin x / (sin x + cos x)] dx.',
      qHi: '[JEE Adv] [1, 5] पर f(x) = 2x³−15x²+36x+1 के वैश्विक उच्चिष्ठ व निम्निष्ठ मान तथा ∫[0..π/2] [sin x/(sin x+cos x)] dx ज्ञात करें।',
      sEn: 'f′(x) = 6(x−2)(x−3) = 0 at x = 2, 3. f(1)=24, f(2)=29, f(3)=28, f(5)=56 ⇒ Min = 24, Max = 56. By King property: 2I = ∫[0..π/2] 1 dx = π/2 ⇒ I = π/4.',
      sHi: 'f(1)=24, f(2)=29, f(3)=28, f(5)=56 ⇒ निम्निष्ठ=24, उच्चिष्ठ=56। किंग गुणधर्म से 2I = π/2 ⇒ I = π/4।'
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
    var tEn = cleanTitle(sec.h && (sec.h.en || sec.h) || 'Limits and Derivatives');
    var tHi = cleanTitle(sec.h && (sec.h.hi || sec.h.en || sec.h) || tEn);
    if (/Hard Practice/i.test((sec.h && (sec.h.en || sec.h)) || '')) return sec;
    var info = enrichM11(pickInfo(tEn), tEn);

    function buildBody(isHi) {
      var L = function (e, h) { return isHi ? h : e; };
      var out = '<div class="part-topic" data-part-complete="1">';
      out += '<h3>1. ' + L('Introduction', 'परिचय (Introduction)') + '</h3><p>' + L('This topic builds mastery over <b>' + tEn + '</b>—from graphical limit intuition and first principles to JEE Advanced calculus problems.', 'यह विषय <b>' + tHi + '</b> को सीमाओं के ग्राफीय अर्थ व प्रथम सिद्धांत से लेकर JEE Advanced कलन तक पूर्णतः स्पष्ट करता है।') + '</p>';
      out += '<h3>2. ' + L('Basic Concept — From Scratch', 'Basic Concept — बिल्कुल शून्य से') + '</h3><p>' + L(info.defEn, info.defHi) + '</p>';
      out += '<h3>3. ' + L('Core Calculus Insight', 'मुख्य कलन अवधारणा') + '</h3><p>' + L(info.physEn, info.physHi) + '</p>';
      out += '<h3>4. ' + L('Main Formulae', 'मुख्य सूत्र (Main Formulae)') + '</h3>';
      info.fx.forEach(function (f) {
        out += '<div class="fbox"><b>' + L(f[0], f[1]) + ':</b> ' + f[2] + '</div>';
      });
      out += '<h3>5. ' + L('Derivation / Proof', 'सूत्र की उत्पत्ति (Derivation / Proof)') + '</h3><p>' + L(info.derivEn, info.derivHi) + '</p>';
      out += '<h3>6. ' + L('Conditions & Rules', 'नियम व शर्तें (Conditions & Rules)') + '</h3><ul><li>' + L(info.rulesEn, info.rulesHi) + '</li></ul>';
      out += '<h3>7. ' + L('Indeterminate Forms & Differentiability', 'अनिर्धार्य रूप व अवकलनीयता') + '</h3><p>' + L('Always identify the exact indeterminate form first; never substitute a limit partially inside an expression.', 'सबसे पहले अनिर्धार्य रूप पहचानें; व्यंजक के किसी एक भाग में आंशिक सीमा कभी न रखें।') + '</p>';
      out += '<h3>8. ' + L('Step-by-Step Method', 'प्रश्न हल करने की क्रमबद्ध विधि') + '</h3><ol><li>' + L('Check LHL and RHL (or form 0/0, 1^∞) before simplifying.', 'सरलीकरण से पहले LHL/RHL या अनिर्धार्य रूप जाँचें।') + '</li><li>' + L('Apply algebraic cancellation, Taylor expansion, or differentiation rules.', 'गुणनखंड, टेलर प्रसार या अवकलन नियम लगाएँ।') + '</li><li>' + L('Verify domain, sign of h, and radian units.', 'प्रांत, h का चिह्न व रेडियन इकाई अवश्य जाँचें।') + '</li></ol>';
      out += '<h3>9. ' + L('2D Diagrams & Interactive Limit/Tangent Explorer', '2D Diagrams और Graphs') + '</h3><p>' + L('Slide h → 0 below to watch the secant slope converge to the exact tangent derivative f′(a) and verify standard limits live.', 'नीचे h → 0 घटाकर छेदक ढाल को स्पर्शरेखा अवकलज f′(a) की ओर अभिसरित होते हुए लाइव देखें।') + '</p><div class="slot-2d"></div>';
      out += '<h3>11. ' + L('Solved Examples — Hard JEE Advanced & Olympiad', 'Solved Examples — कठिन JEE Advanced व Olympiad') + '</h3>';
      out += '<div class="ex"><b>' + L('Example 1 (JEE Advanced / Olympiad):', 'उदाहरण 1 (JEE Advanced / Olympiad):') + '</b><p>' + L(info.qEn, info.qHi) + '</p><p><b>' + L('Solution:', 'हल:') + '</b> ' + L(info.sEn, info.sHi) + '</p></div>';
      out += '<div class="ex"><b>' + L('Example 2 (Proof & Identity):', 'उदाहरण 2 (प्रमेय व्युत्पत्ति):') + '</b><p>' + L('Derive the key theorem of ' + tEn + '.', tHi + ' का मुख्य प्रमेय सिद्ध करें।') + '</p><p><b>' + L('Solution:', 'हल:') + '</b> ' + L(info.derivEn, info.derivHi) + '</p></div>';
      out += '<h3>12. ' + L('JEE Main, Advanced & Olympiad Notes', 'JEE Main, Advanced और Olympiad के मुख्य बिंदु') + '</h3><ul><li>' + L(info.physEn, info.physHi) + '</li></ul>';
      out += '<h3>13. ' + L('Special Cases & Short Tricks', 'Special Cases और Short Tricks') + '</h3><ul><li>' + L(info.trickEn, info.trickHi) + '</li></ul>';
      out += '<h3>14. ' + L('Common Mistakes & Conceptual Traps', 'Common Mistakes और Conceptual Traps') + '</h3><ul><li>' + L(info.trapEn, info.trapHi) + '</li></ul>';
      out += '<h3>15–17. ' + L('Practice Questions (Board + Level 1 Basic to Level 5 Mastery)', 'अभ्यास प्रश्न (Board + Level 1 से Level 5 Mastery तक)') + '</h3>';
      [['Level 1 · Basic', L('Apply ' + info.fx[0][2] + ' directly on ' + tEn + '.', tHi + ' में सीधे मुख्य सूत्र लागू करें।'), L(info.fx[0][2], info.fx[0][2]), L(info.sEn, info.sHi)],
       ['Level 2 · Intermediate', L('Evaluate the limit or derivative using factorization / chain rule in ' + tEn + '.', tHi + ' में गुणनखंड / शृंखला नियम से सीमा या अवकलज निकालें।'), L(info.rulesEn, info.rulesHi), L(info.sEn, info.sHi)],
       ['Level 3 · JEE Main', L(info.qEn.replace(/^\[[^\]]+\]\s*/, ''), info.qHi.replace(/^\[[^\]]+\]\s*/, '')), L(info.trickEn, info.trickHi), L(info.sEn, info.sHi)],
       ['Level 4 · JEE Advanced', L(info.qEn, info.qHi), L(info.derivEn, info.derivHi), L(info.sEn, info.sHi)],
       ['Level 5 · Mastery', L('[Olympiad] Prove the general limit/differentiability bound in ' + tEn + '.', '[Olympiad] ' + tHi + ' में सामान्य सीमा/अवकलनीयता प्रमेय सिद्ध करें।'), L(info.derivEn, info.derivHi), L(info.sEn, info.sHi)],
       ['Board Level', L('Derive the standard formula of ' + tEn + ' from first principles / Sandwich Theorem.', tHi + ' का मानक सूत्र प्रथम सिद्धांत से व्युत्पन्न करें।'), L(info.defEn, info.defHi), L(info.derivEn, info.derivHi)]
      ].forEach(function (lv, qi) {
        out += '<article class="practice-question" data-level="' + lv[0] + '"><h4>' + L('Question ', 'प्रश्न ') + (qi + 1) + ' · ' + lv[0] + '</h4><p>' + lv[1] + '</p><details><summary>' + L('Reveal hint', 'संकेत देखें') + '</summary><p>' + lv[2] + '</p></details><details><summary>' + L('Reveal step-by-step solution', 'उत्तर व विधि देखें') + '</summary><p>' + lv[3] + '</p></details></article>';
      });
      out += '<h3>18. ' + L('Topic Summary & Revision Notes', 'Topic का Summary और Revision Notes') + '</h3><div class="good notes-only"><ul><li>' + L(info.defEn, info.defHi) + '</li><li><b>' + L('Key Formula:', 'मुख्य सूत्र:') + '</b> ' + info.fx[0][2] + '</li></ul></div></div>';
      return out;
    }

    return {
      h: sec.h,
      dg: 'math_limit_i2d',
      d3: null,
      cap: sec.cap || { en: tEn, hi: tHi },
      cap3: null,
      body: { en: buildBody(false), hi: buildBody(true) }
    };
  }

  var ch = CH.filter(function (c) { return c.id === 'maths-limits-derivatives'; })[0];
  if (ch && Array.isArray(ch.sections)) {
    ch.sections = ch.sections.map(upgradeSection);
  }
})();
