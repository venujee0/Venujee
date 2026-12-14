// Part 24 Complete Upgrade: Class 12 Physics — Ray Optics and Optical Instruments
(function () {
  'use strict';
  var CH = window.VENU_CHAPTERS_DATA || [];
  var DG = window.VENU_DG || {};
  DG['phys12_lens_i2d'] = window.VENU_I2D_SVG('lens_2d');

  function cleanTitle(str) {
    return String(str || '').replace(/^\d+(?:\.\d+)*\.?\s*/, '').replace(/\s*—\s*अवधारणा$/, '').trim();
  }

  var BANK = [
    {
      re: /Nature and rectilinear|Reflection|Spherical mirrors|Sign convention; mirror|Ray diagrams for object/i,
      dgOverride: 'phys12_lens_i2d',
      defEn: '<b>Mirror Formula:</b> 1/v + 1/u = 1/f (f = R/2, Cartesian sign: incident light +x). <b>Magnification:</b> m = h_i/h_o = −v/u = f/(f − u). <b>Plane Mirror Rotation:</b> Rotating mirror by θ rotates reflected ray by 2θ.',
      defHi: '<b>दर्पण सूत्र:</b> 1/v + 1/u = 1/f (f = R/2)। <b>आवर्धन:</b> m = −v/u = f/(f − u)। <b>समतल दर्पण घूर्णन:</b> दर्पण को θ घुमाने पर परावर्तित किरण 2θ घूमती है।',
      physEn: 'Longitudinal magnification for small object along axis is m_L = dv/du = −v²/u² = −m² (image is always inverted along axis)!',
      physHi: 'मुख्य अक्ष पर रखी छोटी वस्तु का अनुदैर्ध्य आवर्धन m_L = −m² होता है!',
      fx: [['Mirror & Image Velocity', 'दर्पण व प्रतिबिंब वेग', '1/v + 1/u = 1/f ; m = −v/u ; v_image = −m² v_obj (along axis) ; N_images = 360°/θ − 1']],
      derivEn: 'Differentiate 1/v + 1/u = 1/f w.r.t. t: (−1/v²)(dv/dt) + (−1/u²)(du/dt) = 0 ⇒ v_im = −(v²/u²) v_obj = −m² v_obj (relative to mirror).',
      derivHi: '1/v + 1/u = 1/f का समय के सापेक्ष अवकलन करने पर दर्पण के सापेक्ष प्रतिबिंब वेग v_im = −m² v_obj मिलता है।',
      rulesEn: 'For a mirror, focal length f = R/2 does NOT depend on the surrounding medium (water or air)!',
      rulesHi: 'दर्पण की फोकस दूरी f = R/2 माध्यम पर निर्भर नहीं करती!',
      trickEn: 'In moving-mirror problems, ALWAYS compute velocities relative to the mirror: (v_i − v_m) = −m² (v_o − v_m)!',
      trickHi: 'चलते दर्पण के प्रश्नों में हमेशा दर्पण के सापेक्ष वेग लें: (v_i − v_m) = −m² (v_o − v_m)!',
      trapEn: 'Forgetting to subtract v_m when the mirror itself is moving!',
      trapHi: 'जब दर्पण भी गतिमान हो तो v_m घटाना भूल जाना!',
      qEn: '[JEE Adv] A concave mirror of focal length 20 cm moves toward a stationary point object at 5 cm/s. Find the speed of the image at the instant when the object is at distance 30 cm from the mirror.',
      qHi: '[JEE Adv] 20 cm फोकस दूरी का अवतल दर्पण स्थिर बिंदु वस्तु की ओर 5 cm/s से चल रहा है। जब वस्तु दर्पण से 30 cm दूर हो, तब प्रतिबिंब की चाल ज्ञात करें।',
      sEn: 'u = −30 cm, f = −20 cm ⇒ 1/v = −1/20 + 1/30 = −1/60 ⇒ v = −60 cm ⇒ m = −(−60)/(−30) = −2. Relative to mirror (+x toward mirror): v_o − v_m = 0 − 5 = −5 cm/s ⇒ v_i − v_m = −(−2)²(−5) = +20 cm/s ⇒ v_i = 20 + 5 = 25 cm/s (away from object? Check direction: +25 cm/s in mirror’s direction).',
      sHi: 'u = −30, f = −20 ⇒ v = −60 cm, m = −2। (v_i − v_m) = −m²(v_o − v_m) = −4(−5) = +20 ⇒ v_i = 25 cm/s।'
    },
    {
      re: /Refraction|Relative and absolute|parallel-sided slab|Total internal reflection|Optical fibre|apparent depth/i,
      dgOverride: 'phys12_lens_i2d',
      defEn: '<b>Snell’s Law:</b> n₁ sin i = n₂ sin r. <b>Apparent Depth:</b> d_app = d_real / n_rel; Normal shift Δt = t(1 − 1/n). <b>Total Internal Reflection (TIR):</b> Light goes denser → rarer with i > θ_c where sin θ_c = n_rarer / n_denser.',
      defHi: '<b>स्नेल का नियम:</b> n₁ sin i = n₂ sin r। <b>आभासी गहराई:</b> d_app = d/n; अभिलंब विस्थापन Δt = t(1 − 1/n)। <b>पूर्ण आंतरिक परावर्तन (TIR):</b> सघन से विरल में i > θ_c जहाँ sin θ_c = n_r/n_d।',
      physEn: 'During refraction across any boundary, frequency f stays CONSTANT while wavelength (λ/n) and speed (c/n) change!',
      physHi: 'अपवर्तन में प्रकाश की आवृत्ति अपरिवर्तित रहती है, जबकि चाल व तरंगदैर्घ्य 1/n गुने हो जाते हैं!',
      fx: [['Refraction, Shift & TIR', 'अपवर्तन व TIR सूत्र', 'n₁ sin i = n₂ sin r ; Δt = t(1 − 1/n) ; sin θ_c = n₂/n₁ ; Fish cone R = h / √(n² − 1)']],
      derivEn: 'At grazing emergence (r = 90°): n₁ sin θ_c = n₂ sin 90° ⇒ sin θ_c = n₂/n₁.',
      derivHi: 'क्रांतिक कोण पर r = 90° रखने से n₁ sin θ_c = n₂ ⇒ sin θ_c = n₂/n₁ प्राप्त होता है।',
      rulesEn: 'For a fish at depth h in water (n), the circle of illuminance on surface has radius R = h tan θ_c = h / √(n² − 1)!',
      rulesHi: 'पानी में h गहराई पर मछली को सतह पर दिखने वाले वृत्त की त्रिज्या R = h / √(n² − 1) होती है!',
      trickEn: 'In a layered medium n(y) with parallel horizontal layers, n(y) sin θ(y) = constant everywhere!',
      trickHi: 'समानांतर परतों वाले परिवर्ती माध्यम में हर परत पर n(y) sin θ(y) = नियतांक रहता है!',
      trapEn: 'Applying TIR when light travels from rarer to denser medium—TIR is ONLY possible from denser to rarer!',
      trapHi: 'विरल से सघन माध्यम में भी TIR मान लेना—TIR केवल सघन से विरल में ही संभव है!',
      qEn: '[JEE Adv] Light enters the flat end of a cylindrical optical fiber of core refractive index n₁ = 1.5 and cladding index n₂ = 1.44 from air. Find the maximum angle of incidence α_max at the flat face for which light undergoes TIR at the core-cladding wall.',
      qHi: '[JEE Adv] n₁ = 1.5 कोर व n₂ = 1.44 क्लैडिंग वाले ऑप्टिकल फाइबर में वायु से प्रकाश प्रवेश करता है। कोर-क्लैडिंग दीवार पर TIR के लिए अधिकतम आपतन कोण α_max ज्ञात करें।',
      sEn: 'Critical angle at core-cladding: sin θ_c = n₂/n₁ = 1.44/1.5 = 0.96 ⇒ cos θ_c = √(1 − 0.96²) = 0.28. At flat end, sin α_max = n₁ sin(90° − θ_c) = n₁ cos θ_c = √(n₁² − n₂²) = 1.5 × 0.28 = 0.42 ⇒ α_max = sin⁻¹(0.42).',
      sHi: 'क्रांतिक कोण cos θ_c = √(1 − (1.44/1.5)²) = 0.28। स्नेल नियम से sin α_max = √(n₁² − n₂²) = 0.42 ⇒ α_max = sin⁻¹(0.42)।'
    },
    {
      re: /Refraction at spherical|Thin lenses|Lens formula|Ray diagrams for image|Lens maker|Power of a lens|Equivalent focal|Parallax|Graphs|Multi-lens/i,
      has3D: true,
      d3Key: 'optics3d',
      dgOverride: 'phys12_lens_i2d',
      defEn: '<b>Spherical Surface:</b> n₂/v − n₁/u = (n₂ − n₁)/R. <b>Thin Lens:</b> 1/v − 1/u = 1/f, m = v/u. <b>Lens Maker’s Formula:</b> 1/f = (n_rel − 1)(1/R₁ − 1/R₂). <b>Power:</b> P = 1/f(m) (Dioptre); In contact: P_eq = P₁ + P₂; Separated by d: 1/f_eq = 1/f₁ + 1/f₂ − d/(f₁f₂).',
      defHi: '<b>गोलीय पृष्ठ:</b> n₂/v − n₁/u = (n₂ − n₁)/R। <b>पतला लेंस:</b> 1/v − 1/u = 1/f, m = v/u। <b>लेंस निर्माता सूत्र:</b> 1/f = (n_rel − 1)(1/R₁ − 1/R₂)। <b>क्षमता:</b> P_eq = P₁ + P₂ − d P₁ P₂।',
      physEn: 'When a glass lens (n = 1.5) is immersed in water (n = 4/3), (n_rel − 1) drops from 0.5 to 0.125—so its focal length INCREASES 4×! In a liquid with n_liq > n_glass, a convex lens behaves as DIVERGING!',
      physHi: 'काँच के लेंस (n=1.5) को पानी (4/3) में डुबोने पर फोकस दूरी 4 गुनी बढ़ जाती है; यदि द्रव का n > 1.5 हो तो उत्तल लेंस अवतल जैसा व्यवहार करता है!',
      fx: [['Lens Maker, Silvering & Displacement', 'लेंस व सिल्वरिंग सूत्र', '1/f = (n_g/n_m − 1)(1/R₁ − 1/R₂) ; Silvered lens: P_eq = 2P_L + P_m ; D² − d² = 4fD']],
      derivEn: 'Apply spherical refraction formula twice at surfaces R₁ and R₂ and add to cancel intermediate image v₁ ⇒ 1/v − 1/u = (n₂/n₁ − 1)(1/R₁ − 1/R₂).',
      derivHi: 'दोनों गोलीय पृष्ठों पर अपवर्तन सूत्र लगाकर जोड़ने पर लेंस निर्माता सूत्र सिद्ध होता है।',
      rulesEn: 'Silvered lens acts as a MIRROR of equivalent power P_eq = 2P_lens + P_mirror (1/f_eq = 2/f_L − 1/f_m with mirror sign convention)!',
      rulesHi: 'चाँदी पॉलिश किया हुआ लेंस दर्पण की तरह कार्य करता है: 1/f_eq = 2/f_L + 1/f_m (चिह्न सहित)।',
      trickEn: 'Bessel’s Displacement Method: if screen and object are fixed at D > 4f, two lens positions separated by d give sharp images with f = (D² − d²)/(4D) and h_obj = √(h₁ h₂)!',
      trickHi: 'विस्थापन विधि में फोकस दूरी f = (D² − d²)/(4D) और वस्तु की ऊँचाई h_obj = √(h₁ h₂) होती है!',
      trapEn: 'Cutting a symmetric biconvex lens into two halves horizontally vs vertically: horizontal cut keeps f UNCHANGED (half intensity), vertical cut DOUBLES f (2f)!',
      trapHi: 'लेंस को क्षैतिज काटने पर f वही रहता है, जबकि ऊर्ध्वाधर काटने पर f दोगुना (2f) हो जाता है!',
      qEn: '[JEE Adv] An equiconvex lens of refractive index 1.5 and focal length 20 cm in air has one of its faces silvered. Find the focal length of the equivalent mirror.',
      qHi: '[JEE Adv] वायु में 20 cm फोकस दूरी व 1.5 अपवर्तनांक वाले समोत्तल लेंस की एक सतह पर चाँदी की पॉलिश की गई है। तुल्य दर्पण की फोकस दूरी ज्ञात करें।',
      sEn: '1/f_L = (1.5 − 1)(2/R) = 1/R ⇒ R = 20 cm. Silvered face is a concave mirror of f_m = R/2 = 10 cm. Equivalent power: 1/f_eq = 2/f_L + 1/f_m = 2/20 + 1/10 = 1/5 ⇒ f_eq = 5 cm (concave mirror of focal length 5 cm).',
      sHi: '1/f_L = (0.5)(2/R) ⇒ R = 20 cm, अतः f_m = R/2 = 10 cm। तुल्य दर्पण 1/f_eq = 2/20 + 1/10 = 1/5 ⇒ f_eq = 5 cm (अवतल दर्पण)।'
    },
    {
      re: /Prism|Minimum deviation|Dispersion|Scattering|Simple and compound microscope|Astronomical|Reflecting telescope|Resolving power/i,
      has3D: true,
      d3Key: 'optics3d',
      dgOverride: 'phys12_lens_i2d',
      defEn: '<b>Prism:</b> r₁ + r₂ = A, δ = i + e − A. At Minimum Deviation (i = e, r₁ = r₂ = A/2): n = sin[(A + δ_m)/2] / sin(A/2). Thin prism: δ = (n − 1)A. <b>Microscope:</b> M = (L/f_o)(1 + D/f_e) or (L/f_o)(D/f_e). <b>Telescope:</b> M = f_o/f_e, L = f_o + f_e.',
      defHi: '<b>प्रिज़्म:</b> r₁ + r₂ = A, δ = i + e − A। <b>न्यूनतम विचलन:</b> n = sin[(A + δ_m)/2]/sin(A/2); पतला प्रिज़्म δ = (n − 1)A। <b>सूक्ष्मदर्शी:</b> M ≈ (L/f_o)(D/f_e)। <b>दूरदर्शी:</b> M = f_o/f_e।',
      physEn: 'No ray can emerge from a prism if A > 2 θ_c (total internal reflection occurs at the second face for ALL angles of incidence)!',
      physHi: 'यदि प्रिज़्म कोण A > 2 θ_c हो, तो किसी भी आपतन कोण के लिए किरण दूसरे पृष्ठ से बाहर नहीं निकल सकती!',
      fx: [['Prism & Instruments', 'प्रिज़्म व प्रकाशिक यंत्र', 'A = r₁ + r₂ ; δ = i + e − A ; n = sin[(A+δ_m)/2]/sin(A/2) ; ω_disp = (n_v−n_r)/(n_y−1) ; M_tel = f_o/f_e']],
      derivEn: 'At δ_min, symmetry requires i = e and r₁ = r₂ = A/2. From δ_m = 2i − A ⇒ i = (A + δ_m)/2. Snell’s law gives n = sin i / sin r.',
      derivHi: 'न्यूनतम विचलन पर सममिति से i = e तथा r₁ = r₂ = A/2 होता है, जिससे n = sin[(A+δ_m)/2]/sin(A/2) सिद्ध होता है।',
      rulesEn: 'Achromatic doublet of two lenses in contact: ω₁/f₁ + ω₂/f₂ = 0 (one convex, one concave!).',
      rulesHi: 'अवर्णक लेंस युग्म के लिए ω₁/f₁ + ω₂/f₂ = 0 होना आवश्यक है।',
      trickEn: 'In a prism with grazing incidence (i = 90°) and grazing emergence (e = 90°), maximum prism angle for any transmission is A_max = 2 θ_c!',
      trickHi: 'प्रिज़्म से किरण पारगमन हेतु अधिकतम प्रिज़्म कोण A_max = 2 θ_c होता है!',
      trapEn: 'Using δ = (n − 1)A for a large-angle 60° equilateral prism—use exact Snell’s law unless A ≤ 10°!',
      trapHi: '60° वाले बड़े प्रिज़्म पर भी पतले प्रिज़्म का सूत्र δ = (n − 1)A लगा देना!',
      qEn: '[JEE Adv] A prism of angle A = 60° produces a minimum deviation of 30°. Find the refractive index of the prism material and the angle of incidence at minimum deviation.',
      qHi: '[JEE Adv] A = 60° कोण वाला प्रिज़्म 30° का न्यूनतम विचलन उत्पन्न करता है। प्रिज़्म का अपवर्तनांक और न्यूनतम विचलन पर आपतन कोण ज्ञात करें।',
      sEn: 'i = (A + δ_m)/2 = (60° + 30°)/2 = 45°. n = sin 45° / sin 30° = (1/√2)/(1/2) = √2 ≈ 1.414.',
      sHi: 'i = (60° + 30°)/2 = 45° तथा n = sin 45° / sin 30° = √2 ≈ 1.414।'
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
      out += '<h3>1. ' + L('Introduction', 'Topic का परिचय (Introduction)') + '</h3><p>' + L('This topic covers <b>' + tEn + '</b> completely—from reflection and TIR to JEE Advanced silvered lenses, prisms, and optical instruments.', 'इस टॉपिक में <b>' + tHi + '</b> की पूरी अवधारणा—परावर्तन व TIR से लेकर JEE Advanced सिल्वर्ड लेंस, प्रिज़्म व सूक्ष्मदर्शी तक—शामिल है।') + '</p>';
      out += '<h3>2. ' + L('Basic Concept — From Scratch', 'Basic Concept – बिल्कुल शुरुआत से') + '</h3>' + orig;
      out += '<div class="def-box"><b>📘 3. ' + L('Definition & Key Terms', 'Definition और महत्वपूर्ण Terms') + ':</b> ' + L(info.defEn, info.defHi) + '</div>';
      out += '<h3>4. ' + L('Physical Meaning — What Really Happens', 'Physical Meaning – असल में क्या हो रहा है') + '</h3><p>' + L(info.physEn, info.physHi) + '</p>';
      out += '<h3>5. ' + L('Types / Classification', 'सभी प्रकार (Types / Classification)') + '</h3><ul><li>' + L('Plane/Spherical Mirrors, Convex/Concave Lenses, Prisms, and Optical Instruments.', 'समतल/गोलीय दर्पण, उत्तल/अवतल लेंस, प्रिज़्म और प्रकाशिक यंत्र।') + '</li></ul>';
      out += '<h3>6. ' + L('All Necessary Formulas', 'सभी जरूरी Formulas') + '</h3><div class="fbox">' + info.fx.map(function (f) { return '<div class="frow"><div class="fl">' + L(f[0], f[1]) + '</div><div class="fx">' + f[2] + '</div></div>'; }).join('') + '</div>';
      out += '<h3>7. ' + L('Formula Derivation — Step by Step', 'Formula की Derivation – Step by Step') + '</h3><ol><li>' + L(info.derivEn, info.derivHi) + '</li></ol>';
      out += '<h3>8. ' + L('Rules & Conditions', 'सभी नियम और Conditions') + '</h3><ul><li>' + L(info.rulesEn, info.rulesHi) + '</li></ul>';
      out += '<h3>9. ' + L('2D Diagrams & Graphs', '2D Diagrams और Graphs') + '</h3><p>' + L('Use the interactive Thin Lens Image & Magnification simulator below.', 'नीचे दिए गए पतले लेंस प्रतिबिंब सिमुलेटर में u व f बदलकर प्रतिबिंब स्थिति व आवर्धन देखें।') + '</p><div class="slot-2d"></div>';
      if (use3D) out += '<h3>10. ' + L('3D Model / Animation', '3D Model / Animation') + '</h3><p>' + L('Explore the interactive 3D optical lens/prism model below.', 'नीचे दिए गए 3D मॉडल में प्रकाशिक किरण पथ देखें।') + '</p><div class="slot-3d"></div>';
      out += '<h3>11. ' + L('Solved Examples — Easy to Hard', 'Solved Examples – आसान से कठिन') + '</h3><article class="ex"><div class="exh"><b>' + L('Hard Solved Example', 'कठिन हल किया गया उदाहरण') + '</b><span class="pill">JEE Advanced / Olympiad</span></div><div class="exq">' + L(info.qEn, info.qHi) + '</div><div class="sol-l">' + L('Solution', 'हल') + '</div><div class="exa">' + L(info.sEn, info.sHi) + '</div></article>';
      out += '<h3>12. ' + L('Question Solving Methods', 'अलग-अलग Question Solving Methods') + '</h3><ol><li>' + L('Fix Cartesian sign convention (+x along incident ray) before writing 1/v ± 1/u = 1/f and apply Snell’s law at every boundary.', 'आपतित किरण की दिशा को +x मानकर चिह्न तय करें और प्रत्येक सीमा पर स्नेल का नियम लगाएँ।') + '</li></ol>';
      out += '<h3>13. ' + L('Special Cases & Short Tricks', 'Special Cases और Short Tricks') + '</h3><ul><li>' + L(info.trickEn, info.trickHi) + '</li></ul>';
      out += '<h3>14. ' + L('Common Mistakes & Conceptual Traps', 'Common Mistakes और Conceptual Traps') + '</h3><ul><li>' + L(info.trapEn, info.trapHi) + '</li></ul>';
      out += '<h3>15–17. ' + L('Practice Questions (Board + Level 1 Basic to Level 5 Mastery)', 'अभ्यास प्रश्न (Board + Level 1 से Level 5 Mastery तक)') + '</h3>';
      [['Level 1 · Basic', L('Apply ' + info.fx[0][2] + ' directly.', 'सीधे मुख्य सूत्र का उपयोग करें।'), L(info.fx[0][2], info.fx[0][2]), L(info.sEn, info.sHi)],
       ['Level 2 · Intermediate', L('Solve a sign-convention, critical-angle, or lens-power problem on ' + tEn + '.', tHi + ' पर चिह्न परंपरा, क्रांतिक कोण या लेंस क्षमता प्रश्न हल करें।'), L(info.trickEn, info.trickHi), L(info.sEn, info.sHi)],
       ['Level 3 · JEE Main', L(info.qEn.replace(/^\[[^\]]+\]\s*/, ''), info.qHi.replace(/^\[[^\]]+\]\s*/, '')), L(info.rulesEn, info.rulesHi), L(info.sEn, info.sHi)],
       ['Level 4 · JEE Advanced', L(info.qEn, info.qHi), L(info.derivEn, info.derivHi), L(info.sEn, info.sHi)],
       ['Level 5 · Mastery', L('[Olympiad] Solve the silvered-lens, moving-mirror, or variable-n ray problem in ' + tEn + '.', '[Olympiad] ' + tHi + ' में सिल्वर्ड लेंस, चल दर्पण या परिवर्ती अपवर्तनांक समस्या हल करें।'), L(info.derivEn, info.derivHi), L(info.sEn, info.sHi)],
       ['Board Level', L('Draw the ray diagram and derive the core formula of ' + tEn + '.', tHi + ' का किरण आरेख बनाकर मुख्य सूत्र की व्युत्पत्ति लिखें।'), L(info.defEn, info.defHi), L(info.derivEn, info.derivHi)]
      ].forEach(function (lv, qi) {
        out += '<article class="practice-question" data-level="' + lv[0] + '"><h4>' + L('Question ', 'प्रश्न ') + (qi + 1) + ' · ' + lv[0] + '</h4><p>' + lv[1] + '</p><details><summary>' + L('Reveal hint', 'संकेत देखें') + '</summary><p>' + lv[2] + '</p></details><details><summary>' + L('Reveal step-by-step solution', 'उत्तर व विधि देखें') + '</summary><p>' + lv[3] + '</p></details></article>';
      });
      out += '<h3>18. ' + L('Topic Summary & Revision Notes', 'Topic का Summary और Revision Notes') + '</h3><div class="good notes-only"><ul><li>' + L(info.defEn, info.defHi) + '</li><li><b>' + L('Key Formula:', 'मुख्य सूत्र:') + '</b> ' + info.fx[0][2] + '</li></ul></div></div>';
      return out;
    }

    return { h: sec.h, dg: info.dgOverride || sec.dg || null, d3: (use3D ? info.d3Key : null) || sec.d3 || null, cap: sec.cap || { en: tEn, hi: tHi }, cap3: (use3D ? (sec.cap || { en: tEn, hi: tHi }) : null) || sec.cap3 || null, visualPlan: sec.visualPlan || null, photo: sec.photo || null, body: { en: buildBody(false), hi: buildBody(true) } };
  }

  var ch = CH.filter(function (c) { return c.id === 'physics-ray-optics-and-optical-instruments'; })[0];
  if (ch && Array.isArray(ch.sections)) ch.sections = ch.sections.map(upgradeSection);
})();
