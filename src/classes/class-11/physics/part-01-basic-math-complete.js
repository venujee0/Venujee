// Part 1 Complete Upgrade: Class 11 Physics — Chapter 0: Basic Mathematics & Calculus for Physics
// Follows the exact 18-point topic structure + 5-level question bank + interactive 2D sliders + 3D Gradient Surface (only where needed).
(function () {
  'use strict';
  var CH = window.VENU_CHAPTERS_DATA || [];
  var DG = window.VENU_DG || {};
  var D3 = window.VENU_D3 = window.VENU_D3 || {};

  // Interactive 2D diagram containers (mounted by interactive-2d.js)
  DG['phys0_trig_i2d'] = '<div class="i2d" data-i2d="trig_approx"></div>';
  DG['phys0_diff_i2d'] = '<div class="i2d" data-i2d="diff_slope"></div>';
  DG['phys0_integ_i2d'] = '<div class="i2d" data-i2d="integ_area"></div>';
  DG['phys0_binom_i2d'] = '<div class="i2d" data-i2d="binom_approx"></div>';

  // 3D Gradient Surface ONLY for Topic 0.4 (Vector Calculus: Gradient & Line Integrals)
  D3['grad3d_potential'] = {
    en: '3D Potential Energy Surface U(x,y) & Conservative Force F = −∇U',
    hi: '3D स्थितिज ऊर्जा सतह U(x,y) एवं संरक्षी बल F = −∇U',
    h: 1.35, duration: 10, view: { yaw: -0.55, pitch: 0.38, zoom: 1.05 },
    params: [
      { k: 'k', en: 'Curvature k', hi: 'वक्रता k', min: 0.4, max: 2.0, val: 1.0, step: 0.2 },
      { k: 'x0', en: 'x₀ position', hi: 'x₀ स्थिति', min: -1.4, max: 1.4, val: 1.0, step: 0.2 },
      { k: 'y0', en: 'y₀ position', hi: 'y₀ स्थिति', min: -1.4, max: 1.4, val: 0.8, step: 0.2 }
    ],
    frame: function (S, t, P, l) {
      var k = P.k || 1.0, x0 = P.x0 !== undefined ? P.x0 : 1.0, y0 = P.y0 !== undefined ? P.y0 : 0.8;
      var sc = 0.42;
      S.arrow([-1.8, -0.7, 0], [1.9, -0.7, 0], 'ink', 1.5);
      S.arrow([0, -0.7, -1.8], [0, -0.7, 1.9], 'ink', 1.5);
      S.arrow([0, -0.7, 0], [0, 1.7, 0], 'accent', 1.5);
      S.text([1.95, -0.7, 0], 'x', 'ink', 10, 'left', true);
      S.text([0, -0.7, 1.95], 'y', 'ink', 10, 'left', true);
      S.text([0, 1.8, 0], 'U(x,y)', 'accent', 10, 'center', true);
      for (var u = -1.5; u <= 1.51; u += 0.5) {
        var ptsX = [], ptsZ = [];
        for (var v = -1.5; v <= 1.51; v += 0.25) {
          ptsX.push([v, -0.7 + sc * k * (v * v + u * u), u]);
          ptsZ.push([u, -0.7 + sc * k * (u * u + v * v), v]);
        }
        S.path(ptsX, 'phys', 1.6, false, false);
        S.path(ptsZ, 'muted', 1.4, false, false);
      }
      var U = 0.5 * k * (x0 * x0 + y0 * y0);
      var by = -0.7 + sc * k * (x0 * x0 + y0 * y0);
      S.ball([x0, by, y0], 0.14, 'gold');
      var fx = -k * x0, fy = -k * y0;
      S.arrow([x0, by, y0], [x0 + 0.55 * fx, by - 0.15, y0 + 0.55 * fy], 'warn', 2.8);
      S.text([x0 + 0.6 * fx, by - 0.25, y0 + 0.6 * fy], 'F = −∇U', 'warn', 10, 'center', true);
      S.hud(0.5, 0.91, 'U = ' + U.toFixed(2) + ' J  |  F = (' + fx.toFixed(2) + ' i + ' + fy.toFixed(2) + ' j) N', 'accent', 10, 'center', true);
    }
  };

  function B(en, hi) { return { en: en, hi: hi }; }

  function qa(lvl, qEn, qHi, hEn, hHi, sEn, sHi) {
    return { lvl: lvl, qEn: qEn, qHi: qHi, hEn: hEn, hHi: hHi, sEn: sEn, sHi: sHi };
  }

  function buildTopic(cfg) {
    function render(isHi) {
      var L = function (en, hi) { return isHi ? hi : en; };
      var out = '<div class="part-topic" data-part-complete="1">';
      // 1. Introduction
      out += '<h3>1. ' + L('Introduction', 'Topic का परिचय (Introduction)') + '</h3><p>' + L(cfg.intro.en, cfg.intro.hi) + '</p>';
      // 2. Basic Concept
      out += '<h3>2. ' + L('Basic Concept — From Scratch', 'Basic Concept – बिल्कुल शुरुआत से') + '</h3><p>' + L(cfg.basic.en, cfg.basic.hi) + '</p>';
      // 3. Definition & Key Terms
      out += '<div class="def-box"><b>📘 3. ' + L('Definition & Key Terms', 'Definition और महत्वपूर्ण Terms') + ':</b> ' + L(cfg.def.en, cfg.def.hi) + '</div>';
      // 4. Physical Meaning
      out += '<h3>4. ' + L('Physical Meaning — What Really Happens', 'Physical Meaning – असल में क्या हो रहा है') + '</h3><p>' + L(cfg.phys.en, cfg.phys.hi) + '</p>';
      // 5. Types / Classification
      out += '<h3>5. ' + L('Types / Classification', 'सभी प्रकार (Types / Classification)') + '</h3><ul>' + cfg.types[isHi ? 'hi' : 'en'].map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>';
      // 6. All Necessary Formulas (Single Line!)
      out += '<h3>6. ' + L('All Necessary Formulas', 'सभी जरूरी Formulas') + '</h3><div class="fbox">' +
        cfg.formulas.map(function (f) { return '<div class="frow"><div class="fl">' + L(f[0], f[1]) + '</div><div class="fx">' + f[2] + '</div></div>'; }).join('') +
        '</div>';
      // 7. Formula Derivation Step by Step
      out += '<h3>7. ' + L('Formula Derivation — Step by Step', 'Formula की Derivation – Step by Step') + '</h3><ol>' +
        cfg.deriv[isHi ? 'hi' : 'en'].map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ol>';
      // 8. Rules & Conditions
      out += '<h3>8. ' + L('Rules & Conditions', 'सभी नियम और Conditions') + '</h3><ul>' +
        cfg.rules[isHi ? 'hi' : 'en'].map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>';
      // 9. 2D Diagrams & Graphs (rendered below by page-renderer via s.dg)
      out += '<h3>9. ' + L('2D Diagrams & Graphs', '2D Diagrams और Graphs') + '</h3><p>' + L(cfg.d2note.en, cfg.d2note.hi) + '</p><div class="slot-2d"></div>';
      // 10. 3D Model / Animation (only where needed!)
      if (cfg.d3) out += '<h3>10. ' + L('3D Model / Animation', '3D Model / Animation') + '</h3><p>' + L(cfg.d3note.en, cfg.d3note.hi) + '</p><div class="slot-3d"></div>';
      // 11. Solved Examples (Easy to Hard)
      out += '<h3>11. ' + L('Solved Examples — Easy to Hard', 'Solved Examples – आसान से कठिन') + '</h3>' +
        cfg.examples.map(function (ex, idx) {
          return '<article class="ex"><div class="exh"><b>' + L('Example ', 'उदाहरण ') + (idx + 1) + '</b><span class="pill">' + L(ex.lvEn, ex.lvHi) + '</span></div>' +
            '<div class="exq">' + L(ex.qEn, ex.qHi) + '</div><div class="sol-l">' + L('Solution', 'हल') + '</div><div class="exa">' + L(ex.aEn, ex.aHi) + '</div></article>';
        }).join('');
      // 12. Question Solving Methods
      out += '<h3>12. ' + L('Question Solving Methods', 'अलग-अलग Question Solving Methods') + '</h3><ol>' +
        cfg.methods[isHi ? 'hi' : 'en'].map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ol>';
      // 13. Special Cases & Short Tricks
      out += '<h3>13. ' + L('Special Cases & Short Tricks', 'Special Cases और Short Tricks') + '</h3><ul>' +
        cfg.tricks[isHi ? 'hi' : 'en'].map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>';
      // 14. Common Mistakes & Conceptual Traps
      out += '<h3>14. ' + L('Common Mistakes & Conceptual Traps', 'Common Mistakes और Conceptual Traps') + '</h3><ul>' +
        cfg.traps[isHi ? 'hi' : 'en'].map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>';
      // 15, 16, 17: 5-Level Question Bank (Basic, Intermediate, JEE Main, JEE Advanced, Mastery + Board)
      out += '<h3>15–17. ' + L('Practice Questions (Board + Level 1 Basic to Level 5 Mastery)', 'अभ्यास प्रश्न (Board + Level 1 से Level 5 Mastery तक)') + '</h3>';
      cfg.questions.forEach(function (q, i) {
        out += '<article class="practice-question" data-level="' + q.lvl + '"><h4>' + L('Question ', 'प्रश्न ') + (i + 1) + ' · ' + q.lvl + '</h4>' +
          '<p>' + L(q.qEn, q.qHi) + '</p>' +
          '<details><summary>' + L('Reveal hint', 'संकेत देखें') + '</summary><p>' + L(q.hEn, q.hHi) + '</p></details>' +
          '<details><summary>' + L('Reveal step-by-step solution', 'उत्तर व विधि देखें') + '</summary><p>' + L(q.sEn, q.sHi) + '</p></details></article>';
      });
      // 18. Summary & Revision Notes
      out += '<h3>18. ' + L('Topic Summary & Revision Notes', 'Topic का Summary और Revision Notes') + '</h3><div class="good notes-only"><ul>' +
        cfg.summary[isHi ? 'hi' : 'en'].map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></div>';
      out += '</div>';
      return out;
    }
    return {
      h: cfg.h,
      dg: cfg.dg || null,
      d3: cfg.d3 || null,
      cap: cfg.cap || B('', ''),
      cap3: cfg.cap3 || cfg.cap || B('', ''),
      body: B(render(false), render(true))
    };
  }

  var t1 = buildTopic({
    h: B('0.1 Trigonometry, Radians, Logarithms & Quadratic Equations', '0.1 त्रिकोणमिति, रेडियन, लघुगणक एवं द्विघात समीकरण'),
    dg: 'phys0_trig_i2d',
    cap: B('Interactive 2D Unit Circle: drag θ to compare sin θ, tan θ and θ (rad)', 'इंटरैक्टिव 2D इकाई वृत्त: θ बदलकर sin θ, tan θ व θ (रेडियन) की तुलना देखें'),
    intro: B(
      'Trigonometry, radians, logarithms, and quadratic equations form the core algebraic toolkit of Class 11 & 12 Physics—used in resolving force vectors, calculating projectile trajectories, analysing SHM & AC waves, and solving decibel/pH/radioactivity laws.',
      'त्रिकोणमिति, रेडियन, लघुगणक (Logarithms) और द्विघात समीकरण पूरी कक्षा 11 व 12 भौतिकी के मूल औज़ार हैं—बलों के घटक तोड़ने, प्रक्षेप्य गति, सरल आवर्त गति (SHM), तरंगों और रेडियोधर्मिता के सवाल इन्हीं से हल होते हैं।'
    ),
    basic: B(
      'An angle θ in radians is the ratio of arc length s to radius r: θ = s/r. A full circle has circumference 2πr, so 360° = 2π rad and 180° = π rad (1 rad ≈ 57.3°). In a right triangle, sin θ = P/H, cos θ = B/H, tan θ = P/B.',
      'रेडियन में कोण θ, चाप की लंबाई s और त्रिज्या r का अनुपात है: θ = s/r। पूरे वृत्त की परिधि 2πr होती है, इसलिए 360° = 2π rad और 180° = π rad (1 rad ≈ 57.3°)। समकोण त्रिभुज में sin θ = लंब/कर्ण, cos θ = आधार/कर्ण, tan θ = लंब/आधार।'
    ),
    def: B(
      '<b>Radian:</b> Angle subtended at the centre by an arc equal in length to the radius. <b>ASTC Rule:</b> Quadrant I (All +), II (Sin +), III (Tan +), IV (Cos +). <b>Logarithm:</b> If aˣ = N (a > 0, a ≠ 1), then logₐ(N) = x.',
      '<b>रेडियन:</b> त्रिज्या के बराबर लंबाई के चाप द्वारा केंद्र पर बना कोण। <b>ASTC नियम:</b> प्रथम चतुर्थांश (सभी +), द्वितीय (Sin +), तृतीय (Tan +), चतुर्थ (Cos +)। <b>लघुगणक:</b> यदि aˣ = N हो, तो logₐ(N) = x।'
    ),
    phys: B(
      'Whenever a physical quantity (like force F, velocity u, or electric field E) acts at an angle θ, cos θ gives the component along the axis and sin θ gives the perpendicular component. For small oscillations (θ &lt; 10°), the circular arc nearly equals the straight vertical chord, so sin θ ≈ θ.',
      'जब भी कोई भौतिक राशि (जैसे बल F या वेग u) किसी कोण θ पर लगती है, तो cos θ अक्ष के अनुदिश घटक और sin θ लंबवत घटक देता है। छोटे दोलनों (θ &lt; 10°) में वृत्तीय चाप और सीधी जीवा लगभग बराबर हो जाते हैं, इसलिए sin θ ≈ θ।'
    ),
    types: {
      en: [
        '<b>Standard Angles:</b> 0°, 30°, 37° (3-4-5 triangle), 45°, 53°, 60°, 90°.',
        '<b>Allied Angles:</b> 90° ± θ, 180° ± θ, 270° ± θ, 360° ± θ using ASTC.',
        '<b>Logarithms:</b> Common log (base 10, log₁₀) and Natural log (base e ≈ 2.718, ln); ln(x) = 2.303 log₁₀(x).',
        '<b>Quadratic Equations:</b> ax² + bx + c = 0 with discriminant D = b² − 4ac.'
      ],
      hi: [
        '<b>मानक कोण:</b> 0°, 30°, 37° (3-4-5 त्रिभुज), 45°, 53°, 60°, 90°।',
        '<b>संबद्ध कोण (Allied Angles):</b> ASTC नियम से 90° ± θ, 180° ± θ, 270° ± θ, 360° ± θ।',
        '<b>लघुगणक:</b> साधारण लॉग (आधार 10, log₁₀) और प्राकृतिक लॉग (आधार e ≈ 2.718, ln); ln(x) = 2.303 log₁₀(x)।',
        '<b>द्विघात समीकरण:</b> ax² + bx + c = 0 जिसका विविक्तकर D = b² − 4ac होता है।'
      ]
    },
    formulas: [
      ['Pythagorean Identities', 'पाइथागोरस सर्वसमिकाएँ', 'sin²θ + cos²θ = 1 ; 1 + tan²θ = sec²θ ; 1 + cot²θ = cosec²θ'],
      ['3-4-5 Physics Triangle', '3-4-5 मानक त्रिभुज', 'sin 37° = 3/5 = 0.6 ; cos 37° = 4/5 = 0.8 ; sin 53° = 0.8 ; cos 53° = 0.6'],
      ['Compound & Double Angle', 'योग व द्विगुण कोण', 'sin(A±B) = sinA cosB ± cosA sinB ; sin 2θ = 2 sinθ cosθ ; cos 2θ = 1 − 2sin²θ'],
      ['Small-Angle (θ in rad)', 'अल्प-कोण (θ रेडियन में)', 'sin θ ≈ θ ; tan θ ≈ θ ; cos θ ≈ 1 − θ²/2'],
      ['Logarithm Laws', 'लघुगणक के नियम', 'log(mn) = log m + log n ; log(m/n) = log m − log n ; log(mⁿ) = n log m'],
      ['Quadratic Roots', 'द्विघात समीकरण के मूल', 'x = [−b ± √(b² − 4ac)] / (2a)']
    ],
    deriv: {
      en: [
        'Start from unit circle: a point at angle θ has coordinates (cos θ, sin θ), so x² + y² = 1 gives cos²θ + sin²θ = 1.',
        'Dividing both sides by cos²θ gives 1 + tan²θ = sec²θ; dividing by sin²θ gives cot²θ + 1 = cosec²θ.',
        'For small θ (in rad): chord length 2 sin(θ/2) ≈ arc θ, giving sin θ ≈ θ. Using cos θ = 1 − 2 sin²(θ/2) ≈ 1 − 2(θ/2)² = 1 − θ²/2.'
      ],
      hi: [
        'इकाई वृत्त पर कोण θ वाले बिंदु के निर्देशांक (cos θ, sin θ) होते हैं, अतः x² + y² = 1 से cos²θ + sin²θ = 1 प्राप्त होता है।',
        'दोनों पक्षों को cos²θ से भाग देने पर 1 + tan²θ = sec²θ तथा sin²θ से भाग देने पर cot²θ + 1 = cosec²θ मिलता है।',
        'छोटे θ (रेडियन) के लिए जीवा ≈ चाप ⇒ sin θ ≈ θ, और cos θ = 1 − 2 sin²(θ/2) ≈ 1 − θ²/2।'
      ]
    },
    rules: {
      en: [
        'Always convert degrees to radians before using sin θ ≈ θ or calculus formulas.',
        'For 90° ± θ and 270° ± θ, sin ↔ cos, tan ↔ cot, sec ↔ cosec; for 180° ± θ and 360° ± θ, function stays same.',
        'Logarithm argument must be strictly positive (N > 0); time t from a quadratic equation must satisfy physical domain (t ≥ 0).'
      ],
      hi: [
        'sin θ ≈ θ या कलन के किसी भी सूत्र में कोण हमेशा रेडियन में रखें, डिग्री में नहीं।',
        '90° ± θ व 270° ± θ पर फलन बदलता है (sin ↔ cos, tan ↔ cot); 180° ± θ व 360° ± θ पर नहीं बदलता।',
        'लॉग के अंदर की संख्या हमेशा धनात्मक (N > 0) होनी चाहिए और द्विघात से प्राप्त समय t ≥ 0 होना चाहिए।'
      ]
    },
    d2note: B(
      'Use the Angle θ slider above to see how sin θ, tan θ, and θ (rad) overlap closely for θ ≤ 15° and diverge at larger angles.',
      'ऊपर दिए गए कोण θ स्लाइडर को चलाकर देखें कि θ ≤ 15° तक sin θ, tan θ और θ (रेडियन) कैसे लगभग बराबर रहते हैं और बड़े कोण पर अलग होते हैं।'
    ),
    d3note: B(
      'No 3D model is needed here—trigonometric ratios and small-angle approximations lie purely in a 2D plane.',
      'यहाँ 3D मॉडल की आवश्यकता नहीं है—त्रिकोणमितीय अनुपात और अल्प-कोण सन्निकटन पूरी तरह 2D समतल में ही स्पष्ट समझ आते हैं।'
    ),
    examples: [
      { lvEn: 'Level 1 · Basic', lvHi: 'Level 1 · Basic', qEn: 'Find the value of sin 120° + cos 150°.', qHi: 'sin 120° + cos 150° का मान ज्ञात करें।', aEn: 'sin(180° − 60°) + cos(180° − 30°) = sin 60° − cos 30° = √3/2 − √3/2 = 0.', aHi: 'sin(180° − 60°) + cos(180° − 30°) = sin 60° − cos 30° = √3/2 − √3/2 = 0।' },
      { lvEn: 'Level 3 · JEE Main', lvHi: 'Level 3 · JEE Main', qEn: 'A force F = 50 N acts at 37° above horizontal. Find its horizontal and vertical components.', qHi: '50 N का बल क्षैतिज से 37° ऊपर लग रहा है। इसके क्षैतिज व ऊर्ध्वाधर घटक ज्ञात करें।', aEn: 'F_x = 50 cos 37° = 50 × (4/5) = 40 N; F_y = 50 sin 37° = 50 × (3/5) = 30 N.', aHi: 'F_x = 50 cos 37° = 50 × (4/5) = 40 N; F_y = 50 sin 37° = 50 × (3/5) = 30 N।' },
      { lvEn: 'Level 4 · JEE Advanced', lvHi: 'Level 4 · JEE Advanced', qEn: 'Find the maximum value of y = 3 sin θ + 4 cos θ.', qHi: 'y = 3 sin θ + 4 cos θ का अधिकतम मान ज्ञात करें।', aEn: 'For a sin θ + b cos θ, max value = √(a² + b²) = √(3² + 4²) = 5.', aHi: 'a sin θ + b cos θ का अधिकतम मान = √(a² + b²) = √(3² + 4²) = 5।' }
    ],
    methods: {
      en: ['Split angles > 90° into 180° ± θ or 90° ± θ and check quadrant sign via ASTC.', 'For a sin θ + b cos θ, always convert to R sin(θ + φ) where R = √(a² + b²).'],
      hi: ['90° से बड़े कोणों को 180° ± θ या 90° ± θ में तोड़कर ASTC से चिह्न तय करें।', 'a sin θ + b cos θ को R = √(a² + b²) से तुलना करके सीधे अधिकतम/न्यूनतम मान निकालें।']
    },
    tricks: {
      en: ['Memorize 3-4-5 (37°, 53°) and 5-12-13 triangles—they appear in 70% of JEE Mechanics vector problems.', 'log₁₀ 2 ≈ 0.3010, log₁₀ 3 ≈ 0.4771, ln 2 ≈ 0.693.'],
      hi: ['3-4-5 (37°, 53°) त्रिभुज याद रखें—JEE मैकेनिक्स के 70% सवालों में यही कोण आते हैं।', 'log₁₀ 2 ≈ 0.3010, log₁₀ 3 ≈ 0.4771, ln 2 ≈ 0.693 याद रखें।']
    },
    traps: {
      en: ['Writing sin 2° ≈ 2 instead of converting to radians (2 × π/180 ≈ 0.0349 rad).', 'Forgetting negative sign in cos(180° − θ) = −cos θ.'],
      hi: ['sin 2° ≈ 2 लिख देना सबसे बड़ी गलती है—पहले रेडियन में बदलें (2 × π/180 ≈ 0.0349 rad)।', 'cos(180° − θ) में ऋण चिह्न (−cos θ) भूल जाना।']
    },
    questions: [
      qa('Level 1 · Basic', 'Convert 15° into radians.', '15° को रेडियन में बदलें।', 'Multiply by π/180.', 'π/180 से गुणा करें।', '15 × π/180 = π/12 rad.', '15 × π/180 = π/12 rad।'),
      qa('Level 2 · Intermediate', 'If cos θ = −3/5 and θ lies in Quadrant II, find tan θ.', 'यदि cos θ = −3/5 और θ द्वितीय चतुर्थांश में है, तो tan θ ज्ञात करें।', 'In Q-II, sin θ > 0 and tan θ &lt; 0.', 'द्वितीय चतुर्थांश में sin θ > 0 और tan θ &lt; 0 होता है।', 'sin θ = 4/5 ⇒ tan θ = −4/3.', 'sin θ = 4/5 अतः tan θ = −4/3।'),
      qa('Level 3 · JEE Main', '[JEE Main] A block of mass m on a rough horizontal floor (μ = 3/4) is pulled by force F at angle θ above horizontal. Find the minimum force F_min required to move the block and the optimal angle θ.', '[JEE Main] खुरदरे क्षैतिज फर्श (μ = 3/4) पर रखे m द्रव्यमान के गुटके को क्षैतिज से θ कोण ऊपर F बल से खींचा जाता है। गुटके को खिसकाने हेतु न्यूनतम बल F_min व कोण θ ज्ञात करें।', 'Use F = μmg / (cos θ + μ sin θ) and express a cos θ + b sin θ = √(a² + b²) sin(θ + φ).', 'F = μmg / (cos θ + μ sin θ) लिखें और हर को √(1 + μ²) के रूप में अधिकतम करें।', 'Max(cos θ + μ sin θ) = √(1 + μ²) = 5/4 at tan θ = μ = 3/4 (θ = 37°). Thus F_min = (3/4 mg)/(5/4) = 0.6 mg.', 'हर का अधिकतम मान √(1 + μ²) = 5/4 (tan θ = 3/4 ⇒ θ = 37° पर) होगा। अतः F_min = 0.6 mg।'),
      qa('Level 4 · JEE Advanced (Integer)', 'Find the minimum value of f(θ) = 5 + 3 sin θ + 4 cos θ.', 'f(θ) = 5 + 3 sin θ + 4 cos θ का न्यूनतम मान (Integer) ज्ञात करें।', 'Minimum of a sin θ + b cos θ is −√(a² + b²).', 'a sin θ + b cos θ का न्यूनतम मान −√(a² + b²) होता है।', '5 − √(3² + 4²) = 5 − 5 = 0.', '5 − √(3² + 4²) = 5 − 5 = 0।'),
      qa('Level 5 · Mastery', '[Olympiad / Irodov] A particle is projected at angle θ with speed u over a horizontal plane. Using trigonometry, prove that the envelope of all possible trajectories for fixed u is the parabola y = u²/(2g) − g x²/(2u²), and find the maximum area covered on an incline of angle β.', '[Olympiad / Irodov] निश्चित चाल u से क्षैतिज तल पर किसी भी कोण θ से प्रक्षेपित कणों के सभी पथों का परिवेष्टक (envelope) परवलय y = u²/(2g) − gx²/(2u²) सिद्ध करें।', 'Write y = x tan θ − gx²(1 + tan²θ)/(2u²) as a quadratic in tan θ and set discriminant Δ ≥ 0.', 'y = x tan θ − gx²(1 + tan²θ)/(2u²) को tan θ में द्विघात समीकरण मानकर विविक्तकर Δ ≥ 0 रखें।', 'Quadratic in T = tan θ: (gx²/2u²)T² − x T + (y + gx²/2u²) = 0. Real roots require x² − 4(gx²/2u²)(y + gx²/2u²) ≥ 0 ⇒ y ≤ u²/(2g) − gx²/(2u²).', 'T = tan θ में द्विघात का Δ ≥ 0 रखने पर x² − (2gx²/u²)(y + gx²/2u²) ≥ 0 ⇒ y ≤ u²/(2g) − gx²/(2u²) सिद्ध होता है।'),
      qa('Level 6 · Ultra Pro Max (IPhO / JEE Adv)', '[Ultra Pro Max] Solve for all real x: log_{cos x}(sin x) + log_{sin x}(cos x) = 2 in (0, π/2), and evaluate the exact sum of roots.', '[Ultra Pro Max] (0, π/2) में log_{cos x}(sin x) + log_{sin x}(cos x) = 2 के सभी वास्तविक हल x ज्ञात करें।', 'Let t = log_{cos x}(sin x), so t + 1/t = 2 ⇒ t = 1 ⇒ sin x = cos x.', 't = log_{cos x}(sin x) मानें ⇒ t + 1/t = 2 ⇒ t = 1 ⇒ sin x = cos x।', 'Since t + 1/t = 2 has unique real solution t = 1, log_{cos x}(sin x) = 1 ⇒ sin x = cos x ⇒ x = π/4 (valid since 0 &lt; cos(π/4) = sin(π/4) = 1/√2 &lt; 1).', 't + 1/t = 2 का अद्वितीय हल t = 1 ⇒ sin x = cos x ⇒ x = π/4 (मान्य क्योंकि आधार 1/√2 ∈ (0,1))।'),
      qa('Board Level', 'State the values of sin 37°, cos 37°, sin 53°, and cos 53° using a 3-4-5 right triangle.', '3-4-5 समकोण त्रिभुज से sin 37°, cos 37°, sin 53° और cos 53° के मान लिखें।', 'Side opposite 37° is 3, opposite 53° is 4, hypotenuse is 5.', '37° के सामने भुजा 3, 53° के सामने 4 और कर्ण 5 है।', 'sin 37° = cos 53° = 3/5; cos 37° = sin 53° = 4/5.', 'sin 37° = cos 53° = 3/5; cos 37° = sin 53° = 4/5।')
    ],
    summary: {
      en: ['180° = π rad; always use radians in calculus & small-angle formulas.', '3-4-5 triangle gives 37° and 53° instantly.', 'Max/Min of a sin θ + b cos θ is ±√(a² + b²).'],
      hi: ['180° = π rad; कलन व अल्प-कोण सूत्रों में हमेशा रेडियन उपयोग करें।', '3-4-5 त्रिभुज से 37° और 53° के मान तुरंत मिलते हैं।', 'a sin θ + b cos θ का अधिकतम/न्यूनतम मान ±√(a² + b²) होता है।']
    }
  });

  var t2 = buildTopic({
    h: B('0.2 Differentiation, Chain Rule & Maxima–Minima', '0.2 अवकलन, श्रृंखला नियम एवं उच्चिष्ठ–निम्निष्ठ'),
    dg: 'phys0_diff_i2d',
    cap: B('Interactive 2D Tangent Slope: slide x to watch dy/dx, tangent angle and local extrema', 'इंटरैक्टिव 2D स्पर्शरेखा ढाल: x बदलकर dy/dx, स्पर्शरेखा व उच्चिष्ठ–निम्निष्ठ देखें'),
    intro: B(
      'Differentiation measures how fast one physical quantity changes with respect to another—velocity v = dx/dt, acceleration a = dv/dt, force F = −dU/dx, and induced EMF e = −dΦ/dt.',
      'अवकलन बताता है कि एक भौतिक राशि दूसरी के सापेक्ष कितनी तेजी से बदल रही है—जैसे वेग v = dx/dt, त्वरण a = dv/dt, बल F = −dU/dx और प्रेरित विद्युत वाहक बल e = −dΦ/dt।'
    ),
    basic: B(
      'Average rate of change over an interval Δx is Δy/Δx (slope of secant). When Δx becomes infinitesimally small (Δx → 0), the secant becomes a tangent line and the ratio becomes dy/dx.',
      'किसी अंतराल Δx में औसत परिवर्तन की दर Δy/Δx (छेदक रेखा का ढाल) होती है। जब Δx अत्यंत सूक्ष्म (Δx → 0) हो जाए, तो छेदक स्पर्शरेखा बन जाती है और यही अनुपात dy/dx कहलाता है।'
    ),
    def: B(
      '<b>Derivative:</b> dy/dx = lim(Δx→0) [f(x+Δx) − f(x)]/Δx. <b>Maxima/Minima:</b> Stationary points satisfy dy/dx = 0; second derivative d²y/dx² &lt; 0 gives maximum and d²y/dx² > 0 gives minimum.',
      '<b>अवकलज (Derivative):</b> dy/dx = lim(Δx→0) [f(x+Δx) − f(x)]/Δx। <b>उच्चिष्ठ/निम्निष्ठ:</b> जहाँ dy/dx = 0 हो; यदि d²y/dx² &lt; 0 तो उच्चिष्ठ और d²y/dx² > 0 तो निम्निष्ठ।'
    ),
    phys: B(
      'Geometrically, dy/dx is the slope tan θ of the tangent to the y–x graph. A positive slope means y increases; zero slope means a peak, valley, or momentary rest; negative slope means y decreases.',
      'ज्यामितीय रूप से dy/dx वक्र पर खींची गई स्पर्शरेखा का ढाल tan θ है। धनात्मक ढाल का अर्थ राशि बढ़ रही है, शून्य ढाल का अर्थ शीर्ष/घाटी या क्षणिक विराम, और ऋणात्मक ढाल का अर्थ राशि घट रही है।'
    ),
    types: {
      en: [
        '<b>First-order derivative:</b> dy/dx (slope / rate).',
        '<b>Second-order derivative:</b> d²y/dx² (concavity / acceleration a = d²x/dt²).',
        '<b>Partial derivative:</b> ∂U/∂x (differentiating w.r.t. x keeping y, z constant).'
      ],
      hi: [
        '<b>प्रथम कोटि अवकलज:</b> dy/dx (ढाल / परिवर्तन दर)।',
        '<b>द्वितीय कोटि अवकलज:</b> d²y/dx² (वक्रता / त्वरण a = d²x/dt²)।',
        '<b>आंशिक अवकलज:</b> ∂U/∂x (y, z को नियत मानकर केवल x के सापेक्ष अवकलन)।'
      ]
    },
    formulas: [
      ['Power & Constant Rule', 'घात एवं नियतांक नियम', 'd(c)/dx = 0 ; d(xⁿ)/dx = n xⁿ⁻¹'],
      ['Trig Derivatives', 'त्रिकोणमितीय अवकलज', 'd(sin x)/dx = cos x ; d(cos x)/dx = −sin x ; d(tan x)/dx = sec²x'],
      ['Exp & Log Derivatives', 'चरघातांकी व लॉग अवकलज', 'd(eˣ)/dx = eˣ ; d(ln x)/dx = 1/x'],
      ['Product & Quotient Rule', 'गुणन व भागफल नियम', 'd(uv)/dx = u(dv/dx) + v(du/dx) ; d(u/v)/dx = [v(du/dx) − u(dv/dx)] / v²'],
      ['Chain Rule', 'श्रृंखला नियम', 'd[f(g(x))]/dx = f′(g(x)) · g′(x)'],
      ['Extrema Condition', 'उच्चिष्ठ–निम्निष्ठ शर्त', 'dy/dx = 0 ; d²y/dx² &lt; 0 (Max) ; d²y/dx² > 0 (Min)']
    ],
    deriv: {
      en: [
        'Let y = x². Increase x by Δx: y + Δy = (x + Δx)² = x² + 2xΔx + (Δx)².',
        'Subtract y = x²: Δy = 2xΔx + (Δx)².',
        'Divide by Δx: Δy/Δx = 2x + Δx. Taking limit Δx → 0 gives dy/dx = 2x.'
      ],
      hi: [
        'माना y = x²। x में Δx की वृद्धि करने पर y + Δy = (x + Δx)² = x² + 2xΔx + (Δx)²।',
        'y = x² घटाने पर Δy = 2xΔx + (Δx)²।',
        'Δx से भाग देने पर Δy/Δx = 2x + Δx; सीमा Δx → 0 लेने पर dy/dx = 2x प्राप्त होता है।'
      ]
    },
    rules: {
      en: [
        'In d(sin x)/dx = cos x, x must be in radians.',
        'For optimization in Physics (max range, max power, stable equilibrium), always check d²y/dx² after solving dy/dx = 0.'
      ],
      hi: [
        'd(sin x)/dx = cos x तभी मान्य है जब x रेडियन में हो।',
        'उच्चिष्ठ-निम्निष्ठ के लिए dy/dx = 0 हल करने के बाद d²y/dx² का चिह्न अवश्य जाँचें।'
      ]
    },
    d2note: B(
      'Move the Point x slider above along y = x³ − 3x + 2 to see the tangent flatten (slope = 0) at x = −1 (Local Max) and x = +1 (Local Min).',
      'ऊपर x स्लाइडर को y = x³ − 3x + 2 पर चलाकर देखें कि x = −1 (उच्चिष्ठ) और x = +1 (निम्निष्ठ) पर स्पर्शरेखा बिल्कुल क्षैतिज (ढाल = 0) हो जाती है।'
    ),
    d3note: B(
      'No 3D model is needed here—tangent slope and concavity of y(x) are clearest in the interactive 2D graph.',
      'यहाँ 3D मॉडल की आवश्यकता नहीं है—वक्र की स्पर्शरेखा और ढाल 2D ग्राफ़ में सबसे स्पष्ट दिखते हैं।'
    ),
    examples: [
      { lvEn: 'Level 1 · Basic', lvHi: 'Level 1 · Basic', qEn: 'If x = 4t³ − 6t + 2, find velocity at t = 2 s.', qHi: 'यदि x = 4t³ − 6t + 2 है, तो t = 2 s पर वेग ज्ञात करें।', aEn: 'v = dx/dt = 12t² − 6. At t = 2 s, v = 12(4) − 6 = 42 m/s.', aHi: 'v = dx/dt = 12t² − 6। t = 2 s पर v = 12(4) − 6 = 42 m/s।' },
      { lvEn: 'Level 3 · JEE Main', lvHi: 'Level 3 · JEE Main', qEn: 'Potential energy U(x) = 2x² − 8x + 10. Find equilibrium position and check stability.', qHi: 'स्थितिज ऊर्जा U(x) = 2x² − 8x + 10 है। संतुलन की स्थिति और उसका प्रकार ज्ञात करें।', aEn: 'F = −dU/dx = −(4x − 8) = 0 ⇒ x = 2 m. d²U/dx² = +4 > 0 ⇒ Stable equilibrium.', aHi: 'F = −dU/dx = −(4x − 8) = 0 ⇒ x = 2 m। d²U/dx² = +4 > 0 ⇒ स्थायी संतुलन।' },
      { lvEn: 'Level 4 · JEE Advanced', lvHi: 'Level 4 · JEE Advanced', qEn: 'Divide a number 12 into two parts so that their product is maximum.', qHi: 'संख्या 12 को दो भागों में इस प्रकार बाँटें कि उनका गुणनफल अधिकतम हो।', aEn: 'P = x(12 − x) = 12x − x². dP/dx = 12 − 2x = 0 ⇒ x = 6; d²P/dx² = −2 &lt; 0 (Max). Parts: 6, 6.', aHi: 'P = x(12 − x) = 12x − x²। dP/dx = 12 − 2x = 0 ⇒ x = 6; भाग: 6, 6।' }
    ],
    methods: {
      en: ['Identify independent variable (t or x), apply power/chain rule cleanly, then substitute numerical value at the end.', 'For related rates (e.g. dA/dt = 2πr dr/dt), differentiate both sides w.r.t. time t.'],
      hi: ['पहले स्वतंत्र चर (t या x) पहचानें, अवकलन नियम लगाएँ और अंत में मान रखें।', 'संबंधित दरों (जैसे dA/dt = 2πr dr/dt) में दोनों पक्षों का t के सापेक्ष अवकलन करें।']
    },
    tricks: {
      en: ['When dividing a constant sum S into x + y = S, product xᵐ yⁿ is maximum when x/m = y/n.', 'If displacement x(t) is quadratic in t, acceleration is constant!'],
      hi: ['यदि x + y = S हो, तो xᵐ yⁿ का मान तब अधिकतम होता है जब x/m = y/n हो।', 'यदि x(t) समय t का द्विघात फलन है, तो त्वरण हमेशा नियत होता है!']
    },
    traps: {
      en: ['Substituting t = 2 before differentiating (gives 0!). Always differentiate first, substitute later.', 'Forgetting chain rule on sin(ωt + φ) → missing the ω factor.'],
      hi: ['अवकलन करने से पहले ही t का मान रख देना (जिससे उत्तर 0 आ जाता है!)—हमेशा पहले अवकलन करें।', 'sin(ωt + φ) के अवकलन में श्रृंखला नियम से आने वाला ω गुणक भूल जाना।']
    },
    questions: [
      qa('Level 1 · Basic', 'Differentiate y = 5x⁴ − 3x + 9 with respect to x.', 'y = 5x⁴ − 3x + 9 का x के सापेक्ष अवकलन करें।', 'Use d(xⁿ)/dx = nxⁿ⁻¹.', 'd(xⁿ)/dx = nxⁿ⁻¹ लगाएँ।', 'dy/dx = 20x³ − 3.', 'dy/dx = 20x³ − 3।'),
      qa('Level 2 · Intermediate', 'Find dy/dx for y = sin(3x² + 1).', 'y = sin(3x² + 1) के लिए dy/dx ज्ञात करें।', 'Apply chain rule: cos(3x²+1) × d(3x²+1)/dx.', 'श्रृंखला नियम लगाएँ।', 'dy/dx = 6x cos(3x² + 1).', 'dy/dx = 6x cos(3x² + 1)।'),
      qa('Level 3 · JEE Main', '[JEE Main] A ladder of length L = 5 m leans against a vertical wall. Its bottom slides away from the wall at 3 m/s. Find the speed of the top end and the angular velocity of the ladder when the bottom is 3 m from the wall.', '[JEE Main] L = 5 m की सीढ़ी ऊर्ध्वाधर दीवार से टिकी है। इसका निचला सिरा 3 m/s से दूर फिसल रहा है। जब निचला सिरा दीवार से 3 m दूर हो, तब ऊपरी सिरे की चाल व कोणीय वेग ज्ञात करें।', 'Differentiate x² + y² = L² w.r.t. t: 2x(dx/dt) + 2y(dy/dt) = 0; also x = L sin θ ⇒ dx/dt = L cos θ (dθ/dt).', 'x² + y² = L² का t के सापेक्ष अवकलन करें: x v_x + y v_y = 0 तथा x = L sin θ का अवकलन करें।', 'At x = 3 m, y = √(25−9) = 4 m. v_y = −(x/y)v_x = −(3/4)(3) = −2.25 m/s (downward). ω = v_x/y = 3/4 = 0.75 rad/s.', 'x = 3 m पर y = 4 m। v_y = −(3/4)×3 = −2.25 m/s (नीचे) तथा ω = 3/4 = 0.75 rad/s।'),
      qa('Level 4 · JEE Advanced (Integer)', 'If t = √x + 3 (SI units), find the acceleration of the particle (in m/s²).', 'यदि t = √x + 3 है, तो कण का त्वरण (m/s² में) ज्ञात करें।', 'Express x in terms of t first: x = (t − 3)².', 'पहले x को t के रूप में लिखें: x = (t − 3)²।', 'v = 2(t − 3), a = dv/dt = 2 m/s².', 'v = 2(t − 3), अतः a = dv/dt = 2 m/s²।'),
      qa('Level 5 · Mastery', '[Olympiad / JEE Adv] A light cone of semi-vertical angle α is inverted and filled with water at constant volume rate Q. Find the rate of rise of water level dh/dt and rate of increase of wetted surface area dS/dt as functions of depth h.', '[Olympiad / JEE Adv] α अर्ध-शीर्ष कोण वाले उल्टे शंकु में Q नियत दर से पानी भरा जा रहा है। गहराई h के फलन के रूप में जल स्तर बढ़ने की दर dh/dt तथा भीगे पृष्ठ क्षेत्रफल बढ़ने की दर dS/dt ज्ञात करें।', 'Write V = (1/3)π r² h = (1/3)π h³ tan²α and S = π r l = π h² tan α sec α, then differentiate w.r.t. t.', 'V = (1/3)π h³ tan²α और वक्र पृष्ठ S = π h² tan α sec α लिखकर t के सापेक्ष अवकलन करें।', 'dh/dt = Q / (π h² tan²α). Since dS/dt = 2π h tan α sec α (dh/dt), substituting dh/dt gives dS/dt = 2Q / (h sin α).', 'dh/dt = Q / (π h² tan²α) तथा dS/dt = 2π h tan α sec α (dh/dt) = 2Q / (h sin α)।'),
      qa('Level 6 · Ultra Pro Max (IPhO / JEE Adv)', '[Ultra Pro Max] A particle moves along y = e^{−x²} such that its x-component of velocity v_x = dx/dt = c (constant). Find the x-coordinate(s) where the magnitude of y-acceleration |a_y| reaches its global maximum.', '[Ultra Pro Max] एक कण y = e^{−x²} पथ पर नियत क्षैतिज वेग dx/dt = c से चलता है। किस x पर |a_y| का मान वैश्विक अधिकतम होगा?', 'Compute a_y = c²(d²y/dx²) = 2c²(2x² − 1)e^{−x²}, then maximize |a_y| by setting d(a_y)/dx = 0.', 'a_y = c²(d²y/dx²) = 2c²(2x² − 1)e^{−x²} निकालकर d(a_y)/dx = 0 से चरम मान जाँचें।', 'd(a_y)/dx = 4c² x(3 − 2x²)e^{−x²} = 0 gives x = 0 and x = ±√(3/2). Comparing values: |a_y(0)| = 2c², while |a_y(±√1.5)| = 4c² e^{−3/2} ≈ 0.89c². Thus global max is at x = 0!', 'd(a_y)/dx = 0 से x = 0 और x = ±√(3/2) मिलते हैं। तुलना से |a_y(0)| = 2c² > 4c²e^{−1.5}, अतः वैश्विक अधिकतम x = 0 पर है!'),
      qa('Board Level', 'Explain the physical meaning of first and second derivatives of displacement x(t).', 'विस्थापन x(t) के प्रथम और द्वितीय अवकलज का भौतिक अर्थ लिखें।', 'Relate dx/dt to velocity and d²x/dt² to acceleration.', 'dx/dt वेग है और d²x/dt² त्वरण है।', 'dx/dt = instantaneous velocity; d²x/dt² = instantaneous acceleration.', 'dx/dt = तात्क्षणिक वेग तथा d²x/dt² = तात्क्षणिक त्वरण।')
    ],
    summary: {
      en: ['dy/dx = slope of tangent = instantaneous rate of change.', 'Always differentiate first, plug in values later.', 'dy/dx = 0 with d²y/dx² &lt; 0 (Max) or > 0 (Min).'],
      hi: ['dy/dx = स्पर्शरेखा का ढाल = तात्क्षणिक परिवर्तन की दर।', 'हमेशा पहले अवकलन करें, फिर मान रखें।', 'dy/dx = 0 पर d²y/dx² &lt; 0 (उच्चिष्ठ) व > 0 (निम्निष्ठ)।']
    }
  });

  var t3 = buildTopic({
    h: B('0.3 Definite & Indefinite Integration in Physics', '0.3 भौतिकी में निश्चित एवं अनिश्चित समाकलन'),
    dg: 'phys0_integ_i2d',
    cap: B('Interactive 2D Integral Area: adjust limits a, b and strips N to see Work = ∫ F(x) dx', 'इंटरैक्टिव 2D समाकलन क्षेत्रफल: सीमाएँ a, b व पट्टियाँ N बदलकर कार्य = ∫ F(x) dx देखें'),
    intro: B(
      'Integration is the reverse of differentiation—used whenever we add up infinitely many tiny pieces: finding displacement from velocity, work done by a variable force, centre of mass, and moment of inertia of continuous bodies.',
      'समाकलन अवकलन की विपरीत प्रक्रिया है—जब भी अनंत छोटे-छोटे भागों को जोड़ना हो (जैसे वेग से विस्थापन, परिवर्ती बल से कार्य, द्रव्यमान केंद्र या जड़त्व आघूर्ण निकालना), तब समाकलन का उपयोग होता है।'
    ),
    basic: B(
      'If F(x) is a function whose derivative is f(x), then ∫ f(x) dx = F(x) + C (Indefinite Integral). Adding limits a to b gives Definite Integral ∫ₐᵇ f(x) dx = F(b) − F(a), which equals the signed area under f(x) from x = a to x = b.',
      'यदि F(x) का अवकलज f(x) है, तो ∫ f(x) dx = F(x) + C (अनिश्चित समाकलन)। सीमाएँ a से b लगाने पर निश्चित समाकलन ∫ₐᵇ f(x) dx = F(b) − F(a) मिलता है, जो वक्र के नीचे का क्षेत्रफल है।'
    ),
    def: B(
      '<b>Indefinite Integral:</b> Family of antiderivatives with constant C. <b>Definite Integral:</b> Limit of Riemann sum Σ f(xᵢ) Δx as Δx → 0, giving exact area between x = a and x = b.',
      '<b>अनिश्चित समाकलन:</b> समाकलन नियतांक C सहित प्रति-अवकलज। <b>निश्चित समाकलन:</b> Δx → 0 पर रीमान योग Σ f(xᵢ) Δx की सीमा, जो x = a से b तक का सटीक क्षेत्रफल है।'
    ),
    phys: B(
      'Area under the Force–Displacement (F–x) graph gives Work done W; area under Velocity–Time (v–t) graph gives Displacement Δx; area under Acceleration–Time (a–t) graph gives Change in Velocity Δv.',
      'बल–विस्थापन (F–x) ग्राफ़ का क्षेत्रफल कार्य W, वेग–समय (v–t) ग्राफ़ का क्षेत्रफल विस्थापन Δx और त्वरण–समय (a–t) ग्राफ़ का क्षेत्रफल वेग में परिवर्तन Δv देता है।'
    ),
    types: {
      en: [
        '<b>Indefinite Integral:</b> ∫ f(x) dx = F(x) + C (C found from initial conditions).',
        '<b>Definite Integral:</b> ∫ₐᵇ f(x) dx = F(b) − F(a) (no constant C needed).',
        '<b>Physics Element Integration:</b> Choosing dm = λ dx, σ dA, or ρ dV for continuous bodies.'
      ],
      hi: [
        '<b>अनिश्चित समाकलन:</b> ∫ f(x) dx = F(x) + C (C प्रारंभिक शर्त से निकलता है)।',
        '<b>निश्चित समाकलन:</b> ∫ₐᵇ f(x) dx = F(b) − F(a) (यहाँ C की ज़रूरत नहीं)।',
        '<b>भौतिक अल्पांश समाकलन:</b> सतत पिंडों के लिए dm = λ dx, σ dA या ρ dV चुनना।'
      ]
    },
    formulas: [
      ['Power Integral', 'घात समाकलन', '∫ xⁿ dx = xⁿ⁺¹/(n + 1) + C (n ≠ −1)'],
      ['Log & Exp Integrals', 'लॉग व चरघातांकी समाकलन', '∫ (1/x) dx = ln|x| + C ; ∫ eᵏˣ dx = eᵏˣ/k + C'],
      ['Trig Integrals', 'त्रिकोणमितीय समाकलन', '∫ sin(kx) dx = −cos(kx)/k + C ; ∫ cos(kx) dx = sin(kx)/k + C'],
      ['Fundamental Theorem', 'निश्चित समाकलन प्रमेय', '∫ₐᵇ f(x) dx = F(b) − F(a)'],
      ['Average Value', 'फलन का औसत मान', 'f_avg = [∫ₐᵇ f(x) dx] / (b − a)'],
      ['Kinematics & Work', 'गतिकी व कार्य', 'Δx = ∫ v dt ; Δv = ∫ a dt ; W = ∫ F dx']
    ],
    deriv: {
      en: [
        'Divide [a, b] into N thin strips of width Δx = (b − a)/N.',
        'Area of i-th strip ≈ F(xᵢ) Δx. Total area ≈ Σ F(xᵢ) Δx.',
        'As N → ∞ (Δx → 0), error vanishes and Σ becomes ∫ₐᵇ F(x) dx = F_anti(b) − F_anti(a).'
      ],
      hi: [
        'अंतराल [a, b] को Δx = (b − a)/N चौड़ाई की N पतली पट्टियों में बाँटें।',
        'प्रत्येक पट्टी का क्षेत्रफल ≈ F(xᵢ) Δx, अतः कुल क्षेत्रफल ≈ Σ F(xᵢ) Δx।',
        'N → ∞ (Δx → 0) लेने पर त्रुटि शून्य हो जाती है और यही योग ∫ₐᵇ F(x) dx = F_anti(b) − F_anti(a) बन जाता है।'
      ]
    },
    rules: {
      en: [
        'Area above the x-axis is positive; area below the x-axis is negative (signed area).',
        'To find Distance from v–t graph, integrate |v(t)| (add magnitudes of positive and negative areas).'
      ],
      hi: [
        'x-अक्ष के ऊपर का क्षेत्रफल धनात्मक और नीचे का क्षेत्रफल ऋणात्मक लिया जाता है।',
        'दूरी निकालने के लिए |v(t)| का समाकलन करें (सभी क्षेत्रों के परिमाण जोड़ें)।'
      ]
    },
    d2note: B(
      'Adjust limits a, b and strips N above to watch the Riemann rectangles converge smoothly to the exact definite integral area.',
      'ऊपर सीमाएँ a, b और पट्टियाँ N बदलकर देखें कि रीमान आयतों का योग कैसे सटीक समाकलन क्षेत्रफल के बराबर होता जाता है।'
    ),
    d3note: B(
      'No 3D model is needed here—Riemann strips and signed area under F(x) are purely 2D concepts.',
      'यहाँ 3D मॉडल की आवश्यकता नहीं है—रीमान पट्टियाँ और वक्र के नीचे का क्षेत्रफल 2D ग्राफ़ में ही सबसे स्पष्ट समझ आते हैं।'
    ),
    examples: [
      { lvEn: 'Level 1 · Basic', lvHi: 'Level 1 · Basic', qEn: 'Evaluate ∫₁³ (3x² + 2) dx.', qHi: '∫₁³ (3x² + 2) dx का मान ज्ञात करें।', aEn: '[x³ + 2x]₁³ = (27 + 6) − (1 + 2) = 30.', aHi: '[x³ + 2x]₁³ = (27 + 6) − (1 + 2) = 30।' },
      { lvEn: 'Level 3 · JEE Main', lvHi: 'Level 3 · JEE Main', qEn: 'Force F = (6x² − 4x) N moves a body from x = 0 to x = 2 m. Find work done.', qHi: 'बल F = (6x² − 4x) N किसी वस्तु को x = 0 से x = 2 m तक ले जाता है। किया गया कार्य ज्ञात करें।', aEn: 'W = ∫₀² (6x² − 4x) dx = [2x³ − 2x²]₀² = 16 − 8 = 8 J.', aHi: 'W = ∫₀² (6x² − 4x) dx = [2x³ − 2x²]₀² = 16 − 8 = 8 J।' },
      { lvEn: 'Level 4 · JEE Advanced', lvHi: 'Level 4 · JEE Advanced', qEn: 'Find the average value of sin²(ωt) over one complete time period T.', qHi: 'एक पूर्ण आवर्तकाल T में sin²(ωt) का औसत मान ज्ञात करें।', aEn: '⟨sin²(ωt)⟩ = (1/T) ∫₀ᵀ (1 − cos 2ωt)/2 dt = 1/2.', aHi: '⟨sin²(ωt)⟩ = (1/T) ∫₀ᵀ (1 − cos 2ωt)/2 dt = 1/2।' }
    ],
    methods: {
      en: ['Always check if substitution u = g(x) simplifies ∫ f(g(x))g′(x) dx.', 'For symmetrical limits [−a, a], odd functions integrate to 0 and even functions double [0, a].'],
      hi: ['देखें कि क्या प्रतिस्थापन u = g(x) से समाकलन आसान होता है।', 'सममित सीमा [−a, a] में विषम फलन का समाकलन 0 होता है।']
    },
    tricks: {
      en: ['⟨sin²θ⟩ = ⟨cos²θ⟩ = 1/2 over any full cycle (used heavily in AC RMS & SHM energy).', '∫₀^(π/2) sin x dx = 1; ∫₀^π sin x dx = 2.'],
      hi: ['पूर्ण चक्र पर ⟨sin²θ⟩ = ⟨cos²θ⟩ = 1/2 हमेशा याद रखें (AC व SHM में बहुत उपयोगी)।', '∫₀^(π/2) sin x dx = 1 तथा ∫₀^π sin x dx = 2।']
    },
    traps: {
      en: ['Using ∫ x⁻¹ dx = x⁰/0 (undefined!) — the integral of 1/x is ln|x|.', 'Forgetting to divide by k in ∫ sin(kx) dx = −cos(kx)/k.'],
      hi: ['∫ (1/x) dx में घात नियम लगा देना गलत है—सही उत्तर ln|x| है।', '∫ sin(kx) dx में k से भाग देना (−cos(kx)/k) भूल जाना।']
    },
    questions: [
      qa('Level 1 · Basic', 'Evaluate ∫ (4x³ − cos x) dx.', '∫ (4x³ − cos x) dx का मान ज्ञात करें।', 'Integrate term by term.', 'प्रत्येक पद का अलग समाकलन करें।', 'x⁴ − sin x + C.', 'x⁴ − sin x + C।'),
      qa('Level 2 · Intermediate', 'A particle starts from rest with a = 3t m/s². Find velocity at t = 4 s.', 'एक कण विराम से a = 3t m/s² से चलता है। t = 4 s पर वेग ज्ञात करें।', 'v = ∫₀⁴ a dt.', 'v = ∫₀⁴ a dt लगाएँ।', 'v = [1.5 t²]₀⁴ = 24 m/s.', 'v = [1.5 t²]₀⁴ = 24 m/s।'),
      qa('Level 3 · JEE Main', '[JEE Main] A particle of mass 2 kg starts from rest at x = 0 under a variable force F(x) = (3x² − 4x + 2) N. Find its velocity at x = 4 m.', '[JEE Main] 2 kg का कण x = 0 से विराम से बल F(x) = (3x² − 4x + 2) N के अधीन चलता है। x = 4 m पर इसका वेग ज्ञात करें।', 'Use Work–Energy Theorem: ½mv² = ∫₀⁴ F(x) dx.', 'कार्य–ऊर्जा प्रमेय ½mv² = ∫₀⁴ F(x) dx लगाएँ।', 'W = [x³ − 2x² + 2x]₀⁴ = 64 − 32 + 8 = 40 J. ½(2)v² = 40 ⇒ v = √40 = 2√10 ≈ 6.32 m/s.', 'W = 64 − 32 + 8 = 40 J। ½(2)v² = 40 ⇒ v = √40 ≈ 6.32 m/s।'),
      qa('Level 4 · JEE Advanced (Integer)', 'Evaluate ∫₀^(π/2) (sin x + cos x) dx.', '∫₀^(π/2) (sin x + cos x) dx का मान ज्ञात करें।', 'Integrate to [−cos x + sin x]₀^(π/2).', '[−cos x + sin x]₀^(π/2) में सीमाएँ रखें।', '(0 + 1) − (−1 + 0) = 2.', '(0 + 1) − (−1 + 0) = 2।'),
      qa('Level 5 · Mastery', '[Olympiad / Irodov] A particle moves along x-axis such that its acceleration is a = −k/x² (starting from rest at x = d). Using integration, find the exact time taken to reach x = d/2 and the total time to reach x = 0.', '[Olympiad / Irodov] x = d पर विराम से प्रारंभ कर एक कण त्वरण a = −k/x² से चलता है। समाकलन द्वारा x = d/2 तक पहुँचने का समय और x = 0 तक पहुँचने का कुल समय ज्ञात करें।', 'Integrate v(dv/dx) = −k/x² to get v(x) = −√[2k(1/x − 1/d)], then substitute x = d cos²θ to evaluate ∫ dx/v(x).', 'v(dv/dx) = −k/x² से v = −√[2k(1/x − 1/d)] निकालें और x = d cos²θ रखकर समाकलन करें।', 'Substituting x = d cos²θ (so x = d → θ = 0, x = d/2 → θ = π/4, x = 0 → θ = π/2): t = √(d³/2k) ∫ (2 cos²θ) dθ = √(d³/2k) [θ + ½ sin 2θ]. For x = d/2: t = √(d³/2k)(π/4 + ½); for x = 0: t = (π/2)√(d³/2k).', 'x = d cos²θ रखने पर t(x = d/2) = √(d³/2k)(π/4 + ½) तथा t(x = 0) = (π/2)√(d³/2k)।'),
      qa('Level 6 · Ultra Pro Max (IPhO / JEE Adv)', '[Ultra Pro Max] Evaluate the definite integral I = ∫₀^{π/2} [sin²x / (sin x + cos x)] dx using King’s property and symmetry.', '[Ultra Pro Max] किंग प्रगुण (King’s property) से I = ∫₀^{π/2} [sin²x / (sin x + cos x)] dx का सटीक मान ज्ञात करें।', 'Replace x → π/2 − x, add to I to get 2I = ∫₀^{π/2} dx / (sin x + cos x), and write sin x + cos x = √2 cos(x − π/4).', 'x → π/2 − x रखकर जोड़ें: 2I = ∫₀^{π/2} dx/(sin x + cos x); फिर sin x + cos x = √2 cos(x − π/4) लिखें।', '2I = (1/√2) ∫_{−π/4}^{π/4} sec u du = (1/√2) ln[(√2 + 1)/(√2 − 1)] = √2 ln(√2 + 1) ⇒ I = (1/√2) ln(√2 + 1).', '2I = √2 ln(√2 + 1) ⇒ I = (1/√2) ln(√2 + 1)।'),
      qa('Board Level', 'Why do we add an integration constant C in indefinite integrals?', 'अनिश्चित समाकलन में समाकलन नियतांक C क्यों जोड़ा जाता है?', 'Derivative of any constant is zero.', 'किसी भी नियतांक का अवकलज शून्य होता है।', 'Because d[F(x) + C]/dx = f(x) for every constant C.', 'क्योंकि प्रत्येक नियतांक C के लिए d[F(x) + C]/dx = f(x) होता है।')
    ],
    summary: {
      en: ['Integration sums infinitesimal elements: Area = ∫ f(x) dx.', '∫ (1/x) dx = ln|x|; ∫ sin(kx) dx = −cos(kx)/k.', 'W = ∫ F dx, Δx = ∫ v dt, Δv = ∫ a dt.'],
      hi: ['समाकलन सूक्ष्म भागों का योग है: क्षेत्रफल = ∫ f(x) dx।', '∫ (1/x) dx = ln|x|; ∫ sin(kx) dx = −cos(kx)/k।', 'W = ∫ F dx, Δx = ∫ v dt, Δv = ∫ a dt।']
    }
  });

  var t4 = buildTopic({
    h: B('0.4 Vector Calculus: Gradient, Line Integrals & Scaling', '0.4 सदिश कलन: ग्रेडिएंट, रेखा समाकलन एवं स्केलिंग'),
    d3: 'grad3d_potential',
    cap3: B('Interactive 3D Potential Surface U(x,y): adjust k, x, y to see Force F = −∇U always point downhill', 'इंटरैक्टिव 3D विभव सतह U(x,y): k, x, y बदलकर देखें कि बल F = −∇U हमेशा ढलान की ओर कैसे लगता है'),
    intro: B(
      'In 2D and 3D space (gravitation, electrostatics, fluid flow), potential energy U(x, y, z) varies in three dimensions. Vector calculus connects U(x, y, z) to the 3D force vector F via the Gradient operator ∇.',
      '2D और 3D अंतरिक्ष (गुरुत्वाकर्षण, स्थिरवैद्युत, द्रव प्रवाह) में स्थितिज ऊर्जा U(x, y, z) तीनों दिशाओं में बदलती है। सदिश कलन ग्रेडिएंट संकारक ∇ के द्वारा U को 3D बल सदिश F से जोड़ता है।'
    ),
    basic: B(
      'When U depends on x, y, and z, changing x alone gives the partial derivative ∂U/∂x. Combining all three orthogonal partial rates forms the gradient vector: ∇U = (∂U/∂x)i + (∂U/∂y)j + (∂U/∂z)k.',
      'जब U तीन चरों x, y, z पर निर्भर हो, तो केवल x बदलने पर आंशिक अवकलज ∂U/∂x मिलता है। तीनों दिशाओं के आंशिक अवकलजों को जोड़ने पर ग्रेडिएंट सदिश ∇U = (∂U/∂x)i + (∂U/∂y)j + (∂U/∂z)k बनता है।'
    ),
    def: B(
      '<b>Gradient (∇U):</b> Vector pointing in the direction of steepest increase of scalar field U. <b>Line Integral:</b> W = ∫_A^B F·dr along path C. <b>Conservative Field:</b> Force F = −∇U whose closed-loop work ∮ F·dr = 0.',
      '<b>ग्रेडिएंट (∇U):</b> अदिश क्षेत्र U के अधिकतम बढ़ने की दिशा वाला सदिश। <b>रेखा समाकलन:</b> पथ C के अनुदिश W = ∫_A^B F·dr। <b>संरक्षी क्षेत्र:</b> F = −∇U जहाँ बंद पथ पर कार्य ∮ F·dr = 0 होता है।'
    ),
    phys: B(
      'Think of U(x, y) as a hilly 3D landscape. A ball placed on the slope feels a force F = −∇U pushing it straight downhill—perpendicular to contour lines of constant potential.',
      'U(x, y) को एक 3D पहाड़ी सतह समझें। ढलान पर रखी गेंद पर लगने वाला बल F = −∇U उसे हमेशा नीचे ढलान की दिशा में धकेलता है।'
    ),
    types: {
      en: [
        '<b>Conservative Field:</b> F = −∇U (path-independent work, ∮ F·dr = 0).',
        '<b>Non-Conservative Field:</b> Friction, induced electric field (work depends on path).',
        '<b>Scaling / Dimensional Analysis:</b> Using proportionality powers to solve complex Olympiad setups.'
      ],
      hi: [
        '<b>संरक्षी क्षेत्र:</b> F = −∇U (कार्य पथ पर निर्भर नहीं, ∮ F·dr = 0)।',
        '<b>असंरक्षी क्षेत्र:</b> घर्षण, प्रेरित विद्युत क्षेत्र (कार्य पथ पर निर्भर)।',
        '<b>स्केलिंग विश्लेषण:</b> आनुपातिकता घातों से जटिल ओलंपियाड प्रश्न हल करना।'
      ]
    },
    formulas: [
      ['Gradient Operator', 'ग्रेडिएंट संकारक', '∇U = (∂U/∂x)i + (∂U/∂y)j + (∂U/∂z)k'],
      ['Conservative Force', 'संरक्षी बल संबंध', 'F = −∇U ⇒ F_x = −∂U/∂x ; F_y = −∂U/∂y ; F_z = −∂U/∂z'],
      ['Line Integral (Work)', 'रेखा समाकलन (कार्य)', 'W = ∫_A^B (F_x dx + F_y dy + F_z dz)'],
      ['Potential Difference', 'स्थितिज ऊर्जा अंतर', 'ΔU = U(B) − U(A) = −∫_A^B F·dr'],
      ['Curl Test (2D)', 'संरक्षी जाँच शर्त', '∂F_x/∂y = ∂F_y/∂x (Conservative field condition)']
    ],
    deriv: {
      en: [
        'Total differential of U(x, y, z) is dU = (∂U/∂x)dx + (∂U/∂y)dy + (∂U/∂z)dz = ∇U · dr.',
        'By definition of potential energy, dW = F · dr = −dU = −∇U · dr.',
        'Comparing coefficients for arbitrary dr gives F = −∇U.'
      ],
      hi: [
        'U(x, y, z) का कुल अवकलज dU = (∂U/∂x)dx + (∂U/∂y)dy + (∂U/∂z)dz = ∇U · dr होता है।',
        'स्थितिज ऊर्जा की परिभाषा से dW = F · dr = −dU = −∇U · dr।',
        'दोनों पक्षों की तुलना करने पर F = −∇U प्राप्त होता है।'
      ]
    },
    rules: {
      en: [
        'When computing ∂U/∂x, treat y and z strictly as constants.',
        'Check ∂F_x/∂y = ∂F_y/∂x before assuming a 2D force field is conservative.'
      ],
      hi: [
        '∂U/∂x निकालते समय y और z को पूरी तरह नियत मानें।',
        'किसी 2D बल क्षेत्र को संरक्षी मानने से पहले ∂F_x/∂y = ∂F_y/∂x अवश्य जाँचें।'
      ]
    },
    d2note: B(
      'In 2D, contour lines of constant U are perpendicular to force lines F = −∇U.',
      '2D में समविभव रेखाएँ (constant U) हमेशा बल रेखाओं F = −∇U के लंबवत होती हैं।'
    ),
    d3note: B(
      'Rotate the 3D Potential Surface U(x, y) below and adjust k, x, y or switch Bowl ↔ Saddle to watch the red Force arrow F = −∇U point downhill in 3D.',
      'नीचे दी गई 3D विभव सतह U(x, y) को घुमाकर और k, x, y स्लाइडर चलाकर देखें कि लाल बल सदिश F = −∇U हमेशा नीचे ढलान की दिशा में कैसे लगता है।'
    ),
    examples: [
      { lvEn: 'Level 2 · Intermediate', lvHi: 'Level 2 · Intermediate', qEn: 'If U(x, y) = 3x²y − 2y, find F at (1, 2).', qHi: 'यदि U(x, y) = 3x²y − 2y है, तो (1, 2) पर बल F ज्ञात करें।', aEn: 'F_x = −∂U/∂x = −6xy = −12 N; F_y = −∂U/∂y = −(3x² − 2) = −1 N ⇒ F = −12i − j N.', aHi: 'F_x = −6xy = −12 N; F_y = −(3x² − 2) = −1 N ⇒ F = −12i − j N।' },
      { lvEn: 'Level 4 · JEE Advanced', lvHi: 'Level 4 · JEE Advanced', qEn: 'Work done by F = (y i + x j) from (0, 0) to (2, 3) along any path:', qHi: 'F = (y i + x j) द्वारा (0, 0) से (2, 3) तक किसी भी पथ पर किया गया कार्य ज्ञात करें।', aEn: 'F dx + F dy = y dx + x dy = d(xy). W = [xy]_(0,0)^(2,3) = 6 J.', aHi: 'y dx + x dy = d(xy) ⇒ W = [xy]_(0,0)^(2,3) = 6 J।' }
    ],
    methods: {
      en: ['Check if F·dr is an exact differential d(−U); if yes, evaluate U_A − U_B directly without parameterizing the curve.'],
      hi: ['जाँचें कि क्या F·dr एक सटीक अवकलज d(−U) है; यदि हाँ, तो सीधे U_A − U_B निकालें।']
    },
    tricks: {
      en: ['F = (y i + x j) is conservative (U = −xy), while F = (−y i + x j) is non-conservative (closed loop work ≠ 0)!'],
      hi: ['F = (y i + x j) संरक्षी है (U = −xy), जबकि F = (−y i + x j) असंरक्षी है!']
    },
    traps: {
      en: ['Forgetting the minus sign in F = −∇U (force points toward LOWER U, not higher U).'],
      hi: ['F = −∇U में ऋण चिह्न भूल जाना (बल हमेशा कम स्थितिज ऊर्जा की ओर लगता है)।']
    },
    questions: [
      qa('Level 1 · Basic', 'If U(x, y) = 4x + 3y, find F_x and F_y.', 'यदि U(x, y) = 4x + 3y है, तो F_x और F_y ज्ञात करें।', 'Use F_x = −∂U/∂x.', 'F_x = −∂U/∂x लगाएँ।', 'F_x = −4 N, F_y = −3 N.', 'F_x = −4 N, F_y = −3 N।'),
      qa('Level 2 · Intermediate', 'Is F = (2xy i + x² j) conservative?', 'क्या F = (2xy i + x² j) संरक्षी बल है?', 'Check ∂F_x/∂y vs ∂F_y/∂x.', '∂F_x/∂y व ∂F_y/∂x जाँचें।', 'Both equal 2x, so YES, it is conservative.', 'दोनों 2x के बराबर हैं, अतः हाँ यह संरक्षी है।'),
      qa('Level 3 · JEE Main', '[JEE Main] Potential energy in 3D space is U(x, y, z) = 3x²y − 4yz² + 5z. Find the magnitude of force F = −∇U at point (1, 2, −1) and the work done in moving from (0,0,0) to (1,2,−1).', '[JEE Main] 3D में स्थितिज ऊर्जा U(x,y,z) = 3x²y − 4yz² + 5z है। बिंदु (1, 2, −1) पर बल |F| और (0,0,0) से (1,2,−1) तक कार्य ज्ञात करें।', 'Compute partial derivatives −∂U/∂x, −∂U/∂y, −∂U/∂z; W = U_i − U_f.', 'आंशिक अवकलन से बल के तीनों घटक निकालें तथा W = U(0,0,0) − U(1,2,−1)।', 'F = −6xy î − (3x² − 4z²) ĵ − (−8yz + 5) k̂. At (1,2,−1): F = −12î + 1ĵ − 21k̂ ⇒ |F| = √(144 + 1 + 441) = √586 N. W = 0 − (6 − 8 − 5) = +7 J.', '(1,2,−1) पर F = −12î + ĵ − 21k̂ ⇒ |F| = √586 N और कार्य W = +7 J।'),
      qa('Level 4 · JEE Advanced (Integer)', 'Find work done by F = (3x² i + 2y j) N in moving a particle from (0,0) to (2,3).', 'F = (3x² i + 2y j) N द्वारा (0,0) से (2,3) तक किया गया कार्य (J में) ज्ञात करें।', 'Integrate 3x² dx from 0 to 2 and 2y dy from 0 to 3.', '3x² dx व 2y dy का अलग समाकलन करें।', 'W = [x³]₀² + [y²]₀³ = 8 + 9 = 17 J.', 'W = [x³]₀² + [y²]₀³ = 8 + 9 = 17 J।'),
      qa('Level 5 · Mastery', '[Olympiad] Using scaling and dimensional analysis of the Navier–Stokes / capillary-gravity regime, show how the time period T of a small droplet oscillating under surface tension σ, density ρ, and radius R scales with R, and find the ratio of periods of two drops of mass m and 8m.', '[Olympiad] पृष्ठ तनाव σ, घनत्व ρ व त्रिज्या R वाली छोटी बूँद के दोलन आवर्तकाल T की R पर निर्भरता स्केलिंग से सिद्ध करें और m व 8m द्रव्यमान की बूँदों के आवर्तकाल का अनुपात निकालें।', 'Set [T] = [ρ]^a [R]^b [σ]^c where [σ] = [M T⁻²].', '[T] = [ρ]^a [R]^b [σ]^c रखकर घातें मिलाएँ।', 'T ∝ √(ρ R³ / σ) ∝ R^{3/2}. Since m ∝ R³, 8m means R₂ = 2R₁ ⇒ T₂/T₁ = 2^{3/2} = 2√2.', 'T ∝ √(ρR³/σ) ∝ R^{3/2}। 8m द्रव्यमान पर R₂ = 2R₁ ⇒ T₂/T₁ = 2√2।'),
      qa('Level 6 · Ultra Pro Max (IPhO / JEE Adv)', '[Ultra Pro Max] Given force F = [y/(x²+y²)] î − [x/(x²+y²)] ĵ, evaluate the closed-loop line integral ∮ F·dr counterclockwise along the unit circle x² + y² = 1. Why is this nonzero even though ∂F_x/∂y = ∂F_y/∂x for (x,y) ≠ (0,0)?', '[Ultra Pro Max] बल F = [y/(x²+y²)]î − [x/(x²+y²)]ĵ के लिए इकाई वृत्त x²+y²=1 पर बंद पथ समाकल ∮ F·dr का मान ज्ञात करें और बताएँ कि ∂F_x/∂y = ∂F_y/∂x होने पर भी यह शून्य क्यों नहीं है?', 'Parameterize x = cos θ, y = sin θ, dr = (−sin θ î + cos θ ĵ) dθ for θ ∈ [0, 2π].', 'x = cos θ, y = sin θ रखकर θ ∈ [0, 2π] पर समाकलन करें।', 'F·dr = (−sin²θ − cos²θ) dθ = −dθ ⇒ ∮ F·dr = −2π ≠ 0! Stokes’ theorem fails because F is singular at the origin (0,0) inside the loop (not simply connected).', 'F·dr = −dθ ⇒ ∮ F·dr = −2π ≠ 0! मूलबिंदु (0,0) पर F अपरिभाषित (singular) होने के कारण पथ-स्वतंत्रता लागू नहीं होती।'),
      qa('Board Level', 'Define a conservative force and state the value of work done over a closed loop.', 'संरक्षी बल की परिभाषा लिखें तथा बंद पथ पर इसके द्वारा किए गए कार्य का मान बताएँ।', 'Work depends only on endpoints.', 'कार्य केवल प्रारंभिक व अंतिम बिंदु पर निर्भर करता है।', 'Closed loop work ∮ F·dr = 0.', 'बंद पथ पर कुल कार्य ∮ F·dr = 0।')
    ],
    summary: {
      en: ['F = −∇U = −(∂U/∂x i + ∂U/∂y j + ∂U/∂z k).', 'Conservative field: ∂F_x/∂y = ∂F_y/∂x and ∮ F·dr = 0.'],
      hi: ['F = −∇U = −(∂U/∂x i + ∂U/∂y j + ∂U/∂z k)।', 'संरक्षी क्षेत्र: ∂F_x/∂y = ∂F_y/∂x तथा ∮ F·dr = 0।']
    }
  });

  var t5 = buildTopic({
    h: B('0.5 Binomial Approximation, Graphs & Curve Sketching', '0.5 द्विपद सन्निकटन, ग्राफ़ एवं वक्र अनुरेखण'),
    dg: 'phys0_binom_i2d',
    cap: B('Interactive 2D Binomial Explorer: compare exact (1+x)ⁿ vs linear 1 + nx', 'इंटरैक्टिव 2D द्विपद तुलना: सटीक (1+x)ⁿ और रैखिक 1 + nx की त्रुटि देखें'),
    intro: B(
      'Physics derivations constantly simplify complex fractional powers like (1 + h/R)⁻² or √(1 − v²/c²) using the Binomial Approximation, and visualize laws using straight-line, parabolic, and hyperbolic graphs.',
      'भौतिकी के सूत्रों में (1 + h/R)⁻² या √(1 − v²/c²) जैसे जटिल पदों को आसान बनाने के लिए द्विपद सन्निकटन और समीकरणों को समझने के लिए ग्राफ़ (सरल रेखा, परवलय, अतिपरवलय) का उपयोग होता है।'
    ),
    basic: B(
      'When |x| is very small compared to 1 (|x| ≪ 1), higher powers x², x³ become negligible. Hence (1 + x)ⁿ ≈ 1 + nx. Similarly, a linear equation y = mx + c plots as a straight line with slope m and y-intercept c.',
      'जब |x| का मान 1 की तुलना में बहुत छोटा (|x| ≪ 1) हो, तो x², x³ नगण्य हो जाते हैं, जिससे (1 + x)ⁿ ≈ 1 + nx मिलता है। इसी तरह y = mx + c एक सरल रेखा है जिसका ढाल m और y-अंतःखंड c है।'
    ),
    def: B(
      '<b>Binomial Approximation:</b> (1 + x)ⁿ ≈ 1 + nx for |x| ≪ 1 (valid for any real n). <b>Rectangular Hyperbola:</b> xy = constant (e.g., Boyle’s Law PV = const).',
      '<b>द्विपद सन्निकटन:</b> |x| ≪ 1 के लिए (1 + x)ⁿ ≈ 1 + nx (किसी भी वास्तविक n के लिए)। <b>आयताकार अतिपरवलय:</b> xy = नियत (जैसे बॉयल का नियम PV = नियत)।'
    ),
    phys: B(
      'Near Earth’s surface (h ≪ R), gravity g′ = g(1 + h/R)⁻² simplifies cleanly to g(1 − 2h/R), showing gravity drops linearly with small height.',
      'पृथ्वी की सतह के पास (h ≪ R) गुरुत्वीय त्वरण g′ = g(1 + h/R)⁻² सरल होकर g(1 − 2h/R) बन जाता है।'
    ),
    types: {
      en: [
        '<b>Straight Line:</b> y = mx + c (slope m = tan θ).',
        '<b>Parabola:</b> y = kx² (symmetric about y-axis, e.g. s = ½at²).',
        '<b>Rectangular Hyperbola:</b> y = k/x (asymptotic to both axes).',
        '<b>Exponential Decay:</b> y = y₀ e^(−kx) (radioactivity, RC discharge).'
      ],
      hi: [
        '<b>सरल रेखा:</b> y = mx + c (ढाल m = tan θ)।',
        '<b>परवलय:</b> y = kx² (जैसे s = ½at²)।',
        '<b>आयताकार अतिपरवलय:</b> y = k/x (जैसे PV = नियत)।',
        '<b>चरघातांकी क्षय:</b> y = y₀ e^(−kx) (रेडियोधर्मिता, संधारित्र विसर्जन)।'
      ]
    },
    formulas: [
      ['Binomial Approximation', 'द्विपद सन्निकटन', '(1 + x)ⁿ ≈ 1 + nx ; (1 − x)ⁿ ≈ 1 − nx (|x| ≪ 1)'],
      ['Percentage Error Rule', 'प्रतिशत त्रुटि नियम', 'If Z = Aᵃ Bᵇ / Cᶜ then ΔZ/Z = a(ΔA/A) + b(ΔB/B) + c(ΔC/C)'],
      ['Straight Line', 'सरल रेखा समीकरण', 'y = mx + c ; y − y₁ = m(x − x₁)'],
      ['Parabola & Circle', 'परवलय व वृत्त', 'y = ax² + bx + c ; x² + y² = r²'],
      ['Ellipse & Hyperbola', 'दीर्घवृत्त व अतिपरवलय', 'x²/a² + y²/b² = 1 ; xy = constant']
    ],
    deriv: {
      en: [
        'Full binomial series: (1 + x)ⁿ = 1 + nx + n(n − 1)x²/2! + ...',
        'When |x| ≤ 0.05, x² ≤ 0.0025 (400× smaller than 1), so dropping x² and higher terms leaves (1 + x)ⁿ ≈ 1 + nx.'
      ],
      hi: [
        'पूर्ण द्विपद श्रेणी: (1 + x)ⁿ = 1 + nx + n(n − 1)x²/2! + ...',
        'जब |x| ≤ 0.05 हो, तो x² ≤ 0.0025 नगण्य हो जाता है, अतः (1 + x)ⁿ ≈ 1 + nx बचता है।'
      ]
    },
    rules: {
      en: [
        'Factor out the larger term so the expression is strictly in the form (1 + small)ⁿ before approximating.',
        'In error analysis, percentage errors ALWAYS add—even for terms in the denominator!'
      ],
      hi: [
        'सन्निकटन लगाने से पहले बड़ी राशि को कॉमन निकालकर व्यंजक को (1 + छोटा पद)ⁿ रूप में लाएँ।',
        'त्रुटि विश्लेषण में प्रतिशत त्रुटियाँ हमेशा जुड़ती हैं—हर (denominator) वाले पदों की भी!'
      ]
    },
    d2note: B(
      'Move x and n sliders above to watch how closely the tangent line 1 + nx hugs (1 + x)ⁿ near x = 0.',
      'ऊपर x और n स्लाइडर चलाकर देखें कि x = 0 के पास रेखा 1 + nx वक्र (1 + x)ⁿ से कितनी सटीक मिलती है।'
    ),
    d3note: B(
      'No 3D model is needed here—comparing 1 + nx against (1 + x)ⁿ is a 2D curve-vs-tangent relation.',
      'यहाँ 3D मॉडल की आवश्यकता नहीं है—(1 + x)ⁿ और 1 + nx की तुलना 2D ग्राफ़ में ही स्पष्ट है।'
    ),
    examples: [
      { lvEn: 'Level 1 · Basic', lvHi: 'Level 1 · Basic', qEn: 'Approximate √(1.02) using binomial expansion.', qHi: 'द्विपद सन्निकटन से √(1.02) का मान ज्ञात करें।', aEn: '(1 + 0.02)^(1/2) ≈ 1 + (1/2)(0.02) = 1.01.', aHi: '(1 + 0.02)^(1/2) ≈ 1 + 0.01 = 1.01।' },
      { lvEn: 'Level 3 · JEE Main', lvHi: 'Level 3 · JEE Main', qEn: 'Find approximate value of (999)^(1/3).', qHi: '(999)^(1/3) का सन्निकट मान ज्ञात करें।', aEn: '1000^(1/3)(1 − 0.001)^(1/3) ≈ 10(1 − 0.001/3) = 9.9967.', aHi: '10(1 − 0.001/3) = 9.9967।' }
    ],
    methods: {
      en: ['Always rewrite (A + δ)ⁿ as Aⁿ(1 + δ/A)ⁿ before applying 1 + n(δ/A).'],
      hi: ['(A + δ)ⁿ को हमेशा Aⁿ(1 + δ/A)ⁿ लिखकर ही 1 + n(δ/A) लगाएँ।']
    },
    tricks: {
      en: ['To convert any curved relation (like T² = k L) into a straight line, plot T² vs L (slope = k)!'],
      hi: ['किसी वक्र समीकरण (जैसे T² = kL) को सीधी रेखा में बदलने के लिए T² बनाम L का ग्राफ़ खींचें (ढाल = k)!']
    },
    traps: {
      en: ['Applying (1 + x)ⁿ ≈ 1 + nx when x = 0.8 (not small!). Valid only when |x| ≪ 1.'],
      hi: ['x = 0.8 जैसे बड़े मान पर 1 + nx लगा देना—यह केवल |x| ≪ 1 के लिए ही सही है।']
    },
    questions: [
      qa('Level 1 · Basic', 'Find approximate value of 1/(1.03)².', '1/(1.03)² का सन्निकट मान ज्ञात करें।', 'Write as (1 + 0.03)⁻².', '(1 + 0.03)⁻² के रूप में लिखें।', '1 − 2(0.03) = 0.94.', '1 − 2(0.03) = 0.94।'),
      qa('Level 2 · Intermediate', 'If kinetic energy K = ½mv² and v increases by 2%, find % change in K.', 'यदि गतिज ऊर्जा K = ½mv² में वेग 2% बढ़ता है, तो K में % परिवर्तन ज्ञात करें।', 'ΔK/K = 2(Δv/v).', 'ΔK/K = 2(Δv/v) लगाएँ।', '2 × 2% = 4%.', '2 × 2% = 4%।'),
      qa('Level 3 · JEE Main', '[JEE Main] A simple pendulum clock keeps exact time at 20 °C. If the temperature rises to 40 °C (α = 1.2 × 10⁻⁵ /°C) AND the clock is taken to an altitude h = 3.2 km (R = 6400 km), find the net fractional change in time period ΔT/T and seconds lost per day.', '[JEE Main] एक लोलक घड़ी 20 °C पर सही समय देती है। ताप 40 °C (α = 1.2×10⁻⁵/°C) होने और h = 3.2 km ऊँचाई (R = 6400 km) पर ले जाने पर ΔT/T तथा प्रतिदिन समय हानि ज्ञात करें।', 'Use T ∝ L^{1/2} g^{-1/2} ⇒ ΔT/T = ½(ΔL/L) − ½(Δg/g) = ½ α Δθ + h/R.', 'ΔT/T = ½(ΔL/L) − ½(Δg/g) = ½ α Δθ + h/R उपयोग करें।', 'ΔT/T = 0.5(1.2×10⁻⁵)(20) + 3.2/6400 = 1.2×10⁻⁴ + 5×10⁻⁴ = 6.2×10⁻⁴. Loss/day = 6.2×10⁻⁴ × 86400 ≈ 53.6 s.', 'ΔT/T = 1.2×10⁻⁴ + 5×10⁻⁴ = 6.2×10⁻⁴ ⇒ प्रतिदिन हानि ≈ 53.6 सेकंड।'),
      qa('Level 4 · JEE Advanced (Integer)', 'In Z = A³ B^(1/2) / C², % errors in A, B, C are 1%, 4%, 2%. Find max % error in Z.', 'Z = A³ B^(1/2) / C² में A, B, C की त्रुटियाँ 1%, 4%, 2% हैं। Z में अधिकतम % त्रुटि ज्ञात करें।', 'Sum 3(1) + 0.5(4) + 2(2).', '3(1) + 0.5(4) + 2(2) जोड़ें।', '3 + 2 + 4 = 9%.', '3 + 2 + 4 = 9%।'),
      qa('Level 5 · Mastery', '[Olympiad] A planet moves in a nearly circular orbit of radius r₀ + δr (δr ≪ r₀) under central force F = −k/r^n. Using binomial expansion of effective potential, find the condition on n for a stable circular orbit and the ratio of radial oscillation frequency to orbital frequency.', '[Olympiad] केंद्रीय बल F = −k/r^n के अधीन r₀ + δr की लगभग वृत्तीय कक्षा में द्विपद प्रसार का उपयोग कर स्थायी कक्षा के लिए n की शर्त और त्रिज्य दोलन व कक्षीय आवृत्ति का अनुपात ज्ञात करें।', 'Expand F_net = L²/(mr³) − k/r^n around r₀ where L²/(mr₀³) = k/r₀^n using (1 + δr/r₀)^{-m} ≈ 1 − m δr/r₀.', 'F_net = L²/(mr³) − k/r^n को r₀ के परितः (1 + δr/r₀)^{-m} के द्विपद प्रसार से खोलें।', 'δF = [−3 L²/(m r₀⁴) + n k / r₀^{n+1}] δr = −(k/r₀^{n+1})(3 − n) δr. Restoring force requires 3 − n > 0 ⇒ n &lt; 3. Frequency ratio ω_r / ω_orb = √(3 − n).', 'प्रत्यानयन बल δF = −(k/r₀^{n+1})(3 − n) δr ⇒ स्थायित्व शर्त n &lt; 3 तथा आवृत्ति अनुपात ω_r/ω_orb = √(3 − n)।'),
      qa('Level 6 · Ultra Pro Max (IPhO / JEE Adv)', '[Ultra Pro Max] Using the exact 2nd-order binomial expansion (1 + x)ⁿ = 1 + nx + n(n−1)x²/2, find the relativistic kinetic energy correction term of order (v/c)⁴ for a particle of mass m moving at speed v ≪ c.', '[Ultra Pro Max] द्वितीय-कोटि द्विपद प्रसार से वेग v ≪ c पर गतिमान द्रव्यमान m की आपेक्षिक गतिज ऊर्जा K = (γ − 1)mc² में (v/c)⁴ कोटि का प्रथम सुधार पद ज्ञात करें।', 'Expand γ = (1 − v²/c²)⁻¹/² up to (v²/c²)² with n = −1/2 and x = −v²/c².', 'n = −1/2 व x = −v²/c² लेकर (1 + x)ⁿ का द्वितीय कोटि तक प्रसार करें।', 'γ − 1 ≈ (1/2)(v²/c²) + (3/8)(v⁴/c⁴) ⇒ K ≈ ½mv² + (3/8) m v⁴/c². The leading relativistic correction is +(3/8)mv⁴/c².', 'K = (γ − 1)mc² ≈ ½mv² + (3/8) m v⁴/c²। अतः प्रथम आपेक्षिक सुधार पद (3/8)mv⁴/c² है।'),
      qa('Board Level', 'Write the condition under which (1 + x)ⁿ ≈ 1 + nx is valid and give one physics example.', '(1 + x)ⁿ ≈ 1 + nx के मान्य होने की शर्त लिखें और भौतिकी से एक उदाहरण दें।', 'State |x| ≪ 1.', '|x| ≪ 1 लिखें।', 'Valid when |x| ≪ 1; e.g., g′ = g(1 + h/R)⁻² ≈ g(1 − 2h/R).', 'शर्त: |x| ≪ 1; उदाहरण: g′ = g(1 + h/R)⁻² ≈ g(1 − 2h/R)।')
    ],
    summary: {
      en: ['(1 + x)ⁿ ≈ 1 + nx when |x| ≪ 1.', 'Relative error: ΔZ/Z = Σ |power| (ΔX/X).'],
      hi: ['|x| ≪ 1 पर (1 + x)ⁿ ≈ 1 + nx।', 'प्रतिशत त्रुटि हमेशा हर पद की घात के साथ जुड़ती है।']
    }
  });

  // Replace Chapter 0 sections cleanly with these 5 complete 18-point topics
  var ch0 = CH.filter(function (c) { return c.id === 'physics-basic-mathematics'; })[0];
  if (ch0) {
    ch0.sections = [t1, t2, t3, t4, t5];
  }
})();
