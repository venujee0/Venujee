// Part 14 Complete Upgrade: Class 11 Physics — Chapter 13: Oscillations
(function () {
  'use strict';
  var STEP3B_RULES = [{"re": "shm|simple harmonic|kinematics|phase|phasor|velocity|acceleration|energy", "cEn": "Assumptions & Boundary Conditions: Ideal SHM requires linear restoring force $F = -kx$ (small amplitude around stable equilibrium $U'(x_0)=0, U''(x_0)>0$) and zero damping. Boundary conditions at $t=0$ ($x_0, v_0$) uniquely fix amplitude $A=\\sqrt{x_0^2+(v_0/\\omega)^2}$ and initial phase $\\phi$.", "cHi": "मान्यताएँ एवं सीमांत शर्तें: आदर्श SHM के लिए रैखिक प्रत्यानयन बल $F=-kx$ (स्थायी साम्यावस्था के निकट अल्प आयाम) और शून्य अवमंदन आवश्यक है; $t=0$ की शर्तें $A$ व $\\phi$ तय करती हैं।", "sEn": "Special Cases & Applications: At $x=\\pm A$, $v=0$ and $|a|=\\omega^2 A$ (max), $U=E, K=0$; at $x=0$, $a=0$ and $|v|=\\omega A$ (max), $K=E, U=0$. Average $K$ equals average $U$ ($=E/2$) over one full cycle; $K$ and $U$ oscillate at frequency $2f$.", "sHi": "विशेष स्थितियाँ एवं अनुप्रयोग: चरम बिंदु पर $v=0, |a|=\\omega^2A$ और माध्य बिंदु पर $a=0, |v|=\\omega A$ होता है; गतिज व स्थितिज ऊर्जा $2f$ आवृत्ति से दोलन करती हैं।"}, {"re": "pendulum|spring|combination|reduced mass|physical|torsional|tunnel", "cEn": "Assumptions & Boundary Conditions: Simple pendulum $T = 2\\pi\\sqrt{L/g}$ assumes point mass, massless inextensible string, and small angle ($\\theta \\lesssim 10^\\circ$ so $\\sin\\theta\\approx\\theta$). Spring $T=2\\pi\\sqrt{m/k}$ assumes massless spring obeying Hooke’s law.", "cHi": "मान्यताएँ एवं सीमांत शर्तें: सरल लोलक सूत्र $T=2\\pi\\sqrt{L/g}$ अल्प कोण ($\\sin\\theta\\approx\\theta$) तथा द्रव्यमानहीन डोरी मानता है; स्प्रिंग में हुक नियम व भारहीन स्प्रिंग मानी जाती है।", "sEn": "Special Cases & Applications: Long pendulum ($L \\sim R_e$): $T = 2\\pi\\sqrt{\\frac{1}{g(1/L + 1/R_e)}}$ (for $L\\to\\infty$, $T = 2\\pi\\sqrt{R_e/g} \\approx 84.6\\text{ min}$). Spring of mass $m_s$ adds $m_s/3$ to oscillating mass. Series springs: $1/k_{\\text{eq}}=1/k_1+1/k_2$; parallel: $k_{\\text{eq}}=k_1+k_2$.", "sHi": "विशेष स्थितियाँ एवं अनुप्रयोग: अनंत लंबाई के लोलक का आवर्तकाल $84.6\\text{ min}$ होता है; स्प्रिंग द्रव्यमान $m_s$ होने पर प्रभावी द्रव्यमान $M+m_s/3$ लेते हैं।"}, {"re": "damped|forced|resonance", "cEn": "Assumptions & Boundary Conditions: Damped oscillator $m\\ddot{x}+b\\dot{x}+kx=0$ assumes viscous drag proportional to velocity; underdamped ($b &lt; 2\\sqrt{mk}$) gives exponentially decaying amplitude $A(t)=A_0 e^{-bt/(2m)}$.", "cHi": "मान्यताएँ एवं सीमांत शर्तें: अवमंदित दोलन में श्यान बल वेग के अनुक्रमानुपाती माना जाता है; न्यून अवमंदन में आयाम $A_0 e^{-bt/(2m)}$ से चरघातांकी रूप से घटता है।", "sEn": "Special Cases & Applications: Resonance occurs when driving frequency $\\omega_d$ equals natural frequency $\\omega_0$ (for light damping), maximizing energy transfer; sharper resonance corresponds to smaller damping $b$ (higher quality factor $Q$).", "sHi": "विशेष स्थितियाँ एवं अनुप्रयोग: प्रणोदित दोलन में $\\omega_d = \\omega_0$ पर अनुनाद होता है; कम अवमंदन पर अनुनाद शिखर अधिक तीक्ष्ण होता है।"}];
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
  DG['phys13_shm_i2d'] = '<div class="i2d" data-i2d="shm_2d"></div>';

  function cleanTitle(str) {
    return String(str || '').replace(/^\d+(?:\.\d+)*\.?\s*/, '').replace(/\s*—\s*अवधारणा$/, '').trim();
  }

  var BANK = [
    {
      re: /Periodic motion|Oscillatory motion|Time period|Frequency|Amplitude|Phase|Simple harmonic motion|Equation of SHM|SHM as projection|Restoring force|Velocity in SHM|Acceleration in SHM|Displacement-time|Velocity-time|Acceleration-time/i,
      dgOverride: 'phys13_shm_i2d',
      defEn: '<b>Simple Harmonic Motion (SHM):</b> Oscillatory motion under linear restoring force F = −kx ⇒ a = −ω²x, where ω = 2π/T = 2πf. <b>Equations:</b> x = A sin(ωt + φ), v = ω√(A² − x²) = Aω cos(ωt + φ), a = −ω²x.',
      defHi: '<b>सरल आवर्त गति (SHM):</b> F = −kx ⇒ a = −ω²x जहाँ ω = 2π/T। <b>समीकरण:</b> x = A sin(ωt + φ), v = ω√(A² − x²), a = −ω²x।',
      physEn: 'At the mean position (x = 0): speed is MAXIMUM (v_max = Aω) and acceleration is ZERO! At the extremes (x = ±A): velocity is ZERO and acceleration is MAXIMUM (Aω²)!',
      physHi: 'माध्य स्थिति (x=0) पर चाल अधिकतम (Aω) व त्वरण शून्य होता है; चरम बिंदुओं (x=±A) पर वेग शून्य व त्वरण अधिकतम (Aω²) होता है!',
      fx: [['SHM Kinematics', 'SHM गतिकी सूत्र', 'x = A sin(ωt + φ) ; v = ω√(A² − x²) ; a = −ω²x ; T = 2π/ω']],
      derivEn: 'From d²x/dt² = −ω²x, multiply by 2(dx/dt) and integrate: v² = ω²(A² − x²) ⇒ dx/√(A² − x²) = ω dt ⇒ x = A sin(ωt + φ).',
      derivHi: 'd²x/dt² = −ω²x के समाकलन से v² = ω²(A² − x²) तथा पुनः समाकलन से x = A sin(ωt + φ) प्राप्त होता है।',
      rulesEn: 'To combine two collinear SHMs x₁ = A₁ sin(ωt) and x₂ = A₂ sin(ωt + δ): resultant is SHM with A_net = √(A₁² + A₂² + 2A₁A₂ cos δ) (just like vector addition)!',
      rulesHi: 'दो समरेखीय SHM के अध्यारोपण में परिणामी आयाम सदिश योग से निकलता है: A_net = √(A₁² + A₂² + 2A₁A₂ cos δ)!',
      trickEn: 'Phasor shortcut: Time to go from x = 0 to x = A/2 is T/12 (30°), whereas from x = A/2 to x = A is T/6 (60°)—TWICE as long because the particle slows down near extremes!',
      trickHi: 'फेज़र ट्रिक: x=0 से A/2 जाने में T/12 समय लगता है, जबकि A/2 से A जाने में T/6 (दोगुना) समय लगता है!',
      trapEn: 'Saying time from 0 to A/2 is T/8—motion is NOT uniform speed, so use Δθ = 30° ⇒ t = (30°/360°)T = T/12!',
      trapHi: 'x=0 से A/2 का समय T/8 मान लेना—सही समय T/12 है!',
      qEn: '[JEE Adv] A particle executes SHM of amplitude A and period T. Find the minimum time taken by it to travel from x = +A/2 to x = +A/√2.',
      qHi: '[JEE Adv] A आयाम व T आवर्तकाल से SHM करते कण को x = +A/2 से x = +A/√2 तक जाने में लगा न्यूनतम समय ज्ञात करें।',
      sEn: 'Using phasor angles from +x-mean: sin θ₁ = 1/2 ⇒ θ₁ = 30°, sin θ₂ = 1/√2 ⇒ θ₂ = 45°. Phase difference Δθ = 15°. Time t = (15°/360°) T = T/24.',
      sHi: 'फेज़र कोण: θ₁ = 30° (A/2), θ₂ = 45° (A/√2) ⇒ Δθ = 15° ⇒ समय t = (15°/360°)T = T/24।'
    },
    {
      re: /Spring constant|Horizontal spring-mass|Vertical spring-mass|Simple pendulum|Time period of a simple|Angular SHM|torsional pendulum|Coupled oscillations/i,
      has3D: true,
      d3Key: 'pendulum',
      dgOverride: 'phys13_shm_i2d',
      defEn: '<b>Spring-Mass:</b> T = 2π√(m/k) (same horizontally, vertically, or on smooth incline!). <b>Simple Pendulum:</b> T = 2π√(L/g_eff). <b>Physical Pendulum:</b> T = 2π√(I / m g d). <b>Torsional Pendulum:</b> T = 2π√(I / C).',
      defHi: '<b>स्प्रिंग-द्रव्यमान:</b> T = 2π√(m/k)। <b>सरल लोलक:</b> T = 2π√(L/g_eff)। <b>भौतिक लोलक:</b> T = 2π√(I / mgd)। <b>मरोड़ी लोलक:</b> T = 2π√(I / C)।',
      physEn: 'For a heavy spring of mass m_s carrying block M, effective oscillating mass is M + m_s/3, so T = 2π√[(M + m_s/3)/k]!',
      physHi: 'यदि स्प्रिंग का अपना द्रव्यमान m_s हो, तो प्रभावी द्रव्यमान M + m_s/3 होता है और T = 2π√[(M + m_s/3)/k]!',
      fx: [['SHM Time Periods', 'SHM आवर्तकाल सूत्र', 'Spring: T = 2π√(m/k) ; Pendulum: T = 2π√(L/g_eff) ; Long L: T = 2π√[1 / {g(1/L + 1/R_E)}] ; Physical: T = 2π√(I/mgd)']],
      derivEn: 'Displace block by x from equilibrium: restoring force F = −k_eq x ⇒ a = −(k_eq/m)x ⇒ ω² = k_eq/m ⇒ T = 2π√(m/k_eq).',
      derivHi: 'साम्यावस्था से x विस्थापित करने पर प्रत्यानयन बल F = −k_eq x ⇒ ω = √(k_eq/m) ⇒ T = 2π√(m/k_eq)।',
      rulesEn: 'If a simple pendulum has very large length L comparable to Earth’s radius R_E: T = 2π √[L R_E / (g(L + R_E))]. As L → ∞, T_max = 2π√(R_E/g) ≈ 84.6 min!',
      rulesHi: 'बहुत लंबे लोलक (L ~ R_E) के लिए T = 2π√[1/{g(1/L + 1/R_E)}]; अनंत लंबाई पर T ≈ 84.6 मिनट!',
      trickEn: 'In Reduced Mass two-body spring system (m₁, m₂ joined by spring k): T = 2π√(μ/k) where μ = m₁m₂/(m₁ + m₂)!',
      trickHi: 'स्प्रिंग से जुड़े दो द्रव्यमानों m₁ व m₂ के दोलन का आवर्तकाल सीधे समानीत द्रव्यमान μ = m₁m₂/(m₁+m₂) से T = 2π√(μ/k) होता है!',
      trapEn: 'Thinking a vertical spring-mass system has a different time period than a horizontal one—gravity only shifts the equilibrium position, NOT T!',
      trapHi: 'ऊर्ध्वाधर स्प्रिंग का आवर्तकाल क्षैतिज से अलग मान लेना—गुरुत्व केवल साम्य स्थिति खिसकाता है, T वही 2π√(m/k) रहता है!',
      qEn: '[JEE Adv] A uniform rod of mass M and length L is pivoted at a distance d from its center of mass. Find the distance d that MINIMIZES the time period of small oscillations, and find that minimum period.',
      qHi: '[JEE Adv] M द्रव्यमान व L लंबाई की समरूप छड़ को उसके द्रव्यमान केंद्र से d दूरी पर कब्जित किया गया है। छोटे दोलनों के न्यूनतम आवर्तकाल के लिए d तथा T_min ज्ञात करें।',
      sEn: 'Physical pendulum: T = 2π√(I / Mgd) where I = ML²/12 + Md². Minimize (L²/12d + d): d/dd = −L²/(12d²) + 1 = 0 ⇒ d = L / √12 = K_cm! Then T_min = 2π√(2 K_cm / g) = 2π√(L / (√3 g)).',
      sHi: 'I = ML²/12 + Md², अतः T न्यूनतम होगा जब d = K_cm = L/√12 हो! तब T_min = 2π√(2d/g) = 2π√(L/(√3 g))।'
    },
    {
      re: /Kinetic energy in SHM|Potential energy in SHM|Total energy in SHM|Energy-displacement|Free oscillations|Damped and forced|Resonance|Quality factor/i,
      dgOverride: 'phys13_shm_i2d',
      defEn: '<b>SHM Energies:</b> K = ½ mω²(A² − x²), U = ½ mω²x² (if U_mean = 0), Total E = ½ mω²A² = constant. <b>Damped SHM:</b> x = A₀ e^{−bt/(2m)} cos(ω\'t + φ), E(t) = E₀ e^{−bt/m}, Q-factor = ω₀ m / b.',
      defHi: '<b>SHM ऊर्जाएँ:</b> K = ½ mω²(A² − x²), U = ½ mω²x², कुल E = ½ mω²A²। <b>अवमंदित SHM:</b> आयाम A(t) = A₀ e^{−bt/(2m)}, ऊर्जा E(t) = E₀ e^{−bt/m}।',
      physEn: 'Both K and U oscillate with frequency 2f (twice the SHM frequency f!) because sin²(ωt) = ½(1 − cos 2ωt). Average K = Average U = ½ E_total!',
      physHi: 'K और U दोनों मूल आवृत्ति f की दोगुनी आवृत्ति (2f) से दोलन करते हैं; औसत गतिज ऊर्जा = औसत स्थितिज ऊर्जा = कुल ऊर्जा का आधा!',
      fx: [['SHM Energy & Damping', 'SHM ऊर्जा व अवमंदन', 'K = ½k(A²−x²) ; U = ½kx² ; K=U at x=±A/√2 ; f_energy = 2 f_SHM ; A(t) = A₀ e^{−bt/(2m)}']],
      derivEn: 'K + U = ½ mω²(A² − x²) + ½ mω²x² = ½ mω²A² = E (independent of x and t).',
      derivHi: 'K + U = ½ mω²(A² − x²) + ½ mω²x² = ½ mω²A² (x व t से स्वतंत्र नियतांक)।',
      rulesEn: 'Resonance occurs when driving frequency ω_d equals natural frequency ω₀ (maximum amplitude); sharper resonance means larger Quality Factor Q!',
      rulesHi: 'जब बाह्य बल की आवृत्ति ω_d प्राकृतिक आवृत्ति ω₀ के बराबर हो, तो अनुनाद (अधिकतम आयाम) होता है।',
      trickEn: 'At x = ±A/√2, Kinetic Energy equals Potential Energy (K = U = E/2). At x = ±A/2, U = E/4 and K = 3E/4!',
      trickHi: 'x = ±A/√2 पर K = U = E/2 होता है, और x = ±A/2 पर U = E/4 व K = 3E/4 होता है!',
      trapEn: 'Saying frequency of KE or PE is equal to SHM frequency f—it is 2f!',
      trapHi: 'गतिज या स्थितिज ऊर्जा की दोलन आवृत्ति को f मान लेना—सही आवृत्ति 2f होती है!',
      qEn: '[JEE Adv] A damped oscillator loses 19% of its mechanical energy in 10 seconds. Find the percentage decrease in its amplitude in the next 10 seconds.',
      qHi: '[JEE Adv] एक अवमंदित दोलक 10 सेकंड में अपनी 19% यांत्रिक ऊर्जा खो देता है। अगले 10 सेकंड में इसके आयाम में कितने प्रतिशत कमी होगी?',
      sEn: 'E ∝ A². After 10 s, E₁ = 0.81 E₀ ⇒ A₁ = √0.81 A₀ = 0.9 A₀ (10% drop per 10 s!). Because exponential decay A(t) = A₀ e^{−γt} has constant fractional drop per equal interval, in the next 10 s amplitude drops by the exact same 10%!',
      sHi: 'E ∝ A² ⇒ 10 s में E = 0.81 E₀ का अर्थ है A = 0.9 A₀ (10% कमी)। चरघातांकी क्षय में हर समान अंतराल में प्रतिशत कमी समान रहती है, अतः अगले 10 s में भी आयाम 10% ही घटेगा!'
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
      out += '<h3>1. ' + L('Introduction', 'Topic का परिचय (Introduction)') + '</h3><p>' + L('This topic covers <b>' + tEn + '</b> completely—from restoring forces and phasors to JEE Advanced physical pendulums & coupled SHM.', 'इस टॉपिक में <b>' + tHi + '</b> की पूरी अवधारणा—प्रत्यानयन बल व फेज़र से लेकर JEE Advanced भौतिक लोलक व अवमंदित दोलन तक—शामिल है।') + '</p>';
      out += '<h3>2. ' + L('Basic Concept — From Scratch', 'Basic Concept – बिल्कुल शुरुआत से') + '</h3>' + orig;
      out += '<div class="def-box"><b>📘 3. ' + L('Definition & Key Terms', 'Definition और महत्वपूर्ण Terms') + ':</b> ' + L(info.defEn, info.defHi) + '</div>';
      out += '<h3>4. ' + L('Physical Meaning — What Really Happens', 'Physical Meaning – असल में क्या हो रहा है') + '</h3><p>' + L(info.physEn, info.physHi) + '</p>';
      out += '<h3>5. ' + L('Types / Classification', 'सभी प्रकार (Types / Classification)') + '</h3><ul><li>' + L('Linear vs Angular SHM, and Free/Damped/Forced Oscillations in ' + title + '.', title + ' में रेखीय बनाम कोणीय SHM तथा मुक्त/अवमंदित/प्रणोदित दोलन।') + '</li></ul>';
      out += '<h3>6. ' + L('All Necessary Formulas', 'सभी जरूरी Formulas') + '</h3><div class="fbox">' + info.fx.map(function (f) { return '<div class="frow"><div class="fl">' + L(f[0], f[1]) + '</div><div class="fx">' + f[2] + '</div></div>'; }).join('') + '</div>';
      out += '<h3>7. ' + L('Formula Derivation — Step by Step', 'Formula की Derivation – Step by Step') + '</h3><ol><li>' + L(info.derivEn, info.derivHi) + '</li></ol>';
      out += '<h3>8. ' + L('Rules & Conditions', 'सभी नियम और Conditions') + '</h3><ul><li>' + L(info.rulesEn, info.rulesHi) + '</li><li>' + L(getStep3bEnrich(tEn).cEn, getStep3bEnrich(tEn).cHi) + '</li></ul>';
      out += '<h3>9. ' + L('2D Diagrams & Graphs', '2D Diagrams और Graphs') + '</h3><p>' + L('Use the interactive SHM Phasor & Wave simulator below.', 'नीचे दिए गए SHM सिमुलेटर में आयाम A, ω व कला कोण बदलकर x, v, a का बदलाव देखें।') + '</p><div class="slot-2d"></div>';
      if (use3D) out += '<h3>10. ' + L('3D Model / Animation', '3D Model / Animation') + '</h3><p>' + L('Explore the interactive 3D pendulum / oscillator model below.', 'नीचे दिए गए 3D मॉडल में दोलक की त्रिविमीय गति देखें।') + '</p><div class="slot-3d"></div>';
      out += '<h3>11. ' + L('Solved Examples — Easy to Hard', 'Solved Examples – आसान से कठिन') + '</h3><article class="ex"><div class="exh"><b>' + L('Hard Solved Example', 'कठिन हल किया गया उदाहरण') + '</b><span class="pill">JEE Advanced / Olympiad</span></div><div class="exq">' + L(info.qEn, info.qHi) + '</div><div class="sol-l">' + L('Solution', 'हल') + '</div><div class="exa">' + L(info.sEn, info.sHi) + '</div></article>';
      out += '<h3>12. ' + L('Question Solving Methods', 'अलग-अलग Question Solving Methods') + '</h3><ol><li>' + L('Find equilibrium, displace by x, compute restoring force F = −k_eq x (or τ = −Cθ), and extract ω = √(k_eq/m).', 'साम्य स्थिति से x विस्थापित कर प्रत्यानयन बल F = −k_eq x निकालें और ω = √(k_eq/m) लिखें।') + '</li></ol>';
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
      l1En = 'A spring of k = 100 N/m carries a 1 kg mass. Find its oscillation time period.'; l1Hi = 'k = 100 N/m की स्प्रिंग से 1 kg द्रव्यमान लटका है। आवर्तकाल ज्ञात करें।'; l1sEn = 'T = 2π√(1/100) = π/5 ≈ 0.628 s.'; l1sHi = 'T = 2π√(1/100) = π/5 ≈ 0.628 s.';
      l2En = 'In SHM of amplitude 10 cm, at what displacement does KE equal PE?'; l2Hi = '10 cm आयाम की SHM में किस विस्थापन पर गतिज व स्थितिज ऊर्जा बराबर होंगी?'; l2sEn = 'x = ±A/√2 = ±10/√2 ≈ ±7.07 cm.'; l2sHi = 'x = ±A/√2 = ±10/√2 ≈ ±7.07 cm.';
      l3En = '[JEE Main] Two particles execute SHMs of the same amplitude A and frequency ω along the same line: x₁ = A sin(ωt) and x₂ = A sin(ωt + π/3). Find the amplitude of their superposition and the maximum distance between them at any instant.'; l3Hi = '[JEE Main] एक ही रेखा पर दो कण x₁ = A sin(ωt) व x₂ = A sin(ωt + π/3) से SHM करते हैं। परिणामी आयाम तथा किसी भी क्षण दोनों के बीच अधिकतम दूरी ज्ञात करें।'; l3sEn = 'Superposition: A_res = √(A² + A² + 2A² cos 60°) = √3 A. Separation |x₂ − x₁| has amplitude √(A² + A² − 2A² cos 60°) = A!'; l3sHi = 'Superposition: A_res = √(A² + A² + 2A² cos 60°) = √3 A. Separation |x₂ − x₁| has amplitude √(A² + A² − 2A² cos 60°) = A!';
      l5En = '[Olympiad / Irodov] A solid cylinder of mass m and radius R rolls without slipping on a cylindrical surface of radius R_0 (R_0 > R) near the bottom. Find the time period of small oscillations.'; l5Hi = '[Olympiad / Irodov] m द्रव्यमान व R त्रिज्या का ठोस बेलन R_0 त्रिज्या (R_0 > R) के अवतल बेलनाकार तल के निम्नतम बिंदु के परितः बिना फिसले लुढ़कता है। छोटे दोलनों का आवर्तकाल ज्ञात करें।'; l5sEn = 'Effective radius for CM is (R_0 − R), and rolling factor (1 + K²/R²) = 1 + 1/2 = 3/2 ⇒ T = 2π √[3(R_0 − R) / (2g)]!'; l5sHi = 'Effective radius for CM is (R_0 − R), and rolling factor (1 + K²/R²) = 1 + 1/2 = 3/2 ⇒ T = 2π √[3(R_0 − R) / (2g)]!';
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

  var ch13 = CH.filter(function (c) { return c.id === 'physics-oscillations'; })[0];
  if (ch13 && Array.isArray(ch13.sections)) ch13.sections = ch13.sections.map(upgradeSection);
})();
