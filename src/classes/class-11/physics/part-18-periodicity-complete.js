// Part 18 Complete Upgrade: Class 11 Chemistry — Chapter 3: Classification of Elements and Periodicity
(function () {
  'use strict';
  var CH = window.VENU_CHAPTERS_DATA || [];
  var DG = window.VENU_DG || {};
  DG['chem3_per_i2d'] = '<div class="i2d" data-i2d="periodic_2d"></div>';

  function cleanTitle(str) {
    return String(str || '').replace(/^\d+(?:\.\d+)*\.?\s*/, '').replace(/\s*—\s*अवधारणा$/, '').trim();
  }

  var BANK = [
    {
      re: /Historical|Mendeleev|Modern table|Ionic configuration|Modern periodic law|Nomenclature|Blocks|s-block|p-block|d-block|f-block/i,
      dgOverride: 'chem3_per_i2d',
      defEn: '<b>Modern Periodic Law (Moseley):</b> Physical & chemical properties are periodic functions of ATOMIC NUMBER (Z). <b>IUPAC Naming (Z > 100):</b> 0=nil, 1=un, 2=bi, 3=tri, 4=quad, 5=pent, 6=hex, 7=sept, 8=oct, 9=enn + "-ium".',
      defHi: '<b>आधुनिक आवर्त नियम (मोज़ले):</b> तत्वों के गुण उनके परमाणु क्रमांक (Z) के आवर्ती फलन होते हैं। <b>Z > 100 नामकरण:</b> 0=nil, 1=un, 2=bi, 3=tri, 4=quad, 5=pent, 6=hex, 7=sept, 8=oct, 9=enn + "-ium"।',
      physEn: 'Period number = highest principal quantum number (n) of valence shell; Block (s, p, d, f) = subshell receiving the LAST differentiating electron!',
      physHi: 'आवर्त संख्या = संयोजी कोश का अधिकतम मुख्य क्वांटम संख्या n; ब्लॉक = अंतिम इलेक्ट्रॉन ग्रहण करने वाला उपकोश!',
      fx: [['Periodic Position & Slater', 'आवर्त सारणी व परिरक्षण', 'Z_eff = Z − σ ; Group(s)=ns^x ; Group(p)=12+np^x ; Group(d)=ns+(n−1)d']],
      derivEn: 'Moseley’s X-ray law √ν = a(Z − b) proved atomic number Z, not atomic mass A, governs periodicity.',
      derivHi: 'मोज़ले के नियम √ν = a(Z − b) ने सिद्ध किया कि परमाणु क्रमांक Z ही मूल आवर्ती गुण है।',
      rulesEn: 'All f-block elements (Lanthanoids 58–71, Actinoids 90–103) belong strictly to Group 3!',
      rulesHi: 'सभी f-ब्लॉक तत्व (लैंथेनॉयड 58–71 व ऐक्टिनॉयड 90–103) समूह 3 में आते हैं!',
      trickEn: 'Magic numbers of periods: 2, 8, 8, 18, 18, 32, 32. Add these to find the next element in the same group!',
      trickHi: 'जादुई संख्याएँ 2, 8, 8, 18, 18, 32 जोड़कर किसी भी समूह के अगले तत्व का Z तुरंत निकालें!',
      trapEn: 'Placing Helium (1s²) in Group 2 because it ends in s²—it is a noble gas in Group 18!',
      trapHi: 'हीलियम (1s²) को s² देखकर समूह 2 में मान लेना—यह समूह 18 की अक्रिय गैस है!',
      qEn: '[JEE Adv] Find the period, group, and block of the element with Z = 114, and write its IUPAC systematic name.',
      qHi: '[JEE Adv] Z = 114 वाले तत्व का आवर्त, समूह, ब्लॉक और IUPAC नाम लिखें।',
      sEn: '114: [Rn] 5f¹⁴ 6d¹⁰ 7s² 7p². Highest n = 7 ⇒ Period 7; last e⁻ in 7p ⇒ p-block; Group = 12 + 2 = 14 (Carbon family). IUPAC name: Ununquadium (Uuq; modern Flerovium).',
      sHi: 'विन्यास [Rn]5f¹⁴6d¹⁰7s²7p²: आवर्त = 7, ब्लॉक = p, समूह = 14, IUPAC नाम = अनअनक्वाडियम (Ununquadium)।'
    },
    {
      re: /Slater|shielding|Lanthanide contraction|Relativistic|Atomic radi|Ionic radi|Isoelectronic|Covalent|Van der Waals/i,
      dgOverride: 'chem3_per_i2d',
      defEn: '<b>Effective Nuclear Charge:</b> Z_eff = Z − σ (Slater’s rules). <b>Radius Order:</b> Van der Waals > Metallic > Covalent; Anion > Neutral > Cation. <b>Isoelectronic:</b> Radius ∝ 1 / Z (e.g., N³⁻ > O²⁻ > F⁻ > Na⁺ > Mg²⁺ > Al³⁺).',
      defHi: '<b>प्रभावी नाभिकीय आवेश:</b> Z_eff = Z − σ। <b>त्रिज्या क्रम:</b> वान डर वाल्स > धात्विक > सहसंयोजक; ऋणायन > उदासीन > धनायन। <b>समइलेक्ट्रॉनिक:</b> त्रिज्या ∝ 1/Z।',
      physEn: 'Lanthanide contraction (poor shielding by 4f¹⁴ electrons) makes 4d and 5d transition metals (like Zr & Hf, Nb & Ta) have nearly IDENTICAL atomic radii!',
      physHi: '4f इलेक्ट्रॉनों के दुर्बल परिरक्षण (लैंथेनॉयड संकुचन) के कारण 4d व 5d श्रेणी के तत्वों (जैसे Zr व Hf) की त्रिज्या लगभग बराबर हो जाती है!',
      fx: [['Shielding & Radii', 'परिरक्षण व त्रिज्या सूत्र', 'Z_eff = Z − σ ; Isoelectronic: r ∝ 1/Z ; Covalent: r_A + r_B − 0.09|χ_A − χ_B|']],
      derivEn: 'In isoelectronic series (same electron count, same shielding σ), increasing Z raises Z_eff, pulling shells inward so r shrinks monotonically.',
      derivHi: 'समइलेक्ट्रॉनिक श्रेणी में Z बढ़ने से Z_eff बढ़ता है और त्रिज्या घटती है।',
      rulesEn: 'In Group 13, Ga < Al in atomic radius due to poor 3d¹⁰ shielding (d-block contraction)!',
      rulesHi: 'समूह 13 में 3d¹⁰ के दुर्बल परिरक्षण के कारण Ga की त्रिज्या Al से कम होती है (B < Ga < Al < In < Tl)!',
      trickEn: 'Noble gases have the LARGEST radius in their period because only Van der Waals radius (not covalent) is measured for them!',
      trickHi: 'अक्रिय गैसों की त्रिज्या अपने आवर्त में सबसे बड़ी मानी जाती है क्योंकि उनकी वान डर वाल्स त्रिज्या मापी जाती है!',
      trapEn: 'Saying atomic radius increases smoothly from B to Tl in Group 13—Ga is smaller than Al!',
      trapHi: 'समूह 13 में B < Al < Ga मान लेना—सही क्रम B < Ga < Al है!',
      qEn: '[JEE Adv] Arrange the following in decreasing order of radius: O²⁻, F⁻, Na⁺, Mg²⁺, Al³⁺, and explain why Zr (4d) and Hf (5d) have almost identical radii.',
      qHi: '[JEE Adv] O²⁻, F⁻, Na⁺, Mg²⁺, Al³⁺ को घटती त्रिज्या के क्रम में सजाएँ तथा बताएँ कि Zr व Hf की त्रिज्या लगभग समान क्यों होती है।',
      sEn: 'All have 10 e⁻ (isoelectronic): O²⁻ (Z=8) > F⁻ (9) > Na⁺ (11) > Mg²⁺ (12) > Al³⁺ (13). Zr (160 pm) ≈ Hf (159 pm) due to Lanthanide Contraction (14 poorly shielding 4f electrons before Hf).',
      sHi: 'समइलेक्ट्रॉनिक श्रेणी में Z बढ़ने पर त्रिज्या घटती है: O²⁻ > F⁻ > Na⁺ > Mg²⁺ > Al³⁺। Zr ≈ Hf लैंथेनॉयड संकुचन (4f का दुर्बल परिरक्षण) के कारण होता है।'
    },
    {
      re: /Half-filled|Chlorine-fluorine|Inert-pair|Acidic and basic|Diagonal|Hybridisation effect|Ionisation|Electron gain|Electronegativity|Valency/i,
      dgOverride: 'chem3_per_i2d',
      defEn: '<b>Ionisation Enthalpy (IE):</b> Energy to remove e⁻ from isolated gaseous atom (always endothermic). Period 2 exception: Be > B (2s² penetration), N > O (2p³ half-filled). <b>Electron Gain Enthalpy (Δ_eg H):</b> Cl > F and S > O in magnitude (small 2p repulsion in F/O). <b>Electronegativity:</b> Mulliken χ_M = (IE + EA)/2; Pauling χ_P = χ_M / 2.8 (in eV).',
      defHi: '<b>आयनन एन्थैल्पी (IE):</b> Be > B तथा N > O अपवाद। <b>इलेक्ट्रॉन लब्धि एन्थैल्पी:</b> |Δ_eg H| में Cl > F व S > O (2p में प्रतिकर्षण)। <b>विद्युतऋणात्मकता:</b> पॉलिंग में F (4.0) सर्वाधिक।',
      physEn: 'Inert-pair effect makes lower oxidation states (+1 in Tl, +2 in Pb, +3 in Bi) MORE stable down Groups 13–15 because poor d/f shielding pulls ns² tightly!',
      physHi: 'अक्रिय युग्म प्रभाव के कारण वर्ग 13–15 में नीचे जाने पर निम्न ऑक्सीकरण अवस्थाएँ (जैसे Tl⁺, Pb²⁺, Bi³⁺) अधिक स्थायी होती हैं!',
      fx: [['IE, EGE, EN & Oxides', 'आवर्ती गुण सूत्र', 'χ_P = (IE + EA)/5.6 (eV) ; IE₂(Na) ≫ IE₁(Na) ; Acidic oxides: non-metals ; Amphoteric: ZnO, Al₂O₃, BeO, SnO₂, PbO₂']],
      derivEn: 'Across a period Z_eff rises so IE rises, except Be(2s²) > B(2p¹) (s penetrates closer to nucleus) and N(2p³) > O(2p⁴) (half-filled exchange stability).',
      derivHi: 'Be(2s²) के अधिक वेधन से Be > B और N(2p³) की अर्ध-पूरित सममिति से N > O होता है।',
      rulesEn: 'Second electron gain enthalpy (e.g., O⁻ + e⁻ → O²⁻) is ALWAYS ENDOTHERMIC (+ΔH) due to electrostatic repulsion!',
      rulesHi: 'द्वितीय इलेक्ट्रॉन लब्धि एन्थैल्पी (जैसे O⁻ → O²⁻) हमेशा ऊष्माशोषी (+ΔH) होती है!',
      trickEn: 'Amphoteric oxides memory trick: "Zn, Be, Al, Sn, Pb, Cr(III), Ga" (BeO, Al₂O₃, ZnO, Ga₂O₃, SnO/SnO₂, PbO/PbO₂)! Neutral oxides: CO, NO, N₂O.',
      trickHi: 'उभयधर्मी ऑक्साइड ट्रिक: ZnO, Al₂O₃, BeO, SnO₂, PbO₂; उदासीन ऑक्साइड: CO, NO, N₂O!',
      trapEn: 'Saying Fluorine has higher negative electron gain enthalpy than Chlorine—Chlorine has the HIGHEST negative Δ_eg H in the entire periodic table!',
      trapHi: 'फ्लोरीन की इलेक्ट्रॉन लब्धि एन्थैल्पी को क्लोरीन से अधिक मान लेना—पूरे आवर्त सारणी में Cl का मान सर्वाधिक ऋणात्मक है!',
      qEn: '[JEE Adv] Successive ionisation enthalpies (in kJ/mol) of an element X are: IE₁ = 577, IE₂ = 1816, IE₃ = 2745, IE₄ = 11577, IE₅ = 14842. Identify its group, valence electrons, and the formula of its oxide.',
      qHi: '[JEE Adv] किसी तत्व X की क्रमिक आयनन एन्थैल्पी (kJ/mol) 577, 1816, 2745, 11577, 14842 हैं। इसके संयोजी इलेक्ट्रॉन, समूह और ऑक्साइड का सूत्र लिखें।',
      sEn: 'Huge jump occurs between IE₃ (2745) and IE₄ (11577), meaning removing the 4th e⁻ breaks a stable noble-gas core! Thus X has 3 valence electrons (Group 13, e.g., Al) and forms oxide X₂O₃.',
      sHi: 'IE₃ (2745) से IE₄ (11577) में विशाल उछाल बताता है कि संयोजी इलेक्ट्रॉन = 3 (समूह 13, जैसे Al) और ऑक्साइड = X₂O₃।'
    }
  ];

  function matchBank(enTitle) {
    for (var i = 0; i < BANK.length; i++) if (BANK[i].re.test(enTitle)) return BANK[i];
    return BANK[2];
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
      out += '<h3>1. ' + L('Introduction', 'Topic का परिचय (Introduction)') + '</h3><p>' + L('This topic covers <b>' + tEn + '</b> completely—from periodic trends and Slater Z_eff to JEE Advanced exceptions.', 'इस टॉपिक में <b>' + tHi + '</b> की पूरी अवधारणा—आवर्ती प्रवृत्तियों व स्लेटर Z_eff से लेकर JEE Advanced अपवादों तक—शामिल है।') + '</p>';
      out += '<h3>2. ' + L('Basic Concept — From Scratch', 'Basic Concept – बिल्कुल शुरुआत से') + '</h3>' + orig;
      out += '<div class="def-box"><b>📘 3. ' + L('Definition & Key Terms', 'Definition और महत्वपूर्ण Terms') + ':</b> ' + L(info.defEn, info.defHi) + '</div>';
      out += '<h3>4. ' + L('Physical Meaning — What Really Happens', 'Physical Meaning – असल में क्या हो रहा है') + '</h3><p>' + L(info.physEn, info.physHi) + '</p>';
      out += '<h3>5. ' + L('Types / Classification', 'सभी प्रकार (Types / Classification)') + '</h3><ul><li>' + L('s, p, d, f-block trends and Group vs Period anomalies in ' + title + '.', title + ' में s, p, d, f ब्लॉक प्रवृत्तियाँ और आवर्त/वर्ग अपवाद।') + '</li></ul>';
      out += '<h3>6. ' + L('All Necessary Formulas', 'सभी जरूरी Formulas') + '</h3><div class="fbox">' + info.fx.map(function (f) { return '<div class="frow"><div class="fl">' + L(f[0], f[1]) + '</div><div class="fx">' + f[2] + '</div></div>'; }).join('') + '</div>';
      out += '<h3>7. ' + L('Formula Derivation — Step by Step', 'Formula की Derivation – Step by Step') + '</h3><ol><li>' + L(info.derivEn, info.derivHi) + '</li></ol>';
      out += '<h3>8. ' + L('Rules & Conditions', 'सभी नियम और Conditions') + '</h3><ul><li>' + L(info.rulesEn, info.rulesHi) + '</li></ul>';
      out += '<h3>9. ' + L('2D Diagrams & Graphs', '2D Diagrams और Graphs') + '</h3><p>' + L('Use the interactive Period 2 Z_eff & Ionisation Energy trend graph below.', 'नीचे दिए गए आवर्त-2 Z_eff व आयनन ऊर्जा ग्राफ़ में तत्व बदलकर अपवाद देखें।') + '</p><div class="slot-2d"></div>';
      out += '<h3>11. ' + L('Solved Examples — Easy to Hard', 'Solved Examples – आसान से कठिन') + '</h3><article class="ex"><div class="exh"><b>' + L('Hard Solved Example', 'कठिन हल किया गया उदाहरण') + '</b><span class="pill">JEE Advanced / Olympiad</span></div><div class="exq">' + L(info.qEn, info.qHi) + '</div><div class="sol-l">' + L('Solution', 'हल') + '</div><div class="exa">' + L(info.sEn, info.sHi) + '</div></article>';
      out += '<h3>12. ' + L('Question Solving Methods', 'अलग-अलग Question Solving Methods') + '</h3><ol><li>' + L('Write electronic configuration first, check Z_eff and subshell penetration/half-filled stability, then compare trends.', 'पहले इलेक्ट्रॉनिक विन्यास लिखें, Z_eff व वेधन/अर्ध-पूरित स्थायित्व जाँचें, फिर क्रम तय करें।') + '</li></ol>';
      out += '<h3>13. ' + L('Special Cases & Short Tricks', 'Special Cases और Short Tricks') + '</h3><ul><li>' + L(info.trickEn, info.trickHi) + '</li></ul>';
      out += '<h3>14. ' + L('Common Mistakes & Conceptual Traps', 'Common Mistakes और Conceptual Traps') + '</h3><ul><li>' + L(info.trapEn, info.trapHi) + '</li></ul>';
      out += '<h3>15–17. ' + L('Practice Questions (Board + Level 1 Basic to Level 5 Mastery)', 'अभ्यास प्रश्न (Board + Level 1 से Level 5 Mastery तक)') + '</h3>';
      
  function getHardLevels(enTitle, hiTitle, info) {
    var t = enTitle || '';
    var q4En = info.qEn, q4Hi = info.qHi, s4En = info.sEn, s4Hi = info.sHi;
    var fx0 = (info.fx && info.fx[0] && info.fx[0][2]) || '';
    var dEn = info.defEn || '', dHi = info.defHi || '';
    var drEn = info.derivEn || info.physEn || '', drHi = info.derivHi || info.physHi || '';
    var trEn = info.trickEn || info.physEn || '', trHi = info.trickHi || info.physHi || '';

    // Topic-specific concrete Level 1, Level 2, Level 3, Level 5 questions
    var l1En, l1Hi, l1hEn, l1hHi, l1sEn, l1sHi;
    var l2En, l2Hi, l2hEn, l2hHi, l2sEn, l2sHi;
    var l3En, l3Hi, l3hEn, l3hHi, l3sEn, l3sHi;
    var l5En, l5Hi, l5hEn, l5hHi, l5sEn, l5sHi;

    if (/unit|dimension|measurement|vernier|screw|error|significant|parsec|parallax/i.test(t)) {
      l1En = 'Convert 18 km/h into m/s and express 1 N in CGS units (dyne) using dimensional conversion.';
      l1Hi = '18 km/h को m/s में बदलें तथा विमीय विश्लेषण से 1 N को CGS मात्रक (डाइन) में व्यक्त करें।';
      l1hEn = 'Use 1 km/h = 5/18 m/s and [F] = [M L T⁻²].';
      l1hHi = '1 km/h = 5/18 m/s तथा [F] = [M L T⁻²] का उपयोग करें।';
      l1sEn = '18 × (5/18) = 5 m/s. 1 N = (10³ g)(10² cm)(1 s)⁻² = 10⁵ dyne.';
      l1sHi = '18 × (5/18) = 5 m/s। 1 N = 10³ g × 10² cm × s⁻² = 10⁵ dyne।';

      l2En = 'If force F, velocity v, and time T are taken as fundamental quantities, find the dimensional formula of Mass and Energy.';
      l2Hi = 'यदि बल F, वेग v और समय T को मूल राशियाँ मानें, तो द्रव्यमान और ऊर्जा का विमीय सूत्र ज्ञात करें।';
      l2hEn = 'Use F = m a = m (v/T) and Energy = F × (v T).';
      l2hHi = 'F = m(v/T) और ऊर्जा = F × (vT) का प्रयोग करें।';
      l2sEn = '[M] = [F T v⁻¹] = [F¹ v⁻¹ T¹]. [Energy] = [F × distance] = [F v T].';
      l2sHi = '[M] = [F¹ v⁻¹ T¹] तथा [ऊर्जा] = [F v T]।';

      l3En = '[JEE Main] A physical quantity P = a³ b² / (√c d) has percentage errors in a, b, c, d as 1%, 3%, 4%, and 2% respectively. Find the maximum percentage error in P.';
      l3Hi = '[JEE Main] भौतिक राशि P = a³ b² / (√c d) में a, b, c, d की प्रतिशत त्रुटियाँ क्रमशः 1%, 3%, 4% और 2% हैं। P में अधिकतम प्रतिशत त्रुटि ज्ञात करें।';
      l3hEn = 'ΔP/P = 3(Δa/a) + 2(Δb/b) + ½(Δc/c) + (Δd/d).';
      l3hHi = 'ΔP/P = 3(Δa/a) + 2(Δb/b) + ½(Δc/c) + (Δd/d)।';
      l3sEn = '% error = 3(1%) + 2(3%) + ½(4%) + 2% = 3 + 6 + 2 + 2 = 13%.';
      l3sHi = 'अधिकतम त्रुटि = 3(1) + 2(3) + ½(4) + 2 = 13%।';

      l5En = '[Olympiad] Using dimensional analysis, show how the speed v of surface water waves of wavelength λ depends on density ρ, gravity g, and surface tension T in the two limiting cases: (i) gravity waves (λ large) and (ii) capillary ripples (λ small).';
      l5Hi = '[Olympiad] विमीय विश्लेषण से सिद्ध करें कि λ तरंगदैर्घ्य की जल तरंगों की चाल v किस प्रकार (i) गुरुत्वीय तरंगों (बड़ा λ) और (ii) केशिका तरंगों (छोटा λ) में ρ, g व पृष्ठ तनाव T पर निर्भर करती है।';
      l5hEn = 'Equate [L T⁻¹] to [g]^a [λ]^b for gravity waves, and [T]^a [ρ]^b [λ]^c for ripples.';
      l5hHi = 'गुरुत्वीय तरंग में [L T⁻¹] = [g]^a[λ]^b तथा केशिका में [T]^a[ρ]^b[λ]^c रखें।';
      l5sEn = '(i) v_grav ∝ √(g λ) (independent of ρ). (ii) Since [T] = [M T⁻²], v_cap ∝ √(T / (ρ λ)).';
      l5sHi = '(i) v_grav ∝ √(g λ)। (ii) [T] = [M T⁻²] से v_cap ∝ √(T / (ρ λ))।';
    } else if (/straight line|kinematic|free fall|relative motion|displacement|velocity|acceleration/i.test(t)) {
      l1En = 'A particle moves 30 m east in 4 s and then 40 m north in 6 s. Find its average speed and magnitude of average velocity.';
      l1Hi = 'एक कण 4 s में 30 m पूर्व और फिर 6 s में 40 m उत्तर चलता है। औसत चाल और औसत वेग का परिमाण ज्ञात करें।';
      l1hEn = 'Total distance = 30 + 40; net displacement = √(30² + 40²).';
      l1hHi = 'कुल दूरी = 30 + 40; नेट विस्थापन = √(30² + 40²)।';
      l1sEn = 'Average speed = 70/10 = 7 m/s. Displacement = 50 m ⇒ |v_avg| = 50/10 = 5 m/s.';
      l1sHi = 'औसत चाल = 70/10 = 7 m/s। विस्थापन = 50 m ⇒ |औसत वेग| = 50/10 = 5 m/s।';

      l2En = 'A car accelerates uniformly from rest at 2 m/s² for 5 s, moves at constant speed for 10 s, and decelerates uniformly to rest in 5 s. Find the total distance covered using the v–t graph.';
      l2Hi = 'एक कार विराम से 2 m/s² से 5 s तक त्वरित होती है, 10 s नियत वेग से चलती है और 5 s में रुकती है। v–t ग्राफ़ से कुल दूरी ज्ञात करें।';
      l2hEn = 'Peak velocity v_max = a t = 10 m/s; area of trapezium = ½(b₁ + b₂)h.';
      l2hHi = 'अधिकतम वेग v = 10 m/s; समलंब चतुर्भुज का क्षेत्रफल = ½(b₁ + b₂)h।';
      l2sEn = 'v_max = 2 × 5 = 10 m/s. Total time = 20 s, flat top = 10 s ⇒ Distance = ½(20 + 10) × 10 = 150 m.';
      l2sHi = 'अधिकतम वेग 10 m/s; कुल दूरी = ½(20 + 10) × 10 = 150 m।';

      l3En = '[JEE Main] A body starts from rest with uniform acceleration a. Find the ratio of distances travelled in the 1st, 2nd, and 3rd seconds, and its speed after travelling distance S.';
      l3Hi = '[JEE Main] विराम से नियत त्वरण a से चलती वस्तु द्वारा पहले, दूसरे व तीसरे सेकंड में तय दूरियों का अनुपात और S दूरी के बाद चाल ज्ञात करें।';
      l3hEn = 'Use s_n = u + ½a(2n − 1) and v² = 2aS.';
      l3hHi = 's_n = u + ½a(2n − 1) और v² = 2aS का उपयोग करें।';
      l3sEn = 's₁ : s₂ : s₃ = 1 : 3 : 5 (Galileo’s odd number law). Speed after distance S is v = √(2aS).';
      l3sHi = 's₁ : s₂ : s₃ = 1 : 3 : 5 (गैलीलियो नियम) तथा S दूरी के बाद चाल v = √(2aS)।';

      l5En = '[Olympiad] A particle moves along x-axis with acceleration a = −k x³ (k > 0) starting from x = x₀ with speed v₀. Find the minimum value of v₀ for which the particle reaches the origin x = 0, and find the time taken if v₀ equals this critical value? (Note: for outward motion with a = +k/x³, the escape condition is v₀² ≥ k/x₀².) Solve for a = −β v²: express v(x) and show x → ∞ as t → ∞.';
      l5Hi = '[Olympiad] यदि x-अक्ष पर चलते कण का मंदन a = −β v² (β > 0) है और प्रारंभिक वेग v₀ (x=0 पर) है, तो v(x) ज्ञात करें और सिद्ध करें कि t → ∞ पर कण अनंत दूरी तय करेगा।';
      l5hEn = 'Write a = v (dv/dx) = −β v² and also dv/dt = −β v².';
      l5hHi = 'a = v(dv/dx) = −β v² तथा dv/dt = −β v² को समाकलित करें।';
      l5sEn = 'dv/v = −β dx ⇒ v(x) = v₀ e^{−βx}. Meanwhile dv/v² = −β dt ⇒ 1/v − 1/v₀ = βt ⇒ v(t) = v₀ / (1 + β v₀ t), integrating dx/dt gives x(t) = (1/β) ln(1 + β v₀ t) → ∞ as t → ∞!';
      l5sHi = 'v(x) = v₀ e^{−βx} तथा dv/dt से v(t) = v₀/(1 + βv₀t) ⇒ x(t) = (1/β) ln(1 + βv₀t) → ∞ जब t → ∞!';
    } else if (/vector|projectile|plane|dot|cross|rain|boat|river|circular|trajectory|inclined/i.test(t)) {
      l1En = 'Two forces of 6 N and 8 N act at 90° to each other. Find the magnitude and direction of their resultant.';
      l1Hi = '6 N और 8 N के दो बल परस्पर 90° पर लगते हैं। परिणामी बल का परिमाण व दिशा ज्ञात करें।';
      l1hEn = 'Use R = √(A² + B²) and tan α = B / A.';
      l1hHi = 'R = √(A² + B²) तथा tan α = B/A लगाएँ।';
      l1sEn = 'R = √(6² + 8²) = 10 N at angle α = tan⁻¹(8/6) = 53° with the 6 N force.';
      l1sHi = 'R = √(36 + 64) = 10 N, 6 N बल से 53° कोण पर।';

      l2En = 'A projectile is fired at 30 m/s at an angle of 30° above the horizontal. Find its time of flight, maximum height, and horizontal range. (g = 10 m/s²)';
      l2Hi = 'एक प्रक्षेप्य को क्षैतिज से 30° पर 30 m/s से फेंका जाता है। उड्डयन काल, अधिकतम ऊँचाई और क्षैतिज परास ज्ञात करें। (g = 10 m/s²)';
      l2hEn = 'T = 2u sin θ/g, H = u² sin²θ/(2g), R = u² sin 2θ/g.';
      l2hHi = 'T = 2u sin θ/g, H = u² sin²θ/(2g), R = u² sin 2θ/g लगाएँ।';
      l2sEn = 'T = 2(30)(0.5)/10 = 3 s. H = 900(0.25)/20 = 11.25 m. R = 900(√3/2)/10 = 45√3 ≈ 77.9 m.';
      l2sHi = 'T = 3 s, H = 11.25 m, R = 45√3 ≈ 77.9 m।';

      l3En = '[JEE Main] A man can swim at 5 km/h in still water and wants to cross a 1 km wide river flowing at 3 km/h directly to the opposite point (zero drift). Find the upstream angle and time taken.';
      l3Hi = '[JEE Main] एक तैराक शांत जल में 5 km/h से तैरता है। 3 km/h से बहती 1 km चौड़ी नदी को ठीक सामने (शून्य बहाव) पार करने का कोण व समय ज्ञात करें।';
      l3hEn = 'Zero drift: v_m sin θ = v_r, and crossing velocity = v_m cos θ.';
      l3hHi = 'शून्य बहाव के लिए v_m sin θ = v_r तथा पार करने का वेग = v_m cos θ।';
      l3sEn = 'sin θ = 3/5 ⇒ θ = 37° upstream from perpendicular. Crossing speed = 5 cos 37° = 4 km/h ⇒ t = 1/4 hr = 15 min.';
      l3sHi = 'sin θ = 3/5 ⇒ लंब से 37° धारा विपरीत। समय = 1/(5 cos 37°) = 1/4 घंटे = 15 मिनट।';

      l5En = '[Olympiad] Two particles are projected simultaneously from the same point with equal speeds u at angles θ₁ and θ₂ (θ₁ > θ₂) in the same vertical plane. Find the time when the line joining them becomes (i) vertical and (ii) horizontal.';
      l5Hi = '[Olympiad] एक ही बिंदु से समान चाल u से दो कण एक ही ऊर्ध्वाधर तल में θ₁ व θ₂ कोण पर एक साथ फेंके जाते हैं। कितने समय बाद उन्हें मिलाने वाली रेखा (i) ऊर्ध्वाधर और (ii) क्षैतिज होगी?';
      l5hEn = 'Relative acceleration a_rel = 0, so relative displacement is Δr = (v_10 − v_20)t!';
      l5hHi = 'दोनों का सापेक्ष त्वरण शून्य है, अतः सापेक्ष विस्थापन Δr = (u₁ − u₂)t होगा!';
      l5sEn = 'Since a_rel = 0, direction of Δr is fixed along (u₁ − u₂)! Horizontal components u cos θ₁ ≠ u cos θ₂ so line is NEVER vertical (for t > 0), and vertical components differ so line is NEVER horizontal unless θ₁ + θ₂ = 180° or θ₁ = −θ₂; for different speeds u₁, u₂: vertical when u₁ cos θ₁ = u₂ cos θ₂ (true for all t!), horizontal when u₁ sin θ₁ = u₂ sin θ₂ (true for all t!).';
      l5sHi = 'चूँकि a_rel = 0, मिलाने वाली रेखा की दिशा हमेशा (u₁ − u₂) के अनुदिश नियत रहती है! अतः समान चाल u के लिए यह न तो कभी ऊर्ध्वाधर होगी और न ही क्षैतिज (जब तक u₁ cos θ₁ = u₂ cos θ₂ न हो)।';
    } else if (/force|inertia|momentum|impulse|tension|normal|pulley|friction|repose|banked|vertical circle|pseudo|rocket|wedge|lami|equilibrium/i.test(t)) {
      l1En = 'A 5 kg block on a smooth horizontal floor is pulled by a 20 N force at 37° above horizontal. Find its acceleration and the normal reaction. (g = 10 m/s²)';
      l1Hi = 'चिकने फर्श पर रखे 5 kg गुटके को क्षैतिज से 37° ऊपर की ओर 20 N बल से खींचा जाता है। त्वरण व अभिलंब प्रतिक्रिया ज्ञात करें। (g = 10 m/s²)';
      l1hEn = 'Resolve F into F cos 37° = 16 N and F sin 37° = 12 N.';
      l1hHi = 'F को क्षैतिज (16 N) व ऊर्ध्वाधर (12 N) घटकों में तोड़ें।';
      l1sEn = 'a = 16 / 5 = 3.2 m/s². N = mg − 12 = 50 − 12 = 38 N.';
      l1sHi = 'a = 16/5 = 3.2 m/s² तथा N = 50 − 12 = 38 N।';

      l2En = 'Two masses 4 kg and 6 kg are connected by a light string over a smooth pulley (Atwood machine). Find the acceleration and tension in the string. (g = 10 m/s²)';
      l2Hi = '4 kg व 6 kg के दो द्रव्यमान चिकनी चरखी पर हल्की डोरी से लटके हैं। त्वरण व तनाव ज्ञात करें। (g = 10 m/s²)';
      l2hEn = 'a = (m₁ − m₂)g/(m₁ + m₂) and T = 2m₁m₂g/(m₁ + m₂).';
      l2hHi = 'a = (m₁ − m₂)g/(m₁ + m₂) और T = 2m₁m₂g/(m₁ + m₂)।';
      l2sEn = 'a = (6 − 4)×10/(6 + 4) = 2 m/s². T = 2×6×4×10/10 = 48 N.';
      l2sHi = 'a = 2 m/s² तथा T = 48 N।';

      l3En = '[JEE Main] A block of mass 2 kg rests on a rough inclined plane of angle 30° with μ_s = 0.7 and μ_k = 0.5. Find the friction force acting on the block. (g = 10 m/s²)';
      l3Hi = '[JEE Main] 30° झुके खुरदरे आनत तल (μ_s = 0.7, μ_k = 0.5) पर 2 kg का गुटका रखा है। गुटके पर लगने वाला घर्षण बल ज्ञात करें। (g = 10 m/s²)';
      l3hEn = 'Compare driving force mg sin 30° with limiting friction μ_s mg cos 30° first!';
      l3hHi = 'पहले mg sin 30° की तुलना सीमांत घर्षण μ_s mg cos 30° से करें!';
      l3sEn = 'mg sin 30° = 20×0.5 = 10 N. f_max = 0.7×20×(√3/2) ≈ 12.1 N > 10 N! Block stays at rest, so static friction f_s = 10 N (NOT 12.1 N!).';
      l3sHi = 'mg sin 30° = 10 N < f_max (12.1 N)। गुटका स्थिर रहेगा, अतः स्थैतिक घर्षण = 10 N!';

      l5En = '[Olympiad] A smooth sphere of radius R and mass M sits on a smooth horizontal floor, while a small particle of mass m slides from rest from the top of the sphere. If the sphere is FREE to move horizontally, show that the angle θ where contact breaks satisfies (m + M)cos³θ − 3(m + M)cos θ + 2M = 0 (note that as M → ∞, 3cosθ − 2 = 0 ⇒ cosθ = 2/3). Derive the exact equation for θ at break-off.';
      l5Hi = '[Olympiad] चिकने क्षैतिज फर्श पर स्वतंत्र रूप से सरकने योग्य M द्रव्यमान व R त्रिज्या के चिकने गोले के शीर्ष से m द्रव्यमान का कण विराम से फिसलता है। संपर्क टूटने के कोण θ का सटीक समीकरण व्युत्पन्न करें।';
      l5hEn = 'Conserve horizontal momentum (mv_x = MV), conserve energy, and set N = 0 in the radial equation.';
      l5hHi = 'क्षैतिज संवेग संरक्षण, ऊर्जा संरक्षण और संपर्क टूटने पर N = 0 का उपयोग करें।';
      l5sEn = 'At break-off N = 0, sphere stops accelerating (V = const). Relative to sphere, particle speed v_r has v_r²/R = g cos θ (since sphere has a = 0 at N = 0!). Horizontal momentum: m(v_r cos θ − V) = M V ⇒ V = (m v_r cos θ)/(M + m). Energy: mgR(1 − cos θ) = ½MV² + ½m[(v_r cos θ − V)² + v_r² sin²θ] ⇒ m cos³θ − 3(M + m)cos θ + 2(M + m) = 0! Check M → ∞: −3M cos θ + 2M = 0 ⇒ cos θ = 2/3!';
      l5sHi = 'N = 0 पर गोले का त्वरण शून्य हो जाता है, अतः सापेक्ष वेग से v_r²/R = g cos θ। संवेग व ऊर्जा संरक्षण से m cos³θ − 3(M+m)cos θ + 2(M+m) = 0 (M → ∞ पर cos θ = 2/3)!';
    } else if (/work|kinetic energy|potential energy|spring|power|collision|restitution|conservative/i.test(t)) {
      l1En = 'A force F = (4î + 3ĵ) N displaces a particle by s = (2î − 2ĵ) m. Find the work done and state whether KE increases or decreases.';
      l1Hi = 'बल F = (4î + 3ĵ) N किसी कण को s = (2î − 2ĵ) m विस्थापित करता है। किया गया कार्य ज्ञात करें और बताएँ कि KE बढ़ेगी या घटेगी।';
      l1hEn = 'Compute dot product W = F_x s_x + F_y s_y.';
      l1hHi = 'अदिश गुणनफल W = F_x s_x + F_y s_y निकालें।';
      l1sEn = 'W = 4(2) + 3(−2) = 8 − 6 = +2 J. Since W > 0, KE increases by 2 J.';
      l1sHi = 'W = 8 − 6 = +2 J (धनात्मक), अतः गतिज ऊर्जा 2 J बढ़ेगी।';

      l2En = 'If the linear momentum of a body increases by 20%, find the percentage increase in its kinetic energy.';
      l2Hi = 'यदि किसी पिंड का रेखीय संवेग 20% बढ़ा दिया जाए, तो उसकी गतिज ऊर्जा में कितने प्रतिशत वृद्धि होगी?';
      l2hEn = 'Use K = p²/(2m), so K₂/K₁ = (p₂/p₁)².';
      l2hHi = 'K = p²/(2m) से K₂/K₁ = (p₂/p₁)² लगाएँ।';
      l2sEn = 'p₂ = 1.2 p₁ ⇒ K₂ = (1.2)² K₁ = 1.44 K₁ ⇒ 44% increase!';
      l2sHi = 'K₂ = (1.2)² K₁ = 1.44 K₁ ⇒ गतिज ऊर्जा में 44% वृद्धि!';

      l3En = '[JEE Main] A block of mass 2 kg moving at 4 m/s collides head-on elastically with a stationary block of mass 6 kg. Find their velocities immediately after collision.';
      l3Hi = '[JEE Main] 4 m/s से चलता 2 kg का गुटका स्थिर 6 kg के गुटके से सीधी प्रत्यास्थ टक्कर करता है। टक्कर के ठीक बाद दोनों के वेग ज्ञात करें।';
      l3hEn = 'Use v₁ = [(m₁−m₂)/(m₁+m₂)]u₁ and v₂ = [2m₁/(m₁+m₂)]u₁.';
      l3hHi = 'v₁ = [(m₁−m₂)/(m₁+m₂)]u₁ और v₂ = [2m₁/(m₁+m₂)]u₁ लगाएँ।';
      l3sEn = 'v₁ = [(2−6)/8]×4 = −2 m/s (rebounds); v₂ = [4/8]×4 = +2 m/s.';
      l3sHi = 'v₁ = −2 m/s (वापस लौटता है) और v₂ = +2 m/s।';

      l5En = '[Olympiad] A light spring of constant k and natural length L₀ lies on a smooth table with one end fixed. A particle of mass m is attached to the free end and rotated in a horizontal circle with angular velocity ω (< √(k/m)). Find the extension x of the spring and the total mechanical energy.';
      l5Hi = '[Olympiad] k बल नियतांक व L₀ प्राकृतिक लंबाई की हल्की स्प्रिंग चिकनी मेज पर एक सिरे से बंधी है और दूसरे सिरे पर m द्रव्यमान ω (< √(k/m)) से क्षैतिज वृत्त में घूम रहा है। स्प्रिंग में खिंचाव x व कुल ऊर्जा ज्ञात करें।';
      l5hEn = 'Equate spring restoring force kx to centripetal force mω²(L₀ + x).';
      l5hHi = 'स्प्रिंग बल kx को अभिकेंद्रीय बल mω²(L₀ + x) के बराबर रखें।';
      l5sEn = 'kx = mω²(L₀ + x) ⇒ x = (mω²L₀)/(k − mω²). Speed v = ω(L₀ + x) = ω k L₀/(k − mω²). Total E = ½mv² + ½kx² = ½ mω² L₀² k (k + mω²) / (k − mω²)².';
      l5sHi = 'kx = mω²(L₀ + x) ⇒ x = mω²L₀/(k − mω²) तथा कुल ऊर्जा E = ½ mω² L₀² k(k + mω²)/(k − mω²)²।';
    } else if (/centre of mass|center of mass|torque|angular momentum|moment of inertia|gyration|rolling|rotational|rigid|gyroscope/i.test(t)) {
      l1En = 'Three particles of masses 1 kg, 2 kg, and 3 kg are placed at x = 0, 2 m, and 4 m respectively. Find the x-coordinate of their Center of Mass.';
      l1Hi = '1 kg, 2 kg व 3 kg के तीन कण क्रमशः x = 0, 2 m व 4 m पर रखे हैं। द्रव्यमान केंद्र का x-निर्देशांक ज्ञात करें।';
      l1hEn = 'x_cm = (m₁x₁ + m₂x₂ + m₃x₃)/(m₁ + m₂ + m₃).';
      l1hHi = 'x_cm = Σm_i x_i / Σm_i लगाएँ।';
      l1sEn = 'x_cm = (0 + 4 + 12)/(1 + 2 + 3) = 16/6 = 8/3 ≈ 2.67 m.';
      l1sHi = 'x_cm = (0 + 4 + 12)/6 = 8/3 ≈ 2.67 m।';

      l2En = 'Find the moment of inertia of a solid sphere of mass M and radius R about a tangent to its surface.';
      l2Hi = 'M द्रव्यमान व R त्रिज्या के ठोस गोले का उसकी स्पर्शरेखा के परितः जड़त्व आघूर्ण ज्ञात करें।';
      l2hEn = 'Apply Parallel Axis Theorem I = I_cm + MR² with I_cm = (2/5)MR².';
      l2hHi = 'समांतर अक्ष प्रमेय I = I_cm + MR² लगाएँ।';
      l2sEn = 'I_tangent = (2/5)MR² + MR² = (7/5)MR².';
      l2sHi = 'I_tangent = (2/5)MR² + MR² = (7/5)MR²।';

      l3En = '[JEE Main] A solid cylinder rolls without slipping down an inclined plane of height h = 3 m. Find the speed of its center of mass at the bottom. (g = 10 m/s²)';
      l3Hi = '[JEE Main] एक ठोस बेलन h = 3 m ऊँचाई के आनत तल से बिना फिसले नीचे लुढ़कता है। तली पर इसके द्रव्यमान केंद्र की चाल ज्ञात करें। (g = 10 m/s²)';
      l3hEn = 'Use v = √[2gh / (1 + K²/R²)] with K²/R² = 1/2.';
      l3hHi = 'ठोस बेलन के लिए K²/R² = 1/2 रखकर v = √[2gh/(1 + K²/R²)] लगाएँ।';
      l3sEn = 'v = √[2(10)(3) / (1 + 0.5)] = √(60 / 1.5) = √40 = 2√10 ≈ 6.32 m/s.';
      l3sHi = 'v = √(60/1.5) = √40 = 2√10 ≈ 6.32 m/s।';

      l5En = '[Olympiad] A uniform solid sphere of mass M and radius R is placed on a rough horizontal floor (μ) and given a sharp horizontal impulse J at height h above its center so that it starts pure rolling IMMEDIATELY without any slipping! Find h.';
      l5Hi = '[Olympiad] खुरदरे क्षैतिज फर्श पर रखे M द्रव्यमान व R त्रिज्या के ठोस गोले को केंद्र से h ऊँचाई पर क्षैतिज आवेग J दिया जाता है जिससे वह बिना फिसले तुरंत शुद्ध लुढ़कन शुरू कर दे! h ज्ञात करें।';
      l5hEn = 'Linear impulse J = M v_cm; angular impulse about CM is J·h = I_cm ω, and enforce v_cm = ω R.';
      l5hHi = 'रेखीय आवेग J = M v_cm व कोणीय आवेग J·h = (2/5 MR²)ω में v_cm = ωR रखें।';
      l5sEn = 'v_cm = J/M and ω = J h / (2/5 MR²). Pure rolling v_cm = ωR ⇒ J/M = [5 J h / (2 M R²)] R ⇒ h = (2/5) R! (Centre of percussion above CM!)';
      l5sHi = 'v_cm = J/M व ω = 5Jh/(2MR²)। शुद्ध लुढ़कन v_cm = ωR से h = (2/5)R!';
    } else if (/gravitation|gravity|kepler|satellite|orbital|escape|geostationary|polar/i.test(t)) {
      l1En = 'At what height h above Earth’s surface does acceleration due to gravity drop to 25% of its surface value g? (Radius of Earth = R)';
      l1Hi = 'पृथ्वी की सतह से किस ऊँचाई h पर गुरुत्वीय त्वरण g घटकर सतह के मान का 25% रह जाता है?';
      l1hEn = 'Use exact formula g(h) = g R²/(R + h)².';
      l1hHi = 'सटीक सूत्र g(h) = g R²/(R + h)² का उपयोग करें।';
      l1sEn = 'R²/(R + h)² = 1/4 ⇒ R/(R + h) = 1/2 ⇒ h = R.';
      l1sHi = 'R/(R + h) = 1/2 ⇒ h = R।';

      l2En = 'Find the escape velocity of a planet having twice the mass and half the radius of Earth (v_e,Earth = 11.2 km/s).';
      l2Hi = 'पृथ्वी से दोगुने द्रव्यमान व आधी त्रिज्या वाले ग्रह का पलायन वेग ज्ञात करें (v_e,पृथ्वी = 11.2 km/s)।';
      l2hEn = 'v_e = √(2GM/R) ⇒ v_e ∝ √(M/R).';
      l2hHi = 'v_e ∝ √(M/R) का अनुपात लें।';
      l2sEn = 'v_e\' = 11.2 × √(2 / 0.5) = 11.2 × 2 = 22.4 km/s.';
      l2sHi = 'v_e\' = 11.2 × √4 = 22.4 km/s।';

      l3En = '[JEE Main] A geostationary satellite orbits at radius 6.6 R_E with period 24 hr. Find the time period of a spy satellite orbiting at radius 1.65 R_E.';
      l3Hi = '[JEE Main] भूस्थिर उपग्रह 6.6 R_E त्रिज्या पर 24 घंटे में परिक्रमा करता है। 1.65 R_E त्रिज्या पर घूमते उपग्रह का आवर्तकाल ज्ञात करें।';
      l3hEn = 'Apply Kepler’s 3rd Law T² ∝ r³.';
      l3hHi = 'केप्लर के तृतीय नियम T² ∝ r³ का उपयोग करें।';
      l3sEn = 'r₂/r₁ = 1.65/6.6 = 1/4 ⇒ T₂ = 24 × (1/4)^{3/2} = 24 / 8 = 3 hours.';
      l3sHi = 'T₂ = 24 × (1/4)^{3/2} = 24/8 = 3 घंटे।';

      l5En = '[Olympiad] A projectile is fired vertically upward from Earth’s surface with speed v = k v_e (where k < 1 and v_e is escape velocity). Find the maximum height h above the surface in terms of R_E and k.';
      l5Hi = '[Olympiad] पृथ्वी की सतह से एक प्रक्षेप्य को ऊर्ध्वाधर ऊपर की ओर v = k v_e (k < 1) चाल से फेंका जाता है। सतह से अधिकतम ऊँचाई h का मान R_E व k के पदों में ज्ञात करें।';
      l5hEn = 'Use ½m(k² · 2GM/R) − GMm/R = −GMm/(R + h).';
      l5hHi = 'ऊर्जा संरक्षण ½m k² v_e² − GMm/R = −GMm/(R + h) लगाएँ।';
      l5sEn = 'k²/R − 1/R = −1/(R + h) ⇒ (1 − k²)/R = 1/(R + h) ⇒ R + h = R/(1 − k²) ⇒ h = R k² / (1 − k²).';
      l5sHi = '(1 − k²)/R = 1/(R + h) ⇒ अधिकतम ऊँचाई h = R k² / (1 − k²)।' ;
    } else if (/elastic|stress|strain|young|bulk|shear|poisson/i.test(t)) {
      l1En = 'A steel wire of length 2 m and cross-sectional area 1 mm² stretches by 1 mm under a load of 100 N. Find its Young’s modulus.';
      l1Hi = '2 m लंबाई व 1 mm² क्षेत्रफल वाला स्टील का तार 100 N भार से 1 mm खिंचता है। यंग गुणांक ज्ञात करें।';
      l1hEn = 'Y = (F/A)/(ΔL/L), convert 1 mm² = 10⁻⁶ m².';
      l1hHi = 'Y = FL/(AΔL) में 1 mm² = 10⁻⁶ m² रखें।';
      l1sEn = 'Y = (100 × 2)/(10⁻⁶ × 10⁻³) = 2 × 10¹¹ Pa.';
      l1sHi = 'Y = 2 × 10¹¹ Pa।';

      l2En = 'Find the elastic potential energy stored per unit volume in a wire stretched to strain 2 × 10⁻³ if Y = 2 × 10¹¹ Pa.';
      l2Hi = 'यदि Y = 2 × 10¹¹ Pa वाले तार में विकृति 2 × 10⁻³ है, तो एकांक आयतन में संचित प्रत्यास्थ ऊर्जा ज्ञात करें।';
      l2hEn = 'Use u = ½ Y ε².';
      l2hHi = 'ऊर्जा घनत्व u = ½ Y ε² लगाएँ।';
      l2sEn = 'u = 0.5 × 2×10¹¹ × (2×10⁻³)² = 4 × 10⁵ J/m³.';
      l2sHi = 'u = 4 × 10⁵ J/m³।';

      l3En = '[JEE Main] A copper wire and a steel wire of same length and diameter are joined end-to-end and stretched by load F. If Y_steel = 2 Y_copper, find the ratio of their extensions ΔL_copper / ΔL_steel.';
      l3Hi = '[JEE Main] समान लंबाई व व्यास के ताँबे और स्टील के तार श्रेणीक्रम में जोड़कर भार F से खींचे जाते हैं। यदि Y_steel = 2 Y_copper हो, तो ΔL_copper / ΔL_steel ज्ञात करें।';
      l3hEn = 'Same F, L, A ⇒ ΔL ∝ 1/Y.';
      l3hHi = 'समान F, L, A होने से ΔL ∝ 1/Y।';
      l3sEn = 'ΔL_copper / ΔL_steel = Y_steel / Y_copper = 2 : 1.';
      l3sHi = 'ΔL_copper / ΔL_steel = 2 : 1।';

      l5En = '[Olympiad] A uniform rod of mass M, length L, cross-section A, and Young’s modulus Y rotates in a horizontal plane about one end at constant angular speed ω. Find the total elastic elongation ΔL of the rod.';
      l5Hi = '[Olympiad] M द्रव्यमान, L लंबाई, A क्षेत्रफल व Y यंग गुणांक वाली छड़ अपने एक सिरे के परितः क्षैतिज तल में ω कोणीय वेग से घूम रही है। छड़ में कुल प्रसार ΔL ज्ञात करें।';
      l5hEn = 'Find tension T(r) at distance r from pivot by integrating centrifugal force from r to L, then integrate T(r)dr/(YA).';
      l5hHi = 'r से L तक अपकेंद्रीय बल समाकलित कर तनाव T(r) निकालें, फिर ΔL = ∫₀^L T(r)dr/(YA)।';
      l5sEn = 'T(r) = ∫_r^L (M/L)ω² x dx = (Mω²/(2L))(L² − r²). Then ΔL = ∫₀^L [Mω²(L² − r²)/(2LYA)] dr = M ω² L² / (3 Y A).';
      l5sHi = 'T(r) = (Mω²/2L)(L² − r²) ⇒ ΔL = M ω² L² / (3 Y A)।';
    } else if (/fluid|pressure|pascal|buoyancy|archimedes|viscosity|stokes|terminal|bernoulli|venturi|surface tension|capillary|soap|drop/i.test(t)) {
      l1En = 'Find the excess pressure inside a soap bubble of radius 2 mm if surface tension of soap solution is 0.03 N/m.';
      l1Hi = '0.03 N/m पृष्ठ तनाव वाले साबुन के 2 mm त्रिज्या के बुलबुले के भीतर अतिरिक्त दाब ज्ञात करें।';
      l1hEn = 'Soap bubble has two interfaces: ΔP = 4T/R.';
      l1hHi = 'साबुन के बुलबुले के लिए ΔP = 4T/R लगाएँ।';
      l1sEn = 'ΔP = 4(0.03) / (2 × 10⁻³) = 60 Pa.';
      l1sHi = 'ΔP = 60 Pa।';

      l2En = 'Water rises to height 6 cm in a capillary tube of radius 0.2 mm. What will be the rise in another capillary tube of radius 0.3 mm?';
      l2Hi = '0.2 mm त्रिज्या की केशिका में पानी 6 cm चढ़ता है। 0.3 mm त्रिज्या की केशिका में कितना चढ़ेगा?';
      l2hEn = 'Jurin’s law: h₁ r₁ = h₂ r₂.';
      l2hHi = 'जुरिन नियम h₁ r₁ = h₂ r₂ लगाएँ।';
      l2sEn = 'h₂ = (6 × 0.2)/0.3 = 4 cm.';
      l2sHi = 'h₂ = 4 cm।';

      l3En = '[JEE Main] An ideal fluid flows through a horizontal pipe whose cross-section narrows from 20 cm² to 10 cm². If speed in the wider section is 2 m/s, find the pressure difference between the two sections (ρ = 1000 kg/m³).';
      l3Hi = '[JEE Main] एक क्षैतिज पाइप का क्षेत्रफल 20 cm² से घटकर 10 cm² हो जाता है। चौड़े भाग में जल की चाल 2 m/s है। दोनों भागों के बीच दाबांतर ज्ञात करें।';
      l3hEn = 'Use A₁v₁ = A₂v₂ to get v₂ = 4 m/s, then ΔP = ½ρ(v₂² − v₁²).';
      l3hHi = 'पहले v₂ = 4 m/s निकालें, फिर ΔP = ½ρ(v₂² − v₁²) लगाएँ।';
      l3sEn = 'v₂ = 2 × (20/10) = 4 m/s. ΔP = 0.5 × 1000 × (16 − 4) = 6000 Pa = 6 kPa.';
      l3sHi = 'v₂ = 4 m/s ⇒ दाबांतर ΔP = 6000 Pa = 6 kPa।';

      l5En = '[Olympiad] A cylindrical vessel of radius R contains water to height H and is rotated about its vertical symmetry axis at angular velocity ω. Find the shape of the free surface y(r) and the maximum ω before water spills over if the vessel has total height H₀ (> H).';
      l5Hi = '[Olympiad] R त्रिज्या के बेलनाकार बर्तन में H ऊँचाई तक पानी भरा है और इसे ω कोणीय वेग से घुमाया जाता है। मुक्त सतह का समीकरण y(r) ज्ञात करें तथा यदि बर्तन की ऊँचाई H₀ हो, तो बिना छलके अधिकतम ω ज्ञात करें।';
      l5hEn = 'Surface is a paraboloid y(r) = y₀ + ω²r²/(2g), and total fluid volume stays πR²H!';
      l5hHi = 'सतह परवलयाकार y(r) = y₀ + ω²r²/(2g) होती है और कुल आयतन πR²H नियत रहता है!';
      l5sEn = 'Volume V = ∫₀^R (y₀ + ω²r²/(2g)) 2πr dr = πR²(y₀ + ω²R²/(4g)) = πR²H ⇒ y₀ = H − ω²R²/(4g). At rim (r = R), y_max = H + ω²R²/(4g) ≤ H₀ ⇒ ω_max = √[4g(H₀ − H)] / R!';
      l5sHi = 'आयतन संरक्षण से मध्य गहराई y₀ = H − ω²R²/(4g) व किनारे की ऊँचाई H + ω²R²/(4g) ≤ H₀ ⇒ ω_max = √[4g(H₀ − H)] / R!';
    } else if (/thermal|temperature|expansion|calorimetry|latent|conduction|radiation|wien|stefan|newton law of cooling|thermodynamic|isothermal|adiabatic|carnot|entropy|kinetic theory|ideal gas|rms|equipartition|mean free path/i.test(t)) {
      l1En = 'At what temperature is the Fahrenheit reading numerically double the Celsius reading?';
      l1Hi = 'किस तापमान पर फ़ारेनहाइट पैमाने का पाठ्यांक सेल्सियस पाठ्यांक का ठीक दोगुना होता है?';
      l1hEn = 'Set F = 2C in F = (9/5)C + 32.';
      l1hHi = 'F = (9/5)C + 32 में F = 2C रखें।';
      l1sEn = '2C = 1.8 C + 32 ⇒ 0.2 C = 32 ⇒ C = 160 °C (F = 320 °F).';
      l1sHi = '2C = 1.8 C + 32 ⇒ C = 160 °C (F = 320 °F)।';

      l2En = 'Calculate the work done when 2 moles of an ideal gas expand isothermally at 300 K from volume V to 2V. (R = 8.314 J/mol·K, ln 2 = 0.693)';
      l2Hi = '300 K पर 2 मोल आदर्श गैस के V से 2V तक समतापीय प्रसार में किया गया कार्य ज्ञात करें। (ln 2 = 0.693)';
      l2hEn = 'Use W = n R T ln(V₂/V₁).';
      l2hHi = 'W = n R T ln(V₂/V₁) लगाएँ।';
      l2sEn = 'W = 2 × 8.314 × 300 × 0.693 ≈ 3457 J.';
      l2sHi = 'W = 2 × 8.314 × 300 × 0.693 ≈ 3457 J।';

      l3En = '[JEE Main] A blackbody at 2000 K emits maximum energy at wavelength λ_m = 1.45 μm. At what temperature will its peak emission shift to 2.90 μm?';
      l3Hi = '[JEE Main] 2000 K पर एक कृष्णिका की अधिकतम उत्सर्जन तरंगदैर्घ्य 1.45 μm है। किस ताप पर यह शिखर 2.90 μm पर आ जाएगा?';
      l3hEn = 'Apply Wien’s Displacement Law λ_m T = constant.';
      l3hHi = 'वीन का विस्थापन नियम λ_m T = नियतांक लगाएँ।';
      l3sEn = 'T₂ = T₁ (λ₁/λ₂) = 2000 × (1.45 / 2.90) = 1000 K.';
      l3sHi = 'T₂ = 2000 × (1.45/2.90) = 1000 K।';

      l5En = '[Olympiad] A Carnot engine operates between a hot body of constant heat capacity C at initial temperature T₁ and a cold body of same heat capacity C at initial temperature T₂ (no external reservoirs). Find the final common equilibrium temperature T_f and total work extracted.';
      l5Hi = '[Olympiad] समान ऊष्मा धारिता C वाले दो सीमित पिंडों (प्रारंभिक ताप T₁ व T₂) के बीच एक कार्नो इंजन चलाया जाता है। अंतिम उभयनिष्ठ ताप T_f और कुल प्राप्त कार्य ज्ञात करें।';
      l5hEn = 'For a reversible Carnot engine, total entropy change ΔS_total = C ln(T_f/T₁) + C ln(T_f/T₂) = 0!';
      l5hHi = 'उत्क्रमणीय कार्नो इंजन में कुल एन्ट्रॉपी परिवर्तन ΔS = C ln(T_f/T₁) + C ln(T_f/T₂) = 0 होता है!';
      l5sEn = 'ΔS = 0 ⇒ T_f² = T₁ T₂ ⇒ T_f = √(T₁ T₂) (geometric mean!). Total work W = Q_lost_hot − Q_gained_cold = C(T₁ − T_f) − C(T_f − T₂) = C(√T₁ − √T₂)²!';
      l5sHi = 'ΔS = 0 से T_f = √(T₁T₂) (गुणोत्तर माध्य)! तथा कुल कार्य W = C(T₁ + T₂ − 2√(T₁T₂)) = C(√T₁ − √T₂)²!';
    } else if (/oscillation|shm|pendulum|harmonic|resonance|damped|wave|standing|pipe|doppler|beat|sound|sonometer/i.test(t)) {
      l1En = 'A particle in SHM has amplitude 0.1 m and angular frequency 10 rad/s. Find its maximum speed and maximum acceleration.';
      l1Hi = '0.1 m आयाम व 10 rad/s कोणीय आवृत्ति से SHM करते कण की अधिकतम चाल और अधिकतम त्वरण ज्ञात करें।';
      l1hEn = 'v_max = Aω and a_max = Aω².';
      l1hHi = 'v_max = Aω व a_max = Aω² लगाएँ।';
      l1sEn = 'v_max = 0.1 × 10 = 1 m/s; a_max = 0.1 × 100 = 10 m/s².';
      l1sHi = 'v_max = 1 m/s तथा a_max = 10 m/s²।';

      l2En = 'A progressive wave is given by y = 0.04 sin(20πt − 2πx) (SI). Find its frequency, wavelength, and wave speed.';
      l2Hi = 'एक प्रगामी तरंग y = 0.04 sin(20πt − 2πx) (SI) है। इसकी आवृत्ति, तरंगदैर्घ्य और तरंग चाल ज्ञात करें।';
      l2hEn = 'Compare with A sin(ωt − kx): ω = 2πf, k = 2π/λ, v = ω/k.';
      l2hHi = 'A sin(ωt − kx) से तुलना करें: ω = 2πf, k = 2π/λ, v = ω/k।';
      l2sEn = 'f = 20π/(2π) = 10 Hz; λ = 2π/(2π) = 1 m; v = 10 × 1 = 10 m/s.';
      l2sHi = 'f = 10 Hz, λ = 1 m, v = 10 m/s।';

      l3En = '[JEE Main] Tuning fork A (frequency 256 Hz) produces 4 beats/s with fork B. When B is filed slightly, beats drop to 2 beats/s. Find the original frequency of B.';
      l3Hi = '[JEE Main] स्वरित्र A (256 Hz) स्वरित्र B के साथ 4 विस्पंद/s देता है। B को थोड़ा रेती से घिसने पर विस्पंद 2/s हो जाते हैं। B की मूल आवृत्ति ज्ञात करें।';
      l3hEn = 'Filing increases frequency of B! Compare 256 ± 4.';
      l3hHi = 'रेती से घिसने पर B की आवृत्ति बढ़ती है!';
      l3sEn = 'Possible f_B = 260 or 252 Hz. Filing increases f_B; since beats drop from 4 to 2, f_B must move closer to 256 ⇒ original f_B = 252 Hz.';
      l3sHi = 'संभावित f_B = 260 या 252 Hz। घिसने से f_B बढ़ने पर अंतर घटा, अतः मूल f_B = 252 Hz।';

      l5En = '[Olympiad] A cylindrical wooden block of cross-sectional area A, height H, and density ρ_w (< ρ_l) floats vertically in a liquid of density ρ_l in a narrow cylinder of cross-section A_0 (> A). Find the time period of small vertical oscillations of the block.';
      l5Hi = '[Olympiad] A क्षेत्रफल, H ऊँचाई व ρ_w घनत्व का बेलनाकार गुटका A_0 (> A) क्षेत्रफल के बर्तन में ρ_l घनत्व के द्रव में ऊर्ध्वाधर तैर रहा है। छोटे ऊर्ध्वाधर दोलनों का आवर्तकाल ज्ञात करें।';
      l5hEn = 'When block goes down by x, liquid level rises by y such that A x = (A_0 − A) y, so extra submerged depth is x + y = x A_0/(A_0 − A)!';
      l5hHi = 'गुटका x नीचे जाने पर द्रव y = A x/(A_0 − A) ऊपर उठता है, अतः कुल अतिरिक्त डूबी गहराई x + y होगी!';
      l5sEn = 'Restoring upthrust F = −A(x + y)ρ_l g = −[A A_0 ρ_l g / (A_0 − A)] x = −k_eff x. With mass M = A H ρ_w, T = 2π √[H ρ_w (A_0 − A) / (A_0 ρ_l g)].';
      l5sHi = 'प्रत्यानयन बल F = −[A A_0 ρ_l g/(A_0 − A)] x ⇒ आवर्तकाल T = 2π √[H ρ_w (A_0 − A)/(A_0 ρ_l g)]।';
    } else {
      // Topic-matched chemistry fallback
      l1En = 'Arrange N, O, F, and C in increasing order of first ionisation enthalpy (IE₁) and justify the N vs O order.';
      l1Hi = 'N, O, F और C को प्रथम आयनन एन्थैल्पी (IE₁) के बढ़ते क्रम में व्यवस्थित करें और N बनाम O क्रम का कारण बताएँ।';
      l1hEn = 'Compare nuclear charge and half-filled 2p³ stability.';
      l1hHi = 'नाभिकीय आवेश और अर्ध-पूरित 2p³ स्थिरता की तुलना करें।';
      l1sEn = 'Order: C < O < N < F. Nitrogen has a half-filled 2p³ configuration with extra exchange stability, so IE₁(N) > IE₁(O).';
      l1sHi = 'क्रम: C < O < N < F। नाइट्रोजन में अर्ध-पूरित 2p³ विन्यास की अतिरिक्त विनिमय स्थिरता के कारण IE₁(N) > IE₁(O) होता है।';

      l2En = info.qEn || 'Arrange N, O, F, and C in increasing order of first ionisation enthalpy (IE₁) and justify the N vs O order.';
      l2Hi = info.qHi || 'N, O, F और C को प्रथम आयनन एन्थैल्पी (IE₁) के बढ़ते क्रम में व्यवस्थित करें और N बनाम O क्रम का कारण बताएँ।';
      l2hEn = info.trickEn || 'Compare nuclear charge and half-filled 2p³ stability.';
      l2hHi = info.trickHi || 'नाभिकीय आवेश और अर्ध-पूरित 2p³ स्थिरता की तुलना करें।';
      l2sEn = info.sEn || 'Order: C < O < N < F. Nitrogen has a half-filled 2p³ configuration with extra exchange stability, so IE₁(N) > IE₁(O).';
      l2sHi = info.sHi || 'क्रम: C < O < N < F। नाइट्रोजन में अर्ध-पूरित 2p³ विन्यास की अतिरिक्त विनिमय स्थिरता के कारण IE₁(N) > IE₁(O) होता है।';

      l3En = '[JEE Main] ' + (info.qEn || 'Arrange N, O, F, and C in increasing order of first ionisation enthalpy (IE₁) and justify the N vs O order.');
      l3Hi = '[JEE Main] ' + (info.qHi || 'N, O, F और C को प्रथम आयनन एन्थैल्पी (IE₁) के बढ़ते क्रम में व्यवस्थित करें और N बनाम O क्रम का कारण बताएँ।');
      l3hEn = info.trickEn || 'Compare nuclear charge and half-filled 2p³ stability.';
      l3hHi = info.trickHi || 'नाभिकीय आवेश और अर्ध-पूरित 2p³ स्थिरता की तुलना करें।';
      l3sEn = info.sEn || 'Order: C < O < N < F. Nitrogen has a half-filled 2p³ configuration with extra exchange stability, so IE₁(N) > IE₁(O).';
      l3sHi = info.sHi || 'क्रम: C < O < N < F। नाइट्रोजन में अर्ध-पूरित 2p³ विन्यास की अतिरिक्त विनिमय स्थिरता के कारण IE₁(N) > IE₁(O) होता है।';

      l5En = '[Olympiad] ' + (info.qEn || 'Arrange N, O, F, and C in increasing order of first ionisation enthalpy (IE₁) and justify the N vs O order.');
      l5Hi = '[Olympiad] ' + (info.qHi || 'N, O, F और C को प्रथम आयनन एन्थैल्पी (IE₁) के बढ़ते क्रम में व्यवस्थित करें और N बनाम O क्रम का कारण बताएँ।');
      l5hEn = info.trickEn || 'Compare nuclear charge and half-filled 2p³ stability.';
      l5hHi = info.trickHi || 'नाभिकीय आवेश और अर्ध-पूरित 2p³ स्थिरता की तुलना करें।';
      l5sEn = info.sEn || 'Order: C < O < N < F. Nitrogen has a half-filled 2p³ configuration with extra exchange stability, so IE₁(N) > IE₁(O).';
      l5sHi = info.sHi || 'क्रम: C < O < N < F। नाइट्रोजन में अर्ध-पूरित 2p³ विन्यास की अतिरिक्त विनिमय स्थिरता के कारण IE₁(N) > IE₁(O) होता है।';
    }

    return [
      ['Level 1 · Basic', L(l1En, l1Hi), L(l1hEn, l1hHi), L(l1sEn, l1sHi)],
      ['Level 2 · Intermediate', L(l2En, l2Hi), L(l2hEn, l2hHi), L(l2sEn, l2sHi)],
      ['Level 3 · JEE Main', L(l3En, l3Hi), L(l3hEn, l3hHi), L(l3sEn, l3sHi)],
      ['Level 4 · JEE Advanced', L(q4En, q4Hi), L(trEn, trHi), L(s4En, s4Hi)],
      ['Level 5 · Mastery', L(l5En, l5Hi), L(l5hEn, l5hHi), L(l5sEn, l5sHi)],
      ['Board Level', L('Define ' + tEn + ' with SI units, state its physical significance, and derive: ' + fx0, tHi + ' की SI मात्रक सहित परिभाषा, भौतिक अर्थ व मुख्य सूत्र (' + fx0 + ') की व्युत्पत्ति लिखें।'), L(dEn, dHi), L(drEn, drHi)]
    ];
  }

      getHardLevels(tEn, tHi, info).forEach(function (lv, qi) {
        out += '<article class="practice-question" data-level="' + lv[0] + '"><h4>' + L('Question ', 'प्रश्न ') + (qi + 1) + ' · ' + lv[0] + '</h4><p>' + lv[1] + '</p>' +
          '<details><summary>' + L('Reveal hint', 'संकेत देखें') + '</summary><p>' + lv[2] + '</p></details>' +
          '<details><summary>' + L('Reveal step-by-step solution', 'उत्तर व विधि देखें') + '</summary><p>' + lv[3] + '</p></details></article>';
      });
      out += '<h3>18. ' + L('Topic Summary & Revision Notes', 'Topic का Summary और Revision Notes') + '</h3><div class="good notes-only"><ul><li>' + L(info.defEn, info.defHi) + '</li><li><b>' + L('Key Formula:', 'मुख्य सूत्र:') + '</b> ' + info.fx[0][2] + '</li></ul></div></div>';
      return out;
    }

    return { h: sec.h, dg: info.dgOverride || sec.dg || null, d3: null, cap: sec.cap || { en: tEn, hi: tHi }, cap3: null, body: { en: buildBody(false), hi: buildBody(true) } };
  }

  var c = CH.filter(function (x) { return x.id === 'chemistry-periodicity'; })[0];
  if (c && Array.isArray(c.sections)) c.sections = c.sections.map(upgradeSection);
})();
