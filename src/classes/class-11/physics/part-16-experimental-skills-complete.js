// Part 16 Complete Upgrade: Class 11 Physics — Chapter 15: Experimental Skills and Practical Physics
(function () {
  'use strict';
  var CH = window.VENU_CHAPTERS_DATA || [];
  var DG = window.VENU_DG || {};
  DG['phys15_mb_i2d'] = window.VENU_I2D_SVG('metre_bridge_2d');

  function cleanTitle(str) {
    return String(str || '').replace(/^\d+(?:\.\d+)*\.?\s*/, '').replace(/\s*—\s*अवधारणा$/, '').trim();
  }

  var BANK = [
    {
      re: /Vernier|Screw gauge|Spherometer/i,
      has3D: true,
      d3Key: 'vernier-cad',
      defEn: '<b>Vernier Calipers:</b> LC = 1 MSD − 1 VSD. <b>Screw Gauge / Spherometer:</b> LC = Pitch / N_circular. <b>Zero Error Correction:</b> True Reading = Observed − (±Zero Error). <b>Spherometer Radius:</b> R = l²/(6h) + h/2.',
      defHi: '<b>वर्नियर कैलिपर्स:</b> अल्पतमांक LC = 1 MSD − 1 VSD। <b>स्क्रू गेज / गोलाईमापी:</b> LC = पिच / वृत्तीय भाग। <b>शून्यांक सुधार:</b> सही पाठ्यांक = प्रेक्षित − (±शून्यांक त्रुटि)।',
      physEn: 'Positive zero error is ALWAYS subtracted (True = Obs − ZE), while negative zero error is added (since subtracting a negative adds)!',
      physHi: 'धनात्मक शून्यांक त्रुटि हमेशा घटाई जाती है और ऋणात्मक शून्यांक त्रुटि जुड़ जाती है!',
      fx: [['Precision Instruments', 'मापन यंत्र सूत्र', 'LC_vernier = 1 MSD − 1 VSD ; LC_screw = Pitch / N ; R_spherometer = l²/(6h) + h/2']],
      derivEn: 'If n VSD = (n − 1) MSD, then 1 VSD = ((n−1)/n) MSD ⇒ LC = 1 MSD − 1 VSD = (1/n) MSD.',
      derivHi: 'n VSD = (n−1) MSD से 1 VSD = ((n−1)/n) MSD ⇒ LC = (1/n) MSD प्राप्त होता है।',
      rulesEn: 'In screw gauge, always rotate the ratchet in ONE direction to avoid backlash error!',
      rulesHi: 'स्क्रू गेज में बैकलैश त्रुटि से बचने के लिए स्क्रू को हमेशा एक ही दिशा में घुमाएँ!',
      trickEn: 'If m VSD coincide with k MSD (where m > k), LC = (1 − k/m) MSD!',
      trickHi: 'यदि m VSD, k MSD के बराबर हों, तो LC = (1 − k/m) MSD!',
      trapEn: 'Adding positive zero error instead of subtracting it!',
      trapHi: 'धनात्मक शून्यांक त्रुटि को घटाने के बजाय जोड़ देना!',
      qEn: '[JEE Adv] The circular scale of a screw gauge has 50 divisions and pitch 0.5 mm. When jaws touch, the 48th division coincides with the reference line (zero of circular scale lies above the reference line). While measuring a wire, MSR = 2.5 mm and CSR = 35. Find the true diameter.',
      qHi: '[JEE Adv] स्क्रू गेज की पिच 0.5 mm व वृत्तीय पैमाने पर 50 भाग हैं। जबड़े मिलाने पर 48वाँ भाग मिलता है (ऋणात्मक त्रुटि)। तार मापने पर MSR = 2.5 mm व CSR = 35 आता है। सही व्यास ज्ञात करें।',
      sEn: 'LC = 0.5/50 = 0.01 mm. Negative zero error = −(50 − 48) × 0.01 = −0.02 mm. Observed = 2.5 + 35×0.01 = 2.85 mm. True diameter = 2.85 − (−0.02) = 2.87 mm.',
      sHi: 'LC = 0.01 mm। ऋणात्मक शून्यांक त्रुटि = −0.02 mm। प्रेक्षित = 2.85 mm ⇒ सही व्यास = 2.85 + 0.02 = 2.87 mm।'
    },
    {
      re: /Metre bridge|Ohm's law|Resistivity|Galvanometer|Post Office Box|p–n junction|Zener|Identify diode/i,
      dgOverride: 'phys15_mb_i2d',
      defEn: '<b>Metre Bridge:</b> X = R (100 − l)/l (Wheatstone balance). <b>Half-Deflection Galvanometer:</b> G = R S / (R − S) ≈ S (when R ≫ S), Figure of Merit k = E / [(R + G)θ]. <b>Zener:</b> Constant V_z in reverse breakdown.',
      defHi: '<b>मीटर सेतु:</b> X = R (100 − l)/l। <b>अर्ध-विक्षेप विधि:</b> G = R S / (R − S), दक्षतांक k = E / [(R + G)θ]।',
      physEn: 'Interchanging R and X in a Metre Bridge eliminates end-correction errors at the copper strips!',
      physHi: 'मीटर सेतु में R व X को आपस में बदलकर (end correction) सिरे की त्रुटि समाप्त की जाती है!',
      fx: [['Electrical Practicals', 'विद्युत प्रयोग सूत्र', 'X = R(100−l)/l ; G = RS/(R−S) ; k = E/[(R+G)θ] ; ρ = R A / L']],
      derivEn: 'At null point of Metre Bridge, R/X = (ρl/A) / [ρ(100−l)/A] = l/(100−l) ⇒ X = R(100−l)/l.',
      derivHi: 'शून्य विक्षेप पर R/X = l/(100−l) से X = R(100−l)/l प्राप्त होता है।',
      rulesEn: 'To minimize fractional error in Metre Bridge, keep balance point l near 50 cm (ΔX/X is minimum at l = 50 cm)!',
      rulesHi: 'मीटर सेतु में न्यूनतम प्रतिशत त्रुटि के लिए संतुलन बिंदु l ≈ 50 cm के पास रखें!',
      trickEn: 'In half-deflection method, if R ≫ S, then G ≈ S directly!',
      trickHi: 'अर्ध-विक्षेप विधि में जब R ≫ S हो, तो सीधे G ≈ S होता है!',
      trapEn: 'Using G = S when R is NOT much larger than S—always check exact G = RS/(R − S)!',
      trapHi: 'R ≫ S न होने पर भी सीधे G = S लिख देना—सटीक सूत्र G = RS/(R−S) है!',
      qEn: '[JEE Adv] In a Metre Bridge experiment, null point is obtained at l = 40.0 cm from the left end when known R = 10 Ω is in the left gap and X in the right gap. If the least count of the metre scale is 0.1 cm, find X and the maximum percentage error in X.',
      qHi: '[JEE Adv] मीटर सेतु में बाएँ अंतराल में R = 10 Ω रखने पर संतुलन बिंदु 40.0 cm पर मिलता है। यदि पैमाने का अल्पतमांक 0.1 cm है, तो X व X में अधिकतम प्रतिशत त्रुटि ज्ञात करें।',
      sEn: 'X = 10 × (60/40) = 15 Ω. Fractional error ΔX/X = Δl/l + Δl/(100−l) = 0.1/40 + 0.1/60 = 0.0025 + 0.00167 = 0.00417 ⇒ 0.42%.',
      sHi: 'X = 10 × (60/40) = 15 Ω। प्रतिशत त्रुटि = (0.1/40 + 0.1/60)×100 = 0.42%।'
    },
    {
      re: /Simple pendulum|Metre scale|Young modulus|Surface tension|Viscosity|Resonance tube|Specific heat|Focal length|Triangular prism|Refractive index|Equilibrium|Inclined|Spring|Boyle|Cooling|Sonometer|Beam balance|CBSE|calibration|Graph|Significant|Experimental/i,
      dgOverride: 'phys15_mb_i2d',
      defEn: '<b>Key Lab Formulas:</b> Pendulum g = 4π²L/T²; Resonance tube v = 2f(L₂ − L₁); Prism μ = sin[(A+δ_m)/2]/sin(A/2); Travelling microscope μ = Real Depth / Apparent Depth; Lens 1/f = 1/v − 1/u.',
      defHi: '<b>प्रमुख प्रयोग सूत्र:</b> लोलक g = 4π²L/T²; अनुनाद नली v = 2f(L₂−L₁); प्रिज्म μ = sin[(A+δ_m)/2]/sin(A/2); सूक्ष्मदर्शी μ = वास्तविक/आभासी गहराई।',
      physEn: 'In resonance tube, taking TWO resonance lengths L₁ and L₂ eliminates the unknown end correction e = 0.6r completely via v = 2f(L₂ − L₁)!',
      physHi: 'अनुनाद नली में दो अनुनाद लंबाइयाँ L₁ व L₂ लेने से अंत्य संशोधन e अपने आप कट जाता है: v = 2f(L₂ − L₁)!',
      fx: [['Mechanics & Optics Lab', 'यांत्रिकी व प्रकाशिकी प्रयोग', 'g = 4π²L/T² ; v = 2f(L₂−L₁) ; μ_slab = (R₃−R₁)/(R₃−R₂) ; f_uv = uv/(u−v)']],
      derivEn: 'In resonance tube: L₁ + e = λ/4 and L₂ + e = 3λ/4. Subtracting gives L₂ − L₁ = λ/2 ⇒ λ = 2(L₂ − L₁) ⇒ v = fλ = 2f(L₂ − L₁).',
      derivHi: 'L₁ + e = λ/4 व L₂ + e = 3λ/4 को घटाने पर L₂ − L₁ = λ/2 ⇒ v = 2f(L₂ − L₁) प्राप्त होता है।',
      rulesEn: 'In Searle’s Young modulus experiment, a reference wire compensates for room temperature expansion and ceiling yielding!',
      rulesHi: 'सार्ल के यंग गुणांक प्रयोग में संदर्भ तार कमरे के तापमान परिवर्तन की त्रुटि को निरस्त करता है!',
      trickEn: 'In glass slab travelling microscope: μ = (R₃ − R₁)/(R₃ − R₂) where R₁ = mark, R₂ = mark through slab, R₃ = lycopodium powder on top!',
      trickHi: 'काँच के स्लैब का अपवर्तनांक: μ = (R₃ − R₁)/(R₃ − R₂), जहाँ R₃ ऊपरी सतह का पाठ्यांक है!',
      trapEn: 'Forgetting to square T in error propagation of g = 4π²L/T²: Δg/g = ΔL/L + 2(ΔT/T)!',
      trapHi: 'g = 4π²L/T² की त्रुटि में ΔT/T के आगे 2 का गुणांक भूल जाना!',
      qEn: '[JEE Adv] In a resonance tube experiment with a tuning fork of frequency 512 Hz, first and second resonances occur at water levels 15.0 cm and 48.0 cm below the open end. Find the speed of sound and the end correction.',
      qHi: '[JEE Adv] 512 Hz स्वरित्र के साथ अनुनाद नली में प्रथम व द्वितीय अनुनाद 15.0 cm व 48.0 cm पर मिलते हैं। ध्वनि की चाल व अंत्य संशोधन ज्ञात करें।',
      sEn: 'v = 2f(L₂ − L₁) = 2 × 512 × (0.48 − 0.15) = 1024 × 0.33 = 337.92 m/s. End correction e = (L₂ − 3L₁)/2 = (48 − 45)/2 = 1.5 cm.',
      sHi: 'v = 2 × 512 × (0.48 − 0.15) = 337.92 m/s। अंत्य संशोधन e = (48 − 45)/2 = 1.5 cm।'
    }
  ];

  function matchBank(enTitle) {
    for (var i = 0; i < BANK.length; i++) if (BANK[i].re.test(enTitle)) return BANK[i];
    return BANK[2];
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
      out += '<h3>1. ' + L('Introduction', 'Topic का परिचय (Introduction)') + '</h3><p>' + L('This topic covers <b>' + tEn + '</b> completely—from lab apparatus and least count to JEE Advanced error propagation.', 'इस टॉपिक में <b>' + tHi + '</b> की पूरी प्रयोग विधि—उपकरण, अल्पतमांक, त्रुटि विश्लेषण और JEE Advanced प्रश्नों तक—शामिल है।') + '</p>';
      out += '<h3>2. ' + L('Basic Concept — From Scratch', 'Basic Concept – बिल्कुल शुरुआत से') + '</h3>' + orig;
      out += '<div class="def-box"><b>📘 3. ' + L('Definition & Key Terms', 'Definition और महत्वपूर्ण Terms') + ':</b> ' + L(info.defEn, info.defHi) + '</div>';
      out += '<h3>4. ' + L('Physical Meaning — What Really Happens', 'Physical Meaning – असल में क्या हो रहा है') + '</h3><p>' + L(info.physEn, info.physHi) + '</p>';
      out += '<h3>5. ' + L('Types / Classification', 'सभी प्रकार (Types / Classification)') + '</h3><ul><li>' + L('Systematic/Zero errors vs Random errors, and Null-point vs Deflection methods in ' + title + '.', title + ' में क्रमबद्ध/शून्यांक त्रुटियाँ बनाम यादृच्छिक त्रुटियाँ।') + '</li></ul>';
      out += '<h3>6. ' + L('All Necessary Formulas', 'सभी जरूरी Formulas') + '</h3><div class="fbox">' + info.fx.map(function (f) { return '<div class="frow"><div class="fl">' + L(f[0], f[1]) + '</div><div class="fx">' + f[2] + '</div></div>'; }).join('') + '</div>';
      out += '<h3>7. ' + L('Formula Derivation — Step by Step', 'Formula की Derivation – Step by Step') + '</h3><ol><li>' + L(info.derivEn, info.derivHi) + '</li></ol>';
      out += '<h3>8. ' + L('Rules & Conditions', 'सभी नियम और Conditions') + '</h3><ul><li>' + L(info.rulesEn, info.rulesHi) + '</li></ul>';
      out += '<h3>9. ' + L('2D Diagrams & Graphs', '2D Diagrams और Graphs') + '</h3><p>' + L('Use the interactive lab apparatus diagram / Metre Bridge simulator below.', 'नीचे दिए गए इंटरैक्टिव प्रयोग आरेख / मीटर सेतु सिमुलेटर में स्लाइडर चलाकर संतुलन बिंदु देखें।') + '</p><div class="slot-2d"></div>';
      if (use3D) out += '<h3>10. ' + L('3D Model / Animation', '3D Model / Animation') + '</h3><p>' + L('Explore the interactive 3D precision CAD instrument below.', 'नीचे दिए गए 3D CAD मापन यंत्र को चलाकर देखें।') + '</p><div class="slot-3d"></div>';
      out += '<h3>11. ' + L('Solved Examples — Easy to Hard', 'Solved Examples – आसान से कठिन') + '</h3><article class="ex"><div class="exh"><b>' + L('Hard Solved Example', 'कठिन हल किया गया उदाहरण') + '</b><span class="pill">JEE Advanced / Olympiad</span></div><div class="exq">' + L(info.qEn, info.qHi) + '</div><div class="sol-l">' + L('Solution', 'हल') + '</div><div class="exa">' + L(info.sEn, info.sHi) + '</div></article>';
      out += '<h3>12. ' + L('Question Solving Methods', 'अलग-अलग Question Solving Methods') + '</h3><ol><li>' + L('Compute Least Count first, apply Zero Error sign carefully, and propagate relative errors Δy/y = Σ|p_i|(Δx_i/x_i).', 'पहले अल्पतमांक निकालें, शून्यांक त्रुटि का चिह्न जाँचें और सापेक्ष त्रुटियाँ जोड़ें।') + '</li></ol>';
      out += '<h3>13. ' + L('Special Cases & Short Tricks', 'Special Cases और Short Tricks') + '</h3><ul><li>' + L(info.trickEn, info.trickHi) + '</li></ul>';
      out += '<h3>14. ' + L('Common Mistakes & Conceptual Traps', 'Common Mistakes और Conceptual Traps') + '</h3><ul><li>' + L(info.trapEn, info.trapHi) + '</li></ul>';
      out += '<h3>15–17. ' + L('Practice Questions (Board + Level 1 Basic to Level 5 Mastery)', 'अभ्यास प्रश्न (Board + Level 1 से Level 5 Mastery तक)') + '</h3>';
      [['Level 1 · Basic', L('Apply ' + info.fx[0][2] + ' directly.', 'सीधे मुख्य सूत्र का उपयोग करें।'), L(info.fx[0][2], info.fx[0][2]), L(info.sEn, info.sHi)],
       ['Level 2 · Intermediate', L('Solve a zero-error or end-correction problem on ' + tEn + '.', tHi + ' पर शून्यांक त्रुटि या अंत्य संशोधन प्रश्न हल करें।'), L(info.trickEn, info.trickHi), L(info.sEn, info.sHi)],
       ['Level 3 · JEE Main', L(info.qEn.replace(/^\[[^\]]+\]\s*/, ''), info.qHi.replace(/^\[[^\]]+\]\s*/, '')), L(info.rulesEn, info.rulesHi), L(info.sEn, info.sHi)],
       ['Level 4 · JEE Advanced', L(info.qEn, info.qHi), L(info.derivEn, info.derivHi), L(info.sEn, info.sHi)],
       ['Level 5 · Mastery', L('[Olympiad] Compute maximum uncertainty propagation in ' + tEn + '.', '[Olympiad] ' + tHi + ' में अधिकतम अनिश्चितता संचरण ज्ञात करें।'), L(info.derivEn, info.derivHi), L(info.sEn, info.sHi)],
       ['Board Level', L('Write apparatus, formula, and precautions for ' + tEn + '.', tHi + ' के उपकरण, सूत्र और सावधानियाँ लिखें।'), L(info.defEn, info.defHi), L(info.derivEn, info.derivHi)]
      ].forEach(function (lv, qi) {
        out += '<article class="practice-question" data-level="' + lv[0] + '"><h4>' + L('Question ', 'प्रश्न ') + (qi + 1) + ' · ' + lv[0] + '</h4><p>' + lv[1] + '</p><details><summary>' + L('Reveal hint', 'संकेत देखें') + '</summary><p>' + lv[2] + '</p></details><details><summary>' + L('Reveal step-by-step solution', 'उत्तर व विधि देखें') + '</summary><p>' + lv[3] + '</p></details></article>';
      });
      out += '<h3>18. ' + L('Topic Summary & Revision Notes', 'Topic का Summary और Revision Notes') + '</h3><div class="good notes-only"><ul><li>' + L(info.defEn, info.defHi) + '</li><li><b>' + L('Key Formula:', 'मुख्य सूत्र:') + '</b> ' + info.fx[0][2] + '</li></ul></div></div>';
      return out;
    }

    return { id: sec.id, h: sec.h, dg: info.dgOverride || sec.dg || null, d3: (use3D ? info.d3Key : null) || sec.d3 || null, cap: sec.cap || { en: tEn, hi: tHi }, cap3: (use3D ? (sec.cap || { en: tEn, hi: tHi }) : null) || sec.cap3 || null, visualPlan: sec.visualPlan || null, photo: sec.photo || null, body: { en: buildBody(false), hi: buildBody(true) } };
  }

  var ch15 = CH.filter(function (c) { return c.id === 'physics-experimental-skills'; })[0];
  if (ch15 && Array.isArray(ch15.sections)) ch15.sections = ch15.sections.map(upgradeSection);
})();
