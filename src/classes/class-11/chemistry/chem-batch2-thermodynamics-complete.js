// Chemistry Batch 2 Upgrade: Class 11 Chemistry — Chapter 5: Chemical Thermodynamics (120 concept sections + Hard Problems preserved)
(function () {
  'use strict';
  var CH = window.VENU_CHAPTERS_DATA || [];
  var DG = window.VENU_DG || {};
  DG['chem5_thermo_i2d'] = '<div class="i2d" data-i2d="thermo_chem_2d"></div>';
  DG['chem5_pv_i2d'] = '<div class="i2d" data-i2d="pv_thermo_2d"></div>';

  function cleanTitle(str) {
    return String(str || '').replace(/^\d+(?:\.\d+)*\.?\s*/, '').trim();
  }

  var BANK = [
    {
      re: /Intensive|extensive|System|surroundings|State functions|path functions|Thermodynamic equilibrium|Cyclic/i,
      dgOverride: 'chem5_thermo_i2d',
      defEn: '<b>State Function:</b> Property depending ONLY on initial and final states (U, H, S, G, P, V, T). <b>Path Function:</b> Depends on the process path (q, w). <b>Intensive:</b> Independent of mass (T, P, ρ, C_m, E°); <b>Extensive:</b> Proportional to mass (V, U, H, S, G, C).',
      defHi: '<b>अवस्था फलन:</b> केवल प्रारंभिक व अंतिम अवस्था पर निर्भर (U, H, S, G)। <b>पथ फलन:</b> प्रक्रिया के पथ पर निर्भर (q, w)। <b>गहन गुण:</b> मात्रा से स्वतंत्र (T, P, घनत्व); <b>विस्तीर्ण गुण:</b> मात्रा के समानुपाती (V, U, H, S, G)।',
      physEn: 'The ratio of two extensive properties (e.g., U/n = U_m, m/V = ρ, C/n = C_m) is always intensive. For any cyclic process, ∮dX = 0 for every state function X, whereas ∮δq = −∮δw ≠ 0.',
      physHi: 'दो विस्तीर्ण गुणों का अनुपात (जैसे मोलर एन्थैल्पी H/n या घनत्व m/V) हमेशा गहन होता है। चक्रीय प्रक्रम में किसी भी अवस्था फलन का कुल परिवर्तन शून्य होता है।',
      fx: [['Cyclic & Ratio Rules', 'चक्रीय व गुण नियम', '∮dU = 0 ; ∮dH = 0 ; ∮dS = 0 ; ∮dG = 0 ; Intensive = Extensive₁ / Extensive₂']],
      derivEn: 'By Euler’s theorem for homogeneous functions of degree 1, any extensive property X(T,P,nᵢ) scales linearly with λnᵢ, so ∂X/∂nᵢ (partial molar property) is intensive.',
      derivHi: 'प्रथम घात के समघात फलन के लिए X(λn) = λX(n), अतः आंशिक मोलर गुण ∂X/∂n गहन गुण होता है।',
      rulesEn: 'Standard electrode potential E°, pH, concentration (M), refractive index, and temperature are ALWAYS intensive—never add E° values directly when doubling a reaction!',
      rulesHi: 'मानक इलेक्ट्रोड विभव E°, pH, मोलरता और तापमान हमेशा गहन गुण हैं—अभिक्रिया को दोगुना करने पर E° दोगुना नहीं होता!',
      trickEn: 'Exact differential test: M dx + N dy is a state function iff (∂M/∂y)_x = (∂N/∂x)_y! In a P–V cycle, clockwise loop ⇒ work done BY gas (w_chem < 0).',
      trickHi: 'चक्रीय P–V ग्राफ में दक्षिणावर्त (clockwise) लूप का अर्थ गैस द्वारा कार्य (w_chem < 0) और वामावर्त लूप में गैस पर कार्य (w_chem > 0) होता है!',
      trapEn: 'Calling Heat Capacity (C) intensive—Heat Capacity C is EXTENSIVE, while Specific Heat (c) and Molar Heat Capacity (C_m) are INTENSIVE!',
      trapHi: 'ऊष्मा धारिता (C) को गहन मान लेना—C विस्तीर्ण (extensive) है, जबकि विशिष्ट ऊष्मा (c) व मोलर ऊष्मा धारिता (C_m) गहन हैं!',
      qEn: '[JEE Adv] Classify as intensive or extensive: (i) ΔG° of a cell reaction, (ii) E°_cell, (iii) Heat capacity C_p, (iv) Molar entropy S_m, (v) Vapour pressure of water. Also find ∮(δq + δw) for a 3-step Carnot cycle.',
      qHi: '[JEE Adv] गहन या विस्तीर्ण वर्गीकृत करें: (i) ΔG°, (ii) E°_cell, (iii) C_p, (iv) मोलर एन्ट्रॉपी S_m, (v) वाष्प दाब। साथ ही 3-चरणीय चक्रीय प्रक्रम में ∮(δq + δw) ज्ञात करें।',
      sEn: 'Intensive: (ii) E°_cell, (iv) S_m, (v) Vapour pressure. Extensive: (i) ΔG° (scales with n moles), (iii) Heat capacity C_p. For any cycle, δq + δw = dU, and since U is a state function, ∮(δq + δw) = ∮dU = 0!',
      sHi: 'गहन: E°_cell, S_m, वाष्प दाब। विस्तीर्ण: ΔG°, C_p। किसी भी चक्रीय प्रक्रम में ∮(δq + δw) = ∮dU = 0 होता है!'
    },
    {
      re: /Isothermal|adiabatic|Free expansion|Reversible versus|PV work|Heat, work|First law|Heat capacities|Relation between Cp and Cv/i,
      dgOverride: 'chem5_pv_i2d',
      defEn: '<b>IUPAC First Law:</b> ΔU = q + w (work done ON system is +ve: w = −∫P_ext dV). <b>Reversible Isothermal (ideal gas):</b> w = −nRT ln(V₂/V₁), ΔU = 0, q = −w. <b>Adiabatic:</b> q = 0, ΔU = w = nC_v,m(T₂ − T₁).',
      defHi: '<b>IUPAC प्रथम नियम:</b> ΔU = q + w (निकाय पर किया गया कार्य +ve: w = −∫P_ext dV)। <b>उत्क्रमणीय समतापी:</b> w = −nRT ln(V₂/V₁), ΔU = 0। <b>रुद्धोष्म:</b> q = 0, ΔU = w = nC_v,mΔT।',
      physEn: 'During free expansion into vacuum (P_ext = 0), w = 0 always; for an ideal gas adiabatically (q=0), ΔU = 0 ⇒ ΔT = 0 as well (Joule’s law)! Reversible expansion extracts maximum work magnitude because P_ext matches P_int at every instant.',
      physHi: 'निर्वात में मुक्त प्रसार (P_ext = 0) में w = 0 होता है; आदर्श गैस के लिए रुद्धोष्म मुक्त प्रसार में ΔT = 0 रहता है। उत्क्रमणीय प्रसार में कार्य का परिमाण अधिकतम होता है।',
      fx: [['First Law & Adiabatic', 'प्रथम नियम व रुद्धोष्म', 'ΔU = q + w ; w_rev = −nRT ln(V₂/V₁) ; TV^(γ−1) = const ; C_p,m − C_v,m = R']],
      derivEn: 'For ideal gas, H = U + PV = U + nRT ⇒ dH = dU + nR dT ⇒ nC_p,m dT = nC_v,m dT + nR dT ⇒ C_p,m − C_v,m = R. For adiabatic reversible, nC_v dT = −(nRT/V)dV integrates to TV^(γ−1) = const.',
      derivHi: 'आदर्श गैस के लिए dH = dU + nR dT से C_p,m − C_v,m = R प्राप्त होता है; रुद्धोष्म प्रक्रम में nC_v dT = −P dV के समाकलन से TV^(γ−1) = नियतांक मिलता है।',
      rulesEn: 'Compare final temperature after adiabatic expansion from same (P₁, V₁) to same V₂: |w_rev| > |w_irrev| ⇒ T₂(rev) < T₂(irrev)! On a P–V plot, adiabatic curve is γ times steeper than isothermal: (dP/dV)_ad = γ(dP/dV)_iso.',
      rulesHi: 'समान (P₁, V₁) से समान V₂ तक रुद्धोष्म प्रसार में T₂(rev) < T₂(irrev) होता है! P–V ग्राफ में रुद्धोष्म वक्र समतापी से γ गुना अधिक तीव्र ढाल रखता है।',
      trickEn: 'Work magnitude ranking for expansion (V₁ → V₂): Isobaric > Isothermal Rev > Adiabatic Rev > Free Expansion (0); for compression (V₁ → V₂): Adiabatic Rev > Isothermal Rev > Isobaric!',
      trickHi: 'प्रसार में कार्य परिमाण: समदाबी > समतापी > रुद्धोष्म > मुक्त (0); संपीडन में क्रम उलट जाता है: रुद्धोष्म > समतापी > समदाबी!',
      trapEn: 'Using w = −nRT ln(V₂/V₁) for an IRREVERSIBLE isothermal process—for irreversible expansion against constant P_ext, ALWAYS use w = −P_ext(V₂ − V₁)! Also check IUPAC sign (+w on system)!',
      trapHi: 'अनुत्क्रमणीय समतापी प्रक्रम में भी −nRT ln(V₂/V₁) लगा देना—नियत बाह्य दाब पर हमेशा w = −P_ext(V₂ − V₁) उपयोग करें!',
      qEn: '[JEE Adv] 2 mol of an ideal monoatomic gas at 300 K and 10 atm expands adiabatically against a constant external pressure of 2 atm until mechanical equilibrium is reached. Calculate final temperature T₂ and work w (in terms of R).',
      qHi: '[JEE Adv] 300 K व 10 atm पर 2 मोल एकपरमाणुक आदर्श गैस 2 atm के नियत बाह्य दाब के विरुद्ध रुद्धोष्म रूप से साम्य तक फैलती है। अंतिम ताप T₂ व कार्य w (R के पदों में) ज्ञात करें।',
      sEn: 'Adiabatic ⇒ q = 0 ⇒ ΔU = w ⇒ nC_v(T₂ − T₁) = −P_ext(V₂ − V₁). Here C_v = 3R/2, P₁ = 10 atm, P₂ = P_ext = 2 atm. So (3/2)nR(T₂ − 300) = −2·nR(T₂/2 − 300/10) ⇒ 1.5(T₂ − 300) = −T₂ + 60 ⇒ 2.5 T₂ = 510 ⇒ T₂ = 204 K. w = nC_v(T₂ − 300) = 2(1.5R)(204 − 300) = −288 R.',
      sHi: 'q = 0 ⇒ nC_v(T₂ − T₁) = −P_ext(nRT₂/P₂ − nRT₁/P₁) ⇒ 1.5(T₂ − 300) = −(T₂ − 60) ⇒ T₂ = 204 K, तथा w = 2×(1.5R)×(−96) = −288 R।'
    },
    {
      re: /Enthalpy|Calorimetry|Hess|formation, combustion|Bond enthalpy|neutralisation|solution and hydration|phase transition|Kirchhoff/i,
      dgOverride: 'chem5_thermo_i2d',
      defEn: '<b>Enthalpy (H):</b> H = U + PV; at constant P, ΔH = q_p = ΔU + Δn_g RT. <b>Hess’s Law:</b> Δ_r H is independent of intermediate steps. <b>Kirchhoff’s Equation:</b> ΔH(T₂) = ΔH(T₁) + ΔC_p(T₂ − T₁).',
      defHi: '<b>एन्थैल्पी (H):</b> H = U + PV; ΔH = ΔU + Δn_g RT। <b>हेस का नियम:</b> अभिक्रिया एन्थैल्पी पथ से स्वतंत्र है। <b>किरचॉफ समीकरण:</b> ΔH(T₂) = ΔH(T₁) + ΔC_p(T₂ − T₁)।',
      physEn: 'Δ_f H° of elements in their reference state (C_graphite, O₂(g), Br₂(l), S₈(rhombic)) is zero by convention. Bond breaking is endothermic (+ve), so Δ_r H = ΣBE(reactants) − ΣBE(products) (for gaseous species).',
      physHi: 'मानक संदर्भ अवस्था में तत्वों की Δ_f H° शून्य ली जाती है। गैसीय अभिक्रियाओं में Δ_r H = ΣBE(अभिकारक) − ΣBE(उत्पाद) होता है।',
      fx: [['Enthalpy, Hess & Kirchhoff', 'एन्थैल्पी, हेस व किरचॉफ', 'ΔH = ΔU + Δn_g RT ; Δ_r H = ΣΔ_f H(P) − ΣΔ_f H(R) ; Δ_r H = ΣΔ_c H(R) − ΣΔ_c H(P)']],
      derivEn: 'Integrating d(Δ_r H)/dT = Δ_r C_p (since ∂H/∂T = C_p for products minus reactants) from T₁ to T₂ gives Δ_r H(T₂) − Δ_r H(T₁) = ∫Δ_r C_p dT.',
      derivHi: 'd(Δ_r H)/dT = Δ_r C_p का T₁ से T₂ तक समाकलन करने पर किरचॉफ समीकरण Δ_r H(T₂) = Δ_r H(T₁) + Δ_r C_p(T₂ − T₁) प्राप्त होता है।',
      rulesEn: 'Strong acid + strong base neutralisation Δ_neut H° = −57.3 kJ/mol (or −13.7 kcal/mol). Exception: HF gives MORE exothermic (~−68.6 kJ/mol) due to high hydration enthalpy of tiny F⁻!',
      rulesHi: 'प्रबल अम्ल + प्रबल क्षार उदासीनीकरण Δ_neut H° = −57.3 kJ/mol; पर HF (~−68.6 kJ/mol) अपवाद है क्योंकि F⁻ की जलयोजन ऊर्जा अत्यधिक होती है!',
      trickEn: 'Resonance Energy (RE) from combustion/hydrogenation: RE = Δ_c H°(calc, Kekulé) − Δ_c H°(obs, real) [or using Δ_f H°: |Δ_f H°(obs) − Δ_f H°(calc)|, benzene is ~150 kJ/mol MORE stable]!',
      trickHi: 'अनुनाद ऊर्जा (RE) = |ΔH_obs − ΔH_calc| (बेंजीन वास्तविक रूप में ~150 kJ/mol अधिक स्थायी होता है)!',
      trapEn: 'Reversing signs in Bond Enthalpy vs Enthalpy of Formation: Δ_r H = ΣΔ_f H(Products) − ΣΔ_f H(Reactants), BUT Δ_r H = ΣBE(Reactants) − ΣBE(Products) and ΣΔ_c H(Reactants) − ΣΔ_c H(Products)!',
      trapHi: 'Δ_f H में (उत्पाद − अभिकारक) होता है, पर बंध ऊर्जा (BE) व दहन एन्थैल्पी (Δ_c H) में (अभिकारक − उत्पाद) होता है—चिह्न न उलटें!',
      qEn: '[JEE Adv] Calculate the C–C bond enthalpy in ethane if Δ_f H°(C₂H₆, g) = −85 kJ/mol, Δ_sub H°(C, s) = 717 kJ/mol, BE(H–H) = 436 kJ/mol, and BE(C–H) = 413 kJ/mol.',
      qHi: '[JEE Adv] एथेन में C–C बंध एन्थैल्पी ज्ञात करें यदि Δ_f H°(C₂H₆, g) = −85, Δ_sub H°(C) = 717, BE(H–H) = 436, तथा BE(C–H) = 413 kJ/mol है।',
      sEn: 'Reaction: 2C(s) + 3H₂(g) → C₂H₆(g). Δ_f H° = 2Δ_sub H(C) + 3BE(H–H) − [BE(C–C) + 6·BE(C–H)]. Thus −85 = 2(717) + 3(436) − BE(C–C) − 6(413) = 1434 + 1308 − 2478 − BE(C–C) = 264 − BE(C–C) ⇒ BE(C–C) = 264 + 85 = 349 kJ/mol.',
      sHi: 'Δ_f H° = 2(717) + 3(436) − [BE(C–C) + 6(413)] ⇒ −85 = 264 − BE(C–C) ⇒ BE(C–C) = 349 kJ/mol।'
    },
    {
      re: /Entropy|Second and third|Gibbs|spontaneity|equilibrium constant|Temperature dependence/i,
      dgOverride: 'chem5_thermo_i2d',
      defEn: '<b>Entropy (S):</b> dS = δq_rev / T; Boltzmann S = k_B ln W. <b>Second Law:</b> ΔS_univ = ΔS_sys + ΔS_surr ≥ 0. <b>Gibbs Energy:</b> G = H − TS; ΔG = ΔH − TΔS; ΔG° = −RT ln K_eq.',
      defHi: '<b>एन्ट्रॉपी (S):</b> dS = δq_rev / T; बोल्ट्ज़मान S = k_B ln W। <b>द्वितीय नियम:</b> ΔS_univ ≥ 0। <b>गिब्स ऊर्जा:</b> ΔG = ΔH − TΔS; ΔG° = −RT ln K_eq।',
      physEn: 'ΔG represents maximum non-PV (useful) work extractable at constant T, P: −ΔG = w_non-PV,max. When ΔG < 0, process is spontaneous; ΔG = 0 is equilibrium.',
      physHi: 'नियत T व P पर −ΔG अधिकतम उपयोगी (अ-PV) कार्य के बराबर होता है। ΔG < 0 पर प्रक्रम स्वतः तथा ΔG = 0 पर साम्यावस्था होती है।',
      fx: [['Entropy, Gibbs & van ’t Hoff', 'एन्ट्रॉपी, गिब्स व वांट हॉफ', 'ΔS_gas = nC_v ln(T₂/T₁) + nR ln(V₂/V₁) ; ΔG° = −RT ln K ; ln(K₂/K₁) = (ΔH°/R)(1/T₁ − 1/T₂)']],
      derivEn: 'Combining ΔS_univ = ΔS_sys − ΔH_sys/T ≥ 0 at constant T, P gives −TΔS_univ = ΔH_sys − TΔS_sys = ΔG_sys ≤ 0. Setting ΔG = ΔG° + RT ln Q = 0 at equilibrium yields ΔG° = −RT ln K.',
      derivHi: 'नियत T, P पर ΔS_univ = ΔS_sys − ΔH_sys/T ≥ 0 को −T से गुणा करने पर ΔG = ΔH − TΔS ≤ 0 प्राप्त होता है।',
      rulesEn: 'Spontaneity quadrants: (ΔH < 0, ΔS > 0) ALWAYS spontaneous; (ΔH > 0, ΔS < 0) NEVER; (ΔH < 0, ΔS < 0) spontaneous at LOW T (< ΔH/ΔS); (ΔH > 0, ΔS > 0) spontaneous at HIGH T (> ΔH/ΔS)!',
      rulesHi: 'स्वतःप्रवर्तिता नियम: (−ΔH, +ΔS) हमेशा स्वतः; (+ΔH, −ΔS) कभी नहीं; (−ΔH, −ΔS) कम T पर; (+ΔH, +ΔS) उच्च T पर स्वतः!',
      trickEn: 'In an irreversible isothermal expansion of ideal gas into vacuum, ΔS_sys = nR ln(V₂/V₁) > 0 (since S is a state function!) and ΔS_surr = 0 (since q = 0), so ΔS_univ = nR ln(V₂/V₁) > 0!',
      trickHi: 'मुक्त प्रसार में भी ΔS_sys = nR ln(V₂/V₁) > 0 होता है (क्योंकि S अवस्था फलन है!), जबकि ΔS_surr = 0 होता है!',
      trapEn: 'Saying ΔS_sys = 0 for an adiabatic process—ONLY a REVERSIBLE adiabatic process has ΔS_sys = 0 (isentropic); an IRREVERSIBLE adiabatic process ALWAYS has ΔS_sys > 0!',
      trapHi: 'हर रुद्धोष्म प्रक्रम में ΔS_sys = 0 मान लेना—केवल उत्क्रमणीय रुद्धोष्म प्रक्रम समएन्ट्रॉपिक (ΔS = 0) होता है; अनुत्क्रमणीय में ΔS > 0 होता है!',
      qEn: '[JEE Adv] For a reaction at 300 K, ΔH° = −10 kJ/mol and ΔS° = −20 J/(mol·K). Find K_eq at 300 K and the crossover temperature above which the reaction becomes non-spontaneous (use R = 8.314 J/mol·K).',
      qHi: '[JEE Adv] 300 K पर ΔH° = −10 kJ/mol व ΔS° = −20 J/(mol·K) है। 300 K पर K_eq तथा वह संक्रमण ताप ज्ञात करें जिसके ऊपर अभिक्रिया अस्वतः हो जाती है।',
      sEn: 'ΔG° = −10000 − 300(−20) = −4000 J/mol. ln K = −ΔG°/(RT) = 4000 / (8.314 × 300) = 1.604 ⇒ K = e^1.604 ≈ 4.97. Crossover T = ΔH°/ΔS° = −10000 / (−20) = 500 K (non-spontaneous for T > 500 K).',
      sHi: 'ΔG° = −10000 + 6000 = −4000 J/mol ⇒ K = e^(4000 / 2494.2) ≈ 4.97। संक्रमण ताप T = ΔH°/ΔS° = 500 K (T > 500 K पर अस्वतः)।'
    }
  ];

  function matchBank(enTitle) {
    for (var i = 0; i < BANK.length; i++) if (BANK[i].re.test(enTitle)) return BANK[i];
    return BANK[1];
  }

  function upgradeSection(sec) {
    if (!sec || !sec.h) return sec;
    var enH = sec.h.en || '', hiH = sec.h.hi || enH;
    if (/30 Hard Practice Problems|Chapter practice exercise/i.test(enH)) return sec;
    var info = matchBank(enH), tEn = cleanTitle(enH), tHi = cleanTitle(hiH);
    var origEn = (sec.body && sec.body.en) || '', origHi = (sec.body && sec.body.hi) || origEn;

    function buildBody(isHi) {
      var L = function (e, h) { return isHi ? h : e; }, title = isHi ? tHi : tEn, orig = isHi ? origHi : origEn;
      var out = '<div class="part-topic" data-part-complete="1">';
      out += '<h3>1. ' + L('Introduction', 'Topic का परिचय (Introduction)') + '</h3><p>' + L('This topic covers <b>' + tEn + '</b> completely—from IUPAC sign conventions and PV integration to Hess’s law and Gibbs spontaneity.', 'इस टॉपिक में <b>' + tHi + '</b> की पूरी अवधारणा—IUPAC चिह्न परिपाटी, PV कार्य व हेस के नियम से लेकर गिब्स स्वतःप्रवर्तिता तक—शामिल है।') + '</p>';
      out += '<h3>2. ' + L('Basic Concept — From Scratch', 'Basic Concept – बिल्कुल शुरुआत से') + '</h3>' + orig;
      out += '<div class="def-box"><b>📘 3. ' + L('Definition & Key Terms', 'Definition और महत्वपूर्ण Terms') + ':</b> ' + L(info.defEn, info.defHi) + '</div>';
      out += '<h3>4. ' + L('Physical Meaning — What Really Happens', 'Physical Meaning – असल में क्या हो रहा है') + '</h3><p>' + L(info.physEn, info.physHi) + '</p>';
      out += '<h3>5. ' + L('Types / Classification', 'सभी प्रकार (Types / Classification)') + '</h3><ul><li>' + L('Reversible vs irreversible paths, isothermal/adiabatic/isobaric/isochoric regimes, and state vs path quantities in ' + title + '.', title + ' में उत्क्रमणीय/अनुत्क्रमणीय पथ तथा समतापी/रुद्धोष्म/समदाबी स्थितियाँ।') + '</li></ul>';
      out += '<h3>6. ' + L('All Necessary Formulas', 'सभी जरूरी Formulas') + '</h3><div class="fbox">' + info.fx.map(function (f) { return '<div class="frow"><div class="fl">' + L(f[0], f[1]) + '</div><div class="fx">' + f[2] + '</div></div>'; }).join('') + '</div>';
      out += '<h3>7. ' + L('Formula Derivation — Step by Step', 'Formula की Derivation – Step by Step') + '</h3><ol><li>' + L(info.derivEn, info.derivHi) + '</li></ol>';
      out += '<h3>8. ' + L('Rules & Conditions', 'सभी नियम और Conditions') + '</h3><ul><li>' + L(info.rulesEn, info.rulesHi) + '</li></ul>';
      out += '<h3>9. ' + L('2D Diagrams & Graphs', '2D Diagrams और Graphs') + '</h3><p>' + L('Use the interactive Thermodynamics & PV Process simulator below to compare reversible/irreversible paths and ΔG.', 'नीचे दिए गए इंटरैक्टिव ऊष्मागतिकी व PV प्रक्रम सिमुलेटर से वक्रों और ΔG की तुलना करें।') + '</p><div class="slot-2d"></div>';
      out += '<h3>11. ' + L('Solved Examples — Easy to Hard', 'Solved Examples – आसान से कठिन') + '</h3><article class="ex"><div class="exh"><b>' + L('Hard Solved Example', 'कठिन हल किया गया उदाहरण') + '</b><span class="pill">JEE Advanced / Olympiad</span></div><div class="exq">' + L(info.qEn, info.qHi) + '</div><div class="sol-l">' + L('Solution', 'हल') + '</div><div class="exa">' + L(info.sEn, info.sHi) + '</div></article>';
      out += '<h3>12. ' + L('Question Solving Methods', 'अलग-अलग Question Solving Methods') + '</h3><ol><li>' + L('Check whether process is reversible or irreversible first; apply IUPAC ΔU = q + w, then link ΔH = ΔU + Δn_g RT and ΔG = ΔH − TΔS.', 'पहले जाँचें कि प्रक्रम उत्क्रमणीय है या अनुत्क्रमणीय; फिर IUPAC चिह्न से ΔU = q + w, ΔH व ΔG ज्ञात करें।') + '</li></ol>';
      out += '<h3>13. ' + L('Special Cases & Short Tricks', 'Special Cases और Short Tricks') + '</h3><ul><li>' + L(info.trickEn, info.trickHi) + '</li></ul>';
      out += '<h3>14. ' + L('Common Mistakes & Conceptual Traps', 'Common Mistakes और Conceptual Traps') + '</h3><ul><li>' + L(info.trapEn, info.trapHi) + '</li></ul>';
      out += '<h3>15–17. ' + L('Practice Questions (Board + Level 1 Basic to Level 5 Mastery)', 'अभ्यास प्रश्न (Board + Level 1 से Level 5 Mastery तक)') + '</h3>';

      var fx0 = info.fx[0][2];
      var qs = [
        ['Level 1 · Basic', L('Calculate w when 2 mol of an ideal gas expands isothermally and reversibly from 10 L to 20 L at 300 K.', '300 K पर 2 मोल आदर्श गैस के 10 L से 20 L तक उत्क्रमणीय समतापी प्रसार में कार्य w ज्ञात करें।'), L('Use w = −2.303 nRT log₁₀(V₂/V₁).', 'w = −2.303 nRT log₁₀(V₂/V₁) लगाएँ।'), L('w = −2.303 × 2 × 8.314 × 300 × 0.3010 ≈ −3.46 kJ.', 'w ≈ −3.46 kJ (निकाय द्वारा किया गया कार्य)।')],
        ['Level 2 · Intermediate', L('For N₂(g) + 3H₂(g) → 2NH₃(g) at 298 K, ΔH = −92.4 kJ. Find ΔU.', '298 K पर N₂(g) + 3H₂(g) → 2NH₃(g) के लिए ΔH = −92.4 kJ है; ΔU ज्ञात करें।'), L('Find Δn_g = 2 − (1 + 3) = −2.', 'Δn_g = −2 का उपयोग करें।'), L('ΔU = ΔH − Δn_g RT = −92.4 − (−2)(8.314×10⁻³)(298) = −87.44 kJ.', 'ΔU = −87.44 kJ।')],
        ['Level 3 · JEE Main', L('[JEE Main] A reaction has ΔH = +35 kJ and ΔS = +70 J/K. Above what temperature is it spontaneous?', '[JEE Main] किसी अभिक्रिया के लिए ΔH = +35 kJ व ΔS = +70 J/K है। किस ताप से ऊपर यह स्वतः होगी?'), L('Set ΔG = ΔH − TΔS < 0.', 'ΔG = ΔH − TΔS < 0 रखें।'), L('T > ΔH/ΔS = 35000 / 70 = 500 K.', 'T > 500 K।')],
        ['Level 4 · JEE Advanced', L(info.qEn, info.qHi), L(info.trickEn, info.trickHi), L(info.sEn, info.sHi)],
        ['Level 5 · Mastery', L('[Olympiad] 1 mol ideal gas (C_v,m = 1.5R) goes from (300 K, 2 atm) to (600 K, 4 atm) reversibly. Calculate ΔS_sys.', '[Olympiad] 1 मोल आदर्श गैस (C_v,m = 1.5R) अवस्था (300 K, 2 atm) से (600 K, 4 atm) तक जाती है। ΔS_sys ज्ञात करें।'), L('Use ΔS = nC_p ln(T₂/T₁) − nR ln(P₂/P₁).', 'ΔS = nC_p ln(T₂/T₁) − nR ln(P₂/P₁) लगाएँ।'), L('C_p = 2.5R; ΔS = 2.5R ln 2 − R ln 2 = 1.5R ln 2 ≈ 8.64 J/K.', 'ΔS = 1.5R ln 2 ≈ 8.64 J/K।')],
        ['Board Level', L('State and derive the core thermodynamic relation for ' + tEn + ': ' + fx0, tHi + ' के मुख्य ऊष्मागतिकी संबंध (' + fx0 + ') को व्युत्पन्न करें।'), L(info.defEn, info.defHi), L(info.derivEn, info.derivHi)]
      ];
      qs.forEach(function (lv, qi) {
        out += '<article class="practice-question" data-level="' + lv[0] + '"><h4>' + L('Question ', 'प्रश्न ') + (qi + 1) + ' · ' + lv[0] + '</h4><p>' + lv[1] + '</p>' +
          '<details><summary>' + L('Reveal hint', 'संकेत देखें') + '</summary><p>' + lv[2] + '</p></details>' +
          '<details><summary>' + L('Reveal step-by-step solution', 'उत्तर व विधि देखें') + '</summary><p>' + lv[3] + '</p></details></article>';
      });
      out += '<h3>18. ' + L('Topic Summary & Revision Notes', 'Topic का Summary और Revision Notes') + '</h3><div class="good notes-only"><ul><li>' + L(info.defEn, info.defHi) + '</li><li><b>' + L('Key Formula:', 'मुख्य सूत्र:') + '</b> ' + fx0 + '</li></ul></div></div>';
      return out;
    }

    return { h: sec.h, dg: info.dgOverride || sec.dg || null, d3: null, cap: sec.cap || { en: tEn, hi: tHi }, cap3: null, body: { en: buildBody(false), hi: buildBody(true) } };
  }

  var ch = CH.filter(function (c) { return c.id === 'chemistry-thermodynamics'; })[0];
  if (ch && Array.isArray(ch.sections)) ch.sections = ch.sections.map(upgradeSection);
})();
