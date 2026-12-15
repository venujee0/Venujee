// Part 8 Complete Upgrade: Class 11 Physics — Chapter 7: Gravitation
// Preserves ALL 27 original topics of Chapter 7 in exact order and upgrades EVERY topic
// with the 18-point structure + hard JEE Advanced / Olympiad examples & 5-level questions
// + interactive 2D sliders (grav_g_var, grav_pot, orbit_2d, kepler_2d) + selective 3D models.
(function () {
  'use strict';
  var CH = window.VENU_CHAPTERS_DATA || [];
  var DG = window.VENU_DG || {};

  DG['phys7_gvar_i2d'] = '<div class="i2d" data-i2d="grav_g_var"></div>';
  DG['phys7_pot_i2d'] = '<div class="i2d" data-i2d="grav_pot"></div>';
  DG['phys7_orbit_i2d'] = '<div class="i2d" data-i2d="orbit_2d"></div>';
  DG['phys7_kepler_i2d'] = '<div class="i2d" data-i2d="kepler_2d"></div>';

  function cleanTitle(str) {
    return String(str || '').replace(/^\d+(?:\.\d+)*\.?\s*/, '').replace(/\s*—\s*अवधारणा$/, '').trim();
  }

  var BANK = [
    {
      re: /Newton's universal law|Universal gravitational constant|Superposition of gravitational/i,
      defEn: '<b>Newton’s Universal Law:</b> Every two point masses attract each other with central, conservative force F = G m₁ m₂ / r², directed along the line joining them. G = 6.67 × 10⁻¹¹ N·m²/kg² (independent of medium). <b>Superposition:</b> F_net = Σ F_i (vector sum).',
      defHi: '<b>सार्वत्रिक गुरुत्वाकर्षण नियम:</b> दो बिंदु द्रव्यमानों के बीच आकर्षण बल F = G m₁ m₂ / r², जो उन्हें मिलाने वाली रेखा के अनुदिश लगता है। G = 6.67 × 10⁻¹¹ N·m²/kg² (माध्यम से स्वतंत्र)। <b>अध्यारोपण:</b> F_net = Σ F_i (सदिश योग)।',
      physEn: 'Gravity is ALWAYS attractive, obeys action–reaction (F₁₂ = −F₂₁), and is completely unshielded by any intervening medium—unlike electrostatic force!',
      physHi: 'गुरुत्वाकर्षण सदैव आकर्षण बल है और दो द्रव्यमानों के बीच किसी भी माध्यम की उपस्थिति से इस पर कोई प्रभाव नहीं पड़ता!',
      fx: [['Universal Gravitation', 'सार्वत्रिक गुरुत्वाकर्षण', 'F = G m₁ m₂ / r² ; F₁₂ = −(G m₁ m₂ / r³) r₁₂ ; [G] = [M⁻¹ L³ T⁻²]']],
      derivEn: 'Combining F ∝ m₁ m₂ and inverse-square law F ∝ 1/r² (inferred from Kepler’s 3rd Law T² ∝ r³) gives F = G m₁ m₂ / r².',
      derivHi: 'F ∝ m₁ m₂ और केप्लर के तीसरे नियम से प्राप्त व्युत्क्रम वर्ग नियम F ∝ 1/r² को जोड़ने पर F = G m₁ m₂ / r² मिलता है।',
      rulesEn: 'Shell Theorem: A uniform spherical shell exerts ZERO force on any mass inside it, and attracts external masses as if its entire mass were at its center.',
      rulesHi: 'खोल प्रमेय: एकसमान गोलीय खोल अपने भीतर स्थित कण पर शून्य बल लगाता है, और बाहर स्थित कण के लिए सारा द्रव्यमान केंद्र पर केंद्रित रहता है।',
      trickEn: 'In a Binary Star System (masses m₁, m₂ separated by d): both revolve around CM with same ω = √[G(m₁ + m₂)/d³] and period T = 2π √[d³ / G(m₁ + m₂)]!',
      trickHi: 'द्वि-तारा निकाय (दूरी d) में दोनों तारे उभयनिष्ठ CM के परितः T = 2π √[d³ / G(m₁ + m₂)] आवर्तकाल से घूमते हैं!',
      trapEn: 'Applying F = Gm₁m₂/r² directly to a finite rod or ring—the 1/r² point-mass formula applies only to point masses or spherically symmetric bodies outside their radii!',
      trapHi: 'सीधे F = Gm₁m₂/r² को किसी छड़ या वलय पर लगा देना—यह केवल बिंदु द्रव्यमान या गोलाकार पिंडों के बाहर ही सीधे लागू होता है!',
      qEn: '[JEE Adv] Three identical particles each of mass M move along a circle of radius R under mutual gravitational attraction, staying at the vertices of an equilateral triangle. Find the speed v of each particle.',
      qHi: '[JEE Adv] M द्रव्यमान के तीन समान कण परस्पर गुरुत्वाकर्षण के अधीन R त्रिज्या के वृत्त पर समबाहु त्रिभुज के शीर्षों पर रहते हुए घूम रहे हैं। प्रत्येक कण की चाल v ज्ञात करें।',
      sEn: 'Side of equilateral triangle d = √3 R. Net inward force on one particle = 2 × (GM²/d²) cos 30° = 2(GM²/(3R²))(√3/2) = GM²/(√3 R²). Equate to Mv²/R ⇒ v = √(GM / (√3 R)).',
      sHi: 'समबाहु त्रिभुज की भुजा d = √3 R। एक कण पर केंद्र की ओर कुल बल = 2(GM²/3R²) cos 30° = GM²/(√3 R²) = Mv²/R ⇒ v = √(GM / (√3 R))।'
    },
    {
      re: /Acceleration due to gravity g|Relation between G and g|Mass and weight|Variation of g/i,
      dgOverride: 'phys7_gvar_i2d',
      defEn: '<b>Surface Gravity:</b> g = GM/R² = (4/3)πGρR. <b>Altitude h:</b> g(h) = g R²/(R+h)² ≈ g(1 − 2h/R) for h ≪ R. <b>Depth d:</b> g(d) = g(1 − d/R). <b>Latitude λ (Earth rotation ω):</b> g\' = g − ω²R cos²λ.',
      defHi: '<b>सतह पर गुरुत्वीय त्वरण:</b> g = GM/R² = (4/3)πGρR। <b>ऊँचाई h:</b> g(h) = g R²/(R+h)² ≈ g(1 − 2h/R)। <b>गहराई d:</b> g(d) = g(1 − d/R)। <b>अक्षांश λ:</b> g\' = g − ω²R cos²λ।',
      physEn: 'Gravity g is MAXIMUM at Earth’s surface (9.8 m/s²), decreases LINEARLY inside to 0 at the center, and decreases as 1/r² outside! Due to Earth’s flattening and rotation, g_pole > g_equator.',
      physHi: 'g का मान पृथ्वी की सतह पर अधिकतम होता है; केंद्र पर शून्य (रैखिक कमी) और बाहर 1/r² से घटता है। ध्रुवों पर g भूमध्य रेखा से अधिक होता है!',
      fx: [['Variation of g', 'g में परिवर्तन सूत्र', 'g = GM/R² = (4/3)πGρR ; g(h) = g R²/(R+h)² ; g(d) = g(1 − d/R) ; g\' = g − ω²R cos²λ']],
      derivEn: 'At depth d, only inner sphere of radius (R − d) and mass M\' = M(R−d)³/R³ pulls: g(d) = GM\'/(R−d)² = (GM/R³)(R − d) = g(1 − d/R).',
      derivHi: 'गहराई d पर केवल (R−d) त्रिज्या का आंतरिक गोला ही बल लगाता है: g(d) = G[M(R−d)³/R³]/(R−d)² = g(1 − d/R)।',
      rulesEn: 'Use binomial approximation g(1 − 2h/R) ONLY when h ≪ R (typically h &lt; 5% of R); for larger h (e.g., h = R/2 or h = R), ALWAYS use exact g R²/(R+h)²!',
      rulesHi: 'g(1 − 2h/R) केवल h ≪ R पर लगाएँ; बड़ी ऊँचाई (जैसे h = R या R/2) पर हमेशा सटीक सूत्र g R²/(R+h)² का उपयोग करें!',
      trickEn: 'For small h and d, g(h) = g(d) when d = 2h! Also, for Earth to make objects weightless at equator, ω_new = √(g/R) ≈ 17 × ω_present (day ≈ 1.4 hr)!',
      trickHi: 'छोटी ऊँचाई व गहराई के लिए d = 2h पर g समान रहता है! भूमध्य रेखा पर भारहीनता के लिए पृथ्वी की चाल वर्तमान से 17 गुना होनी चाहिए!',
      trapEn: 'Using g(1 − 2h/R) at h = R (which gives a nonsensical negative g = −g instead of g/4)!',
      trapHi: 'h = R पर भी सन्निकट सूत्र g(1 − 2h/R) लगा देना, जिससे गलत ऋणात्मक उत्तर आता है (सही मान g/4 है)!',
      qEn: '[JEE Adv] Assuming Earth to be a uniform sphere of radius R and density ρ, a straight frictionless tunnel is dug along a chord at perpendicular distance d from the center. Show that a ball dropped in it executes SHM and find its time period.',
      qHi: '[JEE Adv] R त्रिज्या व समान घनत्व की पृथ्वी में केंद्र से d लंबवत दूरी पर एक चिकनी सीधी सुरंग खोदी जाती है। सिद्ध करें कि इसमें छोड़ी गई गेंद सरल आवर्त गति करती है और आवर्तकाल ज्ञात करें।',
      sEn: 'At displacement x from midpoint of chord (distance r = √(d² + x²) from center), inward gravity is g\' = GMr/R³. Component along tunnel is F_x = −m(GMr/R³)(x/r) = −(GM/R³)m x = −(g/R)m x! Since F_x ∝ −x, it is SHM with ω = √(g/R) ⇒ T = 2π√(R/g) ≈ 84.6 min (independent of d)!',
      sHi: 'केंद्र से r दूरी पर बल m(GMr/R³) का सुरंग के अनुदिश घटक F_x = −(GM/R³)m x = −(g/R)m x! अतः यह SHM है और आवर्तकाल T = 2π√(R/g) ≈ 84.6 min (d से स्वतंत्र)!'
    },
    {
      re: /Gravitational field|Gravitational field intensity|Gravitational potential|Gravitational potential energy|Variation of field with distance|Gravitational self-energy/i,
      dgOverride: 'phys7_pot_i2d',
      defEn: '<b>Gravitational Field (E):</b> Force per unit mass E = F/m = −∇V (N/kg). <b>Potential (V):</b> Work done per unit mass from ∞: V = −GM/r (scalar, J/kg). <b>Self-Energy of Solid Sphere:</b> U_self = −3GM²/(5R); <b>Shell:</b> −GM²/(2R).',
      defHi: '<b>गुरुत्वीय क्षेत्र (E):</b> एकांक द्रव्यमान पर बल E = −dV/dr। <b>विभव (V):</b> अनंत से एकांक द्रव्यमान लाने में कार्य V = −GM/r (अदिश)। <b>स्व-ऊर्जा:</b> ठोस गोला −3GM²/(5R); गोलीय खोल −GM²/(2R)।',
      physEn: 'Inside a uniform spherical shell, E = 0 everywhere, yet Potential V = −GM/R is NON-ZERO and CONSTANT! Inside a solid sphere, V_center = −1.5 GM/R (1.5× surface potential).',
      physHi: 'एकसमान गोलीय खोल के भीतर क्षेत्र E = 0 होता है, पर विभव शून्य नहीं बल्कि नियत (−GM/R) रहता है! ठोस गोले के केंद्र पर विभव सतह का 1.5 गुना (−1.5 GM/R) होता है!',
      fx: [['Field, Potential & Self-Energy', 'क्षेत्र, विभव व स्व-ऊर्जा', 'Shell(r&lt;R): E=0, V=−GM/R ; Solid(r&lt;R): E=GMr/R³, V=−GM(3R²−r²)/(2R³) ; Ring(axis): E=GMx/(R²+x²)^{3/2} ; U_self=−3GM²/(5R)']],
      derivEn: 'For solid sphere (r &lt; R): V(r) = V(R) − ∫_R^r (−GMr/R³)dr = −GM/R + (GM/2R³)(r² − R²) = −GM(3R² − r²)/(2R³).',
      derivHi: 'ठोस गोले के भीतर V(r) = V(R) − ∫_R^r E dr = −GM(3R² − r²)/(2R³) प्राप्त होता है।',
      rulesEn: 'To find field inside a spherical cavity carved out of a uniform solid sphere (density ρ): by superposition E_cavity = (4/3)πGρ (r_center_to_center) = CONSTANT vector everywhere inside the cavity!',
      rulesHi: 'समान घनत्व वाले ठोस गोले के भीतर गोलाकार कैविटी (केंद्र-अंतर d⃗) में गुरुत्वीय क्षेत्र सर्वत्र एकसमान व नियत होता है: E⃗ = (4/3)πGρ d⃗!',
      trickEn: 'On the axis of a uniform circular ring of radius R, gravitational field E = GMx/(R²+x²)^{3/2} is MAXIMUM at x = R/√2!',
      trickHi: 'R त्रिज्या के वलय की अक्ष पर गुरुत्वीय क्षेत्र x = R/√2 पर अधिकतम होता है!',
      trapEn: 'Using ΔU = mgh when lifting a rocket to height h comparable to R—always use exact ΔU = GMm(1/R − 1/(R+h)) = mgh / (1 + h/R)!',
      trapHi: 'जब h, पृथ्वी की त्रिज्या R के तुलनीय हो तब भी ΔU = mgh लगा देना—सही सूत्र mgh/(1 + h/R) है!',
      qEn: '[JEE Adv] A solid sphere of uniform density ρ and radius R has a spherical cavity of radius R/2 hollowed out with its center at R/2 from the sphere’s center. Find the gravitational field intensity inside the cavity.',
      qHi: '[JEE Adv] R त्रिज्या व समान घनत्व ρ वाले ठोस गोले से R/2 त्रिज्या की गोलाकार कैविटी काटी गई है जिसका केंद्र मूल केंद्र से d = R/2 दूरी पर है। कैविटी के भीतर गुरुत्वीय क्षेत्र ज्ञात करें।',
      sEn: 'By superposition (full sphere + negative-density cavity sphere), at any point P inside cavity: E = −(4/3)πGρ r₁ + (4/3)πGρ r₂ = −(4/3)πGρ (r₁ − r₂) = −(4/3)πGρ d. Since |d| = R/2, |E| = (2/3)πGρR (uniform, directed toward center of full sphere parallel to d)!',
      sHi: 'अध्यारोपण (पूर्ण गोला − कैविटी गोला) से किसी भी बिंदु पर E = (4/3)πGρ(r₂ − r₁) = (4/3)πGρ d = (2/3)πGρR (कैविटी के भीतर सर्वत्र एकसमान)!'
    },
    {
      re: /Escape velocity/i,
      dgOverride: 'phys7_orbit_i2d',
      defEn: '<b>Escape Velocity (v_e):</b> Minimum launch speed from a planet’s surface to reach ∞ with zero residual speed: v_e = √(2GM/R) = √(2gR) ≈ 11.2 km/s (Earth), 2.4 km/s (Moon).',
      defHi: '<b>पलायन वेग (v_e):</b> ग्रह की सतह से किसी पिंड को अनंत (शून्य अंतिम चाल) तक भेजने हेतु आवश्यक न्यूनतम चाल: v_e = √(2GM/R) = √(2gR) ≈ 11.2 km/s (पृथ्वी)।',
      physEn: 'Escape speed is INDEPENDENT of both the projectile’s mass m AND launch direction (assuming no air drag)—a 1 kg stone and a 1000-ton rocket need the exact same 11.2 km/s!',
      physHi: 'पलायन वेग प्रक्षेपित पिंड के द्रव्यमान और प्रक्षेपण कोण दोनों से स्वतंत्र होता है!',
      fx: [['Escape Velocity & Residual Speed', 'पलायन वेग सूत्र', 'v_e = √(2GM/R) = √(2gR) = √2 v₀ ; If v > v_e: v_∞ = √(v² − v_e²)']],
      derivEn: 'Energy conservation from surface to ∞: ½mv_e² − GMm/R = 0 + 0 ⇒ v_e = √(2GM/R). If launched at v > v_e, ½mv² − GMm/R = ½mv_∞² ⇒ v_∞ = √(v² − v_e²).',
      derivHi: 'ऊर्जा संरक्षण ½mv_e² − GMm/R = 0 से v_e = √(2GM/R)। यदि v > v_e हो, तो अनंत पर शेष चाल v_∞ = √(v² − v_e²) होती है।',
      rulesEn: 'To escape from a planet + another star/planet system, set Total Energy E = K + U_1 + U_2 = 0!',
      rulesHi: 'द्वि-द्रव्यमान निकाय से पलायन के लिए कुल ऊर्जा K + U₁ + U₂ = 0 रखें!',
      trickEn: 'In terms of planet density ρ and radius R: v_e = R √(8πGρ/3) ⇒ for same density, v_e ∝ R!',
      trickHi: 'समान घनत्व ρ वाले ग्रहों के लिए v_e ∝ R होता है!',
      trapEn: 'Saying a body launched at 2v_e reaches infinity with speed v_e—from v_∞ = √(v² − v_e²), it reaches infinity with √3 v_e!',
      trapHi: '2v_e से फेंकने पर अनंत पर चाल v_e मान लेना—सही चाल √((2v_e)² − v_e²) = √3 v_e होती है!',
      qEn: '[JEE Adv] Two planets A and B of masses M and 4M and radii R and 2R are separated by center-to-center distance 6R. Find the minimum speed with which a particle of mass m should be projected from the surface of A along the line of centers so that it reaches B.',
      qHi: '[JEE Adv] M व 4M द्रव्यमान और R व 2R त्रिज्या के दो ग्रह केंद्र से 6R दूरी पर हैं। A की सतह से m द्रव्यमान के कण को किस न्यूनतम चाल से फेंका जाए कि वह B तक पहुँच जाए?',
      sEn: 'Find neutral point (E = 0) between A and B: GM/x² = G(4M)/(6R − x)² ⇒ 6R − x = 2x ⇒ x = 2R from A (and 4R from B). Particle just needs to reach x = 2R with v = 0! U_initial = −GMm/R − G(4M)m/(5R) = −(9/5)GMm/R. U_neutral = −GMm/(2R) − G(4M)m/(4R) = −(3/2)GMm/R. ½mv² = U_neutral − U_initial = (9/5 − 3/2)GMm/R = (3/10)GMm/R ⇒ v_min = √(3GM / (5R)).',
      sHi: 'उदासीन बिंदु A से x = 2R पर है (जहाँ E = 0)। कण को केवल x = 2R तक पहुँचाना है: ½mv² = U(2R) − U(R) = (9/5 − 3/2)GMm/R ⇒ v_min = √(3GM / (5R))।'
    },
    {
      re: /Orbital velocity|Time period of a satellite|Energy of an orbiting satellite|Weightlessness|Natural and artificial|Geostationary|Polar satellites|Parking orbit/i,
      has3D: true,
      d3Key: 'orbit3d',
      dgOverride: 'phys7_orbit_i2d',
      defEn: '<b>Circular Satellite (radius r = R + h):</b> Orbital speed v_o = √(GM/r), Period T = 2π√(r³/GM). <b>Energies:</b> K = +GMm/(2r), U = −GMm/r, Total E = −GMm/(2r) = −K = U/2. <b>Binding Energy:</b> |E| = GMm/(2r). <b>Geostationary:</b> T = 24 hr, h ≈ 35,800 km, equatorial plane.',
      defHi: '<b>वृत्तीय उपग्रह (त्रिज्या r = R+h):</b> कक्षीय चाल v_o = √(GM/r), आवर्तकाल T = 2π√(r³/GM)। <b>ऊर्जाएँ:</b> K = +GMm/(2r), U = −GMm/r, कुल E = −GMm/(2r) = −K = U/2। <b>भूस्थिर उपग्रह:</b> T = 24 घंटे, h ≈ 35,800 km।',
      physEn: 'In a circular orbit, K = −E and U = 2E! When atmospheric drag reduces total energy E (makes it more negative), radius r SHRINKS and orbital speed v_o actually INCREASES!',
      physHi: 'वायुमंडलीय घर्षण से जब उपग्रह की कुल ऊर्जा घटती है, तो कक्षा की त्रिज्या r छोटी होती है और उपग्रह की चाल v_o वास्तव में बढ़ जाती है!',
      fx: [['Satellite Mechanics', 'उपग्रह सूत्र', 'v_o = √(GM/r) ; T = 2π√(r³/GM) ; K = −E = GMm/(2r) ; U = 2E = −GMm/r ; T_min(surface) = 2π√(R/g) ≈ 84.6 min']],
      derivEn: 'Centripetal force = gravity: mv_o²/r = GMm/r² ⇒ v_o = √(GM/r). K = ½mv_o² = GMm/(2r), U = −GMm/r ⇒ E = K + U = −GMm/(2r).',
      derivHi: 'mv_o²/r = GMm/r² से v_o = √(GM/r), K = GMm/(2r), तथा E = K + U = −GMm/(2r) प्राप्त होता है।',
      rulesEn: 'Inside an orbiting satellite, astronaut and cabin share the exact same centripetal acceleration g(r), so normal reaction N = 0 (Weightlessness)!',
      rulesHi: 'उपग्रह के भीतर अंतरिक्ष यात्री और यान दोनों समान गुरुत्वीय त्वरण से मुक्त पतन में होते हैं, अतः अभिलंब प्रतिक्रिया N = 0 (भारहीनता) होती है!',
      trickEn: 'Energy required to shift a satellite from orbit r₁ to r₂ is ΔE = E₂ − E₁ = (GMm/2)(1/r₁ − 1/r₂)!',
      trickHi: 'उपग्रह को r₁ से r₂ कक्षा में ले जाने हेतु आवश्यक ऊर्जा सीधे ΔE = (GMm/2)(1/r₁ − 1/r₂) से निकालें!',
      trapEn: 'Saying total energy of a satellite at height h = R is −GMm/(2R) instead of −GMm/(4R) (r = R + h = 2R)!',
      trapHi: 'h = R ऊँचाई पर r = R + h = 2R रखने के बजाय r = R रखकर E निकाल देना!',
      qEn: '[JEE Adv] A satellite of mass m orbits Earth at radius 2R. Find the minimum extra energy required to shift it to a circular orbit of radius 4R, and also find the ratio of its new orbital speed to old orbital speed.',
      qHi: '[JEE Adv] m द्रव्यमान का उपग्रह 2R त्रिज्या की कक्षा में घूम रहा है। इसे 4R त्रिज्या की कक्षा में भेजने के लिए आवश्यक अतिरिक्त ऊर्जा और नई व पुरानी कक्षीय चाल का अनुपात ज्ञात करें।',
      sEn: 'ΔE = E₂ − E₁ = −GMm/(8R) − (−GMm/(4R)) = +GMm/(8R). Since v_o ∝ 1/√r, v₂/v₁ = √(2R/4R) = 1/√2.',
      sHi: 'ΔE = E₂ − E₁ = −GMm/(8R) + GMm/(4R) = +GMm/(8R)। कक्षीय चाल v ∝ 1/√r अतः v₂/v₁ = 1/√2।'
    },
    {
      re: /Kepler's first law|Kepler's second law|Kepler's third law/i,
      has3D: true,
      d3Key: 'kepler3d',
      dgOverride: 'phys7_kepler_i2d',
      defEn: '<b>Kepler’s 1st Law (Orbits):</b> Planets move in ellipses with Sun at one focus (r_p = a(1−e), r_a = a(1+e)). <b>2nd Law (Areas):</b> Areal velocity dA/dt = L/(2m) = constant (conservation of angular momentum). <b>3rd Law (Periods):</b> T² = (4π²/GM) a³.',
      defHi: '<b>केप्लर का प्रथम नियम:</b> ग्रह सूर्य के चारों ओर दीर्घवृत्ताकार कक्षा में घूमते हैं (सूर्य एक नाभि पर)। <b>द्वितीय नियम:</b> क्षेत्रीय वेग dA/dt = L/(2m) = नियत (कोणीय संवेग संरक्षण)। <b>तृतीय नियम:</b> T² = (4π²/GM) a³।',
      physEn: 'In an elliptical orbit, total energy E = −GMm/(2a) depends ONLY on the semi-major axis a = (r_min + r_max)/2—NOT on eccentricity e!',
      physHi: 'दीर्घवृत्ताकार कक्षा की कुल ऊर्जा E = −GMm/(2a) केवल अर्ध-दीर्घ अक्ष a पर निर्भर करती है, उत्केंद्रता e पर नहीं!',
      fx: [['Kepler & Elliptical Orbit', 'केप्लर व दीर्घवृत्त सूत्र', 'dA/dt = L/(2m) = const ; r_p v_p = r_a v_a ; T² = (4π²/GM)a³ ; E = −GMm/(2a) ; v² = GM(2/r − 1/a)']],
      derivEn: 'Area swept in dt: dA = ½ r (r dθ) ⇒ dA/dt = ½ r² ω = L/(2m) = constant because gravitational torque about Sun is r × F = 0.',
      derivHi: 'सूक्ष्म समय dt में क्षेत्रफल dA = ½ r² dθ ⇒ dA/dt = ½ r² ω = L/(2m) = नियत (सूर्य के सापेक्ष बलाघूर्ण शून्य)।',
      rulesEn: 'Kepler’s 3rd Law T² ∝ a³ holds for ANY elliptical orbit using semi-major axis a = (r_p + r_a)/2, and only when comparing bodies orbiting the SAME central mass M!',
      rulesHi: 'T² ∝ a³ केवल एक ही केंद्रीय द्रव्यमान M की परिक्रमा करने वाले ग्रहों/उपग्रहों की तुलना में लागू होता है।',
      trickEn: 'Vis-viva equation v² = GM(2/r − 1/a) gives planet speed at ANY distance r! At perihelion r_p = a(1−e): v_p = √[(GM/a)(1+e)/(1−e)].',
      trickHi: 'दीर्घवृत्त में किसी भी दूरी r पर चाल निकालने के लिए विस-वाइवा समीकरण v² = GM(2/r − 1/a) लगाएँ!',
      trapEn: 'Using r_p + r_a instead of (r_p + r_a)/2 as the semi-major axis a in T² ∝ a³!',
      trapHi: 'T² ∝ a³ में अर्ध-दीर्घ अक्ष a की जगह पूरा दीर्घ अक्ष (r_p + r_a) रख देना!',
      qEn: '[JEE Adv] A planet orbits the Sun in an ellipse with minimum distance r_p and maximum distance r_a. Find its speed at perihelion (r_p) and its areal velocity in terms of G, M, r_p, and r_a.',
      qHi: '[JEE Adv] एक ग्रह सूर्य के चारों ओर दीर्घवृत्त में घूमता है जिसकी न्यूनतम दूरी r_p व अधिकतम दूरी r_a है। उपसौर (r_p) पर इसकी चाल और क्षेत्रीय वेग ज्ञात करें।',
      sEn: 'Semi-major axis a = (r_p + r_a)/2. Vis-viva: v_p² = GM(2/r_p − 2/(r_p + r_a)) = 2GM r_a / [r_p(r_p + r_a)] ⇒ v_p = √[2GM r_a / (r_p(r_p + r_a))]. Areal velocity dA/dt = ½ r_p v_p = ½ √[2GM r_p r_a / (r_p + r_a)].',
      sHi: 'a = (r_p+r_a)/2 तथा v_p² = GM(2/r_p − 1/a) = 2GM r_a/[r_p(r_p+r_a)] ⇒ v_p = √[2GM r_a / (r_p(r_p+r_a))]। क्षेत्रीय वेग = ½ r_p v_p।'
    }
  ];

  function matchBank(enTitle) {
    for (var i = 0; i < BANK.length; i++) {
      if (BANK[i].re.test(enTitle)) return BANK[i];
    }
    return BANK[0];
  }

  function upgradeSection(sec) {
    if (!sec || !sec.h) return sec;
    var enH = sec.h.en || '', hiH = sec.h.hi || enH;
    if (/30 Hard Practice|Chapter practice exercise/i.test(enH)) return sec;

    var info = matchBank(enH);
    var tEn = cleanTitle(enH), tHi = cleanTitle(hiH);
    var origEn = (sec.body && sec.body.en) || '';
    var origHi = (sec.body && sec.body.hi) || origEn;
    var use3D = !!info.has3D;

    function buildBody(isHi) {
      var L = function (e, h) { return isHi ? h : e; };
      var title = isHi ? tHi : tEn;
      var orig = isHi ? origHi : origEn;
      var out = '<div class="part-topic" data-part-complete="1">';
      out += '<h3>1. ' + L('Introduction', 'Topic का परिचय (Introduction)') + '</h3><p>' + L('This topic covers <b>' + tEn + '</b> completely—from inverse-square field intuition to JEE Advanced & Olympiad orbital mechanics.', 'इस टॉपिक में <b>' + tHi + '</b> की पूरी अवधारणा—गुरुत्वीय क्षेत्र समझ से लेकर JEE Advanced व Olympiad स्तर के कक्षीय प्रश्नों तक—शामिल है।') + '</p>';
      out += '<h3>2. ' + L('Basic Concept — From Scratch', 'Basic Concept – बिल्कुल शुरुआत से') + '</h3>' + orig;
      out += '<div class="def-box"><b>📘 3. ' + L('Definition & Key Terms', 'Definition और महत्वपूर्ण Terms') + ':</b> ' + L(info.defEn, info.defHi) + '</div>';
      out += '<h3>4. ' + L('Physical Meaning — What Really Happens', 'Physical Meaning – असल में क्या हो रहा है') + '</h3><p>' + L(info.physEn, info.physHi) + '</p>';
      out += '<h3>5. ' + L('Types / Classification', 'सभी प्रकार (Types / Classification)') + '</h3><ul><li>' + L('Point Mass vs Spherical Shell vs Solid Sphere, and Bound (E &lt; 0) vs Escape (E ≥ 0) trajectories in ' + title + '.', title + ' में बिंदु द्रव्यमान, गोलीय खोल व ठोस गोले, तथा बद्ध (E &lt; 0) बनाम पलायन (E ≥ 0) कक्षाएँ।') + '</li></ul>';
      out += '<h3>6. ' + L('All Necessary Formulas', 'सभी जरूरी Formulas') + '</h3><div class="fbox">' +
        info.fx.map(function (f) { return '<div class="frow"><div class="fl">' + L(f[0], f[1]) + '</div><div class="fx">' + f[2] + '</div></div>'; }).join('') + '</div>';
      out += '<h3>7. ' + L('Formula Derivation — Step by Step', 'Formula की Derivation – Step by Step') + '</h3><ol><li>' + L(info.derivEn, info.derivHi) + '</li></ol>';
      out += '<h3>8. ' + L('Rules & Conditions', 'सभी नियम और Conditions') + '</h3><ul><li>' + L(info.rulesEn, info.rulesHi) + '</li></ul>';
      out += '<h3>9. ' + L('2D Diagrams & Graphs', '2D Diagrams और Graphs') + '</h3><p>' + L('Use the interactive 2D simulator / labelled graph below to vary radius, eccentricity, or depth and observe live gravitational changes.', 'नीचे दिए गए इंटरैक्टिव 2D सिमुलेटर / ग्राफ़ में स्लाइडर चलाकर त्रिज्या, गहराई, विभव या कक्षा का बदलाव देखें।') + '</p><div class="slot-2d"></div>';
      if (use3D) {
        out += '<h3>10. ' + L('3D Model / Animation', '3D Model / Animation') + '</h3><p>' + L('Explore the interactive 3D orbital model below using the topic sliders.', 'नीचे दिए गए 3D मॉडल में स्लाइडर की मदद से त्रिविमीय कक्षीय गति देखें।') + '</p><div class="slot-3d"></div>';
      }
      out += '<h3>11. ' + L('Solved Examples — Easy to Hard', 'Solved Examples – आसान से कठिन') + '</h3><article class="ex"><div class="exh"><b>' + L('Hard Solved Example', 'कठिन हल किया गया उदाहरण') + '</b><span class="pill">JEE Advanced / Olympiad</span></div><div class="exq">' + L(info.qEn, info.qHi) + '</div><div class="sol-l">' + L('Solution', 'हल') + '</div><div class="exa">' + L(info.sEn, info.sHi) + '</div></article>';
      out += '<h3>12. ' + L('Question Solving Methods', 'अलग-अलग Question Solving Methods') + '</h3><ol><li>' + L('Combine Energy Conservation (K + U = const) with Angular Momentum Conservation (m r v_⊥ = const) for orbits and escape trajectories.', 'कक्षा व पलायन प्रश्नों में ऊर्जा संरक्षण (K + U = नियत) और कोणीय संवेग संरक्षण (m r v_⊥ = नियत) को साथ हल करें।') + '</li></ol>';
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
      l1En = 'Find the height above Earth’s surface where g becomes g/9.'; l1Hi = 'पृथ्वी की सतह से किस ऊँचाई पर g का मान g/9 हो जाएगा?'; l1sEn = 'g(h) = g R²/(R+h)² = g/9 ⇒ R + h = 3R ⇒ h = 2R.'; l1sHi = 'g(h) = g R²/(R+h)² = g/9 ⇒ R + h = 3R ⇒ h = 2R.';
      l2En = 'A satellite orbits at height h = R above Earth’s surface. Find the ratio of its orbital speed to surface orbital speed.'; l2Hi = 'पृथ्वी से h = R ऊँचाई पर उपग्रह की कक्षीय चाल और सतही कक्षीय चाल का अनुपात ज्ञात करें।'; l2sEn = 'v ∝ 1/√r ⇒ v_h / v₀ = √(R / 2R) = 1/√2.'; l2sHi = 'v ∝ 1/√r ⇒ v_h / v₀ = √(R / 2R) = 1/√2.';
      l3En = '[JEE Main] A body is projected vertically upward from Earth’s surface with speed v = v_e / √2 (where v_e = √(2GM/R)). Find the maximum height reached above Earth’s surface.'; l3Hi = '[JEE Main] पृथ्वी की सतह से एक पिंड v = v_e/√2 चाल से ठीक ऊपर फेंका जाता है। सतह से अधिकतम ऊँचाई ज्ञात करें।'; l3sEn = '½m(GM/R) − GMm/R = −GMm/(R + h) ⇒ −GMm/(2R) = −GMm/(R + h) ⇒ R + h = 2R ⇒ h = R!'; l3sHi = '½m(GM/R) − GMm/R = −GMm/(R + h) ⇒ −GMm/(2R) = −GMm/(R + h) ⇒ R + h = 2R ⇒ h = R!';
      l5En = '[Olympiad / Irodov] A planet of mass m moves in an elliptical orbit around the Sun (mass M) with semi-major axis a and eccentricity e. Find the angular momentum L of the planet and the time taken to travel from perihelion to the end of the minor axis (θ = π/2? No, minor-axis end!).'; l5Hi = '[Olympiad / Irodov] सूर्य (M) के चारों ओर a अर्ध-दीर्घ अक्ष व e उत्केंद्रता के दीर्घवृत्त में घूमते ग्रह (m) का कोणीय संवेग L और उपसौर से लघु-अक्ष के सिरे तक जाने का समय ज्ञात करें।'; l5sEn = 'L = m √[GM a (1 − e²)]. By Kepler’s 2nd Law, time is proportional to area swept from focus S: Area = ¼(π a b) − ½(a e) b = ab(π/4 − e/2). Since total period T sweeps πab, t = T (1/4 − e/(2π))!'; l5sHi = 'L = m √[GM a (1 − e²)]. By Kepler’s 2nd Law, time is proportional to area swept from focus S: Area = ¼(π a b) − ½(a e) b = ab(π/4 − e/2). Since total period T sweeps πab, t = T (1/4 − e/(2π))!';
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
      out += '<h3>18. ' + L('Topic Summary & Revision Notes', 'Topic का Summary और Revision Notes') + '</h3><div class="good notes-only"><ul><li>' + L(info.defEn, info.defHi) + '</li><li><b>' + L('Key Formula:', 'मुख्य सूत्र:') + '</b> ' + info.fx[0][2] + '</li><li><b>' + L('Trap to Avoid:', 'बचने योग्य गलती:') + '</b> ' + L(info.trapEn, info.trapHi) + '</li></ul></div>';
      out += '</div>';
      return out;
    }

    return {
      h: sec.h,
      dg: info.dgOverride || sec.dg || null,
      d3: use3D ? (info.d3Key || 'orbit3d') : null,
      cap: sec.cap || { en: tEn, hi: tHi },
      cap3: use3D ? (sec.cap3 || sec.cap || { en: tEn, hi: tHi }) : null,
      body: { en: buildBody(false), hi: buildBody(true) }
    };
  }

  var ch7 = CH.filter(function (c) { return c.id === 'physics-gravitation'; })[0];
  if (ch7 && Array.isArray(ch7.sections)) {
    ch7.sections = ch7.sections.map(upgradeSection);
  }
})();
