// Chemistry Batch 3 Upgrade: Class 11 Chemistry — Chapter 8: Organic Chemistry (GOC & Techniques) (121 concept sections + Hard Problems preserved)
(function () {
  'use strict';
  var CH = window.VENU_CHAPTERS_DATA || [];
  var DG = window.VENU_DG || {};
  DG['chem8_goc_i2d'] = '<div class="i2d" data-i2d="goc_carbocation_2d"></div>';

  function cleanTitle(str) {
    return String(str || '').replace(/^\d+(?:\.\d+)*\.?\s*/, '').trim();
  }

  var BANK = [
    {
      re: /IUPAC|functional group|homologous|parent selection|substituents|classification|Tetravalency|hybridisation|Structural formulae/i,
      dgOverride: 'chem8_goc_i2d',
      defEn: '<b>IUPAC Nomenclature & Hybridisation:</b> Priority order: –COOH > –SO₃H > –COOR > –COCl > –CONH₂ > –CN > –CHO > >C=O > –OH > –NH₂ > C=C > C≡C. <b>Carbon Hybridisation:</b> 4σ = sp³ (109.5°, tetrahedral), 3σ+1π = sp² (120°, trigonal planar), 2σ+2π = sp (180°, linear).',
      defHi: '<b>IUPAC नामकरण व संकरण:</b> मुख्य वरीयता क्रम: –COOH > –SO₃H > –COOR > –COCl > –CONH₂ > –CN > –CHO > >C=O > –OH > –NH₂ > C=C > C≡C। <b>कार्बन संकरण:</b> 4σ = sp³ (109.5°), 3σ+1π = sp² (120°), 2σ+2π = sp (180°)।',
      physEn: 'Higher s-character (sp 50% > sp² 33.3% > sp³ 25%) pulls bonding electrons closer to the nucleus, making sp carbons MORE electronegative (3.25 vs sp³ 2.48), bonds SHORTER, and terminal alkynes acidic!',
      physHi: 'अधिक s-लक्षण (sp 50% > sp² 33.3% > sp³ 25%) होने से नाभिक इलेक्ट्रॉनों को अधिक मजबूती से खींचता है—अतः sp कार्बन अधिक विद्युत-ऋणात्मक व बंध छोटा होता है!',
      fx: [['IUPAC & Degree of Unsaturation', 'IUPAC व असंतृप्ति कोटि (DBE)', 'DBE = (C + 1) − (H + X − N)/2 ; Priority: Acid > Ester > Halide > Amide > Nitrile > Aldehyde > Ketone']],
      derivEn: 'Each ring or π-bond removes 2 H atoms from the saturated C_n H_(2n+2) formula. Nitrogen adds 1 valence bond (+N/2 in H-equivalent), halogens count as H (+X/2), and divalent O/S do not change H count.',
      derivHi: 'प्रत्येक वलय या π-बंध 2 H परमाणु कम करता है; N एक अतिरिक्त बंध बनाता है अतः DBE = (C + 1) − (H + X − N)/2 प्राप्त होता है।',
      rulesEn: 'Lowest locant rule: Choose the longest chain containing the PRINCIPAL functional group (then max multiple bonds, then max substituents), and number so the principal group gets the lowest number—NOT alphabetical!',
      rulesHi: 'न्यूनतम स्थानीय अंक नियम: मुख्य क्रियात्मक समूह को न्यूनतम अंक दें, फिर द्वि/त्रि-बंध को; बराबर होने पर ही वर्णमाला क्रम देखें!',
      trickEn: 'When a principal group carbon (e.g., –CHO, –COOH, –CN) is directly attached to a ring, use the special suffix (-carbaldehyde, -carboxylic acid, -carbonitrile) instead of counting it inside the ring!',
      trickHi: 'यदि –CHO, –COOH या –CN सीधे वलय से जुड़ा हो, तो -carbaldehyde / -carboxylic acid / -carbonitrile प्रत्यय लगाते हैं!',
      trapEn: 'Giving C=C lower locant than C≡C when they are NOT at symmetrical positions! At unequal positions, follow lowest-locant rule first (e.g., HC≡C–CH₂–CH=CH₂ is pent-1-en-4-yne ONLY because locants {1,4} tie, so "ene" wins alphabetically; in CH₃–C≡C–CH=CH₂, locants are 1-en-3-yne; in CH₃–CH=CH–C≡CH, it is pent-3-en-1-yne because {1,3} < {2,4}!).',
      trapHi: 'असममित स्थिति में भी हमेशा C=C को 1 दे देना—यदि द्वि-बंध व त्रि-बंध को अलग-अलग अंक मिलें, तो न्यूनतम अंक समूह (lowest locant set) पहले देखा जाता है!',
      qEn: '[JEE Adv] Find the IUPAC name and Degree of Unsaturation (DBE) of: (a) 2-formyl-4-oxocyclohexanecarboxylic acid, and (b) cubane (C₈H₈).',
      qHi: '[JEE Adv] (a) 2-formyl-4-oxocyclohexanecarboxylic acid तथा (b) क्यूबेन (C₈H₈) की असंतृप्ति कोटि (DBE) और संरचना/नामकरण नियम स्पष्ट करें।',
      sEn: '(a) Principal group is –COOH (C-1 on ring, suffix -carboxylic acid); –CHO at C-2 is prefix "formyl-" and =O at C-4 is "oxo-". Ring (1) + C=O (3) = DBE 4. (b) Cubane C₈H₈: DBE = 8 + 1 − 8/2 = 5 (6 faces minus 1 = 5 independent rings, 0 π-bonds!).',
      sHi: '(a) मुख्य समूह –COOH (C-1) होने से –CHO को formyl व =O को oxo उपसर्ग मिलता है; DBE = 4। (b) क्यूबेन C₈H₈ का DBE = 5 (5 स्वतंत्र वलय, 0 π-बंध)!'
    },
    {
      re: /Wedge-dash|Fischer|sawhorse|Newman|Geometrical|cis-trans|E-Z|Optical|chiral|Enantiomers|diastereomers|meso|isomerism|Stereoisomerism|Conformations/i,
      dgOverride: 'chem8_goc_i2d',
      defEn: '<b>Stereoisomerism:</b> Same connectivity, different 3D spatial arrangement. <b>Enantiomers:</b> Non-superimposable mirror images (equal & opposite optical rotation). <b>Diastereomers:</b> Non-mirror-image stereoisomers (different physical properties). <b>Meso:</b> Has chiral centres yet optically INACTIVE due to internal plane/centre of symmetry (POS/COS).',
      defHi: '<b>त्रिविम समावयवता:</b> समान संरचना, भिन्न 3D विन्यास। <b>प्रतिबिंब रूप (Enantiomers):</b> अध्यारोपित न होने वाले दर्पण प्रतिबिंब। <b>विवरिम समावयवी (Diastereomers):</b> जो दर्पण प्रतिबिंब न हों। <b>मीसो (Meso):</b> काइरल केंद्र होते हुए भी आंतरिक सममिति (POS/COS) के कारण ध्रुवण अघूर्णक।',
      physEn: 'Optical activity arises when a molecule lacks an improper axis of symmetry (S_n)—practically, lacking BOTH a Plane of Symmetry (σ) and a Centre of Inversion (i). A single chiral carbon is ALWAYS chiral, while 2+ chiral carbons can cancel internally (meso)!',
      physHi: 'ध्रुवण घूर्णकता के लिए अणु में सममिति तल (POS) व सममिति केंद्र (COS) दोनों का अभाव होना आवश्यक है। एक से अधिक काइरल केंद्र होने पर आंतरिक प्रतिकार से मीसो रूप बन सकता है।',
      fx: [['Stereoisomer & Optical Formulas', 'त्रिविम व ध्रुवण सूत्र', 'Max Stereoisomers = 2^n (unsymmetrical) ; Mesomeric even n: Active = 2^(n−1), Meso = 2^(n/2 − 1) ; [α] = α / (l · c)']],
      derivEn: 'In CIP (Cahn–Ingold–Prelog) R/S assignment: rank 4 groups by atomic number Z (higher Z = priority 1). With lowest-priority group (#4) on a DASH (away), 1→2→3 clockwise = R, anticlockwise = S. If #4 is on a WEDGE (or horizontal in Fischer), simply REVERSE the R/S result!',
      derivHi: 'CIP नियम से परमाणु क्रमांक Z के आधार पर 1–4 प्राथमिकता दें। फिशर प्रक्षेपण में #4 क्षैतिज रेखा पर हो तो प्राप्त R/S परिणाम को उलट दें!',
      rulesEn: 'Geometrical isomerism (E/Z) requires restricted rotation (C=C, C=N, or cycloalkane ring) AND two DIFFERENT groups on each of the two carbons (a ≠ b and c ≠ d).',
      rulesHi: 'ज्यामितीय समावयवता (E/Z) के लिए प्रतिबंधित घूर्णन (C=C या वलय) तथा दोनों कार्बनों पर दो भिन्न समूहों (a ≠ b) का होना अनिवार्य है।',
      trickEn: 'Single-interchange rule on Fischer projection: ONE swap of any two groups inverts configuration (R ↔ S); TWO swaps (even swaps) retain the exact same configuration!',
      trickHi: 'फिशर प्रक्षेपण में किसी भी दो समूहों का एक बार स्थान बदलने पर विन्यास पलटता है (R ↔ S), जबकि दो बार बदलने (सम अदला-बदली) पर वही विन्यास रहता है!',
      trapEn: 'Assuming a molecule without chiral carbons cannot be optically active! Appropriately substituted ALLENES (abC=C=Cab, perpendicular π-planes) and ortho-substituted BIPHENYLS (atropisomers) are chiral WITHOUT any chiral carbon!',
      trapHi: 'बिना काइरल कार्बन के भी अणु ध्रुवण सक्रिय हो सकते हैं—जैसे असममित ऐलीन (abC=C=Cab) व ऑर्थो-प्रतिस्थापित बाइफेनिल!',
      qEn: '[JEE Adv] Count the total number of stereoisomers of (a) CH₃–CH=CH–CH(Cl)–CH₃, (b) 2,3-dichlorobutane, and (c) 2,3,4-trichloropentane (identify meso vs active forms).',
      qHi: '[JEE Adv] निम्न के कुल त्रिविम समावयवियों की संख्या (सक्रिय व मीसो अलग) ज्ञात करें: (a) CH₃–CH=CH–CH(Cl)–CH₃, (b) 2,3-डाइक्लोरोब्यूटेन, (c) 2,3,4-ट्राइक्लोरोपेंटेन।',
      sEn: '(a) 1 double bond (cis/trans) + 1 chiral centre (R/S), unsymmetrical ⇒ 2² = 4 stereoisomers (all 4 optically active). (b) Symmetrical with n = 2: Active = 2¹ = 2 (d, l pair) + Meso = 2⁰ = 1 ⇒ Total = 3. (c) Symmetrical with odd n = 3: Total = 2^(3−1) = 4 (2 optically active enantiomers + 2 optically inactive pseudo-asymmetric meso forms!).',
      sHi: '(a) असममित, 1 C=C + 1 काइरल केंद्र ⇒ 2² = 4। (b) सममित n=2 ⇒ 2 सक्रिय + 1 मीसो = 3। (c) सममित विषम n=3 ⇒ कुल 4 (2 सक्रिय प्रतिबिंब रूप + 2 अक्रिय मीसो रूप)!'
    },
    {
      re: /Resonance|Hyperconjugation|Inductive|Acid–base|carbocation|carbanion|free radical|cleavage|Nucleophiles|electrophiles|Substitution|elimination|rearrangement/i,
      dgOverride: 'chem8_goc_i2d',
      defEn: '<b>Electronic Effects:</b> <b>Inductive (I):</b> Permanent σ-bond polarisation (decays rapidly with distance, vanishes after 3–4 bonds). <b>Resonance / Mesomeric (R/M):</b> Delocalisation of π/lone-pair electrons through conjugated p-orbitals (distance-independent). <b>Hyperconjugation:</b> σ(C–H) → vacant p/π* overlap (no-bond resonance, α-H count).',
      defHi: '<b>इलेक्ट्रॉनिक प्रभाव:</b> <b>प्रेरणिक (I):</b> σ-बंध ध्रुवण (दूरी के साथ घटता है)। <b>अनुनाद/मेसोमेरिक (R/M):</b> संयुग्मित π/एकाकी युग्म विस्थानीकरण। <b>अतिसंयुग्मन:</b> σ(C–H) व रिक्त p कक्षक का अतिव्यापन (α-H संख्या)।',
      physEn: 'Relative stabilising power order in GOC: Aromaticity > Resonance (M) > Hyperconjugation (α-H) > Inductive (I). Exception: halogens (−Cl, −Br, −I) on benzene have −I > +M (deactivating yet o/p-directing!).',
      physHi: 'स्थायित्व प्रभाव का सामान्य क्रम: एरोमैटिकता > अनुनाद (M) > अतिसंयुग्मन (α-H) > प्रेरणिक (I)। अपवाद: हैलोजेन (−Cl, −Br, −I) में −I > +M होता है।',
      fx: [['Carbocation, Radical & Acid Strength', 'कार्बधनायन, मूलक व अम्ल सामर्थ्य', 'Stability: Ar₃C⁺ > c-Pr₃C⁺ > Benzyl/Allyl > 3° > 2° > 1° > CH₃⁺ ; pK_a = −log K_a']],
      derivEn: 'Stronger acid ⇔ weaker, MORE stable conjugate base (A⁻). Factors stabilising A⁻ (higher EN, larger atomic size down a group, −I, −M, aromaticity) DECREASE pK_a and INCREASE acidity!',
      derivHi: 'प्रबल अम्ल ⇔ अधिक स्थायी संयुग्मी क्षार (A⁻)। A⁻ को स्थायी करने वाले प्रभाव (−I, −M, अधिक EN, बड़ा आकार, अनुनाद) pK_a घटाते हैं व अम्लीयता बढ़ाते हैं!',
      rulesEn: 'Bredt’s Rule: A double bond or planar carbocation CANNOT form at the bridgehead carbon of a small bicyclic ring (e.g., bicyclo[2.2.1]heptane) because orbital overlap is impossible!',
      rulesHi: 'ब्रेड्ट नियम (Bredt’s Rule): छोटे द्विचक्रीय वलय के ब्रिजहेड कार्बन पर द्वि-बंध या समतलीय कार्बधनायन नहीं बन सकता!',
      trickEn: 'Ortho-Effect: ANY ortho substituent (even electron-donating –CH₃ or –OCH₃!) makes ortho-substituted benzoic acid STRONGER than benzoic acid due to Steric Inhibition of Resonance (SIR) twisting –COOH out of the ring plane! Reverse happens in ortho-substituted anilines (weaker base)!',
      trickHi: 'ऑर्थो प्रभाव: ऑर्थो-प्रतिस्थापित बेंजोइक अम्ल (–CH₃ हो या –NO₂) हमेशा बेंजोइक अम्ल से प्रबल होता है (SIR के कारण); जबकि ऑर्थो-प्रतिस्थापित ऐनिलीन दुर्बल क्षार होता है!',
      trapEn: 'Thinking (CH₃)₃N is the strongest methylamine base in water! In AQUEOUS solution, solvation + inductive balance gives: 2° > 1° > 3° > NH₃ for methylamines ((CH₃)₂NH > CH₃NH₂ > (CH₃)₃N > NH₃), and 2° > 3° > 1° > NH₃ for ethylamines!',
      trapHi: 'जलीय विलयन में 3° ऐमीन को सबसे प्रबल क्षार मान लेना—विलायकीकरण (solvation) के कारण मेथिलऐमीन में 2° > 1° > 3° > NH₃ तथा एथिलऐमीन में 2° > 3° > 1° > NH₃ क्रम होता है!',
      qEn: '[JEE Adv] Arrange in decreasing order of: (a) Acidic strength: HCOOH, CH₃COOH, PhCOOH, o-CH₃C₆H₄COOH, p-CH₃C₆H₄COOH; (b) Carbocation stability: (c-C₃H₅)₃C⁺, Ph₃C⁺, (CH₃)₃C⁺, CH₂=CH–CH₂⁺.',
      qHi: '[JEE Adv] घटते क्रम में व्यवस्थित करें: (a) अम्लीय सामर्थ्य: HCOOH, CH₃COOH, PhCOOH, o-CH₃C₆H₄COOH, p-CH₃C₆H₄COOH; (b) कार्बधनायन स्थायित्व: (c-C₃H₅)₃C⁺, Ph₃C⁺, (CH₃)₃C⁺, CH₂=CH–CH₂⁺।',
      sEn: '(a) o-CH₃C₆H₄COOH (pK_a 3.91, ortho-effect!) > HCOOH (3.75 actually beats o-toluic! Check: HCOOH 3.75 > o-CH₃C₆H₄COOH 3.91 > PhCOOH 4.20 > p-CH₃C₆H₄COOH 4.37 > CH₃COOH 4.76). (b) (c-C₃H₅)₃C⁺ (dancing resonance!) > Ph₃C⁺ > (CH₃)₃C⁺ (9 α-H) > CH₂=CH–CH₂⁺ (simple allyl).',
      sHi: '(a) HCOOH (3.75) > o-CH₃C₆H₄COOH (3.91, ऑर्थो प्रभाव) > PhCOOH (4.20) > p-CH₃C₆H₄COOH (4.37) > CH₃COOH (4.76)। (b) (c-C₃H₅)₃C⁺ (डांसिंग अनुनाद) > Ph₃C⁺ > (CH₃)₃C⁺ > CH₂=CH–CH₂⁺।'
    },
    {
      re: /Sublimation|solvent extraction|Steam distillation|chromatography|Lassaigne|Dumas|Kjeldahl|Purification|crystallisation/i,
      dgOverride: 'chem8_goc_i2d',
      defEn: '<b>Purification & Estimation:</b> <b>Steam Distillation:</b> For steam-volatile, water-immiscible liquids (o-nitrophenol vs p-nitrophenol). <b>Lassaigne Test:</b> Na fusion converts covalent N, S, X into ionic NaCN, Na₂S, NaX. <b>Kjeldahl Method:</b> %N = (1.4 × N_acid × V_acid) / w_sample.',
      defHi: '<b>शोधन व मात्रात्मक आकलन:</b> <b>भाप आसवन:</b> जल में अमिश्रणीय वाष्पशील द्रवों (o-नाइट्रोफेनॉल बनाम p-नाइट्रोफेनॉल) के लिए। <b>लैसेग्ने परीक्षण:</b> Na संगलन से सहसंयोजक N, S, X आयनिक NaCN, Na₂S, NaX में बदलते हैं। <b>क्जेल्डाहल विधि:</b> %N = (1.4 × N × V) / w।',
      physEn: 'In steam distillation, the mixture boils when P_total = p_water + p_organic = P_atm, so the organic compound distils BELOW 100°C without decomposing. In chromatography, separation depends on differential adsorption (R_f = distance of solute / distance of solvent front).',
      physHi: 'भाप आसवन में P_जल + P_कार्बनिक = P_वायु होने से कार्बनिक यौगिक 100°C से कम ताप पर ही बिना अपघटित हुए आसुत हो जाता है। क्रोमैटोग्राफी में R_f = विलेय की दूरी / विलायक अग्र की दूरी।',
      fx: [['Quantitative Organic Analysis', 'मात्रात्मक कार्बनिक विश्लेषण', '%N(Kjeldahl) = (1.4 · N · V)/w ; %N(Dumas) = (28 · V_N2 · 100)/(22400 · w) ; %C = (12/44)(m_CO2/w)×100']],
      derivEn: 'In Kjeldahl’s method: milliequivalents of NH₃ evolved = N × V (mL). Mass of N = (N × V × 10⁻³) × 14 g. Dividing by sample mass w and multiplying by 100 gives %N = 1.4 × N × V / w.',
      derivHi: 'क्जेल्डाहल विधि में मुक्त NH₃ के मिलितुल्यांक = N × V, अतः N का द्रव्यमान = 14 × N × V × 10⁻³ g ⇒ %N = (1.4 × N × V) / w।',
      rulesEn: 'Kjeldahl’s method CANNOT be used for nitro (–NO₂), azo (–N=N–), or ring-N (pyridine, quinoline) compounds because their N does not convert quantitatively to (NH₄)₂SO₄! Use Dumas method for all N-containing organics.',
      rulesHi: 'क्जेल्डाहल विधि नाइट्रो (–NO₂), ऐज़ो (–N=N–) तथा वलय-N (पिरिडीन) यौगिकों पर लागू नहीं होती—इनके लिए ड्यूमा विधि उपयोग करें!',
      trickEn: 'In Lassaigne’s test, if BOTH N and S are present, NaCNS forms and gives a BLOOD-RED colour with FeCl₃ (NOT Prussian blue), unless excess Na is used to split NaCNS → NaCN + Na₂S!',
      trickHi: 'लैसेग्ने परीक्षण में N व S दोनों होने पर NaCNS बनता है जो FeCl₃ के साथ रक्त-लाल (blood-red) रंग देता है; अधिक Na लेने पर यह NaCN + Na₂S में टूट जाता है!',
      trapEn: 'Using Carius method or Kjeldahl for diazonium salts! Diazonium salts lose N₂ gas on heating and fail Kjeldahl—only Dumas method works universally.',
      trapHi: 'डाइऐज़ोनियम लवण पर क्जेल्डाहल विधि लगा देना—ये गर्म करने पर N₂ गैस मुक्त करते हैं, अतः केवल ड्यूमा विधि काम करती है!',
      qEn: '[JEE Main/Adv] 0.50 g of an organic compound was Kjeldahlised and the evolved NH₃ was absorbed in 50 mL of 0.5 M H₂SO₄. The residual acid required 60 mL of 0.5 M NaOH for neutralisation. Calculate %N in the compound.',
      qHi: '[JEE Main/Adv] 0.50 g कार्बनिक यौगिक के क्जेल्डाहल आकलन में मुक्त NH₃ को 50 mL 0.5 M H₂SO₄ में अवशोषित किया गया। शेष अम्ल को उदासीन करने हेतु 60 mL 0.5 M NaOH लगा। %N ज्ञात करें।',
      sEn: 'Total meq of H₂SO₄ taken = 50 × (0.5 × 2) = 50 meq. Unused meq neutralised by NaOH = 60 × 0.5 = 30 meq. Therefore meq of NH₃ = 50 − 30 = 20 meq. %N = (1.4 × 20) / 0.50 = 56%!',
      sHi: 'कुल H₂SO₄ = 50 × 1 = 50 meq; शेष अम्ल = 60 × 0.5 = 30 meq ⇒ NH₃ = 20 meq। अतः %N = (1.4 × 20) / 0.50 = 56%!'
    }
  ];

  function matchBank(enTitle) {
    for (var i = 0; i < BANK.length; i++) if (BANK[i].re.test(enTitle)) return BANK[i];
    return BANK[2];
  }

  function upgradeSection(sec) {
    if (!sec || !sec.h) return sec;
    var enH = sec.h.en || '', hiH = sec.h.hi || enH;
    if (/30 Hard Practice Problems|Chapter practice exercise/i.test(enH)) return sec;
    var info = matchBank(enH), tEn = cleanTitle(enH), tHi = cleanTitle(hiH);
    var origEn = (sec.body && sec.body.en) || '', origHi = (sec.body && sec.body.hi) || origEn;
    var has3D = !!(sec.d3);

    function buildBody(isHi) {
      var L = function (e, h) { return isHi ? h : e; }, title = isHi ? tHi : tEn, orig = isHi ? origHi : origEn;
      var out = '<div class="part-topic" data-part-complete="1">';
      out += '<h3>1. ' + L('Introduction', 'Topic का परिचय (Introduction)') + '</h3><p>' + L('This topic covers <b>' + tEn + '</b> completely—from IUPAC/structural foundations and 3D stereochemistry to electronic effects (I, M, H) and quantitative purification/analysis.', 'इस टॉपिक में <b>' + tHi + '</b> की पूरी अवधारणा—IUPAC, 3D त्रिविम रसायन, इलेक्ट्रॉनिक प्रभाव (I, M, H) तथा शोधन/विश्लेषण तक—शामिल है।') + '</p>';
      out += '<h3>2. ' + L('Basic Concept — From Scratch', 'Basic Concept – बिल्कुल शुरुआत से') + '</h3>' + orig;
      out += '<div class="def-box"><b>📘 3. ' + L('Definition & Key Terms', 'Definition और महत्वपूर्ण Terms') + ':</b> ' + L(info.defEn, info.defHi) + '</div>';
      out += '<h3>4. ' + L('Physical Meaning — What Really Happens', 'Physical Meaning – असल में क्या हो रहा है') + '</h3><p>' + L(info.physEn, info.physHi) + '</p>';
      out += '<h3>5. ' + L('Types / Classification', 'सभी प्रकार (Types / Classification)') + '</h3><ul><li>' + L('Structural, stereochemical, and electronic classifications governing reactivity and stability in ' + title + '.', title + ' में संरचनात्मक, त्रिविम व इलेक्ट्रॉनिक वर्गीकरण।') + '</li></ul>';
      out += '<h3>6. ' + L('All Necessary Formulas', 'सभी जरूरी Formulas') + '</h3><div class="fbox">' + info.fx.map(function (f) { return '<div class="frow"><div class="fl">' + L(f[0], f[1]) + '</div><div class="fx">' + f[2] + '</div></div>'; }).join('') + '</div>';
      out += '<h3>7. ' + L('Formula Derivation — Step by Step', 'Formula की Derivation – Step by Step') + '</h3><ol><li>' + L(info.derivEn, info.derivHi) + '</li></ol>';
      out += '<h3>8. ' + L('Rules & Conditions', 'सभी नियम और Conditions') + '</h3><ul><li>' + L(info.rulesEn, info.rulesHi) + '</li></ul>';
      out += '<h3>9. ' + L('2D Diagrams & Graphs', '2D Diagrams और Graphs') + '</h3><p>' + L('Use the interactive GOC Stability & Electronic Effects Explorer below to compare carbocation stability and pK_a trends.', 'नीचे दिए गए इंटरैक्टिव GOC स्थायित्व व इलेक्ट्रॉनिक प्रभाव सिमुलेटर में कार्बधनायन स्थायित्व व pK_a क्रम देखें।') + '</p><div class="slot-2d"></div>';
      if (has3D) {
        out += '<h3>10. ' + L('3D Model / Animation', '3D Model / Animation') + '</h3><p>' + L('Rotate the 3D molecular geometry / Newman-Fischer / tetrahedral stereocentre model below to visualise spatial orientation directly.', 'नीचे दिए गए 3D अणु मॉडल को घुमाकर त्रिविम अभिविन्यास और काइरलता/संरूपण स्पष्ट देखें।') + '</p><div class="slot-3d"></div>';
      }
      out += '<h3>11. ' + L('Solved Examples — Easy to Hard', 'Solved Examples – आसान से कठिन') + '</h3><article class="ex"><div class="exh"><b>' + L('Hard Solved Example', 'कठिन हल किया गया उदाहरण') + '</b><span class="pill">JEE Advanced / Olympiad</span></div><div class="exq">' + L(info.qEn, info.qHi) + '</div><div class="sol-l">' + L('Solution', 'हल') + '</div><div class="exa">' + L(info.sEn, info.sHi) + '</div></article>';
      out += '<h3>12. ' + L('Question Solving Methods', 'अलग-अलग Question Solving Methods') + '</h3><ol><li>' + L('Check aromaticity/resonance first, then hyperconjugation (α-H), then inductive effect; for stereochemistry, check POS/COS before counting chiral centres.', 'पहले एरोमैटिकता व अनुनाद, फिर अतिसंयुग्मन (α-H) और अंत में प्रेरणिक प्रभाव जाँचें; त्रिविम में POS/COS पहले देखें।') + '</li></ol>';
      out += '<h3>13. ' + L('Special Cases & Short Tricks', 'Special Cases और Short Tricks') + '</h3><ul><li>' + L(info.trickEn, info.trickHi) + '</li></ul>';
      out += '<h3>14. ' + L('Common Mistakes & Conceptual Traps', 'Common Mistakes और Conceptual Traps') + '</h3><ul><li>' + L(info.trapEn, info.trapHi) + '</li></ul>';
      out += '<h3>15–17. ' + L('Practice Questions (Board + Level 1 Basic to Level 5 Mastery)', 'अभ्यास प्रश्न (Board + Level 1 से Level 5 Mastery तक)') + '</h3>';

      var fx0 = info.fx[0][2];
      var qs = [
        ['Level 1 · Basic', L('How many σ and π bonds are present in CH₂=CH–C≡N (acrylonitrile)?', 'CH₂=CH–C≡N (एक्रिलोनाइट्राइल) में कितने σ व π बंध हैं?'), L('Count every single bond + 1 per double/triple as σ; remaining multiple bonds are π.', 'प्रत्येक एकल बंध और बहुबंध का 1 बंध σ होता है; शेष π बंध हैं।'), L('6 σ bonds (2 C–H, 1 C=C, 1 C–H, 1 C–C, 1 C≡N) and 3 π bonds (1 in C=C + 2 in C≡N).', '6 σ बंध व 3 π बंध।')],
        ['Level 2 · Intermediate', L('Arrange CH₃⁺, (CH₃)₃C⁺, CH₂=CH–CH₂⁺, and C₆H₅CH₂⁺ in increasing order of stability.', 'CH₃⁺, (CH₃)₃C⁺, CH₂=CH–CH₂⁺ और C₆H₅CH₂⁺ को स्थायित्व के बढ़ते क्रम में लिखें।'), L('Compare resonance vs 9 α-H hyperconjugation.', 'अनुनाद व 9 α-H अतिसंयुग्मन की तुलना करें।'), L('CH₃⁺ < CH₂=CH–CH₂⁺ < C₆H₅CH₂⁺ ≈ (CH₃)₃C⁺ (in gas/solution, 9 α-H t-butyl rivals benzyl!).', 'CH₃⁺ < CH₂=CH–CH₂⁺ < C₆H₅CH₂⁺ ≈ (CH₃)₃C⁺।')],
        ['Level 3 · JEE Main', L('[JEE Main] Which of the following shows optical isomerism without a chiral carbon: (a) 1,3-dimethylallene, (b) 2-chlorobutane, (c) cis-2-butene, (d) 2,3-pentadiene?', '[JEE Main] बिना काइरल कार्बन के कौन ध्रुवण समावयवता दर्शाता है: (a) 1,3-डाइमेथिलऐलीन (2,3-पेंटाडाइन)?'), L('Allene with two different groups at EACH terminal carbon (abC=C=Cab) is chiral.', 'ऐलीन के दोनों सिरों पर a ≠ b होने पर अणु काइरल होता है।'), L('Both (a) and (d) refer to CH₃–CH=C=CH–CH₃ (2,3-pentadiene), which lacks POS/COS and is chiral!', '2,3-पेंटाडाइन (CH₃–CH=C=CH–CH₃) में POS/COS नहीं है, अतः यह ध्रुवण सक्रिय है!')],
        ['Level 4 · JEE Advanced', L(info.qEn, info.qHi), L(info.trickEn, info.trickHi), L(info.sEn, info.sHi)],
        ['Level 5 · Mastery', L('[Olympiad] Explain why squaric acid (C₄H₂O₄) has pK_a1 ≈ 0.5 and pK_a2 ≈ 3.5 (comparable to mineral acids!).', '[Olympiad] स्क्वैरिक अम्ल (C₄H₂O₄) का pK_a1 ≈ 0.5 व pK_a2 ≈ 3.5 क्यों होता है (खनिज अम्लों जितना प्रबल)?'), L('Check aromaticity (4n + 2 π electrons) of the dianion C₄O₄²⁻.', 'द्विऋणायन C₄O₄²⁻ में 4n+2 π इलेक्ट्रॉनों की एरोमैटिकता जाँचें।'), L('Loss of two H⁺ yields the planar squarate dianion C₄O₄²⁻ with 2 π electrons in the 4-membered ring (4(0)+2 = 2, Hückel aromatic!) + full resonance delocalisation over 4 oxygens.', 'दो H⁺ त्यागने पर C₄O₄²⁻ बनता है जिसमें 2 π इलेक्ट्रॉन हैं—यह हकल नियम से एरोमैटिक व 4 O पर अनुनाद-स्थायी है!')],
        ['Board Level', L('Explain ' + tEn + ' with principles and key formula: ' + fx0, tHi + ' को सिद्धांतों व मुख्य सूत्र (' + fx0 + ') सहित स्पष्ट करें।'), L(info.defEn, info.defHi), L(info.derivEn, info.derivHi)]
      ];
      qs.forEach(function (lv, qi) {
        out += '<article class="practice-question" data-level="' + lv[0] + '"><h4>' + L('Question ', 'प्रश्न ') + (qi + 1) + ' · ' + lv[0] + '</h4><p>' + lv[1] + '</p>' +
          '<details><summary>' + L('Reveal hint', 'संकेत देखें') + '</summary><p>' + lv[2] + '</p></details>' +
          '<details><summary>' + L('Reveal step-by-step solution', 'उत्तर व विधि देखें') + '</summary><p>' + lv[3] + '</p></details></article>';
      });
      out += '<h3>18. ' + L('Topic Summary & Revision Notes', 'Topic का Summary और Revision Notes') + '</h3><div class="good notes-only"><ul><li>' + L(info.defEn, info.defHi) + '</li><li><b>' + L('Key Formula:', 'मुख्य सूत्र:') + '</b> ' + fx0 + '</li></ul></div></div>';
      return out;
    }

    return {
      h: sec.h,
      dg: info.dgOverride || sec.dg || null,
      d3: has3D ? sec.d3 : null,
      cap: sec.cap || { en: tEn, hi: tHi },
      cap3: has3D ? (sec.cap3 || { en: tEn + ' (3D)', hi: tHi + ' (3D)' }) : null,
      body: { en: buildBody(false), hi: buildBody(true) }
    };
  }

  var ch = CH.filter(function (c) { return c.id === 'chemistry-organic-basics'; })[0];
  if (ch && Array.isArray(ch.sections)) ch.sections = ch.sections.map(upgradeSection);
})();
