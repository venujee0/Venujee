// Class 12 Physics Complete Upgrade (Unit 1): Bridge, Electrostatics, Capacitance & Current Electricity
// Preserves ALL 82 original topics across Chapters 0, 1, 2, 3 with 18-point structure + hard JEE Adv/Olympiad examples.
(function () {
  'use strict';
  var CH = window.VENU_CHAPTERS_DATA || [];
  var DG = window.VENU_DG || {};
  DG['phys12_coul_i2d'] = '<div class="i2d" data-i2d="coulomb_dipole_2d"></div>';
  DG['phys12_rc_i2d'] = '<div class="i2d" data-i2d="rc_transient_2d"></div>';

  function cleanTitle(str) {
    return String(str || '').replace(/^\d+(?:\.\d+)*\.?\s*/, '').replace(/\s*—\s*अवधारणा$/, '').trim();
  }

  var BANK = [
    {
      re: /Vector Symmetry|Potential Gradient|Electric charge|Conductors, insulators|Methods of charging|Conservation of charge|Coulomb|SI unit of charge|Principle of superposition|Resultant force|Continuous charge|Electric field|field lines/i,
      dgOverride: 'phys12_coul_i2d',
      defEn: '<b>Coulomb’s Law:</b> F = k q₁ q₂ / r² (k = 1/(4πε₀) = 9 × 10⁹ N·m²/C²). <b>Electric Field:</b> E = F/q₀ = kq/r² r̂. <b>Quantisation:</b> q = ±ne (e = 1.6 × 10⁻¹⁹ C).',
      defHi: '<b>कूलॉम नियम:</b> F = k q₁ q₂ / r² (k = 9 × 10⁹ N·m²/C²)। <b>विद्युत क्षेत्र:</b> E = F/q₀ = kq/r² r̂। <b>क्वांटमीकरण:</b> q = ±ne।',
      physEn: 'Electric field lines originate on + charges, terminate on − charges, NEVER cross each other, and are always perpendicular to a conductor’s surface in equilibrium!',
      physHi: 'विद्युत क्षेत्र रेखाएँ धनावेश से निकलकर ऋणावेश पर समाप्त होती हैं, कभी आपस में नहीं काटतीं और चालक की सतह के लंबवत होती हैं!',
      fx: [['Coulomb & Field', 'कूलॉम व विद्युत क्षेत्र', 'F = kq₁q₂/r² ; E = kq/r² ; Ring(axis): E = kQx/(R²+x²)^{3/2} ; Wire: E = 2kλ/r ; Sheet: E = σ/(2ε₀)']],
      derivEn: 'Superpose dE = k dq / r² along symmetry axes; perpendicular components cancel, leaving E_net = ∫ dE cos θ.',
      derivHi: 'सममिति के अनुसार लंबवत घटक कट जाते हैं और अक्षीय घटक dE cos θ का समाकलन कर E_net निकाला जाता है।',
      rulesEn: 'In a medium of dielectric constant K (ε_r): F_med = F_air / K (when charges are fixed).',
      rulesHi: 'K परावैद्युतांक वाले माध्यम में कूलॉम बल 1/K गुना हो जाता है।',
      trickEn: 'Null point between two same-sign charges q₁, q₂ at distance d lies between them at x = d / (1 + √(q₂/q₁)) from q₁!',
      trickHi: 'समान चिह्न के दो आवेशों के बीच शून्य-क्षेत्र बिंदु q₁ से x = d / (1 + √(q₂/q₁)) दूरी पर होता है!',
      trapEn: 'Applying F = kq₁q₂/r² to finite conducting spheres close together—induced charges shift effective separation!',
      trapHi: 'पास रखे बड़े चालक गोलों पर सीधे बिंदु-आवेश सूत्र लगा देना—प्रेरण से आवेश वितरण खिसक जाता है!',
      qEn: '[JEE Adv] A thin non-conducting ring of radius R has total charge Q distributed uniformly. Find the distance x along its axis where electric field E is maximum, and find E_max.',
      qHi: '[JEE Adv] R त्रिज्या की अचालक वलय पर Q आवेश एकसमान वितरित है। अक्ष पर वह दूरी x ज्ञात करें जहाँ विद्युत क्षेत्र E अधिकतम हो, तथा E_max निकालें।',
      sEn: 'E(x) = kQx / (R² + x²)^{3/2}. Set dE/dx = 0: (R² + x²)^{3/2} − x · (3/2)(R² + x²)^{1/2}(2x) = 0 ⇒ R² + x² = 3x² ⇒ x = ±R/√2. Substitute back: E_max = 2 k Q / (3√3 R²).',
      sHi: 'dE/dx = 0 रखने पर R² + x² = 3x² ⇒ x = ±R/√2 तथा E_max = 2kQ / (3√3 R²)।'
    },
    {
      re: /Electric dipole|Electric flux|Gauss's law|Gaussian surfaces|infinitely long|plane sheet|spherical shell|shielding/i,
      has3D: true,
      d3Key: 'dipole3d',
      dgOverride: 'phys12_coul_i2d',
      defEn: '<b>Electric Dipole:</b> p = q(2a) (from −q to +q). E_axial = 2kp/r³, E_eq = −kp/r³ (r ≫ a). Torque τ = p × E, U = −p · E. <b>Gauss’s Law:</b> ∮ E · dA = q_enclosed / ε₀.',
      defHi: '<b>विद्युत द्विध्रुव:</b> p = q(2a) (−q से +q)। E_अक्षीय = 2kp/r³, E_निरक्षीय = −kp/r³। बलाघूर्ण τ = p × E, ऊर्जा U = −p · E। <b>गॉस नियम:</b> ∮ E·dA = q_in / ε₀।',
      physEn: 'Total electric flux through ANY closed surface depends ONLY on enclosed charge q_in—completely independent of surface shape, size, or external charges!',
      physHi: 'किसी बंद पृष्ठ से कुल विद्युत फ्लक्स केवल भीतर बंद आवेश q_in पर निर्भर करता है, पृष्ठ के आकार या बाहरी आवेशों पर नहीं!',
      fx: [['Dipole & Gauss Law', 'द्विध्रुव व गॉस नियम', 'E_ax = 2kp/r³ ; E_eq = kp/r³ ; τ = pE sin θ ; U = −pE cos θ ; Φ = ∮E·dA = q_in/ε₀']],
      derivEn: 'Spherical Gaussian surface of radius r around point q: ∮ E·dA = E(4πr²) = q/ε₀ ⇒ E = q/(4πε₀r²).',
      derivHi: 'q आवेश के चारों ओर r त्रिज्या का गोलीय गॉसीय पृष्ठ लेने पर E(4πr²) = q/ε₀ ⇒ E = kq/r² सिद्ध होता है।',
      rulesEn: 'In a cube of side a with charge q at ONE corner, share q equally among 8 cubes meeting at that corner: Φ_cube = q/(8ε₀), and each of the 3 opposite faces gets q/(24ε₀)!',
      rulesHi: 'घन के एक कोने पर q आवेश रखने पर घन से कुल फ्लक्स q/(8ε₀) और सामने के 3 फलकों में से प्रत्येक से q/(24ε₀) गुजरता है!',
      trickEn: 'Force on dipole in non-uniform field: F = (p · ∇)E = p (dE/dx); two dipoles along axis attract with F = 6 k p₁ p₂ / r⁴!',
      trickHi: 'असमान क्षेत्र में द्विध्रुव पर बल F = p(dE/dx); अक्षीय दो द्विध्रुवों के बीच बल F = 6kp₁p₂/r⁴ होता है!',
      trapEn: 'Assuming E in Gauss’s law ∮E·dA = q_in/ε₀ is produced ONLY by q_in—E is due to ALL charges (inside + outside), though external charges contribute zero net flux!',
      trapHi: 'गॉस नियम में E को केवल अंदर के आवेशों का क्षेत्र मान लेना—E सभी आवेशों (भीतर + बाहर) का परिणामी क्षेत्र होता है!',
      qEn: '[JEE Adv] A point charge q is placed at the center of the open circular base of a right circular cone of radius R and height h. Find the electric flux passing through the curved surface of the cone.',
      qHi: '[JEE Adv] R त्रिज्या व h ऊँचाई के शंकु के खुले वृत्ताकार आधार के केंद्र पर q आवेश रखा है। शंकु के वक्र पृष्ठ से गुजरने वाला विद्युत फ्लक्स ज्ञात करें।',
      sEn: 'Enclose q with a second identical inverted cone (total closed volume encloses q ⇒ total flux = q/ε₀). By symmetry, half goes through each cone’s curved surface: Φ_curved = q / (2ε₀)!',
      sHi: 'नीचे दूसरा समान उल्टा शंकु लगाकर बंद पृष्ठ बनाएँ; कुल फ्लक्स q/ε₀ है, अतः सममिति से एक शंकु के वक्र पृष्ठ से फ्लक्स = q / (2ε₀)!'
    },
    {
      re: /Work done by an electrostatic|Electric potential|Potential due to|Equipotential|potential gradient|Potential energy|Conductors in electrostatic|shielding|Dielectrics|Free and bound|Capacitor|Parallel-plate|Capacitors in series|Capacitors in parallel|Mixed capacitor|Energy stored|Work required|inserting|Force\/pressure|Isolated conductor|Graphs: Q–V/i,
      has3D: true,
      d3Key: 'capacitor3d',
      dgOverride: 'phys12_coul_i2d',
      defEn: '<b>Electric Potential:</b> V = kq/r (scalar), E = −∇V (E_x = −∂V/∂x). <b>Capacitance:</b> C = Q/V; Parallel plate C = Kε₀A/d. <b>Energy:</b> U = ½CV² = Q²/(2C) = ½QV; Energy density u = ½ε₀E².',
      defHi: '<b>विद्युत विभव:</b> V = kq/r (अदिश), E = −dV/dr। <b>धारिता:</b> C = Q/V; समानांतर प्लेट C = Kε₀A/d। <b>ऊर्जा:</b> U = ½CV² = Q²/(2C); ऊर्जा घनत्व u = ½ε₀E²।',
      physEn: 'Inserting a dielectric slab K: if battery is CONNECTED (V const), C↑, Q↑, U↑, E same; if battery is DISCONNECTED (Q const), C↑, V↓, E↓, U↓!',
      physHi: 'परावैद्युत पट्टी डालने पर: बैटरी जुड़ी हो (V नियत) तो Q व U बढ़ते हैं; बैटरी हटी हो (Q नियत) तो V, E व U घटते हैं!',
      fx: [['Potential & Capacitance', 'विभव व धारिता सूत्र', 'V = kq/r ; E = −dV/dr ; C = Kε₀A/d ; Slab(t): C = ε₀A/(d−t+t/K) ; U = ½CV² ; F_plate = Q²/(2ε₀A)']],
      derivEn: 'Work to charge capacitor from 0 to Q: W = ∫₀^Q (q/C)dq = Q²/(2C) = ½CV². Battery supplies Q·V = CV², so half (½CV²) is lost as heat in wires!',
      derivHi: 'संधारित्र को Q तक आवेशित करने में संचित ऊर्जा U = ∫(q/C)dq = Q²/(2C) = ½CV² होती है, जबकि बैटरी द्वारा दिया गया कार्य CV² का आधा तारों में ऊष्मा बनकर नष्ट होता है!',
      rulesEn: 'Equipotential surfaces are ALWAYS perpendicular to electric field lines, and work done moving any charge along an equipotential surface is ZERO!',
      rulesHi: 'समविभव पृष्ठ हमेशा विद्युत क्षेत्र के लंबवत होते हैं और इस पर आवेश घुमाने में कार्य शून्य होता है!',
      trickEn: 'Force between plates of a parallel-plate capacitor is F = Q²/(2ε₀A) = ½ ε₀ A E² (Notice the factor of 1/2 because one plate’s field on the other is E/2 = σ/(2ε₀))!',
      trickHi: 'संधारित्र की दोनों प्लेटों के बीच आकर्षण बल F = Q²/(2ε₀A) = ½ ε₀ A E² (1/2 गुणांक याद रखें)!',
      trapEn: 'Writing force between capacitor plates as Q·E instead of Q·(E/2)!',
      trapHi: 'प्लेटों के बीच बल को QE लिख देना—एक प्लेट दूसरे पर केवल अपना आधा क्षेत्र E/2 लगाती है, अतः बल QE/2 होता है!',
      qEn: '[JEE Adv] Two capacitors C₁ = 2 μF (charged to 100 V) and C₂ = 4 μF (charged to 40 V) are connected in parallel with opposite polarities (+ of C₁ to − of C₂). Find the common potential V_common and total heat dissipated.',
      qHi: '[JEE Adv] C₁ = 2 μF (100 V तक आवेशित) और C₂ = 4 μF (40 V तक आवेशित) को विपरीत ध्रुवता से समानांतर जोड़ा जाता है। उभयनिष्ठ विभव व उत्पन्न ऊष्मा ज्ञात करें।',
      sEn: 'Q₁ = 200 μC, Q₂ = 160 μC. Net charge with opposite polarity: Q_net = |200 − 160| = 40 μC. V_common = 40/(2 + 4) = 20/3 V ≈ 6.67 V. Heat loss ΔH = ½[C₁C₂/(C₁+C₂)](V₁ + V₂)² = ½(8/6)(140)² = (2/3)(19600) ≈ 13,067 μJ = 13.07 mJ.',
      sHi: 'विपरीत ध्रुवता से नेट आवेश = |200−160| = 40 μC ⇒ V = 40/6 = 6.67 V। ऊष्मा हानि ΔH = ½[C₁C₂/(C₁+C₂)](V₁+V₂)² = 13.07 mJ।'
    },
    {
      re: /Electric current|Metallic conductor|Drift velocity|Current density|Ohm's law|Resistance|Temperature dependence|Resistors|Mixed resistor|Electrical energy|Cell, emf|Cells in series|Cells in parallel|Kirchhoff|Wheatstone|Metre bridge|Potentiometer|Galvanometer|Non-linear|power matching|RC circuit/i,
      dgOverride: 'phys12_rc_i2d',
      defEn: '<b>Drift & Ohm:</b> I = n e A v_d, v_d = (eE/m)τ, J = σ E. <b>Resistance:</b> R = ρL/A. <b>Cell:</b> V = ε − Ir (discharging), V = ε + Ir (charging). <b>Kirchhoff:</b> ΣI = 0 (charge), ΣΔV = 0 (energy). <b>RC Charging:</b> q(t) = Cε(1 − e^{−t/RC}).',
      defHi: '<b>अपवाह वेग व ओम नियम:</b> I = n e A v_d, J = σ E, R = ρL/A। <b>सेल:</b> V = ε − Ir। <b>किरचॉफ नियम:</b> ΣI = 0 व ΣΔV = 0। <b>RC परिपथ:</b> q(t) = Cε(1 − e^{−t/RC})।',
      physEn: 'When a wire is stretched to n times its original length (volume constant), resistance becomes n² times (R\' = n² R)! Maximum power is transferred to load R when R = r_internal!',
      physHi: 'समान आयतन रखते हुए तार को n गुना लंबा खींचने पर प्रतिरोध n² गुना हो जाता है (R\' = n²R)! बाह्य लोड में अधिकतम शक्ति तब मिलती है जब R = r_internal हो!',
      fx: [['Current, Bridges & RC', 'धारा, सेतु व RC सूत्र', 'I = neAv_d ; R\'=n²R ; P_max = ε²/(4r) at R=r ; Wheatstone: P/Q = R/S ; τ = R_eq C ; q(t) = q_0(1 − e^{−t/τ})']],
      derivEn: 'RC charging loop: ε − iR − q/C = 0 ⇒ R(dq/dt) = ε − q/C ⇒ ∫₀^q dq/(Cε − q) = ∫₀^t dt/(RC) ⇒ q(t) = Cε(1 − e^{−t/RC}).',
      derivHi: 'RC लूप समीकरण R(dq/dt) + q/C = ε का समाकलन करने पर q(t) = Cε(1 − e^{−t/RC}) प्राप्त होता है।',
      rulesEn: 'At t = 0 (unperturbed uncharged capacitor), an uncharged capacitor acts like a SHORT CIRCUIT (ΔV = 0); at t → ∞ (steady state), any capacitor acts like an OPEN CIRCUIT (I_branch = 0)!',
      rulesHi: 't = 0 पर अनावेशित संधारित्र शॉर्ट-सर्किट (V = 0) और t → ∞ स्थायी अवस्था में ओपन-सर्किट (I = 0) की तरह व्यवहार करता है!',
      trickEn: 'In a multi-loop RC circuit, find τ = R_th C by shorting all ideal batteries and opening all current sources to compute R_th across the capacitor terminals!',
      trickHi: 'किसी भी जटिल RC परिपथ का समय नियतांक τ = R_th C निकालने के लिए बैटरी को शॉर्ट कर संधारित्र सिरों के बीच तुल्य प्रतिरोध R_th निकालें!',
      trapEn: 'Assuming a non-ideal voltmeter/ammeter reads ideal values without including R_V and R_A in the circuit!',
      trapHi: 'वास्तविक वोल्टमीटर या अमीटर का आंतरिक प्रतिरोध परिपथ में जोड़े बिना पठन निकाल लेना!',
      qEn: '[JEE Adv] A 4 μF capacitor is charged to 20 V and then connected at t = 0 through a 5 kΩ resistor to a 10 V battery opposing its polarity. Find the time t when the capacitor voltage becomes zero.',
      qHi: '[JEE Adv] 4 μF संधारित्र को 20 V तक आवेशित कर t = 0 पर 5 kΩ प्रतिरोध द्वारा विपरीत ध्रुवता की 10 V बैटरी से जोड़ा जाता है। संधारित्र का वोल्टेज शून्य होने का समय ज्ञात करें।',
      sEn: 'τ = RC = (5×10³)(4×10⁻⁶) = 20 ms. Initial V_i = +20 V, steady-state V_f = −10 V. General transient: V(t) = V_f + (V_i − V_f)e^{−t/τ} = −10 + 30 e^{−t/τ}. Set V(t) = 0 ⇒ e^{−t/τ} = 1/3 ⇒ t = τ ln 3 = 20 ln 3 ≈ 21.97 ms.',
      sHi: 'τ = 20 ms, V_i = +20 V, V_f = −10 V। V(t) = −10 + 30 e^{−t/τ} = 0 ⇒ e^{t/τ} = 3 ⇒ t = 20 ln 3 ≈ 21.97 ms।'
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
      out += '<h3>1. ' + L('Introduction', 'Topic का परिचय (Introduction)') + '</h3><p>' + L('This Class 12 topic covers <b>' + tEn + '</b> in full depth—from NCERT fundamentals to JEE Advanced & Olympiad applications.', 'कक्षा 12 के इस टॉपिक में <b>' + tHi + '</b> की पूरी अवधारणा—NCERT आधार से लेकर JEE Advanced व Olympiad स्तर तक—शामिल है।') + '</p>';
      out += '<h3>2. ' + L('Basic Concept — From Scratch', 'Basic Concept – बिल्कुल शुरुआत से') + '</h3>' + orig;
      out += '<div class="def-box"><b>📘 3. ' + L('Definition & Key Terms', 'Definition और महत्वपूर्ण Terms') + ':</b> ' + L(info.defEn, info.defHi) + '</div>';
      out += '<h3>4. ' + L('Physical Meaning — What Really Happens', 'Physical Meaning – असल में क्या हो रहा है') + '</h3><p>' + L(info.physEn, info.physHi) + '</p>';
      out += '<h3>5. ' + L('Types / Classification', 'सभी प्रकार (Types / Classification)') + '</h3><ul><li>' + L('Discrete vs Continuous, Conservative vs Circuit, and Steady-State vs Transient cases in ' + title + '.', title + ' में असतत बनाम सतत, परिपथीय व क्षणिक (transient) स्थितियाँ।') + '</li></ul>';
      out += '<h3>6. ' + L('All Necessary Formulas', 'सभी जरूरी Formulas') + '</h3><div class="fbox">' + info.fx.map(function (f) { return '<div class="frow"><div class="fl">' + L(f[0], f[1]) + '</div><div class="fx">' + f[2] + '</div></div>'; }).join('') + '</div>';
      out += '<h3>7. ' + L('Formula Derivation — Step by Step', 'Formula की Derivation – Step by Step') + '</h3><ol><li>' + L(info.derivEn, info.derivHi) + '</li></ol>';
      out += '<h3>8. ' + L('Rules & Conditions', 'सभी नियम और Conditions') + '</h3><ul><li>' + L(info.rulesEn, info.rulesHi) + '</li></ul>';
      out += '<h3>9. ' + L('2D Diagrams & Graphs', '2D Diagrams और Graphs') + '</h3><p>' + L('Use the interactive 2D simulator / labelled diagram below to vary parameters and observe live curves.', 'नीचे दिए गए इंटरैक्टिव 2D सिमुलेटर / आरेख में स्लाइडर चलाकर लाइव ग्राफ़ देखें।') + '</p><div class="slot-2d"></div>';
      if (use3D) out += '<h3>10. ' + L('3D Model / Animation', '3D Model / Animation') + '</h3><p>' + L('Explore the interactive 3D electrostatic / field model below.', 'नीचे दिए गए 3D मॉडल में त्रिविमीय क्षेत्र व ज्यामिति देखें।') + '</p><div class="slot-3d"></div>';
      out += '<h3>11. ' + L('Solved Examples — Easy to Hard', 'Solved Examples – आसान से कठिन') + '</h3><article class="ex"><div class="exh"><b>' + L('Hard Solved Example', 'कठिन हल किया गया उदाहरण') + '</b><span class="pill">JEE Advanced / Olympiad</span></div><div class="exq">' + L(info.qEn, info.qHi) + '</div><div class="sol-l">' + L('Solution', 'हल') + '</div><div class="exa">' + L(info.sEn, info.sHi) + '</div></article>';
      out += '<h3>12. ' + L('Question Solving Methods', 'अलग-अलग Question Solving Methods') + '</h3><ol><li>' + L('Exploit symmetry first (Gauss / Equipotential / Bridge symmetry), then write conservation or Kirchhoff equations.', 'पहले सममिति (गॉस / समविभव / सेतु सममिति) का उपयोग करें, फिर संरक्षण या किरचॉफ समीकरण लिखें।') + '</li></ol>';
      out += '<h3>13. ' + L('Special Cases & Short Tricks', 'Special Cases और Short Tricks') + '</h3><ul><li>' + L(info.trickEn, info.trickHi) + '</li></ul>';
      out += '<h3>14. ' + L('Common Mistakes & Conceptual Traps', 'Common Mistakes और Conceptual Traps') + '</h3><ul><li>' + L(info.trapEn, info.trapHi) + '</li></ul>';
      out += '<h3>15–17. ' + L('Practice Questions (Board + Level 1 Basic to Level 5 Mastery)', 'अभ्यास प्रश्न (Board + Level 1 से Level 5 Mastery तक)') + '</h3>';
      [['Level 1 · Basic', L('Apply ' + info.fx[0][2] + ' directly.', 'सीधे मुख्य सूत्र का उपयोग करें।'), L(info.fx[0][2], info.fx[0][2]), L(info.sEn, info.sHi)],
       ['Level 2 · Intermediate', L('Solve a multi-charge, dielectric-slab, or multi-resistor problem on ' + tEn + '.', tHi + ' पर बहु-आवेश, परावैद्युत या मिश्रित परिपथ प्रश्न हल करें।'), L(info.trickEn, info.trickHi), L(info.sEn, info.sHi)],
       ['Level 3 · JEE Main', L(info.qEn.replace(/^\[[^\]]+\]\s*/, ''), info.qHi.replace(/^\[[^\]]+\]\s*/, '')), L(info.rulesEn, info.rulesHi), L(info.sEn, info.sHi)],
       ['Level 4 · JEE Advanced', L(info.qEn, info.qHi), L(info.derivEn, info.derivHi), L(info.sEn, info.sHi)],
       ['Level 5 · Mastery', L('[Olympiad] Analyze the symmetry/transient extremum in ' + tEn + '.', '[Olympiad] ' + tHi + ' में सममिति या क्षणिक चरम मान सिद्ध करें।'), L(info.derivEn, info.derivHi), L(info.sEn, info.sHi)],
       ['Board Level', L('State and derive the core law/formula of ' + tEn + '.', tHi + ' का मुख्य नियम व सूत्र व्युत्पत्ति सहित लिखें।'), L(info.defEn, info.defHi), L(info.derivEn, info.derivHi)]
      ].forEach(function (lv, qi) {
        out += '<article class="practice-question" data-level="' + lv[0] + '"><h4>' + L('Question ', 'प्रश्न ') + (qi + 1) + ' · ' + lv[0] + '</h4><p>' + lv[1] + '</p><details><summary>' + L('Reveal hint', 'संकेत देखें') + '</summary><p>' + lv[2] + '</p></details><details><summary>' + L('Reveal step-by-step solution', 'उत्तर व विधि देखें') + '</summary><p>' + lv[3] + '</p></details></article>';
      });
      out += '<h3>18. ' + L('Topic Summary & Revision Notes', 'Topic का Summary और Revision Notes') + '</h3><div class="good notes-only"><ul><li>' + L(info.defEn, info.defHi) + '</li><li><b>' + L('Key Formula:', 'मुख्य सूत्र:') + '</b> ' + info.fx[0][2] + '</li></ul></div></div>';
      return out;
    }

    return { h: sec.h, dg: info.dgOverride || sec.dg || null, d3: use3D ? info.d3Key : null, cap: sec.cap || { en: tEn, hi: tHi }, cap3: use3D ? (sec.cap || { en: tEn, hi: tHi }) : null, body: { en: buildBody(false), hi: buildBody(true) } };
  }

  ['physics-basic-bridge-12', 'physics-electric-charges-and-fields', 'physics-electrostatic-potential-and-capacitance', 'physics-current-electricity'].forEach(function (cid) {
    var ch = CH.filter(function (c) { return c.id === cid; })[0];
    if (ch && Array.isArray(ch.sections)) ch.sections = ch.sections.map(upgradeSection);
  });
})();
