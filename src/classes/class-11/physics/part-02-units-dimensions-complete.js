// Part 2 Complete Upgrade: Class 11 Physics — Chapter 1: Units, Dimensions and Measurement
// Preserves ALL 42 original topics of Chapter 1 in their exact order and upgrades EVERY topic
// with the 18-point structure + 5-level question bank + interactive 2D sliders + Pro 3D Vernier & Screw Gauge.
(function () {
  'use strict';
  var STEP3B_RULES = [{"re": "SI system|base units|derived units|supplementary|CGS|FPS|MKS", "cEn": "Assumptions & Boundary Conditions: SI base definitions (2019 redefinition) fix exact universal constants ($c, h, e, k_B, N_A, \\Delta\\nu_{\\text{Cs}}, K_{\\text{cd}}$). Plane angle (rad) and solid angle (sr) are dimensionless supplementary units.", "cHi": "मान्यताएँ एवं सीमांत शर्तें: 2019 की SI परिभाषा में सात सार्वत्रिक स्थिरांक नियत किए गए हैं; रेडियन और स्टेरेडियन विमाहीन पूरक मात्रक हैं।", "sEn": "Special Cases & Applications: Converting $1\\text{ N} = 10^5\\text{ dyne}$, $1\\text{ J} = 10^7\\text{ erg}$, and $G = 6.67\\times 10^{-11}\\text{ SI} = 6.67\\times 10^{-8}\\text{ CGS}$.", "sHi": "विशेष स्थितियाँ एवं अनुप्रयोग: $1\\text{ N} = 10^5\\text{ dyne}$, $1\\text{ J} = 10^7\\text{ erg}$ तथा $G$ का मात्रक रूपांतरण।"}, {"re": "dimensional|homogeneity|deducing|checking", "cEn": "Assumptions & Boundary Conditions: Principle of homogeneity requires every additive term and both sides of an equation to have identical $[M^a L^b T^c]$. Arguments of $\\sin, \\cos, \\exp, \\log$ MUST be dimensionless.", "cHi": "मान्यताएँ एवं सीमांत शर्तें: विमीय समांगता के अनुसार समीकरण के प्रत्येक जुड़ने वाले पद की विमा समान होनी चाहिए तथा $\\sin, \\cos, \\exp, \\log$ का कोणांक विमाहीन होता है।", "sEn": "Special Cases & Applications: Dimensional analysis cannot determine dimensionless constants ($2\\pi, 1/2$), fails when >3 independent variables exist for $[M,L,T]$, and cannot distinguish scalar/vector quantities like work vs torque ($[ML^2T^{-2}]$).", "sHi": "विशेष स्थितियाँ एवं अनुप्रयोग: विमीय विश्लेषण विमाहीन स्थिरांक नहीं बता सकता, कार्य व बल-आघूर्ण में भेद नहीं करता, और $>3$ स्वतंत्र राशियों पर विफल होता है।"}, {"re": "significant|rounding|accuracy|precision|error|propagation|vernier|screw|least count", "cEn": "Assumptions & Boundary Conditions: Errors ALWAYS add in quadrature or magnitude (never subtract!): for $Z = A^p B^q / C^r$, $\\frac{\\Delta Z}{Z} = |p|\\frac{\\Delta A}{A} + |q|\\frac{\\Delta B}{B} + |r|\\frac{\\Delta C}{C}$ assumes small fractional errors ($\\Delta A/A \\ll 1$).", "cHi": "मान्यताएँ एवं सीमांत शर्तें: त्रुटियाँ सदैव जुड़ती हैं (कभी घटती नहीं): $Z = A^p B^q / C^r$ में $\\frac{\\Delta Z}{Z} = |p|\\frac{\\Delta A}{A} + |q|\\frac{\\Delta B}{B} + |r|\\frac{\\Delta C}{C}$ अल्प त्रुटियों के लिए मान्य है।", "sEn": "Special Cases & Applications: Zero error in Vernier/Screw gauge is signed ($\\text{True} = \\text{Measured} - \\text{Zero Error}$). In addition/subtraction keep least decimal places; in multiplication/division keep least significant figures.", "sHi": "विशेष स्थितियाँ एवं अनुप्रयोग: वर्नियर/स्क्रू गेज में शून्य त्रुटि चिह्न सहित घटाते हैं ($\text{सही} = \\text{मापित} - \\text{शून्य त्रुटि}$); गुणा-भाग में न्यूनतम सार्थक अंक रखते हैं।"}];
  function stripGenericDef(html) {
    return String(html || '').replace(/<div class="def-box"><b>📘 Definition &amp; Core Meaning:&lt;\/b>[\s\S]*?this topic explains what[\s\S]*?&lt;\/div>/gi, '')
      .replace(/<div class="def-box"><b>📘 परिभाषा एवं मुख्य अर्थ:&lt;\/b>[\s\S]*?सरल भाषा में समझाई गई हैं।&lt;\/div>/gi, '');
  }
  function getStep3bEnrich(title) {
    for (var k = 0; k < STEP3B_RULES.length; k++) {
      if (new RegExp(STEP3B_RULES[k].re, 'i').test(title)) return STEP3B_RULES[k];
    }
    return STEP3B_RULES[0];
  }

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
      sEn: '1 AU &lt; 1 ly &lt; 1 parsec.',
      sHi: '1 AU &lt; 1 ly &lt; 1 parsec।'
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
      sEn: '1 VSD = 1.1 mm. 6th VSD aligns with the (24 + 7) mm mark ⇒ L_obs = 31 − 6(1.1) = 24.4 mm; True = 24.4 − 0.2 = 24.2 mm.',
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
      var orig = stripGenericDef(isHi ? origHi : origEn);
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
      out += '<h3>13. ' + L('Special Cases & Short Tricks', 'Special Cases और Short Tricks') + '</h3><ul><li>' + L('Always verify limiting values and unit consistency first to eliminate wrong MCQ options fast.', 'गलत विकल्प तुरंत हटाने के लिए पहले विमा और सीमांत मान जाँचें।') + '</li><li>' + L(getStep3bEnrich(tEn).sEn, getStep3bEnrich(tEn).sHi) + '</li></ul>';
      out += '<h3>14. ' + L('Common Mistakes & Conceptual Traps', 'Common Mistakes और Conceptual Traps') + '</h3><ul><li>' + L('Mixing CGS and SI units or subtracting denominator errors instead of adding them.', 'SI व CGS मात्रकों को मिला देना या हर वाली त्रुटियों को जोड़ने के बजाय घटा देना।') + '</li></ul>';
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
    if (/vernier|screw|caliper|gauge|least count|zero error/i.test(t)) {
      l1En = 'A vernier caliper has 10 VSD = 9 MSD with 1 MSD = 1 mm. Find its least count.'; l1Hi = 'एक वर्नियर कैलिपर्स में 10 VSD = 9 MSD (1 MSD = 1 mm) है। अल्पतमांक ज्ञात करें।'; l1sEn = 'LC = 1 MSD − 1 VSD = 1 − 0.9 = 0.1 mm.'; l1sHi = 'LC = 1 MSD − 1 VSD = 1 − 0.9 = 0.1 mm.';
      l2En = 'A screw gauge has pitch 0.5 mm and 50 circular divisions, with +3 divisions zero error. If main scale reads 2.5 mm and circular scale reads 28, find true thickness.'; l2Hi = '0.5 mm पिच व 50 भाग वाले स्क्रूगेज में +3 भाग की शून्यांक त्रुटि है। मुख्य पैमाना 2.5 mm व वृत्तीय पैमाना 28 हो तो सही मोटाई ज्ञात करें।'; l2sEn = 'True = 2.5 + (28 − 3)×(0.5/50) = 2.75 mm.'; l2sHi = 'True = 2.5 + (28 − 3)×(0.5/50) = 2.75 mm.';
      l3En = '[JEE Main] In a Vernier caliper, N divisions of main scale coincide with (N + 1) divisions of vernier scale. If 1 MSD = a cm, find the least count and the corrected reading when MSR = 12a, VSR = 4th division, and negative zero error is 3 vernier divisions.'; l3Hi = '[JEE Main] वर्नियर कैलिपर्स में मुख्य पैमाने के N भाग वर्नियर के (N+1) भागों से मिलते हैं (1 MSD = a cm)। अल्पतमांक और सही पाठ्यांक ज्ञात करें जब MSR = 12a, VSR = 4 और ऋणात्मक शून्यांक त्रुटि 3 भाग हो।'; l3sEn = 'LC = 1 MSD − 1 VSD = a − N a/(N+1) = a/(N+1). Negative zero error = −3 LC, so corrected reading = 12a + 4·LC − (−3·LC) = 12a + 7a/(N+1).'; l3sHi = 'LC = 1 MSD − 1 VSD = a − N a/(N+1) = a/(N+1). Negative zero error = −3 LC, so corrected reading = 12a + 4·LC − (−3·LC) = 12a + 7a/(N+1).';
      l5En = '[Olympiad / IPhO] A travelling microscope has 20 MSD per cm and 50 VSD = 49 MSD. While measuring the refractive index of a glass slab by apparent depth, readings are: mark without slab = 2.150 cm, mark through slab = 3.650 cm, lycopodium powder on top = 6.650 cm. Find μ and the maximum instrumental error Δμ.'; l5Hi = '[Olympiad / IPhO] एक चल सूक्ष्मदर्शी में 20 MSD/cm तथा 50 VSD = 49 MSD हैं। काँच की पट्टी के अपवर्तनांक मापन में पाठ्यांक 2.150 cm, 3.650 cm और 6.650 cm हैं। μ और अधिकतम यंत्रगत त्रुटि Δμ ज्ञात करें।'; l5sEn = 'LC = (1/20 cm)/50 = 0.001 cm. Real depth d = 6.650 − 2.150 = 4.500 cm, apparent depth d\' = 6.650 − 3.650 = 3.000 cm ⇒ μ = 4.500/3.000 = 1.500. Each difference has Δd = Δd\' = 2·LC = 0.002 cm ⇒ Δμ/μ = 0.002/4.5 + 0.002/3.0 = 0.00111 ⇒ Δμ = 0.0017.'; l5sHi = 'LC = (1/20 cm)/50 = 0.001 cm. Real depth d = 6.650 − 2.150 = 4.500 cm, apparent depth d\' = 6.650 − 3.650 = 3.000 cm ⇒ μ = 4.500/3.000 = 1.500. Each difference has Δd = Δd\' = 2·LC = 0.002 cm ⇒ Δμ/μ = 0.002/4.5 + 0.002/3.0 = 0.00111 ⇒ Δμ = 0.0017.';
    }
    else {
      l1En = 'Find the dimensional formula of Planck’s constant h from E = hν.'; l1Hi = 'E = hν से प्लांक नियतांक h का विमीय सूत्र ज्ञात करें।'; l1sEn = '[h] = [M L² T⁻²] / [T⁻¹] = [M L² T⁻¹].'; l1sHi = '[h] = [M L² T⁻²] / [T⁻¹] = [M L² T⁻¹].';
      l2En = 'Check dimensional consistency of v² = u² + 2ax and find dimensions of a/b in P = (a − t²)/(bx).'; l2Hi = 'P = (a − t²)/(bx) में a/b का विमीय सूत्र ज्ञात करें जहाँ P दाब, x दूरी, t समय है।'; l2sEn = '[a] = [T²], [b] = [T²]/([M L⁻¹ T⁻²][L]) = [M⁻¹ T⁴] ⇒ [a/b] = [M T⁻²].'; l2sHi = '[a] = [T²], [b] = [T²]/([M L⁻¹ T⁻²][L]) = [M⁻¹ T⁴] ⇒ [a/b] = [M T⁻²].';
      l3En = '[JEE Main] If Energy E, Velocity v, and Time T are chosen as fundamental units, find the dimensions of Surface Tension σ and Coefficient of Viscosity η in terms of E, v, T.'; l3Hi = '[JEE Main] यदि ऊर्जा E, वेग v तथा समय T को मूल राशियाँ मानें, तो पृष्ठ तनाव σ व श्यानता गुणांक η का विमीय सूत्र ज्ञात करें।'; l3sEn = '[σ] = [F/L] = [E/L²] = [E v⁻² T⁻²]. [η] = [F/(A·dv/dy)] = [E T / L³] = [E v⁻³ T⁻²].'; l3sHi = '[σ] = [F/L] = [E/L²] = [E v⁻² T⁻²]. [η] = [F/(A·dv/dy)] = [E T / L³] = [E v⁻³ T⁻²].';
      l5En = '[Olympiad / Irodov] Using dimensional analysis + scaling, find how the radiation power P emitted by an accelerated charge q depends on q, acceleration a, speed of light c, and vacuum permittivity ε₀ (given P ∝ q²).'; l5Hi = '[Olympiad / Irodov] विमीय विश्लेषण से सिद्ध करें कि त्वरित आवेश q द्वारा उत्सर्जित विकिरण शक्ति P किस प्रकार q, त्वरण a, प्रकाश चाल c व निर्वात विद्युतशीलता ε₀ पर निर्भर करती है (दिया है P ∝ q²)।'; l5sEn = '[q²/ε₀] = [F L²] = [M L³ T⁻²]. Set [M L² T⁻³] = [M L³ T⁻²] · [L T⁻²]^x · [L T⁻¹]^y ⇒ L: 3+x+y = 2, T: −2−2x−y = −3 ⇒ x = 2, y = −3 ⇒ P ∝ q² a² / (ε₀ c³) (Larmor formula!).'; l5sHi = '[q²/ε₀] = [F L²] = [M L³ T⁻²]. Set [M L² T⁻³] = [M L³ T⁻²] · [L T⁻²]^x · [L T⁻¹]^y ⇒ L: 3+x+y = 2, T: −2−2x−y = −3 ⇒ x = 2, y = −3 ⇒ P ∝ q² a² / (ε₀ c³) (Larmor formula!).';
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
      out += '<h3>18. ' + L('Topic Summary & Revision Notes', 'Topic का Summary और Revision Notes') + '</h3><div class="good notes-only"><ul><li>' + L(info.defEn, info.defHi) + '</li><li><b>' + L('Key Formula:', 'मुख्य सूत्र:') + '</b> ' + info.fx[0][2] + '</li></ul></div>';
      out += '</div>';
      return out;
    }

    var res = {
      h: sec.h,
      dg: info.dgOverride || sec.dg || null,
      d3: info.d3Override || null,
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
