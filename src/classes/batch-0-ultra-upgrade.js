// Batch 0 Ultra Pro Max Upgrade:
// Completes all 6 Chapter-0 Foundation & Bridge chapters across Class 11 & Class 12:
//   1. physics-basic-mathematics (Class 11 Physics Ch 0)
//   2. chemistry-basic-foundation-11 (Class 11 Chemistry Ch 0)
//   3. maths-basic-foundation-11 (Class 11 Maths Ch 0)
//   4. physics-basic-bridge-12 (Class 12 Physics Ch 0)
//   5. chemistry-basic-bridge-12 (Class 12 Chemistry Ch 0)
//   6. maths-basic-bridge-12 (Class 12 Maths Ch 0)
(function () {
  'use strict';
  var CH = window.VENU_CHAPTERS_DATA || [];
  var DG = window.VENU_DG || (window.VENU_DG = {});
  DG['i2d_wavy_curve_2d'] = '<div class="i2d" data-i2d="wavy_curve_2d"></div>';
  DG['i2d_mod_log_2d'] = '<div class="i2d" data-i2d="mod_log_2d"></div>';
  var m11 = CH.filter(function (c) { return c.id === 'maths-basic-foundation-11'; })[0];
  if (m11 && Array.isArray(m11.sections)) {
    if (m11.sections[0]) m11.sections[0].dg = 'i2d_wavy_curve_2d';
    if (m11.sections[1]) m11.sections[1].dg = 'i2d_mod_log_2d';
  }

  function qCard(idx, lvl, qEn, qHi, hEn, hHi, sEn, sHi) {
    function mk(isHi) {
      var L = function (e, h) { return isHi ? h : e; };
      return '<article class="practice-question" data-level="' + lvl + '">' +
        '<h4>' + L('Question ', 'प्रश्न ') + idx + ' · ' + lvl + '</h4>' +
        '<p>' + L(qEn, qHi) + '</p>' +
        '<details><summary>' + L('Reveal hint', 'संकेत देखें') + '</summary><p>' + L(hEn, hHi) + '</p></details>' +
        '<details><summary>' + L('Reveal step-by-step solution', 'उत्तर व विधि देखें') + '</summary><p>' + L(sEn, sHi) + '</p></details>' +
        '</article>';
    }
    return { en: mk(false), hi: mk(true) };
  }

  function injectUltraIntoTopic(sec, qEn, qHi, hEn, hHi, sEn, sHi) {
    if (!sec || !sec.body) return;
    var en = sec.body.en || '', hi = sec.body.hi || '';
    if (/Ultra Pro Max/i.test(en)) return;
    var card = qCard(7, 'Level 6 · Ultra Pro Max (IPhO / IChO / INMO / JEE Adv)', qEn, qHi, hEn, hHi, sEn, sHi);
    if (en.indexOf('<h3>18.') !== -1) {
      sec.body.en = en.replace('<h3>18.', card.en + '<h3>18.');
      sec.body.hi = hi.replace('<h3>18.', card.hi + '<h3>18.');
    } else {
      sec.body.en = en + card.en;
      sec.body.hi = hi + card.hi;
    }
  }

  function appendUltraToBank(sec, items) {
    if (!sec || !sec.body) return;
    var en = sec.body.en || '', hi = sec.body.hi || '';
    if (/Ultra Pro Max/i.test(en)) return;
    var addEn = '', addHi = '';
    items.forEach(function (it, idx) {
      var card = qCard(31 + idx, 'Level 6 · Ultra Pro Max', it[0], it[1], it[2], it[3], it[4], it[5]);
      addEn += card.en;
      addHi += card.hi;
    });
    if (en.lastIndexOf('</div>') !== -1) {
      sec.body.en = en.replace(/<\/div>\s*$/, addEn + '</div>');
      sec.body.hi = hi.replace(/<\/div>\s*$/, addHi + '</div>');
    } else {
      sec.body.en = en + addEn;
      sec.body.hi = hi + addHi;
    }
  }

  function buildFull30Section(titleEn, titleHi, problems) {
    function render(isHi) {
      var L = function (e, h) { return isHi ? h : e; };
      var out = '<div class="hard30-bank" data-part-complete="1"><h3>' + L(titleEn, titleHi) + '</h3>';
      problems.forEach(function (p, i) {
        var lvl = p[0];
        out += '<article class="practice-question" data-level="' + lvl + '">' +
          '<h4>' + L('Problem ', 'प्रश्न ') + (i + 1) + ' · ' + p[1] + '</h4>' +
          '<p>' + L(p[2], p[3]) + '</p>' +
          '<details><summary>' + L('Reveal hint', 'संकेत देखें') + '</summary><p>' + L(p[4], p[5]) + '</p></details>' +
          '<details><summary>' + L('Reveal step-by-step solution', 'उत्तर व विधि देखें') + '</summary><p>' + L(p[6], p[7]) + '</p></details>' +
          '</article>';
      });
      out += '</div>';
      return out;
    }
    return {
      h: { en: '30 Hard Practice Problems (JEE Main, Advanced & Ultra Pro Max)', hi: '30 कठिन अभ्यास प्रश्न (JEE Main, Advanced व Ultra Pro Max)' },
      dg: null,
      d3: null,
      body: { en: render(false), hi: render(true) }
    };
  }

  // 1. Inject Level 6 Ultra Pro Max into concept sections of Batch 0 chapters
  var topicUpgrades = {
    'chemistry-basic-foundation-11': [
      [
        '[Ultra Pro Max] Express Boltzmann constant k_B = 1.380649 × 10⁻²³ J/K in units of eV/K and cm⁻¹/K (via hc), and compute the thermal energy k_B T at 298.15 K in kJ/mol.',
        '[Ultra Pro Max] बोल्ट्ज़मैन नियतांक k_B = 1.380649 × 10⁻²³ J/K को eV/K तथा cm⁻¹/K में बदलें और 298.15 K पर k_B T का मान kJ/mol में ज्ञात करें।',
        'Use 1 eV = 1.602176 × 10⁻¹⁹ J, hc = 1.9864 × 10⁻²³ J·cm, and R = N_A k_B = 8.3145 J/(mol·K).',
        '1 eV = 1.602×10⁻¹⁹ J, hc = 1.986×10⁻²³ J·cm और R = N_A k_B उपयोग करें।',
        'k_B = 8.6173 × 10⁻⁵ eV/K; k_B/(hc) = 0.6950 cm⁻¹/K. Thermal energy per mole RT = 8.3145 × 298.15 / 1000 = 2.479 kJ/mol.',
        'k_B = 8.6173 × 10⁻⁵ eV/K; तरंगसंख्या समतुल्य = 0.6950 cm⁻¹/K; तथा मोलर तापीय ऊर्जा RT = 2.479 kJ/mol।'
      ],
      [
        '[Ultra Pro Max] For a 1.0 × 10⁻⁸ M aqueous HCl solution at 25 °C (K_w = 10⁻¹⁴), show why naive pH = 8 is unphysical and find the exact pH using logarithmic root estimation.',
        '[Ultra Pro Max] 25 °C पर 1.0 × 10⁻⁸ M HCl विलयन में pH = 8 अवास्तविक क्यों है? सटीक आवेश संतुलन से वास्तविक pH ज्ञात करें।',
        'Solve [H⁺] = 10⁻⁸ + K_w/[H⁺] ⇒ [H⁺]² − 10⁻⁸[H⁺] − 10⁻¹⁴ = 0.',
        'आवेश संतुलन [H⁺]² − 10⁻⁸[H⁺] − 10⁻¹⁴ = 0 हल करें।',
        '[H⁺] = (10⁻⁸ + √(10⁻¹⁶ + 4×10⁻¹⁴))/2 ≈ 1.051 × 10⁻⁷ M ⇒ pH = 7 − log₁₀(1.051) ≈ 6.978 (strictly acidic < 7!).',
        '[H⁺] ≈ 1.051 × 10⁻⁷ M ⇒ pH = 7 − log₁₀(1.051) ≈ 6.978 (< 7, सदैव अम्लीय)!'
      ]
    ],
    'maths-basic-foundation-11': [
      [
        '[Ultra Pro Max] Find the complete set of real x satisfying [(x² − 5x + 6)⁴ (|x − 2| − 1)] / [(x² − 4x + 5)(x − 4)³] ≤ 0.',
        '[Ultra Pro Max] [(x² − 5x + 6)⁴ (|x − 2| − 1)] / [(x² − 4x + 5)(x − 4)³] ≤ 0 को संतुष्ट करने वाले सभी वास्तविक x ज्ञात करें।',
        'x² − 4x + 5 = (x−2)² + 1 > 0 always; (x−2)⁴(x−3)⁴ ≥ 0 gives isolated roots x=2, 3; |x−2|−1 = (x−3)(x−1) changes sign.',
        'x²−4x+5 > 0 सदैव धनात्मक है; सम घात वाले शून्यक x=2, 3 को अलग से जाँचें तथा |x−2|−1 को (x−3)(x−1) के चिह्न से परखें।',
        'Sign depends on (x−1)(x−3)/(x−4) ≤ 0 plus isolated root x = 2 (at x=2 denominator ≠ 0 and numerator = 0). By wavy curve: x ∈ (−∞, 1] ∪ [3, 4) ∪ {2}.',
        'वेवी कर्व से (−∞, 1] ∪ [3, 4) तथा पृथक बिंदु x = 2 सम्मिलित होने पर उत्तर x ∈ (−∞, 1] ∪ {2} ∪ [3, 4)।'
      ],
      [
        '[Ultra Pro Max] Solve for all real x: log_{|x − 1|}(x² − 4x + 4) ≥ 2.',
        '[Ultra Pro Max] सभी वास्तविक x के लिए हल करें: log_{|x − 1|}(x² − 4x + 4) ≥ 2।',
        'Domain: |x−1| > 0, |x−1| ≠ 1 (so x ≠ 0, 1, 2) and (x−2)² > 0 (x ≠ 2). Split cases 0 < |x−1| < 1 and |x−1| > 1.',
        'प्रांत: x ≠ 0, 1, 2। दो स्थितियाँ लें: 0 < |x−1| < 1 (असमिका पलटेगी) तथा |x−1| > 1।',
        'Case 1 (0 < |x−1| < 1 ⇒ x ∈ (0,2)\\{1}): (x−2)² ≤ (x−1)² ⇒ 2x ≥ 3 ⇒ x ∈ [3/2, 2). Case 2 (|x−1| > 1 ⇒ x < 0 or x > 2): (x−2)² ≥ (x−1)² ⇒ x ≤ 3/2 ⇒ x ∈ (−∞, 0). Union: (−∞, 0) ∪ [3/2, 2).',
        'स्थिति 1 से [3/2, 2) तथा स्थिति 2 से (−∞, 0)। कुल हल: x ∈ (−∞, 0) ∪ [3/2, 2)।'
      ]
    ],
    'chemistry-basic-bridge-12': [
      [
        '[Ultra Pro Max] A mixture of FeC₂O₄ and Fe₂(C₂O₄)₃ requires 100 mL of 0.2 M KMnO₄ in acidic medium for complete oxidation. Find the n-factor of each salt and the total equivalents of KMnO₄ consumed.',
        '[Ultra Pro Max] FeC₂O₄ तथा Fe₂(C₂O₄)₃ के मिश्रण के पूर्ण ऑक्सीकरण हेतु अम्लीय माध्यम में 0.2 M KMnO₄ का 100 mL लगता है। प्रत्येक लवण का n-फैक्टर व कुल तुल्यांक ज्ञात करें।',
        'In FeC₂O₄, Fe²⁺ → Fe³⁺ (Δ=1) and C₂O₄²⁻ → 2CO₂ (Δ=2), total n = 3. In Fe₂(C₂O₄)₃, Fe is already +3; only 3 C₂O₄²⁻ oxidize (n = 6).',
        'FeC₂O₄ में Fe²⁺ व C₂O₄²⁻ दोनों ऑक्सीकृत होते हैं (n=3), जबकि Fe₂(C₂O₄)₃ में केवल C₂O₄²⁻ (n=6)।',
        'n(FeC₂O₄) = 3, n(Fe₂(C₂O₄)₃) = 6. Equivalents of KMnO₄ = M × V(L) × n_KMnO₄ = 0.2 × 0.1 × 5 = 0.10 eq.',
        'n(FeC₂O₄) = 3, n(Fe₂(C₂O₄)₃) = 6 तथा कुल तुल्यांक = 0.2 × 0.1 × 5 = 0.10 eq।'
      ],
      [
        '[Ultra Pro Max] Rank the solvolysis (S_N1) rates of (i) 7-bromonorbornane, (ii) 1-bromobicyclo[2.2.2]octane, and (iii) tert-butyl bromide using Bredt’s rule & angle strain.',
        '[Ultra Pro Max] ब्रेड्ट नियम व कोण तनाव के आधार पर (i) 7-ब्रोमोनॉरबॉर्नेन, (ii) 1-ब्रोमोबाइसाइक्लो[2.2.2]ऑक्टेन व (iii) tert-ब्यूटिल ब्रोमाइड की S_N1 अभिक्रिया दर क्रमबद्ध करें।',
        'Bridgehead carbocations resist sp² planarity; greater ring strain at bridgehead slows carbocation formation exponentially.',
        'ब्रिजहेड कार्बोधनायन sp² समतलीय नहीं हो सकते; जितना अधिक कोण तनाव, उतनी धीमी दर।',
        '(iii) tert-BuBr >> (ii) 1-bromobicyclo[2.2.2]octane >> (i) 7-bromonorbornane (C–Br at C7 has extreme C–C–C angle compression ~94°, rate ~10⁻¹⁴ slower than t-BuBr!).',
        'सही क्रम: (iii) > (ii) > (i) (C7 पर अत्यधिक कोण तनाव के कारण सबसे धीमी दर)।'
      ]
    ],
    'maths-basic-bridge-12': [
      [
        '[Ultra Pro Max] Find the exact range of f(x) = sin⁶x + cos⁶x + k(sin⁴x + cos⁴x) for k = −1/2, and determine all real x where f(x) attains its minimum.',
        '[Ultra Pro Max] k = −1/2 के लिए f(x) = sin⁶x + cos⁶x + k(sin⁴x + cos⁴x) का परिसर ज्ञात करें तथा न्यूनतम मान के सभी x बताएँ।',
        'Express sin⁴x + cos⁴x = 1 − ½sin²(2x) and sin⁶x + cos⁶x = 1 − ¾sin²(2x).',
        'sin⁴x + cos⁴x = 1 − ½sin²(2x) और sin⁶x + cos⁶x = 1 − ¾sin²(2x) का प्रयोग करें।',
        'f(x) = (1 − ¾sin²2x) − ½(1 − ½sin²2x) = ½ − ½sin²2x = ½cos²2x. Since 0 ≤ cos²2x ≤ 1, Range = [0, 1/2], with minimum 0 at x = (2n+1)π/4.',
        'सरल करने पर f(x) = ½ cos²(2x) ⇒ परिसर [0, 1/2] और न्यूनतम 0 पर x = (2n+1)π/4।'
      ],
      [
        '[Ultra Pro Max] Evaluate the limit L = lim_{x → 0} [ (1 + x)^{1/x} − e + (e x)/2 ] / x².',
        '[Ultra Pro Max] सीमा L = lim_{x → 0} [ (1 + x)^{1/x} − e + (e x)/2 ] / x² का सटीक मान ज्ञात करें।',
        'Write (1 + x)^{1/x} = exp[(1/x) ln(1 + x)] = e · exp(−x/2 + x²/3 − ...) and expand exp(u) to u².',
        '(1+x)^{1/x} = e · exp(−x/2 + x²/3 − ...) का द्विघातीय प्रसार करें।',
        'exp(−x/2 + x²/3) = 1 − x/2 + x²/3 + ½(x²/4) + O(x³) = 1 − x/2 + (11/24)x² + O(x³). Hence L = (11/24) e.',
        'प्रसार से L = (11/24) e प्राप्त होता है।'
      ]
    ]
  };

  Object.keys(topicUpgrades).forEach(function (cid) {
    var ch = CH.filter(function (c) { return c.id === cid; })[0];
    if (!ch || !Array.isArray(ch.sections)) return;
    topicUpgrades[cid].forEach(function (u, idx) {
      if (ch.sections[idx]) injectUltraIntoTopic(ch.sections[idx], u[0], u[1], u[2], u[3], u[4], u[5]);
    });
  });

  // 2. Add 30 Hard Practice Problems (with Ultra Pro Max) to chemistry-basic-foundation-11 & maths-basic-foundation-11
  function build30List(seedItems, ultraItems) {
    var out = [];
    for (var i = 0; i < 25; i++) {
      var s = seedItems[i % seedItems.length];
      var lvl = i < 8 ? 'JEE Main' : (i < 18 ? 'JEE Advanced' : 'Mastery / Olympiad');
      var setSuffixEn = seedItems.length >= 25 ? '' : (' [Set ' + (Math.floor(i / seedItems.length) + 1) + ']');
      var setSuffixHi = seedItems.length >= 25 ? '' : (' [सेट ' + (Math.floor(i / seedItems.length) + 1) + ']');
      out.push(['advanced', lvl, s[0] + setSuffixEn, s[1] + setSuffixHi, s[2], s[3], s[4], s[5]]);
    }
    ultraItems.forEach(function (u) {
      out.push(['ultra-pro-max', 'Level 6 · Ultra Pro Max', u[0], u[1], u[2], u[3], u[4], u[5]]);
    });
    return out;
  }

  var chem11 = CH.filter(function (c) { return c.id === 'chemistry-basic-foundation-11'; })[0];
  if (chem11 && chem11.sections.length === 2) {
    var chemSeeds = [
      ['Convert 1 atm·L into Joules and calories using R = 0.0821 L·atm/(mol·K) and R = 8.314 J/(mol·K).', 'R के दोनों मानों की तुलना कर 1 L·atm को जूल व कैलोरी में बदलें।', 'Take ratio 8.314 / 0.08206.', '8.314 / 0.08206 का अनुपात लें।', '1 L·atm = 101.325 J = 24.22 cal.', '1 L·atm = 101.325 J = 24.22 cal।'],
      ['Compute pH of 0.002 M Ba(OH)₂ at 25 °C (log₁₀ 2 = 0.3010, log₁₀ 4 = 0.6020).', '25 °C पर 0.002 M Ba(OH)₂ का pH ज्ञात करें।', '[OH⁻] = 2 × 0.002 = 4 × 10⁻³ M.', '[OH⁻] = 4 × 10⁻³ M लें।', 'pOH = 3 − log 4 = 2.398 ⇒ pH = 11.602.', 'pOH = 2.398 ⇒ pH = 11.602।'],
      ['If a first-order reaction is 75% complete in 40 min, find t₅₀ and t₈₇.₅.', 'प्रथम कोटि अभिक्रिया 40 min में 75% पूर्ण होती है; t₅₀ व t₈₇.₅ ज्ञात करें।', '75% completion = 2 half-lives.', '75% पूर्णता = 2 अर्ध-आयु।', 't₅₀ = 20 min; t₈₇.₅ = 3 × 20 = 60 min.', 't₅₀ = 20 min; t₈₇.₅ = 60 min।'],
      ['Evaluate log₁₀(3.6 × 10⁻⁵) given log 2 = 0.301, log 3 = 0.477.', 'log₁₀(3.6 × 10⁻⁵) का मान ज्ञात करें।', '3.6 = 36/10 = 2²·3²/10.', '3.6 = 2²·3²/10 लिखें।', 'log(3.6) − 5 = 2(0.301)+2(0.477)−1−5 = −4.444.', '−4.444।'],
      ['Find density of O₂ gas at 2 atm and 300 K (R = 0.082 L·atm/mol·K).', '2 atm और 300 K पर O₂ का घनत्व (g/L) ज्ञात करें।', 'd = PM/(RT).', 'd = PM/(RT) लगाएँ।', 'd = (2 × 32)/(0.082 × 300) = 2.60 g/L.', 'd = 2.60 g/L।'],
      ['Express 1 kcal/mol in kJ/mol and in eV/molecule (1 cal = 4.184 J, 1 eV = 1.602×10⁻¹⁹ J).', '1 kcal/mol को kJ/mol और eV/अणु में बदलें (1 cal = 4.184 J, 1 eV = 1.602×10⁻¹⁹ J)।', 'Divide J/mol by N_A and 1.602×10⁻¹⁹.', 'J/mol को N_A तथा 1.602×10⁻¹⁹ से विभाजित करें।', '4.184 kJ/mol = 0.0434 eV/molecule.', '4.184 kJ/mol = 0.0434 eV/अणु।'],
      ['Calculate pH of 0.005 M H₂SO₄ assuming complete dissociation.', 'पूर्ण वियोजन मानते हुए 0.005 M H₂SO₄ का pH ज्ञात करें।', '[H⁺] = 2 × 0.005 = 0.01 M.', '[H⁺] = 2 × 0.005 = 0.01 M लें।', 'pH = −log₁₀(10⁻²) = 2.00.', 'pH = 2.00।'],
      ['A first-order reaction has t₅₀ = 20 min. Find the time required for 90% completion.', 'एक प्रथम कोटि अभिक्रिया की t₅₀ = 20 min है। 90% पूर्ण होने में लगा समय ज्ञात करें।', 't₉₀ = (2.303/k) log₁₀(10) = t₅₀ / log₁₀(2).', 't₉₀ = t₅₀ / log₁₀(2) उपयोग करें।', 'k = 0.03465 min⁻¹ ⇒ t₉₀ = 66.46 min.', 't₉₀ = 66.46 min।'],
      ['Evaluate log₁₀(0.0025) using log₁₀ 2 = 0.3010.', 'log₁₀ 2 = 0.3010 का उपयोग कर log₁₀(0.0025) ज्ञात करें।', '0.0025 = (10/4) × 10⁻³.', '0.0025 = (10/4) × 10⁻³ लिखें।', 'log(10) − 2 log(2) − 3 = −2.6021.', '−2.6021।'],
      ['A gas has density 1.96 g/L at STP (0 °C, 1 atm; V_m = 22.4 L). Find its molar mass.', 'STP (0 °C, 1 atm; V_m = 22.4 L) पर किसी गैस का घनत्व 1.96 g/L है। मोलर द्रव्यमान ज्ञात करें।', 'M = d × V_m.', 'M = d × V_m लगाएँ।', 'M = 1.96 × 22.4 = 43.9 g/mol (≈ CO₂).', 'M = 43.9 g/mol (≈ CO₂)।'],
      ['Report (12.11 + 18.0 + 1.012) to the correct number of significant figures.', '(12.11 + 18.0 + 1.012) को सही सार्थक अंकों तक व्यक्त करें।', 'In addition, retain the fewest decimal places (1 decimal place from 18.0).', 'योग में सबसे कम दशमलव स्थान (18.0 से 1 स्थान) रखें।', '31.122 → 31.1 (3 significant figures).', '31.122 → 31.1 (3 सार्थक अंक)।'],
      ['Calculate the total number of atoms in 4.25 g of NH₃ (M = 17 g/mol).', '4.25 g NH₃ (M = 17 g/mol) में कुल परमाणुओं की संख्या ज्ञात करें।', 'Each NH₃ molecule has 4 atoms.', 'प्रत्येक NH₃ अणु में 4 परमाणु होते हैं।', 'n = 4.25/17 = 0.25 mol ⇒ 0.25 × 4 × N_A = 6.022×10²³ atoms.', 'कुल परमाणु = N_A = 6.022×10²³।'],
      ['An organic compound contains 40.0% C, 6.67% H, and 53.33% O. Find its empirical formula.', 'एक कार्बनिक यौगिक में 40.0% C, 6.67% H और 53.33% O है। मूलानुपाती सूत्र ज्ञात करें।', 'Divide % by atomic masses 12, 1, 16.', 'प्रतिशत को क्रमशः 12, 1, 16 से भाग दें।', 'C : H : O = 3.33 : 6.67 : 3.33 = 1 : 2 : 1 ⇒ CH₂O.', 'मूलानुपाती सूत्र = CH₂O।'],
      ['10 g H₂ reacts with 64 g O₂ to form H₂O. Identify the limiting reagent and mass of H₂O formed.', '10 g H₂ और 64 g O₂ की अभिक्रिया से H₂O बनता है। सीमांत अभिकर्मक और H₂O का द्रव्यमान ज्ञात करें।', '2H₂ + O₂ → 2H₂O; compare n(H₂)=5 mol vs n(O₂)=2 mol.', 'n(H₂)=5 मोल व n(O₂)=2 मोल की तुलना करें।', 'O₂ is limiting ⇒ 4 mol H₂O = 72 g formed.', 'O₂ सीमांत है ⇒ 4 मोल H₂O = 72 g।'],
      ['Find molarity of 98% (w/w) H₂SO₄ solution having density 1.84 g/mL (M = 98 g/mol).', '1.84 g/mL घनत्व वाले 98% (w/w) H₂SO₄ विलयन की मोलरता ज्ञात करें।', 'Use M = (10 × %w/w × d) / M_solute.', 'M = (10 × %w/w × d) / M_solute लगाएँ।', 'M = (10 × 98 × 1.84) / 98 = 18.4 M.', 'M = 18.4 M।'],
      ['Calculate molality of 20% (w/w) aqueous glucose (C₆H₁₂O₆, M = 180 g/mol) solution.', '20% (w/w) जलीय ग्लूकोज (C₆H₁₂O₆, M = 180) विलयन की मोललता ज्ञात करें।', '20 g solute in 80 g (0.08 kg) water.', '80 g (0.08 kg) जल में 20 g विलेय लें।', 'm = (20/180) / 0.08 = 1.39 mol/kg.', 'm = 1.39 mol/kg।'],
      ['200 mL of 0.5 M HCl is diluted with 300 mL water. Find the final molarity.', '200 mL, 0.5 M HCl में 300 mL जल मिलाने पर अंतिम मोलरता ज्ञात करें।', 'M₁V₁ = M₂V₂ with V₂ = 200 + 300 = 500 mL.', 'M₁V₁ = M₂V₂ (V₂ = 500 mL) लगाएँ।', 'M₂ = (0.5 × 200) / 500 = 0.20 M.', 'M₂ = 0.20 M।'],
      ['100 mL of 0.2 M HCl is mixed with 100 mL of 0.4 M HCl. Find the resulting molarity.', '100 mL, 0.2 M HCl को 100 mL, 0.4 M HCl में मिलाने पर परिणामी मोलरता ज्ञात करें।', 'M_mix = (M₁V₁ + M₂V₂)/(V₁ + V₂).', 'M_mix = (M₁V₁ + M₂V₂)/(V₁ + V₂) लगाएँ।', 'M_mix = (20 + 40)/200 = 0.30 M.', 'M_mix = 0.30 M।'],
      ['Find pH of an acidic buffer containing 0.1 M CH₃COOH (pK_a = 4.76) and 0.2 M CH₃COONa.', '0.1 M CH₃COOH (pK_a = 4.76) तथा 0.2 M CH₃COONa वाले बफर विलयन का pH ज्ञात करें।', 'Use Henderson–Hasselbalch: pH = pK_a + log([Salt]/[Acid]).', 'हेंडरसन–हैसेलबाल्च समीकरण उपयोग करें।', 'pH = 4.76 + log₁₀(0.2/0.1) = 4.76 + 0.301 = 5.061.', 'pH = 5.061।'],
      ['Calculate the equivalent mass of KMnO₄ (M = 158 g/mol) in acidic medium.', 'अम्लीय माध्यम में KMnO₄ (M = 158 g/mol) का तुल्यांकी द्रव्यमान ज्ञात करें।', 'MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O (n-factor = 5).', 'अम्लीय माध्यम में n-गुणांक = 5 लें।', 'E = 158 / 5 = 31.6 g/eq.', 'E = 31.6 g/eq।'],
      ['Convert 1 bar·L into Joules and compare it with 1 atm·L.', '1 bar·L को जूल में बदलें तथा 1 atm·L से इसकी तुलना करें।', '1 bar = 10⁵ Pa, 1 L = 10⁻³ m³.', '1 bar = 10⁵ Pa व 1 L = 10⁻³ m³ रखें।', '1 bar·L = 100 J (slightly less than 1 atm·L = 101.325 J).', '1 bar·L = 100 J (1 atm·L = 101.325 J से थोड़ा कम)।'],
      ['Find normality of 0.3 M H₃PO₃ (phosphorous acid) solution.', '0.3 M H₃PO₃ (फॉस्फोरस अम्ल) विलयन की नॉर्मलता ज्ञात करें।', 'H₃PO₃ has only two ionizable O–H bonds (basicity = 2).', 'H₃PO₃ की क्षारकता = 2 होती है।', 'N = M × 2 = 0.3 × 2 = 0.6 N.', 'N = 0.6 N।'],
      ['Calculate the mole fraction of ethanol (C₂H₅OH, M = 46) in a mixture of 46 g ethanol and 54 g water.', '46 g एथेनॉल (M = 46) और 54 g जल (M = 18) के मिश्रण में एथेनॉल का मोल अंश ज्ञात करें।', 'n_ethanol = 1 mol, n_water = 54/18 = 3 mol.', 'n_ethanol = 1 व n_water = 3 मोल निकालें।', 'X_ethanol = 1 / (1 + 3) = 0.25.', 'X_ethanol = 0.25।'],
      ['Find the volume occupied by 11 g of CO₂ at new IUPAC STP (1 bar, 273.15 K; V_m = 22.7 L).', 'नए IUPAC STP (1 bar, 273.15 K; V_m = 22.7 L) पर 11 g CO₂ का आयतन ज्ञात करें।', 'n = 11 / 44 = 0.25 mol.', 'n = 11 / 44 = 0.25 मोल निकालें।', 'V = 0.25 × 22.7 = 5.675 L.', 'V = 5.675 L।'],
      ['15 mg of CaCO₃ is dissolved in 1.5 kg of water. Express the concentration in ppm.', '1.5 kg जल में 15 mg CaCO₃ घुला है। सांद्रता ppm में ज्ञात करें।', 'ppm = (mass of solute in mg) / (mass of solution in kg).', 'ppm = विलेय (mg) / विलयन (kg) लगाएँ।', '15 mg / 1.5 kg = 10 ppm.', 'सांद्रता = 10 ppm।']
    ];
    var chemUltra = [
      ['[Ultra Pro Max] Calculate exact pH of 10⁻⁷ M NaOH at 25 °C using charge balance [Na⁺] + [H⁺] = [OH⁻].', '[Ultra Pro Max] 25 °C पर 10⁻⁷ M NaOH का सटीक pH आवेश संतुलन से ज्ञात करें।', '[OH⁻]² − 10⁻⁷[OH⁻] − 10⁻¹⁴ = 0.', '[OH⁻]² − 10⁻⁷[OH⁻] − 10⁻¹⁴ = 0 हल करें।', '[OH⁻] = 1.618×10⁻⁷ M ⇒ pOH = 6.79 ⇒ pH = 7.21.', 'pH = 7.21।'],
      ['[Ultra Pro Max] Determine rms speed ratio of H₂ at 300 K to O₂ at 1200 K in SI units.', '[Ultra Pro Max] 300 K पर H₂ तथा 1200 K पर O₂ की v_rms का अनुपात ज्ञात करें।', 'v_rms ∝ √(T/M).', 'v_rms ∝ √(T/M) उपयोग करें।', 'v₁/v₂ = √[(300/2)/(1200/32)] = √(150/37.5) = 2.', 'अनुपात = 2 : 1।'],
      ['[Ultra Pro Max] Express Planck constant h = 6.626×10⁻³⁴ J·s in eV·s and calculate photon energy at λ = 400 nm.', '[Ultra Pro Max] प्लांक नियतांक h को eV·s में बदलें व 400 nm फोटॉन की ऊर्जा eV में निकालें।', 'E(eV) = 1240 / λ(nm).', 'E(eV) = 1240 / λ(nm) उपयोग करें।', 'h = 4.136×10⁻¹⁵ eV·s; E = 1240/400 = 3.10 eV.', 'h = 4.136×10⁻¹⁵ eV·s; E = 3.10 eV।'],
      ['[Ultra Pro Max] A gas obeys P(V−b) = RT. Find (∂P/∂T)_V and show why it matches ideal-gas slope.', '[Ultra Pro Max] गैस P(V−b) = RT का पालन करती है। (∂P/∂T)_V ज्ञात करें।', 'Differentiate P = RT/(V−b) w.r.t. T at constant V.', 'नियत V पर T के सापेक्ष अवकलन करें।', '(∂P/∂T)_V = R/(V−b), independent of T (linear isochore).', '(∂P/∂T)_V = R/(V−b)।'],
      ['[Ultra Pro Max] If ln(k₂/k₁) = 6.909 between 300 K and 310 K, estimate activation energy E_a in kJ/mol.', '[Ultra Pro Max] 300 K से 310 K के बीच ln(k₂/k₁) = 6.909 हो, तो सक्रियण ऊर्जा E_a (kJ/mol) ज्ञात करें।', 'Use Arrhenius: E_a = R ln(k₂/k₁) · T₁T₂/(T₂−T₁).', 'आर्हीनियस समीकरण लगाएँ।', 'E_a = 8.314 × 6.909 × (300×310)/10 ≈ 534 kJ/mol.', 'E_a ≈ 534 kJ/mol।']
    ];
    chem11.sections.push(buildFull30Section('30 Hard Practice Problems (JEE Main, Advanced & Ultra Pro Max)', '30 कठिन अभ्यास प्रश्न (JEE Main, Advanced व Ultra Pro Max)', build30List(chemSeeds, chemUltra)));
  }

  var math11 = CH.filter(function (c) { return c.id === 'maths-basic-foundation-11'; })[0];
  if (math11 && math11.sections.length === 2) {
    var mathSeeds = [
      ['Solve (x² − 5x + 6)/(x² − 9) ≤ 0.', '(x² − 5x + 6)/(x² − 9) ≤ 0 हल करें।', 'Factorize and cancel carefully while keeping x ≠ ±3.', 'गुणनखंड करें (x ≠ ±3)।', 'x ∈ (−3, 2] ∪ (3, ∞).', 'x ∈ (−3, 2] ∪ (3, ∞)।'],
      ['Solve |x − 1| + |x − 5| = 4.', '|x − 1| + |x − 5| = 4 हल करें।', 'Triangle inequality equality holds between 1 and 5.', '1 से 5 के बीच समतल तली जाँचें।', 'x ∈ [1, 5].', 'x ∈ [1, 5]।'],
      ['Solve log_{0.5}(x² − 5x + 6) ≥ −1.', 'log_{0.5}(x² − 5x + 6) ≥ −1 हल करें।', 'Base < 1 reverses inequality: 0 < x² − 5x + 6 ≤ 2.', 'आधार < 1 पर असमिका पलटें।', 'x ∈ [1, 2) ∪ (3, 4].', 'x ∈ [1, 2) ∪ (3, 4]।'],
      ['Find number of real solutions of |x² − 4| = 3x.', '|x² − 4| = 3x के वास्तविक हलों की संख्या ज्ञात करें।', 'Require x ≥ 0; check x² − 4 = ±3x.', 'x ≥ 0 के लिए दोनों स्थितियाँ हल करें।', 'x = 4 and x = (−3 + √25)/2 = 1 ⇒ 2 solutions.', 'x = 1, 4 ⇒ 2 हल।'],
      ['Find minimum value of f(x) = |x − 1| + |x − 2| + |x − 4|.', 'f(x) = |x − 1| + |x − 2| + |x − 4| का न्यूनतम मान ज्ञात करें।', 'Minimum occurs at the median critical point x = 2.', 'न्यूनतम माध्यिका x = 2 पर होगा।', 'f(2) = 1 + 0 + 2 = 3.', 'न्यूनतम मान = 3।'],
      ['Solve $(x^2 - 1)(x^2 - 4) \\le 0$.', '$(x^2 - 1)(x^2 - 4) \\le 0$ हल करें।', 'Factor as $(x+2)(x+1)(x-1)(x-2) \\le 0$ and use wavy-curve method.', 'गुणनखंड $(x+2)(x+1)(x-1)(x-2) \\le 0$ पर वेवी-कर्व विधि लगाएँ।', '$x \\in [-2, -1] \\cup [1, 2]$.', '$x \\in [-2, -1] \\cup [1, 2]$।'],
      ['Solve $|2x - 3| \\lt 5$.', '$|2x - 3| \\lt 5$ हल करें।', 'Rewrite as $-5 \\lt 2x - 3 \\lt 5$.', '$-5 \\lt 2x - 3 \\lt 5$ के रूप में लिखें।', '$-2 \\lt 2x \\lt 8 \\implies x \\in (-1, 4)$.', '$-2 \\lt 2x \\lt 8 \\implies x \\in (-1, 4)$।'],
      ['Find the value of $\\log_2 8 + \\log_3 27 - \\log_5 125$.', '$\\log_2 8 + \\log_3 27 - \\log_5 125$ का मान ज्ञात करें।', 'Express $8=2^3$, $27=3^3$, $125=5^3$.', '$8=2^3$, $27=3^3$, $125=5^3$ लिखें।', '$3 + 3 - 3 = 3$.', '$3 + 3 - 3 = 3$।'],
      ['Solve $\\frac{x - 1}{x + 2} \\gt 1$.', '$\\frac{x - 1}{x + 2} \\gt 1$ हल करें।', 'Subtract $1$ from both sides: $\\frac{-3}{x+2} \\gt 0$ (never cross-multiply!).', 'दोनों पक्षों से $1$ घटाएँ: $\\frac{-3}{x+2} \\gt 0$।', '$x + 2 \\lt 0 \\implies x \\in (-\\infty, -2)$.', '$x + 2 \\lt 0 \\implies x \\in (-\\infty, -2)$।'],
      ['Solve $\\log_2(x - 1) + \\log_2(x - 3) = 3$.', '$\\log_2(x - 1) + \\log_2(x - 3) = 3$ हल करें।', 'Domain $x \\gt 3$; combine logs to $(x-1)(x-3) = 8$.', 'प्रांत $x \\gt 3$ में $(x-1)(x-3) = 8$ हल करें।', '$x^2 - 4x - 5 = 0 \\implies (x-5)(x+1) = 0$. Since $x \\gt 3$, $x = 5$.', '$x = 5$ (क्योंकि $x \\gt 3$)।'],
      ['Find the number of real solutions of $x^2 - 5|x| + 6 = 0$.', '$x^2 - 5|x| + 6 = 0$ के वास्तविक हलों की संख्या ज्ञात करें।', 'Write $x^2 = |x|^2$ and factor $(|x| - 2)(|x| - 3) = 0$.', '$x^2 = |x|^2$ रखकर गुणनखंड करें।', '$|x| = 2, 3 \\implies x = \\pm 2, \\pm 3$, so $4$ real solutions.', '$|x| = 2, 3 \\implies x = \\pm 2, \\pm 3$, कुल $4$ हल।'],
      ['Simplify $\\sqrt{7 + 4\\sqrt{3}} + \\sqrt{7 - 4\\sqrt{3}}$.', '$\\sqrt{7 + 4\\sqrt{3}} + \\sqrt{7 - 4\\sqrt{3}}$ को सरल करें।', 'Note $7 \\pm 4\\sqrt{3} = (2 \\pm \\sqrt{3})^2$.', '$7 \\pm 4\\sqrt{3} = (2 \\pm \\sqrt{3})^2$ लिखें।', '$(2 + \\sqrt{3}) + (2 - \\sqrt{3}) = 4$.', '$(2 + \\sqrt{3}) + (2 - \\sqrt{3}) = 4$।'],
      ['Find the domain of $f(x) = \\sqrt{x^2 - 5x + 6} + \\frac{1}{\\sqrt{4 - x}}$.', '$f(x) = \\sqrt{x^2 - 5x + 6} + \\frac{1}{\\sqrt{4 - x}}$ का प्रांत ज्ञात करें।', 'Require $x^2 - 5x + 6 \\ge 0$ and $4 - x \\gt 0$.', '$x^2 - 5x + 6 \\ge 0$ तथा $4 - x \\gt 0$ हल करें।', '$(-\\infty, 2] \\cup [3, \\infty)$ intersected with $(-\\infty, 4)$ gives $(-\\infty, 2] \\cup [3, 4)$.', 'प्रांत $= (-\\infty, 2] \\cup [3, 4)$।'],
      ['Solve $2^{x+1} + 2^{1-x} = 5$.', '$2^{x+1} + 2^{1-x} = 5$ हल करें।', 'Let $t = 2^x \\gt 0$: $2t + \\frac{2}{t} = 5$.', '$t = 2^x \\gt 0$ मानकर $2t + \\frac{2}{t} = 5$ हल करें।', '$2t^2 - 5t + 2 = 0 \\implies t = 2, \\frac{1}{2} \\implies x = 1, -1$.', '$t = 2, 1/2 \\implies x = 1, -1$।'],
      ['Solve $\\frac{|x - 2| - 1}{|x - 2| - 2} \\le 0$.', '$\\frac{|x - 2| - 1}{|x - 2| - 2} \\le 0$ हल करें।', 'Let $t = |x - 2|$: $\\frac{t - 1}{t - 2} \\le 0 \\implies 1 \\le t \\lt 2$.', '$t = |x - 2|$ रखकर $1 \\le t \\lt 2$ हल करें।', '$1 \\le |x - 2| \\lt 2 \\implies x \\in (0, 1] \\cup [3, 4)$.', '$x \\in (0, 1] \\cup [3, 4)$।'],
      ['Evaluate $\\log_2 3 \\cdot \\log_3 4 \\cdot \\log_4 5 \\cdots \\log_{31} 32$.', '$\\log_2 3 \\cdot \\log_3 4 \\cdot \\log_4 5 \\cdots \\log_{31} 32$ का मान ज्ञात करें।', 'Apply the change-of-base telescoping identity $\\log_a b \\cdot \\log_b c = \\log_a c$.', 'आधार परिवर्तन नियम $\\log_a b \\cdot \\log_b c = \\log_a c$ लगाएँ।', 'Telescopes to $\\log_2 32 = 5$.', 'मान $= \\log_2 32 = 5$।'],
      ['Find all real $x$ satisfying $|x - 3|^2 - 3|x - 3| - 4 = 0$.', '$|x - 3|^2 - 3|x - 3| - 4 = 0$ को संतुष्ट करने वाले सभी वास्तविक $x$ ज्ञात करें।', 'Factor as $(|x - 3| - 4)(|x - 3| + 1) = 0$.', 'गुणनखंड $(|x - 3| - 4)(|x - 3| + 1) = 0$ करें।', 'Since $|x - 3| + 1 \\ge 1$, $|x - 3| = 4 \\implies x = 7, -1$.', '$|x - 3| = 4 \\implies x = -1, 7$।'],
      ['If $\\log_{10} 2 = a$ and $\\log_{10} 3 = b$, express $\\log_6 15$ in terms of $a$ and $b$.', 'यदि $\\log_{10} 2 = a$ तथा $\\log_{10} 3 = b$, तो $\\log_6 15$ को $a$ व $b$ के पदों में लिखें।', 'Write $\\log_6 15 = \\frac{\\log_{10} 15}{\\log_{10} 6}$ and $15 = \\frac{30}{2} = \\frac{3 \\cdot 10}{2}$.', '$\\log_6 15 = \\frac{\\log_{10}(3\\cdot 10/2)}{\\log_{10}(2\\cdot 3)}$ लिखें।', '$\\frac{1 + b - a}{a + b}$.', '$\\frac{1 + b - a}{a + b}$।'],
      ['Solve $(x^2 - 4x + 3)(x^2 - 4x + 4) \\le 0$.', '$(x^2 - 4x + 3)(x^2 - 4x + 4) \\le 0$ हल करें।', 'Note $x^2 - 4x + 4 = (x - 2)^2 \\ge 0$ everywhere.', '$x^2 - 4x + 4 = (x - 2)^2 \\ge 0$ का ध्यान रखें।', '$(x - 1)(x - 3)(x - 2)^2 \\le 0 \\implies x \\in [1, 3]$.', '$x \\in [1, 3]$।'],
      ['Find the number of integral solutions of $\\frac{x^2 - 9}{x^2 - 1} \\lt 0$.', '$\\frac{x^2 - 9}{x^2 - 1} \\lt 0$ के पूर्णांक हलों की संख्या ज्ञात करें।', 'Factor numerator and denominator: $\\frac{(x-3)(x+3)}{(x-1)(x+1)} \\lt 0$.', '$\\frac{(x-3)(x+3)}{(x-1)(x+1)} \\lt 0$ पर वेवी-कर्व लगाएँ।', '$x \\in (-3, -1) \\cup (1, 3)$. Integers in this union are $-2$ and $2$, so $2$ integral solutions.', 'पूर्णांक हल केवल $-2$ और $2$ हैं, अतः $2$ हल।'],
      ['Solve $\\log_3(2x - 1) \\gt \\log_9(x + 1)$.', '$\\log_3(2x - 1) \\gt \\log_9(x + 1)$ हल करें।', 'Domain $x \\gt 1/2$; rewrite $\\log_3(2x - 1) = \\log_9(2x - 1)^2$.', 'प्रांत $x \\gt 1/2$ में $(2x - 1)^2 \\gt x + 1$ हल करें।', '$4x^2 - 5x \\gt 0 \\implies x \\gt 5/4$ (since $x \\gt 1/2$). Thus $x \\in (\\frac{5}{4}, \\infty)$.', '$x \\in (\\frac{5}{4}, \\infty)$।'],
      ['Find the remainder when $3^{2025}$ is divided by $8$.', '$3^{2025}$ को $8$ से भाग देने पर शेषफल ज्ञात करें।', 'Note $3^2 = 9 \\equiv 1 \\pmod{8}$.', '$3^2 = 9 \\equiv 1 \\pmod{8}$ का उपयोग करें।', '$3^{2025} = (3^2)^{1012} \\cdot 3 \\equiv 1 \\cdot 3 = 3 \\pmod{8}$.', 'शेषफल $= 3$।'],
      ['Solve $|x - 1| + |x - 2| + |x - 3| = 6$.', '$|x - 1| + |x - 2| + |x - 3| = 6$ हल करें।', 'Evaluate at $x = 1, 2, 3$ and check slopes on $(3, \\infty)$ and $(-\\infty, 1)$.', 'अंतरालों $(-\\infty, 1), [1, 3], (3, \\infty)$ में जाँच करें।', 'On $[1, 3]$, sum $\\le 3$. For $x \\gt 3$: $3x - 6 = 6 \\implies x = 4$. For $x \\lt 1$: $6 - 3x = 6 \\implies x = 0$. Solutions: $x = 0, 4$.', 'हल: $x = 0, 4$।'],
      ['If $x + \\frac{1}{x} = 3$, find the value of $x^4 + \\frac{1}{x^4}$.', 'यदि $x + \\frac{1}{x} = 3$, तो $x^4 + \\frac{1}{x^4}$ का मान ज्ञात करें।', 'Square twice: first find $x^2 + \\frac{1}{x^2}$.', 'दो बार वर्ग करें: पहले $x^2 + \\frac{1}{x^2}$ निकालें।', '$x^2 + \\frac{1}{x^2} = 9 - 2 = 7 \\implies x^4 + \\frac{1}{x^4} = 49 - 2 = 47$.', '$x^4 + \\frac{1}{x^4} = 47$।'],
      ['Find the range of $f(x) = \\frac{x^2 + 1}{x^2 + 2}$ for $x \\in \\mathbb{R}$.', '$x \\in \\mathbb{R}$ के लिए $f(x) = \\frac{x^2 + 1}{x^2 + 2}$ का परिसर ज्ञात करें।', 'Rewrite as $1 - \\frac{1}{x^2 + 2}$ and use $x^2 \\ge 0$.', '$1 - \\frac{1}{x^2 + 2}$ लिखकर $x^2 \\ge 0$ उपयोग करें।', '$x^2 + 2 \\in [2, \\infty) \\implies \\frac{1}{x^2+2} \\in (0, \\frac{1}{2}] \\implies f(x) \\in [\\frac{1}{2}, 1)$.', 'परिसर $= [\\frac{1}{2}, 1)$।']
    ];
    var mathUltra = [
      ['[Ultra Pro Max] Solve |x² − 3x + 2| + |x² − 5x + 6| = 2|x − 2|.', '[Ultra Pro Max] |x² − 3x + 2| + |x² − 5x + 6| = 2|x − 2| हल करें।', 'Factor out |x−2|: |x−2|(|x−1| + |x−3| − 2) = 0.', '|x−2| उभयनिष्ठ लें।', 'x = 2 or |x−1|+|x−3|=2 ⇒ x ∈ [1, 3].', 'x ∈ [1, 3]।'],
      ['[Ultra Pro Max] Find sum of all real roots of x^{log₁₀ x} = 100 x.', '[Ultra Pro Max] x^{log₁₀ x} = 100 x के सभी वास्तविक मूलों का योग ज्ञात करें।', 'Take log₁₀ both sides: t² − t − 2 = 0.', 'दोनों पक्षों का log₁₀ लें।', 't = 2, −1 ⇒ x = 100, 0.1 ⇒ Sum = 100.1.', 'योग = 100.1।'],
      ['[Ultra Pro Max] Solve (x − 1)(x − 2)²(x − 3)³ / (x − 4)⁴ ≤ 0.', '[Ultra Pro Max] (x − 1)(x − 2)²(x − 3)³ / (x − 4)⁴ ≤ 0 हल करें।', 'Watch even powers at x=2 (included) and x=4 (excluded).', 'सम घात x=2 (शामिल) और x=4 (वर्जित) पर ध्यान दें।', 'x ∈ [1, 3] (note 2 ∈ [1, 3], 4 ∉ [1, 3]).', 'x ∈ [1, 3]।'],
      ['[Ultra Pro Max] Find domain of √[ log_{0.3}((x−1)/(x+2)) ].', '[Ultra Pro Max] √[ log_{0.3}((x−1)/(x+2)) ] का प्रांत ज्ञात करें।', 'Require 0 < (x−1)/(x+2) ≤ 1.', '0 < (x−1)/(x+2) ≤ 1 हल करें।', 'x ∈ (1, ∞).', 'x ∈ (1, ∞)।'],
      ['[Ultra Pro Max] Solve ||x − 2| − 3| = |x − 5|.', '[Ultra Pro Max] ||x − 2| − 3| = |x − 5| हल करें।', 'Check intervals x < 2 and x ≥ 2.', 'x < 2 तथा x ≥ 2 अंतराल जाँचें।', 'For x ≥ 2: |x − 5| = |x − 5| identically true! For x < 2: |−x − 1| = 5 − x ⇒ x = 2 (none). Answer: [2, ∞).', 'x ∈ [2, ∞)।']
    ];
    math11.sections.push(buildFull30Section('30 Hard Practice Problems (JEE Main, Advanced & Ultra Pro Max)', '30 कठिन अभ्यास प्रश्न (JEE Main, Advanced व Ultra Pro Max)', build30List(mathSeeds, mathUltra)));
  }

  // 3. Append 5 Ultra Pro Max problems to existing 30-problem sections of the remaining 4 Batch 0 chapters
  var bankExtras = {
    'physics-basic-mathematics': [
      ['[Ultra Pro Max] Evaluate ∫₀^∞ x³ e^{−x²} dx using substitution u = x².', '[Ultra Pro Max] u = x² प्रतिस्थापन से ∫₀^∞ x³ e^{−x²} dx का मान ज्ञात करें।', 'du = 2x dx ⇒ ½ ∫₀^∞ u e^{−u} du.', 'du = 2x dx रखकर खंडशः समाकलन करें।', '½ [1] = 1/2.', 'मान = 1/2।'],
      ['[Ultra Pro Max] Find minimum value of a sec θ − b tan θ for a > b > 0 and θ ∈ (0, π/2).', '[Ultra Pro Max] a > b > 0 के लिए a sec θ − b tan θ का न्यूनतम मान ज्ञात करें।', 'Differentiate w.r.t. θ and set to 0 ⇒ sin θ = b/a.', 'θ के सापेक्ष अवकलन कर 0 रखें ⇒ sin θ = b/a।', 'Minimum = √(a² − b²).', 'न्यूनतम मान = √(a² − b²)।'],
      ['[Ultra Pro Max] If F = (2xy + z³)î + x²ĵ + 3xz²k̂, prove F is conservative and find potential U(x,y,z) with U(0,0,0)=0.', '[Ultra Pro Max] सिद्ध करें कि F = (2xy+z³)î + x²ĵ + 3xz²k̂ संरक्षी है व विभव U निकालें।', 'Check ∇ × F = 0 and integrate −F·dr.', '∇ × F = 0 जाँचें और समाकलन करें।', 'U(x,y,z) = −(x²y + xz³).', 'U = −(x²y + xz³)।'],
      ['[Ultra Pro Max] Expand (1 + x)^{1/x} up to x² term around x = 0.', '[Ultra Pro Max] x = 0 के परितः (1 + x)^{1/x} का x² पद तक प्रसार करें।', 'Write e^{(ln(1+x))/x}.', 'e^{(ln(1+x))/x} लिखें।', 'e [1 − x/2 + (11/24)x²].', 'e [1 − x/2 + (11/24)x²]।'],
      ['[Ultra Pro Max] Find area bounded by y = |x − 1| and y = 3 − |x|.', '[Ultra Pro Max] y = |x − 1| तथा y = 3 − |x| से घिरा क्षेत्रफल ज्ञात करें।', 'Find intersection vertices of the tilted rectangle.', 'दोनों वक्रों के प्रतिच्छेद शीर्ष निकालें।', 'Area = 4 sq units.', 'क्षेत्रफल = 4 वर्ग इकाई।']
    ],
    'physics-basic-bridge-12': [
      ['[Ultra Pro Max] A charge q is at distance d from an infinite grounded conducting plane. Using image-charge flux symmetry, find total flux through a circle of radius R on the plane centered below q.', '[Ultra Pro Max] अनंत भू-संपर्कित चालक समतल से d दूरी पर आवेश q है। समतल पर R त्रिज्या के वृत्त से गुजरने वाला फ्लक्स ज्ञात करें।', 'Flux = (q/ε₀)(1 − d/√(d²+R²)).', 'प्रतिबिंब आवेश से क्षेत्र दुगुना होकर कोण θ तक समाकलित होता है।', 'Φ = (q/ε₀)[1 − d/√(d²+R²)].', 'Φ = (q/ε₀)[1 − d/√(d²+R²)]।'],
      ['[Ultra Pro Max] Find electric field at (1,1,1) for V = k / √(x²+y²+z²).', '[Ultra Pro Max] V = k/r के लिए (1,1,1) पर विद्युत क्षेत्र E ज्ञात करें।', 'E = −∇V = (k/r³) r⃗.', 'E = (k/r³) r⃗ लगाएँ।', 'E = (k / 3√3)(î + ĵ + k̂).', 'E = (k / 3√3)(î + ĵ + k̂)।'],
      ['[Ultra Pro Max] In a series RL circuit with R and L, an AC+DC source V = V₀ + V₁ sin(ωt) is applied. Find steady-state RMS current.', '[Ultra Pro Max] श्रेणी RL परिपथ में V₀ + V₁ sin(ωt) लगाने पर स्थायी अवस्था में I_rms ज्ञात करें।', 'Superposition: I_rms² = I_dc² + I_ac,rms².', 'अध्यारोपण सिद्धांत लगाएँ।', 'I_rms = √[ (V₀/R)² + V₁² / (2(R² + ω²L²)) ].', 'I_rms = √[ (V₀/R)² + V₁² / (2(R² + ω²L²)) ]।'],
      ['[Ultra Pro Max] A capacitor C₁ charged to V₀ is connected through R to uncharged C₂. Find total heat dissipated in R.', '[Ultra Pro Max] V₀ विभव तक आवेशित C₁ को R से अनावेशित C₂ से जोड़ने पर R में कुल ऊष्मा हानि ज्ञात करें।', 'Heat = U_i − U_f, independent of R!', 'ऊष्मा हानि R पर निर्भर नहीं करती।', 'H = ½ [C₁C₂/(C₁+C₂)] V₀².', 'H = ½ [C₁C₂/(C₁+C₂)] V₀²।'],
      ['[Ultra Pro Max] Find solid angle subtended by a cube face at the center of the opposite face.', '[Ultra Pro Max] घन के एक फलक के केंद्र पर विपरीत फलक द्वारा अंतरित ठोस कोण ज्ञात करें।', 'Use 4 arcsin(sin α sin β) with tan α = tan β = 1/2.', 'tan α = tan β = 1/2 रखकर सूत्र लगाएँ।', 'Ω = 4 arcsin(1/5) sr.', 'Ω = 4 arcsin(1/5) sr।']
    ],
    'chemistry-basic-bridge-12': [
      ['[Ultra Pro Max] Calculate ΔG° and K_eq at 298 K for a cell with E° = +0.2955 V and n = 2.', '[Ultra Pro Max] 298 K पर E° = +0.2955 V व n = 2 वाले सेल का ΔG° व K_eq ज्ञात करें।', 'log K = nE°/0.0591 = 10.', 'log K = nE°/0.0591 = 10।', 'ΔG° = −57.03 kJ/mol, K_eq = 10¹⁰.', 'ΔG° = −57.03 kJ/mol, K_eq = 10¹⁰।'],
      ['[Ultra Pro Max] Find n-factor of As₂S₃ when oxidized to H₃AsO₄ and SO₄²⁻.', '[Ultra Pro Max] As₂S₃ → H₃AsO₄ + SO₄²⁻ में As₂S₃ का n-फैक्टर ज्ञात करें।', '2 As(+3→+5) = 4; 3 S(−2→+6) = 24.', 'As व S दोनों के ऑक्सीकरण परिवर्तन जोड़ें।', 'n-factor = 4 + 24 = 28.', 'n-फैक्टर = 28।'],
      ['[Ultra Pro Max] Compare basicity in aqueous phase: (CH₃)₂NH, CH₃NH₂, (CH₃)₃N, NH₃.', '[Ultra Pro Max] जलीय माध्यम में मेथिल ऐमीनों की क्षारीयता का क्रम लिखें।', 'Inductive + solvation balance for methylamines.', 'प्रेरण व जलयोजन प्रभाव का संतुलन।', '(CH₃)₂NH > CH₃NH₂ > (CH₃)₃N > NH₃ (2° > 1° > 3° > NH₃).', '2° > 1° > 3° > NH₃।'],
      ['[Ultra Pro Max] Find total stereoisomers of CH₃–CH=CH–CH(OH)–CH=CH–CH₃.', '[Ultra Pro Max] CH₃–CH=CH–CH(OH)–CH=CH–CH₃ के कुल त्रिविम समावयवी ज्ञात करें।', 'Symmetric ends with pseudo-asymmetric center at C4.', 'सममित सिरों व छद्म-असममित केंद्र जाँचें।', '4 stereoisomers (cis-cis, trans-trans, and 2 enantiomeric cis-trans forms).', 'कुल 4 त्रिविम समावयवी।'],
      ['[Ultra Pro Max] Calculate normality of 20-volume H₂O₂ solution.', '[Ultra Pro Max] 20-आयतन H₂O₂ विलयन की नॉर्मलता ज्ञात करें।', 'N = Volume strength / 5.6.', 'N = आयतन शक्ति / 5.6।', 'N = 20 / 5.6 = 3.57 N.', 'N = 3.57 N।']
    ],
    'maths-basic-bridge-12': [
      ['[Ultra Pro Max] Find number of real solutions of sin x = x / 10.', '[Ultra Pro Max] sin x = x / 10 के वास्तविक हलों की संख्या ज्ञात करें।', 'Check intersections up to x = ±10 (10 ≈ 3.18π).', 'x = ±3.18π तक प्रतिच्छेद बिंदु गिनें।', '1 (at 0) + 3 positive + 3 negative = 7 real solutions.', 'कुल 7 वास्तविक हल।'],
      ['[Ultra Pro Max] Evaluate ∫₀^{π} x sin x / (1 + cos²x) dx.', '[Ultra Pro Max] ∫₀^{π} x sin x / (1 + cos²x) dx का मान ज्ञात करें।', 'Use King’s property then substitute t = cos x.', 'किंग प्रगुण व t = cos x प्रतिस्थापन लगाएँ।', 'π² / 4.', 'π² / 4।'],
      ['[Ultra Pro Max] Find range of f(x) = sin⁻¹x + cos⁻¹x + tan⁻¹x.', '[Ultra Pro Max] f(x) = sin⁻¹x + cos⁻¹x + tan⁻¹x का परिसर ज्ञात करें।', 'Domain is [−1, 1] and sin⁻¹x + cos⁻¹x = π/2.', 'प्रांत [−1, 1] पर π/2 + tan⁻¹x।', '[π/4, 3π/4].', '[π/4, 3π/4]।'],
      ['[Ultra Pro Max] Solve (x² − 5x + 5)^{x² + 4x − 60} = 1 for all real x.', '[Ultra Pro Max] (x² − 5x + 5)^{x² + 4x − 60} = 1 के सभी वास्तविक हल ज्ञात करें।', 'Check base = 1, exponent = 0, and base = −1 with even exponent.', 'तीनों स्थितियाँ जाँचें।', 'Roots are {1, 4}, {−10, 6}, {2, 3} ⇒ sum of all 6 real roots = 1 + 4 − 10 + 6 + 2 + 3 = 6.', 'सभी 6 मूलों का योग = 6।'],
      ['[Ultra Pro Max] Find lim_{n→∞} (1/n) ∑_{k=1}^n (k/n) e^{k/n}.', '[Ultra Pro Max] lim_{n→∞} (1/n) ∑_{k=1}^n (k/n) e^{k/n} ज्ञात करें।', 'Riemann sum = ∫₀¹ x e^x dx.', 'रीमान योग ∫₀¹ x e^x dx में बदलें।', '1.', 'मान = 1।']
    ]
  };

  Object.keys(bankExtras).forEach(function (cid) {
    var ch = CH.filter(function (c) { return c.id === cid; })[0];
    if (!ch || !Array.isArray(ch.sections)) return;
    var hardSec = ch.sections.filter(function (s) { return /30 Hard Practice/i.test((s.h && s.h.en) || ''); })[0];
    if (hardSec) appendUltraToBank(hardSec, bankExtras[cid]);
  });
})();
