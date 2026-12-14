// Class 12 Chemistry Complete Upgrade (Inorganic Chemistry: Chapters 4–5)
// Covers: chemistry-d-and-f-block-elements (27), chemistry-coordination-compounds (30)
(function () {
  'use strict';
  var CH = window.VENU_CHAPTERS_DATA || [];
  var DG = window.VENU_DG || {};
  DG['chem12_cft_i2d'] = window.VENU_I2D_SVG('cft_2d');

  function cleanTitle(str) {
    return String(str || '').replace(/^\d+(?:\.\d+)*\.?\s*/, '').replace(/\s*—\s*अवधारणा$/, '').trim();
  }

  var BANK = [
    // --- CHAPTER 4: d- AND f-BLOCK ELEMENTS ---
    {
      re: /d-block|Transition elements|Electronic configuration|Ionization|Oxidation states|Magnetic|Catalytic|Coloured ions|Interstitial|Alloy|KMnO4|K2Cr2O7|Lanthanoids|Actinoids|Lanthanoid contraction/i,
      defEn: '<b>Transition Elements:</b> d-block elements with incompletely filled d-orbitals in ground state or common oxidation state (Zn, Cd, Hg have d¹⁰ so NOT true transition elements). <b>Spin-Only Magnetic Moment:</b> μ = √[n(n + 2)] BM. <b>Lanthanoid Contraction:</b> Poor 4f shielding causes 4d ≈ 5d atomic radii (Zr ≈ Hf).',
      defHi: '<b>संक्रमण तत्व:</b> जिनके मूल या सामान्य ऑक्सीकरण अवस्था में अपूर्ण d-कक्षक हों (Zn, Cd, Hg d¹⁰ होने से संक्रमण तत्व नहीं हैं)। <b>चुंबकीय आघूर्ण:</b> μ = √[n(n+2)] BM। <b>लैन्थेनॉइड आकुंचन:</b> 4f के दुर्बल परिरक्षण से 4d व 5d श्रेणी की त्रिज्याएँ लगभग समान (Zr ≈ Hf) हो जाती हैं।',
      physEn: 'In Cr (3d⁵4s¹) and Cu (3d¹⁰4s¹), half-filled and fully-filled exchange stability overrides Aufbau; in aqueous solution Cu⁺ disproportionates (2Cu⁺ → Cu²⁺ + Cu) because Cu²⁺ has huge hydration enthalpy!',
      physHi: 'जलीय विलयन में Cu²⁺ की अत्यधिक जलयोजन एन्थैल्पी के कारण Cu⁺ असमानुपातित होकर Cu²⁺ और Cu में बदल जाता है!',
      fx: [['d & f-Block Essentials', 'd व f-ब्लॉक मुख्य सूत्र', 'μ = √[n(n+2)] BM ; Cr₂O₇²⁻ + 14H⁺ + 6e⁻ → 2Cr³⁺ + 7H₂O ; MnO₄⁻(acid) + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O']],
      derivEn: 'Total spin S = n/2; spin-only magnetic moment μ = g_s √[S(S+1)] μ_B with g_s ≈ 2 gives μ = √[n(n + 2)] BM.',
      derivHi: 'कुल चक्रण S = n/2 व g_s ≈ 2 रखने पर चक्रण-मात्र चुंबकीय आघूर्ण μ = √[n(n + 2)] BM प्राप्त होता है।',
      rulesEn: 'KMnO₄ n-factor: 5 in acidic medium (→ Mn²⁺), 3 in neutral/faintly alkaline (→ MnO₂), 1 in strongly alkaline (→ MnO₄²⁻)! Chromate CrO₄²⁻ (yellow) ⇌ Dichromate Cr₂O₇²⁻ (orange) is pH-dependent!',
      rulesHi: 'KMnO₄ का n-कारक: अम्लीय में 5 (Mn²⁺), उदासीन में 3 (MnO₂), प्रबल क्षारीय में 1 (MnO₄²⁻)। क्रोमेट (पीला) ⇌ डाइक्रोमेट (नारंगी) pH पर निर्भर है!',
      trickEn: 'Remember d–d transition color needs 1 ≤ d^n ≤ 9; d⁰ (Sc³⁺, Ti⁴⁺) and d¹⁰ (Cu⁺, Zn²⁺) are colorless—EXCEPT MnO₄⁻ (purple) and Cr₂O₇²⁻ (orange) due to Ligand-to-Metal Charge Transfer (LMCT)!',
      trickHi: 'd⁰ व d¹⁰ आयन रंगहीन होते हैं—अपवाद MnO₄⁻ (बैंगनी) व Cr₂O₇²⁻ (नारंगी), जिनका रंग आवेश स्थानांतरण (LMCT) से होता है!',
      trapEn: 'Saying Zn, Cd, Hg are transition elements, or thinking MnO₄⁻ color is due to d–d transition (Mn⁷⁺ is d⁰, it is LMCT!).',
      trapHi: 'MnO₄⁻ का बैंगनी रंग d–d संक्रमण से मान लेना—Mn⁷⁺ में d⁰ विन्यास है, रंग LMCT से होता है!',
      qEn: '[JEE Adv] Why is E°(Mn³⁺/Mn²⁺) = +1.57 V strongly positive whereas E°(Cr³⁺/Cr²⁺) = −0.41 V is negative, and how many moles of FeC₂O₄ are oxidized by 1 mole of KMnO₄ in acidic medium?',
      qHi: '[JEE Adv] E°(Mn³⁺/Mn²⁺) = +1.57 V धनात्मक क्यों है जबकि E°(Cr³⁺/Cr²⁺) = −0.41 V ऋणात्मक है, तथा अम्लीय माध्यम में 1 मोल KMnO₄ से FeC₂O₄ के कितने मोल ऑक्सीकृत होंगे?',
      sEn: 'Mn²⁺ has stable half-filled 3d⁵ configuration so Mn³⁺ (3d⁴) strongly wants an electron (high +E°); Cr³⁺ has stable half-filled t₂g³ in water so Cr²⁺ (3d⁴) prefers oxidizing to Cr³⁺ (−E°). For FeC₂O₄: Fe²⁺ → Fe³⁺ (1e⁻) and C₂O₄²⁻ → 2CO₂ (2e⁻), total n-factor = 3. Since KMnO₄ has n = 5, moles of FeC₂O₄ = 5/3 mol.',
      sHi: 'Mn²⁺ (3d⁵) अर्ध-पूर्ण स्थायित्व से Mn³⁺ का अपचयन आसान (+E°), जबकि Cr³⁺ (t₂g³) अधिक स्थायी होने से Cr²⁺ आसानी से ऑक्सीकृत होता है (−E°)। FeC₂O₄ का n-कारक = 1+2 = 3 ⇒ 1 मोल KMnO₄ (n=5) से 5/3 मोल FeC₂O₄ ऑक्सीकृत होगा।'
    },
    // --- CHAPTER 5: COORDINATION COMPOUNDS ---
    {
      re: /Coordination|Werner|Ligands|Chelate|IUPAC|Isomerism|Valence bond|Crystal field|Spectrochemical|Metal carbonyls|Synergic/i,
      has3D: true,
      d3Key: 'cft3d',
      dgOverride: 'chem12_cft_i2d',
      defEn: '<b>Werner’s Theory:</b> Primary valency (ionizable, oxidation state) & Secondary valency (non-ionizable, Coordination Number). <b>CFT (Octahedral):</b> t₂g (−0.4 Δ_o) and e_g (+0.6 Δ_o); Tetrahedral Δ_t = (4/9) Δ_o (always high spin!). <b>Spectrochemical Series:</b> I⁻ < Br⁻ < Cl⁻ < F⁻ < OH⁻ < H₂O < NH₃ < en < CN⁻ < CO.',
      defHi: '<b>वर्नर सिद्धांत:</b> प्राथमिक संयोजकता (ऑक्सीकरण अवस्था) व द्वितीयक संयोजकता (उपसहसंयोजन संख्या)। <b>CFT (अष्टफलकीय):</b> t₂g (−0.4 Δ_o) व e_g (+0.6 Δ_o); चतुष्फलकीय Δ_t = (4/9)Δ_o। <b>स्पेक्ट्रमीरासायनिक श्रेणी:</b> I⁻ < ... < H₂O < NH₃ < en < CN⁻ < CO।',
      physEn: 'Strong-field ligands (CN⁻, CO, en) cause Δ_o > P (pairing energy), forcing electrons to pair in t₂g (low spin, inner orbital d²sp³); CO stabilizes low oxidation states via π-backbonding (synergic effect)!',
      physHi: 'प्रबल क्षेत्र लिगैंड (CN⁻, CO) में Δ_o > P होने से युग्मन हो जाता है (निम्न चक्रण d²sp³); CO में π-पश्च बंधन (synergic effect) से C–O बंध क्रम घटता है और M–C बंध प्रबल होता है!',
      fx: [['CFT & Magnetic Moment', 'CFT व चुंबकीय सूत्र', 'CFSE_oct = (−0.4 n_t2g + 0.6 n_eg)Δ_o + mP ; Δ_t = (4/9)Δ_o ; μ = √[n(n+2)] BM']],
      derivEn: 'Barycenter conservation in octahedral field: 3(−0.4 Δ_o) + 2(+0.6 Δ_o) = −1.2 + 1.2 = 0.',
      derivHi: 'अष्टफलकीय क्षेत्र में ऊर्जा केंद्र संरक्षण: 3(−0.4 Δ_o) + 2(+0.6 Δ_o) = 0।',
      rulesEn: 'CN = 4: sp³ (tetrahedral, e.g., [NiCl₄]²⁻ paramagnetic n=2) vs dsp² (square planar, e.g., [Ni(CN)₄]²⁻ diamagnetic n=0). Co³⁺ (d⁶) with H₂O or NH₃ is LOW SPIN (diamagnetic) except [CoF₆]³⁻!',
      rulesHi: '[NiCl₄]²⁻ (sp³, अनुचुंबकीय n=2) जबकि [Ni(CN)₄]²⁻ (dsp², प्रतिचुंबकीय n=0)। Co³⁺ में H₂O व NH₃ भी प्रबल लिगैंड की तरह व्यवहार करते हैं (केवल F⁻ उच्च चक्रण देता है)!',
      trickEn: 'Geometrical & Optical Isomer count: [Ma₂b₂c₂] has 5 GI (1 optically active pair ⇒ 6 total stereoisomers); [M(AA)₂a₂] has 2 GI (cis is optically active ⇒ 3 total stereoisomers)!',
      trickHi: '[M(AA)₂a₂] में 2 ज्यामितीय समावयवी (cis प्रकाशिक सक्रिय ⇒ कुल 3 त्रिविम समावयवी) होते हैं!',
      trapEn: 'Assuming [Co(H₂O)₆]³⁺ or [Co(NH₃)₆]³⁺ is high spin—both are diamagnetic low-spin d²sp³ complexes!',
      trapHi: '[Co(NH₃)₆]³⁺ को उच्च चक्रण मान लेना—Co³⁺ के साथ NH₃ व H₂O दोनों निम्न चक्रण प्रतिचुंबकीय संकुल बनाते हैं!',
      qEn: '[JEE Adv] Compare the magnetic moments (in BM), hybridization, and number of stereoisomers of [Co(en)₂Cl₂]⁺ and [Ni(CN)₄]²⁻.',
      qHi: '[JEE Adv] [Co(en)₂Cl₂]⁺ और [Ni(CN)₄]²⁻ के चुंबकीय आघूर्ण (BM में), संकरण तथा कुल त्रिविम समावयवियों की संख्या की तुलना करें।',
      sEn: 'In [Co(en)₂Cl₂]⁺: Co³⁺ (3d⁶), en is strong field ⇒ t₂g⁶ e_g⁰ (d²sp³, octahedral), n = 0 ⇒ μ = 0 BM. Stereoisomers: trans (optically inactive) + cis (d & l pair) = 3 stereoisomers. In [Ni(CN)₄]²⁻: Ni²⁺ (3d⁸), CN⁻ pairs all 8 e⁻ ⇒ dsp² (square planar), n = 0 ⇒ μ = 0 BM, 1 isomer (no GI/OI).',
      sHi: '[Co(en)₂Cl₂]⁺: Co³⁺ (3d⁶) प्रबल लिगैंड से d²sp³ व μ = 0 BM; 3 त्रिविम समावयवी (trans + cis d/l)। [Ni(CN)₄]²⁻: dsp² वर्ग समतलीय, μ = 0 BM, केवल 1 समावयवी।'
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
    var use3D = !!info.has3D && /Isomerism|Crystal field|Valence bond|Geometry/i.test(enH) && !!(window.VENU_D3 && window.VENU_D3[info.d3Key] && typeof window.VENU_D3[info.d3Key].frame === 'function');

    function buildBody(isHi) {
      var L = function (e, h) { return isHi ? h : e; }, title = isHi ? tHi : tEn, orig = isHi ? origHi : origEn;
      var out = '<div class="part-topic" data-part-complete="1">';
      out += '<h3>1. ' + L('Introduction', 'Topic का परिचय (Introduction)') + '</h3><p>' + L('This topic covers <b>' + tEn + '</b> completely—from NCERT inorganic trends to JEE Advanced CFT, redox titration, and isomerism.', 'इस टॉपिक में <b>' + tHi + '</b> की पूरी अवधारणा—NCERT अकार्बनिक प्रवृत्तियों से लेकर JEE Advanced CFT, रेडॉक्स व समावयवता तक—शामिल है।') + '</p>';
      out += '<h3>2. ' + L('Basic Concept — From Scratch', 'Basic Concept – बिल्कुल शुरुआत से') + '</h3>' + orig;
      out += '<div class="def-box"><b>📘 3. ' + L('Definition & Key Terms', 'Definition और महत्वपूर्ण Terms') + ':</b> ' + L(info.defEn, info.defHi) + '</div>';
      out += '<h3>4. ' + L('Physical Meaning — What Really Happens', 'Physical Meaning – असल में क्या हो रहा है') + '</h3><p>' + L(info.physEn, info.physHi) + '</p>';
      out += '<h3>5. ' + L('Types / Classification', 'सभी प्रकार (Types / Classification)') + '</h3><ul><li>' + L('High-Spin vs Low-Spin, Oxidation-State stability, and Structural/Stereoisomers in ' + title + '.', title + ' में उच्च/निम्न चक्रण, ऑक्सीकरण अवस्था स्थायित्व और समावयवता के प्रकार।') + '</li></ul>';
      out += '<h3>6. ' + L('All Necessary Formulas', 'सभी जरूरी Formulas') + '</h3><div class="fbox">' + info.fx.map(function (f) { return '<div class="frow"><div class="fl">' + L(f[0], f[1]) + '</div><div class="fx">' + f[2] + '</div></div>'; }).join('') + '</div>';
      out += '<h3>7. ' + L('Formula Derivation — Step by Step', 'Formula की Derivation – Step by Step') + '</h3><ol><li>' + L(info.derivEn, info.derivHi) + '</li></ol>';
      out += '<h3>8. ' + L('Rules & Conditions', 'सभी नियम और Conditions') + '</h3><ul><li>' + L(info.rulesEn, info.rulesHi) + '</li></ul>';
      out += '<h3>9. ' + L('2D Diagrams & Graphs', '2D Diagrams और Graphs') + '</h3><p>' + L('Use the interactive Crystal Field Splitting / Inorganic diagram below.', 'नीचे दिए गए क्रिस्टल क्षेत्र विपाटन / अकार्बनिक आरेख को देखें।') + '</p><div class="slot-2d"></div>';
      if (use3D) out += '<h3>10. ' + L('3D Model / Animation', '3D Model / Animation') + '</h3><p>' + L('Explore the 3D octahedral/tetrahedral coordination geometry model below.', 'नीचे दिए गए 3D अष्टफलकीय/चतुष्फलकीय संकुल ज्यामिति मॉडल को देखें।') + '</p><div class="slot-3d"></div>';
      out += '<h3>11. ' + L('Solved Examples — Easy to Hard', 'Solved Examples – आसान से कठिन') + '</h3><article class="ex"><div class="exh"><b>' + L('Hard Solved Example', 'कठिन हल किया गया उदाहरण') + '</b><span class="pill">JEE Advanced / Olympiad</span></div><div class="exq">' + L(info.qEn, info.qHi) + '</div><div class="sol-l">' + L('Solution', 'हल') + '</div><div class="exa">' + L(info.sEn, info.sHi) + '</div></article>';
      out += '<h3>12. ' + L('Question Solving Methods', 'अलग-अलग Question Solving Methods') + '</h3><ol><li>' + L('Count d-electrons from oxidation state, check ligand strength in spectrochemical series, and compute unpaired electrons n.', 'ऑक्सीकरण अवस्था से d-इलेक्ट्रॉन गिनें, लिगैंड की प्रबलता जाँचें और अयुग्मित इलेक्ट्रॉन n निकालें।') + '</li></ol>';
      out += '<h3>13. ' + L('Special Cases & Short Tricks', 'Special Cases और Short Tricks') + '</h3><ul><li>' + L(info.trickEn, info.trickHi) + '</li></ul>';
      out += '<h3>14. ' + L('Common Mistakes & Conceptual Traps', 'Common Mistakes और Conceptual Traps') + '</h3><ul><li>' + L(info.trapEn, info.trapHi) + '</li></ul>';
      out += '<h3>15–17. ' + L('Practice Questions (Board + Level 1 Basic to Level 5 Mastery)', 'अभ्यास प्रश्न (Board + Level 1 से Level 5 Mastery तक)') + '</h3>';
      [['Level 1 · Basic', L('Determine oxidation state, d-count, and spin-only μ for ' + tEn + '.', tHi + ' में ऑक्सीकरण अवस्था, d-इलेक्ट्रॉन व चुंबकीय आघूर्ण निकालें।'), L(info.fx[0][2], info.fx[0][2]), L(info.sEn, info.sHi)],
       ['Level 2 · Intermediate', L('Apply IUPAC naming, n-factor, or lanthanoid contraction in ' + tEn + '.', tHi + ' पर IUPAC नामकरण, n-कारक या लैन्थेनॉइड आकुंचन प्रश्न हल करें।'), L(info.trickEn, info.trickHi), L(info.sEn, info.sHi)],
       ['Level 3 · JEE Main', L(info.qEn.replace(/^\[[^\]]+\]\s*/, ''), info.qHi.replace(/^\[[^\]]+\]\s*/, '')), L(info.rulesEn, info.rulesHi), L(info.sEn, info.sHi)],
       ['Level 4 · JEE Advanced', L(info.qEn, info.qHi), L(info.derivEn, info.derivHi), L(info.sEn, info.sHi)],
       ['Level 5 · Mastery', L('[Olympiad] Predict stereoisomer count, LMCT color, and CFSE in ' + tEn + '.', '[Olympiad] ' + tHi + ' में त्रिविम समावयवी, LMCT रंग व CFSE की गणना करें।'), L(info.derivEn, info.derivHi), L(info.sEn, info.sHi)],
       ['Board Level', L('Explain the core principle and give balanced equations for ' + tEn + '.', tHi + ' का मुख्य सिद्धांत व संतुलित समीकरण लिखें।'), L(info.defEn, info.defHi), L(info.derivEn, info.derivHi)]
      ].forEach(function (lv, qi) {
        out += '<article class="practice-question" data-level="' + lv[0] + '"><h4>' + L('Question ', 'प्रश्न ') + (qi + 1) + ' · ' + lv[0] + '</h4><p>' + lv[1] + '</p><details><summary>' + L('Reveal hint', 'संकेत देखें') + '</summary><p>' + lv[2] + '</p></details><details><summary>' + L('Reveal step-by-step solution', 'उत्तर व विधि देखें') + '</summary><p>' + lv[3] + '</p></details></article>';
      });
      out += '<h3>18. ' + L('Topic Summary & Revision Notes', 'Topic का Summary और Revision Notes') + '</h3><div class="good notes-only"><ul><li>' + L(info.defEn, info.defHi) + '</li><li><b>' + L('Key Formula:', 'मुख्य सूत्र:') + '</b> ' + info.fx[0][2] + '</li></ul></div></div>';
      return out;
    }

    return { h: sec.h, dg: info.dgOverride || sec.dg || null, d3: (use3D ? 'cft3d' : null) || sec.d3 || null, cap: sec.cap || { en: tEn, hi: tHi }, cap3: (use3D ? (sec.cap || { en: tEn, hi: tHi }) : null) || sec.cap3 || null, visualPlan: sec.visualPlan || null, photo: sec.photo || null, body: { en: buildBody(false), hi: buildBody(true) } };
  }

  ['chemistry-d-and-f-block-elements', 'chemistry-coordination-compounds'].forEach(function (cid) {
    var ch = CH.filter(function (c) { return c.id === cid; })[0];
    if (ch && Array.isArray(ch.sections)) ch.sections = ch.sections.map(upgradeSection);
  });
})();
