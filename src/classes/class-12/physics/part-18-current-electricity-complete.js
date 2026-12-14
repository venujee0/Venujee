// Part 18 Complete Upgrade: Class 12 Physics — Chapter 3: Current Electricity
(function () {
  'use strict';
  var CH = window.VENU_CHAPTERS_DATA || [];
  var DG = window.VENU_DG || {};
  DG['phys12_c3_i2d'] = window.VENU_I2D_SVG('rc_circuit_2d');

  function cleanTitle(str) {
    return String(str || '').replace(/^\d+(?:\.\d+)*\.?\s*/, '').replace(/[.;]+$/, '').trim();
  }

  var BANK = [
    {
      re: /Electric current|Metallic conductor|Drift velocity|Current density|Ohm's law|Resistance|Temperature dependence|Non-linear/i,
      defEn: '<b>Electric Current:</b> I = dq/dt = n e A v_d (scalar, Ampere). <b>Drift Velocity:</b> v_d = (e E / m) τ = μ E (μ = mobility). <b>Microscopic Ohm’s Law:</b> J = σ E (σ = n e² τ / m = 1/ρ). <b>Resistance:</b> R = ρL/A; R(T) = R₀(1 + αΔT).',
      defHi: '<b>विद्युत धारा:</b> I = dq/dt = n e A v_d (अदिश, ऐम्पियर)। <b>अपवाह वेग:</b> v_d = (eE/m)τ = μE। <b>सूक्ष्म ओम नियम:</b> J = σE। <b>प्रतिरोध:</b> R = ρL/A; R(T) = R₀(1 + αΔT)।',
      physEn: 'When temperature rises, metals show HIGHER resistivity (τ drops due to lattice vibrations, α > 0), while semiconductors show LOWER resistivity (n rises exponentially, α < 0)!',
      physHi: 'ताप बढ़ने पर धातुओं में श्रांतिकाल τ घटने से प्रतिरोधकता बढ़ती है (α > 0), जबकि अर्धचालकों में n बढ़ने से प्रतिरोधकता घटती है (α < 0)!',
      fx: [['Drift, Ohm & Stretching', 'अपवाह व प्रतिरोध सूत्र', 'I = neAv_d ; v_d = eEτ/m ; J = σE ; R = ρL/A ; Stretch(const V): R\' = n²R']],
      derivEn: 'Average electron velocity between collisions: v_d = (eE/m)τ. Total charge crossing area A in dt: dq = n e (A v_d dt) ⇒ I = n e A v_d.',
      derivHi: 'दो टक्करों के बीच औसत वेग v_d = (eE/m)τ से dt समय में आवेश dq = neAv_d dt ⇒ I = neAv_d सिद्ध होता है।',
      rulesEn: 'If a wire is stretched to n times its original length (volume constant, A drops to A/n): R_new = n² R_old! For small % stretch (<5%): %ΔR ≈ 2(%ΔL)!',
      rulesHi: 'तार को खींचकर n गुना लंबा करने पर (आयतन नियत) नया प्रतिरोध R\' = n² R हो जाता है!',
      trickEn: 'In a non-uniform tapered wire carrying steady current I, I is constant everywhere, so J ∝ 1/A, E ∝ 1/A, and v_d ∝ 1/A!',
      trickHi: 'असमान मोटाई के तार में स्थायी धारा I हर जगह समान रहती है, अतः J, E व v_d सभी 1/A के अनुपाती होते हैं!',
      trapEn: 'Thinking electric current is a vector because we draw arrows—current obeys scalar addition at junctions (KCL), NOT vector addition!',
      trapHi: 'तीर का निशान देखकर विद्युत धारा को सदिश मान लेना—यह अदिश है क्योंकि संधि पर बीजगणितीय रूप से जुड़ती है!',
      qEn: '[JEE Adv] A solid frustum of a cone of length L has circular end radii r₁ and r₂ (r₂ > r₁) and uniform resistivity ρ. Find its electrical resistance between the two circular ends.',
      qHi: '[JEE Adv] L लंबाई व ρ प्रतिरोधकता वाले शंकु के छिन्नक (frustum) के दोनों वृत्ताकार सिरों की त्रिज्याएँ r₁ व r₂ हैं। दोनों सिरों के बीच प्रतिरोध ज्ञात करें।',
      sEn: 'At distance x from r₁ end, radius r(x) = r₁ + (r₂ − r₁)x/L. Slice dx has dR = ρ dx / [π r(x)²]. Integrating from x = 0 to L with dr = [(r₂−r₁)/L]dx gives R = ρ L / (π r₁ r₂)!',
      sHi: 'dx मोटाई की पतली चकती dR = ρdx/(πr²) का समाकलन करने पर R = ρ L / (π r₁ r₂) प्राप्त होता है।'
    },
    {
      re: /Resistors in series|Mixed resistor|Electrical energy and power|Cell, emf|Cells in series|Cells in parallel|Kirchhoff|Multi-loop|Wheatstone|Metre bridge|Potentiometer|Galvanometer|Circuit graphs|Heating|RC circuit/i,
      dgOverride: 'phys12_c3_i2d',
      defEn: '<b>Kirchhoff’s Laws:</b> KCL: ΣI = 0 (charge conservation); KVL: ΣΔV = 0 (energy conservation). <b>Cell:</b> V = E − Ir (discharging), V = E + Ir (charging). <b>Wheatstone:</b> P/Q = R/S. <b>RC Transient:</b> q(t) = CV(1 − e^{−t/RC}), τ = R_eq C.',
      defHi: '<b>किरचॉफ नियम:</b> KCL: ΣI = 0 (आवेश संरक्षण); KVL: ΣΔV = 0 (ऊर्जा संरक्षण)। <b>सेल:</b> V = E − Ir (निरावेशन), V = E + Ir (आवेशन)। <b>व्हीटस्टोन:</b> P/Q = R/S। <b>RC परिपथ:</b> τ = R_eq C।',
      physEn: 'Maximum Power Transfer Theorem: A cell (E, r) delivers maximum power P_max = E²/(4r) to external load R when R = r (at 50% efficiency)!',
      physHi: 'अधिकतम शक्ति अंतरण प्रमेय: बाह्य प्रतिरोध R = r (आंतरिक प्रतिरोध) होने पर लोड को अधिकतम शक्ति P_max = E²/(4r) मिलती है!',
      fx: [['Cells, Bridges & RC', 'सेल, सेतु व RC सूत्र', 'E_eq/r_eq = Σ(E_i/r_i) ; P/Q = R/S ; P_max = E²/(4r) ; q(t) = Q₀(1 − e^{−t/τ}) ; τ = R_eq C']],
      derivEn: 'In RC charging: E − iR − q/C = 0 ⇒ R(dq/dt) = E − q/C. Integrating gives q(t) = CE(1 − e^{−t/(RC)}) and i(t) = (E/R)e^{−t/(RC)}.',
      derivHi: 'RC आवेशन में E − R(dq/dt) − q/C = 0 का समाकलन करने पर q(t) = CE(1 − e^{−t/RC}) प्राप्त होता है।',
      rulesEn: 'To find RC time constant τ = R_eq C in a multi-resistor circuit, short-circuit all ideal batteries, open-circuit all ideal current sources, and find R_eq across the capacitor terminals!',
      rulesHi: 'जटिल RC परिपथ में τ = R_eq C निकालने हेतु सभी आदर्श बैटरियों को शॉर्ट-सर्किट कर संधारित्र के सिरों पर R_eq निकालें!',
      trickEn: 'In a symmetric resistor cube (12 equal resistors R): R_body_diag = 5R/6, R_face_diag = 3R/4, R_adjacent_edge = 7R/12!',
      trickHi: '12 समान प्रतिरोधों R वाले घन में: काय-विकर्ण 5R/6, फलक-विकर्ण 3R/4, और संलग्न भुजा 7R/12 होती है!',
      trapEn: 'Assuming a capacitor conducts steady DC at t → ∞ (at steady state, capacitor acts as an OPEN CIRCUIT with i_C = 0, while at t = 0 uncharged it acts as a SHORT CIRCUIT with V_C = 0)!',
      trapHi: 't → ∞ पर संधारित्र को शॉर्ट मान लेना—t = 0 (अनावेशित) पर यह शॉर्ट सर्किट (V_C = 0) और t → ∞ पर ओपन सर्किट (i_C = 0) होता है!',
      qEn: '[JEE Adv] Two identical cells of emf E and internal resistance r are connected in parallel across an external resistor R. Find the value of R for which the power dissipated in R is maximum, and find that maximum power.',
      qHi: '[JEE Adv] E विद्युत वाहक बल व r आंतरिक प्रतिरोध के दो समान सेल समानांतर क्रम में जुड़े हैं और बाह्य प्रतिरोध R से जुड़े हैं। R में अधिकतम शक्ति के लिए R व P_max ज्ञात करें।',
      sEn: 'Parallel cells give E_eq = E and r_eq = r/2. Power in R is P = [E / (R + r/2)]² R. By Maximum Power Transfer, P is max when R = r_eq = r/2! Then P_max = E² / (4 r_eq) = E² / (2r).',
      sHi: 'समानांतर सेलों का E_eq = E व r_eq = r/2। अधिकतम शक्ति के लिए R = r_eq = r/2 ⇒ P_max = E² / (4·r/2) = E² / (2r)।'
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
      out += '<h3>1. ' + L('Introduction', 'Topic का परिचय (Introduction)') + '</h3><p>' + L('This topic covers <b>' + tEn + '</b> completely—from microscopic electron drift to JEE Advanced Kirchhoff, bridges, and RC transients.', 'इस टॉपिक में <b>' + tHi + '</b> की पूरी अवधारणा—अपवाह वेग से लेकर JEE Advanced किरचॉफ, सेतु व RC क्षणिक परिपथों तक—शामिल है।') + '</p>';
      out += '<h3>2. ' + L('Basic Concept — From Scratch', 'Basic Concept – बिल्कुल शुरुआत से') + '</h3>' + orig;
      out += '<div class="def-box"><b>📘 3. ' + L('Definition & Key Terms', 'Definition और महत्वपूर्ण Terms') + ':</b> ' + L(info.defEn, info.defHi) + '</div>';
      out += '<h3>4. ' + L('Physical Meaning — What Really Happens', 'Physical Meaning – असल में क्या हो रहा है') + '</h3><p>' + L(info.physEn, info.physHi) + '</p>';
      out += '<h3>5. ' + L('Types / Classification', 'सभी प्रकार (Types / Classification)') + '</h3><ul><li>' + L('Ohmic vs Non-ohmic, Series/Parallel/Bridge networks, and Steady vs RC Transient states in ' + title + '.', title + ' में ओमिक/अन-ओमिक, श्रेणी/समानांतर/सेतु तथा स्थायी/RC क्षणिक अवस्थाएँ।') + '</li></ul>';
      out += '<h3>6. ' + L('All Necessary Formulas', 'सभी जरूरी Formulas') + '</h3><div class="fbox">' + info.fx.map(function (f) { return '<div class="frow"><div class="fl">' + L(f[0], f[1]) + '</div><div class="fx">' + f[2] + '</div></div>'; }).join('') + '</div>';
      out += '<h3>7. ' + L('Formula Derivation — Step by Step', 'Formula की Derivation – Step by Step') + '</h3><ol><li>' + L(info.derivEn, info.derivHi) + '</li></ol>';
      out += '<h3>8. ' + L('Rules & Conditions', 'सभी नियम और Conditions') + '</h3><ul><li>' + L(info.rulesEn, info.rulesHi) + '</li></ul>';
      out += '<h3>9. ' + L('2D Diagrams & Graphs', '2D Diagrams और Graphs') + '</h3><p>' + L('Use the interactive RC Charging & Time Constant simulator below.', 'नीचे दिए गए RC आवेशन व समय-नियतांक सिमुलेटर में R व C बदलकर वक्र देखें।') + '</p><div class="slot-2d"></div>';
      out += '<h3>11. ' + L('Solved Examples — Easy to Hard', 'Solved Examples – आसान से कठिन') + '</h3><article class="ex"><div class="exh"><b>' + L('Hard Solved Example', 'कठिन हल किया गया उदाहरण') + '</b><span class="pill">JEE Advanced / Olympiad</span></div><div class="exq">' + L(info.qEn, info.qHi) + '</div><div class="sol-l">' + L('Solution', 'हल') + '</div><div class="exa">' + L(info.sEn, info.sHi) + '</div></article>';
      out += '<h3>12. ' + L('Question Solving Methods', 'अलग-अलग Question Solving Methods') + '</h3><ol><li>' + L('Apply symmetry folding or nodal KCL for resistor networks, and evaluate t=0 (short) vs t→∞ (open) in RC circuits.', 'जटिल नेटवर्क में सममिति या नोडल KCL लगाएँ, तथा RC में t=0 (शॉर्ट) व t→∞ (ओपन) की जाँच करें।') + '</li></ol>';
      out += '<h3>13. ' + L('Special Cases & Short Tricks', 'Special Cases और Short Tricks') + '</h3><ul><li>' + L(info.trickEn, info.trickHi) + '</li></ul>';
      out += '<h3>14. ' + L('Common Mistakes & Conceptual Traps', 'Common Mistakes और Conceptual Traps') + '</h3><ul><li>' + L(info.trapEn, info.trapHi) + '</li></ul>';
      out += '<h3>15–17. ' + L('Practice Questions (Board + Level 1 Basic to Level 5 Mastery)', 'अभ्यास प्रश्न (Board + Level 1 से Level 5 Mastery तक)') + '</h3>';
      [['Level 1 · Basic', L('Apply ' + info.fx[0][2] + ' directly.', 'सीधे मुख्य सूत्र का उपयोग करें।'), L(info.fx[0][2], info.fx[0][2]), L(info.sEn, info.sHi)],
       ['Level 2 · Intermediate', L('Solve a cell-combination, Wheatstone, or potentiometer problem on ' + tEn + '.', tHi + ' पर सेल संयोजन, व्हीटस्टोन या विभवमापी प्रश्न हल करें।'), L(info.trickEn, info.trickHi), L(info.sEn, info.sHi)],
       ['Level 3 · JEE Main', L(info.qEn.replace(/^\[[^\]]+\]\s*/, ''), info.qHi.replace(/^\[[^\]]+\]\s*/, '')), L(info.rulesEn, info.rulesHi), L(info.sEn, info.sHi)],
       ['Level 4 · JEE Advanced', L(info.qEn, info.qHi), L(info.derivEn, info.derivHi), L(info.sEn, info.sHi)],
       ['Level 5 · Mastery', L('[Olympiad] Solve the frustum-resistance integral, resistor cube, or multi-loop RC transient in ' + tEn + '.', '[Olympiad] ' + tHi + ' में छिन्नक प्रतिरोध, घन नेटवर्क या RC क्षणिक हल करें।'), L(info.derivEn, info.derivHi), L(info.sEn, info.sHi)],
       ['Board Level', L('State and derive the core law/formula of ' + tEn + '.', tHi + ' का मुख्य नियम व सूत्र व्युत्पत्ति सहित लिखें।'), L(info.defEn, info.defHi), L(info.derivEn, info.derivHi)]
      ].forEach(function (lv, qi) {
        out += '<article class="practice-question" data-level="' + lv[0] + '"><h4>' + L('Question ', 'प्रश्न ') + (qi + 1) + ' · ' + lv[0] + '</h4><p>' + lv[1] + '</p><details><summary>' + L('Reveal hint', 'संकेत देखें') + '</summary><p>' + lv[2] + '</p></details><details><summary>' + L('Reveal step-by-step solution', 'उत्तर व विधि देखें') + '</summary><p>' + lv[3] + '</p></details></article>';
      });
      out += '<h3>18. ' + L('Topic Summary & Revision Notes', 'Topic का Summary और Revision Notes') + '</h3><div class="good notes-only"><ul><li>' + L(info.defEn, info.defHi) + '</li><li><b>' + L('Key Formula:', 'मुख्य सूत्र:') + '</b> ' + info.fx[0][2] + '</li></ul></div></div>';
      return out;
    }

    return { h: sec.h, dg: info.dgOverride || sec.dg || null, d3: sec.d3 || null, cap: sec.cap || { en: tEn, hi: tHi }, cap3: sec.cap3 || null, visualPlan: sec.visualPlan || null, photo: sec.photo || null, body: { en: buildBody(false), hi: buildBody(true) } };
  }

  var ch = CH.filter(function (c) { return c.id === 'physics-current-electricity'; })[0];
  if (ch && Array.isArray(ch.sections)) ch.sections = ch.sections.map(upgradeSection);
})();
