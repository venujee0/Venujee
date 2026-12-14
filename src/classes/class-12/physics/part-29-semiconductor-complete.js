// Part 29 Complete Upgrade: Class 12 Physics — Semiconductor Electronics
(function () {
  'use strict';
  var CH = window.VENU_CHAPTERS_DATA || [];
  var DG = window.VENU_DG || {};
  DG['phys12_diode_i2d'] = window.VENU_I2D_SVG('diode_2d');

  function cleanTitle(str) {
    return String(str || '').replace(/^\d+(?:\.\d+)*\.?\s*/, '').trim();
  }

  var BANK = [
    {
      re: /Energy bands|Conductors, insulators|Intrinsic|Extrinsic|n-type|p-type/i,
      defEn: '<b>Energy Bands:</b> Valence band, Conduction band separated by Forbidden gap E_g (Metals: E_g = 0; Semiconductors: E_g ≈ 0.7–1.1 eV; Insulators: E_g > 3 eV). <b>Mass Action Law:</b> n_e · n_h = n_i² (at thermal equilibrium). <b>Conductivity:</b> σ = e(n_e μ_e + n_h μ_h).',
      defHi: '<b>ऊर्जा बैंड:</b> चालकता बैंड व संयोजकता बैंड के बीच वर्जित अंतराल E_g (अर्धचालक ~1 eV)। <b>द्रव्यमान क्रिया नियम:</b> n_e · n_h = n_i²। <b>चालकता:</b> σ = e(n_e μ_e + n_h μ_h)।',
      physEn: 'In semiconductors, raising temperature exponentially breaks covalent bonds, increasing n_i—so unlike metals, semiconductor resistivity DECREASES with temperature!',
      physHi: 'अर्धचालकों में ताप बढ़ने पर सहसंयोजक बंध टूटने से आवेश वाहक बढ़ते हैं, अतः धातुओं के विपरीत इनकी प्रतिरोधकता ताप बढ़ने पर घटती है!',
      fx: [['Semiconductor Carrier Laws', 'अर्धचालक वाहक सूत्र', 'n_e n_h = n_i² ; σ = e(n_e μ_e + n_h μ_h) ; n-type: n_e ≈ N_d ≫ n_h ; p-type: n_h ≈ N_a ≫ n_e']],
      derivEn: 'Charge neutrality in doped crystal: n_e + N_a = n_h + N_d. Combined with n_e n_h = n_i² gives exact majority/minority concentrations.',
      derivHi: 'आवेश उदासीनता n_e + N_a = n_h + N_d और n_e n_h = n_i² से बहुसंख्यक व अल्पसंख्यक वाहक निकलते हैं।',
      rulesEn: 'Both n-type and p-type semiconductors are electrically NEUTRAL overall—impurity atoms are neutral, not net charges!',
      rulesHi: 'n-प्रकार व p-प्रकार दोनों अर्धचालक कुल मिलाकर विद्युत-उदासीन होते हैं!',
      trickEn: 'In Si (1.1 eV) and Ge (0.7 eV), electron mobility μ_e > hole mobility μ_h (approx 2–3×)!',
      trickHi: 'इलेक्ट्रॉन की गतिशीलता μ_e हमेशा होल की गतिशीलता μ_h से अधिक होती है!',
      trapEn: 'Thinking a p-type semiconductor is positively charged—it is electrically neutral!',
      trapHi: 'p-प्रकार के अर्धचालक को धनावेशित मान लेना—यह पूर्णतः उदासीन होता है!',
      qEn: '[JEE Adv] Pure Si at 300 K has n_i = 1.5 × 10¹⁶ m⁻³. It is doped with Indium (acceptor) to N_a = 4.5 × 10²² m⁻³. Find the new electron concentration n_e and the ratio of conductivities σ_doped / σ_pure (given μ_h = 0.048, μ_e = 0.135 m²/V·s).',
      qHi: '[JEE Adv] 300 K पर शुद्ध Si में n_i = 1.5 × 10¹⁶ m⁻³ है। इसमें इंडियम (ग्राही) N_a = 4.5 × 10²² m⁻³ मिलाया गया। नया इलेक्ट्रॉन घनत्व n_e व चालकता अनुपात ज्ञात करें।',
      sEn: 'n_h ≈ N_a = 4.5 × 10²² m⁻³. Mass action: n_e = n_i² / n_h = (2.25 × 10³²) / (4.5 × 10²²) = 5 × 10⁹ m⁻³. σ_pure = e n_i(0.135 + 0.048) = 1.5×10¹⁶(0.183)e; σ_doped ≈ e n_h μ_h = 4.5×10²²(0.048)e ⇒ ratio ≈ 7.87 × 10⁵!',
      sHi: 'n_e = n_i²/N_a = 5 × 10⁹ m⁻³। चालकता अनुपात σ_doped / σ_pure ≈ 7.87 × 10⁵!'
    },
    {
      re: /p-n junction|Forward bias|Diode I–V|rectifier|Zener|LED|Photodiode|Solar cell|Identification of diode|Diode circuits/i,
      dgOverride: 'phys12_diode_i2d',
      defEn: '<b>p-n Junction:</b> Depletion width W decreases in Forward Bias (R ≈ small, current flows above knee ~0.7 V Si) and increases in Reverse Bias (R ≈ ∞). <b>Rectifiers:</b> Half-wave f_out = f_in, Full-wave f_out = 2 f_in. <b>Zener Regulator:</b> V_out = V_z = constant in reverse breakdown.',
      defHi: '<b>p-n संधि:</b> अग्र बायस में अवक्षय परत घटती है (धारा बहती है); पश्च बायस में बढ़ती है। <b>दिष्टकारी:</b> अर्ध-तरंग f_out = f_in, पूर्ण-तरंग f_out = 2f_in। <b>ज़ेनर:</b> भंजन में V_out = V_z नियत।',
      physEn: 'LED operates in FORWARD bias (recombination emits hν ≥ E_g); Photodiode & Solar Cell operate in REVERSE bias / zero-bias 4th quadrant (light creates e–h pairs)!',
      physHi: 'LED अग्र बायस में काम करता है, जबकि फोटोडायोड पश्च बायस में और सौर सेल चतुर्थ चतुर्थांश में कार्य करता है!',
      fx: [['Diode & Zener Regulator', 'डायोड व ज़ेनर सूत्र', 'I_s = (V_in − V_z)/R_s ; I_L = V_z/R_L ; I_z = I_s − I_L ; f_fullwave = 2 f_in']],
      derivEn: 'In Zener regulator, when open-circuit load voltage V_in R_L/(R_s + R_L) > V_z, Zener conducts at V_z, clamping V_out = V_z and absorbing excess current I_z = I_s − I_L.',
      derivHi: 'जब V_in R_L/(R_s+R_L) > V_z हो, तो ज़ेनर V_z पर वोल्टता स्थिर कर देता है और अतिरिक्त धारा I_z = I_s − I_L स्वयं ले लेता है।',
      rulesEn: 'To solve ANY ideal-diode network: guess ON/OFF state, verify I_diode > 0 if ON and V_p − V_n < V_knee if OFF!',
      rulesHi: 'किसी भी डायोड परिपथ में पहले मान लें कि डायोड ON है या OFF, फिर जांचें कि ON में धारा > 0 और OFF में V_p < V_n है!',
      trickEn: 'In Half-wave rectifier: V_dc = V_m/π, V_rms = V_m/2; in Full-wave: V_dc = 2V_m/π, V_rms = V_m/√2!',
      trickHi: 'अर्ध-तरंग दिष्टकारी में V_dc = V_m/π व पूर्ण-तरंग में V_dc = 2V_m/π होता है!',
      trapEn: 'Assuming Zener diode ALWAYS stays at V_z even when V_in R_L/(R_s + R_L) < V_z (below breakdown, Zener is simply OFF)!',
      trapHi: 'बिना वोल्टेज विभाजन जाँचे हमेशा V_out = V_z मान लेना—यदि खुला वोल्टेज V_z से कम है तो ज़ेनर OFF रहता है!',
      qEn: '[JEE Adv] A Zener diode with V_z = 6 V and max power rating 0.3 W is connected across a load R_L = 1 kΩ with series resistor R_s = 200 Ω to an unregulated supply V_in. Find the minimum and maximum allowed values of V_in for safe voltage regulation.',
      qHi: '[JEE Adv] V_z = 6 V व अधिकतम शक्ति 0.3 W वाला ज़ेनर डायोड R_L = 1 kΩ लोड के साथ R_s = 200 Ω श्रेणी प्रतिरोध से जुड़ा है। सुरक्षित नियमन हेतु V_in की न्यूनतम व अधिकतम सीमा ज्ञात करें।',
      sEn: 'I_L = 6/1000 = 6 mA. Max Zener current I_z,max = P_max/V_z = 0.3/6 = 50 mA. Min V_in (at I_z = 0): I_s = I_L = 6 mA ⇒ V_in,min = 6 + 6mA×200Ω = 7.2 V. Max V_in (at I_z = 50 mA): I_s = 56 mA ⇒ V_in,max = 6 + 56mA×200Ω = 17.2 V.',
      sHi: 'I_L = 6 mA, I_z,max = 0.3/6 = 50 mA। न्यूनतम V_in (I_z=0 पर) = 6 + 6mA×200 = 7.2 V; अधिकतम V_in (I_z=50mA पर) = 6 + 56mA×200 = 17.2 V।'
    },
    {
      re: /Logic gates|Truth tables/i,
      dgOverride: 'phys12_diode_i2d',
      defEn: '<b>Basic Gates:</b> NOT (Y = Ā), OR (Y = A + B), AND (Y = A·B). <b>Universal Gates:</b> NAND (Y = (A·B)̄) and NOR (Y = (A+B)̄). <b>De Morgan’s Laws:</b> (A+B)̄ = Ā·B̄ and (A·B)̄ = Ā + B̄.',
      defHi: '<b>मूल गेट:</b> NOT (Ā), OR (A+B), AND (A·B)। <b>सार्वत्रिक गेट:</b> NAND व NOR। <b>डी-मॉर्गन प्रमेय:</b> (A+B)̄ = Ā·B̄ तथा (A·B)̄ = Ā + B̄।',
      physEn: 'NAND and NOR are called UNIVERSAL gates because ANY Boolean function (NOT, AND, OR, XOR) can be constructed using ONLY NAND or ONLY NOR gates!',
      physHi: 'केवल NAND या केवल NOR गेट की मदद से कोई भी लॉजिक गेट बनाया जा सकता है, इसलिए इन्हें सार्वत्रिक गेट कहते हैं!',
      fx: [['Boolean & De Morgan', 'बूलियन व डी-मॉर्गन नियम', '(A+B)̄ = Ā·B̄ ; (A·B)̄ = Ā + B̄ ; XOR: Y = A·B̄ + Ā·B']],
      derivEn: 'Check all 4 input combinations (00, 01, 10, 11) in truth tables to verify De Morgan’s identities.',
      derivHi: 'चारों इनपुट संयोजनों (00, 01, 10, 11) की सत्य सारणी से डी-मॉर्गन प्रमेय सत्यापित होता है।',
      rulesEn: 'To identify a gate from waveform diagrams, read A and B at every time interval and match the output Y against standard truth tables.',
      rulesHi: 'तरंग-आरेख से गेट पहचानने के लिए प्रत्येक समय अंतराल में A, B व Y के 0/1 मान पढ़कर सत्य सारणी से मिलान करें।',
      trickEn: 'Shorting both inputs of a NAND or NOR gate turns it into a NOT gate! Putting a NOT after NAND gives AND!',
      trickHi: 'NAND या NOR के दोनों इनपुट जोड़ने पर NOT गेट बनता है!',
      trapEn: 'Writing (A + B)̄ = Ā + B̄ instead of Ā · B̄!',
      trapHi: 'डी-मॉर्गन नियम में (A + B)̄ को Ā + B̄ लिख देना—सही मान Ā · B̄ है!',
      qEn: '[JEE Main/Adv] Using ONLY 2-input NAND gates, what is the minimum number of NAND gates required to build (i) an OR gate, and (ii) an XOR gate?',
      qHi: '[JEE Main/Adv] केवल 2-इनपुट NAND गेट का उपयोग कर (i) OR गेट और (ii) XOR गेट बनाने के लिए न्यूनतम कितने NAND गेट लगेंगे?',
      sEn: '(i) OR = (Ā·B̄)̄ requires 3 NAND gates (2 as inverters for A, B + 1 NAND). (ii) XOR = A·B̄ + Ā·B requires 4 NAND gates (standard 4-NAND topology).',
      sHi: '(i) OR गेट के लिए 3 NAND गेट; (ii) XOR गेट के लिए न्यूनतम 4 NAND गेट लगते हैं।'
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
      out += '<h3>1. ' + L('Introduction', 'Topic का परिचय (Introduction)') + '</h3><p>' + L('This topic covers <b>' + tEn + '</b> completely—from energy bands and p-n junctions to JEE Advanced Zener regulators & logic gates.', 'इस टॉपिक में <b>' + tHi + '</b> की पूरी अवधारणा—ऊर्जा बैंड व p-n संधि से लेकर JEE Advanced ज़ेनर वोल्टता नियामक व लॉजिक गेट तक—शामिल है।') + '</p>';
      out += '<h3>2. ' + L('Basic Concept — From Scratch', 'Basic Concept – बिल्कुल शुरुआत से') + '</h3>' + orig;
      out += '<div class="def-box"><b>📘 3. ' + L('Definition & Key Terms', 'Definition और महत्वपूर्ण Terms') + ':</b> ' + L(info.defEn, info.defHi) + '</div>';
      out += '<h3>4. ' + L('Physical Meaning — What Really Happens', 'Physical Meaning – असल में क्या हो रहा है') + '</h3><p>' + L(info.physEn, info.physHi) + '</p>';
      out += '<h3>5. ' + L('Types / Classification', 'सभी प्रकार (Types / Classification)') + '</h3><ul><li>' + L('Intrinsic vs Extrinsic (n/p), Forward vs Reverse bias, and Universal Logic Gates in ' + title + '.', title + ' में नैज बनाम बाह्य अर्धचालक, अग्र/पश्च बायस व सार्वत्रिक गेट।') + '</li></ul>';
      out += '<h3>6. ' + L('All Necessary Formulas', 'सभी जरूरी Formulas') + '</h3><div class="fbox">' + info.fx.map(function (f) { return '<div class="frow"><div class="fl">' + L(f[0], f[1]) + '</div><div class="fx">' + f[2] + '</div></div>'; }).join('') + '</div>';
      out += '<h3>7. ' + L('Formula Derivation — Step by Step', 'Formula की Derivation – Step by Step') + '</h3><ol><li>' + L(info.derivEn, info.derivHi) + '</li></ol>';
      out += '<h3>8. ' + L('Rules & Conditions', 'सभी नियम और Conditions') + '</h3><ul><li>' + L(info.rulesEn, info.rulesHi) + '</li></ul>';
      out += '<h3>9. ' + L('2D Diagrams & Graphs', '2D Diagrams और Graphs') + '</h3><p>' + L('Use the interactive Diode / Zener Voltage Regulator simulator below.', 'नीचे दिए गए डायोड / ज़ेनर वोल्टता नियामक सिमुलेटर में V_in व R_L बदलकर I_z देखें।') + '</p><div class="slot-2d"></div>';
      out += '<h3>11. ' + L('Solved Examples — Easy to Hard', 'Solved Examples – आसान से कठिन') + '</h3><article class="ex"><div class="exh"><b>' + L('Hard Solved Example', 'कठिन हल किया गया उदाहरण') + '</b><span class="pill">JEE Advanced / Olympiad</span></div><div class="exq">' + L(info.qEn, info.qHi) + '</div><div class="sol-l">' + L('Solution', 'हल') + '</div><div class="exa">' + L(info.sEn, info.sHi) + '</div></article>';
      out += '<h3>12. ' + L('Question Solving Methods', 'अलग-अलग Question Solving Methods') + '</h3><ol><li>' + L(info.rulesEn, info.rulesHi) + '</li></ol>';
      out += '<h3>13. ' + L('Special Cases & Short Tricks', 'Special Cases और Short Tricks') + '</h3><ul><li>' + L(info.trickEn, info.trickHi) + '</li></ul>';
      out += '<h3>14. ' + L('Common Mistakes & Conceptual Traps', 'Common Mistakes और Conceptual Traps') + '</h3><ul><li>' + L(info.trapEn, info.trapHi) + '</li></ul>';
      out += '<h3>15–17. ' + L('Practice Questions (Board + Level 1 Basic to Level 5 Mastery)', 'अभ्यास प्रश्न (Board + Level 1 से Level 5 Mastery तक)') + '</h3>';
      [['Level 1 · Basic', L('Apply ' + info.fx[0][2] + ' directly.', 'सीधे मुख्य सूत्र का उपयोग करें।'), L(info.fx[0][2], info.fx[0][2]), L(info.sEn, info.sHi)],
       ['Level 2 · Intermediate', L('Solve a diode-biasing or Boolean simplification problem on ' + tEn + '.', tHi + ' पर डायोड बायसिंग या बूलियन सरलीकरण प्रश्न हल करें।'), L(info.trickEn, info.trickHi), L(info.sEn, info.sHi)],
       ['Level 3 · JEE Main', L(info.qEn.replace(/^\[[^\]]+\]\s*/, ''), info.qHi.replace(/^\[[^\]]+\]\s*/, '')), L(info.rulesEn, info.rulesHi), L(info.sEn, info.sHi)],
       ['Level 4 · JEE Advanced', L(info.qEn, info.qHi), L(info.derivEn, info.derivHi), L(info.sEn, info.sHi)],
       ['Level 5 · Mastery', L('[Olympiad] Analyze multi-diode clipper/clamper or minimum Zener load range.', '[Olympiad] बहु-डायोड परिपथ या ज़ेनर लोड सीमा का विश्लेषण करें।'), L(info.derivEn, info.derivHi), L(info.sEn, info.sHi)],
       ['Board Level', L('Draw energy bands / I-V curve / rectifier circuit and explain.', 'ऊर्जा बैंड / I-V वक्र / दिष्टकारी परिपथ बनाकर समझाएँ।'), L(info.defEn, info.defHi), L(info.derivEn, info.derivHi)]
      ].forEach(function (lv, qi) {
        out += '<article class="practice-question" data-level="' + lv[0] + '"><h4>' + L('Question ', 'प्रश्न ') + (qi + 1) + ' · ' + lv[0] + '</h4><p>' + lv[1] + '</p><details><summary>' + L('Reveal hint', 'संकेत देखें') + '</summary><p>' + lv[2] + '</p></details><details><summary>' + L('Reveal step-by-step solution', 'उत्तर व विधि देखें') + '</summary><p>' + lv[3] + '</p></details></article>';
      });
      out += '<h3>18. ' + L('Topic Summary & Revision Notes', 'Topic का Summary और Revision Notes') + '</h3><div class="good notes-only"><ul><li>' + L(info.defEn, info.defHi) + '</li><li><b>' + L('Key Formula:', 'मुख्य सूत्र:') + '</b> ' + info.fx[0][2] + '</li></ul></div></div>';
      return out;
    }

    return { h: sec.h, dg: info.dgOverride || sec.dg || null, d3: sec.d3 || null, cap: sec.cap || { en: tEn, hi: tHi }, cap3: sec.cap3 || null, visualPlan: sec.visualPlan || null, photo: sec.photo || null, body: { en: buildBody(false), hi: buildBody(true) } };
  }

  var ch = CH.filter(function (c) { return c.id === 'physics-semiconductor-electronics'; })[0];
  if (ch && Array.isArray(ch.sections)) ch.sections = ch.sections.map(upgradeSection);
})();
