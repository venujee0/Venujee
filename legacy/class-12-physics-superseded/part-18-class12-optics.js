// Class 12 Physics Complete Upgrade (Unit 3): Ray Optics & Wave Optics
// Preserves ALL 49 original topics across Chapters 9 & 10 with 18-point structure + hard JEE Adv/Olympiad examples.
(function () {
  'use strict';
  var CH = window.VENU_CHAPTERS_DATA || [];
  var DG = window.VENU_DG || {};
  DG['phys12_lens_i2d'] = '<div class="i2d" data-i2d="lens_ray_2d"></div>';

  function cleanTitle(str) {
    return String(str || '').replace(/^\d+(?:\.\d+)*\.?\s*/, '').replace(/\s*—\s*अवधारणा$/, '').trim();
  }

  var BANK = [
    {
      re: /Nature and rectilinear|Reflection|Spherical mirrors|mirror formula|Ray diagrams for object/i,
      dgOverride: 'phys12_lens_i2d',
      defEn: '<b>Mirror Formula:</b> 1/v + 1/u = 1/f = 2/R (New Cartesian sign convention: incident light +x). <b>Magnification:</b> m = −v/u = f/(f − u). <b>Plane Mirror Rotation:</b> Rotating mirror by θ rotates reflected ray by 2θ.',
      defHi: '<b>दर्पण सूत्र:</b> 1/v + 1/u = 1/f = 2/R। <b>आवर्धन:</b> m = −v/u = f/(f − u)। <b>समतल दर्पण:</b> दर्पण को θ घुमाने पर परावर्तित किरण 2θ घूमती है।',
      physEn: 'For a real object (u < 0), a convex mirror (f > 0) ALWAYS forms a virtual, erect, diminished image between P and F!',
      physHi: 'वास्तविक वस्तु के लिए उत्तल दर्पण हमेशा आभासी, सीधा व छोटा प्रतिबिंब ध्रुव व फोकस के बीच बनाता है!',
      fx: [['Mirror & Image Speed', 'दर्पण व प्रतिबिंब वेग', '1/v + 1/u = 1/f ; m = −v/u ; v_img,∥ = −m² v_obj,∥ (mirror at rest)']],
      derivEn: 'Similar triangles in concave mirror ray geometry yield 1/v + 1/u = 2/R = 1/f.',
      derivHi: 'अवतल दर्पण में समरूप त्रिभुजों से 1/v + 1/u = 2/R = 1/f सिद्ध होता है।',
      rulesEn: 'Longitudinal magnification for small object length du along axis: dv/du = −v²/u² = −m²!',
      rulesHi: 'अक्ष के अनुदिश छोटी वस्तु के लिए अनुदैर्ध्य आवर्धन −m² होता है!',
      trickEn: 'Two plane mirrors inclined at angle θ form n = 360°/θ − 1 images when 360°/θ is even!',
      trickHi: 'θ कोण पर झुके दो समतल दर्पणों में प्रतिबिंबों की संख्या (360°/θ सम होने पर) 360°/θ − 1 होती है!',
      trapEn: 'Forgetting that focal length of a spherical mirror is COMPLETELY independent of surrounding medium (air vs water)!',
      trapHi: 'दर्पण को पानी में डुबोने पर उसकी फोकस दूरी बदल जाएगी ऐसा मान लेना—दर्पण की फोकस दूरी माध्यम से स्वतंत्र रहती है!',
      qEn: '[JEE Adv] A concave mirror of focal length 15 cm forms a real image twice the size of an object. If the object moves toward the mirror at 2 cm/s, find the instantaneous velocity of the image.',
      qHi: '[JEE Adv] 15 cm फोकस दूरी का अवतल दर्पण वस्तु का दोगुना वास्तविक प्रतिबिंब बनाता है। यदि वस्तु 2 cm/s से दर्पण की ओर चले, तो प्रतिबिंब का तात्क्षणिक वेग ज्ञात करें।',
      sEn: 'Real image twice size ⇒ m = −2 ⇒ v_img = −m² v_obj = −(−2)² (+2) = −8 cm/s (8 cm/s away from the mirror!).',
      sHi: 'वास्तविक दोगुना प्रतिबिंब ⇒ m = −2 ⇒ v_img = −m² v_obj = −4(2) = −8 cm/s (दर्पण से दूर)!'
    },
    {
      re: /Refraction|Snell|parallel-sided slab|Total internal reflection|Optical fibre|spherical surfaces|Thin lenses|Lens formula|Lens maker|Power of a lens|Equivalent focal|Prism|Minimum deviation|Dispersion|Scattering|microscope|telescope|Resolving power|Parallax|Graphs: u-v|Multi-lens/i,
      has3D: true,
      d3Key: 'prism3d',
      dgOverride: 'phys12_lens_i2d',
      defEn: '<b>Snell’s Law:</b> n₁ sin i = n₂ sin r; TIR: sin θ_c = n_r/n_d. <b>Spherical Refraction:</b> n₂/v − n₁/u = (n₂ − n₁)/R. <b>Lens Maker:</b> 1/f = (n_rel − 1)(1/R₁ − 1/R₂). <b>Prism:</b> δ = i + e − A; n = sin[(A + δ_m)/2]/sin(A/2). <b>Instruments:</b> M_compound ≈ (L/f_o)(1 + D/f_e), M_tel = f_o/f_e.',
      defHi: '<b>स्नेल नियम:</b> n₁ sin i = n₂ sin r; पूर्ण आंतरिक परावर्तन sin θ_c = n_r/n_d। <b>लेंस मेकर:</b> 1/f = (n_rel − 1)(1/R₁ − 1/R₂)। <b>प्रिज़्म:</b> n = sin[(A+δ_m)/2]/sin(A/2)।',
      physEn: 'When a glass lens (n_g = 1.5) is immersed in water (n_w = 4/3), its focal length INCREASES 4×! If immersed in CS₂ (n = 1.6 > n_g), a convex lens behaves as a DIVERGING (concave) lens!',
      physHi: 'काँच के लेंस (n=1.5) को पानी (n=4/3) में डुबोने पर फोकस दूरी 4 गुना बढ़ जाती है, और अधिक अपवर्तनांक वाले द्रव में उत्तल लेंस अवतल बन जाता है!',
      fx: [['Refraction, Lens & Prism', 'अपवर्तन, लेंस व प्रिज़्म', '1/v − 1/u = 1/f ; 1/f = (n−1)(1/R₁−1/R₂) ; P_eq = P₁ + P₂ − d P₁ P₂ ; δ_thin = (n−1)A']],
      derivEn: 'Apply spherical refraction formula twice at surfaces R₁ and R₂ of thin lens and add: 1/v − 1/u = (n_2/n_1 − 1)(1/R₁ − 1/R₂).',
      derivHi: 'पतले लेंस के दोनों गोलीय पृष्ठों पर अपवर्तन सूत्र जोड़ने पर लेंस मेकर सूत्र प्राप्त होता है।',
      rulesEn: 'Silvering one face of a lens turns it into an equivalent mirror of power P_eq = 2 P_lens + P_mirror (1/f_eq = 2/f_L − 1/f_m)!',
      rulesHi: 'लेंस के एक पृष्ठ पर कलई करने पर वह P_eq = 2P_L + P_m शक्ति के समतुल्य दर्पण की तरह कार्य करता है!',
      trickEn: 'In displacement method (distance D between object and screen, lens shift d): f = (D² − d²) / (4D) and object size O = √(I₁ I₂)!',
      trickHi: 'विस्थापन विधि में f = (D² − d²)/(4D) और वस्तु आकार O = √(I₁ I₂) होता है!',
      trapEn: 'Forgetting to flip sign of R₂ in biconvex lens (R₁ > 0, R₂ < 0)!',
      trapHi: 'द्वि-उत्तल लेंस में R₂ का मान ऋणात्मक रखना भूल जाना!',
      qEn: '[JEE Adv] A thin equiconvex lens (n = 1.5, R = 20 cm) has one of its curved faces silvered. Find the focal length of the equivalent mirror, and where an object should be placed so the final image coincides with the object.',
      qHi: '[JEE Adv] n = 1.5 व R = 20 cm वाले समोत्तल लेंस की एक सतह पर चाँदी की कलई की गई है। समतुल्य दर्पण की फोकस दूरी ज्ञात करें और बताएँ कि वस्तु कहाँ रखें कि प्रतिबिंब उसी पर बने?',
      sEn: '1/f_L = (1.5 − 1)(1/20 − 1/(−20)) = 0.5(2/20) = 1/20 ⇒ f_L = +20 cm. Silvered face acts as concave mirror of f_m = −R/2 = −10 cm. Equivalent mirror: 1/f_eq = 1/f_m − 2/f_L = −1/10 − 2/20 = −2/10 ⇒ f_eq = −5 cm (concave mirror of f = 5 cm!). Image coincides with object at center of curvature: u = −2|f_eq| = −10 cm.',
      sHi: 'f_L = +20 cm, कलई सतह f_m = −10 cm। समतुल्य दर्पण 1/f_eq = −1/10 − 2/20 = −1/5 ⇒ f_eq = −5 cm (अवतल)। वस्तु वक्रता केंद्र u = −10 cm पर रखने पर प्रतिबिंब वहीं बनेगा!'
    },
    {
      re: /Wavefront|Huygens|Reflection of plane|Refraction of plane|Coherent|sustained interference|Superposition of waves|Young's double-slit|Fringe width|Bright and dark|changing wavelength|Thin transparent sheet|Diffraction|Single-slit|Polarisation|Polaroids|Brewster|Malus/i,
      has3D: true,
      d3Key: 'ydse3d',
      dgOverride: 'phys12_lens_i2d',
      defEn: '<b>YDSE Interference:</b> Path diff Δx = d sin θ ≈ yd/D. Maxima: Δx = nλ; Minima: (n + ½)λ; Fringe width β = λD/d. <b>Thin Sheet (μ, t):</b> Fringe shift Δy = (μ − 1)t D/d. <b>Single-Slit Diffraction:</b> Minima a sin θ = nλ; Central max width = 2λD/a. <b>Malus & Brewster:</b> I = I₀ cos²θ; tan i_p = n.',
      defHi: '<b>YDSE व्यतिकरण:</b> पथांतर Δx = yd/D, फ्रिंज चौड़ाई β = λD/d। <b>पतली पट्टी:</b> विस्थापन Δy = (μ−1)t D/d। <b>विवर्तन निम्निष्ठ:</b> a sin θ = nλ। <b>मैलस व ब्रूस्टर नियम:</b> I = I₀ cos²θ; tan i_p = n।',
      physEn: 'When YDSE is immersed in water (refractive index n), wavelength shrinks to λ/n, so fringe width β shrinks to β/n! At Brewster’s angle, reflected and refracted rays are PERPENDICULAR (i_p + r = 90°)!',
      physHi: 'YDSE को पानी (n) में डुबोने पर λ\' = λ/n होने से फ्रिंज चौड़ाई β/n घट जाती है! ब्रूस्टर कोण पर परावर्तित व अपवर्तित किरणें 90° पर होती हैं!',
      fx: [['Wave Optics Master Sheet', 'तरंग प्रकाशिकी सूत्र', 'β = λD/d ; Δy_slab = (μ−1)tD/d ; I = 4I₀ cos²(φ/2) ; a sin θ = nλ (diff min) ; I = I₀ cos²θ ; tan i_p = n']],
      derivEn: 'Path difference between slits at angle θ: Δx = d sin θ ≈ d(y/D). Setting Δx = nλ gives y_n = nλD/d ⇒ β = y_{n+1} − y_n = λD/d.',
      derivHi: 'पथांतर Δx = d(y/D) = nλ रखने पर y_n = nλD/d ⇒ फ्रिंज चौड़ाई β = λD/d प्राप्त होती है।',
      rulesEn: 'In unpolarised light passing through the FIRST polaroid, intensity ALWAYS halves to I₀/2; subsequent polaroids obey I = I_1 cos²θ!',
      rulesHi: 'अध्रुवित प्रकाश पहले पोलरॉइड से गुजरने पर हमेशा आधा (I₀/2) हो जाता है, आगे के पोलरॉइड पर मैलस नियम I cos²θ लागू होता है!',
      trickEn: 'Number of fringes shifted by thin slab of thickness t and refractive index μ: N = (μ − 1)t / λ!',
      trickHi: 'पट्टी रखने पर खिसकी हुई फ्रिंजों की संख्या सीधे N = (μ − 1)t / λ होती है!',
      trapEn: 'Using a sin θ = nλ for MAXIMA in diffraction—in single-slit diffraction, a sin θ = nλ gives MINIMA (opposite of YDSE)!',
      trapHi: 'विवर्तन में a sin θ = nλ को उच्छिष्ट मान लेना—एकल झिरी विवर्तन में यह निम्निष्ठ (अँधेरा) की शर्त है!',
      qEn: '[JEE Adv] In YDSE (d = 1 mm, D = 1 m, λ = 500 nm), a transparent glass slab (μ = 1.5, thickness t = 4 μm) is placed in front of the upper slit. Find the shift of the central bright fringe and the intensity at the center O of the screen if each slit alone gives I₀.',
      qHi: '[JEE Adv] YDSE (d = 1 mm, D = 1 m, λ = 500 nm) में ऊपरी झिरी के सामने μ = 1.5 व t = 4 μm की पट्टी रखी जाती है। केंद्रीय दीप्त फ्रिंज का विस्थापन और पर्दे के केंद्र O पर तीव्रता ज्ञात करें।',
      sEn: 'Fringe shift Δy = (μ − 1)t D / d = (0.5 × 4×10⁻⁶ × 1)/(10⁻³) = 2 mm upward. Optical path diff at center O = (μ − 1)t = 2 μm = 4 × (500 nm) = 4λ (integer multiple of λ!) ⇒ Phase diff φ = 8π ⇒ Constructive interference: I_center = 4 I₀!',
      sHi: 'विस्थापन Δy = (0.5×4×10⁻⁶×1)/10⁻³ = 2 mm। केंद्र O पर पथांतर = 2 μm = 4λ (पूर्णांक गुणज) ⇒ संपोषी व्यतिकरण, तीव्रता = 4 I₀!'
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
      out += '<h3>1. ' + L('Introduction', 'Topic का परिचय (Introduction)') + '</h3><p>' + L('This Class 12 Optics topic covers <b>' + tEn + '</b> completely—from ray/wavefront geometry to JEE Advanced multi-lens & YDSE slab shifts.', 'कक्षा 12 प्रकाशिकी के इस टॉपिक में <b>' + tHi + '</b> की पूरी अवधारणा—किरण व तरंगाग्र ज्यामिति से लेकर JEE Advanced बहु-लेंस व YDSE पट्टी विस्थापन तक—शामिल है।') + '</p>';
      out += '<h3>2. ' + L('Basic Concept — From Scratch', 'Basic Concept – बिल्कुल शुरुआत से') + '</h3>' + orig;
      out += '<div class="def-box"><b>📘 3. ' + L('Definition & Key Terms', 'Definition और महत्वपूर्ण Terms') + ':</b> ' + L(info.defEn, info.defHi) + '</div>';
      out += '<h3>4. ' + L('Physical Meaning — What Really Happens', 'Physical Meaning – असल में क्या हो रहा है') + '</h3><p>' + L(info.physEn, info.physHi) + '</p>';
      out += '<h3>5. ' + L('Types / Classification', 'सभी प्रकार (Types / Classification)') + '</h3><ul><li>' + L('Real vs Virtual images, Converging vs Diverging elements, and Interference/Diffraction/Polarisation in ' + title + '.', title + ' में वास्तविक बनाम आभासी प्रतिबिंब तथा व्यतिकरण/विवर्तन/ध्रुवण के प्रकार।') + '</li></ul>';
      out += '<h3>6. ' + L('All Necessary Formulas', 'सभी जरूरी Formulas') + '</h3><div class="fbox">' + info.fx.map(function (f) { return '<div class="frow"><div class="fl">' + L(f[0], f[1]) + '</div><div class="fx">' + f[2] + '</div></div>'; }).join('') + '</div>';
      out += '<h3>7. ' + L('Formula Derivation — Step by Step', 'Formula की Derivation – Step by Step') + '</h3><ol><li>' + L(info.derivEn, info.derivHi) + '</li></ol>';
      out += '<h3>8. ' + L('Rules & Conditions', 'सभी नियम और Conditions') + '</h3><ul><li>' + L(info.rulesEn, info.rulesHi) + '</li></ul>';
      out += '<h3>9. ' + L('2D Diagrams & Graphs', '2D Diagrams और Graphs') + '</h3><p>' + L('Use the interactive Thin Lens & Ray Optics simulator below to vary focal length f and object distance u.', 'नीचे दिए गए लेंस–किरण सिमुलेटर में f व u बदलकर प्रतिबिंब की स्थिति व आवर्धन देखें।') + '</p><div class="slot-2d"></div>';
      if (use3D) out += '<h3>10. ' + L('3D Model / Animation', '3D Model / Animation') + '</h3><p>' + L('Explore the interactive 3D optical prism / wave interference model below.', 'नीचे दिए गए 3D मॉडल में त्रिविमीय प्रकाशिक पथ देखें।') + '</p><div class="slot-3d"></div>';
      out += '<h3>11. ' + L('Solved Examples — Easy to Hard', 'Solved Examples – आसान से कठिन') + '</h3><article class="ex"><div class="exh"><b>' + L('Hard Solved Example', 'कठिन हल किया गया उदाहरण') + '</b><span class="pill">JEE Advanced / Olympiad</span></div><div class="exq">' + L(info.qEn, info.qHi) + '</div><div class="sol-l">' + L('Solution', 'हल') + '</div><div class="exa">' + L(info.sEn, info.sHi) + '</div></article>';
      out += '<h3>12. ' + L('Question Solving Methods', 'अलग-अलग Question Solving Methods') + '</h3><ol><li>' + L('Follow Cartesian sign convention strictly for mirrors/lenses, and optical path difference n·Δx for wave optics.', 'दर्पण/लेंस में कार्तीय चिह्न परंपरा तथा तरंग प्रकाशिकी में प्रकाशिक पथांतर n·Δx का उपयोग करें।') + '</li></ol>';
      out += '<h3>13. ' + L('Special Cases & Short Tricks', 'Special Cases और Short Tricks') + '</h3><ul><li>' + L(info.trickEn, info.trickHi) + '</li></ul>';
      out += '<h3>14. ' + L('Common Mistakes & Conceptual Traps', 'Common Mistakes और Conceptual Traps') + '</h3><ul><li>' + L(info.trapEn, info.trapHi) + '</li></ul>';
      out += '<h3>15–17. ' + L('Practice Questions (Board + Level 1 Basic to Level 5 Mastery)', 'अभ्यास प्रश्न (Board + Level 1 से Level 5 Mastery तक)') + '</h3>';
      [['Level 1 · Basic', L('Apply ' + info.fx[0][2] + ' directly.', 'सीधे मुख्य सूत्र का उपयोग करें।'), L(info.fx[0][2], info.fx[0][2]), L(info.sEn, info.sHi)],
       ['Level 2 · Intermediate', L('Solve a prism deviation, lens-in-water, or Malus-law problem on ' + tEn + '.', tHi + ' पर प्रिज़्म विचलन, जल में लेंस या मैलस नियम प्रश्न हल करें।'), L(info.trickEn, info.trickHi), L(info.sEn, info.sHi)],
       ['Level 3 · JEE Main', L(info.qEn.replace(/^\[[^\]]+\]\s*/, ''), info.qHi.replace(/^\[[^\]]+\]\s*/, '')), L(info.rulesEn, info.rulesHi), L(info.sEn, info.sHi)],
       ['Level 4 · JEE Advanced', L(info.qEn, info.qHi), L(info.derivEn, info.derivHi), L(info.sEn, info.sHi)],
       ['Level 5 · Mastery', L('[Olympiad] Analyze the silvered-lens / YDSE-slab shift / image-velocity problem in ' + tEn + '.', '[Olympiad] ' + tHi + ' में कलई लेंस, YDSE पट्टी विस्थापन या प्रतिबिंब वेग समस्या हल करें।'), L(info.derivEn, info.derivHi), L(info.sEn, info.sHi)],
       ['Board Level', L('Draw the labelled ray/wavefront diagram and derive the core formula of ' + tEn + '.', tHi + ' का स्वच्छ आरेख बनाकर मुख्य सूत्र की व्युत्पत्ति लिखें।'), L(info.defEn, info.defHi), L(info.derivEn, info.derivHi)]
      ].forEach(function (lv, qi) {
        out += '<article class="practice-question" data-level="' + lv[0] + '"><h4>' + L('Question ', 'प्रश्न ') + (qi + 1) + ' · ' + lv[0] + '</h4><p>' + lv[1] + '</p><details><summary>' + L('Reveal hint', 'संकेत देखें') + '</summary><p>' + lv[2] + '</p></details><details><summary>' + L('Reveal step-by-step solution', 'उत्तर व विधि देखें') + '</summary><p>' + lv[3] + '</p></details></article>';
      });
      out += '<h3>18. ' + L('Topic Summary & Revision Notes', 'Topic का Summary और Revision Notes') + '</h3><div class="good notes-only"><ul><li>' + L(info.defEn, info.defHi) + '</li><li><b>' + L('Key Formula:', 'मुख्य सूत्र:') + '</b> ' + info.fx[0][2] + '</li></ul></div></div>';
      return out;
    }

    return { h: sec.h, dg: info.dgOverride || sec.dg || null, d3: use3D ? info.d3Key : null, cap: sec.cap || { en: tEn, hi: tHi }, cap3: use3D ? (sec.cap || { en: tEn, hi: tHi }) : null, body: { en: buildBody(false), hi: buildBody(true) } };
  }

  ['physics-ray-optics-and-optical-instruments', 'physics-wave-optics'].forEach(function (cid) {
    var ch = CH.filter(function (c) { return c.id === cid; })[0];
    if (ch && Array.isArray(ch.sections)) ch.sections = ch.sections.map(upgradeSection);
  });
})();
