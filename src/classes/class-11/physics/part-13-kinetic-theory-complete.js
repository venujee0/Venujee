// Part 13 Complete Upgrade: Class 11 Physics — Chapter 12: Kinetic Theory
(function () {
  'use strict';
  var CH = window.VENU_CHAPTERS_DATA || [];
  var DG = window.VENU_DG || {};
  DG['phys12_maxwell_i2d'] = '<div class="i2d" data-i2d="maxwell_2d"></div>';

  function cleanTitle(str) {
    return String(str || '').replace(/^\d+(?:\.\d+)*\.?\s*/, '').replace(/\s*—\s*अवधारणा$/, '').trim();
  }

  var BANK = [
    {
      re: /Perfect gas and ideal gas|Equation of state|Work done in compressing|Avogadro|Microscopic model/i,
      defEn: '<b>Ideal Gas Equation:</b> P V = n R T = N k_B T = (ρ R T)/M₀, where R = 8.314 J/(mol·K), k_B = R/N_A = 1.38 × 10⁻²³ J/K, N_A = 6.022 × 10²³ mol⁻¹.',
      defHi: '<b>आदर्श गैस समीकरण:</b> P V = n R T = N k_B T = (ρ R T)/M₀, जहाँ R = 8.314 J/(mol·K) व k_B = 1.38 × 10⁻²³ J/K।',
      physEn: 'Real gases behave like an ideal gas at LOW pressure and HIGH temperature where molecular volume and intermolecular attraction become negligible.',
      physHi: 'कम दाब और उच्च तापमान पर वास्तविक गैसें आदर्श गैस जैसा व्यवहार करती हैं क्योंकि अणुओं का आयतन व आकर्षण नगण्य हो जाता है।',
      fx: [['Ideal Gas Laws', 'आदर्श गैस समीकरण', 'PV = nRT = Nk_B T ; P = ρRT/M₀ ; P₁V₁/T₁ = P₂V₂/T₂']],
      derivEn: 'Combining Boyle’s (PV=const), Charles’ (V∝T), and Avogadro’s (V∝n) laws gives PV = nRT.',
      derivHi: 'बॉयल, चार्ल्स व आवोगाद्रो के नियमों को मिलाने पर PV = nRT प्राप्त होता है।',
      rulesEn: 'In gas-mixing problems with no chemical reaction, total moles n = n₁ + n₂ and total internal energy U = U₁ + U₂ are conserved!',
      rulesHi: 'बिना रासायनिक अभिक्रिया के गैस मिश्रण में कुल मोल n = n₁ + n₂ व कुल आंतरिक ऊर्जा U = U₁ + U₂ संरक्षित रहते हैं!',
      trickEn: 'When two vessels (P₁,V₁,T₁) and (P₂,V₂,T₂) are connected adiabatically, final temperature is T_f = (P₁V₁ + P₂V₂)/(n₁ + n₂)R if γ₁ = γ₂!',
      trickHi: 'समान परमाणुता वाली दो गैसों को रुद्धोष्म रूप से मिलाने पर T_f = (n₁T₁ + n₂T₂)/(n₁ + n₂)!',
      trapEn: 'Using °C instead of Kelvin in PV = nRT!',
      trapHi: 'PV = nRT में तापमान °C में रख देना—हमेशा केल्विन (K) का प्रयोग करें!',
      qEn: '[JEE Adv] Two vessels of volumes V₁ and V₂ contain the same ideal gas at pressures P₁, P₂ and temperatures T₁, T₂. They are connected by a narrow tube and reach a common equilibrium temperature T and pressure P. If the whole system is thermally insulated, find T and P.',
      qHi: '[JEE Adv] V₁ व V₂ आयतन के दो ऊष्मारोधी पात्रों में समान आदर्श गैस (P₁,T₁) व (P₂,T₂) पर है। उन्हें जोड़ने पर अंतिम संतुलन ताप T और दाब P ज्ञात करें।',
      sEn: 'Total moles n = P₁V₁/(RT₁) + P₂V₂/(RT₂). Adiabatic & zero work ⇒ ΔU = 0 ⇒ n₁T₁ + n₂T₂ = (n₁ + n₂)T ⇒ T = T₁T₂(P₁V₁ + P₂V₂) / (P₁V₁T₂ + P₂V₂T₁), and P = (nRT)/(V₁ + V₂) = (P₁V₁ + P₂V₂)/(V₁ + V₂)!',
      sHi: 'ऊष्मारोधी व नियत कुल आयतन से ΔU = 0 ⇒ P(V₁+V₂) = P₁V₁ + P₂V₂ ⇒ P = (P₁V₁ + P₂V₂)/(V₁ + V₂) तथा T = T₁T₂(P₁V₁+P₂V₂)/(P₁V₁T₂+P₂V₂T₁)।'
    },
    {
      re: /Kinetic theory|Assumptions|Molecular motion|Pressure of an ideal gas|Kinetic interpretation|Root-mean-square|Average kinetic energy|Most probable|Molecular collisions/i,
      dgOverride: 'phys12_maxwell_i2d',
      defEn: '<b>Kinetic Pressure:</b> P = (1/3) ρ v_rms² = (2/3) (E_trans / V). <b>Three Speeds:</b> v_rms = √(3RT/M₀), v_avg = √(8RT/πM₀), v_mp = √(2RT/M₀). <b>Translational KE:</b> (3/2) k_B T per molecule, (3/2) R T per mole.',
      defHi: '<b>गैस दाब:</b> P = (1/3) ρ v_rms²। <b>तीन चालें:</b> v_rms = √(3RT/M₀), v_avg = √(8RT/πM₀), v_mp = √(2RT/M₀)। <b>औसत स्थानांतरीय KE:</b> (3/2)k_B T प्रति अणु।',
      physEn: 'Average translational kinetic energy of a gas molecule depends ONLY on absolute temperature T—independent of molecular mass or gas type!',
      physHi: 'गैस अणु की औसत स्थानांतरीय गतिज ऊर्जा केवल परम ताप T पर निर्भर करती है—गैस के द्रव्यमान या प्रकार से स्वतंत्र!',
      fx: [['Kinetic Pressure & Speeds', 'अणुगति दाब व चालें', 'P = (1/3)ρ v_rms² ; v_mp : v_avg : v_rms = √2 : √(8/π) : √3 = 1 : 1.128 : 1.224']],
      derivEn: 'Elastic wall impacts of N molecules in box L: Δp_x = 2mv_x, collision frequency v_x/(2L) ⇒ F_x = Σ m v_x² / L ⇒ P = (N m / V) ⟨v_x²⟩ = (1/3) ρ v_rms².',
      derivHi: 'दीवार से प्रत्यास्थ टक्करों से P = (Nm/V)⟨v_x²⟩ और समदैशिकता ⟨v_x²⟩ = v_rms²/3 से P = (1/3)ρ v_rms² सिद्ध होता है।',
      rulesEn: 'v_rms > v_avg > v_mp ALWAYS at any temperature T > 0.',
      rulesHi: 'किसी भी ताप पर हमेशा v_rms > v_avg > v_mp होता है।',
      trickEn: 'Speed of sound in gas v_s = √(γRT/M₀); compare with v_rms = √(3RT/M₀) ⇒ v_s / v_rms = √(γ / 3)!',
      trickHi: 'गैस में ध्वनि की चाल v_s = √(γRT/M₀) और v_rms का अनुपात हमेशा √(γ/3) होता है!',
      trapEn: 'Saying lighter and heavier gases at the same T have the same v_rms—they have the same KE, so lighter gas moves FASTER (v_rms ∝ 1/√M₀)!',
      trapHi: 'समान ताप पर हल्की व भारी गैस की v_rms समान मान लेना—उनकी KE समान होती है, चाल v_rms ∝ 1/√M₀ से हल्की गैस तेज़ चलती है!',
      qEn: '[JEE Adv] A vessel contains a mixture of 1 mole of O₂ (M = 32) and 2 moles of He (M = 4) at temperature T. Find the ratio of v_rms of He to O₂, and the ratio of average translational kinetic energy per molecule.',
      qHi: '[JEE Adv] किसी पात्र में T ताप पर 1 मोल O₂ (M=32) व 2 मोल He (M=4) का मिश्रण है। He व O₂ की v_rms का अनुपात और प्रति अणु औसत स्थानांतरीय KE का अनुपात ज्ञात करें।',
      sEn: 'v_rms(He)/v_rms(O₂) = √(M_O₂ / M_He) = √(32/4) = √8 = 2√2. Average translational KE per molecule = (3/2) k_B T is identical for both ⇒ ratio = 1 : 1!',
      sHi: 'v_rms(He)/v_rms(O₂) = √(32/4) = 2√2। प्रति अणु औसत स्थानांतरीय गतिज ऊर्जा (3/2)k_B T दोनों के लिए समान है, अतः अनुपात = 1 : 1।'
    },
    {
      re: /Degrees of freedom|Law of equipartition|Specific heats of gases|Mean free path|Heat capacities, gamma/i,
      dgOverride: 'phys12_maxwell_i2d',
      defEn: '<b>Equipartition of Energy:</b> Each quadratic degree of freedom (f) carries ½ k_B T per molecule (½ RT per mole). <b>Heat Capacities:</b> C_v = (f/2)R, C_p = (f/2 + 1)R, γ = 1 + 2/f. <b>Mean Free Path:</b> λ = 1 / (√2 π d² n), where n = N/V = P/(k_B T).',
      defHi: '<b>ऊर्जा समविभाजन नियम:</b> प्रत्येक स्वातंत्र्य कोटि (f) में ½ k_B T ऊर्जा होती है। <b>विशिष्ट ऊष्माएँ:</b> C_v = (f/2)R, C_p = (f/2 + 1)R, γ = 1 + 2/f। <b>माध्य मुक्त पथ:</b> λ = 1 / (√2 π d² n)।',
      physEn: 'At room temperature: Monatomic f = 3 (γ = 5/3 = 1.67); Diatomic rigid f = 5 (γ = 7/5 = 1.40); Non-linear polyatomic f = 6 (γ = 4/3 = 1.33). Vibrational modes activate at high T (+2 per mode)!',
      physHi: 'सामान्य ताप पर: एकपरमाणुक f = 3 (γ = 1.67), द्विपरमाणुक f = 5 (γ = 1.40), बहुपरमाणुक अरेखीय f = 6 (γ = 1.33)। उच्च ताप पर कंपन कोटियाँ जुड़ती हैं!',
      fx: [['Equipartition & Mixture γ', 'स्वातंत्र्य कोटि व मिश्रण γ', 'C_v = (f/2)R ; γ = 1 + 2/f ; λ = k_B T / (√2 π d² P) ; C_v,mix = (n₁C_v1 + n₂C_v2)/(n₁ + n₂)']],
      derivEn: 'U = (f/2)nRT ⇒ C_v = (1/n)(dU/dT) = (f/2)R. Mayer gives C_p = (f/2 + 1)R ⇒ γ = C_p/C_v = 1 + 2/f.',
      derivHi: 'U = (f/2)nRT से C_v = (f/2)R व C_p = C_v + R = (f/2 + 1)R ⇒ γ = 1 + 2/f सिद्ध होता है।',
      rulesEn: 'For gas mixtures, NEVER average γ directly—average C_v and C_p by moles: γ_mix = (n₁C_p1 + n₂C_p2) / (n₁C_v1 + n₂C_v2)!',
      rulesHi: 'गैस मिश्रण में कभी γ का सीधा औसत न लें—हमेशा मोल के अनुसार C_v व C_p का औसत निकालकर γ_mix = C_p,mix / C_v,mix निकालें!',
      trickEn: 'Shortcut for mixture γ: n_total / (γ_mix − 1) = n₁ / (γ₁ − 1) + n₂ / (γ₂ − 1)!',
      trickHi: 'मिश्रण γ का सुपर-शॉर्टकट: (n₁ + n₂)/(γ_mix − 1) = n₁/(γ₁ − 1) + n₂/(γ₂ − 1)!',
      trapEn: 'Forgetting √2 in the denominator of mean free path λ = 1/(√2 π d² n)!',
      trapHi: 'माध्य मुक्त पथ λ = 1/(√2 π d² n) के हर में √2 गुणांक भूल जाना!',
      qEn: '[JEE Adv] Find γ_mix for a mixture of 2 moles of Helium (monatomic) and 3 moles of Nitrogen (diatomic) at room temperature.',
      qHi: '[JEE Adv] सामान्य ताप पर 2 मोल हीलियम (एकपरमाणुक) और 3 मोल नाइट्रोजन (द्विपरमाणुक) के मिश्रण का γ_mix ज्ञात करें।',
      sEn: 'Use n/(γ_mix − 1) = n₁/(γ₁ − 1) + n₂/(γ₂ − 1): 5/(γ_mix − 1) = 2/(5/3 − 1) + 3/(7/5 − 1) = 2/(2/3) + 3/(2/5) = 3 + 7.5 = 10.5 ⇒ γ_mix − 1 = 5/10.5 = 10/21 ⇒ γ_mix = 31/21 ≈ 1.48.',
      sHi: '5/(γ_mix − 1) = 2/(2/3) + 3/(2/5) = 3 + 7.5 = 10.5 ⇒ γ_mix = 1 + 10/21 = 31/21 ≈ 1.48।'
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
      out += '<h3>1. ' + L('Introduction', 'Topic का परिचय (Introduction)') + '</h3><p>' + L('This topic covers <b>' + tEn + '</b> completely—from microscopic collisions to JEE Advanced gas mixtures and equipartition.', 'इस टॉपिक में <b>' + tHi + '</b> की पूरी अवधारणा—आणविक टक्करों से लेकर JEE Advanced गैस मिश्रण व समविभाजन प्रश्नों तक—शामिल है।') + '</p>';
      out += '<h3>2. ' + L('Basic Concept — From Scratch', 'Basic Concept – बिल्कुल शुरुआत से') + '</h3>' + orig;
      out += '<div class="def-box"><b>📘 3. ' + L('Definition & Key Terms', 'Definition और महत्वपूर्ण Terms') + ':</b> ' + L(info.defEn, info.defHi) + '</div>';
      out += '<h3>4. ' + L('Physical Meaning — What Really Happens', 'Physical Meaning – असल में क्या हो रहा है') + '</h3><p>' + L(info.physEn, info.physHi) + '</p>';
      out += '<h3>5. ' + L('Types / Classification', 'सभी प्रकार (Types / Classification)') + '</h3><ul><li>' + L('Monatomic (f=3), Diatomic (f=5), and Polyatomic (f=6) degrees of freedom in ' + title + '.', title + ' में एकपरमाणुक (f=3), द्विपरमाणुक (f=5) व बहुपरमाणुक (f=6) गैसों का वर्गीकरण।') + '</li></ul>';
      out += '<h3>6. ' + L('All Necessary Formulas', 'सभी जरूरी Formulas') + '</h3><div class="fbox">' + info.fx.map(function (f) { return '<div class="frow"><div class="fl">' + L(f[0], f[1]) + '</div><div class="fx">' + f[2] + '</div></div>'; }).join('') + '</div>';
      out += '<h3>7. ' + L('Formula Derivation — Step by Step', 'Formula की Derivation – Step by Step') + '</h3><ol><li>' + L(info.derivEn, info.derivHi) + '</li></ol>';
      out += '<h3>8. ' + L('Rules & Conditions', 'सभी नियम और Conditions') + '</h3><ul><li>' + L(info.rulesEn, info.rulesHi) + '</li></ul>';
      out += '<h3>9. ' + L('2D Diagrams & Graphs', '2D Diagrams और Graphs') + '</h3><p>' + L('Use the interactive Maxwell-Boltzmann molecular speed distribution simulator below.', 'नीचे दिए गए मैक्सवेल आणविक चाल वितरण सिमुलेटर में तापमान T व मोलर द्रव्यमान M बदलकर देखें।') + '</p><div class="slot-2d"></div>';
      out += '<h3>11. ' + L('Solved Examples — Easy to Hard', 'Solved Examples – आसान से कठिन') + '</h3><article class="ex"><div class="exh"><b>' + L('Hard Solved Example', 'कठिन हल किया गया उदाहरण') + '</b><span class="pill">JEE Advanced / Olympiad</span></div><div class="exq">' + L(info.qEn, info.qHi) + '</div><div class="sol-l">' + L('Solution', 'हल') + '</div><div class="exa">' + L(info.sEn, info.sHi) + '</div></article>';
      out += '<h3>12. ' + L('Question Solving Methods', 'अलग-अलग Question Solving Methods') + '</h3><ol><li>' + L('Convert T to Kelvin, identify degrees of freedom f, and conserve moles n and energy U in adiabatic mixing.', 'तापमान को केल्विन में बदलें, स्वातंत्र्य कोटि f पहचानें और रुद्धोष्म मिश्रण में n व U संरक्षित करें।') + '</li></ol>';
      out += '<h3>13. ' + L('Special Cases & Short Tricks', 'Special Cases और Short Tricks') + '</h3><ul><li>' + L(info.trickEn, info.trickHi) + '</li></ul>';
      out += '<h3>14. ' + L('Common Mistakes & Conceptual Traps', 'Common Mistakes और Conceptual Traps') + '</h3><ul><li>' + L(info.trapEn, info.trapHi) + '</li></ul>';
      out += '<h3>15–17. ' + L('Practice Questions (Board + Level 1 Basic to Level 5 Mastery)', 'अभ्यास प्रश्न (Board + Level 1 से Level 5 Mastery तक)') + '</h3>';
      
  function getHardLevels(enTitle, hiTitle, info, isHi) {
    var L = function (e, h) { return isHi ? h : e; };
    var t = enTitle || '';
    var q4En = info.qEn, q4Hi = info.qHi, s4En = info.sEn, s4Hi = info.sHi;
    var fx0 = (info.fx && info.fx[0] && info.fx[0][2]) || '';
    var dEn = info.defEn || '', dHi = info.defHi || '';
    var drEn = info.derivEn || info.physEn || '', drHi = info.derivHi || info.physHi || '';
    var trEn = info.trickEn || info.physEn || '', trHi = info.trickHi || info.physHi || '';
    var l1En, l1Hi, l1sEn, l1sHi, l2En, l2Hi, l2sEn, l2sHi, l3En, l3Hi, l3sEn, l3sHi, l5En, l5Hi, l5sEn, l5sHi;
    {
      l1En = 'Find the RMS speed of O₂ molecules (M = 32 g/mol) at 300 K.'; l1Hi = '300 K पर O₂ (M = 32 g/mol) के अणुओं की वर्ग माध्य मूल चाल ज्ञात करें।'; l1sEn = 'v_rms = √(3 × 8.314 × 300 / 0.032) ≈ 483.5 m/s.'; l1sHi = 'v_rms = √(3 × 8.314 × 300 / 0.032) ≈ 483.5 m/s.';
      l2En = 'Find γ = C_p/C_v for a rigid diatomic gas.'; l2Hi = 'दृढ़ द्विपरमाणुक गैस के लिए γ = C_p/C_v ज्ञात करें।'; l2sEn = 'f = 5 ⇒ γ = 1 + 2/5 = 7/5 = 1.4.'; l2sHi = 'f = 5 ⇒ γ = 1 + 2/5 = 7/5 = 1.4.';
      l3En = '[JEE Main] An ideal gas at 27 °C is compressed adiabatically to 8/27 of its original volume (γ = 5/3). Find the rise in temperature.'; l3Hi = '[JEE Main] 27 °C पर एक आदर्श गैस (γ = 5/3) को रुद्धोष्म रूप से मूल आयतन के 8/27 भाग तक संपीड़ित किया जाता है। ताप में वृद्धि ज्ञात करें।'; l3sEn = 'T₂ = T₁ (V₁/V₂)^{γ−1} = 300 × (27/8)^{2/3} = 300 × (9/4) = 675 K ⇒ ΔT = 675 − 300 = 375 K.'; l3sHi = 'T₂ = T₁ (V₁/V₂)^{γ−1} = 300 × (27/8)^{2/3} = 300 × (9/4) = 675 K ⇒ ΔT = 675 − 300 = 375 K.';
      l5En = '[Olympiad / Irodov] Two thermally insulated vessels of volumes V₁ and V₂ are connected by a valve and initially contain ideal gases (n₁, T₁, γ₁) and (n₂, T₂, γ₂). When the valve is opened, find the equilibrium temperature T_f and pressure P_f.'; l5Hi = '[Olympiad / Irodov] V₁ व V₂ आयतन के दो ऊष्मारोधी पात्रों में (n₁, T₁, γ₁) व (n₂, T₂, γ₂) आदर्श गैसें हैं। वाल्व खोलने पर अंतिम संतुलन ताप T_f व दाब P_f ज्ञात करें।'; l5sEn = 'ΔU = 0 ⇒ [n₁/(γ₁−1) + n₂/(γ₂−1)] T_f = n₁T₁/(γ₁−1) + n₂T₂/(γ₂−1), and P_f = (n₁ + n₂)R T_f / (V₁ + V₂)!'; l5sHi = 'ΔU = 0 ⇒ [n₁/(γ₁−1) + n₂/(γ₂−1)] T_f = n₁T₁/(γ₁−1) + n₂T₂/(γ₂−1), and P_f = (n₁ + n₂)R T_f / (V₁ + V₂)!';
    }
    return [
      ['Level 1 · Basic', L(l1En, l1Hi), L('Apply: ' + fx0, 'सूत्र लगाएँ: ' + fx0), L(l1sEn, l1sHi)],
      ['Level 2 · Intermediate', L(l2En, l2Hi), L(trEn, trHi), L(l2sEn, l2sHi)],
      ['Level 3 · JEE Main', L(l3En, l3Hi), L(info.rulesEn || trEn, info.rulesHi || trHi), L(l3sEn, l3sHi)],
      ['Level 4 · JEE Advanced', L(q4En, q4Hi), L(trEn, trHi), L(s4En, s4Hi)],
      ['Level 5 · Mastery', L(l5En, l5Hi), L(drEn, drHi), L(l5sEn, l5sHi)],
      ['Board Level', L('State and derive the core relation of ' + enTitle + ': ' + fx0, hiTitle + ' की परिभाषा, भौतिक अर्थ और मुख्य सूत्र (' + fx0 + ') की व्युत्पत्ति लिखें।'), L(dEn, dHi), L(drEn, drHi)]
    ];
  }

      getHardLevels(tEn, tHi, info, isHi).forEach(function (lv, qi) {
        out += '<article class="practice-question" data-level="' + lv[0] + '"><h4>' + L('Question ', 'प्रश्न ') + (qi + 1) + ' · ' + lv[0] + '</h4><p>' + lv[1] + '</p>' +
          '<details><summary>' + L('Reveal hint', 'संकेत देखें') + '</summary><p>' + lv[2] + '</p></details>' +
          '<details><summary>' + L('Reveal step-by-step solution', 'उत्तर व विधि देखें') + '</summary><p>' + lv[3] + '</p></details></article>';
      });
      out += '<h3>18. ' + L('Topic Summary & Revision Notes', 'Topic का Summary और Revision Notes') + '</h3><div class="good notes-only"><ul><li>' + L(info.defEn, info.defHi) + '</li><li><b>' + L('Key Formula:', 'मुख्य सूत्र:') + '</b> ' + info.fx[0][2] + '</li></ul></div></div>';
      return out;
    }

    return { h: sec.h, dg: info.dgOverride || sec.dg || null, d3: null, cap: sec.cap || { en: tEn, hi: tHi }, cap3: null, body: { en: buildBody(false), hi: buildBody(true) } };
  }

  var ch12 = CH.filter(function (c) { return c.id === 'physics-kinetic-theory'; })[0];
  if (ch12 && Array.isArray(ch12.sections)) ch12.sections = ch12.sections.map(upgradeSection);
})();
