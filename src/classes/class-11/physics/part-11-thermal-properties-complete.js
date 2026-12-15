// Part 11 Complete Upgrade: Class 11 Physics — Chapter 10: Thermal Properties of Matter
(function () {
  'use strict';
  var CH = window.VENU_CHAPTERS_DATA || [];
  var DG = window.VENU_DG || {};
  DG['phys10_cond_i2d'] = '<div class="i2d" data-i2d="thermal_cond_2d"></div>';

  function cleanTitle(str) {
    return String(str || '').replace(/^\d+(?:\.\d+)*\.?\s*/, '').replace(/\s*—\s*अवधारणा$/, '').trim();
  }

  var BANK = [
    {
      re: /Heat and temperature|Temperature scales|Conversion between|Thermal equilibrium/i,
      defEn: '<b>Temperature:</b> Measure of average translational kinetic energy of molecules (Zeroth Law defines thermal equilibrium). <b>Scale Conversion:</b> (C − 0)/100 = (F − 32)/180 = (K − 273.15)/100 = (X − LFP)/(UFP − LFP).',
      defHi: '<b>तापमान:</b> अणुओं की औसत गतिज ऊर्जा की माप। <b>पैमाना रूपांतरण:</b> C/100 = (F − 32)/180 = (K − 273.15)/100 = (X − LFP)/(UFP − LFP)।',
      physEn: 'At −40°, Celsius and Fahrenheit read the EXACT same value (−40 °C = −40 °F); temperature intervals scale as ΔC : ΔF = 5 : 9!',
      physHi: '−40° पर सेल्सियस व फ़ारेनहाइट पैमाने बराबर (−40 °C = −40 °F) होते हैं; तापांतर के लिए ΔF = (9/5)ΔC!',
      fx: [['Scale Conversion', 'ताप पैमाना रूपांतरण', 'C/5 = (F − 32)/9 = (K − 273.15)/5 ; ΔK = ΔC = (5/9)ΔF']],
      derivEn: 'Linear interpolation between ice point (LFP) and steam point (UFP) gives (T − LFP)/(UFP − LFP) = constant across all linear thermometers.',
      derivHi: 'हिमांक (LFP) व क्वथनांक (UFP) के बीच रैखिक अनुपात से सभी पैमानों में (T − LFP)/(UFP − LFP) समान रहता है।',
      rulesEn: 'Always convert °C to Kelvin (K = °C + 273.15) in Gas Laws, Radiation (T⁴), and Kinetic Theory, whereas ΔT in °C equals ΔT in K!',
      rulesHi: 'गैस नियमों व विकिरण (T⁴) में हमेशा केल्विन K रखें, जबकि तापांतर ΔT दोनों में समान होता है!',
      trickEn: 'Faulty thermometer reading X at true C: (X − LFP)/(UFP − LFP) = C/100 solves every faulty-scale question in 1 line!',
      trickHi: 'त्रुटिपूर्ण थर्मामीटर के लिए सीधे (X − LFP)/(UFP − LFP) = C/100 लगाएँ!',
      trapEn: 'Using ΔF = 9/5 ΔC + 32 for temperature DIFFERENCE instead of ΔF = (9/5)ΔC!',
      trapHi: 'तापांतर ΔT में भी +32 जोड़ देना—तापांतर के लिए केवल ΔF = (9/5)ΔC होता है!',
      qEn: '[JEE Main/Adv] A constant-volume gas thermometer shows pressure 50 cm Hg at 0 °C and 90 cm Hg at 100 °C. What temperature corresponds to a pressure of 60 cm Hg?',
      qHi: '[JEE Main/Adv] एक नियत-आयतन गैस थर्मामीटर 0 °C पर 50 cm Hg और 100 °C पर 90 cm Hg दाब दिखाता है। 60 cm Hg दाब पर तापमान कितना होगा?',
      sEn: 'C/100 = (60 − 50)/(90 − 50) = 10/40 = 0.25 ⇒ T = 25 °C.',
      sHi: 'C/100 = (60 − 50)/(90 − 50) = 1/4 ⇒ T = 25 °C।'
    },
    {
      re: /Thermal expansion|Linear expansion|Area expansion|Volume expansion|Expansion of liquids|Anomalous expansion|Apparent expansion/i,
      defEn: '<b>Thermal Expansion:</b> L = L₀(1 + αΔT), A = A₀(1 + βΔT), V = V₀(1 + γΔT), where β = 2α, γ = 3α (isotropic solids). <b>Apparent Liquid Expansion:</b> γ_app = γ_real − γ_vessel. <b>Water:</b> Maximum density at 4 °C.',
      defHi: '<b>ऊष्मीय प्रसार:</b> ΔL = L₀αΔT, ΔA = A₀βΔT, ΔV = V₀γΔT जहाँ β = 2α, γ = 3α। <b>आभासी प्रसार:</b> γ_app = γ_real − γ_vessel। जल का घनत्व 4 °C पर अधिकतम होता है।',
      physEn: 'When a metal plate with a hole is heated, the hole EXPANDS just like solid metal of the same size (photographic enlargement)!',
      physHi: 'छेद वाली धातु की प्लेट को गर्म करने पर छेद सिकुड़ता नहीं बल्कि उसी अनुपात में बड़ा होता है!',
      fx: [['Expansion & Pendulum Clock', 'प्रसार व लोलक घड़ी', 'β = 2α, γ = 3α ; γ_app = γ_L − 3α_s ; Pendulum ΔT/T = ½αΔθ ; Bimetallic R = d / [(α₁−α₂)ΔT]']],
      derivEn: 'V = L³ ⇒ dV/V = 3 dL/L ⇒ γ = 3α. For pendulum T = 2π√(L/g): ΔT/T = ½(ΔL/L) = ½ α Δθ.',
      derivHi: 'V = L³ के अवकलन से γ = 3α और T ∝ √L से ΔT/T = ½ α Δθ प्राप्त होता है।',
      rulesEn: 'If temperature rises, pendulum length increases, T increases, so clock runs SLOW (loses ½ α Δθ × 86400 s per day).',
      rulesHi: 'गर्मी में लोलक लंबा होने से आवर्तकाल बढ़ता है और घड़ी सुस्त (धीमी) हो जाती है!',
      trickEn: 'In a liquid-in-vessel problem, liquid level rises on heating iff γ_liquid > 3α_vessel!',
      trickHi: 'बर्तन गर्म करने पर द्रव स्तर तभी ऊपर उठेगा जब γ_liquid > 3α_vessel हो!',
      trapEn: 'Assuming a cavity inside a heated solid shrinks—ALL linear dimensions including cavities expand by αΔT!',
      trapHi: 'गर्म करने पर ठोस के भीतर का छेद छोटा हो जाएगा ऐसा मान लेना—सभी विमाएँ αΔT से बढ़ती हैं!',
      qEn: '[JEE Adv] A brass rod (α₁ = 2×10⁻⁵ /°C) and a steel rod (α₂ = 1×10⁻⁵ /°C) have lengths L₁ and L₂ such that their difference (L₂ − L₁) = 10 cm remains constant at all temperatures. Find L₁ and L₂.',
      qHi: '[JEE Adv] पीतल (α₁ = 2×10⁻⁵ /°C) व स्टील (α₂ = 1×10⁻⁵ /°C) की छड़ों की लंबाइयों का अंतर (L₂ − L₁) = 10 cm सभी तापों पर नियत रहता है। L₁ व L₂ ज्ञात करें।',
      sEn: 'Constant difference ⇒ ΔL₁ = ΔL₂ ⇒ L₁α₁ = L₂α₂ ⇒ L₁/L₂ = 1/2. With L₂ − L₁ = 10 cm ⇒ L₁ = 10 cm, L₂ = 20 cm.',
      sHi: 'L₁α₁ = L₂α₂ ⇒ L₁/L₂ = 1/2। चूँकि L₂ − L₁ = 10 cm ⇒ L₁ = 10 cm, L₂ = 20 cm।'
    },
    {
      re: /Specific heat|Calorimetry|Principle of calorimetry|Change of state|Latent heat|Heating and cooling/i,
      defEn: '<b>Sensible Heat:</b> Q = m c ΔT (c = specific heat). <b>Latent Heat (Phase Change at constant T):</b> Q = m L (L_ice = 80 cal/g, L_steam = 540 cal/g). <b>Principle of Calorimetry:</b> Heat lost = Heat gained (ΣQ = 0).',
      defHi: '<b>विशिष्ट ऊष्मा:</b> Q = m c ΔT। <b>गुप्त ऊष्मा (अवस्था परिवर्तन):</b> Q = m L (बर्फ 80 cal/g, भाप 540 cal/g)। <b>कैलोरीमिति सिद्धांत:</b> दी गई ऊष्मा = ली गई ऊष्मा।',
      physEn: 'Steam at 100 °C causes far worse burns than boiling water at 100 °C because each gram of steam releases an extra 540 cal of latent heat upon condensing!',
      physHi: '100 °C की भाप से उबलते पानी से अधिक जलन होती है क्योंकि भाप संघनित होते समय प्रति ग्राम 540 cal अतिरिक्त गुप्त ऊष्मा छोड़ती है!',
      fx: [['Calorimetry & Water Equivalent', 'कैलोरीमिति सूत्र', 'Q = m c ΔT ; Q = m L ; W_eq = m_cal c_cal / c_water ; T_mix = Σ(m_i c_i T_i)/Σ(m_i c_i)']],
      derivEn: 'Energy conservation in an insulated calorimeter: Σ(m_i c_i (T_f − T_i)) + Σ(±m_j L_j) = 0.',
      derivHi: 'विलगित कैलोरीमीटर में ऊर्जा संरक्षण से ΣQ = 0 रखकर अंतिम ताप या पिघला द्रव्यमान निकालते हैं।',
      rulesEn: 'In ice–water–steam mixing problems, ALWAYS bring everything conceptually to a reference state (e.g. 0 °C water) first to check how much heat is available!',
      rulesHi: 'बर्फ–पानी–भाप के मिश्रण प्रश्नों में पहले सभी को 0 °C जल पर लाकर उपलब्ध ऊष्मा की तुलना करें!',
      trickEn: '1 g ice at 0 °C absorbs 80 cal to melt; 1 g water cools from 100 °C to 0 °C releasing 100 cal; 1 g steam condenses releasing 540 cal!',
      trickHi: '1 g बर्फ पिघलने में 80 cal लेती है, जबकि 1 g भाप संघनित होने में 540 cal देती है—इस तुलना से तुरंत अंतिम अवस्था पता चलती है!',
      trapEn: 'Assuming all ice melts without checking if available heat from hot water is ≥ m_ice L_f!',
      trapHi: 'बिना उपलब्ध ऊष्मा जाँचे मान लेना कि पूरी बर्फ पिघल गई—यदि ऊष्मा कम है तो अंतिम ताप 0 °C होगा और कुछ बर्फ बची रहेगी!',
      qEn: '[JEE Adv] 10 g of steam at 100 °C is passed into a mixture of 100 g of water and 20 g of ice at 0 °C. Find the final temperature and composition of the mixture.',
      qHi: '[JEE Adv] 0 °C पर 100 g पानी व 20 g बर्फ के मिश्रण में 100 °C की 10 g भाप प्रवाहित की जाती है। अंतिम ताप व मिश्रण का संघटन ज्ञात करें।',
      sEn: 'Heat needed to melt 20 g ice = 20 × 80 = 1600 cal. Steam condensing to 100 °C water releases 10 × 540 = 5400 cal (> 1600 cal, so all ice melts!). Now we have (100+20) = 120 g water at 0 °C and 10 g water at 100 °C with Heat balance from 0 °C: 5400 + 10(100) − 1600 = (100 + 20 + 10)(1) T ⇒ 4800 = 130 T ⇒ T = 480/13 ≈ 36.9 °C.',
      sHi: '20 g बर्फ पिघलाने हेतु ऊष्मा = 1600 cal। 10 g भाप संघनित होकर 0 °C तक आने में 10×(540+100) = 6400 cal देती है। शेष 4800 cal से 130 g पानी का ताप T = 4800/130 ≈ 36.9 °C होगा।'
    },
    {
      re: /Modes of heat transfer|Conduction|Convection|Thermal radiation|Thermal conductivity|Temperature gradient|Blackbody|Wien|Stefan|Newton law of cooling|Kirchhoff|Composite slabs/i,
      dgOverride: 'phys10_cond_i2d',
      defEn: '<b>Conduction:</b> dQ/dt = −kA(dT/dx) = ΔT / R_th, where R_th = L/(kA). <b>Wien’s Law:</b> λ_m T = b = 2.898 × 10⁻³ m·K. <b>Stefan–Boltzmann:</b> P = e σ A T⁴; Net cooling P_net = e σ A (T⁴ − T₀⁴). <b>Newton Cooling:</b> −dT/dt = K(T − T₀).',
      defHi: '<b>चालन:</b> dQ/dt = ΔT / R_th जहाँ R_th = L/(kA)। <b>वीन नियम:</b> λ_m T = b। <b>स्टीफन नियम:</b> P = e σ A T⁴। <b>न्यूटन का शीतलन नियम:</b> −dT/dt = K(T − T₀)।',
      physEn: 'Thermal resistance R_th = L/(kA) obeys exact electrical circuit rules: Series slabs add R_th = R₁ + R₂; Parallel slabs add 1/R_th = 1/R₁ + 1/R₂!',
      physHi: 'ऊष्मीय प्रतिरोध R_th = L/(kA) ठीक विद्युत प्रतिरोध की तरह श्रेणी व समानांतर क्रम के नियमों का पालन करता है!',
      fx: [['Conduction & Radiation', 'चालन व विकिरण सूत्र', 'H = ΔT/R_th (R_th=L/kA) ; λ_m T = b ; P = eσAT⁴ ; (T₁−T₂)/t = K[(T₁+T₂)/2 − T₀]']],
      derivEn: 'In steady state, heat current H = dQ/dt is constant through series slabs: (T₁ − T_j)/R₁ = (T_j − T₂)/R₂ ⇒ T_j = (R₂T₁ + R₁T₂)/(R₁ + R₂).',
      derivHi: 'स्थायी अवस्था में श्रेणीक्रम पटल से ऊष्मा धारा समान रहती है: (T₁ − T_j)/R₁ = (T_j − T₂)/R₂ से संधि ताप T_j निकलता है।',
      rulesEn: 'Kirchhoff’s Law: Good absorbers are good emitters (a_λ = e_λ). Newton’s law of cooling holds when excess temperature (T − T₀) is small (≤ 30 °C)!',
      rulesHi: 'किरचॉफ नियम: अच्छे अवशोषक अच्छे उत्सर्जक होते हैं (a = e)। न्यूटन शीतलन नियम कम तापांतर पर लागू होता है।',
      trickEn: 'In Newton’s cooling numericals, ALWAYS use average excess temperature: (T₁ − T₂)/t = K [ (T₁ + T₂)/2 − T₀ ]!',
      trickHi: 'न्यूटन शीतलन के प्रश्नों में हमेशा औसत तापांतर (T₁ − T₂)/t = K [(T₁ + T₂)/2 − T₀] का उपयोग करें!',
      trapEn: 'Using °C instead of Kelvin in Stefan’s Law P = eσAT⁴!',
      trapHi: 'स्टीफन के नियम T⁴ में तापमान को केल्विन (K) में बदले बिना °C रख देना!',
      qEn: '[JEE Adv] A pond has an ice layer of thickness x₀ = 2 cm on its surface when the air above is at −10 °C. Find the time taken for the ice thickness to grow from 2 cm to 4 cm. (k_ice = 2 W/m·K, ρ_ice = 900 kg/m³, L = 3.36 × 10⁵ J/kg)',
      qHi: '[JEE Adv] −10 °C की वायु में तालाब पर 2 cm बर्फ जमी है। बर्फ की मोटाई 2 cm से 4 cm होने में कितना समय लगेगा? (k = 2, ρ = 900, L = 3.36 × 10⁵ SI)',
      sEn: 'Heat conducted out in dt freezes dx: (k A ΔT / x) dt = (ρ A dx) L ⇒ dt = [ρL / (k ΔT)] x dx. Integrate from x₁ to x₂: t = [ρL / (2 k ΔT)](x₂² − x₁²) = [900 × 3.36×10⁵ / (2 × 2 × 10)](0.04² − 0.02²) = 7.56 × 10⁶ × 1.2×10⁻³ = 9072 s ≈ 2.52 hours.',
      sHi: '(kAΔT/x)dt = ρAL dx का समाकलन करने पर t = [ρL/(2kΔT)](x₂² − x₁²) = 9072 s ≈ 2.52 घंटे।'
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
      out += '<h3>1. ' + L('Introduction', 'Topic का परिचय (Introduction)') + '</h3><p>' + L('This topic covers <b>' + tEn + '</b> completely—from thermometry and calorimetry to JEE Advanced conduction & radiation.', 'इस टॉपिक में <b>' + tHi + '</b> की पूरी अवधारणा—तापमिति व कैलोरीमिति से लेकर JEE Advanced चालन व विकिरण प्रश्नों तक—शामिल है।') + '</p>';
      out += '<h3>2. ' + L('Basic Concept — From Scratch', 'Basic Concept – बिल्कुल शुरुआत से') + '</h3>' + orig;
      out += '<div class="def-box"><b>📘 3. ' + L('Definition & Key Terms', 'Definition और महत्वपूर्ण Terms') + ':</b> ' + L(info.defEn, info.defHi) + '</div>';
      out += '<h3>4. ' + L('Physical Meaning — What Really Happens', 'Physical Meaning – असल में क्या हो रहा है') + '</h3><p>' + L(info.physEn, info.physHi) + '</p>';
      out += '<h3>5. ' + L('Types / Classification', 'सभी प्रकार (Types / Classification)') + '</h3><ul><li>' + L('Sensible vs Latent Heat, and Conduction/Convection/Radiation mechanisms in ' + title + '.', title + ' में विशिष्ट बनाम गुप्त ऊष्मा तथा चालन, संवहन व विकिरण के प्रकार।') + '</li></ul>';
      out += '<h3>6. ' + L('All Necessary Formulas', 'सभी जरूरी Formulas') + '</h3><div class="fbox">' + info.fx.map(function (f) { return '<div class="frow"><div class="fl">' + L(f[0], f[1]) + '</div><div class="fx">' + f[2] + '</div></div>'; }).join('') + '</div>';
      out += '<h3>7. ' + L('Formula Derivation — Step by Step', 'Formula की Derivation – Step by Step') + '</h3><ol><li>' + L(info.derivEn, info.derivHi) + '</li></ol>';
      out += '<h3>8. ' + L('Rules & Conditions', 'सभी नियम और Conditions') + '</h3><ul><li>' + L(info.rulesEn, info.rulesHi) + '</li></ul>';
      out += '<h3>9. ' + L('2D Diagrams & Graphs', '2D Diagrams और Graphs') + '</h3><p>' + L('Use the interactive thermal diagram / composite-slab simulator below.', 'नीचे दिए गए तापीय आरेख / संयुक्त पटल सिमुलेटर में स्लाइडर चलाकर तापमान बदलाव देखें।') + '</p><div class="slot-2d"></div>';
      out += '<h3>11. ' + L('Solved Examples — Easy to Hard', 'Solved Examples – आसान से कठिन') + '</h3><article class="ex"><div class="exh"><b>' + L('Hard Solved Example', 'कठिन हल किया गया उदाहरण') + '</b><span class="pill">JEE Advanced / Olympiad</span></div><div class="exq">' + L(info.qEn, info.qHi) + '</div><div class="sol-l">' + L('Solution', 'हल') + '</div><div class="exa">' + L(info.sEn, info.sHi) + '</div></article>';
      out += '<h3>12. ' + L('Question Solving Methods', 'अलग-अलग Question Solving Methods') + '</h3><ol><li>' + L('Use thermal resistance circuits R_th = L/(kA) for steady conduction, and energy balance ΣQ = 0 for calorimetry.', 'स्थायी चालन में ऊष्मीय प्रतिरोध परिपथ R_th = L/(kA) और कैलोरीमिति में ΣQ = 0 लगाएँ।') + '</li></ol>';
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
      l1En = 'Convert 68 °F into Celsius and Kelvin.'; l1Hi = '68 °F को सेल्सियस व केल्विन में बदलें।'; l1sEn = 'C = (5/9)(68 − 32) = 20 °C = 293.15 K.'; l1sHi = 'C = (5/9)(68 − 32) = 20 °C = 293.15 K.';
      l2En = 'Find the final temperature when 100 g water at 80 °C is mixed with 100 g water at 20 °C.'; l2Hi = '80 °C के 100 g पानी को 20 °C के 100 g पानी में मिलाने पर अंतिम ताप ज्ञात करें।'; l2sEn = 'T_mix = (80 + 20)/2 = 50 °C.'; l2sHi = 'T_mix = (80 + 20)/2 = 50 °C.';
      l3En = '[JEE Main] Three identical rods of thermal conductivity k, 2k, and 3k are joined in a Y-junction. Free ends of k, 2k, 3k are kept at 100 °C, 50 °C, and 0 °C respectively. Find the steady-state junction temperature T_J.'; l3Hi = '[JEE Main] k, 2k व 3k चालकता की तीन समान छड़ें Y-संधि में जुड़ी हैं जिनके सिरे क्रमशः 100 °C, 50 °C व 0 °C पर हैं। संधि का ताप T_J ज्ञात करें।'; l3sEn = 'Σ(T_i − T_J)/R_i = 0 ⇒ 1(100 − T_J) + 2(50 − T_J) + 3(0 − T_J) = 0 ⇒ 200 − 6T_J = 0 ⇒ T_J = 100/3 ≈ 33.3 °C.'; l3sHi = 'Σ(T_i − T_J)/R_i = 0 ⇒ 1(100 − T_J) + 2(50 − T_J) + 3(0 − T_J) = 0 ⇒ 200 − 6T_J = 0 ⇒ T_J = 100/3 ≈ 33.3 °C.';
      l5En = '[Olympiad / Irodov] A spherical blackbody of radius R, density ρ, and specific heat c cools in vacuum from T₁ to T₂ (surroundings at 0 K). Derive the exact time taken for this cooling.'; l5Hi = '[Olympiad / Irodov] R त्रिज्या, ρ घनत्व व c विशिष्ट ऊष्मा की गोलाकार कृष्णिका निर्वात (0 K परिवेश) में T₁ से T₂ तक ठंडी होती है। इसमें लगा सटीक समय ज्ञात करें।'; l5sEn = '−mc dT/dt = σ (4πR²) T⁴ ⇒ dt = −[ρ R c / (3σ)] T⁻⁴ dT ⇒ t = [ρ R c / (9σ)] (1/T₂³ − 1/T₁³)!'; l5sHi = '−mc dT/dt = σ (4πR²) T⁴ ⇒ dt = −[ρ R c / (3σ)] T⁻⁴ dT ⇒ t = [ρ R c / (9σ)] (1/T₂³ − 1/T₁³)!';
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

  var ch10 = CH.filter(function (c) { return c.id === 'physics-thermal-properties'; })[0];
  if (ch10 && Array.isArray(ch10.sections)) ch10.sections = ch10.sections.map(upgradeSection);
})();
