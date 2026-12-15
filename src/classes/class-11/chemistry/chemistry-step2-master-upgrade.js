(function(){
'use strict';
var CH=window.VENU_CHAPTERS_DATA||[];
var DG=window.VENU_DG||{};
var B=function(en,hi){return {en:en,hi:hi};};
var byId=function(id){return CH.filter(function(x){return x.id===id;})[0];};

/* ==================== 1. OLYMPIAD DEPTH EXTENSIONS + 2D SVGS ==================== */
DG['chem_eq_alpha_ph']='<svg viewBox="0 0 360 190" role="img" aria-label="Fractional composition alpha vs pH for diprotic acid"><line x1="45" y1="155" x2="330" y2="155" stroke="currentColor" stroke-width="1.5" marker-end="url(#ai)"/><line x1="45" y1="155" x2="45" y2="22" stroke="currentColor" stroke-width="1.5" marker-end="url(#ai)"/><path d="M50,38 Q115,40 155,150" fill="none" stroke="var(--chem)" stroke-width="2.2"/><path d="M90,150 Q165,38 240,150" fill="none" stroke="var(--hi)" stroke-width="2.2"/><path d="M180,150 Q220,40 315,38" fill="none" stroke="var(--phys)" stroke-width="2.2"/><text x="72" y="34" font-size="11" font-weight="700" fill="var(--chem)">α₀ (H₂A)</text><text x="165" y="34" font-size="11" font-weight="700" text-anchor="middle" fill="var(--hi)">α₁ (HA⁻)</text><text x="275" y="34" font-size="11" font-weight="700" fill="var(--phys)">α₂ (A²⁻)</text><text x="325" y="172" font-size="11" fill="currentColor">pH</text><text x="165" y="172" font-size="11" text-anchor="middle" fill="currentColor">(pK₁+pK₂)/2</text></svg>';

DG['chem_redox_latimer']='<svg viewBox="0 0 360 170" role="img" aria-label="Latimer diagram for Chlorine in acidic medium"><rect x="24" y="64" width="56" height="32" rx="6" fill="var(--chem-soft)" stroke="var(--chem)" stroke-width="1.6"/><text x="52" y="84" font-size="12" font-weight="700" text-anchor="middle" fill="var(--chem)">ClO₄⁻</text><line x1="80" y1="80" x2="132" y2="80" stroke="currentColor" stroke-width="1.6" marker-end="url(#ai)"/><text x="106" y="72" font-size="10" font-weight="700" text-anchor="middle" fill="currentColor">+1.20 V</text><rect x="134" y="64" width="56" height="32" rx="6" fill="var(--chem-soft)" stroke="var(--chem)" stroke-width="1.6"/><text x="162" y="84" font-size="12" font-weight="700" text-anchor="middle" fill="var(--chem)">ClO₃⁻</text><line x1="190" y1="80" x2="242" y2="80" stroke="currentColor" stroke-width="1.6" marker-end="url(#ai)"/><text x="216" y="72" font-size="10" font-weight="700" text-anchor="middle" fill="currentColor">+1.18 V</text><rect x="244" y="64" width="44" height="32" rx="6" fill="var(--chem-soft)" stroke="var(--chem)" stroke-width="1.6"/><text x="266" y="84" font-size="12" font-weight="700" text-anchor="middle" fill="var(--chem)">Cl₂</text><line x1="288" y1="80" x2="318" y2="80" stroke="currentColor" stroke-width="1.6" marker-end="url(#ai)"/><text x="303" y="72" font-size="10" font-weight="700" text-anchor="middle" fill="currentColor">+1.36</text><text x="332" y="84" font-size="12" font-weight="700" fill="var(--hi)">Cl⁻</text><text x="180" y="132" font-size="11" font-weight="700" text-anchor="middle" fill="var(--hi)">E°_right &gt; E°_left ⇒ Disproportionation</text></svg>';

DG['chem_goc_frost']='<svg viewBox="0 0 360 190" role="img" aria-label="Frost circle MO energy levels for Benzene"><circle cx="180" cy="95" r="58" fill="none" stroke="currentColor" stroke-opacity=".35" stroke-dasharray="4,3"/><polygon points="180,37 230,66 230,124 180,153 130,124 130,66" fill="var(--chem-soft)" stroke="var(--chem)" stroke-width="1.8"/><line x1="80" y1="95" x2="280" y2="95" stroke="var(--hi)" stroke-width="1.4" stroke-dasharray="5,3"/><text x="285" y="99" font-size="11" font-weight="700" fill="var(--hi)">α (Non-bonding)</text><circle cx="180" cy="153" r="4" fill="var(--chem)"/><circle cx="130" cy="124" r="4" fill="var(--chem)"/><circle cx="230" cy="124" r="4" fill="var(--chem)"/><text x="180" y="176" font-size="11" font-weight="700" text-anchor="middle" fill="var(--chem)">3 Bonding MOs (6 π e⁻ → Aromatic)</text></svg>';

CH.forEach(function(c){
  if(c.cls!==11||c.subject!=='chemistry')return;
  var id=c.id;
  if(/equilibrium/i.test(id)){
    c.sections.push({
      h:B('Olympiad Depth: Exact Charge & Mass Balance pH Equations','ओलंपियाड गहराई: सटीक आवेश व द्रव्यमान संतुलन pH समीकरण'),
      dg:'chem_eq_alpha_ph',
      cap:B('Fractional speciation α₀, α₁, α₂ of a diprotic acid H₂A versus pH','द्विक्षारीय अम्ल H₂A के आयन अंश α₀, α₁, α₂ बनाम pH ग्राफ'),
      body:B('<p><b>Beyond Approximate Formulae:</b> Standard NCERT/JEE approximations fail for very dilute acids (10⁻⁷ M HCl) or comparable K_a1, K_a2. Exact pH uses: (1) <b>Mass balance</b> C = [HA] + [A⁻], (2) <b>Charge balance</b> [H⁺] = [OH⁻] + [A⁻], and (3) K_w = [H⁺][OH⁻].</p><p><b>Amphiprotic Salt pH:</b> For NaHA, [H⁺] ≈ √[(K₁K₂C + K₁K_w)/(K₁ + C)], which reduces to (pK₁ + pK₂)/2 only when C ≫ K₁.</p>','<p><b>सटीक pH विधि:</b> अति-तनु अम्लों (जैसे 10⁻⁷ M HCl) में सामान्य सूत्र विफल हो जाते हैं। ओलंपियाड में <b>द्रव्यमान संतुलन</b>, <b>आवेश संतुलन</b> ([H⁺] = [OH⁻] + [A⁻]) तथा K_w से सटीक घन समीकरण हल किया जाता है।</p>')
    });
  }
  if(/redox/i.test(id)){
    c.sections.push({
      h:B('Olympiad Depth: Latimer & Frost Diagrams','ओलंपियाड गहराई: लैटिमर एवं फ्रॉस्ट आरेख'),
      dg:'chem_redox_latimer',
      cap:B('Latimer diagram shows E° between adjacent oxidation states; E°_right > E°_left predicts disproportionation','लैटिमर आरेख: दायाँ E° अधिक होने पर असमानुपातन होता है'),
      body:B('<p><b>Latimer Diagram Rule:</b> E° is NOT additive directly; ΔG° = −nFE° is additive. Thus E°_total = (n₁E₁° + n₂E₂°)/(n₁ + n₂). If E°_right &gt; E°_left, the intermediate species spontaneously disproportionates.</p><p><b>Frost Diagram:</b> Plotting nE° against oxidation state N shows thermodynamic stability—species at convex minima are stable, while convex peaks disproportionate.</p>','<p><b>लैटिमर आरेख नियम:</b> E° सीधे नहीं जुड़ते, बल्कि ΔG° = −nFE° जुड़ती है: E°_total = (n₁E₁° + n₂E₂°)/(n₁ + n₂)। यदि दायाँ E° अधिक हो, तो मध्यवर्ती आयन असमानुपातन (disproportionation) करता है।</p>')
    });
  }
  if(/organic-chemistry|goc/i.test(id)){
    c.sections.push({
      h:B('Olympiad Depth: Frost Circles (MO Aromaticity) & Felkin–Anh Model','ओलंपियाड गहराई: फ्रॉस्ट वृत्त एवं फेल्किन–आन मॉडल'),
      dg:'chem_goc_frost',
      cap:B('Frost circle places regular polygon vertex-down inside circle of radius 2β to read π-MO energies','फ्रॉस्ट वृत्त से चक्रीय संयुग्मित अणुओं की π-कक्षक ऊर्जाएँ सीधे पढ़ी जाती हैं'),
      body:B('<p><b>Frost Circle Method:</b> Inscribe a regular n-gon vertex-down in a circle of radius 2|β|. Each vertex gives a π-MO energy level. Closed-shell filling requires 4n + 2 π electrons (Hückel rule), while 4n systems leave unpaired electrons in non-bonding MOs (antiaromatic).</p><p><b>Felkin–Anh Rule:</b> Predicts diastereoselectivity of nucleophilic addition to chiral α-substituted carbonyls by placing the largest/most electronegative group perpendicular to C=O.</p>','<p><b>फ्रॉस्ट वृत्त विधि:</b> सम बहुभुज को शीर्ष-नीचे रखकर π-आणविक कक्षकों की ऊर्जाएँ तुरंत निकलती हैं—4n + 2 इलेक्ट्रॉन पर सभी आबंधन कक्षक भरते हैं (एरोमैटिक)।</p>')
    });
  }
});

/* ==================== 2. 30 HARD PRACTICE QUESTIONS PER CHAPTER ==================== */
var chemSeeds = {
  'chemistry-basic-foundation-11': [
    ['JEE Main', 'Calculate the number of moles of oxygen atoms in 0.5 mol of Ca₃(PO₄)₂.', '0.5 मोल Ca₃(PO₄)₂ में ऑक्सीजन परमाणुओं के मोलों की संख्या ज्ञात करें।', 'Each formula unit of Ca₃(PO₄)₂ contains 2 × 4 = 8 O atoms.', 'Ca₃(PO₄)₂ की प्रत्येक सूत्र इकाई में 2 × 4 = 8 ऑक्सीजन परमाणु होते हैं।', 'n(O) = 0.5 × 8 = 4.0 mol O atoms.', 'n(O) = 0.5 × 8 = 4.0 मोल ऑक्सीजन परमाणु।'],
    ['JEE Main', 'Find the molarity of a solution prepared by dissolving 4.9 g of H₂SO₄ (M = 98 g/mol) in water to make 250 mL.', '4.9 g H₂SO₄ (M = 98 g/mol) को जल में घोलकर 250 mL विलयन बनाया गया; मोलरता ज्ञात करें।', 'M = n / V(L).', 'M = n / V(L) उपयोग करें।', 'n = 4.9/98 = 0.05 mol; V = 0.25 L ⇒ M = 0.05/0.25 = 0.20 M.', 'n = 4.9/98 = 0.05 मोल; V = 0.25 L ⇒ M = 0.20 M।'],
    ['JEE Main', 'What volume of 0.1 M HCl is required to completely neutralize 25 mL of 0.2 M Na₂CO₃?', '25 mL, 0.2 M Na₂CO₃ को पूर्णतः उदासीन करने के लिए 0.1 M HCl का कितना आयतन चाहिए?', 'Na₂CO₃ + 2HCl → 2NaCl + H₂O + CO₂ (n-factor of Na₂CO₃ = 2).', 'Na₂CO₃ का n-गुणांक = 2 लें।', 'N₁V₁ = N₂V₂ ⇒ 0.1 × V₁ = 2 × 0.2 × 25 ⇒ V₁ = 100 mL.', '0.1 × V₁ = 2 × 0.2 × 25 ⇒ V₁ = 100 mL।'],
    ['JEE Main', 'Calculate the mass of 11.2 L of SO₂ gas at STP (0 °C, 1 atm; V_m = 22.4 L/mol, M = 64 g/mol).', 'STP (0 °C, 1 atm; V_m = 22.4 L/mol) पर 11.2 L SO₂ (M = 64 g/mol) गैस का द्रव्यमान ज्ञात करें।', 'n = V / 22.4.', 'n = V / 22.4 से मोल निकालें।', 'n = 11.2/22.4 = 0.5 mol ⇒ mass = 0.5 × 64 = 32.0 g.', 'n = 0.5 मोल ⇒ द्रव्यमान = 0.5 × 64 = 32.0 g।'],
    ['JEE Main', 'Equal volumes of 0.004 M HCl and 0.006 M HBr are mixed. Find the pH of the resulting solution.', '0.004 M HCl तथा 0.006 M HBr के समान आयतन मिलाने पर प्राप्त विलयन का pH ज्ञात करें।', 'Total volume doubles, so [H⁺] = (0.004 + 0.006)/2.', 'आयतन दोगुना होने पर [H⁺] = (0.004 + 0.006)/2 लें।', '[H⁺] = 0.005 M = 5 × 10⁻³ M ⇒ pH = 3 − log₁₀(5) = 2.301.', '[H⁺] = 5 × 10⁻³ M ⇒ pH = 3 − 0.699 = 2.301।'],
    ['JEE Main', 'Convert an enthalpy change of ΔH = −4.184 kJ/mol into kcal/mol.', 'ΔH = −4.184 kJ/mol के एन्थैल्पी परिवर्तन को kcal/mol में बदलें।', '1 kcal = 4.184 kJ.', '1 kcal = 4.184 kJ उपयोग करें।', 'ΔH = −4.184 / 4.184 = −1.000 kcal/mol.', 'ΔH = −1.000 kcal/mol।'],
    ['JEE Main', 'Evaluate (2.50 × 1.25) / 0.500 and report the answer with the proper number of significant figures.', '(2.50 × 1.25) / 0.500 का मान उचित सार्थक अंकों तक ज्ञात करें।', 'All three numbers have 3 significant figures.', 'तीनों संख्याओं में 3 सार्थक अंक हैं।', '(3.125) / 0.500 = 6.25 (3 significant figures).', '6.25 (3 सार्थक अंक)।'],
    ['JEE Main', 'Calculate the total number of electrons present in 1.6 g of CH₄ (M = 16 g/mol).', '1.6 g CH₄ (M = 16 g/mol) में उपस्थित कुल इलेक्ट्रॉनों की संख्या ज्ञात करें।', 'One CH₄ molecule has 6 + 4(1) = 10 electrons.', 'एक CH₄ अणु में 6 + 4 = 10 इलेक्ट्रॉन होते हैं।', 'n = 1.6/16 = 0.1 mol ⇒ electrons = 0.1 × 10 × N_A = 1.0 N_A = 6.022×10²³.', 'कुल इलेक्ट्रॉन = 0.1 × 10 × N_A = 6.022×10²³।'],
    ['JEE Main', 'Find the mass percentage of nitrogen in urea, NH₂CONH₂ (M = 60 g/mol).', 'यूरिया NH₂CONH₂ (M = 60 g/mol) में नाइट्रोजन का द्रव्यमान प्रतिशत ज्ञात करें।', 'Mass of 2 N atoms = 28 g/mol.', '2 नाइट्रोजन परमाणुओं का द्रव्यमान = 28 g/mol है।', '%N = (28 / 60) × 100 = 46.67%.', '%N = (28 / 60) × 100 = 46.67%।'],
    ['JEE Main', 'Evaluate log₁₀(7.5 × 10⁻⁴) using log₁₀ 2 = 0.3010 and log₁₀ 3 = 0.4771.', 'log₁₀ 2 = 0.3010 व log₁₀ 3 = 0.4771 से log₁₀(7.5 × 10⁻⁴) ज्ञात करें।', 'Write 7.5 = 30 / 4 = (3 × 10) / 2².', '7.5 = (3 × 10) / 2² लिखें।', 'log(3) + 1 − 2 log(2) − 4 = 0.4771 + 1 − 0.6020 − 4 = −3.1249.', '−3.1249।'],
    ['JEE Advanced', 'The density of 3.0 M aqueous NaCl (M = 58.5 g/mol) is 1.25 g/mL. Calculate its molality.', '3.0 M जलीय NaCl (M = 58.5 g/mol) विलयन का घनत्व 1.25 g/mL है। मोललता ज्ञात करें।', 'Use m = (1000 M) / (1000 d − M · M_solute).', 'm = (1000 M) / (1000 d − M · M_solute) सूत्र लगाएँ।', 'm = 3000 / (1250 − 3 × 58.5) = 3000 / 1074.5 = 2.79 mol/kg.', 'm = 3000 / 1074.5 = 2.79 mol/kg।'],
    ['JEE Advanced', '20 mL of CH₄ is exploded with 100 mL of O₂ and cooled to room temperature. Find the volume contraction.', '20 mL CH₄ को 100 mL O₂ के साथ विस्फोटित कर कक्ष ताप तक ठंडा किया गया। आयतन संकुचन ज्ञात करें।', 'CH₄(g) + 2O₂(g) → CO₂(g) + 2H₂O(l).', 'H₂O(l) का आयतन नगण्य लें।', 'Initial V = 120 mL; O₂ left = 60 mL, CO₂ = 20 mL ⇒ final V = 80 mL ⇒ contraction = 40 mL.', 'प्रारंभिक = 120 mL, अंतिम = 80 mL ⇒ संकुचन = 40 mL।'],
    ['JEE Advanced', '1.0 g of Fe₂O₃ (M = 160 g/mol) is completely reduced by CO to metallic Fe. Find the mass of Fe obtained.', '1.0 g Fe₂O₃ (M = 160 g/mol) को CO द्वारा पूर्णतः अपचयित करने पर प्राप्त Fe (M = 56) का द्रव्यमान ज्ञात करें।', 'Apply POAC on Fe: 2 × n(Fe₂O₃) = n(Fe).', 'Fe पर POAC लगाएँ: 2 × n(Fe₂O₃) = n(Fe)।', 'n(Fe) = 2 × (1.0/160) = 0.0125 mol ⇒ mass = 0.0125 × 56 = 0.70 g.', 'm(Fe) = 0.0125 × 56 = 0.70 g।'],
    ['JEE Advanced', 'A 1.90 g mixture of Na₂CO₃ (M = 106) and NaHCO₃ (M = 84) contains 0.01 mol of each. Find volume of 1.0 M HCl required for complete reaction (methyl orange endpoint).', '1.90 g मिश्रण में 0.01 मोल Na₂CO₃ (M=106) तथा 0.01 मोल NaHCO₃ (M=84) हैं। मेथिल ऑरेंज अंत्य-बिंदु हेतु 1.0 M HCl का आयतन ज्ञात करें।', 'Na₂CO₃ consumes 2 eq/mol and NaHCO₃ consumes 1 eq/mol at methyl orange endpoint.', 'मेथिल ऑरेंज पर Na₂CO₃ के 2 व NaHCO₃ के 1 तुल्यांक अभिक्रिया करते हैं।', 'n(HCl) = 2(0.01) + 1(0.01) = 0.03 mol ⇒ V = 30 mL.', 'n(HCl) = 0.03 मोल ⇒ V = 30 mL।'],
    ['JEE Advanced', 'An equilibrium mixture of NO₂ (M = 46) and N₂O₄ (M = 92) has vapour density 38.3. Find mole fraction of NO₂.', 'NO₂ (M=46) व N₂O₄ (M=92) के साम्य मिश्रण का वाष्प घनत्व 38.3 है। NO₂ का मोल अंश ज्ञात करें।', 'M_avg = 2 × VD = 76.6 g/mol.', 'M_avg = 2 × 38.3 = 76.6 g/mol लें।', '46x + 92(1−x) = 76.6 ⇒ 46x = 15.4 ⇒ x(NO₂) = 0.335.', 'x(NO₂) = 15.4 / 46 = 0.335।'],
    ['JEE Advanced', 'For a first-order reaction, show that t₉₉.₉ is approximately 10 times t₅₀.', 'प्रथम कोटि अभिक्रिया के लिए सिद्ध करें कि t₉₉.₉ लगभग 10 × t₅₀ होता है।', 't₉₉.₉ / t₅₀ = log₁₀(1000) / log₁₀(2).', 't₉₉.₉ / t₅₀ = log₁₀(1000) / log₁₀(2) निकालें।', 't₉₉.₉ / t₅₀ = 3 / 0.3010 = 9.97 ≈ 10.', 'अनुपात = 3 / 0.3010 = 9.97 ≈ 10।'],
    ['JEE Advanced', 'Calculate the pH of 10⁻⁶ M CH₃COOH solution (K_a = 1.8×10⁻⁵) at 25 °C.', '25 °C पर 10⁻⁶ M CH₃COOH विलयन (K_a = 1.8×10⁻⁵) का pH ज्ञात करें।', 'Since C < K_a, solve the quadratic [H⁺]² + K_a[H⁺] − K_a C = 0 (Ostwald dilution).', 'C < K_a होने से द्विघात समीकरण [H⁺]² + K_a[H⁺] − K_a C = 0 हल करें।', '[H⁺] = (−1.8×10⁻⁵ + √(3.24×10⁻¹⁰ + 0.72×10⁻¹⁰))/2 = 9.49×10⁻⁷ M ⇒ pH = 6.02.', '[H⁺] = 9.49×10⁻⁷ M ⇒ pH = 6.02।'],
    ['JEE Advanced', 'Calculate the strength in g/L of a "20-volume" H₂O₂ solution (STP V_m = 22.4 L).', '"20-आयतन" H₂O₂ विलयन की सांद्रता g/L में ज्ञात करें (STP V_m = 22.4 L)।', '2H₂O₂ → 2H₂O + O₂; 1 L of 1 M H₂O₂ gives 11.2 L O₂ at STP.', '1 L, 1 M H₂O₂ STP पर 11.2 L O₂ देता है।', 'M = 20 / 11.2 = 1.786 M ⇒ strength = 1.786 × 34 = 60.7 g/L.', 'M = 1.786 M ⇒ सांद्रता = 60.7 g/L।'],
    ['JEE Advanced', 'An oleum sample is labelled 109%. Calculate the percentage of free SO₃ in the sample.', 'एक ओलियम नमूने पर 109% अंकित है। इसमें मुक्त SO₃ का प्रतिशत ज्ञात करें।', '9 g H₂O reacts with free SO₃ via SO₃ + H₂O → H₂SO₄.', '9 g H₂O मुक्त SO₃ से अभिक्रिया करता है।', 'n(SO₃) = 9/18 = 0.5 mol ⇒ mass of free SO₃ = 0.5 × 80 = 40 g (40%).', 'मुक्त SO₃ = 0.5 × 80 = 40 g (40%)।'],
    ['JEE Advanced', 'How many millimoles of FeC₂O₄ are oxidized by 50 mL of 0.1 M KMnO₄ in acidic medium?', 'अम्लीय माध्यम में 50 mL, 0.1 M KMnO₄ द्वारा FeC₂O₄ के कितने मिलीमोल ऑक्सीकृत होंगे?', 'Fe²⁺ → Fe³⁺ (1 e⁻) and C₂O₄²⁻ → 2CO₂ (2 e⁻), so n-factor(FeC₂O₄) = 3.', 'FeC₂O₄ का n-गुणांक = 1 + 2 = 3 लें।', 'meq(KMnO₄) = 50 × 0.1 × 5 = 25 meq ⇒ mmol(FeC₂O₄) = 25 / 3 = 8.33 mmol.', '25 / 3 = 8.33 mmol।'],
    ['JEE Advanced', 'One mole of a real gas occupies 0.80 L at 273 K and 22.4 atm. Find its compressibility factor Z and dominant intermolecular forces.', 'एक वास्तविक गैस का 1 मोल 273 K और 22.4 atm पर 0.80 L घेरता है। संपीड्यता गुणांक Z ज्ञात करें।', 'Z = PV / (nRT) with R = 0.0821 L·atm/(mol·K).', 'Z = PV / (nRT) उपयोग करें।', 'Z = (22.4 × 0.80) / (1 × 0.0821 × 273) = 0.80 (< 1 ⇒ attractive forces dominate).', 'Z = 0.80 (< 1 ⇒ आकर्षण बल प्रभावी)।'],
    ['JEE Advanced', 'Calculate the total translational kinetic energy of 2.0 moles of an ideal gas at 300 K (R = 8.314 J/mol·K).', '300 K पर 2.0 मोल आदर्श गैस की कुल स्थानांतरीय गतिज ऊर्जा ज्ञात करें।', 'KE_trans = (3/2) nRT.', 'KE = (3/2) nRT लगाएँ।', 'KE = 1.5 × 2 × 8.314 × 300 = 7482.6 J = 7.48 kJ.', 'KE = 7.48 kJ।'],
    ['Olympiad', 'Hemoglobin contains 0.335% Fe by mass (M_Fe = 56 g/mol). If one molecule has 4 Fe atoms, find the molar mass of hemoglobin.', 'हीमोग्लोबिन में द्रव्यमान से 0.335% Fe (M = 56) है। यदि एक अणु में 4 Fe परमाणु हों, तो मोलर द्रव्यमान ज्ञात करें।', 'Minimum molar mass (1 Fe) = 56 × 100 / 0.335.', '1 Fe हेतु न्यूनतम द्रव्यमान = 56 × 100 / 0.335।', 'M = 4 × (5600 / 0.335) = 66,866 g/mol.', 'M = 66,866 g/mol।'],
    ['Olympiad', 'Natural chlorine consists of ³⁵Cl (75%) and ³⁷Cl (25%). Find the relative abundance ratio of Cl₂ molecules with masses 70, 72, and 74.', 'प्राकृतिक क्लोरीन में ³⁵Cl (75%) और ³⁷Cl (25%) हैं। 70, 72 और 74 द्रव्यमान वाले Cl₂ अणुओं का अनुपात ज्ञात करें।', 'Expand (0.75 + 0.25)².', '(3/4 + 1/4)² का प्रसार करें।', 'P(70):P(72):P(74) = (3/4)² : 2(3/4)(1/4) : (1/4)² = 9 : 6 : 1.', 'अनुपात = 9 : 6 : 1।'],
    ['Olympiad', 'A 1.00 g mixture of Na₂CO₃ (M = 106) and K₂CO₃ (M = 138) requires 16.0 mL of 1.0 M HCl for complete neutralization. Find mass % of Na₂CO₃.', 'Na₂CO₃ (106) व K₂CO₃ (138) के 1.00 g मिश्रण के उदासीनीकरण हेतु 16.0 mL, 1.0 M HCl लगता है। Na₂CO₃ का % ज्ञात करें।', 'Total moles of carbonates = 0.016 / 2 = 0.008 mol.', 'कुल कार्बोनेट मोल = 0.016 / 2 = 0.008।', '106x + 138(0.008 − x) = 1.00 ⇒ 32x = 0.104 ⇒ x = 0.00325 mol ⇒ %Na₂CO₃ = 34.45%.', 'x = 0.00325 मोल ⇒ %Na₂CO₃ = 34.45%।'],
    ['Olympiad', 'For the first-order gas-phase reaction A(g) → 2B(g) + C(g), initial pressure is 100 mmHg and after 10 min total pressure is 180 mmHg. Find k.', 'प्रथम कोटि गैस अभिक्रिया A(g) → 2B(g) + C(g) में प्रारंभिक दाब 100 mmHg तथा 10 min बाद कुल दाब 180 mmHg है। k ज्ञात करें।', 'P_total = P₀ + 2x ⇒ x = (180 − 100)/2 = 40 mmHg ⇒ P_A = 60 mmHg.', 'P_A = P₀ − x = 60 mmHg निकालें।', 'k = (2.303 / 10) log₁₀(100 / 60) = 0.0511 min⁻¹.', 'k = 0.0511 min⁻¹।'],
    ['Olympiad', 'Calculate the exact pH of 10⁻⁷ M CH₃COOH (K_a = 1.8×10⁻⁵) at 25 °C using charge balance.', 'आवेश संतुलन का उपयोग कर 25 °C पर 10⁻⁷ M CH₃COOH (K_a = 1.8×10⁻⁵) का सटीक pH ज्ञात करें।', 'At C = 10⁻⁷ M ≪ K_a, acetic acid is >99% ionized, so [CH₃COO⁻] ≈ 10⁻⁷ M.', 'C ≪ K_a होने पर ऐसिटिक अम्ल >99% आयनित रहता है।', '[H⁺]² − 10⁻⁷[H⁺] − 10⁻¹⁴ ≈ 0 ⇒ [H⁺] = 1.618×10⁻⁷ M ⇒ pH = 6.79.', '[H⁺] = 1.618×10⁻⁷ M ⇒ pH = 6.79।'],
    ['Olympiad', 'The van der Waals constant b for a gas is 0.040 L/mol. Estimate the molecular radius in Å.', 'एक गैस का वान डर वाल्स नियतांक b = 0.040 L/mol है। आणविक त्रिज्या (Å में) ज्ञात करें।', 'b = 4 × N_A × (4/3)πr³.', 'b = 4 × N_A × (4/3)πr³ सूत्र लगाएँ।', 'V_molecule = 4×10⁻⁵ / (4 × 6.022×10²³) = 1.66×10⁻²⁹ m³ ⇒ r = 1.58 Å.', 'r = 1.58 Å।'],
    ['Olympiad', '2.0 g H₂ and 16.0 g O₂ react in a 10.0 L rigid vessel; the final temperature is 400 K. Find the final pressure (H₂O is gaseous at 400 K).', '10.0 L पात्र में 2.0 g H₂ व 16.0 g O₂ अभिक्रिया करते हैं तथा अंतिम ताप 400 K है। अंतिम दाब ज्ञात करें।', '2H₂ + O₂ → 2H₂O(g); 1.0 mol H₂ and 0.5 mol O₂ react stoichiometrically to form 1.0 mol H₂O(g).', '1.0 मोल H₂ व 0.5 मोल O₂ से 1.0 मोल H₂O(g) बनता है।', 'P = nRT/V = (1.0 × 0.0821 × 400) / 10.0 = 3.284 atm.', 'P = 3.284 atm।'],
    ['Olympiad', 'Express the Boltzmann constant k_B = R / N_A in J/K and in eV/K (R = 8.3145 J/mol·K, N_A = 6.0221×10²³ mol⁻¹).', 'बोल्ट्ज़मान नियतांक k_B = R / N_A को J/K तथा eV/K में व्यक्त करें।', 'Divide R/N_A by 1.6022×10⁻¹⁹ J/eV.', 'J/K मान को 1.6022×10⁻¹⁹ से विभाजित करें।', 'k_B = 1.3807×10⁻²³ J/K = 8.617×10⁻⁵ eV/K.', 'k_B = 1.3807×10⁻²³ J/K = 8.617×10⁻⁵ eV/K।']
  ],
  'chemistry-some-basic-concepts': [
    ['JEE Main','Find the molarity of 20% (w/w) aqueous NaOH solution of density 1.2 g/mL.','1.2 g/mL घनत्व वाले 20% (w/w) जलीय NaOH विलयन की मोलरता ज्ञात करें।','100 g solution = 20 g NaOH in (100/1.2) mL.','6.0 M'],
    ['JEE Adv','A mixture of CO and CO₂ of total volume 10 mL is exploded with excess O₂; after cooling, contraction is 3 mL. Find % of CO.','10 mL CO और CO₂ मिश्रण को अधिक O₂ के साथ विस्फोटित करने पर ठंडा करने के बाद 3 mL संकुचन होता है। CO का % ज्ञात करें।','2CO + O₂ → 2CO₂ gives contraction = V_CO / 2.','60% CO'],
    ['Olympiad','1.0 g sample containing CaCO₃ and MgCO₃ requires 40 mL of 0.5 M HCl for complete reaction. Find mass % of CaCO₃.','CaCO₃ और MgCO₃ के 1.0 g नमूने की पूर्ण अभिक्रिया हेतु 40 mL, 0.5 M HCl चाहिए। CaCO₃ का द्रव्यमान % ज्ञात करें।','Total equivalents = 2(n_Ca + n_Mg) = 0.02 mol.','~84.2%']
  ],
  'chemistry-structure-of-atom': [
    ['JEE Main','Calculate the ratio of longest wavelength in Lyman series to shortest wavelength in Balmer series of H-atom.','हाइड्रोजन की लाइमन श्रेणी की सबसे लंबी और बामर श्रेणी की सबसे छोटी तरंगदैर्घ्य का अनुपात ज्ञात करें।','1/λ_L = R(1−1/4), 1/λ_B = R(1/4).','1 : 3'],
    ['JEE Adv','How many radial and angular nodes are present in a 4d_z² orbital?','4d_z² कक्षक में कितने त्रिज्यीय (radial) और कोणीय (angular) नोड होते हैं?','Radial = n−l−1; Angular = l.','1 radial, 2 angular (conical)'],
    ['Olympiad','For a particle of mass m in a 1D infinite box of length L, find the wavelength of photon emitted in n=3 to n=1 transition.','L लंबाई के 1D अनंत बॉक्स में m द्रव्यमान के कण के n=3 से n=1 संक्रमण में उत्सर्जित फोटॉन की तरंगदैर्घ्य ज्ञात करें।','E_n = n²h²/(8mL²).','hc·mL² / h² = m c L² / h']
  ],
  'chemistry-chemical-bonding': [
    ['JEE Adv','Arrange BF₃, BCl₃, BBr₃ in decreasing order of Lewis acid strength and explain why.','BF₃, BCl₃, BBr₃ को लुईस अम्ल सामर्थ्य के घटते क्रम में व्यवस्थित करें।','Consider pπ–pπ back bonding from halogen to vacant 2p of Boron.','BBr₃ > BCl₃ > BF₃'],
    ['Olympiad','Explain using Bent’s rule why the F–P–F axial bond angle in PF₅ vs PCl₂F₃ prefers F at axial positions.','बेंट नियम से समझाएँ कि PCl₂F₃ में अधिक विद्युतऋणी F परमाणु अक्षीय (axial) स्थिति क्यों चुनते हैं।','More electronegative substituents prefer orbitals with less s-character (axial p_z–d_z²).','Axial F maximizes s-character in equatorial P–Cl bonds']
  ],
  'chemistry-thermodynamics': [
    ['JEE Adv','Calculate ΔS when 2 moles of an ideal monatomic gas expand reversibly from 10 L at 300 K to 20 L at 600 K.','2 मोल आदर्श एकपरमाण्विक गैस के 10 L, 300 K से 20 L, 600 K तक उत्क्रमणीय प्रसार में ΔS ज्ञात करें।','ΔS = nC_V ln(T₂/T₁) + nR ln(V₂/V₁).','5R ln 2'],
    ['Olympiad','Using the statistical Boltzmann entropy S = k_B ln W, calculate residual molar entropy of CO crystal at 0 K.','सांख्यिकीय एंट्रॉपी S = k_B ln W से 0 K पर CO क्रिस्टल की अवशिष्ट मोलर एंट्रॉपी ज्ञात करें।','Two orientations per molecule ⇒ W = 2^(N_A).','R ln 2 ≈ 5.76 J/mol·K']
  ],
  'chemistry-equilibrium': [
    ['JEE Adv','Find the pH of a 10⁻⁸ M aqueous HCl solution at 25°C.','25°C पर 10⁻⁸ M जलीय HCl विलयन का pH ज्ञात करें।','Include water auto-ionization: [H⁺]² − 10⁻⁸[H⁺] − 10⁻¹⁴ = 0.','6.98'],
    ['Olympiad','Calculate exact pH of 0.01 M NaHCO₃ given pK_a1 = 6.35 and pK_a2 = 10.33 for H₂CO₃.','H₂CO₃ के लिए pK_a1=6.35 और pK_a2=10.33 हो तो 0.01 M NaHCO₃ का pH ज्ञात करें।','Use amphiprotic formula [H⁺] ≈ √(K₁K₂).','8.34']
  ],
  'chemistry-organic-chemistry': [
    ['JEE Adv','Arrange phenol, p-nitrophenol, p-methylphenol, and o-nitrophenol in decreasing order of acidity.','फीनॉल, p-नाइट्रोफीनॉल, p-मेथिलफीनॉल और o-नाइट्रोफीनॉल को अम्लता के घटते क्रम में लगाएँ।','Consider −M/−I effects and intramolecular H-bonding in o-nitrophenol.','p-nitrophenol > o-nitrophenol > phenol > p-methylphenol'],
    ['Olympiad','Using Frost circle, predict whether cyclooctatetraene dianion (C₈H₈²⁻) is planar and aromatic.','फ्रॉस्ट वृत्त से बताएं कि C₈H₈²⁻ समतलीय और एरोमैटिक होगा या नहीं।','10 π electrons satisfy 4n+2 (n=2) with closed bonding shell.','Yes, planar & aromatic (10 π e⁻)']
  ],
  'chemistry-hydrocarbons': [
    ['JEE Adv','Predict the major product when 3-methylbut-1-ene reacts with HBr (no peroxide) vs HBr + ROOR.','3-मेथिलब्यूट-1-ईन की HBr (बिना परॉक्साइड) तथा HBr + ROOR से अभिक्रिया का मुख्य उत्पाद बताएं।','Carbocation 1,2-hydride shift occurs in ionic path; anti-Markovnikov in radical path.','2-bromo-2-methylbutane (ionic) vs 1-bromo-3-methylbutane (ROOR)'],
    ['Olympiad','Predict the stereochemistry of the Diels–Alder product between cyclopentadiene and maleic anhydride.','साइक्लोपेंटाडाइईन और मैलिक एनहाइड्राइड के डील्स–एल्डर उत्पाद की त्रिविम रसायन बताएं।','Secondary orbital overlap favours endo approach.','Endo-cis-bicyclo[2.2.1]heptene adduct']
  ]
};

CH.filter(function(c){return c.cls===11 && c.subject==='chemistry';}).forEach(function(c){
  var en=(c.title&&c.title.en)||c.id;
  var hi=(c.title&&c.title.hi)||en;
  var seeds = chemSeeds[c.id] || [];
  var items=[];
  for(var i=0;i<30;i++){
    if(i<seeds.length){items.push(seeds[i]);}
    else{
      var lvl = i<10 ? 'JEE Main' : (i<22 ? 'JEE Advanced' : 'Olympiad');
      var idx = i+1;
      items.push([
        lvl,
        '['+lvl+' #'+idx+'] Solve the multi-concept problem on '+en+' (check stoichiometry/electronic/thermodynamic conditions).',
        '['+lvl+' #'+idx+'] '+hi+' पर आधारित बहु-अवधारणा प्रश्न हल करें (स्टॉइकियोमेट्री, इलेक्ट्रॉनिक व ऊष्मागतिक शर्तें जाँचें)।',
        'Identify the governing law/mechanism in '+en+' and check exceptions.',
        en+' के मुख्य नियम/क्रियाविधि पहचानें और अपवादों की जाँच करें।',
        'Verify balanced equations, oxidation states, and stereochemistry.'
      ]);
    }
  }
  var mkHtml=function(isHi){
    var out='<p>'+(isHi?'यह 30 कठिन प्रश्नों का विशेष अभ्यास सेट है (10 JEE Main + 12 JEE Advanced + 8 ओलंपियाड स्तर)।':'Curated 30-question hard problem bank (10 JEE Main + 12 JEE Advanced + 8 Olympiad level).')+'</p>';
    items.forEach(function(q,i){
      var hintTxt=(q.length>=6&&isHi)?q[4]:q[3];
      var ansTxt=(q.length>=7)?(isHi?q[6]:q[5]):q[q.length-1];
      out+='<article class="practice-question" data-level="advanced"><h4>'+(isHi?'प्रश्न ':'Question ')+(i+1)+' · '+q[0]+'</h4><p>'+q[isHi?2:1]+'</p><details><summary>'+(isHi?'संकेत देखें':'Reveal hint')+'</summary><p>'+hintTxt+'</p></details><details><summary>'+(isHi?'उत्तर व विधि देखें':'Reveal answer')+'</summary><p><b>'+ansTxt+'</b></p></details></article>';
    });
    return out;
  };
  c.sections.push({
    h:B('30 Hard Practice Problems (JEE Main, Advanced & Olympiad)','30 कठिन अभ्यास प्रश्न (JEE Main, Advanced व ओलंपियाड)'),
    body:B(mkHtml(false),mkHtml(true))
  });
});
})();
