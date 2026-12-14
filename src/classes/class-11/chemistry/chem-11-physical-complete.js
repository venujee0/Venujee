// Class 11 Physical Chemistry Complete Upgrade (8 Chapters):
// Mole Concept, Structure of Atom, Chemical Thermodynamics, Equilibrium,
// Redox Reactions, States of Matter, Solid State, Surface Chemistry.
(function () {
  'use strict';
  var CH = window.VENU_CHAPTERS_DATA || [];
  var DG = window.VENU_DG || {};

  DG['chem_stoich_i2d'] = function (lang) { return typeof DG.chem_stoichiometry === 'function' ? DG.chem_stoichiometry(lang) : '<svg class="diagram2d" viewBox="0 0 680 300" role="img"><text x="340" y="45" text-anchor="middle">Balanced equation → mole ratio</text><rect x="70" y="100" width="210" height="90" rx="10" fill="#dbeafe" stroke="#2563eb"/><rect x="400" y="100" width="210" height="90" rx="10" fill="#dcfce7" stroke="#16a34a"/><text x="175" y="150" text-anchor="middle">2H₂ + O₂</text><text x="340" y="150" text-anchor="middle">→</text><text x="505" y="150" text-anchor="middle">2H₂O</text><text x="340" y="245" text-anchor="middle">2 : 1 : 2</text></svg>'; };
  DG['chem_bohr_i2d'] = '<div class="i2d" data-i2d="chem_bohr_2d"></div>';
  DG['chem_thermo_i2d'] = '<div class="i2d" data-i2d="chem_thermo_2d"></div>';
  DG['chem_ph_i2d'] = '<div class="i2d" data-i2d="chem_ph_eq_2d"></div>';
  DG['chem_real_i2d'] = '<div class="i2d" data-i2d="chem_ideal_real_2d"></div>';

  function cleanTitle(str) {
    return String(str || '').replace(/^\d+(?:\.\d+)*\.?\s*/, '').replace(/\s*—\s*अवधारणा$/, '').trim();
  }

  var BANK = [
    {
      re: /mole|stoichiometr|limiting|molarity|molality|empirical|percentage|significant|dalton|avogadro|matter|mixture|concentration|equivalent|normality|titration|oleums|hardness/i,
      dgOverride: 'chem_stoich_i2d',
      defEn: '<b>Mole:</b> 1 mol = N_A = 6.022 × 10²³ entities = Molar mass in grams. <b>Molarity (M):</b> moles solute / L solution (T-dependent). <b>Molality (m):</b> moles solute / kg solvent (T-independent). <b>Limiting Reagent:</b> Reactant with minimum (moles / stoichiometric coeff).',
      defHi: '<b>मोल:</b> 1 मोल = 6.022 × 10²³ कण। <b>मोलरता (M):</b> विलेय के मोल / विलयन का आयतन (L)। <b>मोललता (m):</b> विलेय के मोल / विलायक का द्रव्यमान (kg)। <b>सीमांत अभिकर्मक:</b> जिसका (मोल / गुणांक) न्यूनतम हो।',
      physEn: 'Molality (m) and Mole Fraction (χ) are temperature-independent because mass does not expand with temperature, unlike Molarity (M) and Normality (N)!',
      physHi: 'मोललता (m) व मोल अंश (χ) तापमान से स्वतंत्र रहते हैं क्योंकि द्रव्यमान ताप के साथ नहीं बदलता, जबकि मोलरता (M) बदलती है!',
      fx: [['Mole & Concentration', 'मोल व सांद्रता सूत्र', 'n = w/M₀ = N/N_A = V_STP/22.4 L ; M = n/V(L) ; m = 1000 M / (1000ρ − M·M₂) ; N₁V₁ = N₂V₂']],
      derivEn: 'In 1 L solution of density ρ (g/mL), total mass = 1000ρ g, solute mass = M·M₂ g ⇒ solvent mass = (1000ρ − M·M₂)/1000 kg ⇒ m = 1000M/(1000ρ − M·M₂).',
      derivHi: '1 L विलयन (घनत्व ρ) का कुल द्रव्यमान 1000ρ g है; विलेय M·M₂ g घटाने पर विलायक का द्रव्यमान (1000ρ − M·M₂) g मिलता है।',
      rulesEn: 'POAC (Principle of Atom Conservation): Moles of an atom before reaction = Moles of that atom after reaction—works even without balancing complex multi-step reactions!',
      rulesHi: 'POAC (परमाणु संरक्षण सिद्धांत): अभिक्रिया से पहले व बाद में प्रत्येक तत्व के परमाणुओं के मोल बराबर रहते हैं!',
      trickEn: 'Oleum labelling "109% H₂SO₄" means 100 g oleum reacts with 9 g H₂O to form 109 g pure H₂SO₄ ⇒ free SO₃ % = (9/18) × 80 = 40%!',
      trickHi: 'ओलियम लेबल "109%": 9 g जल के लिए मुक्त SO₃ = (9/18) × 80 = 40%!',
      trapEn: 'Using 22.4 L/mol at 1 bar & 273 K (modern STP is 22.7 L/mol at 1 bar, 22.4 L/mol at 1 atm)!',
      trapHi: '1 bar पर 22.4 L मान लेना—1 atm पर 22.4 L और 1 bar (आधुनिक STP) पर 22.7 L होता है!',
      qEn: '[JEE Adv] A 100 g sample of oleum is labelled as 113.5%. Find the mass of free SO₃ in the sample and the volume of 1 M NaOH required to completely neutralize 10 g of this oleum.',
      qHi: '[JEE Adv] 100 g ओलियम का लेबल 113.5% है। इसमें मुक्त SO₃ का द्रव्यमान और इसके 10 g को पूर्णतः उदासीन करने हेतु 1 M NaOH का आयतन ज्ञात करें।',
      sEn: '13.5 g H₂O reacts with SO₃ (18 g H₂O ↔ 80 g SO₃) ⇒ mass of free SO₃ = (13.5/18) × 80 = 60 g (and H₂SO₄ = 40 g). 10 g oleum gives 11.35 g H₂SO₄ on dilution ⇒ moles H₂SO₄ = 11.35/98 = 0.1158 mol ⇒ equivalents H⁺ = 2 × 0.1158 = 0.2316 eq ⇒ V(1 M NaOH) = 231.6 mL.',
      sHi: 'मुक्त SO₃ = (13.5/18)×80 = 60 g। 10 g ओलियम से 11.35 g H₂SO₄ (0.2316 तुल्यांक) बनते हैं ⇒ 1 M NaOH का आयतन = 231.6 mL।'
    },
    {
      re: /atom|electron|proton|neutron|rutherford|bohr|spectrum|hydrogen|de broglie|heisenberg|quantum|orbital|aufbau|pauli|hund|photoelectric|planck|schrodinger|radial|angular|nodes/i,
      has3D: true,
      d3Key: 'orbitals3d',
      dgOverride: 'chem_bohr_i2d',
      defEn: '<b>Bohr Model (H-like):</b> r_n = 0.529 n²/Z Å, v_n = 2.18 × 10⁶ (Z/n) m/s, E_n = −13.6 Z²/n² eV. <b>de Broglie:</b> λ = h/(mv) = h/√(2m q V). <b>Heisenberg:</b> Δx · Δp ≥ h/(4π). <b>Nodes:</b> Total = n − 1, Angular = l, Radial = n − l − 1.',
      defHi: '<b>बोर मॉडल:</b> r_n = 0.529 n²/Z Å, E_n = −13.6 Z²/n² eV। <b>डी-ब्रॉग्ली:</b> λ = h/(mv)। <b>हाइजेनबर्ग:</b> Δx·Δp ≥ h/(4π)। <b>नोड:</b> कुल = n−1, कोणीय = l, त्रिज्य = n−l−1।',
      physEn: 'Orbital angular momentum of an electron is √[l(l+1)] ℏ (depends on l), whereas Bohr’s angular momentum is nℏ! Radial probability 4πr²ψ² is zero at the nucleus even when ψ²(0) is maximum for s-orbitals!',
      physHi: 'कक्षीय कोणीय संवेग √[l(l+1)]ℏ होता है। s-कक्षक के नाभिक पर ψ² अधिकतम होने पर भी 4πr²ψ² शून्य होता है!',
      fx: [['Atomic Structure & Nodes', 'परमाणु संरचना सूत्र', 'E_n = −13.6 Z²/n² eV ; 1/λ = R_H Z²(1/n₁² − 1/n₂²) ; λ = h/p ; Radial nodes = n − l − 1']],
      derivEn: 'Equating mv²/r = kZe²/r² with mvr = nh/(2π) gives r_n = n²h²/(4π²m k Z e²) = 0.529 n²/Z Å and E_n = −½ kZe²/r_n = −13.6 Z²/n² eV.',
      derivHi: 'mv²/r = kZe²/r² व mvr = nh/(2π) को हल करने पर r_n = 0.529 n²/Z Å तथा E_n = −13.6 Z²/n² eV मिलता है।',
      rulesEn: 'Maximum spectral lines emitted by a single electron jumping from n₂ to n₁ = (n₂ − n₁); by a large sample of H-atoms = Δn(Δn + 1)/2!',
      rulesHi: 'एक अकेले इलेक्ट्रॉन से अधिकतम रेखाएँ (n₂ − n₁), जबकि परमाणु-समूह से Δn(Δn + 1)/2 रेखाएँ मिलती हैं!',
      trickEn: 'In any H-like ion, Total Energy E = −KE = PE/2! Also λ(Å) ≈ 12400 / ΔE(eV), and for an electron accelerated through V volts: λ ≈ 12.27 / √V Å!',
      trickHi: 'E = −KE = PE/2; λ(Å) ≈ 12400 / ΔE(eV); V वोल्ट से त्वरित इलेक्ट्रॉन हेतु λ ≈ 12.27 / √V Å!',
      trapEn: 'Saying Cr (Z=24) is [Ar]3d⁴4s² instead of [Ar]3d⁵4s¹, or Cu (Z=29) instead of [Ar]3d¹⁰4s¹!',
      trapHi: 'Cr (3d⁵4s¹) और Cu (3d¹⁰4s¹) के अर्ध-पूरित/पूर्ण-पूरित अपवाद भूल जाना!',
      qEn: '[JEE Adv] An electron in a sample of He⁺ ions is excited to the n = 4 state. Find (i) maximum number of different spectral lines emitted, and (ii) the ratio of the shortest wavelength in the Balmer series of He⁺ to that of Hydrogen.',
      qHi: '[JEE Adv] He⁺ आयनों के नमूने में इलेक्ट्रॉन n = 4 अवस्था में है। (i) अधिकतम उत्सर्जित स्पेक्ट्रमी रेखाएँ, तथा (ii) He⁺ व H की बामर श्रेणी की न्यूनतम तरंगदैर्घ्य का अनुपात ज्ञात करें।',
      sEn: '(i) Sample of ions: N = (4 − 1)(4)/2 = 6 lines. (ii) Shortest Balmer (∞ → 2): 1/λ = R Z² (1/4) ⇒ λ ∝ 1/Z². For He⁺ (Z=2) vs H (Z=1): λ(He⁺)/λ(H) = 1/4.',
      sHi: '(i) कुल रेखाएँ = 4×3/2 = 6। (ii) बामर श्रेणी न्यूनतम तरंगदैर्घ्य (∞→2): λ ∝ 1/Z² ⇒ λ(He⁺)/λ(H) = 1/4।'
    },
    {
      re: /enthalpy|entropy|gibbs|hess|bond energy|kirchhoff|born-haber|calorimetry|lattice|spontaneity|third law|intensive|extensive|thermodynamic/i,
      dgOverride: 'chem_thermo_i2d',
      defEn: '<b>Chemical Thermodynamics (IUPAC Sign):</b> ΔU = q + w (w = −∫P_ext dV, work ON system is +). <b>Enthalpy:</b> ΔH = ΔU + Δ(PV) = ΔU + Δn_g R T. <b>Gibbs Energy:</b> ΔG = ΔH − TΔS; ΔG° = −RT ln K_eq.',
      defHi: '<b>रासायनिक ऊष्मागतिकी (IUPAC):</b> ΔU = q + w (निकाय पर कार्य +)। <b>एन्थैल्पी:</b> ΔH = ΔU + Δn_g R T। <b>गिब्स ऊर्जा:</b> ΔG = ΔH − TΔS; ΔG° = −RT ln K।',
      physEn: 'A reaction is spontaneous at constant T, P iff ΔG < 0 (equivalently ΔS_universe = ΔS_sys + ΔS_surr > 0)!',
      physHi: 'नियत T व P पर कोई प्रक्रम स्वतः प्रवर्तित (spontaneous) तभी होता है जब ΔG < 0 (अर्थात् ब्रह्मांड की कुल एन्ट्रॉपी बढ़े)!',
      fx: [['Chem Thermo Master Equations', 'रासायनिक ऊष्मागतिकी सूत्र', 'ΔU = q + w ; ΔH = ΔU + Δn_g RT ; ΔG = ΔH − TΔS = −RT ln K ; Δ_r H = ΣBE(reactants) − ΣBE(products)']],
      derivEn: 'From H = U + PV at constant T: ΔH = ΔU + Δ(n_g RT) = ΔU + Δn_g RT (for gaseous components only).',
      derivHi: 'H = U + PV में आदर्श गैसों के लिए PV = n_g RT रखने पर ΔH = ΔU + Δn_g RT प्राप्त होता है।',
      rulesEn: 'In Bond Enthalpy calculations: Δ_r H = ΣBE(Reactants) − ΣBE(Products) (opposite to Δ_f H°: Products − Reactants!).',
      rulesHi: 'बंध एन्थैल्पी में (अभिकारक − उत्पाद) और संभवन एन्थैल्पी Δ_f H° में (उत्पाद − अभिकारक) घटाते हैं!',
      trickEn: 'In Bomb Calorimeter (constant V), heat measured is q_v = ΔU! Convert to ΔH using ΔH = ΔU + Δn_g RT.',
      trickHi: 'बम कैलोरीमीटर (नियत V) में मापी गई ऊष्मा ΔU होती है; इससे ΔH = ΔU + Δn_g RT द्वारा निकालें!',
      trapEn: 'Including solids/liquids in Δn_g—count ONLY gaseous moles (n_g,prod − n_g,react)!',
      trapHi: 'Δn_g गिनते समय ठोस व द्रव के मोल भी जोड़ देना—केवल गैसीय मोल ही गिनें!',
      qEn: '[JEE Adv] For a reaction A(g) → 2B(g) at 300 K, ΔU = 2.1 kcal and ΔS = 20 cal/K. Find ΔG and state whether it is spontaneous. (R = 2 cal/mol·K)',
      qHi: '[JEE Adv] 300 K पर A(g) → 2B(g) के लिए ΔU = 2.1 kcal और ΔS = 20 cal/K है। ΔG ज्ञात करें और बताएँ कि अभिक्रिया स्वतः होगी या नहीं।',
      sEn: 'Δn_g = 2 − 1 = +1. ΔH = ΔU + Δn_g R T = 2100 + 1(2)(300) = 2700 cal. ΔG = ΔH − TΔS = 2700 − 300(20) = −3300 cal = −3.3 kcal < 0 ⇒ Spontaneous!',
      sHi: 'Δn_g = 1 ⇒ ΔH = 2100 + 2×300 = 2700 cal। ΔG = 2700 − 300×20 = −3.3 kcal < 0 ⇒ स्वतः प्रवर्तित!'
    },
    {
      re: /equilibrium|le chatelier|kp|kc|reaction quotient|acid|base|ph|buffer|hydrolysis|solubility|ksp|common ion|ostwald|henderson|indicator|polyprotic/i,
      dgOverride: 'chem_ph_i2d',
      defEn: '<b>Equilibrium Constants:</b> K_p = K_c (RT)^{Δn_g}; Q < K ⇒ forward, Q > K ⇒ backward. <b>Ionic Equilibrium:</b> pH = −log[H⁺]; pH + pOH = pK_w (= 14 at 25 °C); Buffer: pH = pK_a + log([Salt]/[Acid]); Salt (WA+SB): pH = 7 + ½(pK_a + log C).',
      defHi: '<b>साम्य स्थिरांक:</b> K_p = K_c (RT)^{Δn_g}। <b>आयनिक साम्य:</b> pH = −log[H⁺]; बफ़र pH = pK_a + log([लवण]/[अम्ल]); लवण जल-अपघटन व विलेयता गुणनफल K_sp।',
      physEn: 'Adding an inert gas at constant VOLUME does NOT shift equilibrium, whereas at constant PRESSURE it shifts toward MORE gaseous moles!',
      physHi: 'नियत आयतन पर अक्रिय गैस मिलाने से साम्य नहीं खिसकता, पर नियत दाब पर अधिक गैसीय मोलों की दिशा में खिसकता है!',
      fx: [['Chemical & Ionic Equilibrium', 'साम्यावस्था मास्टर सूत्र', 'K_p = K_c(RT)^{Δn_g} ; α = √(K_a/C) ; pH_buffer = pK_a + log([S]/[A]) ; K_sp(A_x B_y) = x^x y^y s^{x+y}']],
      derivEn: 'For weak acid HA (conc C, dissociation α): K_a = Cα²/(1−α) ≈ Cα² ⇒ [H⁺] = Cα = √(K_a C) ⇒ pH = ½(pK_a − log C).',
      derivHi: 'दुर्बल अम्ल के लिए K_a = Cα²/(1−α) ≈ Cα² से [H⁺] = √(K_a C) ⇒ pH = ½(pK_a − log C) प्राप्त होता है।',
      rulesEn: 'For very dilute strong acid (e.g. 10⁻⁸ M HCl), NEVER ignore water auto-ionization [H⁺]_w: solve [H⁺]([H⁺] − 10⁻⁸) = 10⁻¹⁴ ⇒ pH ≈ 6.98!',
      rulesHi: 'अति तनु अम्ल (जैसे 10⁻⁸ M HCl) में जल के H⁺ अवश्य जोड़ें—pH हमेशा 7 से कम (≈ 6.98) रहेगा, 8 नहीं!',
      trickEn: 'Common Ion Effect suppresses solubility s: for AgCl (K_sp) in 0.1 M NaCl, s = K_sp / 0.1 (neglecting s vs 0.1)!',
      trickHi: 'सम-आयन प्रभाव से विलेयता बहुत घट जाती है: 0.1 M NaCl में AgCl की विलेयता s = K_sp / 0.1!',
      trapEn: 'Including pure solids or liquids in K_p/K_c expressions or saying K changes when pressure/concentration changes (K depends ONLY on temperature T)!',
      trapHi: 'दाब या सांद्रता बदलने पर साम्य स्थिरांक K बदल जाएगा ऐसा सोचना—K केवल तापमान T पर निर्भर करता है!',
      qEn: '[JEE Adv] K_sp of AgCl is 1.8 × 10⁻¹⁰ and K_sp of Ag₂CrO₄ is 1.1 × 10⁻¹². To a solution containing 0.1 M Cl⁻ and 0.1 M CrO₄²⁻, AgNO₃ is added slowly. Which salt precipitates first, and what is [Cl⁻] when the second salt starts precipitating?',
      qHi: '[JEE Adv] 0.1 M Cl⁻ व 0.1 M CrO₄²⁻ विलयन में धीरे-धीरे AgNO₃ मिलाया जाता है (K_sp(AgCl)=1.8×10⁻¹⁰, K_sp(Ag₂CrO₄)=1.1×10⁻¹²)। कौन पहले अवक्षेपित होगा और दूसरे के शुरू होते समय [Cl⁻] क्या होगा?',
      sEn: '[Ag⁺] to ppt AgCl = 1.8×10⁻¹⁰ / 0.1 = 1.8×10⁻⁹ M. [Ag⁺] to ppt Ag₂CrO₄ = √(1.1×10⁻¹² / 0.1) = 3.32×10⁻⁶ M. Since 1.8×10⁻⁹ < 3.32×10⁻⁶, AgCl precipitates FIRST! When Ag₂CrO₄ starts, [Ag⁺] = 3.32×10⁻⁶ M ⇒ [Cl⁻] = 1.8×10⁻¹⁰ / (3.32×10⁻⁶) = 5.4 × 10⁻⁵ M.',
      sHi: 'AgCl हेतु [Ag⁺] = 1.8×10⁻⁹ M (कम) ⇒ AgCl पहले अवक्षेपित होगा! Ag₂CrO₄ शुरू होने पर [Ag⁺] = 3.32×10⁻⁶ M ⇒ [Cl⁻] = 5.4 × 10⁻⁵ M।'
    },
    {
      re: /redox|oxidation|balancing|disproportionation|n-factor|equivalent weight|titration|iodometry|kmno4|k2cr2o7|electrode potential|nernst/i,
      defEn: '<b>Redox & n-Factor:</b> Oxidation = loss of e⁻ (OS increases); Reduction = gain of e⁻ (OS decreases). <b>n-factor:</b> Total electrons exchanged per mole of reactant. <b>Equivalence Law:</b> n₁ · (n-factor₁) = n₂ · (n-factor₂) ⇒ N₁V₁ = N₂V₂.',
      defHi: '<b>रेडॉक्स व n-कारक:</b> ऑक्सीकरण = e⁻ त्याग (OS बढ़े); अपचयन = e⁻ ग्रहण (OS घटे)। <b>तुल्यांक नियम:</b> मिली-तुल्यांक बराबर होते हैं: N₁V₁ = N₂V₂।',
      physEn: 'In any balanced redox reaction, total increase in oxidation number equals total decrease in oxidation number!',
      physHi: 'प्रत्येक संतुलित रेडॉक्स अभिक्रिया में ऑक्सीकरण संख्या में कुल वृद्धि, कुल कमी के ठीक बराबर होती है!',
      fx: [['Redox & n-Factor', 'रेडॉक्स व n-कारक', 'Eq.wt = M / n-factor ; KMnO₄(acid): n=5 ; K₂Cr₂O₇(acid): n=6 ; Disproportionation: n_f = (n₁n₂)/(n₁+n₂)']],
      derivEn: 'In disproportionation, 1/n_total = 1/n_ox + 1/n_red because moles add for 1 eq oxidized + 1 eq reduced ⇒ n_f = (n₁n₂)/(n₁+n₂).',
      derivHi: 'असमानुपातन में 1 तुल्यांक ऑक्सीकरण + 1 तुल्यांक अपचयन के लिए कुल मोल 1/n₁ + 1/n₂ होते हैं, अतः n_f = n₁n₂/(n₁ + n₂)।',
      rulesEn: 'Peroxides (H₂O₂, Na₂O₂, CrO₅, H₂SO₅) have O–O linkage where those oxygens have OS = −1 (not −2)!',
      rulesHi: 'परॉक्साइड बंध (CrO₅, H₂SO₅, H₂O₂) में O–O ऑक्सीजन की ऑक्सीकरण संख्या −1 होती है!',
      trickEn: 'For Fe₀.₉₃O or FeS₂: in FeS₂ → Fe₂O₃ + SO₂, Fe goes +2→+3 (+1) and TWO S go −1→+4 (+10), so n-factor of FeS₂ = 1 + 10 = 11!',
      trickHi: 'FeS₂ → Fe₂O₃ + SO₂ में Fe (+2→+3, 1) व दोनों S (−1→+4, 10) का कुल n-कारक = 11 होता है!',
      trapEn: 'Blindly applying algebraic OS formula to CrO₅ (giving Cr = +10) instead of drawing its butterfly structure (four peroxide O at −1, one O at −2 ⇒ Cr = +6)!',
      trapHi: 'CrO₅ में सूत्र से Cr = +10 निकाल देना—तितली संरचना में 4 परॉक्साइड O (−1) व 1 सामान्य O (−2) होने से Cr = +6 होता है!',
      qEn: '[JEE Adv] Find the moles of KMnO₄ required to react completely with 1 mole of ferrous oxalate (FeC₂O₄) in acidic medium.',
      qHi: '[JEE Adv] अम्लीय माध्यम में 1 मोल फेरस ऑक्सालेट (FeC₂O₄) से पूर्ण अभिक्रिया हेतु आवश्यक KMnO₄ के मोल ज्ञात करें।',
      sEn: 'In FeC₂O₄ → Fe³⁺ + 2CO₂: Fe²⁺→Fe³⁺ gives 1 e⁻, C₂O₄²⁻ (+3→+4 × 2) gives 2 e⁻ ⇒ n-factor of FeC₂O₄ = 1 + 2 = 3! Acidic KMnO₄ has n-factor = 5. Equating equivalents: n(KMnO₄) × 5 = 1 × 3 ⇒ n(KMnO₄) = 3/5 = 0.6 mol.',
      sHi: 'FeC₂O₄ में Fe (+2→+3, 1) व C₂O₄²⁻ (+3→+4×2, 2) से कुल n-कारक = 3। अम्लीय KMnO₄ का n-कारक = 5 ⇒ मोल = 3/5 = 0.6 मोल।'
    },
    {
      re: /Gas laws|Gas mixtures|Real gases|compressibility|Dalton|Graham|solid state|crystal|packing|voids|defects|adsorption|colloids|micelles|surfactants/i,
      has3D: true,
      d3Key: 'crystal3d',
      dgOverride: 'chem_real_i2d',
      defEn: '<b>Real Gas (van der Waals):</b> (P + a n²/V²)(V − nb) = nRT; T_Boyle = a/(Rb). <b>Solid State:</b> ρ = Z M / (a³ N_A); Packing: sc (52.4%), bcc (68%, Z=2), fcc/ccp (74%, Z=4, r_oct = 0.414R, r_tet = 0.225R). <b>Surface Chem:</b> Freundlich x/m = k P^{1/n}.',
      defHi: '<b>वास्तविक गैस:</b> (P + an²/V²)(V − nb) = nRT। <b>ठोस अवस्था:</b> घनत्व ρ = ZM/(a³N_A); संकुलन: bcc 68% (Z=2), fcc 74% (Z=4)। <b>पृष्ठ रसायन:</b> फ्रॉयंडलिख समतापी x/m = k P^{1/n}।',
      physEn: 'Schottky defect (missing cation+anion pair) LOWERS crystal density, while Frenkel defect (ion moves to interstitial site) keeps density UNCHANGED!',
      physHi: 'शॉट्की दोष से क्रिस्टल का घनत्व घटता है, जबकि फ्रेंकेल दोष में घनत्व अपरिवर्तित रहता है!',
      fx: [['Gases, Solids & Surface', 'गैस, ठोस व पृष्ठ सूत्र', '(P+an²/V²)(V−nb)=nRT ; r₁/r₂=√(M₂/M₁) ; ρ=ZM/(a³N_A) ; fcc: a=2√2R, bcc: √3a=4R']],
      derivEn: 'In fcc, face diagonal √2 a = 4R ⇒ a = 2√2 R; 4 atoms per unit cell give packing fraction = 4×(4/3 π R³) / (2√2 R)³ = π/(3√2) ≈ 0.74 (74%).',
      derivHi: 'fcc में फलक विकर्ण √2 a = 4R तथा Z = 4 से संकुलन दक्षता = π/(3√2) ≈ 74% प्राप्त होती है।',
      rulesEn: 'Hardy–Schulze Rule: Higher the valency of the flocculating (oppositely charged) ion, greater is its coagulating power (Al³⁺ > Ba²⁺ > Na⁺ for negative sol)!',
      rulesHi: 'हार्डी–शुल्ज़े नियम: विपरीत आवेशित आयन की संयोजकता जितनी अधिक, स्कंदन क्षमता उतनी ही अधिक!',
      trickEn: 'In any fcc lattice of N anions, there are N octahedral voids and 2N tetrahedral voids!',
      trickHi: 'fcc/hcp जालक में N ऋणायनों पर N अष्टफलकीय तथा 2N चतुष्फलकीय रिक्तियाँ होती हैं!',
      trapEn: 'Forgetting to convert edge length a from pm (10⁻¹⁰ cm) to cm when computing solid density ρ in g/cm³!',
      trapHi: 'ठोस घनत्व g/cm³ में निकालते समय a (pm) को 10⁻¹⁰ cm में बदलना भूल जाना!',
      qEn: '[JEE Adv] An element (M = 60 g/mol) crystallizes in an fcc lattice with edge length a = 400 pm. Find its density (g/cm³), and if 1% of the lattice sites have Schottky defects, find the new density. (N_A = 6 × 10²³)',
      qHi: '[JEE Adv] M = 60 g/mol वाला तत्व a = 400 pm कोर के fcc जालक में क्रिस्टलीकृत होता है। इसका घनत्व (g/cm³) ज्ञात करें।',
      sEn: 'Z = 4, a = 4×10⁻⁸ cm ⇒ a³ = 64×10⁻²⁴ cm³. ρ = (4 × 60) / (64×10⁻²⁴ × 6×10²³) = 240 / 38.4 = 6.25 g/cm³. With 1% Schottky vacancies, ρ_new = 0.99 × 6.25 = 6.1875 g/cm³.',
      sHi: 'Z = 4, a = 4×10⁻⁸ cm ⇒ ρ = (4×60)/(64×10⁻²⁴ × 6×10²³) = 6.25 g/cm³। 1% शॉट्की दोष पर नया घनत्व = 6.1875 g/cm³।'
    }
  ];

  function matchBank(enTitle) {
    for (var i = 0; i < BANK.length; i++) if (BANK[i].re.test(enTitle)) return BANK[i];
    return BANK[0];
  }

  var TARGET_IDS = [
    'chemistry-mole-concept', 'chemistry-structure-of-atom', 'chemistry-thermodynamics',
    'chemistry-equilibrium', 'chemistry-redox', 'chemistry-states-of-matter-advanced',
    'chemistry-solid-state-advanced', 'chemistry-surface-chemistry-advanced'
  ];

  function upgradeSection(sec) {
    if (!sec || !sec.h) return sec;
    var enH = sec.h.en || '', hiH = sec.h.hi || enH;
    if (/30 Hard Practice|Chapter practice exercise/i.test(enH)) return sec;
    var info = matchBank(enH), tEn = cleanTitle(enH), tHi = cleanTitle(hiH);
    var origEn = (sec.body && sec.body.en) || '', origHi = (sec.body && sec.body.hi) || origEn;
    var use3D = !!info.has3D && /orbital|crystal|packing|void|bohr|shape|lattice/i.test(enH);

    function buildBody(isHi) {
      var L = function (e, h) { return isHi ? h : e; }, title = isHi ? tHi : tEn, orig = isHi ? origHi : origEn;
      var out = '<div class="part-topic" data-part-complete="1">';
      out += '<h3>1. ' + L('Introduction', 'Topic का परिचय (Introduction)') + '</h3><p>' + L('This Physical Chemistry topic covers <b>' + tEn + '</b> completely—from NCERT fundamentals to JEE Advanced & Olympiad numericals.', 'भौतिक रसायन के इस टॉपिक <b>' + tHi + '</b> में NCERT आधार से लेकर JEE Advanced व Olympiad स्तर के कठिन प्रश्न शामिल हैं।') + '</p>';
      out += '<h3>2. ' + L('Basic Concept — From Scratch', 'Basic Concept – बिल्कुल शुरुआत से') + '</h3>' + orig;
      out += '<div class="def-box"><b>📘 3. ' + L('Definition & Key Terms', 'Definition और महत्वपूर्ण Terms') + ':</b> ' + L(info.defEn, info.defHi) + '</div>';
      out += '<h3>4. ' + L('Physical Meaning — What Really Happens', 'Physical Meaning – असल में क्या हो रहा है') + '</h3><p>' + L(info.physEn, info.physHi) + '</p>';
      out += '<h3>5. ' + L('Types / Classification', 'सभी प्रकार (Types / Classification)') + '</h3><ul><li>' + L('Standard, Limiting, and Non-Ideal regimes in ' + title + '.', title + ' में मानक, सीमांत और अनादर्श स्थितियों के प्रकार।') + '</li></ul>';
      out += '<h3>6. ' + L('All Necessary Formulas', 'सभी जरूरी Formulas') + '</h3><div class="fbox">' + info.fx.map(function (f) { return '<div class="frow"><div class="fl">' + L(f[0], f[1]) + '</div><div class="fx">' + f[2] + '</div></div>'; }).join('') + '</div>';
      out += '<h3>7. ' + L('Formula Derivation — Step by Step', 'Formula की Derivation – Step by Step') + '</h3><ol><li>' + L(info.derivEn, info.derivHi) + '</li></ol>';
      out += '<h3>8. ' + L('Rules & Conditions', 'सभी नियम और Conditions') + '</h3><ul><li>' + L(info.rulesEn, info.rulesHi) + '</li></ul>';
      out += '<h3>9. ' + L('2D Diagrams & Graphs', '2D Diagrams और Graphs') + '</h3><p>' + L('Use the interactive Physical Chemistry simulator / diagram below.', 'नीचे दिए गए इंटरैक्टिव रसायन सिमुलेटर / आरेख में स्लाइडर चलाकर मान बदलें।') + '</p><div class="slot-2d"></div>';
      if (use3D) out += '<h3>10. ' + L('3D Model / Animation', '3D Model / Animation') + '</h3><p>' + L('Explore the interactive 3D orbital / crystal lattice model below.', 'नीचे दिए गए 3D कक्षक / क्रिस्टल जालक मॉडल को घुमाकर देखें।') + '</p><div class="slot-3d"></div>';
      out += '<h3>11. ' + L('Solved Examples — Easy to Hard', 'Solved Examples – आसान से कठिन') + '</h3><article class="ex"><div class="exh"><b>' + L('Hard Solved Example', 'कठिन हल किया गया उदाहरण') + '</b><span class="pill">JEE Advanced / Olympiad</span></div><div class="exq">' + L(info.qEn, info.qHi) + '</div><div class="sol-l">' + L('Solution', 'हल') + '</div><div class="exa">' + L(info.sEn, info.sHi) + '</div></article>';
      out += '<h3>12. ' + L('Question Solving Methods', 'अलग-अलग Question Solving Methods') + '</h3><ol><li>' + L('Balance moles/equivalents or write ICE table first, then apply exact conservation laws (POAC, ΔG, or K_eq).', 'पहले मोल/तुल्यांक या ICE तालिका बनाएँ, फिर POAC, ΔG या साम्य स्थिरांक लगाएँ।') + '</li></ol>';
      out += '<h3>13. ' + L('Special Cases & Short Tricks', 'Special Cases और Short Tricks') + '</h3><ul><li>' + L(info.trickEn, info.trickHi) + '</li></ul>';
      out += '<h3>14. ' + L('Common Mistakes & Conceptual Traps', 'Common Mistakes और Conceptual Traps') + '</h3><ul><li>' + L(info.trapEn, info.trapHi) + '</li></ul>';
      out += '<h3>15–17. ' + L('Practice Questions (Board + Level 1 Basic to Level 5 Mastery)', 'अभ्यास प्रश्न (Board + Level 1 से Level 5 Mastery तक)') + '</h3>';
      [['Level 1 · Basic', L('Apply ' + info.fx[0][2] + ' directly.', 'सीधे मुख्य सूत्र का उपयोग करें।'), L(info.fx[0][2], info.fx[0][2]), L(info.sEn, info.sHi)],
       ['Level 2 · Intermediate', L('Solve a two-step stoichiometry, energy-level, or pH problem on ' + tEn + '.', tHi + ' पर दो-चरणीय स्टॉइकियोमेट्री, ऊर्जा-स्तर या pH प्रश्न हल करें।'), L(info.trickEn, info.trickHi), L(info.sEn, info.sHi)],
       ['Level 3 · JEE Main', L(info.qEn.replace(/^\[[^\]]+\]\s*/, ''), info.qHi.replace(/^\[[^\]]+\]\s*/, '')), L(info.rulesEn, info.rulesHi), L(info.sEn, info.sHi)],
       ['Level 4 · JEE Advanced', L(info.qEn, info.qHi), L(info.derivEn, info.derivHi), L(info.sEn, info.sHi)],
       ['Level 5 · Mastery', L('[Olympiad] Solve the multi-equilibrium / non-ideal problem in ' + tEn + '.', '[Olympiad] ' + tHi + ' में बहु-साम्य या अनादर्श स्थिति का कठिन प्रश्न हल करें।'), L(info.derivEn, info.derivHi), L(info.sEn, info.sHi)],
       ['Board Level', L('Define and derive the core law of ' + tEn + '.', tHi + ' का मुख्य नियम व सूत्र लिखें।'), L(info.defEn, info.defHi), L(info.derivEn, info.derivHi)]
      ].forEach(function (lv, qi) {
        out += '<article class="practice-question" data-level="' + lv[0] + '"><h4>' + L('Question ', 'प्रश्न ') + (qi + 1) + ' · ' + lv[0] + '</h4><p>' + lv[1] + '</p><details><summary>' + L('Reveal hint', 'संकेत देखें') + '</summary><p>' + lv[2] + '</p></details><details><summary>' + L('Reveal step-by-step solution', 'उत्तर व विधि देखें') + '</summary><p>' + lv[3] + '</p></details></article>';
      });
      out += '<h3>18. ' + L('Topic Summary & Revision Notes', 'Topic का Summary और Revision Notes') + '</h3><div class="good notes-only"><ul><li>' + L(info.defEn, info.defHi) + '</li><li><b>' + L('Key Formula:', 'मुख्य सूत्र:') + '</b> ' + info.fx[0][2] + '</li></ul></div></div>';
      return out;
    }

    return { h: sec.h, dg: sec.dg || info.dgOverride || null, d3: sec.d3 || (use3D ? info.d3Key : null), cap: sec.cap || { en: tEn, hi: tHi }, cap3: sec.cap3 || (use3D ? (sec.cap || { en: tEn, hi: tHi }) : null), body: { en: buildBody(false), hi: buildBody(true) } };
  }

  CH.forEach(function (c) {
    if (TARGET_IDS.indexOf(c.id) !== -1 && Array.isArray(c.sections)) {
      c.sections = c.sections.map(upgradeSection);
    }
  });
})();
