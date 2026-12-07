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
      [['Level 1 · Basic', L('Identify block, period, or trend for ' + tEn + '.', tHi + ' में ब्लॉक, आवर्त या सामान्य क्रम पहचानें।'), L(info.fx[0][2], info.fx[0][2]), L(info.sEn, info.sHi)],
       ['Level 2 · Intermediate', L('Explain the key exception (Be/B, N/O, Cl/F, or Ga/Al) in ' + tEn + '.', tHi + ' में मुख्य अपवाद (Be/B, N/O, Cl/F, Ga/Al) की व्याख्या करें।'), L(info.trickEn, info.trickHi), L(info.sEn, info.sHi)],
       ['Level 3 · JEE Main', L(info.qEn.replace(/^\[[^\]]+\]\s*/, ''), info.qHi.replace(/^\[[^\]]+\]\s*/, '')), L(info.rulesEn, info.rulesHi), L(info.sEn, info.sHi)],
       ['Level 4 · JEE Advanced', L(info.qEn, info.qHi), L(info.derivEn, info.derivHi), L(info.sEn, info.sHi)],
       ['Level 5 · Mastery', L('[Olympiad] Compute Slater Z_eff or successive-IE jump and oxide nature in ' + tEn + '.', '[Olympiad] ' + tHi + ' में स्लेटर Z_eff या क्रमिक IE उछाल से यौगिक प्रकृति ज्ञात करें।'), L(info.derivEn, info.derivHi), L(info.sEn, info.sHi)],
       ['Board Level', L('Define the periodic property and explain its variation across period & group in ' + tEn + '.', tHi + ' की परिभाषा और आवर्त व वर्ग में परिवर्तन लिखें।'), L(info.defEn, info.defHi), L(info.derivEn, info.derivHi)]
      ].forEach(function (lv, qi) {
        out += '<article class="practice-question" data-level="' + lv[0] + '"><h4>' + L('Question ', 'प्रश्न ') + (qi + 1) + ' · ' + lv[0] + '</h4><p>' + lv[1] + '</p><details><summary>' + L('Reveal hint', 'संकेत देखें') + '</summary><p>' + lv[2] + '</p></details><details><summary>' + L('Reveal step-by-step solution', 'उत्तर व विधि देखें') + '</summary><p>' + lv[3] + '</p></details></article>';
      });
      out += '<h3>18. ' + L('Topic Summary & Revision Notes', 'Topic का Summary और Revision Notes') + '</h3><div class="good notes-only"><ul><li>' + L(info.defEn, info.defHi) + '</li><li><b>' + L('Key Formula:', 'मुख्य सूत्र:') + '</b> ' + info.fx[0][2] + '</li></ul></div></div>';
      return out;
    }

    return { h: sec.h, dg: info.dgOverride || sec.dg || null, d3: null, cap: sec.cap || { en: tEn, hi: tHi }, cap3: null, body: { en: buildBody(false), hi: buildBody(true) } };
  }

  var c = CH.filter(function (x) { return x.id === 'chemistry-periodicity'; })[0];
  if (c && Array.isArray(c.sections)) c.sections = c.sections.map(upgradeSection);
})();
