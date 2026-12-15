/* Final 100% Syllabus Coverage (JEE Main, JEE Advanced, ISC, Olympiad) + 2D SVG Diagrams */
(function () {
  'use strict';
  var CH = window.VENU_CHAPTERS_DATA || [];
  var DG = window.VENU_DG || (window.VENU_DG = {});
  function bilingualDiagram(svg, titleEn, titleHi) {
    function escapeXml(value) {
      return String(value).replace(/[&<>"']/g, function (ch) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' }[ch]; });
    }
    return function (lang) {
      var title = escapeXml(lang === 'hi' ? titleHi : titleEn);
      var markup = svg.replace(/<svg\b([^>]*)>/, function (_match, attrs) {
        attrs = attrs.replace(/\s+aria-label="[^"]*"/, '');
        if (!/\sxmlns=/.test(attrs)) attrs += ' xmlns="http://www.w3.org/2000/svg"';
        return '<svg' + attrs + ' role="img" aria-label="' + title + '"><title>' + title + '</title><desc>' + title + '</desc>';
      });
      return markup;
    };
  }

  var B = function (en, hi) { return { en: en, hi: hi }; };
  var F = function (n, d) { return '<span class="fr"><span>' + n + '</span><span>' + d + '</span></span>'; };
  var byId = function (id) { return CH.filter(function (x) { return x.id === id; })[0]; };

  function addTopic(chId, secObj, extraFormulas, extraExamples) {
    var ch = byId(chId);
    if (!ch || !Array.isArray(ch.sections)) return;
    if (!ch.sections.some(function (s) { return s.id === secObj.id; })) {
      ch.sections.push(secObj);
    }
    if (extraFormulas && Array.isArray(ch.formulas)) {
      extraFormulas.forEach(function (fm) { ch.formulas.push(fm); });
    }
    if (extraExamples && Array.isArray(ch.examples)) {
      extraExamples.forEach(function (ex) { ch.examples.push(ex); });
    }
  }

  /* 2D SVG Diagrams */
  DG['fin_malus_law'] = bilingualDiagram('<svg viewBox="0 0 360 155" role="img" aria-label="Malus Law Polariser and Analyser"><line x1="25" y1="76" x2="335" y2="76" stroke="currentColor" stroke-dasharray="4 3" stroke-width="1.4"/><ellipse cx="105" cy="76" rx="14" ry="42" fill="var(--phys-soft)" stroke="var(--phys)" stroke-width="2"/><line x1="105" y1="42" x2="105" y2="110" stroke="var(--phys)" stroke-width="2"/><ellipse cx="225" cy="76" rx="14" ry="42" fill="var(--hi)" fill-opacity=".2" stroke="var(--hi)" stroke-width="2"/><line x1="214" y1="46" x2="236" y2="106" stroke="var(--hi)" stroke-width="2"/><text x="58" y="64" font-size="10" font-weight="700" fill="currentColor">I₀ (Unpol)</text><text x="165" y="64" font-size="10" font-weight="700" text-anchor="middle" fill="var(--phys)">I₁ = I₀ / 2</text><text x="292" y="64" font-size="10" font-weight="700" text-anchor="middle" fill="var(--hi)">I = I₁ cos²θ</text><text x="180" y="142" font-size="10" font-weight="700" text-anchor="middle" fill="currentColor">Malus’s Law: I = I₁ cos²θ  |  Brewster: tan θ_p = n</text></svg>', "Malus Law Polariser and Analyser", "मैलस का नियम: ध्रुवक एवं विश्लेषक");
  DG['fin_comm_am'] = bilingualDiagram('<svg viewBox="0 0 360 155" role="img" aria-label="Amplitude Modulation & Line of Sight"><path d="M30,72 Q55,34 80,72 T130,72 T180,72" fill="none" stroke="var(--phys)" stroke-width="2" stroke-dasharray="3 2"/><path d="M30,72 Q42,42 55,72 T80,72 T105,72 T130,72 T155,72 T180,72" fill="none" stroke="var(--hi)" stroke-width="1.6"/><text x="105" y="24" font-size="10" font-weight="700" text-anchor="middle" fill="var(--phys)">AM Wave (μ = A_m / A_c)</text><rect x="200" y="28" width="136" height="88" rx="8" fill="var(--paper)" stroke="var(--phys)" stroke-width="1.5"/><text x="268" y="50" font-size="10" font-weight="700" text-anchor="middle" fill="var(--phys)">Sidebands &amp; Power:</text><text x="268" y="68" font-size="9.5" text-anchor="middle" fill="currentColor">BW = 2 f_m</text><text x="268" y="86" font-size="9.5" text-anchor="middle" fill="currentColor">P_t = P_c (1 + μ²/2)</text><text x="268" y="104" font-size="9.5" font-weight="700" text-anchor="middle" fill="var(--hi)">LOS: d = √(2Rh)</text></svg>', "Amplitude Modulation & Line of Sight", "आयाम मॉडुलन एवं दृष्टि-रेखा संचार");
  DG['fin_diborane'] = bilingualDiagram('<svg viewBox="0 0 360 155" role="img" aria-label="Diborane B2H6 3c-2e Banana Bonds"><circle cx="125" cy="76" r="14" fill="var(--chem-soft)" stroke="var(--chem)" stroke-width="2"/><text x="125" y="80" font-size="11" font-weight="700" text-anchor="middle" fill="var(--chem)">B</text><circle cx="235" cy="76" r="14" fill="var(--chem-soft)" stroke="var(--chem)" stroke-width="2"/><text x="235" y="80" font-size="11" font-weight="700" text-anchor="middle" fill="var(--chem)">B</text><circle cx="180" cy="40" r="9" fill="var(--hi)" fill-opacity=".28" stroke="var(--hi)" stroke-width="1.6"/><text x="180" y="44" font-size="9.5" font-weight="700" text-anchor="middle" fill="var(--hi)">H_b</text><circle cx="180" cy="112" r="9" fill="var(--hi)" fill-opacity=".28" stroke="var(--hi)" stroke-width="1.6"/><text x="180" y="116" font-size="9.5" font-weight="700" text-anchor="middle" fill="var(--hi)">H_b</text><path d="M137,68 Q180,32 223,68" fill="none" stroke="var(--hi)" stroke-width="2.2"/><path d="M137,84 Q180,120 223,84" fill="none" stroke="var(--hi)" stroke-width="2.2"/><line x1="112" y1="68" x2="76" y2="46" stroke="currentColor" stroke-width="1.8"/><line x1="112" y1="84" x2="76" y2="106" stroke="currentColor" stroke-width="1.8"/><line x1="248" y1="68" x2="284" y2="46" stroke="currentColor" stroke-width="1.8"/><line x1="248" y1="84" x2="284" y2="106" stroke="currentColor" stroke-width="1.8"/><text x="64" y="44" font-size="9.5" font-weight="700" fill="currentColor">H_t</text><text x="290" y="44" font-size="9.5" font-weight="700" fill="currentColor">H_t</text><text x="180" y="144" font-size="10" font-weight="700" text-anchor="middle" fill="currentColor">4 Terminal (2c-2e) + 2 Bridge Banana Bonds (3c-2e)</text></svg>', "Diborane B2H6 3c-2e Banana Bonds", "डाइबोरेन B₂H₆ में 3-केंद्र 2-इलेक्ट्रॉन केलेनुमा बंध");
  DG['fin_cayley_hamilton'] = bilingualDiagram('<svg viewBox="0 0 360 145" role="img" aria-label="Cayley-Hamilton Theorem"><rect x="35" y="24" width="290" height="96" rx="10" fill="var(--math-soft)" stroke="var(--math)" stroke-width="1.8"/><text x="180" y="48" font-size="11" font-weight="700" text-anchor="middle" fill="var(--math)">Characteristic Equation: |A − λI| = 0</text><text x="180" y="72" font-size="10.5" font-weight="700" text-anchor="middle" fill="currentColor">2×2 Matrix: A² − (tr A) A + |A| I = 0</text><text x="180" y="96" font-size="10" text-anchor="middle" fill="var(--hi)">Instant Inverse: A⁻¹ = [(tr A)I − A] / |A|</text></svg>', "Cayley-Hamilton Theorem", "केले-हैमिल्टन प्रमेय");
  DG['fin_king_leibniz'] = bilingualDiagram('<svg viewBox="0 0 360 155" role="img" aria-label="Kings Property & Newton-Leibniz Rule"><rect x="28" y="24" width="146" height="98" rx="8" fill="var(--math-soft)" stroke="var(--math)" stroke-width="1.6"/><text x="101" y="46" font-size="10.5" font-weight="700" text-anchor="middle" fill="var(--math)">King’s Property</text><text x="101" y="72" font-size="9.5" text-anchor="middle" fill="currentColor">∫ₐᵇ f(x)dx = ∫ₐᵇ f(a+b−x)dx</text><text x="101" y="98" font-size="9.5" font-weight="700" text-anchor="middle" fill="var(--hi)">Walli’s: ∫₀^(π/2) sinⁿx dx</text><rect x="188" y="24" width="144" height="98" rx="8" fill="var(--paper)" stroke="var(--hi)" stroke-width="1.6"/><text x="260" y="46" font-size="10.5" font-weight="700" text-anchor="middle" fill="var(--hi)">Newton–Leibniz Rule</text><text x="260" y="72" font-size="9.5" text-anchor="middle" fill="currentColor">d/dx ∫_{g(x)}^{h(x)} f(t)dt</text><text x="260" y="98" font-size="9.5" font-weight="700" text-anchor="middle" fill="var(--math)">= f(h)h′(x) − f(g)g′(x)</text></svg>', "Kings Property & Newton-Leibniz Rule", "किंग गुणधर्म एवं न्यूटन-लाइबनिट्ज़ नियम");
  DG['fin_poisson_normal'] = bilingualDiagram('<svg viewBox="0 0 360 155" role="img" aria-label="Normal Bell Curve 68-95-99.7 & Poisson"><line x1="35" y1="120" x2="325" y2="120" stroke="currentColor" stroke-width="1.5"/><path d="M50,118 Q115,116 145,62 Q180,14 215,62 Q245,116 310,118" fill="var(--math-soft)" stroke="var(--math)" stroke-width="2.2"/><line x1="180" y1="24" x2="180" y2="120" stroke="var(--hi)" stroke-dasharray="4 3" stroke-width="1.6"/><text x="180" y="135" font-size="10" font-weight="700" text-anchor="middle" fill="var(--hi)">μ (Mean) | 68% within ±1σ, 95% within ±2σ</text><text x="278" y="46" font-size="9.5" font-weight="700" fill="var(--math)">Poisson: P(X=k)</text><text x="278" y="64" font-size="9.5" fill="currentColor">= e^(−λ) λ^k / k!</text></svg>', "Normal Bell Curve 68-95-99.7 & Poisson", "सामान्य वक्र 68-95-99.7 एवं पॉइसन वितरण");
  DG['fin_newton_raphson'] = bilingualDiagram('<svg viewBox="0 0 360 155" role="img" aria-label="Newton-Raphson Tangent Method"><line x1="45" y1="120" x2="315" y2="120" stroke="currentColor" stroke-width="1.5"/><path d="M75,135 Q160,115 265,24" fill="none" stroke="var(--math)" stroke-width="2.2"/><line x1="250" y1="38" x2="190" y2="120" stroke="var(--hi)" stroke-width="1.8"/><circle cx="250" cy="38" r="4" fill="var(--math)"/><circle cx="190" cy="120" r="4" fill="var(--hi)"/><circle cx="132" cy="120" r="4" fill="currentColor"/><text x="258" y="40" font-size="9.5" font-weight="700" fill="var(--math)">(x₀, f(x₀))</text><text x="190" y="136" font-size="9.5" font-weight="700" text-anchor="middle" fill="var(--hi)">x₁</text><text x="132" y="136" font-size="9.5" font-weight="700" text-anchor="middle" fill="currentColor">Root</text><text x="115" y="44" font-size="10" font-weight="700" fill="currentColor">x_{n+1} = x_n − f(x_n)/f′(x_n)</text></svg>', "Newton-Raphson Tangent Method", "न्यूटन-रैफ्सन स्पर्शरेखा विधि");
  /* 1. Malus's Law & Polarisation */
  addTopic('physics-wave-optics', {
    id: 'fin-malus-law-polarisation',
    h: B('Polarisation, Malus’s Law & Brewster’s Angle', 'ध्रुवण, मैलस का नियम एवं ब्रूस्टर कोण'),
    dg: 'fin_malus_law',
    cap: B('Unpolarised light loses 50% at first polariser (I₁ = I₀/2), then I = I₁ cos²θ', 'अध्रुवित प्रकाश पहले ध्रुवक से I₀/2 हो जाता है, फिर I = I₁ cos²θ'),
    body: B(
      '<p><b>Easy Idea:</b> Transverse light waves vibrate in all directions perpendicular to travel. A <b>Polaroid</b> filters vibrations along one pass-axis.</p>' +
      '<ul><li><b>Step 1 (Unpolarised → Polariser):</b> Intensity always halves: <b>I₁ = I₀ / 2</b>.</li>' +
      '<li><b>Step 2 (Malus’s Law at Analyser at angle θ):</b> <b>I = I₁ cos²θ</b>. At θ = 90° (crossed), I = 0.</li>' +
      '<li><b>Brewster’s Law:</b> At polarising angle θ_p, reflected light is completely polarised and reflected ⊥ refracted ray: <b>n = tan θ_p</b>.</li></ul>',
      '<p><b>आसान समझ:</b> अनुप्रस्थ प्रकाश तरंग के कंपन सभी दिशाओं में होते हैं; ध्रुवक (Polaroid) केवल एक अक्ष के कंपन को पार जाने देता है।</p>' +
      '<ul><li><b>पहला ध्रुवक:</b> अध्रुवित प्रकाश की तीव्रता आधी <b>I₁ = I₀/2</b> हो जाती है।</li>' +
      '<li><b>मैलस का नियम:</b> दूसरे विश्लेषक से निकलने वाली तीव्रता <b>I = I₁ cos²θ</b> होती है।</li>' +
      '<li><b>ब्रूस्टर नियम:</b> ध्रुवण कोण पर परावर्तित व अपवर्तित किरणें 90° पर होती हैं और <b>n = tan θ_p</b>।</li></ul>'
    )
  }, [
    [B('Malus’s Law', 'मैलस का नियम'), 'I = I₀ cos²θ  (after 1st polaroid: ' + F('I₀', '2') + ' cos²θ)'],
    [B('Brewster’s Law', 'ब्रूस्टर नियम'), 'n = tan θ_p,  θ_p + r = 90°']
  ]);

  /* 2. Communication Systems (ISC Class 12) */
  addTopic('physics-electromagnetic-waves', {
    id: 'fin-isc-communication-systems',
    h: B('ISC: Communication Systems, Amplitude Modulation & LOS Range', 'ISC: संचार तंत्र, आयाम मॉडुलन एवं दृष्टि-रेखा परास'),
    dg: 'fin_comm_am',
    cap: B('Modulation Index μ = A_m/A_c, Sidebands f_c ± f_m, and Tower Range d = √(2Rh)', 'मॉडुलन सूचकांक μ = A_m/A_c, बैंडविड्थ 2f_m और परास d = √(2Rh)'),
    body: B(
      '<p><b>Easy Idea:</b> Low-frequency audio signals cannot travel far in air directly, so we ride them onto a high-frequency <b>carrier wave</b> (like putting a letter inside an envelope).</p>' +
      '<ul><li><b>Modulation Index:</b> μ = A_m / A_c = (A_max − A_min) / (A_max + A_min) (keep μ ≤ 1 to avoid distortion).</li>' +
      '<li><b>Bandwidth & Power:</b> AM Bandwidth = <b>2 f_m</b>; Total Power P_t = P_c (1 + μ²/2).</li>' +
      '<li><b>Line-of-Sight (LOS) Range:</b> d = √(2 R h_T) + √(2 R h_R) where R = 6400 km (Earth radius).</li></ul>',
      '<p><b>आसान समझ:</b> निम्न आवृत्ति वाले संदेश को दूर भेजने के लिए उच्च आवृत्ति की <b>वाहक तरंग (Carrier)</b> पर अध्यारोपित किया जाता है—इसे <b>मॉडुलन</b> कहते हैं।</p>' +
      '<ul><li><b>मॉडुलन सूचकांक:</b> μ = A_m / A_c ≤ 1।</li>' +
      '<li><b>बैंडविड्थ व शक्ति:</b> BW = 2f_m तथा कुल शक्ति P_t = P_c(1 + μ²/2)।</li>' +
      '<li><b>टॉवर परास:</b> d = √(2Rh_T) + √(2Rh_R)।</li></ul>'
    )
  }, [
    [B('AM Total Power', 'AM कुल शक्ति'), 'P_t = P_c (1 + ' + F('μ²', '2') + ')'],
    [B('Antenna LOS Range', 'दृष्टि-रेखा परास'), 'd = √(2Rh_T) + √(2Rh_R)']
  ]);

  /* 3. Diborane Banana Bond (3c-2e) */
  addTopic('chemistry-p-block-advanced', {
    id: 'fin-diborane-banana-bond',
    h: B('Diborane (B₂H₆): 3c–2e⁻ Banana Bonds & Inorganic Benzene', 'डाइबोरेन (B₂H₆): 3c–2e⁻ बनाना बॉन्ड एवं अकार्बनिक बेंजीन'),
    dg: 'fin_diborane',
    cap: B('4 coplanar terminal B–H bonds (2c–2e) + 2 perpendicular bridge Banana Bonds (3c–2e)', '4 समतलीय सिरे वाले B–H बंध + 2 लंबवत सेतु बनाना बॉन्ड (3c–2e)'),
    body: B(
      '<p><b>Easy Idea:</b> Boron only has 3 valence electrons, so B₂H₆ has only 12 valence electrons—not enough for 7 normal covalent bonds! Nature solves this with <b>3-centre 2-electron (3c–2e⁻) Banana Bonds</b>.</p>' +
      '<ul><li><b>Structure:</b> 4 terminal H atoms + 2 B atoms lie in one plane (sp³ hybridised B). The 2 bridge H atoms lie perpendicular (one above, one below).</li>' +
      '<li><b>Inorganic Benzene (Borazine B₃N₃H₆):</b> 3 B₂H₆ + 6 NH₃ → 2 B₃N₃H₆ + 12 H₂ (isoelectronic & isostructural with benzene!).</li></ul>',
      '<p><b>आसान समझ:</b> बोरॉन के पास इलेक्ट्रॉन कम होने के कारण डाइबोरेन (B₂H₆) में 2 सेतु हाइड्रोजन <b>3-केंद्र 2-इलेक्ट्रॉन (3c–2e⁻) बनाना बॉन्ड</b> बनाते हैं।</p>' +
      '<ul><li><b>संरचना:</b> 4 सिरे वाले H और 2 B एक ही तल में होते हैं; 2 सेतु H ऊपर-नीचे लंबवत रहते हैं।</li>' +
      '<li><b>बोराज़ीन (B₃N₃H₆):</b> इसे अकार्बनिक बेंजीन कहते हैं।</li></ul>'
    )
  }, [
    [B('Diborane Bonds', 'डाइबोरेन बंध'), '4 × (2c–2e⁻) + 2 × (3c–2e⁻ Banana)']
  ]);

  /* 4. Cayley-Hamilton Theorem */
  addTopic('maths-matrices', {
    id: 'fin-cayley-hamilton',
    h: B('JEE: Cayley–Hamilton Theorem & Fast Matrix Powers', 'JEE: केली–हैमिल्टन प्रमेय एवं त्वरित आव्यूह घात'),
    dg: 'fin_cayley_hamilton',
    cap: B('Every square matrix satisfies its own characteristic equation |A − λI| = 0', 'प्रत्येक वर्ग आव्यूह अपने अभिलक्षणिक समीकरण |A − λI| = 0 को संतुष्ट करता है'),
    body: B(
      '<p><b>Easy Idea:</b> Instead of multiplying a matrix A again and again to find A³, A⁴ or A⁻¹, plug A directly into its scalar polynomial equation!</p>' +
      '<ul><li><b>For any 2×2 Matrix A:</b> <b>A² − (trace A) A + |A| I = 0</b>, where trace(A) = a₁₁ + a₂₂.</li>' +
      '<li><b>For any 3×3 Matrix A:</b> Compute |A − λI| = 0 → −λ³ + (tr A)λ² − (sum of principal minors)λ + |A| = 0, then replace λ with A!</li></ul>',
      '<p><b>आसान समझ:</b> बड़े-बड़े आव्यूह की घात (A³, A⁴) या A⁻¹ निकालने के लिए पूरा गुणा करने के बजाय <b>केली–हैमिल्टन प्रमेय</b> लगाएँ:</p>' +
      '<ul><li><b>2×2 आव्यूह के लिए:</b> <b>A² − (tr A) A + |A| I = 0</b>।</li>' +
      '<li><b>3×3 आव्यूह के लिए:</b> |A − λI| = 0 में λ की जगह A रख दें।</li></ul>'
    )
  }, [
    [B('Cayley–Hamilton (2×2)', 'केली–हैमिल्टन (2×2)'), 'A² − (tr A)A + |A|I = 0']
  ]);

  /* 5 & 6. Newton-Leibniz Rule + King's Property & Walli's Formula */
  addTopic('maths-integrals', {
    id: 'fin-king-leibniz-wallis',
    h: B('JEE: King’s Property, Walli’s Formula & Newton–Leibniz Rule', 'JEE: किंग प्रमेय, वॉली सूत्र एवं न्यूटन–लाइबनिज़ नियम'),
    dg: 'fin_king_leibniz',
    cap: B('Most JEE Definite Integral problems collapse in 2 lines using King’s Property or Leibniz Rule', 'JEE के अधिकांश निश्चित समाकलन किंग प्रमेय या लाइबनिज़ नियम से 2 पंक्तियों में हल होते हैं'),
    body: B(
      '<p><b>1. King’s Property:</b> ∫ₐᵇ f(x) dx = ∫ₐᵇ f(a + b − x) dx. Add the original integral I and the transformed integral I to cancel messy numerators!</p>' +
      '<p><b>2. Newton–Leibniz Rule (Differentiating an Integral):</b></p>' +
      '<p><b>d/dx [ ∫_{g(x)}^{h(x)} f(t) dt ] = f(h(x)) · h′(x) − f(g(x)) · g′(x)</b>.</p>' +
      '<p><b>3. Walli’s Formula:</b> ∫₀^(π/2) sinⁿx dx = ∫₀^(π/2) cosⁿx dx = [(n−1)(n−3)… / n(n−2)…] × k (where k = π/2 if n is even, and k = 1 if n is odd).</p>',
      '<p><b>1. किंग प्रमेय:</b> ∫ₐᵇ f(x)dx = ∫ₐᵇ f(a + b − x)dx। दोनों को जोड़कर 2I से तुरंत मान निकलता है।</p>' +
      '<p><b>2. न्यूटन–लाइबनिज़ नियम:</b> d/dx ∫_{g(x)}^{h(x)} f(t)dt = f(h(x))h′(x) − f(g(x))g′(x)।</p>' +
      '<p><b>3. वॉली सूत्र:</b> ∫₀^(π/2) sinⁿx dx में सम n पर π/2 से गुणा और विषम n पर 1 से गुणा करें।</p>'
    )
  }, [
    [B('King’s Property', 'किंग प्रमेय'), '∫ₐᵇ f(x)dx = ∫ₐᵇ f(a+b−x)dx'],
    [B('Newton–Leibniz', 'न्यूटन–लाइबनिज़'), F('d', 'dx') + '∫_{g(x)}^{h(x)} f(t)dt = f(h)h′ − f(g)g′']
  ]);

  /* 7. Bernoulli's Differential Equation */
  addTopic('maths-differential-equations', {
    id: 'fin-bernoulli-diff-eq',
    h: B('JEE Adv / ISC: Bernoulli’s Differential Equation', 'JEE Adv / ISC: बरनौली का अवकल समीकरण'),
    body: B(
      '<p><b>Easy Idea:</b> A non-linear equation of the form <b>dy/dx + P(x) y = Q(x) yⁿ</b> (n ≠ 0, 1) becomes a standard Linear Differential Equation in just one substitution!</p>' +
      '<ol><li>Divide the entire equation by yⁿ: y⁻ⁿ (dy/dx) + P(x) y¹⁻ⁿ = Q(x).</li>' +
      '<li>Substitute <b>v = y¹⁻ⁿ</b> ⇒ dv/dx = (1 − n) y⁻ⁿ (dy/dx).</li>' +
      '<li>Solve the linear equation dv/dx + (1 − n)P(x)v = (1 − n)Q(x) using Integrating Factor!</li></ol>',
      '<p><b>आसान समझ:</b> समीकरण <b>dy/dx + P(x)y = Q(x)yⁿ</b> को हल करने के लिए पूरे समीकरण को yⁿ से भाग दें और <b>v = y¹⁻ⁿ</b> मान लें—तुरंत रैखिक अवकल समीकरण बन जाएगा!</p>'
    )
  }, [
    [B('Bernoulli Substitution', 'बरनौली प्रतिस्थापन'), F('dy', 'dx') + ' + Py = Qyⁿ  ⇒  v = y¹⁻ⁿ']
  ]);

  /* 8 & 9. Poisson & Normal Distribution */
  addTopic('maths-probability-class-12', {
    id: 'fin-poisson-normal-dist',
    h: B('ISC / JEE Adv: Poisson & Normal (Gaussian) Distributions', 'ISC / JEE Adv: पॉइसन एवं प्रसामान्य (नॉर्मल) बंटन'),
    dg: 'fin_poisson_normal',
    cap: B('Poisson models rare discrete events (Mean = Var = λ); Normal is the continuous Bell Curve', 'पॉइसन दुर्लभ घटनाओं (माध्य = प्रसरण = λ) और नॉर्मल सतत घंटी वक्र को दर्शाता है'),
    body: B(
      '<p><b>1. Poisson Distribution:</b> Limiting case of Binomial when n → ∞, p → 0 with λ = np finite: <b>P(X = k) = e⁻λ λᵏ / k!</b>. Here <b>Mean = Variance = λ</b>.</p>' +
      '<p><b>2. Normal Distribution:</b> Continuous symmetric bell curve around mean μ with standard deviation σ. Convert any X to standard normal <b>Z = (X − μ) / σ</b>. Empirical Rule: <b>68.2%</b> within μ ± 1σ, <b>95.4%</b> within μ ± 2σ, <b>99.7%</b> within μ ± 3σ.</p>',
      '<p><b>1. पॉइसन बंटन:</b> जब n बहुत बड़ा और p बहुत छोटा हो (λ = np), तो <b>P(X = k) = e⁻λ λᵏ / k!</b> और माध्य = प्रसरण = λ।</p>' +
      '<p><b>2. प्रसामान्य (Normal) बंटन:</b> सममित घंटी वक्र जहाँ Z = (X − μ)/σ और μ ± 1σ में 68.2%, μ ± 2σ में 95.4%, μ ± 3σ में 99.7% डेटा आता है।</p>'
    )
  }, [
    [B('Poisson PMF', 'पॉइसन सूत्र'), 'P(X=k) = ' + F('e⁻λ λᵏ', 'k!') + ' , Mean = Var = λ'],
    [B('Standard Normal Z', 'मानक नॉर्मल Z'), 'Z = ' + F('X − μ', 'σ')]
  ]);

  /* 10. Newton-Raphson Method */
  addTopic('maths-applications-of-derivatives', {
    id: 'fin-newton-raphson',
    h: B('Foundation / Olympiad: Newton–Raphson Root-Finding Method', 'फाउंडेशन / ओलंपियाड: न्यूटन–रैफसन मूल ज्ञात करने की विधि'),
    dg: 'fin_newton_raphson',
    cap: B('Follow the tangent line from x₀ to the x-axis to converge quadratically to f(x) = 0', 'स्पर्शरेखा के x-अक्ष कटान से समीकरण f(x) = 0 का मूल तेज़ी से निकलता है'),
    body: B(
      '<p><b>Easy Idea:</b> To solve tricky equations like x³ − x − 1 = 0 or cos x = x, start near a guess x₀, draw the tangent line to y = f(x), and take its x-intercept as your much better guess x₁:</p>' +
      '<p><b>x_{n+1} = x_n − f(x_n) / f′(x_n)</b> (converges extraordinarily fast!).</p>',
      '<p><b>आसान समझ:</b> x³ − x − 1 = 0 या cos x = x जैसे समीकरण का लगभग मूल निकालने के लिए स्पर्शरेखा विधि: <b>x_{n+1} = x_n − f(x_n) / f′(x_n)</b>।</p>'
    )
  }, [
    [B('Newton–Raphson', 'न्यूटन–रैफसन'), 'x_{n+1} = x_n − ' + F('f(x_n)', 'f′(x_n)')]
  ]);
})();
