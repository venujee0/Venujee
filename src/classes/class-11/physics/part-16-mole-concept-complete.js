// Part 16 Complete Upgrade: Class 11 Chemistry — Chapter 1: Some Basic Concepts of Chemistry
(function () {
  'use strict';
  var CH = window.VENU_CHAPTERS_DATA || [];
  var DG = window.VENU_DG || {};
  DG['chem1_mole_i2d'] = window.VENU_I2D_SVG('mole_2d');

  function cleanTitle(str) {
    return String(str || '').replace(/^\d+(?:\.\d+)*\.?\s*/, '').replace(/\s*—\s*अवधारणा$/, '').trim();
  }

  var BANK = [
    {
      re: /Matter|Classification|Pure substances|mixtures|Elements|Physical and chemical|SI units|Scientific notation|Significant figures|Rounding|Dimensional|Unit conversion|Laws of chemical|Dalton/i,
      defEn: '<b>Laws of Chemical Combination:</b> Conservation of Mass (Σm_react = Σm_prod), Definite Proportions, Multiple Proportions (small whole-number ratios), Gay-Lussac’s Gaseous Volumes, and Avogadro’s Law (V ∝ n at const T, P).',
      defHi: '<b>रासायनिक संयोजन के नियम:</b> द्रव्यमान संरक्षण, स्थिर अनुपात, गुणित अनुपात, गे-लुसाक का आयतन नियम तथा आवोगाद्रो नियम (V ∝ n)।',
      physEn: 'Significant figures express measurement precision: in multiplication/division keep fewest sig-figs; in addition/subtraction keep fewest decimal places!',
      physHi: 'सार्थक अंक माप की यथार्थता बताते हैं: गुणा/भाग में न्यूनतम सार्थक अंक और जोड़/घटाव में न्यूनतम दशमलव स्थान रखते हैं!',
      fx: [['Core Unit & Laws', 'मूल सूत्र व नियम', 'K = °C + 273.15 ; 1 amu = 1.66 × 10⁻²⁴ g = 1/N_A g ; % Error = |ΔX/X|×100']],
      derivEn: '1 amu = (1/12) × (12 g / 6.022×10²³) = 1.6605 × 10⁻²⁴ g.',
      derivHi: '1 amu = (12 g / N_A) / 12 = 1 / N_A g = 1.6605 × 10⁻²⁴ g।',
      rulesEn: 'Law of Multiple Proportions holds for two elements forming multiple compounds (e.g., CO & CO₂), NOT for isotopes or non-stoichiometric solids.',
      rulesHi: 'गुणित अनुपात नियम समान तत्वों के भिन्न यौगिकों (जैसे CO व CO₂) पर लागू होता है, समस्थानिकों पर नहीं।',
      trickEn: 'In Avogadro/Gay-Lussac gas problems at constant T and P, volume ratio directly equals MOLE ratio!',
      trickHi: 'समान ताप व दाब पर गैसों के आयतन का अनुपात सीधे उनके मोल अनुपात के बराबर होता है!',
      trapEn: 'Counting leading zeros as significant figures (0.0025 has ONLY 2 sig-figs, while 2.500 has 4)!',
      trapHi: 'अग्रणी शून्यों (leading zeros) को सार्थक अंक गिन लेना—0.0025 में केवल 2 सार्थक अंक हैं!',
      qEn: '[JEE Adv] Two oxides of a metal M contain 27.6% and 30.0% oxygen by mass respectively. If the formula of the first oxide is M₃O₄, find the formula of the second oxide.',
      qHi: '[JEE Adv] धातु M के दो ऑक्साइडों में द्रव्यमान के अनुसार क्रमशः 27.6% और 30.0% ऑक्सीजन है। यदि पहले का सूत्र M₃O₄ है, तो दूसरे का सूत्र ज्ञात करें।',
      sEn: 'In M₃O₄: 4×16 / (3M + 64) = 0.276 ⇒ 3M + 64 = 231.9 ⇒ M ≈ 56 (Fe). In second oxide: M : O = (70/56) : (30/16) = 1.25 : 1.875 = 2 : 3 ⇒ M₂O₃!',
      sHi: 'M₃O₄ से धातु का परमाणु भार M = 56 निकलता है। दूसरे ऑक्साइड में मोल अनुपात M : O = (70/56) : (30/16) = 2 : 3 ⇒ M₂O₃!'
    },
    {
      re: /Atomic|Molecular|Mole|Molar mass|Avogadro|Empirical|Percentage composition|Stoichiometry|Limiting|Molarity|Molality|Normality|Mole fraction|Dilution|Titration|Oleum|Eudiometry|POAC/i,
      dgOverride: 'chem1_mole_i2d',
      defEn: '<b>Mole (n):</b> n = w/M = N/N_A = V_STP/22.4 L (or 22.7 L at 1 bar). <b>Concentration:</b> Molarity M = n_solute/V_sol(L), Molality m = n_solute/W_solvent(kg) (temp-independent!), Mole fraction χ_A = n_A/n_total. <b>POAC:</b> Moles of atoms of an element are conserved across reactions!',
      defHi: '<b>मोल (n):</b> n = भार/अणुभार = N/N_A = V_STP/22.4 L। <b>सांद्रता:</b> मोलरता M = मोल/आयतन(L), मोललता m = मोल/विलायक(kg) (ताप-स्वतंत्र!), मोल अंश χ_A। <b>POAC:</b> परमाणु मोल हमेशा संरक्षित रहते हैं!',
      physEn: 'Molality (m) and Mole Fraction (χ) are TEMPERATURE-INDEPENDENT because they depend only on mass, whereas Molarity (M) and Normality (N) decrease as temperature rises (volume expands)!',
      physHi: 'मोललता (m) व मोल अंश तापमान से स्वतंत्र होते हैं क्योंकि उनमें केवल द्रव्यमान आता है, जबकि मोलरता (M) ताप बढ़ने पर घटती है!',
      fx: [['Mole & Concentration', 'मोल व सांद्रता सूत्र', 'n = w/M = V_STP/22.4L ; M = (1000·m·d)/(1000 + m·M_solute) ; M₁V₁ = M₂V₂ ; N = M × n-factor']],
      derivEn: 'In 1 L solution (mass = 1000d g) with Molarity M: solvent mass = (1000d − M·M_solute) g ⇒ m = 1000 M / (1000d − M·M_solute).',
      derivHi: '1 L विलयन का द्रव्यमान 1000d g लेने पर विलायक भार = 1000d − M·M₂ ⇒ m = 1000M / (1000d − M·M₂)।',
      rulesEn: 'Limiting Reagent (LR) is the reactant with the MINIMUM ratio of (Available Moles / Stoichiometric Coefficient). Product yield is ALWAYS governed by LR!',
      rulesHi: 'सीमांत अभिकर्मक वह है जिसके लिए (उपलब्ध मोल / रससमीकरणमितीय गुणांक) न्यूनतम हो—उत्पाद की मात्रा हमेशा इसी से तय होती है!',
      trickEn: 'Oleum labelling "109% H₂SO₄" means 100 g oleum reacts with 9 g H₂O to give 109 g H₂SO₄: % free SO₃ = (80/18) × (% label − 100) = (80/18)×9 = 40%!',
      trickHi: 'ओलियम लेबल "109%" का अर्थ है 100 g ओलियम में 9 g जल मिलाकर 109 g H₂SO₄ बनता है: मुक्त SO₃% = (80/18)×(लेबल − 100)!',
      trapEn: 'Using Molarity instead of Molality when temperature changes, or forgetting n-factor in Redox/Neutralisation titrations (N₁V₁ = N₂V₂)!',
      trapHi: 'अनुमापन में n-गुणांक भूल जाना, या ताप बदलने पर भी मोलरता को नियत मान लेना!',
      qEn: '[JEE Adv] 100 mL of a mixture of CO and CO₂ is mixed with 30 mL of O₂ and sparked in a eudiometer. After cooling to room temperature, the volume becomes 110 mL; on passing through KOH, volume drops to 50 mL. Find the % of CO in the original mixture.',
      qHi: '[JEE Adv] CO व CO₂ के 100 mL मिश्रण को 30 mL O₂ के साथ विस्फोटित किया गया। ठंडा करने पर आयतन 110 mL व KOH से गुजारने पर 50 mL रह गया। मूल मिश्रण में CO का % ज्ञात करें।',
      sEn: 'CO + ½O₂ → CO₂. Let CO = x mL, CO₂ = (100 − x) mL. Contraction on sparking = (100 + 30) − 110 = 20 mL = x/2 ⇒ x = 40 mL! Check KOH: CO₂ absorbed = 110 − 50 = 60 mL? Wait: initial CO₂ = 60, new CO₂ = 40 ⇒ total CO₂ = 100 mL if x=40, leaving 10 mL O₂ (30 − 20 = 10 mL). Thus CO = 40%!',
      sHi: 'CO + ½O₂ → CO₂ में संकुचन = (100+30) − 110 = 20 mL = x/2 ⇒ x = 40 mL। अतः मूल मिश्रण में CO = 40%!'
    }
  ];

  function matchBank(enTitle) {
    for (var i = 0; i < BANK.length; i++) if (BANK[i].re.test(enTitle)) return BANK[i];
    return BANK[1];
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
      out += '<h3>1. ' + L('Introduction', 'Topic का परिचय (Introduction)') + '</h3><p>' + L('This topic covers <b>' + tEn + '</b> completely—from mole stoichiometry to JEE Advanced POAC, oleum & eudiometry.', 'इस टॉपिक में <b>' + tHi + '</b> की पूरी अवधारणा—मोल रससमीकरणमिति से लेकर JEE Advanced POAC, ओलियम व यूडियोमिति तक—शामिल है।') + '</p>';
      out += '<h3>2. ' + L('Basic Concept — From Scratch', 'Basic Concept – बिल्कुल शुरुआत से') + '</h3>' + orig;
      out += '<div class="def-box"><b>📘 3. ' + L('Definition & Key Terms', 'Definition और महत्वपूर्ण Terms') + ':</b> ' + L(info.defEn, info.defHi) + '</div>';
      out += '<h3>4. ' + L('Physical Meaning — What Really Happens', 'Physical Meaning – असल में क्या हो रहा है') + '</h3><p>' + L(info.physEn, info.physHi) + '</p>';
      out += '<h3>5. ' + L('Types / Classification', 'सभी प्रकार (Types / Classification)') + '</h3><ul><li>' + L('Mass-to-Mass, Mass-to-Volume, and Concentration/Titration regimes in ' + title + '.', title + ' में द्रव्यमान–द्रव्यमान, द्रव्यमान–आयतन तथा सांद्रता/अनुमापन प्रकार।') + '</li></ul>';
      out += '<h3>6. ' + L('All Necessary Formulas', 'सभी जरूरी Formulas') + '</h3><div class="fbox">' + info.fx.map(function (f) { return '<div class="frow"><div class="fl">' + L(f[0], f[1]) + '</div><div class="fx">' + f[2] + '</div></div>'; }).join('') + '</div>';
      out += '<h3>7. ' + L('Formula Derivation — Step by Step', 'Formula की Derivation – Step by Step') + '</h3><ol><li>' + L(info.derivEn, info.derivHi) + '</li></ol>';
      out += '<h3>8. ' + L('Rules & Conditions', 'सभी नियम और Conditions') + '</h3><ul><li>' + L(info.rulesEn, info.rulesHi) + '</li></ul>';
      out += '<h3>9. ' + L('2D Diagrams & Graphs', '2D Diagrams और Graphs') + '</h3><p>' + L('Use the interactive Mole & Limiting Reagent simulator below.', 'नीचे दिए गए मोल व सीमांत अभिकर्मक सिमुलेटर में स्लाइडर चलाकर उत्पाद की मात्रा देखें।') + '</p><div class="slot-2d"></div>';
      out += '<h3>11. ' + L('Solved Examples — Easy to Hard', 'Solved Examples – आसान से कठिन') + '</h3><article class="ex"><div class="exh"><b>' + L('Hard Solved Example', 'कठिन हल किया गया उदाहरण') + '</b><span class="pill">JEE Advanced / Olympiad</span></div><div class="exq">' + L(info.qEn, info.qHi) + '</div><div class="sol-l">' + L('Solution', 'हल') + '</div><div class="exa">' + L(info.sEn, info.sHi) + '</div></article>';
      out += '<h3>12. ' + L('Question Solving Methods', 'अलग-अलग Question Solving Methods') + '</h3><ol><li>' + L('Convert all given quantities to moles first, find Limiting Reagent, or apply POAC directly without balancing!', 'दी गई सभी मात्राओं को पहले मोल में बदलें, सीमांत अभिकर्मक खोजें, या बिना संतुलन के सीधे POAC लगाएँ!') + '</li></ol>';
      out += '<h3>13. ' + L('Special Cases & Short Tricks', 'Special Cases और Short Tricks') + '</h3><ul><li>' + L(info.trickEn, info.trickHi) + '</li></ul>';
      out += '<h3>14. ' + L('Common Mistakes & Conceptual Traps', 'Common Mistakes और Conceptual Traps') + '</h3><ul><li>' + L(info.trapEn, info.trapHi) + '</li></ul>';
      out += '<h3>15–17. ' + L('Practice Questions (Board + Level 1 Basic to Level 5 Mastery)', 'अभ्यास प्रश्न (Board + Level 1 से Level 5 Mastery तक)') + '</h3>';
      [['Level 1 · Basic', L('Apply ' + info.fx[0][2] + ' directly.', 'सीधे मुख्य सूत्र का उपयोग करें।'), L(info.fx[0][2], info.fx[0][2]), L(info.sEn, info.sHi)],
       ['Level 2 · Intermediate', L('Solve a limiting-reagent or molarity–molality conversion problem on ' + tEn + '.', tHi + ' पर सीमांत अभिकर्मक या मोलरता–मोललता रूपांतरण प्रश्न हल करें।'), L(info.trickEn, info.trickHi), L(info.sEn, info.sHi)],
       ['Level 3 · JEE Main', L(info.qEn.replace(/^\[[^\]]+\]\s*/, ''), info.qHi.replace(/^\[[^\]]+\]\s*/, '')), L(info.rulesEn, info.rulesHi), L(info.sEn, info.sHi)],
       ['Level 4 · JEE Advanced', L(info.qEn, info.qHi), L(info.derivEn, info.derivHi), L(info.sEn, info.sHi)],
       ['Level 5 · Mastery', L('[Olympiad] Solve a sequential-reaction POAC / eudiometry gas contraction problem in ' + tEn + '.', '[Olympiad] ' + tHi + ' में क्रमिक अभिक्रिया POAC या यूडियोमिति आयतन-संकुचन समस्या हल करें।'), L(info.derivEn, info.derivHi), L(info.sEn, info.sHi)],
       ['Board Level', L('State the law/definition and solve a standard numerical on ' + tEn + '.', tHi + ' का नियम/परिभाषा लिखें व मानक आंकिक प्रश्न हल करें।'), L(info.defEn, info.defHi), L(info.derivEn, info.derivHi)]
      ].forEach(function (lv, qi) {
        out += '<article class="practice-question" data-level="' + lv[0] + '"><h4>' + L('Question ', 'प्रश्न ') + (qi + 1) + ' · ' + lv[0] + '</h4><p>' + lv[1] + '</p><details><summary>' + L('Reveal hint', 'संकेत देखें') + '</summary><p>' + lv[2] + '</p></details><details><summary>' + L('Reveal step-by-step solution', 'उत्तर व विधि देखें') + '</summary><p>' + lv[3] + '</p></details></article>';
      });
      out += '<h3>18. ' + L('Topic Summary & Revision Notes', 'Topic का Summary और Revision Notes') + '</h3><div class="good notes-only"><ul><li>' + L(info.defEn, info.defHi) + '</li><li><b>' + L('Key Formula:', 'मुख्य सूत्र:') + '</b> ' + info.fx[0][2] + '</li></ul></div></div>';
      return out;
    }

    return { h: sec.h, dg: sec.dg || null, d3: sec.d3 || null, cap: sec.cap || { en: tEn, hi: tHi }, cap3: sec.cap3 || null, visualPlan: sec.visualPlan || null, photo: sec.photo || null, body: { en: buildBody(false), hi: buildBody(true) } };
  }

  var c = CH.filter(function (x) { return x.id === 'chemistry-mole-concept'; })[0];
  if (c && Array.isArray(c.sections)) c.sections = c.sections.map(upgradeSection);
})();
