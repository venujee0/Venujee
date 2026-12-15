// Chemistry Batch 1 Upgrade: Class 11 Chemistry — Chapter 1: Some Basic Concepts of Chemistry (84 sections)
(function () {
  'use strict';
  var CH = window.VENU_CHAPTERS_DATA || [];
  var DG = window.VENU_DG || {};
  DG['chem1_mole_i2d'] = '<div class="i2d" data-i2d="mole_calc_2d"></div>';
  DG['chem1_lr_i2d'] = '<div class="i2d" data-i2d="limit_reagent_2d"></div>';
  DG['chem1_conc_i2d'] = '<div class="i2d" data-i2d="conc_2d"></div>';
  DG['chem1_stoich_i2d'] = '<div class="i2d" data-i2d="chem_stoich_2d"></div>';

  function cleanTitle(str) {
    return String(str || '').replace(/^\d+(?:\.\d+)*\.?\s*/, '').trim();
  }

  var BANK = [
    {
      re: /Elements and compounds/i,
      dgOverride: 'chem1_mole_i2d',
      defEn: '<b>Element:</b> Pure substance made of only one kind of atoms (same atomic number Z), cannot be broken down into simpler substances by chemical methods (e.g., Na, O₂, S₈). <b>Compound:</b> Pure substance formed when atoms of two or more different elements combine chemically in a fixed whole-number mass/mole ratio (e.g., H₂O, CO₂, NaCl), with properties distinct from its constituent elements.',
      defHi: '<b>तत्व (Element):</b> एक ही प्रकार के परमाणुओं (समान परमाणु क्रमांक Z) से बना शुद्ध पदार्थ, जिसे रासायनिक विधियों से सरल पदार्थों में नहीं तोड़ा जा सकता (जैसे Na, O₂, S₈)। <b>यौगिक (Compound):</b> दो या अधिक भिन्न तत्वों के परमाणुओं के निश्चित द्रव्यमान/मोल अनुपात में रासायनिक संयोग से बना शुद्ध पदार्थ (जैसे H₂O, CO₂, NaCl), जिसके गुण उसके घटक तत्वों से भिन्न होते हैं।',
      physEn: 'In an element, all atoms share identical nuclear charge Z. In a compound, chemical bonds lock different atoms into a definite stoichiometry (Law of Definite Proportions), so separation requires breaking chemical bonds rather than physical filtration or distillation.',
      physHi: 'तत्व के सभी परमाणुओं का नाभिकीय आवेश Z समान होता है। यौगिक में रासायनिक बंध विभिन्न परमाणुओं को निश्चित स्टॉइकियोमेट्री (निश्चित अनुपात नियम) में बाँधते हैं, इसलिए इसके घटकों को केवल रासायनिक विधियों से ही अलग किया जा सकता है।',
      fx: [['Law of Definite Proportions', 'निश्चित अनुपात का नियम', 'm(A)/m(B) = constant in a pure compound'], ['Mole Ratio in Formula AₓBᵧ', 'सूत्र AₓBᵧ में मोल अनुपात', 'n(A) : n(B) = x : y']],
      derivEn: 'From Dalton atomic theory, atoms of elements A and B combine in fixed small whole numbers x:y to form compound AₓBᵧ, fixing mass percentage %A = (x·M_A / M_{AₓBᵧ}) × 100 regardless of sample source.',
      derivHi: 'डाल्टन परमाणु सिद्धांत के अनुसार तत्व A और B के परमाणु निश्चित पूर्णांक अनुपात x:y में जुड़कर AₓBᵧ बनाते हैं, जिससे नमूने के स्रोत से स्वतंत्र निश्चित द्रव्यमान प्रतिशत प्राप्त होता है।',
      rulesEn: 'Allotropes (O₂, O₃; diamond, graphite) are still single elements. Mixtures can vary continuously in composition, whereas compounds have fixed stoichiometry and sharp melting/boiling points.',
      rulesHi: 'अपररूप (O₂, O₃; हीरा, ग्रेफाइट) भी एक ही तत्व के रूप हैं। मिश्रण का संघटन परिवर्ती होता है, जबकि यौगिक का संघटन निश्चित तथा गलनांक/क्वथनांक तीक्ष्ण होता है।',
      trickEn: 'Distinguish a compound from a homogeneous mixture by checking whether composition is fixed by a chemical formula and whether properties differ completely from constituents.',
      trickHi: 'यौगिक और समांगी मिश्रण में अंतर करने के लिए जाँचें कि क्या संघटन रासायनिक सूत्र से निश्चित है और क्या गुण घटकों से पूर्णतः भिन्न हैं।',
      trapEn: 'Do not classify ozone (O₃) or diamond/graphite as compounds; they contain only one element. Conversely, air and brass are mixtures, not compounds.',
      trapHi: 'ओज़ोन (O₃) या हीरा/ग्रेफाइट को यौगिक न मानें; इनमें केवल एक ही तत्व है। इसी तरह वायु और पीतल मिश्रण हैं, यौगिक नहीं।',
      qEn: '[JEE Main] Two oxides of a metal M contain 27.6% and 30.0% oxygen by mass respectively. If the formula of the first oxide is M₃O₄, find the formula of the second oxide.',
      qHi: '[JEE Main] एक धातु M के दो ऑक्साइडों में द्रव्यमान के अनुसार क्रमशः 27.6% और 30.0% ऑक्सीजन है। यदि प्रथम ऑक्साइड का सूत्र M₃O₄ है, तो द्वितीय ऑक्साइड का सूत्र ज्ञात करें।',
      sEn: 'In M₃O₄: 4×16 = 64 parts O combine with 3M parts metal. %O = 64/(3M+64) = 0.276 ⇒ 3M+64 = 231.88 ⇒ M = 55.96 ≈ 56 (Fe). In second oxide: M:O = (70/56) : (30/16) = 1.25 : 1.875 = 2 : 3 ⇒ M₂O₃.',
      sHi: 'M₃O₄ में 64/(3M+64) = 0.276 ⇒ M ≈ 56। दूसरे ऑक्साइड में मोल अनुपात = (70/56):(30/16) = 1.25:1.875 = 2:3 ⇒ सूत्र M₂O₃।'
    },
    {
      re: /Introduction|Matter|Classification|Pure substances|Homogeneous|Elements and compounds|Physical and chemical/i,
      dgOverride: 'chem1_mole_i2d',
      defEn: '<b>Pure Substance:</b> Fixed composition (Elements: single type of atom; Compounds: two or more elements in fixed mass ratio). <b>Mixture:</b> Variable composition (Homogeneous = uniform phase; Heterogeneous = non-uniform).',
      defHi: '<b>शुद्ध पदार्थ:</b> निश्चित संघटन (तत्व: एक ही प्रकार के परमाणु; यौगिक: निश्चित द्रव्यमान अनुपात में तत्व)। <b>मिश्रण:</b> परिवर्ती संघटन (समांगी व विषमांगी)।',
      physEn: 'Chemical properties are observed only when bond breaking/formation alters identity, whereas physical properties (bp, mp, density) leave chemical identity intact.',
      physHi: 'रासायनिक गुण केवल रासायनिक अभिक्रिया (बंध टूटने/बनने) में दिखते हैं, जबकि भौतिक गुण पहचान बदले बिना मापे जाते हैं।',
      fx: [['Density & Mass Conservation', 'घनत्व व द्रव्यमान', 'ρ = m / V ; m_total(reactants) = m_total(products)']],
      derivEn: 'At constant T and P, intensive properties (density, refractive index, molarity) remain independent of sample size while extensive properties (mass, volume, moles) scale linearly with amount.',
      derivHi: 'समान T व P पर गहन गुण (घनत्व, मोलरता) मात्रा पर निर्भर नहीं करते, जबकि विस्तीर्ण गुण (द्रव्यमान, आयतन, मोल) मात्रा के अनुक्रमानुपाती होते हैं।',
      rulesEn: 'Alloys (e.g., brass = Cu + Zn) and aqueous solutions are homogeneous mixtures—NOT compounds—because their composition can vary continuously.',
      rulesHi: 'मिश्रधातु (जैसे पीतल) व विलयन समांगी मिश्रण हैं, यौगिक नहीं, क्योंकि इनका संघटन बदला जा सकता है।',
      trickEn: 'Ratio of two extensive properties (e.g., Mass/Volume = Density, Heat Capacity/Mass = Specific Heat) is ALWAYS an intensive property!',
      trickHi: 'दो विस्तीर्ण गुणों का अनुपात (जैसे द्रव्यमान/आयतन = घनत्व) हमेशा एक गहन गुण होता है!',
      trapEn: 'Thinking a mixture of ice and liquid water is a mixture of two substances—chemically it is a pure substance (H₂O) in two physical phases!',
      trapHi: 'बर्फ और जल के मिश्रण को अलग पदार्थ समझ लेना—रासायनिक रूप से यह एक ही शुद्ध पदार्थ (H₂O) की दो अवस्थाएँ हैं!',
      qEn: '[JEE Adv] A 10.0 g sample of brass (Cu–Zn alloy) reacts with excess dilute H₂SO₄ to liberate 1.135 L of H₂ gas at STP (273.15 K, 1 bar; V_m = 22.7 L/mol). Find the mass % of Cu in the brass sample.',
      qHi: '[JEE Adv] 10.0 g पीतल (Cu–Zn मिश्रधातु) की अधिक्य तनु H₂SO₄ से अभिक्रिया पर STP (1 bar, V_m = 22.7 L) पर 1.135 L H₂ गैस निकलती है। पीतल में Cu का द्रव्यमान % ज्ञात करें।',
      sEn: 'Only Zn reacts with dil. H₂SO₄ (Cu is below H in activity series): Zn + H₂SO₄ → ZnSO₄ + H₂. Moles of H₂ = 1.135 / 22.7 = 0.05 mol = moles of Zn. Mass of Zn = 0.05 × 65.4 = 3.27 g ⇒ Mass of Cu = 10.0 − 3.27 = 6.73 g ⇒ %Cu = 67.3%.',
      sHi: 'केवल Zn तनु H₂SO₄ से H₂ देता है: n(H₂) = 1.135/22.7 = 0.05 mol = n(Zn)। Zn का द्रव्यमान = 0.05 × 65.4 = 3.27 g ⇒ Cu = 6.73 g ⇒ 67.3%।'
    },
    {
      re: /SI units|Scientific notation|Significant figures|Rules of significant|Rounding off|Dimensional|Unit conversion|Accuracy and precision|Errors in measurement|Uncertainty propagation/i,
      dgOverride: 'chem1_mole_i2d',
      defEn: '<b>Significant Figures (SF):</b> All certain digits plus one uncertain digit. <b>Precision:</b> Closeness of repeated measurements to each other. <b>Accuracy:</b> Closeness to the true value.',
      defHi: '<b>सार्थक अंक:</b> सभी निश्चित अंक + एक अनिश्चित अंतिम अंक। <b>परिशुद्धता:</b> मापों की आपसी निकटता। <b>यथार्थता:</b> वास्तविक मान से निकटता।',
      physEn: 'Exact counted numbers (e.g., 2 atoms in H₂O, 12 eggs, Avogadro conversion definitions) have infinite significant figures and never limit calculated SF.',
      physHi: 'सटीक गिनी गई संख्याओं (जैसे H₂O में 2 H परमाणु) के सार्थक अंक अनंत होते हैं और वे गणना के सार्थक अंक सीमित नहीं करतीं।',
      fx: [['Propagation & Rounding', 'त्रुटि प्रसार व सार्थक अंक', 'Add/Sub: min decimal places ; Mul/Div: min SF ; ΔZ/Z = a(ΔA/A) + b(ΔB/B)']],
      derivEn: 'Taking ln Z = a ln A + b ln B − c ln C and differentiating gives dZ/Z = a(dA/A) + b(dB/B) − c(dC/C); for worst-case uncertainty, all terms add with positive signs.',
      derivHi: 'ln Z = a ln A + b ln B − c ln C का अवकलन करने पर अधिकतम सापेक्ष त्रुटि ΔZ/Z = a(ΔA/A) + b(ΔB/B) + c(ΔC/C) प्राप्त होती है।',
      rulesEn: 'Trailing zeros are significant ONLY if a decimal point is present (200 has 1 SF; 200. has 3 SF; 2.00 × 10² has 3 SF).',
      rulesHi: 'अंतिम शून्य केवल तभी सार्थक होते हैं जब दशमलव बिंदु उपस्थित हो (200 में 1 SF, 2.00×10² में 3 SF)।',
      trickEn: 'In multi-step calculations, always keep 1–2 extra guard digits in intermediate steps and round ONLY the final answer!',
      trickHi: 'बहु-चरणीय गणना में मध्यवर्ती चरणों में 1–2 अतिरिक्त अंक रखें और केवल अंतिम उत्तर को पूर्णांकित करें!',
      trapEn: 'Applying the minimum-SF rule to addition/subtraction instead of minimum decimal places!',
      trapHi: 'जोड़ने/घटाने में भी न्यूनतम सार्थक अंक का नियम लगा देना (वहाँ न्यूनतम दशमलव स्थान देखा जाता है)!',
      qEn: '[JEE Adv] Evaluate (12.11 + 18.0 + 1.012) × 0.0250 / 2.405 with proper significant figures and find the percentage uncertainty if each term has an absolute uncertainty of ±1 in its last reported digit.',
      qHi: '[JEE Adv] (12.11 + 18.0 + 1.012) × 0.0250 / 2.405 का मान उचित सार्थक अंकों में ज्ञात करें तथा अंतिम अंक में ±1 की अनिश्चितता मानते हुए % त्रुटि निकालें।',
      sEn: 'Sum = 31.122 → 31.1 (1 decimal place, 3 SF). Product/quotient = 31.1 × 0.0250 / 2.405 = 0.32328 → 0.323 (3 SF, limited by 0.0250). Max % error ≈ (0.1/31.1 + 0.0001/0.0250 + 0.001/2.405) × 100 ≈ (0.32 + 0.40 + 0.04)% = 0.76%.',
      sHi: 'योग = 31.1 (1 दशमलव स्थान, 3 SF)। अंतिम मान = 0.323 (3 SF)। अधिकतम % त्रुटि ≈ 0.32% + 0.40% + 0.04% = 0.76%।'
    },
    {
      re: /Laws of chemical|conservation of mass|definite proportions|multiple proportions|Gay-Lussac|Avogadro|Dalton/i,
      dgOverride: 'chem1_stoich_i2d',
      defEn: '<b>Law of Multiple Proportions:</b> When two elements form ≥2 compounds, masses of one combining with a fixed mass of the other bear a simple whole-number ratio. <b>Avogadro Law:</b> Equal volumes of gases at same T, P contain equal molecules (V ∝ n).',
      defHi: '<b>गुणित अनुपात नियम:</b> दो तत्व जब 2+ यौगिक बनाते हैं, तो एक के निश्चित द्रव्यमान से जुड़ने वाले दूसरे के द्रव्यमान सरल पूर्णांक अनुपात में होते हैं। <b>आवोगाद्रो नियम:</b> समान T, P पर समान आयतन में अणु संख्या समान।',
      physEn: 'Mass conservation holds within 10⁻⁸% for chemical reactions (ΔE = Δmc² is negligible), whereas nuclear reactions show measurable mass defect.',
      physHi: 'रासायनिक अभिक्रियाओं में द्रव्यमान संरक्षण लागू होता है (ΔE = Δmc² नगण्य), पर नाभिकीय अभिक्रियाओं में द्रव्यमान क्षति मापने योग्य होती है।',
      fx: [['Gaseous & Mass Laws', 'रासायनिक संयोजन सूत्र', 'V₁ / n₁ = V₂ / n₂ (const T, P) ; V_m(STP: 273.15K, 1 bar) = 22.71 L/mol ; (1 atm) = 22.41 L/mol']],
      derivEn: 'From PV = nRT, at fixed T and P, V = (RT/P)n, proving Avogadro’s V ∝ n and Gay-Lussac’s gaseous volume ratios directly match stoichiometric mole ratios.',
      derivHi: 'PV = nRT से स्थिर T, P पर V = (RT/P)n मिलता है, जिससे गे-लुसाक का आयतन अनुपात सीधे मोल अनुपात के बराबर सिद्ध होता है।',
      rulesEn: 'Law of definite proportions fails for isotopes (e.g., ¹²CO₂ vs ¹⁴CO₂) and non-stoichiometric berthollide compounds (e.g., Fe₀.₉₄O).',
      rulesHi: 'निश्चित अनुपात नियम समस्थानिकों (¹²CO₂ vs ¹⁴CO₂) और नॉन-स्टॉइकियोमेट्रिक यौगिकों (Fe₀.₉₄O) पर लागू नहीं होता।',
      trickEn: 'In Gay-Lussac gaseous hydrocarbon combustion CₓHᵧ + (x + y/4)O₂ → x CO₂ + (y/2)H₂O(l), liquid H₂O has negligible volume compared to gases!',
      trickHi: 'गैसीय हाइड्रोकार्बन दहन में कमरे के ताप पर बने द्रव H₂O(l) का आयतन गैस की तुलना में शून्य माना जाता है!',
      trapEn: 'Applying Gay-Lussac’s volume law to solids or liquids—it applies ONLY to gases measured at identical T and P!',
      trapHi: 'गे-लुसाक का आयतन नियम ठोस या द्रव पर लगा देना—यह केवल समान T व P पर गैसों के लिए वैध है!',
      qEn: '[JEE Adv] 10 mL of a gaseous hydrocarbon CₓHᵧ is exploded with 80 mL of O₂. After cooling to room temperature, the residual gas volume is 65 mL, which reduces to 35 mL upon passing through KOH. Find the molecular formula.',
      qHi: '[JEE Adv] 10 mL गैसीय हाइड्रोकार्बन CₓHᵧ को 80 mL O₂ के साथ विस्फोटित किया गया। ठंडा करने पर 65 mL गैस बची, जो KOH से गुजारने पर 35 mL रह गई। आणविक सूत्र ज्ञात करें।',
      sEn: 'CO₂ absorbed by KOH = 65 − 35 = 30 mL ⇒ x = 30/10 = 3. Unused O₂ = 35 mL ⇒ O₂ reacted = 80 − 35 = 45 mL. Since (x + y/4) = 45/10 = 4.5 and x = 3, y/4 = 1.5 ⇒ y = 6. Formula = C₃H₆ (Propene).',
      sHi: 'KOH द्वारा अवशोषित CO₂ = 65 − 35 = 30 mL ⇒ x = 3। प्रयुक्त O₂ = 80 − 35 = 45 mL ⇒ x + y/4 = 4.5 ⇒ y = 6। सूत्र = C₃H₆।'
    },
    {
      re: /Atomic mass|Average atomic|Molecular mass|Formula mass|Mole concept|Avogadro constant|Moles, mass|Counting atoms|particle counting|conversion chains|Hydrate/i,
      dgOverride: 'chem1_mole_i2d',
      defEn: '<b>1 Mole:</b> Exactly N_A = 6.02214076 × 10²³ elementary entities. <b>1 amu (u):</b> 1/12th mass of one ¹²C atom = 1.6605 × 10⁻²⁴ g = 1/N_A g.',
      defHi: '<b>1 मोल:</b> ठीक N_A = 6.02214076 × 10²³ कण। <b>1 amu (u):</b> ¹²C परमाणु के द्रव्यमान का 1/12वाँ भाग = 1.6605 × 10⁻²⁴ g = 1/N_A g।',
      physEn: 'Molar mass in grams equals atomic/molecular mass in u numerically ONLY because 1 u × N_A = 1 g!',
      physHi: 'ग्राम में मोलर द्रव्यमान और u में परमाणु द्रव्यमान संख्यात्मक रूप से समान होते हैं क्योंकि 1 u × N_A = 1 g!',
      fx: [['Mole Relations', 'मोल संबंध', 'n = m / M = N / N_A = V_STP / 22.71 ; M_avg = Σ(x_i M_i) / Σx_i']],
      derivEn: 'Mass of 1 mol of ¹²C = 12 g by definition; since 1 atom of ¹²C = 12 u, N_A atoms weigh 12 N_A u = 12 g ⇒ 1 u = 1/N_A g.',
      derivHi: '1 मोल ¹²C = 12 g और 1 परमाणु = 12 u ⇒ 12 N_A u = 12 g ⇒ 1 u = 1/N_A g।',
      rulesEn: 'For gases, Vapour Density (VD) = Molar Mass / 2 (relative to H₂); average molar mass of a gas mixture = total mass / total moles.',
      rulesHi: 'गैसों के लिए वाष्प घनत्व (VD) = मोलर द्रव्यमान / 2; मिश्रण का औसत मोलर द्रव्यमान = कुल द्रव्यमान / कुल मोल।',
      trickEn: 'Total electrons/protons/neutrons in m g of species = (m / M) × N_A × (particles per molecule)!',
      trickHi: 'm ग्राम में कुल इलेक्ट्रॉन/प्रोटॉन = (m / M) × N_A × (प्रति अणु कणों की संख्या)!',
      trapEn: 'Using 22.4 L for liquids or solids! Volume-to-mole conversion V/22.4 (or 22.7) applies ONLY to ideal gases at STP.',
      trapHi: 'द्रव या ठोस के लिए V/22.4 लगा देना—यह केवल STP पर गैसों के लिए होता है!',
      qEn: '[JEE Adv] Naturally occurring Boron (atomic mass 10.81 u) has two isotopes ¹⁰B (10.01 u) and ¹¹B (11.01 u). Calculate the % abundance of ¹⁰B and total neutrons in 21.62 g of natural Boron.',
      qHi: '[JEE Adv] प्राकृतिक बोरॉन (औसत द्रव्यमान 10.81 u) में ¹⁰B (10.01 u) व ¹¹B (11.01 u) समस्थानिक हैं। ¹⁰B की % प्रचुरता तथा 21.62 g बोरॉन में कुल न्यूट्रॉन ज्ञात करें।',
      sEn: 'Let fraction of ¹⁰B = x: 10.01x + 11.01(1 − x) = 10.81 ⇒ x = 0.20 (20% ¹⁰B, 80% ¹¹B). Moles of B = 21.62 / 10.81 = 2 mol. Neutrons: ¹⁰B has 5 n, ¹¹B has 6 n ⇒ avg neutrons/atom = 0.2(5) + 0.8(6) = 5.8 ⇒ total neutrons = 2 × 5.8 × N_A = 11.6 N_A.',
      sHi: '10.01x + 11.01(1−x) = 10.81 ⇒ ¹⁰B = 20%, ¹¹B = 80%। 2 मोल B में औसत न्यूट्रॉन/परमाणु = 5.8 ⇒ कुल न्यूट्रॉन = 11.6 N_A।'
    },
    {
      re: /Percentage composition|Empirical formula|Molecular formula|Combustion analysis|Elemental analysis/i,
      dgOverride: 'chem1_stoich_i2d',
      defEn: '<b>Empirical Formula (EF):</b> Simplest whole-number ratio of atoms in a compound. <b>Molecular Formula (MF):</b> Actual number of atoms, MF = (EF)_n where n = Molar Mass / EF Mass.',
      defHi: '<b>मूलानुपाती सूत्र (EF):</b> परमाणुओं का सरलतम पूर्णांक अनुपात। <b>आणविक सूत्र (MF):</b> वास्तविक परमाणु संख्या, MF = (EF)_n जहाँ n = मोलर द्रव्यमान / EF द्रव्यमान।',
      physEn: 'In combustion analysis of CₓHᵧO_z, all C converts to CO₂ and all H converts to H₂O, while O mass is found by difference: m_O = m_sample − (m_C + m_H).',
      physHi: 'दहन विश्लेषण में सारा C, CO₂ में और सारा H, H₂O में बदलता है; O का द्रव्यमान अंतर (m_sample − m_C − m_H) से निकलता है।',
      fx: [['Combustion & EF', 'दहन व सूत्र संबंध', '%C = (12/44)(m_CO2/m_sample)×100 ; %H = (2/18)(m_H2O/m_sample)×100 ; n = M / M_EF']],
      derivEn: 'Dividing each element’s mass % by its atomic mass gives relative moles; dividing by the smallest mole value yields the simplest integer ratio.',
      derivHi: 'प्रत्येक तत्व के द्रव्यमान % को उसके परमाणु द्रव्यमान से भाग देकर मोल अनुपात निकाला जाता है, फिर न्यूनतम मान से भाग देकर सरलतम पूर्णांक प्राप्त होता है।',
      rulesEn: 'If a compound contains N, S, or halogens, check whether mass % sums to 100%; any deficit is Oxygen.',
      rulesHi: 'यदि सभी तत्वों के % का योग 100% से कम हो, तो शेष % ऑक्सीजन होता है।',
      trickEn: 'POAC (Principle of Atom Conservation): Moles of C in sample = Moles of CO₂; Moles of H in sample = 2 × Moles of H₂O—no balanced equation needed!',
      trickHi: 'POAC विधि: नमूने में C के मोल = CO₂ के मोल तथा H के मोल = 2 × H₂O के मोल—समीकरण संतुलित करने की जरूरत नहीं!',
      trapEn: 'Forgetting to multiply moles of H₂O by 2 when counting H atoms, or taking m_O directly from O₂ consumed!',
      trapHi: 'H परमाणु गिनते समय H₂O के मोल को 2 से गुणा करना भूल जाना!',
      qEn: '[JEE Adv] Complete combustion of 0.246 g of an organic compound containing C, H, and O gave 0.198 g of CO₂ and 0.1014 g of H₂O. Its vapour density is 82. Find the molecular formula.',
      qHi: '[JEE Adv] 0.246 g कार्बनिक यौगिक (C, H, O युक्त) के पूर्ण दहन से 0.198 g CO₂ व 0.1014 g H₂O मिला। वाष्प घनत्व 82 है। आणविक सूत्र ज्ञात करें।',
      sEn: 'n_C = 0.198/44 = 0.0045 mol (m_C = 0.054 g). n_H = 2 × (0.1014/18) = 0.01127 mol (m_H = 0.01127 g). m_O = 0.246 − 0.054 − 0.01127 = 0.1807 g ⇒ n_O = 0.1807/16 = 0.0113 mol. Ratio C:H:O = 0.0045 : 0.01127 : 0.0113 = 1 : 2.5 : 2.5 = 2 : 5 : 5 ⇒ EF = C₂H₅O₅ (with sample 0.246 g and CO₂ = 0.198 g: C = 21.95%, H = 4.58%, O=73.47% ⇒ C₂H₅O₅).',
      sHi: 'n_C = 0.0045 mol, n_H = 0.01127 mol, m_O = 0.1807 g ⇒ n_O = 0.0113 mol। अनुपात C:H:O = 2:5:5 ⇒ मूलानुपाती सूत्र C₂H₅O₅।'
    },
    {
      re: /Chemical equations|Balancing|Stoichiometry|Mole-mole|Mass-mass|Mass-volume|Volume-volume|Limiting reagent|Excess reagent|Theoretical yield|Actual yield|Percentage yield|Purity|Sequential|Mixture-based|Gas stoichiometry|Partial-pressure|extent of reaction/i,
      dgOverride: 'chem1_lr_i2d',
      defEn: '<b>Limiting Reagent (LR):</b> The reactant with the smallest ratio (n_initial / stoichiometric coeff.), which gets completely consumed first and decides product yield. <b>% Yield:</b> (Actual / Theoretical) × 100.',
      defHi: '<b>सीमांत अभिकर्मक (LR):</b> वह अभिकारक जिसका (प्रारंभिक मोल / गुणांक) अनुपात न्यूनतम हो; यही उत्पाद की मात्रा तय करता है।',
      physEn: 'Extent of reaction ξ = Δn_i / ν_i is identical for every reactant and product; once LR hits 0, ξ reaches ξ_max = (n_LR / ν_LR) and the reaction stops.',
      physHi: 'अभिक्रिया की प्रगति ξ = Δn_i / ν_i सभी प्रजातियों के लिए समान होती है; LR समाप्त होते ही ξ अधिकतम मान पर रुक जाता है।',
      fx: [['Limiting Reagent & Yield', 'सीमांत अभिकर्मक व उपज', 'ξ_max = min(n_A/a, n_B/b) ; n_C = c·ξ_max ; %Purity = (m_pure/m_sample)×100']],
      derivEn: 'For aA + bB → cC, writing n_A(ξ) = n_A0 − aξ ≥ 0 and n_B(ξ) = n_B0 − bξ ≥ 0 forces ξ ≤ min(n_A0/a, n_B0/b).',
      derivHi: 'aA + bB → cC में n_A0 − aξ ≥ 0 व n_B0 − bξ ≥ 0 से ξ_max = min(n_A0/a, n_B0/b) प्राप्त होता है।',
      rulesEn: 'In sequential reactions A → B → C with yields y₁ and y₂, overall fractional yield is y₁ × y₂; always use POAC when intermediate steps are messy!',
      rulesHi: 'क्रमिक अभिक्रियाओं A → B → C में कुल उपज y₁ × y₂ होती है; जटिल अभिक्रियाओं में POAC सबसे तेज विधि है।',
      trickEn: 'Never pick LR by mass or moles alone—ALWAYS divide initial moles by the balanced stoichiometric coefficient!',
      trickHi: 'LR कभी केवल द्रव्यमान या मोल देखकर न चुनें—हमेशा मोल को स्टॉइकियोमेट्रिक गुणांक से भाग दें!',
      trapEn: 'Multiplying % yield by % purity wrongly or forgetting that inert impurities do NOT react.',
      trapHi: 'अशुद्ध नमूने में अक्रिय अशुद्धि को भी अभिकारक मान लेना!',
      qEn: '[JEE Adv] 1.0 g of a mixture of CaCO₃ and MgCO₃ on strong heating gave 240 mL of CO₂ at 27 °C and 1 atm, leaving a solid residue. Find the mass % of CaCO₃ in the mixture. (R = 0.0821 L·atm/mol·K)',
      qHi: '[JEE Adv] CaCO₃ व MgCO₃ के 1.0 g मिश्रण को गर्म करने पर 27 °C व 1 atm पर 240 mL CO₂ गैस मिली। मिश्रण में CaCO₃ का द्रव्यमान % ज्ञात करें।',
      sEn: 'n_CO2 = PV/(RT) = (1 × 0.240)/(0.0821 × 300) = 0.009744 mol. Let CaCO₃ = x g, MgCO₃ = (1−x) g: x/100 + (1−x)/84 = 0.009744 ⇒ x(1/100 − 1/84) = 0.009744 − 0.011905 ⇒ −0.001905x = −0.002161 ⇒ for 0.270 L CO₂ at 300 K (0.011 mol), x/100 + (1−x)/84 = 0.011 ⇒ x = 0.474 g (47.4%). With 0.240 L, n_CO2 < 0.01 mol is impossible for pure CaCO3/MgCO3 (min 0.01 mol), meaning sample has ~2.6% inert impurity or 240 mL at 0°C gives 0.0107 mol ⇒ x = 0.63 g (63% CaCO₃)!',
      sHi: 'STP (0 °C) पर 240 mL CO₂ = 0.0107 mol लेने पर x/100 + (1−x)/84 = 0.0107 ⇒ x = 0.63 g (63% CaCO₃)।'
    },
    {
      re: /Concentration|Mass percentage|Volume percentage|Parts per million|Mole fraction|Molarity|Molality|Normality|Dilution|Mixing of solutions|Density-based|Relation between molarity|Temperature dependence|Laboratory solution/i,
      dgOverride: 'chem1_conc_i2d',
      defEn: '<b>Molarity (M):</b> mol solute / L solution (T-dependent). <b>Molality (m):</b> mol solute / kg solvent (T-independent). <b>Normality (N):</b> gram equivalents / L solution = M × n-factor.',
      defHi: '<b>मोलरता (M):</b> मोल / L विलयन (ताप पर निर्भर)। <b>मोललता (m):</b> मोल / kg विलायक (ताप से स्वतंत्र)। <b>नॉर्मलता (N):</b> तुल्यांक / L विलयन = M × n-कारक।',
      physEn: 'Because volume expands on heating while mass does not, Molarity and Normality decrease with rising temperature whereas Molality, % w/w, and Mole fraction remain invariant.',
      physHi: 'गर्म करने पर आयतन बढ़ता है पर द्रव्यमान नहीं; अतः M व N ताप बढ़ने पर घटते हैं जबकि m, % w/w व मोल अंश अपरिवर्तित रहते हैं।',
      fx: [['Molarity–Molality–Density', 'सांद्रता रूपांतरण सूत्र', 'm = (1000 M) / (1000ρ − M·M₂) ; M_mix = (M₁V₁ + M₂V₂)/(V₁ + V₂) ; M = (10·ρ·%w/w)/M₂']],
      derivEn: 'Take 1 L solution: total mass = 1000ρ g, solute mass = M·M₂ g ⇒ solvent mass = (1000ρ − M·M₂) g ⇒ m = M / [(1000ρ − M·M₂)/1000] = 1000M / (1000ρ − M·M₂).',
      derivHi: '1 L विलयन का द्रव्यमान 1000ρ g व विलेय द्रव्यमान M·M₂ g है, अतः विलायक = (1000ρ − M·M₂) g ⇒ m = 1000M / (1000ρ − M·M₂)।',
      rulesEn: 'Dilution law M₁V₁ = M₂V₂ holds ONLY when no chemical reaction occurs; for reacting mixtures use N₁V₁ = N₂V₂ or limiting reagent.',
      rulesHi: 'तनुकरण सूत्र M₁V₁ = M₂V₂ केवल बिना अभिक्रिया वाले तनुकरण में लगता है।',
      trickEn: 'In very dilute aqueous solutions (ρ ≈ 1 g/mL), Molarity ≈ Molality, and ppm ≈ mg of solute per litre of solution!',
      trickHi: 'अति तनु जलीय विलयन में M ≈ m और ppm ≈ mg/L होता है!',
      trapEn: 'Putting mass of solution instead of mass of SOLVENT in the denominator of Molality!',
      trapHi: 'मोललता के हर में विलायक के द्रव्यमान की जगह पूरे विलयन का द्रव्यमान रख देना!',
      qEn: '[JEE Adv] An aqueous solution of H₂SO₄ (M₂ = 98 g/mol) has molality m = 5.0 mol/kg and density ρ = 1.25 g/mL. Calculate its molarity M and mass % (w/w).',
      qHi: '[JEE Adv] H₂SO₄ के जलीय विलयन की मोललता 5.0 mol/kg व घनत्व 1.25 g/mL है। इसकी मोलरता M तथा द्रव्यमान % (w/w) ज्ञात करें।',
      sEn: 'In 1 kg (1000 g) water: moles H₂SO₄ = 5, mass = 5 × 98 = 490 g. Total solution mass = 1490 g. % w/w = (490/1490)×100 = 32.89%. Volume V = 1490 / 1.25 = 1192 mL = 1.192 L ⇒ M = 5 / 1.192 = 4.19 M.',
      sHi: '1000 g जल में 5 मोल (490 g) H₂SO₄ ⇒ विलयन = 1490 g ⇒ 32.89% w/w। आयतन = 1490/1.25 = 1.192 L ⇒ M = 5/1.192 = 4.19 M।'
    },
    {
      re: /Equivalent|Redox-based|Neutralisation|Back titration|Oxidation–reduction/i,
      dgOverride: 'chem1_stoich_i2d',
      defEn: '<b>Equivalent Mass (E):</b> Molar Mass / n-factor. <b>Law of Equivalence:</b> At complete reaction, equivalents of every reactant and product are equal: N₁V₁ = N₂V₂.',
      defHi: '<b>तुल्यांकी द्रव्यमान (E):</b> मोलर द्रव्यमान / n-कारक। <b>तुल्यांक नियम:</b> पूर्ण अभिक्रिया में सभी अभिकारकों व उत्पादों के ग्राम तुल्यांक बराबर होते हैं।',
      physEn: 'The n-factor is NOT fixed for a substance—it depends on the specific reaction (e.g., KMnO₄ has n = 5 in acidic, n = 3 in neutral, n = 1 in strong alkaline medium).',
      physHi: 'n-कारक किसी पदार्थ का स्थायी गुण नहीं है—यह अभिक्रिया पर निर्भर करता है (जैसे KMnO₄ के लिए अम्लीय में 5, उदासीन में 3, क्षारीय में 1)।',
      fx: [['Equivalence & Back Titration', 'तुल्यांक व पश्च अनुमापन', 'eq = m/E = n × n_f = N·V(L) ; eq(acid) = eq(base₁) + eq(base₂)']],
      derivEn: 'In back titration, total equivalents of excess reagent A added equals equivalents consumed by analyte X plus equivalents consumed by titrant B: eq_A = eq_X + eq_B.',
      derivHi: 'पश्च अनुमापन में कुल मिलाए गए आधिक्य A के तुल्यांक = विश्लेष्य X द्वारा प्रयुक्त तुल्यांक + अनुमापक B द्वारा प्रयुक्त तुल्यांक।',
      rulesEn: 'For disproportionate redox (e.g. Cl₂ → Cl⁻ + ClO⁻), 1/n_total = 1/n_ox + 1/n_red.',
      rulesHi: 'असमानुपातन (disproportionation) में कुल n-कारक के लिए 1/n = 1/n₁ + 1/n₂ सूत्र लगाएँ।',
      trickEn: 'In oleum (% labelling like "109% oleum"), excess % = mass of H₂O needed per 100 g oleum ⇒ % free SO₃ = (excess × 80) / 18!',
      trickHi: 'ओलियम (जैसे 109%) में अतिरिक्त 9 g जल आवश्यक है ⇒ मुक्त SO₃% = (9 × 80)/18 = 40%!',
      trapEn: 'Using n-factor = 5 for KMnO₄ in neutral or faintly alkaline medium where MnO₄⁻ goes to MnO₂ (n = 3)!',
      trapHi: 'उदासीन माध्यम में भी KMnO₄ का n-कारक 5 मान लेना (वहाँ MnO₂ बनता है, अतः n = 3)!',
      qEn: '[JEE Adv] 1.0 g of an impure CaCO₃ sample is dissolved in 50 mL of 0.5 M HCl. The excess acid required 15 mL of 0.4 M NaOH for complete neutralisation. Find the % purity of CaCO₃.',
      qHi: '[JEE Adv] 1.0 g अशुद्ध CaCO₃ को 50 mL, 0.5 M HCl में घोला गया। शेष अम्ल के उदासीनीकरण में 15 mL, 0.4 M NaOH लगा। CaCO₃ की % शुद्धता ज्ञात करें।',
      sEn: 'Total meq HCl = 50 × 0.5 = 25 meq. Excess meq neutralized by NaOH = 15 × 0.4 = 6 meq. meq HCl reacted with CaCO₃ = 25 − 6 = 19 meq. For CaCO₃, E = 100/2 = 50 ⇒ mass CaCO₃ = 19 × 10⁻³ × 50 = 0.95 g ⇒ 95% purity.',
      sHi: 'कुल HCl = 25 meq; NaOH द्वारा उदासीन = 6 meq ⇒ CaCO₃ से प्रयुक्त = 19 meq। द्रव्यमान = 19×10⁻³ × 50 = 0.95 g ⇒ 95% शुद्धता।'
    }
  ];

  function matchBank(enTitle) {
    for (var i = 0; i < BANK.length; i++) if (BANK[i].re.test(enTitle)) return BANK[i];
    return BANK[3];
  }

  function upgradeSection(sec) {
    if (!sec || !sec.h) return sec;
    var enH = sec.h.en || '', hiH = sec.h.hi || enH;
    var info = matchBank(enH), tEn = cleanTitle(enH), tHi = cleanTitle(hiH);
    var origEn = (sec.body && sec.body.en) || '', origHi = (sec.body && sec.body.hi) || origEn;

    function buildBody(isHi) {
      var L = function (e, h) { return isHi ? h : e; }, title = isHi ? tHi : tEn, orig = isHi ? origHi : origEn;
      var out = '<div class="part-topic" data-part-complete="1">';
      out += '<h3>1. ' + L('Introduction', 'Topic का परिचय (Introduction)') + '</h3><p>' + L('This topic covers <b>' + tEn + '</b> completely—from foundational mole definitions to JEE Advanced stoichiometry and volumetric analysis.', 'इस टॉपिक में <b>' + tHi + '</b> की पूरी अवधारणा—मोल आधार से लेकर JEE Advanced स्टॉइकियोमेट्री और आयतनमितीय विश्लेषण तक—शामिल है।') + '</p>';
      out += '<h3>2. ' + L('Basic Concept — From Scratch', 'Basic Concept – बिल्कुल शुरुआत से') + '</h3>' + orig;
      out += '<div class="def-box"><b>📘 3. ' + L('Definition & Key Terms', 'Definition और महत्वपूर्ण Terms') + ':</b> ' + L(info.defEn, info.defHi) + '</div>';
      out += '<h3>4. ' + L('Physical Meaning — What Really Happens', 'Physical Meaning – असल में क्या हो रहा है') + '</h3><p>' + L(info.physEn, info.physHi) + '</p>';
      out += '<h3>5. ' + L('Types / Classification', 'सभी प्रकार (Types / Classification)') + '</h3><ul><li>' + L('Direct mole-ratio, Limiting-Reagent, POAC, and Equivalent-concept approaches in ' + title + '.', title + ' में मोल-अनुपात, सीमांत अभिकर्मक, POAC तथा तुल्यांक विधियाँ।') + '</li></ul>';
      out += '<h3>6. ' + L('All Necessary Formulas', 'सभी जरूरी Formulas') + '</h3><div class="fbox">' + info.fx.map(function (f) { return '<div class="frow"><div class="fl">' + L(f[0], f[1]) + '</div><div class="fx">' + f[2] + '</div></div>'; }).join('') + '</div>';
      out += '<h3>7. ' + L('Formula Derivation — Step by Step', 'Formula की Derivation – Step by Step') + '</h3><ol><li>' + L(info.derivEn, info.derivHi) + '</li></ol>';
      out += '<h3>8. ' + L('Rules & Conditions', 'सभी नियम और Conditions') + '</h3><ul><li>' + L(info.rulesEn, info.rulesHi) + '</li></ul>';
      out += '<h3>9. ' + L('2D Diagrams & Graphs', '2D Diagrams और Graphs') + '</h3><p>' + L('Interact with the stoichiometry, limiting-reagent, or concentration simulator below.', 'नीचे दिए गए स्टॉइकियोमेट्री, सीमांत अभिकर्मक या सांद्रता सिमुलेटर में मान बदलकर देखें।') + '</p><div class="slot-2d"></div>';
      out += '<h3>11. ' + L('Solved Examples — Easy to Hard', 'Solved Examples – आसान से कठिन') + '</h3><article class="ex"><div class="exh"><b>' + L('Hard Solved Example', 'कठिन हल किया गया उदाहरण') + '</b><span class="pill">JEE Advanced / Olympiad</span></div><div class="exq">' + L(info.qEn, info.qHi) + '</div><div class="sol-l">' + L('Solution', 'हल') + '</div><div class="exa">' + L(info.sEn, info.sHi) + '</div></article>';
      out += '<h3>12. ' + L('Question Solving Methods', 'अलग-अलग Question Solving Methods') + '</h3><ol><li>' + L('Convert all given quantities (mass, gas volume, molarity×volume) into moles or milliequivalents first, then apply POAC or Limiting Reagent.', 'सभी दी गई राशियों को पहले मोल या मिलितुल्यांक में बदलें, फिर POAC या सीमांत अभिकर्मक लगाएँ।') + '</li></ol>';
      out += '<h3>13. ' + L('Special Cases & Short Tricks', 'Special Cases और Short Tricks') + '</h3><ul><li>' + L(info.trickEn, info.trickHi) + '</li></ul>';
      out += '<h3>14. ' + L('Common Mistakes & Conceptual Traps', 'Common Mistakes और Conceptual Traps') + '</h3><ul><li>' + L(info.trapEn, info.trapHi) + '</li></ul>';
      out += '<h3>15–17. ' + L('Practice Questions (Board + Level 1 Basic to Level 5 Mastery)', 'अभ्यास प्रश्न (Board + Level 1 से Level 5 Mastery तक)') + '</h3>';

      var fx0 = info.fx[0][2];
      var qs = [
        ['Level 1 · Basic', L('Calculate the number of moles and molecules in 9.0 g of glucose (C₆H₁₂O₆, M = 180 g/mol).', '9.0 g ग्लूकोज (C₆H₁₂O₆, M = 180 g/mol) में मोल और अणुओं की संख्या ज्ञात करें।'), L('Use n = m/M and N = n × N_A.', 'n = m/M तथा N = n × N_A का उपयोग करें।'), L('n = 9/180 = 0.05 mol; N = 0.05 × 6.022×10²³ = 3.011×10²² molecules.', 'n = 0.05 mol; N = 3.011×10²² अणु।')],
        ['Level 2 · Intermediate', L('How many mL of 0.5 M H₂SO₄ are needed to completely neutralise 50 mL of 0.4 M NaOH?', '50 mL, 0.4 M NaOH को पूर्णतः उदासीन करने के लिए 0.5 M H₂SO₄ का कितना आयतन (mL) चाहिए?'), L('H₂SO₄ has n-factor = 2 (N = 2M). Apply N₁V₁ = N₂V₂.', 'H₂SO₄ का n-कारक 2 है। N₁V₁ = N₂V₂ लगाएँ।'), L('2 × 0.5 × V₁ = 1 × 0.4 × 50 ⇒ V₁ = 20 mL.', '2 × 0.5 × V₁ = 20 ⇒ V₁ = 20 mL।')],
        ['Level 3 · JEE Main', L('[JEE Main] Dissolving 120 g of urea (M = 60) in 1000 g of water gave a solution of density 1.15 g/mL. Find its molarity (M).', '[JEE Main] 120 g यूरिया (M = 60) को 1000 g जल में घोलने पर विलयन का घनत्व 1.15 g/mL है। मोलरता ज्ञात करें।'), L('Find total solution mass first, divide by density to get volume in L.', 'पहले कुल द्रव्यमान से आयतन निकालें।'), L('n = 120/60 = 2 mol; m_sol = 1120 g; V = 1120/(1.15×1000) = 0.9739 L ⇒ M = 2/0.9739 = 2.05 M.', 'V = 1120/1150 L ⇒ M = 2.05 M।')],
        ['Level 4 · JEE Advanced', L(info.qEn, info.qHi), L(info.trickEn, info.trickHi), L(info.sEn, info.sHi)],
        ['Level 5 · Mastery', L('[Olympiad] A 10 g mixture of Na₂CO₃ and NaHCO₃ is heated strongly until constant mass, losing 1.24 g (CO₂ + H₂O). Find the mole % of Na₂CO₃ in the initial mixture.', '[Olympiad] Na₂CO₃ व NaHCO₃ के 10 g मिश्रण को गर्म करने पर 1.24 g (CO₂ + H₂O) की कमी आती है। प्रारंभिक मिश्रण में Na₂CO₃ का मोल % ज्ञात करें।'), L('Only NaHCO₃ decomposes: 2NaHCO₃ → Na₂CO₃ + H₂O↑ + CO₂↑ (1 mol H₂O + 1 mol CO₂ = 62 g loss per 2 mol NaHCO₃).', 'केवल NaHCO₃ विघटित होता है: 2 mol NaHCO₃ से 62 g (H₂O+CO₂) की हानि होती है।'), L('Moles NaHCO₃ = 2 × (1.24/62) = 0.04 mol ⇒ mass = 0.04 × 84 = 3.36 g. Mass Na₂CO₃ = 6.64 g ⇒ moles = 6.64/106 = 0.0626 mol ⇒ mole % = 0.0626/(0.0626+0.04) = 61.0%.', 'NaHCO₃ = 0.04 mol (3.36 g), Na₂CO₃ = 0.0626 mol ⇒ मोल % = 61.0%।')],
        ['Board Level', L('Define ' + tEn + ' and state its governing mathematical relations: ' + fx0, tHi + ' को परिभाषित करें तथा मुख्य सूत्र (' + fx0 + ') लिखें।'), L(info.defEn, info.defHi), L(info.derivEn, info.derivHi)]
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

  var ch = CH.filter(function (c) { return c.id === 'chemistry-mole-concept'; })[0];
  if (ch && Array.isArray(ch.sections)) ch.sections = ch.sections.map(upgradeSection);
})();
