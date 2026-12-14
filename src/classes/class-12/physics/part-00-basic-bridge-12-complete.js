// Part 00 Complete Upgrade: Class 12 Physics — Basic Physics & Vector-Calculus Bridge
(function () {
  'use strict';
  var CH = window.VENU_CHAPTERS_DATA || [];
  var DG = window.VENU_DG || {};
  DG['phys12b_diff_i2d'] = window.VENU_I2D_SVG('diff_slope');

  function cleanTitle(str) {
    return String(str || '').replace(/^\d+(?:\.\d+)*\.?\s*/, '').trim();
  }

  var BANK = [
    {
      re: /Vector Symmetry|Flux Integrals/i,
      defEn: '<b>Surface Flux Integral:</b> Φ = ∫ E · dA = ∫ E dA cos θ, where area vector dA points along the outward normal. By Gauss symmetry (sphere/cylinder/pillbox), constant |E| factors out: Φ = E · A_gaussian.',
      defHi: '<b>पृष्ठ फ्लक्स समाकल:</b> Φ = ∫ E · dA = ∫ E dA cos θ, जहाँ क्षेत्रफल सदिश dA बाहरी अभिलंब की ओर होता है। सममिति से Φ = E · A_gaussian।',
      physEn: 'Symmetry collapses triple/surface integrals into 1-line algebra whenever E is parallel or perpendicular to Gaussian faces!',
      physHi: 'सममिति के कारण जटिल पृष्ठ समाकल 1 पंक्ति के बीजगणित में बदल जाते हैं!',
      fx: [['Flux & Symmetry', 'फ्लक्स व सममिति', 'Φ = ∮ E·dA = q_in / ε₀ ; Solid angle Ω = 2π(1 − cos θ)']],
      derivEn: 'For a circular disc of radius R viewed from axial distance x: Ω = 2π(1 − x/√(R²+x²)), so flux from point charge q is Φ = qΩ/(4π ε₀).',
      derivHi: 'x दूरी से R त्रिज्या की चकती का ठोस कोण Ω = 2π(1 − x/√(R²+x²)), अतः फ्लक्स Φ = (q/2ε₀)(1 − cos θ)।',
      rulesEn: 'Always check whether the enclosed surface is CLOSED before equating total flux to q_in/ε₀!',
      rulesHi: 'गॉस नियम q_in/ε₀ लगाने से पहले जाँचें कि पृष्ठ पूरी तरह बंद है या नहीं!',
      trickEn: 'Flux through a cone/disc of half-angle θ from a point charge q at apex/axis is Φ = (q/2ε₀)(1 − cos θ)!',
      trickHi: 'शंकु या चकती के अक्ष पर रखे आवेश q से फ्लक्स सीधे Φ = (q/2ε₀)(1 − cos θ) होता है!',
      trapEn: 'Using E·A when E varies across the surface or isn’t perpendicular to dA.',
      trapHi: 'असमान E या तिरछे क्षेत्रफल पर भी सीधे E·A लिख देना।',
      qEn: '[JEE Adv] A point charge q is placed at the center of one flat face of a cylinder of radius R and length L. If L = R√3, find the electric flux passing through the curved surface of the cylinder.',
      qHi: '[JEE Adv] R त्रिज्या व L = R√3 लंबाई के बेलन के एक समतल सिरे के केंद्र पर आवेश q रखा है। बेलन के वक्र पृष्ठ से गुजरने वाला फ्लक्स ज्ञात करें।',
      sEn: 'Charge q at center of flat face sends half its total flux (q/2ε₀) into the cylinder. Half-angle subtended by opposite flat face is tan θ = R/L = 1/√3 ⇒ θ = 30°. Flux through opposite flat face = (q/2ε₀)(1 − cos 30°). Remaining flux through curved surface = (q/2ε₀) − (q/2ε₀)(1 − √3/2) = (√3 q) / (4 ε₀).',
      sHi: 'बेलन के भीतर कुल फ्लक्स q/(2ε₀)। सामने वाले समतल सिरे से फ्लक्स = (q/2ε₀)(1 − cos 30°)। अतः वक्र पृष्ठ से फ्लक्स = (√3 q) / (4 ε₀)।'
    },
    {
      re: /Potential Gradient|RC\/LR Exponentials/i,
      defEn: '<b>Potential Gradient:</b> E = −∇V = −(∂V/∂x î + ∂V/∂y ĵ + ∂V/∂z k̂). <b>RC / LR Transients:</b> q(t) = Q_f + (Q_i − Q_f) e^{−t/τ}, where τ_RC = R_eq C and τ_LR = L / R_eq.',
      defHi: '<b>विभव प्रवणता:</b> E = −∇V। <b>RC / LR क्षणिक:</b> X(t) = X_∞ + (X₀ − X_∞) e^{−t/τ} जहाँ τ_RC = R_eq C और τ_LR = L/R_eq।',
      physEn: 'Capacitor voltage CANNOT jump instantaneously (acts like a wire at t=0 if uncharged, open at t=∞); Inductor current CANNOT jump instantaneously (acts like open at t=0, wire at t=∞)!',
      physHi: 'संधारित्र का वोल्टेज अचानक नहीं बदल सकता (t=0 पर लघुपथ, t=∞ पर खुला); प्रेरक की धारा अचानक नहीं बदल सकती (t=0 पर खुला, t=∞ पर लघुपथ)!',
      fx: [['Gradient & Transient Master', 'प्रवणता व RC/LR सूत्र', 'E = −∇V ; X(t) = X_∞ + (X₀ − X_∞)e^{−t/τ} ; τ_RC = R_eq C ; τ_LR = L/R_eq']],
      derivEn: 'Solving R(dq/dt) + q/C = E gives exponential approach to steady state with time constant τ = RC.',
      derivHi: 'R(dq/dt) + q/C = E के समाकलन से चरघातांकी संतृप्ति सूत्र मिलता है।',
      rulesEn: 'To find R_eq for time constant τ in ANY multi-resistor circuit, short all ideal voltage sources, open all current sources, and compute R_thevenin across the C or L!',
      rulesHi: 'किसी भी जटिल परिपथ में समय नियतांक τ निकालने हेतु सभी आदर्श बैटरियों को लघुपथ कर C या L के सिरों के बीच तुल्य प्रतिरोध R_th निकालें!',
      trickEn: 'One universal formula X(t) = X_∞ + (X₀ − X_∞)e^{−t/τ} handles BOTH charging and discharging in RC and LR circuits!',
      trickHi: 'एक ही मास्टर सूत्र X(t) = X_∞ + (X₀ − X_∞)e^{−t/τ} चार्जिंग और डिस्चार्जिंग दोनों में काम करता है!',
      trapEn: 'Using series/parallel R carelessly instead of R_thevenin across C/L!',
      trapHi: 'बैटरी शॉर्ट किए बिना C या L के परितः गलत प्रतिरोध रख देना!',
      qEn: '[JEE Adv] If potential V(x,y,z) = 2x²y − 3yz V, find the electric field vector E at point (1, 2, −1) m.',
      qHi: '[JEE Adv] यदि विभव V(x,y,z) = 2x²y − 3yz V हो, तो बिंदु (1, 2, −1) m पर विद्युत क्षेत्र सदिश E ज्ञात करें।',
      sEn: 'E_x = −∂V/∂x = −4xy = −8; E_y = −∂V/∂y = −(2x² − 3z) = −(2 + 3) = −5; E_z = −∂V/∂z = +3y = +6. So E = (−8î − 5ĵ + 6k̂) V/m.',
      sHi: 'E = −∇V से E_x = −8, E_y = −5, E_z = +6 ⇒ E = (−8î − 5ĵ + 6k̂) V/m।'
    }
  ];

  function matchBank(enTitle) {
    for (var i = 0; i < BANK.length; i++) if (BANK[i].re.test(enTitle)) return BANK[i];
    return BANK[0];
  }

  function upgradeSection(sec) {
    if (!sec || !sec.h) return sec;
    var enH = sec.h.en || '', hiH = sec.h.hi || enH;
    var info = matchBank(enH), tEn = cleanTitle(enH), tHi = cleanTitle(hiH);
    var origEn = (sec.body && sec.body.en) || '', origHi = (sec.body && sec.body.hi) || origEn;

    function buildBody(isHi) {
      var L = function (e, h) { return isHi ? h : e; }, orig = isHi ? origHi : origEn;
      var out = '<div class="part-topic" data-part-complete="1">';
      out += '<h3>1. ' + L('Introduction', 'Topic का परिचय (Introduction)') + '</h3><p>' + L('Bridge topic covering <b>' + tEn + '</b> for Class 12 Electromagnetism & Circuits.', 'कक्षा 12 विद्युतचुंबकत्व व परिपथों के लिए ब्रिज टॉपिक <b>' + tHi + '</b>।') + '</p>';
      out += '<h3>2. ' + L('Basic Concept — From Scratch', 'Basic Concept – बिल्कुल शुरुआत से') + '</h3>' + orig;
      out += '<div class="def-box"><b>📘 3. ' + L('Definition & Key Terms', 'Definition और महत्वपूर्ण Terms') + ':</b> ' + L(info.defEn, info.defHi) + '</div>';
      out += '<h3>4. ' + L('Physical Meaning — What Really Happens', 'Physical Meaning – असल में क्या हो रहा है') + '</h3><p>' + L(info.physEn, info.physHi) + '</p>';
      out += '<h3>5. ' + L('Types / Classification', 'सभी प्रकार (Types / Classification)') + '</h3><ul><li>' + L('Spherical/Cylindrical symmetry and RC/LR transient regimes.', 'गोलीय/बेलनाकार सममिति तथा RC/LR क्षणिक अवस्थाएँ।') + '</li></ul>';
      out += '<h3>6. ' + L('All Necessary Formulas', 'सभी जरूरी Formulas') + '</h3><div class="fbox">' + info.fx.map(function (f) { return '<div class="frow"><div class="fl">' + L(f[0], f[1]) + '</div><div class="fx">' + f[2] + '</div></div>'; }).join('') + '</div>';
      out += '<h3>7. ' + L('Formula Derivation — Step by Step', 'Formula की Derivation – Step by Step') + '</h3><ol><li>' + L(info.derivEn, info.derivHi) + '</li></ol>';
      out += '<h3>8. ' + L('Rules & Conditions', 'सभी नियम और Conditions') + '</h3><ul><li>' + L(info.rulesEn, info.rulesHi) + '</li></ul>';
      out += '<h3>9. ' + L('2D Diagrams & Graphs', '2D Diagrams और Graphs') + '</h3><p>' + L('Explore gradient / slope intuition below.', 'नीचे दिए गए ढाल/प्रवणता सिमुलेटर को देखें।') + '</p><div class="slot-2d"></div>';
      out += '<h3>11. ' + L('Solved Examples — Easy to Hard', 'Solved Examples – आसान से कठिन') + '</h3><article class="ex"><div class="exh"><b>' + L('Hard Solved Example', 'कठिन हल किया गया उदाहरण') + '</b><span class="pill">JEE Advanced / Olympiad</span></div><div class="exq">' + L(info.qEn, info.qHi) + '</div><div class="sol-l">' + L('Solution', 'हल') + '</div><div class="exa">' + L(info.sEn, info.sHi) + '</div></article>';
      out += '<h3>12. ' + L('Question Solving Methods', 'अलग-अलग Question Solving Methods') + '</h3><ol><li>' + L(info.rulesEn, info.rulesHi) + '</li></ol>';
      out += '<h3>13. ' + L('Special Cases & Short Tricks', 'Special Cases और Short Tricks') + '</h3><ul><li>' + L(info.trickEn, info.trickHi) + '</li></ul>';
      out += '<h3>14. ' + L('Common Mistakes & Conceptual Traps', 'Common Mistakes और Conceptual Traps') + '</h3><ul><li>' + L(info.trapEn, info.trapHi) + '</li></ul>';
      out += '<h3>15–17. ' + L('Practice Questions (Board + Level 1 Basic to Level 5 Mastery)', 'अभ्यास प्रश्न (Board + Level 1 से Level 5 Mastery तक)') + '</h3>';
      [['Level 1 · Basic', L('Apply ' + info.fx[0][2] + ' directly.', 'सीधे मुख्य सूत्र का उपयोग करें।'), L(info.fx[0][2], info.fx[0][2]), L(info.sEn, info.sHi)],
       ['Level 4 · JEE Advanced', L(info.qEn, info.qHi), L(info.derivEn, info.derivHi), L(info.sEn, info.sHi)],
       ['Level 5 · Mastery', L('[Olympiad] Derive the general symmetry / Thevenin time-constant relation.', '[Olympiad] सामान्य सममिति या थेवेनिन समय-नियतांक संबंध सिद्ध करें।'), L(info.trickEn, info.trickHi), L(info.sEn, info.sHi)]
      ].forEach(function (lv, qi) {
        out += '<article class="practice-question" data-level="' + lv[0] + '"><h4>' + L('Question ', 'प्रश्न ') + (qi + 1) + ' · ' + lv[0] + '</h4><p>' + lv[1] + '</p><details><summary>' + L('Reveal hint', 'संकेत देखें') + '</summary><p>' + lv[2] + '</p></details><details><summary>' + L('Reveal step-by-step solution', 'उत्तर व विधि देखें') + '</summary><p>' + lv[3] + '</p></details></article>';
      });
      out += '<h3>18. ' + L('Topic Summary & Revision Notes', 'Topic का Summary और Revision Notes') + '</h3><div class="good notes-only"><ul><li>' + L(info.defEn, info.defHi) + '</li></ul></div></div>';
      return out;
    }

    return { h: sec.h, dg: 'phys12b_diff_i2d', d3: sec.d3 || null, cap: sec.cap || { en: tEn, hi: tHi }, cap3: sec.cap3 || null, visualPlan: sec.visualPlan || null, photo: sec.photo || null, body: { en: buildBody(false), hi: buildBody(true) } };
  }

  var ch0 = CH.filter(function (c) { return c.id === 'physics-basic-bridge-12'; })[0];
  if (ch0 && Array.isArray(ch0.sections)) ch0.sections = ch0.sections.map(upgradeSection);
})();
