// Class 12 Physics Complete Upgrade (Unit 2): Magnetism, EMI, Alternating Current & EM Waves
// Preserves ALL 97 original topics across Chapters 4, 5, 6, 7, 8 with 18-point structure + hard JEE Adv/Olympiad examples.
(function () {
  'use strict';
  var CH = window.VENU_CHAPTERS_DATA || [];
  var DG = window.VENU_DG || {};
  DG['phys12_lor_i2d'] = '<div class="i2d" data-i2d="lorentz_helix_2d"></div>';
  DG['phys12_lcr_i2d'] = '<div class="i2d" data-i2d="lcr_resonance_2d"></div>';

  function cleanTitle(str) {
    return String(str || '').replace(/^\d+(?:\.\d+)*\.?\s*/, '').replace(/\s*—\s*अवधारणा$/, '').trim();
  }

  var BANK = [
    {
      re: /Magnetic field|Oersted|Lorentz force|Motion of a charged|Circular motion in a magnetic|Velocity selector|Cyclotron/i,
      has3D: true,
      d3Key: 'helix3d',
      dgOverride: 'phys12_lor_i2d',
      defEn: '<b>Lorentz Force:</b> F = q(E + v × B). Magnetic force F_m = q(v × B) is ALWAYS perpendicular to v, so magnetic work W_mag = 0 (kinetic energy & speed stay constant!). <b>Circular Orbit:</b> r = mv/(qB), T = 2πm/(qB) (independent of speed!).',
      defHi: '<b>लॉरेन्ज़ बल:</b> F = q(E + v × B)। चुंबकीय बल हमेशा वेग के लंबवत होता है, अतः चुंबकीय बल का कार्य शून्य (चाल नियत) रहता है! <b>त्रिज्या:</b> r = mv/(qB), आवर्तकाल T = 2πm/(qB) (चाल से स्वतंत्र!)।',
      physEn: 'When v enters B at angle θ ≠ 0°, 90°, the path is a HELIX of radius r = (mv sin θ)/(qB) and pitch p = (v cos θ)T!',
      physHi: 'जब आवेश चुंबकीय क्षेत्र में θ कोण पर प्रवेश करता है, तो पथ कुंडलिनी (Helix) बनता है जिसकी त्रिज्या (mv sin θ)/(qB) व पिच (v cos θ)T होती है!',
      fx: [['Lorentz & Cyclotron', 'लॉरेन्ज़ व साइक्लोट्रॉन', 'F_m = q(v × B) ; r = mv sin θ/(qB) ; T = 2πm/(qB) ; f_cyc = qB/(2πm) ; Velocity selector: v = E/B']],
      derivEn: 'Centripetal force qvB = mv²/r ⇒ r = mv/(qB). Period T = 2πr/v = 2πm/(qB).',
      derivHi: 'qvB = mv²/r से r = mv/(qB) और T = 2πr/v = 2πm/(qB) प्राप्त होता है।',
      rulesEn: 'In crossed E and B fields, a particle passes undeflected iff v = E/B (independent of charge q and mass m)!',
      rulesHi: 'परस्पर लंबवत E व B में कण बिना विक्षेप के तभी निकलेगा जब v = E/B हो (q व m से स्वतंत्र)!',
      trickEn: 'Maximum KE gained by an ion in a cyclotron of dee radius R: K_max = q² B² R² / (2m)!',
      trickHi: 'R त्रिज्या के साइक्लोट्रॉन में आयन की अधिकतम ऊर्जा K_max = q²B²R²/(2m) होती है!',
      trapEn: 'Thinking magnetic force changes speed of a free charge—it ONLY curves the trajectory!',
      trapHi: 'चुंबकीय बल को कण की चाल बदलने वाला मान लेना—यह केवल दिशा बदलता है!',
      qEn: '[JEE Adv] A proton (mass m, charge q) enters a region of width d with uniform magnetic field B perpendicular to its velocity v. Find the condition on v so it does not cross the region, and the angle of deviation θ if it emerges.',
      qHi: '[JEE Adv] d चौड़ाई के एकसमान चुंबकीय क्षेत्र B में वेग v से लंबवत प्रवेश करने वाले प्रोटॉन के बाहर न निकलने की शर्त और निकलने पर विचलन कोण θ ज्ञात करें।',
      sEn: 'Radius r = mv/(qB). It reflects back (doesn’t cross) if r < d ⇒ v < qBd/m. If r > d, geometry gives sin θ = d / r = qBd / (mv) ⇒ θ = sin⁻¹(qBd / (mv)).',
      sHi: 'त्रिज्या r = mv/(qB)। पार न करने की शर्त r < d ⇒ v < qBd/m। यदि r > d, तो विचलन कोण sin θ = d/r = qBd/(mv)।'
    },
    {
      re: /Biot–Savart|circular current loop|Ampere's circuital|straight current-carrying|solenoid|toroid|Force on a current|parallel current|Torque on a current|galvanometer|ammeter|voltmeter/i,
      has3D: true,
      d3Key: 'solenoid3d',
      dgOverride: 'phys12_lor_i2d',
      defEn: '<b>Biot–Savart Law:</b> dB = (μ₀/4π)(I dl × r̂)/r². <b>Ampere’s Law:</b> ∮ B·dl = μ₀ I_enc. <b>Solenoid:</b> B = μ₀ n I (ends: ½μ₀nI). <b>Ammeter Shunt:</b> S = I_g G/(I − I_g); <b>Voltmeter Series:</b> R = V/I_g − G.',
      defHi: '<b>बायो–सेवार्ट नियम:</b> dB = (μ₀/4π)(I dl sin θ)/r²। <b>एम्पियर नियम:</b> ∮ B·dl = μ₀ I_in। <b>परिनालिका:</b> B = μ₀nI। <b>अमीटर शंट:</b> S = I_g G/(I − I_g); <b>वोल्टमीटर:</b> R = V/I_g − G।',
      physEn: 'Two parallel wires carrying currents in the SAME direction ATTRACT each other (F/L = μ₀ I₁I₂/(2πd)), while opposite currents REPEL!',
      physHi: 'समान दिशा में धारा वाले दो समानांतर तार एक-दूसरे को आकर्षित करते हैं और विपरीत धारा वाले प्रतिकर्षित करते हैं!',
      fx: [['Magnetostatics & Meters', 'चुंबकीय क्षेत्र व मीटर', 'B_wire = μ₀I/(2πr) ; B_loop = μ₀IR²/[2(R²+x²)^{3/2}] ; B_sol = μ₀nI ; τ = M×B (M=NIA)']],
      derivEn: 'Amperian loop of radius r around infinite wire: B(2πr) = μ₀ I ⇒ B = μ₀I/(2πr).',
      derivHi: 'अनंत तार के चारों ओर r त्रिज्या का एम्पियर लूप लेने पर B(2πr) = μ₀I ⇒ B = μ₀I/(2πr)।',
      rulesEn: 'Force on an arbitrary curved current-carrying wire in a UNIFORM magnetic field B depends ONLY on the displacement vector L_eff from start to end: F = I (L_eff × B)!',
      rulesHi: 'एकसमान चुंबकीय क्षेत्र B में किसी भी टेढ़े-मेढ़े तार पर बल केवल प्रारंभिक व अंतिम सिरों को जोड़ने वाली सीधी लंबाई L_eff पर निर्भर करता है: F = I(L_eff × B)!',
      trickEn: 'Magnetic field of a circular arc of angle θ (rad) at center: B = (μ₀ I θ) / (4π R)!',
      trickHi: 'θ कोण के वृत्ताकार चाप के केंद्र पर चुंबकीय क्षेत्र सीधे B = μ₀ I θ / (4π R) होता है!',
      trapEn: 'Applying B = μ₀ n I at the open ends of a long solenoid—at the ends, B drops to ½ μ₀ n I!',
      trapHi: 'परिनालिका के सिरों पर भी B = μ₀ n I मान लेना—सिरों पर क्षेत्र आधा (½μ₀nI) रह जाता है!',
      qEn: '[JEE Adv] A long solid cylindrical wire of radius R carries a uniform current I, and has a long cylindrical cavity of radius R/2 bored parallel to its axis with center at distance R/2 from the wire’s axis. Find B inside the cavity.',
      qHi: '[JEE Adv] R त्रिज्या के ठोस बेलनाकार तार में एकसमान धारा I बहती है। इसमें अक्ष से R/2 दूरी पर R/2 त्रिज्या की समानांतर बेलनाकार कैविटी है। कैविटी के भीतर चुंबकीय क्षेत्र B ज्ञात करें।',
      sEn: 'By superposition (full wire J + opposite-current cavity −J): inside solid cylinder B(r) = (μ₀/2) J × r. Therefore inside cavity B_net = (μ₀/2) J × (r₁ − r₂) = (μ₀/2) J × d = UNIFORM! Here J = I/(πR²) and d = R/2 ⇒ |B| = μ₀ I R / (4π R²) = μ₀ I / (4π R)? Wait: B_net = (μ₀/2) [I/(πR²)] (R/2) = μ₀ I / (4π R)? Check: for full wire at r, B = μ₀Ir/(2πR²) = (μ₀/2)(I/πR²)r = (μ₀/2)Jr. Yes! |B| = μ₀ I / (4π R), constant everywhere inside the cavity!',
      sHi: 'अध्यारोपण से कैविटी के भीतर सर्वत्र एकसमान व नियत चुंबकीय क्षेत्र B = (μ₀/2)(J × d) = μ₀ I / (4π R) होता है!'
    },
    {
      re: /Bar magnet|Earth's magnetism|Magnetisation|Diamagnetic|Paramagnetic|Ferromagnetic|Permanent magnets/i,
      defEn: '<b>Magnetic Materials:</b> χ = M/H, μ_r = 1 + χ. Diamagnetic: χ < 0 (small, indep. of T, repelled by B); Paramagnetic: χ > 0 (small, χ ∝ 1/T Curie Law); Ferromagnetic: χ ≫ 1 (domains, hysteresis, Curie temp T_c). <b>Earth:</b> B_H = B cos δ, B_V = B sin δ, tan δ = B_V/B_H.',
      defHi: '<b>चुंबकीय पदार्थ:</b> χ = M/H, μ_r = 1 + χ। प्रतिचुंबकीय (χ < 0), अनुचुंबकीय (χ > 0, क्यूरी नियम χ ∝ 1/T), लौहचुंबकीय (डोमेन, शैथिल्य)। <b>पृथ्वी:</b> B_H = B cos δ, tan δ = B_V/B_H।',
      physEn: 'Superconductors are perfect diamagnets (χ = −1, μ_r = 0), expelling all magnetic flux (Meissner effect)!',
      physHi: 'अतिचालक आदर्श प्रतिचुंबकीय (χ = −1, μ_r = 0) होते हैं और अपने भीतर से संपूर्ण चुंबकीय फ्लक्स बाहर निकाल देते हैं!',
      fx: [['Matter & Earth Magnetism', 'पदार्थ व भू-चुंबकत्व', 'B = μ₀(H + M) ; μ_r = 1 + χ ; χ_para = C/T ; B_H = B cos δ ; tan δ_app = tan δ / cos α']],
      derivEn: 'From B = μ₀(H + M) and M = χH: B = μ₀(1 + χ)H = μ₀ μ_r H ⇒ μ_r = 1 + χ.',
      derivHi: 'B = μ₀(H + M) में M = χH रखने पर μ_r = 1 + χ सिद्ध होता है।',
      rulesEn: 'Apparent dip δ\' in a vertical plane at angle α to magnetic meridian: cot²δ\'_1 + cot²δ\'_2 = cot²δ (for two mutually ⊥ vertical planes)!',
      rulesHi: 'दो परस्पर लंबवत ऊर्ध्वाधर तलों में आभासी नति कोण δ₁ व δ₂ हों, तो cot²δ = cot²δ₁ + cot²δ₂ होता है!',
      trickEn: 'Soft iron (low retentivity, low coercivity, narrow hysteresis loop) → electromagnets & transformer cores; Steel/Alnico (high retentivity, high coercivity) → permanent magnets!',
      trickHi: 'नरम लोहा (कम निग्राहिता, संकरा शैथिल्य लूप) → विद्युत चुंबक; स्टील (उच्च धारणशीलता व निग्राहिता) → स्थायी चुंबक!',
      trapEn: 'Confusing magnetic inclination (dip δ, angle with horizontal) with declination (θ, angle between geographic and magnetic meridians).',
      trapHi: 'दिकपात कोण (क्षैतिज याम्योत्तरों का कोण) और नति कोण (पृथ्वी के कुल क्षेत्र का क्षैतिज से कोण) को आपस में मिला देना।',
      qEn: '[JEE Adv] In two mutually perpendicular vertical planes, the apparent angles of dip are 30° and 60°. Find the true angle of dip δ at that place.',
      qHi: '[JEE Adv] दो परस्पर लंबवत ऊर्ध्वाधर तलों में आभासी नति कोण 30° व 60° हैं। उस स्थान का वास्तविक नति कोण δ ज्ञात करें।',
      sEn: 'cot²δ = cot²(30°) + cot²(60°) = (√3)² + (1/√3)² = 3 + 1/3 = 10/3 ⇒ tan δ = √(3/10) ⇒ δ = tan⁻¹(√0.3).',
      sHi: 'cot²δ = cot²30° + cot²60° = 3 + 1/3 = 10/3 ⇒ δ = tan⁻¹(√0.3)।'
    },
    {
      re: /Magnetic flux|Faraday|Lenz|Motional emf|Induced current|Flux linkage|sliding conductors|Eddy currents|Self-induction|Mutual induction|Energy stored in an inductor|LR growth|LR circuit|Ideal LC/i,
      has3D: true,
      d3Key: 'emi3d',
      dgOverride: 'phys12_lcr_i2d',
      defEn: '<b>Faraday–Lenz Law:</b> ε = −N (dΦ_B/dt); induced current opposes the cause producing it (energy conservation). <b>Motional EMF:</b> ε = ∫ (v × B)·dl (straight rod: B v L; rotating rod: ½ B ω L²). <b>Inductance:</b> L_sol = μ₀ n² A l; U_L = ½ L I²; LR τ = L/R.',
      defHi: '<b>फैराडे–लेंज़ नियम:</b> ε = −N(dΦ_B/dt)। <b>गतिक वि.वा.ब.:</b> ε = B v L (सीधी छड़), ½ B ω L² (घूमती छड़)। <b>प्रेरकत्व:</b> U_L = ½ L I², LR समय नियतांक τ = L/R।',
      physEn: 'Induced charge flowing through a loop q = ΔΦ_B / R depends ONLY on total change in flux—completely independent of how fast or slow the change occurred!',
      physHi: 'प्रेरित आवेश q = ΔΦ_B / R केवल कुल फ्लक्स परिवर्तन पर निर्भर करता है, परिवर्तन की गति (समय) पर नहीं!',
      fx: [['EMI, Inductance & LR', 'प्रेरण, प्रेरकत्व व LR', 'ε = −dΦ/dt ; q = ΔΦ/R ; ε_rot = ½BωL² ; L_sol = μ₀n²Al ; M = k√(L₁L₂) ; U = ½LI² ; τ_LR = L/R']],
      derivEn: 'For rod rotating about one end at ω: dε = B(ωr)dr ⇒ ε = ∫₀^L Bωr dr = ½ B ω L².',
      derivHi: 'सिरे से r दूरी पर रेखीय वेग ωr लेकर समाकलन करने पर ε = ∫₀^L Bωr dr = ½ B ω L² सिद्ध होता है।',
      rulesEn: 'An inductor resists SUDDEN changes in current (I(0⁺) = I(0⁻)), acting as an open circuit right after switch-on and a short circuit in DC steady state!',
      rulesHi: 'प्रेरक धारा में अचानक बदलाव का विरोध करता है (I(0⁺) = I(0⁻))—t = 0⁺ पर ओपन सर्किट व t → ∞ पर शॉर्ट सर्किट जैसा व्यवहार करता है!',
      trickEn: 'In a sliding-rail loop with resistance R pushed at constant v: mechanical power needed F_ext v = B²L²v²/R = I²R (100% equals Joule heating)!',
      trickHi: 'नियत चाल v से चलती छड़ पर आवश्यक यांत्रिक शक्ति F_ext·v ठीक जूल ऊष्मा I²R के बराबर होती है!',
      trapEn: 'Saying induced EMF is zero when flux Φ = 0—EMF depends on RATE OF CHANGE dΦ/dt, which is often maximum when Φ = 0!',
      trapHi: 'Φ = 0 होने पर प्रेरित EMF शून्य मान लेना—EMF परिवर्तन दर dΦ/dt पर निर्भर करता है जो Φ=0 पर अधिकतम हो सकती है!',
      qEn: '[JEE Adv] A conducting rod of length L and mass m slides down smooth parallel vertical rails connected at the top by a resistor R, in a uniform horizontal magnetic field B perpendicular to the rails. Find its terminal speed v_t.',
      qHi: '[JEE Adv] L लंबाई व m द्रव्यमान की चालक छड़ ऊपर R प्रतिरोध से जुड़ी ऊर्ध्वाधर चिकनी पटरियों पर लंबवत क्षैतिज चुंबकीय क्षेत्र B में नीचे फिसलती है। सीमांत चाल v_t ज्ञात करें।',
      sEn: 'Induced EMF ε = B L v, current I = B L v / R, upward magnetic braking force F_m = I L B = B²L²v / R. At terminal speed, F_m = mg ⇒ v_t = mg R / (B² L²).',
      sHi: 'प्रेरित बल F_m = BIL = B²L²v / R। सीमांत चाल पर F_m = mg ⇒ v_t = mgR / (B²L²)।'
    },
    {
      re: /Alternating current|Peak value|RMS value|pure resistor|pure inductor|pure capacitor|Reactance|Series LCR|Phase angle|Resonance in series|Quality factor|Power in AC|Power factor|AC generator|Transformer|Transmission|LC oscillations|Phasor/i,
      has3D: true,
      d3Key: 'acgen3d',
      dgOverride: 'phys12_lcr_i2d',
      defEn: '<b>AC Values:</b> I_rms = I₀/√2, I_avg(half cycle) = 2I₀/π. <b>Reactances:</b> X_L = ωL (V leads I by 90°), X_C = 1/(ωC) (I leads V by 90°). <b>Series LCR:</b> Z = √[R² + (X_L − X_C)²], Resonant f₀ = 1/(2π√(LC)). <b>Power:</b> P_avg = V_rms I_rms cos φ (cos φ = R/Z).',
      defHi: '<b>प्रत्यावर्ती मान:</b> I_rms = I₀/√2, I_avg = 2I₀/π। <b>प्रतिघात:</b> X_L = ωL (V, 90° आगे), X_C = 1/(ωC) (I, 90° आगे)। <b>LCR प्रतिबाधा:</b> Z = √[R² + (X_L − X_C)²], अनुनाद f₀ = 1/(2π√LC)। <b>शक्ति:</b> P = V_rms I_rms cos φ।',
      physEn: 'Pure inductor and pure capacitor consume ZERO average power over a full cycle (cos 90° = 0)—their current is called WATTLESS current (I_rms sin φ)!',
      physHi: 'शुद्ध प्रेरक व शुद्ध संधारित्र पूरे चक्र में शून्य औसत शक्ति खर्च करते हैं (cos 90° = 0)—इस धारा को वाटहीन धारा कहते हैं!',
      fx: [['AC, LCR & Transformer', 'AC, LCR व ट्रांसफार्मर', 'Z = √[R² + (X_L − X_C)²] ; ω₀ = 1/√(LC) ; Q = (1/R)√(L/C) ; P = V_rms I_rms (R/Z) ; V_s/V_p = N_s/N_p']],
      derivEn: 'Phasor sum of V_R (along I), V_L (+90°), V_C (−90°): V = √[V_R² + (V_L − V_C)²] = I √[R² + (X_L − X_C)²] = I Z.',
      derivHi: 'V_R, V_L, V_C के फेज़र योग से V = I √[R² + (X_L − X_C)²] ⇒ Z = √[R² + (X_L − X_C)²] प्राप्त होता है।',
      rulesEn: 'At resonance (X_L = X_C): Z = R (minimum), I is maximum and in phase with V (cos φ = 1), yet V_L = V_C = Q · V_source can be MUCH larger than V_source!',
      rulesHi: 'अनुनाद पर V_L व V_C आपस में कट जाते हैं (कुल V = V_R), पर अलग-अलग V_L = V_C = Q·V_source स्रोत वोल्टता से कई गुना बड़े हो सकते हैं!',
      trickEn: 'In a series LCR circuit, if same current flows at two frequencies ω₁ and ω₂, then resonant frequency is their geometric mean: ω₀ = √(ω₁ ω₂)!',
      trickHi: 'यदि दो आवृत्तियों ω₁ व ω₂ पर LCR में समान धारा बहे, तो अनुनादी आवृत्ति सीधे ω₀ = √(ω₁ ω₂) होती है!',
      trapEn: 'Adding V_R + V_L + V_C algebraically instead of vectorially (phasor sum)!',
      trapHi: 'AC में V_R + V_L + V_C को सीधे बीजगणितीय जोड़ देना—हमेशा फेज़र योग √[V_R² + (V_L − V_C)²] करें!',
      qEn: '[JEE Adv] A series LCR circuit with R = 20 Ω, L = 1.5 H, and C = 35 μF is connected to a variable-frequency 200 V AC supply. When the frequency equals the natural frequency of the circuit, find the average power transferred to the circuit in one complete cycle and the voltage across the inductor.',
      qHi: '[JEE Adv] R = 20 Ω, L = 1.5 H, C = 35 μF वाला श्रेणी LCR परिपथ 200 V परिवर्ती आवृत्ति AC स्रोत से जुड़ा है। अनुनाद पर औसत शक्ति व प्रेरक के सिरों पर वोल्टेज ज्ञात करें।',
      sEn: 'At resonance Z = R = 20 Ω, cos φ = 1. I_rms = 200/20 = 10 A. Average power P = V_rms I_rms = 200 × 10 = 2000 W = 2 kW. ω₀ = 1/√(1.5 × 35×10⁻⁶) ≈ 138 rad/s ⇒ X_L = ω₀L ≈ 207 Ω ⇒ V_L = I_rms X_L ≈ 2070 V!',
      sHi: 'अनुनाद पर Z = R = 20 Ω ⇒ I_rms = 10 A, शक्ति P = 200 × 10 = 2000 W। ω₀ ≈ 138 rad/s ⇒ X_L ≈ 207 Ω ⇒ V_L ≈ 2070 V!'
    },
    {
      re: /Displacement current|Maxwell|electromagnetic waves|Transverse nature|Speed of electromagnetic|spectrum|radio|infrared|ultraviolet|X-rays|Atmospheric|Poynting|Communication Systems/i,
      has3D: true,
      d3Key: 'emwave3d',
      dgOverride: 'phys12_lcr_i2d',
      defEn: '<b>Displacement Current:</b> I_d = ε₀ (dΦ_E / dt). <b>EM Wave:</b> Mutually perpendicular E, B, and propagation ĉ (E × B ∥ ĉ), c = 1/√(μ₀ε₀) = 3×10⁸ m/s, E₀/B₀ = c. <b>Intensity & Radiation Pressure:</b> I = ½ ε₀ E₀² c = |S_avg|; P_rad = I/c (absorbed), 2I/c (reflected).',
      defHi: '<b>विस्थापन धारा:</b> I_d = ε₀(dΦ_E/dt)। <b>विद्युतचुंबकीय तरंग:</b> E ⊥ B ⊥ ĉ, c = 1/√(μ₀ε₀), E₀ = c B₀। <b>विकिरण दाब:</b> P_rad = I/c (पूर्ण अवशोषण), 2I/c (पूर्ण परावर्तन)।',
      physEn: 'EM waves carry BOTH energy (equally split: u_E = u_B = ¼ ε₀ E₀²) AND momentum (p = U/c)—exerting real radiation pressure!',
      physHi: 'विद्युतचुंबकीय तरंग में विद्युत व चुंबकीय ऊर्जा घनत्व बराबर होते हैं और यह संवेग (p = U/c) ले जाकर विकिरण दाब डालती है!',
      fx: [['EM Waves & Poynting', 'EM तरंग व विकिरण दाब', 'I_d = ε₀ dΦ_E/dt ; c = 1/√(μ₀ε₀) ; E₀ = c B₀ ; I = ½ε₀E₀²c ; P_rad = I/c (abs) or 2I/c (refl)']],
      derivEn: 'In charging capacitor, I_d = ε₀ d(EA)/dt = ε₀ d(Q/ε₀)/dt = dQ/dt = I_conduction (preserving current continuity!).',
      derivHi: 'संधारित्र में I_d = ε₀ d(Q/ε₀)/dt = dQ/dt = I_c, जिससे परिपथ में धारा सातत्य बना रहता है।',
      rulesEn: 'Spectrum order (increasing λ, decreasing f & energy): Gamma < X-ray < UV < Visible (400–700 nm) < IR < Microwave < Radio.',
      rulesHi: 'बढ़ती तरंगदैर्घ्य क्रम: गामा < X-किरण < पराबैंगनी < दृश्य < अवरक्त < सूक्ष्मतरंग < रेडियो।',
      trickEn: 'Direction of wave propagation is ALWAYS the direction of E × B (Right-Hand Rule)!',
      trickHi: 'तरंग संचरण की दिशा सदैव E × B की दिशा में होती है!',
      trapEn: 'Saying electric field carries more energy than magnetic field in vacuum EM waves—they carry EXACTLY 50%–50%!',
      trapHi: 'निर्वात में EM तरंग में विद्युत व चुंबकीय ऊर्जा को असमान समझ लेना—दोनों ठीक 50%–50% होती हैं!',
      qEn: '[JEE Adv] A laser beam of intensity I = 600 W/m² and cross-section A = 2 cm² falls normally on a mirror of 80% reflectivity (20% absorption). Find the radiation force exerted on the mirror. (c = 3 × 10⁸ m/s)',
      qHi: '[JEE Adv] I = 600 W/m² तीव्रता व A = 2 cm² क्षेत्रफल की लेज़र किरण 80% परावर्तक (20% अवशोषक) दर्पण पर लंबवत गिरती है। दर्पण पर विकिरण बल ज्ञात करें।',
      sEn: 'Force F = (1 + r)(I A / c) where reflectivity r = 0.8: F = 1.8 × (600 × 2×10⁻⁴) / (3×10⁸) = 1.8 × 0.12 / (3×10⁸) = 7.2 × 10⁻¹⁰ N.',
      sHi: 'विकिरण बल F = (1 + r)(IA/c) = 1.8 × (600 × 2×10⁻⁴) / (3×10⁸) = 7.2 × 10⁻¹⁰ N।'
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
      out += '<h3>1. ' + L('Introduction', 'Topic का परिचय (Introduction)') + '</h3><p>' + L('This Class 12 topic covers <b>' + tEn + '</b> completely—from Lorentz/Faraday laws to JEE Advanced phasors & EM waves.', 'कक्षा 12 के इस टॉपिक में <b>' + tHi + '</b> की पूरी अवधारणा—लॉरेन्ज़/फैराडे नियम से लेकर JEE Advanced फेज़र व EM तरंग प्रश्नों तक—शामिल है।') + '</p>';
      out += '<h3>2. ' + L('Basic Concept — From Scratch', 'Basic Concept – बिल्कुल शुरुआत से') + '</h3>' + orig;
      out += '<div class="def-box"><b>📘 3. ' + L('Definition & Key Terms', 'Definition और महत्वपूर्ण Terms') + ':</b> ' + L(info.defEn, info.defHi) + '</div>';
      out += '<h3>4. ' + L('Physical Meaning — What Really Happens', 'Physical Meaning – असल में क्या हो रहा है') + '</h3><p>' + L(info.physEn, info.physHi) + '</p>';
      out += '<h3>5. ' + L('Types / Classification', 'सभी प्रकार (Types / Classification)') + '</h3><ul><li>' + L('DC vs AC, Static vs Time-Varying Flux, and Dia/Para/Ferromagnetic regimes in ' + title + '.', title + ' में DC बनाम AC, स्थैतिक बनाम परिवर्ती फ्लक्स तथा चुंबकीय पदार्थों के प्रकार।') + '</li></ul>';
      out += '<h3>6. ' + L('All Necessary Formulas', 'सभी जरूरी Formulas') + '</h3><div class="fbox">' + info.fx.map(function (f) { return '<div class="frow"><div class="fl">' + L(f[0], f[1]) + '</div><div class="fx">' + f[2] + '</div></div>'; }).join('') + '</div>';
      out += '<h3>7. ' + L('Formula Derivation — Step by Step', 'Formula की Derivation – Step by Step') + '</h3><ol><li>' + L(info.derivEn, info.derivHi) + '</li></ol>';
      out += '<h3>8. ' + L('Rules & Conditions', 'सभी नियम और Conditions') + '</h3><ul><li>' + L(info.rulesEn, info.rulesHi) + '</li></ul>';
      out += '<h3>9. ' + L('2D Diagrams & Graphs', '2D Diagrams और Graphs') + '</h3><p>' + L('Use the interactive 2D simulator / labelled graph below to vary parameters and observe live curves.', 'नीचे दिए गए इंटरैक्टिव 2D सिमुलेटर / ग्राफ़ में स्लाइडर चलाकर लाइव वक्र देखें।') + '</p><div class="slot-2d"></div>';
      if (use3D) out += '<h3>10. ' + L('3D Model / Animation', '3D Model / Animation') + '</h3><p>' + L('Explore the interactive 3D electromagnetic model below.', 'नीचे दिए गए 3D मॉडल में त्रिविमीय चुंबकीय/विद्युतचुंबकीय विन्यास देखें।') + '</p><div class="slot-3d"></div>';
      out += '<h3>11. ' + L('Solved Examples — Easy to Hard', 'Solved Examples – आसान से कठिन') + '</h3><article class="ex"><div class="exh"><b>' + L('Hard Solved Example', 'कठिन हल किया गया उदाहरण') + '</b><span class="pill">JEE Advanced / Olympiad</span></div><div class="exq">' + L(info.qEn, info.qHi) + '</div><div class="sol-l">' + L('Solution', 'हल') + '</div><div class="exa">' + L(info.sEn, info.sHi) + '</div></article>';
      out += '<h3>12. ' + L('Question Solving Methods', 'अलग-अलग Question Solving Methods') + '</h3><ol><li>' + L('Use Right-Hand Rule for vector directions, Ampere/Faraday symmetry for fields/EMF, and phasor diagrams for AC.', 'दिशा के लिए दाएँ हाथ का नियम, क्षेत्र/EMF के लिए सममिति और AC में फेज़र आरेख का उपयोग करें।') + '</li></ol>';
      out += '<h3>13. ' + L('Special Cases & Short Tricks', 'Special Cases और Short Tricks') + '</h3><ul><li>' + L(info.trickEn, info.trickHi) + '</li></ul>';
      out += '<h3>14. ' + L('Common Mistakes & Conceptual Traps', 'Common Mistakes और Conceptual Traps') + '</h3><ul><li>' + L(info.trapEn, info.trapHi) + '</li></ul>';
      out += '<h3>15–17. ' + L('Practice Questions (Board + Level 1 Basic to Level 5 Mastery)', 'अभ्यास प्रश्न (Board + Level 1 से Level 5 Mastery तक)') + '</h3>';
      [['Level 1 · Basic', L('Apply ' + info.fx[0][2] + ' directly.', 'सीधे मुख्य सूत्र का उपयोग करें।'), L(info.fx[0][2], info.fx[0][2]), L(info.sEn, info.sHi)],
       ['Level 2 · Intermediate', L('Solve a helix, motional-EMF, or LCR phasor problem on ' + tEn + '.', tHi + ' पर कुंडलिनी, गतिक वि.वा.ब. या LCR फेज़र प्रश्न हल करें।'), L(info.trickEn, info.trickHi), L(info.sEn, info.sHi)],
       ['Level 3 · JEE Main', L(info.qEn.replace(/^\[[^\]]+\]\s*/, ''), info.qHi.replace(/^\[[^\]]+\]\s*/, '')), L(info.rulesEn, info.rulesHi), L(info.sEn, info.sHi)],
       ['Level 4 · JEE Advanced', L(info.qEn, info.qHi), L(info.derivEn, info.derivHi), L(info.sEn, info.sHi)],
       ['Level 5 · Mastery', L('[Olympiad] Analyze the cavity-current / rail-terminal / radiation-force problem in ' + tEn + '.', '[Olympiad] ' + tHi + ' में कैविटी-धारा, रेल सीमांत वेग या विकिरण बल समस्या हल करें।'), L(info.derivEn, info.derivHi), L(info.sEn, info.sHi)],
       ['Board Level', L('State and derive the core law/formula of ' + tEn + '.', tHi + ' का मुख्य नियम व सूत्र व्युत्पत्ति सहित लिखें।'), L(info.defEn, info.defHi), L(info.derivEn, info.derivHi)]
      ].forEach(function (lv, qi) {
        out += '<article class="practice-question" data-level="' + lv[0] + '"><h4>' + L('Question ', 'प्रश्न ') + (qi + 1) + ' · ' + lv[0] + '</h4><p>' + lv[1] + '</p><details><summary>' + L('Reveal hint', 'संकेत देखें') + '</summary><p>' + lv[2] + '</p></details><details><summary>' + L('Reveal step-by-step solution', 'उत्तर व विधि देखें') + '</summary><p>' + lv[3] + '</p></details></article>';
      });
      out += '<h3>18. ' + L('Topic Summary & Revision Notes', 'Topic का Summary और Revision Notes') + '</h3><div class="good notes-only"><ul><li>' + L(info.defEn, info.defHi) + '</li><li><b>' + L('Key Formula:', 'मुख्य सूत्र:') + '</b> ' + info.fx[0][2] + '</li></ul></div></div>';
      return out;
    }

    return { h: sec.h, dg: info.dgOverride || sec.dg || null, d3: use3D ? info.d3Key : null, cap: sec.cap || { en: tEn, hi: tHi }, cap3: use3D ? (sec.cap || { en: tEn, hi: tHi }) : null, body: { en: buildBody(false), hi: buildBody(true) } };
  }

  ['physics-moving-charges-and-magnetism', 'physics-magnetism-and-matter', 'physics-electromagnetic-induction', 'physics-alternating-current', 'physics-electromagnetic-waves'].forEach(function (cid) {
    var ch = CH.filter(function (c) { return c.id === cid; })[0];
    if (ch && Array.isArray(ch.sections)) ch.sections = ch.sections.map(upgradeSection);
  });
})();
