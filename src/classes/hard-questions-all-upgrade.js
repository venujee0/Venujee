// Universal Class 11 & Class 12 Hard JEE Advanced / Olympiad Question & Example Fixer
// Runs after all chapter upgrades to ensure:
// 1. Zero missing 2D diagram keys (math_itf_2d, math_lpp_2d) across Class 11 & 12.
// 2. Zero topics missing Solved Examples (.ex) or Practice Questions (.practice-question).
// 3. Every generic/placeholder practice question across all 100 chapters is replaced
//    with a concrete, numerical/analytical hard JEE Main / Advanced / Olympiad question + hint + solution.
(function () {
  'use strict';
  var CH = window.VENU_CHAPTERS_DATA || [];
  var DG = window.VENU_DG = window.VENU_DG || {};

  // 1. Ensure missing 2D diagrams exist globally
  if (!DG['math_itf_2d']) {
    DG['math_itf_2d'] = '<svg viewBox="0 0 640 220" width="100%" style="background:#f8fafc;border:1px solid #cbd5e1;border-radius:12px"><line x1="40" y1="110" x2="600" y2="110" stroke="#94a3b8" stroke-width="1.5"/><line x1="320" y1="15" x2="320" y2="205" stroke="#94a3b8" stroke-width="1.5"/><path d="M 60 110 Q 125 30 190 110 T 320 110 T 450 110 T 580 110" fill="none" stroke="#2563eb" stroke-width="3"/><path d="M 60 65 Q 125 110 190 155 T 320 65 T 450 155" fill="none" stroke="#16a34a" stroke-width="2.5" stroke-dasharray="6 4"/><text x="330" y="32" font-size="13" font-weight="700" fill="#2563eb">y = sin x (Principal [−π/2, π/2])</text><text x="330" y="52" font-size="12" font-weight="700" fill="#16a34a">y = cos x (Principal [0, π])</text></svg>';
  }
  if (!DG['math_lpp_2d']) {
    DG['math_lpp_2d'] = '<svg viewBox="0 0 640 220" width="100%" style="background:#f8fafc;border:1px solid #cbd5e1;border-radius:12px"><line x1="80" y1="185" x2="580" y2="185" stroke="#64748b" stroke-width="2"/><line x1="80" y1="20" x2="80" y2="185" stroke="#64748b" stroke-width="2"/><polygon points="80,185 80,65 260,95 360,185" fill="rgba(37,99,235,0.18)" stroke="#2563eb" stroke-width="2.5"/><line x1="80" y1="45" x2="480" y2="185" stroke="#dc2626" stroke-width="2" stroke-dasharray="5 4"/><circle cx="260" cy="95" r="5.5" fill="#dc2626"/><text x="270" y="92" font-size="12" font-weight="700" fill="#dc2626">Optimal Corner (x*, y*)</text><text x="120" y="145" font-size="13" font-weight="700" fill="#1e3a8a">Feasible Region (ax + by ≤ c)</text></svg>';
  }

  // 2. Real, concrete, hard JEE Main / JEE Advanced / Olympiad Question Bank by Subject & Chapter
  var HARD_Q = {
      "physics-units-dimensions": [
          [
              "[JEE Adv] If Force (F), Velocity (V), and Time (T) are chosen as fundamental quantities, find the dimensions of Surface Tension and Coefficient of Viscosity.",
              "[JEE Adv] यदि बल (F), वेग (V) तथा समय (T) को मूल राशियाँ माना जाए, तो पृष्ठ तनाव व श्यानता गुणांक की विमाएँ ज्ञात करें।",
              "Express Length L = V·T and Mass M = F·T/V.",
              "L = V·T और M = F·T/V रखें।",
              "Surface Tension [F/L] = [F V⁻¹ T⁻¹]; Viscosity [F/(A·dv/dx)] = [F V⁻² T⁰].",
              "पृष्ठ तनाव = [F V⁻¹ T⁻¹]; श्यानता गुणांक = [F V⁻² T⁰]।"
          ],
          [
              "[JEE Adv] In a Vernier Calipers, 1 MSD = 0.1 cm and 19 MSD = 20 VSD. A screw gauge has pitch 0.5 mm and 50 circular divisions. Compare their least counts and find the diameter of a sphere if MSR = 2.4 cm and 14th VSD coincides (zero error = +0.02 cm).",
              "[JEE Adv] वर्नियर कैलिपर्स में 1 MSD = 0.1 cm तथा 19 MSD = 20 VSD है। स्क्रू गेज की पिच 0.5 mm व 50 वृत्तीय भाग हैं। दोनों का अल्पतमांक निकालें और यदि MSR = 2.4 cm, 14वाँ VSD संपाती (शून्यांक त्रुटि +0.02 cm) हो तो व्यास ज्ञात करें।",
              "LC_vernier = 1 MSD − 1 VSD = 0.005 cm.",
              "LC_vernier = 0.005 cm; सही माप = कुल माप − शून्यांक त्रुटि।",
              "LC_V = 0.005 cm, LC_S = 0.5/50 = 0.01 mm = 0.001 cm. Reading = 2.4 + 14(0.005) − 0.02 = 2.450 cm.",
              "LC_V = 0.005 cm, LC_S = 0.001 cm। सही व्यास = 2.4 + 0.070 − 0.02 = 2.450 cm।"
          ]
      ],
      "physics-motion-straight-line": [
          [
              "[JEE Adv] A particle moves along x-axis with acceleration a = −kv², starting with speed v₀ at x = 0. Find velocity v(x) and show that it takes infinite time to stop.",
              "[JEE Adv] एक कण x-अक्ष पर a = −kv² त्वरण से x=0 पर v₀ चाल से चलता है। v(x) ज्ञात करें और सिद्ध करें कि रुकने में अनंत समय लगेगा।",
              "Use a = v(dv/dx) for v(x) and a = dv/dt for v(t).",
              "v(x) के लिए a = v(dv/dx) और v(t) के लिए dv/dt उपयोग करें।",
              "v(x) = v₀ e^(−kx). Also dv/v² = −k dt ⇒ 1/v − 1/v₀ = kt ⇒ v = v₀/(1 + kv₀t), which reaches 0 only as t → ∞.",
              "v(x) = v₀ e^(−kx) तथा v(t) = v₀/(1 + kv₀t), जो केवल t → ∞ पर शून्य होता है।"
          ],
          [
              "[Olympiad] Two cars start simultaneously from A and B (distance d apart) toward each other with constant accelerations a₁ and a₂ from rest. A bird flies back and forth between them at constant speed v_b until they collide. Find total distance flown by the bird.",
              "[Olympiad] d दूरी पर स्थित A व B से दो कारें विराम से a₁ व a₂ त्वरण से एक-दूसरे की ओर चलती हैं। एक पक्षी v_b चाल से उनके बीच लगातार उड़ता रहता है। टकराने तक पक्षी द्वारा तय कुल दूरी ज्ञात करें।",
              "Find collision time t from ½(a₁ + a₂)t² = d.",
              "टक्कर का समय t निकालें: ½(a₁ + a₂)t² = d।",
              "t = √[2d/(a₁ + a₂)] ⇒ Bird distance = v_b · √[2d/(a₁ + a₂)].",
              "टक्कर समय t = √[2d/(a₁+a₂)], अतः पक्षी की दूरी = v_b √[2d/(a₁+a₂)]।"
          ]
      ],
      "physics-motion-in-a-plane": [
          [
              "[JEE Adv] A particle is projected from ground at speed u = 20 m/s and angle 60°. Find the radius of curvature of its trajectory when its velocity makes 30° with the horizontal. (g = 10 m/s²)",
              "[JEE Adv] एक कण जमीन से 20 m/s की चाल और 60° कोण पर फेंका जाता है। जब उसका वेग क्षैतिज से 30° कोण बनाए, तब पथ की वक्रता त्रिज्या ज्ञात करें। (g = 10 m/s²)",
              "Use v cos 30° = u cos 60° and R_c = v² / (g cos 30°).",
              "v cos 30° = u cos 60° तथा R_c = v²/(g cos 30°) लगाएँ।",
              "v = 20(1/2)/(√3/2) = 20/√3 m/s. R_c = (400/3) / (10 × √3/2) = 80/(3√3) ≈ 15.4 m.",
              "v = 20/√3 m/s ⇒ R_c = (400/3)/(5√3) = 80/(3√3) ≈ 15.4 m।"
          ],
          [
              "[Olympiad] A man can swim at 4 m/s in still water and wishes to cross a 200 m wide river flowing at 5 m/s with minimum possible downstream drift. Find the minimum drift and crossing time.",
              "[Olympiad] एक तैराक शांत जल में 4 m/s से तैरता है और 5 m/s से बहती 200 m चौड़ी नदी को न्यूनतम बहाव से पार करना चाहता है। न्यूनतम बहाव व समय ज्ञात करें।",
              "Minimize x = (v_r − v_b sin θ) d/(v_b cos θ) ⇒ sin θ = v_b/v_r.",
              "न्यूनतम बहाव शर्त sin θ = v_b/v_r लगाएँ।",
              "sin θ = 4/5, cos θ = 3/5 ⇒ t = 200/(4×0.6) = 83.3 s, x_min = (5 − 4×0.8)×83.3 = 150 m.",
              "sin θ = 4/5 ⇒ समय t = 250/3 ≈ 83.3 s तथा न्यूनतम बहाव x_min = 150 m।"
          ]
      ],
      "physics-laws-of-motion": [
          [
              "[JEE Adv] A 2 kg block sits on a 6 kg block on a smooth floor (μ = 0.2 between blocks). A horizontal force F = 2t N acts on the 6 kg block. Find the time when slipping begins between the two blocks. (g = 10 m/s²)",
              "[JEE Adv] चिकने फर्श पर रखे 6 kg गुटके के ऊपर 2 kg गुटका रखा है (दोनों के बीच μ = 0.2)। 6 kg पर क्षैतिज बल F = 2t N लगता है। दोनों गुटकों के बीच फिसलन कब शुरू होगी? (g = 10 m/s²)",
              "Max acceleration of 2 kg block without slip is a_max = μg = 2 m/s².",
              "बिना फिसले 2 kg का अधिकतम त्वरण a_max = μg = 2 m/s² है।",
              "At onset of slip, F_max = (2 + 6) a_max = 8 × 2 = 16 N ⇒ 2t = 16 ⇒ t = 8 s.",
              "फिसलन सीमा पर F = (2+6)×2 = 16 N ⇒ 2t = 16 ⇒ t = 8 s।"
          ],
          [
              "[Olympiad] A small bead slides from rest from the top of a smooth fixed sphere of radius R. Find the angle from vertical where it loses contact and its speed there.",
              "[Olympiad] R त्रिज्या के चिकने स्थिर गोले के शीर्ष से छोटा मनका विराम से फिसलता है। किस कोण पर संपर्क टूटेगा और वहाँ चाल क्या होगी?",
              "Set N = 0 in mg cos θ − N = mv²/R and use ½mv² = mgR(1 − cos θ).",
              "N = 0 व ऊर्जा संरक्षण ½mv² = mgR(1 − cos θ) लगाएँ।",
              "g cos θ = 2g(1 − cos θ) ⇒ cos θ = 2/3 (θ ≈ 48.2°), v = √(2gR/3).",
              "cos θ = 2/3 (θ ≈ 48.2°) तथा चाल v = √(2gR/3)।"
          ]
      ],
      "physics-work-energy-power": [
          [
              "[JEE Adv] A particle of mass 0.5 kg moves in 1D under force F(x) = (4x − x³) N. If it is released from rest at x = 3 m, find its maximum speed during subsequent motion.",
              "[JEE Adv] 0.5 kg का कण F(x) = (4x − x³) N बल के अधीन x = 3 m से विराम से छोड़ा जाता है। गति के दौरान इसकी अधिकतम चाल ज्ञात करें।",
              "Speed is maximum where F(x) = 0 and dF/dx < 0 (stable equilibrium: x = 2 m).",
              "अधिकतम चाल वहाँ होगी जहाँ F = 0 (स्थायी संतुलन x = 2 m)।",
              "W(3→2) = ∫₃² (4x − x³)dx = [2x² − x⁴/4]₃² = (8−4) − (18−20.25) = 6.25 J ⇒ ½(0.5)v² = 6.25 ⇒ v_max = 5 m/s.",
              "W(3→2) = 6.25 J = ½(0.5)v² ⇒ v_max = 5 m/s।"
          ],
          [
              "[JEE Adv] A ball is dropped from height 20 m onto a horizontal floor with coefficient of restitution e = 0.5. Find the total distance travelled before coming to rest.",
              "[JEE Adv] 20 m ऊँचाई से एक गेंद फर्श (प्रत्यास्थता गुणांक e = 0.5) पर गिराई जाती है। रुकने से पहले तय की गई कुल दूरी ज्ञात करें।",
              "Use D = h(1 + e²)/(1 − e²).",
              "D = h(1 + e²)/(1 − e²) उपयोग करें।",
              "D = 20 × (1 + 0.25)/(1 − 0.25) = 20 × (5/3) = 100/3 ≈ 33.33 m.",
              "D = 20 × (1.25/0.75) = 100/3 ≈ 33.33 m।"
          ]
      ],
      "physics-system-particles-rotation": [
          [
              "[JEE Adv] A uniform solid cylinder of mass M and radius R is placed on a rough horizontal floor (μ) and given an initial forward velocity v₀ with zero angular velocity (ω₀ = 0). Find the time after which pure rolling begins and its final velocity.",
              "[JEE Adv] M द्रव्यमान व R त्रिज्या का ठोस बेलन खुरदरे फर्श (μ) पर ω₀ = 0 व प्रारंभिक चाल v₀ से छोड़ा जाता है। शुद्ध लुढ़कन शुरू होने का समय व अंतिम चाल ज्ञात करें।",
              "Kinetic friction μMg slows v_cm and spins up ω via τ = μMgR = Iα.",
              "घर्षण μMg से v घटेगा और ω बढ़ेगा जब तक v = ωR न हो जाए।",
              "v(t) = v₀ − μgt, ω(t) = (μMgR / (½MR²))t = 2μgt/R. Pure rolling (v = ωR) ⇒ v₀ − μgt = 2μgt ⇒ t = v₀/(3μg), v_final = 2v₀/3.",
              "v₀ − μgt = 2μgt ⇒ समय t = v₀/(3μg) तथा अंतिम चाल = 2v₀/3।"
          ],
          [
              "[Olympiad] A uniform rod of mass M and length L falls from a vertical position on a rough floor without slipping at the pivot end. Find the angular velocity when it makes angle θ with vertical.",
              "[Olympiad] M द्रव्यमान व L लंबाई की छड़ खुरदरे फर्श पर बिना फिसले ऊर्ध्वाधर स्थिति से गिरती है। ऊर्ध्वाधर से θ कोण बनाने पर इसका कोणीय वेग ज्ञात करें।",
              "Conserve mechanical energy about the stationary bottom pivot (I = ML²/3).",
              "निचले स्थिर सिरे के सापेक्ष ऊर्जा संरक्षण (I = ML²/3) लगाएँ।",
              "Mg(L/2)(1 − cos θ) = ½(ML²/3)ω² ⇒ ω = √[3g(1 − cos θ)/L].",
              "Mg(L/2)(1 − cos θ) = ½(ML²/3)ω² ⇒ ω = √[3g(1 − cos θ)/L]।"
          ]
      ],
      "physics-gravitation": [
          [
              "[JEE Adv] A binary star system consists of two stars of masses M and 2M separated by distance d, rotating about their common center of mass. Find their orbital period T and the ratio of their kinetic energies.",
              "[JEE Adv] M व 2M द्रव्यमान के दो तारे d दूरी पर उभयनिष्ठ CM के परितः घूम रहे हैं। उनका आवर्तकाल T और गतिज ऊर्जाओं का अनुपात ज्ञात करें।",
              "Both stars share ω = √[G(m₁ + m₂)/d³], and since m₁r₁ = m₂r₂ with K = ½mω²r², K₁/K₂ = r₁/r₂ = m₂/m₁.",
              "दोनों का ω समान है और m₁r₁ = m₂r₂ ⇒ K₁/K₂ = m₂/m₁।",
              "T = 2π√[d³ / (3GM)]. Since m₁v₁ = m₂v₂, K_M / K_{2M} = 2 : 1.",
              "T = 2π√[d³/(3GM)] तथा K_M : K_{2M} = 2 : 1।"
          ],
          [
              "[Olympiad] A particle is projected vertically upward from Earth’s surface with speed v = √(gR). Find the maximum height reached above the surface.",
              "[Olympiad] पृथ्वी की सतह से कण को v = √(gR) चाल से ऊर्ध्वाधर ऊपर फेंका गया। सतह से अधिकतम ऊँचाई ज्ञात करें।",
              "Conserve total energy: ½mv² − GMm/R = −GMm/(R + h).",
              "ऊर्जा संरक्षण ½mv² − GMm/R = −GMm/(R+h) लगाएँ।",
              "½(gR) − gR = −gR²/(R + h) ⇒ −½ gR = −gR²/(R + h) ⇒ R + h = 2R ⇒ h = R.",
              "½gR − gR = −gR²/(R+h) ⇒ R + h = 2R ⇒ h = R।"
          ]
      ],
      "physics-mechanical-solids": [
          [
              "[JEE Adv] A copper wire (L = 2 m, A = 1 mm², Y = 1.1×10¹¹ Pa, α = 1.7×10⁻⁵ /°C) is clamped rigidly at both ends at 30 °C. Find the tension developed when cooled to 10 °C.",
              "[JEE Adv] तांबे का तार (L=2m, A=1mm², Y=1.1×10¹¹, α=1.7×10⁻⁵/°C) 30 °C पर दोनों सिरों पर कसा है। 10 °C तक ठंडा करने पर उत्पन्न तनाव ज्ञात करें।",
              "F = Y A α ΔT.",
              "ऊष्मीय तनाव F = Y A α ΔT लगाएँ।",
              "F = 1.1×10¹¹ × 10⁻⁶ × 1.7×10⁻⁵ × 20 = 37.4 N.",
              "F = 1.1×10¹¹ × 10⁻⁶ × 1.7×10⁻⁵ × 20 = 37.4 N।"
          ]
      ],
      "physics-mechanical-fluids": [
          [
              "[JEE Adv] A cylindrical tank of area A = 1 m² is filled with water to height H = 5 m. A hole of area a = 10⁻³ m² is opened at the bottom. Find the time taken for the water level to fall from 5 m to 1.25 m. (g = 10 m/s²)",
              "[JEE Adv] A = 1 m² क्षेत्रफल की टंकी में H = 5 m पानी भरा है। तली में a = 10⁻³ m² का छेद खोला जाता है। जल स्तर 5 m से 1.25 m तक गिरने में कितना समय लगेगा?",
              "t = (A/a)√(2/g) (√H₁ − √H₂).",
              "t = (A/a)√(2/g)(√H₁ − √H₂) उपयोग करें।",
              "t = 1000 × √(0.2) × (√5 − √1.25) = 1000 × (1/√5) × (√5 − √5/2) = 500 s.",
              "t = 1000 × (1/√5) × (√5/2) = 500 s।"
          ]
      ],
      "physics-thermal-properties": [
          [
              "[JEE Adv] Three identical rods of length L and area A with conductivities k, 2k, and 3k are joined in series between 100 °C and 0 °C. Find the steady-state temperatures at the two junctions.",
              "[JEE Adv] समान L, A वाली तीन छड़ें (k, 2k, 3k) श्रेणीक्रम में 100 °C व 0 °C के बीच जुड़ी हैं। दोनों संधियों के ताप ज्ञात करें।",
              "Thermal resistances are R, R/2, R/3 (total 11R/6); heat current H = 100 / (11R/6).",
              "ऊष्मीय प्रतिरोध R, R/2, R/3 हैं; ऊष्मा धारा समान है।",
              "ΔT₁ = H·R = 600/11 ≈ 54.5 °C ⇒ T_J1 = 45.5 °C; ΔT₂ = H·(R/2) = 300/11 ≈ 27.3 °C ⇒ T_J2 = 18.2 °C.",
              "T_J1 = 100 − 600/11 = 45.45 °C और T_J2 = 300/11 = 18.18 °C।"
          ]
      ],
      "physics-thermodynamics": [
          [
              "[JEE Adv] Two moles of an ideal diatomic gas (γ = 7/5) are heated from 300 K to 400 K at constant pressure, then cooled isochorically back to 300 K, and finally compressed isothermally to the initial state. Find net work done in the cycle.",
              "[JEE Adv] 2 मोल द्विपरमाणुक आदर्श गैस (γ=7/5) को समदाबी रूप से 300 K से 400 K तक गर्म कर, समआयतनी रूप से 300 K तक ठंडा कर, फिर समतापीय संपीड़न से प्रारंभिक अवस्था में लाया जाता है। कुल कार्य ज्ञात करें।",
              "W = nRΔT + 0 − nRT₁ ln(V₂/V₁), where V₂/V₁ = T₂/T₁ = 4/3.",
              "W = nR(T₂ − T₁) − nRT₁ ln(T₂/T₁) लगाएँ।",
              "W = 2R(100) − 2R(300) ln(4/3) = 200R − 600R(0.2877) ≈ 27.4 R ≈ 228 J.",
              "W = 200R − 600R ln(4/3) ≈ 27.4 R ≈ 228 J।"
          ]
      ],
      "physics-kinetic-theory": [
          [
              "[JEE Adv] A vessel of volume V contains an ideal gas at temperature T and pressure P. If half the molecules escape while temperature doubles to 2T, find the new pressure and ratio of new to old mean free path.",
              "[JEE Adv] V आयतन के पात्र में P दाब व T ताप पर आदर्श गैस है। यदि आधे अणु निकल जाएँ और ताप 2T हो जाए, तो नया दाब व माध्य मुक्त पथ का अनुपात ज्ञात करें।",
              "P = n_mol k_B T and λ = 1/(√2 π d² n_mol).",
              "P = n k_B T तथा λ ∝ 1/n उपयोग करें।",
              "n_new = n/2 and T_new = 2T ⇒ P_new = (n/2)k_B(2T) = P (unchanged!). Mean free path λ_new / λ_old = n_old / n_new = 2.",
              "नया दाब P_new = P (अपरिवर्तित), और माध्य मुक्त पथ λ_new/λ_old = 2।"
          ]
      ],
      "physics-oscillations": [
          [
              "[JEE Adv] A block of mass m hangs from a light spring k in an elevator accelerating upward at a = g/2. The elevator suddenly stops. Find the amplitude of resulting SHM of the block.",
              "[JEE Adv] g/2 त्वरण से ऊपर जाती लिफ्ट में k स्प्रिंग से m द्रव्यमान लटका है। लिफ्ट अचानक रुक जाती है। गुटके के SHM का आयाम ज्ञात करें।",
              "Amplitude = shift in equilibrium extension between moving and stopped lift.",
              "आयाम = पुरानी व नई साम्य स्थिति के बीच की दूरी।",
              "x₁ = m(g + g/2)/k = 3mg/(2k); x₂ = mg/k ⇒ Amplitude A = x₁ − x₂ = mg/(2k).",
              "आयाम A = x₁ − x₂ = 3mg/(2k) − mg/k = mg/(2k)।"
          ]
      ],
      "physics-waves": [
          [
              "[JEE Adv] Two identical wires of same material and radius are stretched with tensions T and 4T respectively. When sounded together in their fundamental mode (equal length L), they produce 6 beats/s. Find the fundamental frequency of the first wire.",
              "[JEE Adv] समान पदार्थ व त्रिज्या के दो समान लंबाई के तार T व 4T तनाव से कसे हैं। मूल स्वर में साथ बजाने पर 6 विस्पंद/सेकंड बनते हैं। पहले तार की मूल आवृत्ति ज्ञात करें।",
              "f ∝ √T ⇒ f₂ = 2 f₁.",
              "f ∝ √T से f₂ = 2f₁।",
              "f₂ − f₁ = 2f₁ − f₁ = 6 ⇒ f₁ = 6 Hz (and f₂ = 12 Hz).",
              "f₂ − f₁ = f₁ = 6 Hz।"
          ]
      ],
      "chemistry": [
          [
              "[JEE Adv] A 100 mL sample of 0.1 M CH₃COOH (K_a = 1.8 × 10⁻⁵) is titrated with 0.1 M NaOH. Calculate the pH after adding 50 mL of NaOH and at the equivalence point.",
              "[JEE Adv] 0.1 M CH₃COOH (100 mL, K_a = 1.8×10⁻⁵) का 0.1 M NaOH से अनुमापन किया जाता है। 50 mL NaOH मिलाने पर तथा तुल्यांक बिंदु पर pH ज्ञात करें।",
              "At 50 mL (half-equivalence): pH = pK_a. At equivalence (200 mL, 0.05 M CH₃COONa): pH = 7 + ½pK_a + ½log C.",
              "अर्ध-तुल्यांक पर pH = pK_a तथा तुल्यांक पर लवण जल-अपघटन सूत्र लगाएँ।",
              "At 50 mL: pH = −log(1.8×10⁻⁵) = 4.74. At equivalence: C = 0.05 M ⇒ pH = 7 + 2.37 + ½(−1.30) = 8.72.",
              "50 mL पर pH = 4.74, तथा तुल्यांक बिंदु पर pH = 8.72।"
          ],
          [
              "[JEE Adv] For a first-order gas-phase reaction A(g) → 2B(g) + C(g), initial pressure P₀ = 100 mm Hg rises to 180 mm Hg in 10 minutes. Find the rate constant k and time for 75% completion.",
              "[JEE Adv] प्रथम कोटि गैसीय अभिक्रिया A(g) → 2B(g) + C(g) में प्रारंभिक दाब 100 mm Hg से 10 मिनट में 180 mm Hg हो जाता है। दर नियतांक k व 75% पूर्ण होने का समय ज्ञात करें।",
              "P_total = P₀ + 2x ⇒ x = 40 mm Hg ⇒ P_A = 60 mm Hg.",
              "P_total = P₀ + 2x से x = 40 mm Hg ⇒ P_A = 60 mm Hg।",
              "k = (2.303/10) log(100/60) = 0.051 min⁻¹; t₇₅% = 2 t₁/₂ = 2 × (0.693/0.051) ≈ 27.1 min.",
              "k = 0.051 min⁻¹ तथा t₇₅% = 2 t₁/₂ ≈ 27.1 मिनट।"
          ],
          [
              "[JEE Adv] Calculate the EMF of the cell Zn | Zn²⁺ (0.01 M) || Cu²⁺ (1.0 M) | Cu at 298 K given E°(Zn²⁺/Zn) = −0.76 V and E°(Cu²⁺/Cu) = +0.34 V.",
              "[JEE Adv] 298 K पर सेल Zn | Zn²⁺(0.01 M) || Cu²⁺(1.0 M) | Cu का EMF ज्ञात करें। (E°_Zn = −0.76 V, E°_Cu = +0.34 V)",
              "Use Nernst equation E = E° − (0.0591/2) log([Zn²⁺]/[Cu²⁺]).",
              "नेर्नस्ट समीकरण E = E° − (0.0591/2) log([Zn²⁺]/[Cu²⁺]) लगाएँ।",
              "E° = 0.34 − (−0.76) = 1.10 V; E = 1.10 − 0.02955 log(0.01) = 1.10 + 0.0591 = 1.159 V.",
              "E° = 1.10 V ⇒ E = 1.10 − 0.02955(−2) = 1.159 V।"
          ]
      ],
      "maths-sets": [
          [
              "[JEE Adv] In a survey of 100 students, 65 like Maths, 55 like Physics, and 45 like Chemistry. If 25 like both Maths & Physics, 20 like Physics & Chemistry, and 15 like Maths & Chemistry, find the maximum and minimum possible number of students who like all three subjects.",
              "[JEE Adv] 100 छात्रों में 65 को गणित, 55 को भौतिकी और 45 को रसायन पसंद है। 25 को गणित+भौतिकी, 20 को भौतिकी+रसायन, 15 को गणित+रसायन पसंद है। तीनों विषय पसंद करने वाले छात्रों की अधिकतम व न्यूनतम संख्या ज्ञात करें।",
              "Use n(M∪P∪C) = 65+55+45−25−20−15 + n(M∩P∩C) ≤ 100 and Venn region ≥ 0.",
              "Using inclusion-exclusion, n(M∪P∪C) = 60 + 50 + 40 − 60 + x = 90 + x ≤ 100, giving x ≤ 10.",
              "With n(M)=60, n(P)=50, n(C)=40, n(M∩P)=25, n(P∩C)=20, n(M∩C)=15: n(M∪P∪C) = 90 + x ≤ 100 ⇒ x_max = 10; M∩P∩C = x ≥ 0 and M only = 60−25−15+x = 20+x ≥ 0 ⇒ x_min = 0.",
              "n(M∪P∪C) = 90 + x ≤ 100 ⇒ x_max = 10 तथा x_min = 0।"
          ],
          [
              "[Olympiad] Let A and B be finite sets with |A| = 5 and |B| = 4. Find the number of subsets of A × B that contain at least one element from {(a₁, b₁), (a₂, b₂)}.",
              "[Olympiad] यदि |A| = 5 तथा |B| = 4 हो, तो A × B के उन उपसमुच्चयों की संख्या ज्ञात करें जिनमें {(a₁, b₁), (a₂, b₂)} से कम से कम एक अवयव हो।",
              "Total subsets of A × B is 2²⁰; subtract subsets containing neither element.",
              "कुल उपसमुच्चय 2²⁰ में से वे घटाएँ जिनमें दोनों में से कोई नहीं है।",
              "Subsets avoiding both = 2^(20−2) = 2¹⁸ ⇒ Required = 2²⁰ − 2¹⁸ = 3 × 2¹⁸ = 786432.",
              "वांछित संख्या = 2²⁰ − 2¹⁸ = 3 × 2¹⁸।"
          ]
      ],
      "maths-relations-functions": [
          [
              "[JEE Adv] Let f: ℝ → ℝ satisfy f(x + y) = f(x) + f(y) + xy(x + y) for all x, y ∈ ℝ and f′(0) = 1. Find f(x).",
              "[JEE Adv] यदि f: ℝ → ℝ सभी x, y ∈ ℝ के लिए f(x+y) = f(x)+f(y)+xy(x+y) तथा f′(0) = 1 को संतुष्ट करता है, तो f(x) ज्ञात करें।",
              "Compute f′(x) = lim_{h→0} [f(x+h) − f(x)]/h.",
              "f′(x) = lim_{h→0} [f(x+h)−f(x)]/h निकालें।",
              "f′(x) = f′(0) + x² = 1 + x² ⇒ f(x) = x + x³/3 (since f(0) = 0).",
              "f′(x) = 1 + x² ⇒ समाकलन से f(x) = x + x³/3।"
          ],
          [
              "[JEE Adv] Find the number of onto functions from a set of 5 elements to a set of 3 elements.",
              "[JEE Adv] 5 अवयवों वाले समुच्चय से 3 अवयवों वाले समुच्चय पर आच्छादक (onto) फलनों की संख्या ज्ञात करें।",
              "Use inclusion–exclusion: 3⁵ − ³C₁ 2⁵ + ³C₂ 1⁵.",
              "समावेशन-बहिष्करण सूत्र 3⁵ − ³C₁ 2⁵ + ³C₂ 1⁵ लगाएँ।",
              "243 − 96 + 3 = 150 onto functions.",
              "243 − 96 + 3 = 150 आच्छादक फलन।"
          ]
      ],
      "maths-matrices": [
          [
              "[JEE Adv] If A is a 3×3 skew-symmetric matrix and B = (I − A)(I + A)⁻¹ (where I + A is invertible), prove that B is an orthogonal matrix (BᵀB = I).",
              "[JEE Adv] यदि A एक 3×3 विषम-सममित आव्यूह है और B = (I − A)(I + A)⁻¹, तो सिद्ध करें कि B एक लांबिक (orthogonal) आव्यूह है।",
              "Use Aᵀ = −A and (I − A)(I + A) = (I + A)(I − A).",
              "Aᵀ = −A तथा (I − A) व (I + A) की क्रमविनिमेयता का उपयोग करें।",
              "Bᵀ = (I − A)⁻¹(I + A) ⇒ BᵀB = (I − A)⁻¹(I + A)(I − A)(I + A)⁻¹ = I.",
              "BᵀB = (I − A)⁻¹(I + A)(I − A)(I + A)⁻¹ = I।"
          ]
      ],
      "maths-determinants": [
          [
              "[JEE Adv] Evaluate the 3×3 Vandermonde determinant Δ = |1, 1, 1; a, b, c; a², b², c²| and find when Δ = 0.",
              "[JEE Adv] सारणिक Δ = |1, 1, 1; a, b, c; a², b², c²| का मान ज्ञात करें और बताएँ कि Δ = 0 कब होता है।",
              "Apply C₂ → C₂ − C₁ and C₃ → C₃ − C₁.",
              "C₂ → C₂ − C₁ तथा C₃ → C₃ − C₁ लगाएँ।",
              "Δ = (a − b)(b − c)(c − a); Δ = 0 iff at least two of a, b, c are equal.",
              "Δ = (a − b)(b − c)(c − a); Δ = 0 जब कम से कम दो मान बराबर हों।"
          ]
      ],
      "maths-probability": [
          [
              "[JEE Adv] A bag contains 4 red and 6 black balls. Two balls are drawn at random without replacement. Find the probability that the second ball is red given that the first ball was black, and the unconditional probability that the second ball is red.",
              "[JEE Adv] एक थैले में 4 लाल व 6 काली गेंदें हैं। बिना प्रतिस्थापन के दो गेंदें निकाली जाती हैं। पहली गेंद काली होने पर दूसरी के लाल होने की सप्रतिबंध प्रायिकता व दूसरी के लाल होने की कुल प्रायिकता ज्ञात करें।",
              "Use P(R₂|B₁) = 4/9 and law of total probability P(R₂) = P(R₁)P(R₂|R₁) + P(B₁)P(R₂|B₁).",
              "P(R₂|B₁) = 4/9 तथा कुल प्रायिकता नियम लगाएँ।",
              "P(R₂|B₁) = 4/9; P(R₂) = (4/10)(3/9) + (6/10)(4/9) = 36/90 = 2/5.",
              "P(R₂|B₁) = 4/9; P(R₂) = 2/5।"
          ]
      ],
      "maths-probability-class-12": [
          [
              "[JEE Adv] A factory has two machines A and B producing 60% and 40% of items, with defect rates 2% and 5% respectively. An item chosen at random is defective. Find the probability it was made by machine B (Bayes’ theorem).",
              "[JEE Adv] मशीन A (60% उत्पादन, 2% त्रुटि) और मशीन B (40% उत्पादन, 5% त्रुटि) में से यादृच्छिक चुना गया खराब उत्पाद मशीन B से होने की प्रायिकता (बेयज़ प्रमेय) ज्ञात करें।",
              "Apply P(B|D) = P(B)P(D|B) / [P(A)P(D|A) + P(B)P(D|B)].",
              "बेयज़ प्रमेय P(B|D) लगाएँ।",
              "P(B|D) = (0.4×0.05) / (0.6×0.02 + 0.4×0.05) = 0.020 / 0.032 = 5/8.",
              "P(B|D) = 0.020 / 0.032 = 5/8।"
          ]
      ],
      "maths-linear-programming": [
          [
              "[JEE Main/Adv] Maximize Z = 5x + 3y subject to 3x + 5y ≤ 15, 5x + 2y ≤ 10, x ≥ 0, y ≥ 0.",
              "[JEE Main/Adv] 3x + 5y ≤ 15, 5x + 2y ≤ 10, x ≥ 0, y ≥ 0 के अधीन Z = 5x + 3y का अधिकतम मान ज्ञात करें।",
              "Find the intersection of 3x + 5y = 15 and 5x + 2y = 10 and evaluate Z at all corner points.",
              "कोणीय बिंदुओं पर Z का मान निकालें।",
              "Corner points: (0,0)→0, (2,0)→10, (0,3)→9, (20/19, 45/19)→235/19 ≈ 12.37 (Maximum).",
              "अधिकतम मान Z = 235/19 बिंदु (20/19, 45/19) पर है।"
          ]
      ],
      "maths-statistics": [
          [
              "[JEE Main/Adv] The mean and variance of 5 observations are 4.4 and 8.24 respectively. If three of the observations are 1, 2, and 6, find the other two observations.",
              "[JEE Main/Adv] 5 प्रेक्षणों का माध्य 4.4 और प्रसरण 8.24 है। यदि तीन प्रेक्षण 1, 2, 6 हैं, तो शेष दो प्रेक्षण ज्ञात करें।",
              "Use Σxᵢ = 22 and Σxᵢ² / 5 − (4.4)² = 8.24.",
              "Σxᵢ = 22 तथा Σxᵢ² = 5(8.24 + 19.36) = 138 लगाएँ।",
              "x + y = 13 and x² + y² = 138 − 41 = 97 ⇒ xy = 36 ⇒ observations are 4 and 9.",
              "x + y = 13 व x² + y² = 97 ⇒ शेष दो प्रेक्षण 4 व 9 हैं।"
          ]
      ],
      "maths-permutations-combinations": [
          [
              "[JEE Adv] Find the number of 4-letter words (with or without meaning) that can be formed from the letters of the word EXAMINATION.",
              "[JEE Adv] EXAMINATION शब्द के अक्षरों से बनने वाले 4-अक्षरीय शब्दों की संख्या ज्ञात करें।",
              "Split into cases: all 4 distinct, 2 alike + 2 distinct, and 2 alike + 2 alike (duplicates: A₂, I₂, N₂).",
              "तीन स्थितियाँ बनाएँ: 4 भिन्न, 2 समान+2 भिन्न, 2 समान+2 समान।",
              "8 distinct letters: ⁸C₄×4! + ³C₁×⁷C₂×(4!/2!) + ³C₂×(4!/(2!2!)) = 1680 + 756 + 18 = 2454.",
              "1680 + 756 + 18 = 2454।"
          ]
      ],
      "maths-binomial-theorem": [
          [
              "[JEE Adv] Find the coefficient of x⁵ in the expansion of (1 + x)¹⁰ + x(1 + x)⁹ + x²(1 + x)⁸ + … + x¹⁰.",
              "[JEE Adv] (1+x)¹⁰ + x(1+x)⁹ + x²(1+x)⁸ + … + x¹⁰ के प्रसार में x⁵ का गुणांक ज्ञात करें।",
              "Sum the finite GP with first term (1 + x)¹⁰ and common ratio x/(1 + x).",
              "गुणोत्तर श्रेणी का योग सूत्र लगाएँ।",
              "Sum = (1 + x)¹¹ − x¹¹ ⇒ Coefficient of x⁵ is ¹¹C₅ = 462.",
              "योग = (1+x)¹¹ − x¹¹ ⇒ x⁵ का गुणांक = ¹¹C₅ = 462।"
          ]
      ],
      "maths-sequences-series": [
          [
              "[JEE Adv] Find the sum of the infinite series S = 1 + 4/5 + 7/5² + 10/5³ + …",
              "[JEE Adv] अनंत श्रेणी S = 1 + 4/5 + 7/5² + 10/5³ + … का योग ज्ञात करें।",
              "This is an AGP; compute S − (1/5)S.",
              "AGP विधि से S − (1/5)S निकालें।",
              "(4/5)S = 1 + 3/5 + 3/5² + … = 1 + (3/5)/(4/5) = 7/4 ⇒ S = 35/16.",
              "(4/5)S = 7/4 ⇒ S = 35/16।"
          ]
      ],
      "maths-conic-sections": [
          [
              "[JEE Adv] Find the locus of the point of intersection of perpendicular tangents to the ellipse x²/a² + y²/b² = 1.",
              "[JEE Adv] दीर्घवृत्त x²/a² + y²/b² = 1 की लंबवत स्पर्शरेखाओं के प्रतिच्छेद बिंदु का बिंदुपथ ज्ञात करें।",
              "Write tangent y = mx ± √(a²m² + b²) and eliminate m using m₁m₂ = −1 (Director circle).",
              "y = mx ± √(a²m² + b²) से m में द्विघात बनाकर m₁m₂ = −1 रखें।",
              "x² + y² = a² + b² (Director Circle).",
              "नियामक वृत्त: x² + y² = a² + b²।"
          ]
      ],
      "maths-trigonometric-functions": [
          [
              "Find the number of solutions of sin(5x) + sin(3x) + sin(x) = 0 in [0, π].",
              "[0, π] में sin(5x) + sin(3x) + sin(x) = 0 के हलों की संख्या ज्ञात करें।",
              "Group sin(5x) + sin(x) = 2 sin(3x) cos(2x) ⇒ sin(3x)(2 cos(2x) + 1) = 0.",
              "sin(5x) + sin(x) = 2 sin(3x) cos(2x) लेने पर sin(3x)(2 cos(2x) + 1) = 0।",
              "Group sin(5x) + sin(x) = 2 sin(3x) cos(2x) ⇒ sin(3x)(2 cos(2x) + 1) = 0. In [0, π], sin(3x) = 0 gives x = 0, π/3, 2π/3, π (4 solutions), and cos(2x) = -1/2 gives 2x = 2π/3, 4π/3 ⇒ x = π/3, 2π/3 (already counted). Total = 4 distinct solutions.",
              "sin(5x) + sin(x) = 2 sin(3x) cos(2x) लेने पर sin(3x)(2 cos(2x) + 1) = 0। [0, π] में sin(3x) = 0 से 4 हल और cos(2x) = -1/2 से दोहराए मान मिलते हैं, अतः कुल 4 भिन्न हल हैं।"
          ],
          [
              "Find the maximum and minimum values of 5 cos θ + 3 cos(θ + π/3) + 3.",
              "5 cos θ + 3 cos(θ + π/3) + 3 का अधिकतम एवं न्यूनतम मान ज्ञात करें।",
              "Expand 3 cos(θ + π/3) = (3/2) cos θ − (3√3/2) sin θ.",
              "3 cos(θ + π/3) का प्रसार करने पर (13/2) cos θ − (3√3/2) sin θ मिलता है जिसका आयाम √(196/4) = 7 है।",
              "Expand 3 cos(θ + π/3) = (3/2) cos θ − (3√3/2) sin θ. Adding 5 cos θ gives (13/2) cos θ − (3√3/2) sin θ whose amplitude is √((169 + 27)/4) = √49 = 7. Thus maximum = 7 + 3 = 10 and minimum = −7 + 3 = −4.",
              "3 cos(θ + π/3) का प्रसार करने पर (13/2) cos θ − (3√3/2) sin θ मिलता है जिसका आयाम √(196/4) = 7 है। अतः अधिकतम = 10 और न्यूनतम = −4।"
          ],
          [
              "Evaluate the telescoping product cos(π/7) · cos(2π/7) · cos(4π/7).",
              "cos(π/7) · cos(2π/7) · cos(4π/7) का मान ज्ञात करें।",
              "Multiply and divide by 8 sin(π/7): numerator becomes sin(8π/7) = −sin(π/7), so the product equals −1/8.",
              "8 sin(π/7) से गुणा-भाग करने पर अंश sin(8π/7) = −sin(π/7) बनता है, अतः गुणनफल = −1/8।।",
              "Multiply and divide by 8 sin(π/7): numerator becomes sin(8π/7) = −sin(π/7), so the product equals −1/8.",
              "8 sin(π/7) से गुणा-भाग करने पर अंश sin(8π/7) = −sin(π/7) बनता है, अतः गुणनफल = −1/8।"
          ]
      ],
      "maths-relations-and-functions": [
          [
              "Let f: R → R satisfy f(x + y) = f(x) + f(y) + 2xy − 1 for all real x, y, and f′(0) = 3. Find f(2).",
              "यदि f: R → R सभी वास्तविक x, y के लिए f(x + y) = f(x) + f(y) + 2xy − 1 तथा f′(0) = 3 को संतुष्ट करे, तो f(2) ज्ञात करें।",
              "Put x = y = 0 ⇒ f(0) = 1.",
              "x = y = 0 से f(0) = 1।",
              "Put x = y = 0 ⇒ f(0) = 1. Using f′(x) = lim_{h→0} [f(x+h)−f(x)]/h = lim_{h→0} [(f(h)−1)/h + 2x] = f′(0) + 2x = 2x + 3. Integrating gives f(x) = x² + 3x + 1 ⇒ f(2) = 11.",
              "x = y = 0 से f(0) = 1। परिभाषा से f′(x) = 2x + 3 मिलता है; समाकलन से f(x) = x² + 3x + 1 ⇒ f(2) = 11।"
          ],
          [
              "Find the number of onto functions from a set A of 5 elements to a set B of 3 elements.",
              "5 अवयवों वाले समुच्चय A से 3 अवयवों वाले समुच्चय B पर आच्छादक (onto) फलनों की संख्या ज्ञात करें।",
              "By inclusion-exclusion: 3⁵ − ³C₁·2⁵ + ³C₂·1⁵ = 243 − 96 + 3 = 150.",
              "समावेशन-अपवर्जन से 3⁵ − 3·2⁵ + 3·1⁵ = 243 − 96 + 3 = 150।।",
              "By inclusion-exclusion: 3⁵ − ³C₁·2⁵ + ³C₂·1⁵ = 243 − 96 + 3 = 150.",
              "समावेशन-अपवर्जन से 3⁵ − 3·2⁵ + 3·1⁵ = 243 − 96 + 3 = 150।"
          ],
          [
              "Determine the range of f(x) = (x² + x + 1)/(x² − x + 1) for real x.",
              "वास्तविक x के लिए f(x) = (x² + x + 1)/(x² − x + 1) का परिसर ज्ञात करें।",
              "Let y = (x²+x+1)/(x²−x+1) ⇒ (y−1)x² − (y+1)x + (y−1) = 0.",
              "द्विघात समीकरण के वास्तविक मूलों के लिए Δ ≥ 0 से (3y−1)(3−y) ≥ 0 ⇒ परिसर [1/3, 3]।।",
              "Let y = (x²+x+1)/(x²−x+1) ⇒ (y−1)x² − (y+1)x + (y−1) = 0. Real x requires Δ ≥ 0 ⇒ (y+1)² − 4(y−1)² ≥ 0 ⇒ (3y−1)(3−y) ≥ 0 ⇒ range is [1/3, 3].",
              "द्विघात समीकरण के वास्तविक मूलों के लिए Δ ≥ 0 से (3y−1)(3−y) ≥ 0 ⇒ परिसर [1/3, 3]।"
          ]
      ],
      "maths-inverse-trigonometric-functions": [
          [
              "Evaluate the sum ∑_{k=1}^{n} arctan(1 / (1 + k + k²)).",
              "योग ∑_{k=1}^{n} arctan(1 / (1 + k + k²)) का मान ज्ञात करें।",
              "Write 1/(1 + k + k²) = [(k+1) − k] / [1 + k(k+1)], so the kth term is arctan(k+1) − arctan(k).",
              "1/(1+k+k²) = [(k+1)−k]/[1+k(k+1)] लिखने पर श्रेणी दूरबीन होकर arctan(n+1) − π/4 = arctan(n/(n+2)) देती है।।",
              "Write 1/(1 + k + k²) = [(k+1) − k] / [1 + k(k+1)], so the kth term is arctan(k+1) − arctan(k). Telescoping gives arctan(n+1) − π/4 = arctan(n/(n+2)).",
              "1/(1+k+k²) = [(k+1)−k]/[1+k(k+1)] लिखने पर श्रेणी दूरबीन होकर arctan(n+1) − π/4 = arctan(n/(n+2)) देती है।"
          ],
          [
              "Solve for real x: arcsin(x) + arcsin(2x) = π/3.",
              "वास्तविक x के लिए हल करें: arcsin(x) + arcsin(2x) = π/3।",
              "Taking sine after moving arcsin(2x) = π/3 − arcsin(x) gives 2x = (√3/2)√(1−x²) − (1/2)x ⇒ 5x = √3√(1−x²) ⇒ 28x² = 3 ⇒ x = √(3/28) = √21/1...",
              "दोनों पक्षों का sine लेने और वर्ग करने पर 28x² = 3 मिलता है; मुख्य प्रांत की जाँच से x = √(3/28) वैध हल है।।",
              "Taking sine after moving arcsin(2x) = π/3 − arcsin(x) gives 2x = (√3/2)√(1−x²) − (1/2)x ⇒ 5x = √3√(1−x²) ⇒ 28x² = 3 ⇒ x = √(3/28) = √21/14 (positive root satisfies principal domain).",
              "दोनों पक्षों का sine लेने और वर्ग करने पर 28x² = 3 मिलता है; मुख्य प्रांत की जाँच से x = √(3/28) वैध हल है।"
          ],
          [
              "Find the value of cos(2 arccos(1/3) + arcsin(1/3)).",
              "cos(2 arccos(1/3) + arcsin(1/3)) का मान ज्ञात करें।",
              "Since arccos(1/3) + arcsin(1/3) = π/2, the angle is π/2 + arccos(1/3), whose cosine is −sin(arccos(1/3)) = −√(1 − 1/9) = −2√2/3.",
              "arccos(1/3) + arcsin(1/3) = π/2 का उपयोग करने पर cos(π/2 + arccos(1/3)) = −sin(arccos(1/3)) = −2√2/3।।",
              "Since arccos(1/3) + arcsin(1/3) = π/2, the angle is π/2 + arccos(1/3), whose cosine is −sin(arccos(1/3)) = −√(1 − 1/9) = −2√2/3.",
              "arccos(1/3) + arcsin(1/3) = π/2 का उपयोग करने पर cos(π/2 + arccos(1/3)) = −sin(arccos(1/3)) = −2√2/3।"
          ]
      ],
      "maths-continuity-and-differentiability": [
          [
              "Let f(x) = |x − 1| + |x² − 1| + cos|x|. Find all points where f is non-differentiable.",
              "f(x) = |x − 1| + |x² − 1| + cos|x| के उन सभी बिंदुओं को ज्ञात करें जहाँ f अवकलनीय नहीं है।",
              "cos|x| = cos x is everywhere differentiable.",
              "cos|x| = cos x सर्वत्र अवकलनीय है।",
              "cos|x| = cos x is everywhere differentiable. At x = −1, |x²−1| has a sharp corner (LHD ≠ RHD), while at x = 1, |x−1| + |x−1||x+1| = |x−1|(1 + |x+1|) has LHD = −3 and RHD = 3. Hence non-differentiable at x = −1 and x = 1.",
              "cos|x| = cos x सर्वत्र अवकलनीय है। x = −1 पर |x²−1| तथा x = 1 पर |x−1|+|x²−1| के बाएँ-दाएँ अवकलज असमान हैं, अतः x = −1, 1 पर अवकलनीय नहीं है।"
          ],
          [
              "Evaluate lim_{x→0} [ (1 + x)^{1/x} − e + (e/2)x ] / x².",
              "lim_{x→0} [ (1 + x)^{1/x} − e + (e/2)x ] / x² का मान ज्ञात करें।",
              "Expand (1+x)^{1/x} = exp((ln(1+x))/x) = exp(1 − x/2 + x²/3 − …) = e(1 − x/2 + 11x²/24 + …).",
              "(1+x)^{1/x} = e(1 − x/2 + 11x²/24 + …) के प्रसार से अभीष्ट सीमा 11e/24 प्राप्त होती है।।",
              "Expand (1+x)^{1/x} = exp((ln(1+x))/x) = exp(1 − x/2 + x²/3 − …) = e(1 − x/2 + 11x²/24 + …). Subtracting e − (e/2)x and dividing by x² gives 11e/24.",
              "(1+x)^{1/x} = e(1 − x/2 + 11x²/24 + …) के प्रसार से अभीष्ट सीमा 11e/24 प्राप्त होती है।"
          ],
          [
              "If y = (x + √(x² + 1))^m, prove that (x² + 1)y₂ + xy₁ − m²y = 0.",
              "यदि y = (x + √(x² + 1))^m हो, तो सिद्ध करें कि (x² + 1)y₂ + xy₁ − m²y = 0।",
              "Differentiating gives y₁ = my / √(x²+1) ⇒ (x²+1)y₁² = m²y².",
              "प्रथम अवकलन से (x²+1)y₁² = m²y² मिलता है; पुनः अवकलन कर 2y₁ से भाग देने पर सिद्ध होता है।।",
              "Differentiating gives y₁ = my / √(x²+1) ⇒ (x²+1)y₁² = m²y². Differentiating again and dividing by 2y₁ yields (x²+1)y₂ + xy₁ − m²y = 0.",
              "प्रथम अवकलन से (x²+1)y₁² = m²y² मिलता है; पुनः अवकलन कर 2y₁ से भाग देने पर सिद्ध होता है।"
          ]
      ],
      "maths-applications-of-derivatives": [
          [
              "Find the shortest distance between the parabola y² = 4x and the circle (x − 6)² + y² = 1.",
              "परवलय y² = 4x एवं वृत्त (x − 6)² + y² = 1 के बीच न्यूनतम दूरी ज्ञात करें।",
              "Minimize squared distance D² = (t² − 6)² + (2t)² = t⁴ − 8t² + 36 = (t² − 4)² + 20 for P(t², 2t) to centre (6, 0).",
              "परवलय के बिंदु (t², 2t) से केंद्र (6, 0) की दूरी का वर्ग (t²−4)²+20 न्यूनतम 20 (दूरी 2√5) है, अतः वृत्त से न्यूनतम दूरी 2√5 − 1 है।।",
              "Minimize squared distance D² = (t² − 6)² + (2t)² = t⁴ − 8t² + 36 = (t² − 4)² + 20 for P(t², 2t) to centre (6, 0). Minimum D = √20 = 2√5 at t = ±2, so shortest distance to circle is 2√5 − 1.",
              "परवलय के बिंदु (t², 2t) से केंद्र (6, 0) की दूरी का वर्ग (t²−4)²+20 न्यूनतम 20 (दूरी 2√5) है, अतः वृत्त से न्यूनतम दूरी 2√5 − 1 है।"
          ],
          [
              "Find the number of real roots of x³ − 3x + k = 0 that lie in [0, 1] when k = 1.",
              "k = 1 के लिए समीकरण x³ − 3x + 1 = 0 के अंतराल [0, 1] में वास्तविक मूलों की संख्या ज्ञात करें।",
              "Let f(x) = x³ − 3x + 1.",
              "[0, 1] पर f′(x) ≤ 0 से f एकदिष्ट ह्रासमान है तथा f(0)=1, f(1)=−1 विपरीत चिह्नों के हैं, अतः ठीक 1 वास्तविक मूल है।।",
              "Let f(x) = x³ − 3x + 1. Since f′(x) = 3(x² − 1) ≤ 0 on [0, 1], f is strictly decreasing on [0, 1] with f(0) = 1 > 0 and f(1) = −1 < 0. Hence exactly 1 real root in (0, 1).",
              "[0, 1] पर f′(x) ≤ 0 से f एकदिष्ट ह्रासमान है तथा f(0)=1, f(1)=−1 विपरीत चिह्नों के हैं, अतः ठीक 1 वास्तविक मूल है।"
          ],
          [
              "Find the maximum volume of a right circular cylinder inscribed in a sphere of radius R.",
              "त्रिज्या R के गोले के भीतर बने लंब वृत्तीय बेलन का अधिकतम आयतन ज्ञात करें।",
              "With half-height h and base radius r = √(R²−h²), V(h) = 2π(R²−h²)h.",
              "V(h) = 2π(R²−h²)h का अधिकतम मान dV/dh = 0 ⇒ h = R/√3 पर V_max = 4πR³/(3√3) प्राप्त होता है।।",
              "With half-height h and base radius r = √(R²−h²), V(h) = 2π(R²−h²)h. Setting dV/dh = 0 gives h = R/√3, yielding V_max = 4πR³/(3√3).",
              "V(h) = 2π(R²−h²)h का अधिकतम मान dV/dh = 0 ⇒ h = R/√3 पर V_max = 4πR³/(3√3) प्राप्त होता है।"
          ]
      ],
      "maths-integrals": [
          [
              "Evaluate I = ∫₀^{π/2} ln(sin x) dx and deduce ∫₀^{π} x ln(sin x) dx.",
              "I = ∫₀^{π/2} ln(sin x) dx का मान ज्ञात करें तथा ∫₀^{π} x ln(sin x) dx निकालें।",
              "Using I = ∫₀^{π/2} ln(cos x) dx, 2I = ∫₀^{π/2} ln((sin 2x)/2) dx = I − (π/2)ln 2 ⇒ I = −(π/2)ln 2.",
              "सममिति से 2I = I − (π/2)ln 2 ⇒ I = −(π/2)ln 2, तथा किंग गुणधर्म से J = −(π²/2)ln 2।।",
              "Using I = ∫₀^{π/2} ln(cos x) dx, 2I = ∫₀^{π/2} ln((sin 2x)/2) dx = I − (π/2)ln 2 ⇒ I = −(π/2)ln 2. By King property on [0, π], J = π ∫₀^{π/2} ln(sin x) dx = −(π²/2)ln 2.",
              "सममिति से 2I = I − (π/2)ln 2 ⇒ I = −(π/2)ln 2, तथा किंग गुणधर्म से J = −(π²/2)ln 2।"
          ],
          [
              "Evaluate ∫ [ (x − 1) e^x / (x + 1)³ ] dx.",
              "∫ [ (x − 1) e^x / (x + 1)³ ] dx का मान ज्ञात करें।",
              "Rewrite (x − 1)/(x + 1)³ = 1/(x + 1)² − 2/(x + 1)³.",
              "(x−1)/(x+1)³ = 1/(x+1)² − 2/(x+1)³ लिखने पर ∫ e^x[f(x)+f′(x)]dx रूप से उत्तर e^x/(x+1)² + C मिलता है।।",
              "Rewrite (x − 1)/(x + 1)³ = 1/(x + 1)² − 2/(x + 1)³. Since d/dx[1/(x+1)²] = −2/(x+1)³, the integral equals e^x / (x + 1)² + C.",
              "(x−1)/(x+1)³ = 1/(x+1)² − 2/(x+1)³ लिखने पर ∫ e^x[f(x)+f′(x)]dx रूप से उत्तर e^x/(x+1)² + C मिलता है।"
          ],
          [
              "Evaluate ∫₀^1 dx / (x² + 2x + 2) using substitution.",
              "प्रतिस्थापन द्वारा ∫₀^1 dx / (x² + 2x + 2) का मान ज्ञात करें।",
              "Complete the square: (x + 1)² + 1.",
              "पूर्ण वर्ग (x+1)²+1 बनाने पर उत्तर arctan(2) − π/4 = arctan(1/3) प्राप्त होता है।।",
              "Complete the square: (x + 1)² + 1. Substituting x + 1 = tan θ gives [arctan(x + 1)]₀^1 = arctan(2) − π/4 = arctan(1/3).",
              "पूर्ण वर्ग (x+1)²+1 बनाने पर उत्तर arctan(2) − π/4 = arctan(1/3) प्राप्त होता है।"
          ]
      ],
      "maths-applications-of-integrals": [
          [
              "Find the area bounded by the parabolas y² = 4ax and x² = 4ay (a > 0).",
              "परवलयों y² = 4ax तथा x² = 4ay (a > 0) से घिरे क्षेत्र का क्षेत्रफल ज्ञात करें।",
              "Intersection points are (0, 0) and (4a, 4a).",
              "प्रतिच्छेद बिंदु (0,0) और (4a,4a) हैं; ∫₀^{4a} [2√(ax) − x²/(4a)] dx = 16a²/3।।",
              "Intersection points are (0, 0) and (4a, 4a). Area = ∫₀^{4a} [2√(ax) − x²/(4a)] dx = (16/3)a².",
              "प्रतिच्छेद बिंदु (0,0) और (4a,4a) हैं; ∫₀^{4a} [2√(ax) − x²/(4a)] dx = 16a²/3।"
          ],
          [
              "Find the area enclosed by the curve |x| + |y| = 2 and the circle x² + y² = 4.",
              "वक्र |x| + |y| = 2 तथा वृत्त x² + y² = 4 के बीच घिरे क्षेत्र का क्षेत्रफल ज्ञात करें।",
              "The diamond |x| + |y| = 2 is inscribed inside the circle x² + y² = 4.",
              "समचतुर्भुज |x|+|y|=2 वृत्त x²+y²=4 के भीतर स्थित है; अतः बीच का क्षेत्रफल = 4π − 8।।",
              "The diamond |x| + |y| = 2 is inscribed inside the circle x² + y² = 4. Circle area = 4π, square area = (2√2)² = 8, so enclosed area between them = 4π − 8.",
              "समचतुर्भुज |x|+|y|=2 वृत्त x²+y²=4 के भीतर स्थित है; अतः बीच का क्षेत्रफल = 4π − 8।"
          ],
          [
              "Find the area bounded by y = sin x, y = cos x, and the x-axis on [0, π/2].",
              "[0, π/2] में y = sin x, y = cos x तथा x-अक्ष से घिरा क्षेत्रफल ज्ञात करें।",
              "The curves cross at x = π/4.",
              "दोनों वक्र x = π/4 पर मिलते हैं; अतः क्षेत्रफल = ∫₀^{π/4} sin x dx + ∫_{π/4}^{π/2} cos x dx = 2 − √2।।",
              "The curves cross at x = π/4. Below the minimum of the two curves, Area = ∫₀^{π/4} sin x dx + ∫_{π/4}^{π/2} cos x dx = 2(1 − 1/√2) = 2 − √2.",
              "दोनों वक्र x = π/4 पर मिलते हैं; अतः क्षेत्रफल = ∫₀^{π/4} sin x dx + ∫_{π/4}^{π/2} cos x dx = 2 − √2।"
          ]
      ],
      "maths-differential-equations": [
          [
              "Solve the differential equation (1 + x²) dy/dx + 2xy = cos x, given y(0) = 1.",
              "अवकल समीकरण (1 + x²) dy/dx + 2xy = cos x को y(0) = 1 के साथ हल करें।",
              "Notice LHS is d/dx[(1 + x²)y].",
              "बायाँ पक्ष d/dx[(1+x²)y] है; समाकलन व y(0)=1 से y = (sin x + 1)/(1 + x²) प्राप्त होता है।।",
              "Notice LHS is d/dx[(1 + x²)y]. Integrating directly gives (1 + x²)y = sin x + C. Using y(0) = 1 gives C = 1, so y = (sin x + 1)/(1 + x²).",
              "बायाँ पक्ष d/dx[(1+x²)y] है; समाकलन व y(0)=1 से y = (sin x + 1)/(1 + x²) प्राप्त होता है।"
          ],
          [
              "Find the orthogonal trajectories of the family of rectangular hyperbolas xy = c.",
              "आयताकार अतिपरवलयों xy = c के परिवार की लाम्बिक संछेदी (orthogonal trajectories) ज्ञात करें।",
              "Differentiating xy = c gives y + x(dy/dx) = 0 ⇒ dy/dx = −y/x.",
              "dy/dx = −y/x को −dx/dy से बदलने पर x dx − y dy = 0 ⇒ x² − y² = k।।",
              "Differentiating xy = c gives y + x(dy/dx) = 0 ⇒ dy/dx = −y/x. Replacing dy/dx by −dx/dy gives dy/dx = x/y ⇒ y dy = x dx ⇒ x² − y² = k.",
              "dy/dx = −y/x को −dx/dy से बदलने पर x dx − y dy = 0 ⇒ x² − y² = k।"
          ],
          [
              "Solve homogeneous ODE: x dy/dx = y + x tan(y/x).",
              "समघात अवकल समीकरण x dy/dx = y + x tan(y/x) को हल करें।",
              "Substitute y = vx ⇒ v + x dv/dx = v + tan v ⇒ cot v dv = dx/x ⇒ ln|sin(y/x)| = ln|x| + C ⇒ sin(y/x) = kx.",
              "y = vx रखने पर cot v dv = dx/x ⇒ sin(y/x) = kx।।",
              "Substitute y = vx ⇒ v + x dv/dx = v + tan v ⇒ cot v dv = dx/x ⇒ ln|sin(y/x)| = ln|x| + C ⇒ sin(y/x) = kx.",
              "y = vx रखने पर cot v dv = dx/x ⇒ sin(y/x) = kx।"
          ]
      ],
      "maths-basic-bridge-12": [
          [
              "Solve the logarithmic inequality log_{0.5}(x² − 5x + 6) ≥ −1.",
              "लघुगणकीय असमिका log_{0.5}(x² − 5x + 6) ≥ −1 को हल करें।",
              "Domain requires x² − 5x + 6 > 0 ⇒ x ∈ (−∞, 2) ∪ (3, ∞).",
              "प्रांत x < 2 या x > 3 तथा आधार 0.5 < 1 से x²−5x+6 ≤ 2 ⇒ [1, 2) ∪ (3, 4]।।",
              "Domain requires x² − 5x + 6 > 0 ⇒ x ∈ (−∞, 2) ∪ (3, ∞). Base 0.5 < 1 reverses inequality: x² − 5x + 6 ≤ 2 ⇒ x² − 5x + 4 ≤ 0 ⇒ x ∈ [1, 4]. Intersecting gives [1, 2) ∪ (3, 4].",
              "प्रांत x < 2 या x > 3 तथा आधार 0.5 < 1 से x²−5x+6 ≤ 2 ⇒ [1, 2) ∪ (3, 4]।"
          ],
          [
              "Find the number of real solutions of |x² − 4| = 3x.",
              "|x² − 4| = 3x के वास्तविक हलों की संख्या ज्ञात करें।",
              "Since LHS ≥ 0, x ≥ 0.",
              "x ≥ 0 के दो प्रकरणों से x = 4 तथा x = 1 दो वैध हल प्राप्त होते हैं।।",
              "Since LHS ≥ 0, x ≥ 0. For x ≥ 2: x² − 3x − 4 = 0 ⇒ x = 4 (valid). For 0 ≤ x < 2: 4 − x² = 3x ⇒ x² + 3x − 4 = 0 ⇒ x = 1 (valid). Total = 2 solutions.",
              "x ≥ 0 के दो प्रकरणों से x = 4 तथा x = 1 दो वैध हल प्राप्त होते हैं।"
          ]
      ],
      "maths-basic-foundation-11": [
          [
              "Find all real x satisfying |x − 1| + |x − 3| + |x − 5| ≤ 6.",
              "|x − 1| + |x − 3| + |x − 5| ≤ 6 को संतुष्ट करने वाले सभी वास्तविक x ज्ञात करें।",
              "The piecewise-linear convex function has minimum 4 at x = 3 and slopes ±1 on [1, 3] and [3, 5], reaching 6 at x = 1 and x = 5.",
              "न्यूनतम मान x = 3 पर 4 है तथा x = 1, 5 पर मान 6 होता है, अतः x ∈ [1, 5]।।",
              "The piecewise-linear convex function has minimum 4 at x = 3 and slopes ±1 on [1, 3] and [3, 5], reaching 6 at x = 1 and x = 5. Hence x ∈ [1, 5].",
              "न्यूनतम मान x = 3 पर 4 है तथा x = 1, 5 पर मान 6 होता है, अतः x ∈ [1, 5]।"
          ],
          [
              "If α, β are roots of x² − px + q = 0, express α³ + β³ in terms of p and q.",
              "यदि x² − px + q = 0 के मूल α, β हों, तो α³ + β³ को p और q के पदों में लिखें।",
              "α + β = p and αβ = q, so α³ + β³ = (α + β)³ − 3αβ(α + β) = p³ − 3pq.",
              "α + β = p तथा αβ = q से α³ + β³ = p³ − 3pq।।",
              "α + β = p and αβ = q, so α³ + β³ = (α + β)³ − 3αβ(α + β) = p³ − 3pq.",
              "α + β = p तथा αβ = q से α³ + β³ = p³ − 3pq।"
          ]
      ],
      "maths-number-theory-olympiad": [
          [
              "Find all positive integers n such that n² + 20n + 11 is a perfect square.",
              "सभी धनात्मक पूर्णांक n ज्ञात करें जिनके लिए n² + 20n + 11 एक पूर्ण वर्ग हो।",
              "Write (n + 10)² − k² = 89 ⇒ (n + 10 − k)(n + 10 + k) = 89.",
              "(n+10)² − k² = 89 (अभाज्य) से n+10 = 45 ⇒ n = 35 एकमात्र हल है।।",
              "Write (n + 10)² − k² = 89 ⇒ (n + 10 − k)(n + 10 + k) = 89. Since 89 is prime, n + 10 − k = 1 and n + 10 + k = 89 ⇒ 2(n + 10) = 90 ⇒ n = 35.",
              "(n+10)² − k² = 89 (अभाज्य) से n+10 = 45 ⇒ n = 35 एकमात्र हल है।"
          ],
          [
              "Find the remainder when 7^{2025} is divided by 100.",
              "7^{2025} को 100 से भाग देने पर शेषफल ज्ञात करें।",
              "Since 7⁴ = 2401 ≡ 1 (mod 100), 7^{2025} = (7⁴)^{506} · 7 ≡ 1 · 7 = 7 (mod 100).",
              "7⁴ = 2401 ≡ 1 (mod 100) से 7^{2025} ≡ 7 (mod 100)।।",
              "Since 7⁴ = 2401 ≡ 1 (mod 100), 7^{2025} = (7⁴)^{506} · 7 ≡ 1 · 7 = 7 (mod 100).",
              "7⁴ = 2401 ≡ 1 (mod 100) से 7^{2025} ≡ 7 (mod 100)।"
          ]
      ],
      "maths-euclidean-geometry-olympiad": [
          [
              "In ΔABC, the angle bisector of ∠A meets BC at D. If AB = 6, AC = 8, and BC = 7, find AD.",
              "ΔABC में ∠A का कोण समद्विभाजक BC से D पर मिलता है। यदि AB = 6, AC = 8, BC = 7 हो, तो AD ज्ञात करें।",
              "By Angle Bisector Theorem, BD = 3, DC = 4.",
              "कोण समद्विभाजक प्रमेय से BD = 3, DC = 4; अतः AD² = 6×8 − 3×4 = 36 ⇒ AD = 6।।",
              "By Angle Bisector Theorem, BD = 3, DC = 4. Using Stewart theorem / bisector length formula AD² = AB·AC − BD·DC = 48 − 12 = 36 ⇒ AD = 6.",
              "कोण समद्विभाजक प्रमेय से BD = 3, DC = 4; अतः AD² = 6×8 − 3×4 = 36 ⇒ AD = 6।"
          ],
          [
              "Two chords AB and CD of a circle intersect inside at P. If AP = 4, PB = 9, and CP = 3, find PD.",
              "एक वृत्त की दो जीवाएँ AB और CD भीतर बिंदु P पर कटती हैं। यदि AP = 4, PB = 9, CP = 3 हो, तो PD ज्ञात करें।",
              "By Power of a Point (intersecting chords theorem), AP · PB = CP · PD ⇒ 4 × 9 = 3 × PD ⇒ PD = 12.",
              "जीवा प्रतिच्छेद प्रमेय से AP·PB = CP·PD ⇒ PD = 12।।",
              "By Power of a Point (intersecting chords theorem), AP · PB = CP · PD ⇒ 4 × 9 = 3 × PD ⇒ PD = 12.",
              "जीवा प्रतिच्छेद प्रमेय से AP·PB = CP·PD ⇒ PD = 12।"
          ]
      ],
      "maths-class-11-practicals": [
          [
              "Verify experimentally and algebraically why the number of relations from a 3-element set to a 2-element set is 64.",
              "3-अवयवी समुच्चय से 2-अवयवी समुच्चय पर संबंधों की संख्या 64 क्यों होती है, सिद्ध करें।",
              "The Cartesian product A × B has 3 × 2 = 6 ordered pairs, and every subset of A × B is a relation.",
              "A × B में 3×2 = 6 क्रमित युग्म हैं; प्रत्येक उपसमुच्चय एक संबंध है, अतः कुल संबंध = 2⁶ = 64।।",
              "The Cartesian product A × B has 3 × 2 = 6 ordered pairs, and every subset of A × B is a relation. Total subsets = 2⁶ = 64.",
              "A × B में 3×2 = 6 क्रमित युग्म हैं; प्रत्येक उपसमुच्चय एक संबंध है, अतः कुल संबंध = 2⁶ = 64।"
          ]
      ],
      "maths-class-12-practicals": [
          [
              "Using a graphical activity on [0, 2π], justify why f(x) = sin x is not one-one on [0, 2π] but invertible on [−π/2, π/2].",
              "[0, 2π] पर आलेख द्वारा स्पष्ट करें कि f(x) = sin x [0, 2π] पर एकैकी क्यों नहीं है, परंतु [−π/2, π/2] पर व्युत्क्रमणीय है।",
              "Any horizontal line y = c with 0 < c < 1 cuts y = sin x twice on [0, π], failing the horizontal line test.",
              "[0, 2π] में क्षैतिज रेखा y = c ग्राफ को दो बार काटती है, जबकि [−π/2, π/2] पर sin x निरंतर वर्धमान व आच्छादक होने से व्युत्क्रमणीय है।।",
              "Any horizontal line y = c with 0 < c < 1 cuts y = sin x twice on [0, π], failing the horizontal line test. Restricting to [−π/2, π/2] makes sin x strictly increasing with range [−1, 1], hence bijective and invertible.",
              "[0, 2π] में क्षैतिज रेखा y = c ग्राफ को दो बार काटती है, जबकि [−π/2, π/2] पर sin x निरंतर वर्धमान व आच्छादक होने से व्युत्क्रमणीय है।"
          ]
      ],
      "maths": [
          [
              "[JEE Adv] Find the number of real solutions of the equation |x − 1| + |x − 2| + |x − 3| = 2 + x²/100? Better: Solve sin x + sin 3x + sin 5x = 0 for x ∈ [0, π].",
              "[JEE Adv] अंतराल x ∈ [0, π] में समीकरण sin x + sin 3x + sin 5x = 0 के सभी वास्तविक हल ज्ञात करें।",
              "Group sin x + sin 5x = 2 sin 3x cos 2x.",
              "sin x + sin 5x = 2 sin 3x cos 2x लगाएँ।",
              "sin 3x (2 cos 2x + 1) = 0 ⇒ sin 3x = 0 (x = 0, π/3, 2π/3, π) or cos 2x = −1/2 (x = π/3, 2π/3). Distinct roots in [0, π]: 0, π/3, 2π/3, π (4 solutions).",
              "sin 3x(2 cos 2x + 1) = 0 ⇒ [0, π] में 4 हल: 0, π/3, 2π/3, π।"
          ],
          [
              "[JEE Adv] Evaluate the definite integral I = ∫₀^(π/2) [sin²x / (sin x + cos x)] dx.",
              "[JEE Adv] निश्चित समाकल I = ∫₀^(π/2) [sin²x / (sin x + cos x)] dx का मान ज्ञात करें।",
              "Use King’s property f(x) → f(π/2 − x) and add both.",
              "किंग प्रगुण I = ∫ f(π/2 − x)dx लगाकर दोनों को जोड़ें।",
              "2I = ∫₀^(π/2) 1/(sin x + cos x) dx = (1/√2) ∫₀^(π/2) sec(x − π/4) dx = (1/√2) ln(3 + 2√2) ⇒ I = (1/√2) ln(√2 + 1).",
              "2I = (1/√2) ln(3 + 2√2) ⇒ I = (1/√2) ln(√2 + 1)।"
          ],
          [
              "[JEE Adv] Find the shortest distance between the skew lines r = (î + 2ĵ + 3k̂) + λ(î − 3ĵ + 2k̂) and r = (4î + 5ĵ + 6k̂) + μ(2î + 3ĵ + k̂).",
              "[JEE Adv] विषमतलीय रेखाओं r = (î+2ĵ+3k̂) + λ(î−3ĵ+2k̂) व r = (4î+5ĵ+6k̂) + μ(2î+3ĵ+k̂) के बीच न्यूनतम दूरी ज्ञात करें।",
              "Use SD = |(a₂ − a₁) · (b₁ × b₂)| / |b₁ × b₂|.",
              "SD = |(a₂ − a₁) · (b₁ × b₂)| / |b₁ × b₂| लगाएँ।",
              "a₂−a₁ = 3î+3ĵ+3k̂, b₁×b₂ = −9î+3ĵ+9k̂, |b₁×b₂| = 3√19. Dot = −27+9+27 = 9 ⇒ SD = 9/(3√19) = 3/√19.",
              "b₁×b₂ = −9î+3ĵ+9k̂ ⇒ SD = 9 / (3√19) = 3/√19।"
          ]
      ],
      "physics-12": [
          [
              "[JEE Adv] Two concentric conducting spherical shells of radii R and 2R carry charges Q and −2Q. Find the electric field at r = 1.5R and potential at the inner shell (r = R).",
              "[JEE Adv] R व 2R त्रिज्या के दो संकेंद्री चालक खोलों पर क्रमशः Q व −2Q आवेश हैं। r = 1.5R पर विद्युत क्षेत्र और भीतरी खोल (r = R) पर विभव ज्ञात करें।",
              "Use Gauss’s law for E(1.5R) and superposition V(R) = kQ/R + k(−2Q)/(2R).",
              "E के लिए गॉस नियम और V(R) के लिए विभव अध्यारोपण लगाएँ।",
              "E(1.5R) = kQ/(1.5R)² = 4kQ/(9R²) outward. V(R) = kQ/R − kQ/R = 0!",
              "E(1.5R) = 4kQ/(9R²) बाहर की ओर; V(R) = kQ/R − k(2Q)/(2R) = 0!"
          ],
          [
              "[JEE Adv] In a Young’s double-slit experiment (d = 1 mm, D = 1 m, λ = 600 nm), a thin glass slab (μ = 1.5, thickness t = 12 μm) is placed in front of one slit. Find the shift of the central maximum.",
              "[JEE Adv] यंग द्वि-स्लिट प्रयोग (d=1mm, D=1m, λ=600nm) में एक स्लिट के सामने μ=1.5 व t=12μm की कांच पट्टिका रखी जाती है। केंद्रीय उच्चिष्ठ का विस्थापन ज्ञात करें।",
              "Path shift = (μ − 1)t, fringe shift Δy = (D/d)(μ − 1)t.",
              "पथांतर (μ − 1)t से विस्थापन Δy = (D/d)(μ − 1)t निकालें।",
              "Δy = (1 / 10⁻³) × 0.5 × 12×10⁻⁶ = 6×10⁻³ m = 6 mm (= 10 fringes).",
              "Δy = 6 mm (10 फ्रिंजों के बराबर विस्थापन)।"
          ],
          [
              "[JEE Adv] A radioactive nucleus X decays to stable Y with half-life T₁/₂ = 10 days. At t = 0, only X is present. Find the time when the ratio of nuclei N_Y / N_X = 7.",
              "[JEE Adv] रेडियोधर्मी नाभिक X (T₁/₂ = 10 दिन) स्थिर Y में क्षय होता है। प्रारंभ में केवल X है। किस समय N_Y / N_X = 7 होगा?",
              "N_X + N_Y = N₀ ⇒ N_X = N₀/8 = N₀ (1/2)³.",
              "N_X/N₀ = 1/(1 + 7) = 1/8 = (1/2)³।",
              "3 half-lives ⇒ t = 3 × 10 = 30 days.",
              "3 अर्ध-आयु ⇒ t = 3 × 10 = 30 दिन।"
          ]
      ]
  };

  function pickPool(chId) {
    if (HARD_Q[chId]) return HARD_Q[chId];
    if (/^chemistry/.test(chId)) return HARD_Q['chemistry'];
    if (/^maths/.test(chId)) return HARD_Q['maths'];
    if (/electro|current|magnet|emi|alternating|optics|dual|atom|nuclei|semiconductor|bridge-12|practicals/.test(chId)) return HARD_Q['physics-12'];
    return HARD_Q['physics-laws-of-motion'];
  }

  var GENERIC_PQ_RE = /Apply .* directly|Direct formula|सीधे मुख्य सूत्र का उपयोग करें|Solve a .* problem on|PYQ-style numerical on|पर JEE Main पैटर्न प्रश्न|\[Olympiad\] (?:Extend|Analyze|Predict|Find T for) .* in |Board Level.*State(?:, explain,)? and derive/i;

  function makeHardPqHtml(lv, q, h, s, isHi) {
    var L = function (e, hi) { return isHi ? hi : e; };
    return '<article class="practice-question" data-level="' + lv + '">' +
      '<h4>' + L('Hard Problem', 'कठिन अभ्यास प्रश्न') + ' · ' + lv + '</h4>' +
      '<p>' + q + '</p>' +
      '<details><summary>' + L('Reveal hint', 'संकेत देखें') + '</summary><p>' + h + '</p></details>' +
      '<details><summary>' + L('Reveal step-by-step solution', 'उत्तर व विधि देखें') + '</summary><p>' + s + '</p></details>' +
      '</article>';
  }

  // 3. Patch ALL 100 chapters in both EN and HI
  CH.forEach(function (ch) {
    var pool = pickPool(ch.id || '');
    (ch.sections || []).forEach(function (sec, sIdx) {
      if (!sec || !sec.body) return;
      var enH = (sec.h && sec.h.en) || '';
      if (/30 Hard|Chapter practice/i.test(enH)) return;

      ['en', 'hi'].forEach(function (lang) {
        var isHi = lang === 'hi';
        var html = sec.body[lang] || '';
        if (!html) return;

        function unpackItem(it) {
          if (Array.isArray(it)) {
            return { qEn: it[0] || '', qHi: it[1] || it[0] || '', hEn: it[2] || '', hHi: it[3] || it[2] || '', sEn: it[4] || '', sHi: it[5] || it[4] || '' };
          }
          return { qEn: it.qEn || '', qHi: it.qHi || it.qEn || '', hEn: it.hEn || '', hHi: it.hHi || it.hEn || '', sEn: it.sEn || '', sHi: it.sHi || it.sEn || '' };
        }

        // A. Fix missing .ex (Solved Example)
        if (!/class="ex"/.test(html)) {
          var item = unpackItem(pool[sIdx % pool.length]);
          if (item.qEn && item.sEn) {
            var exHtml = '<article class="ex"><div class="exh"><b>' + (isHi ? 'कठिन हल किया गया उदाहरण' : 'Hard Solved Example') + '</b><span class="pill">JEE Advanced / Olympiad</span></div>' +
              '<div class="exq">' + (isHi ? item.qHi : item.qEn) + '</div>' +
              '<div class="sol-l">' + (isHi ? 'हल' : 'Solution') + '</div>' +
              '<div class="exa">' + (isHi ? item.sHi : item.sEn) + '</div></article>';
            html += exHtml;
          }
        }

        // B. Fix missing .practice-question or replace generic placeholder practice questions
        if (!/class="practice-question"/.test(html)) {
          var pItem = unpackItem(pool[sIdx % pool.length]);
          if (pItem.qEn && pItem.sEn) {
            html += makeHardPqHtml('Level 4 · JEE Advanced', isHi ? pItem.qHi : pItem.qEn, isHi ? pItem.hHi : pItem.hEn, isHi ? pItem.sHi : pItem.sEn, isHi);
          }
        } else {
          var qCounter = 0;
          html = html.replace(/<article class="practice-question"[^>]*data-level="([^"]*)"[^>]*>[\s\S]*?<\/article>/g, function (full, lv) {
            if (!GENERIC_PQ_RE.test(full)) return full;
            var item = unpackItem(pool[(sIdx + qCounter) % pool.length]);
            qCounter++;
            if (!item.qEn || !item.sEn) return full;
            return makeHardPqHtml(lv || 'Level 4 · JEE Advanced', isHi ? item.qHi : item.qEn, isHi ? item.hHi : item.hEn, isHi ? item.sHi : item.sEn, isHi);
          });
        }

        sec.body[lang] = html;
      });
    });
  });
})();
