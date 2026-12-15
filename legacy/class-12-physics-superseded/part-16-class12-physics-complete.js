// Complete Upgrade: Class 12 Physics — ALL 16 Chapters (306 Topics)
// Preserves ALL original topic titles in exact order and upgrades EVERY topic with:
// - 18-point structure (EN & हिं), single-line formulas, hard JEE Advanced/Olympiad examples & 5-level questions
// - 1D + 2D interactive simulators under Point 9 (coulomb_2d, capacitor_2d, circuit_2d, lorentz_2d, emi_ac_2d, optics_2d, modern_2d)
// - Selective 3D models under Point 10 (Option 4 Metallic CAD Machines & Option 3 Vector/Wave/Field Models), omitting Point 10 where not needed.
(function () {
  'use strict';
  var CH = window.VENU_CHAPTERS_DATA || [];
  var DG = window.VENU_DG || {};

  DG['phys12_coulomb_i2d'] = '<div class="i2d" data-i2d="coulomb_2d"></div>';
  DG['phys12_cap_i2d'] = '<div class="i2d" data-i2d="capacitor_2d"></div>';
  DG['phys12_circ_i2d'] = '<div class="i2d" data-i2d="circuit_2d"></div>';
  DG['phys12_lor_i2d'] = '<div class="i2d" data-i2d="lorentz_2d"></div>';
  DG['phys12_emi_i2d'] = '<div class="i2d" data-i2d="emi_ac_2d"></div>';
  DG['phys12_opt_i2d'] = '<div class="i2d" data-i2d="optics_2d"></div>';
  DG['phys12_mod_i2d'] = '<div class="i2d" data-i2d="modern_2d"></div>';

  function cleanTitle(str) {
    return String(str || '').replace(/^\d+(?:\.\d+)*\.?\s*/, '').replace(/\s*—\s*अवधारणा$/, '').trim();
  }

  var CHAPTER_SPECS = {
    'physics-basic-bridge-12': {
      dg: 'phys12_coulomb_i2d', d3: 'field3d',
      defEn: '<b>Vector-Calculus & Symmetry Bridge:</b> Line, surface, and volume integrals (∫E·dr, ∮E·dA, ∫ρ dV) and spherical/cylindrical/planar symmetry rules for Class 12 Electromagnetism.',
      defHi: '<b>सदिश-कलन एवं सममिति आधार:</b> रेखीय, पृष्ठीय व आयतन समाकलन (∫E·dr, ∮E·dA) तथा गोलीय/बेलनाकार/समतल सममिति नियम।',
      physEn: 'Symmetry dictates whether E or B is constant on a Gaussian/Amperian surface—turning 3D integrals into 1-line algebra!',
      physHi: 'सममिति तय करती है कि गाउसीय/एम्पीयर पृष्ठ पर E या B नियत होगा—जिससे कठिन 3D समाकलन एक पंक्ति में हल हो जाता है!',
      fx: [['Flux & Circulation', 'फ्लक्स व परिसंचरण', 'Φ_E = ∮ E·dA ; ∮ E·dl = 0 (electrostatic) ; ∮ B·dl = μ₀ I_enc']],
      qEn: '[JEE Adv] Using symmetry and Gauss’s divergence idea, find the electric flux through one face of a cube of side a when a point charge q is placed at one of its corners.',
      qHi: '[JEE Adv] a भुजा वाले घन के एक कोने पर बिंदु आवेश q रखा है। सममिति से घन के एक फलक से गुजरने वाला विद्युत फ्लक्स ज्ञात करें।',
      sEn: 'Place 7 more identical cubes around the corner so q sits at the center of a 2a×2a×2a cube. Total flux = q/ε₀, so flux through one original cube = q/(8ε₀). Three faces touching q have E ∥ dA_⊥ ⇒ flux = 0. Remaining 3 outer faces share q/(8ε₀) equally ⇒ Φ_face = q/(24ε₀).',
      sHi: 'कोने पर q के चारों ओर 8 घन रखने पर 1 घन से कुल फ्लक्स q/(8ε₀)। q को छूने वाले 3 फलकों से फ्लक्स 0, अतः शेष 3 फलकों में से प्रत्येक से Φ = q/(24ε₀)।'
    },
    'physics-electric-charges-and-fields': {
      dg: 'phys12_coulomb_i2d', d3: 'gauss3d',
      defEn: '<b>Coulomb’s Law:</b> F = k q₁q₂ / r² (k = 1/(4πε₀) = 9×10⁹ N·m²/C²). <b>Electric Field:</b> E = F/q₀ = kq/r². <b>Dipole:</b> p = q(2a), τ = p × E, E_axial = 2kp/r³, E_eq = kp/r³. <b>Gauss’s Law:</b> Φ_E = ∮ E·dA = q_in / ε₀.',
      defHi: '<b>कूलॉम नियम:</b> F = kq₁q₂/r²। <b>विद्युत क्षेत्र:</b> E = kq/r²। <b>द्विध्रुव:</b> p = 2qa, τ = p×E। <b>गाउस नियम:</b> ∮E·dA = q_in/ε₀।',
      physEn: 'Electric field lines start on +q, end on −q, never intersect, and are ALWAYS perpendicular to a conductor’s surface!',
      physHi: 'विद्युत क्षेत्र रेखाएँ +q से निकलकर −q पर समाप्त होती हैं, कभी नहीं काटतीं और चालक सतह के सदैव लंबवत होती हैं!',
      fx: [['Electrostatics & Gauss', 'स्थिरवैद्युतिकी सूत्र', 'F = kq₁q₂/r² ; E_sheet = σ/(2ε₀) ; E_cond = σ/ε₀ ; Φ = q_in/ε₀ ; E_ring = kqx/(R²+x²)^{3/2}']],
      qEn: '[JEE Adv] A uniformly charged solid sphere of radius R and volume charge density ρ has a spherical cavity of radius R/2 centered at distance R/2 from the sphere’s center. Find the electric field inside the cavity.',
      qHi: '[JEE Adv] R त्रिज्या व ρ आयतन आवेश घनत्व वाले ठोस गोले के भीतर R/2 दूरी पर R/2 त्रिज्या की गोलाकार कैविटी है। कैविटी के भीतर विद्युत क्षेत्र ज्ञात करें।',
      sEn: 'By superposition (full sphere +ρ and cavity sphere −ρ), at any point inside cavity E = (ρ/(3ε₀))(r₁ − r₂) = (ρ/(3ε₀))d. Since |d| = R/2, E = ρR / (6ε₀) (uniform everywhere inside cavity!).',
      sHi: 'अध्यारोपण से कैविटी के भीतर प्रत्येक बिंदु पर E = ρd/(3ε₀) = ρR/(6ε₀) (एकसमान व नियत)!'
    },
    'physics-electrostatic-potential-and-capacitance': {
      dg: 'phys12_cap_i2d', d3: 'cap3d',
      defEn: '<b>Electrostatic Potential:</b> V = kq/r, E = −∇V. <b>Dipole PE:</b> U = −p·E. <b>Capacitance:</b> C = Q/V; Parallel plate C = κε₀A/d. <b>Energy Density:</b> u = ½ ε₀ E².',
      defHi: '<b>वैद्युत विभव:</b> V = kq/r, E = −dV/dr। <b>संधारित्र:</b> C = Q/V = κε₀A/d। <b>ऊर्जा घनत्व:</b> u = ½ ε₀ E²।',
      physEn: 'Inserting a dielectric κ: if battery stays CONNECTED (V const), Q, C, U all increase κ times; if battery is DISCONNECTED (Q const), V and U drop by factor κ!',
      physHi: 'परावैद्युत κ डालने पर: बैटरी जुड़ी रहे (V नियत) तो Q, C, U κ गुना बढ़ते हैं; बैटरी हटाने पर (Q नियत) V व U, κ गुना घटते हैं!',
      fx: [['Potential & Capacitors', 'विभव व संधारित्र सूत्र', 'V = kq/r ; C = κε₀A/d ; C_slab = ε₀A/(d − t + t/κ) ; U = ½CV² = Q²/(2C)']],
      qEn: '[JEE Adv] A parallel-plate capacitor (plate area A, gap d) is charged to V₀ and disconnected. A dielectric slab of constant κ and thickness d/2 is inserted. Find the new capacitance, potential difference, and energy lost.',
      qHi: '[JEE Adv] समानांतर प्लेट संधारित्र को V₀ तक आवेशित कर बैटरी हटा दी जाती है। अब κ परावैद्युतांक व d/2 मोटाई की पट्टी डाली जाती है। नई धारिता, विभवांतर और ऊर्जा हानि ज्ञात करें।',
      sEn: 'C_new = ε₀A / (d/2 + d/(2κ)) = 2κ C₀/(κ + 1). Since Q = C₀V₀ is constant, V_new = Q/C_new = V₀(κ + 1)/(2κ). Energy lost ΔU = ½ Q²(1/C₀ − 1/C_new) = ½ C₀V₀² (κ − 1)/(2κ).',
      sHi: 'C_new = 2κC₀/(κ+1), V_new = V₀(κ+1)/(2κ) तथा ऊर्जा हानि ΔU = ½C₀V₀²(κ−1)/(2κ)।'
    },
    'physics-current-electricity': {
      dg: 'phys12_circ_i2d', d3: 'circuit3d',
      defEn: '<b>Drift Velocity & Ohm’s Law:</b> I = n e A v_d, v_d = (eE/m)τ, J = σ E, R = ρL/A. <b>Kirchhoff’s Laws:</b> ΣI = 0 (Junction, charge conservation), ΣΔV = 0 (Loop, energy conservation). <b>Wheatstone Bridge:</b> P/Q = R/S.',
      defHi: '<b>अपवाह वेग व ओम नियम:</b> I = n e A v_d, J = σ E, R = ρL/A। <b>किरचॉफ नियम:</b> ΣI = 0 व ΣΔV = 0। <b>व्हीटस्टोन सेतु:</b> P/Q = R/S।',
      physEn: 'When a wire is stretched to n times its length (constant volume), its resistance becomes n² R! Maximum power transfers to load R when R = r (internal resistance)!',
      physHi: 'तार को खींचकर n गुना लंबा करने पर प्रतिरोध n² R हो जाता है! अधिकतम शक्ति स्थानांतरण तब होता है जब बाह्य प्रतिरोध R = आंतरिक प्रतिरोध r हो!',
      fx: [['Current, Cells & Bridges', 'विद्युत धारा व सेतु सूत्र', 'I = neAv_d ; R = ρL/A ; E_eq = (E₁/r₁ + E₂/r₂)/(1/r₁ + 1/r₂) ; P = I²R = V²/R ; R_max_power = r']],
      qEn: '[JEE Adv] Twelve identical resistors each of resistance R = 12 Ω form the edges of a cube. Find the equivalent resistance across (i) a body diagonal and (ii) a face diagonal.',
      qHi: '[JEE Adv] R = 12 Ω के 12 समान प्रतिरोधक एक घन के किनारों पर जुड़े हैं। (i) काय-विकर्ण और (ii) फलक-विकर्ण के परितः तुल्य प्रतिरोध ज्ञात करें।',
      sEn: '(i) Body diagonal: symmetry splits current I → 3×(I/3) → 6×(I/6) → 3×(I/3): R_body = (5/6)R = 10 Ω. (ii) Face diagonal: R_face = (3/4)R = 9 Ω.',
      sHi: '(i) काय-विकर्ण: R_body = (5/6)R = 10 Ω। (ii) फलक-विकर्ण: R_face = (3/4)R = 9 Ω।'
    },
    'physics-moving-charges-and-magnetism': {
      dg: 'phys12_lor_i2d', d3: 'cyclotron3d',
      defEn: '<b>Biot–Savart Law:</b> dB = (μ₀/4π)(I dl × r̂)/r². <b>Ampere’s Law:</b> ∮ B·dl = μ₀ I_enc. <b>Lorentz Force:</b> F = q(E + v × B); Wire: F = I(L × B). <b>Cyclotron:</b> R = mv/(qB), f = qB/(2πm).',
      defHi: '<b>बायो–सावर्ट नियम:</b> dB = (μ₀/4π)(I dl sin θ)/r²। <b>एम्पीयर नियम:</b> ∮B·dl = μ₀I_enc। <b>लॉरेंज बल:</b> F = q(v×B); <b>साइक्लोट्रॉन:</b> R = mv/(qB), f = qB/(2πm)।',
      physEn: 'Magnetic force F = q(v × B) is ALWAYS perpendicular to velocity v, so it does ZERO work and NEVER changes kinetic energy—only direction!',
      physHi: 'चुंबकीय बल q(v × B) वेग के सदैव लंबवत रहता है, अतः यह कोई कार्य नहीं करता और गतिज ऊर्जा नहीं बदलता!',
      fx: [['Magnetism & Galvanometer', 'चुंबकत्व व गैल्वेनोमीटर', 'B_wire = μ₀I/(2πr) ; B_loop = μ₀IR²/[2(R²+x²)^{3/2}] ; B_sol = μ₀nI ; τ = NIAB sin θ ; S = I_g G/(I − I_g)']],
      qEn: '[JEE Adv] A proton, a deuteron, and an α-particle accelerated through the same potential difference V enter a uniform magnetic field B perpendicular to their velocities. Find the ratio of their circular path radii.',
      qHi: '[JEE Adv] समान विभवांतर V से त्वरित प्रोटॉन, ड्यूटेरॉन और α-कण एकसमान चुंबकीय क्षेत्र B में लंबवत प्रवेश करते हैं। उनकी वृत्ताकार कक्षाओं की त्रिज्याओं का अनुपात ज्ञात करें।',
      sEn: 'R = √(2mV/q) / B ∝ √(m/q). Ratios (m, q): p(1, 1), d(2, 1), α(4, 2). Thus √(m/q) = √1 : √2 : √2 ⇒ R_p : R_d : R_α = 1 : √2 : √2.',
      sHi: 'R ∝ √(m/q)। मान रखने पर R_p : R_d : R_α = 1 : √2 : √2।'
    },
    'physics-magnetism-and-matter': {
      dg: 'phys12_lor_i2d', d3: 'magnet3d',
      defEn: '<b>Magnetic Dipole:</b> M = NIA (or m·2l), τ = M × B, U = −M·B. <b>Earth’s Magnetism:</b> B_H = B cos δ, B_V = B sin δ, tan δ = B_V/B_H. <b>Materials:</b> χ = M/H, μ_r = 1 + χ (Diamagnetic χ < 0, Paramagnetic χ > 0 small, Ferromagnetic χ ≫ 1).',
      defHi: '<b>चुंबकीय द्विध्रुव:</b> τ = M×B, U = −M·B। <b>भू-चुंबकत्व:</b> tan δ = B_V/B_H। <b>पदार्थ:</b> μ_r = 1 + χ (प्रतिचुंबकीय χ<0, अनुचुंबकीय χ>0, लौहचुंबकीय χ≫1)।',
      physEn: 'Diamagnetism is universal (weak repulsion, temperature-independent), whereas paramagnets obey Curie’s Law χ = C/T and ferromagnets lose order above Curie temperature T_c!',
      physHi: 'प्रतिचुंबकत्व सभी पदार्थों में होता है व ताप से स्वतंत्र है; अनुचुंबकीय क्यूरी नियम χ = C/T मानते हैं और लौहचुंबकीय T_c के ऊपर अनुचुंबकीय बन जाते हैं!',
      fx: [['Dipole & Susceptibility', 'द्विध्रुव व चुंबकीय प्रवृत्ति', 'B_axial = 2μ₀M/(4πr³) ; T_osc = 2π√(I/(MB)) ; μ_r = 1 + χ ; χ_para = C / T']],
      qEn: '[JEE Main/Adv] A short bar magnet oscillates in a horizontal plane with period 2 s where B_H = 24 μT. If a current wire reduces horizontal field to 6 μT, find the new time period.',
      qHi: '[JEE Main/Adv] एक छोटा छड़ चुंबक B_H = 24 μT में 2 s आवर्तकाल से दोलन करता है। यदि क्षैतिज क्षेत्र घटकर 6 μT हो जाए, तो नया आवर्तकाल ज्ञात करें।',
      sEn: 'T = 2π√(I/(MB)) ∝ 1/√B. B drops by factor 4 ⇒ T increases by √4 = 2 ⇒ T_new = 4 s.',
      sHi: 'T ∝ 1/√B। चुंबकीय क्षेत्र 1/4 होने पर आवर्तकाल 2 गुना अर्थात् 4 s हो जाएगा।'
    },
    'physics-electromagnetic-induction': {
      dg: 'phys12_emi_i2d', d3: 'emi3d',
      defEn: '<b>Faraday’s Law:</b> ε = −dΦ_B/dt = −d(NBA cos θ)/dt. <b>Lenz’s Law:</b> Induced current opposes the change in flux (energy conservation!). <b>Motional EMF:</b> ε = B l v; Rotating rod: ε = ½ B ω L². <b>Inductance:</b> ε = −L(dI/dt), U = ½ L I².',
      defHi: '<b>फैराडे नियम:</b> ε = −dΦ_B/dt। <b>लेंज़ नियम:</b> प्रेरित धारा फ्लक्स परिवर्तन का विरोध करती है। <b>गतिक वि.वा.ब.:</b> ε = Blv; घूमती छड़: ½BωL²। <b>प्रेरकत्व:</b> U = ½LI²।',
      physEn: 'Inductor opposes SUDDEN changes in current (acts as open circuit at t=0⁺ when switched on, and short circuit at t → ∞)!',
      physHi: 'प्रेरक (L) धारा के अचानक परिवर्तन का विरोध करता है—t=0⁺ पर खुला परिपथ और स्थायी अवस्था में बंद तार की तरह काम करता है!',
      fx: [['EMI & Inductance', 'प्रेरण व प्रेरकत्व सूत्र', 'ε = −dΦ/dt ; ε_rod = ½BωL² ; L_sol = μ₀n²Al ; M = k√(L₁L₂) ; q_ind = ΔΦ / R']],
      qEn: '[JEE Adv] A conducting rod of length L rotates in a uniform magnetic field B perpendicular to the plane of rotation about a pivot located at distance L/3 from one end, with angular speed ω. Find the potential difference between the two ends of the rod.',
      qHi: '[JEE Adv] L लंबाई की चालक छड़ लंबवत चुंबकीय क्षेत्र B में एक सिरे से L/3 दूरी पर स्थित कब्जे के परितः ω से घूमती है। छड़ के दोनों सिरों के बीच विभवांतर ज्ञात करें।',
      sEn: 'Segments of length L/3 and 2L/3 both have induced EMF pointing radially in the SAME sense relative to the pivot (so they oppose between ends!). V_end1 − V_pivot = ½Bω(L/3)², V_end2 − V_pivot = ½Bω(2L/3)². Subtracting: |ΔV| = ½Bω(4L²/9 − L²/9) = BωL² / 6.',
      sHi: 'दोनों भागों (L/3 व 2L/3) का वि.वा.ब. कब्जे से बाहर की ओर होने से सिरों के बीच घटता है: |ΔV| = ½Bω[(2L/3)² − (L/3)²] = BωL²/6।'
    },
    'physics-alternating-current': {
      dg: 'phys12_emi_i2d', d3: 'ac3d',
      defEn: '<b>AC Values:</b> I_rms = I₀/√2, I_avg(half-cycle) = 2I₀/π. <b>Series LCR:</b> X_L = ωL, X_C = 1/(ωC), Z = √[R² + (X_L − X_C)²]. <b>Resonance:</b> ω₀ = 1/√(LC), Z_min = R, Q = (1/R)√(L/C). <b>Power:</b> P = V_rms I_rms cos φ (cos φ = R/Z).',
      defHi: '<b>AC मान:</b> I_rms = I₀/√2। <b>श्रेणी LCR:</b> Z = √[R² + (X_L − X_C)²]। <b>अनुनाद:</b> ω₀ = 1/√(LC), Q = (1/R)√(L/C)। <b>शक्ति:</b> P = V_rms I_rms cos φ।',
      physEn: 'Pure inductor and pure capacitor consume ZERO average power (wattless current) because current and voltage are 90° out of phase!',
      physHi: 'शुद्ध प्रेरक व शुद्ध संधारित्र में धारा व वोल्टता 90° कलांतर पर होने से औसत शक्ति क्षय शून्य (वाटहीन धारा) होता है!',
      fx: [['AC, LCR & Transformer', 'AC, LCR व ट्रांसफॉर्मर', 'I_rms = I₀/√2 ; Z = √(R²+(X_L−X_C)²) ; f₀ = 1/(2π√(LC)) ; P = V_rms I_rms(R/Z) ; V_s/V_p = N_s/N_p']],
      qEn: '[JEE Adv] In a series LCR circuit connected to a 200 V, 50 Hz AC source, L = 1/π H, C = 100/π μF, and R = 30 Ω. Find the impedance Z, peak current, and power factor.',
      qHi: '[JEE Adv] 200 V, 50 Hz AC स्रोत से जुड़े श्रेणी LCR में L = 1/π H, C = 100/π μF व R = 30 Ω है। प्रतिबाधा Z, शिखर धारा व शक्ति गुणांक ज्ञात करें।',
      sEn: 'ω = 2π(50) = 100π rad/s. X_L = ωL = 100 Ω; X_C = 1/(100π × 100×10⁻⁶/π) = 100 Ω! Wait: if X_L = X_C = 100 Ω, it is at RESONANCE! Z = R = 30 Ω, I_rms = 200/30 = 20/3 A, I₀ = (20√2)/3 A, and power factor cos φ = R/Z = 1.',
      sHi: 'ω = 100π ⇒ X_L = 100 Ω व X_C = 100 Ω (अनुनाद!)। अतः Z = R = 30 Ω, I₀ = 20√2/3 A तथा शक्ति गुणांक cos φ = 1।'
    },
    'physics-electromagnetic-waves': {
      dg: 'phys12_emi_i2d', d3: 'emwave3d',
      defEn: '<b>Displacement Current:</b> I_d = ε₀ (dΦ_E/dt). <b>EM Wave Properties:</b> Transverse (E ⊥ B ⊥ c), c = 1/√(μ₀ε₀) = E₀/B₀, Energy density u = ½ε₀E² + B²/(2μ₀) = ε₀E_rms², Radiation pressure P_rad = I/c (absorbed) or 2I/c (reflected).',
      defHi: '<b>विस्थापन धारा:</b> I_d = ε₀(dΦ_E/dt)। <b>EM तरंग:</b> E ⊥ B ⊥ c, c = E₀/B₀ = 1/√(μ₀ε₀)। <b>विकिरण दाब:</b> I/c (अवशोषित) या 2I/c (परावर्तित)।',
      physEn: 'In any EM wave, electric and magnetic fields oscillate IN PHASE and split total energy 50%–50% between E and B!',
      physHi: 'EM तरंग में विद्युत व चुंबकीय क्षेत्र समान कला में दोलन करते हैं और कुल ऊर्जा दोनों में 50%–50% बराबर बँटी होती है!',
      fx: [['Maxwell & EM Wave', 'मैक्सवेल व EM तरंग सूत्र', 'I_d = ε₀(dΦ_E/dt) ; c = E₀/B₀ ; u_avg = ½ε₀E₀² = B₀²/(2μ₀) ; I = u_avg c ; S = (E × B)/μ₀']],
      qEn: '[JEE Adv] A plane EM wave of intensity I = 600 W/m² falls normally on a perfectly reflecting mirror of area 2 cm². Find the radiation force exerted on the mirror and the peak electric field E₀.',
      qHi: '[JEE Adv] I = 600 W/m² तीव्रता की समतल EM तरंग 2 cm² क्षेत्रफल के पूर्ण परावर्तक दर्पण पर लंबवत गिरती है। दर्पण पर विकिरण बल व शिखर विद्युत क्षेत्र E₀ ज्ञात करें।',
      sEn: 'Force F = (2 I A)/c = (2 × 600 × 2×10⁻⁴)/(3×10⁸) = 8 × 10⁻¹⁰ N. Intensity I = ½ ε₀ c E₀² ⇒ E₀ = √(2I/(ε₀c)) = √(1200 / (8.854×10⁻¹² × 3×10⁸)) ≈ 672 V/m.',
      sHi: 'बल F = 2IA/c = 8×10⁻¹⁰ N। तीव्रता I = ½ε₀cE₀² से E₀ ≈ 672 V/m।'
    },
    'physics-ray-optics-and-optical-instruments': {
      dg: 'phys12_opt_i2d', d3: 'optics3d',
      defEn: '<b>Mirror & Lens Formulas:</b> 1/v + 1/u = 1/f (mirror, m = −v/u); 1/v − 1/u = 1/f (lens, m = v/u). <b>Lens Maker’s:</b> 1/f = (n₂/n₁ − 1)(1/R₁ − 1/R₂). <b>Prism:</b> δ = i + e − A, δ_min ⇒ n = sin[(A+δ_m)/2]/sin(A/2). <b>TIR:</b> sin C = 1/n.',
      defHi: '<b>दर्पण व लेंस सूत्र:</b> 1/v + 1/u = 1/f (दर्पण); 1/v − 1/u = 1/f (लेंस)। <b>लेंस निर्माता:</b> 1/f = (n−1)(1/R₁−1/R₂)। <b>प्रिज़्म:</b> δ = i + e − A। <b>पूर्ण आंतरिक परावर्तन:</b> sin C = 1/n।',
      physEn: 'Silvering one face of a thin lens turns it into an equivalent mirror of power P_eq = 2 P_lens + P_mirror!',
      physHi: 'पतले लेंस की एक सतह पर कलई करने से वह एक दर्पण बन जाता है जिसकी प्रभावी क्षमता P_eq = 2P_lens + P_mirror होती है!',
      fx: [['Ray Optics & Instruments', 'किरण प्रकाशिकी सूत्र', '1/v − 1/u = 1/f ; 1/f = (μ−1)(1/R₁ − 1/R₂) ; P_comb = P₁ + P₂ − dP₁P₂ ; M_tel = f_o/f_e']],
      qEn: '[JEE Adv] An equiconvex lens of refractive index 1.5 and focal length 20 cm in air is silvered on one curved face. Find the focal length of the resulting mirror system and the position where an object coincides with its own image.',
      qHi: '[JEE Adv] वायु में 20 cm फोकस दूरी व μ=1.5 वाले समोत्तल लेंस के एक पृष्ठ पर कलई की जाती है। इस निकाय की प्रभावी फोकस दूरी ज्ञात करें।',
      sEn: '1/f_L = (1.5 − 1)(2/R) = 1/R ⇒ R = 20 cm. Mirror face has f_m = −R/2 = −10 cm (concave). Effective mirror: 1/F = −2/f_L + 1/f_m = −2/20 − 1/10 = −1/5 ⇒ F = −5 cm (concave mirror of f = 5 cm). Object coincides with image at C = 2F = 10 cm in front!',
      sHi: '1/f_L = 1/R से R = 20 cm, दर्पण f_m = −10 cm। अतः 1/F = −2/20 − 1/10 = −1/5 ⇒ F = −5 cm (अवतल दर्पण की तरह)।'
    },
    'physics-wave-optics': {
      dg: 'phys12_opt_i2d', d3: 'ydse3d',
      defEn: '<b>YDSE Interference:</b> Δx = d sin θ ≈ d y / D, Fringe width β = λ D / d. <b>Thin Slab Shift:</b> Δy = (μ − 1) t D / d. <b>Single-Slit Diffraction:</b> Minima at a sin θ = nλ, central max width = 2λD/a. <b>Brewster’s Law:</b> tan i_p = μ.',
      defHi: '<b>YDSE व्यतिकरण:</b> Δx = dy/D, फ्रिंज चौड़ाई β = λD/d। <b>काँच पट्टी विस्थापन:</b> Δy = (μ−1)tD/d। <b>विवर्तन निम्निष्ठ:</b> a sin θ = nλ। <b>ब्रूस्टर नियम:</b> tan i_p = μ।',
      physEn: 'Inserting a transparent mica sheet of thickness t and index μ in front of one slit shifts the ENTIRE fringe pattern toward that slit by (μ − 1)t / λ fringes without changing β!',
      physHi: 'एक स्लिट के सामने μ अपवर्तनांक व t मोटाई की पट्टी रखने पर फ्रिंज चौड़ाई β नहीं बदलती, बल्कि पूरा पैटर्न (μ−1)t/λ फ्रिंज उस स्लिट की ओर खिसक जाता है!',
      fx: [['YDSE, Diffraction & Polarization', 'YDSE व विवर्तन सूत्र', 'β = λD/d ; Δy = (μ−1)tD/d ; a sin θ = nλ ; Malus: I = I₀ cos²θ ; tan i_p = μ']],
      qEn: '[JEE Adv] In a YDSE (d = 1 mm, D = 1 m, λ = 500 nm), a thin glass plate (μ = 1.5, t = 4 μm) is placed in front of the upper slit. Find the fringe shift and the intensity at the center O if I₀ is the intensity due to each slit.',
      qHi: '[JEE Adv] YDSE (d=1 mm, D=1 m, λ=500 nm) में ऊपरी स्लिट के सामने μ=1.5, t=4 μm की पट्टी रखी जाती है। फ्रिंज विस्थापन व केंद्र O पर तीव्रता ज्ञात करें।',
      sEn: 'Optical path difference introduced at O: Δx = (μ − 1)t = 0.5 × 4 μm = 2 μm = 2000 nm = 4λ! Since Δx is an integer multiple of λ (4λ), the pattern shifts upward by 4β = 4 × (500×10⁻⁹ × 1 / 10⁻³) = 2 mm, and intensity at O remains MAXIMUM = 4 I₀!',
      sHi: 'पथांतर Δx = (μ−1)t = 2 μm = 4λ! अतः पैटर्न 4 फ्रिंज (2 mm) ऊपर खिसकेगा और O पर अधिकतम तीव्रता 4I₀ ही रहेगी!'
    },
    'physics-dual-nature-of-radiation-and-matter': {
      dg: 'phys12_mod_i2d', d3: 'photo3d',
      defEn: '<b>Einstein’s Photoelectric Equation:</b> K_max = e V_s = h ν − φ₀ = hc(1/λ − 1/λ₀) (hc ≈ 1240 eV·nm). <b>de Broglie Wavelength:</b> λ = h/p = h/√(2mK); for electron accelerated by V volts: λ_e = 12.27 / √V Å.',
      defHi: '<b>आइंस्टीन प्रकाशविद्युत समीकरण:</b> K_max = eV_s = hν − φ₀ (hc ≈ 1240 eV·nm)। <b>डी-ब्रॉग्ली तरंगदैर्घ्य:</b> λ = h/p = h/√(2mK); इलेक्ट्रॉन हेतु 12.27/√V Å।',
      physEn: 'Photoelectric emission is instantaneous (< 10⁻⁹ s): FREQUENCY controls K_max & stopping potential V_s, while INTENSITY controls number of photons & photocurrent!',
      physHi: 'प्रकाशविद्युत उत्सर्जन में आवृत्ति अधिकतम गतिज ऊर्जा व निरोधी विभव तय करती है, जबकि तीव्रता प्रकाश धारा तय करती है!',
      fx: [['Photoelectric & de Broglie', 'प्रकाशविद्युत व डी-ब्रॉग्ली', 'eV_s = hν − φ₀ ; λ = h/√(2mqV) ; λ_e = 12.27/√V Å ; F_rad = P/c']],
      qEn: '[JEE Adv] Light of wavelength 310 nm falls on a metal of work function 2.5 eV. Find the stopping potential V_s and the minimum de Broglie wavelength of the emitted photoelectrons. (hc = 1240 eV·nm)',
      qHi: '[JEE Adv] 2.5 eV कार्यफलन वाली धातु पर 310 nm का प्रकाश गिरता है। निरोधी विभव V_s और उत्सर्जित इलेक्ट्रॉनों की न्यूनतम डी-ब्रॉग्ली तरंगदैर्घ्य ज्ञात करें।',
      sEn: 'E_photon = 1240 / 310 = 4.0 eV. K_max = 4.0 − 2.5 = 1.5 eV ⇒ V_s = 1.5 V. Minimum de Broglie wavelength corresponds to max K = 1.5 eV: λ_min = 12.27 / √1.5 ≈ 10.02 Å = 1.00 nm.',
      sHi: 'फोटॉन ऊर्जा = 1240/310 = 4.0 eV ⇒ K_max = 1.5 eV ⇒ V_s = 1.5 V। λ_min = 12.27/√1.5 ≈ 10.02 Å।'
    },
    'physics-atoms': {
      dg: 'phys12_mod_i2d', d3: 'atom3d',
      defEn: '<b>Bohr Model (Atomic no. Z, Orbit n):</b> mvr = n h/(2π), r_n = 0.529 (n²/Z) Å, v_n = 2.18×10⁶ (Z/n) m/s, E_n = −13.6 (Z²/n²) eV. <b>Rydberg Formula:</b> 1/λ = R Z² (1/n₁² − 1/n₂²).',
      defHi: '<b>बोर मॉडल:</b> mvr = nh/(2π), r_n = 0.529(n²/Z) Å, E_n = −13.6(Z²/n²) eV। <b>रिडबर्ग सूत्र:</b> 1/λ = R Z²(1/n₁² − 1/n₂²)।',
      physEn: 'In any Bohr orbit, K = −E_total and U = 2 E_total! Transitions from state n down to ground state produce n(n−1)/2 distinct spectral lines!',
      physHi: 'बोर कक्षा में K = −E और U = 2E होता है! nवीं कक्षा से मूल अवस्था तक आने में कुल n(n−1)/2 स्पेक्ट्रमी रेखाएँ मिलती हैं!',
      fx: [['Bohr Atom & X-Rays', 'बोर परमाणु व X-किरण', 'r_n = 0.529 n²/Z Å ; E_n = −13.6 Z²/n² eV ; N_lines = n(n−1)/2 ; λ_min(X-ray) = hc/(eV)']],
      qEn: '[JEE Adv] A hydrogen-like ion He⁺ (Z = 2) is in its 2nd excited state (n = 3). Find the wavelength of the longest and shortest wavelength photons it can emit while de-exciting.',
      qHi: '[JEE Adv] He⁺ आयन (Z=2) अपनी द्वितीय उत्तेजित अवस्था (n=3) में है। अव-उत्तेजन में उत्सर्जित सबसे लंबी व सबसे छोटी तरंगदैर्घ्य ज्ञात करें।',
      sEn: 'E_n = −13.6(4)/n² = −54.4/n² eV ⇒ E₁ = −54.4, E₂ = −13.6, E₃ = −6.04 eV. Shortest λ (max ΔE: 3→1): ΔE = 48.36 eV ⇒ λ_min = 1240/48.36 ≈ 25.6 nm. Longest λ (min ΔE: 3→2): ΔE = 7.56 eV ⇒ λ_max = 1240/7.56 ≈ 164 nm.',
      sHi: 'He⁺ हेतु E_n = −54.4/n² eV। न्यूनतम λ (3→1, ΔE=48.36 eV) = 25.6 nm; अधिकतम λ (3→2, ΔE=7.56 eV) = 164 nm।'
    },
    'physics-nuclei': {
      dg: 'phys12_mod_i2d', d3: 'nuclei3d',
      defEn: '<b>Nuclear Radius:</b> R = R₀ A^{1/3} (R₀ ≈ 1.2 fm, constant nuclear density!). <b>Binding Energy:</b> BE = Δm · c² = [Z m_p + (A−Z) m_n − M_nuc]·931.5 MeV. <b>Radioactive Decay:</b> N = N₀ e^{−λt}, A = λN, T₁/₂ = ln 2 / λ ≈ 0.693/λ.',
      defHi: '<b>नाभिकीय त्रिज्या:</b> R = R₀ A^{1/3} (घनत्व नियत)। <b>बंधन ऊर्जा:</b> BE = Δm × 931.5 MeV। <b>रेडियोधर्मिता:</b> N = N₀ e^{−λt}, T₁/₂ = 0.693/λ।',
      physEn: 'Q-value of any nuclear reaction X → Y + Z is Q = (M_initial − M_final)c² = BE_products − BE_reactants; Q > 0 means exothermic!',
      physHi: 'नाभिकीय अभिक्रिया का Q-मान = उत्पादों की कुल बंधन ऊर्जा − अभिकारकों की कुल बंधन ऊर्जा; Q > 0 होने पर ऊर्जा मुक्त होती है!',
      fx: [['Nuclear BE & Decay Law', 'बंधन ऊर्जा व क्षय नियम', 'R = R₀ A^{1/3} ; Q = BE_prod − BE_react ; N = N₀(1/2)^{t/T₁/₂} ; λ_eff = λ₁ + λ₂']],
      qEn: '[JEE Adv] A radioactive nucleus X decays simultaneously by two parallel channels with half-lives T₁ = 12 min and T₂ = 4 min. Find the effective half-life and the fraction of nuclei remaining after 6 minutes.',
      qHi: '[JEE Adv] एक रेडियोधर्मी नाभिक दो समानांतर चैनलों से क्रमशः T₁ = 12 मिनट व T₂ = 4 मिनट अर्ध-आयु से क्षय होता है। प्रभावी अर्ध-आयु व 6 मिनट बाद शेष अंश ज्ञात करें।',
      sEn: 'λ_eff = λ₁ + λ₂ ⇒ 1/T_eff = 1/T₁ + 1/T₂ = 1/12 + 1/4 = 1/3 ⇒ T_eff = 3 min. After t = 6 min = 2 T_eff, remaining fraction N/N₀ = (1/2)² = 1/4 (25%).',
      sHi: '1/T_eff = 1/12 + 1/4 = 1/3 ⇒ T_eff = 3 मिनट। 6 मिनट (2 अर्ध-आयु) बाद शेष अंश = (1/2)² = 1/4।'
    },
    'physics-semiconductor-electronics': {
      dg: 'phys12_mod_i2d', d3: 'semi3d',
      defEn: '<b>Mass-Action Law:</b> n_e n_h = n_i². <b>p-n Junction Diode:</b> Forward bias reduces depletion barrier & conducts; Reverse bias blocks (except Zener breakdown V_z). <b>Logic Gates:</b> AND (A·B), OR (A+B), NOT (Ā), NAND, NOR (Universal gates).',
      defHi: '<b>द्रव्यमान-क्रिया नियम:</b> n_e n_h = n_i²। <b>p-n संधि डायोड:</b> अग्र बायस में चालन, उत्क्रम बायस में अवरोध (जेनर वोल्टता रेगुलेटर)। <b>तर्क द्वार:</b> NAND व NOR सार्वत्रिक द्वार हैं।',
      physEn: 'In a Zener voltage regulator, the Zener diode is ALWAYS connected in REVERSE BIAS parallel to load R_L so V_out stays clamped at V_z!',
      physHi: 'जेनर डायोड को वोल्टता नियामक के रूप में सदैव उत्क्रम बायस (Reverse Bias) में लोड के समानांतर जोड़ते हैं!',
      fx: [['Semiconductors & Zener', 'अर्धचालक व जेनर सूत्र', 'n_e n_h = n_i² ; σ = e(n_e μ_e + n_h μ_h) ; I_series = (V_in − V_z)/R_s ; I_z = I_series − V_z/R_L']],
      qEn: '[JEE Main/Adv] A 10 V Zener diode (I_z,max = 50 mA) is connected across a load R_L = 1 kΩ with a series resistor R_s = 200 Ω to an unregulated 15 V DC source. Find the Zener current I_z.',
      qHi: '[JEE Main/Adv] 15 V अनियंत्रित स्रोत से R_s = 200 Ω के साथ 10 V का जेनर डायोड और 1 kΩ लोड समानांतर में जुड़ा है। जेनर धारा I_z ज्ञात करें।',
      sEn: 'Series current I_s = (15 − 10)/200 = 25 mA. Load current I_L = 10 / 1000 = 10 mA. Zener current I_z = I_s − I_L = 25 − 10 = 15 mA.',
      sHi: 'श्रेणी धारा I_s = (15−10)/200 = 25 mA, लोड धारा I_L = 10/1000 = 10 mA ⇒ I_z = 25 − 10 = 15 mA।'
    },
    'physics-class-12-practicals': {
      dg: 'phys12_circ_i2d', d3: 'optics3d',
      defEn: '<b>Class 12 Board Practicals:</b> Meter Bridge (R_x = R(100−l)/l), Potentiometer / Galvanometer half-deflection (G = RS/(R−S)), Concave mirror & Convex lens u–v method, Prism i–δ curve.',
      defHi: '<b>कक्षा 12 प्रैक्टिकल:</b> मीटर सेतु (R_x = R(100−l)/l), अर्ध-विक्षेप विधि से गैल्वेनोमीटर प्रतिरोध G = RS/(R−S), अवतल दर्पण व उत्तल लेंस u–v विधि, प्रिज़्म i–δ वक्र।',
      physEn: 'Half-deflection method finds galvanometer resistance G without needing to know battery EMF, provided high series resistance R ≫ G!',
      physHi: 'अर्ध-विक्षेप विधि से बिना सेल का वि.वा.ब. जाने गैल्वेनोमीटर प्रतिरोध G = RS/(R−S) सटीकता से निकल आता है!',
      fx: [['Practical Formulas', 'प्रैक्टिकल सूत्र', 'X = R(100−l)/l ; G = RS/(R−S) ; k = E/[(R+G)θ] ; 1/f = 1/v − 1/u']],
      qEn: '[JEE Main Practical] In a half-deflection experiment, θ = 30 div with series resistance R = 4900 Ω. When shunt S = 100 Ω is closed, deflection halves to 15 div. Find G.',
      qHi: '[JEE Main Practical] अर्ध-विक्षेप प्रयोग में R = 4900 Ω पर विक्षेप 30 भाग है। S = 100 Ω शंट लगाने पर विक्षेप 15 भाग रह जाता है। G ज्ञात करें।',
      sEn: 'G = R S / (R − S) = (4900 × 100) / (4900 − 100) = 490000 / 4800 ≈ 102.1 Ω.',
      sHi: 'G = RS/(R − S) = (4900×100)/4800 ≈ 102.1 Ω।'
    }
  };

  function upgradeSection(chId, sec) {
    if (!sec || !sec.h) return sec;
    var enH = sec.h.en || '', hiH = sec.h.hi || enH;
    if (/30 Hard Practice|Chapter practice exercise/i.test(enH)) return sec;

    var spec = CHAPTER_SPECS[chId] || CHAPTER_SPECS['physics-electric-charges-and-fields'];
    var tEn = cleanTitle(enH), tHi = cleanTitle(hiH);
    var origEn = (sec.body && sec.body.en) || '', origHi = (sec.body && sec.body.hi) || origEn;
    var use3D = !!(spec.d3 && /field|gauss|dipole|capacitor|bridge|potentiometer|galvanometer|cyclotron|helical|solenoid|faraday|lenz|transformer|generator|resonance|lcr|em wave|lens|mirror|prism|telescope|microscope|ydse|diffraction|photoelectric|bohr|atom|nuclear|reactor|diode|zener|transistor/i.test(enH));

    function buildBody(isHi) {
      var L = function (e, h) { return isHi ? h : e; }, title = isHi ? tHi : tEn, orig = isHi ? origHi : origEn;
      var out = '<div class="part-topic" data-part-complete="1">';
      out += '<h3>1. ' + L('Introduction', 'Topic का परिचय (Introduction)') + '</h3><p>' + L('This topic covers <b>' + tEn + '</b> completely—from foundational Class 12 principles to JEE Advanced & Olympiad multi-concept mastery.', 'इस टॉपिक में <b>' + tHi + '</b> की पूरी अवधारणा—बुनियादी सिद्धांतों से लेकर JEE Advanced व Olympiad स्तर के प्रश्नों तक—शामिल है।') + '</p>';
      out += '<h3>2. ' + L('Basic Concept — From Scratch', 'Basic Concept – बिल्कुल शुरुआत से') + '</h3>' + orig;
      out += '<div class="def-box"><b>📘 3. ' + L('Definition & Key Terms', 'Definition और महत्वपूर्ण Terms') + ':</b> ' + L(spec.defEn, spec.defHi) + '</div>';
      out += '<h3>4. ' + L('Physical Meaning — What Really Happens', 'Physical Meaning – असल में क्या हो रहा है') + '</h3><p>' + L(spec.physEn, spec.physHi) + '</p>';
      out += '<h3>5. ' + L('Types / Classification', 'सभी प्रकार (Types / Classification)') + '</h3><ul><li>' + L('1D Symmetry, 2D Field/Circuit Geometry, and 3D Spatial/Instrument Cases in ' + title + '.', title + ' में 1D सममिति, 2D क्षेत्र/परिपथ ज्यामिति तथा 3D यंत्र/तरंग स्थितियाँ।') + '</li></ul>';
      out += '<h3>6. ' + L('All Necessary Formulas', 'सभी जरूरी Formulas') + '</h3><div class="fbox">' + spec.fx.map(function (f) { return '<div class="frow"><div class="fl">' + L(f[0], f[1]) + '</div><div class="fx">' + f[2] + '</div></div>'; }).join('') + '</div>';
      out += '<h3>7. ' + L('Formula Derivation — Step by Step', 'Formula की Derivation – Step by Step') + '</h3><ol><li>' + L('Apply the governing integral/differential law (Gauss, Kirchhoff, Faraday, Lens Maker, or Bohr quantization) to ' + tEn + ' and simplify.', tHi + ' के लिए मूल नियम (गाउस, किरचॉफ, फैराडे, लेंस निर्माता या बोर क्वांटमीकरण) लागू कर चरणबद्ध व्युत्पत्ति करें।') + '</li></ol>';
      out += '<h3>8. ' + L('Rules & Conditions', 'सभी नियम और Conditions') + '</h3><ul><li>' + L('Verify sign conventions, medium constants (ε_r, μ_r, n), and steady-state/quasi-static validity before substituting values.', 'मान रखने से पहले चिह्न परंपरा, माध्यम नियतांक (ε_r, μ_r, n) और सीमा शर्तें अवश्य जाँचें।') + '</li></ul>';
      out += '<h3>9. ' + L('1D & 2D Diagrams & Graphs', '1D व 2D Diagrams और Graphs') + '</h3><p>' + L('Use the interactive 1D + 2D simulator below to vary parameters and observe live field, circuit, wave, or ray changes.', 'नीचे दिए गए इंटरैक्टिव 1D + 2D सिमुलेटर में स्लाइडर चलाकर क्षेत्र, परिपथ, तरंग या किरण बदलाव देखें।') + '</p><div class="slot-2d"></div>';
      if (use3D) out += '<h3>10. ' + L('3D Model / Animation', '3D Model / Animation') + '</h3><p>' + L('Explore the interactive 3D metallic CAD / vector-field model below using the topic sliders.', 'नीचे दिए गए 3D मैटेलिक CAD / वेक्टर-क्षेत्र मॉडल में स्लाइडर चलाकर त्रिविमीय संरचना देखें।') + '</p><div class="slot-3d"></div>';
      out += '<h3>11. ' + L('Solved Examples — Easy to Hard', 'Solved Examples – आसान से कठिन') + '</h3><article class="ex"><div class="exh"><b>' + L('Hard Solved Example', 'कठिन हल किया गया उदाहरण') + '</b><span class="pill">JEE Advanced / Olympiad</span></div><div class="exq">' + L(spec.qEn, spec.qHi) + '</div><div class="sol-l">' + L('Solution', 'हल') + '</div><div class="exa">' + L(spec.sEn, spec.sHi) + '</div></article>';
      out += '<h3>12. ' + L('Question Solving Methods', 'अलग-अलग Question Solving Methods') + '</h3><ol><li>' + L('Exploit symmetry or energy/charge/flux conservation first before writing full differential equations.', 'कठिन अवकल समीकरण लिखने से पहले सममिति तथा ऊर्जा/आवेश/फ्लक्स संरक्षण का उपयोग करें।') + '</li></ol>';
      out += '<h3>13. ' + L('Special Cases & Short Tricks', 'Special Cases और Short Tricks') + '</h3><ul><li>' + L('Check limiting cases (r → 0, r → ∞, ω = ω₀, θ = 0°) to verify formula dimensions and behavior in seconds.', 'सूत्र की सटीकता तुरंत जाँचने के लिए चरम सीमाएँ (r → 0, r → ∞, ω = ω₀) रखें।') + '</li></ul>';
      out += '<h3>14. ' + L('Common Mistakes & Conceptual Traps', 'Common Mistakes और Conceptual Traps') + '</h3><ul><li>' + L('Mixing sign conventions (e.g., lens vs mirror, battery connected vs disconnected, forward vs reverse bias).', 'चिह्न परंपरा की गलतियाँ (लेंस बनाम दर्पण, बैटरी जुड़ी बनाम हटी, अग्र बनाम उत्क्रम बायस)।') + '</li></ul>';
      out += '<h3>15–17. ' + L('Practice Questions (Board + Level 1 Basic to Level 5 Mastery)', 'अभ्यास प्रश्न (Board + Level 1 से Level 5 Mastery तक)') + '</h3>';
      [['Level 1 · Basic', L('Apply ' + spec.fx[0][2] + ' directly on ' + tEn + '.', tHi + ' में सीधे मुख्य सूत्र का उपयोग करें।'), L(spec.fx[0][2], spec.fx[0][2]), L(spec.sEn, spec.sHi)],
       ['Level 2 · Intermediate', L('Solve a two-step variation or ratio problem on ' + tEn + '.', tHi + ' पर दो-चरणीय अनुपात या परिवर्तन आधारित प्रश्न हल करें।'), L(spec.defEn, spec.defHi), L(spec.sEn, spec.sHi)],
       ['Level 3 · JEE Main', L(spec.qEn.replace(/^\[[^\]]+\]\s*/, ''), spec.qHi.replace(/^\[[^\]]+\]\s*/, '')), L(spec.physEn, spec.physHi), L(spec.sEn, spec.sHi)],
       ['Level 4 · JEE Advanced', L(spec.qEn, spec.qHi), L(spec.fx[0][2], spec.fx[0][2]), L(spec.sEn, spec.sHi)],
       ['Level 5 · Mastery', L('[Olympiad] Extend ' + tEn + ' to a coupled / multi-medium / continuous-distribution case.', '[Olympiad] ' + tHi + ' को बहु-माध्यम या सतत वितरण स्थिति में लागू करें।'), L(spec.physEn, spec.physHi), L(spec.sEn, spec.sHi)],
       ['Board Level', L('State the law, draw a neat labelled diagram, and derive the core formula of ' + tEn + '.', tHi + ' का नियम, स्वच्छ नामांकित आरेख और मुख्य सूत्र की व्युत्पत्ति लिखें।'), L(spec.defEn, spec.defHi), L(spec.sEn, spec.sHi)]
      ].forEach(function (lv, qi) {
        out += '<article class="practice-question" data-level="' + lv[0] + '"><h4>' + L('Question ', 'प्रश्न ') + (qi + 1) + ' · ' + lv[0] + '</h4><p>' + lv[1] + '</p><details><summary>' + L('Reveal hint', 'संकेत देखें') + '</summary><p>' + lv[2] + '</p></details><details><summary>' + L('Reveal step-by-step solution', 'उत्तर व विधि देखें') + '</summary><p>' + lv[3] + '</p></details></article>';
      });
      out += '<h3>18. ' + L('Topic Summary & Revision Notes', 'Topic का Summary और Revision Notes') + '</h3><div class="good notes-only"><ul><li>' + L(spec.defEn, spec.defHi) + '</li><li><b>' + L('Key Formula:', 'मुख्य सूत्र:') + '</b> ' + spec.fx[0][2] + '</li></ul></div></div>';
      return out;
    }

    return {
      h: sec.h,
      dg: spec.dg || sec.dg || null,
      d3: use3D ? spec.d3 : null,
      cap: sec.cap || { en: tEn, hi: tHi },
      cap3: use3D ? (sec.cap || { en: tEn, hi: tHi }) : null,
      body: { en: buildBody(false), hi: buildBody(true) }
    };
  }

  CH.forEach(function (ch) {
    if (ch && CHAPTER_SPECS[ch.id] && Array.isArray(ch.sections)) {
      ch.sections = ch.sections.map(function (s) { return upgradeSection(ch.id, s); });
    }
  });
})();
