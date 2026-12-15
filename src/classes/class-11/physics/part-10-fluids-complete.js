// Part 10 Complete Upgrade: Class 11 Physics — Chapter 9: Mechanical Properties of Fluids
(function () {
  'use strict';
  var STEP3B_RULES = [{"re": "pressure|pascal|hydrostatic|buoyancy|archimedes|float|manometer", "cEn": "Assumptions & Boundary Conditions: Hydrostatic relation $P = P_0 + \\rho g h$ assumes incompressible fluid ($\rho=\\text{const}$) in static equilibrium ($\\vec{a}_{\\text{rel}}=0$). In an accelerating vessel ($\\vec{a}$), free surface tilts perpendicular to $\\vec{g}_{\\text{eff}} = \\vec{g} - \\vec{a}$.", "cHi": "मान्यताएँ एवं सीमांत शर्तें: $P = P_0 + \\rho g h$ असंपीड्य स्थिर द्रव के लिए मान्य है; त्वरित पात्र में मुक्त पृष्ठ $\\vec{g}_{\\text{eff}} = \\vec{g} - \\vec{a}$ के लंबवत झुक जाता है।", "sEn": "Special Cases & Applications: Ice melting in water leaves level unchanged (since $V_{\\text{disp}} = m_{\\text{ice}}/\\rho_w$); ice with a denser/lighter embedded object drops/keeps level respectively. Submerged buoyancy vanishes in free fall ($g_{\\text{eff}}=0$).", "sHi": "विशेष स्थितियाँ एवं अनुप्रयोग: शुद्ध बर्फ पिघलने पर जल स्तर नहीं बदलता; मुक्त पतन ($g_{\\text{eff}}=0$) में उत्प्लावन बल शून्य हो जाता है।"}, {"re": "bernoulli|continuity|torricelli|venturi|streamline|turbulent|reynolds", "cEn": "Assumptions & Boundary Conditions: Bernoulli equation $P + \\frac{1}{2}\\rho v^2 + \\rho g h = \\text{const}$ applies ONLY along a single streamline for steady, incompressible, non-viscous, irrotational flow.", "cHi": "मान्यताएँ एवं सीमांत शर्तें: बर्नूली प्रमेय केवल स्थायी, असंपीड्य, अश्यान और अघूर्णी प्रवाह में एक ही धारा-रेखा के अनुदिश लागू होती है।", "sEn": "Special Cases & Applications: Torricelli efflux speed $v = \\sqrt{2gh}$ assumes orifice area $a \\ll A$ (tank area); for finite $a/A$, $v = \\sqrt{\\frac{2gh}{1-(a/A)^2}}$. Range on horizontal floor peaks at $h = H/2$ ($R_{\\max}=H$).", "sHi": "विशेष स्थितियाँ एवं अनुप्रयोग: टॉरिसेली बहिःस्राव चाल $v=\\sqrt{2gh}$ में छिद्र क्षेत्रफल $a \\ll A$ माना जाता है; $h=H/2$ पर क्षैतिज परास अधिकतम ($H$) होता है।"}, {"re": "viscosity|stokes|terminal|poiseuille|surface tension|capillar|excess pressure|angle of contact", "cEn": "Assumptions & Boundary Conditions: Stokes’ law $F_v = 6\\pi\\eta r v$ assumes a smooth sphere in an infinite, homogeneous, laminar medium ($\\text{Re} &lt; 1$). Capillary rise $h = \\frac{2T\\cos\\theta}{\\rho g r}$ assumes $r \\ll$ meniscus height.", "cHi": "मान्यताएँ एवं सीमांत शर्तें: स्टोक्स नियम चिकने गोले व स्तरीय प्रवाह ($\\text{Re}&lt;1$) के लिए तथा केशिकत्व $h = \\frac{2T\\cos\\theta}{\\rho g r}$ पतली नली के लिए मान्य है।", "sEn": "Special Cases & Applications: In insufficient-length capillary ($L &lt; h$), liquid NEVER overflows—it rises to the top and adjusts its meniscus radius $R$ so $h_{\\text{max}} = L$ ($\\cos\\theta'$ adjusts). Coalescing $N$ drops releases energy $\\Delta U = 4\\pi R^2 T (N^{1/3}-1)$.", "sHi": "विशेष स्थितियाँ एवं अनुप्रयोग: अपर्याप्त लंबाई की केशनली में द्रव बाहर नहीं गिरता, बल्कि शीर्ष पर वक्रता त्रिज्या बढ़ाकर संतुलित होता है; $N$ बूँदों के मिलने पर ऊर्जा मुक्त होती है।"}];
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
  DG['phys9_bern_i2d'] = '<div class="i2d" data-i2d="bernoulli_2d"></div>';

  function cleanTitle(str) {
    return String(str || '').replace(/^\d+(?:\.\d+)*\.?\s*/, '').replace(/\s*—\s*अवधारणा$/, '').trim();
  }

  var BANK = [
    {
      re: /Fluids and pressure|Pressure variation with depth|Pascal|Hydraulic|Buoyancy|Archimedes/i,
      defEn: '<b>Hydrostatic Pressure:</b> P = P₀ + ρgh (isotropic at a point, depends only on vertical depth h). <b>Pascal’s Law:</b> External pressure ΔP transmits undiminished: F₂/A₂ = F₁/A₁. <b>Archimedes Upthrust:</b> F_B = V_sub ρ_liq g (acts at Center of Buoyancy).',
      defHi: '<b>द्रवस्थैतिक दाब:</b> P = P₀ + ρgh (केवल ऊर्ध्वाधर गहराई h पर निर्भर)। <b>पास्कल नियम:</b> ΔP बिना घटे सर्वत्र संचरित होता है। <b>उत्प्लावन बल:</b> F_B = V_sub ρ_liq g।',
      physEn: 'In an accelerating container (horizontal a_x, vertical a_y), the free surface tilts at tan θ = a_x / (g + a_y) and is ALWAYS perpendicular to g_eff!',
      physHi: 'त्वरित पात्र में द्रव की मुक्त सतह हमेशा प्रभावी गुरुत्व g_eff के लंबवत होती है और क्षैतिज से tan θ = a_x/(g + a_y) कोण पर झुकती है!',
      fx: [['Hydrostatics & Buoyancy', 'द्रवस्थैतिकी व उत्प्लावन', 'P = P₀ + ρgh ; F_B = V_sub ρ_l g ; Rotating liquid: y = ω²r²/(2g) ; Accelerating: tan θ = a_x/(g+a_y)']],
      derivEn: 'Equilibrium of horizontal fluid slab of area A, thickness dh: (P + dP)A − PA = ρ(A dh)g ⇒ dP = ρg dh ⇒ P = P₀ + ρgh.',
      derivHi: 'dh मोटाई की द्रव परत के संतुलन से dP = ρg dh ⇒ P = P₀ + ρgh सिद्ध होता है।',
      rulesEn: 'Floating body equilibrium: W = F_B ⇒ V_sub / V_total = ρ_body / ρ_liq. When ice floating in water melts, water level remains UNCHANGED!',
      rulesHi: 'तैरने पर V_sub/V = ρ_body/ρ_liq। पानी में तैरती बर्फ पिघलने पर जल स्तर नहीं बदलता!',
      trickEn: 'If a boat carrying a stone floats in a pond and the stone is dropped into the pond, water level FALLS (if ρ_stone > ρ_water)!',
      trickHi: 'यदि नाव में रखा भारी पत्थर पानी में फेंक दिया जाए, तो तालाब का जल स्तर गिर जाता है!',
      trapEn: 'Using P = ρgh for a vessel in free fall or accelerating upward—always replace g with g_eff = g ± a!',
      trapHi: 'ऊपर या नीचे त्वरित लिफ्ट में भी g की जगह g_eff = g ± a रखना भूल जाना!',
      qEn: '[JEE Adv] A cubical block of wood of side a = 10 cm and density 0.6 g/cm³ floats at the interface of oil (density 0.4 g/cm³) and water (1.0 g/cm³), fully immersed in the two liquids. Find the thickness of the block inside water.',
      qHi: '[JEE Adv] 10 cm भुजा व 0.6 g/cm³ घनत्व का घनाकार गुटका तेल (0.4 g/cm³) व पानी (1.0 g/cm³) की सीमा पर तैरता है। पानी के भीतर गुटके की गहराई ज्ञात करें।',
      sEn: 'Let x be depth in water, (a − x) in oil. Upthrust = weight: A[x(1.0) + (a−x)(0.4)]g = A·a(0.6)g ⇒ 0.4a + 0.6x = 0.6a ⇒ 0.6x = 0.2a ⇒ x = a/3 = 10/3 ≈ 3.33 cm.',
      sHi: 'पानी में गहराई x व तेल में (a−x): x(1.0) + (a−x)(0.4) = 0.6a ⇒ 0.6x = 0.2a ⇒ x = a/3 ≈ 3.33 cm।'
    },
    {
      re: /Viscosity|Coefficient of viscosity|Velocity gradient|Viscous drag|Newton law|Stokes|Terminal velocity|Laminar|Turbulent|Critical|Reynolds|Poiseuille/i,
      defEn: '<b>Newton’s Law of Viscosity:</b> F = −η A (dv/dy) (SI unit Pa·s = 10 Poise). <b>Stokes’ Law:</b> F_v = 6π η r v. <b>Terminal Velocity:</b> v_t = 2 r² (ρ − σ) g / (9η). <b>Poiseuille Flow Rate:</b> Q = π P r⁴ / (8 η L).',
      defHi: '<b>श्यानता नियम:</b> F = −η A (dv/dy) (1 Pa·s = 10 Poise)। <b>स्टोक्स नियम:</b> F_v = 6π η r v। <b>सीमांत वेग:</b> v_t = 2r²(ρ − σ)g / (9η)। <b>पॉइज़ली सूत्र:</b> Q = π P r⁴ / (8ηL)।',
      physEn: 'Because terminal velocity v_t ∝ r², if 8 identical small raindrops coalesce into 1 big drop (R = 2r), terminal speed jumps 4× (v_big = n^{2/3} v_small)!',
      physHi: 'सीमांत वेग v_t ∝ r² होने से n छोटी बूँदों के मिलकर बड़ी बूँद बनने पर नया सीमांत वेग n^{2/3} गुना हो जाता है!',
      fx: [['Viscosity & Terminal Speed', 'श्यानता व सीमांत वेग', 'F = ηA(dv/dy) ; F_stokes = 6πηrv ; v_t = 2r²(ρ−σ)g/(9η) ; Re = ρvD/η ; Q = πPr⁴/(8ηL)']],
      derivEn: 'At terminal speed: Weight = Upthrust + Viscous drag ⇒ (4/3)πr³ρg = (4/3)πr³σg + 6πηrv_t ⇒ v_t = 2r²(ρ−σ)g/(9η).',
      derivHi: 'सीमांत वेग पर भार = उत्प्लावन + श्यान बल रखने पर v_t = 2r²(ρ−σ)g/(9η) सिद्ध होता है।',
      rulesEn: 'Laminar flow holds for Re &lt; 1000, transition 1000–2000, turbulent for Re > 2000. Viscosity of liquids DECREASES with T, while viscosity of gases INCREASES with √T!',
      rulesHi: 'ताप बढ़ने पर द्रवों की श्यानता घटती है, जबकि गैसों की श्यानता बढ़ती है!',
      trickEn: 'In Poiseuille’s formula Q = πPr⁴/(8ηL), fluid resistance is R_f = 8ηL/(πr⁴); pipes in series add R_f, in parallel add 1/R_f!',
      trickHi: 'पॉइज़ली प्रवाह में द्रव प्रतिरोध R_f = 8ηL/(πr⁴) विद्युत प्रतिरोध की तरह श्रेणी/समानांतर में जुड़ता है!',
      trapEn: 'Forgetting upthrust (σ) in terminal velocity—writing ρ instead of (ρ − σ) when density of fluid is comparable to ball!',
      trapHi: 'सीमांत वेग में द्रव का घनत्व σ घटाना भूल जाना—सही पद (ρ − σ) है!',
      qEn: '[JEE Adv] Eight identical spherical raindrops each falling at terminal speed 5 cm/s coalesce into a single big drop. Find the new terminal speed.',
      qHi: '[JEE Adv] 5 cm/s के सीमांत वेग से गिरती 8 समान गोलाकार बूँदें मिलकर एक बड़ी बूँद बनाती हैं। नया सीमांत वेग ज्ञात करें।',
      sEn: 'Volume conservation: (4/3)πR³ = 8 × (4/3)πr³ ⇒ R = 2r. Since v_t ∝ r², v_new = 4 × 5 = 20 cm/s.',
      sHi: 'आयतन संरक्षण से R = 2r। चूँकि v_t ∝ r², नया सीमांत वेग = 4 × 5 = 20 cm/s।'
    },
    {
      re: /Streamlines|Equation of continuity|Bernoulli|Venturimeter|Atomizer|Dynamic lift|Magnus|Fluid flow through pipes/i,
      has3D: true,
      d3Key: 'bernoulli3d',
      dgOverride: 'phys9_bern_i2d',
      defEn: '<b>Continuity Equation:</b> A₁v₁ = A₂v₂ (incompressible steady flow). <b>Bernoulli’s Theorem:</b> P + ½ρv² + ρgh = constant (energy conservation per unit volume for ideal, non-viscous, irrotational steady flow).',
      defHi: '<b>सातत्य समीकरण:</b> A₁v₁ = A₂v₂। <b>बरनौली प्रमेय:</b> P + ½ρv² + ρgh = नियत (आदर्श असंपीड्य, अश्यान स्थायी प्रवाह के लिए ऊर्जा संरक्षण)।',
      physEn: 'Where fluid speed v increases (narrow constriction or top of airplane wing), static pressure P DROPS—creating Venturi suction, dynamic lift, and Magnus curve!',
      physHi: 'जहाँ द्रव का वेग बढ़ता है वहाँ स्थैतिक दाब घटता है—इसी से वेंचुरीमीटर, हवाई जहाज की लिफ्ट व मैग्नस प्रभाव काम करते हैं!',
      fx: [['Continuity, Bernoulli & Torricelli', 'बरनौली व टॉरिसेली सूत्र', 'A₁v₁ = A₂v₂ ; P + ½ρv² + ρgh = const ; v_efflux = √(2gh) ; Range R = 2√[h(H−h)]']],
      derivEn: 'Work-energy theorem on fluid element of volume dV: (P₁ − P₂)dV = ½(ρ dV)(v₂² − v₁²) + (ρ dV)g(h₂ − h₁) ⇒ P + ½ρv² + ρgh = const.',
      derivHi: 'द्रव अवयव पर कार्य–ऊर्जा प्रमेय लगाने पर (P₁ − P₂) = ½ρ(v₂² − v₁²) + ρg(h₂ − h₁) प्राप्त होता है।',
      rulesEn: 'Torricelli efflux speed v = √(2gh) assumes tank cross-section A ≫ hole area a; otherwise v = √[2gh / (1 − a²/A²)]!',
      rulesHi: 'यदि टंकी का क्षेत्रफल A छेद a से बहुत बड़ा न हो तो बहिःस्राव वेग v = √[2gh / (1 − a²/A²)] होता है!',
      trickEn: 'In a tank of height H, a hole at depth h produces horizontal range R = 2√[h(H − h)], which is MAXIMUM (R_max = H) at h = H/2!',
      trickHi: 'H ऊँचाई की टंकी में गहराई h पर छेद से परास R = 2√[h(H−h)] होता है, जो h = H/2 पर अधिकतम (H) होता है!',
      trapEn: 'Applying Bernoulli’s equation across a turbulent wake or between two points on different streamlines in rotational flow.',
      trapHi: 'विक्षुब्ध प्रवाह या दो अलग-अलग धारा-रेखाओं के बीच बिना घूर्णन जाँचे बरनौली समीकरण लगा देना।',
      qEn: '[JEE Adv] A large open tank filled with water to height H has a small hole at depth h₁ from the top, and another hole at depth h₂ such that both jets hit the ground at the exact same horizontal distance. Find the relation between h₁ and h₂, and the time taken to empty the tank if hole area is a and tank area is A.',
      qHi: '[JEE Adv] H ऊँचाई तक पानी से भरी खुली टंकी में गहराई h₁ व h₂ पर दो छोटे छेद हैं जिनसे निकलती धाराएँ जमीन पर एक ही दूरी पर गिरती हैं। h₁ व h₂ में संबंध तथा टंकी खाली होने का समय ज्ञात करें।',
      sEn: 'Same range R = 2√[h(H − h)] ⇒ h₁ + h₂ = H. For emptying: A(−dy/dt) = a√(2gy) ⇒ ∫_H^0 y^{-1/2} dy = −(a/A)√(2g) t ⇒ t_empty = (A/a)√(2H/g).',
      sHi: 'समान परास के लिए h₁ + h₂ = H। टंकी खाली होने का समय A(−dy/dt) = a√(2gy) के समाकलन से t = (A/a)√(2H/g)।'
    },
    {
      re: /Surface tension|Surface energy|Molecular explanation|Angle of contact|Excess pressure|Capillary|Measurement of surface|Detergents/i,
      has3D: true,
      d3Key: 'capillary3d',
      defEn: '<b>Surface Tension (T):</b> Force per unit length F/L = Surface Energy per unit area ΔU/ΔA (N/m = J/m²). <b>Excess Pressure:</b> Liquid drop ΔP = 2T/R; Soap bubble ΔP = 4T/R. <b>Capillary Rise:</b> h = 2T cos θ / (r ρ g).',
      defHi: '<b>पृष्ठ तनाव (T):</b> एकांक लंबाई पर बल F/L = एकांक क्षेत्रफल पर पृष्ठीय ऊर्जा। <b>अतिरिक्त दाब:</b> द्रव बूँद 2T/R; साबुन बुलबुला 4T/R। <b>केशिका उन्नयन:</b> h = 2T cos θ / (r ρ g)।',
      physEn: 'When n small droplets coalesce isothermally into one big drop, total surface area DECREASES, so energy ΔU = 4πR²T(n^{1/3} − 1) is RELEASED as heat (raising temperature)!',
      physHi: 'n छोटी बूँदें मिलकर बड़ी बूँद बनाती हैं तो कुल पृष्ठीय क्षेत्रफल घटता है, जिससे ΔU = T·ΔA ऊर्जा ऊष्मा के रूप में मुक्त होती है!',
      fx: [['Surface Tension & Capillarity', 'पृष्ठ तनाव व केशिका', 'T = F/L = ΔU/ΔA ; ΔP_drop = 2T/R ; ΔP_bubble = 4T/R ; h = 2T cos θ/(rρg) ; Jurin: h·r = const']],
      derivEn: 'At equilibrium in capillary of radius r: upward surface tension force (2πr)T cos θ = weight of liquid column (πr²h)ρg ⇒ h = 2T cos θ / (rρg).',
      derivHi: 'केशिका में ऊपर की ओर पृष्ठ तनाव बल (2πr)T cos θ को द्रव स्तंभ के भार πr²hρg के बराबर रखने पर h = 2T cos θ/(rρg) मिलता है।',
      rulesEn: 'If capillary tube length L is LESS than calculated rise h (insufficient length), water does NOT overflow—the meniscus flattens (R_new = R h / L)!',
      rulesHi: 'यदि केशिका की लंबाई L आवश्यक ऊँचाई h से कम हो, तो पानी बाहर नहीं गिरता बल्कि मेनिस्कस की वक्रता त्रिज्या बढ़कर R\' = Rh/L हो जाती है!',
      trickEn: 'Two soap bubbles of radii r₁ and r₂ coalesce isothermally in vacuum: new radius R = √(r₁² + r₂²)! In air (pressure P₀): P₀(R³ − r₁³ − r₂³) + 4T(R² − r₁² − r₂²) = 0.',
      trickHi: 'निर्वात में r₁ व r₂ त्रिज्या के दो साबुन के बुलबुले समतापीय रूप से मिलने पर नया बुलबुला R = √(r₁² + r₂²) त्रिज्या का बनता है!',
      trapEn: 'Using 2T/R instead of 4T/R for a soap bubble (a soap bubble has TWO air–liquid interfaces)!',
      trapHi: 'साबुन के बुलबुले (दो मुक्त पृष्ठ) के लिए 4T/R की जगह 2T/R लगा देना!',
      qEn: '[JEE Adv] Two soap bubbles of radii r₁ = 3 cm and r₂ = 4 cm coalesce isothermally in vacuum to form a single bubble of radius R. Find R, and also find the radius of curvature of their common interface if they just touch without bursting.',
      qHi: '[JEE Adv] निर्वात में 3 cm व 4 cm त्रिज्या के दो साबुन के बुलबुले समतापीय रूप से मिलकर R त्रिज्या का एक बुलबुला बनाते हैं। R ज्ञात करें, तथा यदि वे केवल स्पर्श करें तो उभयनिष्ठ दीवार की वक्रता त्रिज्या ज्ञात करें।',
      sEn: 'In vacuum, isothermal ideal gas (PV = const): (4T/r₁)(4/3 πr₁³) + (4T/r₂)(4/3 πr₂³) = (4T/R)(4/3 πR³) ⇒ R = √(r₁² + r₂²) = √(9 + 16) = 5 cm. Common interface when touching: 4T/r_c = 4T/r₁ − 4T/r₂ ⇒ r_c = r₁r₂/(r₂ − r₁) = 12 cm (concave toward smaller bubble).',
      sHi: 'निर्वात में समतापीय विलय से R = √(r₁² + r₂²) = 5 cm। स्पर्श करने पर उभयनिष्ठ सतह की वक्रता त्रिज्या r_c = r₁r₂/(r₂ − r₁) = 12 cm।'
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
      var L = function (e, h) { return isHi ? h : e; }, title = isHi ? tHi : tEn, orig = stripGenericDef(isHi ? origHi : origEn);
      var out = '<div class="part-topic" data-part-complete="1">';
      out += '<h3>1. ' + L('Introduction', 'Topic का परिचय (Introduction)') + '</h3><p>' + L('This topic covers <b>' + tEn + '</b> completely—from hydrostatics and fluid dynamics to JEE Advanced surface tension & viscosity.', 'इस टॉपिक में <b>' + tHi + '</b> की पूरी अवधारणा—द्रवस्थैतिकी व गतिकी से लेकर JEE Advanced पृष्ठ तनाव व श्यानता प्रश्नों तक—शामिल है।') + '</p>';
      out += '<h3>2. ' + L('Basic Concept — From Scratch', 'Basic Concept – बिल्कुल शुरुआत से') + '</h3>' + orig;
      out += '<div class="def-box"><b>📘 3. ' + L('Definition & Key Terms', 'Definition और महत्वपूर्ण Terms') + ':</b> ' + L(info.defEn, info.defHi) + '</div>';
      out += '<h3>4. ' + L('Physical Meaning — What Really Happens', 'Physical Meaning – असल में क्या हो रहा है') + '</h3><p>' + L(info.physEn, info.physHi) + '</p>';
      out += '<h3>5. ' + L('Types / Classification', 'सभी प्रकार (Types / Classification)') + '</h3><ul><li>' + L('Hydrostatic, Laminar vs Turbulent Flow, and Interfacial/Capillary regimes in ' + title + '.', title + ' में द्रवस्थैतिक, स्तरीय बनाम विक्षुब्ध प्रवाह और केशिका/पृष्ठ तनाव प्रकार।') + '</li></ul>';
      out += '<h3>6. ' + L('All Necessary Formulas', 'सभी जरूरी Formulas') + '</h3><div class="fbox">' + info.fx.map(function (f) { return '<div class="frow"><div class="fl">' + L(f[0], f[1]) + '</div><div class="fx">' + f[2] + '</div></div>'; }).join('') + '</div>';
      out += '<h3>7. ' + L('Formula Derivation — Step by Step', 'Formula की Derivation – Step by Step') + '</h3><ol><li>' + L(info.derivEn, info.derivHi) + '</li></ol>';
      out += '<h3>8. ' + L('Rules & Conditions', 'सभी नियम और Conditions') + '</h3><ul><li>' + L(info.rulesEn, info.rulesHi) + '</li><li>' + L(getStep3bEnrich(tEn).cEn, getStep3bEnrich(tEn).cHi) + '</li></ul>';
      out += '<h3>9. ' + L('2D Diagrams & Graphs', '2D Diagrams और Graphs') + '</h3><p>' + L('Use the interactive Bernoulli / Fluid diagram below to adjust parameters and observe pressure–speed changes.', 'नीचे दिए गए इंटरैक्टिव द्रव गतिकी सिमुलेटर / आरेख में स्लाइडर चलाकर वेग व दाब बदलाव देखें।') + '</p><div class="slot-2d"></div>';
      if (use3D) out += '<h3>10. ' + L('3D Model / Animation', '3D Model / Animation') + '</h3><p>' + L('Explore the interactive 3D fluid flow / capillary model below.', 'नीचे दिए गए 3D मॉडल में द्रव प्रवाह / केशिका संरचना देखें।') + '</p><div class="slot-3d"></div>';
      out += '<h3>11. ' + L('Solved Examples — Easy to Hard', 'Solved Examples – आसान से कठिन') + '</h3><article class="ex"><div class="exh"><b>' + L('Hard Solved Example', 'कठिन हल किया गया उदाहरण') + '</b><span class="pill">JEE Advanced / Olympiad</span></div><div class="exq">' + L(info.qEn, info.qHi) + '</div><div class="sol-l">' + L('Solution', 'हल') + '</div><div class="exa">' + L(info.sEn, info.sHi) + '</div></article>';
      out += '<h3>12. ' + L('Question Solving Methods', 'अलग-अलग Question Solving Methods') + '</h3><ol><li>' + L('Balance pressure along equal horizontal levels in static fluid, or apply Continuity + Bernoulli along a streamline.', 'स्थिर द्रव में समान क्षैतिज स्तर पर दाब बराबर करें, या धारा-रेखा पर सातत्य + बरनौली समीकरण लगाएँ।') + '</li></ol>';
      out += '<h3>13. ' + L('Special Cases & Short Tricks', 'Special Cases और Short Tricks') + '</h3><ul><li>' + L(info.trickEn, info.trickHi) + '</li><li>' + L(getStep3bEnrich(tEn).sEn, getStep3bEnrich(tEn).sHi) + '</li></ul>';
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
      l1En = 'Find the gauge pressure at a depth of 20 m in water (ρ = 1000 kg/m³, g = 10 m/s²).'; l1Hi = 'पानी में 20 m गहराई पर गेज दाब ज्ञात करें।'; l1sEn = 'P_gauge = ρgh = 1000 × 10 × 20 = 2 × 10⁵ Pa.'; l1sHi = 'P_gauge = ρgh = 1000 × 10 × 20 = 2 × 10⁵ Pa.';
      l2En = 'Find the excess pressure inside a soap bubble of radius 2 mm (T = 0.03 N/m).'; l2Hi = '2 mm त्रिज्या के साबुन के बुलबुले के भीतर अतिरिक्त दाब ज्ञात करें (T = 0.03 N/m)।'; l2sEn = 'ΔP = 4T/r = 4(0.03)/0.002 = 60 Pa.'; l2sHi = 'ΔP = 4T/r = 4(0.03)/0.002 = 60 Pa.';
      l3En = '[JEE Main] A cylindrical vessel of height H and cross-section A is filled with water up to height H. A small hole of area a (a ≪ A) is punched at the bottom. Find the time taken for the water level to drop from H to H/4.'; l3Hi = '[JEE Main] H ऊँचाई व A क्षेत्रफल का बेलनाकार पात्र पानी से भरा है। तली में छोटा छेद (क्षेत्रफल a ≪ A) करने पर जल स्तर H से H/4 तक गिरने का समय ज्ञात करें।'; l3sEn = 't = (A/a)√(2/g)(√H − √(H/4)) = (A/a)√(2/g)(√H/2) = (A/a)√(H / (2g)).'; l3sHi = 't = (A/a)√(2/g)(√H − √(H/4)) = (A/a)√(2/g)(√H/2) = (A/a)√(H / (2g)).';
      l5En = '[Olympiad / Irodov] A vertical U-tube of uniform cross-section has both arms open to air and contains a liquid column of total length L. If the liquid is displaced slightly by x and released, prove it executes SHM and find its time period; also find the radius of the meniscus when two immiscible liquids of densities ρ₁, ρ₂ sit in a rotating U-tube.'; l5Hi = '[Olympiad / Irodov] समरूप अनुप्रस्थ काट की ऊर्ध्वाधर U-नली में L लंबाई का द्रव भरा है। इसे थोड़ा x विस्थापित कर छोड़ने पर आवर्तकाल ज्ञात करें।'; l5sEn = 'Restoring force for displacement x (level difference 2x): F = −(2x A ρ)g, total mass M = ρ A L ⇒ a = −(2g/L)x ⇒ T = 2π √(L / (2g))!'; l5sHi = 'Restoring force for displacement x (level difference 2x): F = −(2x A ρ)g, total mass M = ρ A L ⇒ a = −(2g/L)x ⇒ T = 2π √(L / (2g))!';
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

    return { h: sec.h, dg: info.dgOverride || sec.dg || null, d3: use3D ? info.d3Key : null, cap: sec.cap || { en: tEn, hi: tHi }, cap3: use3D ? (sec.cap || { en: tEn, hi: tHi }) : null, body: { en: buildBody(false), hi: buildBody(true) } };
  }

  var ch9 = CH.filter(function (c) { return c.id === 'physics-mechanical-fluids'; })[0];
  if (ch9 && Array.isArray(ch9.sections)) ch9.sections = ch9.sections.map(upgradeSection);
})();
