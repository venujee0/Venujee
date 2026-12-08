(function () {
  'use strict';
  var CH = window.VENU_CHAPTERS_DATA || (window.VENU_CHAPTERS_DATA = []);
  var B = function (en, hi) { return { en: en, hi: hi }; };
  var hasId = function (id) { return CH.some(function (c) { return c.id === id; }); };

  // Ensure Class 11 Physics Ch 0 has notes array if missing
  var p0 = CH.filter(function (c) { return c.id === 'physics-basic-mathematics'; })[0];
  if (p0 && !p0.notes) {
    p0.notes = [
      B('Angles in calculus formulas (sinθ ≈ θ, d/dx sinx = cosx) must ALWAYS be in radians.', 'कलन के सूत्रों (sinθ ≈ θ, d/dx sinx = cosx) में कोण हमेशा रेडियन में होना चाहिए।'),
      B('Conservative force F = −dU/dx: equilibrium occurs where dU/dx = 0 (minimum U = stable).', 'संरक्षी बल F = −dU/dx: साम्यावस्था dU/dx = 0 पर होती है (न्यूनतम U = स्थायी)।')
    ];
  }

  function addChapter(ch) {
    if (!hasId(ch.id)) CH.push(ch);
  }

  // 1. Class 11 Chemistry — Chapter 0
  addChapter({
    id: 'chemistry-basic-foundation-11',
    cls: 11,
    subject: 'chemistry',
    ord: 0,
    title: B('0. Basic Chemistry Bridge: Units, Log & Stoichiometry', '0. रसायन आधार: मात्रक, लॉग एवं स्टॉइकियोमेट्री'),
    blurb: B('Essential SI conversions, logarithm shortcuts, significant figures and mole-ratio basics before Class 11 Chemistry.', 'कक्षा 11 रसायन से पहले आवश्यक SI रूपांतरण, लॉग शॉर्टकट, सार्थक अंक और मोल-अनुपात।'),
    sections: [
      {
        h: B('0.1 SI Units, Gas Constant R & Energy Conversions', '0.1 SI मात्रक, गैस नियतांक R एवं ऊर्जा रूपांतरण'),
        p: B('1 L·atm = 101.3 J, 1 cal = 4.184 J, 1 eV = 1.602×10⁻¹⁹ J. Use R = 0.0821 L·atm/(mol·K) for PV=nRT in litres/atm and R = 8.314 J/(mol·K) for energy/thermodynamics.', '1 L·atm = 101.3 J, 1 cal = 4.184 J। PV=nRT में लीटर-atm के लिए R = 0.0821 और ऊर्जा/ऊष्मागतिकी के लिए R = 8.314 J/(mol·K) प्रयोग करें।')
      },
      {
        h: B('0.2 Logarithm Shortcuts for pH & Kinetics', '0.2 pH और बलगतिकी के लिए लघुगणक शॉर्टकट'),
        p: B('Remember log₁₀2 ≈ 0.3010, log₁₀3 ≈ 0.4771, log₁₀5 ≈ 0.6990, log₁₀7 ≈ 0.8451 and ln(x) = 2.303 log₁₀(x).', 'मुख्य मान: log₁₀2 ≈ 0.301, log₁₀3 ≈ 0.477, log₁₀5 ≈ 0.699, और ln(x) = 2.303 log₁₀(x)।')
      }
    ],
    formulas: [
      { l: B('Moles & Particles', 'मोल एवं कण'), f: B('n = m/M = N/Nₐ = V_STP / 22.4 L', 'n = m/M = N/Nₐ = V_STP / 22.4 L') },
      { l: B('Natural Log Conversion', 'प्राकृतिक लॉग रूपांतरण'), f: B('ln(x) = 2.303 log₁₀(x) ; log(ab) = log a + log b', 'ln(x) = 2.303 log₁₀(x) ; log(ab) = log a + log b') },
      { l: B('Gas Constant Values', 'गैस नियतांक R'), f: B('R = 8.314 J/(mol·K) = 0.0821 L·atm/(mol·K) = 2 cal/(mol·K)', 'R = 8.314 J/(mol·K) = 0.0821 L·atm/(mol·K) = 2 cal/(mol·K)') }
    ],
    examples: [
      {
        q: B('Convert 2 L·atm work into Joules and calories.', '2 L·atm कार्य को जूल और कैलोरी में बदलें।'),
        a: B('W = 2 × 101.3 J = 202.6 J ≈ 48.4 cal.', 'W = 2 × 101.3 J = 202.6 J ≈ 48.4 cal।')
      }
    ],
    notes: [
      B('Always match units of R with pressure and volume units before substituting in PV = nRT.', 'PV = nRT में मान रखने से पहले R के मात्रक P और V से मिलाएँ।')
    ]
  });

  // 2. Class 11 Maths — Chapter 0
  addChapter({
    id: 'maths-basic-foundation-11',
    cls: 11,
    subject: 'maths',
    ord: 0,
    title: B('0. Basic Mathematics: Wavy Curve, Modulus & Logarithms', '0. मूल गणित: वेवी कर्व, मापांक एवं लघुगणक'),
    blurb: B('Core JEE toolkit: intervals, wavy-curve method for rational inequalities, |x| equations and logarithm laws.', 'JEE का आधार टूलकिट: अंतराल, परिमेय असमिकाओं की वेवी कर्व विधि, |x| समीकरण और लॉग नियम।'),
    sections: [
      {
        h: B('0.1 Wavy Curve Method (Sign Scheme)', '0.1 वेवी कर्व विधि (चिह्न योजना)'),
        p: B('Factorise numerator and denominator into linear factors (x − aᵢ)ⁿⁱ, mark critical points on the number line, start with (+) on the far right, and flip sign only across odd-power roots.', 'अंश और हर को रैखिक गुणनखंडों (x − aᵢ)ⁿⁱ में तोड़ें, संख्या रेखा पर क्रांतिक बिंदु रखें, दाईं ओर से (+) से शुरू करें और केवल विषम घात पर चिह्न बदलें।')
      },
      {
        h: B('0.2 Modulus & Logarithm Properties', '0.2 मापांक और लघुगणक के गुणधर्म'),
        p: B('|x| = x (x ≥ 0), −x (x < 0). For log_a(b) to be defined: b > 0, a > 0, a ≠ 1.', '|x| = x (x ≥ 0), −x (x < 0)। log_a(b) के परिभाषित होने के लिए b > 0, a > 0, a ≠ 1 आवश्यक है।')
      }
    ],
    formulas: [
      { l: B('Modulus Inequality', 'मापांक असमिका'), f: B('|x − a| ≤ r ⇔ a − r ≤ x ≤ a + r', '|x − a| ≤ r ⇔ a − r ≤ x ≤ a + r') },
      { l: B('Logarithm Base Change', 'आधार परिवर्तन सूत्र'), f: B('log_a(b) = log_c(b) / log_c(a) ; a^(log_a x) = x', 'log_a(b) = log_c(b) / log_c(a) ; a^(log_a x) = x') },
      { l: B('AM–GM Basic Inequality', 'AM–GM मूल असमिका'), f: B('(a + b)/2 ≥ √(ab) for a, b > 0', 'a, b > 0 के लिए (a + b)/2 ≥ √(ab)') }
    ],
    examples: [
      {
        q: B('Solve (x − 1)(x − 3) / (x − 2) ≥ 0.', '(x − 1)(x − 3) / (x − 2) ≥ 0 हल करें।'),
        a: B('Critical points 1, 2 (excluded), 3. By wavy curve: x ∈ [1, 2) ∪ [3, ∞).', 'क्रांतिक बिंदु 1, 2 (वर्जित), 3। वेवी कर्व से: x ∈ [1, 2) ∪ [3, ∞)।')
      }
    ],
    notes: [
      B('Never include denominator roots in the final solution interval for ≥ or ≤ inequalities.', '≥ या ≤ असमिकाओं में हर (denominator) के मूल कभी उत्तर में शामिल न करें।')
    ]
  });

  // 3. Class 12 Physics — Chapter 0
  addChapter({
    id: 'physics-basic-bridge-12',
    cls: 12,
    subject: 'physics',
    ord: 0,
    title: B('0. Basic Physics & Vector-Calculus Bridge (Class 12)', '0. कक्षा 12 भौतिकी आधार: सदिश, कलन एवं सममिति'),
    blurb: B('Essential Class 11 vectors, Gauss surface symmetry, line/surface integrals, potential gradient and AC phasor basics.', 'कक्षा 12 से पहले आवश्यक सदिश, गॉस सममिति, समाकलन, विभव प्रवणता और AC फेज़र आधार।'),
    sections: [
      {
        h: B('0.1 Vector Symmetry & Flux Integrals', '0.1 सदिश सममिति एवं फ्लक्स समाकलन'),
        p: B('Electric/magnetic flux uses dot product Φ = ∫ E⃗·dA⃗ = ∫ E dA cosθ. Choose spherical, cylindrical or pillbox Gaussian surfaces where E is parallel or perpendicular to dA⃗.', 'फ्लक्स Φ = ∫ E⃗·dA⃗ = ∫ E dA cosθ। गॉस नियम में गोलीय, बेलनाकार या पिलबॉक्स सतह सममिति के अनुसार चुनें।')
      },
      {
        h: B('0.2 Potential Gradient & RC/LR Exponentials', '0.2 विभव प्रवणता एवं RC/LR चरघातांकी'),
        p: B('E⃗ = −∇V relates scalar potential to vector field. Transient circuits follow x(t) = x_∞ + (x₀ − x_∞)e^(−t/τ).', 'E⃗ = −∇V विभव से क्षेत्र देता है। क्षणिक परिपथ x(t) = x_∞ + (x₀ − x_∞)e^(−t/τ) का पालन करते हैं।')
      }
    ],
    formulas: [
      { l: B('Potential–Field Relation', 'विभव–क्षेत्र संबंध'), f: B('E⃗ = −(∂V/∂x î + ∂V/∂y ĵ + ∂V/∂z k̂) ; ΔV = −∫ E⃗·dr⃗', 'E⃗ = −(∂V/∂x î + ∂V/∂y ĵ + ∂V/∂z k̂) ; ΔV = −∫ E⃗·dr⃗') },
      { l: B('Universal Transient Formula', 'सार्वत्रिक क्षणिक सूत्र'), f: B('q(t) or I(t) = X_steady + (X_initial − X_steady)e^(−t/τ)', 'q(t) या I(t) = X_steady + (X_initial − X_steady)e^(−t/τ)') },
      { l: B('AC Phasor Addition', 'AC फेज़र योग'), f: B('V_net = √(V_R² + (V_L − V_C)²) ; tanφ = (X_L − X_C)/R', 'V_net = √(V_R² + (V_L − V_C)²) ; tanφ = (X_L − X_C)/R') }
    ],
    examples: [
      {
        q: B('Find E⃗ if V(x,y) = 3x² − 2y volts at (1, 2).', 'यदि V(x,y) = 3x² − 2y वोल्ट है, तो (1, 2) पर E⃗ ज्ञात करें।'),
        a: B('E_x = −∂V/∂x = −6x = −6 V/m, E_y = −∂V/∂y = +2 V/m ⇒ E⃗ = −6î + 2ĵ V/m.', 'E_x = −6x = −6 V/m, E_y = +2 V/m ⇒ E⃗ = −6î + 2ĵ V/m।')
      }
    ],
    notes: [
      B('τ = R_eq C for RC circuits and τ = L / R_eq for LR circuits (with battery shorted).', 'RC के लिए τ = R_eq C और LR के लिए τ = L / R_eq (बैटरी को शॉर्ट करके) लें।')
    ]
  });

  // 4. Class 12 Chemistry — Chapter 0
  addChapter({
    id: 'chemistry-basic-bridge-12',
    cls: 12,
    subject: 'chemistry',
    ord: 0,
    title: B('0. Basic Chemistry Bridge: Mole, Redox & GOC Recap (Class 12)', '0. कक्षा 12 रसायन आधार: मोल, रेडॉक्स एवं GOC पुनरावलोकन'),
    blurb: B('Quick Class 11 bridge for Class 12: Normality/Molarity, n-factor, Gibbs energy–EMF link and +I/−I, +M/−M effects.', 'कक्षा 12 के लिए त्वरित आधार: नॉर्मलता/मोलरता, n-फैक्टर, ΔG°–EMF संबंध और +I/−I, +M/−M प्रभाव।'),
    sections: [
      {
        h: B('0.1 Equivalent Concept, n-Factor & Electrochemistry', '0.1 तुल्यांकी अवधारणा, n-फैक्टर एवं वैद्युत रसायन'),
        p: B('Normality N = Molarity × n-factor. In Nernst equation at 298 K, 2.303RT/F ≈ 0.0591 V.', 'नॉर्मलता N = मोलरता × n-फैक्टर। 298 K पर नर्नस्ट समीकरण में 2.303RT/F ≈ 0.0591 V होता है।')
      },
      {
        h: B('0.2 GOC Electronic Effects for Class 12 Organic', '0.2 कक्षा 12 कार्बनिक रसायन के लिए GOC इलेक्ट्रॉनिक प्रभाव'),
        p: B('Carbocation & radical stability: +M > +H (hyperconjugation) > +I. Carbanion stability is opposite (−M > −I).', 'कार्बोधनायन स्थायित्व: +M > +H > +I। कार्बऋणायन स्थायित्व इसके विपरीत (−M > −I) होता है।')
      }
    ],
    formulas: [
      { l: B('Molarity & Normality', 'मोलरता एवं नॉर्मलता'), f: B('N = M × n-factor ; M₁V₁ = M₂V₂ (dilution)', 'N = M × n-फैक्टर ; M₁V₁ = M₂V₂ (तनुकरण)') },
      { l: B('Thermodynamics–EMF Link', 'ऊष्मागतिकी–EMF संबंध'), f: B('ΔG° = −nFE°_cell = −2.303 RT log₁₀ K', 'ΔG° = −nFE°_cell = −2.303 RT log₁₀ K') }
    ],
    examples: [
      {
        q: B('What is the n-factor of KMnO₄ in acidic medium (MnO₄⁻ → Mn²⁺)?', 'अम्लीय माध्यम में KMnO₄ (MnO₄⁻ → Mn²⁺) का n-फैक्टर क्या है?'),
        a: B('Mn changes from +7 to +2, so change in oxidation state = 5 ⇒ n-factor = 5.', 'Mn +7 से +2 में बदलता है, अतः ऑक्सीकरण अवस्था परिवर्तन = 5 ⇒ n-फैक्टर = 5।')
      }
    ],
    notes: [
      B('Always check whether log₁₀ or ln is used in Arrhenius, First-Order Kinetics and Nernst equations.', 'आर्हीनियस, प्रथम कोटि और नर्नस्ट समीकरण में log₁₀ और ln का ध्यान रखें।')
    ]
  });

  // 5. Class 12 Maths — Chapter 0
  addChapter({
    id: 'maths-basic-bridge-12',
    cls: 12,
    subject: 'maths',
    ord: 0,
    title: B('0. Basic Maths Bridge: Functions, Trig & Calculus Recap (Class 12)', '0. कक्षा 12 गणित आधार: फलन, त्रिकोणमिति एवं कलन पुनरावलोकन'),
    blurb: B('Class 11 essentials required for Class 12: domain/range, compound-angle trig formulas, standard limits and derivatives.', 'कक्षा 12 गणित के लिए आवश्यक कक्षा 11 आधार: प्रांत/परिसर, त्रिकोणमितीय सूत्र, सीमाएँ और अवकलज।'),
    sections: [
      {
        h: B('0.1 Trigonometry Transformations & Domain Rules', '0.1 त्रिकोणमिति रूपांतरण एवं प्रांत नियम'),
        p: B('Keep sin2θ, cos2θ, 1±cosθ = 2cos²(θ/2) / 2sin²(θ/2) ready for Inverse Trig, Integrals and Differential Equations.', 'प्रतिलोम त्रिकोणमिति और समाकलन के लिए 1+cosθ = 2cos²(θ/2) और 1−cosθ = 2sin²(θ/2) तुरंत याद रखें।')
      },
      {
        h: B('0.2 Standard Differentiation & Integration Bridge', '0.2 मानक अवकलन एवं समाकलन आधार'),
        p: B('Chain rule, product/quotient rules and substitution form the backbone of Class 12 Continuity, AOD and Integrals.', 'श्रृंखला नियम और प्रतिस्थापन कक्षा 12 के अवकलनीयता, AOD और समाकलन की रीढ़ हैं।')
      }
    ],
    formulas: [
      { l: B('Half-Angle Identities', 'अर्ध-कोण सर्वसमिकाएँ'), f: B('1 + cos2θ = 2cos²θ ; 1 − cos2θ = 2sin²θ ; sin2θ = 2tanθ/(1+tan²θ)', '1 + cos2θ = 2cos²θ ; 1 − cos2θ = 2sin²θ') },
      { l: B('Key Limits', 'मुख्य सीमाएँ'), f: B('lim(x→0) sinx/x = 1 ; lim(x→0) (eˣ−1)/x = 1 ; lim(x→0) (1+x)^(1/x) = e', 'lim(x→0) sinx/x = 1 ; lim(x→0) (eˣ−1)/x = 1') }
    ],
    examples: [
      {
        q: B('Simplify √(1 − cos 2x) for x ∈ (0, π).', 'x ∈ (0, π) के लिए √(1 − cos 2x) को सरल करें।'),
        a: B('√(2 sin²x) = √2 |sin x| = √2 sin x (since sin x > 0 on (0, π)).', '√(2 sin²x) = √2 |sin x| = √2 sin x (चूँकि (0, π) पर sin x > 0)।')
      }
    ],
    notes: [
      B('Never forget modulus: √(x²) = |x|, NOT x.', 'हमेशा ध्यान रखें: √(x²) = |x| होता है, केवल x नहीं।')
    ]
  });
})();
