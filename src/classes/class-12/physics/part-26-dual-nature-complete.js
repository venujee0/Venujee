// Part 26 Complete Upgrade: Class 12 Physics — Dual Nature of Radiation and Matter
(function () {
  'use strict';
  var CH = window.VENU_CHAPTERS_DATA || [];
  var DG = window.VENU_DG || {};
  DG['phys12_pe_i2d'] = window.VENU_I2D_SVG('photoelectric_2d');

  function cleanTitle(str) {
    return String(str || '').replace(/^\d+(?:\.\d+)*\.?\s*/, '').trim();
  }

  var BANK = [
    {
      re: /Wave nature|Particle nature|Photoelectric effect|Hertz and Lenard|Threshold|Work function|Effect of intensity|Effect of frequency|Einstein|Graphs:|Photon model|Photoelectric and de Broglie/i,
      dgOverride: 'phys12_pe_i2d',
      defEn: '<b>Photon Energy & Momentum:</b> E = hν = hc/λ (≈ 1240 eV·nm / λ_nm), p = h/λ = E/c, rest mass m₀ = 0. <b>Einstein’s Photoelectric Equation:</b> K_max = eV₀ = hν − φ₀ = h(ν − ν₀).',
      defHi: '<b>फोटॉन ऊर्जा व संवेग:</b> E = hν = hc/λ (≈ 1240 eV·nm / λ_nm), p = h/λ। <b>आइंस्टीन का प्रकाश-विद्युत समीकरण:</b> K_max = eV₀ = hν − φ₀।',
      physEn: 'Intensity controls the NUMBER of photons per second (hence Saturation Current), while Frequency ν controls the ENERGY of each photon (hence K_max and Stopping Potential V₀)!',
      physHi: 'तीव्रता प्रति सेकंड फोटॉनों की संख्या (संतृप्त धारा) नियंत्रित करती है, जबकि आवृत्ति ν प्रत्येक फोटॉन की ऊर्जा (K_max व निरोधी विभव V₀) नियंत्रित करती है!',
      fx: [['Photoelectric & Photon', 'प्रकाश-विद्युत समीकरण', 'E = hc/λ ; K_max = eV₀ = hν − φ₀ ; Slope(V₀ vs ν) = h/e ; F_rad = (I A / c)(1 + R)']],
      derivEn: 'One photon transfers all energy hν to one electron; minimum energy φ₀ is spent escaping the metal surface, leaving K_max = hν − φ₀ = eV₀.',
      derivHi: 'एक फोटॉन अपनी पूरी ऊर्जा hν एक इलेक्ट्रॉन को देता है; कार्यफलन φ₀ खर्च होने के बाद शेष ऊर्जा K_max = hν − φ₀ बचती है।',
      rulesEn: 'Photoelectric emission is instantaneous (< 10⁻⁹ s) ONLY if ν ≥ ν₀ (or λ ≤ λ₀ = hc/φ₀), regardless of how bright the light is!',
      rulesHi: 'प्रकाश-विद्युत उत्सर्जन तात्क्षणिक होता है, पर केवल तभी जब ν ≥ ν₀ (या λ ≤ λ₀) हो—कम आवृत्ति पर कितनी भी तीव्रता से उत्सर्जन नहीं होगा!',
      trickEn: 'Radiation Force on a flat surface of area A, power P = I·A, reflectivity R: F = (P/c)(1 + R) (0 for perfect absorber, 2P/c for perfect mirror)!',
      trickHi: 'P शक्ति वाली किरण से परावर्तकता R वाली सतह पर विकिरण बल F = (P/c)(1 + R) होता है!',
      trapEn: 'Saying ALL emitted photoelectrons have kinetic energy K_max—electrons from deeper layers lose energy in collisions, so 0 ≤ K ≤ K_max!',
      trapHi: 'सभी उत्सर्जित इलेक्ट्रॉनों की गतिज ऊर्जा K_max मान लेना—वास्तव में गतिज ऊर्जा 0 से K_max के बीच होती है!',
      qEn: '[JEE Adv] Light of wavelength 310 nm falls on a metal plate of work function 2.0 eV. Find the stopping potential V₀, and find the maximum velocity of photoelectrons. Also, if a 10 mW beam of this light is 50% reflected and 50% absorbed normally, find the radiation force on the plate.',
      qHi: '[JEE Adv] 2.0 eV कार्यफलन वाली धातु पर 310 nm का प्रकाश गिरता है। निरोधी विभव V₀ ज्ञात करें, तथा यदि 10 mW किरण का 50% परावर्तित और 50% अवशोषित हो, तो विकिरण बल ज्ञात करें।',
      sEn: 'E = 1240 / 310 = 4.0 eV. K_max = 4.0 − 2.0 = 2.0 eV ⇒ V₀ = 2.0 V. Radiation force F = (P/c)(1 + R) = (10×10⁻³ / 3×10⁸)(1 + 0.5) = 5 × 10⁻¹¹ N.',
      sHi: 'E = 1240/310 = 4.0 eV ⇒ K_max = 2.0 eV ⇒ V₀ = 2.0 V। विकिरण बल F = (10⁻² / 3×10⁸)(1.5) = 5 × 10⁻¹¹ N।'
    },
    {
      re: /Matter waves|de Broglie|Davisson–Germer|Wave-particle duality/i,
      dgOverride: 'phys12_pe_i2d',
      defEn: '<b>de Broglie Wavelength:</b> λ = h/p = h/(mv) = h/√(2mK). <b>Accelerated Electron (V volts):</b> λ_e = 12.27 / √V Å (1.227/√V nm). <b>Davisson–Germer:</b> Proved wave nature of electrons via nickel-crystal diffraction.',
      defHi: '<b>डी-ब्रॉग्ली तरंगदैर्घ्य:</b> λ = h/p = h/√(2mK)। <b>V वोल्ट से त्वरित इलेक्ट्रॉन:</b> λ_e = 12.27 / √V Å। <b>डेविसन–जर्मर:</b> इलेक्ट्रॉन के तरंग स्वभाव की पुष्टि।',
      physEn: 'In Bohr’s atom, an orbit of radius r is stationary ONLY because it fits an integer number of de Broglie waves: 2πr = nλ ⇒ mvr = nh/(2π)!',
      physHi: 'बोर कक्षा में 2πr = nλ (पूर्ण संख्या में डी-ब्रॉग्ली तरंगें) समाहित होने से ही कोणीय संवेग mvr = nh/(2π) क्वांटीकृत होता है!',
      fx: [['de Broglie Formulas', 'डी-ब्रॉग्ली सूत्र', 'λ = h/p = h/√(2mqV) ; λ_electron = 12.27/√V Å ; λ_proton = 0.286/√V Å ; λ_alpha = 0.101/√V Å']],
      derivEn: 'Kinetic energy K = qV = p²/(2m) ⇒ p = √(2mqV) ⇒ λ = h / √(2mqV). Substituting e, m_e, h gives 12.27/√V Å.',
      derivHi: 'K = qV = p²/(2m) से p = √(2mqV) ⇒ λ = h/√(2mqV) प्राप्त होता है।',
      rulesEn: 'For thermal neutrons at temperature T (Kelvin): K_avg = (3/2)k_B T or k_B T (most probable) ⇒ λ = h / √(3 m k_B T).',
      rulesHi: 'T ताप पर तापीय न्यूट्रॉन के लिए λ = h / √(3 m k_B T) का उपयोग करें।',
      trickEn: 'When a proton and an α-particle are accelerated through the SAME potential V: ratio λ_p / λ_α = √[(m_α q_α)/(m_p q_p)] = √(4 × 2) = 2√2!',
      trickHi: 'समान विभव V से त्वरित प्रोटॉन व α-कण के लिए λ_p / λ_α = √(4 × 2) = 2√2 होता है!',
      trapEn: 'Using λ = 12.27/√V Å for protons or alpha particles instead of electrons!',
      trapHi: 'प्रोटॉन या अल्फा कण पर भी इलेक्ट्रॉन वाला सूत्र 12.27/√V Å लगा देना!',
      qEn: '[JEE Adv] An electron and a photon each have a de Broglie / electromagnetic wavelength of 1.0 nm. Find the ratio of the kinetic energy of the electron to the energy of the photon.',
      qHi: '[JEE Adv] एक इलेक्ट्रॉन और एक फोटॉन दोनों की तरंगदैर्घ्य 1.0 nm है। इलेक्ट्रॉन की गतिज ऊर्जा और फोटॉन की ऊर्जा का अनुपात ज्ञात करें।',
      sEn: 'Both have identical momentum p = h/λ! Photon energy E_ph = pc = hc/λ = 1240 eV. Electron KE: K_e = p²/(2m_e) = (hc/λ)² / (2 m_e c²) = (1240 eV)² / (2 × 0.511 × 10⁶ eV) ≈ 1.50 eV. Ratio K_e / E_ph ≈ 1.50 / 1240 ≈ 1.21 × 10⁻³.',
      sHi: 'दोनों का संवेग p = h/λ समान है! E_ph = 1240 eV तथा K_e = (1240)²/(2 × 511000) ≈ 1.50 eV ⇒ अनुपात ≈ 1.21 × 10⁻³।'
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

    function buildBody(isHi) {
      var L = function (e, h) { return isHi ? h : e; }, title = isHi ? tHi : tEn, orig = isHi ? origHi : origEn;
      var out = '<div class="part-topic" data-part-complete="1">';
      out += '<h3>1. ' + L('Introduction', 'Topic का परिचय (Introduction)') + '</h3><p>' + L('This topic covers <b>' + tEn + '</b> completely—from quantum photons to JEE Advanced radiation pressure & de Broglie waves.', 'इस टॉपिक में <b>' + tHi + '</b> की पूरी अवधारणा—फोटॉन सिद्धांत से लेकर JEE Advanced विकिरण दाब व डी-ब्रॉग्ली तरंगों तक—शामिल है।') + '</p>';
      out += '<h3>2. ' + L('Basic Concept — From Scratch', 'Basic Concept – बिल्कुल शुरुआत से') + '</h3>' + orig;
      out += '<div class="def-box"><b>📘 3. ' + L('Definition & Key Terms', 'Definition और महत्वपूर्ण Terms') + ':</b> ' + L(info.defEn, info.defHi) + '</div>';
      out += '<h3>4. ' + L('Physical Meaning — What Really Happens', 'Physical Meaning – असल में क्या हो रहा है') + '</h3><p>' + L(info.physEn, info.physHi) + '</p>';
      out += '<h3>5. ' + L('Types / Classification', 'सभी प्रकार (Types / Classification)') + '</h3><ul><li>' + L('Photon-Particle interaction vs Matter-Wave diffraction regimes in ' + title + '.', title + ' में फोटॉन–इलेक्ट्रॉन अन्योन्यक्रिया तथा द्रव्य तरंग विवर्तन।') + '</li></ul>';
      out += '<h3>6. ' + L('All Necessary Formulas', 'सभी जरूरी Formulas') + '</h3><div class="fbox">' + info.fx.map(function (f) { return '<div class="frow"><div class="fl">' + L(f[0], f[1]) + '</div><div class="fx">' + f[2] + '</div></div>'; }).join('') + '</div>';
      out += '<h3>7. ' + L('Formula Derivation — Step by Step', 'Formula की Derivation – Step by Step') + '</h3><ol><li>' + L(info.derivEn, info.derivHi) + '</li></ol>';
      out += '<h3>8. ' + L('Rules & Conditions', 'सभी नियम और Conditions') + '</h3><ul><li>' + L(info.rulesEn, info.rulesHi) + '</li></ul>';
      out += '<h3>9. ' + L('2D Diagrams & Graphs', '2D Diagrams और Graphs') + '</h3><p>' + L('Use the interactive Photoelectric Effect simulator below.', 'नीचे दिए गए प्रकाश-विद्युत प्रभाव सिमुलेटर में hν व φ₀ बदलकर K_max देखें।') + '</p><div class="slot-2d"></div>';
      out += '<h3>11. ' + L('Solved Examples — Easy to Hard', 'Solved Examples – आसान से कठिन') + '</h3><article class="ex"><div class="exh"><b>' + L('Hard Solved Example', 'कठिन हल किया गया उदाहरण') + '</b><span class="pill">JEE Advanced / Olympiad</span></div><div class="exq">' + L(info.qEn, info.qHi) + '</div><div class="sol-l">' + L('Solution', 'हल') + '</div><div class="exa">' + L(info.sEn, info.sHi) + '</div></article>';
      out += '<h3>12. ' + L('Question Solving Methods', 'अलग-अलग Question Solving Methods') + '</h3><ol><li>' + L('Use E = 1240/λ(nm) in eV for fast calculations without SI unit powers!', 'गणना तेज़ करने हेतु सीधे E(eV) = 1240 / λ(nm) का उपयोग करें!') + '</li></ol>';
      out += '<h3>13. ' + L('Special Cases & Short Tricks', 'Special Cases और Short Tricks') + '</h3><ul><li>' + L(info.trickEn, info.trickHi) + '</li></ul>';
      out += '<h3>14. ' + L('Common Mistakes & Conceptual Traps', 'Common Mistakes और Conceptual Traps') + '</h3><ul><li>' + L(info.trapEn, info.trapHi) + '</li></ul>';
      out += '<h3>15–17. ' + L('Practice Questions (Board + Level 1 Basic to Level 5 Mastery)', 'अभ्यास प्रश्न (Board + Level 1 से Level 5 Mastery तक)') + '</h3>';
      [['Level 1 · Basic', L('Apply ' + info.fx[0][2] + ' directly.', 'सीधे मुख्य सूत्र का उपयोग करें।'), L(info.fx[0][2], info.fx[0][2]), L(info.sEn, info.sHi)],
       ['Level 2 · Intermediate', L('Compare K_max, V₀, or λ for two wavelengths in ' + tEn + '.', tHi + ' में दो तरंगदैर्घ्यों के लिए K_max, V₀ या λ की तुलना करें।'), L(info.trickEn, info.trickHi), L(info.sEn, info.sHi)],
       ['Level 3 · JEE Main', L(info.qEn.replace(/^\[[^\]]+\]\s*/, ''), info.qHi.replace(/^\[[^\]]+\]\s*/, '')), L(info.rulesEn, info.rulesHi), L(info.sEn, info.sHi)],
       ['Level 4 · JEE Advanced', L(info.qEn, info.qHi), L(info.derivEn, info.derivHi), L(info.sEn, info.sHi)],
       ['Level 5 · Mastery', L('[Olympiad] Compute radiation force or relativistic/photon-electron energy ratio.', '[Olympiad] विकिरण बल या फोटॉन–इलेक्ट्रॉन ऊर्जा अनुपात ज्ञात करें।'), L(info.derivEn, info.derivHi), L(info.sEn, info.sHi)],
       ['Board Level', L('State Einstein’s equation / de Broglie law and plot the graphs.', 'आइंस्टीन समीकरण / डी-ब्रॉग्ली नियम व ग्राफ़ लिखें।'), L(info.defEn, info.defHi), L(info.derivEn, info.derivHi)]
      ].forEach(function (lv, qi) {
        out += '<article class="practice-question" data-level="' + lv[0] + '"><h4>' + L('Question ', 'प्रश्न ') + (qi + 1) + ' · ' + lv[0] + '</h4><p>' + lv[1] + '</p><details><summary>' + L('Reveal hint', 'संकेत देखें') + '</summary><p>' + lv[2] + '</p></details><details><summary>' + L('Reveal step-by-step solution', 'उत्तर व विधि देखें') + '</summary><p>' + lv[3] + '</p></details></article>';
      });
      out += '<h3>18. ' + L('Topic Summary & Revision Notes', 'Topic का Summary और Revision Notes') + '</h3><div class="good notes-only"><ul><li>' + L(info.defEn, info.defHi) + '</li><li><b>' + L('Key Formula:', 'मुख्य सूत्र:') + '</b> ' + info.fx[0][2] + '</li></ul></div></div>';
      return out;
    }

    return { h: sec.h, dg: info.dgOverride || sec.dg || null, d3: sec.d3 || null, cap: sec.cap || { en: tEn, hi: tHi }, cap3: sec.cap3 || null, visualPlan: sec.visualPlan || null, photo: sec.photo || null, body: { en: buildBody(false), hi: buildBody(true) } };
  }

  var ch = CH.filter(function (c) { return c.id === 'physics-dual-nature-of-radiation-and-matter'; })[0];
  if (ch && Array.isArray(ch.sections)) ch.sections = ch.sections.map(upgradeSection);
})();
