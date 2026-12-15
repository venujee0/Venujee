// Part 28 Complete Upgrade: Class 12 Physics — Nuclei
(function () {
  'use strict';
  var CH = window.VENU_CHAPTERS_DATA || [];
  var DG = window.VENU_DG || {};
  DG['phys12_decay_i2d'] = window.VENU_I2D_SVG('decay_2d');

  function cleanTitle(str) {
    return String(str || '').replace(/^\d+(?:\.\d+)*\.?\s*/, '').trim();
  }

  var BANK = [
    {
      re: /Nuclear composition|Atomic number|Nuclear size|Nuclear density|Nuclear force/i,
      defEn: '<b>Nuclear Radius:</b> R = R₀ A^{1/3} (R₀ ≈ 1.2 fm = 1.2 × 10⁻¹⁵ m). <b>Nuclear Density:</b> ρ ≈ 3m / (4π R₀³) ≈ 2.3 × 10¹⁷ kg/m³ (INDEPENDENT of mass number A!). <b>Nuclear Force:</b> Strongest, short-range (~2 fm), charge-independent, saturating, non-central.',
      defHi: '<b>नाभिकीय त्रिज्या:</b> R = R₀ A^{1/3} (R₀ ≈ 1.2 fm)। <b>नाभिकीय घनत्व:</b> ρ ≈ 2.3 × 10¹⁷ kg/m³ (A से स्वतंत्र!)। <b>नाभिकीय बल:</b> प्रबलतम, लघु-परास, आवेश-स्वतंत्र व संतृप्त बल।',
      physEn: 'Because volume V = (4/3)πR³ ∝ A and mass M ∝ A, nuclear density M/V is nearly CONSTANT across all elements from Hydrogen to Uranium!',
      physHi: 'नाभिक का आयतन V ∝ A और द्रव्यमान M ∝ A होने से सभी नाभिकों का घनत्व लगभग समान होता है!',
      fx: [['Nuclear Size & Density', 'नाभिकीय आकार व घनत्व', 'R = R₀ A^{1/3} ; ρ_nuclear = const ≈ 2.3 × 10¹⁷ kg/m³ ; 1 u = 931.5 MeV/c²']],
      derivEn: 'Volume V = (4/3)πR³ ∝ A ⇒ R ∝ A^{1/3} ⇒ R = R₀ A^{1/3}. Density ρ = (A·m_p) / [(4/3)πR₀³ A] = const.',
      derivHi: 'V ∝ A से R = R₀ A^{1/3}, तथा A कट जाने से घनत्व ρ सभी नाभिकों के लिए नियत रहता है।',
      rulesEn: 'Isotopes (same Z), Isobars (same A), Isotones (same N = A − Z).',
      rulesHi: 'समस्थानिक (समान Z), समभारिक (समान A), समन्यूट्रॉनिक (समान A − Z)।',
      trickEn: 'Ratio of radii of two nuclei: R₁ / R₂ = (A₁ / A₂)^{1/3} (e.g. A = 27 vs A = 64 gives 3 : 4)!',
      trickHi: 'दो नाभिकों की त्रिज्याओं का अनुपात सीधे R₁/R₂ = (A₁/A₂)^{1/3} से निकालें!',
      trapEn: 'Thinking heavier nuclei like Uranium are denser than Carbon—nuclear density is independent of A!',
      trapHi: 'भारी नाभिक का घनत्व हल्के नाभिक से अधिक मान लेना—दोनों का घनत्व समान होता है!',
      qEn: '[JEE Main/Adv] Compare the nuclear radii and nuclear densities of ²⁷Al and ¹²⁵Te.',
      qHi: '[JEE Main/Adv] ²⁷Al और ¹²⁵Te की नाभिकीय त्रिज्याओं तथा नाभिकीय घनत्वों का अनुपात ज्ञात करें।',
      sEn: 'R_Al / R_Te = (27/125)^{1/3} = 3/5. Ratio of nuclear densities = 1 : 1 (independent of A).',
      sHi: 'R_Al / R_Te = (27/125)^{1/3} = 3/5। नाभिकीय घनत्व का अनुपात = 1 : 1।'
    },
    {
      re: /Mass defect|Binding energy|Nuclear fission|Nuclear reactor|Nuclear fusion|Fission versus fusion|Q-value|Mass-energy/i,
      defEn: '<b>Mass Defect:</b> Δm = [Z m_p + (A − Z)m_n] − M_nucleus. <b>Binding Energy:</b> BE = Δm c² = Δm(u) × 931.5 MeV. <b>Q-Value:</b> Q = (M_reactants − M_products)c² = BE_products − BE_reactants = K_products − K_reactants.',
      defHi: '<b>द्रव्यमान क्षति:</b> Δm = [Z m_p + (A−Z)m_n] − M। <b>बंधन ऊर्जा:</b> BE = Δm × 931.5 MeV। <b>Q-मान:</b> Q = (M_प्रारंभिक − M_अंतिम)c² = BE_उत्पाद − BE_अभिकारक।',
      physEn: 'BE/A peaks at ⁵⁶Fe (~8.8 MeV/nucleon). Heavy nuclei (U-235) FISSION and light nuclei (²H + ³H) FUSE—both move toward higher BE/A and release energy (Q > 0)!',
      physHi: '⁵⁶Fe पर BE/A अधिकतम (~8.8 MeV) होती है; भारी नाभिकों का विखंडन व हल्के नाभिकों का संलयन दोनों अधिक स्थिरता की ओर जाते हैं और ऊर्जा मुक्त करते हैं!',
      fx: [['Binding Energy & Q-Value', 'बंधन ऊर्जा व Q-मान', 'BE = Δm × 931.5 MeV ; Q = BE_prod − BE_react = Δm_net c² ; K_daughter = Q · M_other / (M_d + M_other)']],
      derivEn: 'Energy conservation: M_i c² + K_i = M_f c² + K_f ⇒ Q = K_f − K_i = (M_i − M_f)c² = BE_f − BE_i.',
      derivHi: 'कुल सापेक्षिक ऊर्जा संरक्षण से Q = K_f − K_i = (M_i − M_f)c² = BE_f − BE_i सिद्ध होता है।',
      rulesEn: 'In α-decay from rest (Parent → Daughter + α), momentum conservation gives K_α / K_d = M_d / M_α ⇒ K_α = [A_d / (A_d + 4)] Q ≈ [(A − 4)/A] Q!',
      rulesHi: 'विराम से α-क्षय में संवेग संरक्षण से K_α = [(A − 4)/A] Q (अधिकांश ऊर्जा हल्के α-कण को मिलती है)!',
      trickEn: 'Always compute Q from BINDING ENERGIES as (BE_products − BE_reactants)—NOT reactants minus products (reverse of mass defect)!',
      trickHi: 'बंधन ऊर्जा के पदों में Q = BE_उत्पाद − BE_अभिकारक होता है (द्रव्यमान के पदों का उल्टा)!',
      trapEn: 'Subtracting BE_products from BE_reactants and getting the wrong sign for Q!',
      trapHi: 'Q के लिए BE_अभिकारक − BE_उत्पाद लिखकर गलत चिह्न निकाल देना!',
      qEn: '[JEE Adv] A stationary ²³⁸U nucleus undergoes α-decay releasing total energy Q = 4.25 MeV. Find the kinetic energy of the emitted α-particle and the recoil speed ratio v_daughter / v_α.',
      qHi: '[JEE Adv] विराम में स्थित ²³⁸U नाभिक α-क्षय कर Q = 4.25 MeV ऊर्जा मुक्त करता है। उत्सर्जित α-कण की गतिज ऊर्जा व पुत्री नाभिक से चाल अनुपात ज्ञात करें।',
      sEn: 'K_α = [(238 − 4)/238] Q = (234/238) × 4.25 = 4.18 MeV. Recoil momentum equal & opposite: v_d / v_α = m_α / m_d = 4 / 234 = 2 / 117.',
      sHi: 'K_α = (234/238) × 4.25 = 4.18 MeV। संवेग संरक्षण से v_d / v_α = 4 / 234 = 2 / 117।'
    },
    {
      re: /Radioactivity|Radioactive decay|Half-life|Alpha, beta and gamma|Radiation safety/i,
      dgOverride: 'phys12_decay_i2d',
      defEn: '<b>Decay Law:</b> dN/dt = −λN ⇒ N(t) = N₀ e^{−λt} = N₀ (½)^{t/T½}. <b>Activity:</b> A = λN = A₀ e^{−λt} (1 Bq = 1 decay/s, 1 Ci = 3.7 × 10¹⁰ Bq). <b>Half-Life & Mean Life:</b> T½ = ln 2 / λ = 0.693 / λ; τ_avg = 1 / λ = 1.44 T½.',
      defHi: '<b>क्षय नियम:</b> N(t) = N₀ e^{−λt} = N₀ (½)^{t/T½}। <b>सक्रियता:</b> A = λN (1 Bq = 1 विघटन/से, 1 Ci = 3.7×10¹⁰ Bq)। <b>अर्ध-आयु:</b> T½ = 0.693/λ; <b>माध्य आयु:</b> τ = 1/λ = 1.44 T½।',
      physEn: 'In α-decay: Z → Z−2, A → A−4. In β⁻-decay: Z → Z+1, A unchanged (+ ν̄). In β⁺-decay: Z → Z−1, A unchanged (+ ν). In γ-decay: Z and A unchanged!',
      physHi: 'α-क्षय में Z−2, A−4; β⁻-क्षय में Z+1 (A समान); β⁺-क्षय में Z−1 (A समान); γ-क्षय में Z व A दोनों अपरिवर्तित रहते हैं!',
      fx: [['Radioactive Decay', 'रेडियोसक्रिय क्षय सूत्र', 'N = N₀ e^{−λt} ; A = λN ; T½ = 0.693/λ ; τ = 1/λ ; Simultaneous decay: λ_eff = λ₁ + λ₂']],
      derivEn: 'dN/N = −λ dt ⇒ ln(N/N₀) = −λt ⇒ N = N₀ e^{−λt}. Setting N = N₀/2 gives T½ = ln 2 / λ.',
      derivHi: 'dN/N = −λ dt का समाकलन करने पर N = N₀ e^{−λt} तथा N = N₀/2 रखने पर T½ = ln 2 / λ प्राप्त होता है।',
      rulesEn: 'For simultaneous parallel decay with constants λ₁, λ₂: λ_eff = λ₁ + λ₂ ⇒ 1/T_eff = 1/T₁ + 1/T₂!',
      rulesHi: 'यदि एक नाभिक दो समानांतर मार्गों (λ₁, λ₂) से क्षय हो, तो λ_eff = λ₁ + λ₂ और 1/T_eff = 1/T₁ + 1/T₂!',
      trickEn: 'In any nuclear decay chain, Number of α = ΔA / 4, and Number of β⁻ = 2(N_α) − ΔZ!',
      trickHi: 'किसी भी क्षय श्रृंखला में α-कणों की संख्या = ΔA/4 और β⁻-कणों की संख्या = 2N_α − ΔZ होती है!',
      trapEn: 'Thinking β⁻ decay emits a pre-existing electron from the nucleus—a neutron converts to proton + electron + antineutrino!',
      trapHi: 'नाभिक के भीतर पहले से इलेक्ट्रॉन मौजूद मान लेना—β⁻ क्षय में न्यूट्रॉन प्रोटॉन + इलेक्ट्रॉन + प्रतिन्यूट्रिनो में बदलता है!',
      qEn: '[JEE Adv] A radioactive sample decays by two parallel modes with half-lives T₁ = 1620 years and T₂ = 405 years. Find the time after which 75% of the sample has decayed.',
      qHi: '[JEE Adv] एक रेडियोसक्रिय पदार्थ दो समानांतर विधाओं (T₁ = 1620 वर्ष, T₂ = 405 वर्ष) से क्षय होता है। कितने समय बाद 75% पदार्थ क्षय हो जाएगा?',
      sEn: '1/T_eff = 1/1620 + 1/405 = (1 + 4)/1620 = 5/1620 ⇒ T_eff = 324 years. 75% decayed means 25% (= 1/4 = (½)²) remains ⇒ t = 2 T_eff = 648 years.',
      sHi: '1/T_eff = 1/1620 + 1/405 = 5/1620 ⇒ T_eff = 324 वर्ष। 75% क्षय (25% शेष = 1/4) में समय = 2 T_eff = 648 वर्ष।'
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
      out += '<h3>1. ' + L('Introduction', 'Topic का परिचय (Introduction)') + '</h3><p>' + L('This topic covers <b>' + tEn + '</b> completely—from binding energy per nucleon to JEE Advanced Q-value & radioactive decay chains.', 'इस टॉपिक में <b>' + tHi + '</b> की पूरी अवधारणा—बंधन ऊर्जा वक्र से लेकर JEE Advanced Q-मान व रेडियोसक्रिय क्षय श्रृंखला तक—शामिल है।') + '</p>';
      out += '<h3>2. ' + L('Basic Concept — From Scratch', 'Basic Concept – बिल्कुल शुरुआत से') + '</h3>' + orig;
      out += '<div class="def-box"><b>📘 3. ' + L('Definition & Key Terms', 'Definition और महत्वपूर्ण Terms') + ':</b> ' + L(info.defEn, info.defHi) + '</div>';
      out += '<h3>4. ' + L('Physical Meaning — What Really Happens', 'Physical Meaning – असल में क्या हो रहा है') + '</h3><p>' + L(info.physEn, info.physHi) + '</p>';
      out += '<h3>5. ' + L('Types / Classification', 'सभी प्रकार (Types / Classification)') + '</h3><ul><li>' + L('Fission vs Fusion, and α/β⁻/β⁺/γ decay modes in ' + title + '.', title + ' में विखंडन बनाम संलयन और α/β⁻/β⁺/γ क्षय।') + '</li></ul>';
      out += '<h3>6. ' + L('All Necessary Formulas', 'सभी जरूरी Formulas') + '</h3><div class="fbox">' + info.fx.map(function (f) { return '<div class="frow"><div class="fl">' + L(f[0], f[1]) + '</div><div class="fx">' + f[2] + '</div></div>'; }).join('') + '</div>';
      out += '<h3>7. ' + L('Formula Derivation — Step by Step', 'Formula की Derivation – Step by Step') + '</h3><ol><li>' + L(info.derivEn, info.derivHi) + '</li></ol>';
      out += '<h3>8. ' + L('Rules & Conditions', 'सभी नियम और Conditions') + '</h3><ul><li>' + L(info.rulesEn, info.rulesHi) + '</li></ul>';
      out += '<h3>9. ' + L('2D Diagrams & Graphs', '2D Diagrams और Graphs') + '</h3><p>' + L('Use the interactive Radioactive Decay Law simulator below.', 'नीचे दिए गए रेडियोसक्रिय क्षय सिमुलेटर में अर्ध-आयु T½ व समय t बदलकर देखें।') + '</p><div class="slot-2d"></div>';
      out += '<h3>11. ' + L('Solved Examples — Easy to Hard', 'Solved Examples – आसान से कठिन') + '</h3><article class="ex"><div class="exh"><b>' + L('Hard Solved Example', 'कठिन हल किया गया उदाहरण') + '</b><span class="pill">JEE Advanced / Olympiad</span></div><div class="exq">' + L(info.qEn, info.qHi) + '</div><div class="sol-l">' + L('Solution', 'हल') + '</div><div class="exa">' + L(info.sEn, info.sHi) + '</div></article>';
      out += '<h3>12. ' + L('Question Solving Methods', 'अलग-अलग Question Solving Methods') + '</h3><ol><li>' + L('Conserve mass number A, charge Z, and linear momentum in reactions, and compute Q = BE_prod − BE_react.', 'अभिक्रियाओं में A, Z व संवेग संरक्षित करें तथा Q = BE_उत्पाद − BE_अभिकारक निकालें।') + '</li></ol>';
      out += '<h3>13. ' + L('Special Cases & Short Tricks', 'Special Cases और Short Tricks') + '</h3><ul><li>' + L(info.trickEn, info.trickHi) + '</li></ul>';
      out += '<h3>14. ' + L('Common Mistakes & Conceptual Traps', 'Common Mistakes और Conceptual Traps') + '</h3><ul><li>' + L(info.trapEn, info.trapHi) + '</li></ul>';
      out += '<h3>15–17. ' + L('Practice Questions (Board + Level 1 Basic to Level 5 Mastery)', 'अभ्यास प्रश्न (Board + Level 1 से Level 5 Mastery तक)') + '</h3>';
      [['Level 1 · Basic', L('Apply ' + info.fx[0][2] + ' directly.', 'सीधे मुख्य सूत्र का उपयोग करें।'), L(info.fx[0][2], info.fx[0][2]), L(info.sEn, info.sHi)],
       ['Level 2 · Intermediate', L('Solve a binding-energy or half-life ratio problem on ' + tEn + '.', tHi + ' पर बंधन ऊर्जा या अर्ध-आयु अनुपात प्रश्न हल करें।'), L(info.trickEn, info.trickHi), L(info.sEn, info.sHi)],
       ['Level 3 · JEE Main', L(info.qEn.replace(/^\[[^\]]+\]\s*/, ''), info.qHi.replace(/^\[[^\]]+\]\s*/, '')), L(info.rulesEn, info.rulesHi), L(info.sEn, info.sHi)],
       ['Level 4 · JEE Advanced', L(info.qEn, info.qHi), L(info.derivEn, info.derivHi), L(info.sEn, info.sHi)],
       ['Level 5 · Mastery', L('[Olympiad] Solve parallel decay or threshold Q-value in moving frame.', '[Olympiad] समानांतर क्षय या गतिमान तंत्र में देहली Q-मान हल करें।'), L(info.derivEn, info.derivHi), L(info.sEn, info.sHi)],
       ['Board Level', L('Explain binding energy curve / radioactive decay law with graph.', 'बंधन ऊर्जा वक्र / रेडियोसक्रिय क्षय नियम ग्राफ़ सहित समझाएँ।'), L(info.defEn, info.defHi), L(info.derivEn, info.derivHi)]
      ].forEach(function (lv, qi) {
        out += '<article class="practice-question" data-level="' + lv[0] + '"><h4>' + L('Question ', 'प्रश्न ') + (qi + 1) + ' · ' + lv[0] + '</h4><p>' + lv[1] + '</p><details><summary>' + L('Reveal hint', 'संकेत देखें') + '</summary><p>' + lv[2] + '</p></details><details><summary>' + L('Reveal step-by-step solution', 'उत्तर व विधि देखें') + '</summary><p>' + lv[3] + '</p></details></article>';
      });
      out += '<h3>18. ' + L('Topic Summary & Revision Notes', 'Topic का Summary और Revision Notes') + '</h3><div class="good notes-only"><ul><li>' + L(info.defEn, info.defHi) + '</li><li><b>' + L('Key Formula:', 'मुख्य सूत्र:') + '</b> ' + info.fx[0][2] + '</li></ul></div></div>';
      return out;
    }

    return { h: sec.h, dg: info.dgOverride || sec.dg || null, d3: sec.d3 || null, cap: sec.cap || { en: tEn, hi: tHi }, cap3: sec.cap3 || null, visualPlan: sec.visualPlan || null, photo: sec.photo || null, body: { en: buildBody(false), hi: buildBody(true) } };
  }

  var ch = CH.filter(function (c) { return c.id === 'physics-nuclei'; })[0];
  if (ch && Array.isArray(ch.sections)) ch.sections = ch.sections.map(upgradeSection);
})();
