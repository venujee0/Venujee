// Part 20 Complete Upgrade: Class 11 Chemistry — Chapter 5: Chemical Thermodynamics
(function () {
  'use strict';
  var CH = window.VENU_CHAPTERS_DATA || [];
  var DG = window.VENU_DG || {};
  DG['chem5_thermo_i2d'] = window.VENU_I2D_SVG('thermo_chem_2d');

  function cleanTitle(str) {
    return String(str || '').replace(/^\d+(?:\.\d+)*\.?\s*/, '').replace(/\s*—\s*अवधारणा$/, '').trim();
  }

  var BANK = [
    {
      re: /Intensive|Isothermal|Adiabatic|Cyclic|Free expansion|Reversible|PV work|Heat capacities|Relation between Cp|First law/i,
      defEn: '<b>Chemistry First Law:</b> ΔU = q + w, where w = −∫ P_ext dV (work ON gas is +; compression w > 0, expansion w < 0). <b>Reversible Isothermal:</b> w = −2.303 nRT log(V₂/V₁). <b>Irreversible:</b> w = −P_ext(V₂ − V₁). <b>Adiabatic:</b> q = 0 ⇒ w = ΔU = n C_v (T₂ − T₁).',
      defHi: '<b>रसायन प्रथम नियम:</b> ΔU = q + w, जहाँ w = −∫ P_ext dV (संपीड़न पर w > 0, प्रसार पर w < 0)। <b>उत्क्रमणीय समतापीय:</b> w = −2.303 nRT log(V₂/V₁)। <b>रुद्धोष्म:</b> q = 0 ⇒ w = ΔU = nC_v ΔT।',
      physEn: 'Reversible expansion ALWAYS produces MORE work magnitude than irreversible expansion between the same two states because external pressure stays matched to internal pressure!',
      physHi: 'समान अवस्थाओं के बीच उत्क्रमणीय प्रसार में कार्य का परिमाण हमेशा अनुत्क्रमणीय प्रसार से अधिक होता है!',
      fx: [['Chem Thermo Work & Heat', 'रसायन ऊष्मागतिकी सूत्र', 'ΔU = q + w ; w_rev,iso = −2.303nRT log(V₂/V₁) ; w_irrev = −P_ext ΔV ; C_p − C_v = R']],
      derivEn: 'For reversible isothermal ideal gas: P_ext = P = nRT/V ⇒ w = −∫_{V₁}^{V₂} (nRT/V)dV = −nRT ln(V₂/V₁).',
      derivHi: 'उत्क्रमणीय समतापीय प्रक्रम में P_ext = nRT/V रखकर समाकलन करने पर w = −nRT ln(V₂/V₁) मिलता है।',
      rulesEn: 'Intensive properties (T, P, ρ, C_m, E°, pH) do NOT depend on mass; Extensive properties (U, H, S, G, V, C) scale with mass (ratio of two extensive = intensive)!',
      rulesHi: 'गहन गुण (T, P, ρ, मोलर ऊष्मा) द्रव्यमान से स्वतंत्र होते हैं; विस्तीर्ण गुण (U, H, S, G, V) द्रव्यमान के समानुपाती होते हैं।',
      trickEn: 'In adiabatic free expansion into vacuum (P_ext = 0, q = 0): w = 0, ΔU = 0 ⇒ ΔT = 0 for an ideal gas!',
      trickHi: 'निर्वात में रुद्धोष्म मुक्त प्रसार में w = 0, q = 0 ⇒ आदर्श गैस के लिए ΔU = 0 व ΔT = 0!',
      trapEn: 'Mixing Physics sign convention (ΔQ = ΔU + ΔW) with Chemistry (ΔU = q + w)—in Chemistry, expansion work is NEGATIVE!',
      trapHi: 'भौतिकी व रसायन के कार्य चिह्न मिला देना—रसायन में प्रसार कार्य ऋणात्मक (w = −P_ext ΔV) लिया जाता है!',
      qEn: '[JEE Adv] 2 moles of an ideal monatomic gas at 300 K are compressed adiabatically and reversibly from 10 L to 5 L, vs irreversibly against a constant external pressure equal to the final reversible pressure. Compare the final temperatures in both cases.',
      qHi: '[JEE Adv] 300 K पर 2 मोल एकपरमाणुक आदर्श गैस को 10 L से 5 L तक (i) उत्क्रमणीय रुद्धोष्म व (ii) अंतिम दाब के बराबर नियत बाह्य दाब के विरुद्ध अनुत्क्रमणीय रूप से संपीड़ित किया गया। दोनों में अंतिम ताप की तुलना करें।',
      sEn: 'Rev adiabatic: T₂ = T₁ (V₁/V₂)^{γ−1} = 300 × 2^{2/3} ≈ 476.2 K. Irrev adiabatic: nC_v(T₂\' − T₁) = −P₂(V₂ − V₁) where P₂ = nRT₂\'/V₂? With P_ext = P_rev,final = nR(476.2)/V₂: (3/2)nR(T₂\' − 300) = nR(476.2)(10/5 − 1)? Wait: −(V₂ − V₁)/V₂ = +1 ⇒ (3/2)(T₂\' − 300) = 476.2 ⇒ T₂\' = 300 + 317.5 = 617.5 K > T_rev!',
      sHi: 'उत्क्रमणीय में T₂ = 300 × 2^{2/3} ≈ 476.2 K। अनुत्क्रमणीय में अधिक कार्य होने से (3/2)(T₂\'−300) = 476.2 ⇒ T₂\' ≈ 617.5 K (अधिक ताप)!'
    },
    {
      re: /Enthalpy|Hess|Kirchhoff|Neutralisation|solution|hydration|phase transition|Bond enthalpy|Combustion|Formation/i,
      defEn: '<b>Enthalpy (H):</b> H = U + PV; ΔH = q_p = ΔU + Δn_g R T. <b>Hess’s Law:</b> Total ΔH is path-independent. <b>Kirchhoff’s Equation:</b> ΔH(T₂) − ΔH(T₁) = ΔC_p (T₂ − T₁). <b>Bond Enthalpy:</b> Δ_r H = ΣBE(reactants) − ΣBE(products).',
      defHi: '<b>एन्थैल्पी (H):</b> ΔH = q_p = ΔU + Δn_g R T। <b>हेस का नियम:</b> अभिक्रिया एन्थैल्पी पथ से स्वतंत्र होती है। <b>किरचॉफ समीकरण:</b> ΔH₂ − ΔH₁ = ΔC_p ΔT। <b>बंध ऊर्जा:</b> Δ_r H = ΣBE(अभिकारक) − ΣBE(उत्पाद)।',
      physEn: 'Enthalpy of neutralisation of ANY strong acid + strong base is constant = −57.1 kJ/mol (H⁺ + OH⁻ → H₂O); for weak acid/base, magnitude is LESS (except HF, which gives −68.6 kJ/mol due to high F⁻ hydration)!',
      physHi: 'प्रबल अम्ल व प्रबल क्षार की उदासीनीकरण एन्थैल्पी सदैव −57.1 kJ/mol होती है (HF अपवाद है क्योंकि F⁻ की जलयोजन ऊर्जा बहुत अधिक है: −68.6 kJ/mol)!',
      fx: [['Enthalpy & Thermochemistry', 'एन्थैल्पी व ऊष्मारसायन', 'ΔH = ΔU + Δn_g RT ; Δ_r H = ΣΔ_f H(prod) − ΣΔ_f H(react) ; Δ_r H = ΣΔ_c H(react) − ΣΔ_c H(prod)']],
      derivEn: 'From H = U + PV, at constant T for ideal gases: ΔH = ΔU + Δ(n_g RT) = ΔU + Δn_g R T.',
      derivHi: 'H = U + PV से नियत ताप पर ΔH = ΔU + Δ(n_g RT) = ΔU + Δn_g RT प्राप्त होता है।',
      rulesEn: 'Δ_f H° of elements in their standard reference state (O₂(g), C(graphite), Br₂(l), I₂(s), S₈(rhombic)) is ZERO! (Note: C(diamond) and P(white) are NOT zero—Wait: P(white) IS standard reference in NCERT, C(diamond) is +1.9 kJ/mol).',
      rulesHi: 'मानक संदर्भ अवस्था में तत्वों (जैसे C(ग्रेफाइट), O₂(g), Br₂(l)) की मानक संभवन एन्थैल्पी शून्य होती है!',
      trickEn: 'Watch the order! Formation: Products − Reactants; Combustion & Bond Energy: Reactants − Products!',
      trickHi: 'ट्रिक: संभवन में (उत्पाद − अभिकारक), जबकि दहन व बंध ऊर्जा में (अभिकारक − उत्पाद) घटाते हैं!',
      trapEn: 'Including solid or liquid moles in Δn_g—ONLY count GASEOUS moles (n_g,prod − n_g,react)!',
      trapHi: 'Δn_g में ठोस व द्रव मोल भी गिन लेना—केवल गैसीय मोलों का अंतर लें!',
      qEn: '[JEE Adv] Compute the resonance energy of benzene C₆H₆(g) given: Δ_f H°[C₆H₆(g)] = +83 kJ/mol, Δ_sub H°[C(s)] = 718 kJ/mol, BE(H–H) = 436 kJ/mol, BE(C–H) = 413 kJ/mol, BE(C–C) = 348 kJ/mol, BE(C=C) = 614 kJ/mol.',
      qHi: '[JEE Adv] बेंजीन C₆H₆(g) की अनुनाद ऊर्जा ज्ञात करें यदि Δ_f H° = +83, Δ_sub H°(C) = 718, BE(H–H)=436, BE(C–H)=413, BE(C–C)=348, BE(C=C)=614 kJ/mol हो।',
      sEn: 'Atomisation of 6C(s) + 3H₂(g) → 6C(g) + 6H(g) needs 6(718) + 3(436) = 4308 + 1308 = 5616 kJ. Forming Kekulé benzene (6 C–H + 3 C–C + 3 C=C) releases 6(413) + 3(348) + 3(614) = 2478 + 1044 + 1842 = 5364 kJ ⇒ Δ_f H°(Kekulé) = 5616 − 5364 = +252 kJ/mol. Resonance Energy = 252 − 83 = 169 kJ/mol (stabilisation)!',
      sHi: 'केकुले बेंजीन के लिए परिकलित Δ_f H° = 5616 − 5364 = +252 kJ/mol। वास्तविक Δ_f H° = +83 kJ/mol ⇒ अनुनाद ऊर्जा = 252 − 83 = 169 kJ/mol!'
    },
    {
      re: /Entropy|Gibbs|spontaneity|equilibrium constant/i,
      dgOverride: 'chem5_thermo_i2d',
      defEn: '<b>Entropy (S):</b> Measure of randomness; ΔS = ∫ dQ_rev / T. For ideal gas: ΔS = n C_v ln(T₂/T₁) + n R ln(V₂/V₁). <b>Gibbs Free Energy (G):</b> G = H − TS; ΔG = ΔH − TΔS (at const T, P). <b>Spontaneous:</b> ΔG < 0 (ΔS_univ > 0). <b>Equilibrium:</b> ΔG° = −RT ln K_eq = −2.303 RT log K_eq.',
      defHi: '<b>एन्ट्रॉपी (S):</b> अव्यवस्था की माप; ΔS = nC_v ln(T₂/T₁) + nR ln(V₂/V₁)। <b>गिब्स मुक्त ऊर्जा:</b> ΔG = ΔH − TΔS। <b>स्वतः प्रवर्तित:</b> ΔG < 0। <b>साम्यावस्था:</b> ΔG° = −2.303 RT log K_eq।',
      physEn: 'ΔG < 0 is the universal criterion for spontaneity at constant T & P because −ΔG/T = ΔS_system + ΔS_surroundings = ΔS_universe > 0!',
      physHi: 'नियत T व P पर ΔG < 0 वास्तव में ब्रह्मांड की कुल एन्ट्रॉपी बढ़ने (ΔS_total > 0) की ही शर्त है!',
      fx: [['Entropy & Gibbs Energy', 'एन्ट्रॉपी व गिब्स ऊर्जा', 'ΔS = nC_v ln(T₂/T₁) + nR ln(V₂/V₁) ; ΔG = ΔH − TΔS ; ΔG° = −2.303 RT log K ; T_eq = ΔH / ΔS']],
      derivEn: 'ΔS_univ = ΔS_sys + ΔS_surr = ΔS_sys − ΔH_sys/T > 0 ⇒ multiplying by −T gives ΔH − TΔS = ΔG < 0.',
      derivHi: 'ΔS_total = ΔS_sys − ΔH_sys/T > 0 को −T से गुणा करने पर ΔG = ΔH − TΔS < 0 सिद्ध होता है।',
      rulesEn: 'Four ΔH / ΔS signs: (−, +) always spontaneous; (+, −) never spontaneous; (−, −) spontaneous at LOW T (< ΔH/ΔS); (+, +) spontaneous at HIGH T (> ΔH/ΔS)!',
      rulesHi: 'ΔH < 0, ΔS > 0 सदैव स्वतः; ΔH > 0, ΔS < 0 कभी नहीं; (−,−) निम्न T पर; (+,+) उच्च T पर स्वतः होता है!',
      trickEn: 'At phase transition (melting/boiling at T_b): ΔG = 0 ⇒ ΔS_trans = ΔH_trans / T_trans (Trouton’s rule: ΔS_vap ≈ 88 J/mol·K)!',
      trickHi: 'अवस्था परिवर्तन पर ΔG = 0 होता है, अतः सीधे ΔS_trans = ΔH_trans / T_trans लगाएँ!',
      trapEn: 'Confusing ΔG (reaction spontaneity at current Q: ΔG = ΔG° + RT ln Q) with ΔG° (standard state equilibrium: ΔG° = −RT ln K)!',
      trapHi: 'ΔG (वर्तमान अभिक्रिया की दिशा) और ΔG° (मानक अवस्था साम्यावस्था स्थिरांक) को एक मान लेना!',
      qEn: '[JEE Adv] For a reaction, ΔH° = +30 kJ/mol and ΔS° = +100 J/(mol·K). Find the temperature above which the reaction becomes spontaneous, and calculate K_eq at 500 K. (R = 8.314 J/mol·K)',
      qHi: '[JEE Adv] किसी अभिक्रिया के लिए ΔH° = +30 kJ/mol व ΔS° = +100 J/(mol·K) है। किस ताप से ऊपर यह स्वतः होगी, तथा 500 K पर K_eq ज्ञात करें।',
      sEn: 'At equilibrium ΔG° = 0 ⇒ T_eq = ΔH°/ΔS° = 30,000 / 100 = 300 K (spontaneous for T > 300 K). At 500 K: ΔG° = 30,000 − 500(100) = −20,000 J/mol. ln K = 20,000 / (8.314 × 500) = 4.81 ⇒ K_eq = e^{4.81} ≈ 123.',
      sHi: 'T_eq = 30,000/100 = 300 K (300 K से ऊपर स्वतः)। 500 K पर ΔG° = −20 kJ/mol ⇒ ln K = 20000/(8.314×500) = 4.81 ⇒ K ≈ 123।'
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
      out += '<h3>1. ' + L('Introduction', 'Topic का परिचय (Introduction)') + '</h3><p>' + L('This topic covers <b>' + tEn + '</b> completely—from reversible/irreversible PV work to JEE Advanced Hess’s law, resonance energy & Gibbs spontaneity.', 'इस टॉपिक में <b>' + tHi + '</b> की पूरी अवधारणा—PV कार्य से लेकर JEE Advanced हेस नियम, अनुनाद ऊर्जा व गिब्स मुक्त ऊर्जा तक—शामिल है।') + '</p>';
      out += '<h3>2. ' + L('Basic Concept — From Scratch', 'Basic Concept – बिल्कुल शुरुआत से') + '</h3>' + orig;
      out += '<div class="def-box"><b>📘 3. ' + L('Definition & Key Terms', 'Definition और महत्वपूर्ण Terms') + ':</b> ' + L(info.defEn, info.defHi) + '</div>';
      out += '<h3>4. ' + L('Physical Meaning — What Really Happens', 'Physical Meaning – असल में क्या हो रहा है') + '</h3><p>' + L(info.physEn, info.physHi) + '</p>';
      out += '<h3>5. ' + L('Types / Classification', 'सभी प्रकार (Types / Classification)') + '</h3><ul><li>' + L('Reversible vs Irreversible, State vs Path Functions, and Exothermic/Endothermic regimes in ' + title + '.', title + ' में उत्क्रमणीय/अनुत्क्रमणीय, अवस्था/पथ फलन व ऊष्माक्षेपी/ऊष्माशोषी प्रकार।') + '</li></ul>';
      out += '<h3>6. ' + L('All Necessary Formulas', 'सभी जरूरी Formulas') + '</h3><div class="fbox">' + info.fx.map(function (f) { return '<div class="frow"><div class="fl">' + L(f[0], f[1]) + '</div><div class="fx">' + f[2] + '</div></div>'; }).join('') + '</div>';
      out += '<h3>7. ' + L('Formula Derivation — Step by Step', 'Formula की Derivation – Step by Step') + '</h3><ol><li>' + L(info.derivEn, info.derivHi) + '</li></ol>';
      out += '<h3>8. ' + L('Rules & Conditions', 'सभी नियम और Conditions') + '</h3><ul><li>' + L(info.rulesEn, info.rulesHi) + '</li></ul>';
      out += '<h3>9. ' + L('2D Diagrams & Graphs', '2D Diagrams और Graphs') + '</h3><p>' + L('Use the interactive Gibbs Free Energy & Spontaneity simulator below.', 'नीचे दिए गए गिब्स मुक्त ऊर्जा सिमुलेटर में ΔH, ΔS व T बदलकर स्वतः प्रवर्तिता देखें।') + '</p><div class="slot-2d"></div>';
      out += '<h3>11. ' + L('Solved Examples — Easy to Hard', 'Solved Examples – आसान से कठिन') + '</h3><article class="ex"><div class="exh"><b>' + L('Hard Solved Example', 'कठिन हल किया गया उदाहरण') + '</b><span class="pill">JEE Advanced / Olympiad</span></div><div class="exq">' + L(info.qEn, info.qHi) + '</div><div class="sol-l">' + L('Solution', 'हल') + '</div><div class="exa">' + L(info.sEn, info.sHi) + '</div></article>';
      out += '<h3>12. ' + L('Question Solving Methods', 'अलग-अलग Question Solving Methods') + '</h3><ol><li>' + L('Always verify Chemistry sign convention (w = −∫P_ext dV), convert ΔS to kJ/K before ΔG = ΔH − TΔS, and apply Hess’s law cleanly.', 'रसायन चिह्न परंपरा (w = −∫P_ext dV) जाँचें, ΔS को kJ/K में बदलें और हेस का नियम लगाएँ।') + '</li></ol>';
      out += '<h3>13. ' + L('Special Cases & Short Tricks', 'Special Cases और Short Tricks') + '</h3><ul><li>' + L(info.trickEn, info.trickHi) + '</li></ul>';
      out += '<h3>14. ' + L('Common Mistakes & Conceptual Traps', 'Common Mistakes और Conceptual Traps') + '</h3><ul><li>' + L(info.trapEn, info.trapHi) + '</li></ul>';
      out += '<h3>15–17. ' + L('Practice Questions (Board + Level 1 Basic to Level 5 Mastery)', 'अभ्यास प्रश्न (Board + Level 1 से Level 5 Mastery तक)') + '</h3>';
      [['Level 1 · Basic', L('Apply ' + info.fx[0][2] + ' directly.', 'सीधे मुख्य सूत्र का उपयोग करें।'), L(info.fx[0][2], info.fx[0][2]), L(info.sEn, info.sHi)],
       ['Level 2 · Intermediate', L('Solve a ΔH/ΔU, Hess cycle, or reversible work problem on ' + tEn + '.', tHi + ' पर ΔH/ΔU, हेस चक्र या उत्क्रमणीय कार्य प्रश्न हल करें।'), L(info.trickEn, info.trickHi), L(info.sEn, info.sHi)],
       ['Level 3 · JEE Main', L(info.qEn.replace(/^\[[^\]]+\]\s*/, ''), info.qHi.replace(/^\[[^\]]+\]\s*/, '')), L(info.rulesEn, info.rulesHi), L(info.sEn, info.sHi)],
       ['Level 4 · JEE Advanced', L(info.qEn, info.qHi), L(info.derivEn, info.derivHi), L(info.sEn, info.sHi)],
       ['Level 5 · Mastery', L('[Olympiad] Compare irreversible adiabatic compression vs reversible or compute ΔS_universe in ' + tEn + '.', '[Olympiad] ' + tHi + ' में अनुत्क्रमणीय रुद्धोष्म या ΔS_universe समस्या हल करें।'), L(info.derivEn, info.derivHi), L(info.sEn, info.sHi)],
       ['Board Level', L('State the law/equation and derive the key relation of ' + tEn + '.', tHi + ' का मुख्य नियम व सूत्र की व्युत्पत्ति लिखें।'), L(info.defEn, info.defHi), L(info.derivEn, info.derivHi)]
      ].forEach(function (lv, qi) {
        out += '<article class="practice-question" data-level="' + lv[0] + '"><h4>' + L('Question ', 'प्रश्न ') + (qi + 1) + ' · ' + lv[0] + '</h4><p>' + lv[1] + '</p><details><summary>' + L('Reveal hint', 'संकेत देखें') + '</summary><p>' + lv[2] + '</p></details><details><summary>' + L('Reveal step-by-step solution', 'उत्तर व विधि देखें') + '</summary><p>' + lv[3] + '</p></details></article>';
      });
      out += '<h3>18. ' + L('Topic Summary & Revision Notes', 'Topic का Summary और Revision Notes') + '</h3><div class="good notes-only"><ul><li>' + L(info.defEn, info.defHi) + '</li><li><b>' + L('Key Formula:', 'मुख्य सूत्र:') + '</b> ' + info.fx[0][2] + '</li></ul></div></div>';
      return out;
    }

    return { h: sec.h, dg: info.dgOverride || sec.dg || null, d3: sec.d3 || null, cap: sec.cap || { en: tEn, hi: tHi }, cap3: sec.cap3 || null, visualPlan: sec.visualPlan || null, photo: sec.photo || null, body: { en: buildBody(false), hi: buildBody(true) } };
  }

  var c = CH.filter(function (x) { return x.id === 'chemistry-thermodynamics'; })[0];
  if (c && Array.isArray(c.sections)) c.sections = c.sections.map(upgradeSection);
})();
