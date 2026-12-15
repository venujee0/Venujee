/* Complete ISC & Olympiad (IOQM/INMO/INPhO/INChO) Deep Topics + 2D SVG Diagrams */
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
    var exists = ch.sections.some(function (s) { return s.id === secObj.id; });
    if (!exists) ch.sections.push(secObj);
    if (extraFormulas && Array.isArray(ch.formulas)) {
      extraFormulas.forEach(function (fm) { ch.formulas.push(fm); });
    }
    if (extraExamples && Array.isArray(ch.examples)) {
      extraExamples.forEach(function (ex) { ch.examples.push(ex); });
    }
  }

  /* =========================================================
     1. 2D SVG DIAGRAMS FOR ALL ISC & OLYMPIAD TOPICS
     ========================================================= */
  DG['isc_linear_regression'] = bilingualDiagram('<svg viewBox="0 0 360 165" role="img" aria-label="Lines of Regression y on x and x on y"><line x1="45" y1="132" x2="320" y2="132" stroke="currentColor" stroke-width="1.5"/><line x1="55" y1="20" x2="55" y2="140" stroke="currentColor" stroke-width="1.5"/><circle cx="105" cy="105" r="3" fill="currentColor"/><circle cx="135" cy="90" r="3" fill="currentColor"/><circle cx="165" cy="82" r="3" fill="currentColor"/><circle cx="205" cy="65" r="3" fill="currentColor"/><circle cx="245" cy="52" r="3" fill="currentColor"/><line x1="80" y1="118" x2="290" y2="34" stroke="var(--math)" stroke-width="2.2"/><line x1="96" y1="126" x2="270" y2="24" stroke="var(--hi)" stroke-width="2.2"/><circle cx="180" cy="78" r="5" fill="var(--paper)" stroke="var(--hi)" stroke-width="2"/><text x="186" y="96" font-size="10" font-weight="700" fill="var(--hi)">(x̄, ȳ)</text><text x="275" y="54" font-size="10" font-weight="700" fill="var(--math)">y on x (b_yx)</text><text x="215" y="26" font-size="10" font-weight="700" fill="var(--hi)">x on y (b_xy)</text><text x="185" y="152" font-size="10" font-weight="700" text-anchor="middle" fill="currentColor">Both lines intersect at (x̄, ȳ)  |  r² = b_yx · b_xy</text></svg>', "Lines of Regression y on x and x on y", "y का x पर तथा x का y पर समाश्रयण");
  DG['isc_spearman_rank'] = bilingualDiagram('<svg viewBox="0 0 360 155" role="img" aria-label="Spearman Rank Correlation"><rect x="35" y="24" width="290" height="24" rx="4" fill="var(--math-soft)" stroke="var(--math)" stroke-width="1.5"/><text x="180" y="40" font-size="10.5" font-weight="700" text-anchor="middle" fill="var(--math)">Rank X (R₁)   vs   Rank Y (R₂)   →   d = R₁ − R₂</text><rect x="45" y="60" width="82" height="44" rx="6" fill="var(--paper)" stroke="var(--math)" stroke-width="1.5"/><text x="86" y="79" font-size="10" font-weight="700" text-anchor="middle" fill="var(--math)">ρ = +1</text><text x="86" y="94" font-size="9" text-anchor="middle" fill="currentColor">Same Order</text><rect x="139" y="60" width="82" height="44" rx="6" fill="var(--paper)" stroke="currentColor" stroke-width="1.5"/><text x="180" y="79" font-size="10" font-weight="700" text-anchor="middle" fill="currentColor">ρ = 0</text><text x="180" y="94" font-size="9" text-anchor="middle" fill="currentColor">No Rank Link</text><rect x="233" y="60" width="82" height="44" rx="6" fill="var(--paper)" stroke="var(--hi)" stroke-width="1.5"/><text x="274" y="79" font-size="10" font-weight="700" text-anchor="middle" fill="var(--hi)">ρ = −1</text><text x="274" y="94" font-size="9" text-anchor="middle" fill="currentColor">Reverse Order</text><text x="180" y="136" font-size="10.5" font-weight="700" text-anchor="middle" fill="currentColor">ρ = 1 − 6Σd² / [n(n² − 1)]</text></svg>', "Spearman Rank Correlation", "स्पीयरमैन कोटि सहसंबंध");
  DG['oly_fermat_euler'] = bilingualDiagram('<svg viewBox="0 0 360 155" role="img" aria-label="Modular Arithmetic Cycle for Fermat & Euler Totient"><circle cx="110" cy="74" r="46" fill="var(--math-soft)" stroke="var(--math)" stroke-width="1.8"/><circle cx="110" cy="28" r="5" fill="var(--hi)"/><circle cx="154" cy="60" r="5" fill="var(--math)"/><circle cx="137" cy="112" r="5" fill="var(--math)"/><circle cx="83" cy="112" r="5" fill="var(--math)"/><circle cx="66" cy="60" r="5" fill="var(--math)"/><text x="110" y="18" font-size="9.5" font-weight="700" text-anchor="middle" fill="var(--hi)">a⁰ ≡ 1</text><text x="166" y="62" font-size="9.5" font-weight="700" fill="var(--math)">a¹</text><text x="110" y="78" font-size="10" font-weight="700" text-anchor="middle" fill="currentColor">Cycle = φ(n)</text><rect x="195" y="30" width="142" height="86" rx="8" fill="var(--paper)" stroke="var(--math)" stroke-width="1.5"/><text x="266" y="54" font-size="10" font-weight="700" text-anchor="middle" fill="var(--math)">Fermat (p prime):</text><text x="266" y="71" font-size="10" text-anchor="middle" fill="currentColor">a^(p−1) ≡ 1 (mod p)</text><text x="266" y="92" font-size="10" font-weight="700" text-anchor="middle" fill="var(--hi)">Euler (gcd(a,n)=1):</text><text x="266" y="108" font-size="10" text-anchor="middle" fill="currentColor">a^φ(n) ≡ 1 (mod n)</text></svg>', "Modular Arithmetic Cycle for Fermat & Euler Totient", "फर्मा एवं ऑयलर फलन के लिए मॉड्यूलर अंकगणित चक्र");
  DG['oly_jensen'] = bilingualDiagram('<svg viewBox="0 0 360 160" role="img" aria-label="Jensens Inequality Convex Curve"><line x1="45" y1="130" x2="315" y2="130" stroke="currentColor" stroke-width="1.5"/><line x1="55" y1="20" x2="55" y2="138" stroke="currentColor" stroke-width="1.5"/><path d="M85,112 Q180,140 285,32" fill="none" stroke="var(--math)" stroke-width="2.4"/><line x1="100" y1="114" x2="268" y2="50" stroke="var(--hi)" stroke-width="1.8" stroke-dasharray="4 3"/><circle cx="100" cy="114" r="4" fill="var(--math)"/><circle cx="268" cy="50" r="4" fill="var(--math)"/><circle cx="184" cy="82" r="4.5" fill="var(--hi)"/><circle cx="184" cy="108" r="4.5" fill="var(--math)"/><line x1="184" y1="82" x2="184" y2="130" stroke="currentColor" stroke-dasharray="3 3" stroke-width="1.2"/><text x="184" y="144" font-size="9.5" font-weight="700" text-anchor="middle" fill="currentColor">(x₁ + x₂)/2</text><text x="176" y="72" font-size="9.5" font-weight="700" text-anchor="end" fill="var(--hi)">[f(x₁)+f(x₂)]/2</text><text x="194" y="114" font-size="9.5" font-weight="700" fill="var(--math)">f((x₁+x₂)/2)</text></svg>', "Jensens Inequality Convex Curve", "जेन्सेन असमानता और उत्तल वक्र");
  DG['oly_variable_mass'] = bilingualDiagram('<svg viewBox="0 0 360 155" role="img" aria-label="Variable Mass System Conveyor Belt & Rocket"><rect x="45" y="78" width="150" height="18" rx="9" fill="var(--phys-soft)" stroke="var(--phys)" stroke-width="1.8"/><circle cx="60" cy="87" r="7" fill="currentColor"/><circle cx="180" cy="87" r="7" fill="currentColor"/><line x1="110" y1="26" x2="110" y2="70" stroke="var(--hi)" stroke-width="2" stroke-dasharray="4 3" marker-end="url(#ah)"/><text x="118" y="48" font-size="9.5" font-weight="700" fill="var(--hi)">dm/dt (Sand)</text><line x1="150" y1="64" x2="205" y2="64" stroke="var(--phys)" stroke-width="2" marker-end="url(#ah)"/><text x="178" y="56" font-size="9.5" font-weight="700" text-anchor="middle" fill="var(--phys)">v (const)</text><rect x="220" y="34" width="115" height="72" rx="8" fill="var(--paper)" stroke="var(--phys)" stroke-width="1.5"/><text x="277" y="58" font-size="10" font-weight="700" text-anchor="middle" fill="var(--phys)">Thrust Force:</text><text x="277" y="76" font-size="10" text-anchor="middle" fill="currentColor">F_th = v_rel (dm/dt)</text><text x="277" y="96" font-size="9.5" text-anchor="middle" fill="var(--hi)">Belt: F = v (dm/dt)</text></svg>', "Variable Mass System Conveyor Belt & Rocket", "परिवर्ती द्रव्यमान तंत्र: कन्वेयर बेल्ट एवं रॉकेट");
  DG['oly_gauss_grav'] = bilingualDiagram('<svg viewBox="0 0 360 155" role="img" aria-label="Gauss Law for Gravitation & Earth Tunnel"><circle cx="115" cy="76" r="52" fill="var(--phys-soft)" stroke="var(--phys)" stroke-width="2"/><circle cx="115" cy="76" r="30" fill="none" stroke="var(--hi)" stroke-dasharray="4 3" stroke-width="1.6"/><line x1="65" y1="62" x2="165" y2="62" stroke="currentColor" stroke-width="6"/><line x1="65" y1="62" x2="165" y2="62" stroke="var(--paper)" stroke-width="3.5"/><circle cx="135" cy="62" r="4" fill="var(--hi)"/><text x="115" y="142" font-size="10" font-weight="700" text-anchor="middle" fill="var(--phys)">Tunnel SHM: T = 2π√(R/g)</text><rect x="195" y="30" width="142" height="84" rx="8" fill="var(--paper)" stroke="var(--phys)" stroke-width="1.5"/><text x="266" y="54" font-size="10" font-weight="700" text-anchor="middle" fill="var(--phys)">∮ g · dA = −4πG M_enc</text><text x="266" y="76" font-size="9.5" text-anchor="middle" fill="currentColor">Inside Shell: g = 0</text><text x="266" y="96" font-size="9.5" text-anchor="middle" fill="var(--hi)">Inside Solid: g ∝ r</text></svg>', "Gauss Law for Gravitation & Earth Tunnel", "गुरुत्वाकर्षण का गाउस नियम एवं पृथ्वी सुरंग");
  DG['oly_clausius'] = bilingualDiagram('<svg viewBox="0 0 360 155" role="img" aria-label="Clausius Inequality P-V Cycle"><line x1="45" y1="125" x2="175" y2="125" stroke="currentColor" stroke-width="1.5"/><line x1="55" y1="22" x2="55" y2="132" stroke="currentColor" stroke-width="1.5"/><ellipse cx="115" cy="76" rx="42" ry="26" fill="var(--phys-soft)" stroke="var(--phys)" stroke-width="2"/><text x="115" y="80" font-size="10" font-weight="700" text-anchor="middle" fill="var(--phys)">Cycle (P-V)</text><rect x="195" y="28" width="142" height="90" rx="8" fill="var(--paper)" stroke="var(--hi)" stroke-width="1.5"/><text x="266" y="52" font-size="10.5" font-weight="700" text-anchor="middle" fill="var(--hi)">∮ dQ / T ≤ 0</text><text x="266" y="74" font-size="9.5" text-anchor="middle" fill="currentColor">= 0 : Reversible</text><text x="266" y="92" font-size="9.5" text-anchor="middle" fill="currentColor">&lt; 0 : Irreversible</text><text x="266" y="109" font-size="9.5" font-weight="700" text-anchor="middle" fill="var(--phys)">ΔS_univ ≥ 0</text></svg>', "Clausius Inequality P-V Cycle", "क्लॉसियस असमानता और P-V चक्र");
  DG['oly_poynting'] = bilingualDiagram('<svg viewBox="0 0 360 155" role="img" aria-label="Poynting Vector E x B Propagation"><line x1="65" y1="86" x2="295" y2="86" stroke="var(--hi)" stroke-width="2.2" marker-end="url(#ah)"/><line x1="65" y1="86" x2="65" y2="24" stroke="var(--phys)" stroke-width="2.2" marker-end="url(#ah)"/><line x1="65" y1="86" x2="32" y2="124" stroke="currentColor" stroke-width="2" marker-end="url(#ah)"/><path d="M65,86 Q105,36 145,86 T225,86 T285,86" fill="none" stroke="var(--phys)" stroke-width="1.8"/><text x="74" y="34" font-size="10.5" font-weight="700" fill="var(--phys)">E (Electric)</text><text x="24" y="138" font-size="10.5" font-weight="700" fill="currentColor">B (Magnetic)</text><text x="235" y="72" font-size="10.5" font-weight="700" fill="var(--hi)">S = (E × B) / μ₀</text><text x="180" y="144" font-size="10" font-weight="700" text-anchor="middle" fill="currentColor">Intensity I = ⟨S⟩ = c ε₀ E₀² / 2  |  P_rad = I / c</text></svg>', "Poynting Vector E x B Propagation", "पॉयंटिंग सदिश E × B का संचरण");
  DG['oly_jahn_teller'] = bilingualDiagram('<svg viewBox="0 0 360 155" role="img" aria-label="Jahn-Teller Distortion d9 Orbital Splitting"><line x1="45" y1="54" x2="115" y2="54" stroke="var(--chem)" stroke-width="2.4"/><line x1="45" y1="104" x2="115" y2="104" stroke="var(--chem)" stroke-width="2.4"/><text x="80" y="44" font-size="10" font-weight="700" text-anchor="middle" fill="var(--chem)">e_g (Octahedral)</text><text x="80" y="122" font-size="10" font-weight="700" text-anchor="middle" fill="var(--chem)">t₂g</text><line x1="115" y1="54" x2="175" y2="34" stroke="currentColor" stroke-dasharray="3 3" stroke-width="1.3"/><line x1="115" y1="54" x2="175" y2="72" stroke="currentColor" stroke-dasharray="3 3" stroke-width="1.3"/><line x1="175" y1="34" x2="245" y2="34" stroke="var(--hi)" stroke-width="2.4"/><line x1="175" y1="72" x2="245" y2="72" stroke="var(--chem)" stroke-width="2.4"/><text x="255" y="38" font-size="9.5" font-weight="700" fill="var(--hi)">d_{x²−y²} (↑)</text><text x="255" y="76" font-size="9.5" font-weight="700" fill="var(--chem)">d_{z²} (↓)</text><line x1="175" y1="96" x2="245" y2="96" stroke="currentColor" stroke-width="2"/><line x1="175" y1="114" x2="245" y2="114" stroke="currentColor" stroke-width="2"/><text x="255" y="100" font-size="9" fill="currentColor">d_xy</text><text x="255" y="118" font-size="9" fill="currentColor">d_xz, d_yz</text><text x="180" y="144" font-size="10" font-weight="700" text-anchor="middle" fill="currentColor">z-out Elongation (Cu²⁺ d⁹): 2 long axial + 4 short equatorial</text></svg>', "Jahn-Teller Distortion d9 Orbital Splitting", "जान-टेलर विकृति और d⁹ कक्षक विभाजन");
  DG['oly_pericyclic'] = bilingualDiagram('<svg viewBox="0 0 360 155" role="img" aria-label="Pericyclic Diels-Alder & Electrocyclic Rules"><rect x="28" y="24" width="146" height="106" rx="8" fill="var(--chem-soft)" stroke="var(--chem)" stroke-width="1.6"/><text x="101" y="45" font-size="10.5" font-weight="700" text-anchor="middle" fill="var(--chem)">[4+2] Diels–Alder</text><path d="M58,64 L44,82 L58,100" fill="none" stroke="var(--chem)" stroke-width="2.2"/><line x1="78" y1="68" x2="78" y2="96" stroke="var(--hi)" stroke-width="2.2"/><text x="115" y="86" font-size="10" font-weight="700" fill="currentColor">→ Cyclohexene</text><text x="101" y="118" font-size="9" text-anchor="middle" fill="currentColor">Thermal (Δ) Allowed</text><rect x="188" y="24" width="144" height="106" rx="8" fill="var(--paper)" stroke="var(--hi)" stroke-width="1.6"/><text x="260" y="45" font-size="10.5" font-weight="700" text-anchor="middle" fill="var(--hi)">Woodward–Hoffmann</text><text x="260" y="68" font-size="9.5" text-anchor="middle" fill="currentColor">4n π (Δ): Conrotatory</text><text x="260" y="86" font-size="9.5" text-anchor="middle" fill="currentColor">4n π (hν): Disrotatory</text><text x="260" y="104" font-size="9.5" text-anchor="middle" fill="var(--chem)">4n+2 π (Δ): Disrotatory</text><text x="260" y="121" font-size="9.5" text-anchor="middle" fill="var(--chem)">4n+2 π (hν): Conrotatory</text></svg>', "Pericyclic Diels-Alder & Electrocyclic Rules", "परिचक्रीय डील्स-एल्डर एवं इलेक्ट्रोसाइक्लिक नियम");
  /* =========================================================
     2. ADD ALL 11 MISSING ISC & OLYMPIAD TOPICS WITH EASY + DEEP NOTES
     ========================================================= */
  addTopic('maths-probability-class-12', {
    id: 'isc-linear-regression',
    h: B('ISC Section C: Linear Regression (Lines of y on x & x on y)', 'ISC अनुभाग C: रैखिक समाश्रयण (y का x पर व x का y पर रेखाएँ)'),
    dg: 'isc_linear_regression',
    cap: B('Both regression lines intersect at mean point (x̄, ȳ) and satisfy r² = b_yx · b_xy', 'दोनों समाश्रयण रेखाएँ माध्य बिंदु (x̄, ȳ) पर कटती हैं और r² = b_yx · b_xy होता है'),
    body: B(
      '<p><b>Easy Idea:</b> Correlation only tells us if two variables move together. <b>Linear Regression</b> goes one step further—it gives the best-fit straight line to <i>predict</i> one variable from the other.</p>' +
      '<ul><li><b>Line of y on x</b> (used to estimate y for a given x): y − ȳ = b_yx (x − x̄), where slope b_yx = r (σ_y / σ_x) = Cov(x,y) / Var(x).</li>' +
      '<li><b>Line of x on y</b> (used to estimate x for a given y): x − x̄ = b_xy (y − ȳ), where b_xy = r (σ_x / σ_y) = Cov(x,y) / Var(y).</li>' +
      '<li><b>Golden Properties (ISC Exam Favourite):</b> (1) Both lines always pass through (x̄, ȳ). (2) b_yx, b_xy and r always have the <b>same sign</b>. (3) r² = b_yx · b_xy ≤ 1, so if one coefficient > 1, the other must be < 1!</li></ul>',
      '<p><b>आसान समझ:</b> सहसंबंध केवल दो राशियों का जुड़ाव बताता है, जबकि <b>रैखिक समाश्रयण (Linear Regression)</b> एक राशि से दूसरी राशि का सटीक मान अनुमान लगाने की सर्वोत्तम सरल रेखा देता है।</p>' +
      '<ul><li><b>y का x पर समाश्रयण रेखा:</b> y − ȳ = b_yx (x − x̄), जहाँ b_yx = r (σ_y / σ_x) = Cov(x,y) / Var(x)।</li>' +
      '<li><b>x का y पर समाश्रयण रेखा:</b> x − x̄ = b_xy (y − ȳ), जहाँ b_xy = r (σ_x / σ_y) = Cov(x,y) / Var(y)।</li>' +
      '<li><b>मुख्य गुण:</b> (1) दोनों रेखाएँ हमेशा (x̄, ȳ) पर मिलती हैं। (2) b_yx, b_xy और r का चिह्न एक ही रहता है। (3) r² = b_yx · b_xy ≤ 1 होता है।</li></ul>'
    ),
    importance: 'ISC Class 12 · High Weightage',
    examTags: ['ISC Section C', 'Board']
  }, [
    [B('Regression Coefficient b_yx', 'समाश्रयण गुणांक b_yx'), 'b_yx = r ' + F('σ_y', 'σ_x') + ' = ' + F('Σ(x−x̄)(y−ȳ)', 'Σ(x−x̄)²')],
    [B('Correlation from Regression', 'समाश्रयण से सहसंबंध'), 'r = ±√(b_yx · b_xy),  r² ≤ 1']
  ], [
    ['board', 'If two regression lines are 8x − 10y + 66 = 0 and 40x − 18y = 214, find x̄, ȳ and r.', 'यदि दो समाश्रयण रेखाएँ 8x − 10y + 66 = 0 और 40x − 18y = 214 हैं, तो x̄, ȳ और r निकालें।', 'Solving both gives x̄ = 13, ȳ = 17. Assume first is y on x ⇒ b_yx = 8/10 = 0.8 and second is x on y ⇒ b_xy = 18/40 = 0.45. Since 0.8 × 0.45 = 0.36 ≤ 1, assumption is valid and r = +√0.36 = +0.6.', 'दोनों को हल करने पर x̄ = 13, ȳ = 17। b_yx = 0.8 और b_xy = 0.45 लेने पर r² = 0.36 ≤ 1, अतः r = +0.6।']
  ]);

  addTopic('maths-probability-class-12', {
    id: 'isc-spearman-rank',
    h: B('ISC Section C: Spearman’s Rank Correlation Coefficient', 'ISC अनुभाग C: स्पीयरमैन का कोटि सहसंबंध गुणांक'),
    dg: 'isc_spearman_rank',
    cap: B('Measures agreement between two rankings R₁ and R₂ using rank differences d = R₁ − R₂', 'दो रैंकिंग R₁ और R₂ के अंतर d = R₁ − R₂ से कोटि सहसंबंध ज्ञात करना'),
    body: B(
      '<p><b>Easy Idea:</b> When data is qualitative (like beauty contest ranks, exam ranks, or interview scores) instead of exact measurements, we use <b>Spearman’s Rank Correlation (ρ)</b>.</p>' +
      '<ul><li><b>No Ties Formula:</b> ρ = 1 − [6 Σd²] / [n(n² − 1)], where d = R₁ − R₂.</li>' +
      '<li><b>Tied Ranks Correction:</b> If a value repeats m times, assign the average rank and add m(m² − 1)/12 to Σd² for each tied group.</li></ul>',
      '<p><b>आसान समझ:</b> जब संख्याओं के बजाय रैंक या क्रम (जैसे परीक्षा रैंक या ग्रेड) दिए हों, तब <b>स्पीयरमैन कोटि सहसंबंध (ρ)</b> उपयोग करते हैं।</p>' +
      '<ul><li><b>सामान्य सूत्र:</b> ρ = 1 − [6 Σd²] / [n(n² − 1)], जहाँ d = R₁ − R₂।</li>' +
      '<li><b>समान रैंक (Tied Ranks) सुधार:</b> यदि कोई मान m बार दोहराए, तो औसत रैंक दें और Σd² में m(m² − 1)/12 जोड़ें।</li></ul>'
    ),
    importance: 'ISC Class 12',
    examTags: ['ISC Section C', 'Board']
  }, [
    [B('Spearman Rank Correlation', 'स्पीयरमैन कोटि सहसंबंध'), 'ρ = 1 − ' + F('6 Σd²', 'n(n² − 1)')]
  ]);

  addTopic('maths-number-theory-olympiad', {
    id: 'oly-fermat-euler-totient',
    h: B('Fermat’s Little Theorem & Euler’s Totient Function φ(n)', 'फ़र्मा का लघु प्रमेय एवं ऑयलर टोटिएंट फलन φ(n)'),
    dg: 'oly_fermat_euler',
    cap: B('Modular cycle length φ(n) collapses huge powers like a^1000 (mod n) in seconds', 'मॉड्यूलर चक्र φ(n) से बड़ी घातों का शेषफल सेकंडों में निकलता है'),
    body: B(
      '<p><b>Easy Idea:</b> Whenever an Olympiad problem asks for the last 2 digits or remainder of 7<sup>2026</sup> mod 100, powers repeat in a cycle! <b>Euler’s Totient φ(n)</b> counts integers from 1 to n that are coprime to n.</p>' +
      '<ul><li><b>Formula for φ(n):</b> If n = p₁<sup>a</sup> p₂<sup>b</sup>…, then φ(n) = n (1 − 1/p₁)(1 − 1/p₂)… For a prime p, φ(p) = p − 1.</li>' +
      '<li><b>Fermat’s Little Theorem:</b> For prime p and p ∤ a, <b>a<sup>p−1</sup> ≡ 1 (mod p)</b> (and a<sup>p</sup> ≡ a (mod p) for all a).</li>' +
      '<li><b>Euler’s Theorem:</b> If gcd(a, n) = 1, then <b>a<sup>φ(n)</sup> ≡ 1 (mod n)</b>.</li></ul>',
      '<p><b>आसान समझ:</b> जब ओलंपियाड में 7<sup>2026</sup> का अंतिम 2 अंक या शेषफल पूछा जाए, तो <b>ऑयलर टोटिएंट φ(n)</b> वह चक्र लंबाई है जहाँ शेषफल 1 पर लौट आता है।</p>' +
      '<ul><li><b>φ(n) सूत्र:</b> यदि n = p₁<sup>a</sup> p₂<sup>b</sup>…, तो φ(n) = n(1 − 1/p₁)(1 − 1/p₂)… अभाज्य p के लिए φ(p) = p − 1।</li>' +
      '<li><b>फ़र्मा का लघु प्रमेय:</b> अभाज्य p और p ∤ a के लिए <b>a<sup>p−1</sup> ≡ 1 (mod p)</b>।</li>' +
      '<li><b>ऑयलर प्रमेय:</b> यदि gcd(a, n) = 1, तो <b>a<sup>φ(n)</sup> ≡ 1 (mod n)</b>।</li></ul>'
    ),
    importance: 'IOQM / INMO Core',
    examTags: ['IOQM', 'INMO', 'Olympiad']
  }, [
    [B('Euler Totient φ(n)', 'ऑयलर टोटिएंट φ(n)'), 'φ(n) = n ∏(1 − ' + F('1', 'p') + ')'],
    [B('Euler Modular Theorem', 'ऑयलर मॉड्यूलर प्रमेय'), 'a^φ(n) ≡ 1 (mod n), gcd(a,n)=1']
  ], [
    ['adv', 'Find the last two digits of 7^2026 (i.e. 7^2026 mod 100).', '7^2026 के अंतिम दो अंक (mod 100) ज्ञात करें।', 'φ(100) = 100(1−1/2)(1−1/5) = 40. Since gcd(7,100)=1, 7^40 ≡ 1 (mod 100). 2026 = 40×50 + 26, and 7^4 = 2401 ≡ 1 (mod 100), so 7^26 = (7^4)^6 · 7^2 ≡ 1 · 49 = 49.', 'φ(100) = 40 और 7^4 = 2401 ≡ 1 (mod 100), अतः 7^2026 ≡ 7^2 = 49।']
  ]);

  addTopic('maths-linear-inequalities', {
    id: 'oly-jensens-inequality',
    h: B('Olympiad: Jensen’s Inequality & Convexity', 'ओलंपियाड: जेनसन की असमिका एवं उत्तलता'),
    dg: 'oly_jensen',
    cap: B('For a convex curve (f″ ≥ 0), the midpoint of the chord lies above the curve', 'उत्तल वक्र (f″ ≥ 0) में जीवा का मध्यबिंदु हमेशा वक्र के ऊपर होता है'),
    body: B(
      '<p><b>Easy Idea:</b> Draw a U-shaped (convex) curve like x² or eˣ. A straight line connecting two points on the curve always stays <b>above</b> the curve! That visual fact is <b>Jensen’s Inequality</b>.</p>' +
      '<ul><li><b>Convex (f″(x) ≥ 0):</b> f((x₁ + x₂ + … + xₙ)/n) ≤ [f(x₁) + f(x₂) + … + f(xₙ)] / n.</li>' +
      '<li><b>Concave (f″(x) ≤ 0, like sin x on [0, π] or ln x):</b> Inequality flips (≥)!</li>' +
      '<li><b>Instant AM-GM Proof:</b> Apply Jensen to concave f(x) = ln x: ln((x₁+…+xₙ)/n) ≥ (ln x₁+…+ln xₙ)/n ⇒ AM ≥ GM!</li></ul>',
      '<p><b>आसान समझ:</b> U-आकार के उत्तल (convex) वक्र जैसे x² या eˣ पर दो बिंदुओं को जोड़ने वाली जीवा हमेशा वक्र से <b>ऊपर</b> रहती है—यही <b>जेनसन असमिका</b> है।</p>' +
      '<ul><li><b>उत्तल (f″ ≥ 0):</b> f((Σxᵢ)/n) ≤ (Σf(xᵢ))/n।</li>' +
      '<li><b>अवतल (f″ ≤ 0, जैसे sin x या ln x):</b> चिह्न पलट कर ≥ हो जाता है।</li></ul>'
    ),
    importance: 'IOQM / INMO',
    examTags: ['IOQM', 'INMO', 'JEE Advanced']
  }, [
    [B('Jensen (Convex f″ ≥ 0)', 'जेनसन (उत्तल f″ ≥ 0)'), 'f(' + F('Σxᵢ', 'n') + ') ≤ ' + F('Σf(xᵢ)', 'n')]
  ]);

  addTopic('physics-laws-of-motion', {
    id: 'oly-variable-mass-systems',
    h: B('Olympiad: Variable Mass Systems (Chain, Belt & Rocket Thrust)', 'ओलंपियाड: परिवर्ती द्रव्यमान तंत्र (चेन, कन्वेयर बेल्ट व रॉकेट)'),
    dg: 'oly_variable_mass',
    cap: B('General variable-mass equation: F_ext + v_rel (dm/dt) = m (dv/dt)', 'परिवर्ती द्रव्यमान का सामान्य समीकरण: F_ext + v_rel (dm/dt) = m (dv/dt)'),
    body: B(
      '<p><b>Easy Idea:</b> You cannot blindly write F = d(mv)/dt unless you define the system carefully! The exact universal equation for a system of instantaneous mass m is:</p>' +
      '<p><b>m (dv/dt) = F_ext + v_rel (dm/dt)</b>, where v_rel = v_incoming/outgoing − v_system.</p>' +
      '<ul><li><b>Sand falling onto a moving conveyor belt (constant v):</b> Here dv/dt = 0 and incoming sand has horizontal velocity 0, so v_rel = 0 − v = −v. Thus F_ext = v (dm/dt). Half of the power F·v = v²(dm/dt) goes into kinetic energy and half is lost as friction heat!</li>' +
      '<li><b>Chain falling onto a table:</b> Force on table = weight of resting part + thrust ρv² = 3λgx (three times the resting weight!).</li></ul>',
      '<p><b>आसान समझ:</b> परिवर्ती द्रव्यमान वाले प्रश्नों में सही सूत्र है: <b>m (dv/dt) = F_ext + v_rel (dm/dt)</b>, जहाँ v_rel सिस्टम के सापेक्ष आने/जाने वाले द्रव्यमान का वेग है।</p>' +
      '<ul><li><b>चलती कन्वेयर बेल्ट पर रेत गिरना (v नियत):</b> आवश्यक बाह्य बल F_ext = v (dm/dt)। कुल शक्ति F·v का आधा भाग गतिज ऊर्जा में और आधा घर्षण ऊष्मा में जाता है।</li>' +
      '<li><b>मेज़ पर गिरती चेन:</b> मेज़ पर लगने वाला कुल बल = रखी हुई चेन का भार + आवेग बल = 3λgx।</li></ul>'
    ),
    importance: 'JEE Adv / NSEP / INPhO',
    examTags: ['INPhO', 'JEE Advanced']
  }, [
    [B('Variable Mass Equation', 'परिवर्ती द्रव्यमान समीकरण'), 'm ' + F('dv', 'dt') + ' = F_ext + v_rel ' + F('dm', 'dt')]
  ]);

  addTopic('physics-gravitation', {
    id: 'oly-gauss-law-gravitation',
    h: B('Olympiad: Gauss’s Law for Gravitation & Earth Tunnel SHM', 'ओलंपियाड: गुरुत्वाकर्षण का गॉस नियम एवं पृथ्वी सुरंग SHM'),
    dg: 'oly_gauss_grav',
    cap: B('Gravitational flux ∮ g·dA = −4πG M_enc solves asymmetric shells & cavities instantly', 'गॉस नियम ∮ g·dA = −4πG M_enc से खोखले गोले व गुहा के प्रश्न आसानी से हल होते हैं'),
    body: B(
      '<p><b>Easy Idea:</b> Just like Gauss’s Law in electrostatics (replacing 1/ε₀ with −4πG), gravitational flux through any closed surface is <b>∮ g · dA = −4πG M_enclosed</b>.</p>' +
      '<ul><li><b>Solid Sphere Cavity Trick:</b> Treat a sphere with an off-center spherical cavity as (+ρ complete sphere) + (−ρ small sphere). Inside the cavity, g is <b>uniform</b>: g_cavity = (4/3)πGρ · OO′!</li>' +
      '<li><b>Any Straight Tunnel Through Earth:</b> Along a chord tunnel at distance x from center, restoring force is −(GMm/R³)x, giving <b>T = 2π√(R/g) ≈ 84.6 min</b> regardless of tunnel angle!</li></ul>',
      '<p><b>आसान समझ:</b> स्थिरवैद्युतिकी के गॉस नियम की तरह गुरुत्वाकर्षण के लिए <b>∮ g · dA = −4πG M_enclosed</b> होता है।</p>' +
      '<ul><li><b>गुहा (Cavity) ट्रिक:</b> असमान गुहा को (+ρ पूरा गोला) + (−ρ छोटी गुहा) मानकर हल करें; गुहा के भीतर g एकसमान रहता है।</li>' +
      '<li><b>पृथ्वी में कोई भी सीधी सुरंग:</b> आवर्तकाल हमेशा <b>T = 2π√(R/g) ≈ 84.6 मिनट</b> होता है।</li></ul>'
    ),
    importance: 'NSEP / INPhO / JEE Adv',
    examTags: ['INPhO', 'JEE Advanced']
  }, [
    [B('Gauss Law (Gravity)', 'गुरुत्वीय गॉस नियम'), '∮ g · dA = −4πG M_enc'],
    [B('Earth Tunnel Period', 'पृथ्वी सुरंग आवर्तकाल'), 'T = 2π√(' + F('R', 'g') + ') ≈ 84.6 min']
  ]);

  addTopic('physics-thermodynamics', {
    id: 'oly-clausius-inequality',
    h: B('Olympiad: Clausius Inequality & Entropy Principle', 'ओलंपियाड: क्लॉसियस असमिका एवं एन्ट्रॉपी सिद्धांत'),
    dg: 'oly_clausius',
    cap: B('For every cyclic process, ∮ dQ/T ≤ 0 (equality holds only for reversible cycles)', 'प्रत्येक चक्रीय प्रक्रम में ∮ dQ/T ≤ 0 (बराबर केवल उत्क्रमणीय चक्र में)'),
    body: B(
      '<p><b>Easy Idea:</b> Why can’t any heat engine beat Carnot’s efficiency? Because for any closed cycle, <b>∮ dQ / T ≤ 0</b> (Clausius Inequality), where T is the boundary temperature at which heat dQ enters.</p>' +
      '<ul><li>If <b>∮ dQ/T = 0</b> → Cycle is <b>reversible</b> (defines state function Entropy dS = dQ_rev / T).</li>' +
      '<li>If <b>∮ dQ/T &lt; 0</b> → Cycle is <b>irreversible</b> (real-world engine).</li>' +
      '<li>If <b>∮ dQ/T &gt; 0</b> → <b>Impossible</b> (violates 2nd Law of Thermodynamics!).</li></ul>',
      '<p><b>आसान समझ:</b> किसी भी चक्रीय प्रक्रम के लिए <b>∮ dQ / T ≤ 0</b> होता है—यही <b>क्लॉसियस असमिका</b> है।</p>' +
      '<ul><li><b>= 0:</b> उत्क्रमणीय (Reversible), यहीं से एन्ट्रॉपी dS = dQ_rev/T परिभाषित होती है।</li>' +
      '<li><b>&lt; 0:</b> अनुत्क्रमणीय (Irreversible वास्तविक प्रक्रम)।</li>' +
      '<li><b>&gt; 0:</b> असंभव (ऊष्मागतिकी के द्वितीय नियम का उल्लंघन)।</li></ul>'
    ),
    importance: 'INPhO / JEE Adv',
    examTags: ['INPhO', 'JEE Advanced']
  }, [
    [B('Clausius Inequality', 'क्लॉसियस असमिका'), '∮ ' + F('dQ', 'T') + ' ≤ 0']
  ]);

  addTopic('physics-electromagnetic-waves', {
    id: 'oly-poynting-vector',
    h: B('Olympiad: Poynting Vector & Electromagnetic Energy Flow', 'ओलंपियाड: पॉयन्टिंग सदिश एवं वैद्युतचुंबकीय ऊर्जा प्रवाह'),
    dg: 'oly_poynting',
    cap: B('S = (E × B)/μ₀ gives both the direction and power-per-unit-area of an EM wave', 'S = (E × B)/μ₀ तरंग की दिशा और प्रति एकांक क्षेत्रफल शक्ति बताता है'),
    body: B(
      '<p><b>Easy Idea:</b> An electromagnetic wave carries energy and momentum. The <b>Poynting Vector S = (E × B) / μ₀</b> (units: W/m²) points in the wave’s direction of propagation and measures instantaneous power per unit area.</p>' +
      '<ul><li><b>Average Intensity:</b> I = ⟨S⟩ = E₀ B₀ / (2μ₀) = ½ c ε₀ E₀².</li>' +
      '<li><b>Radiation Pressure:</b> P = I/c (complete absorption) and P = 2I/c (perfect reflection).</li>' +
      '<li><b>Curiosity Check:</b> Even in a DC resistor wire, energy enters sideways from the electric & magnetic fields outside the wire via S!</li></ul>',
      '<p><b>आसान समझ:</b> <b>पॉयन्टिंग सदिश S = (E × B) / μ₀</b> (मात्रक: W/m²) यह बताता है कि वैद्युतचुंबकीय ऊर्जा किस दिशा में और कितनी तीव्रता से बह रही है।</p>' +
      '<ul><li><b>औसत तीव्रता:</b> I = ⟨S⟩ = E₀B₀ / (2μ₀) = ½ c ε₀ E₀²।</li>' +
      '<li><b>विकिरण दाब:</b> पूर्ण अवशोषण पर P = I/c तथा पूर्ण परावर्तन पर P = 2I/c।</li></ul>'
    ),
    importance: 'INPhO / JEE Adv',
    examTags: ['INPhO', 'JEE Advanced']
  }, [
    [B('Poynting Vector', 'पॉयन्टिंग सदिश'), 'S = ' + F('E × B', 'μ₀') + ' ,  I = ' + F('E₀B₀', '2μ₀')]
  ]);

  addTopic('chemistry-coordination-compounds', {
    id: 'oly-jahn-teller-distortion',
    h: B('Olympiad: Jahn–Teller Distortion in Coordination Complexes', 'ओलंपियाड: उपसहसंयोजन यौगिकों में यान-टेलर विरूपण'),
    dg: 'oly_jahn_teller',
    cap: B('Unequally filled e_g orbitals (like Cu²⁺ d⁹) split further, making axial bonds longer', 'असमान भरे e_g कक्षक (जैसे Cu²⁺ d⁹) विभाजित होकर अक्षीय बंध लंबा करते हैं'),
    body: B(
      '<p><b>Easy Idea:</b> Any non-linear molecule with a <b>degenerate (unequally filled) electronic ground state</b> distorts its geometry to lower its energy. In octahedral complexes, this is strongest when the <b>e_g orbitals</b> (pointing directly at ligands!) are unequally occupied.</p>' +
      '<ul><li><b>Strongest Cases:</b> <b>d⁹</b> (e.g., [Cu(H₂O)₆]²⁺: t₂g⁶ e_g³), <b>high-spin d⁴</b> (Cr²⁺, Mn³⁺: t₂g³ e_g¹), and <b>low-spin d⁷</b> (t₂g⁶ e_g¹).</li>' +
      '<li><b>z-out Elongation:</b> Placing 2 electrons in d_{z²} and 1 in d_{x²−y²} repels axial ligands more → <b>2 axial bonds become longer</b> and 4 equatorial bonds stay shorter!</li></ul>',
      '<p><b>आसान समझ:</b> जब अष्टफलकीय संकुल में <b>e_g कक्षक असमान रूप से भरे</b> हों (जैसे Cu²⁺ d⁹ या उच्च-चक्रण d⁴), तो ऊर्जा कम करने के लिए ज्यामिति थोड़ा मुड़/खिंच जाती है—इसे <b>यान-टेलर विरूपण</b> कहते हैं।</p>' +
      '<ul><li><b>प्रमुख उदाहरण:</b> [Cu(H₂O)₆]²⁺ (d⁹) में 2 अक्षीय बंध (z-अक्ष) लंबे और 4 विषुवतीय बंध छोटे हो जाते हैं।</li></ul>'
    ),
    importance: 'NSEC / INChO / JEE Adv',
    examTags: ['INChO', 'JEE Advanced']
  }, [
    [B('Strong Jahn–Teller', 'प्रबल यान–टेलर'), 'd⁹ (Cu²⁺), HS d⁴ (Cr²⁺), LS d⁷']
  ]);

  addTopic('chemistry-hydrocarbons', {
    id: 'oly-pericyclic-woodward-hoffmann',
    h: B('Olympiad: Pericyclic Reactions & Woodward–Hoffmann Rules', 'ओलंपियाड: पेरिसाइक्लिक अभिक्रियाएँ एवं वुडवर्ड–हॉफमैन नियम'),
    dg: 'oly_pericyclic',
    cap: B('Concerted cyclic transition states governed by HOMO–LUMO orbital symmetry', 'HOMO–LUMO कक्षक सममिति से नियंत्रित चक्रीय संक्रमण अवस्था'),
    body: B(
      '<p><b>Easy Idea:</b> Pericyclic reactions happen in <b>one concerted step</b> through a cyclic ring of electrons—no carbocation, no carbanion, no free radical! Whether a reaction works by heating (<b>Δ</b>) or light (<b>hν</b>) depends on the number of π-electrons.</p>' +
      '<ul><li><b>Electrocyclic Ring Closure/Opening:</b><br>• <b>4n π electrons</b> (e.g., 1,3-butadiene): Thermal (Δ) → <b>Conrotatory</b>; Photochemical (hν) → <b>Disrotatory</b>.<br>• <b>4n + 2 π electrons</b> (e.g., 1,3,5-hexatriene): Thermal (Δ) → <b>Disrotatory</b>; Photochemical (hν) → <b>Conrotatory</b>.</li>' +
      '<li><b>Diels–Alder [4+2] Cycloaddition:</b> A 4π diene + 2π dienophile react smoothly under <b>heat (Δ)</b> via suprafacial HOMO–LUMO overlap to form a 6-membered ring (endo product favoured kinetically).</li></ul>',
      '<p><b>आसान समझ:</b> पेरिसाइक्लिक अभिक्रियाएँ बिना किसी मध्यवर्ती (कार्बधनायन/मुक्त मूलक) के <b>एक ही चक्रीय पद</b> में होती हैं।</p>' +
      '<ul><li><b>इलेक्ट्रोसाइक्लिक नियम:</b> 4n π इलेक्ट्रॉन में ऊष्मा (Δ) पर <b>Conrotatory</b> व प्रकाश (hν) पर <b>Disrotatory</b>; जबकि (4n+2) π में ऊष्मा (Δ) पर <b>Disrotatory</b> व प्रकाश (hν) पर <b>Conrotatory</b> होता है।</li>' +
      '<li><b>डील्स–ऐल्डर [4+2]:</b> 4π डाइईन + 2π डाइईनोफाइल ऊष्मा (Δ) में जुड़कर 6-सदस्यीय वलय बनाते हैं।</li></ul>'
    ),
    importance: 'NSEC / INChO',
    examTags: ['INChO', 'Olympiad']
  }, [
    [B('Woodward–Hoffmann', 'वुडवर्ड–हॉफमैन नियम'), '4n (Δ: Con, hν: Dis) | 4n+2 (Δ: Dis, hν: Con)']
  ]);
})();
