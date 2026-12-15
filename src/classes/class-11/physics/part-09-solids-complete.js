// Part 9 Complete Upgrade: Class 11 Physics — Chapter 8: Mechanical Properties of Solids
(function () {
  'use strict';
  var CH = window.VENU_CHAPTERS_DATA || [];
  var DG = window.VENU_DG || {};
  DG['phys8_ss_i2d'] = '<div class="i2d" data-i2d="stress_strain_2d"></div>';

  function cleanTitle(str) {
    return String(str || '').replace(/^\d+(?:\.\d+)*\.?\s*/, '').replace(/\s*—\s*अवधारणा$/, '').trim();
  }

  var BANK = [
    {
      re: /Elasticity and plasticity|Stress|Strain|Longitudinal, bulk and shear|Longitudinal, volume and shear|Plasticity/i,
      dgOverride: 'phys8_ss_i2d',
      defEn: '<b>Stress (σ):</b> Internal restoring force per unit cross-sectional area, σ = F/A (Pa = N/m²). <b>Strain (ε):</b> Fractional deformation ΔL/L, ΔV/V, or shear angle θ (dimensionless). <b>Elasticity:</b> Regaining original shape after deforming force is removed.',
      defHi: '<b>प्रतिबल (σ):</b> एकांक क्षेत्रफल पर आंतरिक प्रत्यानयन बल σ = F/A (Pa)। <b>विकृति (ε):</b> आंशिक परिवर्तन ΔL/L, ΔV/V या अपरूपण कोण θ (विमाहीन)।',
      physEn: 'Steel is MORE elastic than rubber because for the same stress, steel suffers far smaller strain (higher Young’s modulus Y)!',
      physHi: 'स्टील रबर से अधिक प्रत्यास्थ है क्योंकि समान प्रतिबल पर स्टील में विकृति बहुत कम (Y बहुत अधिक) होती है!',
      fx: [['Stress & Strain', 'प्रतिबल व विकृति', 'σ = F/A ; ε_long = ΔL/L ; ε_vol = ΔV/V ; ε_shear = Δx/L = tan θ']],
      derivEn: 'In equilibrium, internal restoring force equals applied external load F, giving σ = F/A and dimensionless ratio ε = ΔL/L.',
      derivHi: 'संतुलन में आंतरिक प्रत्यानयन बल बाह्य भार F के बराबर होता है, अतः प्रतिबल σ = F/A और विकृति ε = ΔL/L।',
      rulesEn: 'Breaking stress depends ONLY on the material—NOT on wire length or cross-sectional area!',
      rulesHi: 'भंजक प्रतिबल केवल पदार्थ की प्रकृति पर निर्भर करता है, तार की लंबाई या क्षेत्रफल पर नहीं!',
      trickEn: 'Maximum length of a wire hanging vertically under its own weight without breaking: L_max = σ_break / (ρ g)!',
      trickHi: 'अपने ही भार से बिना टूटे लटकने वाले तार की अधिकतम लंबाई L_max = σ_break / (ρ g) होती है!',
      trapEn: 'Confusing tensile stress (force ⊥ area) with shear stress (force tangential to area).',
      trapHi: 'अनुदैर्ध्य प्रतिबल (लंबवत बल) और अपरूपण प्रतिबल (स्पर्शरेखीय बल) को आपस में मिला देना।',
      qEn: '[JEE Adv] A uniform steel wire of density ρ = 7800 kg/m³ and breaking stress σ_b = 7.8 × 10⁸ Pa hangs vertically. Find the maximum length it can have without snapping under its own weight. (g = 10 m/s²)',
      qHi: '[JEE Adv] ρ = 7800 kg/m³ घनत्व व σ_b = 7.8 × 10⁸ Pa भंजक प्रतिबल वाला स्टील का तार ऊर्ध्वाधर लटका है। अपने ही भार से बिना टूटे इसकी अधिकतम लंबाई ज्ञात करें।',
      sEn: 'Maximum tension at top = M g = (A L ρ) g. Stress at top = L ρ g ≤ σ_b ⇒ L_max = (7.8 × 10⁸) / (7800 × 10) = 10⁴ m = 10 km.',
      sHi: 'शीर्ष पर प्रतिबल = L ρ g ≤ σ_b ⇒ L_max = (7.8 × 10⁸) / (7800 × 10) = 10 km।'
    },
    {
      re: /Hooke's law|Elastic limit|Stress–strain curve|Young's modulus|Extension of a wire|Series and parallel|Thermal stress/i,
      dgOverride: 'phys8_ss_i2d',
      defEn: '<b>Hooke’s Law:</b> Within proportional limit, σ ∝ ε ⇒ Y = (F/A)/(ΔL/L). <b>Thermal Stress:</b> When expansion is prevented, σ_th = Y α ΔT (F = Y A α ΔT).',
      defHi: '<b>हुक का नियम:</b> आनुपातिक सीमा तक σ = Y ε। <b>ऊष्मीय प्रतिबल:</b> प्रसार रोकने पर σ_th = Y α ΔT।',
      physEn: 'A stretched wire acts exactly like a mechanical spring of effective stiffness k_eff = Y A / L!',
      physHi: 'खिंचा हुआ तार बिल्कुल k_eff = YA/L बल नियतांक वाली स्प्रिंग की तरह व्यवहार करता है!',
      fx: [['Young’s Modulus & Thermal Stress', 'यंग गुणांक व ऊष्मीय बल', 'Y = FL/(AΔL) ; k_wire = YA/L ; ΔL_self = ρgL²/(2Y) ; σ_th = YαΔT']],
      derivEn: 'For a uniform rod hanging under own weight, tension at distance x from bottom is T(x) = (M/L)xg. Integrating d(ΔL) = T(x)dx/(YA) from 0 to L gives ΔL = MgL/(2YA) = ρgL²/(2Y).',
      derivHi: 'निचले सिरे से x दूरी पर तनाव (M/L)xg लेकर समाकलन करने पर स्व-भार से प्रसार ΔL = MgL/(2YA) = ρgL²/(2Y) मिलता है।',
      rulesEn: 'In series wires (same F): ΔL_total = ΔL₁ + ΔL₂; in parallel wires (same ΔL): F_total = F₁ + F₂.',
      rulesHi: 'श्रेणीक्रम में बल F समान रहता है और समानांतर क्रम में प्रसार ΔL समान रहता है।',
      trickEn: 'Two clamped rods in series (L₁, Y₁, α₁ and L₂, Y₂, α₂) heated by ΔT: common compressive force F = (L₁α₁ + L₂α₂)ΔT / [L₁/(Y₁A₁) + L₂/(Y₂A₂)]!',
      trickHi: 'दो स्थिर छड़ों को ΔT गर्म करने पर उभयनिष्ठ ऊष्मीय बल F = (L₁α₁ + L₂α₂)ΔT / [L₁/(Y₁A₁) + L₂/(Y₂A₂)] होता है!',
      trapEn: 'Forgetting the factor of 1/2 in self-weight elongation ΔL = MgL/(2YA)!',
      trapHi: 'स्व-भार के कारण प्रसार में 1/2 का गुणांक भूल जाना (सही मान MgL/2YA है)!',
      qEn: '[JEE Adv] A uniform rod of mass M, length L, cross-section A, and Young’s modulus Y hangs from a ceiling. Find the elastic elongation ΔL and elastic energy stored in the rod due to its own weight.',
      qHi: '[JEE Adv] M द्रव्यमान, L लंबाई, A क्षेत्रफल व Y यंग गुणांक वाली छड़ छत से लटकी है। अपने ही भार से इसमें कुल प्रसार ΔL व संचित प्रत्यास्थ ऊर्जा ज्ञात करें।',
      sEn: 'At x from bottom, T(x) = Mgx/L. Elongation ΔL = ∫₀^L [Mgx/(LYA)] dx = MgL/(2YA). Energy U = ∫₀^L [T(x)²/(2YA)] dx = [M²g²/(2L²YA)] (L³/3) = M²g²L / (6YA).',
      sHi: 'ΔL = ∫₀^L (Mgx/LYA)dx = MgL/(2YA)। संचित ऊर्जा U = ∫₀^L [T²/(2YA)]dx = M²g²L / (6YA)।'
    },
    {
      re: /Bulk modulus|Shear modulus|Poisson's ratio|Elastic potential energy|Work done in stretching|Applications/i,
      dgOverride: 'phys8_ss_i2d',
      defEn: '<b>Bulk Modulus:</b> B = −ΔP/(ΔV/V); Compressibility κ = 1/B. <b>Shear Modulus:</b> G = (F/A)/θ. <b>Poisson’s Ratio:</b> ν = −(Δr/r)/(ΔL/L) (−1 ≤ ν ≤ 0.5). <b>Energy Density:</b> u = ½ σ ε = σ²/(2Y) = ½ Y ε².',
      defHi: '<b>आयतन गुणांक:</b> B = −ΔP/(ΔV/V)। <b>दृढ़ता गुणांक:</b> G = (F/A)/θ। <b>प्वासों अनुपात:</b> ν = −(Δr/r)/(ΔL/L)। <b>ऊर्जा घनत्व:</b> u = ½ σ ε = σ²/(2Y)।',
      physEn: 'When a wire is stretched rapidly under load F, work done by load is F·ΔL while elastic energy stored is only ½ F·ΔL—the remaining ½ F·ΔL turns into heat/oscillations!',
      physHi: 'भार F से तार खींचने पर भार का कार्य F·ΔL होता है, पर संचित ऊर्जा केवल ½ F·ΔL होती है—शेष आधी ऊर्जा ऊष्मा/दोलन में बदल जाती है!',
      fx: [['Moduli & Energy Relations', 'गुणांक व ऊर्जा संबंध', 'B = −ΔP/(ΔV/V) ; G = F/(Aθ) ; Y = 2G(1 + ν) = 3B(1 − 2ν) ; u = ½σε = σ²/(2Y)']],
      derivEn: 'Fractional volume change under tension: V = πr²L ⇒ ΔV/V = 2(Δr/r) + ΔL/L = (1 − 2ν)(ΔL/L). Since volume cannot decrease under tension, ν ≤ 0.5.',
      derivHi: 'आयतन परिवर्तन ΔV/V = 2(Δr/r) + ΔL/L = (1 − 2ν)(ΔL/L) से प्वासों अनुपात की सीमा ν ≤ 0.5 सिद्ध होती है।',
      rulesEn: 'Only solids have non-zero Shear Modulus G; liquids and gases have G = 0.',
      rulesHi: 'दृढ़ता गुणांक G केवल ठोसों का होता है; द्रव व गैस में G = 0।',
      trickEn: 'Density change under pressure ΔP: Δρ/ρ = −ΔV/V = ΔP / B!',
      trickHi: 'दाब ΔP बढ़ाने पर घनत्व में आंशिक वृद्धि सीधे Δρ/ρ = ΔP / B होती है!',
      trapEn: 'Using Y = 9BG/(3B+G) wrong or forgetting ν = 0.5 corresponds to an incompressible (ΔV = 0) material.',
      trapHi: 'असंपीड्य पदार्थ (ΔV = 0) के लिए ν = 0.5 होता है यह भूल जाना।',
      qEn: '[JEE Adv] A solid sphere of radius R and bulk modulus B is subjected to uniform hydrostatic pressure P. Find the fractional decrease in its radius (−ΔR/R) and total elastic energy stored.',
      qHi: '[JEE Adv] B आयतन गुणांक वाले R त्रिज्या के ठोस गोले पर एकसमान दाब P लगाया जाता है। त्रिज्या में आंशिक कमी (−ΔR/R) और संचित प्रत्यास्थ ऊर्जा ज्ञात करें।',
      sEn: 'ΔV/V = 3(ΔR/R) = −P/B ⇒ −ΔR/R = P/(3B). Energy density u = ½ P (P/B) = P²/(2B), so total energy U = u · (4/3)πR³ = (2πR³ P²)/(3B).',
      sHi: 'ΔV/V = 3(ΔR/R) = −P/B ⇒ −ΔR/R = P/(3B)। कुल ऊर्जा U = [P²/(2B)] × (4/3)πR³ = (2πR³ P²)/(3B)।'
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

    function buildBody(isHi) {
      var L = function (e, h) { return isHi ? h : e; }, title = isHi ? tHi : tEn, orig = isHi ? origHi : origEn;
      var out = '<div class="part-topic" data-part-complete="1">';
      out += '<h3>1. ' + L('Introduction', 'Topic का परिचय (Introduction)') + '</h3><p>' + L('This topic covers <b>' + tEn + '</b> completely—from interatomic restoring forces to JEE Advanced elasticity problems.', 'इस टॉपिक में <b>' + tHi + '</b> की पूरी अवधारणा—अंतरापरमाण्विक बल से लेकर JEE Advanced स्तर के प्रत्यास्थता प्रश्नों तक—शामिल है।') + '</p>';
      out += '<h3>2. ' + L('Basic Concept — From Scratch', 'Basic Concept – बिल्कुल शुरुआत से') + '</h3>' + orig;
      out += '<div class="def-box"><b>📘 3. ' + L('Definition & Key Terms', 'Definition और महत्वपूर्ण Terms') + ':</b> ' + L(info.defEn, info.defHi) + '</div>';
      out += '<h3>4. ' + L('Physical Meaning — What Really Happens', 'Physical Meaning – असल में क्या हो रहा है') + '</h3><p>' + L(info.physEn, info.physHi) + '</p>';
      out += '<h3>5. ' + L('Types / Classification', 'सभी प्रकार (Types / Classification)') + '</h3><ul><li>' + L('Tensile/Compressive, Volumetric (Hydraulic), and Shear deformations in ' + title + '.', title + ' में अनुदैर्ध्य, आयतन व अपरूपण विरूपण के प्रकार।') + '</li></ul>';
      out += '<h3>6. ' + L('All Necessary Formulas', 'सभी जरूरी Formulas') + '</h3><div class="fbox">' + info.fx.map(function (f) { return '<div class="frow"><div class="fl">' + L(f[0], f[1]) + '</div><div class="fx">' + f[2] + '</div></div>'; }).join('') + '</div>';
      out += '<h3>7. ' + L('Formula Derivation — Step by Step', 'Formula की Derivation – Step by Step') + '</h3><ol><li>' + L(info.derivEn, info.derivHi) + '</li></ol>';
      out += '<h3>8. ' + L('Rules & Conditions', 'सभी नियम और Conditions') + '</h3><ul><li>' + L(info.rulesEn, info.rulesHi) + '</li></ul>';
      out += '<h3>9. ' + L('2D Diagrams & Graphs', '2D Diagrams और Graphs') + '</h3><p>' + L('Use the interactive Stress–Strain & Wire Extension simulator below.', 'नीचे दिए गए प्रतिबल–विकृति व तार प्रसार सिमुलेटर में स्लाइडर चलाकर बदलाव देखें।') + '</p><div class="slot-2d"></div>';
      out += '<h3>11. ' + L('Solved Examples — Easy to Hard', 'Solved Examples – आसान से कठिन') + '</h3><article class="ex"><div class="exh"><b>' + L('Hard Solved Example', 'कठिन हल किया गया उदाहरण') + '</b><span class="pill">JEE Advanced / Olympiad</span></div><div class="exq">' + L(info.qEn, info.qHi) + '</div><div class="sol-l">' + L('Solution', 'हल') + '</div><div class="exa">' + L(info.sEn, info.sHi) + '</div></article>';
      out += '<h3>12. ' + L('Question Solving Methods', 'अलग-अलग Question Solving Methods') + '</h3><ol><li>' + L('Treat elastic wires as springs with k = YA/L and integrate T(x)dx/(YA) when tension varies along length.', 'तार को k = YA/L वाली स्प्रिंग मानें और परिवर्ती तनाव में ∫T(x)dx/(YA) से समाकलन करें।') + '</li></ol>';
      out += '<h3>13. ' + L('Special Cases & Short Tricks', 'Special Cases और Short Tricks') + '</h3><ul><li>' + L(info.trickEn, info.trickHi) + '</li></ul>';
      out += '<h3>14. ' + L('Common Mistakes & Conceptual Traps', 'Common Mistakes और Conceptual Traps') + '</h3><ul><li>' + L(info.trapEn, info.trapHi) + '</li></ul>';
      out += '<h3>15–17. ' + L('Practice Questions (Board + Level 1 Basic to Level 5 Mastery)', 'अभ्यास प्रश्न (Board + Level 1 से Level 5 Mastery तक)') + '</h3>';
      
  function getHardLevels(enTitle, hiTitle, info, isHi) {
    var L = function (e, h) { return isHi ? h : e; };
    var t = enTitle || '';
    var q4En = info.qEn, q4Hi = info.qHi, s4En = info.sEn, s4Hi = info.sHi;
    var fx0 = (info.fx && info.fx[0] && info.fx[0][2]) || '';
    var dEn = info.defEn || '', dHi = info.defHi || '';
    var drEn = info.derivEn || info.physEn || '', drHi = info.derivHi || info.physHi || '';
    var trEn = info.trickEn || info.physEn || '', trHi = info.trickHi || info.physHi || '';
    var l1En, l1Hi, l1sEn, l1sHi, l2En, l2Hi, l2sEn, l2sHi, l3En, l3Hi, l3sEn, l3sHi, l5En, l5Hi, l5sEn, l5sHi;
    {
      l1En = 'A wire of length 2 m and cross-section 1 mm² stretches by 1 mm under 100 N. Find Young’s modulus Y.'; l1Hi = '2 m लंबा व 1 mm² क्षेत्रफल का तार 100 N से 1 mm बढ़ता है। Y ज्ञात करें।'; l1sEn = 'Y = (100 × 2)/(10⁻⁶ × 10⁻³) = 2 × 10¹¹ Pa.'; l1sHi = 'Y = (100 × 2)/(10⁻⁶ × 10⁻³) = 2 × 10¹¹ Pa.';
      l2En = 'Find the elastic energy stored per unit volume in a steel wire stretched by strain 0.001 (Y = 2×10¹¹ Pa).'; l2Hi = '0.001 विकृति वाले स्टील तार में प्रति एकांक आयतन संचित ऊर्जा ज्ञात करें।'; l2sEn = 'u = ½ Y ε² = 0.5 × 2×10¹¹ × 10⁻⁶ = 10⁵ J/m³.'; l2sHi = 'u = ½ Y ε² = 0.5 × 2×10¹¹ × 10⁻⁶ = 10⁵ J/m³.';
      l3En = '[JEE Main] Two wires of identical length L and radius r, made of steel (Y₁ = 2×10¹¹ Pa) and copper (Y₂ = 1×10¹¹ Pa), are joined end-to-end and stretched by a load M. Find the ratio of elastic energy stored in steel to that in copper.'; l3Hi = '[JEE Main] समान लंबाई व त्रिज्या के स्टील (Y₁ = 2×10¹¹ Pa) व ताँबे (Y₂ = 1×10¹¹ Pa) के तार श्रेणीक्रम में जोड़कर M भार से खींचे जाते हैं। दोनों में संचित ऊर्जाओं का अनुपात ज्ञात करें।'; l3sEn = 'In series, force F and stress σ are equal! u = σ²/(2Y) ⇒ U_steel / U_copper = Y₂ / Y₁ = 1 / 2.'; l3sHi = 'In series, force F and stress σ are equal! u = σ²/(2Y) ⇒ U_steel / U_copper = Y₂ / Y₁ = 1 / 2.';
      l5En = '[Olympiad / Irodov] A thin uniform ring of mass m, radius R, cross-section A, and Young’s modulus Y rotates in its own plane about its center with angular velocity ω. Find the radial increase ΔR and tension T in the ring.'; l5Hi = '[Olympiad / Irodov] m द्रव्यमान, R त्रिज्या, A अनुप्रस्थ काट व Y यंग गुणांक का पतला वलय अपने केंद्र के परितः ω से घूम रहा है। वलय में तनाव T तथा त्रिज्या वृद्धि ΔR ज्ञात करें।'; l5sEn = 'Element dθ has mass dm = (m/2π)dθ. Centripetal force: 2T sin(dθ/2) = dm ω² R ⇒ T dθ = (m/2π)ω²R dθ ⇒ T = m ω² R / (2π). Stress σ = T/A, strain = ΔR/R = σ/Y ⇒ ΔR = m ω² R² / (2π Y A)!'; l5sHi = 'Element dθ has mass dm = (m/2π)dθ. Centripetal force: 2T sin(dθ/2) = dm ω² R ⇒ T dθ = (m/2π)ω²R dθ ⇒ T = m ω² R / (2π). Stress σ = T/A, strain = ΔR/R = σ/Y ⇒ ΔR = m ω² R² / (2π Y A)!';
    }
    return [
      ['Level 1 · Basic', L(l1En, l1Hi), L('Apply: ' + fx0, 'सूत्र लगाएँ: ' + fx0), L(l1sEn, l1sHi)],
      ['Level 2 · Intermediate', L(l2En, l2Hi), L(trEn, trHi), L(l2sEn, l2sHi)],
      ['Level 3 · JEE Main', L(l3En, l3Hi), L(info.rulesEn || trEn, info.rulesHi || trHi), L(l3sEn, l3sHi)],
      ['Level 4 · JEE Advanced', L(q4En, q4Hi), L(trEn, trHi), L(s4En, s4Hi)],
      ['Level 5 · Mastery', L(l5En, l5Hi), L(drEn, drHi), L(l5sEn, l5sHi)],
      ['Board Level', L('State and derive the core relation of ' + enTitle + ': ' + fx0, hiTitle + ' की परिभाषा, भौतिक अर्थ और मुख्य सूत्र (' + fx0 + ') की व्युत्पत्ति लिखें।'), L(dEn, dHi), L(drEn, drHi)]
    ];
  }

      getHardLevels(tEn, tHi, info, isHi).forEach(function (lv, qi) {
        out += '<article class="practice-question" data-level="' + lv[0] + '"><h4>' + L('Question ', 'प्रश्न ') + (qi + 1) + ' · ' + lv[0] + '</h4><p>' + lv[1] + '</p>' +
          '<details><summary>' + L('Reveal hint', 'संकेत देखें') + '</summary><p>' + lv[2] + '</p></details>' +
          '<details><summary>' + L('Reveal step-by-step solution', 'उत्तर व विधि देखें') + '</summary><p>' + lv[3] + '</p></details></article>';
      });
      out += '<h3>18. ' + L('Topic Summary & Revision Notes', 'Topic का Summary और Revision Notes') + '</h3><div class="good notes-only"><ul><li>' + L(info.defEn, info.defHi) + '</li><li><b>' + L('Key Formula:', 'मुख्य सूत्र:') + '</b> ' + info.fx[0][2] + '</li></ul></div></div>';
      return out;
    }

    return { h: sec.h, dg: info.dgOverride || sec.dg || null, d3: null, cap: sec.cap || { en: tEn, hi: tHi }, cap3: null, body: { en: buildBody(false), hi: buildBody(true) } };
  }

  var ch8 = CH.filter(function (c) { return c.id === 'physics-mechanical-solids'; })[0];
  if (ch8 && Array.isArray(ch8.sections)) ch8.sections = ch8.sections.map(upgradeSection);
})();
