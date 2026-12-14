// Part 23 Complete Upgrade: Class 12 Physics — Electromagnetic Waves
(function () {
  'use strict';
  var CH = window.VENU_CHAPTERS_DATA || [];
  var DG = window.VENU_DG || {};
  DG['phys12_emw_i2d'] = window.VENU_I2D_SVG('em_wave_2d');

  function cleanTitle(str) {
    return String(str || '').replace(/^\d+(?:\.\d+)*\.?\s*/, '').replace(/\s*—\s*अवधारणा$/, '').trim();
  }

  var BANK = [
    {
      re: /Displacement current|Maxwell's correction/i,
      dgOverride: 'phys12_emw_i2d',
      defEn: '<b>Displacement Current (I_d):</b> Current arising from time-varying electric flux: I_d = ε₀ (dΦ_E/dt). <b>Ampere–Maxwell Law:</b> ∮ B·dl = μ₀(I_c + ε₀ dΦ_E/dt).',
      defHi: '<b>विस्थापन धारा (I_d):</b> समय के साथ बदलते विद्युत फ्लक्स से उत्पन्न धारा: I_d = ε₀(dΦ_E/dt)। <b>ऐम्पियर–मैक्सवेल नियम:</b> ∮ B·dl = μ₀(I_c + I_d)।',
      physEn: 'Inside a charging parallel-plate capacitor, conduction current I_c = 0 in the air gap, yet displacement current I_d = C(dV/dt) equals I_c in the connecting wires, preserving current continuity!',
      physHi: 'आवेशित होते संधारित्र की प्लेटों के बीच चालन धारा शून्य होने पर भी विस्थापन धारा I_d = ε₀(dΦ_E/dt) तार की धारा I_c के ठीक बराबर होती है!',
      fx: [['Displacement Current', 'विस्थापन धारा सूत्र', 'I_d = ε₀ (dΦ_E/dt) = C (dV/dt) ; ∮ B·dl = μ₀(I_c + I_d)']],
      derivEn: 'For capacitor E = Q/(ε₀ A) ⇒ Φ_E = E·A = Q/ε₀ ⇒ ε₀(dΦ_E/dt) = dQ/dt = I_c.',
      derivHi: 'संधारित्र में Φ_E = Q/ε₀ का अवकलन करने पर ε₀(dΦ_E/dt) = dQ/dt = I_c सिद्ध होता है।',
      rulesEn: 'I_d is nonzero ONLY when electric field changes with time (not in steady DC)!',
      rulesHi: 'विस्थापन धारा I_d केवल समय-परिवर्ती विद्युत क्षेत्र में ही उत्पन्न होती है (स्थिर DC में I_d = 0)।',
      trickEn: 'Magnetic field inside a circular capacitor of radius R at r < R during charging at current I: B = μ₀ I r / (2π R²)!',
      trickHi: 'आवेशित होते वृत्ताकार संधारित्र के भीतर r < R पर चुंबकीय क्षेत्र सीधे B = μ₀ I r / (2π R²) होता है!',
      trapEn: 'Thinking displacement current is actual flow of electrons through vacuum.',
      trapHi: 'विस्थापन धारा को निर्वात में इलेक्ट्रॉनों का वास्तविक प्रवाह मान लेना।',
      qEn: '[JEE Adv] A parallel-plate capacitor with circular plates of radius R = 10 cm is being charged at a constant current of 2 A. Find the magnetic field at distance r = 5 cm from the axis inside the gap.',
      qHi: '[JEE Adv] R = 10 cm त्रिज्या की वृत्ताकार प्लेटों वाला संधारित्र 2 A की नियत धारा से आवेशित हो रहा है। प्लेटों के बीच अक्ष से r = 5 cm दूरी पर चुंबकीय क्षेत्र ज्ञात करें।',
      sEn: 'Displacement current density J_d = I / (πR²). Enclosed I_d inside r = I(r²/R²). By Ampere–Maxwell: B(2πr) = μ₀ I (r²/R²) ⇒ B = μ₀ I r / (2π R²) = (4π×10⁻⁷ × 2 × 0.05)/(2π × 0.01) = 2 × 10⁻⁶ T.',
      sHi: 'परिबद्ध विस्थापन धारा I_d = I(r²/R²) से B = μ₀ I r / (2π R²) = 2 × 10⁻⁶ T।'
    },
    {
      re: /Production and propagation|Transverse nature|Speed of electromagnetic|energy and momentum|Poynting|Electromagnetic spectrum|Frequency, wavelength|Sources and production|Uses|Atmospheric|Spectrum identification|Communication Systems/i,
      has3D: true,
      d3Key: 'emwave3d',
      dgOverride: 'phys12_emw_i2d',
      defEn: '<b>EM Wave Properties:</b> Transverse, E ⊥ B ⊥ ĉ (direction along E × B), c = 1/√(μ₀ε₀) = 3×10⁸ m/s, E₀/B₀ = c. <b>Energy Density:</b> u_avg = ½ ε₀ E_rms² + ½ B_rms²/μ₀ = ½ ε₀ E₀². <b>Intensity & Poynting Vector:</b> S = (E × B)/μ₀, I = u_avg c. <b>Radiation Pressure:</b> P_rad = I/c (absorbed), 2I/c (reflected).',
      defHi: '<b>EM तरंग:</b> अनुप्रस्थ, E ⊥ B ⊥ संचरण (E × B दिशा में), c = 1/√(μ₀ε₀), E₀ = c B₀। <b>ऊर्जा घनत्व:</b> u_avg = ½ ε₀ E₀²। <b>तीव्रता:</b> I = u_avg c। <b>विकिरण दाब:</b> I/c (अवशोषण), 2I/c (परावर्तन)।',
      physEn: 'Electric and magnetic fields in an EM wave oscillate IN PHASE and share energy EQUALLY (u_E = u_B = ½ u_total)!',
      physHi: 'EM तरंग में विद्युत व चुंबकीय क्षेत्र समान कला में दोलन करते हैं और कुल ऊर्जा में ठीक आधा-आधा (50%-50%) योगदान देते हैं!',
      fx: [['EM Wave, Energy & Radiation Pressure', 'EM तरंग व विकिरण दाब', 'c = 1/√(μ₀ε₀) = E₀/B₀ ; u_avg = ½ε₀E₀² = B₀²/(2μ₀) ; I = ½cε₀E₀² ; P_rad = I(1+R)/c']],
      derivEn: 'Since B₀ = E₀/c and c² = 1/(μ₀ε₀), magnetic energy density ½ B_rms²/μ₀ = ½ (E_rms²/c²)/μ₀ = ½ ε₀ E_rms² = u_E.',
      derivHi: 'B₀ = E₀/c व μ₀ε₀ = 1/c² रखने पर u_B = u_E सिद्ध होता है, अतः कुल औसत ऊर्जा घनत्व ½ε₀E₀² है।',
      rulesEn: 'Spectrum order (increasing frequency / decreasing λ): Radio → Microwave → Infrared → Visible → UV → X-ray → Gamma.',
      rulesHi: 'बढ़ती आवृत्ति क्रम: रेडियो → माइक्रोवेव → अवरक्त → दृश्य → पराबैंगनी → X-किरण → गामा किरण।',
      trickEn: 'In a medium of refractive index n = √(μ_r ε_r), wave speed becomes v = c/n and E₀/B₀ = v!',
      trickHi: 'अपवर्तनांक n = √(μ_r ε_r) वाले माध्यम में चाल v = c/n और E₀/B₀ = v हो जाता है!',
      trapEn: 'Thinking E and B are 90° out of phase—in a propagating EM wave in vacuum they are ALWAYS IN PHASE!',
      trapHi: 'E और B को 90° कलांतर में मान लेना—मुक्त आकाश में दोनों सदैव समान कला में रहते हैं!',
      qEn: '[JEE Adv / Olympiad] A laser beam of intensity I = 600 W/m² falls normally on a circular mirror of radius 10 cm and reflectivity 80% (remaining 20% absorbed). Find the radiation force on the mirror. (c = 3×10⁸ m/s)',
      qHi: '[JEE Adv / Olympiad] I = 600 W/m² तीव्रता का लेज़र पुंज 10 cm त्रिज्या व 80% परावर्तकता (20% अवशोषण) वाले वृत्ताकार दर्पण पर अभिलंब गिरता है। दर्पण पर विकिरण बल ज्ञात करें।',
      sEn: 'Radiation pressure P_rad = (I/c)(1 + R) = (600 / 3×10⁸)(1 + 0.8) = 3.6 × 10⁻⁶ Pa. Area A = π(0.1)² = 0.01π m². Force F = P_rad · A = 3.6 × 10⁻⁸ π ≈ 1.13 × 10⁻⁷ N.',
      sHi: 'विकिरण दाब P_rad = (I/c)(1 + R) = 3.6 × 10⁻⁶ Pa। क्षेत्रफल A = 0.01π m² ⇒ बल F = 3.6 × 10⁻⁸ π ≈ 1.13 × 10⁻⁷ N।'
    }
  ];

  function matchBank(enTitle) {
    for (var i = 0; i < BANK.length; i++) if (BANK[i].re.test(enTitle)) return BANK[i];
    return BANK[1];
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
      out += '<h3>1. ' + L('Introduction', 'Topic का परिचय (Introduction)') + '</h3><p>' + L('This topic covers <b>' + tEn + '</b> completely—from Maxwell’s displacement current to JEE Advanced Poynting vector & radiation pressure.', 'इस टॉपिक में <b>' + tHi + '</b> की पूरी अवधारणा—मैक्सवेल की विस्थापन धारा से लेकर पॉयंटिंग सदिश व विकिरण दाब तक—शामिल है।') + '</p>';
      out += '<h3>2. ' + L('Basic Concept — From Scratch', 'Basic Concept – बिल्कुल शुरुआत से') + '</h3>' + orig;
      out += '<div class="def-box"><b>📘 3. ' + L('Definition & Key Terms', 'Definition और महत्वपूर्ण Terms') + ':</b> ' + L(info.defEn, info.defHi) + '</div>';
      out += '<h3>4. ' + L('Physical Meaning — What Really Happens', 'Physical Meaning – असल में क्या हो रहा है') + '</h3><p>' + L(info.physEn, info.physHi) + '</p>';
      out += '<h3>5. ' + L('Types / Classification', 'सभी प्रकार (Types / Classification)') + '</h3><ul><li>' + L('Radio, Microwave, IR, Visible, UV, X-ray, and Gamma bands of the EM spectrum.', 'रेडियो, माइक्रोवेव, अवरक्त, दृश्य, पराबैंगनी, X-किरण व गामा तरंगें।') + '</li></ul>';
      out += '<h3>6. ' + L('All Necessary Formulas', 'सभी जरूरी Formulas') + '</h3><div class="fbox">' + info.fx.map(function (f) { return '<div class="frow"><div class="fl">' + L(f[0], f[1]) + '</div><div class="fx">' + f[2] + '</div></div>'; }).join('') + '</div>';
      out += '<h3>7. ' + L('Formula Derivation — Step by Step', 'Formula की Derivation – Step by Step') + '</h3><ol><li>' + L(info.derivEn, info.derivHi) + '</li></ol>';
      out += '<h3>8. ' + L('Rules & Conditions', 'सभी नियम और Conditions') + '</h3><ul><li>' + L(info.rulesEn, info.rulesHi) + '</li></ul>';
      out += '<h3>9. ' + L('2D Diagrams & Graphs', '2D Diagrams और Graphs') + '</h3><p>' + L('Use the interactive EM Spectrum & E₀/B₀ simulator below.', 'नीचे दिए गए EM स्पेक्ट्रम सिमुलेटर में आवृत्ति व E₀ बदलकर तरंगदैर्घ्य व B₀ देखें।') + '</p><div class="slot-2d"></div>';
      if (use3D) out += '<h3>10. ' + L('3D Model / Animation', '3D Model / Animation') + '</h3><p>' + L('Explore the interactive 3D transverse E ⊥ B ⊥ c wave below.', 'नीचे दिए गए 3D मॉडल में परस्पर लंबवत E और B दोलन देखें।') + '</p><div class="slot-3d"></div>';
      out += '<h3>11. ' + L('Solved Examples — Easy to Hard', 'Solved Examples – आसान से कठिन') + '</h3><article class="ex"><div class="exh"><b>' + L('Hard Solved Example', 'कठिन हल किया गया उदाहरण') + '</b><span class="pill">JEE Advanced / Olympiad</span></div><div class="exq">' + L(info.qEn, info.qHi) + '</div><div class="sol-l">' + L('Solution', 'हल') + '</div><div class="exa">' + L(info.sEn, info.sHi) + '</div></article>';
      out += '<h3>12. ' + L('Question Solving Methods', 'अलग-अलग Question Solving Methods') + '</h3><ol><li>' + L('Use E × B for propagation direction, E₀ = c B₀ for amplitude, and I(1+R)/c for radiation pressure.', 'संचरण दिशा के लिए E × B, आयाम के लिए E₀ = c B₀ तथा विकिरण दाब के लिए I(1+R)/c लगाएँ।') + '</li></ol>';
      out += '<h3>13. ' + L('Special Cases & Short Tricks', 'Special Cases और Short Tricks') + '</h3><ul><li>' + L(info.trickEn, info.trickHi) + '</li></ul>';
      out += '<h3>14. ' + L('Common Mistakes & Conceptual Traps', 'Common Mistakes और Conceptual Traps') + '</h3><ul><li>' + L(info.trapEn, info.trapHi) + '</li></ul>';
      out += '<h3>15–17. ' + L('Practice Questions (Board + Level 1 Basic to Level 5 Mastery)', 'अभ्यास प्रश्न (Board + Level 1 से Level 5 Mastery तक)') + '</h3>';
      [['Level 1 · Basic', L('Apply ' + info.fx[0][2] + ' directly.', 'सीधे मुख्य सूत्र का उपयोग करें।'), L(info.fx[0][2], info.fx[0][2]), L(info.sEn, info.sHi)],
       ['Level 2 · Intermediate', L('Solve a B₀/E₀ or spectrum-band numerical on ' + tEn + '.', tHi + ' पर B₀/E₀ या स्पेक्ट्रम आधारित प्रश्न हल करें।'), L(info.trickEn, info.trickHi), L(info.sEn, info.sHi)],
       ['Level 3 · JEE Main', L(info.qEn.replace(/^\[[^\]]+\]\s*/, ''), info.qHi.replace(/^\[[^\]]+\]\s*/, '')), L(info.rulesEn, info.rulesHi), L(info.sEn, info.sHi)],
       ['Level 4 · JEE Advanced', L(info.qEn, info.qHi), L(info.derivEn, info.derivHi), L(info.sEn, info.sHi)],
       ['Level 5 · Mastery', L('[Olympiad] Compute radiation force or capacitor displacement B-field in ' + tEn + '.', '[Olympiad] ' + tHi + ' में विकिरण बल या संधारित्र B-क्षेत्र की गणना करें।'), L(info.derivEn, info.derivHi), L(info.sEn, info.sHi)],
       ['Board Level', L('State and derive the core relation of ' + tEn + '.', tHi + ' का मुख्य नियम व सूत्र व्युत्पत्ति सहित लिखें।'), L(info.defEn, info.defHi), L(info.derivEn, info.derivHi)]
      ].forEach(function (lv, qi) {
        out += '<article class="practice-question" data-level="' + lv[0] + '"><h4>' + L('Question ', 'प्रश्न ') + (qi + 1) + ' · ' + lv[0] + '</h4><p>' + lv[1] + '</p><details><summary>' + L('Reveal hint', 'संकेत देखें') + '</summary><p>' + lv[2] + '</p></details><details><summary>' + L('Reveal step-by-step solution', 'उत्तर व विधि देखें') + '</summary><p>' + lv[3] + '</p></details></article>';
      });
      out += '<h3>18. ' + L('Topic Summary & Revision Notes', 'Topic का Summary और Revision Notes') + '</h3><div class="good notes-only"><ul><li>' + L(info.defEn, info.defHi) + '</li><li><b>' + L('Key Formula:', 'मुख्य सूत्र:') + '</b> ' + info.fx[0][2] + '</li></ul></div></div>';
      return out;
    }

    return { h: sec.h, dg: info.dgOverride || sec.dg || null, d3: (use3D ? info.d3Key : null) || sec.d3 || null, cap: sec.cap || { en: tEn, hi: tHi }, cap3: (use3D ? (sec.cap || { en: tEn, hi: tHi }) : null) || sec.cap3 || null, visualPlan: sec.visualPlan || null, photo: sec.photo || null, body: { en: buildBody(false), hi: buildBody(true) } };
  }

  var ch = CH.filter(function (c) { return c.id === 'physics-electromagnetic-waves'; })[0];
  if (ch && Array.isArray(ch.sections)) ch.sections = ch.sections.map(upgradeSection);
})();
