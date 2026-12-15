// Class 11 Inorganic Chemistry Complete Upgrade (7 Chapters):
// Periodicity, Hydrogen, s-Block, p-Block, Metallurgy, Qualitative Analysis, Environmental Chemistry.
(function () {
  'use strict';
  var CH = window.VENU_CHAPTERS_DATA || [];
  var DG = window.VENU_DG || {};
  DG['fin_diborane'] = function(lang) {
    var hi = lang === 'hi';
    return '<svg viewBox="0 0 360 190" role="img" aria-label="'+(hi?'डाइबोरेन B₂H₆ की त्रिकेन्द्रीय द्विइलेक्ट्रॉन सेतु बंध संरचना':'Diborane B2H6 three-centre two-electron bridge bonding')+'"><line x1="105" y1="95" x2="255" y2="95" stroke="var(--chem)" stroke-width="3"/><circle cx="105" cy="95" r="19" fill="var(--chem-soft)" stroke="var(--chem)" stroke-width="2"/><circle cx="255" cy="95" r="19" fill="var(--chem-soft)" stroke="var(--chem)" stroke-width="2"/><text x="105" y="100" text-anchor="middle" font-size="15" font-weight="700" fill="var(--chem)">B</text><text x="255" y="100" text-anchor="middle" font-size="15" font-weight="700" fill="var(--chem)">B</text><g fill="var(--paper)" stroke="var(--hi)" stroke-width="1.8"><circle cx="105" cy="35" r="12"/><circle cx="105" cy="155" r="12"/><circle cx="255" cy="35" r="12"/><circle cx="255" cy="155" r="12"/><circle cx="180" cy="53" r="12"/><circle cx="180" cy="137" r="12"/></g><g font-size="11" font-weight="700" text-anchor="middle" fill="currentColor"><text x="105" y="39">H</text><text x="105" y="159">H</text><text x="255" y="39">H</text><text x="255" y="159">H</text><text x="180" y="57">H</text><text x="180" y="141">H</text></g><path d="M105 76L180 65L255 76M105 114L180 125L255 114" fill="none" stroke="var(--hi)" stroke-width="3" stroke-dasharray="5 3"/><text x="180" y="18" font-size="11" text-anchor="middle" font-weight="700" fill="var(--hi)">'+(hi?'दो सेतु H: 3-केंद्र–2-इलेक्ट्रॉन बंध':'Two bridging H: 3-centre–2-electron bonds')+'</text></svg>';
  };

  function cleanTitle(str) {
    return String(str || '').replace(/^\d+(?:\.\d+)*\.?\s*/, '').replace(/\s*—\s*अवधारणा$/, '').trim();
  }

  var BANK = [
    {
      re: /periodic|mendeleev|atomic radius|ionic|ionisation|ionization|electron gain|electronegativity|shielding|slater|diagonal|inert-pair|valency|oxide|hydration/i,
      defEn: '<b>Periodic Trends:</b> Across a period (L→R), Z_eff increases so Atomic Radius ↓, IE₁ ↑, EN ↑. Down a group, shells increase so Radius ↑, IE₁ ↓, EN ↓. <b>Slater’s Z_eff:</b> Z_eff = Z − σ.',
      defHi: '<b>आवर्त सारणी प्रवृत्तियाँ:</b> आवर्त में बाएँ से दाएँ Z_eff बढ़ता है ⇒ परमाणु त्रिज्या ↓, आयनन ऊर्जा ↑, विद्युतऋणात्मकता ↑। वर्ग में ऊपर से नीचे त्रिज्या ↑, IE ↓।',
      physEn: 'Half-filled (Be 2s², N 2p³) and full-filled (Ne 2p⁶) subshells have EXTRA exchange energy stability, causing IE₁(N) > IE₁(O) and IE₁(Be) > IE₁(B)!',
      physHi: 'अर्ध-पूरित (N: 2p³) व पूर्ण-पूरित (Be: 2s²) कक्षक अतिरिक्त स्थायी होते हैं, इसलिए IE₁(N) > IE₁(O) तथा IE₁(Be) > IE₁(B) होता है!',
      fx: [['Periodicity & Z_eff', 'आवर्तता मुख्य संबंध', 'Z_eff = Z − σ ; IE₁: Be > B, N > O ; EGE(−ve): Cl > F > Br > I ; EN(Pauling): F(4.0) > O(3.5) > N(3.0) ≈ Cl']],
      derivEn: 'By Coulomb’s attraction and shielding, higher Z_eff / r² binds valence electrons tighter, raising IE₁ and electronegativity.',
      derivHi: 'उच्च Z_eff / r² के कारण संयोजी इलेक्ट्रॉन नाभिक से अधिक मजबूती से बँधते हैं जिससे IE व EN बढ़ते हैं।',
      rulesEn: 'Electron Gain Enthalpy (magnitude) of 3rd period (Cl, S, P) is GREATER than 2nd period (F, O, N) because compact 2p orbitals suffer strong inter-electronic repulsion!',
      rulesHi: 'तीसरे आवर्त (Cl, S) की इलेक्ट्रॉन लब्धि एन्थैल्पी दूसरे आवर्त (F, O) से अधिक ऋणात्मक होती है क्योंकि छोटे 2p कक्षक में प्रतिकर्षण अधिक होता है!',
      trickEn: 'Inert Pair Effect (Groups 13–15): lower oxidation state (+1 in Tl, +2 in Pb, +3 in Bi) becomes MORE stable down the group due to poor shielding by d/f electrons!',
      trickHi: 'अक्रिय युग्म प्रभाव: नीचे जाने पर d/f कक्षकों के कम परिरक्षण से निम्न ऑक्सीकरण अवस्था (Tl⁺, Pb²⁺, Bi³⁺) अधिक स्थायी होती है!',
      trapEn: 'Saying Fluorine has the most negative electron gain enthalpy instead of Chlorine (Cl > F)!',
      trapHi: 'फ्लोरीन की इलेक्ट्रॉन बंधुता को क्लोरीन से अधिक मान लेना—सही क्रम Cl > F है!',
      qEn: '[JEE Adv] Arrange the following in increasing order of: (i) First Ionisation Enthalpy: B, C, N, O, F; and (ii) Ionic Radius: N³⁻, O²⁻, F⁻, Na⁺, Mg²⁺, Al³⁺.',
      qHi: '[JEE Adv] बढ़ते क्रम में सजाएँ: (i) प्रथम आयनन एन्थैल्पी: B, C, N, O, F; (ii) आयनिक त्रिज्या: N³⁻, O²⁻, F⁻, Na⁺, Mg²⁺, Al³⁺।',
      sEn: '(i) B < C < O < N < F (N > O due to stable half-filled 2p³). (ii) All are 10-e⁻ isoelectronic species; radius decreases as Z increases: Al³⁺ < Mg²⁺ < Na⁺ < F⁻ < O²⁻ < N³⁻.',
      sHi: '(i) B < C < O < N < F (N की 2p³ स्थिरता से O से अधिक)। (ii) समइलेक्ट्रॉनिक श्रेणी में Z बढ़ने पर त्रिज्या घटती है: Al³⁺ < Mg²⁺ < Na⁺ < F⁻ < O²⁻ < N³⁻।'
    },
    {
      re: /hydrogen|isotopes|hydrides|h2o2|peroxide|heavy water|s-block|alkali|alkaline|liquid ammonia|lithium|beryllium|p-block|borax|boric|diborane|silicones|silicates|zeolites|allotropes/i,
      defEn: '<b>Main-Group Chemistry:</b> H₂O₂ acts as both oxidising & reducing agent (10-volume H₂O₂ = 3.035% w/v, Molarity = V/11.2). <b>Diborane (B₂H₆):</b> Two 3c–2e banana bonds. <b>Alkali Metals in NH₃(l):</b> Blue, paramagnetic, conducting due to ammoniated e⁻.',
      defHi: '<b>मुख्य वर्ग रसायन:</b> H₂O₂ की आयतन सांद्रता = 11.2 × M। <b>डाइबोरेन (B₂H₆):</b> दो 3c–2e केला-बंध। <b>द्रव अमोनिया में क्षार धातु:</b> अमोनीकृत e⁻ के कारण नीला व अनुचुंबकीय विलयन।',
      physEn: 'Boric acid H₃BO₃ is a MONOBASIC Lewis acid (accepts OH⁻ from water to form [B(OH)₄]⁻ + H⁺), NOT a proton donor!',
      physHi: 'बोरिक अम्ल H₃BO₃ प्रोटॉन दाता नहीं बल्कि एकक्षारकीय लूइस अम्ल है जो जल से OH⁻ लेकर H⁺ मुक्त करता है!',
      fx: [['Main Group Key Facts', 'मुख्य वर्ग सूत्र', 'Vol strength H₂O₂ = 11.2 × M = 5.6 × N ; B₂H₆: 4(2c–2e) + 2(3c–2e) ; Borax bead: NaBO₂ + B₂O₃']],
      derivEn: '2H₂O₂ → 2H₂O + O₂: 2 mol (68 g) gives 22.4 L O₂ at STP ⇒ 1 M H₂O₂ gives 11.2 L O₂ per L = 11.2 volume!',
      derivHi: '2H₂O₂ → 2H₂O + O₂ से 1 मोल (1 L 1M) H₂O₂ 11.2 L O₂ देता है, अतः आयतन सामर्थ्य = 11.2 × M।',
      rulesEn: 'Li shows diagonal similarity with Mg (forms Li₂O, covalent LiCl, decomposes Li₂CO₃/LiNO₃ on heating), and Be with Al (amphoteric BeO/Al₂O₃, covalent chlorides).',
      rulesHi: 'Li–Mg तथा Be–Al विकर्ण संबंध दर्शाते हैं (BeO व Al₂O₃ उभयधर्मी होते हैं)।',
      trickEn: 'All alkali carbonates EXCEPT Li₂CO₃ are thermally stable; all nitrates EXCEPT LiNO₃ decompose to MNO₂ + ½O₂ (LiNO₃ gives Li₂O + 2NO₂ + ½O₂)!',
      trickHi: 'Li₂CO₃ को छोड़कर सभी क्षार कार्बोनेट तापीय स्थायी होते हैं; LiNO₃ गर्म करने पर NO₂ + O₂ देता है जबकि अन्य MNO₂ + O₂ देते हैं!',
      trapEn: 'Saying B₂H₆ is planar like C₂H₄—the two bridging H atoms lie ABOVE and BELOW the plane of the four terminal B–H bonds!',
      trapHi: 'B₂H₆ को समतलीय मान लेना—दो सेतु H परमाणु तल के ऊपर व नीचे स्थित होते हैं!',
      qEn: '[JEE Adv] Find the normality, molarity, and % (w/v) strength of a "22.4 volume" H₂O₂ solution, and explain the hybridisation and bridging bonds in B₂H₆.',
      qHi: '[JEE Adv] "22.4 आयतन" H₂O₂ विलयन की नॉर्मलता, मोलरता व % (w/v) ज्ञात करें, तथा B₂H₆ में संकरण व सेतु बंध समझाएँ।',
      sEn: 'M = 22.4 / 11.2 = 2 M. N = 2 × M = 4 N. Mass/L = 2 × 34 = 68 g/L = 6.8% (w/v). In B₂H₆, both B are sp³-hybridized with four 2c–2e terminal B–H bonds and two 3c–2e banana B–H–B bonds.',
      sHi: 'M = 22.4/11.2 = 2 M, N = 4 N, सांद्रता = 68 g/L = 6.8% (w/v)। B₂H₆ में B sp³ संकरित है (दो 3c–2e केला बंध)।'
    },
    {
      re: /metallurgy|ore|roasting|calcination|ellingham|cyanide|refining|qualitative|cation|anion|salt-analysis|environmental|smog|acid rain|ozone|green chemistry/i,
      defEn: '<b>Metallurgy:</b> Calcination (heat in absence of air for carbonates) vs Roasting (in air for sulphides). Ellingham (ΔG° vs T): lower line reduces upper oxide. <b>Qualitative Analysis:</b> Group I (dil. HCl: Pb²⁺, Ag⁺, Hg₂²⁺), II (H₂S/HCl), III (NH₄OH+NH₄Cl: Fe³⁺, Al³⁺, Cr³⁺), IV (H₂S/NH₄OH).',
      defHi: '<b>धातुकर्म:</b> निस्तापन (वायु अनुपस्थिति) बनाम भर्जन (वायु उपस्थिति)। एलिंघम आरेख में नीचे की धातु ऊपर वाले ऑक्साइड को अपचयित करती है। <b>गुणात्मक विश्लेषण:</b> समूह I–VI धनायन व ऋणायन परीक्षण।',
      physEn: 'In Ellingham diagram, C → CO line has NEGATIVE slope (ΔS > 0 as 2C + O₂ → 2CO), so above the intersection temperature C can reduce almost ANY metal oxide!',
      physHi: 'एलिंघम आरेख में C → CO रेखा की ढाल ऋणात्मक होती है, जिससे उच्च ताप पर कार्बन लगभग किसी भी धातु ऑक्साइड को अपचयित कर सकता है!',
      fx: [['Metallurgy & Salt Tests', 'धातुकर्म व लवण परीक्षण', 'ΔG° = ΔH° − TΔS° < 0 ; Brown ring: [Fe(H₂O)₅NO]²⁺ ; Chromyl chloride: CrO₂Cl₂ (red vapour)']],
      derivEn: 'In MacArthur-Forrest Cyanide process: 4Au + 8CN⁻ + 2H₂O + O₂ → 4[Au(CN)₂]⁻ + 4OH⁻, then Zn displaces Au.',
      derivHi: 'सायनाइड प्रक्रम में Au/Ag घुलनशील [M(CN)₂]⁻ संकुल बनाते हैं जिससे Zn द्वारा शुद्ध धातु विस्थापित होती है।',
      rulesEn: 'NH₄Cl is added BEFORE NH₄OH in Group III to suppress [OH⁻] via Common Ion Effect so only low-K_sp Group III hydroxides precipitate (not Group IV/Mg²⁺)!',
      rulesHi: 'समूह III में NH₄Cl सम-आयन प्रभाव से OH⁻ कम रखता है ताकि केवल Al(OH)₃, Fe(OH)₃, Cr(OH)₃ ही अवक्षेपित हों!',
      trickEn: 'Chromyl Chloride test (red vapours of CrO₂Cl₂ with K₂Cr₂O₇ + conc. H₂SO₄) is given by ionic chlorides (NaCl), NOT covalent chlorides (HgCl₂, AgCl, PbCl₂)!',
      trickHi: 'क्रोमिल क्लोराइड परीक्षण (लाल वाष्प CrO₂Cl₂) AgCl, HgCl₂, PbCl₂ जैसे सहसंयोजक क्लोराइड नहीं देते!',
      trapEn: 'Thinking Photochemical smog is reducing—Classical (London) smog is reducing (SO₂ + smoke), while Photochemical (Los Angeles) smog is OXIDISING (O₃, PAN, NO₂)!',
      trapHi: 'प्रकाश-रासायनिक धूमकुहरे को अपचायक मान लेना—लंदन धूमकुहरा अपचायक है जबकि प्रकाश-रासायनिक धूमकुहरा ऑक्सीकारक (O₃, PAN) होता है!',
      qEn: '[JEE Adv] Why is ZnS not precipitated in Group II (H₂S + dil. HCl), whereas CuS is precipitated, and why is ZnS precipitated in Group IV (H₂S + NH₄OH)?',
      qHi: '[JEE Adv] समूह II (H₂S + तनु HCl) में CuS अवक्षेपित होता है पर ZnS नहीं, जबकि समूह IV (H₂S + NH₄OH) में ZnS अवक्षेपित हो जाता है—क्यों?',
      sEn: 'K_sp(CuS) ≪ K_sp(ZnS). In Group II, HCl suppresses H₂S ionization (Common Ion Effect on H⁺) keeping [S²⁻] tiny—enough for IP > K_sp(CuS) but < K_sp(ZnS). In Group IV, OH⁻ removes H⁺, boosting [S²⁻] so IP > K_sp(ZnS).',
      sHi: 'HCl से सम-आयन प्रभाव के कारण [S²⁻] बहुत कम रहता है जो केवल कम K_sp वाले CuS को अवक्षेपित करता है; क्षारीय माध्यम में [S²⁻] बढ़कर ZnS को भी अवक्षेपित कर देता है।'
    }
  ];

  function matchBank(enTitle) {
    for (var i = 0; i < BANK.length; i++) if (BANK[i].re.test(enTitle)) return BANK[i];
    return BANK[0];
  }

  var TARGET_IDS = [
    'chemistry-periodicity', 'chemistry-hydrogen-advanced', 'chemistry-s-block-advanced',
    'chemistry-p-block-advanced', 'chemistry-metallurgy-advanced',
    'chemistry-qualitative-analysis-advanced', 'chemistry-environmental-advanced'
  ];

  function upgradeSection(sec) {
    if (!sec || !sec.h) return sec;
    var enH = sec.h.en || '', hiH = sec.h.hi || enH;
    if (/30 Hard Practice|Chapter practice exercise/i.test(enH)) return sec;
    var info = matchBank(enH), tEn = cleanTitle(enH), tHi = cleanTitle(hiH);
    var origEn = (sec.body && sec.body.en) || '', origHi = (sec.body && sec.body.hi) || origEn;

    function buildBody(isHi) {
      var L = function (e, h) { return isHi ? h : e; }, title = isHi ? tHi : tEn, orig = isHi ? origHi : origEn;
      var out = '<div class="part-topic" data-part-complete="1">';
      out += '<h3>1. ' + L('Introduction', 'Topic का परिचय (Introduction)') + '</h3><p>' + L('This Inorganic Chemistry topic covers <b>' + tEn + '</b> completely—from NCERT trends and exceptions to JEE Advanced reactions.', 'अकार्बनिक रसायन के इस टॉपिक <b>' + tHi + '</b> में आवर्त प्रवृत्तियों व अपवादों से लेकर JEE Advanced अभिक्रियाओं तक सब कुछ शामिल है।') + '</p>';
      out += '<h3>2. ' + L('Basic Concept — From Scratch', 'Basic Concept – बिल्कुल शुरुआत से') + '</h3>' + orig;
      out += '<div class="def-box"><b>📘 3. ' + L('Definition & Key Terms', 'Definition और महत्वपूर्ण Terms') + ':</b> ' + L(info.defEn, info.defHi) + '</div>';
      out += '<h3>4. ' + L('Physical Meaning — What Really Happens', 'Physical Meaning – असल में क्या हो रहा है') + '</h3><p>' + L(info.physEn, info.physHi) + '</p>';
      out += '<h3>5. ' + L('Types / Classification', 'सभी प्रकार (Types / Classification)') + '</h3><ul><li>' + L('Periodic Blocks, Exception Pairs, and Reactivity trends in ' + title + '.', title + ' में ब्लॉक वर्गीकरण, अपवाद युग्म और क्रियाशीलता क्रम।') + '</li></ul>';
      out += '<h3>6. ' + L('All Necessary Formulas', 'सभी जरूरी Formulas') + '</h3><div class="fbox">' + info.fx.map(function (f) { return '<div class="frow"><div class="fl">' + L(f[0], f[1]) + '</div><div class="fx">' + f[2] + '</div></div>'; }).join('') + '</div>';
      out += '<h3>7. ' + L('Formula Derivation — Step by Step', 'Formula की Derivation – Step by Step') + '</h3><ol><li>' + L(info.derivEn, info.derivHi) + '</li></ol>';
      out += '<h3>8. ' + L('Rules & Conditions', 'सभी नियम और Conditions') + '</h3><ul><li>' + L(info.rulesEn, info.rulesHi) + '</li></ul>';
      out += '<h3>9. ' + L('2D Diagrams & Graphs', '2D Diagrams और Graphs') + '</h3><p>' + L('Refer to the labelled 2D periodic / reaction diagram below.', 'नीचे दिए गए 2D आवर्त / अभिक्रिया आरेख को देखें।') + '</p><div class="slot-2d"></div>';
      out += '<h3>11. ' + L('Solved Examples — Easy to Hard', 'Solved Examples – आसान से कठिन') + '</h3><article class="ex"><div class="exh"><b>' + L('Hard Solved Example', 'कठिन हल किया गया उदाहरण') + '</b><span class="pill">JEE Advanced / Olympiad</span></div><div class="exq">' + L(info.qEn, info.qHi) + '</div><div class="sol-l">' + L('Solution', 'हल') + '</div><div class="exa">' + L(info.sEn, info.sHi) + '</div></article>';
      out += '<h3>12. ' + L('Question Solving Methods', 'अलग-अलग Question Solving Methods') + '</h3><ol><li>' + L('Check electronic configuration (half/full-filled stability), shielding, and inert-pair/diagonal exceptions first.', 'पहले इलेक्ट्रॉनिक विन्यास, परिरक्षण प्रभाव और अक्रिय-युग्म/विकर्ण अपवाद जाँचें।') + '</li></ol>';
      out += '<h3>13. ' + L('Special Cases & Short Tricks', 'Special Cases और Short Tricks') + '</h3><ul><li>' + L(info.trickEn, info.trickHi) + '</li></ul>';
      out += '<h3>14. ' + L('Common Mistakes & Conceptual Traps', 'Common Mistakes और Conceptual Traps') + '</h3><ul><li>' + L(info.trapEn, info.trapHi) + '</li></ul>';
      out += '<h3>15–17. ' + L('Practice Questions (Board + Level 1 Basic to Level 5 Mastery)', 'अभ्यास प्रश्न (Board + Level 1 से Level 5 Mastery तक)') + '</h3>';
      [['Level 1 · Basic', L('Identify the periodic trend or reagent role in ' + tEn + '.', tHi + ' में आवर्त प्रवृत्ति या अभिकर्मक की भूमिका पहचानें।'), L(info.fx[0][2], info.fx[0][2]), L(info.sEn, info.sHi)],
       ['Level 2 · Intermediate', L('Order the given species by IE, radius, or solubility in ' + tEn + '.', tHi + ' में आयनन ऊर्जा, त्रिज्या या विलेयता का क्रम लिखें।'), L(info.trickEn, info.trickHi), L(info.sEn, info.sHi)],
       ['Level 3 · JEE Main', L(info.qEn.replace(/^\[[^\]]+\]\s*/, ''), info.qHi.replace(/^\[[^\]]+\]\s*/, '')), L(info.rulesEn, info.rulesHi), L(info.sEn, info.sHi)],
       ['Level 4 · JEE Advanced', L(info.qEn, info.qHi), L(info.derivEn, info.derivHi), L(info.sEn, info.sHi)],
       ['Level 5 · Mastery', L('[Olympiad] Predict the anomalous reaction product or Ellingham/K_sp threshold in ' + tEn + '.', '[Olympiad] ' + tHi + ' में असामान्य उत्पाद या एलिंघम/K_sp सीमा बताएँ।'), L(info.derivEn, info.derivHi), L(info.sEn, info.sHi)],
       ['Board Level', L('Explain the key concept and chemical equations of ' + tEn + '.', tHi + ' की मुख्य अवधारणा व रासायनिक समीकरण लिखें।'), L(info.defEn, info.defHi), L(info.derivEn, info.derivHi)]
      ].forEach(function (lv, qi) {
        out += '<article class="practice-question" data-level="' + lv[0] + '"><h4>' + L('Question ', 'प्रश्न ') + (qi + 1) + ' · ' + lv[0] + '</h4><p>' + lv[1] + '</p><details><summary>' + L('Reveal hint', 'संकेत देखें') + '</summary><p>' + lv[2] + '</p></details><details><summary>' + L('Reveal step-by-step solution', 'उत्तर व विधि देखें') + '</summary><p>' + lv[3] + '</p></details></article>';
      });
      out += '<h3>18. ' + L('Topic Summary & Revision Notes', 'Topic का Summary और Revision Notes') + '</h3><div class="good notes-only"><ul><li>' + L(info.defEn, info.defHi) + '</li><li><b>' + L('Key Rule:', 'मुख्य नियम:') + '</b> ' + info.fx[0][2] + '</li></ul></div></div>';
      return out;
    }

    return { h: sec.h, dg: sec.dg || null, d3: sec.d3 || null, cap: sec.cap || { en: tEn, hi: tHi }, cap3: sec.cap3 || null, visualPlan: sec.visualPlan || null, photo: sec.photo || null, body: { en: buildBody(false), hi: buildBody(true) } };
  }

  CH.forEach(function (c) {
    if (TARGET_IDS.indexOf(c.id) !== -1 && Array.isArray(c.sections)) {
      c.sections = c.sections.map(upgradeSection);
    }
  });
})();
