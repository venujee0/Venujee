// Chemistry Batch 1 Upgrade: Class 11 Chemistry — Chapter 3: Classification of Elements & Periodicity (78 sections)
(function () {
  'use strict';
  var CH = window.VENU_CHAPTERS_DATA || [];
  var DG = window.VENU_DG || {};
  DG['chem3_trends_i2d'] = '<div class="i2d" data-i2d="periodic_trends_2d"></div>';
  DG['chem3_orb_i2d'] = '<div class="i2d" data-i2d="quantum_orb_2d"></div>';

  function cleanTitle(str) {
    return String(str || '').replace(/^\d+(?:\.\d+)*\.?\s*/, '').trim();
  }

  var BANK = [
    {
      re: /Historical|Mendeleev|Modern table|Modern periodic|Period and group|s-, p-, d- and f-block|Electronic configuration and position|Ionic configuration/i,
      dgOverride: 'chem3_trends_i2d',
      defEn: '<b>Modern Periodic Law:</b> Physical and chemical properties of elements are periodic functions of their atomic numbers (Z). <b>Blocks:</b> s (last e⁻ in ns), p (np), d ((n−1)d), f ((n−2)f).',
      defHi: '<b>आधुनिक आवर्त नियम:</b> तत्वों के भौतिक एवं रासायनिक गुण उनके परमाणु क्रमांक (Z) के आवर्ती फलन होते हैं।',
      physEn: 'Periodicity arises because valence-shell electronic configurations repeat after magic numbers 2, 8, 8, 18, 18, 32, 32.',
      physHi: 'आवर्तिता का कारण संयोजकता कोश के इलेक्ट्रॉनिक विन्यास का 2, 8, 8, 18, 18, 32, 32 के अंतराल पर दोहराया जाना है।',
      fx: [['IUPAC & Block Rules', 'आवर्त व समूह निर्धारण', 'Period = max(n) ; s-block Group = ns e⁻ ; p-block Group = 12 + np e⁻ ; d-block Group = ns + (n−1)d e⁻']],
      derivEn: 'Each period begins with filling of a new principal shell ns¹ (alkali metal) and ends when np⁶ completes an octet (noble gas); total orbitals in period = 2 × (available s,p,d,f orbitals).',
      derivHi: 'प्रत्येक आवर्त ns¹ से शुरू होकर np⁶ पर समाप्त होता है; आवर्त के सभी कक्षकों में 2e⁻ भरने से आवर्त की लंबाई निर्धारित होती है।',
      rulesEn: 'All f-block elements (Lanthanoids Z=58–71, Actinoids Z=90–103) belong strictly to Group 3!',
      rulesHi: 'सभी f-ब्लॉक तत्व (लैंथेनॉइड व ऐक्टिनॉइड) समूह 3 के अंतर्गत ही आते हैं!',
      trickEn: 'IUPAC systematic names for Z > 100: 0=nil, 1=un, 2=bi, 3=tri, 4=quad, 5=pent, 6=hex, 7=sept, 8=oct, 9=enn + "-ium" (e.g., Z=119 = Ununennium, Group 1, Period 8)!',
      trickHi: 'Z > 100 के लिए IUPAC नाम: 0=nil, 1=un, 2=bi, 3=tri... + "-ium" (जैसे Z=119 = Ununennium, समूह 1, आवर्त 8)!',
      trapEn: 'Placing Helium (1s²) in s-block—by IUPAC properties & complete valence shell it is placed in Group 18 (p-block column), and Pd (4d¹⁰ 5s⁰) is still Group 10, Period 5!',
      trapHi: 'Pd (4d¹⁰5s⁰) को अंतिम इलेक्ट्रॉन देखकर गलत आवर्त/समूह में रख देना (Pd समूह 10, आवर्त 5 में है)!',
      qEn: '[JEE Adv] Predict the period, group, block, and IUPAC temporary symbol of element with Z = 117, and also identify the period and group of the element just above it in the same group.',
      qHi: '[JEE Adv] Z = 117 वाले तत्व का आवर्त, समूह, ब्लॉक व IUPAC प्रतीक बताएँ, तथा इसी समूह में इसके ठीक ऊपर वाले तत्व की स्थिति ज्ञात करें।',
      sEn: 'Next noble gas is Z = 118 (Period 7, Group 18). So Z = 117 ([Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁵) is in Period 7, Group 17 (Halogen), p-block; IUPAC name = Ununseptium (Uus). Above it: 117 − 32 = 85 (Astatine, Period 6, Group 17).',
      sHi: 'Z = 117 ([Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁵) आवर्त 7, समूह 17, p-ब्लॉक में है (Ununseptium, Uus)। ठीक ऊपर: 117 − 32 = 85 (At, आवर्त 6, समूह 17)।'
    },
    {
      re: /Orbital penetration|Slater|Shielding|Effective nuclear|Lanthanide contraction|Relativistic|Atomic, covalent|Ionic radii|isoelectronic/i,
      dgOverride: 'chem3_orb_i2d',
      defEn: '<b>Effective Nuclear Charge (Z_eff):</b> Z_eff = Z − σ (Slater shielding constant). <b>Penetration Order:</b> s > p > d > f (for same n). <b>Lanthanide Contraction:</b> Poor shielding by 4f e⁻ causes 4d and 5d series to have nearly identical radii.',
      defHi: '<b>प्रभावी नाभिकीय आवेश (Z_eff):</b> Z_eff = Z − σ। <b>प्रवेशण क्रम:</b> s > p > d > f। <b>लैंथेनाइड संकुचन:</b> 4f इलेक्ट्रॉनों के दुर्बल परिरक्षण से 4d व 5d श्रेणी की त्रिज्याएँ लगभग समान हो जाती हैं।',
      physEn: 'Because d and f electrons have diffuse lobes with zero density near the nucleus, they shield outer electrons poorly, letting Z_eff surge across d/f series.',
      physHi: 'd व f कक्षक नाभिक के पास कम घनत्व रखते हैं, अतः उनका परिरक्षण प्रभाव बहुत कम होता है और Z_eff तेजी से बढ़ता है।',
      fx: [['Slater & Radius Order', 'स्लेटर नियम व त्रिज्या', 'Z_eff = Z − σ ; r_van > r_metallic > r_covalent ; r_anion > r_atom > r_cation']],
      derivEn: 'Slater σ for ns/np valence e⁻: same (ns,np) contributes 0.35 each (0.30 for 1s), (n−1) shell contributes 0.85 each, and (n−2) or inner shells contribute 1.00 each.',
      derivHi: 'स्लेटर नियम से ns/np इलेक्ट्रॉन पर समान कोश के अन्य e⁻ का σ = 0.35, (n−1) का 0.85 तथा (n−2) व आंतरिक का 1.00 जुड़ता है।',
      rulesEn: 'Noble gases have the largest atomic radius in their period because only van der Waals radius is measured for them (not covalent radius)!',
      rulesHi: 'अपने आवर्त में अक्रिय गैसों की परमाण्विक त्रिज्या सर्वाधिक होती है क्योंकि इनकी केवल वान डर वाल्स त्रिज्या मापी जाती है!',
      trickEn: 'Due to Lanthanide Contraction: Zr ≈ Hf (160 vs 159 pm), Nb ≈ Ta, Mo ≈ W; and in Group 13, Ga (135 pm) < Al (143 pm) due to poor 3d shielding!',
      trickHi: 'लैंथेनाइड संकुचन से Zr ≈ Hf; और 3d दुर्बल परिरक्षण के कारण Ga (135 pm) < Al (143 pm) होता है!',
      trapEn: 'Ordering Ga > Al in atomic radius or forgetting that in an isoelectronic series (N³⁻ > O²⁻ > F⁻ > Na⁺ > Mg²⁺ > Al³⁺) higher nuclear charge Z shrinks radius sharply!',
      trapHi: 'Ga की त्रिज्या Al से बड़ी मान लेना—वास्तव में 3d संकुचन के कारण r(Ga) < r(Al) है!',
      qEn: '[JEE Adv] Using Slater’s rules, calculate Z_eff felt by a 3d electron vs a 4s electron in Zinc (Z = 30: 1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s²), and explain why Zn loses 4s electrons before 3d.',
      qHi: '[JEE Adv] स्लेटर नियम से Zn (Z = 30) के 3d इलेक्ट्रॉन तथा 4s इलेक्ट्रॉन द्वारा अनुभव किया गया Z_eff ज्ञात करें और बताएँ कि 4s इलेक्ट्रॉन पहले क्यों निकलते हैं।',
      sEn: 'For 4s: 1 other 4s (0.35) + 18 in n=3 (18×0.85 = 15.30) + 10 in n=1,2 (10×1.00 = 10.00) ⇒ σ = 25.65 ⇒ Z_eff(4s) = 30 − 25.65 = 4.35. For 3d: 9 other 3d (9×0.35 = 3.15) + 18 inner s,p (18×1.00 = 18.00) ⇒ σ = 21.15 ⇒ Z_eff(3d) = 8.85! Since Z_eff(4s) ≪ Z_eff(3d), 4s is much more loosely bound and ionises first.',
      sHi: '4s के लिए σ = 0.35 + 18(0.85) + 10(1.0) = 25.65 ⇒ Z_eff(4s) = 4.35। 3d के लिए σ = 9(0.35) + 18(1.0) = 21.15 ⇒ Z_eff(3d) = 8.85! अतः 4s पहले आयनित होता है।'
    },
    {
      re: /ionisation|Ionisation|Half-filled|Electron-gain|electron affinity|Chlorine-fluorine|Electronegativity|Hybridisation effect/i,
      dgOverride: 'chem3_trends_i2d',
      defEn: '<b>Ionisation Enthalpy (Δ_i H):</b> Minimum energy to remove an e⁻ from an isolated gaseous atom. <b>Electron Gain Enthalpy (Δ_eg H):</b> Enthalpy change when 1 mol gaseous atoms gain an e⁻. <b>Electronegativity (χ):</b> Tendency to attract shared bonding electrons.',
      defHi: '<b>आयनीकरण एन्थैल्पी (IE):</b> विलगित गैसीय परमाणु से इलेक्ट्रॉन निकालने की न्यूनतम ऊर्जा। <b>इलेक्ट्रॉन ग्रहण एन्थैल्पी:</b> इलेक्ट्रॉन ग्रहण करने पर एन्थैल्पी परिवर्तन। <b>विद्युतऋणात्मकता:</b> सहसंयोजक बंध के इलेक्ट्रॉनों को खींचने की प्रवृत्ति।',
      physEn: 'Second electron gain enthalpy (e.g., O⁻ + e⁻ → O²⁻) is ALWAYS endothermic (Δ_eg H₂ > 0) because adding an e⁻ to a negative ion faces strong electrostatic repulsion.',
      physHi: 'द्वितीय इलेक्ट्रॉन ग्रहण एन्थैल्पी (जैसे O⁻ → O²⁻) हमेशा ऊष्माशोषी (+ve) होती है क्योंकि ऋणायन में इलेक्ट्रॉन जोड़ने पर प्रतिकर्षण होता है।',
      fx: [['IE, EGE & EN Scales', 'IE, EGE व EN सूत्र', 'χ_Mulliken = (IE + EA)/2 ; χ_Pauling = χ_Mulliken(eV) / 2.8 ; %Ionic = 16|Δχ| + 3.5(Δχ)²']],
      derivEn: 'In Pauling’s scale, bond dissociation energy excess Δ = E_AB − √(E_AA · E_BB) defines |χ_A − χ_B| = 0.208 √Δ (kcal/mol); Mulliken averages IE and EA (eV) divided by 5.6.',
      derivHi: 'पॉलिंग मापक्रम में |χ_A − χ_B| = 0.208 √Δ तथा मुलिकन मापक्रम में χ_M = (IE + EA)/2 होता है (χ_P ≈ χ_M / 2.8)।',
      rulesEn: 'Period 2 IE₁ order: Li < B < Be < C < O < N < F < Ne! (Be > B due to 2s penetration; N > O due to 2p³ half-filled stability). For IE₂: O⁺ (2p³) > N⁺ (2p²) and B⁺ (2s²) > Be⁺ (2s¹)!',
      rulesHi: 'आवर्त 2 का IE₁ क्रम: Li < B < Be < C < O < N < F < Ne! लेकिन IE₂ में O⁺ > N⁺ होता है (O⁺ का 2p³ विन्यास अर्धपूर्ण है)!',
      trickEn: 'Cl has MORE negative Δ_eg H (−349 kJ/mol) than F (−328 kJ/mol), and S > O, P > N, Si > C (3p subshell has less e⁻–e⁻ repulsion than compact 2p)! Also sp > sp² > sp³ in EN!',
      trickHi: 'इलेक्ट्रॉन बंधुता: Cl > F, S > O, P > N (3p में प्रतिकर्षण कम)। संकरण विद्युतऋणात्मकता: sp (3.25) > sp² (2.75) > sp³ (2.5)!',
      trapEn: 'Assuming N > O holds for IE₂ too—in IE₂, O⁺ is 2p³ so IE₂(O) > IE₂(N)! Also assuming Δ_eg H of Be, Mg, N, and noble gases is negative (it is POSITIVE)!',
      trapHi: 'IE₂ में भी N > O मान लेना—वास्तव में IE₂ में O⁺ (2p³) > N⁺ (2p²) होता है!',
      qEn: '[JEE Adv] Arrange the following in decreasing order of: (a) First Ionisation Enthalpy: B, C, N, O; (b) Second Ionisation Enthalpy: B, C, N, O; (c) Magnitude of Electron Gain Enthalpy: F, Cl, Br, O, S.',
      qHi: '[JEE Adv] घटते क्रम में व्यवस्थित करें: (a) प्रथम IE: B, C, N, O; (b) द्वितीय IE: B, C, N, O; (c) इलेक्ट्रॉन बंधुता का परिमाण: F, Cl, Br, O, S।',
      sEn: '(a) IE₁: N (2p³) > O > C > B. (b) IE₂ removes e⁻ from M⁺: O⁺ (2p³) > N⁺ (2p²) > C⁺ (2p¹) > B⁺ (2s² full subshell) > C⁺ (2p¹), so IE₂ order is O > N > B > C. (c) |Δ_eg H|: Cl (349) > F (328) > Br (325) > S (200) > O (141 kJ/mol).',
      sHi: '(a) IE₁: N > O > C > B। (b) IE₂: O⁺(2p³) > N⁺(2p²) > B⁺(2s²) > C⁺(2p¹) ⇒ O > N > B > C। (c) |Δ_eg H|: Cl > F > Br > S > O।'
    },
    {
      re: /Inert-pair|Acidic and basic|oxides|Diagonal|Valence, oxidation|anomalous|Metallic, non-metallic|reactivity trends/i,
      dgOverride: 'chem3_trends_i2d',
      defEn: '<b>Inert-Pair Effect:</b> Reluctance of outermost ns² electrons to participate in bonding in heavier p-block elements (Tl⁺ > Tl³⁺, Pb²⁺ > Pb⁴⁺, Bi³⁺ > Bi⁵⁺). <b>Diagonal Relationship:</b> Similar charge/radius (polarising power) between Li–Mg, Be–Al, B–Si.',
      defHi: '<b>निष्क्रिय युग्म प्रभाव:</b> भारी p-ब्लॉक तत्वों (Tl, Pb, Bi) में बाहरी ns² इलेक्ट्रॉनों का बंध बनाने में भाग न लेना। <b>विकर्ण संबंध:</b> समान आवेश/त्रिज्या अनुपात के कारण Li–Mg, Be–Al, B–Si में गुणों की समानता।',
      physEn: 'Due to poor shielding by intervening d and f electrons, Z_eff pulls the ns² pair tightly into the core in Period 6 (Tl, Pb, Bi), stabilizing the (Group − 2) oxidation state.',
      physHi: 'd और f कक्षकों के दुर्बल परिरक्षण के कारण Period 6 में ns² युग्म नाभिक से कसकर बँध जाता है, जिससे निम्न ऑक्सीकरण अवस्था (+1, +2, +3) अधिक स्थायी होती है।',
      fx: [['Oxide Nature & Stability', 'ऑक्साइड व स्थायित्व', 'Basic (Na₂O, CaO) ; Amphoteric (Al₂O₃, ZnO, BeO, SnO, PbO) ; Neutral (CO, NO, N₂O) ; Acidic (CO₂, SO₃, Cl₂O₇)']],
      derivEn: 'Across a period, electronegativity increases so M–O bond becomes covalent and O–H bond weakens in H₂O reaction, shifting oxides from Basic → Amphoteric → Acidic; higher oxidation state of same metal increases acidity (MnO basic < MnO₂ amphoteric < Mn₂O₇ strongly acidic).',
      derivHi: 'आवर्त में बाएँ से दाएँ विद्युतऋणात्मकता बढ़ने से ऑक्साइड क्षारीय → उभयधर्मी → अम्लीय होते हैं; तथा एक ही धातु की उच्च ऑक्सीकरण अवस्था अधिक अम्लीय होती है (CrO क्षारीय < Cr₂O₃ उभयधर्मी < CrO₃ अम्लीय)।',
      rulesEn: 'Remember the 3 classic Neutral oxides: CO, NO, N₂O; and key Amphoteric oxides: BeO, Al₂O₃, Ga₂O₃, ZnO, SnO/SnO₂, PbO/PbO₂, Cr₂O₃, As₂O₃, Sb₂O₃.',
      rulesHi: '3 प्रमुख उदासीन ऑक्साइड: CO, NO, N₂O; प्रमुख उभयधर्मी ऑक्साइड: BeO, Al₂O₃, ZnO, SnO, PbO, Cr₂O₃।',
      trickEn: 'Oxidising power in Period 6: PbO₂ and Bi(V) compounds (e.g., NaBiO₃) are very strong oxidising agents because Pb⁴⁺ → Pb²⁺ and Bi⁵⁺ → Bi³⁺ are strongly favoured by inert-pair effect!',
      trickHi: 'निष्क्रिय युग्म प्रभाव के कारण Pb⁴⁺ और Bi⁵⁺ अत्यंत प्रबल ऑक्सीकारक हैं (वे तुरंत Pb²⁺ व Bi³⁺ में अपचयित होना चाहते हैं)!',
      trapEn: 'Calling CO₂ or N₂O₅ neutral, or forgetting that BeO and Al₂O₃ dissolve in BOTH HCl and NaOH (amphoteric)!',
      trapHi: 'BeO या Al₂O₃ को केवल क्षारीय मान लेना—ये दोनों अम्ल व क्षार दोनों में घुलकर उभयधर्मी गुण दिखाते हैं!',
      qEn: '[JEE Adv] Identify the amphoteric oxides among: Na₂O, BeO, Al₂O₃, CO, N₂O, Cl₂O₇, ZnO, PbO₂, Mn₂O₇ — and explain why TlCl₃ decomposes on heating while PbCl₂ is more stable than PbCl₄.',
      qHi: '[JEE Adv] निम्न में उभयधर्मी ऑक्साइड पहचानें: Na₂O, BeO, Al₂O₃, CO, N₂O, Cl₂O₇, ZnO, PbO₂, Mn₂O₇ — और कारण बताएँ कि PbCl₂, PbCl₄ से अधिक स्थायी क्यों है।',
      sEn: 'Amphoteric oxides: BeO, Al₂O₃, ZnO, PbO₂ (4 total). Neutral: CO, N₂O. Basic: Na₂O. Acidic: Cl₂O₇, Mn₂O₇. Due to inert-pair effect, 6s² remains un-ionised in Tl⁺ and Pb²⁺, so Tl⁺ > Tl³⁺ and Pb²⁺ > Pb⁴⁺ in stability.',
      sHi: 'उभयधर्मी: BeO, Al₂O₃, ZnO, PbO₂ (कुल 4)। निष्क्रिय युग्म प्रभाव से 6s² अक्रिय रहने के कारण Pb²⁺ (+2) अवस्था Pb⁴⁺ (+4) से अधिक स्थायी है।'
    }
  ];

  function matchBank(enTitle) {
    for (var i = 0; i < BANK.length; i++) if (BANK[i].re.test(enTitle)) return BANK[i];
    return BANK[1];
  }

  function upgradeSection(sec) {
    if (!sec || !sec.h) return sec;
    var enH = sec.h.en || '', hiH = sec.h.hi || enH;
    var info = matchBank(enH), tEn = cleanTitle(enH), tHi = cleanTitle(hiH);
    var origEn = (sec.body && sec.body.en) || '', origHi = (sec.body && sec.body.hi) || origEn;
    var use3D = Boolean(sec.d3);

    function buildBody(isHi) {
      var L = function (e, h) { return isHi ? h : e; }, title = isHi ? tHi : tEn, orig = isHi ? origHi : origEn;
      var out = '<div class="part-topic" data-part-complete="1">';
      out += '<h3>1. ' + L('Introduction', 'Topic का परिचय (Introduction)') + '</h3><p>' + L('This topic covers <b>' + tEn + '</b> completely—from periodic classification and Slater shielding to JEE Advanced trend exceptions.', 'इस टॉपिक में <b>' + tHi + '</b> की पूरी अवधारणा—आवर्त वर्गीकरण व स्लेटर परिरक्षण से लेकर JEE Advanced अपवादों तक—शामिल है।') + '</p>';
      out += '<h3>2. ' + L('Basic Concept — From Scratch', 'Basic Concept – बिल्कुल शुरुआत से') + '</h3>' + orig;
      out += '<div class="def-box"><b>📘 3. ' + L('Definition & Key Terms', 'Definition और महत्वपूर्ण Terms') + ':</b> ' + L(info.defEn, info.defHi) + '</div>';
      out += '<h3>4. ' + L('Physical Meaning — What Really Happens', 'Physical Meaning – असल में क्या हो रहा है') + '</h3><p>' + L(info.physEn, info.physHi) + '</p>';
      out += '<h3>5. ' + L('Types / Classification', 'सभी प्रकार (Types / Classification)') + '</h3><ul><li>' + L('Periodic trends, block-wise behaviour, and anomalous 2nd-period / heavy-element effects in ' + title + '.', title + ' में आवर्त प्रवृत्तियाँ, ब्लॉक-वार व्यवहार तथा अपवादात्मक प्रभाव।') + '</li></ul>';
      out += '<h3>6. ' + L('All Necessary Formulas', 'सभी जरूरी Formulas') + '</h3><div class="fbox">' + info.fx.map(function (f) { return '<div class="frow"><div class="fl">' + L(f[0], f[1]) + '</div><div class="fx">' + f[2] + '</div></div>'; }).join('') + '</div>';
      out += '<h3>7. ' + L('Formula Derivation — Step by Step', 'Formula की Derivation – Step by Step') + '</h3><ol><li>' + L(info.derivEn, info.derivHi) + '</li></ol>';
      out += '<h3>8. ' + L('Rules & Conditions', 'सभी नियम और Conditions') + '</h3><ul><li>' + L(info.rulesEn, info.rulesHi) + '</li></ul>';
      out += '<h3>9. ' + L('2D Diagrams & Graphs', '2D Diagrams और Graphs') + '</h3><p>' + L('Use the interactive Periodic Trends & Radial Nodes explorer below to inspect exceptions.', 'नीचे दिए गए आवर्त प्रवृत्ति व त्रिज्यीय नोड सिमुलेटर में अपवादों को ग्राफ पर देखें।') + '</p><div class="slot-2d"></div>';
      if (use3D) {
        out += '<h3>10. ' + L('3D Model / Animation', '3D Model / Animation') + '</h3><p>' + L('Explore the 3D orbital penetration / hybridisation geometry below.', 'नीचे दिए गए 3D कक्षक प्रवेशण / संकरण मॉडल को घुमाकर देखें।') + '</p><div class="slot-3d"></div>';
      }
      out += '<h3>11. ' + L('Solved Examples — Easy to Hard', 'Solved Examples – आसान से कठिन') + '</h3><article class="ex"><div class="exh"><b>' + L('Hard Solved Example', 'कठिन हल किया गया उदाहरण') + '</b><span class="pill">JEE Advanced / Olympiad</span></div><div class="exq">' + L(info.qEn, info.qHi) + '</div><div class="sol-l">' + L('Solution', 'हल') + '</div><div class="exa">' + L(info.sEn, info.sHi) + '</div></article>';
      out += '<h3>12. ' + L('Question Solving Methods', 'अलग-अलग Question Solving Methods') + '</h3><ol><li>' + L('Always write the exact valence electronic configuration first, then check subshell stability (ns², np³, d⁵) and shielding.', 'पहले सही संयोजकता इलेक्ट्रॉनिक विन्यास लिखें, फिर उपकोश स्थिरता (ns², np³, d⁵) व परिरक्षण की जाँच करें।') + '</li></ol>';
      out += '<h3>13. ' + L('Special Cases & Short Tricks', 'Special Cases और Short Tricks') + '</h3><ul><li>' + L(info.trickEn, info.trickHi) + '</li></ul>';
      out += '<h3>14. ' + L('Common Mistakes & Conceptual Traps', 'Common Mistakes और Conceptual Traps') + '</h3><ul><li>' + L(info.trapEn, info.trapHi) + '</li></ul>';
      out += '<h3>15–17. ' + L('Practice Questions (Board + Level 1 Basic to Level 5 Mastery)', 'अभ्यास प्रश्न (Board + Level 1 से Level 5 Mastery तक)') + '</h3>';

      var fx0 = info.fx[0][2];
      var qs = [
        ['Level 1 · Basic', L('Arrange N³⁻, O²⁻, F⁻, Na⁺, Mg²⁺ in increasing order of ionic radius.', 'N³⁻, O²⁻, F⁻, Na⁺, Mg²⁺ को आयनिक त्रिज्या के बढ़ते क्रम में व्यवस्थित करें।'), L('All 5 are 10-electron isoelectronic species; larger Z pulls shells closer.', 'सभी 10-इलेक्ट्रॉन समइलेक्ट्रॉनी हैं; अधिक Z होने पर त्रिज्या छोटी होती है।'), L('Mg²⁺ < Na⁺ < F⁻ < O²⁻ < N³⁻.', 'Mg²⁺ < Na⁺ < F⁻ < O²⁻ < N³⁻।')],
        ['Level 2 · Intermediate', L('Why does Boron (Z=5) have lower first ionisation enthalpy than Beryllium (Z=4)?', 'बोरॉन (Z=5) की प्रथम आयनीकरण एन्थैल्पी बेरिलियम (Z=4) से कम क्यों होती है?'), L('Compare 2s² (Be) vs 2s²2p¹ (B) penetration.', '2s² बनाम 2s²2p¹ कक्षकों का प्रवेशण तुलना करें।'), L('2p electron in B is better shielded by 2s² and has lower penetration than 2s electron in Be.', 'B का 2p इलेक्ट्रॉन 2s² द्वारा परिरक्षित होता है और 2s से कम प्रवेशित है।')],
        ['Level 3 · JEE Main', L('[JEE Main] Which of the following has the most negative electron gain enthalpy: F, Cl, O, S?', '[JEE Main] निम्न में से किसकी इलेक्ट्रॉन ग्रहण एन्थैल्पी सर्वाधिक ऋणात्मक है: F, Cl, O, S?'), L('Compare Period 2 (F, O) vs Period 3 (Cl, S) electron-electron repulsion.', 'आवर्त 2 बनाम आवर्त 3 के 2p/3p प्रतिकर्षण की तुलना करें।'), L('Cl (−349 kJ/mol) > F (−328 kJ/mol) > S > O.', 'Cl (−349 kJ/mol) सर्वाधिक ऋणात्मक है।')],
        ['Level 4 · JEE Advanced', L(info.qEn, info.qHi), L(info.trickEn, info.trickHi), L(info.sEn, info.sHi)],
        ['Level 5 · Mastery', L('[Olympiad] Successive ionisation enthalpies (in kJ/mol) of element X are: IE₁ = 577, IE₂ = 1817, IE₃ = 2745, IE₄ = 11578, IE₅ = 14842. Identify X’s group, valence, and oxide formula.', '[Olympiad] तत्व X की क्रमिक IE (kJ/mol) हैं: 577, 1817, 2745, 11578, 14842। X का समूह, संयोजकता व ऑक्साइड सूत्र बताएँ।'), L('Look for the massive jump between IE₃ and IE₄.', 'IE₃ और IE₄ के बीच अचानक भारी उछाल देखें।'), L('Huge jump after IE₃ means 3 valence electrons (Group 13, e.g., Al). Valence = 3, oxide = X₂O₃ (amphoteric).', 'IE₃ के बाद भारी उछाल ⇒ 3 संयोजकता इलेक्ट्रॉन (समूह 13, जैसे Al), ऑक्साइड X₂O₃।')],
        ['Board Level', L('Explain ' + tEn + ' with periodic trends and key exceptions: ' + fx0, tHi + ' को आवर्ती प्रवृत्तियों, प्रमुख अपवादों व सूत्र (' + fx0 + ') सहित लिखें।'), L(info.defEn, info.defHi), L(info.derivEn, info.derivHi)]
      ];
      qs.forEach(function (lv, qi) {
        out += '<article class="practice-question" data-level="' + lv[0] + '"><h4>' + L('Question ', 'प्रश्न ') + (qi + 1) + ' · ' + lv[0] + '</h4><p>' + lv[1] + '</p>' +
          '<details><summary>' + L('Reveal hint', 'संकेत देखें') + '</summary><p>' + lv[2] + '</p></details>' +
          '<details><summary>' + L('Reveal step-by-step solution', 'उत्तर व विधि देखें') + '</summary><p>' + lv[3] + '</p></details></article>';
      });
      out += '<h3>18. ' + L('Topic Summary & Revision Notes', 'Topic का Summary और Revision Notes') + '</h3><div class="good notes-only"><ul><li>' + L(info.defEn, info.defHi) + '</li><li><b>' + L('Key Formula:', 'मुख्य सूत्र:') + '</b> ' + fx0 + '</li></ul></div></div>';
      return out;
    }

    return { h: sec.h, dg: info.dgOverride || sec.dg || null, d3: use3D ? sec.d3 : null, cap: sec.cap || { en: tEn, hi: tHi }, cap3: use3D ? (sec.cap3 || { en: tEn + ' (3D)', hi: tHi + ' (3D)' }) : null, body: { en: buildBody(false), hi: buildBody(true) } };
  }

  var ch = CH.filter(function (c) { return c.id === 'chemistry-periodicity'; })[0];
  if (ch && Array.isArray(ch.sections)) ch.sections = ch.sections.map(upgradeSection);
})();
