// Part 25 Complete Upgrade: Class 12 Physics — Wave Optics
(function () {
  'use strict';
  var CH = window.VENU_CHAPTERS_DATA || [];
  var DG = window.VENU_DG || {};
  DG['phys12_ydse_i2d'] = window.VENU_I2D_SVG('ydse_2d');

  function cleanTitle(str) {
    return String(str || '').replace(/^\d+(?:\.\d+)*\.?\s*/, '').replace(/\s*—\s*अवधारणा$/, '').trim();
  }

  var BANK = [
    {
      re: /Wavefront|Huygens|Reflection of plane|Refraction of plane|Coherent and incoherent|Superposition|Young's double-slit|Fringe width|Bright and dark|Effect of changing|Thin transparent sheet|Interference\/diffraction/i,
      has3D: true,
      d3Key: 'ydse3d',
      dgOverride: 'phys12_ydse_i2d',
      defEn: '<b>Huygens’ Principle:</b> Every point on a wavefront acts as a source of secondary wavelets. <b>YDSE Interference:</b> Path difference Δx = d sin θ ≈ y d / D, Fringe width β = λ D / d, Intensity I = I₁ + I₂ + 2√(I₁I₂) cos φ (equal slits: I = 4I₀ cos²(φ/2)). <b>Slab Shift:</b> Δy = (n − 1) t D / d.',
      defHi: '<b>हाइगेन्स सिद्धांत:</b> तरंगाग्र का प्रत्येक बिंदु द्वितीयक तरंगिकाओं का स्रोत होता है। <b>YDSE व्यतिकरण:</b> पथांतर Δx = yd/D, फ्रिंज चौड़ाई β = λD/d, तीव्रता I = 4I₀ cos²(φ/2)। <b>स्लैब विस्थापन:</b> Δy = (n − 1)t D / d।',
      physEn: 'Inserting a transparent slab of thickness t and refractive index n in front of one slit shifts the ENTIRE fringe pattern toward that slit by (n − 1)t/λ fringes without changing fringe width β!',
      physHi: 'एक स्लिट के सामने (n, t) की पारदर्शी पट्टी रखने पर फ्रिंज चौड़ाई β वही रहती है, बस पूरा पैटर्न उस स्लिट की ओर (n − 1)t D/d खिसक जाता है!',
      fx: [['YDSE & Slab Shift', 'YDSE व पट्टी विस्थापन', 'β = λD/d ; Δφ = (2π/λ)Δx ; I = 4I₀ cos²(φ/2) ; Δy = (n − 1)t D/d ; β_medium = β_air / n']],
      derivEn: 'Path difference from slits S₁, S₂ separated by d to screen at D ≫ d: Δx = √[D² + (y + d/2)²] − √[D² + (y − d/2)²] ≈ yd/D. Bright fringe: yd/D = nλ ⇒ y_n = n λD/d ⇒ β = λD/d.',
      derivHi: 'D ≫ d के लिए पथांतर Δx = yd/D होता है; दीप्त फ्रिंज yd/D = nλ से फ्रिंज चौड़ाई β = λD/d सिद्ध होती है।',
      rulesEn: 'Incoherent sources do NOT produce sustained interference; their intensities simply ADD everywhere: I_net = I₁ + I₂!',
      rulesHi: 'अकला-संबद्ध (incoherent) स्रोतों में व्यतिकरण नहीं होता—तीव्रताएँ सीधे I₁ + I₂ जुड़ती हैं!',
      trickEn: 'In white-light YDSE, central fringe is WHITE; at a point y, missing wavelengths satisfy yd/D = (2k − 1)λ/2!',
      trickHi: 'श्वेत प्रकाश YDSE में केंद्रीय फ्रिंज सफेद होती है, और y दूरी पर वे तरंगदैर्घ्य गायब रहती हैं जो (2k−1)λ/2 शर्त पूरी करें!',
      trapEn: 'Using yd/D when d is NOT much smaller than D or θ is large—always use exact d sin θ = nλ when θ is large!',
      trapHi: 'बड़े कोण θ पर भी सन्निकट सूत्र yd/D लगा देना—सटीक सूत्र d sin θ = nλ है!',
      qEn: '[JEE Adv] In a YDSE (d = 1 mm, D = 1 m, λ = 500 nm), a thin glass plate (n = 1.5, thickness t = 4 μm) is placed in front of the upper slit. Find (i) shift of central maximum, and (ii) intensity at the geometric center O in terms of I₀ (single-slit intensity).',
      qHi: '[JEE Adv] YDSE (d = 1 mm, D = 1 m, λ = 500 nm) में ऊपरी स्लिट के सामने n = 1.5 व t = 4 μm की काँच की पट्टी रखी है। (i) केंद्रीय उच्चिष्ठ का विस्थापन और (ii) ज्यामितीय केंद्र O पर तीव्रता ज्ञात करें।',
      sEn: '(i) Δy = (n − 1)t D / d = (0.5 × 4×10⁻⁶ × 1)/(10⁻³) = 2 mm upward. (ii) Optical path difference at O = (n − 1)t = 2 μm = 4 × (500 nm) = 4λ (integer multiple of λ!) ⇒ Phase difference φ = 8π ⇒ I_center = 4I₀ cos²(4π) = 4 I₀.',
      sHi: '(i) Δy = (0.5 × 4×10⁻⁶ × 1)/10⁻³ = 2 mm ऊपर। (ii) केंद्र O पर पथांतर = (n−1)t = 2 μm = 4λ ⇒ संपोषी व्यतिकरण, अतः I = 4 I₀।'
    },
    {
      re: /Diffraction|Single-slit|Resolving power/i,
      dgOverride: 'phys12_ydse_i2d',
      defEn: '<b>Single-Slit Diffraction (slit width a):</b> Minima at a sin θ = nλ (n = 1, 2, 3...); Secondary Maxima at a sin θ ≈ (n + ½)λ. <b>Central Maximum Width:</b> Linear 2λD/a, Angular 2λ/a. <b>Rayleigh Resolving Power:</b> Microscope = 2n sin θ / (1.22λ); Telescope = D / (1.22λ).',
      defHi: '<b>एकल स्लिट विवर्तन (चौड़ाई a):</b> निम्निष्ठ a sin θ = nλ। <b>केंद्रीय उच्चिष्ठ की चौड़ाई:</b> 2λD/a (कोणीय 2λ/a)। <b>विभेदन क्षमता:</b> सूक्ष्मदर्शी 2n sin θ/(1.22λ); दूरदर्शी D/(1.22λ)।',
      physEn: 'Notice the INVERSE rule: in YDSE interference, bright fringes are at d sin θ = nλ; in single-slit diffraction, MINIMA (dark) are at a sin θ = nλ!',
      physHi: 'YDSE में d sin θ = nλ दीप्त फ्रिंज देता है, जबकि एकल स्लिट विवर्तन में a sin θ = nλ निम्निष्ठ (अँधेरा) देता है!',
      fx: [['Diffraction & Resolving Power', 'विवर्तन व विभेदन क्षमता', 'Minima: a sin θ = nλ ; Central Width = 2λD/a ; RP_tel = D/(1.22λ) ; RP_mic = 2n sin θ/(1.22λ)']],
      derivEn: 'Divide slit a into two halves (a/2): path difference between top and middle is (a/2) sin θ = λ/2 ⇒ a sin θ = λ gives destructive cancellation for every pair ⇒ 1st minimum!',
      derivHi: 'स्लिट को दो आधे भागों (a/2) में बाँटने पर (a/2)sin θ = λ/2 ⇒ a sin θ = λ पर प्रत्येक जोड़ी नष्ट होकर प्रथम निम्निष्ठ बनाती है।',
      rulesEn: 'Central maximum of single-slit diffraction is TWICE as wide as every secondary maximum (2λD/a vs λD/a)!',
      rulesHi: 'एकल स्लिट विवर्तन में केंद्रीय उच्चिष्ठ अन्य गौण उच्चिष्ठों से दोगुना चौड़ा (2λD/a) होता है!',
      trickEn: 'Fresnel distance Z_F = a² / λ marks the boundary between ray optics (z ≪ Z_F) and diffraction spreading (z ≫ Z_F)!',
      trickHi: 'फ्रेनेल दूरी Z_F = a²/λ के बाद ही विवर्तन फैलाव किरण प्रकाशिकी पर हावी होता है!',
      trapEn: 'Thinking a sin θ = λ is the first bright fringe in diffraction—it is the FIRST MINIMUM!',
      trapHi: 'विवर्तन में a sin θ = λ को प्रथम उच्चिष्ठ मान लेना—यह प्रथम निम्निष्ठ की शर्त है!',
      qEn: '[JEE Adv] In a single-slit diffraction experiment (slit width a = 0.2 mm, D = 2 m, λ = 600 nm), find the linear distance between the first minimum on one side and the second minimum on the opposite side.',
      qHi: '[JEE Adv] एकल स्लिट विवर्तन (a = 0.2 mm, D = 2 m, λ = 600 nm) में एक ओर के प्रथम निम्निष्ठ और विपरीत ओर के द्वितीय निम्निष्ठ के बीच की दूरी ज्ञात करें।',
      sEn: 'y₁ = λD/a = (600×10⁻⁹ × 2)/(0.2×10⁻³) = 6 mm. Opposite side y₂ = 2λD/a = 12 mm. Total separation = y₁ + y₂ = 6 + 12 = 18 mm.',
      sHi: 'y₁ = λD/a = 6 mm तथा विपरीत ओर y₂ = 2λD/a = 12 mm ⇒ कुल दूरी = 6 + 12 = 18 mm।'
    },
    {
      re: /Polarisation|Polaroids|Brewster|Uses of polarised|Malus/i,
      dgOverride: 'phys12_ydse_i2d',
      defEn: '<b>Polarisation:</b> Restricting electric field vibrations of transverse light to a single plane (proves light is TRANSVERSE!). <b>Malus’s Law:</b> I = I_max cos²θ. <b>Brewster’s Law:</b> At polarising angle θ_p, reflected ray is completely polarised and ⊥ refracted ray: tan θ_p = n.',
      defHi: '<b>ध्रुवण:</b> अनुप्रस्थ प्रकाश के विद्युत क्षेत्र कंपनों को एक ही तल में सीमित करना। <b>मैलस नियम:</b> I = I_max cos²θ। <b>ब्रूस्टर नियम:</b> tan θ_p = n (परावर्तित व अपवर्तित किरणें 90° पर)।',
      physEn: 'When unpolarised light of intensity I₀ passes through the FIRST polaroid, intensity ALWAYS halves to I₀/2; Malus’s Law cos²θ applies from the SECOND polaroid onward!',
      physHi: 'प्रथम पोलेरॉइड से अध्रुवित प्रकाश गुजरने पर तीव्रता हमेशा आधी (I₀/2) हो जाती है; मैलस नियम cos²θ दूसरे पोलेरॉइड से लागू होता है!',
      fx: [['Malus & Brewster Laws', 'मैलस व ब्रूस्टर नियम', 'I_first = I₀/2 ; I_next = I_prev cos²θ ; tan θ_p = n₂/n₁ ; θ_p + r = 90°']],
      derivEn: 'At Brewster angle θ_p, reflected ⊥ refracted ⇒ θ_p + r = 90° ⇒ sin r = cos θ_p. Snell’s law: n = sin θ_p / sin r = sin θ_p / cos θ_p = tan θ_p.',
      derivHi: 'ब्रूस्टर कोण पर θ_p + r = 90° से sin r = cos θ_p ⇒ n = sin θ_p / cos θ_p = tan θ_p सिद्ध होता है।',
      rulesEn: 'Inserting a third polaroid at 45° BETWEEN two crossed (90°) polaroids allows light through: I = (I₀/2) cos²45° cos²45° = I₀ / 8!',
      rulesHi: 'दो लंबवत (90°) पोलेरॉइड के बीच 45° पर तीसरा पोलेरॉइड रखने पर I₀/8 प्रकाश पार निकल जाता है!',
      trickEn: 'At Brewster angle θ_p, ONLY the reflected light is 100% plane polarised; the refracted light is only PARTIALLY polarised!',
      trickHi: 'ब्रूस्टर कोण पर केवल परावर्तित प्रकाश 100% ध्रुवित होता है; अपवर्तित प्रकाश आंशिक ध्रुवित रहता है!',
      trapEn: 'Applying I₀ cos²θ directly to unpolarised light passing through a single polaroid instead of I₀/2!',
      trapHi: 'अध्रुवित प्रकाश के पहले पोलेरॉइड से गुजरने पर I₀/2 की जगह I₀ cos²θ लगा देना!',
      qEn: '[JEE Adv] Unpolarised light of intensity I₀ passes through 3 polaroids P₁, P₂, P₃ where P₁ and P₃ are crossed (90°) and P₂ makes angle θ with P₁. Find θ for maximum transmitted intensity, and that maximum intensity.',
      qHi: '[JEE Adv] I₀ तीव्रता का अध्रुवित प्रकाश 3 पोलेरॉइड P₁, P₂, P₃ से गुजरता है जहाँ P₁ व P₃ लंबवत हैं और P₂, P₁ से θ कोण पर है। अधिकतम पारगमित तीव्रता के लिए θ व I_max ज्ञात करें।',
      sEn: 'After P₁: I₁ = I₀/2. After P₂: I₂ = (I₀/2)cos²θ. After P₃ (angle 90°−θ with P₂): I₃ = (I₀/2)cos²θ sin²θ = (I₀/8) sin²(2θ). Maximum when sin(2θ) = 1 ⇒ θ = 45°, giving I_max = I₀ / 8.',
      sHi: 'I₃ = (I₀/2)cos²θ sin²θ = (I₀/8)sin²(2θ)। अधिकतम तीव्रता θ = 45° पर I_max = I₀/8 होगी।'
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
      out += '<h3>1. ' + L('Introduction', 'Topic का परिचय (Introduction)') + '</h3><p>' + L('This topic covers <b>' + tEn + '</b> completely—from Huygens’ wavelets to JEE Advanced YDSE slab shifts, diffraction, and Malus/Brewster polarisation.', 'इस टॉपिक में <b>' + tHi + '</b> की पूरी अवधारणा—हाइगेन्स सिद्धांत से लेकर JEE Advanced YDSE स्लैब विस्थापन, विवर्तन व ध्रुवण तक—शामिल है।') + '</p>';
      out += '<h3>2. ' + L('Basic Concept — From Scratch', 'Basic Concept – बिल्कुल शुरुआत से') + '</h3>' + orig;
      out += '<div class="def-box"><b>📘 3. ' + L('Definition & Key Terms', 'Definition और महत्वपूर्ण Terms') + ':</b> ' + L(info.defEn, info.defHi) + '</div>';
      out += '<h3>4. ' + L('Physical Meaning — What Really Happens', 'Physical Meaning – असल में क्या हो रहा है') + '</h3><p>' + L(info.physEn, info.physHi) + '</p>';
      out += '<h3>5. ' + L('Types / Classification', 'सभी प्रकार (Types / Classification)') + '</h3><ul><li>' + L('Constructive vs Destructive Interference, Fresnel vs Fraunhofer Diffraction, and Plane/Circular Polarisation.', 'संपोषी बनाम विनाशी व्यतिकरण, विवर्तन तथा ध्रुवण के प्रकार।') + '</li></ul>';
      out += '<h3>6. ' + L('All Necessary Formulas', 'सभी जरूरी Formulas') + '</h3><div class="fbox">' + info.fx.map(function (f) { return '<div class="frow"><div class="fl">' + L(f[0], f[1]) + '</div><div class="fx">' + f[2] + '</div></div>'; }).join('') + '</div>';
      out += '<h3>7. ' + L('Formula Derivation — Step by Step', 'Formula की Derivation – Step by Step') + '</h3><ol><li>' + L(info.derivEn, info.derivHi) + '</li></ol>';
      out += '<h3>8. ' + L('Rules & Conditions', 'सभी नियम और Conditions') + '</h3><ul><li>' + L(info.rulesEn, info.rulesHi) + '</li></ul>';
      out += '<h3>9. ' + L('2D Diagrams & Graphs', '2D Diagrams और Graphs') + '</h3><p>' + L('Use the interactive YDSE Interference Fringe simulator below.', 'नीचे दिए गए YDSE व्यतिकरण फ्रिंज सिमुलेटर में λ व d बदलकर तीव्रता वक्र देखें।') + '</p><div class="slot-2d"></div>';
      if (use3D) out += '<h3>10. ' + L('3D Model / Animation', '3D Model / Animation') + '</h3><p>' + L('Explore the interactive 3D wave optics interference model below.', 'नीचे दिए गए 3D मॉडल में तरंग व्यतिकरण देखें।') + '</p><div class="slot-3d"></div>';
      out += '<h3>11. ' + L('Solved Examples — Easy to Hard', 'Solved Examples – आसान से कठिन') + '</h3><article class="ex"><div class="exh"><b>' + L('Hard Solved Example', 'कठिन हल किया गया उदाहरण') + '</b><span class="pill">JEE Advanced / Olympiad</span></div><div class="exq">' + L(info.qEn, info.qHi) + '</div><div class="sol-l">' + L('Solution', 'हल') + '</div><div class="exa">' + L(info.sEn, info.sHi) + '</div></article>';
      out += '<h3>12. ' + L('Question Solving Methods', 'अलग-अलग Question Solving Methods') + '</h3><ol><li>' + L('Compute optical path difference Δx_opt = Σ(n_i Δl_i), convert to phase φ = (2π/λ)Δx_opt, and evaluate I = 4I₀ cos²(φ/2).', 'प्रकाशीय पथांतर Δx_opt निकालें, कलांतर φ = (2π/λ)Δx_opt में बदलें और तीव्रता ज्ञात करें।') + '</li></ol>';
      out += '<h3>13. ' + L('Special Cases & Short Tricks', 'Special Cases और Short Tricks') + '</h3><ul><li>' + L(info.trickEn, info.trickHi) + '</li></ul>';
      out += '<h3>14. ' + L('Common Mistakes & Conceptual Traps', 'Common Mistakes और Conceptual Traps') + '</h3><ul><li>' + L(info.trapEn, info.trapHi) + '</li></ul>';
      out += '<h3>15–17. ' + L('Practice Questions (Board + Level 1 Basic to Level 5 Mastery)', 'अभ्यास प्रश्न (Board + Level 1 से Level 5 Mastery तक)') + '</h3>';
      [['Level 1 · Basic', L('Apply ' + info.fx[0][2] + ' directly.', 'सीधे मुख्य सूत्र का उपयोग करें।'), L(info.fx[0][2], info.fx[0][2]), L(info.sEn, info.sHi)],
       ['Level 2 · Intermediate', L('Solve a fringe-width, diffraction-width, or Malus problem on ' + tEn + '.', tHi + ' पर फ्रिंज चौड़ाई, विवर्तन या मैलस नियम प्रश्न हल करें।'), L(info.trickEn, info.trickHi), L(info.sEn, info.sHi)],
       ['Level 3 · JEE Main', L(info.qEn.replace(/^\[[^\]]+\]\s*/, ''), info.qHi.replace(/^\[[^\]]+\]\s*/, '')), L(info.rulesEn, info.rulesHi), L(info.sEn, info.sHi)],
       ['Level 4 · JEE Advanced', L(info.qEn, info.qHi), L(info.derivEn, info.derivHi), L(info.sEn, info.sHi)],
       ['Level 5 · Mastery', L('[Olympiad] Solve the submerged YDSE / oblique slab / multi-polaroid problem in ' + tEn + '.', '[Olympiad] ' + tHi + ' में जल-मग्न YDSE, तिरछे आपतन या बहु-पोलेरॉइड समस्या हल करें।'), L(info.derivEn, info.derivHi), L(info.sEn, info.sHi)],
       ['Board Level', L('State and derive the core law/formula of ' + tEn + '.', tHi + ' का मुख्य नियम व सूत्र व्युत्पत्ति सहित लिखें।'), L(info.defEn, info.defHi), L(info.derivEn, info.derivHi)]
      ].forEach(function (lv, qi) {
        out += '<article class="practice-question" data-level="' + lv[0] + '"><h4>' + L('Question ', 'प्रश्न ') + (qi + 1) + ' · ' + lv[0] + '</h4><p>' + lv[1] + '</p><details><summary>' + L('Reveal hint', 'संकेत देखें') + '</summary><p>' + lv[2] + '</p></details><details><summary>' + L('Reveal step-by-step solution', 'उत्तर व विधि देखें') + '</summary><p>' + lv[3] + '</p></details></article>';
      });
      out += '<h3>18. ' + L('Topic Summary & Revision Notes', 'Topic का Summary और Revision Notes') + '</h3><div class="good notes-only"><ul><li>' + L(info.defEn, info.defHi) + '</li><li><b>' + L('Key Formula:', 'मुख्य सूत्र:') + '</b> ' + info.fx[0][2] + '</li></ul></div></div>';
      return out;
    }

    return { h: sec.h, dg: info.dgOverride || sec.dg || null, d3: (use3D ? info.d3Key : null) || sec.d3 || null, cap: sec.cap || { en: tEn, hi: tHi }, cap3: (use3D ? (sec.cap || { en: tEn, hi: tHi }) : null) || sec.cap3 || null, visualPlan: sec.visualPlan || null, photo: sec.photo || null, body: { en: buildBody(false), hi: buildBody(true) } };
  }

  var ch = CH.filter(function (c) { return c.id === 'physics-wave-optics'; })[0];
  if (ch && Array.isArray(ch.sections)) ch.sections = ch.sections.map(upgradeSection);
})();
