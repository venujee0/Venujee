// Part 30 Complete Upgrade: Class 12 Physics — Board Practicals & Lab Experiments
(function () {
  'use strict';
  var CH = window.VENU_CHAPTERS_DATA || [];
  var DG = window.VENU_DG || {};
  DG['phys12p_mb_i2d'] = window.VENU_I2D_SVG('metre_bridge_2d');

  function cleanTitle(str) {
    return String(str || '').replace(/^\d+(?:\.\d+)*\.?\s*/, '').trim();
  }

  var BANK = [
    {
      re: /Meter Bridge|Potentiometer|Ohm’s Law|Galvanometer/i,
      dgOverride: 'phys12p_mb_i2d',
      defEn: '<b>Meter Bridge:</b> X = R(100 − l)/l. <b>Potentiometer:</b> Potential gradient k = V/L; EMF ratio E₁/E₂ = l₁/l₂; Internal resistance r = R(l₁ − l₂)/l₂. <b>Galvanometer:</b> G = RS/(R − S).',
      defHi: '<b>मीटर सेतु:</b> X = R(100−l)/l। <b>विभवमापी:</b> विभव प्रवणता k = V/L, E₁/E₂ = l₁/l₂, आंतरिक प्रतिरोध r = R(l₁−l₂)/l₂।',
      physEn: 'A potentiometer measures EMF accurately because at the null point it draws ZERO current from the test cell—acting like an ideal voltmeter of infinite resistance!',
      physHi: 'विभवमापी शून्य विक्षेप पर सेल से कोई धारा नहीं लेता, इसलिए यह अनंत प्रतिरोध वाले आदर्श वोल्टमीटर की तरह सटीक EMF मापता है!',
      fx: [['Class 12 Electrical Practicals', 'विद्युत प्रयोग सूत्र', 'X = R(100−l)/l ; E₁/E₂ = l₁/l₂ ; r = R(l₁/l₂ − 1) ; G = RS/(R−S)']],
      derivEn: 'At null point with cell alone: E = k l₁. With shunt R across cell: V = E R/(R + r) = k l₂. Dividing gives (R + r)/R = l₁/l₂ ⇒ r = R(l₁ − l₂)/l₂.',
      derivHi: 'E = k l₁ और V = ER/(R+r) = k l₂ को भाग देने पर आंतरिक प्रतिरोध r = R(l₁ − l₂)/l₂ सिद्ध होता है।',
      rulesEn: 'Driver cell EMF MUST be greater than the test cell EMF for a null point to exist on the potentiometer wire!',
      rulesHi: 'शून्य विक्षेप बिंदु प्राप्त करने के लिए मुख्य (driver) सेल का EMF परीक्षण सेल से अधिक होना अनिवार्य है!',
      trickEn: 'Smaller potential gradient k (= V/L) gives HIGHER sensitivity of potentiometer—use a longer wire or lower current!',
      trickHi: 'विभव प्रवणता k जितनी कम होगी, विभवमापी की सुग्राहिता उतनी ही अधिक होगी!',
      trapEn: 'Reversing battery polarity in potentiometer so all deflections point to one side only!',
      trapHi: 'परीक्षण सेल की ध्रुवता उलटी जोड़ देने से दोनों सिरों पर एक ही दिशा में विक्षेप मिलना!',
      qEn: '[JEE Adv] In a potentiometer experiment, a cell gives balance at 240 cm when open-circuited and at 120 cm when shunted by a 2 Ω resistor. Find the internal resistance of the cell.',
      qHi: '[JEE Adv] विभवमापी में खुले परिपथ में सेल 240 cm पर और 2 Ω शंट जोड़ने पर 120 cm पर संतुलन देता है। सेल का आंतरिक प्रतिरोध ज्ञात करें।',
      sEn: 'r = R(l₁ − l₂)/l₂ = 2 × (240 − 120)/120 = 2 Ω.',
      sHi: 'r = 2 × (240 − 120)/120 = 2 Ω।'
    },
    {
      re: /Optical Bench|Glass Prism|PN Diode/i,
      defEn: '<b>Mirror/Lens:</b> 1/f = 1/v + 1/u (mirror), 1/f = 1/v − 1/u (lens); Displacement method f = (D² − d²)/(4D). <b>Prism:</b> μ = sin[(A + δ_m)/2] / sin(A/2).',
      defHi: '<b>दर्पण/लेंस:</b> विस्थापन विधि f = (D²−d²)/(4D)। <b>प्रिज्म:</b> μ = sin[(A+δ_m)/2]/sin(A/2)।',
      physEn: 'In Bessel’s displacement method, D > 4f is mandatory for two sharp real images on the screen!',
      physHi: 'विस्थापन विधि में पर्दे पर दो स्पष्ट प्रतिबिंब बनने हेतु D > 4f होना अनिवार्य है!',
      fx: [['Optics & Diode Practicals', 'प्रकाशिकी व डायोड प्रयोग', 'f_disp = (D²−d²)/(4D) ; μ = sin[(A+δ_m)/2]/sin(A/2) ; r_dyn = ΔV/ΔI']],
      derivEn: 'At minimum deviation in prism: i₁ = i₂, r₁ = r₂ = A/2, δ_m = 2i − A ⇒ i = (A + δ_m)/2 ⇒ Snell’s law gives μ.',
      derivHi: 'न्यूनतम विचलन पर r = A/2 व i = (A+δ_m)/2 रखकर स्नेल नियम से μ प्राप्त होता है।',
      rulesEn: 'Use Cartesian sign convention (incident light direction +) consistently in 1/u–1/v plots!',
      rulesHi: '1/u–1/v ग्राफ़ में कार्तिक चिह्न परंपरा का सख्ती से पालन करें!',
      trickEn: 'In u–v graph of convex lens, coordinates of the intersection with line u = v give (2f, 2f)!',
      trickHi: 'उत्तल लेंस के u–v वक्र पर u = v बिंदु का निर्देशांक सीधे (2f, 2f) होता है!',
      trapEn: 'Forgetting to align optical needles at the same height to remove parallax error!',
      trapHi: 'प्रकाशिक बेंच में पिनों की ऊँचाई बराबर न रखने से लंबन त्रुटि रह जाना!',
      qEn: '[JEE Adv] In a displacement method experiment with screen distance D = 90 cm, the two positions of a convex lens giving sharp images are separated by d = 30 cm. Find the focal length f and ratio of the two image heights.',
      qHi: '[JEE Adv] D = 90 cm दूरी पर रखे पर्दे पर उत्तल लेंस की दो स्थितियों के बीच दूरी d = 30 cm है। फोकस दूरी f व दोनों प्रतिबिंबों की ऊँचाइयों का अनुपात ज्ञात करें।',
      sEn: 'f = (D² − d²)/(4D) = (8100 − 900)/360 = 7200/360 = 20 cm. Object distances u₁ = (90−30)/2 = 30 cm, v₁ = 60 cm ⇒ m₁ = −2, m₂ = −1/2 ⇒ h₁/h₂ = m₁/m₂ = 4 : 1.',
      sHi: 'f = (90² − 30²)/(4×90) = 20 cm। m₁ = −2, m₂ = −1/2 ⇒ h₁/h₂ = 4 : 1।'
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
      out += '<h3>1. ' + L('Introduction', 'Topic का परिचय (Introduction)') + '</h3><p>' + L('This topic covers <b>' + tEn + '</b> completely—from lab setup to JEE Advanced experimental error & graph analysis.', 'इस टॉपिक में <b>' + tHi + '</b> की पूरी प्रयोग विधि, ग्राफ़ व JEE Advanced त्रुटि विश्लेषण शामिल है।') + '</p>';
      out += '<h3>2. ' + L('Basic Concept — From Scratch', 'Basic Concept – बिल्कुल शुरुआत से') + '</h3>' + orig;
      out += '<div class="def-box"><b>📘 3. ' + L('Definition & Key Terms', 'Definition और महत्वपूर्ण Terms') + ':</b> ' + L(info.defEn, info.defHi) + '</div>';
      out += '<h3>4. ' + L('Physical Meaning — What Really Happens', 'Physical Meaning – असल में क्या हो रहा है') + '</h3><p>' + L(info.physEn, info.physHi) + '</p>';
      out += '<h3>5. ' + L('Types / Classification', 'सभी प्रकार (Types / Classification)') + '</h3><ul><li>' + L('Null-point vs Deflection methods, and Parallax vs Spectrometer methods in ' + title + '.', title + ' में शून्य-विक्षेप बनाम विक्षेप विधि तथा लंबन/स्पेक्ट्रोमीटर विधि।') + '</li></ul>';
      out += '<h3>6. ' + L('All Necessary Formulas', 'सभी जरूरी Formulas') + '</h3><div class="fbox">' + info.fx.map(function (f) { return '<div class="frow"><div class="fl">' + L(f[0], f[1]) + '</div><div class="fx">' + f[2] + '</div></div>'; }).join('') + '</div>';
      out += '<h3>7. ' + L('Formula Derivation — Step by Step', 'Formula की Derivation – Step by Step') + '</h3><ol><li>' + L(info.derivEn, info.derivHi) + '</li></ol>';
      out += '<h3>8. ' + L('Rules & Conditions', 'सभी नियम और Conditions') + '</h3><ul><li>' + L(info.rulesEn, info.rulesHi) + '</li></ul>';
      out += '<h3>9. ' + L('2D Diagrams & Graphs', '2D Diagrams और Graphs') + '</h3><p>' + L('Use the interactive Metre Bridge / Circuit simulator below.', 'नीचे दिए गए मीटर सेतु सिमुलेटर में स्लाइडर चलाकर संतुलन बिंदु देखें।') + '</p><div class="slot-2d"></div>';
      out += '<h3>11. ' + L('Solved Examples — Easy to Hard', 'Solved Examples – आसान से कठिन') + '</h3><article class="ex"><div class="exh"><b>' + L('Hard Solved Example', 'कठिन हल किया गया उदाहरण') + '</b><span class="pill">JEE Advanced / Olympiad</span></div><div class="exq">' + L(info.qEn, info.qHi) + '</div><div class="sol-l">' + L('Solution', 'हल') + '</div><div class="exa">' + L(info.sEn, info.sHi) + '</div></article>';
      out += '<h3>12. ' + L('Question Solving Methods', 'अलग-अलग Question Solving Methods') + '</h3><ol><li>' + L(info.rulesEn, info.rulesHi) + '</li></ol>';
      out += '<h3>13. ' + L('Special Cases & Short Tricks', 'Special Cases और Short Tricks') + '</h3><ul><li>' + L(info.trickEn, info.trickHi) + '</li></ul>';
      out += '<h3>14. ' + L('Common Mistakes & Conceptual Traps', 'Common Mistakes और Conceptual Traps') + '</h3><ul><li>' + L(info.trapEn, info.trapHi) + '</li></ul>';
      out += '<h3>15–17. ' + L('Practice Questions (Board + Level 1 Basic to Level 5 Mastery)', 'अभ्यास प्रश्न (Board + Level 1 से Level 5 Mastery तक)') + '</h3>';
      [['Level 1 · Basic', L('Apply ' + info.fx[0][2] + ' directly.', 'सीधे मुख्य सूत्र का उपयोग करें।'), L(info.fx[0][2], info.fx[0][2]), L(info.sEn, info.sHi)],
       ['Level 4 · JEE Advanced', L(info.qEn, info.qHi), L(info.derivEn, info.derivHi), L(info.sEn, info.sHi)],
       ['Board Level', L('Write aim, apparatus, formula, and precautions for ' + tEn + '.', tHi + ' का उद्देश्य, उपकरण, सूत्र व सावधानियाँ लिखें।'), L(info.defEn, info.defHi), L(info.derivEn, info.derivHi)]
      ].forEach(function (lv, qi) {
        out += '<article class="practice-question" data-level="' + lv[0] + '"><h4>' + L('Question ', 'प्रश्न ') + (qi + 1) + ' · ' + lv[0] + '</h4><p>' + lv[1] + '</p><details><summary>' + L('Reveal hint', 'संकेत देखें') + '</summary><p>' + lv[2] + '</p></details><details><summary>' + L('Reveal step-by-step solution', 'उत्तर व विधि देखें') + '</summary><p>' + lv[3] + '</p></details></article>';
      });
      out += '<h3>18. ' + L('Topic Summary & Revision Notes', 'Topic का Summary और Revision Notes') + '</h3><div class="good notes-only"><ul><li>' + L(info.defEn, info.defHi) + '</li><li><b>' + L('Key Formula:', 'मुख्य सूत्र:') + '</b> ' + info.fx[0][2] + '</li></ul></div></div>';
      return out;
    }

    return { h: sec.h, dg: info.dgOverride || sec.dg || null, d3: sec.d3 || null, cap: sec.cap || { en: tEn, hi: tHi }, cap3: sec.cap3 || null, visualPlan: sec.visualPlan || null, photo: sec.photo || null, body: { en: buildBody(false), hi: buildBody(true) } };
  }

  var ch = CH.filter(function (c) { return c.id === 'physics-class-12-practicals'; })[0];
  if (ch && Array.isArray(ch.sections)) ch.sections = ch.sections.map(upgradeSection);
})();
