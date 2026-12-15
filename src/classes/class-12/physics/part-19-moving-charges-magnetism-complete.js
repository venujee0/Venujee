// Part 19 Complete Upgrade: Class 12 Physics — Chapter 4: Moving Charges and Magnetism
(function () {
  'use strict';
  var CH = window.VENU_CHAPTERS_DATA || [];
  var DG = window.VENU_DG || {};
  DG['phys12_c4_i2d'] = window.VENU_I2D_SVG('lorentz_helix_2d');

  function cleanTitle(str) {
    return String(str || '').replace(/^\d+(?:\.\d+)*\.?\s*/, '').replace(/[.;]+$/, '').trim();
  }

  var BANK = [
    {
      re: /Magnetic field|Oersted|Lorentz force|Motion of a charged|Circular motion in a magnetic|Velocity selector|Cyclotron/i,
      has3D: true,
      d3Key: 'helix3d',
      dgOverride: 'phys12_c4_i2d',
      defEn: '<b>Lorentz Force:</b> F = q(E + v × B). Magnetic force F_B = q(v × B) is ALWAYS perpendicular to v, does ZERO work, and keeps speed constant! <b>Circular/Helical Path:</b> R = mv sin θ / (qB), Time Period T = 2πm / (qB) (independent of v and θ!), Pitch p = (v cos θ) T.',
      defHi: '<b>लॉरेंज बल:</b> F = q(E + v × B)। चुंबकीय बल सदैव v के लंबवत होता है, शून्य कार्य करता है व चाल नियत रखता है! <b>त्रिज्या:</b> R = mv sin θ/(qB); <b>आवर्तकाल:</b> T = 2πm/(qB); <b>पिच:</b> (v cos θ)T।',
      physEn: 'In a Velocity Selector (crossed E ⊥ B), only particles with exact speed v = E / B pass undeflected regardless of their charge q or mass m!',
      physHi: 'वेग चयनकर्ता (E ⊥ B) में केवल v = E / B चाल वाले कण बिना विचलित हुए सीधे निकल जाते हैं—चाहे उनका आवेश q या द्रव्यमान m कुछ भी हो!',
      fx: [['Lorentz, Cyclotron & Helix', 'लॉरेंज व साइक्लोट्रॉन सूत्र', 'F = q(E + v×B) ; R = mv sin θ/(qB) ; T = 2πm/(qB) ; p = 2πmv cos θ/(qB) ; v_sel = E/B']],
      derivEn: 'Centripetal force = q v_⊥ B ⇒ m v_⊥² / R = q v_⊥ B ⇒ R = m v_⊥/(qB). Time period T = 2πR / v_⊥ = 2πm/(qB).',
      derivHi: 'mv_⊥²/R = qv_⊥B से त्रिज्या R = mv_⊥/(qB) तथा आवर्तकाल T = 2πR/v_⊥ = 2πm/(qB) प्राप्त होता है।',
      rulesEn: 'If a uniform magnetic field B exists only in a strip of width d, a particle entering perpendicularly exits at angle sin θ = d / R (if d < R) or reflects back in a semicircle (if d ≥ R)!',
      rulesHi: 'यदि B केवल d चौड़ाई की पट्टी में हो, तो लंबवत प्रवेश करने पर sin θ = d / R (d < R होने पर); यदि d ≥ R तो कण अर्धवृत्त बनाकर वापस लौट आता है!',
      trickEn: 'In a magnetic field, kinetic energy K = ½mv² never changes, so p = √(2mK) ⇒ R = √(2mK)/(qB) = √(2m q V)/(qB)!',
      trickHi: 'समान विभवांतर V से त्वरित कणों की त्रिज्या R = √(2mV/q) / B होती है—ड्यूटेरॉन, प्रोटॉन व अल्फा तुलना में यह बहुत काम आता है!',
      trapEn: 'Saying magnetic force changes kinetic energy or speed—magnetic force ONLY changes direction, NEVER speed!',
      trapHi: 'चुंबकीय बल से गतिज ऊर्जा या चाल बदलने की बात कहना—चुंबकीय बल केवल दिशा बदलता है, कार्य सदैव शून्य होता है!',
      qEn: '[JEE Adv] A proton (m, +e) enters a region of uniform magnetic field B (into the page) of width d = mv/(2eB) perpendicularly with speed v. Find the angle of deviation of the proton as it emerges from the region and the time spent inside.',
      qHi: '[JEE Adv] एक प्रोटॉन (m, +e) v चाल से d = mv/(2eB) चौड़ाई के समरूप चुंबकीय क्षेत्र B में लंबवत प्रवेश करता है। बाहर निकलते समय विचलन कोण व भीतर बिताया गया समय ज्ञात करें।',
      sEn: 'Cyclotron radius R = mv/(eB). Since d = R/2 < R, sin θ = d/R = 1/2 ⇒ θ = 30° = π/6 rad. Time spent inside t = (θ / 2π) T = (π/6 / 2π)(2πm/(eB)) = πm / (6 e B).',
      sHi: 'R = mv/(eB), अतः sin θ = d/R = 1/2 ⇒ विचलन कोण θ = 30° (π/6)। भीतर समय t = (θ/2π)T = πm/(6eB)।'
    },
    {
      re: /Biot–Savart|circular current loop|Ampere's circuital|infinitely long|solenoid|toroid|Magnetic field graphs/i,
      has3D: true,
      d3Key: 'solenoid3d',
      dgOverride: 'phys12_c4_i2d',
      defEn: '<b>Biot–Savart Law:</b> dB = (μ₀/4π) [I (dl × r̂) / r²]. <b>Straight Finite Wire:</b> B = (μ₀I/4πd)(sin θ₁ + sin θ₂). <b>Circular Arc (angle α):</b> B = (μ₀I/4πR) α. <b>Loop Axis:</b> B = μ₀NIR² / [2(R²+x²)^{3/2}]. <b>Ampere’s Law:</b> ∮ B·dl = μ₀ I_enc; Solenoid: B = μ₀ n I.',
      defHi: '<b>बायो–सावर्ट नियम:</b> dB = (μ₀/4π)[I(dl×r̂)/r²]। <b>सीमित तार:</b> B = (μ₀I/4πd)(sin θ₁ + sin θ₂)। <b>वृत्ताकार चाप (α):</b> B = (μ₀I/4πR)α। <b>ऐम्पियर नियम:</b> ∮ B·dl = μ₀I_enc; परिनालिका: B = μ₀nI।',
      physEn: 'Inside a long thick cylindrical wire of radius R carrying uniform current I: B_in(r) = μ₀Ir/(2πR²) (linear ∝ r), whereas outside B_out(r) = μ₀I/(2πr) (∝ 1/r)!',
      physHi: 'R त्रिज्या के मोटे बेलनाकार तार में समान धारा I होने पर भीतर B ∝ r (केंद्र पर 0) और बाहर B ∝ 1/r होता है!',
      fx: [['Biot–Savart & Ampere', 'बायो–सावर्ट व ऐम्पियर', 'B_wire = μ₀I/(2πr) ; B_arc = μ₀Iα/(4πR) ; B_solenoid = μ₀nI ; B_sol_end = ½μ₀nI']],
      derivEn: 'Apply Ampere’s Law to a circular loop of radius r around an infinite wire: B(2πr) = μ₀I ⇒ B = μ₀I/(2πr).',
      derivHi: 'अनंत तार के चारों ओर r त्रिज्या के ऐम्पियर लूप पर B(2πr) = μ₀I से B = μ₀I/(2πr) सिद्ध होता है।',
      rulesEn: 'At the ends of a long solenoid, magnetic field drops to EXACTLY HALF of the center value: B_end = ½ μ₀ n I!',
      rulesHi: 'लंबी परिनालिका के सिरों पर चुंबकीय क्षेत्र केंद्र के ठीक आधा (½ μ₀ n I) होता है!',
      trickEn: 'In a thick cylindrical wire with an off-center cylindrical cavity (offset d, current density J): by superposition, B_cavity = ½ μ₀ (J × d) = UNIFORM everywhere inside the cavity!',
      trickHi: 'J धारा घनत्व वाले बेलनाकार तार में d विस्थापन वाली बेलनाकार कैविटी के भीतर चुंबकीय क्षेत्र हर जगह एकसमान B = ½ μ₀ (J × d) होता है!',
      trapEn: 'Using B = μ₀I/(2R) for a semicircular arc instead of μ₀I/(4R) (always use α/(2π) × μ₀I/(2R))!',
      trapHi: 'अर्धवृत्ताकार चाप (α = π) में μ₀I/(4R) की जगह पूरे वृत्त का सूत्र μ₀I/(2R) लगा देना!',
      qEn: '[JEE Adv] A long straight wire of radius R carries uniform current density J. A cylindrical hole of radius a is drilled parallel to the axis at distance d from the center. Find the magnetic field inside the hole.',
      qHi: '[JEE Adv] R त्रिज्या के लंबे बेलनाकार तार में एकसमान धारा घनत्व J है। केंद्र से d दूरी पर अक्ष के समानांतर a त्रिज्या का बेलनाकार छेद बनाया गया है। छेद के भीतर चुंबकीय क्षेत्र ज्ञात करें।',
      sEn: 'By superposition (solid wire +J and hole wire −J), at any point inside hole at position r₁ from center and r₂ from hole center (r₁ − r₂ = d): B = ½ μ₀ (J × r₁) − ½ μ₀ (J × r₂) = ½ μ₀ (J × d), uniform in magnitude ½ μ₀ J d and perpendicular to d!',
      sHi: 'अध्यारोपण (+J ठोस तार तथा −J छेद) से छेद के भीतर किसी भी बिंदु पर B = ½ μ₀(J × r₁) − ½ μ₀(J × r₂) = ½ μ₀(J × d) (सर्वत्र एकसमान)!'
    },
    {
      re: /Force on a current-carrying|parallel current-carrying|Torque on a current loop|Potential energy of a magnetic|Moving-coil galvanometer|Conversion of galvanometer|half-deflection|Force\/torque/i,
      dgOverride: 'phys12_c4_i2d',
      defEn: '<b>Force on Wire:</b> F = I (L_eff × B) (L_eff = straight vector from start to end!). <b>Parallel Wires:</b> F/L = μ₀ I₁ I₂ / (2πd) (attract if same dir, repel if opposite). <b>Dipole Loop:</b> M = N I A, τ = M × B, U = −M · B. <b>Ammeter Shunt:</b> S = I_g G / (I − I_g). <b>Voltmeter Series:</b> R = V/I_g − G.',
      defHi: '<b>तार पर बल:</b> F = I(L_eff × B)। <b>समानांतर तार:</b> F/L = μ₀I₁I₂/(2πd) (समान दिशा में आकर्षण)। <b>लूप आघूर्ण:</b> M = NIA, τ = M × B। <b>अमीटर शंट:</b> S = I_g G/(I − I_g); <b>वोल्टमीटर:</b> R = V/I_g − G।',
      physEn: 'Force on ANY arbitrarily curved current-carrying wire in a UNIFORM magnetic field equals the force on a straight wire joining its two endpoints: F = I (L_straight × B)!',
      physHi: 'एकसमान चुंबकीय क्षेत्र में किसी भी टेढ़े-मेढ़े तार पर कुल बल, उसके दोनों सिरों को जोड़ने वाले सीधे तार L_eff पर लगने वाले बल I(L_eff × B) के बराबर होता है!',
      fx: [['Wire Force & Galvanometer', 'तार बल व गैल्वेनोमीटर', 'F = I(L_eff × B) ; F/L = μ₀I₁I₂/(2πd) ; τ = NIAB sin θ ; S = I_g G/(I − I_g) ; R = V/I_g − G']],
      derivEn: 'In a galvanometer: deflecting torque N I A B = restoring spring torque k θ ⇒ current sensitivity S_I = θ/I = NAB/k; voltage sensitivity S_V = S_I / R.',
      derivHi: 'गैल्वेनोमीटर में विक्षेपक बलाघूर्ण NIAB = प्रत्यानयन बलाघूर्ण kθ ⇒ धारा सुग्राहिता S_I = NAB/k तथा वोल्टेज सुग्राहिता S_V = NAB/(kR)।',
      rulesEn: 'Increasing number of turns N increases Current Sensitivity (S_I ∝ N), but Voltage Sensitivity S_V = NAB/(kR) may stay unchanged because wire resistance R also scales with N!',
      rulesHi: 'फेरों की संख्या N बढ़ाने से धारा सुग्राहिता तो बढ़ती है, पर प्रतिरोध R भी बढ़ने से वोल्टेज सुग्राहिता आवश्यक रूप से नहीं बढ़ती!',
      trickEn: 'For a closed planar current loop of ANY shape in a uniform magnetic field B, L_eff = 0 ⇒ NET FORCE = 0 always!',
      trickHi: 'एकसमान चुंबकीय क्षेत्र में किसी भी आकार के बंद धारा लूप पर L_eff = 0 होने से कुल बल हमेशा शून्य होता है!',
      trapEn: 'Using full path length πR instead of diameter 2R for a semicircular wire in a uniform B!',
      trapHi: 'अर्धवृत्ताकार तार पर बल निकालते समय लंबाई πR रख देना—सही प्रभावी लंबाई L_eff = 2R (व्यास) होती है!',
      qEn: '[JEE Adv] A galvanometer of coil resistance G = 50 Ω shows full-scale deflection at I_g = 2 mA. How do you convert it into (a) an ammeter of range 0–5 A, and (b) a voltmeter of range 0–10 V?',
      qHi: '[JEE Adv] G = 50 Ω प्रतिरोध का गैल्वेनोमीटर I_g = 2 mA पर पूर्ण विक्षेप देता है। इसे (a) 0–5 A अमीटर तथा (b) 0–10 V वोल्टमीटर में कैसे बदलेंगे?',
      sEn: '(a) Parallel shunt S = I_g G / (I − I_g) = (0.002 × 50) / (5 − 0.002) ≈ 0.1 / 4.998 ≈ 0.02 Ω. (b) Series high resistor R = V/I_g − G = 10/0.002 − 50 = 5000 − 50 = 4950 Ω.',
      sHi: '(a) समानांतर शंट S = (0.002×50)/(5−0.002) ≈ 0.02 Ω। (b) श्रेणी प्रतिरोध R = 10/0.002 − 50 = 4950 Ω।'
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
      out += '<h3>1. ' + L('Introduction', 'Topic का परिचय (Introduction)') + '</h3><p>' + L('This topic covers <b>' + tEn + '</b> completely—from Lorentz force and Biot–Savart to JEE Advanced cavity-wire & galvanometer conversions.', 'इस टॉपिक में <b>' + tHi + '</b> की पूरी अवधारणा—लॉरेंज बल व बायो–सावर्ट से लेकर JEE Advanced कैविटी तार व गैल्वेनोमीटर रूपांतरण तक—शामिल है।') + '</p>';
      out += '<h3>2. ' + L('Basic Concept — From Scratch', 'Basic Concept – बिल्कुल शुरुआत से') + '</h3>' + orig;
      out += '<div class="def-box"><b>📘 3. ' + L('Definition & Key Terms', 'Definition और महत्वपूर्ण Terms') + ':</b> ' + L(info.defEn, info.defHi) + '</div>';
      out += '<h3>4. ' + L('Physical Meaning — What Really Happens', 'Physical Meaning – असल में क्या हो रहा है') + '</h3><p>' + L(info.physEn, info.physHi) + '</p>';
      out += '<h3>5. ' + L('Types / Classification', 'सभी प्रकार (Types / Classification)') + '</h3><ul><li>' + L('Circular vs Helical motion, Biot–Savart vs Ampere symmetry, and Ammeter/Voltmeter conversions in ' + title + '.', title + ' में वृत्ताकार/कुंडलिनी गति, बायो–सावर्ट/ऐम्पियर सममिति व अमीटर/वोल्टमीटर रूपांतरण।') + '</li></ul>';
      out += '<h3>6. ' + L('All Necessary Formulas', 'सभी जरूरी Formulas') + '</h3><div class="fbox">' + info.fx.map(function (f) { return '<div class="frow"><div class="fl">' + L(f[0], f[1]) + '</div><div class="fx">' + f[2] + '</div></div>'; }).join('') + '</div>';
      out += '<h3>7. ' + L('Formula Derivation — Step by Step', 'Formula की Derivation – Step by Step') + '</h3><ol><li>' + L(info.derivEn, info.derivHi) + '</li></ol>';
      out += '<h3>8. ' + L('Rules & Conditions', 'सभी नियम और Conditions') + '</h3><ul><li>' + L(info.rulesEn, info.rulesHi) + '</li></ul>';
      out += '<h3>9. ' + L('2D Diagrams & Graphs', '2D Diagrams और Graphs') + '</h3><p>' + L('Use the interactive Lorentz Helical Motion simulator below.', 'नीचे दिए गए लॉरेंज कुंडलिनी गति सिमुलेटर में वेग v व कोण θ बदलकर त्रिज्या व पिच देखें।') + '</p><div class="slot-2d"></div>';
      if (use3D) out += '<h3>10. ' + L('3D Model / Animation', '3D Model / Animation') + '</h3><p>' + L('Explore the interactive 3D magnetic field / helical trajectory model below.', 'नीचे दिए गए 3D मॉडल में त्रिविमीय चुंबकीय क्षेत्र व कुंडलिनी पथ देखें।') + '</p><div class="slot-3d"></div>';
      out += '<h3>11. ' + L('Solved Examples — Easy to Hard', 'Solved Examples – आसान से कठिन') + '</h3><article class="ex"><div class="exh"><b>' + L('Hard Solved Example', 'कठिन हल किया गया उदाहरण') + '</b><span class="pill">JEE Advanced / Olympiad</span></div><div class="exq">' + L(info.qEn, info.qHi) + '</div><div class="sol-l">' + L('Solution', 'हल') + '</div><div class="exa">' + L(info.sEn, info.sHi) + '</div></article>';
      out += '<h3>12. ' + L('Question Solving Methods', 'अलग-अलग Question Solving Methods') + '</h3><ol><li>' + L('Use right-hand palm/curl rule for directions, L_eff for curved wires, and Ampere superposition for cavities.', 'दिशा के लिए दाएँ हाथ का नियम, वक्र तार के लिए L_eff, और कैविटी के लिए ऐम्पियर अध्यारोपण लगाएँ।') + '</li></ol>';
      out += '<h3>13. ' + L('Special Cases & Short Tricks', 'Special Cases और Short Tricks') + '</h3><ul><li>' + L(info.trickEn, info.trickHi) + '</li></ul>';
      out += '<h3>14. ' + L('Common Mistakes & Conceptual Traps', 'Common Mistakes और Conceptual Traps') + '</h3><ul><li>' + L(info.trapEn, info.trapHi) + '</li></ul>';
      out += '<h3>15–17. ' + L('Practice Questions (Board + Level 1 Basic to Level 5 Mastery)', 'अभ्यास प्रश्न (Board + Level 1 से Level 5 Mastery तक)') + '</h3>';
      [['Level 1 · Basic', L('Apply ' + info.fx[0][2] + ' directly.', 'सीधे मुख्य सूत्र का उपयोग करें।'), L(info.fx[0][2], info.fx[0][2]), L(info.sEn, info.sHi)],
       ['Level 2 · Intermediate', L('Solve a Biot–Savart arc, shunt/voltmeter, or parallel-wire force problem on ' + tEn + '.', tHi + ' पर वृत्ताकार चाप, शंट/वोल्टमीटर या समानांतर तार बल प्रश्न हल करें।'), L(info.trickEn, info.trickHi), L(info.sEn, info.sHi)],
       ['Level 3 · JEE Main', L(info.qEn.replace(/^\[[^\]]+\]\s*/, ''), info.qHi.replace(/^\[[^\]]+\]\s*/, '')), L(info.rulesEn, info.rulesHi), L(info.sEn, info.sHi)],
       ['Level 4 · JEE Advanced', L(info.qEn, info.qHi), L(info.derivEn, info.derivHi), L(info.sEn, info.sHi)],
       ['Level 5 · Mastery', L('[Olympiad] Solve the cylindrical-cavity B-field or strip-deviation problem in ' + tEn + '.', '[Olympiad] ' + tHi + ' में बेलनाकार कैविटी क्षेत्र या पट्टी विचलन हल करें।'), L(info.derivEn, info.derivHi), L(info.sEn, info.sHi)],
       ['Board Level', L('State and derive the core law/formula of ' + tEn + '.', tHi + ' का मुख्य नियम व सूत्र व्युत्पत्ति सहित लिखें।'), L(info.defEn, info.defHi), L(info.derivEn, info.derivHi)]
      ].forEach(function (lv, qi) {
        out += '<article class="practice-question" data-level="' + lv[0] + '"><h4>' + L('Question ', 'प्रश्न ') + (qi + 1) + ' · ' + lv[0] + '</h4><p>' + lv[1] + '</p><details><summary>' + L('Reveal hint', 'संकेत देखें') + '</summary><p>' + lv[2] + '</p></details><details><summary>' + L('Reveal step-by-step solution', 'उत्तर व विधि देखें') + '</summary><p>' + lv[3] + '</p></details></article>';
      });
      out += '<h3>18. ' + L('Topic Summary & Revision Notes', 'Topic का Summary और Revision Notes') + '</h3><div class="good notes-only"><ul><li>' + L(info.defEn, info.defHi) + '</li><li><b>' + L('Key Formula:', 'मुख्य सूत्र:') + '</b> ' + info.fx[0][2] + '</li></ul></div></div>';
      return out;
    }

    return { h: sec.h, dg: info.dgOverride || sec.dg || null, d3: (use3D ? info.d3Key : null) || sec.d3 || null, cap: sec.cap || { en: tEn, hi: tHi }, cap3: (use3D ? (sec.cap || { en: tEn, hi: tHi }) : null) || sec.cap3 || null, visualPlan: sec.visualPlan || null, photo: sec.photo || null, body: { en: buildBody(false), hi: buildBody(true) } };
  }

  var ch = CH.filter(function (c) { return c.id === 'physics-moving-charges-and-magnetism'; })[0];
  if (ch && Array.isArray(ch.sections)) ch.sections = ch.sections.map(upgradeSection);
})();
