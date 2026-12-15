// Part 15 Complete Upgrade: Class 11 Physics — Chapter 14: Waves
(function () {
  'use strict';
  var STEP3B_RULES = [{"re": "progressive|transverse|longitudinal|speed|newton|laplace|intensity|loudness", "cEn": "Assumptions & Boundary Conditions: Linear wave equation $\\frac{\\partial^2 y}{\\partial t^2} = v^2\\frac{\\partial^2 y}{\\partial x^2}$ assumes small-amplitude non-dispersive waves in a uniform medium. Sound in gas is adiabatic (Laplace: $v = \\sqrt{\\gamma RT/M}$), NOT isothermal.", "cHi": "मान्यताएँ एवं सीमांत शर्तें: रैखिक तरंग समीकरण अल्प आयाम व समांगी माध्यम मानता है; गैस में ध्वनि संचरण रुद्धोष्म ($v=\\sqrt{\\gamma RT/M}$) होता है, समतापी नहीं।", "sEn": "Special Cases & Applications: String wave speed $v=\\sqrt{T/\\mu}$ depends ONLY on tension & linear mass density (in a hanging rope of length $L$, $v(x)=\\sqrt{gx}$ and transit time $t=2\\sqrt{L/g}$). Intensity $I = 2\\pi^2 f^2 A^2 \\rho v$; decibel $\\beta = 10\\log_{10}(I/I_0)$.", "sHi": "विशेष स्थितियाँ एवं अनुप्रयोग: लटकी रस्सी में $v(x)=\\sqrt{gx}$ और ऊपर से नीचे तक समय $2\\sqrt{L/g}$ होता है; ध्वनि प्रबलता $\\beta = 10\\log_{10}(I/I_0)$ डेसिबल में मापते हैं।"}, {"re": "reflection|refraction|superposition|interference|standing|stationary|organ|string|node|antinode|sonometer", "cEn": "Assumptions & Boundary Conditions: Boundary conditions govern reflection: at a <b>fixed/rigid boundary</b> ($y=0$ node), a transverse wave reflects with $\\pi$ phase reversal ($A_r=-A_i$); at a <b>free boundary</b> ($\\partial y/\\partial x=0$ antinode), it reflects with zero phase change ($A_r=+A_i$).", "cHi": "मान्यताएँ एवं सीमांत शर्तें: परिसीमा शर्तें: <b>दृढ़ सिरे</b> ($y=0$, निस्पंद) पर तरंग $\\pi$ कला-उलटाव के साथ परावर्तित होती है, जबकि <b>मुक्त सिरे</b> (प्रस्पंद) पर बिना कला परिवर्तन परावर्तित होती है।", "sEn": "Special Cases & Applications: String/open organ pipe supports ALL harmonics ($f_n = n\\frac{v}{2L}$); closed organ pipe supports ONLY ODD harmonics ($f_n = (2n-1)\\frac{v}{4L}$). Include end correction $e \\approx 0.6r$ ($L_{\\text{eff}}=L+e$ closed, $L+2e$ open).", "sHi": "विशेष स्थितियाँ एवं अनुप्रयोग: खुले पाइप में सभी संनादी ($n v/(2L)$) और बंद पाइप में केवल विषम संनादी ($(2n-1)v/(4L)$) बनते हैं; सिरा संशोधन $e\\approx 0.6r$ जोड़ते हैं।"}, {"re": "beat|doppler", "cEn": "Assumptions & Boundary Conditions: Beats formula $f_{\\text{beat}} = |f_1 - f_2|$ requires $f_1\\approx f_2$ (audible for $\\Delta f \\lesssim 10\\text{ Hz}$). Doppler formula $f' = f\\frac{v \\pm v_O}{v \\mp v_S}$ assumes $v_S, v_O &lt; v$ (subsonic) and velocities measured along the source–observer line.", "cHi": "मान्यताएँ एवं सीमांत शर्तें: विस्पंद आवृत्ति $|f_1-f_2|$ के लिए $f_1\\approx f_2$ आवश्यक है; डॉप्लर सूत्र में $v_S, v_O &lt; v$ तथा स्रोत-प्रेक्षक रेखा के अनुदिश वेग घटक ($v\\cos\\theta$) लेते हैं।", "sEn": "Special Cases & Applications: Loading a tuning fork with wax lowers its frequency; filing its prongs raises its frequency. In Doppler with wind velocity $w$, replace $v$ with $v + w$ along the sound propagation direction.", "sHi": "विशेष स्थितियाँ एवं अनुप्रयोग: मोम लगाने से स्वरित्र की आवृत्ति घटती है और रेती से घिसने पर बढ़ती है; हवा वेग $w$ होने पर ध्वनि की दिशा में $v+w$ लेते हैं।"}];
  function stripGenericDef(html) {
    return String(html || '').replace(/<div class="def-box"><b>📘 Definition &amp; Core Meaning:&lt;\/b>[\s\S]*?this topic explains what[\s\S]*?&lt;\/div>/gi, '')
      .replace(/<div class="def-box"><b>📘 परिभाषा एवं मुख्य अर्थ:&lt;\/b>[\s\S]*?सरल भाषा में समझाई गई हैं।&lt;\/div>/gi, '');
  }
  function getStep3bEnrich(title) {
    for (var k = 0; k < STEP3B_RULES.length; k++) {
      if (new RegExp(STEP3B_RULES[k].re, 'i').test(title)) return STEP3B_RULES[k];
    }
    return STEP3B_RULES[0];
  }

  var CH = window.VENU_CHAPTERS_DATA || [];
  var DG = window.VENU_DG || {};
  DG['phys14_wave_i2d'] = '<div class="i2d" data-i2d="standing_wave_2d"></div>';

  function cleanTitle(str) {
    return String(str || '').replace(/^\d+(?:\.\d+)*\.?\s*/, '').replace(/\s*—\s*अवधारणा$/, '').trim();
  }

  var BANK = [
    {
      re: /Wave motion|Mechanical waves|Transverse waves|Longitudinal waves|Wave parameters|Amplitude|Wavelength|Frequency|Time period|Wave speed|Progressive travelling|Wave equation|Displacement-time|Displacement-position|Wave intensity/i,
      defEn: '<b>Progressive Wave:</b> y(x, t) = A sin(ωt − kx + φ) (+x direction) or A sin(ωt + kx + φ) (−x direction), where k = 2π/λ, ω = 2πf = 2π/T, wave speed v = fλ = ω/k. <b>String Speed:</b> v = √(T/μ). <b>Intensity:</b> I = 2π² f² A² ρ v.',
      defHi: '<b>प्रगामी तरंग:</b> y(x, t) = A sin(ωt − kx + φ) (+x दिशा में), जहाँ k = 2π/λ, तरंग चाल v = fλ = ω/k। <b>डोरी में चाल:</b> v = √(T/μ)। <b>तीव्रता:</b> I = 2π²f²A²ρv।',
      physEn: 'A wave transports ENERGY and MOMENTUM without transporting matter! Particle velocity v_p = ∂y/∂t = −v (∂y/∂x) = −(wave speed) × (slope of y–x curve)!',
      physHi: 'तरंग पदार्थ के स्थानांतरण के बिना ऊर्जा व संवेग ले जाती है! कण का वेग v_p = −(तरंग चाल) × (y–x वक्र की ढाल) होता है!',
      fx: [['Progressive Wave & Speeds', 'प्रगामी तरंग सूत्र', 'y = A sin(ωt ∓ kx) ; v = ω/k = fλ ; v_string = √(T/μ) ; v_p = −v(∂y/∂x) ; Δφ = (2π/λ)Δx']],
      derivEn: 'Replacing x by (x − vt) translates shape forward at speed v: y = A sin[(2π/λ)(vt − x)] = A sin(ωt − kx).',
      derivHi: 'x को (x − vt) से बदलने पर तरंग +x दिशा में v चाल से आगे बढ़ती है: y = A sin(ωt − kx)।',
      rulesEn: 'To distinguish a traveling wave from arbitrary f(x,t), it MUST satisfy the wave equation ∂²y/∂t² = v² (∂²y/∂x²)!',
      rulesHi: 'कोई भी फलन y(x,t) प्रगामी तरंग तभी है जब वह ∂²y/∂t² = v²(∂²y/∂x²) को संतुष्ट करे!',
      trickEn: 'In any string hanging vertically of mass M and length L, tension at height x from bottom is T = (M/L)xg ⇒ v(x) = √(gx), and time for pulse to travel bottom-to-top is t = 2√(L/g)!',
      trickHi: 'लटकी भारी रस्सी में नीचे से ऊपर तक तरंग स्पंद जाने का समय सीधे t = 2√(L/g) (द्रव्यमान से स्वतंत्र) होता है!',
      trapEn: 'Confusing wave speed v (= ω/k, constant in uniform medium) with maximum particle velocity v_p,max (= Aω)!',
      trapHi: 'तरंग चाल v (= ω/k) और कण की अधिकतम चाल v_p,max (= Aω) को एक समझ लेना!',
      qEn: '[JEE Adv] A uniform rope of length L = 10 m and mass 2 kg hangs vertically from a ceiling, carrying a block of mass 6 kg at its bottom end. A transverse pulse is generated at the bottom. Find its speed at the bottom, at the top, and the total time taken to reach the top. (g = 10 m/s²)',
      qHi: '[JEE Adv] L = 10 m व 2 kg की रस्सी छत से लटकी है और निचले सिरे पर 6 kg का गुटका है। नीचे से उत्पन्न अनुप्रस्थ स्पंद की नीचे, शीर्ष पर चाल और ऊपर पहुँचने का समय ज्ञात करें।',
      sEn: 'μ = 2/10 = 0.2 kg/m. Bottom T₁ = 60 N ⇒ v₁ = √(60/0.2) = √300 ≈ 17.32 m/s. Top T₂ = (6 + 2)×10 = 80 N ⇒ v₂ = √(80/0.2) = 20 m/s. Constant acceleration of pulse: since v(x) = √(T(x)/μ) and T(x) = 60 + 2x ⇒ v² = 300 + 10x ⇒ 2a = 10 ⇒ a = 5 m/s² (= g/2)! Time t = (v₂ − v₁)/a = (20 − 17.32)/5 ≈ 0.536 s.',
      sHi: 'μ = 0.2 kg/m। नीचे v₁ = √300 ≈ 17.32 m/s, शीर्ष पर v₂ = 20 m/s। चूँकि dv/dt = g/2 = 5 m/s² नियत है, समय t = (20 − 17.32)/5 ≈ 0.536 s।'
    },
    {
      re: /Principle of superposition|Interference|Reflection|Standing waves|Nodes and antinodes|Progressive and standing|Waves on a stretched string|Laws of vibration|Sonometer|Organ pipes|Open organ|Closed organ|Fundamental frequency|Harmonics and overtones/i,
      has3D: true,
      d3Key: 'wave3d',
      dgOverride: 'phys14_wave_i2d',
      defEn: '<b>Standing Wave:</b> y = 2A sin(kx) cos(ωt) (Nodes: sin kx = 0, zero amplitude, spacing λ/2; Antinodes: |sin kx| = 1, max amplitude 2A). <b>Stretched String & Open Pipe:</b> All harmonics f_n = n v/(2L) (n = 1, 2, 3...). <b>Closed Pipe:</b> Only ODD harmonics f_n = (2k−1)v/(4L).',
      defHi: '<b>अप्रगामी तरंग:</b> y = 2A sin(kx) cos(ωt) (निस्पंद व प्रस्पंद के बीच दूरी λ/4, दो निस्पंद λ/2)। <b>तनी डोरी व खुला ऑर्गन पाइप:</b> सभी संनादी f_n = nv/(2L)। <b>बंद पाइप:</b> केवल विषम संनादी (1, 3, 5...)।',
      physEn: 'Reflection from a RIGID (denser) boundary introduces a π (180°) phase reversal (crest reflects as trough), while reflection from a FREE (rarer) boundary causes ZERO phase change!',
      physHi: 'दृढ़ (सघन) सिरे से परावर्तन में π (180°) का कला परिवर्तन होता है, जबकि मुक्त (विरल) सिरे से शून्य कला परिवर्तन होता है!',
      fx: [['Standing Waves & Pipes', 'अप्रगामी तरंग व पाइप', 'I_net = I₁ + I₂ + 2√(I₁I₂)cos φ ; String/Open: f_n = nv/(2L) ; Closed: f_n = (2k−1)v/(4L) ; End corr: e ≈ 0.6r']],
      derivEn: 'Superpose y₁ = A sin(ωt − kx) and y₂ = −A sin(ωt + kx) (fixed end at x=0): y = −2A sin(kx) cos(ωt). At x = L node: sin(kL) = 0 ⇒ kL = nπ ⇒ λ_n = 2L/n ⇒ f_n = nv/(2L).',
      derivHi: 'y₁ व परावर्तित y₂ के अध्यारोपण से y = −2A sin(kx) cos(ωt) मिलता है; x=L पर निस्पंद शर्त kL = nπ से f_n = nv/(2L) सिद्ध होता है।',
      rulesEn: 'End correction e = 0.6r: effective length is L + e for closed pipe, and L + 2e for open pipe! Using resonance tube two lengths L₁, L₂: v = 2f(L₂ − L₁) and e = (L₂ − 3L₁)/2.',
      rulesHi: 'अंत्य संशोधन e ≈ 0.6r: बंद पाइप में प्रभावी लंबाई L+e और खुले पाइप में L+2e लें!',
      trickEn: 'In interference, I_max / I_min = (√I₁ + √I₂)² / (√I₁ − √I₂)² = (A₁ + A₂)² / (A₁ − A₂)²!',
      trickHi: 'व्यतिकरण में I_max / I_min = (A₁ + A₂)² / (A₁ − A₂)² हमेशा याद रखें!',
      trapEn: 'Calling the 2nd harmonic in a closed pipe "2nd overtone"—closed pipe has NO even harmonics, so 1st overtone = 3rd harmonic, 2nd overtone = 5th harmonic!',
      trapHi: 'बंद ऑर्गन पाइप में प्रथम अधिस्वरक को द्वितीय संनादी मान लेना—बंद पाइप में प्रथम अधिस्वरक = तृतीय संनादी (3f₀) होता है!',
      qEn: '[JEE Adv] A closed organ pipe and an open organ pipe of lengths L_c and L_o resonate in their 1st overtone and 2nd overtone respectively with the same tuning fork. Find the ratio L_c / L_o (neglect end correction).',
      qHi: '[JEE Adv] L_c लंबाई का बंद ऑर्गन पाइप अपने प्रथम अधिस्वरक में तथा L_o लंबाई का खुला पाइप अपने द्वितीय अधिस्वरक में एक ही स्वरित्र के साथ अनुनाद करते हैं। L_c / L_o ज्ञात करें।',
      sEn: 'Closed pipe 1st overtone = 3rd harmonic = 3v/(4L_c). Open pipe 2nd overtone = 3rd harmonic = 3v/(2L_o). Equating: 3v/(4L_c) = 3v/(2L_o) ⇒ L_c / L_o = 1 / 2.',
      sHi: 'बंद पाइप प्रथम अधिस्वरक = 3v/(4L_c) और खुला पाइप द्वितीय अधिस्वरक = 3v/(2L_o)। बराबर करने पर L_c / L_o = 1/2।'
    },
    {
      re: /Beats|Speed of sound|Newton formula and Laplace|Supersonic|Doppler effect/i,
      dgOverride: 'phys14_wave_i2d',
      defEn: '<b>Beats:</b> f_beat = |f₁ − f₂| (audible if ≤ 10 Hz). <b>Sound Speed (Laplace):</b> v = √(γ P / ρ) = √(γ R T / M₀) (independent of pressure at const T!). <b>Doppler Effect:</b> f\' = f [(v ± v_o) / (v ∓ v_s)] (top signs = approach, bottom = recede).',
      defHi: '<b>विस्पंद:</b> f_beat = |f₁ − f₂|। <b>लाप्लास ध्वनि चाल:</b> v = √(γP/ρ) = √(γRT/M₀) (नियत T पर दाब से स्वतंत्र)। <b>डॉप्लर प्रभाव:</b> f\' = f [(v ± v_o)/(v ∓ v_s)]।',
      physEn: 'Newton assumed isothermal propagation (v = √(P/ρ) ≈ 280 m/s, 16% low); Laplace corrected it to adiabatic (v = √(γP/ρ) ≈ 331 m/s) because compressions happen too fast for heat to escape!',
      physHi: 'ध्वनि संचरण इतना तेज़ होता है कि ऊष्मा आदान-प्रदान नहीं हो पाता, अतः प्रक्रम रुद्धोष्म होता है और लाप्लास सूत्र v = √(γP/ρ) सटीक 331 m/s देता है!',
      fx: [['Beats, Sound & Doppler', 'विस्पंद, ध्वनि व डॉप्लर', 'f_beat = |f₁−f₂| ; v_sound = √(γRT/M₀) ; f\' = f(v + v_o·cosθ_o)/(v − v_s·cosθ_s)']],
      derivEn: 'Bulk modulus for adiabatic sound wave B_adi = γ P ⇒ v = √(B_adi / ρ) = √(γ P / ρ). For Doppler, apparent wavelength λ\' = (v − v_s)/f, and observer intercepts waves at speed (v + v_o) ⇒ f\' = (v + v_o)/λ\'.',
      derivHi: 'रुद्धोष्म आयतन गुणांक B = γP से v = √(γP/ρ)। डॉप्लर में आभासी तरंगदैर्घ्य λ\' = (v − v_s)/f से f\' = f(v + v_o)/(v − v_s) मिलता है।',
      rulesEn: 'With wind blowing at speed w from source to observer, replace v by (v + w) in BOTH numerator and denominator! With wax loaded on tuning fork A, f_A DECREASES; filing A makes f_A INCREASE.',
      rulesHi: 'स्रोत से श्रोता की ओर हवा w चल रही हो, तो अंश व हर दोनों में v को (v + w) से बदलें! स्वरित्र पर मोम लगाने से आवृत्ति घटती है और रेती से घिसने पर बढ़ती है।',
      trickEn: 'In "Wall reflection + moving source" Doppler: treat wall as stationary observer first (f_wall = f v/(v − v_s)), then wall as stationary source reflecting to moving observer (f_echo = f_wall (v + v_s)/v) ⇒ f_echo = f (v + v_s)/(v − v_s)!',
      trickHi: 'दीवार की ओर जाती कार के हॉर्न की प्रतिध्वनि आवृत्ति सीधे f_echo = f (v + v_s)/(v − v_s) होती है!',
      trapEn: 'Thinking Doppler effect depends on distance between source and observer—frequency shift depends ONLY on relative radial velocities, NOT distance!',
      trapHi: 'डॉप्लर आवृत्ति बदलाव को स्रोत–श्रोता की दूरी पर निर्भर मान लेना—यह केवल सापेक्ष त्रिज्य वेग पर निर्भर करता है!',
      qEn: '[JEE Adv] A whistle of frequency 540 Hz rotates in a horizontal circle of radius 2 m at angular speed 15 rad/s. A stationary listener stands far away in the plane of the circle. Find the maximum and minimum frequencies heard by the listener. (v_sound = 330 m/s)',
      qHi: '[JEE Adv] 540 Hz की सीटी 2 m त्रिज्या के क्षैतिज वृत्त में 15 rad/s से घूम रही है। वृत्त के तल में दूर स्थित स्थिर श्रोता द्वारा सुनी गई अधिकतम व न्यूनतम आवृत्ति ज्ञात करें। (v = 330 m/s)',
      sEn: 'Source speed v_s = ωr = 15 × 2 = 30 m/s. Max frequency when moving directly toward listener: f_max = 540 × [330 / (330 − 30)] = 540 × (330/300) = 594 Hz. Min frequency when moving directly away: f_min = 540 × [330 / (330 + 30)] = 540 × (330/360) = 495 Hz.',
      sHi: 'स्रोत चाल v_s = ωr = 30 m/s। अधिकतम आवृत्ति f_max = 540 × 330/300 = 594 Hz तथा न्यूनतम आवृत्ति f_min = 540 × 330/360 = 495 Hz।'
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
    var use3D = !!info.has3D;

    function buildBody(isHi) {
      var L = function (e, h) { return isHi ? h : e; }, title = isHi ? tHi : tEn, orig = stripGenericDef(isHi ? origHi : origEn);
      var out = '<div class="part-topic" data-part-complete="1">';
      out += '<h3>1. ' + L('Introduction', 'Topic का परिचय (Introduction)') + '</h3><p>' + L('This topic covers <b>' + tEn + '</b> completely—from progressive waves and standing harmonics to JEE Advanced Doppler & hanging-rope pulses.', 'इस टॉपिक में <b>' + tHi + '</b> की पूरी अवधारणा—प्रगामी तरंग व अप्रगामी संनादी से लेकर JEE Advanced डॉप्लर व लटकी रस्सी के स्पंद तक—शामिल है।') + '</p>';
      out += '<h3>2. ' + L('Basic Concept — From Scratch', 'Basic Concept – बिल्कुल शुरुआत से') + '</h3>' + orig;
      out += '<div class="def-box"><b>📘 3. ' + L('Definition & Key Terms', 'Definition और महत्वपूर्ण Terms') + ':</b> ' + L(info.defEn, info.defHi) + '</div>';
      out += '<h3>4. ' + L('Physical Meaning — What Really Happens', 'Physical Meaning – असल में क्या हो रहा है') + '</h3><p>' + L(info.physEn, info.physHi) + '</p>';
      out += '<h3>5. ' + L('Types / Classification', 'सभी प्रकार (Types / Classification)') + '</h3><ul><li>' + L('Transverse vs Longitudinal, Progressive vs Standing, and Open vs Closed Pipe harmonics in ' + title + '.', title + ' में अनुप्रस्थ बनाम अनुदैर्ध्य, प्रगामी बनाम अप्रगामी तथा खुले/बंद पाइप संनादी।') + '</li></ul>';
      out += '<h3>6. ' + L('All Necessary Formulas', 'सभी जरूरी Formulas') + '</h3><div class="fbox">' + info.fx.map(function (f) { return '<div class="frow"><div class="fl">' + L(f[0], f[1]) + '</div><div class="fx">' + f[2] + '</div></div>'; }).join('') + '</div>';
      out += '<h3>7. ' + L('Formula Derivation — Step by Step', 'Formula की Derivation – Step by Step') + '</h3><ol><li>' + L(info.derivEn, info.derivHi) + '</li></ol>';
      out += '<h3>8. ' + L('Rules & Conditions', 'सभी नियम और Conditions') + '</h3><ul><li>' + L(info.rulesEn, info.rulesHi) + '</li><li>' + L(getStep3bEnrich(tEn).cEn, getStep3bEnrich(tEn).cHi) + '</li></ul>';
      out += '<h3>9. ' + L('2D Diagrams & Graphs', '2D Diagrams और Graphs') + '</h3><p>' + L('Use the interactive Standing Wave Harmonics simulator below.', 'नीचे दिए गए अप्रगामी तरंग संनादी सिमुलेटर में संनादी संख्या n बदलकर निस्पंद व प्रस्पंद देखें।') + '</p><div class="slot-2d"></div>';
      if (use3D) out += '<h3>10. ' + L('3D Model / Animation', '3D Model / Animation') + '</h3><p>' + L('Explore the interactive 3D wave / standing-wave model below.', 'नीचे दिए गए 3D मॉडल में तरंग का त्रिविमीय दोलन देखें।') + '</p><div class="slot-3d"></div>';
      out += '<h3>11. ' + L('Solved Examples — Easy to Hard', 'Solved Examples – आसान से कठिन') + '</h3><article class="ex"><div class="exh"><b>' + L('Hard Solved Example', 'कठिन हल किया गया उदाहरण') + '</b><span class="pill">JEE Advanced / Olympiad</span></div><div class="exq">' + L(info.qEn, info.qHi) + '</div><div class="sol-l">' + L('Solution', 'हल') + '</div><div class="exa">' + L(info.sEn, info.sHi) + '</div></article>';
      out += '<h3>12. ' + L('Question Solving Methods', 'अलग-अलग Question Solving Methods') + '</h3><ol><li>' + L('Check boundary conditions (node at fixed/closed end, antinode at free/open end) and radial velocity components in Doppler.', 'सीमा शर्तें (बंद सिरे पर निस्पंद, खुले पर प्रस्पंद) और डॉप्लर में त्रिज्य वेग घटक जाँचें।') + '</li></ol>';
      out += '<h3>13. ' + L('Special Cases & Short Tricks', 'Special Cases और Short Tricks') + '</h3><ul><li>' + L(info.trickEn, info.trickHi) + '</li><li>' + L(getStep3bEnrich(tEn).sEn, getStep3bEnrich(tEn).sHi) + '</li></ul>';
      out += '<h3>14. ' + L('Common Mistakes & Conceptual Traps', 'Common Mistakes और Conceptual Traps') + '</h3><ul><li>' + L(info.trapEn, info.trapHi) + '</li></ul>';
      out += '<h3>15–17. ' + L('Practice Questions (Board + Level 1 Basic to Level 5 Mastery)', 'अभ्यास प्रश्न (Board + Level 1 से Level 5 Mastery तक)') + '</h3>';
      
  function getHardLevels(enTitle, hiTitle, info, isHi) {
    var L = function (e, h) { return isHi ? h : e; };
    var t = enTitle || '';
    var q4En = info.qEn, q4Hi = info.qHi, s4En = info.sEn, s4Hi = info.sHi;
    var fx0 = (info.fx && info.fx[0] && info.fx[0][2]) || '';
    var dEn = info.defEn || '', dHi = info.defHi || '';
    var drEn = info.derivEn || info.physEn || '', drHi = info.derivHi || info.physHi || '';
    var trEn = info.trickEn || info.physEn || '', trHi = info.trickHi || info.physHi || '';
    var l1En, l1Hi, l1sEn, l1sHi, l2En, l2Hi, l2sEn, l2sHi, l3En, l3Hi, l3sEn, l3sHi, l5En, l5Hi, l5sEn, l5sHi;
    {
      l1En = 'A wave y = 0.04 sin(20πt − 2πx) (SI) travels along x. Find its frequency, wavelength, and wave speed.'; l1Hi = 'तरंग y = 0.04 sin(20πt − 2πx) की आवृत्ति, तरंगदैर्घ्य व चाल ज्ञात करें।'; l1sEn = 'f = 20π/(2π) = 10 Hz; λ = 2π/(2π) = 1 m; v = fλ = 10 m/s.'; l1sHi = 'f = 20π/(2π) = 10 Hz; λ = 2π/(2π) = 1 m; v = fλ = 10 m/s.';
      l2En = 'A closed organ pipe of length 0.5 m resonates with sound speed 340 m/s. Find its fundamental frequency.'; l2Hi = '0.5 m लंबे बंद ऑर्गन पाइप (v = 340 m/s) की मूल आवृत्ति ज्ञात करें।'; l2sEn = 'f₁ = v/(4L) = 340/2 = 170 Hz.'; l2sHi = 'f₁ = v/(4L) = 340/2 = 170 Hz.';
      l3En = '[JEE Main] A tuning fork of frequency 340 Hz is sounded above a cylindrical tube of height 1.2 m, and water is slowly poured into the tube. Taking speed of sound v = 340 m/s, find the minimum height of water column required to hear the loudest resonance.'; l3Hi = '[JEE Main] 1.2 m ऊँची नली के ऊपर 340 Hz का स्वरित्र बजाते हुए धीरे-धीरे पानी भरा जाता है (v = 340 m/s)। तीव्रतम अनुनाद के लिए पानी के स्तंभ की न्यूनतम ऊँचाई ज्ञात करें।'; l3sEn = 'λ = 340/340 = 1.0 m. Air column resonances occur at L_air = λ/4 = 0.25 m, 3λ/4 = 0.75 m. Minimum water height corresponds to L_air = 0.75 m ⇒ h_water = 1.20 − 0.75 = 0.45 m!'; l3sHi = 'λ = 340/340 = 1.0 m. Air column resonances occur at L_air = λ/4 = 0.25 m, 3λ/4 = 0.75 m. Minimum water height corresponds to L_air = 0.75 m ⇒ h_water = 1.20 − 0.75 = 0.45 m!';
      l5En = '[Olympiad / Irodov] A source of sound of frequency f₀ moves along a straight road with constant speed v_s toward a stationary observer standing at perpendicular distance d from the road. Find the frequency heard by the observer at the instant the source passes the closest point, and when it was at angle θ before closest approach.'; l5Hi = '[Olympiad / Irodov] f₀ आवृत्ति का ध्वनि स्रोत सीधी सड़क पर v_s चाल से चल रहा है; सड़क से d लंबवत दूरी पर एक श्रोता खड़ा है। जब स्रोत निकटतम बिंदु से θ कोण पहले हो और ठीक निकटतम बिंदु पर हो, तब सुनी गई आवृत्ति ज्ञात करें।'; l5sEn = 'Radial velocity toward observer is v_s cos θ (where cos θ = x/√(x² + d²)) ⇒ f\' = f₀ v / (v − v_s cos θ). At closest approach (θ = 90°), cos θ = 0 ⇒ f\' = f₀!'; l5sHi = 'Radial velocity toward observer is v_s cos θ (where cos θ = x/√(x² + d²)) ⇒ f\' = f₀ v / (v − v_s cos θ). At closest approach (θ = 90°), cos θ = 0 ⇒ f\' = f₀!';
    }
    return [
      ['Level 1 · Basic', L(l1En, l1Hi), L('Apply: ' + fx0, 'सूत्र लगाएँ: ' + fx0), L(l1sEn, l1sHi)],
      ['Level 2 · Intermediate', L(l2En, l2Hi), L(trEn, trHi), L(l2sEn, l2sHi)],
      ['Level 3 · JEE Main', L(l3En, l3Hi), L(info.rulesEn || trEn, info.rulesHi || trHi), L(l3sEn, l3sHi)],
      ['Level 4 · JEE Advanced', L(q4En, q4Hi), L(trEn, trHi), L(s4En, s4Hi)],
      ['Level 5 · Mastery', L(l5En, l5Hi), L(drEn, drHi), L(l5sEn, l5sHi)],
      ['Board Level', L('State and derive the core relation of ' + enTitle + ': ' + fx0, hiTitle + ' की परिभाषा, भौतिक अर्थ और मुख्य सूत्र (' + fx0 + ') की व्युत्पत्ति लिखें।'), L(dEn, dHi), L(drEn, drHi)]
    ];
  }

      getHardLevels(tEn, tHi, info, isHi).forEach(function (lv, qi) {
        out += '<article class="practice-question" data-level="' + lv[0] + '"><h4>' + L('Question ', 'प्रश्न ') + (qi + 1) + ' · ' + lv[0] + '</h4><p>' + lv[1] + '</p>' +
          '<details><summary>' + L('Reveal hint', 'संकेत देखें') + '</summary><p>' + lv[2] + '</p></details>' +
          '<details><summary>' + L('Reveal step-by-step solution', 'उत्तर व विधि देखें') + '</summary><p>' + lv[3] + '</p></details></article>';
      });
      out += '<h3>18. ' + L('Topic Summary & Revision Notes', 'Topic का Summary और Revision Notes') + '</h3><div class="good notes-only"><ul><li>' + L(info.defEn, info.defHi) + '</li><li><b>' + L('Key Formula:', 'मुख्य सूत्र:') + '</b> ' + info.fx[0][2] + '</li></ul></div></div>';
      return out;
    }

    return { h: sec.h, dg: info.dgOverride || sec.dg || null, d3: use3D ? info.d3Key : null, cap: sec.cap || { en: tEn, hi: tHi }, cap3: use3D ? (sec.cap || { en: tEn, hi: tHi }) : null, body: { en: buildBody(false), hi: buildBody(true) } };
  }

  var ch14 = CH.filter(function (c) { return c.id === 'physics-waves'; })[0];
  if (ch14 && Array.isArray(ch14.sections)) ch14.sections = ch14.sections.map(upgradeSection);
})();
