// Class 12 Chemistry Complete Upgrade (Organic Chemistry & Biomolecules: Chapters 6–10)
// Covers: haloalkanes-and-haloarenes (26), alcohols-phenols-and-ethers (28),
//         aldehydes-ketones-and-carboxylic-acids (33), amines (23), biomolecules (24)
(function () {
  'use strict';
  var CH = window.VENU_CHAPTERS_DATA || [];

  function cleanTitle(str) {
    return String(str || '').replace(/^\d+(?:\.\d+)*\.?\s*/, '').replace(/\s*—\s*अवधारणा$/, '').trim();
  }

  var BANK = [
    // --- CHAPTER 6: HALOALKANES & HALOARENES ---
    {
      re: /Haloalkanes|Haloarenes|SN1|SN2|Elimination|Stereochem|Chirality|Optical|Grignard|Wurtz|Finkelstein|Swarts|Sandmeyer/i,
      has3D: true,
      defEn: '<b>SN2 (Bimolecular):</b> Single concerted step, Rate = k[R-X][Nu⁻], 100% Walden inversion, reactivity 1° > 2° > 3°, favored by polar aprotic solvents (DMSO, acetone). <b>SN1 (Unimolecular):</b> Two-step via carbocation, Rate = k[R-X], racemization, reactivity 3° > 2° > 1°, favored by polar protic solvents.',
      defHi: '<b>SN2 (द्विअणुक):</b> एक-चरणीय, वेग = k[R-X][Nu⁻], 100% प्रतिलोमन (Walden inversion), क्रम 1° > 2° > 3°, ध्रुवीय अप्रोटिक विलायक। <b>SN1 (एकाणुक):</b> कार्बधनायन मध्यवर्ती, रेसिमीकरण, क्रम 3° > 2° > 1°।',
      physEn: 'Haloarenes (Ar–X) resist SN1/SN2 due to partial C–X double bond character from resonance, sp² carbon, and phenyl cation instability—requiring drastic conditions (Dow process) or ortho/para −NO₂ groups!',
      physHi: 'हैलोएरीन में अनुनाद से C–X आंशिक द्वि-आबंध गुण व sp² संकरण के कारण सामान्य नाभिकस्नेही प्रतिस्थापन नहीं होता!',
      fx: [['Key Haloalkane Reactions', 'मुख्य हैलोऐल्केन अभिक्रियाएँ', 'Finkelstein: R−Cl + NaI(acetone) → R−I ; Swarts: R−Br + AgF → R−F ; Wurtz: 2R−X + 2Na → R−R ; E2: Alc. KOH (Zaitsev)']],
      derivEn: 'SN2 backside attack minimizes steric repulsion at 180° to leaving group, inverting tetrahedral stereocenter; SN1 planar sp² carbocation allows front/back attack.',
      derivHi: 'SN2 में 180° विपरीत आक्रमण से विन्यास उलट जाता है, जबकि SN1 में समतलीय sp² कार्बधनायन से रेसिमिक मिश्रण बनता है।',
      rulesEn: 'Zaitsev rule: more substituted alkene is major in E2 with small base (EtO⁻); bulky base (t-BuO⁻) gives less substituted Hofmann alkene!',
      rulesHi: 'छोटे क्षार (Alc. KOH) से अधिक प्रतिस्थापित सेटज़ेफ़ ऐल्कीन बनती है, जबकि बड़े क्षार (t-BuO⁻) से हॉफ़मान ऐल्कीन मुख्य होती है!',
      trickEn: 'Optically active 2-bromobutane with NaI/acetone (SN2) undergoes inversion first, then excess I⁻ causes racemization via repeated SN2!',
      trickHi: 'SN1 में कार्बधनायन पुनर्विन्यास (1,2-hydride/methyl shift) की जाँच हमेशा करें!',
      trapEn: 'Doing SN2 on a bridgehead carbon (e.g., 1-bromobicyclo[2.2.1]heptane)—bridgehead carbons undergo NEITHER SN2 (blocked backside) NOR SN1 (strained non-planar carbocation)!',
      trapHi: 'ब्रिजहेड कार्बन पर SN1 या SN2 करा देना—ब्रिजहेड पर दोनों अभिक्रियाएँ नहीं होतीं!',
      qEn: '[JEE Adv] Arrange the following in decreasing order of SN1 reactivity: (I) PhCH₂Br, (II) PhCH(Ph)Br, (III) PhCH(Me)Br, (IV) p-MeO-C₆H₄-CH₂Br.',
      qHi: '[JEE Adv] SN1 क्रियाशीलता के घटते क्रम में व्यवस्थित करें: (I) PhCH₂Br, (II) PhCH(Ph)Br, (III) PhCH(Me)Br, (IV) p-MeO-C₆H₄-CH₂Br।',
      sEn: 'SN1 rate depends on carbocation stability: Ph₂CH⁺ (II, two phenyl rings resonance) > p-MeO-C₆H₄-CH₂⁺ (IV, +M of OMe) > PhCH⁺Me (III, phenyl + hyperconjugation) > PhCH₂⁺ (I). Order: II > IV > III > I.',
      sHi: 'कार्बधनायन स्थायित्व के अनुसार क्रम: II (दो फेनिल अनुनाद) > IV (+M प्रभाव) > III > I।'
    },
    // --- CHAPTER 7: ALCOHOLS, PHENOLS & ETHERS ---
    {
      re: /Alcohol|Phenol|Ether|Lucas|Victor Meyer|Esterification|Kolbe|Reimer|Williamson|Cumene|Dehydration/i,
      defEn: '<b>Acidity:</b> H₂O > ROH > HC≡CH (except MeOH > H₂O); Phenols (pK_a ≈ 10) ≫ Alcohols (pK_a ≈ 16) due to resonance-stabilized phenoxide ion. <b>Lucas Test:</b> 3° alcohol gives immediate turbidity (conc. HCl + ZnCl₂), 2° in ~5 min, 1° no turbidity at RT. <b>Williamson Synthesis:</b> R−O⁻ Na⁺ + R\'−X (R\' MUST be 1°!).',
      defHi: '<b>अम्लता:</b> फीनॉल (pK_a ≈ 10) ≫ ऐल्कोहॉल (pK_a ≈ 16) क्योंकि फीनॉक्साइड आयन अनुनाद से स्थायी है। <b>ल्यूकास परीक्षण:</b> 3° तुरंत अवक्षेप, 2° ~5 मिनट में, 1° सामान्य ताप पर नहीं। <b>विलियमसन संश्लेषण:</b> R\'−X का 1° होना अनिवार्य है!',
      physEn: 'o-Nitrophenol is steam-volatile (intramolecular H-bonding, lower BP) whereas p-nitrophenol has intermolecular H-bonding (higher BP, not steam-volatile)!',
      physHi: 'o-नाइट्रोफीनॉल में अंतःअणुक H-बंधन होने से यह भाप-वाष्पशील है, जबकि p-नाइट्रोफीनॉल में अंतराअणुक H-बंधन होता है!',
      fx: [['Key Alcohol/Phenol/Ether Reactions', 'मुख्य अभिक्रियाएँ', 'Reimer-Tiemann: Phenol + CHCl₃/NaOH → Salicylaldehyde ; Kolbe: PhO⁻ + CO₂(H⁺) → Salicylic acid ; HI + Ph−O−R → PhOH + R−I']],
      derivEn: 'In unsymmetrical ethers R−O−R\' with cold HI: SN2 gives iodide from the SMALLER/less hindered alkyl group; if one group is 3° or benzyl, SN1 gives 3°/benzyl iodide!',
      derivHi: 'असममित ईथर की HI से अभिक्रिया में सामान्यतः छोटे ऐल्किल समूह का आयोडाइड (SN2) बनता है, पर 3° या बेन्जिल समूह होने पर 3°/बेन्जिल आयोडाइड (SN1) बनता है!',
      rulesEn: 'PCC (Pyridinium Chlorochromate) oxidizes 1° alcohol cleanly to aldehyde WITHOUT over-oxidizing to carboxylic acid; Cu/573 K dehydrogenates 1°→aldehyde, 2°→ketone, 3°→alkene!',
      rulesHi: 'PCC से 1° ऐल्कोहॉल केवल ऐल्डिहाइड तक ऑक्सीकृत होता है; Cu/573 K पर 3° ऐल्कोहॉल का निर्जलीकरण होकर ऐल्कीन बनती है!',
      trickEn: 'To prepare tert-butyl methyl ether via Williamson synthesis, ALWAYS take (CH₃)₃C−O⁻Na⁺ + CH₃−Br (NEVER t-BuBr + MeO⁻, which gives E2 alkene isobutylene)!',
      trickHi: 'तृतीयक-ब्यूटिल मेथिल ईथर बनाने के लिए हमेशा t-BuO⁻Na⁺ + CH₃Br लें; उल्टा लेने पर E2 विलोपन से ऐल्कीन बनेगी!',
      trapEn: 'Cleaving anisole (Ph−O−CH₃) with HI to give Ph−I + CH₃OH—partial double bond on C_sp²−O prevents cleavage, so it ALWAYS gives Phenol (PhOH) + CH₃I!',
      trapHi: 'ऐनिसॉल (Ph−O−CH₃) + HI से Ph−I बना देना—सही उत्पाद हमेशा फीनॉल (PhOH) + CH₃I होता है!',
      qEn: '[JEE Adv] Arrange the following in decreasing order of acidic strength: (I) Phenol, (II) p-Nitrophenol, (III) m-Nitrophenol, (IV) p-Methoxyphenol, (V) Picric acid.',
      qHi: '[JEE Adv] अम्लीय सामर्थ्य के घटते क्रम में व्यवस्थित करें: (I) फीनॉल, (II) p-नाइट्रोफीनॉल, (III) m-नाइट्रोफीनॉल, (IV) p-मेथॉक्सीफीनॉल, (V) पिक्रिक अम्ल।',
      sEn: 'EWG (−NO₂) stabilizes phenoxide: 3 NO₂ groups (V, pK_a ≈ 0.4) > p-NO₂ (II, −M + −I) > m-NO₂ (III, −I only) > Phenol (I) > p-OMe (IV, +M destabilizes). Order: V > II > III > I > IV.',
      sHi: '−NO₂ (−M, −I) से अम्लता बढ़ती है और +M (−OCH₃) से घटती है। क्रम: V > II > III > I > IV।'
    },
    // --- CHAPTER 8: ALDEHYDES, KETONES & CARBOXYLIC ACIDS ---
    {
      re: /Aldehyde|Ketone|Carboxylic|Nucleophilic addition|Tollens|Fehling|Aldol|Cannizzaro|Clemmensen|Wolff|Rosenmund|Stephen|Etard|HVZ|Decarboxylation/i,
      defEn: '<b>Carbonyl Reactivity (Nucleophilic Addition):</b> HCHO > RCHO > R₂CO (both steric + electronic +I effects). <b>Aldol Condensation:</b> Requires α-H (dil. NaOH → β-hydroxy carbonyl → α,β-unsaturated carbonyl). <b>Cannizzaro Reaction:</b> Requires NO α-H (conc. NaOH → alcohol + carboxylate salt).',
      defHi: '<b>नाभिकस्नेही योग क्रियाशीलता:</b> HCHO > RCHO > R₂CO। <b>ऐल्डॉल संघनन:</b> α-H आवश्यक (तनु NaOH)। <b>कैनिज़ारो अभिक्रिया:</b> α-H अनुपस्थित (सांद्र NaOH → ऐल्कोहॉल + अम्ल लवण)।',
      physEn: 'Tollens’ reagent ([Ag(NH₃)₂]⁺) oxidizes BOTH aliphatic and aromatic aldehydes (plus α-hydroxy ketones & HCOOH!) to silver mirror; Fehling’s solution oxidizes aliphatic aldehydes ONLY (NOT benzaldehyde)!',
      physHi: 'टॉलेन अभिकर्मक ऐलिफैटिक व ऐरोमैटिक दोनों ऐल्डिहाइडों से रजत दर्पण देता है, जबकि फेहलिंग विलयन केवल ऐलिफैटिक ऐल्डिहाइड से लाल अवक्षेप देता है (बेन्जैल्डिहाइड से नहीं)!',
      fx: [['Key Carbonyl Name Reactions', 'मुख्य कार्बोनिल अभिक्रियाएँ', 'Rosenmund: RCOCl + H₂(Pd/BaSO₄) → RCHO ; Clemmensen: Zn-Hg/HCl ; Wolff-Kishner: NH₂NH₂/KOH ; HVZ: RCH₂COOH + X₂/Red P']],
      derivEn: 'In crossed Cannizzaro between HCHO and ArCHO: OH⁻ attacks the MORE electrophilic HCHO faster, so HCHO is oxidized to HCOO⁻ and ArCHO is reduced to ArCH₂OH!',
      derivHi: 'HCHO व ArCHO की क्रॉस कैनिज़ारो में OH⁻ अधिक इलेक्ट्रॉनस्नेही HCHO पर आक्रमण करता है, अतः HCHO ऑक्सीकृत (HCOO⁻) और ArCHO अपचयित (ArCH₂OH) होता है!',
      rulesEn: 'Iodoform test (I₂ + NaOH → yellow CHI₃) is positive for CH₃−C(=O)− group AND CH₃−CH(OH)− group (acetaldehyde, ethanol, 2-alkanols, methyl ketones).',
      rulesHi: 'आयोडोफॉर्म परीक्षण (पीला CHI₃) CH₃CO− और CH₃CH(OH)− दोनों समूहों द्वारा दिया जाता है।',
      trickEn: 'In Clemmensen (Zn-Hg/HCl, acidic) avoid acid-sensitive −OH/alkene groups; in Wolff-Kishner (NH₂NH₂/KOH, basic) avoid base-sensitive −X/ester groups!',
      trickHi: 'अम्ल-संवेदनशील समूह होने पर वोल्फ़-किश्नर (क्षारीय) और क्षार-संवेदनशील होने पर क्लीमेंसन (अम्लीय) अपचयन चुनें!',
      trapEn: 'Saying benzaldehyde gives Fehling’s test, or forgetting that α-hydroxy ketones (like fructose) give Tollens’ test!',
      trapHi: 'बेन्जैल्डिहाइड को फेहलिंग परीक्षण देता मान लेना—बेन्जैल्डिहाइड फेहलिंग परीक्षण नहीं देता!',
      qEn: '[JEE Adv] An organic compound A (C₈H₈O) gives positive 2,4-DNP and iodoform tests, does NOT reduce Tollens’ reagent, and on vigorous oxidation gives benzoic acid. Identify A and write its reaction with I₂/NaOH.',
      qHi: '[JEE Adv] एक कार्बनिक यौगिक A (C₈H₈O) 2,4-DNP व आयोडोफॉर्म परीक्षण देता है, टॉलेन अभिकर्मक को अपचयित नहीं करता, और प्रबल ऑक्सीकरण पर बेन्जोइक अम्ल देता है। A की पहचान करें।',
      sEn: 'Positive 2,4-DNP + negative Tollens ⇒ Ketone. Positive iodoform ⇒ CH₃CO− group. C₈H₈O = Acetophenone (C₆H₅COCH₃). With I₂/NaOH: C₆H₅COCH₃ + 3I₂ + 4NaOH → C₆H₅COONa + CHI₃↓ (yellow) + 3NaI + 3H₂O.',
      sHi: '2,4-DNP (+), टॉलेन (−) ⇒ कीटोन; आयोडोफॉर्म (+) ⇒ CH₃CO− समूह। अतः A = ऐसीटोफ़ीनोन (C₆H₅COCH₃)।'
    },
    // --- CHAPTER 9: AMINES ---
    {
      re: /Amine|Basicity|Gabriel|Hoffmann|Carbylamine|Hinsberg|Diazonium|Coupling|Aniline/i,
      defEn: '<b>Aqueous Basicity:</b> Methylamines: 2° > 1° > 3° > NH₃; Ethylamines: 2° > 3° > 1° > NH₃ (combined +I, solvation, and steric effects!). <b>Gas-Phase Basicity:</b> 3° > 2° > 1° > NH₃. <b>Hinsberg Test (PhSO₂Cl):</b> 1° gives soluble sulfonamide in KOH; 2° gives insoluble; 3° no reaction.',
      defHi: '<b>जलीय क्षारकता:</b> मेथिलऐमीन 2° > 1° > 3° > NH₃; एथिलऐमीन 2° > 3° > 1° > NH₃। <b>गैसीय क्षारकता:</b> 3° > 2° > 1° > NH₃। <b>हिन्सबर्ग परीक्षण:</b> 1° (KOH में विलेय), 2° (अविलेय), 3° (कोई क्रिया नहीं)।',
      physEn: 'Aniline does NOT undergo Friedel–Crafts alkylation/acylation because AlCl₃ (Lewis acid) forms a salt with −NH₂, turning it into a strongly deactivating meta-directing −NH₂⁺AlCl₃⁻!',
      physHi: 'ऐनिलीन फ्रीडेल-क्राफ्ट्स अभिक्रिया नहीं देता क्योंकि AlCl₃ −NH₂ के साथ लवण बनाकर वलय को निष्क्रिय व मेटा-निर्देशित कर देता है!',
      fx: [['Key Amine & Diazonium Reactions', 'मुख्य ऐमीन व डाइऐज़ोनियम सूत्र', 'Hoffmann: RCONH₂ + Br₂/4NaOH → RNH₂ (1 C less) ; Carbylamine (1° only): RNH₂ + CHCl₃/3KOH → RNC ; PhN₂⁺Cl⁻ + Cu₂X₂ → PhX']],
      derivEn: 'In nitration of aniline with conc. HNO₃/H₂SO₄, ~47% m-nitroaniline forms because protonated anilinium ion (−NH₃⁺) is strongly meta-directing; protect −NH₂ as acetanilide (−NHCOCH₃) to get pure p-nitroaniline!',
      derivHi: 'ऐनिलीन के सीधे नाइट्रीकरण में ऐनिलीनियम आयन (−NH₃⁺) बनने से 47% मेटा उत्पाद बनता है; शुद्ध पैरा उत्पाद के लिए ऐसीटैनीलाइड बनाकर संरक्षण करते हैं।',
      rulesEn: 'Gabriel phthalimide synthesis gives ONLY pure 1° aliphatic amines—NEVER arylamines (because Ar–X resists SN2)!',
      rulesHi: 'गैब्रियल थैलिमाइड संश्लेषण से केवल शुद्ध 1° ऐलिफैटिक ऐमीन बनती है, ऐरिलऐमीन (ऐनिलीन) नहीं!',
      trickEn: 'Carbylamine (isocyanide, foul smell) test is given ONLY by 1° amines (both aliphatic & aromatic)—never 2° or 3°!',
      trickHi: 'कार्बिलऐमीन परीक्षण (दुर्गंधयुक्त आइसोसायनाइड) केवल 1° ऐमीन (ऐलिफैटिक व ऐरोमैटिक दोनों) देते हैं!',
      trapEn: 'Thinking aniline is more basic than NH₃, or writing 3° > 2° > 1° for aqueous methylamines!',
      trapHi: 'ऐनिलीन को अमोनिया से अधिक क्षारीय मान लेना (अनुनाद के कारण ऐनिलीन बहुत दुर्बल क्षार है)!',
      qEn: '[JEE Adv] Arrange the following in decreasing order of pK_b (note: higher pK_b = weaker base!): (I) C₆H₅NH₂, (II) C₂H₅NH₂, (III) (C₂H₅)₂NH, (IV) (C₂H₅)₃N, (V) p-NO₂-C₆H₄-NH₂ in aqueous solution.',
      qHi: '[JEE Adv] जलीय विलयन में pK_b के घटते क्रम में व्यवस्थित करें (ध्यान दें: अधिक pK_b = दुर्बल क्षार!): (I) C₆H₅NH₂, (II) C₂H₅NH₂, (III) (C₂H₅)₂NH, (IV) (C₂H₅)₃N, (V) p-NO₂-C₆H₄-NH₂।',
      sEn: 'Basicity order: (C₂H₅)₂NH (III) > (C₂H₅)₃N (IV) > C₂H₅NH₂ (II) > C₆H₅NH₂ (I) > p-NO₂-C₆H₄-NH₂ (V). Therefore decreasing pK_b (weakest base first): V > I > II > IV > III.',
      sHi: 'क्षारकता क्रम: III > IV > II > I > V। अतः घटते pK_b (दुर्बलतम पहले) का क्रम: V > I > II > IV > III।'
    },
    // --- CHAPTER 10: BIOMOLECULES ---
    {
      re: /Biomolecules|Carbohydrate|Glucose|Fructose|Sucrose|Starch|Cellulose|Protein|Amino acid|Zwitter|Enzyme|Vitamin|Nucleic|DNA|RNA/i,
      has3D: true,
      defEn: '<b>Carbohydrates:</b> Reducing sugars (all monosaccharides + maltose + lactose; NOT sucrose!) reduce Tollens’/Fehling’s. <b>Proteins:</b> Polypeptides linked by −CO−NH− peptide bonds; α-amino acids exist as Zwitterions at isoelectric point (pI). <b>Nucleic Acids:</b> DNA (A=T, G≡C, deoxyribose, double helix), RNA (A=U, G≡C, ribose).',
      defHi: '<b>कार्बोहाइड्रेट:</b> अपचायक शर्करा (सभी मोनोसैकेराइड + माल्टोज़ + लैक्टोज़; सुक्रोज़ अनपचायक है!)। <b>प्रोटीन:</b> पेप्टाइड बंध (−CO−NH−); α-ऐमीनो अम्ल ज्विटरआयन बनाते हैं। <b>न्यूक्लिक अम्ल:</b> DNA (A=T, G≡C, द्वि-कुंडलिनी), RNA (A=U)।',
      physEn: 'Sucrose (dextrorotatory, +66.5°) hydrolyzes into equimolar D-glucose (+52.5°) and D-fructose (−92.4°), making the mixture levorotatory (−39.9°)—hence called Invert Sugar!',
      physHi: 'सुक्रोज़ (+66.5°) के जल-अपघटन से ग्लूकोज (+52.5°) व फ्रक्टोज़ (−92.4°) का वामावर्त मिश्रण बनता है—इसे प्रतीप शर्करा (Invert Sugar) कहते हैं!',
      fx: [['Biomolecules Quick Facts', 'जैव-अणु मुख्य तथ्य', 'Glucose: 5 OH, 1 CHO ; Sucrose: α-D-Glucose(C1)−β-D-Fructose(C2) ; pI = (pK_a1 + pK_a2)/2']],
      derivEn: 'At pH = pI (isoelectric point), net charge on zwitterion H₃N⁺−CHR−COO⁻ is zero, so it does not migrate in an electric field.',
      derivHi: 'समविभव बिंदु pI पर ज्विटरआयन पर कुल आवेश शून्य होता है, अतः विद्युत क्षेत्र में इसका अभिगमन नहीं होता।',
      rulesEn: 'Fat-soluble vitamins: A, D, E, K (stored in liver); Water-soluble: B-complex and C (excreted in urine, except B₁₂).',
      rulesHi: 'वसा-विलेय विटामिन: A, D, E, K; जल-विलेय विटामिन: B और C।',
      trickEn: 'Mutarotation occurs ONLY in sugars with a free hemiacetal/hemiketal −OH group (reducing sugars: glucose, fructose, maltose, lactose—NEVER sucrose)!',
      trickHi: 'परिवर्ती ध्रुवण घूर्णन (mutarotation) केवल अपचायक शर्कराओं में होता है—सुक्रोज़ में नहीं!',
      trapEn: 'Saying fructose is a non-reducing sugar because it is a ketose—in basic Tollens/Fehling solution, fructose tautomerizes via enediol into glucose/mannose and DOES reduce them!',
      trapHi: 'कीटोज़ होने के कारण फ्रक्टोज़ को अनपचायक शर्करा मान लेना—क्षारीय माध्यम में एनेडाइऑल समावयवता से फ्रक्टोज़ भी अपचायक शर्करा है!',
      qEn: '[JEE Adv] Why does D-glucose form a pentaacetate with acetic anhydride that does NOT react with hydroxylamine (NH₂OH), and how many chiral carbons are present in α-D-(+)-glucopyranose?',
      qHi: '[JEE Adv] D-ग्लूकोज का पेन्टाऐसीटेट NH₂OH से अभिक्रिया क्यों नहीं करता, और α-D-(+)-ग्लूकोपायरैनोज़ में कितने किरेल कार्बन होते हैं?',
      sEn: 'In glucose pentaacetate, all 5 OH groups (including the C1 anomeric hemiacetal −OH) are acetylated, locking the cyclic ring so it cannot open to form a free −CHO group to react with NH₂OH. α-D-(+)-glucopyranose has 5 chiral carbons (C1, C2, C3, C4, and C5; C1 is the newly created anomeric chiral center!).',
      sHi: 'पेन्टाऐसीटेट में C1 ऐनोमेरिक −OH भी ऐसीटिलीकृत हो जाता है जिससे वलय खुलकर मुक्त −CHO नहीं बना पाता। α-D-ग्लूकोपायरैनोज़ में 5 किरेल कार्बन (C1 से C5) होते हैं!'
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
    var use3D = !!info.has3D && /Chirality|Stereochem|SN2|Optical|DNA|Protein|Helix|Structure/i.test(enH) && !!(window.VENU_D3 && window.VENU_D3.mol3d && typeof window.VENU_D3.mol3d.frame === 'function');

    function buildBody(isHi) {
      var L = function (e, h) { return isHi ? h : e; }, title = isHi ? tHi : tEn, orig = isHi ? origHi : origEn;
      var out = '<div class="part-topic" data-part-complete="1">';
      out += '<h3>1. ' + L('Introduction', 'Topic का परिचय (Introduction)') + '</h3><p>' + L('This topic covers <b>' + tEn + '</b> completely—from organic reaction mechanisms and stereochemistry to JEE Advanced conversions and biomolecules.', 'इस टॉपिक में <b>' + tHi + '</b> की पूरी अवधारणा—क्रियाविधि व त्रिविम रसायन से लेकर JEE Advanced रूपांतरण व जैव-अणु प्रश्नों तक—शामिल है।') + '</p>';
      out += '<h3>2. ' + L('Basic Concept — From Scratch', 'Basic Concept – बिल्कुल शुरुआत से') + '</h3>' + orig;
      out += '<div class="def-box"><b>📘 3. ' + L('Definition & Key Terms', 'Definition और महत्वपूर्ण Terms') + ':</b> ' + L(info.defEn, info.defHi) + '</div>';
      out += '<h3>4. ' + L('Physical Meaning — What Really Happens', 'Physical Meaning – असल में क्या हो रहा है') + '</h3><p>' + L(info.physEn, info.physHi) + '</p>';
      out += '<h3>5. ' + L('Types / Classification', 'सभी प्रकार (Types / Classification)') + '</h3><ul><li>' + L('Reaction Mechanism, Electronic Effects (+M/−M, +I/−I), and Distinguishing Tests in ' + title + '.', title + ' में अभिक्रिया क्रियाविधि, इलेक्ट्रॉनिक प्रभाव और पहचान परीक्षण के प्रकार।') + '</li></ul>';
      out += '<h3>6. ' + L('All Necessary Formulas', 'सभी जरूरी Formulas / अभिक्रियाएँ') + '</h3><div class="fbox">' + info.fx.map(function (f) { return '<div class="frow"><div class="fl">' + L(f[0], f[1]) + '</div><div class="fx">' + f[2] + '</div></div>'; }).join('') + '</div>';
      out += '<h3>7. ' + L('Formula Derivation — Step by Step', 'क्रियाविधि (Mechanism) – Step by Step') + '</h3><ol><li>' + L(info.derivEn, info.derivHi) + '</li></ol>';
      out += '<h3>8. ' + L('Rules & Conditions', 'सभी नियम और Conditions') + '</h3><ul><li>' + L(info.rulesEn, info.rulesHi) + '</li></ul>';
      out += '<h3>9. ' + L('2D Diagrams & Graphs', '2D Diagrams और संरचनाएँ') + '</h3><p>' + L('Examine the labelled 2D reaction scheme / structure diagram below.', 'नीचे दिया गया 2D अभिक्रिया आरेख व संरचना देखें।') + '</p><div class="slot-2d"></div>';
      if (use3D) out += '<h3>10. ' + L('3D Model / Animation', '3D Model / Animation') + '</h3><p>' + L('Explore the 3D stereochemical / biomolecular structure below.', 'नीचे दिए गए 3D त्रिविम / जैव-अणु संरचना मॉडल को देखें।') + '</p><div class="slot-3d"></div>';
      out += '<h3>11. ' + L('Solved Examples — Easy to Hard', 'Solved Examples – आसान से कठिन') + '</h3><article class="ex"><div class="exh"><b>' + L('Hard Solved Example', 'कठिन हल किया गया उदाहरण') + '</b><span class="pill">JEE Advanced / Olympiad</span></div><div class="exq">' + L(info.qEn, info.qHi) + '</div><div class="sol-l">' + L('Solution', 'हल') + '</div><div class="exa">' + L(info.sEn, info.sHi) + '</div></article>';
      out += '<h3>12. ' + L('Question Solving Methods', 'अलग-अलग Question Solving Methods') + '</h3><ol><li>' + L('Identify electrophile/nucleophile, check solvent & steric hindrance, and watch for carbocation rearrangements or resonance.', 'इलेक्ट्रॉनस्नेही/नाभिकस्नेही, विलायक, त्रिविम बाधा व कार्बधनायन पुनर्विन्यास की जाँच करें।') + '</li></ol>';
      out += '<h3>13. ' + L('Special Cases & Short Tricks', 'Special Cases और Short Tricks') + '</h3><ul><li>' + L(info.trickEn, info.trickHi) + '</li></ul>';
      out += '<h3>14. ' + L('Common Mistakes & Conceptual Traps', 'Common Mistakes और Conceptual Traps') + '</h3><ul><li>' + L(info.trapEn, info.trapHi) + '</li></ul>';
      out += '<h3>15–17. ' + L('Practice Questions (Board + Level 1 Basic to Level 5 Mastery)', 'अभ्यास प्रश्न (Board + Level 1 से Level 5 Mastery तक)') + '</h3>';
      [['Level 1 · Basic', L('Write IUPAC name, reagent, and major product for ' + tEn + '.', tHi + ' में IUPAC नाम, अभिकर्मक व मुख्य उत्पाद लिखें।'), L(info.fx[0][2], info.fx[0][2]), L(info.sEn, info.sHi)],
       ['Level 2 · Intermediate', L('Give a chemical distinguishing test or acidity/basicity order in ' + tEn + '.', tHi + ' में रासायनिक पहचान परीक्षण या अम्लता/क्षारकता क्रम बताएँ।'), L(info.trickEn, info.trickHi), L(info.sEn, info.sHi)],
       ['Level 3 · JEE Main', L(info.qEn.replace(/^\[[^\]]+\]\s*/, ''), info.qHi.replace(/^\[[^\]]+\]\s*/, '')), L(info.rulesEn, info.rulesHi), L(info.sEn, info.sHi)],
       ['Level 4 · JEE Advanced', L(info.qEn, info.qHi), L(info.derivEn, info.derivHi), L(info.sEn, info.sHi)],
       ['Level 5 · Mastery', L('[Olympiad] Predict the multi-step stereochemical/road-map product in ' + tEn + '.', '[Olympiad] ' + tHi + ' में बहु-चरणीय त्रिविम/रोड-मैप उत्पाद ज्ञात करें।'), L(info.derivEn, info.derivHi), L(info.sEn, info.sHi)],
       ['Board Level', L('Write the named reaction and mechanism for ' + tEn + '.', tHi + ' की मुख्य नाम अभिक्रिया व क्रियाविधि लिखें।'), L(info.defEn, info.defHi), L(info.derivEn, info.derivHi)]
      ].forEach(function (lv, qi) {
        out += '<article class="practice-question" data-level="' + lv[0] + '"><h4>' + L('Question ', 'प्रश्न ') + (qi + 1) + ' · ' + lv[0] + '</h4><p>' + lv[1] + '</p><details><summary>' + L('Reveal hint', 'संकेत देखें') + '</summary><p>' + lv[2] + '</p></details><details><summary>' + L('Reveal step-by-step solution', 'उत्तर व विधि देखें') + '</summary><p>' + lv[3] + '</p></details></article>';
      });
      out += '<h3>18. ' + L('Topic Summary & Revision Notes', 'Topic का Summary और Revision Notes') + '</h3><div class="good notes-only"><ul><li>' + L(info.defEn, info.defHi) + '</li><li><b>' + L('Key Reactions:', 'मुख्य अभिक्रियाएँ:') + '</b> ' + info.fx[0][2] + '</li></ul></div></div>';
      return out;
    }

    return { h: sec.h, dg: sec.dg || null, d3: (use3D ? 'mol3d' : null) || sec.d3 || null, cap: sec.cap || { en: tEn, hi: tHi }, cap3: (use3D ? (sec.cap || { en: tEn, hi: tHi }) : null) || sec.cap3 || null, visualPlan: sec.visualPlan || null, photo: sec.photo || null, body: { en: buildBody(false), hi: buildBody(true) } };
  }

  ['chemistry-haloalkanes-and-haloarenes', 'chemistry-alcohols-phenols-and-ethers', 'chemistry-aldehydes-ketones-and-carboxylic-acids', 'chemistry-amines', 'chemistry-biomolecules'].forEach(function (cid) {
    var ch = CH.filter(function (c) { return c.id === cid; })[0];
    if (ch && Array.isArray(ch.sections)) ch.sections = ch.sections.map(upgradeSection);
  });
})();
