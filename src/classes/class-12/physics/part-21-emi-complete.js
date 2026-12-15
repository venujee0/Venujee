// Part 21 Complete Upgrade: Class 12 Physics — Chapter 6: Electromagnetic Induction
(function () {
  'use strict';
  var CH = window.VENU_CHAPTERS_DATA || [];
  var DG = window.VENU_DG || {};
  DG['phys12_c6_i2d'] = window.VENU_I2D_SVG('emi_lr_2d');

  function cleanTitle(str) {
    return String(str || '').replace(/^\d+(?:\.\d+)*\.?\s*/, '').replace(/[.;]+$/, '').trim();
  }

  var BANK = [
    {
      re: /Magnetic flux|Discovery|Faraday|Lenz|Flux linkage|Eddy currents|Generator|Rotating coil|Applications/i,
      has3D: true,
      d3Key: 'emi3d',
      dgOverride: 'phys12_c6_i2d',
      defEn: '<b>Magnetic Flux:</b> Φ_B = ∫ B · dA = B A cos θ (Weber = T·m²). <b>Faraday’s Law:</b> ε = −N (dΦ_B / dt). <b>Lenz’s Law:</b> Induced current opposes the CAUSE producing it (conservation of energy!). <b>Induced Charge:</b> Δq = −ΔΦ_total / R (independent of time!).',
      defHi: '<b>चुंबकीय फ्लक्स:</b> Φ_B = B A cos θ (वेबर)। <b>फैराडे नियम:</b> ε = −N(dΦ_B/dt)। <b>लेंज़ नियम:</b> प्रेरित धारा सदैव उस कारण का विरोध करती है जिससे वह उत्पन्न होती है (ऊर्जा संरक्षण)। <b>प्रेरित आवेश:</b> Δq = ΔΦ_total / R।',
      physEn: 'Total induced charge Δq = ΔΦ / R depends ONLY on net flux change and circuit resistance—NOT on how fast or slow the flux changed!',
      physHi: 'परिपथ में प्रवाहित कुल प्रेरित आवेश Δq = ΔΦ / R केवल फ्लक्स परिवर्तन व प्रतिरोध पर निर्भर करता है, समय या चाल पर नहीं!',
      fx: [['Faraday, Lenz & Charge', 'फैराडे व प्रेरित आवेश', 'Φ = BA cos θ ; ε = −N(dΦ/dt) ; Δq = ΔΦ_total / R ; ε_AC = NBAω sin(ωt)']],
      derivEn: 'Integrate i = ε/R = −(N/R)(dΦ/dt): Δq = ∫i dt = −(N/R)∫dΦ = ΔΦ_total / R.',
      derivHi: 'i = −(N/R)(dΦ/dt) का समाकलन करने पर Δq = ΔΦ_total / R प्राप्त होता है।',
      rulesEn: 'Lenz’s Law implies mechanical work must be done to push a magnet into a coil (which converts into electrical/Joule heat energy)!',
      rulesHi: 'लेंज़ नियम के कारण चुंबक को कुंडली के पास लाने में यांत्रिक कार्य करना पड़ता है जो विद्युत/ऊष्मीय ऊर्जा में बदलता है!',
      trickEn: 'In a time-varying magnetic field B(t) over area A, an INDUCED non-conservative electric field E_ind circulates such that ∮ E_ind · dl = −dΦ_B/dt (E_ind = (r/2)(dB/dt) inside a cylinder)!',
      trickHi: 'समय के साथ बदलते B(t) में प्रेरित विद्युत क्षेत्र ∮ E_ind · dl = −A(dB/dt) से r त्रिज्या पर E_ind = (r/2)(dB/dt) होता है!',
      trapEn: 'Saying Δq depends on speed of magnet—only peak ε and peak current i depend on speed; total charge Δq = ΔΦ/R does NOT!',
      trapHi: 'प्रेरित आवेश Δq को चुंबक की चाल पर निर्भर मान लेना—केवल प्रेरित emf व धारा चाल पर निर्भर हैं, कुल आवेश Δq = ΔΦ/R चाल से स्वतंत्र है!',
      qEn: '[JEE Adv] A uniform magnetic field B(t) = B₀ t exists inside a cylindrical region of radius R. Find the induced electric field E at distance r from the axis for (a) r < R and (b) r > R.',
      qHi: '[JEE Adv] R त्रिज्या के बेलनाकार क्षेत्र में B(t) = B₀ t है। अक्ष से r दूरी पर प्रेरित विद्युत क्षेत्र E ज्ञात करें: (a) r < R तथा (b) r > R के लिए।',
      sEn: 'By Faraday’s integral law ∮ E·dl = −dΦ/dt ⇒ E(2πr) = A_enc (dB/dt). (a) For r < R: E(2πr) = πr² B₀ ⇒ E = ½ B₀ r (tangential). (b) For r > R: flux exists only up to R ⇒ E(2πr) = πR² B₀ ⇒ E = (B₀ R²) / (2r).',
      sHi: '∮ E·dl = dΦ/dt से (a) r < R: E(2πr) = πr²B₀ ⇒ E = ½ B₀ r; (b) r > R: E(2πr) = πR²B₀ ⇒ E = B₀R²/(2r)।'
    },
    {
      re: /Motional emf|Induced current in closed|moving rods, rails/i,
      dgOverride: 'phys12_c6_i2d',
      defEn: '<b>Motional EMF:</b> In a conductor moving in B, ε = ∫ (v × B) · dl = B l_eff v (when v ⊥ B ⊥ l_eff). <b>Rotating Rod (length L, ω ∥ B):</b> ε = ½ B ω L². <b>Terminal Speed on Rails:</b> v_T = m g R sin θ / (B² l² cos²θ).',
      defHi: '<b>गतिक emf:</b> ε = ∫ (v × B) · dl = B l_eff v (जब v, B, l परस्पर लंबवत हों)। <b>घूर्णन छड़:</b> ε = ½ B ω L²।',
      physEn: 'Motional emf arises from magnetic Lorentz force q(v × B) pushing free electrons to one end until electrostatic force qE balances it!',
      physHi: 'गतिक emf चुंबकीय लॉरेंज बल q(v×B) द्वारा मुक्त इलेक्ट्रॉनों को एक सिरे पर धकेलने से उत्पन्न होता है!',
      fx: [['Motional EMF & Rails', 'गतिक emf सूत्र', 'ε = B l_eff v ; Rotating rod: ε = ½ BωL² ; Braking force: F_B = B²l²v / R']],
      derivEn: 'For a rod rotating at ω about one end: element dr at distance r has v = ωr ⇒ dε = B(ωr)dr ⇒ ε = ∫₀^L Bωr dr = ½ B ω L².',
      derivHi: 'घूर्णन छड़ के छोटे भाग dr पर dε = B(ωr)dr का 0 से L तक समाकलन करने पर ε = ½ B ω L² प्राप्त होता है।',
      rulesEn: 'Use l_eff = straight vector from start to end of ANY curved moving wire in uniform B: ε = (v × B) · L_eff!',
      rulesHi: 'एकसमान B में किसी भी वक्र तार के लिए हमेशा दोनों सिरों को जोड़ने वाली सीधी लंबाई L_eff लें!',
      trickEn: 'In a sliding rod on rails connected to resistor R, magnetic braking force F = B I l = B² l² v / R (acts like linear viscous damping)!',
      trickHi: 'पटरियों पर फिसलती छड़ पर चुंबकीय अवमंदन बल सीधे F = B² l² v / R होता है!',
      trapEn: 'Using BωL² instead of ½ BωL² for a rod rotating about one end (average speed of rod is ωL/2, NOT ωL)!',
      trapHi: 'सिरे के परितः घूमती छड़ के लिए ½ BωL² के बजाय BωL² लिख देना!',
      qEn: '[JEE Adv] A conducting rod of mass m and length l slides without friction down two parallel rails inclined at angle θ to horizontal, connected at the top by resistor R, in a uniform vertical upward magnetic field B. Find its terminal velocity v_T.',
      qHi: '[JEE Adv] θ झुकाव वाली दो समानांतर पटरियों (शीर्ष पर प्रतिरोध R से जुड़ी) पर m द्रव्यमान व l लंबाई की छड़ ऊर्ध्वाधर ऊपर की ओर लगे क्षेत्र B में फिसलती है। छड़ का सीमांत वेग v_T ज्ञात करें।',
      sEn: 'Component of v along incline is v, so v_⊥ to vertical B is v cos θ ⇒ ε = B l v cos θ ⇒ I = B l v cos θ / R. Horizontal magnetic force F_h = B I l = B² l² v cos θ / R; its component UP the incline is F_h cos θ = (B² l² v cos²θ)/R. At terminal speed, F_up = mg sin θ ⇒ v_T = (mg R sin θ) / (B² l² cos²θ).',
      sHi: 'ऊर्ध्वाधर B के लंबवत वेग घटक v cos θ से ε = Blv cos θ। आनत तल के ऊपर चुंबकीय बल (B²l²v cos²θ)/R = mg sin θ ⇒ v_T = (mg R sin θ)/(B²l² cos²θ)।'
    },
    {
      re: /Self-induction|Self-inductance|Mutual induction|Mutual inductance|Energy stored in an inductor|LR growth|LR circuit|Ideal LC oscillations/i,
      dgOverride: 'phys12_c6_i2d',
      defEn: '<b>Self-Inductance:</b> Φ = L I, ε = −L(dI/dt) (Henry; Solenoid L = μ₀n²Al = μ₀N²A/l). <b>Mutual Inductance:</b> Φ₂ = M I₁, ε₂ = −M(dI₁/dt), M = k√(L₁L₂). <b>Magnetic Energy:</b> U = ½ L I², density u_B = B²/(2μ₀). <b>LR Circuit:</b> I(t) = I₀(1 − e^{−t/τ}), τ = L/R. <b>LC Oscillation:</b> ω = 1/√(LC).',
      defHi: '<b>स्व-प्रेरकत्व:</b> ε = −L(dI/dt) (परिनालिका L = μ₀n²Al)। <b>अन्योन्य प्रेरकत्व:</b> M = k√(L₁L₂)। <b>ऊर्जा:</b> U = ½LI², u_B = B²/(2μ₀)। <b>LR परिपथ:</b> τ = L/R। <b>LC दोलन:</b> ω = 1/√(LC)।',
      physEn: 'An inductor opposes ANY CHANGE in current! At t = 0 (just after switch closes), an inductor with zero initial current acts as an OPEN CIRCUIT (I = 0); at t → ∞ (steady state), an ideal inductor acts as a SHORT CIRCUIT (V_L = 0)!',
      physHi: 'प्रेरक धारा में किसी भी परिवर्तन का विरोध करता है! t = 0 पर यह ओपन सर्किट (I = 0) और t → ∞ पर शॉर्ट सर्किट (V_L = 0) की तरह व्यवहार करता है!',
      fx: [['Inductance, LR & LC', 'प्रेरकत्व, LR व LC सूत्र', 'L = μ₀n²Al ; M ≤ √(L₁L₂) ; U = ½LI² ; u_B = B²/(2μ₀) ; τ_LR = L/R ; ω_LC = 1/√(LC)']],
      derivEn: 'Work to build current from 0 to I: dW = ε I dt = L I dI ⇒ U = ∫₀^I L I dI = ½ L I².',
      derivHi: 'धारा 0 से I तक बढ़ाने में किया गया कार्य U = ∫₀^I L I dI = ½ L I² संचित चुंबकीय ऊर्जा देता है।',
      rulesEn: 'To find Mutual Inductance M of two concentric coplanar coils (r ≪ R): pass current I in the OUTER (large) coil so B at center is nearly uniform μ₀I/(2R), then M = Φ_inner / I = μ₀ π r² / (2R)!',
      rulesHi: 'दो संकेंद्रित कुंडलियों (r ≪ R) का M निकालने हेतु हमेशा बड़ी (बाहरी) कुंडली में धारा I मानें और छोटी कुंडली से फ्लक्स निकालें: M = μ₀πr²/(2R)!',
      trickEn: 'In series inductors: L_eq = L₁ + L₂ ± 2M (+ if fluxes aid, − if oppose). In parallel (no mutual): 1/L_eq = 1/L₁ + 1/L₂.',
      trickHi: 'युग्मित श्रेणी प्रेरकों में L_eq = L₁ + L₂ ± 2M होता है!',
      trapEn: 'Mixing up t = 0 and t → ∞ behavior of Capacitor vs Inductor—Capacitor starts as SHORT (t=0) and ends OPEN (t=∞); Inductor starts OPEN (t=0) and ends SHORT (t=∞)!',
      trapHi: 'संधारित्र व प्रेरक के t=0 व t=∞ व्यवहार को उलट देना—प्रेरक t=0 पर ओपन व t=∞ पर शॉर्ट होता है!',
      qEn: '[JEE Adv] Two circular coils of radii r and R (r ≪ R) are coaxial with their centers separated by distance x. Find their mutual inductance M(x), and find the induced emf in the smaller coil if the larger coil carries current I and the smaller coil moves away along the axis at constant speed v.',
      qHi: '[JEE Adv] r व R (r ≪ R) त्रिज्या की दो समाक्षीय कुंडलियों के केंद्र x दूरी पर हैं। इनका अन्योन्य प्रेरकत्व M(x) ज्ञात करें, तथा बड़ी कुंडली में धारा I होने पर छोटी कुंडली के v चाल से दूर जाने पर उसमें प्रेरित emf ज्ञात करें।',
      sEn: 'Field of large coil at x: B(x) = μ₀ I R² / [2(R² + x²)^{3/2}]. Flux through small coil Φ = B(x) π r² ⇒ M(x) = μ₀ π r² R² / [2(R² + x²)^{3/2}]. Induced emf |ε| = I |dM/dt| = I |dM/dx| v = (3 μ₀ π r² R² I x v) / [2(R² + x²)^{5/2}].',
      sHi: 'M(x) = Φ/I = μ₀πr²R² / [2(R²+x²)^{3/2}]। प्रेरित emf |ε| = I|dM/dx|v = (3μ₀πr²R²Ixv) / [2(R²+x²)^{5/2}]।'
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
      out += '<h3>1. ' + L('Introduction', 'Topic का परिचय (Introduction)') + '</h3><p>' + L('This topic covers <b>' + tEn + '</b> completely—from Faraday–Lenz laws to JEE Advanced motional rails, induced E-fields, and LR/LC transients.', 'इस टॉपिक में <b>' + tHi + '</b> की पूरी अवधारणा—फैराडे–लेंज़ नियम से लेकर JEE Advanced गतिक पटरियाँ, प्रेरित विद्युत क्षेत्र व LR/LC क्षणिक तक—शामिल है।') + '</p>';
      out += '<h3>2. ' + L('Basic Concept — From Scratch', 'Basic Concept – बिल्कुल शुरुआत से') + '</h3>' + orig;
      out += '<div class="def-box"><b>📘 3. ' + L('Definition & Key Terms', 'Definition और महत्वपूर्ण Terms') + ':</b> ' + L(info.defEn, info.defHi) + '</div>';
      out += '<h3>4. ' + L('Physical Meaning — What Really Happens', 'Physical Meaning – असल में क्या हो रहा है') + '</h3><p>' + L(info.physEn, info.physHi) + '</p>';
      out += '<h3>5. ' + L('Types / Classification', 'सभी प्रकार (Types / Classification)') + '</h3><ul><li>' + L('Transformer vs Motional EMF, Self vs Mutual Inductance, and LR/LC energy exchange in ' + title + '.', title + ' में समय-परिवर्ती बनाम गतिक emf, स्व/अन्योन्य प्रेरकत्व और LR/LC ऊर्जा विनिमय।') + '</li></ul>';
      out += '<h3>6. ' + L('All Necessary Formulas', 'सभी जरूरी Formulas') + '</h3><div class="fbox">' + info.fx.map(function (f) { return '<div class="frow"><div class="fl">' + L(f[0], f[1]) + '</div><div class="fx">' + f[2] + '</div></div>'; }).join('') + '</div>';
      out += '<h3>7. ' + L('Formula Derivation — Step by Step', 'Formula की Derivation – Step by Step') + '</h3><ol><li>' + L(info.derivEn, info.derivHi) + '</li></ol>';
      out += '<h3>8. ' + L('Rules & Conditions', 'सभी नियम और Conditions') + '</h3><ul><li>' + L(info.rulesEn, info.rulesHi) + '</li></ul>';
      out += '<h3>9. ' + L('2D Diagrams & Graphs', '2D Diagrams और Graphs') + '</h3><p>' + L('Use the interactive EMI & LR Growth simulator below.', 'नीचे दिए गए EMI व LR धारा वृद्धि सिमुलेटर में L व R बदलकर समय-नियतांक τ देखें।') + '</p><div class="slot-2d"></div>';
      if (use3D) out += '<h3>10. ' + L('3D Model / Animation', '3D Model / Animation') + '</h3><p>' + L('Explore the interactive 3D Faraday induction / coil flux model below.', 'नीचे दिए गए 3D मॉडल में कुंडली व चुंबकीय फ्लक्स परिवर्तन देखें।') + '</p><div class="slot-3d"></div>';
      out += '<h3>11. ' + L('Solved Examples — Easy to Hard', 'Solved Examples – आसान से कठिन') + '</h3><article class="ex"><div class="exh"><b>' + L('Hard Solved Example', 'कठिन हल किया गया उदाहरण') + '</b><span class="pill">JEE Advanced / Olympiad</span></div><div class="exq">' + L(info.qEn, info.qHi) + '</div><div class="sol-l">' + L('Solution', 'हल') + '</div><div class="exa">' + L(info.sEn, info.sHi) + '</div></article>';
      out += '<h3>12. ' + L('Question Solving Methods', 'अलग-अलग Question Solving Methods') + '</h3><ol><li>' + L('Use Lenz’s law for polarity, Δq = ΔΦ/R for total charge, and t=0 (open) vs t→∞ (short) for LR circuits.', 'ध्रुवता के लिए लेंज़ नियम, कुल आवेश के लिए Δq = ΔΦ/R, और LR में t=0 (ओपन) व t→∞ (शॉर्ट) नियम लगाएँ।') + '</li></ol>';
      out += '<h3>13. ' + L('Special Cases & Short Tricks', 'Special Cases और Short Tricks') + '</h3><ul><li>' + L(info.trickEn, info.trickHi) + '</li></ul>';
      out += '<h3>14. ' + L('Common Mistakes & Conceptual Traps', 'Common Mistakes और Conceptual Traps') + '</h3><ul><li>' + L(info.trapEn, info.trapHi) + '</li></ul>';
      out += '<h3>15–17. ' + L('Practice Questions (Board + Level 1 Basic to Level 5 Mastery)', 'अभ्यास प्रश्न (Board + Level 1 से Level 5 Mastery तक)') + '</h3>';
      [['Level 1 · Basic', L('Apply ' + info.fx[0][2] + ' directly.', 'सीधे मुख्य सूत्र का उपयोग करें।'), L(info.fx[0][2], info.fx[0][2]), L(info.sEn, info.sHi)],
       ['Level 2 · Intermediate', L('Solve a rotating-rod, induced-charge, or solenoid-inductance problem on ' + tEn + '.', tHi + ' पर घूर्णन छड़, प्रेरित आवेश या परिनालिका प्रेरकत्व प्रश्न हल करें।'), L(info.trickEn, info.trickHi), L(info.sEn, info.sHi)],
       ['Level 3 · JEE Main', L(info.qEn.replace(/^\[[^\]]+\]\s*/, ''), info.qHi.replace(/^\[[^\]]+\]\s*/, '')), L(info.rulesEn, info.rulesHi), L(info.sEn, info.sHi)],
       ['Level 4 · JEE Advanced', L(info.qEn, info.qHi), L(info.derivEn, info.derivHi), L(info.sEn, info.sHi)],
       ['Level 5 · Mastery', L('[Olympiad] Solve the induced circular E-field, inclined rail terminal speed, or coaxial mutual inductance in ' + tEn + '.', '[Olympiad] ' + tHi + ' में प्रेरित विद्युत क्षेत्र, आनत पटरी सीमांत वेग या समाक्षीय अन्योन्य प्रेरकत्व हल करें।'), L(info.derivEn, info.derivHi), L(info.sEn, info.sHi)],
       ['Board Level', L('State and derive the core law/formula of ' + tEn + '.', tHi + ' का मुख्य नियम व सूत्र व्युत्पत्ति सहित लिखें।'), L(info.defEn, info.defHi), L(info.derivEn, info.derivHi)]
      ].forEach(function (lv, qi) {
        out += '<article class="practice-question" data-level="' + lv[0] + '"><h4>' + L('Question ', 'प्रश्न ') + (qi + 1) + ' · ' + lv[0] + '</h4><p>' + lv[1] + '</p><details><summary>' + L('Reveal hint', 'संकेत देखें') + '</summary><p>' + lv[2] + '</p></details><details><summary>' + L('Reveal step-by-step solution', 'उत्तर व विधि देखें') + '</summary><p>' + lv[3] + '</p></details></article>';
      });
      out += '<h3>18. ' + L('Topic Summary & Revision Notes', 'Topic का Summary और Revision Notes') + '</h3><div class="good notes-only"><ul><li>' + L(info.defEn, info.defHi) + '</li><li><b>' + L('Key Formula:', 'मुख्य सूत्र:') + '</b> ' + info.fx[0][2] + '</li></ul></div></div>';
      return out;
    }

    return { h: sec.h, dg: info.dgOverride || sec.dg || null, d3: (use3D ? info.d3Key : null) || sec.d3 || null, cap: sec.cap || { en: tEn, hi: tHi }, cap3: (use3D ? (sec.cap || { en: tEn, hi: tHi }) : null) || sec.cap3 || null, visualPlan: sec.visualPlan || null, photo: sec.photo || null, body: { en: buildBody(false), hi: buildBody(true) } };
  }

  var ch = CH.filter(function (c) { return c.id === 'physics-electromagnetic-induction'; })[0];
  if (ch && Array.isArray(ch.sections)) ch.sections = ch.sections.map(upgradeSection);
})();
