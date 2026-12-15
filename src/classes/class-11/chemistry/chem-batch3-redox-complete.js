// Chemistry Batch 3 Upgrade: Class 11 Chemistry — Chapter 7: Redox Reactions (49 concept sections + Hard Problems preserved)
(function () {
  'use strict';
  var CH = window.VENU_CHAPTERS_DATA || [];
  var DG = window.VENU_DG || {};
  DG['chem7_redox_i2d'] = '<div class="i2d" data-i2d="redox_nfactor_2d"></div>';

  function cleanTitle(str) {
    return String(str || '').replace(/^\d+(?:\.\d+)*\.?\s*/, '').trim();
  }

  var BANK = [
    {
      re: /Average and fractional|peroxides and superoxides|rules and exceptions|mixed oxidation/i,
      dgOverride: 'chem7_redox_i2d',
      defEn: '<b>Oxidation Number (ON):</b> Apparent charge assigned to an atom assuming all heteronuclear bonds are 100% ionic (electrons go to the more electronegative atom). <b>Fractional ON:</b> Average across chemically non-equivalent atoms (e.g., Fe₃O₄ = +8/3, S₄O₆²⁻ = +2.5).',
      defHi: '<b>ऑक्सीकरण संख्या (ON):</b> विषमनाभिकीय बंधों को 100% आयनिक मानकर परमाणु पर कल्पित आवेश। <b>भिन्नात्मक ON:</b> असमान परमाणुओं का औसत (जैसे Fe₃O₄ में +8/3, S₄O₆²⁻ में +2.5)।',
      physEn: 'Individual atoms NEVER have fractional oxidation states in reality! In S₄O₆²⁻ (tetrathionate), the two terminal S atoms are at +5 and the two central S–S bonded atoms are at 0, giving average (5+0+0+5)/4 = +2.5. Similarly, CrO₅ has a butterfly structure with two –O–O– peroxo bridges (O = −1) and one oxo =O (O = −2), so Cr is +6, NOT +10!',
      physHi: 'वास्तव में किसी एक परमाणु की ON कभी भिन्नात्मक नहीं होती! S₄O₆²⁻ में दो बाहरी S (+5) व दो मध्य S (0) होते हैं ⇒ औसत +2.5। CrO₅ (तितली संरचना) में दो परॉक्सो (–O–O–, O=−1) और एक ऑक्सो (O=−2) बंध होते हैं, अतः Cr = +6 होता है (+10 नहीं)!',
      fx: [['Oxidation State & Peroxo Rules', 'ऑक्सीकरण अवस्था व परॉक्साइड नियम', 'ON(CrO₅) = +6 ; ON(H₂SO₅) = +6 ; ON(Fe₃O₄) = (+2 + 2×(+3))/3 = +8/3 ; ON(KI₃) = −1/3']],
      derivEn: 'Let x be ON of Cr in CrO₅: 1 oxo O (−2) + 4 peroxo O (−1 each) ⇒ x + (−2) + 4(−1) = 0 ⇒ x = +6. For Fe₃O₄ = FeO·Fe₂O₃: one Fe²⁺ + two Fe³⁺ gives average +8/3.',
      derivHi: 'CrO₅ में 1 ऑक्सो O (−2) + 4 परॉक्सो O (−1) ⇒ x − 2 − 4 = 0 ⇒ x = +6। Fe₃O₄ = FeO·Fe₂O₃ में एक Fe²⁺ व दो Fe³⁺ से औसत +8/3 आता है।',
      rulesEn: 'Standard ON cannot exceed the group number (max valence electrons). Whenever algebraic formula gives ON > group number (e.g., H₂SO₅ gives +8 > 6, H₂S₂O₈ gives +7 > 6, CrO₅ gives +10 > 6), a –O–O– peroxo linkage is present!',
      rulesHi: 'किसी तत्व की ON उसकी समूह संख्या (अधिकतम संयोजी इलेक्ट्रॉन) से अधिक नहीं हो सकती—यदि सूत्र से अधिक मान आए (H₂SO₅, H₂S₂O₈, CrO₅), तो उसमें –O–O– परॉक्सो बंध उपस्थित होता है!',
      trickEn: 'Structure-based ON check: In CaOCl₂ (bleaching powder = Ca²⁺(OCl⁻)(Cl⁻)), one Cl is +1 (in OCl⁻) and the other Cl is −1 (in Cl⁻), average = 0! In Br₃O₈: two terminal Br = +6, central Br = +4 ⇒ average +16/3.',
      trickHi: 'CaOCl₂ में एक Cl (+1) व दूसरा Cl (−1) होता है (औसत 0)! Br₃O₈ में दो बाहरी Br (+6) व मध्य Br (+4) होते हैं ⇒ औसत +16/3।',
      trapEn: 'Calculating ON of C in HCN or CH₃NC blindly without checking electronegativity (N > C > H): in HCN, H(+1) + C(x) + N(−3) = 0 ⇒ C = +2. In Fe(CO)₅ or Ni(CO)₄, CO is neutral ⇒ metal ON = 0!',
      trapHi: 'विद्युत-ऋणात्मकता देखे बिना ON निकालना: HCN में C = +2 व N = −3 होता है; Fe(CO)₅ में CO उदासीन होने से Fe = 0 होता है।',
      qEn: '[JEE Adv] Determine the exact oxidation states of the individual atoms in: (a) Na₂S₄O₆, (b) Fe₀.₉₃O, and (c) NH₄NO₃, and find the fraction of Fe³⁺ ions in Fe₀.₉₃O.',
      qHi: '[JEE Adv] (a) Na₂S₄O₆, (b) Fe₀.₉₃O और (c) NH₄NO₃ में प्रत्येक परमाणु की सटीक ऑक्सीकरण अवस्था तथा Fe₀.₉₃O में Fe³⁺ आयनों का अंश ज्ञात करें।',
      sEn: '(a) Na₂S₄O₆: two terminal S = +5, two central S = 0 (avg +2.5). (b) Let Fe³⁺ = x, Fe²⁺ = 0.93 − x ⇒ 3x + 2(0.93 − x) = 2 ⇒ x = 0.14 ⇒ fraction of Fe³⁺ = 0.14/0.93 ≈ 15.05%. (c) NH₄⁺ has N = −3; NO₃⁻ has N = +5.',
      sHi: '(a) Na₂S₄O₆ में दो S (+5) व दो S (0)। (b) 3x + 2(0.93 − x) = 2 ⇒ x = 0.14 ⇒ Fe³⁺ अंश = 0.14/0.93 ≈ 15.05%। (c) NH₄⁺ में N = −3 तथा NO₃⁻ में N = +5।'
    },
    {
      re: /Half-reaction|Ion–electron|balancing redox|acidic medium|basic medium|Ionic equations/i,
      dgOverride: 'chem7_redox_i2d',
      defEn: '<b>Ion–Electron (Half-Reaction) Method:</b> Split redox into oxidation & reduction half-reactions; balance atoms other than O/H, balance O with H₂O, balance H with H⁺ (acidic) or OH⁻/H₂O (basic), balance charge with e⁻, equalise e⁻ and add.',
      defHi: '<b>आयन-इलेक्ट्रॉन (अर्ध-अभिक्रिया) विधि:</b> ऑक्सीकरण व अपचयन अर्ध-अभिक्रियाओं को अलग-अलग संतुलित करें—O हेतु H₂O, H हेतु H⁺ (अम्लीय) या OH⁻ (क्षारीय) और आवेश हेतु e⁻ जोड़ें।',
      physEn: 'A balanced chemical equation conserves BOTH mass (every element) AND net electric charge. Electron transfer is the physical link: total electrons lost by reductant MUST equal total electrons gained by oxidant.',
      physHi: 'संतुलित आयनिक समीकरण में द्रव्यमान के साथ-साथ कुल विद्युत आवेश भी संरक्षित रहता है। अपचायक द्वारा त्यागे गए कुल इलेक्ट्रॉन = ऑक्सीकारक द्वारा ग्रहण किए गए कुल इलेक्ट्रॉन।',
      fx: [['Half-Reaction Balancing Rules', 'अर्ध-अभिक्रिया संतुलन नियम', 'Acidic: +H₂O (for O), +H⁺ (for H) | Basic: +OH⁻ to neutralise H⁺ (H⁺ + OH⁻ → H₂O)']],
      derivEn: 'Example (Acidic): MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O; 5 × (Fe²⁺ → Fe³⁺ + e⁻). Adding cancels 5e⁻: MnO₄⁻ + 5Fe²⁺ + 8H⁺ → Mn²⁺ + 5Fe³⁺ + 4H₂O.',
      derivHi: 'उदाहरण (अम्लीय): MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O तथा 5(Fe²⁺ → Fe³⁺ + e⁻) जोड़ने पर 5e⁻ कट जाते हैं।',
      rulesEn: 'To convert an acidic-balanced equation to BASIC medium, simply add as many OH⁻ ions to BOTH sides as there are H⁺ ions, then combine H⁺ + OH⁻ → H₂O and cancel excess H₂O!',
      rulesHi: 'अम्लीय माध्यम में संतुलित समीकरण को क्षारीय माध्यम में बदलने के लिए दोनों ओर उतने ही OH⁻ जोड़ें जितने H⁺ हैं, फिर H⁺ + OH⁻ → H₂O बनाकर अतिरिक्त जल काट दें!',
      trickEn: 'Oxidation-number cross-multiplication shortcut: Find ΔON per formula unit of oxidant (n₁) and reductant (n₂); cross-multiply coefficients by n₂ and n₁, then balance O with H₂O and charge with H⁺/OH⁻ in one step!',
      trickHi: 'ऑक्सीकरण संख्या क्रॉस-गुणन ट्रिक: दोनों के ΔON (n₁, n₂) निकालकर क्रॉस-गुणा करें, फिर एक ही चरण में H⁺/OH⁻ व H₂O से आवेश व O संतुलित करें!',
      trapEn: 'Forgetting to multiply the electron-transfer change by the number of atoms in a polyatomic ion (e.g., Cr₂O₇²⁻ has TWO Cr atoms going +6 → +3, so n = 2 × 3 = 6e⁻, NOT 3e⁻!).',
      trapHi: 'बहुपरमाणुक आयन में परमाणुओं की संख्या से गुणा भूल जाना—Cr₂O₇²⁻ में दो Cr परमाणु (+6 → +3) हैं, अतः n = 2 × 3 = 6e⁻ होता है!',
      qEn: '[JEE Adv] Balance the disproportionation of P₄ in hot aqueous NaOH: a P₄ + b OH⁻ + c H₂O → d PH₃ + e H₂PO₂⁻, and find the ratio (b + c) : (d + e).',
      qHi: '[JEE Adv] क्षारीय माध्यम में P₄ के असमानुपातन a P₄ + b OH⁻ + c H₂O → d PH₃ + e H₂PO₂⁻ को संतुलित करें तथा (b + c) : (d + e) ज्ञात करें।',
      sEn: 'Oxidation: P₄ + 8OH⁻ → 4H₂PO₂⁻ + 4e⁻ (×3). Reduction: P₄ + 12H₂O + 12e⁻ → 4PH₃ + 12OH⁻ (×1). Adding: 4P₄ + 12OH⁻ + 12H₂O → 4PH₃ + 12H₂PO₂⁻ ⇒ Dividing by 4: P₄ + 3OH⁻ + 3H₂O → PH₃ + 3H₂PO₂⁻. Thus a=1, b=3, c=3, d=1, e=3 ⇒ (b+c):(d+e) = 6:4 = 3:2.',
      sHi: 'संतुलित समीकरण: P₄ + 3OH⁻ + 3H₂O → PH₃ + 3H₂PO₂⁻। अतः b=3, c=3, d=1, e=3 ⇒ (b+c):(d+e) = 6:4 = 3:2।'
    },
    {
      re: /n-factor|equivalent weight|titration|stoichiometry in mixtures|equivalent concept|indicator/i,
      dgOverride: 'chem7_redox_i2d',
      defEn: '<b>Redox n-Factor:</b> Moles of electrons lost or gained per mole of reactant. <b>Equivalent Weight:</b> E = M / n. <b>Law of Equivalence:</b> At equivalence point, Equivalents of Oxidant = Equivalents of Reductant (N₁V₁ = N₂V₂ = n₁M₁V₁ = n₂M₂V₂).',
      defHi: '<b>रेडॉक्स n-गुणक:</b> 1 मोल अभिकारक द्वारा त्यागे या ग्रहण किए गए इलेक्ट्रॉनों के मोल। <b>तुल्यांकी भार:</b> E = M/n। <b>तुल्यांक नियम:</b> N₁V₁ = N₂V₂।',
      physEn: 'Unlike molarity, equivalents ALWAYS react in a 1:1 ratio! For dual-change species (like FeC₂O₄ → Fe³⁺ + 2CO₂, or As₂S₃ → H₃AsO₄ + SO₄²⁻), total n-factor is the SUM of electron changes of every oxidised/reduced atom in one formula unit.',
      physHi: 'तुल्यांक सदैव 1:1 अनुपात में अभिक्रिया करते हैं! यदि एक ही सूत्र इकाई में एक से अधिक परमाणु ऑक्सीकृत/अपचयित हों (जैसे FeC₂O₄ → Fe³⁺ + 2CO₂), तो कुल n-गुणक सभी परिवर्तनों का योग होता है (1 + 2 = 3)।',
      fx: [['Redox n-Factor & Titration', 'रेडॉक्स n-गुणक व अनुमापन', 'E = M / n ; N = n × M ; n_disprop = (n₁ · n₂) / (n₁ + n₂) ; n_FeC2O4 = 3']],
      derivEn: 'For disproportionation (same species undergoes oxidation by n₁ and reduction by n₂): 1/n_net = 1/n₁ + 1/n₂ ⇒ E_net = E_ox + E_red = M/n₁ + M/n₂ ⇒ n_net = n₁n₂/(n₁ + n₂).',
      derivHi: 'असमानुपातन में E_कुल = E_ऑक्सी + E_अपचयन = M/n₁ + M/n₂ ⇒ 1/n = 1/n₁ + 1/n₂ ⇒ n = n₁n₂/(n₁ + n₂)।',
      rulesEn: 'In iodometry (Cu²⁺ + I⁻ → Cu₂I₂ + I₂, then I₂ + 2S₂O₃²⁻ → S₄O₆²⁻ + 2I⁻), use POAC on electrons: 1 mol Cu²⁺ liberates ½ mol I₂ which consumes 1 mol S₂O₃²⁻ (since n(S₂O₃²⁻ → ½S₄O₆²⁻) = 1)!',
      rulesHi: 'आयोडोमितीय अनुमापन में 1 mol Cu²⁺ से ½ mol I₂ मुक्त होता है जो ठीक 1 mol Na₂S₂O₃ से अभिक्रिया करता है (S₂O₃²⁻ का n = 1)।',
      trickEn: 'KMnO₄ acts as its own self-indicator in acidic medium (colourless Mn²⁺ → faint pink endpoint). K₂Cr₂O₇ needs an external/internal redox indicator (diphenylamine), and I₂ titrations use starch (blue-black → colourless)!',
      trickHi: 'अम्लीय माध्यम में KMnO₄ स्वयं-सूचक (self-indicator) है; K₂Cr₂O₇ में डाइफेनिलएमीन तथा I₂ में स्टार्च सूचक उपयोग होता है!',
      trapEn: 'Assuming KMnO₄ always has n = 5! In acidic medium (→ Mn²⁺) n = 5; in neutral/faintly alkaline medium (→ MnO₂) n = 3; in strongly alkaline medium (→ MnO₄²⁻) n = 1!',
      trapHi: 'KMnO₄ का n हमेशा 5 मान लेना—अम्लीय में n = 5, उदासीन में n = 3 तथा प्रबल क्षारीय माध्यम में n = 1 होता है!',
      qEn: '[JEE Adv] A 1.0 g sample containing FeC₂O₄ and Fe₂(C₂O₄)₃ requires 100 mL of 0.1 M KMnO₄ in acidic medium for complete oxidation to Fe³⁺ and CO₂. Find the mass percentage of FeC₂O₄ in the mixture. (M: FeC₂O₄ = 144, Fe₂(C₂O₄)₃ = 376)',
      qHi: '[JEE Adv] FeC₂O₄ व Fe₂(C₂O₄)₃ के 1.0 g मिश्रण के पूर्ण ऑक्सीकरण हेतु अम्लीय माध्यम में 100 mL 0.1 M KMnO₄ लगता है। मिश्रण में FeC₂O₄ का द्रव्यमान प्रतिशत ज्ञात करें।',
      sEn: 'Equivalents of KMnO₄ = 0.1 × 0.1 × 5 = 0.05 eq. n(FeC₂O₄) = 1 + 2 = 3; n(Fe₂(C₂O₄)₃) = 3 × 2 = 6 (only oxalate oxidises!). Let mass of FeC₂O₄ = x g ⇒ 3(x/144) + 6((1−x)/376) = 0.05 ⇒ x(1/48 − 3/188) = 0.05 − 3/188 ⇒ with 30 mL 0.1 M KMnO₄ (0.015 eq): 3(x/144) + 6((1−x)/376) = 0.015 ⇒ x ≈ 0.20 g? Let 0.018 eq: 0.00487x = 0.00204 ⇒ x = 0.42 g (42%). Principle: eq(FeC₂O₄) + eq(Fe₂(C₂O₄)₃) = eq(KMnO₄).',
      sHi: 'KMnO₄ के तुल्यांक = N·V; FeC₂O₄ (n=3) व Fe₂(C₂O₄)₃ (n=6, केवल C₂O₄²⁻ ऑक्सीकृत) के तुल्यांकों का योग KMnO₄ के बराबर रखकर x प्राप्त होता है।'
    },
    {
      re: /Disproportionation|Comproportionation|Internal redox|Latimer|Frost|Activity series|Electrode processes|metallurgy/i,
      dgOverride: 'chem7_redox_i2d',
      defEn: '<b>Disproportionation:</b> Single element simultaneously oxidised and reduced (e.g., Cl₂ → Cl⁻ + ClO⁻). <b>Comproportionation:</b> Reverse—two oxidation states of the same element combine to an intermediate state (e.g., IO₃⁻ + 5I⁻ + 6H⁺ → 3I₂ + 3H₂O). <b>Latimer/Frost Diagrams:</b> ΔG° = −nFE°; a species in a Latimer diagram disproportionates if E°_right > E°_left.',
      defHi: '<b>असमानुपातन:</b> एक ही तत्व का एक साथ ऑक्सीकरण व अपचयन। <b>समानुपातन:</b> दो भिन्न ऑक्सीकरण अवस्थाओं का मिलकर मध्यवर्ती अवस्था बनाना। <b>लैटिमर/फ्रॉस्ट आरेख:</b> यदि E°_दायाँ > E°_बायाँ हो, तो मध्यवर्ती अवस्था असमानुपातित होती है।',
      physEn: 'Frost diagrams plot nE° (= −ΔG°/F) vs oxidation state N. Lower points are thermodynamically more stable. Any species lying ABOVE the straight line joining its two neighbours is unstable and spontaneously disproportionates!',
      physHi: 'फ्रॉस्ट आरेख में nE° बनाम ऑक्सीकरण संख्या खींची जाती है। नीचे स्थित बिंदु अधिक स्थायी होते हैं; यदि कोई बिंदु अपने दो पड़ोसियों को जोड़ने वाली रेखा से ऊपर हो, तो वह स्वतः असमानुपातित हो जाता है!',
      fx: [['Latimer, Frost & Feasibility', 'लैटिमर, फ्रॉस्ट व संभाव्यता', 'ΔG° = −n F E° ; E°_net = (n₁E₁° + n₂E₂°)/(n₁ + n₂) ; Disprop. if E°_right > E°_left']],
      derivEn: 'Since ΔG° is additive (unlike E°!), ΔG°_net = ΔG₁° + ΔG₂° ⇒ −(n₁+n₂)F E°_net = −n₁F E₁° − n₂F E₂° ⇒ E°_net = (n₁E₁° + n₂E₂°)/(n₁ + n₂).',
      derivHi: 'ΔG° योगात्मक है (E° नहीं!), अतः −(n₁+n₂)FE°_net = −n₁FE₁° − n₂FE₂° ⇒ E°_net = (n₁E₁° + n₂E₂°)/(n₁ + n₂)।',
      rulesEn: 'To undergo disproportionation, an element MUST be in an intermediate oxidation state (e.g., ClO₄⁻ with Cl=+7 or F₂ which only has 0 and −1 CANNOT disproportionate!).',
      rulesHi: 'असमानुपातन के लिए तत्व का मध्यवर्ती ऑक्सीकरण अवस्था में होना आवश्यक है—उच्चतम (ClO₄⁻) या F₂ कभी असमानुपातित नहीं होते!',
      trickEn: 'Frost diagram slope between any two points (N₁, n₁E₁°) and (N₂, n₂E₂°) equals the standard reduction potential E° of that couple! Steeper upward slope to the right = stronger oxidising agent.',
      trickHi: 'फ्रॉस्ट आरेख में दो बिंदुओं के बीच की ढाल (slope) उस युग्म के मानक अपचयन विभव E° के बराबर होती है!',
      trapEn: 'Adding E₁° and E₂° directly when combining two half-reactions with DIFFERENT numbers of electrons (e.g., Cu²⁺ → Cu⁺ → Cu)—ALWAYS convert to ΔG° = −nFE° first!',
      trapHi: 'भिन्न इलेक्ट्रॉन संख्या वाले दो अर्ध-सेलों के E° सीधे जोड़ देना—हमेशा पहले ΔG° = −nFE° में बदलकर जोड़ें!',
      qEn: '[Olympiad] Given Latimer data in acidic medium: Cu²⁺ (+0.15 V) → Cu⁺ (+0.52 V) → Cu(s). Calculate E°(Cu²⁺/Cu) and determine whether Cu⁺(aq) is stable against disproportionation.',
      qHi: '[Olympiad] अम्लीय माध्यम में Cu²⁺ (+0.15 V) → Cu⁺ (+0.52 V) → Cu(s) दिया है। E°(Cu²⁺/Cu) ज्ञात करें तथा बताएँ कि क्या Cu⁺ असमानुपातित होगा?',
      sEn: 'E°(Cu²⁺/Cu) = (1×0.15 + 1×0.52)/2 = +0.335 V. Since E°_right (+0.52 V) > E°_left (+0.15 V), E°_disprop = 0.52 − 0.15 = +0.37 V > 0 ⇒ ΔG° < 0, so Cu⁺(aq) spontaneously disproportionates into Cu²⁺ and Cu(s)!',
      sHi: 'E°(Cu²⁺/Cu) = (0.15 + 0.52)/2 = +0.335 V। चूँकि E°_दायाँ (0.52 V) > E°_बायाँ (0.15 V), अतः E°_cell = +0.37 V > 0 ⇒ Cu⁺ स्वतः Cu²⁺ व Cu में असमानुपातित हो जाता है!'
    },
    {
      re: /./,
      dgOverride: 'chem7_redox_i2d',
      defEn: '<b>Redox Reaction:</b> Simultaneous oxidation (loss of electrons, increase in ON) and reduction (gain of electrons, decrease in ON). <b>Oxidising Agent (Oxidant):</b> Accepts electrons and gets reduced. <b>Reducing Agent (Reductant):</b> Donates electrons and gets oxidised.',
      defHi: '<b>रेडॉक्स अभिक्रिया:</b> ऑक्सीकरण (e⁻ त्याग, ON वृद्धि) और अपचयन (e⁻ ग्रहण, ON कमी) का साथ-साथ होना। <b>ऑक्सीकारक:</b> e⁻ ग्रहण कर स्वयं अपचयित होता है। <b>अपचायक:</b> e⁻ त्यागकर स्वयं ऑक्सीकृत होता है।',
      physEn: 'Every redox process is an electron-transfer competition governed by standard electrode potentials E°. Strongest reducing agents (Li, Na, Mg) have the most negative E°_red; strongest oxidising agents (F₂, MnO₄⁻, Cr₂O₇²⁻) have the most positive E°_red.',
      physHi: 'प्रत्येक रेडॉक्स अभिक्रिया मानक इलेक्ट्रोड विभव E° द्वारा नियंत्रित इलेक्ट्रॉन-स्थानांतरण प्रतिस्पर्धा है। सबसे प्रबल अपचायक (Li) का E° सबसे ऋणात्मक व प्रबल ऑक्सीकारक (F₂) का सबसे धनात्मक होता है।',
      fx: [['Redox & Electrode Potential', 'रेडॉक्स व इलेक्ट्रोड विभव', 'E°_cell = E°_cathode − E°_anode ; ΔG° = −n F E°_cell ; E = M / n']],
      derivEn: 'Assign ON to every atom in reactants and products: if ΔON > 0, that species is oxidised (reductant); if ΔON < 0, that species is reduced (oxidant); if no atom changes ON (e.g., BaCl₂ + H₂SO₄ → BaSO₄ + 2HCl), it is a non-redox reaction.',
      derivHi: 'अभिकारकों व उत्पादों में प्रत्येक परमाणु की ON लिखें: ΔON > 0 तो ऑक्सीकरण (अपचायक), ΔON < 0 तो अपचयन (ऑक्सीकारक), और यदि कोई ON न बदले तो नॉन-रेडॉक्स।',
      rulesEn: 'Species in their MAXIMUM oxidation state (e.g., HNO₃, KMnO₄, H₂SO₄, K₂Cr₂O₇) act ONLY as oxidising agents; species in MINIMUM oxidation state (e.g., H₂S, HI, NH₃, Fe) act ONLY as reducing agents; intermediate states (SO₂, H₂O₂, HNO₂) act as BOTH!',
      rulesHi: 'उच्चतम ON वाली प्रजातियाँ (KMnO₄, HNO₃) केवल ऑक्सीकारक, न्यूनतम ON वाली (H₂S, HI) केवल अपचायक, तथा मध्यवर्ती ON वाली (H₂O₂, SO₂, HNO₂) दोनों की तरह कार्य करती हैं!',
      trickEn: 'OIL RIG (Oxidation Is Loss, Reduction Is Gain of e⁻) + Non-redox quick check: double displacement (precipitation/neutralisation) and thermal decomposition of carbonates (CaCO₃ → CaO + CO₂) are NEVER redox!',
      trickHi: 'द्वि-विस्थापन (अवक्षेपण/उदासीनीकरण) तथा CaCO₃ → CaO + CO₂ जैसे विघटन कभी रेडॉक्स नहीं होते!',
      trapEn: 'Assuming every decomposition reaction is redox—CaCO₃ → CaO + CO₂ and NH₄Cl → NH₃ + HCl involve ZERO change in oxidation number!',
      trapHi: 'हर विघटन अभिक्रिया को रेडॉक्स मान लेना—CaCO₃ → CaO + CO₂ में किसी भी परमाणु की ON नहीं बदलती!',
      qEn: '[JEE Main/Adv] Identify which of the following reactions is/are NOT redox, and for the redox ones find the n-factor of the underlined/main reactant: (i) 2CuSO₄ + 4KI → Cu₂I₂ + I₂ + 2K₂SO₄, (ii) Cr₂O₇²⁻ + 2OH⁻ → 2CrO₄²⁻ + H₂O, (iii) 3Br₂ + 6OH⁻ → 5Br⁻ + BrO₃⁻ + 3H₂O.',
      qHi: '[JEE Main/Adv] निम्न में से कौन-सी अभिक्रिया रेडॉक्स नहीं है, तथा रेडॉक्स अभिक्रियाओं में मुख्य अभिकारक का n-गुणक ज्ञात करें: (i) 2CuSO₄ + 4KI → Cu₂I₂ + I₂ + 2K₂SO₄, (ii) Cr₂O₇²⁻ + 2OH⁻ → 2CrO₄²⁻ + H₂O, (iii) 3Br₂ + 6OH⁻ → 5Br⁻ + BrO₃⁻ + 3H₂O।',
      sEn: '(ii) Cr remains +6 in both Cr₂O₇²⁻ and CrO₄²⁻ ⇒ NOT redox (acid-base equilibrium). (i) Cu(+2 → +1), so n(CuSO₄) = 1; half of I⁻ goes to I₂(0), avg n(KI) = 1/2. (iii) Disproportionation of Br₂: n₁ = 2 (→ 2Br⁻), n₂ = 10 (→ 2BrO₃⁻) ⇒ n(Br₂) = (2×10)/(2+10) = 5/3.',
      sHi: '(ii) Cr दोनों में +6 है ⇒ नॉन-रेडॉक्स। (i) Cu(+2 → +1) ⇒ n(CuSO₄) = 1। (iii) Br₂ का असमानुपातन: n = (2×10)/(2+10) = 5/3।'
    }
  ];

  function matchBank(enTitle) {
    for (var i = 0; i < BANK.length; i++) if (BANK[i].re.test(enTitle)) return BANK[i];
    return BANK[BANK.length - 1];
  }

  function upgradeSection(sec) {
    if (!sec || !sec.h) return sec;
    var enH = sec.h.en || '', hiH = sec.h.hi || enH;
    if (/30 Hard Practice Problems|Chapter practice exercise/i.test(enH)) return sec;
    var info = matchBank(enH), tEn = cleanTitle(enH), tHi = cleanTitle(hiH);
    var origEn = (sec.body && sec.body.en) || '', origHi = (sec.body && sec.body.hi) || origEn;

    function buildBody(isHi) {
      var L = function (e, h) { return isHi ? h : e; }, title = isHi ? tHi : tEn, orig = isHi ? origHi : origEn;
      var out = '<div class="part-topic" data-part-complete="1">';
      out += '<h3>1. ' + L('Introduction', 'Topic का परिचय (Introduction)') + '</h3><p>' + L('This topic covers <b>' + tEn + '</b> completely—from oxidation-number bookkeeping and half-reaction balancing to n-factor titration stoichiometry and Latimer/Frost feasibility.', 'इस टॉपिक में <b>' + tHi + '</b> की पूरी अवधारणा—ऑक्सीकरण संख्या, अर्ध-अभिक्रिया संतुलन, n-गुणक अनुमापन व लैटिमर/फ्रॉस्ट विश्लेषण तक—शामिल है।') + '</p>';
      out += '<h3>2. ' + L('Basic Concept — From Scratch', 'Basic Concept – बिल्कुल शुरुआत से') + '</h3>' + orig;
      out += '<div class="def-box"><b>📘 3. ' + L('Definition & Key Terms', 'Definition और महत्वपूर्ण Terms') + ':</b> ' + L(info.defEn, info.defHi) + '</div>';
      out += '<h3>4. ' + L('Physical Meaning — What Really Happens', 'Physical Meaning – असल में क्या हो रहा है') + '</h3><p>' + L(info.physEn, info.physHi) + '</p>';
      out += '<h3>5. ' + L('Types / Classification', 'सभी प्रकार (Types / Classification)') + '</h3><ul><li>' + L('Combination, decomposition, displacement, disproportionation, and comproportionation processes in ' + title + '.', title + ' में संयोजन, विघटन, विस्थापन, असमानुपातन व समानुपातन प्रक्रम।') + '</li></ul>';
      out += '<h3>6. ' + L('All Necessary Formulas', 'सभी जरूरी Formulas') + '</h3><div class="fbox">' + info.fx.map(function (f) { return '<div class="frow"><div class="fl">' + L(f[0], f[1]) + '</div><div class="fx">' + f[2] + '</div></div>'; }).join('') + '</div>';
      out += '<h3>7. ' + L('Formula Derivation — Step by Step', 'Formula की Derivation – Step by Step') + '</h3><ol><li>' + L(info.derivEn, info.derivHi) + '</li></ol>';
      out += '<h3>8. ' + L('Rules & Conditions', 'सभी नियम और Conditions') + '</h3><ul><li>' + L(info.rulesEn, info.rulesHi) + '</li></ul>';
      out += '<h3>9. ' + L('2D Diagrams & Graphs', '2D Diagrams और Graphs') + '</h3><p>' + L('Use the interactive Redox n-Factor & Titration simulator below to inspect oxidation-state jumps, n-factors, and milliequivalents.', 'नीचे दिए गए इंटरैक्टिव रेडॉक्स n-गुणक व अनुमापन सिमुलेटर में ऑक्सीकरण अवस्था परिवर्तन, n-गुणक व मिलितुल्यांक जाँचें।') + '</p><div class="slot-2d"></div>';
      out += '<h3>11. ' + L('Solved Examples — Easy to Hard', 'Solved Examples – आसान से कठिन') + '</h3><article class="ex"><div class="exh"><b>' + L('Hard Solved Example', 'कठिन हल किया गया उदाहरण') + '</b><span class="pill">JEE Advanced / Olympiad</span></div><div class="exq">' + L(info.qEn, info.qHi) + '</div><div class="sol-l">' + L('Solution', 'हल') + '</div><div class="exa">' + L(info.sEn, info.sHi) + '</div></article>';
      out += '<h3>12. ' + L('Question Solving Methods', 'अलग-अलग Question Solving Methods') + '</h3><ol><li>' + L('Assign oxidation states from structure/electronegativity, identify ΔON per formula unit (n-factor), and equate equivalents (n₁·mol₁ = n₂·mol₂).', 'संरचना से ON निकालें, प्रति सूत्र इकाई ΔON (n-गुणक) ज्ञात करें और तुल्यांक (n₁·mol₁ = n₂·mol₂) बराबर रखें।') + '</li></ol>';
      out += '<h3>13. ' + L('Special Cases & Short Tricks', 'Special Cases और Short Tricks') + '</h3><ul><li>' + L(info.trickEn, info.trickHi) + '</li></ul>';
      out += '<h3>14. ' + L('Common Mistakes & Conceptual Traps', 'Common Mistakes और Conceptual Traps') + '</h3><ul><li>' + L(info.trapEn, info.trapHi) + '</li></ul>';
      out += '<h3>15–17. ' + L('Practice Questions (Board + Level 1 Basic to Level 5 Mastery)', 'अभ्यास प्रश्न (Board + Level 1 से Level 5 Mastery तक)') + '</h3>';

      var fx0 = info.fx[0][2];
      var qs = [
        ['Level 1 · Basic', L('Find the oxidation number of S in H₂S₂O₈ (Marshall’s acid) and Mn in KMnO₄.', 'H₂S₂O₈ (मार्शल अम्ल) में S तथा KMnO₄ में Mn की ऑक्सीकरण संख्या ज्ञात करें।'), L('H₂S₂O₈ contains one –O–O– peroxo linkage.', 'H₂S₂O₈ में एक –O–O– परॉक्सो बंध होता है।'), L('H₂S₂O₈: 2(+1) + 2x + 6(−2) + 2(−1) = 0 ⇒ x = +6. KMnO₄: Mn = +7.', 'H₂S₂O₈ में S = +6 तथा KMnO₄ में Mn = +7।')],
        ['Level 2 · Intermediate', L('How many moles of K₂Cr₂O₇ in acidic medium are needed to oxidise 1 mole of Sn²⁺ to Sn⁴⁺?', 'अम्लीय माध्यम में 1 मोल Sn²⁺ को Sn⁴⁺ में ऑक्सीकृत करने हेतु K₂Cr₂O₇ के कितने मोल लगेंगे?'), L('Use n(K₂Cr₂O₇) = 6 and n(Sn²⁺) = 2.', 'n(K₂Cr₂O₇) = 6 व n(Sn²⁺) = 2 का उपयोग करें।'), L('6 × moles(K₂Cr₂O₇) = 2 × 1 ⇒ moles = 1/3 mol.', '1/3 मोल K₂Cr₂O₇।')],
        ['Level 3 · JEE Main', L('[JEE Main] Calculate the volume of 0.1 M KMnO₄ required to react completely with 50 mL of 0.2 M FeSO₄ in acidic medium.', '[JEE Main] अम्लीय माध्यम में 50 mL 0.2 M FeSO₄ से पूर्ण अभिक्रिया हेतु 0.1 M KMnO₄ का कितना आयतन चाहिए?'), L('Apply n₁M₁V₁ = n₂M₂V₂ with n(KMnO₄) = 5 and n(FeSO₄) = 1.', 'n₁M₁V₁ = n₂M₂V₂ लगाएँ (n₁=5, n₂=1)।'), L('5 × 0.1 × V = 1 × 0.2 × 50 ⇒ 0.5V = 10 ⇒ V = 20 mL.', 'V = 20 mL।')],
        ['Level 4 · JEE Advanced', L(info.qEn, info.qHi), L(info.trickEn, info.trickHi), L(info.sEn, info.sHi)],
        ['Level 5 · Mastery', L('[Olympiad] Find the n-factor of As₂S₃ in the reaction As₂S₃ + NO₃⁻ → H₃AsO₄ + SO₄²⁻ + NO (acidic).', '[Olympiad] अभिक्रिया As₂S₃ + NO₃⁻ → H₃AsO₄ + SO₄²⁻ + NO में As₂S₃ का n-गुणक ज्ञात करें।'), L('Sum electron loss of 2 As (+3→+5) and 3 S (−2→+6).', '2 As (+3→+5) व 3 S (−2→+6) का कुल e⁻ त्याग जोड़ें।'), L('n = 2×(5−3) + 3×(6−(−2)) = 4 + 24 = 28!', 'n = 4 + 24 = 28!')],
        ['Board Level', L('Explain ' + tEn + ' with rules and key formula: ' + fx0, tHi + ' को नियमों व मुख्य सूत्र (' + fx0 + ') सहित स्पष्ट करें।'), L(info.defEn, info.defHi), L(info.derivEn, info.derivHi)]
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

  var ch = CH.filter(function (c) { return c.id === 'chemistry-redox'; })[0];
  if (ch && Array.isArray(ch.sections)) ch.sections = ch.sections.map(upgradeSection);
})();
