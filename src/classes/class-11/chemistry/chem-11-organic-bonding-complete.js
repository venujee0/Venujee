// Class 11 Chemical Bonding & Organic Chemistry Complete Upgrade (6 Chapters):
// Chemical Bonding, Organic Basics (GOC & Isomerism), Hydrocarbons,
// Polymers, Everyday Life, Practical Organic Chemistry.
(function () {
  'use strict';
  var CH = window.VENU_CHAPTERS_DATA || [];
  var DG = window.VENU_DG || {};
  var D3 = window.VENU_D3 = window.VENU_D3 || {};
  DG['chem_vsepr_i2d'] = function (lang) {
    var hi = lang === 'hi';
    var title = hi ? 'VSEPR: इलेक्ट्रॉन युग्म प्रतिकर्षण' : 'VSEPR: Electron-pair repulsion';
    var central = hi ? 'केंद्रीय परमाणु' : 'Central atom';
    var bonds = hi ? 'बंध युग्म' : 'Bond pairs';
    var shape = hi ? 'AX₄: चतुष्फलकीय व्यवस्था' : 'AX₄: tetrahedral arrangement';
    var note = hi ? 'युग्म अधिकतम दूरी पर व्यवस्थित होते हैं' : 'Electron pairs arrange as far apart as possible';
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 390" role="img" aria-label="' + title + '" style="width:100%;height:auto">' +
      '<defs><linearGradient id="vseprBond" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#38bdf8"/><stop offset="1" stop-color="#2563eb"/></linearGradient></defs>' +
      '<rect x="8" y="8" width="624" height="374" rx="18" fill="#0b1220" stroke="#334155"/>' +
      '<text x="320" y="42" text-anchor="middle" fill="#f8fafc" font-size="20" font-weight="700">' + title + '</text>' +
      '<g stroke="url(#vseprBond)" stroke-width="8" stroke-linecap="round">' +
      '<path d="M320 190 L320 91"/><path d="M320 190 L472 235"/><path d="M320 190 L168 235"/><path d="M320 190 L320 302"/>' +
      '</g>' +
      '<g fill="#38bdf8" stroke="#e0f2fe" stroke-width="2">' +
      '<circle cx="320" cy="91" r="27"/><circle cx="472" cy="235" r="27"/><circle cx="168" cy="235" r="27"/><circle cx="320" cy="302" r="27"/>' +
      '</g>' +
      '<circle cx="320" cy="190" r="38" fill="#f59e0b" stroke="#fef3c7" stroke-width="3"/>' +
      '<g fill="#07111f" font-size="17" font-weight="700" text-anchor="middle"><text x="320" y="97">Y</text><text x="472" y="241">Y</text><text x="168" y="241">Y</text><text x="320" y="308">Y</text><text x="320" y="197">X</text></g>' +
      '<g fill="#e2e8f0" font-size="14" text-anchor="middle"><text x="320" y="70">' + bonds + '</text><text x="320" y="352">' + shape + '</text><text x="320" y="372" font-size="12">' + note + '</text></g>' +
      '<text x="320" y="142" text-anchor="middle" fill="#cbd5e1" font-size="12">' + central + '</text>' +
      '</svg>';
  };
  D3['organic3d'] = D3['organic3d'] || {
    en: 'Tetrahedral organic carbon and substituents',
    hi: 'चतुष्फलकीय कार्बनिक कार्बन एवं प्रतिस्थापक',
    h: 0.9, duration: 10, view: { yaw: -0.55, pitch: 0.35, zoom: 1.05 }, params: [],
    frame: function (S, t, P, lang) {
      S.ball([0, 0, 0], 0.2, 'gold');
      [[0, 1.1, 0], [1, -0.5, 0.7], [-1, -0.5, 0.7], [0, -0.5, -1]].forEach(function (p, i) {
        S.path([[0, 0, 0], p], 'muted', 2, false, false);
        S.ball(p, 0.14, ['accent', 'chem', 'bad', 'gold'][i]);
      });
      S.hud(0.5, 0.92, lang === 'hi' ? 'कार्बन के चार दिशात्मक सहसंयोजक बंध' : 'Four directional covalent bonds around carbon', 'accent', 11, 'center', true);
    }
  };

  function cleanTitle(str) {
    return String(str || '').replace(/^\d+(?:\.\d+)*\.?\s*/, '').replace(/\s*—\s*अवधारणा$/, '').trim();
  }

  var BANK = [
    {
      re: /lewis|formal charge|resonance|fajan|born-land|vsepr|hybrid|dipole|molecular orbital|bond order|hydrogen bond|covalent|ionic|polar|banana|back bonding/i,
      has3D: true,
      d3Key: 'vsepr3d',
      dgOverride: 'chem_vsepr_i2d',
      defEn: '<b>VSEPR & Hybridization:</b> Steric Number SN = σ-bonds + LP (2→sp, 3→sp², 4→sp³, 5→sp³d, 6→sp³d²). <b>Fajan’s Rules:</b> Small cation, large anion, high charge ⇒ high covalent character. <b>MOT Bond Order:</b> BO = ½(N_b − N_a).',
      defHi: '<b>VSEPR व संकरण:</b> स्टेरिक संख्या SN = σ-बंध + एकाकी युग्म। <b>फ़ाजान नियम:</b> छोटा धनायन, बड़ा ऋणायन ⇒ अधिक सहसंयोजक गुण। <b>MOT बंध क्रम:</b> BO = ½(N_b − N_a)।',
      physEn: 'Lone pair–lone pair repulsion > LP–BP > BP–BP, compressing H₂O bond angle to 104.5° and NH₃ to 107°! In MOT, O₂ (16 e⁻) has 2 unpaired e⁻ in π* orbitals, making it PARAMAGNETIC!',
      physHi: 'एकाकी युग्म प्रतिकर्षण से H₂O का कोण 104.5° रह जाता है। MOT के अनुसार O₂ में π* कक्षकों में 2 अयुग्मित इलेक्ट्रॉन होने से यह अनुचुंबकीय होता है!',
      fx: [['Bonding, MOT & Dipole', 'रासायनिक आबंधन सूत्र', 'BO = ½(N_b − N_a) ; μ = q × d (1 D = 3.33×10⁻³⁰ C·m) ; %Ionic = (μ_obs/μ_calc)×100 ; FC = V − L − ½B']],
      derivEn: 'By MOT filling (≤14 e⁻: σ1s,σ*1s,σ2s,σ*2s,π2p_x=π2p_y,σ2p_z; >14 e⁻: σ2p_z comes BEFORE π2p), N₂ (14 e⁻) has BO = 3 and O₂ (16 e⁻) has BO = 2.',
      derivHi: 'MOT कक्षक भरने पर N₂ (14 e⁻) का बंध क्रम 3 व O₂ (16 e⁻) का बंध क्रम 2 प्राप्त होता है।',
      rulesEn: 'Bent’s Rule: More electronegative atoms prefer orbitals with LESS s-character (axial positions in sp³d TBP), while lone pairs prefer MORE s-character (equatorial)!',
      rulesHi: 'बेंट नियम: अधिक विद्युतऋणी परमाणु कम s-गुण वाले कक्षक (TBP में अक्षीय स्थिति) और एकाकी युग्म विषुवतीय स्थिति लेते हैं!',
      trickEn: 'Isoelectronic 14-e⁻ species (N₂, CO, CN⁻, NO⁺) all have BO = 3 and are diamagnetic! Note: O₂⁺ has BO = 2.5 (stronger, shorter bond than O₂)!',
      trickHi: '14 e⁻ वाली सभी समइलेक्ट्रॉनिक प्रजातियाँ (N₂, CO, CN⁻, NO⁺) BO = 3 व प्रतिचुंबकीय होती हैं!',
      trapEn: 'Saying Dipole Moment of NF₃ > NH₃—in NH₃, N–H dipoles and lone pair ADD up (1.47 D), while in NF₃, N–F dipoles OPPOSE the lone pair (0.23 D)!',
      trapHi: 'NF₃ का द्विध्रुव आघूर्ण NH₃ से अधिक मान लेना—NF₃ में N–F बंध द्विध्रुव और एकाकी युग्म विपरीत दिशा में होने से μ केवल 0.23 D रहता है!',
      qEn: '[JEE Adv] Arrange O₂, O₂⁺, O₂⁻, O₂²⁻ in increasing order of bond length and state their magnetic nature. Also explain why BF₃ is planar while NF₃ is pyramidal.',
      qHi: '[JEE Adv] O₂, O₂⁺, O₂⁻, O₂²⁻ को बंध लंबाई के बढ़ते क्रम में सजाएँ व चुंबकीय प्रकृति बताएँ। BF₃ समतलीय और NF₃ पिरामिडीय क्यों है?',
      sEn: 'Bond orders: O₂⁺ (2.5) > O₂ (2.0) > O₂⁻ (1.5) > O₂²⁻ (1.0). Higher BO ⇒ shorter bond, so bond length order: O₂⁺ < O₂ < O₂⁻ < O₂²⁻. O₂⁺, O₂, O₂⁻ are paramagnetic; O₂²⁻ is diamagnetic. BF₃ has 3 BP + 0 LP (sp², trigonal planar); NF₃ has 3 BP + 1 LP (sp³, pyramidal).',
      sHi: 'बंध क्रम: O₂⁺(2.5) > O₂(2) > O₂⁻(1.5) > O₂²⁻(1), अतः बंध लंबाई क्रम: O₂⁺ < O₂ < O₂⁻ < O₂²⁻।'
    },
    {
      re: /iupac|isomer|wedge-dash|fischer|inductive|mesomeric|hyperconjugation|carbocation|carbanion|radical|electrophile|nucleophile|aromatic|huckel|tautomer|chiral|optical|stereochem|geometrical|conformation/i,
      has3D: true,
      d3Key: 'organic3d',
      defEn: '<b>GOC Electronic Effects:</b> Inductive (σ-bond, distance-dependent), Resonance/Mesomeric (π-delocalization), Hyperconjugation (no-bond resonance, α-H count). <b>Hückel Aromaticity:</b> Cyclic, planar, fully conjugated, (4n + 2) π e⁻. <b>Stereochemistry:</b> CIP R/S & E/Z priority by atomic number.',
      defHi: '<b>GOC इलेक्ट्रॉनिक प्रभाव:</b> प्रेरणिक (I), अनुनाद (M/R), अतिसंयुग्मन (α-H संख्या)। <b>हकल एरोमैटिकता:</b> चक्रीय, समतलीय, संयुग्मित, (4n+2)π e⁻। <b>त्रिविम रसायन:</b> CIP नियम से E/Z व R/S।',
      physEn: 'Carbocation stability follows Aromatic > Resonance > Hyperconjugation (3° > 2° > 1° > CH₃⁺) > +I; Carbanion stability is exact OPPOSITE (−I, −M stabilize, 1° > 2° > 3°)!',
      physHi: 'कार्बधनायन स्थायित्व: अनुनाद > 3° > 2° > 1°; जबकि कार्बऋणायन स्थायित्व ठीक विपरीत (−I/−M से बढ़े, 1° > 2° > 3°) होता है!',
      fx: [['GOC & Isomerism', 'GOC व समावयवता', 'Aromatic: (4n+2)π e⁻ ; Antiaromatic: 4n π e⁻ ; Optical isomers (unsymmetrical): 2ⁿ ; DBE = C + 1 − (H + X − N)/2']],
      derivEn: 'Degree of Unsaturation (DBE): Each ring or π-bond removes 2 H atoms from saturated C_n H_{2n+2}, giving DBE = C + 1 − (H + X − N)/2.',
      derivHi: 'असंतृप्तता की कोटि DBE = C + 1 − (H + X − N)/2 प्रत्येक वलय या π-बंध के लिए 1 बढ़ती है।',
      rulesEn: 'Bredt’s Rule: A double bond or carbocation CANNOT form at a bridgehead carbon of small bicyclic systems because it prevents planar sp² geometry!',
      rulesHi: 'ब्रेड्ट नियम: छोटे द्वीचक्रीय तंत्र के ब्रिजहेड कार्बन पर द्विबंध या कार्बधनायन नहीं बन सकता!',
      trickEn: 'Keto–Enol Tautomerism requires at least ONE α-H on sp³ carbon; enol content is ~100% in β-diketones (like acetylacetone) due to H-bonding + conjugation, and 100% in phenol (aromaticity)!',
      trickHi: 'कीटो–ईनॉल चलावयवता हेतु α-H अनिवार्य है; फीनॉल में एरोमैटिकता के कारण 100% ईनॉल रूप रहता है!',
      trapEn: 'Thinking −NH₂ or −OH is −M because N/O is electronegative—lone pair donation makes them +M (strong ortho/para directors), whereas −NO₂, −CN, −CHO are −M (meta directors)!',
      trapHi: '−OH व −NH₂ को विद्युतऋणात्मक समझकर −M मान लेना—एकाकी युग्म दान करने के कारण ये +M (ऑर्थो/पैरा निर्देशी) होते हैं!',
      qEn: '[JEE Adv] Compare the stability and acidic strength order of: (i) Tropylium cation (C₇H₇⁺) vs Cyclopentadienyl cation (C₅H₅⁺), and (ii) o-Nitrophenol vs p-Nitrophenol (boiling point & acidity).',
      qHi: '[JEE Adv] तुलना करें: (i) ट्रोपिलियम धनायन (C₇H₇⁺) बनाम साइक्लोपेंटाडाइएनिल धनायन (C₅H₅⁺) का स्थायित्व, और (ii) o-नाइट्रोफीनॉल बनाम p-नाइट्रोफीनॉल का क्वथनांक व अम्लीयता।',
      sEn: '(i) C₇H₇⁺ has 6π e⁻ (4×1+2) ⇒ Aromatic (very stable); C₅H₅⁺ has 4π e⁻ ⇒ Antiaromatic (highly unstable). (ii) o-Nitrophenol has intramolecular H-bonding (lower b.p., steam-volatile), whereas p-Nitrophenol has intermolecular H-bonding (higher b.p.) and is slightly stronger acid due to absence of chelation.',
      sHi: '(i) C₇H₇⁺ में 6π e⁻ (एरोमैटिक, अति स्थायी); C₅H₅⁺ में 4π e⁻ (प्रति-एरोमैटिक)। (ii) o-नाइट्रोफीनॉल में अंतः-अणुक H-बंध से क्वथनांक कम होता है जबकि p-नाइट्रोफीनॉल में अंतर-अणुक H-बंध से क्वथनांक अधिक होता है।'
    },
    {
      re: /wurtz|decarboxylation|kolbe|ethane|baeyer|alkane|alkene|alkyne|markovnikov|ozonolysis|benzene|friedel|nitration|sulphonation|polymer|drug|soap|detergent|purification|lassaigne|chromatography/i,
      defEn: '<b>Hydrocarbons & Practical Organic:</b> Wurtz (R−X + Na/dry ether, best for symmetrical alkanes), Kolbe Electrolysis (RCOO⁻ → R−R + 2CO₂ at anode). <b>Alkenes:</b> Markovnikov (carbocation stability, watch rearrangement!), Anti-Markovnikov (HBr + peroxide only, radical!). <b>Ozonolysis:</b> Cleaves C=C into C=O + O=C.',
      defHi: '<b>हाइड्रोकार्बन व प्रायोगिक रसायन:</b> वुर्ट्ज़ अभिक्रिया (सममित एल्केन), कोल्बे विद्युत-अपघटन। <b>एल्कीन:</b> मार्कोनीकॉफ (कार्बधनायन पुनर्विन्यास सहित), प्रति-मार्कोनीकॉफ (केवल HBr + परॉक्साइड)। <b>ओज़ोनीअपघटन:</b> C=C तोड़कर C=O बनाता है।',
      physEn: 'In Electrophilic Aromatic Substitution (EAS), halogens (−Cl, −Br) are DEACTIVATING (−I > +M) yet ORTHO/PARA directing (+M stabilizes σ-complex at o/p)!',
      physHi: 'इलेक्ट्रॉनस्नेही प्रतिस्थापन में हैलोजन (−Cl, −Br) वलय को निष्क्रिय (−I > +M) करते हैं, फिर भी ऑर्थो/पैरा निर्देशी (+M) होते हैं!',
      fx: [['Hydrocarbons & Lassaigne', 'हाइड्रोकार्बन व लासैग्ने', 'Alkane: C_n H_{2n+2} ; Reductive Ozonolysis: C=C → 2 C=O ; Lassaigne N: Na₄[Fe(CN)₆] + Fe³⁺ → Prussian Blue']],
      derivEn: 'In Friedel–Crafts alkylation, R−Cl + AlCl₃ → R⁺ (rearranges to more stable 3°/2° carbocation before attacking benzene)!',
      derivHi: 'फ्रीडेल–क्राफ्ट्स ऐल्किलीकरण में बना कार्बधनायन R⁺ अधिक स्थायी (3°/2°) रूप में पुनर्विन्यस्त होकर बेंजीन पर आक्रमण करता है!',
      rulesEn: 'Lassaigne’s test: If BOTH N and S are present in organic compound, NaSCN forms giving blood-red colour with Fe³⁺ (use excess Na to break NaSCN into NaCN + Na₂S)!',
      rulesHi: 'लासैग्ने परीक्षण में N व S दोनों होने पर FeCl₃ के साथ रक्त-लाल [Fe(SCN)]²⁺ बनता है; अधिक Na से यह टूटकर अलग-अलग परीक्षण देता है!',
      trickEn: 'Anti-Markovnikov peroxide effect (Kharasch) works ONLY with HBr—NEVER with HCl or HI (one propagation step is endothermic for HCl/HI)!',
      trickHi: 'परॉक्साइड प्रभाव (प्रति-मार्कोनीकॉफ) केवल HBr के साथ होता है—HCl या HI के साथ कभी नहीं!',
      trapEn: 'Forgetting carbocation rearrangement (1,2-H⁻ or 1,2-CH₃⁻ shift) in Markovnikov addition of HX or acid-catalyzed hydration of alkenes!',
      trapHi: 'एल्कीन में HX योग या अम्लीय जलयोजन के समय कार्बधनायन पुनर्विन्यास (1,2-हाइड्राइड/मेथिल शिफ्ट) भूल जाना!',
      qEn: '[JEE Adv] 3-Methylbut-1-ene reacts with HCl to give TWO products. Identify the major product with mechanism, and also predict the product when it reacts with HBr in the presence of benzoyl peroxide.',
      qHi: '[JEE Adv] 3-मेथिलब्यूट-1-ईन की HCl से अभिक्रिया में मुख्य उत्पाद (क्रियाविधि सहित) तथा बेंज़ॉयल परॉक्साइड की उपस्थिति में HBr से अभिक्रिया का उत्पाद बताएँ।',
      sEn: 'With HCl: protonation gives 2° carbocation (CH₃)₂CH–CH⁺–CH₃, which undergoes 1,2-hydride shift to stable 3° carbocation (CH₃)₂C⁺–CH₂CH₃ ⇒ Major product: 2-chloro-2-methylbutane! With HBr + peroxide (radical mechanism, no rearrangement): anti-Markovnikov product 1-bromo-3-methylbutane.',
      sHi: 'HCl से 2° कार्बधनायन 1,2-H⁻ शिफ्ट द्वारा 3° में बदलता है ⇒ मुख्य उत्पाद 2-क्लोरो-2-मेथिलब्यूटेन। HBr + परॉक्साइड (मुक्त मूलक, बिना पुनर्विन्यास) से 1-ब्रोमो-3-मेथिलब्यूटेन।'
    }
  ];

  function matchBank(enTitle) {
    for (var i = 0; i < BANK.length; i++) if (BANK[i].re.test(enTitle)) return BANK[i];
    return BANK[0];
  }

  var TARGET_IDS = [
    'chemistry-chemical-bonding', 'chemistry-organic-basics', 'chemistry-hydrocarbons',
    'chemistry-polymers-advanced', 'chemistry-everyday-life-advanced', 'chemistry-practical-organic-analysis-advanced'
  ];

  function upgradeSection(sec) {
    if (!sec || !sec.h) return sec;
    var enH = sec.h.en || '', hiH = sec.h.hi || enH;
    if (/30 Hard Practice|Chapter practice exercise/i.test(enH)) return sec;
    var info = matchBank(enH), tEn = cleanTitle(enH), tHi = cleanTitle(hiH);
    var origEn = (sec.body && sec.body.en) || '', origHi = (sec.body && sec.body.hi) || origEn;
    var use3D = !!info.has3D && /vsepr|hybrid|wedge|fischer|conformation|staggered|eclipsed|chiral|optical|stereochem|shape|orbital|chair|boat/i.test(enH);

    function buildBody(isHi) {
      var L = function (e, h) { return isHi ? h : e; }, title = isHi ? tHi : tEn, orig = isHi ? origHi : origEn;
      var out = '<div class="part-topic" data-part-complete="1">';
      out += '<h3>1. ' + L('Introduction', 'Topic का परिचय (Introduction)') + '</h3><p>' + L('This topic covers <b>' + tEn + '</b> completely—from structural principles and mechanisms to JEE Advanced & Olympiad multi-step synthesis.', 'इस टॉपिक में <b>' + tHi + '</b> की पूरी अवधारणा—संरचनात्मक सिद्धांतों व क्रियाविधि से लेकर JEE Advanced व Olympiad बहु-चरणीय संश्लेषण तक—शामिल है।') + '</p>';
      out += '<h3>2. ' + L('Basic Concept — From Scratch', 'Basic Concept – बिल्कुल शुरुआत से') + '</h3>' + orig;
      out += '<div class="def-box"><b>📘 3. ' + L('Definition & Key Terms', 'Definition और महत्वपूर्ण Terms') + ':</b> ' + L(info.defEn, info.defHi) + '</div>';
      out += '<h3>4. ' + L('Physical Meaning — What Really Happens', 'Physical Meaning – असल में क्या हो रहा है') + '</h3><p>' + L(info.physEn, info.physHi) + '</p>';
      out += '<h3>5. ' + L('Types / Classification', 'सभी प्रकार (Types / Classification)') + '</h3><ul><li>' + L('Electronic, Steric, and Stereochemical classifications in ' + title + '.', title + ' में इलेक्ट्रॉनिक, त्रिविम और समावयवी वर्गीकरण।') + '</li></ul>';
      out += '<h3>6. ' + L('All Necessary Formulas', 'सभी जरूरी Formulas') + '</h3><div class="fbox">' + info.fx.map(function (f) { return '<div class="frow"><div class="fl">' + L(f[0], f[1]) + '</div><div class="fx">' + f[2] + '</div></div>'; }).join('') + '</div>';
      out += '<h3>7. ' + L('Formula Derivation — Step by Step', 'Formula की Derivation – Step by Step') + '</h3><ol><li>' + L(info.derivEn, info.derivHi) + '</li></ol>';
      out += '<h3>8. ' + L('Rules & Conditions', 'सभी नियम और Conditions') + '</h3><ul><li>' + L(info.rulesEn, info.rulesHi) + '</li></ul>';
      out += '<h3>9. ' + L('2D Diagrams & Graphs', '2D Diagrams और Graphs') + '</h3><p>' + L('Use the interactive VSEPR / structural diagram below.', 'नीचे दिए गए इंटरैक्टिव VSEPR / संरचना आरेख को देखें।') + '</p><div class="slot-2d"></div>';
      if (use3D) out += '<h3>10. ' + L('3D Model / Animation', '3D Model / Animation') + '</h3><p>' + L('Explore the interactive 3D molecular geometry / conformation model below.', 'नीचे दिए गए 3D आणविक ज्यामिति / संरूपण मॉडल को घुमाकर देखें।') + '</p><div class="slot-3d"></div>';
      out += '<h3>11. ' + L('Solved Examples — Easy to Hard', 'Solved Examples – आसान से कठिन') + '</h3><article class="ex"><div class="exh"><b>' + L('Hard Solved Example', 'कठिन हल किया गया उदाहरण') + '</b><span class="pill">JEE Advanced / Olympiad</span></div><div class="exq">' + L(info.qEn, info.qHi) + '</div><div class="sol-l">' + L('Solution', 'हल') + '</div><div class="exa">' + L(info.sEn, info.sHi) + '</div></article>';
      out += '<h3>12. ' + L('Question Solving Methods', 'अलग-अलग Question Solving Methods') + '</h3><ol><li>' + L('Determine hybridization/aromaticity/intermediate stability first, check for rearrangements, and trace stereochemistry.', 'पहले संकरण/एरोमैटिकता/मध्यवर्ती स्थायित्व जाँचें, फिर पुनर्विन्यास व त्रिविम रसायन तय करें।') + '</li></ol>';
      out += '<h3>13. ' + L('Special Cases & Short Tricks', 'Special Cases और Short Tricks') + '</h3><ul><li>' + L(info.trickEn, info.trickHi) + '</li></ul>';
      out += '<h3>14. ' + L('Common Mistakes & Conceptual Traps', 'Common Mistakes और Conceptual Traps') + '</h3><ul><li>' + L(info.trapEn, info.trapHi) + '</li></ul>';
      out += '<h3>15–17. ' + L('Practice Questions (Board + Level 1 Basic to Level 5 Mastery)', 'अभ्यास प्रश्न (Board + Level 1 से Level 5 Mastery तक)') + '</h3>';
      [['Level 1 · Basic', L('Determine hybridization, IUPAC name, or reagent product in ' + tEn + '.', tHi + ' में संकरण, IUPAC नाम या मुख्य उत्पाद बताएँ।'), L(info.fx[0][2], info.fx[0][2]), L(info.sEn, info.sHi)],
       ['Level 2 · Intermediate', L('Compare stability, acidity, or dipole moment in ' + tEn + '.', tHi + ' में स्थायित्व, अम्लीयता या द्विध्रुव आघूर्ण की तुलना करें।'), L(info.trickEn, info.trickHi), L(info.sEn, info.sHi)],
       ['Level 3 · JEE Main', L(info.qEn.replace(/^\[[^\]]+\]\s*/, ''), info.qHi.replace(/^\[[^\]]+\]\s*/, '')), L(info.rulesEn, info.rulesHi), L(info.sEn, info.sHi)],
       ['Level 4 · JEE Advanced', L(info.qEn, info.qHi), L(info.derivEn, info.derivHi), L(info.sEn, info.sHi)],
       ['Level 5 · Mastery', L('[Olympiad] Predict the stereochemical / rearranged major product in ' + tEn + '.', '[Olympiad] ' + tHi + ' में त्रिविम व पुनर्विन्यस्त मुख्य उत्पाद बताएँ।'), L(info.derivEn, info.derivHi), L(info.sEn, info.sHi)],
       ['Board Level', L('Write the mechanism and key equations of ' + tEn + '.', tHi + ' की क्रियाविधि व मुख्य समीकरण लिखें।'), L(info.defEn, info.defHi), L(info.derivEn, info.derivHi)]
      ].forEach(function (lv, qi) {
        out += '<article class="practice-question" data-level="' + lv[0] + '"><h4>' + L('Question ', 'प्रश्न ') + (qi + 1) + ' · ' + lv[0] + '</h4><p>' + lv[1] + '</p><details><summary>' + L('Reveal hint', 'संकेत देखें') + '</summary><p>' + lv[2] + '</p></details><details><summary>' + L('Reveal step-by-step solution', 'उत्तर व विधि देखें') + '</summary><p>' + lv[3] + '</p></details></article>';
      });
      out += '<h3>18. ' + L('Topic Summary & Revision Notes', 'Topic का Summary और Revision Notes') + '</h3><div class="good notes-only"><ul><li>' + L(info.defEn, info.defHi) + '</li><li><b>' + L('Key Rule:', 'मुख्य सूत्र:') + '</b> ' + info.fx[0][2] + '</li></ul></div></div>';
      return out;
    }

    var resolvedD3 = null;
    if (use3D) {
      if (window.VENU_D3 && window.VENU_D3[info.d3Key]) resolvedD3 = info.d3Key;
      else if (sec.d3 && window.VENU_D3 && window.VENU_D3[sec.d3]) resolvedD3 = sec.d3;
    }
    return { h: sec.h, dg: info.dgOverride || sec.dg || null, d3: resolvedD3 || sec.d3 || null, cap: sec.cap || { en: tEn, hi: tHi }, cap3: (use3D ? (sec.cap3 || sec.cap || { en: tEn, hi: tHi }) : null) || sec.cap3 || null, visualPlan: sec.visualPlan || null, photo: sec.photo || null, body: { en: buildBody(false), hi: buildBody(true) } };
  }

  CH.forEach(function (c) {
    if (TARGET_IDS.indexOf(c.id) !== -1 && Array.isArray(c.sections)) {
      c.sections = c.sections.map(upgradeSection);
    }
  });
})();
