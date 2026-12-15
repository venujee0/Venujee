// Chemistry Batch 2 Upgrade: Class 11 Chemistry — Chapter 6: Equilibrium (81 concept sections + Hard Problems preserved)
(function () {
  'use strict';
  var CH = window.VENU_CHAPTERS_DATA || [];
  var DG = window.VENU_DG || {};
  DG['chem6_eq_i2d'] = '<div class="i2d" data-i2d="chem_ph_eq_2d"></div>';
  DG['chem6_buf_i2d'] = '<div class="i2d" data-i2d="eq_buffer_2d"></div>';

  function cleanTitle(str) {
    return String(str || '').replace(/^\d+(?:\.\d+)*\.?\s*/, '').trim();
  }

  var BANK = [
    {
      re: /physical processes|multiple-step|Pure solids|Reciprocal|Law of mass action|Kc, Kp|Reaction quotient|Homogeneous and heterogeneous|Dynamics/i,
      dgOverride: 'chem6_eq_i2d',
      defEn: '<b>Chemical Equilibrium:</b> Dynamic state where r_f = r_b and macroscopic properties remain constant. <b>K_p vs K_c:</b> K_p = K_c(RT)^Δn_g. <b>Reaction Quotient (Q):</b> Q < K ⇒ forward; Q > K ⇒ backward; Q = K ⇒ equilibrium.',
      defHi: '<b>रासायनिक साम्य:</b> गतिक अवस्था जहाँ r_f = r_b। <b>K_p व K_c:</b> K_p = K_c(RT)^Δn_g। <b>अभिक्रिया भागफल (Q):</b> Q < K ⇒ अग्र दिशा; Q > K ⇒ पश्च दिशा।',
      physEn: 'Equilibrium constant K depends ONLY on temperature (and stoichiometry of the written equation), never on initial concentrations, pressure, or catalyst. Pure solids and pure liquids have unit activity (a = 1) and are omitted from K.',
      physHi: 'साम्य स्थिरांक K केवल ताप और समीकरण की स्टॉइकियोमेट्री पर निर्भर करता है, उत्प्रेरक या प्रारंभिक सांद्रता पर नहीं। शुद्ध ठोस व द्रव की सक्रियता 1 ली जाती है।',
      fx: [['Equilibrium Constants & Q', 'साम्य स्थिरांक व Q', 'K_p = K_c (RT)^(Δn_g) ; K_rev = 1/K ; K_(n×eq) = K^n ; K_net = K₁·K₂']],
      derivEn: 'Substituting pᵢ = [i]RT into K_p = Π(p_prod^ν) / Π(p_react^ν) factors out (RT)^(Σν_prod − Σν_react) = (RT)^Δn_g, yielding K_p = K_c(RT)^Δn_g.',
      derivHi: 'प्रत्येक गैस के आंशिक दाब pᵢ = cᵢRT को K_p में रखने पर (RT)^Δn_g गुणक बाहर आता है, जिससे K_p = K_c(RT)^Δn_g सिद्ध होता है।',
      rulesEn: 'In heterogeneous equilibrium like CaCO₃(s) ⇌ CaO(s) + CO₂(g), K_p = p_CO₂ ONLY—adding more CaCO₃(s) does NOT shift equilibrium!',
      rulesHi: 'विषमांगी साम्य CaCO₃(s) ⇌ CaO(s) + CO₂(g) में K_p = p_CO₂ होता है—ठोस CaCO₃ और मिलाने से साम्य नहीं खिसकता!',
      trickEn: 'When adding two reactions, MULTIPLY their K values (K_net = K₁·K₂); when subtracting, DIVIDE (K₁/K₂); when multiplying an equation by n, raise K to power n (Kⁿ)!',
      trickHi: 'दो समीकरण जोड़ने पर K गुणा होते हैं (K₁·K₂), घटाने पर भाग (K₁/K₂), तथा समीकरण को n से गुणा करने पर K^n हो जाता है!',
      trapEn: 'Using R = 8.314 J/(mol·K) in K_p = K_c(RT)^Δn_g when pressures are in atm and concentrations in mol/L—ALWAYS use R = 0.0821 L·atm/(mol·K) (or 0.08314 L·bar)!',
      trapHi: 'K_p = K_c(RT)^Δn_g में atm और mol/L के साथ R = 8.314 रख देना—यहाँ R = 0.0821 L·atm/(mol·K) उपयोग करें!',
      qEn: '[JEE Adv] For NH₄HS(s) ⇌ NH₃(g) + H₂S(g) at 298 K, total equilibrium pressure is 1.0 atm. If NH₃(g) is then added until its partial pressure becomes 1.5 atm at equilibrium, find the new partial pressure of H₂S(g) and total pressure.',
      qHi: '[JEE Adv] 298 K पर NH₄HS(s) ⇌ NH₃(g) + H₂S(g) का कुल साम्य दाब 1.0 atm है। यदि साम्य पर p(NH₃) = 1.5 atm कर दिया जाए, तो नया p(H₂S) व कुल दाब ज्ञात करें।',
      sEn: 'Initially p(NH₃) = p(H₂S) = 0.5 atm ⇒ K_p = (0.5)(0.5) = 0.25 atm². At new equilibrium, p(NH₃)·p(H₂S) = 0.25 ⇒ 1.5 × p(H₂S) = 0.25 ⇒ p(H₂S) = 1/6 ≈ 0.167 atm. Total pressure = 1.5 + 0.167 = 1.667 atm.',
      sHi: 'प्रारंभ में p(NH₃) = p(H₂S) = 0.5 atm ⇒ K_p = 0.25 atm²। नए साम्य पर p(H₂S) = 0.25 / 1.5 = 0.167 atm, अतः कुल दाब = 1.667 atm।'
    },
    {
      re: /Le Chatelier|Pressure, volume|inert-gas|Catalyst|Degree of dissociation/i,
      dgOverride: 'chem6_eq_i2d',
      defEn: '<b>Le Chatelier’s Principle:</b> A system at equilibrium shifts to counteract any imposed change in concentration, pressure, volume, or temperature. <b>Vapour Density & α:</b> D_initial / d_eq = 1 + (n − 1)α.',
      defHi: '<b>ले शातेलिए नियम:</b> साम्य पर कोई बाह्य परिवर्तन (दाब, ताप, सांद्रता) करने पर साम्य उस दिशा में खिसकता है जो परिवर्तन का विरोध करे। <b>वाष्प घनत्व व α:</b> D/d = 1 + (n − 1)α।',
      physEn: 'Adding an inert gas at CONSTANT VOLUME changes no partial pressures (NO shift); adding an inert gas at CONSTANT PRESSURE increases volume, shifting toward MORE gaseous moles (Δn_g > 0 direction)!',
      physHi: 'नियत आयतन पर अक्रिय गैस मिलाने से आंशिक दाब नहीं बदलते (कोई विस्थापन नहीं); नियत दाब पर अक्रिय गैस मिलाने से आयतन बढ़ता है और साम्य अधिक गैस मोलों की ओर जाता है!',
      fx: [['Degree of Dissociation & VD', 'वियोजन की मात्रा व वाष्प घनत्व', 'α = (D − d) / ((n − 1) d) ; M_avg = M_initial / (1 + (n − 1)α) ; d(ln K)/dT = ΔH°/(RT²)']],
      derivEn: 'If 1 mol of A gives n moles of gaseous products at dissociation α, total moles become 1 + (n − 1)α. Since molar mass M ∝ 1/moles at fixed mass, D/d = M_initial/M_eq = 1 + (n − 1)α.',
      derivHi: '1 मोल से कुल मोल 1 + (n − 1)α हो जाते हैं, अतः औसत अणुभार व वाष्प घनत्व का अनुपात D/d = 1 + (n − 1)α होता है।',
      rulesEn: 'Raising temperature shifts endothermic reactions (ΔH > 0) FORWARD (K increases) and exothermic reactions (ΔH < 0) BACKWARD (K decreases).',
      rulesHi: 'ताप बढ़ाने पर ऊष्माशोषी अभिक्रिया (ΔH > 0) अग्र दिशा में और ऊष्माक्षेपी (ΔH < 0) पश्च दिशा में जाती है।',
      trickEn: 'For PCl₅(g) ⇌ PCl₃(g) + Cl₂(g), K_p = α²P / (1 − α²), so α ≈ √(K_p/P) for small α; for N₂O₄ ⇌ 2NO₂, K_p = 4α²P / (1 − α²)!',
      trickHi: 'A ⇌ 2B (जैसे N₂O₄ ⇌ 2NO₂) के लिए K_p = 4α²P / (1 − α²) तथा A ⇌ B + C (PCl₅) के लिए K_p = α²P / (1 − α²)!',
      trapEn: 'Saying catalyst increases equilibrium yield—a catalyst speeds up BOTH forward and backward rates equally by lowering E_a, reaching equilibrium faster with ZERO change in K!',
      trapHi: 'उत्प्रेरक द्वारा साम्य पर उत्पाद मात्रा बढ़ाने की भूल—उत्प्रेरक केवल साम्य जल्दी लाता है, K का मान नहीं बदलता!',
      qEn: '[JEE Adv] At 250°C and 1 atm, PCl₅ is 40% dissociated into PCl₃ and Cl₂. Find K_p, the equilibrium vapour density (M_PCl₅ = 208.5), and the pressure at which α becomes 50%.',
      qHi: '[JEE Adv] 250°C व 1 atm पर PCl₅ 40% वियोजित होता है। K_p, साम्य वाष्प घनत्व, तथा वह दाब ज्ञात करें जिस पर वियोजन 50% हो जाए।',
      sEn: 'K_p = α²P / (1 − α²) = (0.4² × 1) / (1 − 0.16) = 0.16 / 0.84 = 4/21 ≈ 0.1905 atm. D = 208.5/2 = 104.25; d = D / (1 + α) = 104.25 / 1.4 = 74.46. For α = 0.5: 4/21 = (0.25 P) / 0.75 = P/3 ⇒ P = 12/21 = 0.571 atm.',
      sHi: 'K_p = 0.16 / 0.84 = 4/21 ≈ 0.1905 atm। साम्य वाष्प घनत्व d = 104.25 / 1.4 = 74.46। α = 0.5 पर P/3 = 4/21 ⇒ P = 0.571 atm।'
    },
    {
      re: /Acid–base|Ostwald|Strong and weak|pH, pOH|Ka, Kb|Polyprotic|Amphiprotic|Salt hydrolysis|Buffer|Charge & Mass Balance/i,
      dgOverride: 'chem6_buf_i2d',
      defEn: '<b>Ostwald Dilution Law:</b> K_a = cα²/(1 − α) ≈ cα². <b>Ionic Product of Water:</b> K_w = [H⁺][OH⁻] = 10⁻¹⁴ at 298 K (increases with T!). <b>Henderson–Hasselbalch:</b> pH = pK_a + log([A⁻]/[HA]).',
      defHi: '<b>ऑस्टवाल्ड तनुता नियम:</b> K_a = cα²/(1 − α)। <b>जल का आयनिक गुणनफल:</b> 298 K पर K_w = 10⁻¹⁴ (ताप बढ़ने पर बढ़ता है)। <b>हेंडरसन समीकरण:</b> pH = pK_a + log([लवण]/[अम्ल])।',
      physEn: 'Buffer solutions resist pH change on small acid/base addition or dilution because the conjugate pair neutralises added H⁺ or OH⁻. Exact pH of ultra-dilute strong acids (e.g., 10⁻⁸ M HCl) requires water’s H⁺ contribution via charge balance: [H⁺] = c + K_w/[H⁺].',
      physHi: 'बफर विलयन संयुग्मी युग्म के कारण अम्ल/क्षार मिलाने पर pH परिवर्तन का विरोध करते हैं। 10⁻⁸ M HCl जैसे अति-तनु अम्लों में जल का H⁺ भी आवेश संतुलन से जोड़ना आवश्यक है।',
      fx: [['pH, Hydrolysis & Buffer', 'pH, जल-अपघटन व बफर', 'pH = pK_a + log([A⁻]/[HA]) ; pH_amphiprotic = (pK_a1 + pK_a2)/2 ; K_h = K_w / K_a (or K_w/(K_a·K_b))']],
      derivEn: 'For salt of weak acid + weak base (e.g., CH₃COONH₄): K_h = K_w / (K_a · K_b), h = √K_h (independent of concentration!), and pH = 7 + ½(pK_a − pK_b).',
      derivHi: 'दुर्बल अम्ल + दुर्बल क्षार के लवण में जल-अपघटन की मात्रा h = √(K_w/(K_a·K_b)) सांद्रता से स्वतंत्र होती है और pH = 7 + ½(pK_a − pK_b)।',
      rulesEn: 'Water autoionisation is ENDOTHERMIC (ΔH > 0): at 60°C or 90°C, K_w > 10⁻¹⁴ so neutral pH (= pK_w/2) is LESS than 7 (e.g., ~6.5 at 60°C)—still strictly NEUTRAL because [H⁺] = [OH⁻]!',
      rulesHi: 'जल का स्वतःआयनन ऊष्माशोषी है: उच्च ताप पर K_w > 10⁻¹⁴ होने से उदासीन जल का pH 7 से कम (~6.5) होता है, पर वह अम्लीय नहीं बल्कि उदासीन ही रहता है!',
      trickEn: 'For 10⁻⁸ M HCl at 25°C, solve [H⁺]² − 10⁻⁸[H⁺] − 10⁻¹⁴ = 0 ⇒ [H⁺] ≈ 1.05 × 10⁻⁷ M ⇒ pH ≈ 6.98 (NEVER 8.0)!',
      trickHi: '10⁻⁸ M HCl का pH कभी 8 नहीं होता; जल के 10⁻⁷ M H⁺ जोड़ने पर [H⁺] ≈ 1.05×10⁻⁷ ⇒ pH ≈ 6.98 आता है!',
      trapEn: 'Using α = √(K_a/c) when α > 0.05 (5%)—for moderately dilute weak acids (e.g., 10⁻⁴ M CH₃COOH), always solve the exact quadratic cα² + K_a α − K_a = 0!',
      trapHi: 'α > 5% होने पर भी α = √(K_a/c) सन्निकटन लगा देना—तनु विलयनों में द्विघात समीकरण cα² + K_a α − K_a = 0 हल करें!',
      qEn: '[JEE Adv] Calculate the pH of a solution obtained by mixing 100 mL of 0.2 M CH₃COOH (pK_a = 4.76) with 100 mL of 0.1 M NaOH, and also find the pH of 0.1 M NaHCO₃ (H₂CO₃: pK_a1 = 6.35, pK_a2 = 10.33).',
      qHi: '[JEE Adv] 100 mL 0.2 M CH₃COOH (pK_a = 4.76) और 100 mL 0.1 M NaOH मिलाने पर pH ज्ञात करें, तथा 0.1 M NaHCO₃ (pK_a1 = 6.35, pK_a2 = 10.33) का pH निकालें।',
      sEn: 'Part 1: 20 mmol CH₃COOH + 10 mmol NaOH → 10 mmol CH₃COOH + 10 mmol CH₃COONa (equimolar acidic buffer!). Thus pH = pK_a + log(10/10) = 4.76. Part 2: HCO₃⁻ is amphiprotic ⇒ pH ≈ (pK_a1 + pK_a2)/2 = (6.35 + 10.33)/2 = 8.34.',
      sHi: 'भाग 1: 10 mmol CH₃COOH व 10 mmol लवण से सममोलर बफर बनता है ⇒ pH = pK_a = 4.76। भाग 2: उभयधर्मी HCO₃⁻ के लिए pH = (6.35 + 10.33)/2 = 8.34।'
    },
    {
      re: /Solubility product|Selective precipitation|pH effect on salt solubility/i,
      dgOverride: 'chem6_eq_i2d',
      defEn: '<b>Solubility Product (K_sp):</b> For A_x B_y(s) ⇌ xA^(y+) + yB^(x−), K_sp = [A^(y+)]^x [B^(x−)]^y = x^x y^y s^(x+y). <b>Precipitation Condition:</b> Ionic Product Q_sp > K_sp.',
      defHi: '<b>विलेयता गुणनफल (K_sp):</b> A_x B_y(s) के लिए K_sp = x^x y^y s^(x+y)। <b>अवक्षेपण शर्त:</b> आयनिक गुणनफल Q_sp > K_sp।',
      physEn: 'Common ion effect reduces solubility s without changing K_sp. Conversely, salts of weak acids (CaF₂, AgCN, BaCO₃, ZnS) show INCREASED solubility in acidic medium (low pH) because H⁺ consumes the anion!',
      physHi: 'सम-आयन प्रभाव K_sp बदले बिना विलेयता s घटाता है। दुर्बल अम्लों के लवण (जैसे CaF₂, BaCO₃) अम्लीय माध्यम में अधिक घुलते हैं क्योंकि H⁺ ऋणायन को हटाता है।',
      fx: [['K_sp & Common Ion', 'विलेयता गुणनफल व सम-आयन', 'K_sp = x^x y^y s^(x+y) ; AB: K_sp = s² ; AB₂: K_sp = 4s³ ; AB₃: K_sp = 27s⁴']],
      derivEn: 'In 0.1 M NaCl, AgCl solubility s′ satisfies s′(0.1 + s′) = K_sp ⇒ s′ ≈ K_sp / 0.1 (ignoring s′ ≪ 0.1), drastically smaller than pure-water solubility √K_sp.',
      derivHi: '0.1 M NaCl में AgCl की विलेयता s′(0.1 + s′) = K_sp ⇒ s′ ≈ K_sp / 0.1 हो जाती है जो शुद्ध जल से बहुत कम है।',
      rulesEn: 'To compare solubilities of two salts (e.g., AgCl vs Ag₂CrO₄), NEVER compare K_sp directly unless they have the SAME stoichiometry—always compute s explicitly!',
      rulesHi: 'भिन्न स्टॉइकियोमेट्री वाले लवणों (जैसे AgCl बनाम Ag₂CrO₄) की विलेयता तुलना करने के लिए सीधे K_sp की नहीं, बल्कि s की गणना करें!',
      trickEn: 'In Group II vs Group IV sulphide separation (H₂S): [S²⁻] ∝ 1/[H⁺]²! Acidic HCl (Group II) keeps [S²⁻] tiny so only low-K_sp CuS/PbS precipitate, while NH₄OH (Group IV) raises [S²⁻] to precipitate ZnS/MnS!',
      trickHi: 'सल्फाइड पृथक्करण में [S²⁻] ∝ 1/[H⁺]²! अम्लीय माध्यम (Group II) में केवल निम्न K_sp (CuS, PbS) अवक्षेपित होते हैं!',
      trapEn: 'Forgetting to halve concentrations when mixing equal volumes of two solutions before computing Q_sp = [M⁺][X⁻]!',
      trapHi: 'दो समान आयतन वाले विलयनों को मिलाने पर सांद्रता आधी करना भूल जाना—Q_sp निकालने से पहले हमेशा मिश्रित आयतन से भाग दें!',
      qEn: '[JEE Adv] A solution contains 0.01 M Cl⁻ and 0.01 M CrO₄²⁻. Solid AgNO₃ is added slowly without volume change. Given K_sp(AgCl) = 1.8×10⁻¹⁰ and K_sp(Ag₂CrO₄) = 1.2×10⁻¹², which precipitates first and what is [Cl⁻] when Ag₂CrO₄ just starts precipitating?',
      qHi: '[JEE Adv] 0.01 M Cl⁻ व 0.01 M CrO₄²⁻ विलयन में AgNO₃ मिलाया जाता है। K_sp(AgCl) = 1.8×10⁻¹⁰ व K_sp(Ag₂CrO₄) = 1.2×10⁻¹² है; पहले कौन अवक्षेपित होगा तथा Ag₂CrO₄ शुरू होते समय [Cl⁻] क्या होगी?',
      sEn: '[Ag⁺] for AgCl = 1.8×10⁻¹⁰ / 0.01 = 1.8×10⁻⁸ M; [Ag⁺] for Ag₂CrO₄ = √(1.2×10⁻¹² / 0.01) = 1.1×10⁻⁵ M. AgCl needs much lower [Ag⁺], so AgCl precipitates FIRST. When Ag₂CrO₄ starts at [Ag⁺] = 1.1×10⁻⁵ M, [Cl⁻] = 1.8×10⁻¹⁰ / (1.1×10⁻⁵) ≈ 1.64×10⁻⁵ M.',
      sHi: 'AgCl के लिए [Ag⁺] = 1.8×10⁻⁸ M व Ag₂CrO₄ के लिए 1.1×10⁻⁵ M चाहिए ⇒ AgCl पहले अवक्षेपित होगा। Ag₂CrO₄ शुरू होने पर [Cl⁻] = 1.8×10⁻¹⁰ / 1.1×10⁻⁵ ≈ 1.64×10⁻⁵ M।'
    }
  ];

  function matchBank(enTitle) {
    for (var i = 0; i < BANK.length; i++) if (BANK[i].re.test(enTitle)) return BANK[i];
    return BANK[2];
  }

  function upgradeSection(sec) {
    if (!sec || !sec.h) return sec;
    var enH = sec.h.en || '', hiH = sec.h.hi || enH;
    if (/30 Hard Practice Problems|Chapter practice exercise/i.test(enH)) return sec;
    var info = matchBank(enH), tEn = cleanTitle(enH), tHi = cleanTitle(hiH);
    var origEn = (sec.body && sec.body.en) || '', origHi = (sec.body && sec.body.hi) || origEn;

    function buildBody(isHi) {
      var L = function (e, h) { return isHi ? h : e; }, title = isHi ? tHi : tEn, orig = isHi ? origHi : origEn;
      var out = '<div class="part-topic" data-part-complete="1">';
      out += '<h3>1. ' + L('Introduction', 'Topic का परिचय (Introduction)') + '</h3><p>' + L('This topic covers <b>' + tEn + '</b> completely—from dynamic mass action and Le Chatelier shifts to exact pH, buffers, and selective precipitation.', 'इस टॉपिक में <b>' + tHi + '</b> की पूरी अवधारणा—गतिक साम्य व ले शातेलिए नियम से लेकर pH, बफर व चयनात्मक अवक्षेपण तक—शामिल है।') + '</p>';
      out += '<h3>2. ' + L('Basic Concept — From Scratch', 'Basic Concept – बिल्कुल शुरुआत से') + '</h3>' + orig;
      out += '<div class="def-box"><b>📘 3. ' + L('Definition & Key Terms', 'Definition और महत्वपूर्ण Terms') + ':</b> ' + L(info.defEn, info.defHi) + '</div>';
      out += '<h3>4. ' + L('Physical Meaning — What Really Happens', 'Physical Meaning – असल में क्या हो रहा है') + '</h3><p>' + L(info.physEn, info.physHi) + '</p>';
      out += '<h3>5. ' + L('Types / Classification', 'सभी प्रकार (Types / Classification)') + '</h3><ul><li>' + L('Homogeneous vs heterogeneous equilibria, strong/weak electrolytes, and buffer/hydrolysis regimes in ' + title + '.', title + ' में समांगी/विषमांगी साम्य, प्रबल/दुर्बल विद्युत-अपघट्य व बफर/जल-अपघटन।') + '</li></ul>';
      out += '<h3>6. ' + L('All Necessary Formulas', 'सभी जरूरी Formulas') + '</h3><div class="fbox">' + info.fx.map(function (f) { return '<div class="frow"><div class="fl">' + L(f[0], f[1]) + '</div><div class="fx">' + f[2] + '</div></div>'; }).join('') + '</div>';
      out += '<h3>7. ' + L('Formula Derivation — Step by Step', 'Formula की Derivation – Step by Step') + '</h3><ol><li>' + L(info.derivEn, info.derivHi) + '</li></ol>';
      out += '<h3>8. ' + L('Rules & Conditions', 'सभी नियम और Conditions') + '</h3><ul><li>' + L(info.rulesEn, info.rulesHi) + '</li></ul>';
      out += '<h3>9. ' + L('2D Diagrams & Graphs', '2D Diagrams और Graphs') + '</h3><p>' + L('Use the interactive Equilibrium & Buffer pH simulator below to test Q vs K and buffer capacity.', 'नीचे दिए गए इंटरैक्टिव साम्य व बफर pH सिमुलेटर में Q बनाम K और बफर क्षमता जाँचें।') + '</p><div class="slot-2d"></div>';
      out += '<h3>11. ' + L('Solved Examples — Easy to Hard', 'Solved Examples – आसान से कठिन') + '</h3><article class="ex"><div class="exh"><b>' + L('Hard Solved Example', 'कठिन हल किया गया उदाहरण') + '</b><span class="pill">JEE Advanced / Olympiad</span></div><div class="exq">' + L(info.qEn, info.qHi) + '</div><div class="sol-l">' + L('Solution', 'हल') + '</div><div class="exa">' + L(info.sEn, info.sHi) + '</div></article>';
      out += '<h3>12. ' + L('Question Solving Methods', 'अलग-अलग Question Solving Methods') + '</h3><ol><li>' + L('Write the ICE table (Initial, Change, Equilibrium), check limiting/excess reagent first if acid+base react, then apply K_p, Henderson, or K_sp.', 'ICE तालिका बनाएँ, अम्ल-क्षार अभिक्रिया हो तो पहले सीमांत अभिकारक हल करें, फिर K_p, हेंडरसन या K_sp लगाएँ।') + '</li></ol>';
      out += '<h3>13. ' + L('Special Cases & Short Tricks', 'Special Cases और Short Tricks') + '</h3><ul><li>' + L(info.trickEn, info.trickHi) + '</li></ul>';
      out += '<h3>14. ' + L('Common Mistakes & Conceptual Traps', 'Common Mistakes और Conceptual Traps') + '</h3><ul><li>' + L(info.trapEn, info.trapHi) + '</li></ul>';
      out += '<h3>15–17. ' + L('Practice Questions (Board + Level 1 Basic to Level 5 Mastery)', 'अभ्यास प्रश्न (Board + Level 1 से Level 5 Mastery तक)') + '</h3>';

      var fx0 = info.fx[0][2];
      var qs = [
        ['Level 1 · Basic', L('For N₂(g) + 3H₂(g) ⇌ 2NH₃(g), write the relation between K_p and K_c.', 'N₂(g) + 3H₂(g) ⇌ 2NH₃(g) के लिए K_p व K_c में संबंध लिखें।'), L('Find Δn_g = n_products(g) − n_reactants(g).', 'Δn_g = 2 − 4 = −2 निकालें।'), L('Δn_g = −2 ⇒ K_p = K_c (RT)⁻².', 'K_p = K_c (RT)⁻²।')],
        ['Level 2 · Intermediate', L('Calculate the pH of 0.01 M CH₃COOH (K_a = 1.8 × 10⁻⁵).', '0.01 M CH₃COOH (K_a = 1.8 × 10⁻⁵) का pH ज्ञात करें।'), L('Use [H⁺] = √(K_a · c).', '[H⁺] = √(K_a · c) लगाएँ।'), L('[H⁺] = √(1.8×10⁻⁷) = 4.24×10⁻⁴ M ⇒ pH = 4 − log(4.24) ≈ 3.37.', 'pH ≈ 3.37।')],
        ['Level 3 · JEE Main', L('[JEE Main] Calculate the molar solubility of PbI₂ (K_sp = 3.2 × 10⁻⁸) in 0.1 M KI solution.', '[JEE Main] 0.1 M KI विलयन में PbI₂ (K_sp = 3.2 × 10⁻⁸) की मोलर विलेयता ज्ञात करें।'), L('Set [Pb²⁺] = s and [I⁻] ≈ 0.1 M.', '[Pb²⁺] = s व [I⁻] ≈ 0.1 M रखें।'), L('s(0.1)² = 3.2 × 10⁻⁸ ⇒ s = 3.2 × 10⁻⁶ M.', 's = 3.2 × 10⁻⁶ M।')],
        ['Level 4 · JEE Advanced', L(info.qEn, info.qHi), L(info.trickEn, info.trickHi), L(info.sEn, info.sHi)],
        ['Level 5 · Mastery', L('[Olympiad] Find the exact pH of 10⁻⁷ M HCl at 25°C (K_w = 1.0 × 10⁻¹⁴).', '[Olympiad] 25°C पर 10⁻⁷ M HCl विलयन का सटीक pH ज्ञात करें (K_w = 1.0 × 10⁻¹⁴)।'), L('Use charge balance [H⁺] = [Cl⁻] + [OH⁻] = 10⁻⁷ + 10⁻¹⁴/[H⁺].', 'आवेश संतुलन [H⁺] = 10⁻⁷ + 10⁻¹⁴/[H⁺] हल करें।'), L('[H⁺]² − 10⁻⁷[H⁺] − 10⁻¹⁴ = 0 ⇒ [H⁺] = 10⁻⁷(1 + √5)/2 = 1.618×10⁻⁷ M ⇒ pH = 6.79.', '[H⁺] = 1.618×10⁻⁷ M ⇒ pH = 6.79।')],
        ['Board Level', L('Explain ' + tEn + ' with derivation and key formula: ' + fx0, tHi + ' को व्युत्पत्ति व मुख्य सूत्र (' + fx0 + ') सहित स्पष्ट करें।'), L(info.defEn, info.defHi), L(info.derivEn, info.derivHi)]
      ];
      qs.forEach(function (lv, qi) {
        out += '<article class="practice-question" data-level="' + lv[0] + '"><h4>' + L('Question ', 'प्रश्न ') + (qi + 1) + ' · ' + lv[0] + '</h4><p>' + lv[1] + '</p>' +
          '<details><summary>' + L('Reveal hint', 'संकेत देखें') + '</summary><p>' + lv[2] + '</p></details>' +
          '<details><summary>' + L('Reveal step-by-step solution', 'उत्तर व विधि देखें') + '</summary><p>' + lv[3] + '</p></details></article>';
      });
      out += '<h3>18. ' + L('Topic Summary & Revision Notes', 'Topic का Summary और Revision Notes') + '</h3><div class="good notes-only"><ul><li>' + L(info.defEn, info.defHi) + '</li><li><b>' + L('Key Formula:', 'मुख्य सूत्र:') + '</b> ' + fx0 + '</li></ul></div></div>';
      return out;
    }

    return { h: sec.h, dg: info.dgOverride || sec.dg || null, d3: null, cap: sec.cap || { en: tEn, hi: tHi }, cap3: null, body: { en: buildBody(false), hi: buildBody(true) } };
  }

  var ch = CH.filter(function (c) { return c.id === 'chemistry-equilibrium'; })[0];
  if (ch && Array.isArray(ch.sections)) ch.sections = ch.sections.map(upgradeSection);
})();
