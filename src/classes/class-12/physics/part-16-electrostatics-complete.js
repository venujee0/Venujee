// Part 16 Complete Upgrade: Class 12 Physics — Chapter 1: Electric Charges and Fields
(function () {
  'use strict';
  var CH = window.VENU_CHAPTERS_DATA || [];
  var DG = window.VENU_DG || {};
  DG['phys12_c1_i2d'] = window.VENU_I2D_SVG('coulomb_dipole_2d');

  function cleanTitle(str) {
    return String(str || '').replace(/^\d+(?:\.\d+)*\.?\s*/, '').replace(/[.;]+$/, '').trim();
  }

  var BANK = [
    {
      re: /Electric charge|Conductors, insulators|Methods of charging|Conservation of charge/i,
      dgOverride: 'phys12_c1_i2d',
      defEn: '<b>Electric Charge:</b> Intrinsic scalar property of matter causing electromagnetic interaction (SI: Coulomb, 1 C = 6.25×10¹⁸ e). <b>Quantisation:</b> q = ±ne (e = 1.6×10⁻¹⁹ C). <b>Conservation:</b> Total algebraic charge of an isolated system is invariant.',
      defHi: '<b>विद्युत आवेश:</b> पदार्थ का मूल अदिश गुण जो विद्युतचुंबकीय बल उत्पन्न करता है (SI: कूलॉम)। <b>क्वांटमीकरण:</b> q = ±ne। <b>संरक्षण:</b> विलगित निकाय का कुल आवेश सदैव नियत रहता है।',
      physEn: 'Charging by induction redistributes charges without contact—even a neutral conductor is attracted by a charged rod because induced opposite charge sits closer!',
      physHi: 'प्रेरण द्वारा आवेशन में बिना स्पर्श के आवेश पुनर्वितरित होता है—इसीलिए आवेशित छड़ उदासीन चालक को भी आकर्षित करती है!',
      fx: [['Charge Quantisation', 'आवेश क्वांटमीकरण', 'q = ±n e (e = 1.6 × 10⁻¹⁹ C) ; Σq_before = Σq_after']],
      derivEn: 'Because electrons are discrete elementary carriers, any net macroscopic transfer involves an integer count n of electrons: q = ±ne.',
      derivHi: 'इलेक्ट्रॉन विविक्त कण हैं, अतः किसी भी वस्तु पर कुल आवेश e का पूर्णांक गुणज q = ±ne होता है।',
      rulesEn: 'Charge is relativistically invariant (does NOT change with speed), unlike mass!',
      rulesHi: 'आवेश वेग पर निर्भर नहीं करता (सापेक्षिक रूप से निश्चर होता है), जबकि द्रव्यमान बदलता है!',
      trickEn: 'Two identical conducting spheres with charges q₁ and q₂ touched and separated share charge equally: (q₁ + q₂)/2 each!',
      trickHi: 'दो समान चालक गोलों (q₁ व q₂) को स्पर्श कर अलग करने पर दोनों पर आवेश (q₁ + q₂)/2 हो जाता है!',
      trapEn: 'Thinking a positively charged body only attracts negative charges—it can also attract a NEUTRAL conductor via induction!',
      trapHi: 'यह मान लेना कि आवेशित वस्तु केवल विपरीत आवेश को ही खींचती है—यह प्रेरण द्वारा उदासीन चालक को भी आकर्षित कर सकती है!',
      qEn: '[JEE Adv] Two identical small conducting spheres carry charges +5 μC and −1 μC at separation d, attracting with force F. They are touched together and placed back at separation d/2. Find the new force in terms of F.',
      qHi: '[JEE Adv] d दूरी पर रखे दो समान गोलों पर +5 μC व −1 μC आवेश है और आकर्षण बल F है। उन्हें स्पर्श कराकर d/2 दूरी पर रखने पर नया बल F के पदों में ज्ञात करें।',
      sEn: 'Initial force F = k(5)(1)/d² = 5k/d². After touching, each gets (5 − 1)/2 = +2 μC. At separation d/2: F_new = k(2)(2)/(d/2)² = 16k/d² = (16/5)F = 3.2 F (repulsive).',
      sHi: 'स्पर्श के बाद प्रत्येक पर आवेश = (5−1)/2 = +2 μC। d/2 दूरी पर F_new = k(2)(2)/(d/2)² = 16k/d² = 3.2 F (प्रतिकर्षी)।'
    },
    {
      re: /Coulomb|permittivity|Principle of superposition|Resultant force|Continuous charge|Electric field|field lines/i,
      dgOverride: 'phys12_c1_i2d',
      defEn: '<b>Coulomb’s Law:</b> F = k q₁q₂/r² = (1/4πε₀ε_r)(q₁q₂/r²), k = 9×10⁹ N·m²/C². <b>Electric Field:</b> E = lim(q₀→0) F/q₀ = kq/r² r̂ (N/C = V/m).',
      defHi: '<b>कूलॉम नियम:</b> F = k q₁q₂/r² (k = 9×10⁹)। <b>विद्युत क्षेत्र:</b> E = F/q₀ = kq/r² r̂ (N/C या V/m)।',
      physEn: 'Electric field lines start on +q, end on −q, NEVER cross each other, NEVER form closed loops in electrostatics, and are always perpendicular to a conductor surface!',
      physHi: 'विद्युत क्षेत्र रेखाएँ +q से निकलकर −q पर समाप्त होती हैं, कभी एक-दूसरे को नहीं काटतीं और स्थिरवैद्युतिकी में कभी बंद लूप नहीं बनातीं!',
      fx: [['Coulomb & Continuous E', 'कूलॉम व सतत क्षेत्र', 'F = k q₁q₂/r² ; E_ring(axis) = kQx/(R²+x²)^{3/2} ; E_arc = (2kλ/R)sin(α/2)']],
      derivEn: 'For a uniformly charged arc of linear density λ, radius R, angle α: dE_x = (k λ R dθ / R²) cos θ. Integrating from −α/2 to +α/2 gives E = (2kλ/R) sin(α/2) along bisector.',
      derivHi: 'α कोण वाले आवेशित चाप के लिए dE cos θ का −α/2 से +α/2 तक समाकलन करने पर E = (2kλ/R) sin(α/2) प्राप्त होता है।',
      rulesEn: 'In a medium of dielectric constant K, net force between two point charges drops by factor K: F_med = F_vac / K!',
      rulesHi: 'K परावैद्युतांक वाले माध्यम में दो बिंदु आवेशों के बीच कुल बल घटकर F_vac / K रह जाता है!',
      trickEn: 'In any regular n-gon with identical charges q at (n−1) corners, the net field at center equals the field of ONE missing charge (−q) at the empty corner!',
      trickHi: 'समबहुभुज के (n−1) कोनों पर समान आवेश q होने पर केंद्र पर परिणामी क्षेत्र केवल खाली कोने पर रखे एक (−q) आवेश के बराबर होता है!',
      trapEn: 'Thinking electrostatic field lines represent particle trajectories—a charged particle follows a field line ONLY if it starts from rest and the line is straight!',
      trapHi: 'क्षेत्र रेखा को आवेशित कण का गति-पथ मान लेना—कण केवल सीधी क्षेत्र रेखा पर विराम से चलने पर ही उसका अनुसरण करता है!',
      qEn: '[JEE Adv] A thin semicircular ring of radius R carries total positive charge +Q uniformly on one quadrant and −Q uniformly on the other quadrant. Find the magnitude and direction of the electric field at the center.',
      qHi: '[JEE Adv] R त्रिज्या की अर्धवृत्ताकार वलय के एक चतुर्थांश पर +Q तथा दूसरे चतुर्थांश पर −Q समान रूप से वितरित है। केंद्र पर विद्युत क्षेत्र का परिमाण व दिशा ज्ञात करें।',
      sEn: 'Linear density λ = Q / (πR/2) = 2Q/(πR). Each 90° quadrant creates E₁ = (2kλ/R) sin 45° = (√2 k λ)/R = 2√2 kQ/(πR²) along its bisector (45°). Since the two bisectors are at 90° and +Q pushes while −Q pulls, both components along the diameter separating them ADD: E_net = √2 E₁ = 4 k Q / (π R²) = Q / (π² ε₀ R²) directed from +Q toward −Q!',
      sHi: 'प्रत्येक 90° चतुर्थांश से E₁ = 2√2 kQ/(πR²) बनता है। दोनों घटक जुड़कर केंद्र पर E_net = 4kQ/(πR²) = Q/(π²ε₀R²) देते हैं (+Q से −Q की ओर)!'
    },
    {
      re: /dipole|torque|non-uniform field/i,
      has3D: true,
      d3Key: 'dipole3d',
      dgOverride: 'phys12_c1_i2d',
      defEn: '<b>Electric Dipole Moment:</b> p = q(2a) directed from −q to +q. <b>Far-Field (r ≫ a):</b> E_axial = 2kp/r³ (along p), E_eq = kp/r³ (opposite to p), E(r, θ) = (kp/r³)√(1 + 3 cos²θ). <b>In Uniform E:</b> F_net = 0, τ = p × E (τ = pE sin θ).',
      defHi: '<b>विद्युत द्विध्रुव आघूर्ण:</b> p = q(2a) (−q से +q)। <b>सुदूर क्षेत्र:</b> E_axial = 2kp/r³, E_eq = kp/r³। <b>समान क्षेत्र में:</b> F_net = 0, τ = p × E।',
      physEn: 'In a UNIFORM field, a dipole experiences zero net force and only rotates; in a NON-UNIFORM field, it experiences BOTH torque AND net force F = (p·∇)E = p(dE/dr)!',
      physHi: 'समान विद्युत क्षेत्र में द्विध्रुव पर नेट बल शून्य होता है; असमान क्षेत्र में बल F = p(dE/dr) भी लगता है!',
      fx: [['Dipole Field & Force', 'द्विध्रुव सूत्र', 'E_axial = 2kp/r³ ; E_eq = kp/r³ ; τ = pE sin θ ; F_nonuniform = p(dE/dr) ; T_osc = 2π√(I/(pE))']],
      derivEn: 'On axis: E = kq/(r−a)² − kq/(r+a)² = 4kqar/(r²−a²)² ≈ 2kp/r³ for r ≫ a.',
      derivHi: 'अक्षीय रेखा पर E = kq/(r−a)² − kq/(r+a)² में r ≫ a रखने पर 2kp/r³ प्राप्त होता है।',
      rulesEn: 'For a dipole making angle θ with p, resultant E makes angle α with radial vector r such that tan α = ½ tan θ!',
      rulesHi: 'किसी कोण θ पर स्थित बिंदु पर परिणामी क्षेत्र और r के बीच कोण α के लिए tan α = ½ tan θ होता है!',
      trickEn: 'Force between two collinear dipoles p₁, p₂ at separation r: F = 6 k p₁ p₂ / r⁴ (falls off as 1/r⁴)!',
      trickHi: 'r दूरी पर रखे दो समरेखीय द्विध्रुवों के बीच बल F = 6 k p₁ p₂ / r⁴ होता है!',
      trapEn: 'Taking direction of p from +q to −q (in physics, p ALWAYS points from −q to +q)!',
      trapHi: 'द्विध्रुव आघूर्ण की दिशा +q से −q मान लेना—भौतिकी में यह हमेशा −q से +q होती है!',
      qEn: '[JEE Adv] A small electric dipole of dipole moment p is placed at distance r from an infinitely long uniformly charged wire of linear charge density λ, with p pointing radially toward the wire. Find the magnitude and direction of the net force on the dipole.',
      qHi: '[JEE Adv] λ रेखीय आवेश घनत्व वाले अनंत लंबे तार से r दूरी पर p द्विध्रुव आघूर्ण का छोटा द्विध्रुव तार की ओर त्रिज्य रूप से रखा है। द्विध्रुव पर नेट बल ज्ञात करें।',
      sEn: 'Field of wire E(r) = λ / (2πε₀ r) radially outward. Since p points radially inward (−r̂), U = −p·E = +p λ / (2πε₀ r). Force F = −dU/dr = +p λ / (2πε₀ r²) (repulsive? Wait: +q is closer to wire where E is stronger? Wait: p points TOWARD wire means +q is closer to wire, −q is farther! Wait: +q feels stronger outward push ⇒ net force is AWAY from wire, F = p λ / (2πε₀ r²) outward!).',
      sHi: 'तार का क्षेत्र E(r) = λ/(2πε₀r) बाहर की ओर है। चूँकि p तार की ओर है, +q तार के पास (अधिक बल बाहर) और −q दूर है, अतः परिणामी बल F = p|dE/dr| = pλ/(2πε₀r²) तार से दूर (प्रतिकर्षी) होगा!'
    },
    {
      re: /Electric flux|Gauss's law|Gaussian surfaces|infinitely long|plane sheet|spherical shell|Symmetry, superposition|shielding/i,
      has3D: true,
      d3Key: 'gauss3d',
      dgOverride: 'phys12_c1_i2d',
      defEn: '<b>Electric Flux:</b> Φ = ∫ E · dA (N·m²/C). <b>Gauss’s Law:</b> ∮ E · dA = q_enc / ε₀. <b>Standard Fields:</b> Infinite line: λ/(2πε₀r); Infinite non-conducting sheet: σ/(2ε₀); Conducting plate: σ/ε₀; Thin shell: E_in = 0, E_out = kQ/r².',
      defHi: '<b>विद्युत फ्लक्स:</b> Φ = ∫ E · dA। <b>गॉस नियम:</b> ∮ E · dA = q_enc / ε₀। <b>मानक क्षेत्र:</b> अनंत तार λ/(2πε₀r); अचालक चादर σ/(2ε₀); चालक प्लेट σ/ε₀; गोलीय खोल के भीतर E = 0।',
      physEn: 'Flux through a closed surface depends ONLY on the charge ENCLOSED inside—charges outside contribute ZERO net flux, even though they DO affect E at every point on the surface!',
      physHi: 'बंद पृष्ठ से कुल फ्लक्स केवल भीतर बंद आवेश q_enc पर निर्भर करता है; बाहरी आवेशों का कुल फ्लक्स शून्य होता है (यद्यपि वे पृष्ठ पर E बदलते हैं)!',
      fx: [['Gauss Law Results', 'गॉस नियम के सूत्र', '∮ E·dA = q_enc/ε₀ ; E_line = λ/(2πε₀r) ; E_sheet = σ/(2ε₀) ; E_sphere(in) = ρr/(3ε₀)']],
      derivEn: 'For a sphere of radius r around point charge q: E is uniform and ∥ dA ⇒ Φ = E(4πr²) = q/ε₀ ⇒ E = q/(4πε₀r²).',
      derivHi: 'q के चारों ओर r त्रिज्या के गोले पर E और dA समानांतर हैं ⇒ E(4πr²) = q/ε₀ से कूलॉम क्षेत्र सिद्ध होता है।',
      rulesEn: 'Symmetry cube tricks: charge q at CENTER of cube ⇒ flux/face = q/(6ε₀); at CORNER of cube ⇒ q/(8×3 ε₀) = q/(24ε₀) through each of the 3 opposite faces (0 through adjacent 3 faces)!',
      rulesHi: 'घन सममिति: केंद्र पर q ⇒ प्रत्येक फलक से q/(6ε₀); कोने पर q ⇒ 3 संलग्न फलकों से 0 तथा शेष 3 फलकों में से प्रत्येक से q/(24ε₀)!',
      trickEn: 'Flux through a circular disc of radius R due to charge q at distance x on its axis: Φ = (q / 2ε₀)(1 − cos θ) where cos θ = x / √(R² + x²)!',
      trickHi: 'अक्ष पर x दूरी पर रखे आवेश q से R त्रिज्या की चकती से गुजरने वाला फ्लक्स: Φ = (q/2ε₀)[1 − x/√(R²+x²)]!',
      trapEn: 'Saying E = 0 on a Gaussian surface whenever q_enc = 0—q_enc = 0 only guarantees NET FLUX Φ = 0, NOT E = 0 everywhere!',
      trapHi: 'यदि q_enc = 0 हो तो पृष्ठ पर E = 0 मान लेना—q_enc = 0 केवल कुल फ्लक्स Φ = 0 बताता है, E = 0 नहीं!',
      qEn: '[JEE Adv] A point charge +q is placed at a distance a/2 directly above the center of a square of side a. Find the electric flux passing through the square.',
      qHi: '[JEE Adv] a भुजा वाले वर्ग के केंद्र से ठीक ऊपर a/2 दूरी पर +q आवेश रखा है। वर्ग से गुजरने वाला विद्युत फ्लक्स ज्ञात करें।',
      sEn: 'Imagine a closed cube of side a enclosing +q at its exact center! All 6 faces are symmetric at distance a/2 from +q. By Gauss’s law, total flux = q/ε₀, so flux through ONE square face = q / (6 ε₀).',
      sHi: 'वर्ग को a भुजा वाले घन का एक फलक मानें जिसके केंद्र पर +q रखा है। सममिति से 6 फलकों में से एक वर्ग से फ्लक्स = q / (6ε₀)।'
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
    var use3D = !!info.has3D;

    function buildBody(isHi) {
      var L = function (e, h) { return isHi ? h : e; }, title = isHi ? tHi : tEn, orig = isHi ? origHi : origEn;
      var out = '<div class="part-topic" data-part-complete="1">';
      out += '<h3>1. ' + L('Introduction', 'Topic का परिचय (Introduction)') + '</h3><p>' + L('This topic covers <b>' + tEn + '</b> completely—from Coulomb’s law to JEE Advanced Gauss-symmetry & continuous-charge integrals.', 'इस टॉपिक में <b>' + tHi + '</b> की पूरी अवधारणा—कूलॉम नियम से लेकर JEE Advanced गॉस सममिति व सतत आवेश समाकलन तक—शामिल है।') + '</p>';
      out += '<h3>2. ' + L('Basic Concept — From Scratch', 'Basic Concept – बिल्कुल शुरुआत से') + '</h3>' + orig;
      out += '<div class="def-box"><b>📘 3. ' + L('Definition & Key Terms', 'Definition और महत्वपूर्ण Terms') + ':</b> ' + L(info.defEn, info.defHi) + '</div>';
      out += '<h3>4. ' + L('Physical Meaning — What Really Happens', 'Physical Meaning – असल में क्या हो रहा है') + '</h3><p>' + L(info.physEn, info.physHi) + '</p>';
      out += '<h3>5. ' + L('Types / Classification', 'सभी प्रकार (Types / Classification)') + '</h3><ul><li>' + L('Discrete vs Continuous distributions, and Uniform vs Non-uniform field cases in ' + title + '.', title + ' में विविक्त बनाम सतत आवेश वितरण और समरूप/असमरूप क्षेत्र के प्रकार।') + '</li></ul>';
      out += '<h3>6. ' + L('All Necessary Formulas', 'सभी जरूरी Formulas') + '</h3><div class="fbox">' + info.fx.map(function (f) { return '<div class="frow"><div class="fl">' + L(f[0], f[1]) + '</div><div class="fx">' + f[2] + '</div></div>'; }).join('') + '</div>';
      out += '<h3>7. ' + L('Formula Derivation — Step by Step', 'Formula की Derivation – Step by Step') + '</h3><ol><li>' + L(info.derivEn, info.derivHi) + '</li></ol>';
      out += '<h3>8. ' + L('Rules & Conditions', 'सभी नियम और Conditions') + '</h3><ul><li>' + L(info.rulesEn, info.rulesHi) + '</li></ul>';
      out += '<h3>9. ' + L('2D Diagrams & Graphs', '2D Diagrams और Graphs') + '</h3><p>' + L('Use the interactive Electric Dipole & Field simulator below.', 'नीचे दिए गए विद्युत द्विध्रुव व क्षेत्र सिमुलेटर में कोण θ व आघूर्ण p बदलकर देखें।') + '</p><div class="slot-2d"></div>';
      if (use3D) out += '<h3>10. ' + L('3D Model / Animation', '3D Model / Animation') + '</h3><p>' + L('Explore the interactive 3D electrostatic field / Gaussian surface model below.', 'नीचे दिए गए 3D मॉडल में त्रिविमीय विद्युत क्षेत्र व गॉसीय पृष्ठ देखें।') + '</p><div class="slot-3d"></div>';
      out += '<h3>11. ' + L('Solved Examples — Easy to Hard', 'Solved Examples – आसान से कठिन') + '</h3><article class="ex"><div class="exh"><b>' + L('Hard Solved Example', 'कठिन हल किया गया उदाहरण') + '</b><span class="pill">JEE Advanced / Olympiad</span></div><div class="exq">' + L(info.qEn, info.qHi) + '</div><div class="sol-l">' + L('Solution', 'हल') + '</div><div class="exa">' + L(info.sEn, info.sHi) + '</div></article>';
      out += '<h3>12. ' + L('Question Solving Methods', 'अलग-अलग Question Solving Methods') + '</h3><ol><li>' + L('Use symmetry (cube, sphere, cylinder) for Gauss’s Law, or slice into dq elements and integrate vector components.', 'गॉस नियम में सममिति (घन, गोला, बेलन) का उपयोग करें या सूक्ष्म अवयव dq लेकर घटक समाकलित करें।') + '</li></ol>';
      out += '<h3>13. ' + L('Special Cases & Short Tricks', 'Special Cases और Short Tricks') + '</h3><ul><li>' + L(info.trickEn, info.trickHi) + '</li></ul>';
      out += '<h3>14. ' + L('Common Mistakes & Conceptual Traps', 'Common Mistakes और Conceptual Traps') + '</h3><ul><li>' + L(info.trapEn, info.trapHi) + '</li></ul>';
      out += '<h3>15–17. ' + L('Practice Questions (Board + Level 1 Basic to Level 5 Mastery)', 'अभ्यास प्रश्न (Board + Level 1 से Level 5 Mastery तक)') + '</h3>';
      [['Level 1 · Basic', L('Apply ' + info.fx[0][2] + ' directly.', 'सीधे मुख्य सूत्र का उपयोग करें।'), L(info.fx[0][2], info.fx[0][2]), L(info.sEn, info.sHi)],
       ['Level 2 · Intermediate', L('Solve a superposition or dipole-torque problem on ' + tEn + '.', tHi + ' पर अध्यारोपण या द्विध्रुव बलाघूर्ण प्रश्न हल करें।'), L(info.trickEn, info.trickHi), L(info.sEn, info.sHi)],
       ['Level 3 · JEE Main', L(info.qEn.replace(/^\[[^\]]+\]\s*/, ''), info.qHi.replace(/^\[[^\]]+\]\s*/, '')), L(info.rulesEn, info.rulesHi), L(info.sEn, info.sHi)],
       ['Level 4 · JEE Advanced', L(info.qEn, info.qHi), L(info.derivEn, info.derivHi), L(info.sEn, info.sHi)],
       ['Level 5 · Mastery', L('[Olympiad] Solve the Gaussian cube-symmetry or continuous-arc integral in ' + tEn + '.', '[Olympiad] ' + tHi + ' में घन सममिति फ्लक्स या सतत चाप समाकलन हल करें।'), L(info.derivEn, info.derivHi), L(info.sEn, info.sHi)],
       ['Board Level', L('State and derive the core law/formula of ' + tEn + '.', tHi + ' का मुख्य नियम व सूत्र व्युत्पत्ति सहित लिखें।'), L(info.defEn, info.defHi), L(info.derivEn, info.derivHi)]
      ].forEach(function (lv, qi) {
        out += '<article class="practice-question" data-level="' + lv[0] + '"><h4>' + L('Question ', 'प्रश्न ') + (qi + 1) + ' · ' + lv[0] + '</h4><p>' + lv[1] + '</p><details><summary>' + L('Reveal hint', 'संकेत देखें') + '</summary><p>' + lv[2] + '</p></details><details><summary>' + L('Reveal step-by-step solution', 'उत्तर व विधि देखें') + '</summary><p>' + lv[3] + '</p></details></article>';
      });
      out += '<h3>18. ' + L('Topic Summary & Revision Notes', 'Topic का Summary और Revision Notes') + '</h3><div class="good notes-only"><ul><li>' + L(info.defEn, info.defHi) + '</li><li><b>' + L('Key Formula:', 'मुख्य सूत्र:') + '</b> ' + info.fx[0][2] + '</li></ul></div></div>';
      return out;
    }

    return { h: sec.h, dg: info.dgOverride || sec.dg || null, d3: (use3D ? info.d3Key : null) || sec.d3 || null, cap: sec.cap || { en: tEn, hi: tHi }, cap3: (use3D ? (sec.cap || { en: tEn, hi: tHi }) : null) || sec.cap3 || null, visualPlan: sec.visualPlan || null, photo: sec.photo || null, body: { en: buildBody(false), hi: buildBody(true) } };
  }

  var ch = CH.filter(function (c) { return c.id === 'physics-electric-charges-and-fields'; })[0];
  if (ch && Array.isArray(ch.sections)) ch.sections = ch.sections.map(upgradeSection);
})();
