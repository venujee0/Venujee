// Part 27 Complete Upgrade: Class 12 Physics — Atoms
(function () {
  'use strict';
  var CH = window.VENU_CHAPTERS_DATA || [];
  var DG = window.VENU_DG || {};
  DG['phys12_bohr_i2d'] = window.VENU_I2D_SVG('bohr_2d');

  function cleanTitle(str) {
    return String(str || '').replace(/^\d+(?:\.\d+)*\.?\s*/, '').trim();
  }

  var BANK = [
    {
      re: /Discovery context|Alpha-particle|Rutherford|Closest approach/i,
      defEn: '<b>Rutherford Scattering:</b> Most α-particles pass straight (atom is mostly empty); 1 in 8000 deflects > 90° (tiny, dense positive nucleus). <b>Impact Parameter:</b> b = [Z e² cot(θ/2)] / (4π ε₀ K). <b>Distance of Closest Approach:</b> r_min = (2 Z e²) / (4π ε₀ K).',
      defHi: '<b>रदरफोर्ड प्रकीर्णन:</b> अधिकांश α-कण सीधे निकल जाते हैं; अत्यंत छोटा सघन नाभिक होता है। <b>निकटतम पहुँच दूरी:</b> r_min = (2Ze²) / (4π ε₀ K)।',
      physEn: 'At distance of closest approach r_min (head-on), all initial kinetic energy K of the α-particle converts into electrostatic potential energy!',
      physHi: 'निकटतम पहुँच दूरी r_min पर α-कण की संपूर्ण गतिज ऊर्जा स्थिरवैद्युत स्थितिज ऊर्जा में बदल जाती है!',
      fx: [['Rutherford & Closest Approach', 'रदरफोर्ड सूत्र', 'r_min = (2Ze²)/(4π ε₀ K) ; b = (Ze² cot(θ/2))/(4π ε₀ K) ; N(θ) ∝ 1/sin⁴(θ/2)']],
      derivEn: 'Energy conservation for α-particle (charge +2e) approaching stationary nucleus (+Ze): K = (1/4πε₀)(Ze)(2e)/r_min ⇒ r_min = 2Ze²/(4πε₀K).',
      derivHi: 'ऊर्जा संरक्षण K = (1/4πε₀)(Ze)(2e)/r_min से निकटतम दूरी r_min निकलती है।',
      rulesEn: 'If the target nucleus is NOT held fixed (recoil allowed), conserve BOTH momentum and energy: K_rel = ½ μ v² where μ = m_α M/(m_α + M)!',
      rulesHi: 'यदि नाभिक स्थिर न हो (प्रतिक्षेप हो), तो समानीत द्रव्यमान μ = m_α M/(m_α + M) से ऊर्जा संरक्षण लगाएँ!',
      trickEn: 'In Rutherford scattering, N(θ) ∝ 1 / sin⁴(θ/2)! Comparing counts at 60° and 90°: N(60°)/N(90°) = (sin 45° / sin 30°)⁴ = (√2)⁴ = 4!',
      trickHi: 'N(θ) ∝ 1/sin⁴(θ/2) सूत्र से कोणों पर कणों की संख्या का अनुपात सेकंडों में निकलता है!',
      trapEn: 'Using charge +e instead of +2e for α-particle in r_min!',
      trapHi: 'α-कण का आवेश +2e के बजाय +e रख देना!',
      qEn: '[JEE Adv] An α-particle of kinetic energy K approaches a free (unfixed) stationary nucleus of mass 4m_α and atomic number Z. Find the distance of closest approach.',
      qHi: '[JEE Adv] K गतिज ऊर्जा वाला α-कण स्वतंत्र (बिना बंधे) 4m_α द्रव्यमान व Z परमाणु क्रमांक वाले नाभिक की ओर बढ़ता है। निकटतम पहुँच दूरी ज्ञात करें।',
      sEn: 'Momentum conservation at closest approach (both move at common speed v_cm): m_α v₀ = 5m_α v_cm ⇒ v_cm = v₀/5. Remaining KE_sys = ½(5m_α)(v₀/5)² = K/5. Thus energy converted to PE = K − K/5 = (4/5)K = (2Ze²)/(4πε₀ r_min) ⇒ r_min = 5 Z e² / (8 π ε₀ K).',
      sHi: 'संवेग संरक्षण से v_cm = v₀/5, अतः स्थितिज ऊर्जा में बदली ऊर्जा = (4/5)K = 2Ze²/(4πε₀ r_min) ⇒ r_min = 5Ze² / (8πε₀ K)।'
    },
    {
      re: /Bohr model|Coulomb force|Electron speed|Energy of electron|Hydrogen energy|Excitation and ionisation|Hydrogen spectral|Rydberg|Absorption and emission|Limitations|Atomic energy|Characteristic X-rays|Continuous and characteristic/i,
      has3D: true,
      d3Key: 'bohr3d',
      dgOverride: 'phys12_bohr_i2d',
      defEn: '<b>Bohr Model (H-like atom, Z):</b> mvr = n h/(2π); r_n = 0.529 n²/Z Å; v_n = 2.18×10⁶ Z/n m/s; E_n = −13.6 Z²/n² eV. <b>Rydberg Formula:</b> 1/λ = R Z² (1/n₁² − 1/n₂²). <b>Moseley’s Law (X-rays):</b> √ν = a(Z − b). <b>Cutoff λ_min:</b> 12400 / V(volts) Å.',
      defHi: '<b>बोर मॉडल:</b> mvr = nh/(2π); r_n = 0.529 n²/Z Å; E_n = −13.6 Z²/n² eV। <b>रिडबर्ग सूत्र:</b> 1/λ = R Z²(1/n₁² − 1/n₂²) । <b>मोज़ले नियम:</b> √ν = a(Z − b)। <b>न्यूनतम X-किरण तरंगदैर्घ्य:</b> λ_min = 12400/V Å।',
      physEn: 'In every Bohr orbit: Kinetic Energy K = |E_n|, Potential Energy U = 2 E_n (negative!), and Total Energy E_n = −K! When n increases, K decreases while U and E increase!',
      physHi: 'प्रत्येक बोर कक्षा में K = |E_n|, U = 2 E_n और E_n = −K होता है! n बढ़ने पर गतिज ऊर्जा घटती है, पर स्थितिज व कुल ऊर्जा बढ़ती है!',
      fx: [['Bohr, Spectra & X-Rays', 'बोर, स्पेक्ट्रम व X-किरण सूत्र', 'r_n = 0.529 n²/Z Å ; E_n = −13.6 Z²/n² eV ; N_lines(n₂→n₁) = Δn(Δn+1)/2 ; λ_min = 12400/V Å ; √ν = a(Z−b)']],
      derivEn: 'mv²/r = kZe²/r² and mvr = nh/(2π) give v_n = kZe²/(nħ) and r_n = n²ħ²/(mkZe²). Total E_n = −kZe²/(2r_n) = −13.6 Z²/n² eV.',
      derivHi: 'mv²/r = kZe²/r² और mvr = nh/(2π) को हल करने पर r_n ∝ n²/Z व E_n = −13.6 Z²/n² eV प्राप्त होता है।',
      rulesEn: 'Lyman (n₁=1, UV), Balmer (n₁=2, Visible), Paschen (n₁=3, IR). Number of distinct emission lines from n → 1 is n(n − 1)/2!',
      rulesHi: 'लाइमन (n₁=1, UV), बामर (n₁=2, दृश्य), पाश्चन (n₁=3, अवरक्त)। n से मूल अवस्था तक कुल स्पेक्ट्रमी रेखाएँ = n(n−1)/2!',
      trickEn: 'In K_α X-ray transition (n=2 → n=1), screening constant b ≈ 1 ⇒ ν = (3/4) R c (Z − 1)²!',
      trickHi: 'K_α X-किरण के लिए मोज़ले नियम में b ≈ 1 होता है, अतः √ν ∝ (Z − 1)!',
      trapEn: 'Saying hydrogen atom in n=4 emits 4 spectral lines—it emits 4(4−1)/2 = 6 distinct lines!',
      trapHi: 'n=4 से कुल उत्सर्जित रेखाएँ 4 मान लेना—सही संख्या 4×3/2 = 6 होती है!',
      qEn: '[JEE Adv] A hydrogen-like ion (atomic number Z) emits a photon of energy 40.8 eV when it transitions from state n = 2 to n = 1. Identify Z, and find the wavelength of the K_α X-ray emitted by an element with Z\' = 11 (R = 1.097 × 10⁷ m⁻¹).',
      qHi: '[JEE Adv] एक हाइड्रोजन-सदृश आयन n=2 से n=1 में संक्रमण पर 40.8 eV का फोटॉन उत्सर्जित करता है। Z पहचानें, तथा Z\' = 11 वाले तत्व की K_α X-किरण की आवृत्ति/तरंगदैर्घ्य का सूत्र लिखें।',
      sEn: 'ΔE = 13.6 Z² (1 − 1/4) = 10.2 Z² = 40.8 eV ⇒ Z² = 4 ⇒ Z = 2 (He⁺). For K_α (b = 1, Z\' = 11): 1/λ = R(11 − 1)²(1 − 1/4) = 75 R ⇒ λ = 1/(75 × 1.097×10⁷) ≈ 1.215 nm.',
      sHi: '10.2 Z² = 40.8 ⇒ Z = 2 (He⁺)। K_α के लिए 1/λ = R(11−1)²(3/4) = 75 R ⇒ λ ≈ 1.215 nm।'
    }
  ];

  function matchBank(enTitle) {
    for (var i = 0; i < BANK.length; i++) if (BANK[i].re.test(enTitle)) return BANK[i];
    return BANK[1];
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
      out += '<h3>1. ' + L('Introduction', 'Topic का परिचय (Introduction)') + '</h3><p>' + L('This topic covers <b>' + tEn + '</b> completely—from Rutherford scattering and Bohr quantization to Moseley’s X-ray law.', 'इस टॉपिक में <b>' + tHi + '</b> की पूरी अवधारणा—रदरफोर्ड प्रकीर्णन व बोर क्वांटीकरण से लेकर मोज़ले X-किरण नियम तक—शामिल है।') + '</p>';
      out += '<h3>2. ' + L('Basic Concept — From Scratch', 'Basic Concept – बिल्कुल शुरुआत से') + '</h3>' + orig;
      out += '<div class="def-box"><b>📘 3. ' + L('Definition & Key Terms', 'Definition और महत्वपूर्ण Terms') + ':</b> ' + L(info.defEn, info.defHi) + '</div>';
      out += '<h3>4. ' + L('Physical Meaning — What Really Happens', 'Physical Meaning – असल में क्या हो रहा है') + '</h3><p>' + L(info.physEn, info.physHi) + '</p>';
      out += '<h3>5. ' + L('Types / Classification', 'सभी प्रकार (Types / Classification)') + '</h3><ul><li>' + L('Emission vs Absorption Spectra, and Characteristic vs Continuous X-rays in ' + title + '.', title + ' में उत्सर्जन बनाम अवशोषण स्पेक्ट्रम तथा अभिलक्षणिक/सतत X-किरणें।') + '</li></ul>';
      out += '<h3>6. ' + L('All Necessary Formulas', 'सभी जरूरी Formulas') + '</h3><div class="fbox">' + info.fx.map(function (f) { return '<div class="frow"><div class="fl">' + L(f[0], f[1]) + '</div><div class="fx">' + f[2] + '</div></div>'; }).join('') + '</div>';
      out += '<h3>7. ' + L('Formula Derivation — Step by Step', 'Formula की Derivation – Step by Step') + '</h3><ol><li>' + L(info.derivEn, info.derivHi) + '</li></ol>';
      out += '<h3>8. ' + L('Rules & Conditions', 'सभी नियम और Conditions') + '</h3><ul><li>' + L(info.rulesEn, info.rulesHi) + '</li></ul>';
      out += '<h3>9. ' + L('2D Diagrams & Graphs', '2D Diagrams और Graphs') + '</h3><p>' + L('Use the interactive Hydrogen Energy Level & Spectral Transition simulator below.', 'नीचे दिए गए हाइड्रोजन ऊर्जा-स्तर व स्पेक्ट्रमी संक्रमण सिमुलेटर में n बदलकर λ व ΔE देखें।') + '</p><div class="slot-2d"></div>';
      if (use3D) out += '<h3>10. ' + L('3D Model / Animation', '3D Model / Animation') + '</h3><p>' + L('Explore the interactive 3D Bohr Atom orbital model below.', 'नीचे दिए गए 3D बोर परमाणु मॉडल में इलेक्ट्रॉन कक्षाएँ देखें।') + '</p><div class="slot-3d"></div>';
      out += '<h3>11. ' + L('Solved Examples — Easy to Hard', 'Solved Examples – आसान से कठिन') + '</h3><article class="ex"><div class="exh"><b>' + L('Hard Solved Example', 'कठिन हल किया गया उदाहरण') + '</b><span class="pill">JEE Advanced / Olympiad</span></div><div class="exq">' + L(info.qEn, info.qHi) + '</div><div class="sol-l">' + L('Solution', 'हल') + '</div><div class="exa">' + L(info.sEn, info.sHi) + '</div></article>';
      out += '<h3>12. ' + L('Question Solving Methods', 'अलग-अलग Question Solving Methods') + '</h3><ol><li>' + L('Use E_n = −13.6 Z²/n² eV and λ(Å) = 12400/ΔE(eV) for fast transitions.', 'संक्रमण प्रश्नों में सीधे E_n = −13.6 Z²/n² eV और λ(Å) = 12400/ΔE(eV) लगाएँ।') + '</li></ol>';
      out += '<h3>13. ' + L('Special Cases & Short Tricks', 'Special Cases और Short Tricks') + '</h3><ul><li>' + L(info.trickEn, info.trickHi) + '</li></ul>';
      out += '<h3>14. ' + L('Common Mistakes & Conceptual Traps', 'Common Mistakes और Conceptual Traps') + '</h3><ul><li>' + L(info.trapEn, info.trapHi) + '</li></ul>';
      out += '<h3>15–17. ' + L('Practice Questions (Board + Level 1 Basic to Level 5 Mastery)', 'अभ्यास प्रश्न (Board + Level 1 से Level 5 Mastery तक)') + '</h3>';
      [['Level 1 · Basic', L('Apply ' + info.fx[0][2] + ' directly.', 'सीधे मुख्य सूत्र का उपयोग करें।'), L(info.fx[0][2], info.fx[0][2]), L(info.sEn, info.sHi)],
       ['Level 2 · Intermediate', L('Find spectral line ratio or series limit in ' + tEn + '.', tHi + ' में स्पेक्ट्रमी रेखा अनुपात या श्रेणी सीमा ज्ञात करें।'), L(info.trickEn, info.trickHi), L(info.sEn, info.sHi)],
       ['Level 3 · JEE Main', L(info.qEn.replace(/^\[[^\]]+\]\s*/, ''), info.qHi.replace(/^\[[^\]]+\]\s*/, '')), L(info.rulesEn, info.rulesHi), L(info.sEn, info.sHi)],
       ['Level 4 · JEE Advanced', L(info.qEn, info.qHi), L(info.derivEn, info.derivHi), L(info.sEn, info.sHi)],
       ['Level 5 · Mastery', L('[Olympiad] Include nuclear recoil / reduced mass in ' + tEn + '.', '[Olympiad] ' + tHi + ' में नाभिकीय प्रतिक्षेप / समानीत द्रव्यमान शामिल करें।'), L(info.derivEn, info.derivHi), L(info.sEn, info.sHi)],
       ['Board Level', L('State Bohr’s postulates and derive r_n and E_n.', 'बोर की अभिधारणाएँ लिखकर r_n व E_n व्युत्पन्न करें।'), L(info.defEn, info.defHi), L(info.derivEn, info.derivHi)]
      ].forEach(function (lv, qi) {
        out += '<article class="practice-question" data-level="' + lv[0] + '"><h4>' + L('Question ', 'प्रश्न ') + (qi + 1) + ' · ' + lv[0] + '</h4><p>' + lv[1] + '</p><details><summary>' + L('Reveal hint', 'संकेत देखें') + '</summary><p>' + lv[2] + '</p></details><details><summary>' + L('Reveal step-by-step solution', 'उत्तर व विधि देखें') + '</summary><p>' + lv[3] + '</p></details></article>';
      });
      out += '<h3>18. ' + L('Topic Summary & Revision Notes', 'Topic का Summary और Revision Notes') + '</h3><div class="good notes-only"><ul><li>' + L(info.defEn, info.defHi) + '</li><li><b>' + L('Key Formula:', 'मुख्य सूत्र:') + '</b> ' + info.fx[0][2] + '</li></ul></div></div>';
      return out;
    }

    return { h: sec.h, dg: info.dgOverride || sec.dg || null, d3: (use3D ? info.d3Key : null) || sec.d3 || null, cap: sec.cap || { en: tEn, hi: tHi }, cap3: (use3D ? (sec.cap || { en: tEn, hi: tHi }) : null) || sec.cap3 || null, visualPlan: sec.visualPlan || null, photo: sec.photo || null, body: { en: buildBody(false), hi: buildBody(true) } };
  }

  var ch = CH.filter(function (c) { return c.id === 'physics-atoms'; })[0];
  if (ch && Array.isArray(ch.sections)) ch.sections = ch.sections.map(upgradeSection);
})();
