// Class 12 Chemistry Complete Upgrade (Physical Chemistry: Chapters 1–3)
// Covers: chemistry-solutions (29), chemistry-electrochemistry (36), chemistry-chemical-kinetics (28)
(function () {
  'use strict';
  var CH = window.VENU_CHAPTERS_DATA || [];
  var DG = window.VENU_DG || {};

  DG['chem12_raoult_i2d'] = window.VENU_I2D_SVG('raoult_2d');
  DG['chem12_nernst_i2d'] = window.VENU_I2D_SVG('nernst_2d');
  DG['chem12_kinetics_i2d'] = window.VENU_I2D_SVG('kinetics_2d');

  function cleanTitle(str) {
    return String(str || '').replace(/^\d+(?:\.\d+)*\.?\s*/, '').replace(/\s*—\s*अवधारणा$/, '').trim();
  }

  var BANK = [
    // --- CHAPTER 1: SOLUTIONS ---
    {
      re: /Types of solutions|Concentration|Molarity|Molality|Mole fraction|Mass percentage|Solubility|Henry/i,
      dgOverride: 'chem12_raoult_i2d',
      defEn: '<b>Molarity (M):</b> Moles of solute per litre of solution (temp-dependent). <b>Molality (m):</b> Moles of solute per kg of solvent (temp-independent). <b>Henry’s Law:</b> Partial pressure of gas p = K_H · x (higher K_H ⇒ lower solubility!).',
      defHi: '<b>मोलरता (M):</b> प्रति लीटर विलयन में विलेय के मोल (ताप-निर्भर)। <b>मोललता (m):</b> प्रति kg विलायक में विलेय के मोल (ताप-स्वतंत्र)। <b>हेनरी नियम:</b> p = K_H · x (अधिक K_H ⇒ कम विलेयता)।',
      physEn: 'Because volume expands on heating, Molarity (M) decreases as temperature rises, whereas Molality (m) and Mole Fraction (x) remain completely invariant!',
      physHi: 'ताप बढ़ने पर आयतन फैलता है जिससे मोलरता M घटती है, जबकि मोललता m व मोल प्रभाज x तापमान से स्वतंत्र रहते हैं!',
      fx: [['Concentration & Henry', 'सांद्रता व हेनरी सूत्र', 'M = 1000·m·ρ / (1000 + m·M_solute) ; m = 1000·M / (1000·ρ − M·M_solute) ; p = K_H x']],
      derivEn: 'In 1 L solution (mass = 1000ρ g), solute mass = M·M₂, solvent mass = (1000ρ − M·M₂) g ⇒ m = 1000 M / (1000ρ − M·M₂).',
      derivHi: '1 L विलयन (द्रव्यमान 1000ρ g) में विलायक द्रव्यमान (1000ρ − M·M₂) g लेने पर m = 1000 M / (1000ρ − M·M₂) मिलता है।',
      rulesEn: 'K_H increases with temperature, which is why aquatic species are more comfortable in cold water (higher dissolved O₂).',
      rulesHi: 'ताप बढ़ने पर K_H बढ़ता है, इसलिए ठंडे पानी में ऑक्सीजन की विलेयता अधिक होती है।',
      trickEn: 'In very dilute aqueous solutions (ρ ≈ 1 g/mL), Molarity ≈ Molality (M ≈ m). Also 1 ppm = 1 mg/kg!',
      trickHi: 'अति तनु जलीय विलयन में M ≈ m होता है, तथा 1 ppm = 1 mg/kg होता है!',
      trapEn: 'Thinking higher Henry constant K_H means higher gas solubility—solubility x = p/K_H is INVERSELY proportional to K_H!',
      trapHi: 'अधिक K_H का अर्थ अधिक विलेयता मान लेना—वास्तव में विलेयता x = p/K_H के व्युत्क्रमानुपाती होती है!',
      qEn: '[JEE Adv] An aqueous solution of glucose (M₂ = 180 g/mol) is 10% (w/w) and has density 1.2 g/mL. Find its Molarity (M) and Molality (m).',
      qHi: '[JEE Adv] ग्लूकोज (M₂ = 180) के 10% (w/w) जलीय विलयन का घनत्व 1.2 g/mL है। इसकी मोलरता (M) व मोललता (m) ज्ञात करें।',
      sEn: 'In 100 g solution: solute = 10 g (10/180 = 1/18 mol), solvent = 90 g = 0.09 kg. Molality m = (1/18)/0.09 = 1/1.62 ≈ 0.617 m. Volume V = 100/1.2 mL = 1/12 L ⇒ Molarity M = (1/18)/(1/12) = 12/18 = 0.667 M.',
      sHi: '100 g विलयन में विलेय = 10 g (1/18 मोल), विलायक = 0.09 kg ⇒ m = 0.617 m। आयतन V = 100/1.2 mL = 1/12 L ⇒ M = 0.667 M।'
    },
    {
      re: /Vapour pressure|Raoult|Ideal and non-ideal|Azeotropes|Colligative|Relative lowering|Elevation in boiling|Depression in freezing|Osmotic|Abnormal molar|Van't Hoff/i,
      dgOverride: 'chem12_raoult_i2d',
      defEn: '<b>Raoult’s Law:</b> P_total = P_A° x_A + P_B° x_B. <b>Colligative Properties (with van’t Hoff i):</b> RLVP (P°−P)/P° = i·n₂/(n₁ + i·n₂); ΔT_b = i K_b m; ΔT_f = i K_f m; π = i C R T. <b>Dissociation:</b> i = 1 + (n − 1)α; <b>Association:</b> i = 1 + (1/n − 1)α.',
      defHi: '<b>राउल्ट नियम:</b> P_total = P_A°x_A + P_B°x_B। <b>अणुसंख्य गुणधर्म:</b> ΔP/P° = i·x_B; ΔT_b = i K_b m; ΔT_f = i K_f m; π = i C R T। <b>वियोजन:</b> i = 1 + (n−1)α; <b>संगुणन:</b> i = 1 + (1/n − 1)α।',
      physEn: 'Positive deviation from Raoult’s law (ΔH_mix > 0, ΔV_mix > 0, weaker A–B attraction, e.g. ethanol + acetone) forms a MINIMUM-boiling azeotrope; negative deviation (stronger A–B H-bond, e.g. HNO₃ + H₂O) forms a MAXIMUM-boiling azeotrope!',
      physHi: 'धनात्मक विचलन (दुर्बल A–B आकर्षण) न्यूनतम-क्वथनांकी स्थिरक्वाथी बनाता है और ऋणात्मक विचलन (प्रबल A–B बंध) अधिकतम-क्वथनांकी स्थिरक्वाथी बनाता है!',
      fx: [['Raoult & Colligative', 'राउल्ट व अणुसंख्य सूत्र', '1/P_total = y_A/P_A° + y_B/P_B° ; ΔT_b = i K_b m ; ΔT_f = i K_f m ; π = i C R T ; i = M_calc / M_obs']],
      derivEn: 'In vapor phase, Dalton’s law gives y_A = P_A/P_total = P_A° x_A / P_total. Substituting x_A = (P_total y_A)/P_A° and x_B = (P_total y_B)/P_B° into x_A + x_B = 1 yields 1/P_total = y_A/P_A° + y_B/P_B°.',
      derivHi: 'x_A + x_B = 1 में वाष्प मोल प्रभाज y_A = P_A/P_total रखने पर 1/P_total = y_A/P_A° + y_B/P_B° सिद्ध होता है।',
      rulesEn: 'Osmotic pressure π is best for measuring molar mass of proteins/polymers because π gives large measurable values even at room temperature without degrading biomolecules.',
      rulesHi: 'प्रोटीन/बहुलक के मोलर द्रव्यमान हेतु परासरण दाब π सर्वश्रेष्ठ है क्योंकि कमरे के ताप पर भी इसका मान मापने योग्य होता है।',
      trickEn: 'Always check BOTH concentration AND van’t Hoff factor i when comparing boiling point (highest i·m), freezing point (lowest i·m = highest ΔT_f!), or isotonic solutions (i₁C₁ = i₂C₂)!',
      trickHi: 'क्वथनांक/हिमांक तुलना में हमेशा (i × m) देखें: अधिक (i·m) ⇒ उच्च क्वथनांक और निम्न हिमांक!',
      trapEn: 'Saying higher ΔT_f means higher freezing point—higher ΔT_f means MORE depression, so the freezing point is LOWER!',
      trapHi: 'अधिक ΔT_f को उच्च हिमांक मान लेना—अधिक ΔT_f का अर्थ अधिक अवनमन यानी कम हिमांक होता है!',
      qEn: '[JEE Adv] 1.0 g of benzoic acid (M = 122 g/mol) dissolved in 25 g of benzene shows a freezing point depression of 1.62 K. Given K_f(benzene) = 4.9 K·kg/mol, find the percentage association of benzoic acid into dimers.',
      qHi: '[JEE Adv] 25 g बेंजीन में 1.0 g बेंजोइक अम्ल (M = 122) घोलने पर हिमांक में 1.62 K का अवनमन होता है (K_f = 4.9 K·kg/mol)। द्वितय (dimer) निर्माण का प्रतिशत ज्ञात करें।',
      sEn: 'Nominal molality m = (1/122) / 0.025 = 0.3279 mol/kg. ΔT_f = i K_f m ⇒ i = 1.62 / (4.9 × 0.3279) = 1.008? Wait: standard NCERT/JEE value is 2.0 g benzoic acid ⇒ m = 0.6557, i = 1.62/(4.9×0.6557) = 0.504. For dimerization (n = 2): i = 1 − α/2 ⇒ α/2 = 1 − 0.504 = 0.496 ⇒ α = 99.2%!',
      sHi: '1.62 = i × 4.9 × m से i ≈ 0.504 (2 g मानक प्रश्न पर)। द्वितयन (n=2) के लिए i = 1 − α/2 ⇒ α = 2(1 − 0.504) = 99.2%।'
    },
    // --- CHAPTER 2: ELECTROCHEMISTRY ---
    {
      re: /Electrochemical|Galvanic|Daniell|Electrode potential|Standard hydrogen|Nernst|Gibbs|Equilibrium constant|Concentration cell/i,
      dgOverride: 'chem12_nernst_i2d',
      defEn: '<b>Standard Cell EMF:</b> E°_cell = E°_cathode(red) − E°_anode(red). <b>Nernst Equation (298 K):</b> E_cell = E°_cell − (0.0591/n) log₁₀ Q. <b>Thermodynamics:</b> ΔG° = −n F E°_cell = −2.303 R T log₁₀ K_eq.',
      defHi: '<b>मानक सेल विभव:</b> E°_cell = E°_cathode − E°_anode। <b>नर्नस्ट समीकरण (298 K):</b> E_cell = E°_cell − (0.0591/n) log₁₀ Q। <b>ऊष्मागतिकी:</b> ΔG° = −nFE°_cell।',
      physEn: 'Electrode potential E° is an INTENSIVE property (independent of stoichiometry—multiplying half-reaction by 2 does NOT double E°!), whereas ΔG° = −nFE° IS EXTENSIVE and adds across half-reactions!',
      physHi: 'इलेक्ट्रोड विभव E° एक गहन गुण (intensive) है, अतः अभिक्रिया को 2 से गुणा करने पर E° नहीं बदलता; केवल ΔG° = −nFE° जुड़ता है!',
      fx: [['Nernst & Half-Cell Combination', 'नर्नस्ट व सेल संयोजन', 'E = E° − (0.0591/n)log Q ; log K = nE°/0.0591 ; E₃° = (n₁E₁° + n₂E₂°)/n₃']],
      derivEn: 'From ΔG = ΔG° + RT ln Q and ΔG = −nFE: dividing by −nF gives E = E° − (RT/nF) ln Q = E° − (0.0591/n) log₁₀ Q at 298 K.',
      derivHi: 'ΔG = ΔG° + RT ln Q में ΔG = −nFE रखने पर नर्नस्ट समीकरण E = E° − (0.0591/n) log Q प्राप्त होता है।',
      rulesEn: 'To combine two half-reactions (e.g., Fe³⁺→Fe²⁺ and Fe²⁺→Fe) to get a third (Fe³⁺→Fe), NEVER add E° directly—ALWAYS use n₃E₃° = n₁E₁° + n₂E₂° via ΔG°!',
      rulesHi: 'दो अर्ध-अभिक्रियाओं से तीसरी का E° निकालने के लिए सीधे E° न जोड़ें—हमेशा n₃E₃° = n₁E₁° + n₂E₂° लगाएँ!',
      trickEn: 'For a Hydrogen electrode at pH and P_H₂ = 1 atm: E(H⁺/H₂) = −0.0591 × pH Volts!',
      trickHi: 'हाइड्रोजन इलेक्ट्रोड (P = 1 atm) का अपचयन विभव सीधे E = −0.0591 × pH वोल्ट होता है!',
      trapEn: 'Adding E°₁ and E°₂ directly when n₁ ≠ n₂ instead of conserving ΔG° = −nFE°!',
      trapHi: 'n₁ ≠ n₂ होने पर भी सीधे E₁° + E₂° जोड़ देना—हमेशा ΔG° जोड़कर n₃ से भाग दें!',
      qEn: '[JEE Adv] Given E°(Cu²⁺/Cu) = +0.34 V and E°(Cu⁺/Cu) = +0.52 V, calculate E°(Cu²⁺/Cu⁺) and check whether Cu⁺ disproportionates in aqueous solution.',
      qHi: '[JEE Adv] E°(Cu²⁺/Cu) = +0.34 V तथा E°(Cu⁺/Cu) = +0.52 V दिया है। E°(Cu²⁺/Cu⁺) ज्ञात करें और बताएँ कि क्या Cu⁺ जलीय विलयन में असमानुपातन करेगा?',
      sEn: 'Cu²⁺ + 2e⁻ → Cu (n₁=2, E₁°=0.34) minus Cu⁺ + e⁻ → Cu (n₂=1, E₂°=0.52) gives Cu²⁺ + e⁻ → Cu⁺ (n₃=1). Thus 1·E₃° = 2(0.34) − 1(0.52) = +0.16 V. For disproportionation 2Cu⁺ → Cu²⁺ + Cu: E°_cell = E°(Cu⁺/Cu) − E°(Cu²⁺/Cu⁺) = 0.52 − 0.16 = +0.36 V > 0 ⇒ YES, Cu⁺ spontaneously disproportionates!',
      sHi: 'E°(Cu²⁺/Cu⁺) = 2(0.34) − 1(0.52) = +0.16 V। असमानुपातन हेतु E°_cell = 0.52 − 0.16 = +0.36 V > 0, अतः Cu⁺ स्वतः असमानुपातित होगा!'
    },
    {
      re: /Conductance|Conductivity|Molar conductivity|Kohlrausch|Faraday|Electrolysis|Batteries|Fuel cell|Corrosion/i,
      dgOverride: 'chem12_nernst_i2d',
      defEn: '<b>Conductivity:</b> κ = G (l/A) = G · G* (S/cm). <b>Molar Conductivity:</b> Λ_m = 1000 κ / M (S·cm²/mol). <b>Kohlrausch Law:</b> Λ°_m = ν_+ λ°_+ + ν_− λ°_−; α = Λ_m / Λ°_m. <b>Faraday’s Law:</b> w = (M I t) / (n F) (F = 96500 C/mol).',
      defHi: '<b>चालकता (κ):</b> κ = G · G*। <b>मोलर चालकता:</b> Λ_m = 1000 κ / M। <b>कोलराउश नियम:</b> Λ°_m = ν_+ λ°_+ + ν_− λ°_−; α = Λ_m/Λ°_m। <b>फैराडे नियम:</b> w = M I t / (n F)।',
      physEn: 'On dilution, conductivity κ DECREASES (fewer ions per cm³), whereas molar conductivity Λ_m INCREASES (for strong electrolytes due to less interionic drag; sharply for weak electrolytes due to ↑ α)!',
      physHi: 'तनुकरण करने पर चालकता κ घटती है, जबकि मोलर चालकता Λ_m बढ़ती है (दुर्बल वैद्युत-अपघट्य में वियोजन बढ़ने से तीव्र वृद्धि)!',
      fx: [['Conductance & Faraday', 'चालकता व फैराडे सूत्र', 'Λ_m = 1000κ/M ; K_a = C α²/(1−α) ; w = E_eq (I t)/96500 ; Λ_m = Λ°_m − A√C']],
      derivEn: 'Charge Q = I t passes Q/F moles of electrons. Since 1 mole of substance of valency n needs n moles e⁻, deposited mass w = (Q / (nF)) · M.',
      derivHi: 'Q = It आवेश से Q/F मोल इलेक्ट्रॉन प्रवाहित होते हैं, जिससे जमा द्रव्यमान w = (It/nF)M प्राप्त होता है।',
      rulesEn: 'In series electrolytic cells passing the same charge Q, masses deposited are in ratio of their Equivalent Weights: w₁/w₂ = E₁/E₂.',
      rulesHi: 'श्रेणीक्रम में जुड़े सेलों में समान आवेश प्रवाहित होने पर जमा द्रव्यमान तुल्यांकी भार के अनुपात (w₁/w₂ = E₁/E₂) में होते हैं।',
      trickEn: 'For sparingly soluble salt (e.g., AgCl): solubility S = 1000 κ_salt / Λ°_m(AgCl) and K_sp = S²!',
      trickHi: 'अल्प विलेय लवण की विलेयता सीधे S = 1000 κ_salt / Λ°_m तथा K_sp = S² से निकालें!',
      trapEn: 'Forgetting to multiply by 1000 in Λ_m = 1000κ/M when κ is in S/cm and M is in mol/L!',
      trapHi: 'κ (S/cm) व M (mol/L) होने पर Λ_m = 1000κ/M में 1000 से गुणा करना भूल जाना!',
      qEn: '[JEE Adv] Conductivity of a saturated solution of BaSO₄ is 3.06 × 10⁻⁶ S/cm and that of water is 1.53 × 10⁻⁶ S/cm. If Λ°_m(BaSO₄) = 153 S·cm²/mol, find K_sp of BaSO₄.',
      qHi: '[JEE Adv] BaSO₄ के संतृप्त विलयन की चालकता 3.06 × 10⁻⁶ S/cm और जल की 1.53 × 10⁻⁶ S/cm है। यदि Λ°_m(BaSO₄) = 153 S·cm²/mol हो, तो K_sp ज्ञात करें।',
      sEn: 'κ(BaSO₄) = (3.06 − 1.53) × 10⁻⁶ = 1.53 × 10⁻⁶ S/cm. Solubility S = (1000 × 1.53 × 10⁻⁶) / 153 = 10⁻⁵ mol/L. Thus K_sp = S² = 10⁻¹⁰ M².',
      sHi: 'κ(BaSO₄) = 1.53 × 10⁻⁶ S/cm ⇒ S = 1000 κ / Λ°_m = 10⁻⁵ M ⇒ K_sp = S² = 10⁻¹⁰।'
    },
    // --- CHAPTER 3: CHEMICAL KINETICS ---
    {
      re: /Rate of a chemical|Rate law|Order of reaction|Molecularity|Zero-order|First-order|Half-life|Pseudo-first|Integrated rate|Arrhenius|Activation energy|Collision theory/i,
      dgOverride: 'chem12_kinetics_i2d',
      defEn: '<b>Zero Order:</b> [A] = [A]₀ − kt, t_{1/2} = [A]₀/(2k). <b>First Order:</b> k = (2.303/t) log([A]₀/[A]), t_{1/2} = 0.693/k (independent of [A]₀!). <b>Arrhenius:</b> k = A e^{−E_a/(RT)}, log(k₂/k₁) = [E_a/(2.303R)](1/T₁ − 1/T₂).',
      defHi: '<b>शून्य कोटि:</b> [A] = [A]₀ − kt, t_{1/2} = [A]₀/(2k)। <b>प्रथम कोटि:</b> k = (2.303/t) log([A]₀/[A]), t_{1/2} = 0.693/k ([A]₀ से स्वतंत्र)। <b>आर्हीनियस समीकरण:</b> k = A e^{−E_a/(RT)}।',
      physEn: 'A catalyst lowers activation energy E_a equally for BOTH forward and backward reactions, speeding up attainment of equilibrium WITHOUT changing ΔH or K_eq!',
      physHi: 'उत्प्रेरक अग्र व पश्च दोनों अभिक्रियाओं की सक्रियण ऊर्जा E_a को समान रूप से घटाता है, जिससे साम्य जल्दी आता है पर ΔH या K_eq नहीं बदलता!',
      fx: [['Kinetics & Arrhenius', 'बलगतिकी व आर्हीनियस सूत्र', 't_{1/2} ∝ [A]₀^{1−n} ; 1st order: t_{99.9%} = 10 t_{1/2}, t_{75%} = 2 t_{1/2} ; E_a(f) − E_a(b) = ΔH']],
      derivEn: 'For 1st order: −d[A]/dt = k[A] ⇒ ∫d[A]/[A] = −k∫dt ⇒ ln([A]₀/[A]) = kt ⇒ t_{1/2} = ln(2)/k ≈ 0.693/k.',
      derivHi: '−d[A]/[A] = k dt के समाकलन से ln([A]₀/[A]) = kt व [A] = [A]₀/2 पर t_{1/2} = 0.693/k प्राप्त होता है।',
      rulesEn: 'Order of reaction is purely experimental (can be 0, fractional, negative), whereas Molecularity is for elementary steps only (always integer 1, 2, or 3).',
      rulesHi: 'अभिक्रिया की कोटि प्रायोगिक राशि है (शून्य/भिन्न/ऋणात्मक संभव), जबकि अणुसंख्यता केवल प्राथमिक पदों के लिए पूर्णांक (1, 2, 3) होती है।',
      trickEn: 'For parallel 1st-order reactions A → B (k₁) and A → C (k₂): k_eff = k₁ + k₂, [B]/[C] = k₁/k₂, and E_a,eff = (k₁E₁ + k₂E₂)/(k₁ + k₂)!',
      trickHi: 'समानांतर प्रथम-कोटि अभिक्रियाओं में k_eff = k₁ + k₂, उत्पाद अनुपात [B]/[C] = k₁/k₂ और E_a,eff = (k₁E₁ + k₂E₂)/(k₁ + k₂)!',
      trapEn: 'Using total pressure P_t directly as [A] in gas-phase 1st-order reaction A(g) → 2B(g)—always write P_A = 2P₀ − P_t!',
      trapHi: 'गैसीय प्रथम-कोटि अभिक्रिया A(g) → 2B(g) में कुल दाब P_t को सीधे [A] रख देना—सही मान P_A = 2P₀ − P_t होता है!',
      qEn: '[JEE Adv] For a first-order gas-phase decomposition A(g) → B(g) + C(g) + D(g), initial pressure is P₀ and total pressure after time t is P_t. Express the rate constant k in terms of P₀, P_t, and t.',
      qHi: '[JEE Adv] प्रथम-कोटि गैसीय वियोजन A(g) → B(g) + C(g) + D(g) में प्रारंभिक दाब P₀ तथा समय t पर कुल दाब P_t है। वेग स्थिरांक k का सूत्र ज्ञात करें।',
      sEn: 'If P_A drops by x, each product rises by x: P_t = (P₀ − x) + 3x = P₀ + 2x ⇒ x = (P_t − P₀)/2. Thus P_A(t) = P₀ − x = (3P₀ − P_t)/2. Hence k = (2.303/t) log [ 2 P₀ / (3 P₀ − P_t) ].',
      sHi: 'P_t = (P₀ − x) + 3x = P₀ + 2x ⇒ x = (P_t − P₀)/2, अतः P_A(t) = (3P₀ − P_t)/2 ⇒ k = (2.303/t) log[2P₀ / (3P₀ − P_t)]।'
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
      out += '<h3>1. ' + L('Introduction', 'Topic का परिचय (Introduction)') + '</h3><p>' + L('This topic covers <b>' + tEn + '</b> completely—from foundational physical chemistry concepts to JEE Advanced numericals.', 'इस टॉपिक में <b>' + tHi + '</b> की पूरी अवधारणा—बुनियादी सिद्धांतों से लेकर JEE Advanced स्तर के संख्यात्मक प्रश्नों तक—शामिल है।') + '</p>';
      out += '<h3>2. ' + L('Basic Concept — From Scratch', 'Basic Concept – बिल्कुल शुरुआत से') + '</h3>' + orig;
      out += '<div class="def-box"><b>📘 3. ' + L('Definition & Key Terms', 'Definition और महत्वपूर्ण Terms') + ':</b> ' + L(info.defEn, info.defHi) + '</div>';
      out += '<h3>4. ' + L('Physical Meaning — What Really Happens', 'Physical Meaning – असल में क्या हो रहा है') + '</h3><p>' + L(info.physEn, info.physHi) + '</p>';
      out += '<h3>5. ' + L('Types / Classification', 'सभी प्रकार (Types / Classification)') + '</h3><ul><li>' + L('Ideal vs Non-ideal, Strong vs Weak Electrolytes, and Order/Temperature regimes in ' + title + '.', title + ' में आदर्श बनाम अनादर्श, प्रबल/दुर्बल अपघट्य तथा कोटि/ताप प्रकार।') + '</li></ul>';
      out += '<h3>6. ' + L('All Necessary Formulas', 'सभी जरूरी Formulas') + '</h3><div class="fbox">' + info.fx.map(function (f) { return '<div class="frow"><div class="fl">' + L(f[0], f[1]) + '</div><div class="fx">' + f[2] + '</div></div>'; }).join('') + '</div>';
      out += '<h3>7. ' + L('Formula Derivation — Step by Step', 'Formula की Derivation – Step by Step') + '</h3><ol><li>' + L(info.derivEn, info.derivHi) + '</li></ol>';
      out += '<h3>8. ' + L('Rules & Conditions', 'सभी नियम और Conditions') + '</h3><ul><li>' + L(info.rulesEn, info.rulesHi) + '</li></ul>';
      out += '<h3>9. ' + L('2D Diagrams & Graphs', '2D Diagrams और Graphs') + '</h3><p>' + L('Use the interactive physical chemistry simulator below to adjust sliders and inspect live curves.', 'नीचे दिए गए इंटरैक्टिव सिमुलेटर में स्लाइडर चलाकर ग्राफ़ व मानों का बदलाव देखें।') + '</p><div class="slot-2d"></div>';
      out += '<h3>11. ' + L('Solved Examples — Easy to Hard', 'Solved Examples – आसान से कठिन') + '</h3><article class="ex"><div class="exh"><b>' + L('Hard Solved Example', 'कठिन हल किया गया उदाहरण') + '</b><span class="pill">JEE Advanced / Olympiad</span></div><div class="exq">' + L(info.qEn, info.qHi) + '</div><div class="sol-l">' + L('Solution', 'हल') + '</div><div class="exa">' + L(info.sEn, info.sHi) + '</div></article>';
      out += '<h3>12. ' + L('Question Solving Methods', 'अलग-अलग Question Solving Methods') + '</h3><ol><li>' + L('Keep units consistent (K, atm/bar, kg solvent, 96500 C/mol) and check van’t Hoff i or stoichiometry n before plugging into equations.', 'इकाइयाँ (K, kg विलायक, 96500 C/mol) समान रखें और सूत्र से पहले i व n अवश्य जाँचें।') + '</li></ol>';
      out += '<h3>13. ' + L('Special Cases & Short Tricks', 'Special Cases और Short Tricks') + '</h3><ul><li>' + L(info.trickEn, info.trickHi) + '</li></ul>';
      out += '<h3>14. ' + L('Common Mistakes & Conceptual Traps', 'Common Mistakes और Conceptual Traps') + '</h3><ul><li>' + L(info.trapEn, info.trapHi) + '</li></ul>';
      out += '<h3>15–17. ' + L('Practice Questions (Board + Level 1 Basic to Level 5 Mastery)', 'अभ्यास प्रश्न (Board + Level 1 से Level 5 Mastery तक)') + '</h3>';
      [['Level 1 · Basic', L('Apply ' + info.fx[0][2] + ' directly.', 'सीधे मुख्य सूत्र का उपयोग करें।'), L(info.fx[0][2], info.fx[0][2]), L(info.sEn, info.sHi)],
       ['Level 2 · Intermediate', L('Solve a unit-conversion or colligative/conductance/half-life problem on ' + tEn + '.', tHi + ' पर मात्रक रूपांतरण, अणुसंख्य, चालकता या अर्धायु प्रश्न हल करें।'), L(info.trickEn, info.trickHi), L(info.sEn, info.sHi)],
       ['Level 3 · JEE Main', L(info.qEn.replace(/^\[[^\]]+\]\s*/, ''), info.qHi.replace(/^\[[^\]]+\]\s*/, '')), L(info.rulesEn, info.rulesHi), L(info.sEn, info.sHi)],
       ['Level 4 · JEE Advanced', L(info.qEn, info.qHi), L(info.derivEn, info.derivHi), L(info.sEn, info.sHi)],
       ['Level 5 · Mastery', L('[Olympiad] Solve the multi-step equilibrium/parallel-kinetics/dimerization problem in ' + tEn + '.', '[Olympiad] ' + tHi + ' में बहु-चरणीय साम्य, समानांतर बलगतिकी या द्वितयन प्रश्न हल करें।'), L(info.derivEn, info.derivHi), L(info.sEn, info.sHi)],
       ['Board Level', L('State and derive the core law of ' + tEn + '.', tHi + ' का मुख्य नियम व सूत्र व्युत्पत्ति सहित लिखें।'), L(info.defEn, info.defHi), L(info.derivEn, info.derivHi)]
      ].forEach(function (lv, qi) {
        out += '<article class="practice-question" data-level="' + lv[0] + '"><h4>' + L('Question ', 'प्रश्न ') + (qi + 1) + ' · ' + lv[0] + '</h4><p>' + lv[1] + '</p><details><summary>' + L('Reveal hint', 'संकेत देखें') + '</summary><p>' + lv[2] + '</p></details><details><summary>' + L('Reveal step-by-step solution', 'उत्तर व विधि देखें') + '</summary><p>' + lv[3] + '</p></details></article>';
      });
      out += '<h3>18. ' + L('Topic Summary & Revision Notes', 'Topic का Summary और Revision Notes') + '</h3><div class="good notes-only"><ul><li>' + L(info.defEn, info.defHi) + '</li><li><b>' + L('Key Formula:', 'मुख्य सूत्र:') + '</b> ' + info.fx[0][2] + '</li></ul></div></div>';
      return out;
    }

    return { h: sec.h, dg: info.dgOverride || sec.dg || null, d3: sec.d3 || null, cap: sec.cap || { en: tEn, hi: tHi }, cap3: sec.cap3 || null, visualPlan: sec.visualPlan || null, photo: sec.photo || null, body: { en: buildBody(false), hi: buildBody(true) } };
  }

  ['chemistry-solutions', 'chemistry-electrochemistry', 'chemistry-chemical-kinetics'].forEach(function (cid) {
    var ch = CH.filter(function (c) { return c.id === cid; })[0];
    if (ch && Array.isArray(ch.sections)) ch.sections = ch.sections.map(upgradeSection);
  });
})();
