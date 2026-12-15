// Part 12 Complete Upgrade: Class 11 Physics — Chapter 11: Thermodynamics
(function () {
  'use strict';
  var CH = window.VENU_CHAPTERS_DATA || [];
  var DG = window.VENU_DG || {};
  DG['phys11_pv_i2d'] = '<div class="i2d" data-i2d="pv_thermo_2d"></div>';

  function cleanTitle(str) {
    return String(str || '').replace(/^\d+(?:\.\d+)*\.?\s*/, '').replace(/\s*—\s*अवधारणा$/, '').trim();
  }

  var BANK = [
    {
      re: /Thermodynamic system|Surroundings|state variables|Thermal equilibrium|Zeroth law|Internal energy|First law|Sign convention|Heat as energy/i,
      defEn: '<b>Zeroth Law:</b> Defines temperature (if A is in thermal equilibrium with C and B with C, then A with B). <b>First Law (FLOT):</b> ΔQ = ΔU + ΔW (Physics convention: W > 0 when gas expands). <b>Internal Energy (U):</b> State function; for ideal gas U = (f/2) n R T (depends ONLY on T!).',
      defHi: '<b>शून्यवाँ नियम:</b> तापमान को परिभाषित करता है। <b>प्रथम नियम:</b> ΔQ = ΔU + ΔW (प्रसार पर W > 0)। <b>आंतरिक ऊर्जा (U):</b> अवस्था फलन; आदर्श गैस के लिए U = (f/2) n R T (केवल T पर निर्भर)!',
      physEn: 'ΔU depends ONLY on initial and final states (path-independent), whereas Heat ΔQ and Work ΔW depend on the exact path on the P–V diagram!',
      physHi: 'ΔU केवल प्रारंभिक व अंतिम अवस्था पर निर्भर (पथ-स्वतंत्र) है, जबकि ऊष्मा ΔQ व कार्य ΔW पथ पर निर्भर करते हैं!',
      fx: [['First Law & Ideal Gas U', 'प्रथम नियम व आंतरिक ऊर्जा', 'ΔQ = ΔU + ΔW ; ΔU = n C_v ΔT = (f/2)nRΔT ; dW = P dV = Area(P–V)']],
      derivEn: 'Energy conservation for a closed system receiving heat dQ and doing expansion work dW = P dV leaves dU = dQ − dW.',
      derivHi: 'बंद निकाय में दी गई ऊष्मा dQ में से किया गया कार्य dW घटाने पर आंतरिक ऊर्जा वृद्धि dU = dQ − dW मिलती है।',
      rulesEn: 'In a Cyclic Process (returns to initial state): ΔU_cycle = 0 ⇒ Q_net = W_net = Enclosed area of P–V loop (+ for clockwise, − for anticlockwise)!',
      rulesHi: 'चक्रीय प्रक्रम में ΔU_cycle = 0 होता है, अतः कुल कार्य = बंद लूप का क्षेत्रफल (दक्षिणावर्त +, वामावर्त −)!',
      trickEn: 'In Chemistry, W = −∫P dV (work on gas), whereas in Physics, W = +∫P dV (work by gas): ALWAYS check sign convention!',
      trickHi: 'भौतिकी में ΔQ = ΔU + ΔW (गैस द्वारा कार्य +), जबकि रसायन में ΔU = q + w—दोनों का अंतर ध्यान रखें!',
      trapEn: 'Thinking ΔU ≠ 0 in an isothermal expansion of an ideal gas—since ΔT = 0, ΔU = 0!',
      trapHi: 'आदर्श गैस के समतापीय प्रसार में ΔU ≠ 0 मान लेना—ताप नियत रहने से ΔU = 0 होता है!',
      qEn: '[JEE Adv] One mole of a monatomic ideal gas undergoes a cyclic process ABCA where AB is isobaric expansion from (P₀, V₀) to (P₀, 3V₀), BC is isochoric cooling to (P₀/2, 3V₀), and CA is a straight line back to (P₀, V₀). Find net work done and efficiency of the cycle.',
      qHi: '[JEE Adv] 1 मोल एकपरमाणुक आदर्श गैस चक्र ABCA से गुजरती है: AB समदाबी (P₀,V₀ → P₀,3V₀), BC समआयतनी (P₀/2, 3V₀) तथा CA सीधी रेखा से (P₀,V₀)। कुल कार्य व दक्षता ज्ञात करें।',
      sEn: 'Loop is a clockwise right triangle of base 2V₀ and height P₀/2 ⇒ W_net = ½(2V₀)(P₀/2) = ½ P₀V₀. Heat absorbed only on AB (since BC cools and CA has both P rising? Check CA: along CA, dV &lt; 0 so W_CA &lt; 0, ΔU_CA = (3/2)(P₀V₀ − 1.5P₀V₀) &lt; 0 ⇒ Q_CA &lt; 0!). So Q_in = Q_AB = n C_p ΔT = (5/2) R (3T₀ − T₀) = 5 P₀V₀. Efficiency η = W_net / Q_in = 0.5 / 5 = 10%.',
      sHi: 'दक्षिणावर्त त्रिभुज क्षेत्रफल W_net = ½(2V₀)(P₀/2) = 0.5 P₀V₀। केवल AB में ऊष्मा अवशोषित होती है: Q_AB = (5/2)(2P₀V₀) = 5 P₀V₀ ⇒ दक्षता η = 0.5/5 = 10%।'
    },
    {
      re: /Isothermal|Adiabatic|Isobaric|Isochoric|Cyclic|Reversible|Irreversible|Pressure-volume|Work in thermodynamic|Specific heat capacities|Relation between C_p|Bulk modulus of a gas/i,
      dgOverride: 'phys11_pv_i2d',
      defEn: '<b>Four Processes:</b> Isobaric (P=const, W=PΔV), Isochoric (V=const, W=0), Isothermal (PV=const, W=nRT ln(V₂/V₁), ΔU=0), Adiabatic (PV^γ=const, ΔQ=0, W=(P₁V₁−P₂V₂)/(γ−1)). <b>Mayer’s Relation:</b> C_p − C_v = R. <b>Bulk Moduli:</b> B_iso = P, B_adi = γP.',
      defHi: '<b>मुख्य प्रक्रम:</b> समदाबी (W=PΔV), समआयतनी (W=0), समतापीय (W=nRT ln(V₂/V₁)), रुद्धोष्म (PV^γ=नियत, W=(P₁V₁−P₂V₂)/(γ−1))। <b>मेयर सूत्र:</b> C_p − C_v = R। <b>आयतन गुणांक:</b> B_iso = P, B_adi = γP।',
      physEn: 'On a P–V diagram, the adiabatic curve is ALWAYS γ times steeper than the isothermal curve at the same point: (dP/dV)_adi = γ (dP/dV)_iso!',
      physHi: 'P–V ग्राफ़ के किसी भी बिंदु पर रुद्धोष्म वक्र की ढाल समतापीय वक्र से γ गुना अधिक खड़ी होती है!',
      fx: [['Processes & Polytropic', 'प्रक्रम व बहुदैशिक सूत्र', 'W_iso = nRT ln(V₂/V₁) ; W_adi = (P₁V₁−P₂V₂)/(γ−1) ; C_p−C_v = R ; Polytropic(PV^x=const): C = C_v + R/(1−x)']],
      derivEn: 'At constant P: dQ = n C_p dT = n C_v dT + P dV = n C_v dT + n R dT ⇒ C_p − C_v = R.',
      derivHi: 'नियत दाब पर dQ = nC_p dT = nC_v dT + nR dT से C_p − C_v = R सिद्ध होता है।',
      rulesEn: 'In free expansion into vacuum (adiabatic + zero external pressure): Q = 0, W = 0 ⇒ ΔU = 0 ⇒ T_final = T_initial for an ideal gas!',
      rulesHi: 'निर्वात में मुक्त प्रसार में Q = 0, W = 0 ⇒ आदर्श गैस का तापमान अपरिवर्तित (ΔU = 0) रहता है!',
      trickEn: 'For ANY polytropic process P V^x = constant, molar heat capacity is C = C_v + R / (1 − x)! Check: x = 0 (isobaric) gives C_p; x = γ gives 0!',
      trickHi: 'किसी भी प्रक्रम P V^x = नियत के लिए मोलर विशिष्ट ऊष्मा सीधे C = C_v + R/(1 − x) से निकालें!',
      trapEn: 'Applying PV^γ = const to an IRREVERSIBLE adiabatic expansion (e.g., sudden expansion against constant P_ext)—use ΔU = −P_ext ΔV instead!',
      trapHi: 'अनुत्क्रमणीय रुद्धोष्म प्रसार में भी PV^γ = नियत लगा देना—वहाँ केवल ΔU = −P_ext ΔV मान्य है!',
      qEn: '[JEE Adv] One mole of an ideal gas (γ = 5/3) undergoes a process P = P₀ − αV where P₀ and α are positive constants. Find the maximum temperature attained by the gas.',
      qHi: '[JEE Adv] 1 मोल आदर्श गैस (γ = 5/3) प्रक्रम P = P₀ − αV से गुजरती है। गैस द्वारा प्राप्त अधिकतम तापमान ज्ञात करें।',
      sEn: 'RT = PV = P₀V − αV². Set d(RT)/dV = P₀ − 2αV = 0 ⇒ V_opt = P₀/(2α). Thus T_max = [P₀(P₀/2α) − α(P₀/2α)²]/R = P₀² / (4 α R).',
      sHi: 'RT = PV = P₀V − αV² को अधिकतम करने पर V = P₀/(2α) तथा T_max = P₀² / (4 α R)।'
    },
    {
      re: /Second law|Heat engine|Refrigerator|Carnot|Efficiency|Entropy/i,
      defEn: '<b>Second Law:</b> Heat cannot flow spontaneously from cold to hot (Clausius), nor can any cyclic engine convert 100% of absorbed heat into work (Kelvin–Planck). <b>Carnot Efficiency:</b> η = 1 − T₂/T₁ (T in Kelvin!). <b>Refrigerator COP:</b> β = Q₂/W = T₂/(T₁ − T₂). <b>Entropy:</b> dS = dQ_rev / T.',
      defHi: '<b>द्वितीय नियम:</b> कोई भी इंजन 100% ऊष्मा को कार्य में नहीं बदल सकता। <b>कार्नो दक्षता:</b> η = 1 − T₂/T₁ (केल्विन में)। <b>प्रशीतक COP:</b> β = T₂/(T₁ − T₂)। <b>एन्ट्रॉपी:</b> ΔS = ∫ dQ_rev / T।',
      physEn: 'Carnot theorem guarantees NO engine operating between T₁ and T₂ can exceed η_carnot = 1 − T₂/T₁, and all reversible engines between T₁, T₂ have the SAME efficiency!',
      physHi: 'कार्नो प्रमेय के अनुसार समान तापों T₁ व T₂ के बीच कोई भी इंजन कार्नो इंजन से अधिक दक्ष नहीं हो सकता!',
      fx: [['Carnot, COP & Entropy', 'कार्नो व एन्ट्रॉपी सूत्र', 'η = 1 − Q₂/Q₁ = 1 − T₂/T₁ ; β = Q₂/W = (1−η)/η ; ΔS = nC_v ln(T₂/T₁) + nR ln(V₂/V₁)']],
      derivEn: 'Carnot cycle has two isothermals (Q₁ = nRT₁ ln(V₂/V₁), Q₂ = nRT₂ ln(V₃/V₄)) and two adiabatics giving V₂/V₁ = V₃/V₄ ⇒ Q₂/Q₁ = T₂/T₁ ⇒ η = 1 − T₂/T₁.',
      derivHi: 'कार्नो चक्र के दो समतापीय व दो रुद्धोष्म प्रक्रमों से V₂/V₁ = V₃/V₄ आता है, जिससे Q₂/Q₁ = T₂/T₁ ⇒ η = 1 − T₂/T₁ सिद्ध होता है।',
      rulesEn: 'To double Carnot efficiency, lowering sink T₂ is MORE effective than raising source T₁ by the same ΔT!',
      rulesHi: 'कार्नो दक्षता बढ़ाने के लिए स्रोत का ताप T₁ बढ़ाने की तुलना में सिंक का ताप T₂ घटाना अधिक प्रभावी होता है!',
      trickEn: 'Link between Engine η and Refrigerator β between the same two reservoirs: β = (1 − η) / η!',
      trickHi: 'समान तापों के बीच इंजन दक्षता η और रेफ्रिजरेटर गुणांक β में सीधा संबंध: β = (1 − η)/η!',
      trapEn: 'Plugging °C instead of Kelvin into η = 1 − T₂/T₁!',
      trapHi: 'दक्षता सूत्र η = 1 − T₂/T₁ में तापमान केल्विन की जगह °C में रख देना!',
      qEn: '[JEE Adv] A Carnot engine has efficiency 1/6. When the sink temperature is lowered by 62 K, its efficiency doubles to 1/3. Find the temperatures of the source and sink.',
      qHi: '[JEE Adv] एक कार्नो इंजन की दक्षता 1/6 है। सिंक का ताप 62 K कम करने पर दक्षता दोगुनी (1/3) हो जाती है। स्रोत व सिंक के ताप ज्ञात करें।',
      sEn: '1 − T₂/T₁ = 1/6 ⇒ T₂/T₁ = 5/6. After lowering sink: 1 − (T₂ − 62)/T₁ = 1/3 ⇒ (T₂ − 62)/T₁ = 2/3. Subtract: 62/T₁ = 5/6 − 2/3 = 1/6 ⇒ T₁ = 372 K (99 °C), and T₂ = (5/6)(372) = 310 K (37 °C).',
      sHi: 'T₂/T₁ = 5/6 तथा (T₂ − 62)/T₁ = 2/3। घटाने पर 62/T₁ = 1/6 ⇒ T₁ = 372 K तथा T₂ = 310 K।'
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
      out += '<h3>1. ' + L('Introduction', 'Topic का परिचय (Introduction)') + '</h3><p>' + L('This topic covers <b>' + tEn + '</b> completely—from First/Second Laws to JEE Advanced P–V cycles and Carnot engines.', 'इस टॉपिक में <b>' + tHi + '</b> की पूरी अवधारणा—प्रथम/द्वितीय नियम से लेकर JEE Advanced P–V चक्र व कार्नो इंजन प्रश्नों तक—शामिल है।') + '</p>';
      out += '<h3>2. ' + L('Basic Concept — From Scratch', 'Basic Concept – बिल्कुल शुरुआत से') + '</h3>' + orig;
      out += '<div class="def-box"><b>📘 3. ' + L('Definition & Key Terms', 'Definition और महत्वपूर्ण Terms') + ':</b> ' + L(info.defEn, info.defHi) + '</div>';
      out += '<h3>4. ' + L('Physical Meaning — What Really Happens', 'Physical Meaning – असल में क्या हो रहा है') + '</h3><p>' + L(info.physEn, info.physHi) + '</p>';
      out += '<h3>5. ' + L('Types / Classification', 'सभी प्रकार (Types / Classification)') + '</h3><ul><li>' + L('Reversible vs Irreversible, and Isothermal/Adiabatic/Isobaric/Isochoric processes in ' + title + '.', title + ' में उत्क्रमणीय बनाम अनुत्क्रमणीय और समतापीय/रुद्धोष्म/समदाबी/समआयतनी प्रक्रम।') + '</li></ul>';
      out += '<h3>6. ' + L('All Necessary Formulas', 'सभी जरूरी Formulas') + '</h3><div class="fbox">' + info.fx.map(function (f) { return '<div class="frow"><div class="fl">' + L(f[0], f[1]) + '</div><div class="fx">' + f[2] + '</div></div>'; }).join('') + '</div>';
      out += '<h3>7. ' + L('Formula Derivation — Step by Step', 'Formula की Derivation – Step by Step') + '</h3><ol><li>' + L(info.derivEn, info.derivHi) + '</li></ol>';
      out += '<h3>8. ' + L('Rules & Conditions', 'सभी नियम और Conditions') + '</h3><ul><li>' + L(info.rulesEn, info.rulesHi) + '</li></ul>';
      out += '<h3>9. ' + L('2D Diagrams & Graphs', '2D Diagrams और Graphs') + '</h3><p>' + L('Use the interactive P–V Isothermal vs Adiabatic simulator below.', 'नीचे दिए गए P–V समतापीय बनाम रुद्धोष्म सिमुलेटर में स्लाइडर चलाकर कार्य व वक्र देखें।') + '</p><div class="slot-2d"></div>';
      out += '<h3>11. ' + L('Solved Examples — Easy to Hard', 'Solved Examples – आसान से कठिन') + '</h3><article class="ex"><div class="exh"><b>' + L('Hard Solved Example', 'कठिन हल किया गया उदाहरण') + '</b><span class="pill">JEE Advanced / Olympiad</span></div><div class="exq">' + L(info.qEn, info.qHi) + '</div><div class="sol-l">' + L('Solution', 'हल') + '</div><div class="exa">' + L(info.sEn, info.sHi) + '</div></article>';
      out += '<h3>12. ' + L('Question Solving Methods', 'अलग-अलग Question Solving Methods') + '</h3><ol><li>' + L('Compute ΔU = nC_vΔT first (state function), then W from P–V area, and finally ΔQ = ΔU + ΔW.', 'पहले अवस्था फलन ΔU = nC_vΔT निकालें, फिर P–V क्षेत्रफल से W, और अंत में ΔQ = ΔU + ΔW।') + '</li></ol>';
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
      l1En = 'Find work done when 2 moles of an ideal gas expand isobarically at 2 atm from 10 L to 25 L.'; l1Hi = '2 atm दाब पर 10 L से 25 L तक समदाबी प्रसार में किया गया कार्य ज्ञात करें।'; l1sEn = 'W = PΔV = (2×1.013×10⁵)(15×10⁻³) ≈ 3039 J.'; l1sHi = 'W = PΔV = (2×1.013×10⁵)(15×10⁻³) ≈ 3039 J.';
      l2En = 'Find the efficiency of a Carnot engine working between 327 °C and 27 °C.'; l2Hi = '327 °C व 27 °C के बीच कार्यरत कार्नो इंजन की दक्षता ज्ञात करें।'; l2sEn = 'η = 1 − 300/600 = 50%.'; l2sHi = 'η = 1 − 300/600 = 50%.';
      l3En = '[JEE Main] One mole of an ideal monatomic gas is taken from (P₀, V₀) to (2P₀, 2V₀) along a straight line on the P–V diagram. Find the total heat absorbed ΔQ in this process.'; l3Hi = '[JEE Main] 1 मोल एकपरमाणुक आदर्श गैस को P–V आरेख पर सीधी रेखा द्वारा (P₀,V₀) से (2P₀,2V₀) तक ले जाया जाता है। अवशोषित कुल ऊष्मा ΔQ ज्ञात करें।'; l3sEn = 'W = area of trapezium = ½(P₀ + 2P₀)(2V₀ − V₀) = 1.5 P₀V₀. ΔU = (3/2)(4P₀V₀ − P₀V₀) = 4.5 P₀V₀ ⇒ ΔQ = ΔU + W = 6 P₀V₀.'; l3sHi = 'W = area of trapezium = ½(P₀ + 2P₀)(2V₀ − V₀) = 1.5 P₀V₀. ΔU = (3/2)(4P₀V₀ − P₀V₀) = 4.5 P₀V₀ ⇒ ΔQ = ΔU + W = 6 P₀V₀.';
      l5En = '[Olympiad / Irodov] Find the molar heat capacity C of an ideal gas (γ) undergoing a process P = P₀ e^{−αV}, as a function of volume V.'; l5Hi = '[Olympiad / Irodov] प्रक्रम P = P₀ e^{−αV} से गुजरती आदर्श गैस (γ) की मोलर विशिष्ट ऊष्मा C को आयतन V के फलन के रूप में ज्ञात करें।'; l5sEn = 'From PV = RT: dT/dV = (1/R)(P + V dP/dV) = (P/R)(1 − αV). C = C_v + P(dV/dT) = R/(γ − 1) + R / (1 − αV)!'; l5sHi = 'From PV = RT: dT/dV = (1/R)(P + V dP/dV) = (P/R)(1 − αV). C = C_v + P(dV/dT) = R/(γ − 1) + R / (1 − αV)!';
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

  var ch11 = CH.filter(function (c) { return c.id === 'physics-thermodynamics'; })[0];
  if (ch11 && Array.isArray(ch11.sections)) ch11.sections = ch11.sections.map(upgradeSection);
})();
