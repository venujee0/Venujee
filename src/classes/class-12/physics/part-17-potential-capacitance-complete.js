// Part 17 Complete Upgrade: Class 12 Physics — Chapter 2: Electrostatic Potential and Capacitance
(function () {
  'use strict';
  var CH = window.VENU_CHAPTERS_DATA || [];
  var DG = window.VENU_DG || {};
  DG['phys12_c2_i2d'] = window.VENU_I2D_SVG('capacitor_2d');

  function cleanTitle(str) {
    return String(str || '').replace(/^\d+(?:\.\d+)*\.?\s*/, '').replace(/[.;]+$/, '').trim();
  }

  var BANK = [
    {
      re: /Work done by an electrostatic|Electric potential|SI unit|Potential due to|Equipotential|potential gradient|Potential energy/i,
      defEn: '<b>Electric Potential:</b> V = W_ext/q₀ = kq/r (scalar, Volt = J/C). <b>Dipole Potential:</b> V = kp cos θ / r². <b>Field–Potential Relation:</b> E = −∇V (E_x = −∂V/∂x). <b>Equipotential Surface:</b> W = 0 along surface, E ⊥ surface, spacing d ∝ 1/E.',
      defHi: '<b>विद्युत विभव:</b> V = W_ext/q₀ = kq/r (अदिश, वोल्ट)। <b>द्विध्रुव विभव:</b> V = kp cos θ / r²। <b>संबंध:</b> E = −∇V। <b>समविभव पृष्ठ:</b> पृष्ठ पर कार्य शून्य व E सदैव लंबवत।',
      physEn: 'Electric field ALWAYS points from HIGH potential to LOW potential! Inside a hollow charged spherical shell, E = 0 yet V = kQ/R = constant!',
      physHi: 'विद्युत क्षेत्र हमेशा उच्च विभव से निम्न विभव की ओर जाता है! गोलीय खोल के भीतर E = 0 पर विभव नियत (kQ/R) रहता है!',
      fx: [['Potential & Energy', 'विभव व स्थितिज ऊर्जा', 'V = kq/r ; E_x = −∂V/∂x ; U_sys = k q₁q₂/r ; U_dipole = −pE cos θ ; V_shell(in) = kQ/R']],
      derivEn: 'dV = −E·dr = −E_x dx − E_y dy − E_z dz ⇒ E_x = −∂V/∂x, E_y = −∂V/∂y, E_z = −∂V/∂z.',
      derivHi: 'dV = −E·dr से आंशिक अवकलन करने पर E_x = −∂V/∂x, E_y = −∂V/∂y, E_z = −∂V/∂z प्राप्त होता है।',
      rulesEn: 'For a system of n charges, total interaction pairs = n(n − 1)/2; sum k q_i q_j / r_ij over each unique pair once!',
      rulesHi: 'n आवेशों के निकाय में कुल युग्म n(n−1)/2 होते हैं; प्रत्येक युग्म की स्थितिज ऊर्जा केवल एक बार जोड़ें!',
      trickEn: 'Two concentric conducting shells (radii a < b, charges q₁, q₂): V_inner = kq₁/a + kq₂/b, V_outer = k(q₁ + q₂)/b ⇒ V_inner − V_outer = kq₁(1/a − 1/b) (independent of q₂)!',
      trickHi: 'दो संकेंद्रित गोलों (a < b, आवेश q₁, q₂) में विभवांतर V_a − V_b = kq₁(1/a − 1/b) केवल आंतरिक आवेश q₁ पर निर्भर करता है—यही वैन डी ग्राफ का सिद्धांत है!',
      trapEn: 'Saying V = 0 implies E = 0 (at the midpoint of a dipole, V = 0 while E = 2kp/a³ ≠ 0)!',
      trapHi: 'V = 0 होने पर E = 0 मान लेना—द्विध्रुव के मध्य बिंदु पर V = 0 होता है पर E ≠ 0!',
      qEn: '[JEE Adv] Three concentric spherical metallic shells A, B, C of radii a, b, c (a < b < c) have surface charge densities +σ, −σ, +σ respectively. Find the potential of shell B.',
      qHi: '[JEE Adv] a < b < c त्रिज्या वाले तीन संकेंद्रित धातु गोलों A, B, C पर पृष्ठ आवेश घनत्व क्रमशः +σ, −σ, +σ है। गोले B का विभव ज्ञात करें।',
      sEn: 'Charges: q_A = 4πa²σ, q_B = −4πb²σ, q_C = 4πc²σ. Potential at B: V_B = k(q_A + q_B)/b + k q_C / c = (σ/ε₀)[(a² − b²)/b + c] = (σ/ε₀)[a²/b − b + c].',
      sHi: 'q_A = 4πa²σ, q_B = −4πb²σ, q_C = 4πc²σ। B पर विभव V_B = (σ/ε₀)[a²/b − b + c]।'
    },
    {
      re: /Conductors in electrostatic|Electrostatic shielding|Dielectrics|Free and bound/i,
      has3D: true,
      d3Key: 'shielding3d',
      dgOverride: 'phys12_c2_i2d',
      defEn: '<b>Conductor Equilibrium:</b> E_inside = 0, ρ_inside = 0, excess charge resides ONLY on outer surface, E_surface = (σ/ε₀) n̂, entire conductor is equipotential. <b>Earthing:</b> Sets V = 0 (charge flows until V = 0). <b>Dielectric:</b> Bound surface charge σ_b = σ_free(1 − 1/K).',
      defHi: '<b>चालक संतुलन:</b> भीतर E = 0 व अतिरिक्त आवेश केवल बाहरी सतह पर, सतह पर E = σ/ε₀ लंबवत। <b>भूसंपर्कन (Earthing):</b> विभव V = 0 हो जाता है। <b>परावैद्युत:</b> प्रेरित बद्ध आवेश σ_b = σ_f(1 − 1/K)।',
      physEn: 'Earthing a conductor does NOT guarantee its charge becomes zero—it guarantees its POTENTIAL becomes zero!',
      physHi: 'किसी चालक को भू-संपर्कित करने से उसका आवेश शून्य नहीं होता, बल्कि उसका विभव V = 0 हो जाता है!',
      fx: [['Conductors & Earthing', 'चालक व परावैद्युत सूत्र', 'E_surface = σ/ε₀ ; σ_b = σ_f(1 − 1/K) ; P_mech = σ²/(2ε₀)']],
      derivEn: 'Applying Gauss pillbox across conductor surface (E_in = 0): E_out dA = (σ dA)/ε₀ ⇒ E_out = σ/ε₀.',
      derivHi: 'चालक सतह पर गॉसीय पिलबॉक्स (भीतर E = 0) लगाने पर सतह के ठीक बाहर E = σ/ε₀ सिद्ध होता है।',
      rulesEn: 'In a cavity inside a conductor carrying charge +q, induced charge on inner cavity wall is ALWAYS −q (equal and opposite)!',
      rulesHi: 'चालक की गुहा में +q आवेश रखने पर गुहा की आंतरिक दीवार पर प्रेरित आवेश सदैव −q होता है!',
      trickEn: 'When two parallel conducting plates face each other with charges Q₁ and Q₂: facing inner surfaces ALWAYS carry equal and opposite charges ±(Q₁ − Q₂)/2, and outer surfaces carry (Q₁ + Q₂)/2 each!',
      trickHi: 'समानांतर चालक प्लेटों (Q₁, Q₂) के आमने-सामने की सतहों पर ±(Q₁−Q₂)/2 और बाहरी सतहों पर (Q₁+Q₂)/2 आवेश आता है!',
      trapEn: 'Thinking a grounded inner shell has zero charge when an outer shell is charged—it actually acquires induced charge −(a/b)q_outer!',
      trapHi: 'बाहरी गोले पर आवेश होने पर भू-संपर्कित आंतरिक गोले पर आवेश शून्य मान लेना—उस पर −(a/b)q_outer आवेश प्रेरित होता है!',
      qEn: '[JEE Adv] Two large parallel conducting plates carry total charges Q₁ = +5 μC and Q₂ = −1 μC. Find the charges appearing on all four surfaces of the two plates.',
      qHi: '[JEE Adv] दो बड़ी समानांतर चालक प्लेटों पर कुल आवेश Q₁ = +5 μC व Q₂ = −1 μC है। दोनों प्लेटों की चारों सतहों पर आवेश ज्ञात करें।',
      sEn: 'Outer surfaces carry equal charge (Q₁ + Q₂)/2 = (5 − 1)/2 = +2 μC each. Inner facing surfaces carry Q₁ − 2 = +3 μC (inner left) and −3 μC (inner right). Check: −3 + 2 = −1 μC = Q₂!',
      sHi: 'दोनों बाहरी सतहों पर (5−1)/2 = +2 μC। आंतरिक आमने-सामने की सतहों पर +3 μC और −3 μC।'
    },
    {
      re: /Capacitor|Parallel-plate|series|parallel|Mixed capacitor|Energy stored|Work required|inserting\/removing|Force\/pressure|spherical capacitor|Graphs: Q–V/i,
      dgOverride: 'phys12_c2_i2d',
      defEn: '<b>Capacitance:</b> C = Q/V (Farad). Parallel-plate: C = Kε₀A/d; Partial dielectric (thickness t): C = ε₀A / (d − t + t/K). <b>Energy:</b> U = ½CV² = Q²/(2C) = ½QV; Energy density u = ½ε₀K E². <b>Series:</b> 1/C_eq = Σ(1/C_i); <b>Parallel:</b> C_eq = ΣC_i.',
      defHi: '<b>धारिता:</b> C = Q/V (फैरड)। समानांतर प्लेट: C = Kε₀A/d; आंशिक परावैद्युत: C = ε₀A/(d − t + t/K)। <b>ऊर्जा:</b> U = ½CV² = Q²/(2C); ऊर्जा घनत्व u = ½ε₀K E²।',
      physEn: 'When a battery charges capacitor C to V, battery supplies Q V = CV², capacitor stores ½CV², and the OTHER HALF (½CV²) is ALWAYS dissipated as heat in circuit resistance!',
      physHi: 'बैटरी द्वारा संधारित्र को V विभव तक आवेशित करने में बैटरी CV² ऊर्जा देती है, संधारित्र में ½CV² संचित होती है और ठीक आधी (½CV²) ऊर्जा ऊष्मा के रूप में नष्ट हो जाती है!',
      fx: [['Capacitor & Heat Loss', 'संधारित्र व ऊष्मा हानि', 'C = Kε₀A/d ; C_sph = 4πε₀ ab/(b−a) ; F_plates = Q²/(2ε₀A) ; ΔH = W_batt − ΔU ; Common V: (C₁V₁+C₂V₂)/(C₁+C₂)']],
      derivEn: 'Force between plates: one plate’s field E₁ = σ/(2ε₀) pulls the other plate’s charge Q ⇒ F = Q E₁ = Q²/(2ε₀A) = ½ ε₀ A E² (note factor of ½, NOT Q²/(ε₀A)!).',
      derivHi: 'एक प्लेट का क्षेत्र E₁ = σ/(2ε₀) दूसरी प्लेट के आवेश Q को खींचता है ⇒ F = Q²/(2ε₀A) = ½ ε₀ A E²।',
      rulesEn: 'Dielectric insertion: Battery CONNECTED ⇒ V constant, Q increases K×, U increases K×; Battery DISCONNECTED ⇒ Q constant, V drops K×, U drops K×!',
      rulesHi: 'बैटरी जुड़ी हो तो V नियत (Q व U, K गुना बढ़ते हैं); बैटरी हटी हो तो Q नियत (V व U, K गुना घटते हैं)!',
      trickEn: 'Heat lost when two charged capacitors (C₁, V₁) and (C₂, V₂) are connected in parallel: ΔH = ½ [C₁C₂/(C₁ + C₂)] (V₁ ± V₂)² (− if same polarity, + if opposite polarity)!',
      trickHi: 'दो आवेशित संधारित्रों को जोड़ने पर ऊष्मा हानि सीधे ΔH = ½[C₁C₂/(C₁+C₂)](V₁ ± V₂)² से निकालें!',
      trapEn: 'Forgetting the factor of 1/2 in plate attraction force F = Q²/(2ε₀A) or inserting dielectric without checking battery state!',
      trapHi: 'प्लेटों के बीच बल में 1/2 गुणांक भूल जाना, या परावैद्युत डालते समय बैटरी जुड़ी है या नहीं यह न देखना!',
      qEn: '[JEE Adv] A parallel-plate capacitor of capacitance C = 10 μF is charged to 100 V and disconnected from the battery. A dielectric slab of K = 4 is then inserted to completely fill the gap. Find the change in stored energy and the work done by the external agent in inserting the slab.',
      qHi: '[JEE Adv] 10 μF के संधारित्र को 100 V तक आवेशित कर बैटरी हटा दी जाती है। अब प्लेटों के बीच K = 4 का परावैद्युत भर दिया जाता है। संचित ऊर्जा में परिवर्तन व बाह्य कार्य ज्ञात करें।',
      sEn: 'Q = CV = 1000 μC (constant). Initial U_i = ½CV² = 0.5×10×10⁻⁶×10⁴ = 0.05 J. After inserting K=4, C_f = 4C = 40 μF, so U_f = Q²/(2C_f) = U_i / 4 = 0.0125 J. ΔU = −0.0375 J = −37.5 mJ. Since no battery, W_ext = ΔU = −37.5 mJ (slab is pulled IN by the plates)!',
      sHi: 'बैटरी हटी है अतः Q नियत: U_i = 0.05 J, U_f = U_i/4 = 0.0125 J ⇒ ΔU = −37.5 mJ। बाह्य कार्य W_ext = ΔU = −37.5 mJ (प्लेटें स्लैब को भीतर खींचती हैं)!'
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
      out += '<h3>1. ' + L('Introduction', 'Topic का परिचय (Introduction)') + '</h3><p>' + L('This topic covers <b>' + tEn + '</b> completely—from potential gradients and conductor earthing to JEE Advanced dielectric & heat-loss circuits.', 'इस टॉपिक में <b>' + tHi + '</b> की पूरी अवधारणा—विभव प्रवणता व चालक भूसंपर्कन से लेकर JEE Advanced परावैद्युत व ऊष्मा-हानि परिपथों तक—शामिल है।') + '</p>';
      out += '<h3>2. ' + L('Basic Concept — From Scratch', 'Basic Concept – बिल्कुल शुरुआत से') + '</h3>' + orig;
      out += '<div class="def-box"><b>📘 3. ' + L('Definition & Key Terms', 'Definition और महत्वपूर्ण Terms') + ':</b> ' + L(info.defEn, info.defHi) + '</div>';
      out += '<h3>4. ' + L('Physical Meaning — What Really Happens', 'Physical Meaning – असल में क्या हो रहा है') + '</h3><p>' + L(info.physEn, info.physHi) + '</p>';
      out += '<h3>5. ' + L('Types / Classification', 'सभी प्रकार (Types / Classification)') + '</h3><ul><li>' + L('Equipotentials, Conductors vs Dielectrics, and Series/Parallel/Bridge Capacitor networks in ' + title + '.', title + ' में समविभव पृष्ठ, चालक/परावैद्युत तथा श्रेणी/समानांतर/सेतु संधारित्र संयोजन।') + '</li></ul>';
      out += '<h3>6. ' + L('All Necessary Formulas', 'सभी जरूरी Formulas') + '</h3><div class="fbox">' + info.fx.map(function (f) { return '<div class="frow"><div class="fl">' + L(f[0], f[1]) + '</div><div class="fx">' + f[2] + '</div></div>'; }).join('') + '</div>';
      out += '<h3>7. ' + L('Formula Derivation — Step by Step', 'Formula की Derivation – Step by Step') + '</h3><ol><li>' + L(info.derivEn, info.derivHi) + '</li></ol>';
      out += '<h3>8. ' + L('Rules & Conditions', 'सभी नियम और Conditions') + '</h3><ul><li>' + L(info.rulesEn, info.rulesHi) + '</li></ul>';
      out += '<h3>9. ' + L('2D Diagrams & Graphs', '2D Diagrams और Graphs') + '</h3><p>' + L('Use the interactive Capacitor & Dielectric simulator below.', 'नीचे दिए गए संधारित्र व परावैद्युत सिमुलेटर में K व d बदलकर धारिता व ऊर्जा बदलाव देखें।') + '</p><div class="slot-2d"></div>';
      if (use3D) out += '<h3>10. ' + L('3D Model / Animation', '3D Model / Animation') + '</h3><p>' + L('Explore the interactive 3D electrostatic shielding model below.', 'नीचे दिए गए 3D मॉडल में स्थिरवैद्युत परिरक्षण देखें।') + '</p><div class="slot-3d"></div>';
      out += '<h3>11. ' + L('Solved Examples — Easy to Hard', 'Solved Examples – आसान से कठिन') + '</h3><article class="ex"><div class="exh"><b>' + L('Hard Solved Example', 'कठिन हल किया गया उदाहरण') + '</b><span class="pill">JEE Advanced / Olympiad</span></div><div class="exq">' + L(info.qEn, info.qHi) + '</div><div class="sol-l">' + L('Solution', 'हल') + '</div><div class="exa">' + L(info.sEn, info.sHi) + '</div></article>';
      out += '<h3>12. ' + L('Question Solving Methods', 'अलग-अलग Question Solving Methods') + '</h3><ol><li>' + L('Use nodal analysis (junction charge conservation Σq_isolated = const) for multi-capacitor circuits and ΔH = W_batt − ΔU for heat loss.', 'जटिल संधारित्र परिपथ में नोडल विधि (विलगित संधि पर कुल आवेश नियत) तथा ऊष्मा हानि में ΔH = W_batt − ΔU लगाएँ।') + '</li></ol>';
      out += '<h3>13. ' + L('Special Cases & Short Tricks', 'Special Cases और Short Tricks') + '</h3><ul><li>' + L(info.trickEn, info.trickHi) + '</li></ul>';
      out += '<h3>14. ' + L('Common Mistakes & Conceptual Traps', 'Common Mistakes और Conceptual Traps') + '</h3><ul><li>' + L(info.trapEn, info.trapHi) + '</li></ul>';
      out += '<h3>15–17. ' + L('Practice Questions (Board + Level 1 Basic to Level 5 Mastery)', 'अभ्यास प्रश्न (Board + Level 1 से Level 5 Mastery तक)') + '</h3>';
      [['Level 1 · Basic', L('Apply ' + info.fx[0][2] + ' directly.', 'सीधे मुख्य सूत्र का उपयोग करें।'), L(info.fx[0][2], info.fx[0][2]), L(info.sEn, info.sHi)],
       ['Level 2 · Intermediate', L('Solve a parallel-plate dielectric or equipotential problem on ' + tEn + '.', tHi + ' पर परावैद्युत या समविभव प्रश्न हल करें।'), L(info.trickEn, info.trickHi), L(info.sEn, info.sHi)],
       ['Level 3 · JEE Main', L(info.qEn.replace(/^\[[^\]]+\]\s*/, ''), info.qHi.replace(/^\[[^\]]+\]\s*/, '')), L(info.rulesEn, info.rulesHi), L(info.sEn, info.sHi)],
       ['Level 4 · JEE Advanced', L(info.qEn, info.qHi), L(info.derivEn, info.derivHi), L(info.sEn, info.sHi)],
       ['Level 5 · Mastery', L('[Olympiad] Analyze concentric-shell earthing, symmetry-cube capacitor, or dielectric force in ' + tEn + '.', '[Olympiad] ' + tHi + ' में संकेंद्रित गोला भूसंपर्कन या परावैद्युत बल हल करें।'), L(info.derivEn, info.derivHi), L(info.sEn, info.sHi)],
       ['Board Level', L('State and derive the core formula of ' + tEn + '.', tHi + ' का मुख्य सूत्र व्युत्पत्ति सहित लिखें।'), L(info.defEn, info.defHi), L(info.derivEn, info.derivHi)]
      ].forEach(function (lv, qi) {
        out += '<article class="practice-question" data-level="' + lv[0] + '"><h4>' + L('Question ', 'प्रश्न ') + (qi + 1) + ' · ' + lv[0] + '</h4><p>' + lv[1] + '</p><details><summary>' + L('Reveal hint', 'संकेत देखें') + '</summary><p>' + lv[2] + '</p></details><details><summary>' + L('Reveal step-by-step solution', 'उत्तर व विधि देखें') + '</summary><p>' + lv[3] + '</p></details></article>';
      });
      out += '<h3>18. ' + L('Topic Summary & Revision Notes', 'Topic का Summary और Revision Notes') + '</h3><div class="good notes-only"><ul><li>' + L(info.defEn, info.defHi) + '</li><li><b>' + L('Key Formula:', 'मुख्य सूत्र:') + '</b> ' + info.fx[0][2] + '</li></ul></div></div>';
      return out;
    }

    return { h: sec.h, dg: info.dgOverride || sec.dg || null, d3: (use3D ? info.d3Key : null) || sec.d3 || null, cap: sec.cap || { en: tEn, hi: tHi }, cap3: (use3D ? (sec.cap || { en: tEn, hi: tHi }) : null) || sec.cap3 || null, visualPlan: sec.visualPlan || null, photo: sec.photo || null, body: { en: buildBody(false), hi: buildBody(true) } };
  }

  var ch = CH.filter(function (c) { return c.id === 'physics-electrostatic-potential-and-capacitance'; })[0];
  if (ch && Array.isArray(ch.sections)) ch.sections = ch.sections.map(upgradeSection);
})();
