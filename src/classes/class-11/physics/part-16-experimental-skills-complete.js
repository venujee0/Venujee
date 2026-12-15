// Part 16 Complete Upgrade: Class 11 Physics — Chapter 15: Experimental Skills and Practical Physics
(function () {
  'use strict';
  var CH = window.VENU_CHAPTERS_DATA || [];
  var DG = window.VENU_DG || {};
  DG['phys15_mb_i2d'] = '<div class="i2d" data-i2d="metre_bridge_2d"></div>';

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
      
  function getHardLevels(enTitle, hiTitle, info) {
    var t = enTitle || '';
    var q4En = info.qEn, q4Hi = info.qHi, s4En = info.sEn, s4Hi = info.sHi;
    var fx0 = (info.fx && info.fx[0] && info.fx[0][2]) || '';
    var dEn = info.defEn || '', dHi = info.defHi || '';
    var drEn = info.derivEn || info.physEn || '', drHi = info.derivHi || info.physHi || '';
    var trEn = info.trickEn || info.physEn || '', trHi = info.trickHi || info.physHi || '';

    // Topic-specific concrete Level 1, Level 2, Level 3, Level 5 questions
    var l1En, l1Hi, l1hEn, l1hHi, l1sEn, l1sHi;
    var l2En, l2Hi, l2hEn, l2hHi, l2sEn, l2sHi;
    var l3En, l3Hi, l3hEn, l3hHi, l3sEn, l3sHi;
    var l5En, l5Hi, l5hEn, l5hHi, l5sEn, l5sHi;

    if (/unit|dimension|measurement|vernier|screw|error|significant|parsec|parallax/i.test(t)) {
      l1En = 'Convert 18 km/h into m/s and express 1 N in CGS units (dyne) using dimensional conversion.';
      l1Hi = '18 km/h को m/s में बदलें तथा विमीय विश्लेषण से 1 N को CGS मात्रक (डाइन) में व्यक्त करें।';
      l1hEn = 'Use 1 km/h = 5/18 m/s and [F] = [M L T⁻²].';
      l1hHi = '1 km/h = 5/18 m/s तथा [F] = [M L T⁻²] का उपयोग करें।';
      l1sEn = '18 × (5/18) = 5 m/s. 1 N = (10³ g)(10² cm)(1 s)⁻² = 10⁵ dyne.';
      l1sHi = '18 × (5/18) = 5 m/s। 1 N = 10³ g × 10² cm × s⁻² = 10⁵ dyne।';

      l2En = 'If force F, velocity v, and time T are taken as fundamental quantities, find the dimensional formula of Mass and Energy.';
      l2Hi = 'यदि बल F, वेग v और समय T को मूल राशियाँ मानें, तो द्रव्यमान और ऊर्जा का विमीय सूत्र ज्ञात करें।';
      l2hEn = 'Use F = m a = m (v/T) and Energy = F × (v T).';
      l2hHi = 'F = m(v/T) और ऊर्जा = F × (vT) का प्रयोग करें।';
      l2sEn = '[M] = [F T v⁻¹] = [F¹ v⁻¹ T¹]. [Energy] = [F × distance] = [F v T].';
      l2sHi = '[M] = [F¹ v⁻¹ T¹] तथा [ऊर्जा] = [F v T]।';

      l3En = '[JEE Main] A physical quantity P = a³ b² / (√c d) has percentage errors in a, b, c, d as 1%, 3%, 4%, and 2% respectively. Find the maximum percentage error in P.';
      l3Hi = '[JEE Main] भौतिक राशि P = a³ b² / (√c d) में a, b, c, d की प्रतिशत त्रुटियाँ क्रमशः 1%, 3%, 4% और 2% हैं। P में अधिकतम प्रतिशत त्रुटि ज्ञात करें।';
      l3hEn = 'ΔP/P = 3(Δa/a) + 2(Δb/b) + ½(Δc/c) + (Δd/d).';
      l3hHi = 'ΔP/P = 3(Δa/a) + 2(Δb/b) + ½(Δc/c) + (Δd/d)।';
      l3sEn = '% error = 3(1%) + 2(3%) + ½(4%) + 2% = 3 + 6 + 2 + 2 = 13%.';
      l3sHi = 'अधिकतम त्रुटि = 3(1) + 2(3) + ½(4) + 2 = 13%।';

      l5En = '[Olympiad] Using dimensional analysis, show how the speed v of surface water waves of wavelength λ depends on density ρ, gravity g, and surface tension T in the two limiting cases: (i) gravity waves (λ large) and (ii) capillary ripples (λ small).';
      l5Hi = '[Olympiad] विमीय विश्लेषण से सिद्ध करें कि λ तरंगदैर्घ्य की जल तरंगों की चाल v किस प्रकार (i) गुरुत्वीय तरंगों (बड़ा λ) और (ii) केशिका तरंगों (छोटा λ) में ρ, g व पृष्ठ तनाव T पर निर्भर करती है।';
      l5hEn = 'Equate [L T⁻¹] to [g]^a [λ]^b for gravity waves, and [T]^a [ρ]^b [λ]^c for ripples.';
      l5hHi = 'गुरुत्वीय तरंग में [L T⁻¹] = [g]^a[λ]^b तथा केशिका में [T]^a[ρ]^b[λ]^c रखें।';
      l5sEn = '(i) v_grav ∝ √(g λ) (independent of ρ). (ii) Since [T] = [M T⁻²], v_cap ∝ √(T / (ρ λ)).';
      l5sHi = '(i) v_grav ∝ √(g λ)। (ii) [T] = [M T⁻²] से v_cap ∝ √(T / (ρ λ))।';
    } else if (/straight line|kinematic|free fall|relative motion|displacement|velocity|acceleration/i.test(t)) {
      l1En = 'A particle moves 30 m east in 4 s and then 40 m north in 6 s. Find its average speed and magnitude of average velocity.';
      l1Hi = 'एक कण 4 s में 30 m पूर्व और फिर 6 s में 40 m उत्तर चलता है। औसत चाल और औसत वेग का परिमाण ज्ञात करें।';
      l1hEn = 'Total distance = 30 + 40; net displacement = √(30² + 40²).';
      l1hHi = 'कुल दूरी = 30 + 40; नेट विस्थापन = √(30² + 40²)।';
      l1sEn = 'Average speed = 70/10 = 7 m/s. Displacement = 50 m ⇒ |v_avg| = 50/10 = 5 m/s.';
      l1sHi = 'औसत चाल = 70/10 = 7 m/s। विस्थापन = 50 m ⇒ |औसत वेग| = 50/10 = 5 m/s।';

      l2En = 'A car accelerates uniformly from rest at 2 m/s² for 5 s, moves at constant speed for 10 s, and decelerates uniformly to rest in 5 s. Find the total distance covered using the v–t graph.';
      l2Hi = 'एक कार विराम से 2 m/s² से 5 s तक त्वरित होती है, 10 s नियत वेग से चलती है और 5 s में रुकती है। v–t ग्राफ़ से कुल दूरी ज्ञात करें।';
      l2hEn = 'Peak velocity v_max = a t = 10 m/s; area of trapezium = ½(b₁ + b₂)h.';
      l2hHi = 'अधिकतम वेग v = 10 m/s; समलंब चतुर्भुज का क्षेत्रफल = ½(b₁ + b₂)h।';
      l2sEn = 'v_max = 2 × 5 = 10 m/s. Total time = 20 s, flat top = 10 s ⇒ Distance = ½(20 + 10) × 10 = 150 m.';
      l2sHi = 'अधिकतम वेग 10 m/s; कुल दूरी = ½(20 + 10) × 10 = 150 m।';

      l3En = '[JEE Main] A body starts from rest with uniform acceleration a. Find the ratio of distances travelled in the 1st, 2nd, and 3rd seconds, and its speed after travelling distance S.';
      l3Hi = '[JEE Main] विराम से नियत त्वरण a से चलती वस्तु द्वारा पहले, दूसरे व तीसरे सेकंड में तय दूरियों का अनुपात और S दूरी के बाद चाल ज्ञात करें।';
      l3hEn = 'Use s_n = u + ½a(2n − 1) and v² = 2aS.';
      l3hHi = 's_n = u + ½a(2n − 1) और v² = 2aS का उपयोग करें।';
      l3sEn = 's₁ : s₂ : s₃ = 1 : 3 : 5 (Galileo’s odd number law). Speed after distance S is v = √(2aS).';
      l3sHi = 's₁ : s₂ : s₃ = 1 : 3 : 5 (गैलीलियो नियम) तथा S दूरी के बाद चाल v = √(2aS)।';

      l5En = '[Olympiad] A particle moves along x-axis with acceleration a = −k x³ (k > 0) starting from x = x₀ with speed v₀. Find the minimum value of v₀ for which the particle reaches the origin x = 0, and find the time taken if v₀ equals this critical value? (Note: for outward motion with a = +k/x³, the escape condition is v₀² ≥ k/x₀².) Solve for a = −β v²: express v(x) and show x → ∞ as t → ∞.';
      l5Hi = '[Olympiad] यदि x-अक्ष पर चलते कण का मंदन a = −β v² (β > 0) है और प्रारंभिक वेग v₀ (x=0 पर) है, तो v(x) ज्ञात करें और सिद्ध करें कि t → ∞ पर कण अनंत दूरी तय करेगा।';
      l5hEn = 'Write a = v (dv/dx) = −β v² and also dv/dt = −β v².';
      l5hHi = 'a = v(dv/dx) = −β v² तथा dv/dt = −β v² को समाकलित करें।';
      l5sEn = 'dv/v = −β dx ⇒ v(x) = v₀ e^{−βx}. Meanwhile dv/v² = −β dt ⇒ 1/v − 1/v₀ = βt ⇒ v(t) = v₀ / (1 + β v₀ t), integrating dx/dt gives x(t) = (1/β) ln(1 + β v₀ t) → ∞ as t → ∞!';
      l5sHi = 'v(x) = v₀ e^{−βx} तथा dv/dt से v(t) = v₀/(1 + βv₀t) ⇒ x(t) = (1/β) ln(1 + βv₀t) → ∞ जब t → ∞!';
    } else if (/vector|projectile|plane|dot|cross|rain|boat|river|circular|trajectory|inclined/i.test(t)) {
      l1En = 'Two forces of 6 N and 8 N act at 90° to each other. Find the magnitude and direction of their resultant.';
      l1Hi = '6 N और 8 N के दो बल परस्पर 90° पर लगते हैं। परिणामी बल का परिमाण व दिशा ज्ञात करें।';
      l1hEn = 'Use R = √(A² + B²) and tan α = B / A.';
      l1hHi = 'R = √(A² + B²) तथा tan α = B/A लगाएँ।';
      l1sEn = 'R = √(6² + 8²) = 10 N at angle α = tan⁻¹(8/6) = 53° with the 6 N force.';
      l1sHi = 'R = √(36 + 64) = 10 N, 6 N बल से 53° कोण पर।';

      l2En = 'A projectile is fired at 30 m/s at an angle of 30° above the horizontal. Find its time of flight, maximum height, and horizontal range. (g = 10 m/s²)';
      l2Hi = 'एक प्रक्षेप्य को क्षैतिज से 30° पर 30 m/s से फेंका जाता है। उड्डयन काल, अधिकतम ऊँचाई और क्षैतिज परास ज्ञात करें। (g = 10 m/s²)';
      l2hEn = 'T = 2u sin θ/g, H = u² sin²θ/(2g), R = u² sin 2θ/g.';
      l2hHi = 'T = 2u sin θ/g, H = u² sin²θ/(2g), R = u² sin 2θ/g लगाएँ।';
      l2sEn = 'T = 2(30)(0.5)/10 = 3 s. H = 900(0.25)/20 = 11.25 m. R = 900(√3/2)/10 = 45√3 ≈ 77.9 m.';
      l2sHi = 'T = 3 s, H = 11.25 m, R = 45√3 ≈ 77.9 m।';

      l3En = '[JEE Main] A man can swim at 5 km/h in still water and wants to cross a 1 km wide river flowing at 3 km/h directly to the opposite point (zero drift). Find the upstream angle and time taken.';
      l3Hi = '[JEE Main] एक तैराक शांत जल में 5 km/h से तैरता है। 3 km/h से बहती 1 km चौड़ी नदी को ठीक सामने (शून्य बहाव) पार करने का कोण व समय ज्ञात करें।';
      l3hEn = 'Zero drift: v_m sin θ = v_r, and crossing velocity = v_m cos θ.';
      l3hHi = 'शून्य बहाव के लिए v_m sin θ = v_r तथा पार करने का वेग = v_m cos θ।';
      l3sEn = 'sin θ = 3/5 ⇒ θ = 37° upstream from perpendicular. Crossing speed = 5 cos 37° = 4 km/h ⇒ t = 1/4 hr = 15 min.';
      l3sHi = 'sin θ = 3/5 ⇒ लंब से 37° धारा विपरीत। समय = 1/(5 cos 37°) = 1/4 घंटे = 15 मिनट।';

      l5En = '[Olympiad] Two particles are projected simultaneously from the same point with equal speeds u at angles θ₁ and θ₂ (θ₁ > θ₂) in the same vertical plane. Find the time when the line joining them becomes (i) vertical and (ii) horizontal.';
      l5Hi = '[Olympiad] एक ही बिंदु से समान चाल u से दो कण एक ही ऊर्ध्वाधर तल में θ₁ व θ₂ कोण पर एक साथ फेंके जाते हैं। कितने समय बाद उन्हें मिलाने वाली रेखा (i) ऊर्ध्वाधर और (ii) क्षैतिज होगी?';
      l5hEn = 'Relative acceleration a_rel = 0, so relative displacement is Δr = (v_10 − v_20)t!';
      l5hHi = 'दोनों का सापेक्ष त्वरण शून्य है, अतः सापेक्ष विस्थापन Δr = (u₁ − u₂)t होगा!';
      l5sEn = 'Since a_rel = 0, direction of Δr is fixed along (u₁ − u₂)! Horizontal components u cos θ₁ ≠ u cos θ₂ so line is NEVER vertical (for t > 0), and vertical components differ so line is NEVER horizontal unless θ₁ + θ₂ = 180° or θ₁ = −θ₂; for different speeds u₁, u₂: vertical when u₁ cos θ₁ = u₂ cos θ₂ (true for all t!), horizontal when u₁ sin θ₁ = u₂ sin θ₂ (true for all t!).';
      l5sHi = 'चूँकि a_rel = 0, मिलाने वाली रेखा की दिशा हमेशा (u₁ − u₂) के अनुदिश नियत रहती है! अतः समान चाल u के लिए यह न तो कभी ऊर्ध्वाधर होगी और न ही क्षैतिज (जब तक u₁ cos θ₁ = u₂ cos θ₂ न हो)।';
    } else if (/force|inertia|momentum|impulse|tension|normal|pulley|friction|repose|banked|vertical circle|pseudo|rocket|wedge|lami|equilibrium/i.test(t)) {
      l1En = 'A 5 kg block on a smooth horizontal floor is pulled by a 20 N force at 37° above horizontal. Find its acceleration and the normal reaction. (g = 10 m/s²)';
      l1Hi = 'चिकने फर्श पर रखे 5 kg गुटके को क्षैतिज से 37° ऊपर की ओर 20 N बल से खींचा जाता है। त्वरण व अभिलंब प्रतिक्रिया ज्ञात करें। (g = 10 m/s²)';
      l1hEn = 'Resolve F into F cos 37° = 16 N and F sin 37° = 12 N.';
      l1hHi = 'F को क्षैतिज (16 N) व ऊर्ध्वाधर (12 N) घटकों में तोड़ें।';
      l1sEn = 'a = 16 / 5 = 3.2 m/s². N = mg − 12 = 50 − 12 = 38 N.';
      l1sHi = 'a = 16/5 = 3.2 m/s² तथा N = 50 − 12 = 38 N।';

      l2En = 'Two masses 4 kg and 6 kg are connected by a light string over a smooth pulley (Atwood machine). Find the acceleration and tension in the string. (g = 10 m/s²)';
      l2Hi = '4 kg व 6 kg के दो द्रव्यमान चिकनी चरखी पर हल्की डोरी से लटके हैं। त्वरण व तनाव ज्ञात करें। (g = 10 m/s²)';
      l2hEn = 'a = (m₁ − m₂)g/(m₁ + m₂) and T = 2m₁m₂g/(m₁ + m₂).';
      l2hHi = 'a = (m₁ − m₂)g/(m₁ + m₂) और T = 2m₁m₂g/(m₁ + m₂)।';
      l2sEn = 'a = (6 − 4)×10/(6 + 4) = 2 m/s². T = 2×6×4×10/10 = 48 N.';
      l2sHi = 'a = 2 m/s² तथा T = 48 N।';

      l3En = '[JEE Main] A block of mass 2 kg rests on a rough inclined plane of angle 30° with μ_s = 0.7 and μ_k = 0.5. Find the friction force acting on the block. (g = 10 m/s²)';
      l3Hi = '[JEE Main] 30° झुके खुरदरे आनत तल (μ_s = 0.7, μ_k = 0.5) पर 2 kg का गुटका रखा है। गुटके पर लगने वाला घर्षण बल ज्ञात करें। (g = 10 m/s²)';
      l3hEn = 'Compare driving force mg sin 30° with limiting friction μ_s mg cos 30° first!';
      l3hHi = 'पहले mg sin 30° की तुलना सीमांत घर्षण μ_s mg cos 30° से करें!';
      l3sEn = 'mg sin 30° = 20×0.5 = 10 N. f_max = 0.7×20×(√3/2) ≈ 12.1 N > 10 N! Block stays at rest, so static friction f_s = 10 N (NOT 12.1 N!).';
      l3sHi = 'mg sin 30° = 10 N &lt; f_max (12.1 N)। गुटका स्थिर रहेगा, अतः स्थैतिक घर्षण = 10 N!';

      l5En = '[Olympiad] A smooth sphere of radius R and mass M sits on a smooth horizontal floor, while a small particle of mass m slides from rest from the top of the sphere. If the sphere is FREE to move horizontally, show that the angle θ where contact breaks satisfies (m + M)cos³θ − 3(m + M)cos θ + 2M = 0 (note that as M → ∞, 3cosθ − 2 = 0 ⇒ cosθ = 2/3). Derive the exact equation for θ at break-off.';
      l5Hi = '[Olympiad] चिकने क्षैतिज फर्श पर स्वतंत्र रूप से सरकने योग्य M द्रव्यमान व R त्रिज्या के चिकने गोले के शीर्ष से m द्रव्यमान का कण विराम से फिसलता है। संपर्क टूटने के कोण θ का सटीक समीकरण व्युत्पन्न करें।';
      l5hEn = 'Conserve horizontal momentum (mv_x = MV), conserve energy, and set N = 0 in the radial equation.';
      l5hHi = 'क्षैतिज संवेग संरक्षण, ऊर्जा संरक्षण और संपर्क टूटने पर N = 0 का उपयोग करें।';
      l5sEn = 'At break-off N = 0, sphere stops accelerating (V = const). Relative to sphere, particle speed v_r has v_r²/R = g cos θ (since sphere has a = 0 at N = 0!). Horizontal momentum: m(v_r cos θ − V) = M V ⇒ V = (m v_r cos θ)/(M + m). Energy: mgR(1 − cos θ) = ½MV² + ½m[(v_r cos θ − V)² + v_r² sin²θ] ⇒ m cos³θ − 3(M + m)cos θ + 2(M + m) = 0! Check M → ∞: −3M cos θ + 2M = 0 ⇒ cos θ = 2/3!';
      l5sHi = 'N = 0 पर गोले का त्वरण शून्य हो जाता है, अतः सापेक्ष वेग से v_r²/R = g cos θ। संवेग व ऊर्जा संरक्षण से m cos³θ − 3(M+m)cos θ + 2(M+m) = 0 (M → ∞ पर cos θ = 2/3)!';
    } else if (/work|kinetic energy|potential energy|spring|power|collision|restitution|conservative/i.test(t)) {
      l1En = 'A force F = (4î + 3ĵ) N displaces a particle by s = (2î − 2ĵ) m. Find the work done and state whether KE increases or decreases.';
      l1Hi = 'बल F = (4î + 3ĵ) N किसी कण को s = (2î − 2ĵ) m विस्थापित करता है। किया गया कार्य ज्ञात करें और बताएँ कि KE बढ़ेगी या घटेगी।';
      l1hEn = 'Compute dot product W = F_x s_x + F_y s_y.';
      l1hHi = 'अदिश गुणनफल W = F_x s_x + F_y s_y निकालें।';
      l1sEn = 'W = 4(2) + 3(−2) = 8 − 6 = +2 J. Since W > 0, KE increases by 2 J.';
      l1sHi = 'W = 8 − 6 = +2 J (धनात्मक), अतः गतिज ऊर्जा 2 J बढ़ेगी।';

      l2En = 'If the linear momentum of a body increases by 20%, find the percentage increase in its kinetic energy.';
      l2Hi = 'यदि किसी पिंड का रेखीय संवेग 20% बढ़ा दिया जाए, तो उसकी गतिज ऊर्जा में कितने प्रतिशत वृद्धि होगी?';
      l2hEn = 'Use K = p²/(2m), so K₂/K₁ = (p₂/p₁)².';
      l2hHi = 'K = p²/(2m) से K₂/K₁ = (p₂/p₁)² लगाएँ।';
      l2sEn = 'p₂ = 1.2 p₁ ⇒ K₂ = (1.2)² K₁ = 1.44 K₁ ⇒ 44% increase!';
      l2sHi = 'K₂ = (1.2)² K₁ = 1.44 K₁ ⇒ गतिज ऊर्जा में 44% वृद्धि!';

      l3En = '[JEE Main] A block of mass 2 kg moving at 4 m/s collides head-on elastically with a stationary block of mass 6 kg. Find their velocities immediately after collision.';
      l3Hi = '[JEE Main] 4 m/s से चलता 2 kg का गुटका स्थिर 6 kg के गुटके से सीधी प्रत्यास्थ टक्कर करता है। टक्कर के ठीक बाद दोनों के वेग ज्ञात करें।';
      l3hEn = 'Use v₁ = [(m₁−m₂)/(m₁+m₂)]u₁ and v₂ = [2m₁/(m₁+m₂)]u₁.';
      l3hHi = 'v₁ = [(m₁−m₂)/(m₁+m₂)]u₁ और v₂ = [2m₁/(m₁+m₂)]u₁ लगाएँ।';
      l3sEn = 'v₁ = [(2−6)/8]×4 = −2 m/s (rebounds); v₂ = [4/8]×4 = +2 m/s.';
      l3sHi = 'v₁ = −2 m/s (वापस लौटता है) और v₂ = +2 m/s।';

      l5En = '[Olympiad] A light spring of constant k and natural length L₀ lies on a smooth table with one end fixed. A particle of mass m is attached to the free end and rotated in a horizontal circle with angular velocity ω (&lt; √(k/m)). Find the extension x of the spring and the total mechanical energy.';
      l5Hi = '[Olympiad] k बल नियतांक व L₀ प्राकृतिक लंबाई की हल्की स्प्रिंग चिकनी मेज पर एक सिरे से बंधी है और दूसरे सिरे पर m द्रव्यमान ω (&lt; √(k/m)) से क्षैतिज वृत्त में घूम रहा है। स्प्रिंग में खिंचाव x व कुल ऊर्जा ज्ञात करें।';
      l5hEn = 'Equate spring restoring force kx to centripetal force mω²(L₀ + x).';
      l5hHi = 'स्प्रिंग बल kx को अभिकेंद्रीय बल mω²(L₀ + x) के बराबर रखें।';
      l5sEn = 'kx = mω²(L₀ + x) ⇒ x = (mω²L₀)/(k − mω²). Speed v = ω(L₀ + x) = ω k L₀/(k − mω²). Total E = ½mv² + ½kx² = ½ mω² L₀² k (k + mω²) / (k − mω²)².';
      l5sHi = 'kx = mω²(L₀ + x) ⇒ x = mω²L₀/(k − mω²) तथा कुल ऊर्जा E = ½ mω² L₀² k(k + mω²)/(k − mω²)²।';
    } else if (/centre of mass|center of mass|torque|angular momentum|moment of inertia|gyration|rolling|rotational|rigid|gyroscope/i.test(t)) {
      l1En = 'Three particles of masses 1 kg, 2 kg, and 3 kg are placed at x = 0, 2 m, and 4 m respectively. Find the x-coordinate of their Center of Mass.';
      l1Hi = '1 kg, 2 kg व 3 kg के तीन कण क्रमशः x = 0, 2 m व 4 m पर रखे हैं। द्रव्यमान केंद्र का x-निर्देशांक ज्ञात करें।';
      l1hEn = 'x_cm = (m₁x₁ + m₂x₂ + m₃x₃)/(m₁ + m₂ + m₃).';
      l1hHi = 'x_cm = Σm_i x_i / Σm_i लगाएँ।';
      l1sEn = 'x_cm = (0 + 4 + 12)/(1 + 2 + 3) = 16/6 = 8/3 ≈ 2.67 m.';
      l1sHi = 'x_cm = (0 + 4 + 12)/6 = 8/3 ≈ 2.67 m।';

      l2En = 'Find the moment of inertia of a solid sphere of mass M and radius R about a tangent to its surface.';
      l2Hi = 'M द्रव्यमान व R त्रिज्या के ठोस गोले का उसकी स्पर्शरेखा के परितः जड़त्व आघूर्ण ज्ञात करें।';
      l2hEn = 'Apply Parallel Axis Theorem I = I_cm + MR² with I_cm = (2/5)MR².';
      l2hHi = 'समांतर अक्ष प्रमेय I = I_cm + MR² लगाएँ।';
      l2sEn = 'I_tangent = (2/5)MR² + MR² = (7/5)MR².';
      l2sHi = 'I_tangent = (2/5)MR² + MR² = (7/5)MR²।';

      l3En = '[JEE Main] A solid cylinder rolls without slipping down an inclined plane of height h = 3 m. Find the speed of its center of mass at the bottom. (g = 10 m/s²)';
      l3Hi = '[JEE Main] एक ठोस बेलन h = 3 m ऊँचाई के आनत तल से बिना फिसले नीचे लुढ़कता है। तली पर इसके द्रव्यमान केंद्र की चाल ज्ञात करें। (g = 10 m/s²)';
      l3hEn = 'Use v = √[2gh / (1 + K²/R²)] with K²/R² = 1/2.';
      l3hHi = 'ठोस बेलन के लिए K²/R² = 1/2 रखकर v = √[2gh/(1 + K²/R²)] लगाएँ।';
      l3sEn = 'v = √[2(10)(3) / (1 + 0.5)] = √(60 / 1.5) = √40 = 2√10 ≈ 6.32 m/s.';
      l3sHi = 'v = √(60/1.5) = √40 = 2√10 ≈ 6.32 m/s।';

      l5En = '[Olympiad] A uniform solid sphere of mass M and radius R is placed on a rough horizontal floor (μ) and given a sharp horizontal impulse J at height h above its center so that it starts pure rolling IMMEDIATELY without any slipping! Find h.';
      l5Hi = '[Olympiad] खुरदरे क्षैतिज फर्श पर रखे M द्रव्यमान व R त्रिज्या के ठोस गोले को केंद्र से h ऊँचाई पर क्षैतिज आवेग J दिया जाता है जिससे वह बिना फिसले तुरंत शुद्ध लुढ़कन शुरू कर दे! h ज्ञात करें।';
      l5hEn = 'Linear impulse J = M v_cm; angular impulse about CM is J·h = I_cm ω, and enforce v_cm = ω R.';
      l5hHi = 'रेखीय आवेग J = M v_cm व कोणीय आवेग J·h = (2/5 MR²)ω में v_cm = ωR रखें।';
      l5sEn = 'v_cm = J/M and ω = J h / (2/5 MR²). Pure rolling v_cm = ωR ⇒ J/M = [5 J h / (2 M R²)] R ⇒ h = (2/5) R! (Centre of percussion above CM!)';
      l5sHi = 'v_cm = J/M व ω = 5Jh/(2MR²)। शुद्ध लुढ़कन v_cm = ωR से h = (2/5)R!';
    } else if (/gravitation|gravity|kepler|satellite|orbital|escape|geostationary|polar/i.test(t)) {
      l1En = 'At what height h above Earth’s surface does acceleration due to gravity drop to 25% of its surface value g? (Radius of Earth = R)';
      l1Hi = 'पृथ्वी की सतह से किस ऊँचाई h पर गुरुत्वीय त्वरण g घटकर सतह के मान का 25% रह जाता है?';
      l1hEn = 'Use exact formula g(h) = g R²/(R + h)².';
      l1hHi = 'सटीक सूत्र g(h) = g R²/(R + h)² का उपयोग करें।';
      l1sEn = 'R²/(R + h)² = 1/4 ⇒ R/(R + h) = 1/2 ⇒ h = R.';
      l1sHi = 'R/(R + h) = 1/2 ⇒ h = R।';

      l2En = 'Find the escape velocity of a planet having twice the mass and half the radius of Earth (v_e,Earth = 11.2 km/s).';
      l2Hi = 'पृथ्वी से दोगुने द्रव्यमान व आधी त्रिज्या वाले ग्रह का पलायन वेग ज्ञात करें (v_e,पृथ्वी = 11.2 km/s)।';
      l2hEn = 'v_e = √(2GM/R) ⇒ v_e ∝ √(M/R).';
      l2hHi = 'v_e ∝ √(M/R) का अनुपात लें।';
      l2sEn = 'v_e\' = 11.2 × √(2 / 0.5) = 11.2 × 2 = 22.4 km/s.';
      l2sHi = 'v_e\' = 11.2 × √4 = 22.4 km/s।';

      l3En = '[JEE Main] A geostationary satellite orbits at radius 6.6 R_E with period 24 hr. Find the time period of a spy satellite orbiting at radius 1.65 R_E.';
      l3Hi = '[JEE Main] भूस्थिर उपग्रह 6.6 R_E त्रिज्या पर 24 घंटे में परिक्रमा करता है। 1.65 R_E त्रिज्या पर घूमते उपग्रह का आवर्तकाल ज्ञात करें।';
      l3hEn = 'Apply Kepler’s 3rd Law T² ∝ r³.';
      l3hHi = 'केप्लर के तृतीय नियम T² ∝ r³ का उपयोग करें।';
      l3sEn = 'r₂/r₁ = 1.65/6.6 = 1/4 ⇒ T₂ = 24 × (1/4)^{3/2} = 24 / 8 = 3 hours.';
      l3sHi = 'T₂ = 24 × (1/4)^{3/2} = 24/8 = 3 घंटे।';

      l5En = '[Olympiad] A projectile is fired vertically upward from Earth’s surface with speed v = k v_e (where k &lt; 1 and v_e is escape velocity). Find the maximum height h above the surface in terms of R_E and k.';
      l5Hi = '[Olympiad] पृथ्वी की सतह से एक प्रक्षेप्य को ऊर्ध्वाधर ऊपर की ओर v = k v_e (k &lt; 1) चाल से फेंका जाता है। सतह से अधिकतम ऊँचाई h का मान R_E व k के पदों में ज्ञात करें।';
      l5hEn = 'Use ½m(k² · 2GM/R) − GMm/R = −GMm/(R + h).';
      l5hHi = 'ऊर्जा संरक्षण ½m k² v_e² − GMm/R = −GMm/(R + h) लगाएँ।';
      l5sEn = 'k²/R − 1/R = −1/(R + h) ⇒ (1 − k²)/R = 1/(R + h) ⇒ R + h = R/(1 − k²) ⇒ h = R k² / (1 − k²).';
      l5sHi = '(1 − k²)/R = 1/(R + h) ⇒ अधिकतम ऊँचाई h = R k² / (1 − k²)।' ;
    } else if (/elastic|stress|strain|young|bulk|shear|poisson/i.test(t)) {
      l1En = 'A steel wire of length 2 m and cross-sectional area 1 mm² stretches by 1 mm under a load of 100 N. Find its Young’s modulus.';
      l1Hi = '2 m लंबाई व 1 mm² क्षेत्रफल वाला स्टील का तार 100 N भार से 1 mm खिंचता है। यंग गुणांक ज्ञात करें।';
      l1hEn = 'Y = (F/A)/(ΔL/L), convert 1 mm² = 10⁻⁶ m².';
      l1hHi = 'Y = FL/(AΔL) में 1 mm² = 10⁻⁶ m² रखें।';
      l1sEn = 'Y = (100 × 2)/(10⁻⁶ × 10⁻³) = 2 × 10¹¹ Pa.';
      l1sHi = 'Y = 2 × 10¹¹ Pa।';

      l2En = 'Find the elastic potential energy stored per unit volume in a wire stretched to strain 2 × 10⁻³ if Y = 2 × 10¹¹ Pa.';
      l2Hi = 'यदि Y = 2 × 10¹¹ Pa वाले तार में विकृति 2 × 10⁻³ है, तो एकांक आयतन में संचित प्रत्यास्थ ऊर्जा ज्ञात करें।';
      l2hEn = 'Use u = ½ Y ε².';
      l2hHi = 'ऊर्जा घनत्व u = ½ Y ε² लगाएँ।';
      l2sEn = 'u = 0.5 × 2×10¹¹ × (2×10⁻³)² = 4 × 10⁵ J/m³.';
      l2sHi = 'u = 4 × 10⁵ J/m³।';

      l3En = '[JEE Main] A copper wire and a steel wire of same length and diameter are joined end-to-end and stretched by load F. If Y_steel = 2 Y_copper, find the ratio of their extensions ΔL_copper / ΔL_steel.';
      l3Hi = '[JEE Main] समान लंबाई व व्यास के ताँबे और स्टील के तार श्रेणीक्रम में जोड़कर भार F से खींचे जाते हैं। यदि Y_steel = 2 Y_copper हो, तो ΔL_copper / ΔL_steel ज्ञात करें।';
      l3hEn = 'Same F, L, A ⇒ ΔL ∝ 1/Y.';
      l3hHi = 'समान F, L, A होने से ΔL ∝ 1/Y।';
      l3sEn = 'ΔL_copper / ΔL_steel = Y_steel / Y_copper = 2 : 1.';
      l3sHi = 'ΔL_copper / ΔL_steel = 2 : 1।';

      l5En = '[Olympiad] A uniform rod of mass M, length L, cross-section A, and Young’s modulus Y rotates in a horizontal plane about one end at constant angular speed ω. Find the total elastic elongation ΔL of the rod.';
      l5Hi = '[Olympiad] M द्रव्यमान, L लंबाई, A क्षेत्रफल व Y यंग गुणांक वाली छड़ अपने एक सिरे के परितः क्षैतिज तल में ω कोणीय वेग से घूम रही है। छड़ में कुल प्रसार ΔL ज्ञात करें।';
      l5hEn = 'Find tension T(r) at distance r from pivot by integrating centrifugal force from r to L, then integrate T(r)dr/(YA).';
      l5hHi = 'r से L तक अपकेंद्रीय बल समाकलित कर तनाव T(r) निकालें, फिर ΔL = ∫₀^L T(r)dr/(YA)।';
      l5sEn = 'T(r) = ∫_r^L (M/L)ω² x dx = (Mω²/(2L))(L² − r²). Then ΔL = ∫₀^L [Mω²(L² − r²)/(2LYA)] dr = M ω² L² / (3 Y A).';
      l5sHi = 'T(r) = (Mω²/2L)(L² − r²) ⇒ ΔL = M ω² L² / (3 Y A)।';
    } else if (/fluid|pressure|pascal|buoyancy|archimedes|viscosity|stokes|terminal|bernoulli|venturi|surface tension|capillary|soap|drop/i.test(t)) {
      l1En = 'Find the excess pressure inside a soap bubble of radius 2 mm if surface tension of soap solution is 0.03 N/m.';
      l1Hi = '0.03 N/m पृष्ठ तनाव वाले साबुन के 2 mm त्रिज्या के बुलबुले के भीतर अतिरिक्त दाब ज्ञात करें।';
      l1hEn = 'Soap bubble has two interfaces: ΔP = 4T/R.';
      l1hHi = 'साबुन के बुलबुले के लिए ΔP = 4T/R लगाएँ।';
      l1sEn = 'ΔP = 4(0.03) / (2 × 10⁻³) = 60 Pa.';
      l1sHi = 'ΔP = 60 Pa।';

      l2En = 'Water rises to height 6 cm in a capillary tube of radius 0.2 mm. What will be the rise in another capillary tube of radius 0.3 mm?';
      l2Hi = '0.2 mm त्रिज्या की केशिका में पानी 6 cm चढ़ता है। 0.3 mm त्रिज्या की केशिका में कितना चढ़ेगा?';
      l2hEn = 'Jurin’s law: h₁ r₁ = h₂ r₂.';
      l2hHi = 'जुरिन नियम h₁ r₁ = h₂ r₂ लगाएँ।';
      l2sEn = 'h₂ = (6 × 0.2)/0.3 = 4 cm.';
      l2sHi = 'h₂ = 4 cm।';

      l3En = '[JEE Main] An ideal fluid flows through a horizontal pipe whose cross-section narrows from 20 cm² to 10 cm². If speed in the wider section is 2 m/s, find the pressure difference between the two sections (ρ = 1000 kg/m³).';
      l3Hi = '[JEE Main] एक क्षैतिज पाइप का क्षेत्रफल 20 cm² से घटकर 10 cm² हो जाता है। चौड़े भाग में जल की चाल 2 m/s है। दोनों भागों के बीच दाबांतर ज्ञात करें।';
      l3hEn = 'Use A₁v₁ = A₂v₂ to get v₂ = 4 m/s, then ΔP = ½ρ(v₂² − v₁²).';
      l3hHi = 'पहले v₂ = 4 m/s निकालें, फिर ΔP = ½ρ(v₂² − v₁²) लगाएँ।';
      l3sEn = 'v₂ = 2 × (20/10) = 4 m/s. ΔP = 0.5 × 1000 × (16 − 4) = 6000 Pa = 6 kPa.';
      l3sHi = 'v₂ = 4 m/s ⇒ दाबांतर ΔP = 6000 Pa = 6 kPa।';

      l5En = '[Olympiad] A cylindrical vessel of radius R contains water to height H and is rotated about its vertical symmetry axis at angular velocity ω. Find the shape of the free surface y(r) and the maximum ω before water spills over if the vessel has total height H₀ (> H).';
      l5Hi = '[Olympiad] R त्रिज्या के बेलनाकार बर्तन में H ऊँचाई तक पानी भरा है और इसे ω कोणीय वेग से घुमाया जाता है। मुक्त सतह का समीकरण y(r) ज्ञात करें तथा यदि बर्तन की ऊँचाई H₀ हो, तो बिना छलके अधिकतम ω ज्ञात करें।';
      l5hEn = 'Surface is a paraboloid y(r) = y₀ + ω²r²/(2g), and total fluid volume stays πR²H!';
      l5hHi = 'सतह परवलयाकार y(r) = y₀ + ω²r²/(2g) होती है और कुल आयतन πR²H नियत रहता है!';
      l5sEn = 'Volume V = ∫₀^R (y₀ + ω²r²/(2g)) 2πr dr = πR²(y₀ + ω²R²/(4g)) = πR²H ⇒ y₀ = H − ω²R²/(4g). At rim (r = R), y_max = H + ω²R²/(4g) ≤ H₀ ⇒ ω_max = √[4g(H₀ − H)] / R!';
      l5sHi = 'आयतन संरक्षण से मध्य गहराई y₀ = H − ω²R²/(4g) व किनारे की ऊँचाई H + ω²R²/(4g) ≤ H₀ ⇒ ω_max = √[4g(H₀ − H)] / R!';
    } else if (/thermal|temperature|expansion|calorimetry|latent|conduction|radiation|wien|stefan|newton law of cooling|thermodynamic|isothermal|adiabatic|carnot|entropy|kinetic theory|ideal gas|rms|equipartition|mean free path/i.test(t)) {
      l1En = 'At what temperature is the Fahrenheit reading numerically double the Celsius reading?';
      l1Hi = 'किस तापमान पर फ़ारेनहाइट पैमाने का पाठ्यांक सेल्सियस पाठ्यांक का ठीक दोगुना होता है?';
      l1hEn = 'Set F = 2C in F = (9/5)C + 32.';
      l1hHi = 'F = (9/5)C + 32 में F = 2C रखें।';
      l1sEn = '2C = 1.8 C + 32 ⇒ 0.2 C = 32 ⇒ C = 160 °C (F = 320 °F).';
      l1sHi = '2C = 1.8 C + 32 ⇒ C = 160 °C (F = 320 °F)।';

      l2En = 'Calculate the work done when 2 moles of an ideal gas expand isothermally at 300 K from volume V to 2V. (R = 8.314 J/mol·K, ln 2 = 0.693)';
      l2Hi = '300 K पर 2 मोल आदर्श गैस के V से 2V तक समतापीय प्रसार में किया गया कार्य ज्ञात करें। (ln 2 = 0.693)';
      l2hEn = 'Use W = n R T ln(V₂/V₁).';
      l2hHi = 'W = n R T ln(V₂/V₁) लगाएँ।';
      l2sEn = 'W = 2 × 8.314 × 300 × 0.693 ≈ 3457 J.';
      l2sHi = 'W = 2 × 8.314 × 300 × 0.693 ≈ 3457 J।';

      l3En = '[JEE Main] A blackbody at 2000 K emits maximum energy at wavelength λ_m = 1.45 μm. At what temperature will its peak emission shift to 2.90 μm?';
      l3Hi = '[JEE Main] 2000 K पर एक कृष्णिका की अधिकतम उत्सर्जन तरंगदैर्घ्य 1.45 μm है। किस ताप पर यह शिखर 2.90 μm पर आ जाएगा?';
      l3hEn = 'Apply Wien’s Displacement Law λ_m T = constant.';
      l3hHi = 'वीन का विस्थापन नियम λ_m T = नियतांक लगाएँ।';
      l3sEn = 'T₂ = T₁ (λ₁/λ₂) = 2000 × (1.45 / 2.90) = 1000 K.';
      l3sHi = 'T₂ = 2000 × (1.45/2.90) = 1000 K।';

      l5En = '[Olympiad] A Carnot engine operates between a hot body of constant heat capacity C at initial temperature T₁ and a cold body of same heat capacity C at initial temperature T₂ (no external reservoirs). Find the final common equilibrium temperature T_f and total work extracted.';
      l5Hi = '[Olympiad] समान ऊष्मा धारिता C वाले दो सीमित पिंडों (प्रारंभिक ताप T₁ व T₂) के बीच एक कार्नो इंजन चलाया जाता है। अंतिम उभयनिष्ठ ताप T_f और कुल प्राप्त कार्य ज्ञात करें।';
      l5hEn = 'For a reversible Carnot engine, total entropy change ΔS_total = C ln(T_f/T₁) + C ln(T_f/T₂) = 0!';
      l5hHi = 'उत्क्रमणीय कार्नो इंजन में कुल एन्ट्रॉपी परिवर्तन ΔS = C ln(T_f/T₁) + C ln(T_f/T₂) = 0 होता है!';
      l5sEn = 'ΔS = 0 ⇒ T_f² = T₁ T₂ ⇒ T_f = √(T₁ T₂) (geometric mean!). Total work W = Q_lost_hot − Q_gained_cold = C(T₁ − T_f) − C(T_f − T₂) = C(√T₁ − √T₂)²!';
      l5sHi = 'ΔS = 0 से T_f = √(T₁T₂) (गुणोत्तर माध्य)! तथा कुल कार्य W = C(T₁ + T₂ − 2√(T₁T₂)) = C(√T₁ − √T₂)²!';
    } else if (/oscillation|shm|pendulum|harmonic|resonance|damped|wave|standing|pipe|doppler|beat|sound|sonometer/i.test(t)) {
      l1En = 'A particle in SHM has amplitude 0.1 m and angular frequency 10 rad/s. Find its maximum speed and maximum acceleration.';
      l1Hi = '0.1 m आयाम व 10 rad/s कोणीय आवृत्ति से SHM करते कण की अधिकतम चाल और अधिकतम त्वरण ज्ञात करें।';
      l1hEn = 'v_max = Aω and a_max = Aω².';
      l1hHi = 'v_max = Aω व a_max = Aω² लगाएँ।';
      l1sEn = 'v_max = 0.1 × 10 = 1 m/s; a_max = 0.1 × 100 = 10 m/s².';
      l1sHi = 'v_max = 1 m/s तथा a_max = 10 m/s²।';

      l2En = 'A progressive wave is given by y = 0.04 sin(20πt − 2πx) (SI). Find its frequency, wavelength, and wave speed.';
      l2Hi = 'एक प्रगामी तरंग y = 0.04 sin(20πt − 2πx) (SI) है। इसकी आवृत्ति, तरंगदैर्घ्य और तरंग चाल ज्ञात करें।';
      l2hEn = 'Compare with A sin(ωt − kx): ω = 2πf, k = 2π/λ, v = ω/k.';
      l2hHi = 'A sin(ωt − kx) से तुलना करें: ω = 2πf, k = 2π/λ, v = ω/k।';
      l2sEn = 'f = 20π/(2π) = 10 Hz; λ = 2π/(2π) = 1 m; v = 10 × 1 = 10 m/s.';
      l2sHi = 'f = 10 Hz, λ = 1 m, v = 10 m/s।';

      l3En = '[JEE Main] Tuning fork A (frequency 256 Hz) produces 4 beats/s with fork B. When B is filed slightly, beats drop to 2 beats/s. Find the original frequency of B.';
      l3Hi = '[JEE Main] स्वरित्र A (256 Hz) स्वरित्र B के साथ 4 विस्पंद/s देता है। B को थोड़ा रेती से घिसने पर विस्पंद 2/s हो जाते हैं। B की मूल आवृत्ति ज्ञात करें।';
      l3hEn = 'Filing increases frequency of B! Compare 256 ± 4.';
      l3hHi = 'रेती से घिसने पर B की आवृत्ति बढ़ती है!';
      l3sEn = 'Possible f_B = 260 or 252 Hz. Filing increases f_B; since beats drop from 4 to 2, f_B must move closer to 256 ⇒ original f_B = 252 Hz.';
      l3sHi = 'संभावित f_B = 260 या 252 Hz। घिसने से f_B बढ़ने पर अंतर घटा, अतः मूल f_B = 252 Hz।';

      l5En = '[Olympiad] A cylindrical wooden block of cross-sectional area A, height H, and density ρ_w (&lt; ρ_l) floats vertically in a liquid of density ρ_l in a narrow cylinder of cross-section A_0 (> A). Find the time period of small vertical oscillations of the block.';
      l5Hi = '[Olympiad] A क्षेत्रफल, H ऊँचाई व ρ_w घनत्व का बेलनाकार गुटका A_0 (> A) क्षेत्रफल के बर्तन में ρ_l घनत्व के द्रव में ऊर्ध्वाधर तैर रहा है। छोटे ऊर्ध्वाधर दोलनों का आवर्तकाल ज्ञात करें।';
      l5hEn = 'When block goes down by x, liquid level rises by y such that A x = (A_0 − A) y, so extra submerged depth is x + y = x A_0/(A_0 − A)!';
      l5hHi = 'गुटका x नीचे जाने पर द्रव y = A x/(A_0 − A) ऊपर उठता है, अतः कुल अतिरिक्त डूबी गहराई x + y होगी!';
      l5sEn = 'Restoring upthrust F = −A(x + y)ρ_l g = −[A A_0 ρ_l g / (A_0 − A)] x = −k_eff x. With mass M = A H ρ_w, T = 2π √[H ρ_w (A_0 − A) / (A_0 ρ_l g)].';
      l5sHi = 'प्रत्यानयन बल F = −[A A_0 ρ_l g/(A_0 − A)] x ⇒ आवर्तकाल T = 2π √[H ρ_w (A_0 − A)/(A_0 ρ_l g)]।';
    } else {
      // Experimental skills / bridge fallback with real lab numbers
      l1En = 'A metre bridge balances at l₁ = 40 cm with a known resistor S = 6 Ω in the right gap. Find the unknown resistance R in the left gap.';
      l1Hi = 'मीटर सेतु में दाएँ अंतराल में 6 Ω रखने पर संतुलन बिंदु l₁ = 40 cm पर मिलता है। बाएँ अंतराल का अज्ञात प्रतिरोध R ज्ञात करें।';
      l1hEn = 'Use R / S = l₁ / (100 − l₁).';
      l1hHi = 'R / S = l₁ / (100 − l₁) लगाएँ।';
      l1sEn = 'R = 6 × (40 / 60) = 4 Ω.';
      l1sHi = 'R = 6 × (40/60) = 4 Ω।';

      l2En = 'In a half-deflection method, a galvanometer shows full-scale deflection of 30 divisions with R = 5940 Ω and half deflection (15 div) with shunt S = 60 Ω. Find galvanometer resistance G.';
      l2Hi = 'अर्ध-विक्षेप विधि में R = 5940 Ω पर पूर्ण विक्षेप (30 भाग) तथा शंट S = 60 Ω पर आधा विक्षेप (15 भाग) मिलता है। धारामापी प्रतिरोध G ज्ञात करें।';
      l2hEn = 'Use G = R S / (R − S).';
      l2hHi = 'G = R S / (R − S) लगाएँ।';
      l2sEn = 'G = (5940 × 60)/(5940 − 60) = (5940 × 60)/5880 ≈ 60.6 Ω.';
      l2sHi = 'G = (5940 × 60)/5880 ≈ 60.6 Ω।';

      l3En = '[JEE Main] In a Searle’s apparatus for Young’s modulus, 100 divisions on circular scale = 1 mm pitch, and wire length L = 2 m, radius r = 0.5 mm extends by 0.50 mm under 10 kg load. Find Y and percentage uncertainty in Y if Δr = 0.01 mm.';
      l3Hi = '[JEE Main] सर्ल उपकरण में L = 2 m, r = 0.5 mm का तार 10 kg भार से 0.50 mm बढ़ता है। Y तथा यदि Δr = 0.01 mm हो तो % त्रुटि ज्ञात करें।';
      l3hEn = 'Y = MgL/(πr²ΔL) and ΔY/Y ≈ 2(Δr/r).';
      l3hHi = 'Y = MgL/(πr²ΔL) तथा त्रुटि 2(Δr/r)।';
      l3sEn = 'Y = (100 × 2)/(π × 0.25×10⁻⁶ × 0.5×10⁻³) ≈ 5.1 × 10¹¹ Pa; % error from r = 2(0.01/0.5)×100% = 4%.';
      l3sHi = 'Y ≈ 5.1 × 10¹¹ Pa तथा r से त्रुटि = 4%।';

      l5En = '[Olympiad] In a prism experiment, minimum deviation δ_m equals the prism angle A = 60°. Find the refractive index μ and the angle of incidence i.';
      l5Hi = '[Olympiad] प्रिज्म प्रयोग में न्यूनतम विचलन δ_m प्रिज्म कोण A = 60° के बराबर है। अपवर्तनांक μ और आपतन कोण i ज्ञात करें।';
      l5hEn = 'Use μ = sin[(A + δ_m)/2] / sin(A/2) and i = (A + δ_m)/2.';
      l5hHi = 'μ = sin[(A + δ_m)/2] / sin(A/2) लगाएँ।';
      l5sEn = 'i = (60° + 60°)/2 = 60°. μ = sin 60° / sin 30° = (√3/2)/(1/2) = √3 ≈ 1.732.';
      l5sHi = 'i = 60° तथा μ = sin 60° / sin 30° = √3 ≈ 1.732।';
    }

    return [
      ['Level 1 · Basic', L(l1En, l1Hi), L(l1hEn, l1hHi), L(l1sEn, l1sHi)],
      ['Level 2 · Intermediate', L(l2En, l2Hi), L(l2hEn, l2hHi), L(l2sEn, l2sHi)],
      ['Level 3 · JEE Main', L(l3En, l3Hi), L(l3hEn, l3hHi), L(l3sEn, l3sHi)],
      ['Level 4 · JEE Advanced', L(q4En, q4Hi), L(trEn, trHi), L(s4En, s4Hi)],
      ['Level 5 · Mastery', L(l5En, l5Hi), L(l5hEn, l5hHi), L(l5sEn, l5sHi)],
      ['Board Level', L('Define ' + tEn + ' with SI units, state its physical significance, and derive: ' + fx0, tHi + ' की SI मात्रक सहित परिभाषा, भौतिक अर्थ व मुख्य सूत्र (' + fx0 + ') की व्युत्पत्ति लिखें।'), L(dEn, dHi), L(drEn, drHi)]
    ];
  }

      getHardLevels(tEn, tHi, info).forEach(function (lv, qi) {
        out += '<article class="practice-question" data-level="' + lv[0] + '"><h4>' + L('Question ', 'प्रश्न ') + (qi + 1) + ' · ' + lv[0] + '</h4><p>' + lv[1] + '</p>' +
          '<details><summary>' + L('Reveal hint', 'संकेत देखें') + '</summary><p>' + lv[2] + '</p></details>' +
          '<details><summary>' + L('Reveal step-by-step solution', 'उत्तर व विधि देखें') + '</summary><p>' + lv[3] + '</p></details></article>';
      });
      out += '<h3>18. ' + L('Topic Summary & Revision Notes', 'Topic का Summary और Revision Notes') + '</h3><div class="good notes-only"><ul><li>' + L(info.defEn, info.defHi) + '</li><li><b>' + L('Key Formula:', 'मुख्य सूत्र:') + '</b> ' + info.fx[0][2] + '</li></ul></div></div>';
      return out;
    }

    return { h: sec.h, dg: info.dgOverride || sec.dg || null, d3: use3D ? info.d3Key : null, cap: sec.cap || { en: tEn, hi: tHi }, cap3: use3D ? (sec.cap || { en: tEn, hi: tHi }) : null, body: { en: buildBody(false), hi: buildBody(true) } };
  }

  var ch15 = CH.filter(function (c) { return c.id === 'physics-experimental-skills'; })[0];
  if (ch15 && Array.isArray(ch15.sections)) ch15.sections = ch15.sections.map(upgradeSection);
})();
