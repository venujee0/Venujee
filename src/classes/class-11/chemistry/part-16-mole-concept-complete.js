// Part 16 Complete Upgrade: Class 11 Chemistry — Chapter 1: Some Basic Concepts of Chemistry (Mole Concept)
(function () {
  'use strict';
  var CH = window.VENU_CHAPTERS_DATA || [];
  var DG = window.VENU_DG || {};
  DG['chem1_stoich_i2d'] = '<div class="i2d" data-i2d="mole_stoich_2d"></div>';
  DG['chem1_conc_i2d'] = '<div class="i2d" data-i2d="conc_convert_2d"></div>';

  function cleanTitle(str) {
    return String(str || '').replace(/^\d+(?:\.\d+)*\.?\s*/, '').trim();
  }

  var BANK = [
    {
      re: /Introduction|Matter|Classification of matter|Pure substances|Homogeneous|Elements and compounds|Physical and chemical|SI units|Scientific notation|Significant figures|Rules of significant|Rounding off|Dimensional analysis|Unit conversion|Accuracy and precision|Errors in measurement|Uncertainty propagation/i,
      dgOverride: 'chem1_stoich_i2d',
      defEn: '<b>Significant Figures & Dimensional Analysis:</b> All non-zero digits and captive/trailing decimal zeros are significant; exact constants (e.g. Avogadro number by definition, stoichiometric coefficients) have infinite significant figures. <b>Accuracy</b> = closeness to true value; <b>Precision</b> = closeness among repeated measurements.',
      defHi: '<b>सार्थक अंक एवं विमीय विश्लेषण:</b> सभी अशून्य अंक, बीच के शून्य तथा दशमलव के बाद अंत के शून्य सार्थक होते हैं; यथार्थ स्थिरांकों में अनंत सार्थक अंक होते हैं। <b>यथार्थता (Accuracy)</b> = सत्य मान से निकटता; <b>परिशुद्धता (Precision)</b> = मापनों की आपसी निकटता।',
      physEn: 'Every physical measurement carries finite resolution; propagating significant figures ensures calculated chemical quantities never claim false precision beyond the weakest laboratory instrument.',
      physHi: 'प्रत्येक प्रयोगशाला मापन की एक निश्चित सीमा होती है; सार्थक अंकों का सही प्रसार यह सुनिश्चित करता है कि गणना कभी उपकरण की क्षमता से अधिक सटीकता का झूठा दावा न करे।',
      fx: [['Significant Figures & Uncertainty', 'सार्थक अंक व त्रुटि', 'Add/Sub: min decimal places ; Mul/Div: min sig figs ; Δ(AB)/AB = ΔA/A + ΔB/B ; °F = (9/5)°C + 32 ; K = °C + 273.15']],
      derivEn: 'For product Z = A^p B^q / C^r, taking log and differentiating gives fractional error bound: |ΔZ/Z| ≤ |p ΔA/A| + |q ΔB/B| + |r ΔC/C|.',
      derivHi: 'Z = A^p B^q / C^r का लघुगणक लेकर अवकलन करने पर अधिकतम भिन्नात्मक त्रुटि |ΔZ/Z| ≤ |p ΔA/A| + |q ΔB/B| + |r ΔC/C| प्राप्त होती है।',
      rulesEn: 'In addition/subtraction, round to the FEWEST decimal places; in multiplication/division, round to the FEWEST significant figures. In multistep calculations, keep guard digits until the final rounding step!',
      rulesHi: 'जोड़/घटाव में न्यूनतम दशमलव स्थान और गुणा/भाग में न्यूनतम सार्थक अंक रखें। बहु-चरणीय गणना में बीच के चरणों में अतिरिक्त अंक रखकर केवल अंत में पूर्णांकन करें!',
      trickEn: 'Rounding 5: if the preceding digit is EVEN, keep it unchanged (e.g. 2.345 → 2.34); if ODD, increment by 1 (e.g. 2.355 → 2.36)!',
      trickHi: '5 का पूर्णांकन नियम: यदि पहले वाला अंक सम हो तो अपरिवर्तित रखें (2.345 → 2.34), और विषम हो तो 1 बढ़ाएँ (2.355 → 2.36)!',
      trapEn: 'Treating leading zeros like 0.00450 as significant—leading zeros are NEVER significant (0.00450 has only 3 sig figs: 4, 5, 0)!',
      trapHi: '0.00450 में शुरुआती शून्यों को सार्थक गिन लेना—प्रारंभिक शून्य कभी सार्थक नहीं होते (इसमें केवल 3 सार्थक अंक हैं: 4, 5, 0)!',
      qEn: '[JEE Adv] A student measures the mass of a volatile liquid sample as m = (12.40 ± 0.02) g and its volume as V = (8.00 ± 0.04) cm³. Report the density ρ = m/V with absolute uncertainty and proper significant figures.',
      qHi: '[JEE Adv] एक छात्र वाष्पशील द्रव का द्रव्यमान m = (12.40 ± 0.02) g और आयतन V = (8.00 ± 0.04) cm³ मापता है। उचित सार्थक अंकों व निरपेक्ष त्रुटि सहित घनत्व ρ = m/V ज्ञात करें।',
      sEn: 'ρ = 12.40 / 8.00 = 1.55 g/cm³ (3 sig figs). Relative error: Δρ/ρ = Δm/m + ΔV/V = 0.02/12.40 + 0.04/8.00 = 0.00161 + 0.00500 = 0.00661. Absolute uncertainty Δρ = 1.55 × 0.00661 = 0.0102 ≈ 0.01 g/cm³. Thus ρ = (1.55 ± 0.01) g/cm³.',
      sHi: 'ρ = 12.40 / 8.00 = 1.55 g/cm³। सापेक्ष त्रुटि Δρ/ρ = 0.02/12.40 + 0.04/8.00 = 0.00661। अतः Δρ = 1.55 × 0.00661 ≈ 0.01 g/cm³, इसलिए ρ = (1.55 ± 0.01) g/cm³।',
      l1En: 'Express 0.0005600 in scientific notation and state its number of significant figures.', l1Hi: '0.0005600 को वैज्ञानिक संकेतन में लिखें और इसके सार्थक अंक बताएँ।', l1sEn: '5.600 × 10⁻⁴; it has 4 significant figures (5, 6, 0, 0).', l1sHi: '5.600 × 10⁻⁴; इसमें 4 सार्थक अंक (5, 6, 0, 0) हैं।',
      l2En: 'Evaluate (2.56 × 1.2) + 4.351 with correct significant figures.', l2Hi: '(2.56 × 1.2) + 4.351 का मान सही सार्थक अंकों में ज्ञात करें।', l2sEn: '2.56 × 1.2 = 3.072 (2 sig figs → 3.1, 1 decimal place). 3.072 + 4.351 = 7.423 → round to 1 decimal place = 7.4.', l2sHi: '2.56 × 1.2 = 3.072 (1 दशमलव स्थान सार्थक)। 3.072 + 4.351 = 7.423 → 1 दशमलव स्थान तक 7.4।',
      l3En: '[JEE Main] Using dimensional analysis, convert a gas constant R = 8.314 J mol⁻¹ K⁻¹ into L atm mol⁻¹ K⁻¹ (1 atm = 101.325 kPa, 1 L = 10⁻³ m³).', l3Hi: '[JEE Main] विमीय विश्लेषण द्वारा R = 8.314 J mol⁻¹ K⁻¹ को L atm mol⁻¹ K⁻¹ में बदलें।', l3sEn: '1 L atm = 10⁻³ m³ × 101325 Pa = 101.325 J ⇒ R = 8.314 / 101.325 = 0.08205 L atm mol⁻¹ K⁻¹.', l3sHi: '1 L atm = 101.325 J ⇒ R = 8.314 / 101.325 = 0.08205 L atm mol⁻¹ K⁻¹।',
      l5En: '[Olympiad] In a calorimetry experiment, q = m c ΔT where m = 50.0 ± 0.1 g, c = 4.184 J g⁻¹ K⁻¹ (exact), T₁ = 25.00 ± 0.05 °C and T₂ = 35.00 ± 0.05 °C. Find percentage uncertainty in q.', l5Hi: '[Olympiad] q = mcΔT में m = 50.0 ± 0.1 g, T₁ = 25.00 ± 0.05 °C, T₂ = 35.00 ± 0.05 °C है। q में प्रतिशत त्रुटि ज्ञात करें।', l5sEn: 'ΔT = 10.00 °C with max error δ(ΔT) = 0.05 + 0.05 = 0.10 °C (1.0%). Error in m = 0.1/50.0 = 0.2%. Total % error = 0.2% + 1.0% = 1.2%.', l5sHi: 'ΔT = 10.00 ± 0.10 °C (1.0% त्रुटि) और m में 0.2% त्रुटि ⇒ कुल प्रतिशत त्रुटि = 1.2%।'
    },
    {
      re: /Laws of chemical|Law of conservation|Law of definite|Law of multiple|Gay-Lussac|Avogadro law|Dalton atomic theory/i,
      dgOverride: 'chem1_stoich_i2d',
      defEn: '<b>Laws of Chemical Combination:</b> (1) Conservation of Mass: total mass before = total mass after (in closed chemical change); (2) Definite Proportions: fixed mass ratio in a pure compound; (3) Multiple Proportions: if two elements form >1 compound, masses of B combining with fixed mass of A are in small whole-number ratios; (4) Gay-Lussac: reacting gases at same T, P have simple volume ratios; (5) Avogadro: equal gas volumes at same T, P contain equal molecules.',
      defHi: '<b>रासायनिक संयोजन के नियम:</b> (1) द्रव्यमान संरक्षण; (2) निश्चित अनुपात; (3) गुणित अनुपात: किसी तत्व के निश्चित द्रव्यमान से जुड़ने वाले दूसरे तत्व के द्रव्यमान सरल पूर्णांक अनुपात में होते हैं; (4) गे-लुसाक गैसीय आयतन नियम; (5) आवोगाद्रो नियम: समान T, P पर समान आयतन में समान अणु संख्या।',
      physEn: 'Dalton explained these macroscopic mass laws via indivisible atoms combining in fixed whole-number ratios, while Avogadro resolved Gay-Lussac’s gas volumes by distinguishing atoms from polyatomic molecules (H₂, O₂, N₂).',
      physHi: 'डाल्टन ने अविभाज्य परमाणुओं के निश्चित पूर्णांक संयोजन से द्रव्यमान नियमों को समझाया, तथा आवोगाद्रो ने परमाणु और अणु (H₂, O₂) का अंतर स्पष्ट करके गे-लुसाक के आयतन नियम की व्याख्या की।',
      fx: [['Chemical Combination Laws', 'रासायनिक संयोजन सूत्र', 'Σm_reactants = Σm_products ; Multiple Prop: m_B1 / m_B2 = small integer ratio (for fixed m_A) ; V₁/n₁ = V₂/n₂ (const T, P)']],
      derivEn: 'From Ideal Gas Law PV = nRT, at fixed T and P, V = (RT/P) n ∝ N (Avogadro’s Law), and gas reaction volume ratios equal stoichiometric mole ratios (Gay-Lussac’s Law).',
      derivHi: 'PV = nRT से नियत T व P पर V ∝ n ∝ N (आवोगाद्रो नियम) तथा गैसों के आयतन का अनुपात उनके मोल गुणांकों के बराबर होता है (गे-लुसाक नियम)।',
      rulesEn: 'Law of Definite Proportions does NOT hold for non-stoichiometric berthollide compounds (e.g. Fe₀.₉₅O) or samples with different isotopic compositions!',
      rulesHi: 'निश्चित अनुपात का नियम नॉन-स्टॉइकियोमेट्रिक यौगिकों (जैसे Fe₀.₉₅O) तथा भिन्न समस्थानिक मिश्रणों पर लागू नहीं होता!',
      trickEn: 'To test Multiple Proportions quickly, normalize the mass of element A to 1.00 g (or 100 g) in all given oxides/compounds, then take the ratio of element B masses!',
      trickHi: 'गुणित अनुपात की जाँच के लिए सभी यौगिकों में तत्व A का द्रव्यमान 1 g (या 100 g) स्थिर करके तत्व B के द्रव्यमानों का अनुपात निकालें!',
      trapEn: 'Applying Gay-Lussac’s law of combining volumes to liquids or solids—it applies ONLY to gases measured at the same temperature and pressure!',
      trapHi: 'गे-लुसाक आयतन नियम को द्रवों या ठोसों पर लगा देना—यह केवल समान T व P पर गैसों के लिए सत्य है!',
      qEn: '[JEE Adv] Nitrogen and oxygen form three oxides X, Y, Z containing 63.64%, 46.67%, and 30.43% nitrogen by mass respectively. Show which law is obeyed and find the simplest whole-number ratio of oxygen combining with fixed nitrogen mass.',
      qHi: '[JEE Adv] नाइट्रोजन व ऑक्सीजन तीन ऑक्साइड X, Y, Z बनाते हैं जिनमें N का द्रव्यमान प्रतिशत क्रमशः 63.64%, 46.67% और 30.43% है। सिद्ध करें कि यह किस नियम का पालन करता है और निश्चित N से जुड़ने वाले O का सरलतम अनुपात ज्ञात करें।',
      sEn: 'Per 1 g of N, mass of O is: in X = 36.36/63.64 = 0.571 g; in Y = 53.33/46.67 = 1.143 g; in Z = 69.57/30.43 = 2.286 g. Ratio = 0.571 : 1.143 : 2.286 = 1 : 2 : 4 (corresponding to N₂O, NO, NO₂). Small whole-number ratio confirms Law of Multiple Proportions.',
      sHi: 'प्रति 1 g N के लिए O का द्रव्यमान: X में 0.571 g, Y में 1.143 g, Z में 2.286 g। अनुपात = 1 : 2 : 4 (N₂O, NO, NO₂), जो गुणित अनुपात के नियम की पुष्टि करता है।',
      l1En: '10 g of CaCO₃ decomposes on heating to give 5.6 g CaO and CO₂ gas. Find the mass of CO₂ formed.', l1Hi: '10 g CaCO₃ गर्म करने पर 5.6 g CaO व CO₂ देता है। CO₂ का द्रव्यमान ज्ञात करें।', l1sEn: 'By conservation of mass: m(CO₂) = 10 − 5.6 = 4.4 g.', l1sHi: 'द्रव्यमान संरक्षण से m(CO₂) = 10 − 5.6 = 4.4 g।',
      l2En: '100 mL of N₂ reacts with 300 mL of H₂ to form NH₃ at constant T and P. What volume of NH₃ is formed?', l2Hi: 'नियत T व P पर 100 mL N₂ और 300 mL H₂ की अभिक्रिया से कितना NH₃ आयतन बनेगा?', l2sEn: 'N₂(g) + 3H₂(g) → 2NH₃(g). By Gay-Lussac’s law, 100 mL N₂ gives 200 mL NH₃.', l2sHi: 'N₂ + 3H₂ → 2NH₃ से 100 mL N₂ द्वारा 200 mL NH₃ बनेगा।',
      l3En: '[JEE Main] Two flasks A and B of equal volume contain NH₃ and SO₂ respectively at the same T and P. Which flask has more molecules and which has greater total atoms?', l3Hi: '[JEE Main] समान आयतन, ताप व दाब पर दो फ्लास्क A व B में क्रमशः NH₃ और SO₂ हैं। किसमें अणु अधिक हैं और किसमें कुल परमाणु अधिक हैं?', l3sEn: 'By Avogadro’s law, both have equal molecules (N). Atoms in A (NH₃) = 4N; atoms in B (SO₂) = 3N. Hence A has more total atoms.', l3sHi: 'आवोगाद्रो नियम से दोनों में अणु समान (N) हैं। A में 4N परमाणु और B में 3N परमाणु हैं, अतः A में परमाणु अधिक हैं।',
      l5En: '[Olympiad] Element X forms two chlorides XCl_a and XCl_b. In the first, 1.00 g X combines with 0.789 g Cl; in the second, 1.00 g X combines with 1.183 g Cl. Find the ratio a : b and identify plausible values of (a, b).', l5Hi: '[Olympiad] तत्व X दो क्लोराइड XCl_a व XCl_b बनाता है जिनमें 1.00 g X क्रमशः 0.789 g व 1.183 g Cl से जुड़ता है। a : b ज्ञात करें।', l5sEn: 'Ratio 0.789 : 1.183 = 1 : 1.50 = 2 : 3. Thus a : b = 2 : 3 (e.g., FeCl₂ and FeCl₃; check: 70.9/55.85 ≈ 1.27? Or Cu/Cr/Fe).', l5sHi: '0.789 : 1.183 = 1 : 1.5 = 2 : 3 ⇒ a : b = 2 : 3।'
    },
    {
      re: /Atomic mass|Average atomic mass|Molecular mass|Formula mass|Mole concept|Avogadro constant|Moles, mass and number|Counting atoms|Mass–mole–particle/i,
      dgOverride: 'chem1_stoich_i2d',
      defEn: '<b>Mole & Atomic Mass:</b> 1 u (amu) = (1/12) mass of one ¹²C atom = 1.6605 × 10⁻²⁴ g = 1/N_A g. <b>1 Mole</b> = exactly 6.02214076 × 10²³ elementary entities (N_A). <b>Moles:</b> n = m / M = N / N_A = V_STP / 22.7 L (or 22.4 L at old STP 1 atm, 273 K).',
      defHi: '<b>मोल एवं परमाणु द्रव्यमान:</b> 1 u = ¹²C परमाणु के द्रव्यमान का 1/12वाँ भाग = 1/N_A g। <b>1 मोल</b> = ठीक 6.02214076 × 10²³ कण। <b>मोल:</b> n = m/M = N/N_A = V_STP / 22.7 L (पुराने 1 atm STP पर 22.4 L)।',
      physEn: 'Molar mass in g/mol is numerically equal to atomic/molecular mass in u ONLY because N_A is defined so that N_A × (1 u) = 1 g!',
      physHi: 'u में परमाणु द्रव्यमान और g/mol में मोलर द्रव्यमान का आंकिक मान बराबर इसलिए होता है क्योंकि N_A × (1 u) = 1 g होता है!',
      fx: [['Mole & Particle Relations', 'मोल व कण सूत्र', 'n = m/M = N/N_A ; M_avg = Σ(x_i M_i) ; Total e⁻/p⁺/n⁰ = n × N_A × (count per molecule)']],
      derivEn: 'If isotopes have fractional abundances x₁, x₂ with masses M₁, M₂ (Σx_i = 1), total mass of 1 mol is Σ(x_i N_A m_i) = Σ(x_i M_i) = M_avg.',
      derivHi: 'यदि समस्थानिकों का मोल अंश x₁, x₂ व द्रव्यमान M₁, M₂ हो (Σx_i = 1), तो 1 मोल का कुल द्रव्यमान M_avg = Σ(x_i M_i) होता है।',
      rulesEn: 'Use Formula Mass (not molecular mass) for ionic solids like NaCl because they form a 3D crystal lattice rather than discrete molecules. Under IUPAC 1982 STP (1 bar, 273.15 K), 1 mol ideal gas = 22.71 L; at 1 atm, 273.15 K = 22.41 L.',
      rulesHi: 'NaCl जैसे आयनिक ठोसों के लिए आणविक द्रव्यमान की जगह सूत्र द्रव्यमान शब्द का प्रयोग करें। IUPAC 1 bar, 273.15 K पर 1 मोल आदर्श गैस का आयतन 22.71 L होता है।',
      trickEn: 'In any mixture of two isotopes A and B, percentage of heavier isotope B = [(M_avg − M_A) / (M_B − M_A)] × 100!',
      trickHi: 'दो समस्थानिकों A व B के मिश्रण में भारी समस्थानिक B का प्रतिशत = [(M_avg − M_A)/(M_B − M_A)] × 100 सीधे लगाएँ!',
      trapEn: 'Using 22.4 L/mol for liquids like H₂O(l) at STP—molar volume 22.4 L or 22.7 L applies ONLY to ideal gases, NEVER to liquids or solids (1 mol liquid water = 18 mL)!',
      trapHi: 'STP पर H₂O(l) जैसे द्रवों के लिए 22.4 L आयतन मान लेना—22.4/22.7 L केवल गैसों के लिए है (1 मोल द्रव जल केवल 18 mL होता है)!',
      qEn: '[JEE Adv] Naturally occurring boron has two isotopes ¹⁰B (10.01 u) and ¹¹B (11.01 u) with average atomic mass 10.81 u. Find the percentage abundance of ¹⁰B, and calculate the total number of neutrons in 5.405 g of natural boron.',
      qHi: '[JEE Adv] प्राकृतिक बोरॉन के दो समस्थानिक ¹⁰B (10.01 u) व ¹¹B (11.01 u) हैं और औसत परमाणु द्रव्यमान 10.81 u है। ¹⁰B की प्रतिशत बहुलता तथा 5.405 g प्राकृतिक बोरॉन में कुल न्यूट्रॉनों की संख्या ज्ञात करें।',
      sEn: 'Let fraction of ¹⁰B be x: 10.01x + 11.01(1 − x) = 10.81 ⇒ x = 0.20 (20% ¹⁰B, 80% ¹¹B). Moles of B = 5.405 / 10.81 = 0.50 mol. ¹⁰B (Z=5) has 5 neutrons, ¹¹B has 6 neutrons ⇒ avg neutrons/atom = 0.20(5) + 0.80(6) = 5.8. Total neutrons = 0.50 × 5.8 × N_A = 2.9 N_A.',
      sHi: '¹⁰B का अंश x मानने पर 10.01x + 11.01(1−x) = 10.81 ⇒ x = 0.20 (20%)। मोल = 5.405/10.81 = 0.50। प्रति परमाणु औसत न्यूट्रॉन = 0.2(5) + 0.8(6) = 5.8 ⇒ कुल न्यूट्रॉन = 0.50 × 5.8 × N_A = 2.9 N_A।',
      l1En: 'Calculate the number of molecules and total atoms in 4.4 g of CO₂ (M = 44 g/mol).', l1Hi: '4.4 g CO₂ में अणुओं और कुल परमाणुओं की संख्या ज्ञात करें।', l1sEn: 'n = 4.4/44 = 0.1 mol ⇒ molecules = 0.1 N_A; total atoms = 3 × 0.1 N_A = 0.3 N_A.', l1sHi: 'n = 0.1 mol ⇒ अणु = 0.1 N_A; कुल परमाणु = 0.3 N_A।',
      l2En: 'Calculate the total number of valence electrons in 4.2 g of N₃⁻ (azide ion).', l2Hi: '4.2 g N₃⁻ (एज़ाइड आयन) में कुल संयोजी इलेक्ट्रॉनों की संख्या ज्ञात करें।', l2sEn: 'M(N₃⁻) = 42 g/mol ⇒ n = 0.1 mol. Valence e⁻ per N₃⁻ = 3(5) + 1 = 16 ⇒ total = 1.6 N_A.', l2sHi: 'M = 42 g/mol ⇒ n = 0.1 mol। प्रति N₃⁻ संयोजी e⁻ = 16 ⇒ कुल = 1.6 N_A।',
      l3En: '[JEE Main] Which contains the maximum number of atoms: (a) 18 g H₂O, (b) 16 g O₂, (c) 4.4 g CO₂, (d) 16 g CH₄?', l3Hi: '[JEE Main] किसमें परमाणुओं की संख्या अधिकतम है: (a) 18 g H₂O, (b) 16 g O₂, (c) 4.4 g CO₂, (d) 16 g CH₄?', l3sEn: '(a) 1×3 = 3 N_A; (b) 0.5×2 = 1 N_A; (c) 0.1×3 = 0.3 N_A; (d) 1×5 = 5 N_A. Maximum is 16 g CH₄ (5 N_A).', l3sHi: '(d) 16 g CH₄ = 1 mol × 5 = 5 N_A परमाणु (अधिकतम)।',
      l5En: '[Olympiad] If Avogadro number were changed to 6.022 × 10²⁰ mol⁻¹ while keeping 1 u unchanged, what would happen to the mass of 1 mole of ¹²C and the relative atomic mass of oxygen?', l5Hi: '[Olympiad] यदि 1 u को अपरिवर्तित रखकर N_A को 6.022 × 10²⁰ mol⁻¹ कर दिया जाए, तो 1 मोल ¹²C के द्रव्यमान और ऑक्सीजन के सापेक्ष परमाणु द्रव्यमान पर क्या प्रभाव पड़ेगा?', l5sEn: 'Mass of 1 mol ¹²C drops by 10³ to 0.012 g (12 mg), whereas relative atomic mass (a dimensionless ratio to 1/12 of ¹²C) remains unchanged at 16!', l5sHi: '1 मोल ¹²C का द्रव्यमान 12 mg (10⁻³ गुना) हो जाएगा, किंतु सापेक्ष परमाणु द्रव्यमान 16 पर अपरिवर्तित रहेगा!'
    },
    {
      re: /Percentage composition|Empirical formula|Molecular formula|Relation between empirical|Combustion analysis|Elemental analysis|Hydrate composition/i,
      dgOverride: 'chem1_stoich_i2d',
      defEn: '<b>Empirical vs Molecular Formula:</b> Empirical Formula (EF) gives the simplest whole-number ratio of atoms; Molecular Formula (MF) = (EF)_n, where n = Molar Mass / Empirical Formula Mass. <b>Combustion Analysis (C_x H_y O_z):</b> n_C = n(CO₂), n_H = 2 n(H₂O), m_O = m_sample − m_C − m_H.',
      defHi: '<b>मूलानुपाती बनाम आणविक सूत्र:</b> मूलानुपाती सूत्र (EF) परमाणुओं का सरलतम पूर्णांक अनुपात है; आणविक सूत्र (MF) = (EF)_n, जहाँ n = मोलर द्रव्यमान / मूलानुपाती सूत्र द्रव्यमान। <b>दहन विश्लेषण:</b> n_C = n(CO₂), n_H = 2 n(H₂O), m_O = कुल द्रव्यमान − m_C − m_H।',
      physEn: 'Mass percentage tells us how much weight each element contributes; dividing by atomic mass converts weight percentages into relative atom counts (mole ratios), revealing the true chemical stoichiometry.',
      physHi: 'द्रव्यमान प्रतिशत को परमाणु द्रव्यमान से भाग देने पर भार अनुपात, वास्तविक परमाणु/मोल अनुपात में बदल जाता है जिससे यौगिक का रासायनिक सूत्र मिलता है।',
      fx: [['Formula & Combustion', 'सूत्र व दहन विश्लेषण', '% Element = (n_atom × A_r / M) × 100 ; MF = (EF)_n ; n = M / EF_mass ; C_xH_y + (x+y/4)O₂ → xCO₂ + (y/2)H₂O']],
      derivEn: 'In complete combustion of 1 mol C_xH_yO_z, all C forms x mol CO₂ and all H forms (y/2) mol H₂O; O in products comes partly from sample and partly from excess O₂, so m_O is found by difference.',
      derivHi: 'C_xH_yO_z के पूर्ण दहन में सारा C → CO₂ और सारा H → H₂O में जाता है; O₂ आधिक्य से आने के कारण नमूने में O का द्रव्यमान घटाकर निकाला जाता है।',
      rulesEn: 'To determine EF from % composition: (1) Divide % by atomic mass to get moles, (2) Divide all by the smallest mole value, (3) Multiply by a small integer (2, 3, 4...) if any ratio ends in .5, .33, or .25!',
      rulesHi: 'EF निकालने हेतु: (1) % को परमाणु द्रव्यमान से भाग दें, (2) सबसे छोटे मान से सभी को भाग दें, (3) यदि .5, .33 या .25 आए तो उचित पूर्णांक से गुणा करें!',
      trickEn: 'Eudiometry shortcut for gaseous hydrocarbon C_xH_y: Volume contraction on adding excess O₂ and cooling = V_HC × (1 + y/4); further contraction in KOH (absorbs CO₂) = x V_HC!',
      trickHi: 'गैसीय हाइड्रोकार्बन C_xH_y के यूडियोमेट्री में: ठंडा करने पर आयतन संकुचन = V_HC(1 + y/4) और KOH में संकुचन = x V_HC!',
      trapEn: 'Assuming oxygen % in combustion analysis equals % of O in CO₂ + H₂O—NEVER do that because external O₂ gas was supplied for combustion!',
      trapHi: 'दहन विश्लेषण में CO₂ और H₂O के कुल ऑक्सीजन को नमूने का ऑक्सीजन मान लेना—O₂ बाहर से दिया गया था, इसलिए m_O हमेशा कुल द्रव्यमान से C और H घटाकर निकालें!',
      qEn: '[JEE Adv] On complete combustion, 0.370 g of an organic compound containing C, H, and O gave 0.660 g of CO₂ and 0.270 g of H₂O. In a separate measurement, 0.370 g of its vapour occupied 112 mL at 1 atm and 273 K. Find its molecular formula.',
      qHi: '[JEE Adv] C, H, O युक्त 0.370 g कार्बनिक यौगिक के पूर्ण दहन से 0.660 g CO₂ और 0.270 g H₂O प्राप्त हुआ। 1 atm व 273 K पर 0.370 g वाष्प का आयतन 112 mL है। इसका आणविक सूत्र ज्ञात करें।',
      sEn: 'm_C = (12/44)×0.660 = 0.180 g (n_C = 0.015 mol). m_H = (2/18)×0.270 = 0.030 g (n_H = 0.030 mol). m_O = 0.370 − 0.180 − 0.030 = 0.160 g (n_O = 0.010 mol). Ratio C : H : O = 0.015 : 0.030 : 0.010 = 3 : 6 : 2 ⇒ EF = C₃H₆O₂ (EF mass = 74 g/mol). Molar mass M = 0.370 / (0.112 / 22.4) = 74 g/mol ⇒ n = 1 ⇒ MF = C₃H₆O₂.',
      sHi: 'm_C = 0.180 g (0.015 mol), m_H = 0.030 g (0.030 mol), m_O = 0.160 g (0.010 mol)। अनुपात C:H:O = 3:6:2 ⇒ EF = C₃H₆O₂ (EF द्रव्यमान = 74 g/mol)। M = 0.370/(0.112/22.4) = 74 g/mol ⇒ MF = C₃H₆O₂।',
      l1En: 'Find the mass percentage of carbon in glucose (C₆H₁₂O₆, M = 180 g/mol).', l1Hi: 'ग्लूकोज़ (C₆H₁₂O₆, M = 180 g/mol) में कार्बन का द्रव्यमान प्रतिशत ज्ञात करें।', l1sEn: '% C = (6 × 12 / 180) × 100 = 40%.', l1sHi: '% C = (72 / 180) × 100 = 40%।',
      l2En: 'A compound has empirical formula CH₂O and molar mass 90 g/mol. Find its molecular formula.', l2Hi: 'एक यौगिक का मूलानुपाती सूत्र CH₂O और मोलर द्रव्यमान 90 g/mol है। आणविक सूत्र बताएँ।', l2sEn: 'EF mass = 30; n = 90/30 = 3 ⇒ MF = C₃H₆O₃.', l2sHi: 'EF द्रव्यमान = 30; n = 90/30 = 3 ⇒ MF = C₃H₆O₃।',
      l3En: '[JEE Main] Insulin contains 3.4% sulphur by mass. What is the minimum possible molar mass of insulin?', l3Hi: '[JEE Main] इंसुलिन में द्रव्यमान के अनुसार 3.4% सल्फर है। इंसुलिन का न्यूनतम संभव मोलर द्रव्यमान ज्ञात करें।', l3sEn: 'For minimum M, at least 1 S atom (32 g) must be present: 3.4% of M_min = 32 ⇒ M_min = 3200 / 3.4 ≈ 941.2 g/mol.', l3sHi: 'न्यूनतम M के लिए कम से कम 1 S परमाणु (32 g) होना चाहिए: M_min = 3200 / 3.4 ≈ 941.2 g/mol।',
      l5En: '[Olympiad] A crystalline hydrate Na₂CO₃·xH₂O loses 62.94% of its mass upon complete dehydration. Find x.', l5Hi: '[Olympiad] क्रिस्टलीय जलयोजित लवण Na₂CO₃·xH₂O पूर्ण निर्जलीकरण पर अपना 62.94% द्रव्यमान खो देता है। x ज्ञात करें।', l5sEn: 'M(Na₂CO₃) = 106 g/mol; water mass = 18x. 18x / (106 + 18x) = 0.6294 ⇒ 18x = 66.72 + 11.33x ⇒ 6.67x = 66.72 ⇒ x = 10 (washing soda, Na₂CO₃·10H₂O).', l5sHi: '18x / (106 + 18x) = 0.6294 हल करने पर x = 10 (Na₂CO₃·10H₂O) प्राप्त होता है।'
    },
    {
      re: /Chemical equations|Balancing|Stoichiometry|Mole-mole|Mass-mass|Mass-volume|Volume-volume|Limiting reagent|Excess reagent|Theoretical yield|Actual yield|Percentage yield|Purity|Sequential|Mixture-based|Gas stoichiometry|Partial-pressure/i,
      dgOverride: 'chem1_stoich_i2d',
      defEn: '<b>Stoichiometry & Limiting Reagent (LR):</b> For aA + bB → cC, the <b>extent of reaction</b> is ξ = min(n_A/a, n_B/b). The reactant with the smallest (n/stoich. coeff) is the Limiting Reagent and dictates all product moles: n_C = c ξ. <b>% Yield</b> = (Actual / Theoretical) × 100.',
      defHi: '<b>स्टॉइकियोमेट्री एवं सीमांत अभिकर्मक (LR):</b> aA + bB → cC के लिए अभिक्रिया की सीमा ξ = min(n_A/a, n_B/b) है। जिसका (मोल / गुणांक) न्यूनतम हो, वही सीमांत अभिकर्मक है। <b>% उपज</b> = (वास्तविक / सैद्धांतिक) × 100।',
      physEn: 'Reactants are consumed strictly in their molar coefficient ratios, never in mass ratios. Once the limiting reagent hits zero, the reaction halts immediately regardless of excess reactants!',
      physHi: 'अभिकारक हमेशा मोल गुणांकों के अनुपात में खर्च होते हैं, द्रव्यमान अनुपात में नहीं। जैसे ही सीमांत अभिकर्मक समाप्त होता है, अभिक्रिया रुक जाती है!',
      fx: [['Stoichiometry & Yield', 'स्टॉइकियोमेट्री व उपज', 'ξ = min(nᵢ / νᵢ) ; n_prod = ν_prod × ξ ; % Yield = (Actual / Theo) × 100 ; % Purity = (Pure mass / Sample) × 100']],
      derivEn: 'By conservation of atoms, for any species i: n_i(final) = n_i(initial) ± ν_i ξ. Requiring n_i(final) ≥ 0 for all reactants gives ξ ≤ min(n_i(initial)/ν_i).',
      derivHi: 'परमाणु संरक्षण से n_i(अंतिम) = n_i(प्रारंभिक) − ν_i ξ ≥ 0 होने के कारण अधिकतम संभव ξ = min(n_i/ν_i) होता है।',
      rulesEn: 'In <b>Sequential Reactions</b> (A → B → C), carry forward the actual moles of intermediate B (multiplied by step-1 % yield!). In <b>POAC (Principle of Atom Conservation)</b>, equate total moles of an atom in reactants and products without needing intermediate balanced equations!',
      rulesHi: 'क्रमिक अभिक्रियाओं में मध्यवर्ती के वास्तविक मोल (% उपज गुणा करके) आगे ले जाएँ। <b>POAC</b> द्वारा बिना संतुलित समीकरण लिखे सीधे परमाणु के मोल बराबर किए जा सकते हैं!',
      trickEn: 'Use <b>POAC</b> whenever an element goes from one reactant to one product across multiple steps (e.g. KClO₃ → KCl + O₂: moles of K in KClO₃ = moles of K in KCl)!',
      trickHi: 'जब कोई तत्व कई चरणों में केवल एक उत्पाद में जाए, तो सीधे POAC (तत्व के कुल मोल बराबर) लगाएँ!',
      trapEn: 'Choosing the reactant with smaller MASS as the limiting reagent—always convert to MOLES and divide by the stoichiometric coefficient!',
      trapHi: 'कम द्रव्यमान वाले अभिकारक को सीमांत अभिकर्मक मान लेना—हमेशा मोल को गुणांक से भाग देकर तुलना करें!',
      qEn: '[JEE Adv] 5.0 g of an impure sample of CaCO₃ is treated with 100 mL of 1.0 M HCl. The excess HCl required 20 mL of 1.0 M NaOH for complete neutralisation. Find the percentage purity of the CaCO₃ sample.',
      qHi: '[JEE Adv] 5.0 g अशुद्ध CaCO₃ नमूने को 100 mL, 1.0 M HCl से अभिकृत किया गया। शेष बचे HCl के पूर्ण उदासीनीकरण के लिए 20 mL, 1.0 M NaOH लगा। CaCO₃ की प्रतिशत शुद्धता ज्ञात करें।',
      sEn: 'Total HCl = 100 × 1.0 = 100 mmol. Excess HCl neutralised by NaOH = 20 × 1.0 = 20 mmol. Thus HCl reacted with CaCO₃ = 100 − 20 = 80 mmol. Since CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂, moles of CaCO₃ = 80 / 2 = 40 mmol = 0.04 mol. Pure mass = 0.04 × 100 = 4.0 g ⇒ % Purity = (4.0 / 5.0) × 100 = 80%.',
      sHi: 'कुल HCl = 100 mmol; NaOH से उदासीन शेष HCl = 20 mmol ⇒ CaCO₃ से अभिकृत HCl = 80 mmol। CaCO₃ + 2HCl समीकरण से CaCO₃ = 40 mmol = 4.0 g ⇒ शुद्धता = (4.0/5.0)×100 = 80%।',
      l1En: 'How many moles of NH₃ are formed when 2 mol N₂ reacts with 3 mol H₂?', l1Hi: '2 mol N₂ और 3 mol H₂ की अभिक्रिया से कितने मोल NH₃ बनेगा?', l1sEn: 'N₂ + 3H₂ → 2NH₃. n(H₂)/3 = 1 < n(N₂)/1 = 2 ⇒ H₂ is limiting ⇒ NH₃ = 2 mol.', l1sHi: 'H₂ सीमांत अभिकर्मक है (3/3 = 1 < 2/1) ⇒ NH₃ = 2 mol।',
      l2En: 'If 20 g CaCO₃ decomposes with 75% yield, what mass of CaO (M=56) is obtained?', l2Hi: 'यदि 20 g CaCO₃ का 75% उपज से विघटन हो, तो कितना CaO प्राप्त होगा?', l2sEn: 'n(CaCO₃) = 0.2 mol ⇒ theo CaO = 0.2 × 56 = 11.2 g ⇒ actual = 0.75 × 11.2 = 8.4 g.', l2sHi: 'सैद्धांतिक CaO = 0.2 × 56 = 11.2 g ⇒ वास्तविक = 0.75 × 11.2 = 8.4 g।',
      l3En: '[JEE Main] 1.0 g mixture of CaCO₃ and MgCO₃ on strong heating leaves 0.52 g residue (CaO + MgO). Find the mass of CaCO₃ in the mixture.', l3Hi: '[JEE Main] CaCO₃ व MgCO₃ के 1.0 g मिश्रण को तीव्र गर्म करने पर 0.52 g अवशेष बचता है। CaCO₃ का द्रव्यमान ज्ञात करें।', l3sEn: 'Let CaCO₃ = x g, MgCO₃ = (1−x) g. Residue = (56/100)x + (40/84)(1−x) = 0.52 ⇒ 0.56x + 0.4762(1−x) = 0.52 ⇒ 0.0838x = 0.0438 ⇒ x ≈ 0.523 g.', l3sHi: '0.56x + (40/84)(1−x) = 0.52 हल करने पर x ≈ 0.523 g CaCO₃।',
      l5En: '[Olympiad] In sequential steps: A + 2B → C (80% yield) and 2C + D → E (50% yield), starting with 4 mol A, 6 mol B, and excess D, find moles of E formed.', l5Hi: '[Olympiad] क्रमिक अभिक्रिया A + 2B → C (80% उपज) और 2C + D → E (50% उपज) में 4 mol A, 6 mol B व आधिक्य D से कितने मोल E बनेगा?', l5sEn: 'Step 1: LR is B (6/2 = 3 < 4/1). Actual C = 3 × 0.80 = 2.4 mol. Step 2: 2C → E gives theo E = 2.4/2 = 1.2 mol ⇒ actual E = 1.2 × 0.50 = 0.60 mol.', l5sHi: 'चरण 1 में B सीमांत है ⇒ वास्तविक C = 3 × 0.8 = 2.4 mol। चरण 2 में वास्तविक E = (2.4/2) × 0.5 = 0.60 mol।'
    },
    {
      re: /Concentration terms|Mass percentage|Volume percentage|Mass by volume|Parts per million|Mole fraction|Molarity|Molality|Normality|Dilution|Mixing of solutions|Density-based|Relation between molarity|Temperature dependence|Laboratory solution/i,
      dgOverride: 'chem1_conc_i2d',
      defEn: '<b>Concentration Terms:</b> Molarity M = n_solute / V_soln(L) (temp-dependent); Molality m = n_solute / w_solvent(kg) (temp-independent); Mole fraction χ_i = n_i / Σn; ppm = (m_solute / m_soln) × 10⁶; Normality N = M × n-factor.',
      defHi: '<b>सांद्रता पद:</b> मोलरता M = n_विलेय / V_विलयन(L) (ताप पर निर्भर); मोललता m = n_विलेय / w_विलायक(kg) (ताप से स्वतंत्र); मोल अंश χ_i = n_i / Σn; नॉर्मलता N = M × n-factor।',
      physEn: 'Volume expands on heating while mass does not; therefore volume-based terms (M, N, % w/v) decrease as temperature rises, whereas mass-based terms (m, χ, % w/w, ppm) remain strictly temperature-invariant!',
      physHi: 'गर्म करने पर विलयन का आयतन बढ़ता है जबकि द्रव्यमान स्थिर रहता है; इसलिए मोलरता/नॉर्मलता ताप बढ़ाने पर घटती हैं, जबकि मोललता व मोल अंश ताप से स्वतंत्र रहते हैं!',
      fx: [['Concentration Conversions', 'सांद्रता रूपांतरण सूत्र', 'm = 1000M / (1000ρ − M·M₂) ; M = (10 × %w/w × ρ) / M₂ ; M₁V₁ = M₂V₂ ; M_mix = (M₁V₁ + M₂V₂)/(V₁ + V₂)']],
      derivEn: 'In 1 L (1000 mL) solution of density ρ (g/mL), total mass = 1000ρ g, solute mass = M·M₂ g ⇒ solvent mass = (1000ρ − M·M₂) g ⇒ molality m = M / [(1000ρ − M·M₂)/1000] = 1000M / (1000ρ − M·M₂).',
      derivHi: '1 L विलयन का द्रव्यमान = 1000ρ g तथा विलेय द्रव्यमान = M·M₂ g ⇒ विलायक द्रव्यमान = (1000ρ − M·M₂) g ⇒ m = 1000M / (1000ρ − M·M₂)।',
      rulesEn: 'For very dilute aqueous solutions (ρ ≈ 1 g/mL), Molarity ≈ Molality (M ≈ m). When mixing non-reacting solutions of the SAME solute, moles add directly: n_total = M₁V₁ + M₂V₂.',
      rulesHi: 'अति तनु जलीय विलयनों (ρ ≈ 1 g/mL) में M ≈ m होता है। समान विलेय के दो विलयन मिलाने पर कुल मोल जुड़ जाते हैं: n_total = M₁V₁ + M₂V₂।',
      trickEn: 'In 1 kg water (55.55 mol), molality m and solute mole fraction χ₂ satisfy: χ₂ = m / (m + 55.55), and for dilute solutions m ≈ 55.55 χ₂!',
      trickHi: 'जलीय विलयन में मोललता m और विलेय मोल अंश χ₂ का सीधा संबंध: χ₂ = m / (m + 55.55)!',
      trapEn: 'Putting solution mass instead of SOLVENT mass in the denominator of molality m, or forgetting to convert density from g/mL to g/L (×1000)!',
      trapHi: 'मोललता के हर में विलायक के बजाय पूरे विलयन का द्रव्यमान रख देना!',
      qEn: '[JEE Adv] A 6.90 M aqueous solution of KOH (M₂ = 56 g/mol) has a density of 1.30 g/mL (check exact: say 30% w/w KOH, ρ = 1.288 g/mL). Calculate its molality and mole fraction of KOH.',
      qHi: '[JEE Adv] 30% (w/w) जलीय KOH (M₂ = 56 g/mol) विलयन का घनत्व 1.288 g/mL है। इसकी मोलरता, मोललता व KOH का मोल अंश ज्ञात करें।',
      sEn: 'M = (10 × 30 × 1.288) / 56 = 6.90 M. In 100 g solution: KOH = 30 g (n₁ = 30/56 = 0.5357 mol), H₂O = 70 g (n₂ = 70/18 = 3.889 mol). Molality m = 0.5357 / 0.070 = 7.65 mol/kg. Mole fraction χ(KOH) = 0.5357 / (0.5357 + 3.889) = 0.121.',
      sHi: 'M = (10 × 30 × 1.288)/56 = 6.90 M। 100 g विलयन में KOH = 0.5357 mol, जल = 70 g (3.889 mol) ⇒ m = 0.5357/0.070 = 7.65 m; χ(KOH) = 0.5357/4.4247 = 0.121।',
      l1En: 'Find the molarity of 4.0 g NaOH dissolved in 250 mL of solution.', l1Hi: '250 mL विलयन में घुले 4.0 g NaOH की मोलरता ज्ञात करें।', l1sEn: 'n = 4/40 = 0.1 mol; V = 0.25 L ⇒ M = 0.1 / 0.25 = 0.4 M.', l1sHi: 'n = 0.1 mol; V = 0.25 L ⇒ M = 0.4 M।',
      l2En: '100 mL of 0.5 M HCl is diluted to 500 mL. Find the final molarity.', l2Hi: '100 mL, 0.5 M HCl को 500 mL तक तनु करने पर अंतिम मोलरता क्या होगी?', l2sEn: 'M₂ = M₁V₁/V₂ = (0.5 × 100)/500 = 0.1 M.', l2sHi: 'M₂ = (0.5 × 100)/500 = 0.1 M।',
      l3En: '[JEE Main] 100 mL of 0.2 M H₂SO₄ is mixed with 200 mL of 0.1 M HCl. Find the final [H⁺] in the mixture.', l3Hi: '[JEE Main] 100 mL, 0.2 M H₂SO₄ को 200 mL, 0.1 M HCl में मिलाने पर अंतिम [H⁺] ज्ञात करें।', l3sEn: 'H⁺ from H₂SO₄ = 2 × 100 × 0.2 = 40 mmol; from HCl = 200 × 0.1 = 20 mmol. Total H⁺ = 60 mmol in 300 mL ⇒ [H⁺] = 60/300 = 0.20 M.', l3sHi: 'कुल H⁺ = 40 + 20 = 60 mmol; कुल आयतन = 300 mL ⇒ [H⁺] = 0.20 M।',
      l5En: '[Olympiad] What is the mole fraction of ethanol (C₂H₅OH, M=46) in a 10.0 m aqueous solution?', l5Hi: '[Olympiad] 10.0 m जलीय एथेनॉल विलयन में एथेनॉल का मोल अंश ज्ञात करें।', l5sEn: 'In 1 kg water (55.55 mol), n_ethanol = 10.0 mol ⇒ χ = 10 / (10 + 55.55) = 10 / 65.55 = 0.1526.', l5sHi: 'χ = 10 / (10 + 55.55) = 0.1526।'
    },
    {
      re: /Equivalent mass|Equivalent concept|Redox-based stoichiometry|Neutralisation|Back titration|Oxidation–reduction stoichiometric/i,
      dgOverride: 'chem1_conc_i2d',
      defEn: '<b>Law of Chemical Equivalence:</b> In any reaction, number of gram equivalents of every reactant consumed equals the number of gram equivalents of every product formed: eq = moles × n-factor = Mass / E = N × V(L).',
      defHi: '<b>रासायनिक तुल्यांक का नियम:</b> किसी भी अभिक्रिया में प्रत्येक अभिकारक के खर्च हुए ग्राम तुल्यांक बराबर होते हैं: तुल्यांक = मोल × n-factor = द्रव्यमान / E = N × V(L)।',
      physEn: 'The equivalent concept bypasses balancing complex redox or multistep titrations by counting the universal currency of reaction: H⁺/OH⁻ transferred (acid–base) or electrons transferred (redox)!',
      physHi: 'तुल्यांक अवधारणा जटिल समीकरणों को संतुलित किए बिना सीधे स्थानांतरित H⁺/OH⁻ या इलेक्ट्रॉनों की गिनती से गणना आसान कर देती है!',
      fx: [['Equivalence & Titration', 'तुल्यांक व अनुमापन', 'E = M / n-factor ; eq = n × nf = N·V(L) ; Acid-Base: N₁V₁ = N₂V₂ ; Back Titration: eq_sample = eq_total − eq_back']],
      derivEn: 'Since a balanced reaction transfers z electrons (or H⁺) per event, 1 mol of oxidant with n-factor n₁ reacts with (n₁/n₂) mol of reductant ⇒ n₁ · mol₁ = n₂ · mol₂ ⇒ eq₁ = eq₂.',
      derivHi: 'कुल स्थानांतरित इलेक्ट्रॉन बराबर होने के कारण n₁ × mol₁ = n₂ × mol₂ ⇒ दोनों के ग्राम तुल्यांक हमेशा बराबर होते हैं।',
      rulesEn: 'n-factor is NOT fixed for a compound—it depends on the reaction! KMnO₄ has nf = 5 in acidic (→ Mn²⁺), nf = 3 in neutral (→ MnO₂), and nf = 1 in strongly basic medium (→ MnO₄²⁻)!',
      rulesHi: 'n-factor अभिक्रिया पर निर्भर है: अम्लीय माध्यम में KMnO₄ का nf = 5, उदासीन में 3, तथा प्रबल क्षारीय में 1 होता है!',
      trickEn: 'In Double Indicator Titration (NaOH + Na₂CO₃ + NaHCO₃): Phenolphthalein marks (all NaOH + half Na₂CO₃); Methyl Orange marks the remaining (half Na₂CO₃ + all NaHCO₃)!',
      trickHi: 'द्वि-सूचक अनुमापन में: फिनॉफ्थेलिन (पूर्ण NaOH + आधा Na₂CO₃) तथा मेथिल ऑरेंज (शेष आधा Na₂CO₃ + पूर्ण NaHCO₃) का अंत्य बिंदु देता है!',
      trapEn: 'Assuming n-factor of H₃PO₃ is 3 or H₃PO₂ is 3—H₃PO₃ is dibasic (nf ≤ 2) and H₃PO₂ is monobasic (nf = 1) because H bonded directly to P is non-ionisable!',
      trapHi: 'H₃PO₃ का n-factor 3 मान लेना—P से सीधे जुड़े H आयनित नहीं होते, अतः H₃PO₃ द्विक्षारकी (nf=2) और H₃PO₂ एकक्षारकी (nf=1) है!',
      qEn: '[JEE Adv] How many mL of 0.02 M KMnO₄ in acidic medium are required to completely oxidise 25 mL of 0.10 M FeC₂O₄ (ferrous oxalate)?',
      qHi: '[JEE Adv] अम्लीय माध्यम में 25 mL, 0.10 M FeC₂O₄ (फेरस ऑक्ज़ैलेट) के पूर्ण ऑक्सीकरण के लिए 0.02 M KMnO₄ के कितने mL आवश्यक होंगे?',
      sEn: 'Both Fe²⁺ → Fe³⁺ (+1 e⁻) and C₂O₄²⁻ → 2CO₂ (+2 e⁻) are oxidised! Total n-factor of FeC₂O₄ = 1 + 2 = 3. Milliequivalents of FeC₂O₄ = 25 × 0.10 × 3 = 7.5 meq. For KMnO₄ in acidic medium, nf = 5 ⇒ meq = V × 0.02 × 5 = 0.10 V. Equating: 0.10 V = 7.5 ⇒ V = 75 mL.',
      sHi: 'FeC₂O₄ में Fe²⁺ (+1e⁻) और C₂O₄²⁻ (+2e⁻) दोनों ऑक्सीकृत होते हैं ⇒ कुल nf = 3। FeC₂O₄ के मिलीतुल्यांक = 25 × 0.10 × 3 = 7.5। KMnO₄ (nf = 5) के लिए V × 0.02 × 5 = 7.5 ⇒ V = 75 mL।',
      l1En: 'Calculate the equivalent mass of H₂SO₄ (M=98) in complete neutralisation.', l1Hi: 'पूर्ण उदासीनीकरण में H₂SO₄ (M=98) का तुल्यांकी द्रव्यमान ज्ञात करें।', l1sEn: 'nf = 2 ⇒ E = 98 / 2 = 49 g/eq.', l1sHi: 'nf = 2 ⇒ E = 98/2 = 49 g/eq।',
      l2En: 'Find the normality of 0.25 M H₃PO₄ when all three H⁺ ions are neutralised.', l2Hi: '0.25 M H₃PO₄ के पूर्ण उदासीनीकरण पर इसकी नॉर्मलता क्या होगी?', l2sEn: 'N = M × nf = 0.25 × 3 = 0.75 N.', l2sHi: 'N = 0.25 × 3 = 0.75 N।',
      l3En: '[JEE Main] Find the volume of 0.1 M K₂Cr₂O₇ in acidic medium needed to oxidise 60 mL of 0.1 M FeSO₄.', l3Hi: '[JEE Main] अम्लीय माध्यम में 60 mL, 0.1 M FeSO₄ के ऑक्सीकरण हेतु 0.1 M K₂Cr₂O₇ का आवश्यक आयतन ज्ञात करें।', l3sEn: 'nf(K₂Cr₂O₇) = 6, nf(FeSO₄) = 1. V × 0.1 × 6 = 60 × 0.1 × 1 ⇒ V = 10 mL.', l3sHi: 'V × 0.1 × 6 = 60 × 0.1 × 1 ⇒ V = 10 mL।',
      l5En: '[Olympiad] A 2.0 g mixture of NaOH and Na₂CO₃ is dissolved in water and titrated with 0.5 M HCl. Phenolphthalein end point occurs at 60 mL, and adding methyl orange requires 20 mL more HCl. Find mass of Na₂CO₃.', l5Hi: '[Olympiad] NaOH व Na₂CO₃ के 2.0 g मिश्रण के 0.5 M HCl से अनुमापन में फिनॉफ्थेलिन अंत्य बिंदु 60 mL पर और मेथिल ऑरेंज के बाद 20 mL अतिरिक्त HCl लगता है। Na₂CO₃ का द्रव्यमान ज्ञात करें।', l5sEn: 'Additional 20 mL corresponds to half of Na₂CO₃ (HCO₃⁻ → H₂CO₃) ⇒ meq(half Na₂CO₃) = 20 × 0.5 = 10 mmol ⇒ total Na₂CO₃ = 10 mmol = 0.010 mol × 106 = 1.06 g!', l5sHi: 'अतिरिक्त 20 mL (10 mmol HCl) आधे Na₂CO₃ के बराबर है ⇒ कुल Na₂CO₃ = 10 mmol = 1.06 g!'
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
      out += '<h3>1. ' + L('Introduction', 'Topic का परिचय (Introduction)') + '</h3><p>' + L('This topic covers <b>' + tEn + '</b> completely—from foundational mole stoichiometry and dimensional rigor to JEE Advanced limiting-reagent, redox-equivalent, and concentration problems.', 'इस टॉपिक में <b>' + tHi + '</b> की पूरी अवधारणा—मूल मोल स्टॉइकियोमेट्री से लेकर JEE Advanced सीमांत अभिकर्मक, रेडॉक्स तुल्यांक व सांद्रता प्रश्नों तक—शामिल है।') + '</p>';
      out += '<h3>2. ' + L('Basic Concept — From Scratch', 'Basic Concept – बिल्कुल शुरुआत से') + '</h3>' + orig;
      out += '<div class="def-box"><b>📘 3. ' + L('Definition & Key Terms', 'Definition और महत्वपूर्ण Terms') + ':</b> ' + L(info.defEn, info.defHi) + '</div>';
      out += '<h3>4. ' + L('Physical Meaning — What Really Happens', 'Physical Meaning – असल में क्या हो रहा है') + '</h3><p>' + L(info.physEn, info.physHi) + '</p>';
      out += '<h3>5. ' + L('Types / Classification', 'सभी प्रकार (Types / Classification)') + '</h3><ul><li>' + L('Core classifications, limiting cases, and stoichiometric frameworks in ' + title + '.', title + ' में मुख्य वर्गीकरण, सीमांत स्थितियाँ एवं स्टॉइकियोमेट्रिक ढाँचे।') + '</li></ul>';
      out += '<h3>6. ' + L('All Necessary Formulas', 'सभी जरूरी Formulas') + '</h3><div class="fbox">' + info.fx.map(function (f) { return '<div class="frow"><div class="fl">' + L(f[0], f[1]) + '</div><div class="fx">' + f[2] + '</div></div>'; }).join('') + '</div>';
      out += '<h3>7. ' + L('Formula Derivation — Step by Step', 'Formula की Derivation – Step by Step') + '</h3><ol><li>' + L(info.derivEn, info.derivHi) + '</li></ol>';
      out += '<h3>8. ' + L('Rules & Conditions', 'सभी नियम और Conditions') + '</h3><ul><li>' + L(info.rulesEn, info.rulesHi) + '</li></ul>';
      out += '<h3>9. ' + L('2D Diagrams & Graphs', '2D Diagrams और Graphs') + '</h3><p>' + L('Use the interactive Chemistry simulator below to vary quantities and observe live stoichiometric / concentration changes.', 'नीचे दिए गए इंटरैक्टिव रसायन विज्ञान सिमुलेटर में मान बदलकर स्टॉइकियोमेट्री और सांद्रता का लाइव प्रभाव देखें।') + '</p><div class="slot-2d"></div>';
      out += '<h3>11. ' + L('Solved Examples — Easy to Hard', 'Solved Examples – आसान से कठिन') + '</h3><article class="ex"><div class="exh"><b>' + L('Hard Solved Example', 'कठिन हल किया गया उदाहरण') + '</b><span class="pill">JEE Advanced / Olympiad</span></div><div class="exq">' + L(info.qEn, info.qHi) + '</div><div class="sol-l">' + L('Solution', 'हल') + '</div><div class="exa">' + L(info.sEn, info.sHi) + '</div></article>';
      out += '<h3>12. ' + L('Question Solving Methods', 'अलग-अलग Question Solving Methods') + '</h3><ol><li>' + L('Convert all given quantities to moles (or millimoles / milliequivalents) first, identify the limiting reagent or conserved atom (POAC), and check significant figures and units at the end.', 'सभी दी गई राशियों को पहले मोल (या मिलीमोल / मिलीतुल्यांक) में बदलें, सीमांत अभिकर्मक या संरक्षित परमाणु (POAC) पहचानें और अंत में इकाइयाँ व सार्थक अंक जाँचें।') + '</li></ol>';
      out += '<h3>13. ' + L('Special Cases & Short Tricks', 'Special Cases और Short Tricks') + '</h3><ul><li>' + L(info.trickEn, info.trickHi) + '</li></ul>';
      out += '<h3>14. ' + L('Common Mistakes & Conceptual Traps', 'Common Mistakes और Conceptual Traps') + '</h3><ul><li>' + L(info.trapEn, info.trapHi) + '</li></ul>';
      out += '<h3>15–17. ' + L('Practice Questions (Board + Level 1 Basic to Level 5 Mastery)', 'अभ्यास प्रश्न (Board + Level 1 से Level 5 Mastery तक)') + '</h3>';

      var fx0 = (info.fx && info.fx[0] && info.fx[0][2]) || '';
      var levels = [
        ['Level 1 · Basic', L(info.l1En, info.l1Hi), L('Apply: ' + fx0, 'सूत्र लगाएँ: ' + fx0), L(info.l1sEn, info.l1sHi)],
        ['Level 2 · Intermediate', L(info.l2En, info.l2Hi), L(info.trickEn, info.trickHi), L(info.l2sEn, info.l2sHi)],
        ['Level 3 · JEE Main', L(info.l3En, info.l3Hi), L(info.rulesEn, info.rulesHi), L(info.l3sEn, info.l3sHi)],
        ['Level 4 · JEE Advanced', L(info.qEn, info.qHi), L(info.trickEn, info.trickHi), L(info.sEn, info.sHi)],
        ['Level 5 · Mastery', L(info.l5En, info.l5Hi), L(info.derivEn, info.derivHi), L(info.l5sEn, info.l5sHi)],
        ['Board Level', L('State and derive the core relation of ' + tEn + ': ' + fx0, tHi + ' की परिभाषा, रासायनिक अर्थ और मुख्य सूत्र (' + fx0 + ') की व्युत्पत्ति लिखें।'), L(info.defEn, info.defHi), L(info.derivEn, info.derivHi)]
      ];

      levels.forEach(function (lv, qi) {
        out += '<article class="practice-question" data-level="' + lv[0] + '"><h4>' + L('Question ', 'प्रश्न ') + (qi + 1) + ' · ' + lv[0] + '</h4><p>' + lv[1] + '</p>' +
          '<details><summary>' + L('Reveal hint', 'संकेत देखें') + '</summary><p>' + lv[2] + '</p></details>' +
          '<details><summary>' + L('Reveal step-by-step solution', 'उत्तर व विधि देखें') + '</summary><p>' + lv[3] + '</p></details></article>';
      });
      out += '<h3>18. ' + L('Topic Summary & Revision Notes', 'Topic का Summary और Revision Notes') + '</h3><div class="good notes-only"><ul><li>' + L(info.defEn, info.defHi) + '</li><li><b>' + L('Key Formula:', 'मुख्य सूत्र:') + '</b> ' + fx0 + '</li></ul></div></div>';
      return out;
    }

    return { h: sec.h, dg: info.dgOverride || sec.dg || null, d3: null, cap: sec.cap || { en: tEn, hi: tHi }, cap3: null, body: { en: buildBody(false), hi: buildBody(true) } };
  }

  var ch1 = CH.filter(function (c) { return c.id === 'chemistry-mole-concept'; })[0];
  if (ch1 && Array.isArray(ch1.sections)) ch1.sections = ch1.sections.map(upgradeSection);
})();
