// Part 20 Complete Upgrade: Class 12 Physics — Chapter 5: Magnetism and Matter
(function () {
  'use strict';
  var CH = window.VENU_CHAPTERS_DATA || [];
  var DG = window.VENU_DG || {};
  DG['phys12_c5_i2d'] = window.VENU_I2D_SVG('hysteresis_2d');

  function cleanTitle(str) {
    return String(str || '').replace(/^\d+(?:\.\d+)*\.?\s*/, '').replace(/[.;]+$/, '').trim();
  }

  var BANK = [
    {
      re: /Bar magnet|Magnetic field lines|equivalent solenoid|Torque on a magnetic|Magnetic dipole moment|Earth's magnetism/i,
      has3D: true,
      d3Key: 'dipole3d',
      dgOverride: 'phys12_c5_i2d',
      defEn: '<b>Magnetic Dipole:</b> m = q_m(2l) = N I A (A·m² = J/T). <b>Bar Magnet Far-Field:</b> B_axial = (μ₀/4π)(2m/r³), B_eq = (μ₀/4π)(m/r³). <b>Torque & Energy:</b> τ = m × B, U = −m · B, Oscillation T = 2π√(I / (mB)). <b>Gauss’s Law:</b> ∮ B·dA = 0 (no magnetic monopoles!).',
      defHi: '<b>चुंबकीय द्विध्रुव:</b> m = q_m(2l) = NIA। <b>छड़ चुंबक क्षेत्र:</b> B_axial = (μ₀/4π)(2m/r³), B_eq = (μ₀/4π)(m/r³)। <b>गॉस नियम:</b> ∮ B·dA = 0 (एकल चुंबकीय ध्रुव संभव नहीं)। <b>दोलनकाल:</b> T = 2π√(I / mB)।',
      physEn: 'Magnetic field lines ALWAYS form closed continuous loops (unlike electrostatic lines)—going N → S outside and S → N inside a bar magnet!',
      physHi: 'चुंबकीय क्षेत्र रेखाएँ हमेशा बंद लूप बनाती हैं—चुंबक के बाहर N से S तथा भीतर S से N की ओर!',
      fx: [['Bar Magnet & Oscillation', 'छड़ चुंबक व भू-चुंबकत्व', 'B_ax = 2B_eq = (μ₀/4π)(2m/r³) ; T = 2π√(I/(mB)) ; B_H = B cos δ, B_V = B sin δ ; tan δ_app = tan δ / cos α']],
      derivEn: 'For small angular displacement θ of a bar magnet in uniform B: τ = −mB sin θ ≈ −(mB)θ ⇒ α = −(mB/I)θ ⇒ T = 2π√(I/(mB)).',
      derivHi: 'समान क्षेत्र B में छोटे कोण θ पर τ = −mBθ ⇒ T = 2π√(I / mB) प्राप्त होता है।',
      rulesEn: 'Cutting a bar magnet of moment m and pole strength q_m into n equal parts: transversely (length L/n) ⇒ m\' = m/n, q_m unchanged; longitudinally (area A/n) ⇒ m\' = m/n, q_m\' = q_m/n!',
      rulesHi: 'चुंबक को लंबाई के लंबवत n बराबर भागों में काटने पर ध्रुव सामर्थ्य वही रहता है पर द्विध्रुव आघूर्ण m/n हो जाता है; लंबाई के अनुदिश काटने पर दोनों 1/n होते हैं!',
      trickEn: 'Apparent dip δ\' in a vertical plane making angle α with magnetic meridian: cot²δ\' + cot²δ\'\' = cot²δ (for two mutually perpendicular vertical planes)!',
      trickHi: 'दो परस्पर लंबवत ऊर्ध्वाधर तलों में आभासी नति कोण δ₁, δ₂ होने पर वास्तविक नति δ के लिए सीधे cot²δ = cot²δ₁ + cot²δ₂ लगाएँ!',
      trapEn: 'Thinking an orbiting electron has μ_L/L = e/m instead of e/(2m) (gyromagnetic ratio = q/(2m))!',
      trapHi: 'घूमते इलेक्ट्रॉन के लिए चुंबकीय आघूर्ण व कोणीय संवेग का अनुपात e/m मान लेना—सही अनुपात e/(2m) होता है!',
      qEn: '[JEE Adv] A dip needle shows an apparent dip of 45° in a vertical plane at angle α to the magnetic meridian, and 30° in a vertical plane perpendicular to the first. Find the true angle of dip δ at that place.',
      qHi: '[JEE Adv] चुंबकीय याम्योत्तर से α कोण पर बने ऊर्ध्वाधर तल में आभासी नति कोण 45° और उसके लंबवत ऊर्ध्वाधर तल में 30° दिखता है। वास्तविक नति कोण δ ज्ञात करें।',
      sEn: 'Using cot²δ = cot²δ₁ + cot²δ₂: cot²δ = cot²45° + cot²30° = 1² + (√3)² = 1 + 3 = 4 ⇒ cot δ = 2 ⇒ tan δ = 1/2 ⇒ δ = tan⁻¹(1/2) ≈ 26.57°.',
      sHi: 'cot²δ = cot²45° + cot²30° = 1 + 3 = 4 ⇒ cot δ = 2 ⇒ δ = tan⁻¹(1/2)।'
    },
    {
      re: /Magnetisation|Diamagnetic|Paramagnetic|Ferromagnetic|Comparison of dia|Permanent magnets|Magnetic field and magnetisation/i,
      dgOverride: 'phys12_c5_i2d',
      defEn: '<b>Magnetic Intensity (H) & Magnetisation (M):</b> B = μ₀(H + M), M = χ H, μ_r = 1 + χ. <b>Diamagnetic:</b> χ < 0 (small, T-independent, e.g., Bi, Cu, Superconductors χ = −1). <b>Paramagnetic:</b> χ > 0 (small, χ = C/T Curie’s Law). <b>Ferromagnetic:</b> χ ≫ 1, domains, hysteresis, χ = C/(T − T_c) above Curie temp T_c.',
      defHi: '<b>चुंबकीय तीव्रता (H) व चुंबकन (M):</b> B = μ₀(H + M), M = χH, μ_r = 1 + χ। <b>प्रतिचुंबकीय:</b> χ < 0 (ताप स्वतंत्र)। <b>अनुचुंबकीय:</b> χ > 0 (क्यूरी नियम χ = C/T)। <b>लौहचुंबकीय:</b> χ ≫ 1, डोमेन, शैथिल्य।',
      physEn: 'Area of the B–H hysteresis loop equals energy dissipated as heat per unit volume per cycle! Soft iron (narrow loop, high μ, low retentivity/coercivity) is ideal for transformer cores & electromagnets; steel/Alnico (high retentivity & coercivity) for permanent magnets!',
      physHi: 'B–H शैथिल्य लूप का क्षेत्रफल प्रति चक्र प्रति एकांक आयतन ऊष्मा हानि दर्शाता है! नर्म लोहा (संकीर्ण लूप) ट्रांसफॉर्मर कोर के लिए और स्टील/अलनिको स्थायी चुंबक के लिए श्रेष्ठ हैं!',
      fx: [['Magnetic Materials', 'चुंबकीय पदार्थ सूत्र', 'B = μ₀(H + M) ; M = χH ; μ_r = 1 + χ ; Curie: χ = C/T ; Curie-Weiss: χ = C/(T − T_c)']],
      derivEn: 'Total field B = B_ext + B_mat = μ₀H + μ₀M = μ₀(1 + χ)H = μ₀ μ_r H ⇒ μ_r = 1 + χ.',
      derivHi: 'कुल क्षेत्र B = μ₀H + μ₀M = μ₀(1 + χ)H ⇒ आपेक्षिक चुंबकशीलता μ_r = 1 + χ।',
      rulesEn: 'Diamagnetic materials move from STRONGER to WEAKER field; Paramagnetic & Ferromagnetic move from WEAKER to STRONGER field!',
      rulesHi: 'प्रतिचुंबकीय पदार्थ प्रबल से दुर्बल क्षेत्र की ओर, जबकि अनुचुंबकीय व लौहचुंबकीय दुर्बल से प्रबल क्षेत्र की ओर जाते हैं!',
      trickEn: 'For a superconductor (Meissner effect: B_inside = 0): μ_r = 0 ⇒ χ = −1 (perfect diamagnet)!',
      trickHi: 'अतिचालक के भीतर B = 0 (माइस्नर प्रभाव) होने से μ_r = 0 तथा χ = −1 होता है!',
      trapEn: 'Saying diamagnetism obeys Curie’s Law—diamagnetism is temperature-INDEPENDENT!',
      trapHi: 'प्रतिचुंबकीय पदार्थों पर भी क्यूरी नियम χ ∝ 1/T लगा देना—प्रतिचुंबकत्व ताप से स्वतंत्र होता है!',
      qEn: '[JEE Adv] A toroid of mean circumference 40 cm has 400 turns carrying 2 A current around an iron core of relative permeability μ_r = 500. Find (a) magnetic intensity H, (b) magnetisation M, and (c) magnetic field B inside the core.',
      qHi: '[JEE Adv] 40 cm माध्य परिधि वाले टोरॉइड में 400 फेरे व 2 A धारा है और क्रोड की μ_r = 500 है। (a) H, (b) M तथा (c) B ज्ञात करें।',
      sEn: 'n = 400 / 0.40 = 1000 turns/m. (a) H = n I = 1000 × 2 = 2000 A/m. (b) χ = μ_r − 1 = 499 ⇒ M = χ H = 499 × 2000 = 9.98 × 10⁵ A/m. (c) B = μ₀ μ_r H = 4π×10⁻⁷ × 500 × 2000 = 0.4π ≈ 1.257 T.',
      sHi: 'n = 1000/m। (a) H = nI = 2000 A/m। (b) M = (μ_r − 1)H = 9.98×10⁵ A/m। (c) B = μ₀μ_r H ≈ 1.257 T।'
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
      var L = function (e, h) { return isHi ? h : e; }, title = isHi ? tHi : tEn, orig = isHi ? origHi : origEn;
      var out = '<div class="part-topic" data-part-complete="1">';
      out += '<h3>1. ' + L('Introduction', 'Topic का परिचय (Introduction)') + '</h3><p>' + L('This topic covers <b>' + tEn + '</b> completely—from bar-magnet dipoles and Earth’s magnetism to JEE Advanced hysteresis & susceptibility.', 'इस टॉपिक में <b>' + tHi + '</b> की पूरी अवधारणा—छड़ चुंबक व भू-चुंबकत्व से लेकर JEE Advanced शैथिल्य व चुंबकीय प्रवृत्ति प्रश्नों तक—शामिल है।') + '</p>';
      out += '<h3>2. ' + L('Basic Concept — From Scratch', 'Basic Concept – बिल्कुल शुरुआत से') + '</h3>' + orig;
      out += '<div class="def-box"><b>📘 3. ' + L('Definition & Key Terms', 'Definition और महत्वपूर्ण Terms') + ':</b> ' + L(info.defEn, info.defHi) + '</div>';
      out += '<h3>4. ' + L('Physical Meaning — What Really Happens', 'Physical Meaning – असल में क्या हो रहा है') + '</h3><p>' + L(info.physEn, info.physHi) + '</p>';
      out += '<h3>5. ' + L('Types / Classification', 'सभी प्रकार (Types / Classification)') + '</h3><ul><li>' + L('Diamagnetic (χ<0), Paramagnetic (χ>0), and Ferromagnetic (χ≫1) behaviors in ' + title + '.', title + ' में प्रतिचुंबकीय, अनुचुंबकीय व लौहचुंबकीय पदार्थों का वर्गीकरण।') + '</li></ul>';
      out += '<h3>6. ' + L('All Necessary Formulas', 'सभी जरूरी Formulas') + '</h3><div class="fbox">' + info.fx.map(function (f) { return '<div class="frow"><div class="fl">' + L(f[0], f[1]) + '</div><div class="fx">' + f[2] + '</div></div>'; }).join('') + '</div>';
      out += '<h3>7. ' + L('Formula Derivation — Step by Step', 'Formula की Derivation – Step by Step') + '</h3><ol><li>' + L(info.derivEn, info.derivHi) + '</li></ol>';
      out += '<h3>8. ' + L('Rules & Conditions', 'सभी नियम और Conditions') + '</h3><ul><li>' + L(info.rulesEn, info.rulesHi) + '</li></ul>';
      out += '<h3>9. ' + L('2D Diagrams & Graphs', '2D Diagrams और Graphs') + '</h3><p>' + L('Use the interactive Earth Dip Angle & Magnetic Component simulator below.', 'नीचे दिए गए भू-चुंबकत्व नति कोण सिमुलेटर में कोण δ बदलकर B_H व B_V देखें।') + '</p><div class="slot-2d"></div>';
      if (use3D) out += '<h3>10. ' + L('3D Model / Animation', '3D Model / Animation') + '</h3><p>' + L('Explore the interactive 3D bar magnet dipole field model below.', 'नीचे दिए गए 3D मॉडल में चुंबकीय द्विध्रुव क्षेत्र देखें।') + '</p><div class="slot-3d"></div>';
      out += '<h3>11. ' + L('Solved Examples — Easy to Hard', 'Solved Examples – आसान से कठिन') + '</h3><article class="ex"><div class="exh"><b>' + L('Hard Solved Example', 'कठिन हल किया गया उदाहरण') + '</b><span class="pill">JEE Advanced / Olympiad</span></div><div class="exq">' + L(info.qEn, info.qHi) + '</div><div class="sol-l">' + L('Solution', 'हल') + '</div><div class="exa">' + L(info.sEn, info.sHi) + '</div></article>';
      out += '<h3>12. ' + L('Question Solving Methods', 'अलग-अलग Question Solving Methods') + '</h3><ol><li>' + L('Use electrostatic–magnetostatic analogy (p→m, 1/4πε₀→μ₀/4π) for dipole fields, and cot²δ = cot²δ₁ + cot²δ₂ for apparent dip.', 'द्विध्रुव क्षेत्रों में स्थिरवैद्युत समरूपता (p→m) और आभासी नति में cot²δ = cot²δ₁ + cot²δ₂ लगाएँ।') + '</li></ol>';
      out += '<h3>13. ' + L('Special Cases & Short Tricks', 'Special Cases और Short Tricks') + '</h3><ul><li>' + L(info.trickEn, info.trickHi) + '</li></ul>';
      out += '<h3>14. ' + L('Common Mistakes & Conceptual Traps', 'Common Mistakes और Conceptual Traps') + '</h3><ul><li>' + L(info.trapEn, info.trapHi) + '</li></ul>';
      out += '<h3>15–17. ' + L('Practice Questions (Board + Level 1 Basic to Level 5 Mastery)', 'अभ्यास प्रश्न (Board + Level 1 से Level 5 Mastery तक)') + '</h3>';
      [['Level 1 · Basic', L('Apply ' + info.fx[0][2] + ' directly.', 'सीधे मुख्य सूत्र का उपयोग करें।'), L(info.fx[0][2], info.fx[0][2]), L(info.sEn, info.sHi)],
       ['Level 2 · Intermediate', L('Solve a cut-magnet, Curie’s law, or B–H–M problem on ' + tEn + '.', tHi + ' पर कटा चुंबक, क्यूरी नियम या B–H–M प्रश्न हल करें।'), L(info.trickEn, info.trickHi), L(info.sEn, info.sHi)],
       ['Level 3 · JEE Main', L(info.qEn.replace(/^\[[^\]]+\]\s*/, ''), info.qHi.replace(/^\[[^\]]+\]\s*/, '')), L(info.rulesEn, info.rulesHi), L(info.sEn, info.sHi)],
       ['Level 4 · JEE Advanced', L(info.qEn, info.qHi), L(info.derivEn, info.derivHi), L(info.sEn, info.sHi)],
       ['Level 5 · Mastery', L('[Olympiad] Derive the apparent-dip identity or hysteresis-loss integral in ' + tEn + '.', '[Olympiad] ' + tHi + ' में आभासी नति संबंध या शैथिल्य ऊर्जा हानि सिद्ध करें।'), L(info.derivEn, info.derivHi), L(info.sEn, info.sHi)],
       ['Board Level', L('State and compare properties/laws in ' + tEn + '.', tHi + ' के मुख्य गुण व नियम लिखें।'), L(info.defEn, info.defHi), L(info.derivEn, info.derivHi)]
      ].forEach(function (lv, qi) {
        out += '<article class="practice-question" data-level="' + lv[0] + '"><h4>' + L('Question ', 'प्रश्न ') + (qi + 1) + ' · ' + lv[0] + '</h4><p>' + lv[1] + '</p><details><summary>' + L('Reveal hint', 'संकेत देखें') + '</summary><p>' + lv[2] + '</p></details><details><summary>' + L('Reveal step-by-step solution', 'उत्तर व विधि देखें') + '</summary><p>' + lv[3] + '</p></details></article>';
      });
      out += '<h3>18. ' + L('Topic Summary & Revision Notes', 'Topic का Summary और Revision Notes') + '</h3><div class="good notes-only"><ul><li>' + L(info.defEn, info.defHi) + '</li><li><b>' + L('Key Formula:', 'मुख्य सूत्र:') + '</b> ' + info.fx[0][2] + '</li></ul></div></div>';
      return out;
    }

    return { h: sec.h, dg: info.dgOverride || sec.dg || null, d3: (use3D ? info.d3Key : null) || sec.d3 || null, cap: sec.cap || { en: tEn, hi: tHi }, cap3: (use3D ? (sec.cap || { en: tEn, hi: tHi }) : null) || sec.cap3 || null, visualPlan: sec.visualPlan || null, photo: sec.photo || null, body: { en: buildBody(false), hi: buildBody(true) } };
  }

  var ch = CH.filter(function (c) { return c.id === 'physics-magnetism-and-matter'; })[0];
  if (ch && Array.isArray(ch.sections)) ch.sections = ch.sections.map(upgradeSection);
})();
