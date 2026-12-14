// Part 17 Complete Upgrade: Class 11 Chemistry — Chapter 2: Structure of Atom
(function () {
  'use strict';
  var CH = window.VENU_CHAPTERS_DATA || [];
  var DG = window.VENU_DG || {};
  DG['chem2_bohr_i2d'] = function (lang) {
    var hi = lang === 'hi';
    var labels = hi
      ? { title: 'बोर का परमाणु मॉडल', nucleus: 'नाभिक', electron: 'इलेक्ट्रॉन', n1: 'n = 1', n2: 'n = 2', n3: 'n = 3', transition: 'ऊर्जा स्तर में संक्रमण', photon: 'उत्सर्जित फोटॉन', energy: 'ऊर्जा' }
      : { title: "Bohr's Atomic Model", nucleus: 'Nucleus', electron: 'Electron', n1: 'n = 1', n2: 'n = 2', n3: 'n = 3', transition: 'Energy-level transition', photon: 'Emitted photon', energy: 'Energy' };
    return `<svg class="diagram2d" viewBox="0 0 680 360" role="img" aria-label="${labels.title}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="bohr-transition-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#d97706"/></marker>
        <linearGradient id="bohr-nucleus" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fb7185"/><stop offset="1" stop-color="#be123c"/></linearGradient>
      </defs>
      <rect x="1" y="1" width="678" height="358" rx="16" fill="#f8fafc" stroke="#cbd5e1"/>
      <text x="340" y="30" text-anchor="middle" font-size="19" font-weight="700" fill="#0f172a">${labels.title}</text>
      <g fill="none" stroke="#64748b" stroke-width="2">
        <circle cx="260" cy="180" r="45" stroke="#2563eb"/>
        <circle cx="260" cy="180" r="85" stroke="#0d9488"/>
        <circle cx="260" cy="180" r="125" stroke="#7c3aed"/>
      </g>
      <g font-size="13" font-weight="600">
        <text x="260" y="127" text-anchor="middle" fill="#2563eb">${labels.n1}</text>
        <text x="260" y="87" text-anchor="middle" fill="#0d9488">${labels.n2}</text>
        <text x="260" y="47" text-anchor="middle" fill="#7c3aed">${labels.n3}</text>
      </g>
      <circle cx="260" cy="180" r="21" fill="url(#bohr-nucleus)" stroke="#881337" stroke-width="2"/>
      <text x="260" y="184" text-anchor="middle" font-size="10" font-weight="700" fill="#fff">${labels.nucleus}</text>
      <circle cx="385" cy="180" r="7" fill="#0284c7" stroke="#075985" stroke-width="2"/>
      <text x="397" y="165" font-size="12" fill="#075985">${labels.electron}</text>
      <circle cx="345" cy="180" r="6" fill="#0f766e" stroke="#134e4a" stroke-width="2"/>
      <path d="M378 180 L353 180" stroke="#d97706" stroke-width="3" marker-end="url(#bohr-transition-arrow)"/>
      <text x="366" y="211" text-anchor="middle" font-size="11" fill="#92400e">${labels.transition}</text>
      <path d="M430 180 q10 -18 20 0 t20 0 t20 0 t20 0" fill="none" stroke="#ea580c" stroke-width="3"/>
      <path d="M510 180 L540 180" stroke="#ea580c" stroke-width="2" marker-end="url(#bohr-transition-arrow)"/>
      <text x="488" y="211" text-anchor="middle" font-size="12" font-weight="600" fill="#c2410c">${labels.photon}</text>
      <g font-size="12" fill="#334155">
        <text x="500" y="270">${labels.energy}: E₃ → E₂</text>
        <text x="500" y="292">ΔE = hν</text>
      </g>
      <g font-size="11" fill="#475569">
        <text x="25" y="325">${hi ? 'स्थिर ऊर्जा स्तर' : 'Quantized energy levels'}</text>
        <text x="655" y="325" text-anchor="end">${hi ? 'चित्र योजनात्मक है' : 'Schematic diagram'}</text>
      </g>
    </svg>`;
  };

  function cleanTitle(str) {
    return String(str || '').replace(/^\d+(?:\.\d+)*\.?\s*/, '').replace(/\s*—\s*अवधारणा$/, '').trim();
  }

  var BANK = [
    {
      re: /Introduction to atom|Subatomic|electron|proton|neutron|Cathode|Canal|Millikan|Atomic number|Mass number|Isotopes|Isobars|Thomson|Rutherford/i,
      defEn: '<b>Subatomic Particles:</b> Electron (e/m = 1.758×10¹¹ C/kg), Proton, Neutron. <b>Rutherford Scattering:</b> Number of α-particles scattered at angle θ: N(θ) ∝ 1 / sin⁴(θ/2); Distance of closest approach r₀ = 2 k Z e² / (½ m v²).',
      defHi: '<b>अवपरमाण्विक कण:</b> इलेक्ट्रॉन (e/m = 1.758×10¹¹ C/kg), प्रोटॉन, न्यूट्रॉन। <b>रदरफोर्ड प्रकीर्णन:</b> N(θ) ∝ 1/sin⁴(θ/2); निकटतम पहुँच दूरी r₀ = 2kZe² / K।',
      physEn: 'Rutherford proved 99.9% of an atom is empty space and all positive charge + mass sits in a tiny nucleus of radius R = R₀ A^{1/3} (R₀ ≈ 1.2×10⁻¹⁵ m)!',
      physHi: 'रदरफोर्ड प्रयोग ने सिद्ध किया कि परमाणु का 99.9% भाग खाली है और सारा धनावेश व द्रव्यमान अत्यंत सूक्ष्म नाभिक (R = R₀ A^{1/3}) में केंद्रित है!',
      fx: [['Subatomic & Rutherford', 'रदरफोर्ड व समस्थानिक सूत्र', 'r₀ = 2kZe² / K ; N(θ) ∝ 1/sin⁴(θ/2) ; R_nucleus = R₀ A^{1/3} ; A = Z + N']],
      derivEn: 'At closest approach, initial kinetic energy K converts completely to electrostatic PE: K = (1/4πε₀)(Ze)(2e)/r₀ ⇒ r₀ = 2kZe²/K.',
      derivHi: 'निकटतम पहुँच पर कुल गतिज ऊर्जा K स्थिरवैद्युत स्थितिज ऊर्जा k(Ze)(2e)/r₀ में बदल जाती है।',
      rulesEn: 'Isobars have same A, different Z; Isotones have same N = A − Z; Isoelectronic species have same total electrons.',
      rulesHi: 'समभारिक (समान A), समन्यूट्रॉनिक (समान A−Z), और समइलेक्ट्रॉनिक (समान इलेक्ट्रॉन संख्या)।',
      trickEn: 'Nuclear density ρ = M/V ∝ A / (R₀³ A) = constant (~2.3×10¹⁷ kg/m³), independent of mass number A!',
      trickHi: 'नाभिकीय घनत्व सभी तत्वों के लिए समान व A से स्वतंत्र (~2.3×10¹⁷ kg/m³) होता है!',
      trapEn: 'Confusing Isotones (same neutrons A − Z) with Isobars (same mass number A).',
      trapHi: 'समन्यूट्रॉनिक (समान A−Z) और समभारिक (समान A) को आपस में मिला देना।',
      qEn: '[JEE Adv] An α-particle of kinetic energy 5.4 MeV heads straight toward a stationary gold nucleus (Z = 79). Find the distance of closest approach r₀.',
      qHi: '[JEE Adv] 5.4 MeV गतिज ऊर्जा वाला α-कण स्वर्ण नाभिक (Z = 79) की ओर सीधे बढ़ता है। निकटतम पहुँच दूरी r₀ ज्ञात करें।',
      sEn: 'r₀ = (2 × 9×10⁹ × 79 × (1.6×10⁻¹⁹)²) / (5.4 × 10⁶ × 1.6×10⁻¹⁹) = (2 × 9×10⁹ × 79 × 1.6×10⁻¹⁹) / (5.4×10⁶) ≈ 4.21 × 10⁻¹⁴ m = 42.1 fm.',
      sHi: 'r₀ = 2kZe² / K में मान रखने पर r₀ ≈ 4.21 × 10⁻¹⁴ m = 42.1 fm प्राप्त होता है।'
    },
    {
      re: /Planck|Photoelectric|Bohr|Spectrum|Rydberg|Hydrogen|de Broglie|Heisenberg|Dual nature/i,
      has3D: true,
      d3Key: 'bohrOrbits',
      dgOverride: 'chem2_bohr_i2d',
      defEn: '<b>Bohr Model (1-electron species):</b> mvr = nh/(2π), r_n = 0.529(n²/Z) Å, v_n = 2.18×10⁶(Z/n) m/s, E_n = −13.6(Z²/n²) eV. <b>Rydberg:</b> 1/λ = R_H Z² (1/n₁² − 1/n₂²). <b>de Broglie:</b> λ = h/p = h/√(2mK). <b>Heisenberg:</b> Δx · Δp ≥ h/(4π).',
      defHi: '<b>बोर मॉडल:</b> mvr = nh/(2π), r_n = 0.529(n²/Z) Å, E_n = −13.6(Z²/n²) eV। <b>रिडबर्ग सूत्र:</b> 1/λ = R_H Z² (1/n₁² − 1/n₂²) । <b>डी-ब्रॉग्ली:</b> λ = h/p। <b>अनिश्चितता:</b> Δx·Δp ≥ h/(4π)।',
      physEn: 'de Broglie explains Bohr’s quantization naturally: an electron wave fits in an orbit iff circumference 2πr_n = n λ (standing matter wave)!',
      physHi: 'डी-ब्रॉग्ली के अनुसार बोर की कक्षा में इलेक्ट्रॉन तभी स्थायी रहता है जब परिधि 2πr_n = nλ (अप्रगामी द्रव्य तरंग) हो!',
      fx: [['Bohr, Photoelectric & de Broglie', 'बोर व क्वांटम सूत्र', 'r_n = 0.529 n²/Z Å ; E_n = −13.6 Z²/n² eV ; K_max = hν − φ₀ ; λ_e(V) = 12.27/√V Å ; Δx·Δp ≥ h/(4π)']],
      derivEn: 'Equating mv²/r = kZe²/r² with mvr = nh/(2π) gives v = kZe²/(nℏ) and r_n = n²ℏ²/(mkZe²); total E_n = −K = ½U = −13.6 Z²/n² eV.',
      derivHi: 'mv²/r = kZe²/r² और mvr = nh/(2π) को साथ हल करने पर r_n ∝ n²/Z तथा E_n ∝ −Z²/n² सिद्ध होते हैं।',
      rulesEn: 'Number of distinct spectral lines emitted when electron jumps from n₂ to n₁ is Δn(Δn + 1)/2 where Δn = n₂ − n₁!',
      rulesHi: 'n₂ से n₁ में संक्रमण पर उत्सर्जित कुल स्पेक्ट्रमी रेखाओं की संख्या Δn(Δn + 1)/2 होती है (जहाँ Δn = n₂ − n₁)!',
      trickEn: 'Photoelectric shortcut: hc ≈ 1240 eV·nm = 12400 eV·Å! And for H-atom, number of de Broglie waves in nth orbit = n.',
      trickHi: 'प्रकाश-विद्युत शॉर्टकट: hc ≈ 1240 eV·nm! तथा nवीं कक्षा में डी-ब्रॉग्ली तरंगों की संख्या = n होती है।',
      trapEn: 'Applying Bohr’s formula E_n = −13.6 Z²/n² to multi-electron atoms like He or Li—it ONLY works for H-like 1-electron species (H, He⁺, Li²⁺)!',
      trapHi: 'बोर सूत्र को He या Li जैसे बहु-इलेक्ट्रॉन परमाणुओं पर लगा देना—यह केवल एक-इलेक्ट्रॉन तंत्रों (H, He⁺, Li²⁺) के लिए ही मान्य है!',
      qEn: '[JEE Adv] A photon of energy 12.75 eV is absorbed by a Hydrogen atom in its ground state. Find the maximum number of different wavelengths emitted during de-excitation and the shortest wavelength emitted.',
      qHi: '[JEE Adv] मूल अवस्था में स्थित हाइड्रोजन परमाणु 12.75 eV का फोटॉन अवशोषित करता है। विउत्तेजन के दौरान उत्सर्जित विभिन्न तरंगदैर्घ्यों की अधिकतम संख्या और न्यूनतम तरंगदैर्घ्य ज्ञात करें।',
      sEn: 'E_n = −13.6 + 12.75 = −0.85 eV = −13.6/n² ⇒ n² = 16 ⇒ n = 4. Total lines from n=4 to 1 = 4×3/2 = 6 lines. Shortest wavelength = max ΔE (4 → 1) = 12.75 eV ⇒ λ_min = 1240 / 12.75 ≈ 97.25 nm.',
      sHi: 'E_n = −13.6 + 12.75 = −0.85 eV ⇒ n = 4। कुल रेखाएँ = 4×3/2 = 6। न्यूनतम तरंगदैर्घ्य (4→1) = 1240/12.75 ≈ 97.25 nm।'
    },
    {
      re: /Quantum|Orbital|Schr|Radial|Angular|Node|Aufbau|Pauli|Hund|Electronic configuration|Stability/i,
      has3D: true,
      d3Key: 'orbital3d',
      defEn: '<b>Four Quantum Numbers:</b> n (shell, 1..∞), l (subshell, 0..n−1), m_l (−l..+l), m_s (±½). <b>Nodes:</b> Radial nodes = n − l − 1; Angular nodes = l; Total nodes = n − 1. <b>Filling Rules:</b> Aufbau (n+l rule), Pauli (no two e⁻ share all 4 QNs), Hund (max spin multiplicity).',
      defHi: '<b>चार क्वांटम संख्याएँ:</b> n, l (0..n−1), m_l (−l..+l), m_s (±½)। <b>नोड:</b> त्रिज्य नोड = n − l − 1; कोणीय नोड = l; कुल नोड = n − 1। <b>नियम:</b> ऑफबाऊ (n+l), पाउली अपवर्जन व हुंड का नियम।',
      physEn: 'Half-filled (d⁵, f⁷) and fully-filled (d¹⁰, f¹⁴) subshells gain extra stability from SYMMETRY and high EXCHANGE ENERGY (e.g., Cr: [Ar] 3d⁵ 4s¹, Cu: [Ar] 3d¹⁰ 4s¹)!',
      physHi: 'अर्ध-पूरित (d⁵) व पूर्ण-पूरित (d¹⁰) उपकोश सममिति और अधिक विनिमय ऊर्जा के कारण अतिरिक्त स्थायी होते हैं (जैसे Cr: 3d⁵4s¹, Cu: 3d¹⁰4s¹)!',
      fx: [['Quantum Numbers & Nodes', 'क्वांटम संख्याएँ व नोड', 'Orbitals in shell = n² ; Max e⁻ = 2n² ; Radial nodes = n − l − 1 ; Angular = l ; L_orb = √(l(l+1)) ℏ ; μ_spin = √(n(n+2)) BM']],
      derivEn: 'In 3D spherical harmonics ψ = R_{n,l}(r) Y_{l,m}(θ, φ), radial polynomial of degree (n − l − 1) gives (n − l − 1) spherical radial nodes, and angular part gives l nodal planes/cones.',
      derivHi: 'तरंग फलन ψ = R(r)·Y(θ,φ) में त्रिज्य बहुपद से (n − l − 1) त्रिज्य नोड व कोणीय भाग से l कोणीय नोड मिलते हैं।',
      rulesEn: 'Orbital angular momentum is √[l(l+1)] h/(2π), so for ANY s-orbital (l=0), orbital angular momentum is ZERO!',
      rulesHi: 'किसी भी s-कक्षक (l = 0) का कक्षीय कोणीय संवेग शून्य होता है!',
      trickEn: 'Spin-only magnetic moment μ = √[n(n + 2)] BM (where n = unpaired e⁻): n=1 ⇒ 1.73, n=2 ⇒ 2.83, n=3 ⇒ 3.87, n=4 ⇒ 4.90, n=5 ⇒ 5.92 BM!',
      trickHi: 'चुंबकीय आघूर्ण μ = √[n(n+2)] BM: अयुग्मित इलेक्ट्रॉन n = 1, 2, 3, 4, 5 के लिए मान क्रमशः 1.73, 2.83, 3.87, 4.90, 5.92 BM!',
      trapEn: 'Saying 3d_{z²} has 2 nodal planes—it has 2 nodal CONES (angular nodes = l = 2), while d_{xy}, d_{yz}, d_{xz}, d_{x²−y²} have 2 nodal PLANES!',
      trapHi: '3d_{z²} में 2 नोडल तल मान लेना—इसमें 2 नोडल शंकु (cones) होते हैं, पर कुल कोणीय नोड l = 2 ही रहते हैं!',
      qEn: '[JEE Adv] Find the number of radial nodes, angular nodes, and total nodes for a 4d_{z²} orbital, and find the spin-only magnetic moment of Fe³⁺ (Z = 26).',
      qHi: '[JEE Adv] 4d_{z²} कक्षक के लिए त्रिज्य नोड, कोणीय नोड व कुल नोड ज्ञात करें, तथा Fe³⁺ (Z = 26) का चक्रण-मात्र चुंबकीय आघूर्ण निकालें।',
      sEn: 'For 4d: n = 4, l = 2 ⇒ Radial nodes = 4 − 2 − 1 = 1; Angular nodes = l = 2 (cones); Total = 3. For Fe (Z=26): [Ar]3d⁶4s² ⇒ Fe³⁺ is [Ar]3d⁵ with 5 unpaired electrons ⇒ μ = √(5×7) = √35 ≈ 5.92 BM.',
      sHi: '4d (n=4, l=2): त्रिज्य नोड = 1, कोणीय नोड = 2, कुल = 3। Fe³⁺ (3d⁵) में 5 अयुग्मित इलेक्ट्रॉन ⇒ μ = √35 ≈ 5.92 BM।'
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
      out += '<h3>1. ' + L('Introduction', 'Topic का परिचय (Introduction)') + '</h3><p>' + L('This topic covers <b>' + tEn + '</b> completely—from atomic models to JEE Advanced quantum numbers, radial nodes & spectrum.', 'इस टॉपिक में <b>' + tHi + '</b> की पूरी अवधारणा—परमाणु मॉडल से लेकर JEE Advanced क्वांटम संख्याएँ, नोड व स्पेक्ट्रम तक—शामिल है।') + '</p>';
      out += '<h3>2. ' + L('Basic Concept — From Scratch', 'Basic Concept – बिल्कुल शुरुआत से') + '</h3>' + orig;
      out += '<div class="def-box"><b>📘 3. ' + L('Definition & Key Terms', 'Definition और महत्वपूर्ण Terms') + ':</b> ' + L(info.defEn, info.defHi) + '</div>';
      out += '<h3>4. ' + L('Physical Meaning — What Really Happens', 'Physical Meaning – असल में क्या हो रहा है') + '</h3><p>' + L(info.physEn, info.physHi) + '</p>';
      out += '<h3>5. ' + L('Types / Classification', 'सभी प्रकार (Types / Classification)') + '</h3><ul><li>' + L('Classical Rutherford/Bohr orbits vs Quantum Mechanical orbitals (s, p, d, f) in ' + title + '.', title + ' में बोर कक्षाएँ बनाम क्वांटम कक्षक (s, p, d, f) वर्गीकरण।') + '</li></ul>';
      out += '<h3>6. ' + L('All Necessary Formulas', 'सभी जरूरी Formulas') + '</h3><div class="fbox">' + info.fx.map(function (f) { return '<div class="frow"><div class="fl">' + L(f[0], f[1]) + '</div><div class="fx">' + f[2] + '</div></div>'; }).join('') + '</div>';
      out += '<h3>7. ' + L('Formula Derivation — Step by Step', 'Formula की Derivation – Step by Step') + '</h3><ol><li>' + L(info.derivEn, info.derivHi) + '</li></ol>';
      out += '<h3>8. ' + L('Rules & Conditions', 'सभी नियम और Conditions') + '</h3><ul><li>' + L(info.rulesEn, info.rulesHi) + '</li></ul>';
      out += '<h3>9. ' + L('2D Diagrams & Graphs', '2D Diagrams और Graphs') + '</h3><p>' + L('Use the interactive Bohr Orbit & Spectrum simulator below.', 'नीचे दिए गए बोर कक्षा व हाइड्रोजन स्पेक्ट्रम सिमुलेटर में स्लाइडर चलाकर संक्रमण देखें।') + '</p><div class="slot-2d"></div>';
      if (sec.d3) out += '<h3>10. ' + L('3D Model / Animation', '3D Model / Animation') + '</h3><p>' + L('Explore the interactive 3D atomic orbital / Bohr shell model below.', 'नीचे दिए गए 3D मॉडल में परमाणु कक्षक / बोर कक्षा का त्रिविमीय रूप देखें।') + '</p><div class="slot-3d"></div>';
      out += '<h3>11. ' + L('Solved Examples — Easy to Hard', 'Solved Examples – आसान से कठिन') + '</h3><article class="ex"><div class="exh"><b>' + L('Hard Solved Example', 'कठिन हल किया गया उदाहरण') + '</b><span class="pill">JEE Advanced / Olympiad</span></div><div class="exq">' + L(info.qEn, info.qHi) + '</div><div class="sol-l">' + L('Solution', 'हल') + '</div><div class="exa">' + L(info.sEn, info.sHi) + '</div></article>';
      out += '<h3>12. ' + L('Question Solving Methods', 'अलग-अलग Question Solving Methods') + '</h3><ol><li>' + L('Check 1-electron applicability for Bohr, use hc ≈ 1240 eV·nm for photons, and verify (n − l − 1) / l for nodes.', 'बोर सूत्र केवल 1-इलेक्ट्रॉन तंत्र पर लगाएँ, फोटॉन में hc = 1240 eV·nm और नोड के लिए (n−l−1) व l जाँचें।') + '</li></ol>';
      out += '<h3>13. ' + L('Special Cases & Short Tricks', 'Special Cases और Short Tricks') + '</h3><ul><li>' + L(info.trickEn, info.trickHi) + '</li></ul>';
      out += '<h3>14. ' + L('Common Mistakes & Conceptual Traps', 'Common Mistakes और Conceptual Traps') + '</h3><ul><li>' + L(info.trapEn, info.trapHi) + '</li></ul>';
      out += '<h3>15–17. ' + L('Practice Questions (Board + Level 1 Basic to Level 5 Mastery)', 'अभ्यास प्रश्न (Board + Level 1 से Level 5 Mastery तक)') + '</h3>';
      [['Level 1 · Basic', L('Apply ' + info.fx[0][2] + ' directly.', 'सीधे मुख्य सूत्र का उपयोग करें।'), L(info.fx[0][2], info.fx[0][2]), L(info.sEn, info.sHi)],
       ['Level 2 · Intermediate', L('Compute spectral lines, de Broglie λ, or radial nodes for ' + tEn + '.', tHi + ' में स्पेक्ट्रमी रेखाएँ, डी-ब्रॉग्ली λ या त्रिज्य नोड निकालें।'), L(info.trickEn, info.trickHi), L(info.sEn, info.sHi)],
       ['Level 3 · JEE Main', L(info.qEn.replace(/^\[[^\]]+\]\s*/, ''), info.qHi.replace(/^\[[^\]]+\]\s*/, '')), L(info.rulesEn, info.rulesHi), L(info.sEn, info.sHi)],
       ['Level 4 · JEE Advanced', L(info.qEn, info.qHi), L(info.derivEn, info.derivHi), L(info.sEn, info.sHi)],
       ['Level 5 · Mastery', L('[Olympiad] Solve a reduced-mass positronium/muonic-atom or radial-probability-maximum problem in ' + tEn + '.', '[Olympiad] ' + tHi + ' में पॉज़िट्रोनियम समानीत द्रव्यमान या अधिकतम त्रिज्य प्रायिकता प्रश्न हल करें।'), L(info.derivEn, info.derivHi), L(info.sEn, info.sHi)],
       ['Board Level', L('State postulates/rules and derive the key equation of ' + tEn + '.', tHi + ' के मुख्य नियम व सूत्र की व्युत्पत्ति लिखें।'), L(info.defEn, info.defHi), L(info.derivEn, info.derivHi)]
      ].forEach(function (lv, qi) {
        out += '<article class="practice-question" data-level="' + lv[0] + '"><h4>' + L('Question ', 'प्रश्न ') + (qi + 1) + ' · ' + lv[0] + '</h4><p>' + lv[1] + '</p><details><summary>' + L('Reveal hint', 'संकेत देखें') + '</summary><p>' + lv[2] + '</p></details><details><summary>' + L('Reveal step-by-step solution', 'उत्तर व विधि देखें') + '</summary><p>' + lv[3] + '</p></details></article>';
      });
      out += '<h3>18. ' + L('Topic Summary & Revision Notes', 'Topic का Summary और Revision Notes') + '</h3><div class="good notes-only"><ul><li>' + L(info.defEn, info.defHi) + '</li><li><b>' + L('Key Formula:', 'मुख्य सूत्र:') + '</b> ' + info.fx[0][2] + '</li></ul></div></div>';
      return out;
    }

    return { h: sec.h, dg: sec.dg || null, d3: sec.d3 || null, cap: sec.cap || { en: tEn, hi: tHi }, cap3: sec.cap3 || null, visualPlan: sec.visualPlan || { kind: 'atomic-model', d2: !!sec.dg, d3: !!sec.d3, time: false, photo: null }, photo: sec.photo || null, body: { en: buildBody(false), hi: buildBody(true) } };
  }

  var c = CH.filter(function (x) { return x.id === 'chemistry-structure-of-atom'; })[0];
  if (c && Array.isArray(c.sections)) c.sections = c.sections.map(upgradeSection);
})();
