// Part 22 Complete Upgrade: Class 12 Physics — Alternating Current
(function () {
  'use strict';
  var CH = window.VENU_CHAPTERS_DATA || [];
  var DG = window.VENU_DG || {};
  DG['phys12_lcr_i2d'] = window.VENU_I2D_SVG('lcr_ac_2d');

  function cleanTitle(str) {
    return String(str || '').replace(/^\d+(?:\.\d+)*\.?\s*/, '').replace(/\s*—\s*अवधारणा$/, '').trim();
  }

  var BANK = [
    {
      re: /Alternating current and voltage|Peak value|RMS value and average|AC through a pure|Reactance dependence/i,
      dgOverride: 'phys12_lcr_i2d',
      defEn: '<b>Sinusoidal AC:</b> I = I₀ sin(ωt). <b>RMS Value:</b> I_rms = I₀/√2 (heating equivalence). <b>Average (Half Cycle):</b> I_avg = 2I₀/π ≈ 0.637 I₀ (full cycle avg = 0). <b>Pure R:</b> φ = 0°; <b>Pure L:</b> V leads I by 90°, X_L = ωL; <b>Pure C:</b> I leads V by 90°, X_C = 1/(ωC).',
      defHi: '<b>प्रत्यावर्ती धारा:</b> I = I₀ sin(ωt)। <b>RMS मान:</b> I_rms = I₀/√2। <b>अर्धचक्र औसत:</b> 2I₀/π। <b>शुद्ध R:</b> समान कला; <b>शुद्ध L:</b> V, I से 90° आगे (X_L = ωL); <b>शुद्ध C:</b> I, V से 90° आगे (X_C = 1/ωC)।',
      physEn: 'AC ammeters and voltmeters ALWAYS read RMS values (e.g., 220 V Indian mains has peak V₀ = 220√2 ≈ 311 V)!',
      physHi: 'AC एमीटर व वोल्टमीटर हमेशा RMS मान मापते हैं (220 V घरेलू आपूर्ति का शिखर मान 220√2 ≈ 311 V होता है)!',
      fx: [['AC RMS & Reactances', 'RMS व प्रतिघात सूत्र', 'I_rms = I₀/√2 ; I_half = 2I₀/π ; X_L = 2πfL ; X_C = 1/(2πfC) ; I_dc+ac,rms = √(I_dc² + I_ac,rms²)']],
      derivEn: 'I_rms² = (1/T)∫₀^T I₀² sin²(ωt)dt = I₀²/2 ⇒ I_rms = I₀/√2. Half-cycle average: (2/T)∫₀^{T/2} I₀ sin(ωt)dt = 2I₀/π.',
      derivHi: 'एक पूर्ण चक्र पर sin²(ωt) का औसत 1/2 होने से I_rms = I₀/√2 और अर्धचक्र पर sin(ωt) का औसत 2/π से I_avg = 2I₀/π मिलता है।',
      rulesEn: 'For DC + AC superposition I = I_dc + I₀ sin(ωt): I_rms = √(I_dc² + I₀²/2)!',
      rulesHi: 'यदि धारा में DC व AC दोनों हों (I = I_dc + I₀ sin ωt), तो I_rms = √(I_dc² + I₀²/2) होता है!',
      trickEn: 'CIVIL mnemonic: in a Capacitor (C), I leads V; in an Inductor (L), V leads I!',
      trickHi: 'CIVIL ट्रिक: C में I आगे, L में V आगे!',
      trapEn: 'Adding peak voltages across R, L, C algebraically instead of vectorially (V_net = √(V_R² + (V_L − V_C)²))!',
      trapHi: 'R, L, C के वोल्टेज को सदिश रूप से जोड़ने के बजाय सीधे जोड़ देना!',
      qEn: '[JEE Adv] An alternating current is given by I = 3 + 4 sin(ωt) + 4 cos(ωt) Amperes. Find its RMS value.',
      qHi: '[JEE Adv] प्रत्यावर्ती धारा I = 3 + 4 sin(ωt) + 4 cos(ωt) A दी गई है। इसका RMS मान ज्ञात करें।',
      sEn: 'Combine AC terms: 4 sin(ωt) + 4 cos(ωt) = 4√2 sin(ωt + 45°), whose RMS is (4√2)/√2 = 4 A. Total RMS = √(I_dc² + I_ac,rms²) = √(3² + 4²) = 5 A.',
      sHi: '4 sin ωt + 4 cos ωt का शिखर मान 4√2 ⇒ AC RMS = 4 A। कुल RMS = √(3² + 4²) = 5 A।'
    },
    {
      re: /Series LCR|Phase angle|Resonance|Quality factor|Power in AC|Power factor|Phasor|LC oscillations/i,
      dgOverride: 'phys12_lcr_i2d',
      defEn: '<b>Series LCR:</b> Impedance Z = √[R² + (X_L − X_C)²], Phase tan φ = (X_L − X_C)/R. <b>Resonance:</b> X_L = X_C ⇒ ω₀ = 1/√(LC), Z_min = R, I_max = V/R, cos φ = 1. <b>Quality Factor:</b> Q = ω₀L/R = (1/R)√(L/C) = ω₀/Δω. <b>Average Power:</b> P = V_rms I_rms cos φ.',
      defHi: '<b>श्रेणी LCR:</b> प्रतिबाधा Z = √[R² + (X_L − X_C)²]। <b>अनुनाद:</b> X_L = X_C ⇒ ω₀ = 1/√(LC), Z_min = R। <b>गुणवत्ता गुणांक:</b> Q = (1/R)√(L/C)। <b>औसत शक्ति:</b> P = V_rms I_rms cos φ।',
      physEn: 'At resonance, voltages across L and C can EACH be Q times larger than the source voltage V—yet they cancel each other (180° out of phase), leaving V_R = V!',
      physHi: 'अनुनाद पर L व C के सिरों पर वोल्टेज स्रोत वोल्टेज से Q गुना अधिक हो सकते हैं, पर 180° विपरीत कला में होने से आपस में कट जाते हैं!',
      fx: [['LCR, Resonance & Power', 'LCR व शक्ति सूत्र', 'Z = √[R² + (X_L − X_C)²] ; ω₀ = 1/√(LC) ; Q = (1/R)√(L/C) ; P = V_rms I_rms cos φ ; I_wattless = I_rms sin φ']],
      derivEn: 'Instantaneous power p = V₀I₀ sin(ωt) sin(ωt − φ) = ½V₀I₀[cos φ − cos(2ωt − φ)]. Averaging over one cycle eliminates the 2ωt term ⇒ P_avg = V_rms I_rms cos φ.',
      derivHi: 'तात्क्षणिक शक्ति के औसत में cos(2ωt − φ) शून्य हो जाता है, जिससे P_avg = V_rms I_rms cos φ मिलता है।',
      rulesEn: 'In a pure L or pure C circuit, φ = ±90° ⇒ cos φ = 0 ⇒ Average Power P = 0 (Wattless current)!',
      rulesHi: 'शुद्ध L या शुद्ध C परिपथ में शक्ति गुणांक cos φ = 0 ⇒ औसत शक्ति हानि शून्य (वाटहीन धारा)!',
      trickEn: 'If half-power frequencies are ω₁ and ω₂, then ω₀ = √(ω₁ ω₂) and bandwidth Δω = ω₂ − ω₁ = R/L!',
      trickHi: 'अर्ध-शक्ति आवृत्तियों ω₁, ω₂ के लिए अनुनाद आवृत्ति ω₀ = √(ω₁ ω₂) व बैंडचौड़ाई Δω = R/L होती है!',
      trapEn: 'Saying power factor cos φ = R/Z equals 0 when R = 0—if R = 0, Z = |X_L − X_C| so cos φ = 0 and P = 0!',
      trapHi: 'प्रतिबाधा Z की जगह केवल X_L रखकर शक्ति गुणांक निकाल देना—सही सूत्र cos φ = R/Z है!',
      qEn: '[JEE Adv] A series LCR circuit with R = 20 Ω, L = 0.2 H, and C = 50 μF is connected to a variable-frequency 200 V RMS source. Find (i) resonant frequency ω₀, (ii) voltage across L at resonance, and (iii) Q-factor.',
      qHi: '[JEE Adv] R = 20 Ω, L = 0.2 H व C = 50 μF का श्रेणी LCR परिपथ 200 V RMS से जुड़ा है। (i) अनुनाद आवृत्ति ω₀, (ii) अनुनाद पर L के सिरों पर वोल्टेज, तथा (iii) Q-गुणांक ज्ञात करें।',
      sEn: '(i) ω₀ = 1/√(0.2 × 50×10⁻⁶) = 1/√(10⁻⁵) = 100√10 ≈ 316.2 rad/s. (ii) I_max = 200/20 = 10 A; X_L = ω₀L = 20√10 Ω ⇒ V_L = 10 × 20√10 = 200√10 ≈ 632.5 V. (iii) Q = V_L / V = √10 ≈ 3.16.',
      sHi: '(i) ω₀ = 1/√(10⁻⁵) = 100√10 rad/s। (ii) I = 200/20 = 10 A ⇒ V_L = 10(20√10) = 200√10 V। (iii) Q = √10 ≈ 3.16।'
    },
    {
      re: /AC generator|Transformer|Ideal and practical transformer|Transmission of electrical/i,
      has3D: true,
      d3Key: 'transformer3d',
      dgOverride: 'phys12_lcr_i2d',
      defEn: '<b>Transformer:</b> Works ONLY on AC via mutual induction: V_s / V_p = N_s / N_p = k (turns ratio). For ideal transformer (100% efficiency): V_p I_p = V_s I_s ⇒ I_s / I_p = N_p / N_s. <b>Efficiency:</b> η = P_out / P_in.',
      defHi: '<b>ट्रांसफार्मर:</b> अन्योन्य प्रेरण द्वारा केवल AC पर कार्य करता है: V_s / V_p = N_s / N_p। आदर्श के लिए V_p I_p = V_s I_s। <b>दक्षता:</b> η = P_out / P_in।',
      physEn: 'High-voltage power transmission steps UP voltage by factor k so current drops by k—reducing I²R line heat loss by k²!',
      physHi: 'उच्च वोल्टता (step-up) संचरण से धारा k गुना घटती है, जिससे तारों में ऊष्मा हानि I²R, k² गुना कम हो जाती है!',
      fx: [['Transformer & Transmission', 'ट्रांसफार्मर व संचरण', 'V_s/V_p = N_s/N_p ; I_s/I_p = η (V_p/V_s) ; Z_reflected = (N_p/N_s)² Z_load ; P_loss = (P/V)² R_line']],
      derivEn: 'Same flux Φ_B per turn links both coils: V_p = N_p(dΦ/dt) and V_s = N_s(dΦ/dt) ⇒ V_s/V_p = N_s/N_p.',
      derivHi: 'दोनों कुंडलियों में प्रति फेरा फ्लक्स समान होने से V_s/V_p = N_s/N_p सिद्ध होता है।',
      rulesEn: 'Four transformer losses: Copper loss (I²R, thick wire), Eddy current loss (laminated soft-iron core), Hysteresis loss (soft iron), and Flux leakage.',
      rulesHi: 'ट्रांसफार्मर की 4 हानियाँ: ताम्र हानि, भँवर धारा (पटलित क्रोड से कम), शैथिल्य हानि (नर्म लोहा), और फ्लक्स क्षरण।',
      trickEn: 'If a DC battery is connected to a transformer primary, output steady-state secondary voltage is ZERO (and primary coil may burn out due to zero X_L)!',
      trickHi: 'यदि ट्रांसफार्मर की प्राथमिक कुंडली को DC बैटरी से जोड़ दें, तो द्वितीयक वोल्टेज शून्य रहता है!',
      trapEn: 'Using I_s/I_p = N_p/N_s when efficiency η < 1—always use P_out = η P_in ⇒ V_s I_s = η V_p I_p!',
      trapHi: 'जब दक्षता η < 1 हो तब भी I_s/I_p = N_p/N_s लगा देना—सही संबंध V_s I_s = η V_p I_p है!',
      qEn: '[JEE Adv] A step-down transformer connected to a 2200 V AC line delivers 220 V to a load of 44 Ω. If the transformer efficiency is 80%, find the primary current.',
      qHi: '[JEE Adv] 2200 V AC से जुड़ा अपचायी ट्रांसफार्मर 44 Ω के लोड को 220 V देता है। यदि दक्षता 80% हो, तो प्राथमिक धारा ज्ञात करें।',
      sEn: 'Secondary current I_s = 220/44 = 5 A. Output power P_out = 220 × 5 = 1100 W. Input power P_in = P_out / 0.8 = 1375 W ⇒ Primary current I_p = 1375 / 2200 = 0.625 A.',
      sHi: 'I_s = 220/44 = 5 A ⇒ P_out = 1100 W। P_in = 1100/0.8 = 1375 W ⇒ I_p = 1375/2200 = 0.625 A।'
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
      var L = function (e, h) { return isHi ? h : e; }, orig = isHi ? origHi : origEn;
      var out = '<div class="part-topic" data-part-complete="1">';
      out += '<h3>1. ' + L('Introduction', 'Topic का परिचय (Introduction)') + '</h3><p>' + L('This topic covers <b>' + tEn + '</b> completely—from RMS/phasors to JEE Advanced LCR resonance and transformers.', 'इस टॉपिक में <b>' + tHi + '</b> की पूरी अवधारणा—RMS व फेज़र से लेकर JEE Advanced LCR अनुनाद व ट्रांसफार्मर तक—शामिल है।') + '</p>';
      out += '<h3>2. ' + L('Basic Concept — From Scratch', 'Basic Concept – बिल्कुल शुरुआत से') + '</h3>' + orig;
      out += '<div class="def-box"><b>📘 3. ' + L('Definition & Key Terms', 'Definition और महत्वपूर्ण Terms') + ':</b> ' + L(info.defEn, info.defHi) + '</div>';
      out += '<h3>4. ' + L('Physical Meaning — What Really Happens', 'Physical Meaning – असल में क्या हो रहा है') + '</h3><p>' + L(info.physEn, info.physHi) + '</p>';
      out += '<h3>5. ' + L('Types / Classification', 'सभी प्रकार (Types / Classification)') + '</h3><ul><li>' + L('Resistive, Inductive, Capacitive, and Series/Parallel Resonant AC circuits.', 'प्रतिरोधी, प्रेरकीय, संधारित्रीय तथा श्रेणी/समानांतर अनुनादी AC परिपथ।') + '</li></ul>';
      out += '<h3>6. ' + L('All Necessary Formulas', 'सभी जरूरी Formulas') + '</h3><div class="fbox">' + info.fx.map(function (f) { return '<div class="frow"><div class="fl">' + L(f[0], f[1]) + '</div><div class="fx">' + f[2] + '</div></div>'; }).join('') + '</div>';
      out += '<h3>7. ' + L('Formula Derivation — Step by Step', 'Formula की Derivation – Step by Step') + '</h3><ol><li>' + L(info.derivEn, info.derivHi) + '</li></ol>';
      out += '<h3>8. ' + L('Rules & Conditions', 'सभी नियम और Conditions') + '</h3><ul><li>' + L(info.rulesEn, info.rulesHi) + '</li></ul>';
      out += '<h3>9. ' + L('2D Diagrams & Graphs', '2D Diagrams और Graphs') + '</h3><p>' + L('Use the interactive Series LCR Resonance simulator below.', 'नीचे दिए गए श्रेणी LCR अनुनाद सिमुलेटर में R व ω बदलकर Z व cos φ देखें।') + '</p><div class="slot-2d"></div>';
      if (use3D) out += '<h3>10. ' + L('3D Model / Animation', '3D Model / Animation') + '</h3><p>' + L('Explore the interactive 3D AC generator / transformer model below.', 'नीचे दिए गए 3D मॉडल में जनित्र / ट्रांसफार्मर संरचना देखें।') + '</p><div class="slot-3d"></div>';
      out += '<h3>11. ' + L('Solved Examples — Easy to Hard', 'Solved Examples – आसान से कठिन') + '</h3><article class="ex"><div class="exh"><b>' + L('Hard Solved Example', 'कठिन हल किया गया उदाहरण') + '</b><span class="pill">JEE Advanced / Olympiad</span></div><div class="exq">' + L(info.qEn, info.qHi) + '</div><div class="sol-l">' + L('Solution', 'हल') + '</div><div class="exa">' + L(info.sEn, info.sHi) + '</div></article>';
      out += '<h3>12. ' + L('Question Solving Methods', 'अलग-अलग Question Solving Methods') + '</h3><ol><li>' + L('Draw the phasor diagram with current I as reference in series LCR, compute Z, and find cos φ = R/Z.', 'श्रेणी LCR में धारा I को संदर्भ मानकर फेज़र आरेख बनाएँ, Z निकालें और cos φ = R/Z लिखें।') + '</li></ol>';
      out += '<h3>13. ' + L('Special Cases & Short Tricks', 'Special Cases और Short Tricks') + '</h3><ul><li>' + L(info.trickEn, info.trickHi) + '</li></ul>';
      out += '<h3>14. ' + L('Common Mistakes & Conceptual Traps', 'Common Mistakes और Conceptual Traps') + '</h3><ul><li>' + L(info.trapEn, info.trapHi) + '</li></ul>';
      out += '<h3>15–17. ' + L('Practice Questions (Board + Level 1 Basic to Level 5 Mastery)', 'अभ्यास प्रश्न (Board + Level 1 से Level 5 Mastery तक)') + '</h3>';
      [['Level 1 · Basic', L('Apply ' + info.fx[0][2] + ' directly.', 'सीधे मुख्य सूत्र का उपयोग करें।'), L(info.fx[0][2], info.fx[0][2]), L(info.sEn, info.sHi)],
       ['Level 2 · Intermediate', L('Solve an impedance, phase, or half-cycle RMS problem on ' + tEn + '.', tHi + ' पर प्रतिबाधा, कला या RMS प्रश्न हल करें।'), L(info.trickEn, info.trickHi), L(info.sEn, info.sHi)],
       ['Level 3 · JEE Main', L(info.qEn.replace(/^\[[^\]]+\]\s*/, ''), info.qHi.replace(/^\[[^\]]+\]\s*/, '')), L(info.rulesEn, info.rulesHi), L(info.sEn, info.sHi)],
       ['Level 4 · JEE Advanced', L(info.qEn, info.qHi), L(info.derivEn, info.derivHi), L(info.sEn, info.sHi)],
       ['Level 5 · Mastery', L('[Olympiad] Analyze the non-sinusoidal RMS / Q-factor bandwidth problem in ' + tEn + '.', '[Olympiad] ' + tHi + ' में मिश्रित DC+AC RMS या Q-गुणांक बैंडचौड़ाई हल करें।'), L(info.derivEn, info.derivHi), L(info.sEn, info.sHi)],
       ['Board Level', L('State and derive the core AC equation of ' + tEn + '.', tHi + ' का मुख्य AC समीकरण व्युत्पत्ति सहित लिखें।'), L(info.defEn, info.defHi), L(info.derivEn, info.derivHi)]
      ].forEach(function (lv, qi) {
        out += '<article class="practice-question" data-level="' + lv[0] + '"><h4>' + L('Question ', 'प्रश्न ') + (qi + 1) + ' · ' + lv[0] + '</h4><p>' + lv[1] + '</p><details><summary>' + L('Reveal hint', 'संकेत देखें') + '</summary><p>' + lv[2] + '</p></details><details><summary>' + L('Reveal step-by-step solution', 'उत्तर व विधि देखें') + '</summary><p>' + lv[3] + '</p></details></article>';
      });
      out += '<h3>18. ' + L('Topic Summary & Revision Notes', 'Topic का Summary और Revision Notes') + '</h3><div class="good notes-only"><ul><li>' + L(info.defEn, info.defHi) + '</li><li><b>' + L('Key Formula:', 'मुख्य सूत्र:') + '</b> ' + info.fx[0][2] + '</li></ul></div></div>';
      return out;
    }

    return { h: sec.h, dg: info.dgOverride || sec.dg || null, d3: (use3D ? info.d3Key : null) || sec.d3 || null, cap: sec.cap || { en: tEn, hi: tHi }, cap3: (use3D ? (sec.cap || { en: tEn, hi: tHi }) : null) || sec.cap3 || null, visualPlan: sec.visualPlan || null, photo: sec.photo || null, body: { en: buildBody(false), hi: buildBody(true) } };
  }

  var ch = CH.filter(function (c) { return c.id === 'physics-alternating-current'; })[0];
  if (ch && Array.isArray(ch.sections)) ch.sections = ch.sections.map(upgradeSection);
})();
