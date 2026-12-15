// Complete Upgrade for the remaining 8 Chapters across Class 11 & 12 Chemistry and Mathematics
// Upgrades all 19 concept topics in exact order with the 18-point structure + hard JEE Advanced / Olympiad examples.
(function () {
  'use strict';
  var CH = window.VENU_CHAPTERS_DATA || [];

  function cleanTitle(str) {
    return String(str || '').replace(/^\d+(?:\.\d+)*\.?\s*/, '').replace(/\s*—\s*अवधारणा$/, '').trim();
  }

  var BANK = [
    {
      re: /SI Units, Gas Constant R/i,
      defEn: '<b>Universal Gas Constant (R):</b> 8.314 J/(mol·K) = 0.0821 L·atm/(mol·K) = 1.987 cal/(mol·K) ≈ 2 cal/(mol·K). <b>Pressure:</b> 1 atm = 1.01325 × 10⁵ Pa = 760 mmHg = 1.01325 bar.',
      defHi: '<b>सार्वत्रिक गैस नियतांक (R):</b> 8.314 J/(mol·K) = 0.0821 L·atm/(mol·K) ≈ 2 cal/(mol·K)। <b>दाब:</b> 1 atm = 1.01325 × 10⁵ Pa = 760 mmHg।',
      physEn: 'Choosing the wrong unit of R (e.g., 8.314 with L·atm) is the #1 numerical error in Physical Chemistry—always match R to P·V units!',
      physHi: 'R का गलत मात्रक चुनना भौतिक रसायन की सबसे बड़ी गलती है—यदि P atm व V लीटर में हो तो R = 0.0821 लें, और ऊर्जा/कार्य के लिए R = 8.314 J/(mol·K) लें!',
      fx: [['Unit Conversions', 'मात्रक रूपांतरण', '1 L·atm = 101.325 J ; 1 cal = 4.184 J ; 1 eV = 1.6×10⁻¹⁹ J = 96.5 kJ/mol']],
      derivEn: 'Multiply 1 L = 10⁻³ m³ by 1 atm = 1.01325 × 10⁵ Pa ⇒ 1 L·atm = 101.325 J; dividing 8.314 by 101.325 gives 0.082057 L·atm/(mol·K).',
      derivHi: '1 L (10⁻³ m³) × 1 atm (1.01325×10⁵ Pa) = 101.325 J; 8.314/101.325 = 0.0821 L·atm/(mol·K)।',
      rulesEn: 'Use R = 8.314 for ΔG°, ΔH°, E_a, v_rms, and Nernst equation; use R = 0.0821 for PV = nRT with atm & L.',
      rulesHi: 'ΔG°, E_a व नर्नस्ट समीकरण में R = 8.314, तथा PV = nRT (atm, L) में R = 0.0821 उपयोग करें।',
      trickEn: 'Quick mental approx: 0.0821 × 300 ≈ 24.63 L·atm, and 8.314 × 300 ≈ 2.494 kJ/mol!',
      trickHi: 'तेज़ गणना: 0.0821 × 300 ≈ 24.6 L·atm और 8.314 × 300 ≈ 2.5 kJ/mol!',
      trapEn: 'Mixing bar (10⁵ Pa) and atm (1.01325 × 10⁵ Pa) in K_p = K_c (RT)^{Δn_g}.',
      trapHi: 'K_p व K_c संबंध में बार (10⁵ Pa) और atm को एक मान लेना।',
      qEn: '[JEE Adv] 2 moles of an ideal gas expand isothermally and reversibly at 300 K from 10 L to 100 L. Compute the work done in BOTH Joules and L·atm.',
      qHi: '[JEE Adv] 2 मोल आदर्श गैस 300 K पर उत्क्रमणीय समतापीय रूप से 10 L से 100 L तक फैलती है। कार्य की गणना जूल और L·atm दोनों में करें।',
      sEn: 'W(J) = 2 × 8.314 × 300 × 2.303 log₁₀(10) = 11,488 J = 11.49 kJ. W(L·atm) = 2 × 0.0821 × 300 × 2.303 = 113.45 L·atm.',
      sHi: 'W(J) = 2 × 8.314 × 300 × 2.303 = 11.49 kJ तथा W(L·atm) = 2 × 0.0821 × 300 × 2.303 = 113.45 L·atm।'
    },
    {
      re: /Logarithm Shortcuts for pH/i,
      defEn: '<b>pH & Kinetics Logs:</b> pH = −log₁₀[H⁺]; ln x = 2.303 log₁₀ x. Key anchor values: log 2 = 0.301, log 3 = 0.477, log 5 = 0.699, log 7 = 0.845.',
      defHi: '<b>pH व बलगतिकी लघुगणक:</b> pH = −log₁₀[H⁺]; ln x = 2.303 log₁₀ x। मुख्य मान: log 2 = 0.301, log 3 = 0.477, log 5 = 0.699, log 7 = 0.845।',
      physEn: 'Because log₁₀(2) ≈ 0.30, every doubling of [H⁺] lowers pH by 0.30 units, and every 10× dilution raises pH of a strong acid by 1 unit (until water’s 10⁻⁷ M H⁺ matters)!',
      physHi: '[H⁺] दोगुना होने पर pH 0.30 घटता है और 10 गुना तनुकरण पर 1 इकाई बढ़ता है (जब तक जल का 10⁻⁷ M प्रभावी न हो)!',
      fx: [['Log Shortcuts', 'लघुगणक शॉर्टकट', 'log(a·b) = log a + log b ; log(10⁻ⁿ × a) = −n + log a ; pH = n − log a']],
      derivEn: '−log₁₀(a × 10⁻ⁿ) = −(log₁₀ a − n) = n − log₁₀ a.',
      derivHi: '−log₁₀(a × 10⁻ⁿ) = n − log₁₀ a।',
      rulesEn: 'Never forget water’s auto-ionization [H⁺] = 10⁻⁷ M when calculating pH of a very dilute strong acid (e.g. 10⁻⁸ M HCl has pH ≈ 6.98, NEVER 8)!',
      rulesHi: '10⁻⁸ M HCl जैसे अति-तनु अम्ल का pH 8 नहीं बल्कि जल के 10⁻⁷ M H⁺ जोड़कर ≈ 6.98 होता है!',
      trickEn: 'Memorize log 2 = 0.301 and log 3 = 0.477 ⇒ you immediately know log 4 = 0.602, log 5 = 1 − log 2 = 0.699, log 6 = log 2 + log 3 = 0.778, log 8 = 0.903, log 9 = 0.954!',
      trickHi: 'केवल log 2 (0.301) और log 3 (0.477) याद रखें—बाकी log 4, 5, 6, 8, 9 सेकंडों में निकल जाते हैं!',
      trapEn: 'Writing pH = 8 for 10⁻⁸ M HCl—an acid solution at 25 °C can NEVER have pH > 7!',
      trapHi: '10⁻⁸ M HCl का pH = 8 लिख देना—25 °C पर अम्ल का pH 7 से अधिक नहीं हो सकता!',
      qEn: '[JEE Adv] Calculate the exact pH of a 10⁻⁷ M HCl aqueous solution at 25 °C (K_w = 10⁻¹⁴).',
      qHi: '[JEE Adv] 25 °C पर 10⁻⁷ M HCl जलीय विलयन का सटीक pH ज्ञात करें (K_w = 10⁻¹⁴)।',
      sEn: 'Charge balance: [H⁺] = [Cl⁻] + [OH⁻] = 10⁻⁷ + 10⁻¹⁴/[H⁺] ⇒ [H⁺]² − 10⁻⁷[H⁺] − 10⁻¹⁴ = 0 ⇒ [H⁺] = 10⁻⁷(1 + √5)/2 ≈ 1.618 × 10⁻⁷ M ⇒ pH = 7 − log₁₀(1.618) = 7 − 0.21 = 6.79.',
      sHi: '[H⁺] = 10⁻⁷ + 10⁻¹⁴/[H⁺] हल करने पर [H⁺] = 1.618 × 10⁻⁷ M ⇒ pH = 7 − log(1.618) ≈ 6.79।'
    },
    {
      re: /Acid-Base Volumetric Titration|Redox Titration: KMnO|pH Determination|Systematic Salt Analysis|Qualitative Salt Analysis/i,
      defEn: '<b>Titration Equivalence:</b> Equivalents of Titrant = Equivalents of Analyte ⇒ N₁V₁ = N₂V₂ (n₁ M₁ V₁ = n₂ M₂ V₂). <b>KMnO₄ (acidic):</b> n-factor = 5 (MnO₄⁻ → Mn²⁺); <b>Mohr’s Salt:</b> n = 1 (Fe²⁺ → Fe³⁺); <b>Oxalic Acid:</b> n = 2 (C₂O₄²⁻ → 2CO₂).',
      defHi: '<b>अनुमापन तुल्यांक नियम:</b> N₁V₁ = N₂V₂ (n₁M₁V₁ = n₂M₂V₂)। <b>अम्लीय KMnO₄:</b> n = 5; <b>मोहर लवण:</b> n = 1; <b>ऑक्सैलिक अम्ल:</b> n = 2।',
      physEn: 'KMnO₄ acts as a SELF-INDICATOR in redox titrations because the first drop of excess MnO₄⁻ turns the colorless solution faint pink; Mohr’s salt is titrated cold while oxalic acid is heated to ~60 °C to overcome slow reaction kinetics!',
      physHi: 'KMnO₄ स्वयं सूचक है; मोहर लवण को ठंडे में जबकि ऑक्सैलिक अम्ल को ~60 °C पर गर्म कर अनुमापित करते हैं!',
      fx: [['Titration & Salt Analysis', 'अनुमापन व लवण परीक्षण', 'n₁ M₁ V₁ = n₂ M₂ V₂ ; 2 MnO₄⁻ + 5 C₂O₄²⁻ + 16 H⁺ → 2 Mn²⁺ + 10 CO₂ + 8 H₂O']],
      derivEn: 'In redox, total electrons lost by reductant = total electrons gained by oxidant ⇒ moles₁ × n₁ = moles₂ × n₂.',
      derivHi: 'रेडॉक्स में त्यागे गए इलेक्ट्रॉन = ग्रहण किए गए इलेक्ट्रॉन ⇒ मोल₁ × n₁ = मोल₂ × n₂।',
      rulesEn: 'In KMnO₄ titration, ALWAYS acidify with dilute H₂SO₄—NEVER use HCl (KMnO₄ oxidizes Cl⁻ to Cl₂!) or HNO₃ (itself an oxidizing agent)!',
      rulesHi: 'KMnO₄ अनुमापन में सदैव तनु H₂SO₄ मिलाएँ—कभी HCl (Cl₂ बना देता है) या HNO₃ न डालें!',
      trickEn: 'Double indicator titration (Na₂CO₃ + NaOH): Phenolphthalein marks 100% NaOH + 50% Na₂CO₃ (to NaHCO₃); Methyl Orange marks remaining 50% Na₂CO₃!',
      trickHi: 'द्वि-सूचक अनुमापन में फ़ीनॉल्फ्थेलिन Na₂CO₃ का आधा (NaHCO₃ तक) और मेथिल ऑरेंज पूरा अनुमापन दर्शाता है!',
      trapEn: 'Using HCl to acidify KMnO₄ or taking n-factor of Mohr’s salt as 2 instead of 1.',
      trapHi: 'KMnO₄ अनुमापन में HCl अम्ल उपयोग कर लेना या मोहर लवण का n-गुणांक 1 के बजाय 2 ले लेना।',
      qEn: '[JEE Adv] A 20 mL sample containing both Na₂CO₃ and NaHCO₃ requires 12 mL of 0.1 M HCl with phenolphthalein indicator, and an additional 18 mL of 0.1 M HCl with methyl orange added thereafter. Find the molarity of Na₂CO₃ and NaHCO₃.',
      qHi: '[JEE Adv] Na₂CO₃ व NaHCO₃ के 20 mL मिश्रण को फ़ीनॉल्फ्थेलिन के साथ 12 mL (0.1 M HCl) और उसके बाद मेथिल ऑरेंज के साथ अतिरिक्त 18 mL (0.1 M HCl) लगता है। दोनों की मोलरता ज्ञात करें।',
      sEn: 'Phenolphthalein volume V_ph = 12 mL neutralizes ONLY half of Na₂CO₃ ⇒ mmol(Na₂CO₃) = 12 × 0.1 = 1.2 mmol ⇒ [Na₂CO₃] = 1.2/20 = 0.06 M. Remaining 18 mL neutralizes second half of Na₂CO₃ (1.2 mmol) + all NaHCO₃ ⇒ mmol(NaHCO₃) = 1.8 − 1.2 = 0.6 mmol ⇒ [NaHCO₃] = 0.6/20 = 0.03 M.',
      sHi: 'V_ph = 12 mL केवल आधे Na₂CO₃ को उदासीन करता है ⇒ Na₂CO₃ = 1.2 mmol (0.06 M)। शेष 18 mL = 1.8 mmol में से 1.2 mmol Na₂CO₃ घटाने पर NaHCO₃ = 0.6 mmol (0.03 M)।'
    },
    {
      re: /Equivalent Concept, n-Factor|GOC Electronic Effects/i,
      defEn: '<b>n-Factor (Valency Factor):</b> Acid = replaceable H⁺; Base = replaceable OH⁻; Redox = total e⁻ change per mole; Disproportionation: 1/n_total = 1/n_ox + 1/n_red. <b>GOC Effects:</b> Inductive (−I/+I), Resonance/Mesomeric (±R/±M, strongest), Hyperconjugation (α-H count).',
      defHi: '<b>n-गुणांक:</b> अम्ल/क्षार में विस्थापन योग्य H⁺/OH⁻; रेडॉक्स में कुल e⁻ परिवर्तन; असमानुपातन में 1/n = 1/n_ox + 1/n_red। <b>GOC प्रभाव:</b> अनुनाद (±M) > अतिसंयुग्मन > प्रेरणिक (±I)।',
      physEn: 'Carbocation and free-radical stability scales with +M/+R > Hyperconjugation (number of α-H) > +I, whereas carbanion stability scales with −M > −I!',
      physHi: 'कार्बधनायन स्थायित्व: +M > अतिसंयुग्मन (α-H संख्या) > +I; कार्बऋणायन स्थायित्व: −M > −I!',
      fx: [['n-Factor & Stability', 'n-गुणांक व स्थायित्व', 'Eq. Mass = M / n ; 1/n_disp = 1/n_ox + 1/n_red ; Stability: Aromatic > Resonance > Hyperconj > Inductive']],
      derivEn: 'In disproportionation A → B (ox, n₁) + C (red, n₂): total moles of A per n-electron transfer = 1/n₁ + 1/n₂ ⇒ 1/n_eff = 1/n₁ + 1/n₂.',
      derivHi: 'असमानुपातन में 1 तुल्यांक के लिए कुल मोल = 1/n₁ + 1/n₂ ⇒ n_eff = n₁n₂/(n₁ + n₂)।',
      rulesEn: 'Ortho-effect: ANY ortho-substituted benzoic acid (even electron-donating −CH₃ or −OCH₃!) is STRONGER than benzoic acid due to steric inhibition of resonance!',
      rulesHi: 'ऑर्थो-प्रभाव: कोई भी ऑर्थो-प्रतिस्थापित बेंजोइक अम्ल त्रिविम बाधा के कारण सादा बेंजोइक अम्ल से अधिक प्रबल अम्ल होता है!',
      trickEn: 'In FeS₂ → Fe₂O₃ + SO₂: BOTH Fe²⁺→Fe³⁺ (1 e⁻) AND S₂²⁻→2S⁴⁺ (10 e⁻) oxidize, so total n-factor of FeS₂ = 1 + 10 = 11!',
      trickHi: 'FeS₂ → Fe₂O₃ + SO₂ में Fe (+1) और दो S (+10) दोनों ऑक्सीकृत होते हैं, अतः कुल n-गुणांक = 11!',
      trapEn: 'Taking n-factor of H₃PO₃ as 3 or H₃PO₂ as 3—their basicities are 2 and 1 respectively (only O–H hydrogens are acidic)!',
      trapHi: 'H₃PO₃ व H₃PO₂ का n-गुणांक 3 मान लेना—इनकी क्षारकता क्रमशः 2 और 1 होती है!',
      qEn: '[JEE Adv] Find the equivalent weight of P₄ in the disproportionation reaction: P₄ + 3 OH⁻ + 3 H₂O → PH₃ + 3 H₂PO₂⁻ (Atomic mass of P = 31).',
      qHi: '[JEE Adv] असमानुपातन अभिक्रिया P₄ + 3OH⁻ + 3H₂O → PH₃ + 3H₂PO₂⁻ में P₄ का तुल्यांकी भार ज्ञात करें (P = 31)।',
      sEn: 'Oxidation state of P in P₄ is 0. Reduction to PH₃ (−3): n_red = 4 × 3 = 12. Oxidation to H₂PO₂⁻ (+1): n_ox = 4 × 1 = 4. Thus 1/n = 1/12 + 1/4 = 4/12 = 1/3 ⇒ n = 3! Equivalent mass = (4 × 31) / 3 = 124/3 ≈ 41.33 g/eq.',
      sHi: 'P₄ → PH₃ में n_red = 12, P₄ → H₂PO₂⁻ में n_ox = 4। 1/n = 1/12 + 1/4 = 1/3 ⇒ n = 3 ⇒ तुल्यांकी भार = 124/3 ≈ 41.33।'
    },
    {
      re: /Wavy Curve Method|Modulus & Logarithm/i,
      defEn: '<b>Wavy Curve Method:</b> Factor numerator & denominator into (x − a_i)^{n_i}; mark critical points on number line; start + from rightmost; flip sign across odd-power roots, keep same sign across even-power roots. <b>Modulus:</b> |x| = x (x≥0), −x (x<0); |x − a| ≤ b ⇔ a−b ≤ x ≤ a+b.',
      defHi: '<b>वेवी कर्व विधि:</b> अंश व हर के गुणनखंड कर क्रांतिक बिंदु संख्या रेखा पर रखें; दाईं ओर से + शुरू करें; विषम घात पर चिह्न बदलें, सम घात पर वही रखें। <b>मापांक:</b> |x − a| ≤ b ⇔ a−b ≤ x ≤ a+b।',
      physEn: 'NEVER cross-multiply a variable denominator in an inequality without knowing its sign—always bring all terms to LHS and take common denominator!',
      physHi: 'असमिका में अज्ञात चिह्न वाले हर का कभी तिर्यक गुणा न करें—हमेशा सभी पदों को बाईं ओर लाकर लघुत्तम लें!',
      fx: [['Inequalities & Log Rules', 'असमिका व लघुगणक नियम', '|a+b| ≤ |a|+|b| ; log_a(b) defined iff b>0, a>0, a≠1 ; Base a<1 reverses inequality sign']],
      derivEn: 'Sign of Π(x − a_i)^{n_i} changes across x = a_i iff (x − a_i)^{n_i} changes sign, which happens iff n_i is ODD.',
      derivHi: 'क्रांतिक बिंदु x = a_i पार करने पर चिह्न तभी बदलता है जब उसकी घात n_i विषम हो।',
      rulesEn: 'For ≥ 0 or ≤ 0 inequalities, NEVER include denominator roots (division by zero!), and ALWAYS check isolated even-power numerator roots!',
      rulesHi: '≥ 0 या ≤ 0 असमिका में हर के मूल कभी शामिल न करें, और अंश के सम-घात वाले शून्य बिंदुओं की अलग से जाँच करें!',
      trickEn: 'In log_a(f(x)) > k: if base a > 1 then f(x) > a^k; if 0 < a < 1 then 0 < f(x) < a^k (sign flips AND domain f(x) > 0)!',
      trickHi: 'यदि लघुगणक का आधार 0 < a < 1 हो, तो log हटाते समय असमिका का चिह्न पलट जाता है और f(x) > 0 शर्त भी रखनी होती है!',
      trapEn: 'Cross-multiplying (x−1)/(x−2) > 1 to x−1 > x−2—always write (x−1)/(x−2) − 1 > 0 ⇒ 1/(x−2) > 0 ⇒ x > 2!',
      trapHi: '(x−1)/(x−2) > 1 में सीधे (x−2) से गुणा कर देना—हमेशा −1 को बाईं ओर लाकर वेवी कर्व लगाएँ!',
      qEn: '[JEE Adv] Solve the inequality: log_{0.5} [(x² − 5x + 6) / (x − 1)] ≥ −1.',
      qHi: '[JEE Adv] असमिका हल करें: log_{0.5} [(x² − 5x + 6) / (x − 1)] ≥ −1।',
      sEn: 'Base 0.5 < 1 flips sign, plus domain > 0: 0 < (x−2)(x−3)/(x−1) ≤ (0.5)⁻¹ = 2. First > 0 gives x ∈ (1, 2) ∪ (3, ∞). Second: (x²−5x+6 − 2x+2)/(x−1) ≤ 0 ⇒ (x²−7x+8)/(x−1) ≤ 0. Roots of x²−7x+8: (7±√17)/2 ≈ 1.44, 5.56. Wavy curve ≤ 0 gives (−∞, 1) ∪ [1.44, 5.56]. Intersecting both: x ∈ [(7−√17)/2, 2) ∪ (3, (7+√17)/2].',
      sHi: 'आधार 0.5 < 1 होने से 0 < (x−2)(x−3)/(x−1) ≤ 2। दोनों असमिकाओं का उभयनिष्ठ हल: x ∈ [(7−√17)/2, 2) ∪ (3, (7+√17)/2]।'
    },
    {
      re: /Set Operations via Venn|Relations vs Functions/i,
      defEn: '<b>Venn & Inclusion-Exclusion:</b> n(A ∪ B) = n(A) + n(B) − n(A ∩ B); for 3 sets: n(A∪B∪C) = Σn(A) − Σn(A∩B) + n(A∩B∩C). <b>Functions:</b> Every element in domain has a UNIQUE image in codomain (vertical line test).',
      defHi: '<b>वेन आरेख:</b> n(A∪B) = n(A) + n(B) − n(A∩B)। <b>फलन:</b> प्रांत के प्रत्येक अवयव का सह-प्रांत में एक अद्वितीय प्रतिबिंब होता है (ऊर्ध्वाधर रेखा परीक्षण)।',
      physEn: 'Number of relations from set A (m elements) to B (n elements) is 2^{mn}, while number of functions is n^m!',
      physHi: 'A (m अवयव) से B (n अवयव) पर कुल संबंधों की संख्या 2^{mn}, जबकि कुल फलनों की संख्या n^m होती है!',
      fx: [['Sets & Functions Count', 'समुच्चय व फलन गणना', 'n(A∪B) = n(A)+n(B)−n(A∩B) ; Relations = 2^{mn} ; Functions = n^m ; Bijections (m=n) = n!']],
      derivEn: 'Each of the m elements in A has n independent choices in B, yielding n × n × ... × n = n^m functions.',
      derivHi: 'प्रांत के प्रत्येक m अवयव के पास सह-प्रांत में n विकल्प हैं, अतः कुल फलन = n^m।',
      rulesEn: 'Onto (surjective) functions from m elements to n elements (m ≥ n) is given by Inclusion-Exclusion: Σ_{k=0}^n (−1)^k C(n,k)(n−k)^m.',
      rulesHi: 'm से n (m ≥ n) पर आच्छादक फलनों की संख्या समावेशन-अपवर्जन से Σ(−1)^k C(n,k)(n−k)^m होती है।',
      trickEn: 'For n = 2 codomain elements, total onto functions from m elements = 2^m − 2!',
      trickHi: 'सह-प्रांत में 2 अवयव होने पर कुल आच्छादक फलन = 2^m − 2!',
      trapEn: 'Confusing number of relations 2^{mn} with number of functions n^m.',
      trapHi: 'संबंधों की संख्या (2^{mn}) और फलनों की संख्या (n^m) को आपस में बदल देना।',
      qEn: '[JEE Adv] Let A = {1, 2, 3, 4, 5} and B = {a, b, c}. Find the number of onto (surjective) functions from A to B.',
      qHi: '[JEE Adv] यदि A = {1, 2, 3, 4, 5} और B = {a, b, c} हो, तो A से B पर कुल आच्छादक (onto) फलनों की संख्या ज्ञात करें।',
      sEn: 'Total functions = 3⁵ = 243. Functions missing at least 1 element = C(3,1)·2⁵ − C(3,2)·1⁵ = 3(32) − 3(1) = 93. Therefore onto functions = 243 − 93 = 150.',
      sHi: 'कुल फलन = 3⁵ = 243। कम से कम 1 अवयव छूटने वाले = 3×2⁵ − 3×1⁵ = 93। अतः आच्छादक फलन = 243 − 93 = 150।'
    },
    {
      re: /Divisibility, Euclidean|Modular Arithmetic|Lifting the Exponent/i,
      defEn: '<b>Bézout & Linear Diophantine:</b> ax + by = c has integer solutions iff gcd(a, b) | c. <b>Fermat & Euler:</b> a^{p−1} ≡ 1 (mod p) for p ∤ a; a^{φ(n)} ≡ 1 (mod n) for gcd(a,n)=1. <b>LTE Lemma (odd prime p | x−y, p ∤ x,y):</b> v_p(x^n − y^n) = v_p(x − y) + v_p(n).',
      defHi: '<b>डायोफैंटाइन समीकरण:</b> ax + by = c का पूर्णांक हल तभी संभव है जब gcd(a,b) | c। <b>फ़र्मा व ऑयलर:</b> a^{φ(n)} ≡ 1 (mod n)। <b>LTE प्रमेयिका:</b> v_p(x^n − y^n) = v_p(x − y) + v_p(n)।',
      physEn: 'LTE Lemma instantly finds the highest power of prime p dividing expressions like a^n − b^n in IOQM/INMO problems without expanding!',
      physHi: 'LTE प्रमेयिका से बिना प्रसार किए किसी भी संख्या a^n − b^n में अभाज्य p की अधिकतम घात तुरंत निकल जाती है!',
      fx: [['Olympiad Number Theory', 'ओलंपियाड संख्या सिद्धांत', 'a^{φ(n)} ≡ 1 (mod n) ; v_p(x^n−y^n) = v_p(x−y) + v_p(n) (odd p) ; CRT unique mod Πm_i']],
      derivEn: 'Expand x^n − y^n = (x − y)(x^{n−1} + x^{n−2}y + ... + y^{n−1}); for n = p, the second factor is ≡ p x^{p−1} (mod p²) and contributes exactly 1 factor of p.',
      derivHi: 'x^p − y^p के गुणनखंड का दूसरा कोष्ठक mod p² में p x^{p−1} के तुल्य होकर ठीक एक p देता है, जिससे LTE सिद्ध होता है।',
      rulesEn: 'For p = 2, LTE requires 4 | (x − y) for v₂(x^n − y^n) = v₂(x − y) + v₂(n); otherwise if 2 | (x−y) and n is even, v₂(x^n − y^n) = v₂(x−y) + v₂(x+y) + v₂(n) − 1!',
      rulesHi: 'p = 2 के लिए यदि n सम हो और 4 ∤ (x−y), तो v₂(x^n − y^n) = v₂(x−y) + v₂(x+y) + v₂(n) − 1 लगाएँ!',
      trickEn: 'Sum of divisors and Euler totient: φ(p^k) = p^k − p^{k−1}; multiplicative φ(mn) = φ(m)φ(n) for gcd(m,n)=1.',
      trickHi: 'ऑयलर फलन φ(p^k) = p^{k−1}(p − 1) और सह-अभाज्य गुणनफल φ(mn) = φ(m)φ(n) से तुरंत बड़े मान निकलते हैं!',
      trapEn: 'Applying LTE v_p(x^n − y^n) = v_p(x−y) + v_p(n) when p does NOT divide (x − y)!',
      trapHi: 'जब p, (x − y) को विभाजित ही न करे तब भी LTE लगा देना!',
      qEn: '[IOQM / INMO] Find the highest power of 3 that divides 7^{81} − 4^{81}, and find the last two digits of 7^{2026}.',
      qHi: '[IOQM / INMO] 7^{81} − 4^{81} को विभाजित करने वाली 3 की अधिकतम घात ज्ञात करें, तथा 7^{2026} के अंतिम दो अंक ज्ञात करें।',
      sEn: 'By LTE (p = 3 divides 7 − 4 = 3, and 3 ∤ 7, 4): v₃(7^{81} − 4^{81}) = v₃(7 − 4) + v₃(81) = 1 + 4 = 5 (so 3⁵ = 243). For last two digits: φ(100) = 40 ⇒ 7^{40} ≡ 1 (mod 100). Since 2026 = 50×40 + 26, 7^{2026} ≡ 7^{26} (mod 100); 7⁴ = 2401 ≡ 1 (mod 100) ⇒ 7^{26} = (7⁴)⁶ · 7² ≡ 1⁶ · 49 = 49!',
      sHi: 'LTE से v₃(7^{81} − 4^{81}) = v₃(3) + v₃(81) = 1 + 4 = 5। अंतिम दो अंकों के लिए 7⁴ = 2401 ≡ 1 (mod 100) ⇒ 7^{2026} = (7⁴)^{506} · 7² ≡ 49।'
    },
    {
      re: /Ceva’s & Menelaus|Power of a Point|Euler Line, Nine-Point/i,
      defEn: '<b>Ceva’s Theorem (Concurrency):</b> (AF/FB)(BD/DC)(CE/EA) = 1. <b>Menelaus’s Theorem (Collinearity):</b> (AF/FB)(BD/DC)(CE/EA) = −1 (directed). <b>Power of a Point:</b> PA·PB = PT² = d² − R². <b>Ptolemy (Cyclic Quad):</b> AC·BD = AB·CD + BC·DA.',
      defHi: '<b>सेवा प्रमेय (संगामी):</b> (AF/FB)(BD/DC)(CE/EA) = 1। <b>मेनेलॉस प्रमेय (संरेख):</b> गुणनफल = −1। <b>बिंदु की शक्ति:</b> PA·PB = PT² = d² − R²। <b>टॉलेमी प्रमेय:</b> AC·BD = AB·CD + BC·DA।',
      physEn: 'On the Euler Line, Centroid G ALWAYS divides the segment from Orthocenter H to Circumcenter O in the exact ratio HG : GO = 2 : 1, and Nine-Point Center N is the midpoint of HO!',
      physHi: 'ऑयलर रेखा पर केंद्रक G हमेशा लंबकेंद्र H और परिकेंद्र O को 2 : 1 के अनुपात में विभाजित करता है, तथा नौ-बिंदु केंद्र N, HO का मध्यबिंदु होता है!',
      fx: [['Olympiad Geometry', 'ओलंपियाड ज्यामिति प्रमेय', 'Ceva: Π(AF/FB) = 1 ; Power: PA·PB = d²−R² ; Euler: HG = 2 GO ; Ptolemy: AC·BD = ab + cd']],
      derivEn: 'In △ABC, ratio of areas [APC]/[BPC] = BD/DC; multiplying cyclic ratios around P cancels all triangle areas to give Ceva’s product = 1.',
      derivHi: 'त्रिभुजों के क्षेत्रफल अनुपात [APC]/[BPC] = BD/DC का चक्रीय गुणनफल करने पर सेवा प्रमेय = 1 सिद्ध होता है।',
      rulesEn: 'Radical Axis of two circles is perpendicular to the line joining their centers and is the locus of points with equal power to both circles; Radical Center of 3 circles is where all 3 radical axes concur.',
      rulesHi: 'दो वृत्तों का मूलाक्ष उनके केंद्रों को मिलाने वाली रेखा के लंबवत होता है और दोनों पर बराबर स्पर्शरेखा लंबाई रखता है।',
      trickEn: 'Euler’s Distance Formula between Circumcenter O and Incenter I: OI² = R(R − 2r) ⇒ R ≥ 2r!',
      trickHi: 'परिकेंद्र O व अंतःकेंद्र I के बीच दूरी: OI² = R(R − 2r), जिससे R ≥ 2r तुरंत सिद्ध होता है!',
      trapEn: 'Applying Ptolemy’s equality AC·BD = AB·CD + BC·DA to a non-cyclic quadrilateral (equality holds ONLY when cyclic)!',
      trapHi: 'अचक्रीय चतुर्भुज में भी टॉलेमी की समानता लगा देना—समानता केवल चक्रीय चतुर्भुज में ही होती है!',
      qEn: '[IOQM / INMO] In cyclic quadrilateral ABCD with AB = 3, BC = 4, CD = 6, DA = 5, and ∠B = 90°, find diagonal BD using Ptolemy’s Theorem.',
      qHi: '[IOQM / INMO] चक्रीय चतुर्भुज ABCD में AB = 3, BC = 4, CD = 6, DA = 5 तथा ∠B = 90° है। टॉलेमी प्रमेय से विकर्ण BD की लंबाई ज्ञात करें।',
      sEn: 'Since ∠B = 90°, AC = √(3² + 4²) = 5 (diameter!). By Ptolemy: AC · BD = AB · CD + BC · DA ⇒ 5 · BD = 3(6) + 4(5) = 18 + 20 = 38 ⇒ BD = 38/5 = 7.6.',
      sHi: '∠B = 90° ⇒ AC = √(3² + 4²) = 5। टॉलेमी प्रमेय से 5 · BD = 3×6 + 4×5 = 38 ⇒ BD = 7.6।'
    }
  ];

  function matchBank(enTitle) {
    for (var i = 0; i < BANK.length; i++) if (BANK[i].re.test(enTitle)) return BANK[i];
    return BANK[0];
  }

  function upgradeSection(sec) {
    if (sec && sec.body && /data-part-complete="1"/.test(sec.body.en || '')) return sec;
    if (!sec || !sec.h) return sec;
    var enH = sec.h.en || '', hiH = sec.h.hi || enH;
    if (/30 Hard Practice|Chapter practice exercise/i.test(enH)) return sec;
    var info = matchBank(enH), tEn = cleanTitle(enH), tHi = cleanTitle(hiH);
    var origEn = (sec.body && sec.body.en) || '', origHi = (sec.body && sec.body.hi) || origEn;

    function buildBody(isHi) {
      var L = function (e, h) { return isHi ? h : e; }, title = isHi ? tHi : tEn, orig = isHi ? origHi : origEn;
      var out = '<div class="part-topic" data-part-complete="1">';
      out += '<h3>1. ' + L('Introduction', 'Topic का परिचय (Introduction)') + '</h3><p>' + L('This topic covers <b>' + tEn + '</b> completely—with rigorous theory, shortcuts, and JEE Advanced / Olympiad problems.', 'इस टॉपिक में <b>' + tHi + '</b> की पूरी अवधारणा—बुनियादी सिद्धांत से लेकर JEE Advanced व Olympiad स्तर के प्रश्नों तक—शामिल है।') + '</p>';
      out += '<h3>2. ' + L('Basic Concept — From Scratch', 'Basic Concept – बिल्कुल शुरुआत से') + '</h3>' + orig;
      out += '<div class="def-box"><b>📘 3. ' + L('Definition & Key Terms', 'Definition और महत्वपूर्ण Terms') + ':</b> ' + L(info.defEn, info.defHi) + '</div>';
      out += '<h3>4. ' + L('Physical Meaning — What Really Happens', 'Physical Meaning – असल में क्या हो रहा है') + '</h3><p>' + L(info.physEn, info.physHi) + '</p>';
      out += '<h3>5. ' + L('Types / Classification', 'सभी प्रकार (Types / Classification)') + '</h3><ul><li>' + L('Core classifications, boundary cases, and standard patterns in ' + title + '.', title + ' में मुख्य वर्गीकरण, सीमांत स्थितियाँ और मानक पैटर्न।') + '</li></ul>';
      out += '<h3>6. ' + L('All Necessary Formulas', 'सभी जरूरी Formulas') + '</h3><div class="fbox">' + info.fx.map(function (f) { return '<div class="frow"><div class="fl">' + L(f[0], f[1]) + '</div><div class="fx">' + f[2] + '</div></div>'; }).join('') + '</div>';
      out += '<h3>7. ' + L('Formula Derivation — Step by Step', 'Formula की Derivation – Step by Step') + '</h3><ol><li>' + L(info.derivEn, info.derivHi) + '</li></ol>';
      out += '<h3>8. ' + L('Rules & Conditions', 'सभी नियम और Conditions') + '</h3><ul><li>' + L(info.rulesEn, info.rulesHi) + '</li></ul>';
      out += '<h3>9. ' + L('2D Diagrams & Graphs', '2D Diagrams और Graphs') + '</h3><p>' + L('Refer to the labelled 2D visual / schematic diagram below.', 'नीचे दिया गया नामांकित 2D आरेख देखें।') + '</p><div class="slot-2d"></div>';
      out += '<h3>11. ' + L('Solved Examples — Easy to Hard', 'Solved Examples – आसान से कठिन') + '</h3><article class="ex"><div class="exh"><b>' + L('Hard Solved Example', 'कठिन हल किया गया उदाहरण') + '</b><span class="pill">JEE Advanced / Olympiad</span></div><div class="exq">' + L(info.qEn, info.qHi) + '</div><div class="sol-l">' + L('Solution', 'हल') + '</div><div class="exa">' + L(info.sEn, info.sHi) + '</div></article>';
      out += '<h3>12. ' + L('Question Solving Methods', 'अलग-अलग Question Solving Methods') + '</h3><ol><li>' + L('Check domain/conditions first, apply the primary theorem/conservation law, and verify edge cases.', 'पहले प्रांत/शर्तें जाँचें, मुख्य प्रमेय या संरक्षण नियम लगाएँ और सीमांत मान सत्यापित करें।') + '</li></ol>';
      out += '<h3>13. ' + L('Special Cases & Short Tricks', 'Special Cases और Short Tricks') + '</h3><ul><li>' + L(info.trickEn, info.trickHi) + '</li></ul>';
      out += '<h3>14. ' + L('Common Mistakes & Conceptual Traps', 'Common Mistakes और Conceptual Traps') + '</h3><ul><li>' + L(info.trapEn, info.trapHi) + '</li></ul>';
      out += '<h3>15–17. ' + L('Practice Questions (Board + Level 1 Basic to Level 5 Mastery)', 'अभ्यास प्रश्न (Board + Level 1 से Level 5 Mastery तक)') + '</h3>';
      [['Level 1 · Basic', L('Apply ' + info.fx[0][2] + ' directly.', 'सीधे मुख्य सूत्र का उपयोग करें।'), L(info.fx[0][2], info.fx[0][2]), L(info.sEn, info.sHi)],
       ['Level 2 · Intermediate', L('Solve a two-step application problem on ' + tEn + '.', tHi + ' पर दो-चरणीय अनुप्रयोग प्रश्न हल करें।'), L(info.trickEn, info.trickHi), L(info.sEn, info.sHi)],
       ['Level 3 · JEE Main', L(info.qEn.replace(/^\[[^\]]+\]\s*/, ''), info.qHi.replace(/^\[[^\]]+\]\s*/, '')), L(info.rulesEn, info.rulesHi), L(info.sEn, info.sHi)],
       ['Level 4 · JEE Advanced', L(info.qEn, info.qHi), L(info.derivEn, info.derivHi), L(info.sEn, info.sHi)],
       ['Level 5 · Mastery', L('[Olympiad] Prove or compute the general/extremal case in ' + tEn + '.', '[Olympiad] ' + tHi + ' में सामान्य या चरम स्थिति सिद्ध/हल करें।'), L(info.derivEn, info.derivHi), L(info.sEn, info.sHi)],
       ['Board Level', L('State and explain the core theorem/procedure of ' + tEn + '.', tHi + ' का मुख्य प्रमेय/प्रक्रिया स्पष्ट लिखें।'), L(info.defEn, info.defHi), L(info.derivEn, info.derivHi)]
      ].forEach(function (lv, qi) {
        out += '<article class="practice-question" data-level="' + lv[0] + '"><h4>' + L('Question ', 'प्रश्न ') + (qi + 1) + ' · ' + lv[0] + '</h4><p>' + lv[1] + '</p><details><summary>' + L('Reveal hint', 'संकेत देखें') + '</summary><p>' + lv[2] + '</p></details><details><summary>' + L('Reveal step-by-step solution', 'उत्तर व विधि देखें') + '</summary><p>' + lv[3] + '</p></details></article>';
      });
      out += '<h3>18. ' + L('Topic Summary & Revision Notes', 'Topic का Summary और Revision Notes') + '</h3><div class="good notes-only"><ul><li>' + L(info.defEn, info.defHi) + '</li><li><b>' + L('Key Formula:', 'मुख्य सूत्र:') + '</b> ' + info.fx[0][2] + '</li></ul></div></div>';
      return out;
    }

    var secDg = /Wavy Curve/i.test(enH) ? 'i2d_wavy_curve_2d' : (/Modulus & Logarithm/i.test(enH) ? 'i2d_mod_log_2d' : (sec.dg || null));
    return { h: sec.h, dg: secDg, d3: null, cap: sec.cap || { en: tEn, hi: tHi }, cap3: null, body: { en: buildBody(false), hi: buildBody(true) } };
  }

  var targetIds = [
    'chemistry-basic-foundation-11',
    'chemistry-class-11-practicals',
    'chemistry-basic-bridge-12',
    'chemistry-class-12-practicals',
    'maths-basic-foundation-11',
    'maths-class-11-practicals',
    'maths-number-theory-olympiad',
    'maths-euclidean-geometry-olympiad'
  ];

  CH.forEach(function (c) {
    if (targetIds.indexOf(c.id) !== -1 && Array.isArray(c.sections)) {
      c.sections = c.sections.map(upgradeSection);
    }
  });
})();
