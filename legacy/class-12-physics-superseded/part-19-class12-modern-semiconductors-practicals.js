// Class 12 Physics Complete Upgrade (Unit 4): Dual Nature, Atoms, Nuclei, Semiconductors & Practicals
// Preserves ALL 78 original topics across Chapters 11, 12, 13, 14, 15 with 18-point structure + hard JEE Adv/Olympiad examples.
(function () {
  'use strict';
  var CH = window.VENU_CHAPTERS_DATA || [];
  var DG = window.VENU_DG || {};
  DG['phys12_pe_i2d'] = '<div class="i2d" data-i2d="photoelectric_2d"></div>';

  function cleanTitle(str) {
    return String(str || '').replace(/^\d+(?:\.\d+)*\.?\s*/, '').replace(/\s*—\s*अवधारणा$/, '').trim();
  }

  var BANK = [
    {
      re: /Wave nature|Particle nature|Photoelectric|Hertz and Lenard|Threshold|Work function|stopping potential|intensity on photoelectric|frequency on maximum|Einstein|Graphs: photocurrent|Photon model|Matter waves|de Broglie|Davisson|Wave-particle/i,
      dgOverride: 'phys12_pe_i2d',
      defEn: '<b>Einstein’s Photoelectric Equation:</b> K_max = e V₀ = hν − φ₀ = hc/λ − hc/λ₀ (hc ≈ 1240 eV·nm). <b>de Broglie Wavelength:</b> λ = h/p = h/√(2mK); for electron accelerated through V volts: λ_e = 12.27 / √V Å.',
      defHi: '<b>आइंस्टीन प्रकाश-विद्युत समीकरण:</b> K_max = eV₀ = hν − φ₀ (hc ≈ 1240 eV·nm)। <b>डी-ब्रॉग्ली तरंगदैर्घ्य:</b> λ = h/p = h/√(2mK); इलेक्ट्रॉन के लिए λ_e = 12.27/√V Å।',
      physEn: 'Stopping potential V₀ depends ONLY on frequency ν (NOT intensity!), while saturation photocurrent depends on intensity (number of photons/sec)!',
      physHi: 'निरोधी विभव V₀ केवल आवृत्ति ν पर निर्भर करता है (तीव्रता पर नहीं!), जबकि संतृप्त धारा तीव्रता के समानुपाती होती है!',
      fx: [['Photoelectric & de Broglie', 'प्रकाश-विद्युत व डी-ब्रॉग्ली', 'eV₀ = hc/λ − φ₀ ; E(eV) = 1240/λ(nm) ; λ = h/√(2mqV) ; λ_e = 12.27/√V Å']],
      derivEn: 'Photon energy hν splits into minimum work function φ₀ + max electron KE: hν = φ₀ + K_max.',
      derivHi: 'फोटॉन की ऊर्जा hν का एक भाग कार्यफलन φ₀ में और शेष अधिकतम गतिज ऊर्जा K_max में जाता है।',
      rulesEn: 'Photoemission is instantaneous (< 10⁻⁹ s) and occurs ONLY if ν ≥ ν₀ (λ ≤ λ₀), regardless of how bright the light is!',
      rulesHi: 'प्रकाश-विद्युत उत्सर्जन तभी होगा जब λ ≤ λ₀ हो, चाहे तीव्रता कितनी ही अधिक क्यों न हो!',
      trickEn: 'In V₀ vs ν graph, slope = h/e (universal constant, SAME for ALL metals!) and x-intercept = ν₀!',
      trickHi: 'V₀ बनाम ν ग्राफ़ की ढाल हमेशा h/e (सभी धातुओं के लिए समान सार्वत्रिक नियतांक) होती है!',
      trapEn: 'Thinking doubling intensity doubles K_max—doubling intensity doubles photon count (saturation current), leaving K_max unchanged!',
      trapHi: 'तीव्रता दोगुनी करने पर K_max दोगुना हो जाएगा ऐसा मान लेना—केवल संतृप्त धारा दोगुनी होती है!',
      qEn: '[JEE Adv] Light of wavelength 300 nm and intensity 10 W/m² falls on a metal plate of area 1 cm² and work function 2.13 eV. If 1% of incident photons emit photoelectrons, find the photocurrent and stopping potential V₀. (hc = 1240 eV·nm)',
      qHi: '[JEE Adv] 300 nm तरंगदैर्घ्य व 10 W/m² तीव्रता का प्रकाश 1 cm² क्षेत्रफल की धातु (φ₀ = 2.13 eV) पर गिरता है। यदि 1% फोटॉन इलेक्ट्रॉन निकालें, तो प्रकाश-विद्युत धारा व निरोधी विभव ज्ञात करें।',
      sEn: 'E_ph = 1240/300 = 4.13 eV ⇒ eV₀ = 4.13 − 2.13 = 2.00 eV ⇒ V₀ = 2.0 V. Power P = 10 × 10⁻⁴ = 10⁻³ W. Photons/s = P / (4.13 × 1.6×10⁻¹⁹) ≈ 1.51×10¹⁵ s⁻¹. Current I = 0.01 × 1.51×10¹⁵ × 1.6×10⁻¹⁹ ≈ 2.42 μA.',
      sHi: 'E_ph = 1240/300 = 4.13 eV ⇒ V₀ = 2.0 V। प्रति सेकंड उत्सर्जित इलेक्ट्रॉन × e से प्रकाश-विद्युत धारा I ≈ 2.42 μA।'
    },
    {
      re: /Alpha-particle scattering|Rutherford|Closest approach|Bohr model|Coulomb force as centripetal|Electron speed|Energy of electron|Hydrogen energy|Excitation|spectral series|Rydberg|Absorption and emission|Limitations of Bohr|X-rays|Moseley/i,
      has3D: true,
      d3Key: 'bohr3d',
      dgOverride: 'phys12_pe_i2d',
      defEn: '<b>Bohr Model (Z):</b> L = mvr = n h/(2π), r_n = 0.529 (n²/Z) Å, v_n = 2.18×10⁶ (Z/n) m/s, E_n = −13.6 (Z²/n²) eV. <b>Rydberg:</b> 1/λ = R Z²(1/n₁² − 1/n₂²). <b>Moseley’s Law (X-rays):</b> √ν = a(Z − b); cutoff λ_min = 12400/V Å.',
      defHi: '<b>बोर मॉडल:</b> mvr = nh/(2π), r_n = 0.529(n²/Z) Å, E_n = −13.6(Z²/n²) eV। <b>रिडबर्ग सूत्र:</b> 1/λ = R Z²(1/n₁² − 1/n₂²)। <b>मोज़ले नियम:</b> √ν = a(Z − b); λ_min = 12400/V Å।',
      physEn: 'In any Bohr orbit, K = −E_total and U = 2 E_total! Number of distinct spectral lines emitted when electron drops from level n to ground state is n(n − 1)/2!',
      physHi: 'बोर कक्षा में K = −E_total व U = 2 E_total होता है! nवीं कक्षा से मूल अवस्था में लौटने पर उत्सर्जित कुल स्पेक्ट्रमी रेखाएँ n(n−1)/2 होती हैं!',
      fx: [['Bohr Atom & X-Rays', 'बोर परमाणु व X-किरण', 'r_n = 0.529 n²/Z Å ; E_n = −13.6 Z²/n² eV ; Lines = n(n−1)/2 ; λ_min = 1240/V(kV) nm ; √ν = a(Z−b)']],
      derivEn: 'Equating mv²/r = kZe²/r² with mvr = nħ gives r_n = n²ħ²/(mkZe²) and E_n = −½ kZe²/r_n = −13.6 Z²/n² eV.',
      derivHi: 'mv²/r = kZe²/r² और mvr = nħ को हल करने पर r_n ∝ n²/Z तथा E_n = −13.6 Z²/n² eV प्राप्त होता है।',
      rulesEn: 'For Hydrogen recoil when atom emits photon ΔE: recoil KE = (ΔE)² / (2 M_atom c²). Closest approach of α-particle (K): r_0 = 2 k Z e² / K!',
      rulesHi: 'α-कण की निकटतम पहुँच दूरी r₀ = 2kZe² / K होती है।',
      trickEn: 'In H-atom, Lyman series is UV, Balmer is Visible, Paschen/Brackett/Pfund are Infrared!',
      trickHi: 'हाइड्रोजन में लाइमन (UV), बामर (दृश्य), तथा पाश्चन/ब्रैकेट/फुंड (अवरक्त) क्षेत्र में आती हैं!',
      trapEn: 'Forgetting to multiply by Z² in Rydberg & Energy formulas for He⁺ (Z=2) or Li²⁺ (Z=3)!',
      trapHi: 'He⁺ (Z=2) या Li²⁺ (Z=3) में ऊर्जा और रिडबर्ग सूत्र में Z² से गुणा करना भूल जाना!',
      qEn: '[JEE Adv] A stationary He⁺ ion emits a photon corresponding to the first line of the Lyman series (n=2 → n=1). This photon hits a stationary H-atom in its ground state. Find the kinetic energy of the ejected photoelectron from the H-atom.',
      qHi: '[JEE Adv] एक स्थिर He⁺ आयन लाइमन श्रेणी की प्रथम रेखा (n=2 → 1) का फोटॉन उत्सर्जित करता है, जो मूल अवस्था में स्थित H-परमाणु से टकराता है। H-परमाणु से निकले इलेक्ट्रॉन की गतिज ऊर्जा ज्ञात करें।',
      sEn: 'For He⁺ (Z=2): E(2→1) = 13.6 × 2² × (1 − 1/4) = 54.4 × (3/4) = 40.8 eV. Ionization energy of H-atom = 13.6 eV. Therefore ejected electron KE = 40.8 − 13.6 = 27.2 eV.',
      sHi: 'He⁺ (Z=2) से उत्सर्जित फोटॉन ऊर्जा = 13.6×4×(3/4) = 40.8 eV। H-परमाणु की आयनन ऊर्जा 13.6 eV घटाने पर इलेक्ट्रॉन की गतिज ऊर्जा = 40.8 − 13.6 = 27.2 eV।'
    },
    {
      re: /Nuclear composition|Atomic number|Nuclear size|Nuclear density|Nuclear force|Mass defect|Binding energy|Nuclear fission|Nuclear reactor|Nuclear fusion|Radioactivity|Radioactive decay|Half-life|Alpha, beta and gamma|Q-value|Radiation safety/i,
      has3D: true,
      d3Key: 'nucleus3d',
      dgOverride: 'phys12_pe_i2d',
      defEn: '<b>Nuclear Size:</b> R = R₀ A^{1/3} (R₀ ≈ 1.2 fm); Nuclear density ρ ≈ 2.3 × 10¹⁷ kg/m³ (independent of A!). <b>Mass-Energy:</b> 1 u = 931.5 MeV; Q = (Σm_reactants − Σm_products)c² = ΣBE_products − ΣBE_reactants. <b>Radioactive Decay:</b> N = N₀ e^{−λt}, T_{1/2} = ln 2 / λ = 0.693 τ.',
      defHi: '<b>नाभिकीय त्रिज्या:</b> R = R₀ A^{1/3} (घनत्व ρ सभी नाभिकों के लिए समान!)। <b>द्रव्यमान–ऊर्जा:</b> 1 u = 931.5 MeV; Q = BE_उत्पाद − BE_अभिकारक। <b>रेडियोधर्मी क्षय:</b> N = N₀ e^{−λt}, T_{1/2} = 0.693/λ।',
      physEn: 'Iron-56 (⁵⁶Fe) sits at the peak of the Binding Energy per nucleon curve (~8.8 MeV/nucleon); both FISSION of heavy nuclei and FUSION of light nuclei move toward higher BE/A and release energy!',
      physHi: '⁵⁶Fe प्रति न्यूक्लिऑन बंधन ऊर्जा वक्र के शिखर (~8.8 MeV) पर है; भारी नाभिकों का विखंडन व हल्के नाभिकों का संलयन दोनों अधिक स्थिरता की ओर जाकर ऊर्जा मुक्त करते हैं!',
      fx: [['Nuclei & Radioactivity', 'नाभिक व रेडियोधर्मिता', 'R = R₀ A^{1/3} ; Q = BE_prod − BE_react ; N = N₀ e^{−λt} ; A = λN ; T_{1/2} = 0.693/λ ; λ_eff = λ₁ + λ₂']],
      derivEn: 'Decay rate −dN/dt = λN ⇒ ∫ dN/N = −∫ λ dt ⇒ N(t) = N₀ e^{−λt}. Setting N = N₀/2 gives T_{1/2} = ln 2 / λ.',
      derivHi: '−dN/dt = λN के समाकलन से N(t) = N₀ e^{−λt} तथा N = N₀/2 रखने पर अर्ध-आयु T_{1/2} = ln 2 / λ प्राप्त होती है।',
      rulesEn: 'In α-decay of parent at rest, Q-value splits inversely as masses: K_α = [M_daughter / (M_daughter + M_α)] Q ≈ [(A − 4)/A] Q!',
      rulesHi: 'विराम से α-क्षय में मुक्त ऊर्जा Q का अधिकांश भाग हल्के α-कण को मिलता है: K_α ≈ [(A − 4)/A] Q!',
      trickEn: 'Simultaneous α and β decay with half-lives T₁ and T₂: effective half-life 1/T_eff = 1/T₁ + 1/T₂ ⇒ T_eff = T₁T₂/(T₁ + T₂)!',
      trickHi: 'एक साथ दो क्षय मार्ग होने पर प्रभावी अर्ध-आयु 1/T_eff = 1/T₁ + 1/T₂ से निकलती है!',
      trapEn: 'Computing Q-value as BE_reactants − BE_products instead of BE_products − BE_reactants!',
      trapHi: 'Q-मान को BE_अभिकारक − BE_उत्पाद लिख देना—सही सूत्र BE_उत्पाद − BE_अभिकारक है (जबकि द्रव्यमान में Δm_अभिकारक − Δm_उत्पाद लेते हैं)!',
      qEn: '[JEE Adv] A radioactive nucleus X decays simultaneously into two stable nuclei Y and Z with half-lives 1200 years and 400 years respectively. Find the time in which 75% of a pure sample of X decays.',
      qHi: '[JEE Adv] एक रेडियोधर्मी नाभिक X क्रमशः 1200 वर्ष व 400 वर्ष अर्ध-आयु वाले दो मार्गों से एक साथ क्षय होता है। शुद्ध नमूने के 75% क्षय होने का समय ज्ञात करें।',
      sEn: 'Effective half-life T_eff = (1200 × 400)/(1200 + 400) = 300 years. 75% decayed ⇒ 25% (= 1/4 = (1/2)²) remains ⇒ 2 half-lives ⇒ t = 2 × 300 = 600 years.',
      sHi: 'प्रभावी अर्ध-आयु T_eff = (1200×400)/1600 = 300 वर्ष। 75% क्षय (25% शेष = 2 अर्ध-आयु) में समय = 2 × 300 = 600 वर्ष।'
    },
    {
      re: /Energy bands|Conductors, insulators and semiconductors|Intrinsic|Extrinsic|n-type|p-type|p-n junction|Forward bias|reverse bias|Diode I–V|rectifier|Zener|LED|Photodiode|Solar cell|Logic gates|Truth tables|Identification of diode|Diode circuits|Practicals|Meter Bridge|Optical Bench|Ohm’s Law|Glass Prism/i,
      dgOverride: 'phys12_pe_i2d',
      defEn: '<b>Semiconductors:</b> Mass-action law n_e n_h = n_i². <b>p-n Junction:</b> Forward bias reduces barrier, Reverse bias widens depletion layer. <b>Zener Regulator:</b> V_out = V_Z = const. <b>Logic Gates:</b> De Morgan: (A+B)\' = A\'·B\', (A·B)\' = A\' + B\'.',
      defHi: '<b>अर्धचालक:</b> n_e n_h = n_i²। <b>p-n संधि:</b> अग्र अभिनति में अवक्षय परत घटती है, पश्च अभिनति में बढ़ती है। <b>जेनर डायोड:</b> वोल्टता नियंत्रक। <b>लॉजिक गेट्स:</b> डी-मॉर्गन प्रमेय (A+B)\'=A\'·B\'।',
      physEn: 'NAND and NOR are UNIVERSAL gates—every basic gate (NOT, AND, OR) and any Boolean circuit can be built using ONLY NAND or ONLY NOR gates!',
      physHi: 'NAND और NOR सार्वत्रिक (Universal) गेट हैं—अकेले इनसे कोई भी अन्य गेट या डिजिटल परिपथ बनाया जा सकता है!',
      fx: [['Semiconductors & Logic', 'अर्धचालक व लॉजिक गेट्स', 'n_e n_h = n_i² ; I = I_e + I_h ; Half-wave f_out = f_in ; Full-wave f_out = 2f_in ; I_Z = I_total − I_L']],
      derivEn: 'In Zener voltage regulator (V_in > V_Z, series resistor R_s, load R_L): I_s = (V_in − V_Z)/R_s, I_L = V_Z/R_L, and Zener current I_Z = I_s − I_L ≥ 0.',
      derivHi: 'जेनर वोल्टता नियंत्रक में I_s = (V_in − V_Z)/R_s और लोड धारा I_L = V_Z/R_L ⇒ I_Z = I_s − I_L।',
      rulesEn: 'For an ideal silicon diode with barrier potential 0.7 V, replace forward-biased diode with a 0.7 V opposing battery (or 0 V short if ideal); replace reverse-biased diode with an open switch!',
      rulesHi: 'अग्र अभिनति आदर्श डायोड को शॉर्ट सर्किट (या 0.7 V बैटरी) और पश्च अभिनति डायोड को ओपन सर्किट से बदलें!',
      trickEn: 'To identify logic gate outputs quickly, test all 4 binary pairs (00, 01, 10, 11) via De Morgan simplification!',
      trickHi: 'किसी भी जटिल लॉजिक गेट संयोजन के लिए डी-मॉर्गन नियम से व्यंजक सरल कर 4 इनपुट (00,01,10,11) जाँचें!',
      trapEn: 'Saying full-wave rectifier has output ripple frequency equal to AC input frequency—it is TWICE (2 f_in, i.e., 100 Hz for 50 Hz mains)!',
      trapHi: 'पूर्ण-तरंग दिष्टकारी की निर्गम आवृत्ति को निवेशी आवृत्ति f मान लेना—यह दोगुनी (2f = 100 Hz) होती है!',
      qEn: '[JEE Adv] A Zener diode of breakdown voltage V_Z = 6 V is connected in a regulator circuit with R_s = 200 Ω and load R_L = 600 Ω across an unregulated 15 V DC supply. Find the current through the Zener diode.',
      qHi: '[JEE Adv] V_Z = 6 V वाला जेनर डायोड R_s = 200 Ω व लोड R_L = 600 Ω के साथ 15 V स्रोत से जुड़ा है। जेनर डायोड से प्रवाहित धारा ज्ञात करें।',
      sEn: 'Check open-circuit voltage across R_L: 15 × [600/(200+600)] = 11.25 V > 6 V, so Zener IS in breakdown! V_L = 6 V ⇒ I_L = 6/600 = 10 mA. I_s = (15 − 6)/200 = 45 mA. Therefore I_Z = I_s − I_L = 45 − 10 = 35 mA.',
      sHi: 'जेनर भंजन में है (11.25 V > 6 V)। लोड धारा I_L = 6/600 = 10 mA, श्रेणी धारा I_s = (15−6)/200 = 45 mA ⇒ जेनर धारा I_Z = 45 − 10 = 35 mA।'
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
      out += '<h3>1. ' + L('Introduction', 'Topic का परिचय (Introduction)') + '</h3><p>' + L('This Class 12 Modern Physics & Electronics topic covers <b>' + tEn + '</b> completely—from NCERT concepts to JEE Advanced & Practicals.', 'कक्षा 12 आधुनिक भौतिकी व इलेक्ट्रॉनिकी के इस टॉपिक में <b>' + tHi + '</b> की पूरी अवधारणा—NCERT से लेकर JEE Advanced व प्रैक्टिकल प्रश्नों तक—शामिल है।') + '</p>';
      out += '<h3>2. ' + L('Basic Concept — From Scratch', 'Basic Concept – बिल्कुल शुरुआत से') + '</h3>' + orig;
      out += '<div class="def-box"><b>📘 3. ' + L('Definition & Key Terms', 'Definition और महत्वपूर्ण Terms') + ':</b> ' + L(info.defEn, info.defHi) + '</div>';
      out += '<h3>4. ' + L('Physical Meaning — What Really Happens', 'Physical Meaning – असल में क्या हो रहा है') + '</h3><p>' + L(info.physEn, info.physHi) + '</p>';
      out += '<h3>5. ' + L('Types / Classification', 'सभी प्रकार (Types / Classification)') + '</h3><ul><li>' + L('Quantum/Nuclear transitions, Decay modes, and Semiconductor/Gate types in ' + title + '.', title + ' में क्वांटम/नाभिकीय संक्रमण, क्षय प्रकार व अर्धचालक/लॉजिक गेट वर्गीकरण।') + '</li></ul>';
      out += '<h3>6. ' + L('All Necessary Formulas', 'सभी जरूरी Formulas') + '</h3><div class="fbox">' + info.fx.map(function (f) { return '<div class="frow"><div class="fl">' + L(f[0], f[1]) + '</div><div class="fx">' + f[2] + '</div></div>'; }).join('') + '</div>';
      out += '<h3>7. ' + L('Formula Derivation — Step by Step', 'Formula की Derivation – Step by Step') + '</h3><ol><li>' + L(info.derivEn, info.derivHi) + '</li></ol>';
      out += '<h3>8. ' + L('Rules & Conditions', 'सभी नियम और Conditions') + '</h3><ul><li>' + L(info.rulesEn, info.rulesHi) + '</li></ul>';
      out += '<h3>9. ' + L('2D Diagrams & Graphs', '2D Diagrams और Graphs') + '</h3><p>' + L('Use the interactive Photoelectric & Stopping Potential simulator below to vary λ and φ₀.', 'नीचे दिए गए प्रकाश-विद्युत सिमुलेटर में λ व φ₀ बदलकर K_max और देहली तरंगदैर्घ्य देखें।') + '</p><div class="slot-2d"></div>';
      if (use3D) out += '<h3>10. ' + L('3D Model / Animation', '3D Model / Animation') + '</h3><p>' + L('Explore the interactive 3D atomic / nuclear model below.', 'नीचे दिए गए 3D मॉडल में परमाणु कक्षा / नाभिकीय संरचना देखें।') + '</p><div class="slot-3d"></div>';
      out += '<h3>11. ' + L('Solved Examples — Easy to Hard', 'Solved Examples – आसान से कठिन') + '</h3><article class="ex"><div class="exh"><b>' + L('Hard Solved Example', 'कठिन हल किया गया उदाहरण') + '</b><span class="pill">JEE Advanced / Olympiad</span></div><div class="exq">' + L(info.qEn, info.qHi) + '</div><div class="sol-l">' + L('Solution', 'हल') + '</div><div class="exa">' + L(info.sEn, info.sHi) + '</div></article>';
      out += '<h3>12. ' + L('Question Solving Methods', 'अलग-अलग Question Solving Methods') + '</h3><ol><li>' + L('Use E = 1240/λ(nm) in eV for fast photon math, Z² scaling for hydrogen-like ions, and open/short rules for diode circuits.', 'त्वरित गणना के लिए E = 1240/λ(nm), आयनों में Z² गुणन और डायोड परिपथ में ओपन/शॉर्ट नियम लगाएँ।') + '</li></ol>';
      out += '<h3>13. ' + L('Special Cases & Short Tricks', 'Special Cases और Short Tricks') + '</h3><ul><li>' + L(info.trickEn, info.trickHi) + '</li></ul>';
      out += '<h3>14. ' + L('Common Mistakes & Conceptual Traps', 'Common Mistakes और Conceptual Traps') + '</h3><ul><li>' + L(info.trapEn, info.trapHi) + '</li></ul>';
      out += '<h3>15–17. ' + L('Practice Questions (Board + Level 1 Basic to Level 5 Mastery)', 'अभ्यास प्रश्न (Board + Level 1 से Level 5 Mastery तक)') + '</h3>';
      [['Level 1 · Basic', L('Apply ' + info.fx[0][2] + ' directly.', 'सीधे मुख्य सूत्र का उपयोग करें।'), L(info.fx[0][2], info.fx[0][2]), L(info.sEn, info.sHi)],
       ['Level 2 · Intermediate', L('Solve a threshold-wavelength, spectral-series, or truth-table problem on ' + tEn + '.', tHi + ' पर देहली तरंगदैर्घ्य, स्पेक्ट्रम श्रेणी या सत्यमान सारणी प्रश्न हल करें।'), L(info.trickEn, info.trickHi), L(info.sEn, info.sHi)],
       ['Level 3 · JEE Main', L(info.qEn.replace(/^\[[^\]]+\]\s*/, ''), info.qHi.replace(/^\[[^\]]+\]\s*/, '')), L(info.rulesEn, info.rulesHi), L(info.sEn, info.sHi)],
       ['Level 4 · JEE Advanced', L(info.qEn, info.qHi), L(info.derivEn, info.derivHi), L(info.sEn, info.sHi)],
       ['Level 5 · Mastery', L('[Olympiad] Analyze simultaneous decay, ion-photon cascade, or Zener breakdown regulation in ' + tEn + '.', '[Olympiad] ' + tHi + ' में समानांतर क्षय, आयन-फोटॉन या जेनर नियमन समस्या हल करें।'), L(info.derivEn, info.derivHi), L(info.sEn, info.sHi)],
       ['Board Level', L('State and derive the core relation of ' + tEn + '.', tHi + ' का मुख्य नियम व सूत्र व्युत्पत्ति सहित लिखें।'), L(info.defEn, info.defHi), L(info.derivEn, info.derivHi)]
      ].forEach(function (lv, qi) {
        out += '<article class="practice-question" data-level="' + lv[0] + '"><h4>' + L('Question ', 'प्रश्न ') + (qi + 1) + ' · ' + lv[0] + '</h4><p>' + lv[1] + '</p><details><summary>' + L('Reveal hint', 'संकेत देखें') + '</summary><p>' + lv[2] + '</p></details><details><summary>' + L('Reveal step-by-step solution', 'उत्तर व विधि देखें') + '</summary><p>' + lv[3] + '</p></details></article>';
      });
      out += '<h3>18. ' + L('Topic Summary & Revision Notes', 'Topic का Summary और Revision Notes') + '</h3><div class="good notes-only"><ul><li>' + L(info.defEn, info.defHi) + '</li><li><b>' + L('Key Formula:', 'मुख्य सूत्र:') + '</b> ' + info.fx[0][2] + '</li></ul></div></div>';
      return out;
    }

    return { h: sec.h, dg: info.dgOverride || sec.dg || null, d3: use3D ? info.d3Key : null, cap: sec.cap || { en: tEn, hi: tHi }, cap3: use3D ? (sec.cap || { en: tEn, hi: tHi }) : null, body: { en: buildBody(false), hi: buildBody(true) } };
  }

  ['physics-dual-nature-of-radiation-and-matter', 'physics-atoms', 'physics-nuclei', 'physics-semiconductor-electronics', 'physics-class-12-practicals'].forEach(function (cid) {
    var ch = CH.filter(function (c) { return c.id === cid; })[0];
    if (ch && Array.isArray(ch.sections)) ch.sections = ch.sections.map(upgradeSection);
  });
})();
