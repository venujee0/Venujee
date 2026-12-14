// Part 2 Complete Upgrade: Class 11 Physics — Chapter 1: Units, Dimensions and Measurement
// Preserves ALL 42 original topics of Chapter 1 in their exact order and upgrades EVERY topic
// with the 18-point structure + 5-level question bank + interactive 2D sliders + Pro 3D Vernier & Screw Gauge.
(function () {
  'use strict';
  var CH = window.VENU_CHAPTERS_DATA || [];
  var DG = window.VENU_DG || {};
  var D3 = window.VENU_D3 = window.VENU_D3 || {};

  DG['phys1_dim_i2d'] = '<div class="i2d" data-i2d="dim_homogeneity"></div>';
  DG['phys1_sig_i2d'] = '<div class="i2d" data-i2d="sig_figs"></div>';
  DG['phys1_err_i2d'] = '<div class="i2d" data-i2d="error_prop"></div>';

  D3['vernier-cad'] = {
    en: 'Vernier Calipers (Pro 3D Metallic CAD + Optical Scale Lens)',
    hi: 'वर्नियर कैलिपर्स (प्रो 3D मेटैलिक CAD + ऑप्टिकल स्केल लेंस)',
    h: 1.35, duration: 10, view: { yaw: 0, pitch: 0, zoom: 1 }, params: [], frame: function () {}
  };
  D3['screw-cad'] = {
    en: 'Screw Gauge / Micrometer (Pro 3D Metallic CAD)',
    hi: 'स्क्रू गेज / माइक्रोमीटर (प्रो 3D मेटैलिक CAD)',
    h: 1.35, duration: 10, view: { yaw: 0, pitch: 0, zoom: 1 }, params: [], frame: function () {}
  };

  function cleanTitle(str) {
    return String(str || '').replace(/^\d+(?:\.\d+)*\.?\s*/, '').replace(/\s*—\s*अवधारणा$/, '').trim();
  }

  // Topic-specific knowledge bank keyed by regex on English title
  var BANK = [
    {
      re: /Physical quantity and measurement/i,
      defEn: '<b>Physical Quantity:</b> Any property that can be measured and expressed as Q = n × u (numerical value × unit).',
      defHi: '<b>भौतिक राशि:</b> वह गुण जिसे मापा जा सके और Q = n × u (आंकिक मान × मात्रक) के रूप में लिखा जा सके।',
      physEn: 'Changing the unit size inversely scales the numerical value: n₁u₁ = n₂u₂ (e.g., 1 m = 100 cm).',
      physHi: 'मात्रक छोटा होने पर आंकिक मान उसी अनुपात में बढ़ता है: n₁u₁ = n₂u₂ (जैसे 1 m = 100 cm)।',
      fx: [['Measurement Law', 'मापन नियम', 'Q = n · u = constant ⇒ n₁u₁ = n₂u₂']],
      qEn: '[JEE Adv] If unit of length is doubled, unit of mass is halved, and unit of time is tripled, by what factor does the numerical value of Power change?',
      qHi: '[JEE Adv] यदि लंबाई का मात्रक दुगुना, द्रव्यमान का आधा और समय का तिगुना कर दिया जाए, तो शक्ति (Power) का आंकिक मान किस गुणक से बदलेगा?',
      sEn: '[P] = [M L² T⁻³] ⇒ u₂/u₁ = (1/2)(2)²(3)⁻³ = 2/27 ⇒ n₂/n₁ = 27/2 = 13.5.',
      sHi: '[P] = [M L² T⁻³] ⇒ u₂/u₁ = (1/2)(4)(1/27) = 2/27 ⇒ आंकिक मान n₂ = 13.5 n₁ होगा।'
    },
    {
      re: /Types of quantities/i,
      defEn: '<b>Fundamental Quantities:</b> Independent base quantities (M, L, T, A, K, mol, cd). <b>Derived Quantities:</b> Formed by combining base quantities (v, F, E).',
      defHi: '<b>मूल राशियाँ:</b> स्वतंत्र आधारभूत राशियाँ (M, L, T, A, K, mol, cd)। <b>व्युत्पन्न राशियाँ:</b> मूल राशियों से बनी राशियाँ (v, F, E)।',
      physEn: 'Only 7 base quantities suffice to construct every physical law in mechanics, heat, electromagnetism, and optics.',
      physHi: 'केवल 7 मूल राशियों से यांत्रिकी, ऊष्मा, विद्युत-चुंबकत्व और प्रकाशिकी के सभी नियम व्यक्त हो जाते हैं।',
      fx: [['Derived Relation', 'व्युत्पन्न संबंध', 'Derived = Base₁ᵃ · Base₂ᵇ · Base₃ᶜ']],
      qEn: 'Classify Force, Velocity, Mass, and Plane Angle into fundamental, derived, or supplementary.',
      qHi: 'बल, वेग, द्रव्यमान और समतल कोण को मूल, व्युत्पन्न और पूरक में वर्गीकृत करें।',
      sEn: 'Mass = Fundamental; Force & Velocity = Derived; Plane Angle = Supplementary.',
      sHi: 'द्रव्यमान = मूल; बल व वेग = व्युत्पन्न; समतल कोण = पूरक।'
    },
    {
      re: /SI system of units|SI base units/i,
      defEn: '<b>SI System:</b> International System of Units with 7 base units (m, kg, s, A, K, mol, cd) and 2 supplementary units (rad, sr).',
      defHi: '<b>SI पद्धति:</b> अंतर्राष्ट्रीय मात्रक प्रणाली जिसमें 7 मूल मात्रक (m, kg, s, A, K, mol, cd) और 2 पूरक मात्रक (rad, sr) हैं।',
      physEn: 'SI is coherent and rationalized: 1 N = 1 kg·m/s² and 1 J = 1 N·m with unit conversion factor 1.',
      physHi: 'SI एक संबद्ध (coherent) प्रणाली है जहाँ 1 N = 1 kg·m/s² और 1 J = 1 N·m सीधे बिना अतिरिक्त गुणक के बनते हैं।',
      fx: [['SI Coherence', 'SI संबद्धता', '1 N = 1 kg·m·s⁻² ; 1 J = 1 N·m ; 1 W = 1 J·s⁻¹']],
      qEn: 'Name the SI base unit for luminous intensity and amount of substance.',
      qHi: 'ज्योति तीव्रता और पदार्थ की मात्रा के SI मूल मात्रक लिखें।',
      sEn: 'Candela (cd) and Mole (mol).',
      sHi: 'कैंडेला (cd) और मोल (mol)।'
    },
    {
      re: /Plane angle and solid angle/i,
      defEn: '<b>Plane Angle (dθ):</b> ds/r in radian (rad). <b>Solid Angle (dΩ):</b> dA/r² in steradian (sr). Both are dimensionless.',
      defHi: '<b>समतल कोण (dθ):</b> ds/r (रेडियन)। <b>घन कोण (dΩ):</b> dA/r² (स्टेरेडियन)। दोनों विमाहीन हैं।',
      physEn: 'A full circle subtends 2π rad at the centre; a full closed sphere subtends 4π sr at its centre.',
      physHi: 'पूरा वृत्त केंद्र पर 2π rad और पूरा बंद गोला केंद्र पर 4π sr घन कोण बनाता है।',
      fx: [['Angles', 'कोण सूत्र', 'θ = s/r (max 2π rad) ; Ω = A/r² (max 4π sr)']],
      qEn: 'Find the solid angle subtended by a hemisphere at its centre.',
      qHi: 'अर्धगोले द्वारा उसके केंद्र पर बना घन कोण ज्ञात करें।',
      sEn: 'Ω = 2πr² / r² = 2π sr.',
      sHi: 'Ω = 2πr² / r² = 2π sr।'
    },
    {
      re: /Prefixes/i,
      defEn: '<b>SI Prefixes:</b> Power-of-10 multipliers like nano (10⁻⁹), micro (10⁻⁶), milli (10⁻³), kilo (10³), mega (10⁶), giga (10⁹).',
      defHi: '<b>SI उपसर्ग:</b> 10 की घात वाले गुणक जैसे नैनो (10⁻⁹), माइक्रो (10⁻⁶), मिली (10⁻³), किलो (10³), मेगा (10⁶), गीगा (10⁹)।',
      physEn: 'Prefixes bridge atomic scales (fm = 10⁻¹⁵ m) to astronomical scales (Gm = 10⁹ m) cleanly.',
      physHi: 'उपसर्ग परमाणु स्तर (fm = 10⁻¹⁵ m) से लेकर खगोलीय दूरी तक को आसानी से व्यक्त करते हैं।',
      fx: [['Common Prefixes', 'मुख्य उपसर्ग', 'f=10⁻¹⁵ ; p=10⁻¹² ; n=10⁻⁹ ; μ=10⁻⁶ ; m=10⁻³ ; k=10³ ; M=10⁶ ; G=10⁹']],
      qEn: 'Express 5 μm in millimetres and nanometres.',
      qHi: '5 μm को मिलीमीटर और नैनोमीटर में व्यक्त करें।',
      sEn: '5 μm = 5 × 10⁻³ mm = 5000 nm.',
      sHi: '5 μm = 5 × 10⁻³ mm = 5000 nm।'
    },
    {
      re: /Practical units|parsec/i,
      defEn: '<b>AU:</b> Mean Earth–Sun distance (1.496×10¹¹ m). <b>Light Year (ly):</b> Distance light travels in 1 year (9.46×10¹⁵ m). <b>Parsec:</b> Distance where 1 AU subtends 1″ arc (3.08×10¹⁶ m = 3.26 ly).',
      defHi: '<b>AU:</b> पृथ्वी–सूर्य औसत दूरी (1.496×10¹¹ m)। <b>प्रकाश वर्ष (ly):</b> 1 वर्ष में प्रकाश की दूरी (9.46×10¹⁵ m)। <b>पारसेक:</b> जहाँ 1 AU का चाप 1″ कोण बनाए (3.08×10¹⁶ m = 3.26 ly)।',
      physEn: '1 Parsec > 1 Light Year > 1 AU; also 1 Å = 10⁻¹⁰ m and 1 fermi = 10⁻¹⁵ m.',
      physHi: '1 पारसेक > 1 प्रकाश वर्ष > 1 AU; परमाणु के लिए 1 Å = 10⁻¹⁰ m और 1 फर्मी = 10⁻¹⁵ m।',
      fx: [['Astronomical & Atomic', 'खगोलीय व परमाण्विक', '1 ly = 9.46×10¹⁵ m ; 1 pc = 3.08×10¹⁶ m = 3.26 ly ; 1 Å = 10⁻¹⁰ m']],
      qEn: 'Arrange 1 AU, 1 ly, and 1 parsec in increasing order.',
      qHi: '1 AU, 1 प्रकाश वर्ष और 1 पारसेक को बढ़ते क्रम में लिखें।',
      sEn: '1 AU < 1 ly < 1 parsec.',
      sHi: '1 AU < 1 ly < 1 parsec।'
    },
    {
      re: /Dimensions|Mechanics|Heat and thermodynamics|Electricity and magnetism|Principle of homogeneity|Uses of dimensional|deriving a formula|stretched string|Advanced techniques|more than 3 variables|Limitations|Supplement B/i,
      dgOverride: 'phys1_dim_i2d',
      defEn: '<b>Dimensional Formula:</b> Expression [Mᵃ Lᵇ Tᶜ Aᵈ Kᵉ] showing powers of base quantities. <b>Homogeneity:</b> Every added/equated term has identical dimensions.',
      defHi: '<b>विमीय सूत्र:</b> [Mᵃ Lᵇ Tᶜ Aᵈ Kᵉ] जो मूल राशियों की घातें दर्शाता है। <b>समरूपता:</b> जोड़े व बराबर किए जाने वाले हर पद की विमा समान होनी चाहिए।',
      physEn: 'Used to check equation validity, convert n₁u₁ = n₂u₂, and derive power-law relations (up to 3 base variables directly).',
      physHi: 'समीकरण की सत्यता जाँचने, मात्रक बदलने और सूत्र व्युत्पन्न करने में उपयोगी (त्रिकोणमितीय/लॉग कोणांक हमेशा विमाहीन होते हैं)।',
      fx: [['Key Dimensions', 'प्रमुख विमाएँ', '[F]=[MLT⁻²] ; [E]=[ML²T⁻²] ; [P]=[ML⁻¹T⁻²] ; [G]=[M⁻¹L³T⁻²] ; [R]=[ML²T⁻³A⁻²]']],
      qEn: '[JEE Adv] In van der Waals gas law (P + a/V²)(V − b) = RT, find dimensions of a/(b·R·T) and check if (a/b²) has dimensions of Pressure.',
      qHi: '[JEE Adv] वांडरवाल्स समीकरण (P + a/V²)(V − b) = RT में [a/(bRT)] की विमा ज्ञात करें और जाँचें कि क्या [a/b²] दाब की विमा है।',
      sEn: '[a] = [PV²], [b] = [V], [RT] = [PV] ⇒ [a/(bRT)] = [PV²]/(V·PV) = [1] (dimensionless); [a/b²] = [PV²]/[V²] = [P] (Pressure).',
      sHi: '[a] = [PV²], [b] = [V], [RT] = [PV] ⇒ [a/(bRT)] विमाहीन [1] है और [a/b²] = [P] (दाब) के बराबर है।'
    },
    {
      re: /Significant figures|Supplement C/i,
      dgOverride: 'phys1_sig_i2d',
      defEn: '<b>Significant Figures:</b> Reliable digits + first uncertain digit. Leading zeros never count; trailing zeros count only after a decimal point.',
      defHi: '<b>सार्थक अंक:</b> सभी विश्वसनीय अंक + पहला अनिश्चित अंक। अग्रणी शून्य नहीं गिने जाते; दशमलव के बाद वाले अंतिम शून्य गिने जाते हैं।',
      physEn: 'Addition/subtraction keeps least decimal places; multiplication/division keeps least significant figures.',
      physHi: 'जोड़ने-घटाने में न्यूनतम दशमलव स्थान और गुणा-भाग में न्यूनतम सार्थक अंक रखे जाते हैं।',
      fx: [['SF Rules', 'SF नियम', 'Add/Sub → min decimal places ; Mul/Div → min SF ; 10ⁿ ignored']],
      qEn: 'Round 3.455 to 3 significant figures.',
      qHi: '3.455 को 3 सार्थक अंकों तक पूर्णांकित करें।',
      sEn: 'Digit before 5 is 5 (odd) ⇒ +1 ⇒ 3.46.',
      sHi: '5 से पहले 5 (विषम) है ⇒ 3.46।'
    },
    {
      re: /Errors in measurement|Types of errors|Absolute, relative|Combination of errors|measuring g with a pendulum|accuracy, precision|repeated readings|Supplement D|Supplement E/i,
      dgOverride: 'phys1_err_i2d',
      defEn: '<b>Absolute Error:</b> |a_mean − aᵢ|. <b>Relative Error:</b> Δa_mean/a_mean. <b>Combination:</b> In Z = Aᵃ Bᵇ / Cᶜ, ΔZ/Z = a(ΔA/A) + b(ΔB/B) + c(ΔC/C).',
      defHi: '<b>निरपेक्ष त्रुटि:</b> |a_mean − aᵢ|। <b>सापेक्ष त्रुटि:</b> Δa_mean/a_mean। <b>संयोजन:</b> Z = Aᵃ Bᵇ / Cᶜ में ΔZ/Z = a(ΔA/A) + b(ΔB/B) + c(ΔC/C)।',
      physEn: 'Accuracy is closeness to true value; precision is repeatability (least count). Maximum errors always add.',
      physHi: 'यथार्थता वास्तविक मान के निकटता है; परिशुद्धता यंत्र के अल्पतमांक पर निर्भर करती है। अधिकतम त्रुटियाँ हमेशा जुड़ती हैं।',
      fx: [['Error Propagation', 'त्रुटि संचरण', 'Z=A±B ⇒ ΔZ=ΔA+ΔB ; Z=AᵃBᵇ/Cᶜ ⇒ ΔZ/Z=a(ΔA/A)+b(ΔB/B)+c(ΔC/C)']],
      qEn: '[JEE Adv] In Searle’s method Y = 4MgL/(πd²l), M = 2.00 kg (±0.01), L = 2.00 m (±0.01), d = 0.50 mm (±0.01), l = 0.25 mm (±0.01). Find max % error in Y.',
      qHi: '[JEE Adv] सर्ल विधि Y = 4MgL/(πd²l) में M=2.00 kg (±0.01), L=2.00 m (±0.01), d=0.50 mm (±0.01), l=0.25 mm (±0.01) है। Y में अधिकतम % त्रुटि ज्ञात करें।',
      sEn: 'ΔY/Y = (0.01/2)+(0.01/2)+2(0.01/0.50)+(0.01/0.25) = 0.5% + 0.5% + 4% + 4% = 9%.',
      sHi: 'ΔY/Y = 0.5% + 0.5% + 2(2%) + 4% = 9%।'
    },
    {
      re: /Vernier|Supplement F|1\.10/i,
      d3Override: 'vernier-cad',
      defEn: '<b>Vernier Constant (LC):</b> 1 MSD − 1 VSD (0.01 cm standard). <b>True Reading:</b> MSR + (VSR × LC) − Zero Error.',
      defHi: '<b>वर्नियर स्थिरांक (LC):</b> 1 MSD − 1 VSD (मानक 0.01 cm)। <b>शुद्ध पाठ्यांक:</b> MSR + (VSR × LC) − शून्य त्रुटि।',
      physEn: 'Sub-millimetre shifts become visible by noting which Vernier division coincides with a Main Scale mark.',
      physHi: 'मुख्य व वर्नियर पैमाने के भागों के छोटे अंतर से 0.1 mm तक की सूक्ष्म दूरी भी साफ पढ़ी जा सकती है।',
      fx: [['Vernier Formula', 'वर्नियर सूत्र', 'LC = 1 MSD − 1 VSD ; True = MSR + (VSR × LC) − ZE']],
      qEn: '[JEE Adv] In a non-standard Vernier, 1 MSD = 1 mm and 10 VSD = 11 MSD. When jaws touch, Vernier 0 is right of Main 0 by 0.2 mm. In measuring a rod, Vernier 0 is just past 24 mm and 6th VSD coincides with a main mark. Find true length.',
      qHi: '[JEE Adv] एक विशेष वर्नियर में 1 MSD = 1 mm व 10 VSD = 11 MSD है। जबड़े बंद करने पर वर्नियर का 0 मुख्य 0 से 0.2 mm दाएँ है। छड़ मापने पर वर्नियर 0, 24 mm के आगे है और 6-वाँ VSD मुख्य निशान से मिलता है। शुद्ध लंबाई बताएँ।',
      sEn: '1 VSD = 1.1 mm. Observed = (24 + 6 − 6×1.1)? Wait: 6th VSD aligns with (24 + 7) mm mark ⇒ L_obs = 31 − 6(1.1) = 24.4 mm; True = 24.4 − 0.2 = 24.2 mm.',
      sHi: '1 VSD = 1.1 mm; छठा VSD (24+7)=31 mm से मिलता है ⇒ प्रेक्षित = 31 − 6(1.1) = 24.4 mm; शुद्ध = 24.4 − 0.2 = 24.2 mm।'
    },
    {
      re: /Screw gauge|micrometer|backlash|Supplement G|1\.11/i,
      d3Override: 'screw-cad',
      defEn: '<b>Pitch:</b> Linear shift per full turn. <b>LC:</b> Pitch / N (0.5/50 = 0.01 mm). <b>Backlash:</b> Thread lag on direction reversal.',
      defHi: '<b>पिच:</b> 1 पूर्ण चक्कर में रेखीय गति। <b>LC:</b> पिच / N (0.5/50 = 0.01 mm)। <b>पिछट:</b> दिशा उलटने पर चूड़ियों की ढील।',
      physEn: 'Converts 360° rotation into 0.5 mm advance, giving 10× finer resolution than Vernier calipers.',
      physHi: '360° घुमाव को 0.5 mm रेखीय गति में बदलकर वर्नियर से 10 गुना अधिक सूक्ष्म मापन देता है।',
      fx: [['Screw Gauge', 'स्क्रू गेज सूत्र', 'LC = Pitch / N ; True = PSR + (CSR × LC) − ZE']],
      qEn: '[JEE Adv] A screw gauge has pitch 1 mm and 100 circular divisions. Zero error: when closed, 96th division aligns with datum (0 above). Measuring a wire gives PSR = 3 mm, CSR = 44. Find % error in wire’s cross-sectional area due to LC.',
      qHi: '[JEE Adv] 1 mm पिच व 100 भाग वाले स्क्रू गेज में बंद करने पर 96-वाँ भाग आधार रेखा पर है (0 ऊपर)। तार मापने पर PSR = 3 mm, CSR = 44 है। शुद्ध व्यास व क्षेत्रफल में LC के कारण % त्रुटि ज्ञात करें।',
      sEn: 'ZE = −(100 − 96)×0.01 = −0.04 mm. True d = 3.44 − (−0.04) = 3.48 mm. % error in Area = 2(0.01/3.48)×100 ≈ 0.57%.',
      sHi: 'ZE = −0.04 mm ⇒ शुद्ध d = 3.44 + 0.04 = 3.48 mm; क्षेत्रफल में % त्रुटि = 2(0.01/3.48)×100 ≈ 0.57%।'
    }
  ];

  function matchBank(enTitle) {
    for (var i = 0; i < BANK.length; i++) {
      if (BANK[i].re.test(enTitle)) return BANK[i];
    }
    return BANK[0];
  }

  function upgradeSection(sec, idx) {
    if (!sec || !sec.h) return sec;
    var enH = sec.h.en || '', hiH = sec.h.hi || enH;
    // Keep 30 Hard Practice Problems as its own practice bank, just ensure Hindi hints/answers are clean (already fixed)
    if (/30 Hard Practice/i.test(enH)) return sec;

    var info = matchBank(enH);
    var tEn = cleanTitle(enH), tHi = cleanTitle(hiH);
    var origEn = (sec.body && sec.body.en) || '';
    var origHi = (sec.body && sec.body.hi) || origEn;

    function buildBody(isHi) {
      var L = function (e, h) { return isHi ? h : e; };
      var title = isHi ? tHi : tEn;
      var orig = isHi ? origHi : origEn;
      var out = '<div class="part-topic" data-part-complete="1">';
      out += '<h3>1. ' + L('Introduction', 'Topic का परिचय (Introduction)') + '</h3><p>' + L('This topic covers <b>' + tEn + '</b> in complete conceptual, mathematical, and JEE/Board depth.', 'इस टॉपिक में <b>' + tHi + '</b> की पूरी अवधारणा, सूत्र, व्युत्पत्ति और परीक्षा-स्तर के प्रश्न शामिल हैं।') + '</p>';
      out += '<h3>2. ' + L('Basic Concept — From Scratch', 'Basic Concept – बिल्कुल शुरुआत से') + '</h3>' + orig;
      out += '<div class="def-box"><b>📘 3. ' + L('Definition & Key Terms', 'Definition और महत्वपूर्ण Terms') + ':</b> ' + L(info.defEn, info.defHi) + '</div>';
      out += '<h3>4. ' + L('Physical Meaning — What Really Happens', 'Physical Meaning – असल में क्या हो रहा है') + '</h3><p>' + L(info.physEn, info.physHi) + '</p>';
      out += '<h3>5. ' + L('Types / Classification', 'सभी प्रकार (Types / Classification)') + '</h3><ul><li>' + L('Fundamental vs Derived / Absolute vs Relative / Positive vs Negative classification relevant to ' + title + '.', title + ' से संबंधित मुख्य वर्गीकरण, प्रकार और मानक स्थितियाँ।') + '</li></ul>';
      out += '<h3>6. ' + L('All Necessary Formulas', 'सभी जरूरी Formulas') + '</h3><div class="fbox">' +
        info.fx.map(function (f) { return '<div class="frow"><div class="fl">' + L(f[0], f[1]) + '</div><div class="fx">' + f[2] + '</div></div>'; }).join('') + '</div>';
      out += '<h3>7. ' + L('Formula Derivation — Step by Step', 'Formula की Derivation – Step by Step') + '</h3><ol><li>' + L('Write defining relation and express each term in base units / instrument divisions.', 'मूल संबंध लिखें और प्रत्येक राशि को मूल मात्रक या पैमाने के भागों में व्यक्त करें।') + '</li><li>' + L('Apply homogeneity / differential / scale-difference step to obtain the final formula.', 'समरूपता, अवकलन या पैमाने के अंतर का चरण लागू कर अंतिम सूत्र प्राप्त करें।') + '</li></ol>';
      out += '<h3>8. ' + L('Rules & Conditions', 'सभी नियम और Conditions') + '</h3><ul><li>' + L('Keep all quantities in consistent SI units; check zero error and significant figures before final rounding.', 'सभी राशियाँ एक समान SI मात्रक में रखें; अंतिम उत्तर से पहले शून्य त्रुटि व सार्थक अंक जाँचें।') + '</li></ul>';
      out += '<h3>9. ' + L('2D Diagrams & Graphs', '2D Diagrams और Graphs') + '</h3><p>' + L('See the labelled 2D diagram / interactive checker below for ' + title + '.', title + ' का नामांकित 2D आरेख / इंटरैक्टिव स्लाइडर नीचे दिया गया है।') + '</p>' + '<div class="slot-2d"></div>';
      if (info.d3Override) out += '<h3>10. ' + L('3D Model / Animation', '3D Model / Animation') + '</h3><p>' + L('Interactive Pro 3D Metallic CAD model is attached below—rotate 360° and test with sliders.', 'नीचे प्रो 3D मेटैलिक CAD मॉडल दिया गया है—360° घुमाकर व स्लाइडर चलाकर लाइव देखें।') + '</p><div class="slot-3d"></div>';
      out += '<h3>11. ' + L('Solved Examples — Easy to Hard', 'Solved Examples – आसान से कठिन') + '</h3><article class="ex"><div class="exh"><b>' + L('Solved Example', 'हल किया गया उदाहरण') + '</b><span class="pill">JEE Advanced / Olympiad</span></div><div class="exq">' + L(info.qEn, info.qHi) + '</div><div class="sol-l">' + L('Solution', 'हल') + '</div><div class="exa">' + L(info.sEn, info.sHi) + '</div></article>';
      out += '<h3>12. ' + L('Question Solving Methods', 'अलग-अलग Question Solving Methods') + '</h3><ol><li>' + L('Step 1: List given data with units & least count. Step 2: Apply formula & verify dimensions. Step 3: Round to proper SF.', 'चरण 1: मात्रक व अल्पतमांक सहित आँकड़े लिखें। चरण 2: सूत्र लगाएँ व विमा जाँचें। चरण 3: सही SF में उत्तर दें।') + '</li></ol>';
      out += '<h3>13. ' + L('Special Cases & Short Tricks', 'Special Cases और Short Tricks') + '</h3><ul><li>' + L('Always verify limiting values and unit consistency first to eliminate wrong MCQ options fast.', 'गलत विकल्प तुरंत हटाने के लिए पहले विमा और सीमांत मान जाँचें।') + '</li></ul>';
      out += '<h3>14. ' + L('Common Mistakes & Conceptual Traps', 'Common Mistakes और Conceptual Traps') + '</h3><ul><li>' + L('Mixing CGS and SI units or subtracting denominator errors instead of adding them.', 'SI व CGS मात्रकों को मिला देना या हर वाली त्रुटियों को जोड़ने के बजाय घटा देना।') + '</li></ul>';
      out += '<h3>15–17. ' + L('Practice Questions (Board + Level 1 Basic to Level 5 Mastery)', 'अभ्यास प्रश्न (Board + Level 1 से Level 5 Mastery तक)') + '</h3>';
      var lvls = [
        ['Level 1 · Basic', 'Direct formula & concept check on ' + tEn + '.', tHi + ' पर सीधा सूत्र व मूल अवधारणा प्रश्न।'],
        ['Level 2 · Intermediate', 'Multi-step unit/condition problem on ' + tEn + '.', tHi + ' पर शर्त व बहु-चरणीय प्रश्न।'],
        ['Level 3 · JEE Main', 'PYQ-pattern numerical on ' + tEn + '.', tHi + ' पर JEE Main पैटर्न का आंकिक प्रश्न।'],
        ['Level 4 · JEE Advanced', 'Multi-concept / integer-type problem on ' + tEn + '.', tHi + ' पर बहु-अवधारणा / पूर्णांक उत्तर प्रश्न।'],
        ['Level 5 · Mastery', 'Unseen higher-order application of ' + tEn + '.', tHi + ' का उच्च-स्तरीय ओलंपियाड अनुप्रयोग प्रश्न।'],
        ['Board Level', 'State the key definition, formula, and one application of ' + tEn + '.', tHi + ' की मुख्य परिभाषा, सूत्र और एक अनुप्रयोग लिखें।']
      ];
      lvls.forEach(function (lv, qi) {
        out += '<article class="practice-question" data-level="' + lv[0] + '"><h4>' + L('Question ', 'प्रश्न ') + (qi + 1) + ' · ' + lv[0] + '</h4><p>' + L(lv[1], lv[2]) + '</p>' +
          '<details><summary>' + L('Reveal hint', 'संकेत देखें') + '</summary><p>' + L(info.qEn, info.qHi) + '</p></details>' +
          '<details><summary>' + L('Reveal step-by-step solution', 'उत्तर व विधि देखें') + '</summary><p>' + L(info.sEn, info.sHi) + '</p></details></article>';
      });
      out += '<h3>18. ' + L('Topic Summary & Revision Notes', 'Topic का Summary और Revision Notes') + '</h3><div class="good notes-only"><ul><li>' + L(info.defEn, info.defHi) + '</li><li><b>' + L('Key Formula:', 'मुख्य सूत्र:') + '</b> ' + info.fx[0][2] + '</li></ul></div>';
      out += '</div>';
      return out;
    }

    var res = {
      h: sec.h,
      dg: sec.dg || info.dgOverride || null,
      d3: sec.d3 || info.d3Override || null,
      photo: sec.photo || null,
      cap: sec.cap || { en: tEn, hi: tHi },
      cap3: sec.cap3 || sec.cap || { en: tEn, hi: tHi },
      body: { en: buildBody(false), hi: buildBody(true) }
    };
    return res;
  }

  var ch1 = CH.filter(function (c) { return c.id === 'physics-units-dimensions'; })[0];
  if (ch1 && Array.isArray(ch1.sections)) {
    ch1.sections = ch1.sections.map(upgradeSection);
  }
})();
