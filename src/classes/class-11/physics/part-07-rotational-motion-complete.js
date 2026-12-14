// Part 7 Complete Upgrade: Class 11 Physics — Chapter 6: System of Particles and Rotational Motion
// Preserves ALL 35 original topics of Chapter 6 in exact order and upgrades EVERY topic
// with the 18-point structure + hard JEE Advanced / Olympiad examples & 5-level questions
// + interactive 2D sliders (com_2d, torque_2d, moi_2d, rolling_race) + selective 3D models.
(function () {
  'use strict';
  var CH = window.VENU_CHAPTERS_DATA || [];
  var DG = window.VENU_DG || {};

  DG['phys6_com_i2d'] = window.VENU_I2D_SVG('com_2d');
  DG['phys6_torque_i2d'] = window.VENU_I2D_SVG('torque_2d');
  DG['phys6_moi_i2d'] = window.VENU_I2D_SVG('moi_2d');
  DG['phys6_roll_i2d'] = window.VENU_I2D_SVG('rolling_race');

  function cleanTitle(str) {
    return String(str || '').replace(/^\d+(?:\.\d+)*\.?\s*/, '').replace(/\s*—\s*अवधारणा$/, '').trim();
  }

  var BANK = [
    {
      re: /System of particles|Centre of mass: definition|Centre of mass of two|Centre of mass of many|Centre of mass of a continuous|Centre of mass of a uniform rod|Centre of gravity/i,
      dgOverride: 'phys6_com_i2d',
      defEn: '<b>Center of Mass (CM):</b> Weighted mean position where total mass behaves as if concentrated: R_cm = (Σm_i r_i)/(Σm_i) = (1/M)∫r dm. <b>Two Particles:</b> r₁ = m₂d/(m₁+m₂), r₂ = m₁d/(m₁+m₂). <b>Center of Gravity:</b> Point where net gravitational torque vanishes (coincides with CM in uniform g).',
      defHi: '<b>द्रव्यमान केंद्र (CM):</b> वह बिंदु जहाँ निकाय का संपूर्ण द्रव्यमान केंद्रित माना जा सकता है: R_cm = (Σm_i r_i)/M = (1/M)∫r dm। <b>दो कण:</b> r₁ = m₂d/(m₁+m₂)। <b>गुरुत्व केंद्र:</b> जहाँ कुल गुरुत्वीय बलाघूर्ण शून्य हो (समान g में CM से संपाती)।',
      physEn: 'CM always lies closer to the HEAVIER mass (m₁r₁ = m₂r₂) and does NOT have to lie inside the physical material (e.g., CM of a ring or hollow sphere is at the empty center)!',
      physHi: 'द्रव्यमान केंद्र हमेशा भारी कण के अधिक निकट होता है (m₁r₁ = m₂r₂) और यह वस्तु के बाहर/खाली स्थान में भी हो सकता है (जैसे वलय का केंद्र)!',
      fx: [['Standard CM Positions', 'मानक द्रव्यमान केंद्र', 'Semicircular Ring: 2R/π ; Semicircular Disc: 4R/(3π) ; Hollow Hemisphere: R/2 ; Solid Hemisphere: 3R/8 ; Solid Cone: h/4 from base']],
      derivEn: 'For a semicircular disc of radius R, slice into semicircular rings of radius r and mass dm = σ(πr dr): y_cm = (1/M)∫₀^R (2r/π) σπr dr = [2/(½πR²)] (R³/3) = 4R/(3π).',
      derivHi: 'अर्धवृत्ताकार चकती को r त्रिज्या की पतली अर्ध-वलयों में बाँटकर y_cm = (2r/π) का समाकलन करने पर 4R/(3π) मिलता है।',
      rulesEn: 'For a body with a cut-out cavity, treat the cavity as NEGATIVE mass: R_cm = (M_full R_full − m_cavity r_cavity) / (M_full − m_cavity)!',
      rulesHi: 'खोखली कैविटी वाले पिंड के लिए कटे हुए भाग को ऋणात्मक द्रव्यमान मानकर R_cm = (M₁r₁ − M₂r₂)/(M₁ − M₂) लगाएँ!',
      trickEn: 'In 2D/3D laminar/solid bodies, mass is proportional to Area (2D) or Volume (3D) for uniform density—no need to compute ρ!',
      trickHi: 'समान घनत्व वाले 2D पटल में द्रव्यमान के स्थान पर क्षेत्रफल और 3D ठोस में आयतन रखकर सीधे CM निकालें!',
      trapEn: 'Assuming Center of Mass and Center of Gravity are always identical—for a mountain or tall skyscraper in non-uniform g, CG lies slightly BELOW CM!',
      trapHi: 'हर जगह CM व CG को एक ही मान लेना—असमान गुरुत्व में विशाल इमारतों का CG, CM से थोड़ा नीचे होता है!',
      qEn: '[JEE Adv] From a uniform circular disc of radius R, a circular hole of radius R/2 is cut out with its edge touching the center of the original disc. Find the shift in the Center of Mass.',
      qHi: '[JEE Adv] R त्रिज्या की एकसमान चकती से R/2 त्रिज्या की छोटी चकती इस प्रकार काटी जाती है कि उसका किनारा बड़ी चकती के केंद्र को स्पर्श करे। शेष भाग के द्रव्यमान केंद्र का विस्थापन ज्ञात करें।',
      sEn: 'Original mass ∝ R² at x = 0. Cut hole mass ∝ (R/2)² = R²/4 at x = +R/2. Using negative mass method: x_cm = [R²(0) − (R²/4)(R/2)] / (R² − R²/4) = −(R/8)/(3/4) = −R/6 (shifted R/6 opposite to hole).',
      sHi: 'मूल क्षेत्रफल R² (x=0), कटा भाग R²/4 (x = +R/2)। ऋणात्मक द्रव्यमान विधि से x_cm = [0 − (R²/4)(R/2)] / (3R²/4) = −R/6।'
    },
    {
      re: /Motion of centre of mass|Momentum of a system|Conservation of momentum for a system/i,
      dgOverride: 'phys6_com_i2d',
      defEn: '<b>Motion of CM:</b> M V_cm = Σm_i v_i = P_total ; M A_cm = ΣF_ext. <b>CM Frame:</b> If F_ext = 0, V_cm = constant; if system starts from rest with F_ext = 0, CM stays AT REST (Σm_i Δr_i = 0)!',
      defHi: '<b>द्रव्यमान केंद्र की गति:</b> M V_cm = Σm_i v_i = P_total तथा M A_cm = ΣF_ext। यदि F_ext = 0 और निकाय विराम से चले, तो CM स्थिर रहता है (Σm_i Δr_i = 0)!',
      physEn: 'When a projectile explodes in mid-air, fragments fly everywhere, yet their CM continues on the EXACT SAME PARABOLA until the first fragment hits the ground!',
      physHi: 'हवा में बम फटने पर टुकड़े अलग-अलग दिशा में जाते हैं, फिर भी जब तक पहला टुकड़ा जमीन से न टकराए, द्रव्यमान केंद्र ठीक उसी परवलय पर चलता रहता है!',
      fx: [['CM Kinematics & Boat Shift', 'CM गतिकी व नाव विस्थापन', 'M A_cm = ΣF_ext ; Σm_i Δx_i = 0 (when V_cm = 0) ; Boat shift: Δx_boat = m L / (M + m)']],
      derivEn: 'Differentiate M R_cm = Σm_i r_i twice w.r.t. t: M A_cm = Σm_i a_i = ΣF_ext + ΣF_int = ΣF_ext (internal forces cancel).',
      derivHi: 'M R_cm = Σm_i r_i का दो बार अवकलन करने पर M A_cm = ΣF_ext प्राप्त होता है क्योंकि आंतरिक बल कट जाते हैं।',
      rulesEn: 'To use Σm_i Δx_i = 0, verify BOTH: (1) F_ext,x = 0, AND (2) initial velocity of CM along x is zero!',
      rulesHi: 'Σm_i Δx_i = 0 लगाने से पहले जाँचें कि x-दिशा में बाह्य बल शून्य हो और CM का प्रारंभिक वेग भी शून्य हो!',
      trickEn: 'In "man walking on a plank/boat" or "block sliding down movable wedge": use m₁(Δx_rel + Δx_2) + m₂ Δx_2 = 0 ⇒ Δx_2 = −m₁ Δx_rel / (m₁ + m₂)!',
      trickHi: 'नाव/तख्ते पर चलते व्यक्ति या चल कील पर फिसलते गुटके में सीधे Δx_wedge = −m Δx_rel / (M + m) लगाएँ!',
      trapEn: 'Thinking CM stays fixed even after one explosion fragment hits the ground—the ground exerts an external normal impulse, changing A_cm!',
      trapHi: 'एक टुकड़े के जमीन से टकराने के बाद भी CM को उसी परवलय पर मानते रहना—जमीन का बाह्य बल CM का पथ बदल देता है!',
      qEn: '[JEE Adv] A smooth wedge of mass M and horizontal base length b rests on a smooth floor. A small block of mass m slides from the top of the wedge to the bottom. Find the horizontal displacement of the wedge.',
      qHi: '[JEE Adv] चिकने फर्श पर M द्रव्यमान व b क्षैतिज आधार वाली चिकनी कील रखी है। इसके शीर्ष से m द्रव्यमान का गुटका नीचे फिसलता है। कील का क्षैतिज विस्थापन ज्ञात करें।',
      sEn: 'Zero horizontal external force and system starts from rest ⇒ Δx_cm = 0. Let wedge move left by x; block moves right relative to wedge by b, so ground displacement of block is (b − x) right. Thus M(−x) + m(b − x) = 0 ⇒ x = mb / (M + m).',
      sHi: 'क्षैतिज बाह्य बल शून्य व प्रारंभिक वेग शून्य ⇒ M(−x) + m(b − x) = 0 ⇒ कील का विस्थापन x = mb / (M + m)।'
    },
    {
      re: /Torque: turning effect|Moment of force and lever arm|Angular momentum of a particle|Torque and rate of change|Angular impulse/i,
      has3D: true,
      d3Key: 'torque3d',
      dgOverride: 'phys6_torque_i2d',
      defEn: '<b>Torque:</b> τ = r × F, |τ| = r F sin θ = F · r_⊥ (N·m). <b>Angular Momentum of Particle:</b> L = r × p = m(r × v), |L| = m v r_⊥. <b>Rotational 2nd Law:</b> τ_ext = dL/dt. <b>Angular Impulse:</b> ∫τ dt = ΔL.',
      defHi: '<b>बल आघूर्ण (τ):</b> τ = r × F, |τ| = r F sin θ = F · r_⊥। <b>कण का कोणीय संवेग:</b> L = r × p = m v r_⊥। <b>नियम:</b> τ_ext = dL/dt; <b>कोणीय आवेग:</b> ∫τ dt = ΔL।',
      physEn: 'A particle moving in a STRAIGHT LINE not passing through origin O STILL has non-zero constant angular momentum L = m v d_⊥ about O!',
      physHi: 'मूलबिंदु O से न गुजरने वाली सीधी रेखा में चलते कण का भी O के सापेक्ष कोणीय संवेग अशून्य व नियत (L = m v d_⊥) होता है!',
      fx: [['Torque & Angular Momentum', 'बलाघूर्ण व कोणीय संवेग', 'τ = r × F ; L = r × p ; τ_ext = dL/dt = Iα ; J_ang = ∫τ dt = ΔL']],
      derivEn: 'Differentiate L = r × p: dL/dt = (dr/dt) × p + r × (dp/dt) = v × (mv) + r × F = 0 + τ = τ.',
      derivHi: 'L = r × p का अवकलन करने पर (v × mv) = 0 हो जाता है और dL/dt = r × F = τ सिद्ध होता है।',
      rulesEn: 'τ = dL/dt holds directly about (1) any fixed inertial point, (2) the Center of Mass (even if CM accelerates!), or (3) a point accelerating parallel to r_cm.',
      rulesHi: 'τ = dL/dt सीधे लागू होता है: (1) स्थिर जड़त्वीय बिंदु के सापेक्ष, या (2) द्रव्यमान केंद्र CM के सापेक्ष (भले ही CM त्वरित हो)!',
      trickEn: 'For a projectile launched at speed u, angle θ: torque of gravity about launch point at time t is τ = −mg(u cos θ · t) k̂, and integrating gives L(t) = −½ mg u cos θ t² k̂!',
      trickHi: 'प्रक्षेप्य का प्रक्षेपण बिंदु के सापेक्ष कोणीय संवेग सीधे L = m(r × v) या ∫τ dt = −½ mg u cos θ t² से निकालें!',
      trapEn: 'Writing τ = Iα about a moving non-CM point without adding the pseudo torque −r_cm × (M a_O)!',
      trapHi: 'त्वरित गैर-CM बिंदु के सापेक्ष बिना छद्म बलाघूर्ण जोड़े सीधे τ = Iα लगा देना!',
      qEn: '[JEE Adv] A particle of mass m is projected from origin with speed u at angle θ above horizontal. Find its angular momentum about the origin at the instant it reaches the highest point.',
      qHi: '[JEE Adv] m द्रव्यमान के कण को मूलबिंदु से u चाल व θ कोण पर प्रक्षेपित किया जाता है। उच्चतम बिंदु पर पहुँचने के क्षण मूलबिंदु के सापेक्ष इसका कोणीय संवेग ज्ञात करें।',
      sEn: 'At highest point, velocity v = (u cos θ)î is horizontal at height H = u² sin²θ/(2g). Perpendicular lever arm from origin to line of v is H! Thus |L| = m v H = m (u cos θ) [u² sin²θ / (2g)] = (m u³ sin²θ cos θ)/(2g) (into plane, −k̂).',
      sHi: 'उच्चतम बिंदु पर वेग v = u cos θ क्षैतिज है और मूलबिंदु से लंबवत दूरी H = u² sin²θ/(2g) है। अतः L = m v H = (m u³ sin²θ cos θ)/(2g)।'
    },
    {
      re: /Conservation of angular momentum|Impulsive collision of a particle with a pivoted/i,
      has3D: true,
      d3Key: 'torque3d',
      defEn: '<b>Conservation of Angular Momentum:</b> If net external torque about a fixed axis/point is zero (τ_ext = 0), then L = Iω = constant (I₁ω₁ = I₂ω₂).',
      defHi: '<b>कोणीय संवेग संरक्षण:</b> यदि किसी अक्ष के परितः कुल बाह्य बलाघूर्ण शून्य हो (τ_ext = 0), तो L = Iω = नियत (I₁ω₁ = I₂ω₂)।',
      physEn: 'When an ice skater pulls her arms in, I decreases, so ω increases—and rotational kinetic energy K = L²/(2I) INCREASES because her muscles do internal work!',
      physHi: 'बर्फ पर नाचता खिलाड़ी हाथ समेटता है तो I घटने से ω बढ़ता है—और घूर्णी गतिज ऊर्जा K = L²/(2I) भी बढ़ती है क्योंकि आंतरिक पेशीय बल कार्य करते हैं!',
      fx: [['Angular Conservation & Pivoted Hit', 'कोणीय संवेग संरक्षण', 'τ_ext = 0 ⇒ I₁ω₁ = I₂ω₂ ; K_rot = L²/(2I) ; Pivoted hit: m u d = (I_hinge + m d²) ω']],
      derivEn: 'From τ_ext = dL/dt: when τ_ext = 0, dL/dt = 0 ⇒ L_initial = L_final.',
      derivHi: 'τ_ext = dL/dt में τ_ext = 0 रखने पर L_initial = L_final सिद्ध होता है।',
      rulesEn: 'In a collision with a pivoted rod, linear momentum is NOT conserved (the hinge exerts an impulsive reaction!), so ALWAYS conserve ANGULAR MOMENTUM about the hinge!',
      rulesHi: 'कब्जे (hinge) से जुड़ी छड़ से टक्कर में कब्जा आवेगी प्रतिक्रिया लगाता है, अतः रेखीय संवेग संरक्षित नहीं रहता—हमेशा कब्जे के सापेक्ष कोणीय संवेग संरक्षित करें!',
      trickEn: 'In any system where mass is gently dropped onto a rotating disc (zero tangential speed), I increases to I + mR², so ω_new = Iω₀/(I + mR²), and ΔK_loss = ½ (I·mR²)/(I + mR²) ω₀²!',
      trickHi: 'घूमती चकती पर धीरे से द्रव्यमान रखने पर ω_new = Iω₀/(I + mR²) होता है।',
      trapEn: 'Conserving linear momentum or kinetic energy in a sticky collision with a pivoted rod.',
      trapHi: 'कब्जित छड़ से अप्रत्यास्थ टक्कर में रेखीय संवेग या गतिज ऊर्जा संरक्षित कर देना।',
      qEn: '[JEE Adv] A uniform rod of mass M and length L is pivoted at its top end and hangs vertically at rest. A bullet of mass m moving horizontally at speed u strikes the bottom end and gets embedded in it. Find the angular velocity ω just after impact.',
      qHi: '[JEE Adv] M द्रव्यमान व L लंबाई की समरूप छड़ ऊपरी सिरे पर कब्जित होकर ऊर्ध्वाधर लटकी है। u चाल से क्षैतिज चलती m द्रव्यमान की गोली निचले सिरे में धँस जाती है। टक्कर के ठीक बाद कोणीय वेग ω ज्ञात करें।',
      sEn: 'About the hinge, hinge reaction has zero lever arm (τ_hinge = 0), so angular momentum is conserved: m u L = (ML²/3 + mL²) ω ⇒ ω = (3mu) / [(M + 3m)L].',
      sHi: 'कब्जे के सापेक्ष कब्जे के बल का बलाघूर्ण शून्य है, अतः कोणीय संवेग संरक्षण से m u L = (ML²/3 + mL²) ω ⇒ ω = (3mu)/[(M + 3m)L]।'
    },
    {
      re: /Rigid body and rotational|Angular displacement|Angular velocity|Angular acceleration|Equations of rotational kinematics/i,
      defEn: '<b>Rigid Body:</b> Distance between any two particles stays fixed. Every point shares the same angular velocity ω = dθ/dt and angular acceleration α = dω/dt. <b>Constant α Equations:</b> ω = ω₀ + αt, θ = ω₀t + ½αt², ω² = ω₀² + 2αθ.',
      defHi: '<b>दृढ़ पिंड:</b> किसी भी दो कणों के बीच की दूरी नियत रहती है। पूरे पिंड का कोणीय वेग ω = dθ/dt व त्वरण α = dω/dt समान होता है। <b>समीकरण:</b> ω = ω₀ + αt, θ = ω₀t + ½αt², ω² = ω₀² + 2αθ।',
      physEn: 'Linear velocity of any point at position r from axis is v = ω × r (tangential speed v = ωr), and total acceleration has tangential a_t = αr and centripetal a_c = ω²r.',
      physHi: 'अक्ष से r दूरी वाले कण का रेखीय वेग v = ω × r तथा कुल त्वरण के दो घटक a_t = αr व a_c = ω²r होते हैं।',
      fx: [['Rotational Kinematics', 'घूर्णन गतिकी समीकरण', 'ω = ω₀ + αt ; θ = ω₀t + ½αt² ; ω² = ω₀² + 2αθ ; v = ω × r ; θ_n = ω₀ + α(n − ½)']],
      derivEn: 'Integrate α = dω/dt = const to get ω = ω₀ + αt; integrate dθ/dt = ω₀ + αt to get θ = ω₀t + ½αt².',
      derivHi: 'α = dω/dt का समाकलन करने पर ω = ω₀ + αt व पुनः समाकलन से θ = ω₀t + ½αt² प्राप्त होता है।',
      rulesEn: 'Always convert revolutions per minute (RPM) to rad/s first: ω = 2π(RPM)/60. And θ = 2π × (number of revolutions).',
      rulesHi: 'प्रश्नों में हमेशा RPM को rad/s में बदलें: ω = 2π × RPM / 60।',
      trickEn: 'When α is variable (e.g., α = −kω), use α = ω(dω/dθ) to relate ω and θ directly without time t!',
      trickHi: 'यदि α परिवर्ती हो (जैसे α = −kω), तो α = ω(dω/dθ) का उपयोग कर सीधे ω और θ में संबंध निकालें!',
      trapEn: 'Mixing degrees or revolutions into ω = ω₀ + αt without converting to radians.',
      trapHi: 'रेडियन में बदले बिना चक्करों या डिग्री को सीधे घूर्णन समीकरण में रख देना।',
      qEn: '[JEE Adv] A flywheel rotating at ω₀ experiences angular retardation α = −k√ω. Find the total number of revolutions it completes before coming to rest.',
      qHi: '[JEE Adv] ω₀ कोणीय वेग से घूमते पहिए पर कोणीय मंदन α = −k√ω लगता है। रुकने से पहले यह कुल कितने चक्कर लगाएगा?',
      sEn: 'ω(dω/dθ) = −k√ω ⇒ √ω dω = −k dθ. Integrate from ω₀ to 0 and 0 to θ: −(2/3)ω₀^{3/2} = −kθ ⇒ θ = 2ω₀^{3/2}/(3k). Revolutions N = θ/(2π) = ω₀^{3/2}/(3πk).',
      sHi: 'ω(dω/dθ) = −k√ω ⇒ ∫√ω dω = −∫k dθ से θ = 2ω₀^{3/2}/(3k) तथा चक्कर N = ω₀^{3/2}/(3πk)।'
    },
    {
      re: /Moment of inertia|Radius of gyration|Standard moments of inertia|Parallel axis theorem|Perpendicular axis theorem|Moment of inertia of composite|Moment of inertia by integration/i,
      has3D: true,
      d3Key: 'moi3d',
      dgOverride: 'phys6_moi_i2d',
      defEn: '<b>Moment of Inertia:</b> I = Σm_i r_i² = ∫r² dm (kg·m²). <b>Radius of Gyration:</b> K = √(I/M). <b>Parallel Axis:</b> I = I_cm + Md². <b>Perpendicular Axis (planar lamina only):</b> I_z = I_x + I_y.',
      defHi: '<b>जड़त्व आघूर्ण:</b> I = Σm_i r_i² = ∫r² dm। <b>परिभ्रमण त्रिज्या:</b> K = √(I/M)। <b>समांतर अक्ष प्रमेय:</b> I = I_cm + Md²। <b>लंबवत अक्ष प्रमेय (केवल समतल पटल):</b> I_z = I_x + I_y।',
      physEn: 'I is NOT an intrinsic constant of a body—it depends on BOTH the mass distribution and the exact axis of rotation! Mass farther from axis increases I quadratically (r²).',
      physHi: 'जड़त्व आघूर्ण पिंड के साथ-साथ घूर्णन अक्ष की स्थिति पर निर्भर करता है; अक्ष से दूरी r बढ़ने पर I, r² के अनुपात में बढ़ता है!',
      fx: [['Standard I & Axis Theorems', 'मानक I व प्रमेय', 'Rod(CM): ML²/12 ; Rod(end): ML²/3 ; Ring: MR² ; Disc/Cyl: ½MR² ; Hollow Sph: (2/3)MR² ; Solid Sph: (2/5)MR² ; I = I_cm + Md² ; I_z = I_x + I_y']],
      derivEn: 'Uniform rod (M, L) about CM: I = ∫_{-L/2}^{L/2} x² (M/L)dx = (M/L)[x³/3]_{-L/2}^{L/2} = ML²/12. By parallel axis at end (d = L/2): I_end = ML²/12 + M(L/2)² = ML²/3.',
      derivHi: 'छड़ के मध्य से I = ∫ x² (M/L)dx = ML²/12। सिरे पर समांतर अक्ष प्रमेय से I_end = ML²/12 + M(L/2)² = ML²/3।',
      rulesEn: 'Perpendicular Axis Theorem (I_z = I_x + I_y) applies ONLY to flat 2D planar laminas—NEVER apply it to a 3D sphere or cylinder!',
      rulesHi: 'लंबवत अक्ष प्रमेय I_z = I_x + I_y केवल समतल 2D पटल (वलय, चकती, आयताकार प्लेट) पर ही लागू होता है, 3D गोले पर कभी नहीं!',
      trickEn: 'In Parallel Axis Theorem I = I_cm + Md², one of the two parallel axes MUST pass through the Center of Mass! Also for a cavity, subtract I_cavity about the SAME axis.',
      trickHi: 'समांतर अक्ष प्रमेय में एक अक्ष का CM से गुजरना अनिवार्य है। कैविटी वाले पिंड में उसी अक्ष के परितः कटे भाग का I घटाएँ!',
      trapEn: 'Applying I_z = I_x + I_y to a solid sphere or applying I = I₁ + Md² when neither axis passes through CM!',
      trapHi: '3D गोले पर लंबवत अक्ष प्रमेय लगा देना, या बिना CM अक्ष के सीधे I = I₁ + Md² लगा देना!',
      qEn: '[JEE Adv] Find the moment of inertia of a uniform square plate of mass M and side a about an axis in its plane passing through its center and making an arbitrary angle θ with one side.',
      qHi: '[JEE Adv] M द्रव्यमान व a भुजा वाली एकसमान वर्गाकार प्लेट का इसके तल में केंद्र से गुजरने वाली तथा किसी भी कोण θ पर झुकी अक्ष के परितः जड़त्व आघूर्ण ज्ञात करें।',
      sEn: 'By symmetry, I_x = I_y = Ma²/12 along the two sides. By perpendicular axis theorem, I_z = I_x + I_y = Ma²/6. For ANY axis in the plane at angle θ, by symmetry of the 90°-rotated perpendicular axis in the plane, I(θ) + I(θ+90°) = I_z and I(θ) = I(θ+90°) ⇒ I(θ) = Ma²/12 (independent of θ)!',
      sHi: 'सममिति से वर्ग के तल में किसी भी केंद्र-गुजरने वाली अक्ष के परितः I_x\' = I_y\' तथा लंबवत अक्ष प्रमेय से I_z = Ma²/6 ⇒ I(θ) = Ma²/12 (कोण θ से स्वतंत्र)!'
    },
    {
      re: /Rotational kinetic energy|Rolling motion and energy|Comparing rolling bodies|Rolling down an inclined/i,
      has3D: true,
      d3Key: 'rolling3d',
      dgOverride: 'phys6_roll_i2d',
      defEn: '<b>Pure Rolling (No Slipping):</b> Contact point has zero instantaneous velocity w.r.t. ground: v_cm = ωR and a_cm = αR. <b>Total Rolling KE:</b> K = ½Mv_cm² + ½I_cm ω² = ½Mv_cm² (1 + K²/R²). <b>Incline Acceleration:</b> a = g sin θ / (1 + K²/R²).',
      defHi: '<b>शुद्ध लुढ़कन (बिना फिसले):</b> संपर्क बिंदु का तात्क्षणिक वेग शून्य: v_cm = ωR व a_cm = αR। <b>कुल ऊर्जा:</b> K = ½Mv_cm²(1 + K²/R²)। <b>आनत तल पर त्वरण:</b> a = g sin θ / (1 + K²/R²)।',
      physEn: 'In pure rolling on a stationary surface, static friction does ZERO WORK because the contact point is momentarily at rest—so mechanical energy is conserved!',
      physHi: 'स्थिर सतह पर शुद्ध लुढ़कन में संपर्क बिंदु क्षणिक विराम में रहता है, अतः स्थैतिक घर्षण का कार्य शून्य होता है और यांत्रिक ऊर्जा संरक्षित रहती है!',
      fx: [['Pure Rolling & Incline', 'शुद्ध लुढ़कन सूत्र', 'v_cm = ωR ; K_total = ½Mv²(1 + K²/R²) ; a = g sin θ/(1 + K²/R²) ; f_r = mg sin θ/(1 + R²/K²) ; μ_min = tan θ/(1 + R²/K²)']],
      derivEn: 'Energy down height h: mgh = ½Mv²(1 + K²/R²) ⇒ v = √[2gh/(1 + K²/R²)]. Differentiating v² = 2as (s = h/sin θ) gives a = g sin θ/(1 + K²/R²).',
      derivHi: 'ऊर्जा संरक्षण mgh = ½Mv²(1 + K²/R²) से v व गति के समीकरण से a = g sin θ/(1 + K²/R²) प्राप्त होता है।',
      rulesEn: 'Velocities on a rolling wheel: Bottom = 0, Center = v_cm, Top = 2v_cm, Front/Back horizontal endpoints = √2 v_cm!',
      rulesHi: 'लुढ़कते पहिए पर: निम्नतम बिंदु वेग = 0, केंद्र = v_cm, शीर्ष = 2v_cm, तथा क्षैतिज सिरों पर √2 v_cm!',
      trickEn: 'Smaller K²/R² wins the rolling race! Order from fastest to slowest: Solid Sphere (2/5) > Solid Cylinder/Disc (1/2) > Hollow Sphere (2/3) > Ring/Hollow Cylinder (1).',
      trickHi: 'सबसे कम K²/R² वाला पिंड रेस जीतता है: ठोस गोला (2/5) > चकती/ठोस बेलन (1/2) > खोखला गोला (2/3) > वलय (1)!',
      trapEn: 'Assuming friction is μ_s mg cos θ during pure rolling—actual static friction is f_r = mg sin θ/(1 + R²/K²), and if μ_s < tan θ/(1 + R²/K²), pure rolling FAILS and slipping occurs!',
      trapHi: 'शुद्ध लुढ़कन में घर्षण को μ_s mg cos θ मान लेना—सही घर्षण mg sin θ/(1 + R²/K²) होता है!',
      qEn: '[JEE Adv] A solid sphere and a hollow cylinder of the same mass and radius roll without slipping down an incline of angle 30°. Find the ratio of their accelerations and the minimum coefficient of friction μ_min required for the hollow cylinder not to slip.',
      qHi: '[JEE Adv] समान द्रव्यमान व त्रिज्या का ठोस गोला और खोखला बेलन 30° आनत तल पर बिना फिसले लुढ़कते हैं। उनके त्वरणों का अनुपात और खोखले बेलन के बिना फिसले लुढ़कने के लिए न्यूनतम μ_min ज्ञात करें।',
      sEn: 'Solid sphere (K²/R² = 2/5): a₁ = g sin 30° / (1 + 2/5) = (5/7) g sin 30°. Hollow cylinder (K²/R² = 1): a₂ = g sin 30° / (1 + 1) = (1/2) g sin 30°. Ratio a₁/a₂ = 10/7. For hollow cylinder, μ_min = tan 30° / (1 + 1) = 1/(2√3) ≈ 0.289.',
      sHi: 'a₁ = (5/7)g sin 30°, a₂ = (1/2)g sin 30° ⇒ a₁/a₂ = 10/7। खोखले बेलन के लिए μ_min = tan 30° / 2 = 1/(2√3)।'
    },
    {
      re: /Equilibrium of rigid bodies/i,
      defEn: '<b>Complete Equilibrium of Rigid Body:</b> BOTH translational and rotational equilibrium must hold: ΣF_ext = 0 AND Στ_ext = 0 (about ANY point).',
      defHi: '<b>दृढ़ पिंड का पूर्ण संतुलन:</b> स्थानांतरीय और घूर्णी दोनों संतुलन आवश्यक हैं: ΣF_ext = 0 तथा Στ_ext = 0 (किसी भी बिंदु के सापेक्ष)।',
      physEn: 'When a block on a rough surface is pushed horizontally at height h above base, Normal reaction N shifts forward toward the front edge to balance torque; toppling occurs when N reaches the edge before slipping!',
      physHi: 'खुरदरे फर्श पर गुटके को h ऊँचाई पर धकेलने पर बलाघूर्ण संतुलित करने हेतु अभिलंब प्रतिक्रिया N अगले किनारे की ओर खिसकती है; किनारे पर पहुँचते ही गुटका पलट जाता है!',
      fx: [['Equilibrium & Toppling', 'संतुलन व पलटने की शर्त', 'ΣF = 0 ; Στ = 0 ; Block (width b, push height h): Topples before slip if b/(2h) < μ_s']],
      derivEn: 'At verge of toppling about front edge, N passes through front edge: F · h = mg · (b/2) ⇒ F_topple = mg b/(2h). Compare with F_slip = μ_s mg: topples first if b/(2h) < μ_s.',
      derivHi: 'अगले किनारे के परितः पलटने की सीमा पर F · h = mg(b/2) ⇒ F_topple = mgb/(2h)। यदि b/(2h) < μ_s हो तो फिसलने से पहले पलट जाएगा।',
      rulesEn: 'Choose the torque pivot at a point where maximum unknown forces act (e.g., ladder base on rough floor) to eliminate them in one step!',
      rulesHi: 'बलाघूर्ण उस बिंदु के सापेक्ष लें जहाँ सबसे अधिक अज्ञात बल लग रहे हों (जैसे सीढ़ी का निचला सिरा)।',
      trickEn: 'In a ladder leaning against a smooth wall and rough floor at angle θ: N_wall = f_floor = (mg / 2) cot θ ⇒ μ_min = ½ cot θ!',
      trickHi: 'चिकनी दीवार व खुरदरे फर्श पर θ कोण पर टिकी सीढ़ी के लिए न्यूनतम घर्षण गुणांक सीधे μ_min = ½ cot θ होता है!',
      trapEn: 'Drawing Normal reaction N always through the geometric center of the base even when an off-center horizontal force creates torque!',
      trapHi: 'क्षैतिज धक्का लगने पर भी अभिलंब प्रतिक्रिया N को हमेशा आधार के ठीक बीच में मान लेना!',
      qEn: '[JEE Adv] A uniform cube of side a rests on a rough horizontal floor (μ = 0.6). A horizontal force F is applied at the top edge perpendicular to the vertical face. Will the cube slide or topple as F is gradually increased?',
      qHi: '[JEE Adv] a भुजा का समरूप घन खुरदरे फर्श (μ = 0.6) पर रखा है। इसके ऊपरी किनारे पर क्षैतिज बल F धीरे-धीरे बढ़ाया जाता है। क्या घन पहले फिसलेगा या पलटेगा?',
      sEn: 'To slide: F_slip = μ mg = 0.6 mg. To topple about bottom front edge: F · a = mg (a/2) ⇒ F_topple = 0.5 mg. Since 0.5 mg < 0.6 mg, the cube TOPPLES first at F = 0.5 mg!',
      sHi: 'फिसलने के लिए F_slip = 0.6 mg, पलटने के लिए F_topple = mg(a/2)/a = 0.5 mg। चूँकि 0.5 mg < 0.6 mg, घन पहले पलटेगा!'
    },
    {
      re: /Gyroscope and precession/i,
      has3D: true,
      d3Key: 'gyro3d',
      defEn: '<b>Gyroscopic Precession:</b> A spinning wheel/top with large spin angular momentum L = Iω_s subject to gravitational torque τ = Mgr perpendicular to L precesses horizontally with angular speed Ω_p = τ / L = Mgr / (I ω_s).',
      defHi: '<b>जाइरोस्कोप व अग्रगमन:</b> तीव्र चक्रण कोणीय संवेग L = Iω_s वाले लट्टू/पहिए पर गुरुत्वीय बलाघूर्ण τ = Mgr लगने से अक्ष क्षैतिज वृत्त में अग्रगमन करता है: Ω_p = τ / L = Mgr/(Iω_s)।',
      physEn: 'Gravity does NOT pull the spinning wheel down—because τ = dL/dt is PERPENDICULAR to L, torque rotates the direction of L sideways instead of dropping it!',
      physHi: 'चक्रण करते लट्टू पर गुरुत्वीय बलाघूर्ण τ, कोणीय संवेग L के लंबवत होता है, इसलिए वह L का परिमाण बदलने या गिराने के बजाय उसकी दिशा क्षैतिज में घुमाता है!',
      fx: [['Precession Rate', 'अग्रगमन कोणीय चाल', 'τ = dL/dt = Ω_p × L ⇒ Ω_p = Mgr / (I ω_s)']],
      derivEn: 'In time dt, torque τ changes L by |dL| = τ dt perpendicular to L. Tip of L sweeps angle dφ = |dL|/L = (τ dt)/L ⇒ Ω_p = dφ/dt = τ / L.',
      derivHi: 'dt समय में |dL| = τ dt (L के लंबवत), अतः dφ = dL/L ⇒ Ω_p = dφ/dt = τ/L = Mgr/(Iω_s)।',
      rulesEn: 'Valid in the fast-spin limit (ω_s ≫ Ω_p) where spin angular momentum dominates total L.',
      rulesHi: 'यह सूत्र तीव्र चक्रण सीमा (ω_s ≫ Ω_p) में लागू होता है।',
      trickEn: 'Faster spin (larger ω_s) makes precession SLOWER (smaller Ω_p) and keeps the gyroscope more stable!',
      trickHi: 'जितना तेज़ चक्रण (ω_s अधिक), अग्रगमन उतना ही धीमा (Ω_p कम) और जाइरोस्कोप उतना ही स्थिर होता है!',
      trapEn: 'Thinking precession speed increases when spin speed ω_s increases—it is inversely proportional (Ω_p ∝ 1/ω_s)!',
      trapHi: 'चक्रण चाल बढ़ाने पर अग्रगमन तेज़ होगा ऐसा मान लेना—यह व्युत्क्रमानुपाती (Ω_p ∝ 1/ω_s) होता है!',
      qEn: '[JEE Adv / Olympiad] A uniform disc of mass 2 kg and radius 0.2 m spins at 50 rad/s on a horizontal axle pivoted 0.3 m from its center. Find the steady precession angular velocity Ω_p. (g = 10 m/s²)',
      qHi: '[JEE Adv / Olympiad] 2 kg द्रव्यमान व 0.2 m त्रिज्या की चकती 50 rad/s से घूमते हुए केंद्र से 0.3 m दूर कब्जे पर टिकी है। स्थिर अग्रगमन कोणीय वेग Ω_p ज्ञात करें। (g = 10 m/s²)',
      sEn: 'I = ½MR² = 0.5×2×0.04 = 0.04 kg·m². L = Iω_s = 0.04×50 = 2 kg·m²/s. τ = Mgr = 2×10×0.3 = 6 N·m. Thus Ω_p = τ/L = 6/2 = 3 rad/s.',
      sHi: 'I = ½MR² = 0.04 kg·m², L = 0.04×50 = 2, τ = Mgr = 6 N·m ⇒ Ω_p = 6/2 = 3 rad/s।'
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
      out += '<h3>1. ' + L('Introduction', 'Topic का परिचय (Introduction)') + '</h3><p>' + L('This topic covers <b>' + tEn + '</b> completely—from rigid-body intuition to JEE Advanced & Olympiad multi-axis rotational mechanics.', 'इस टॉपिक में <b>' + tHi + '</b> की पूरी अवधारणा—बुनियादी दृढ़-पिंड समझ से लेकर JEE Advanced व Olympiad स्तर के प्रश्नों तक—शामिल है।') + '</p>';
      out += '<h3>2. ' + L('Basic Concept — From Scratch', 'Basic Concept – बिल्कुल शुरुआत से') + '</h3>' + orig;
      out += '<div class="def-box"><b>📘 3. ' + L('Definition & Key Terms', 'Definition और महत्वपूर्ण Terms') + ':</b> ' + L(info.defEn, info.defHi) + '</div>';
      out += '<h3>4. ' + L('Physical Meaning — What Really Happens', 'Physical Meaning – असल में क्या हो रहा है') + '</h3><p>' + L(info.physEn, info.physHi) + '</p>';
      out += '<h3>5. ' + L('Types / Classification', 'सभी प्रकार (Types / Classification)') + '</h3><ul><li>' + L('Pure Translation, Pure Rotation, General Plane Motion (Rolling), and Rigid Equilibrium in ' + title + '.', title + ' में शुद्ध स्थानांतरण, शुद्ध घूर्णन, लुढ़कन गति तथा दृढ़-पिंड संतुलन के प्रकार।') + '</li></ul>';
      out += '<h3>6. ' + L('All Necessary Formulas', 'सभी जरूरी Formulas') + '</h3><div class="fbox">' +
        info.fx.map(function (f) { return '<div class="frow"><div class="fl">' + L(f[0], f[1]) + '</div><div class="fx">' + f[2] + '</div></div>'; }).join('') + '</div>';
      out += '<h3>7. ' + L('Formula Derivation — Step by Step', 'Formula की Derivation – Step by Step') + '</h3><ol><li>' + L(info.derivEn, info.derivHi) + '</li></ol>';
      out += '<h3>8. ' + L('Rules & Conditions', 'सभी नियम और Conditions') + '</h3><ul><li>' + L(info.rulesEn, info.rulesHi) + '</li></ul>';
      out += '<h3>9. ' + L('2D Diagrams & Graphs', '2D Diagrams और Graphs') + '</h3><p>' + L('Use the interactive 2D simulator / labelled diagram below to adjust parameters and observe live CM, torque, inertia, or rolling behavior.', 'नीचे दिए गए इंटरैक्टिव 2D सिमुलेटर / आरेख में स्लाइडर चलाकर द्रव्यमान केंद्र, बलाघूर्ण, जड़त्व आघूर्ण या लुढ़कन गति देखें।') + '</p><div class="slot-2d"></div>';
      if (use3D) {
        out += '<h3>10. ' + L('3D Model / Animation', '3D Model / Animation') + '</h3><p>' + L('Explore the interactive 3D rotational model below using the topic sliders.', 'नीचे दिए गए 3D मॉडल में स्लाइडर की मदद से त्रिविमीय घूर्णन देखें।') + '</p><div class="slot-3d"></div>';
      }
      out += '<h3>11. ' + L('Solved Examples — Easy to Hard', 'Solved Examples – आसान से कठिन') + '</h3><article class="ex"><div class="exh"><b>' + L('Hard Solved Example', 'कठिन हल किया गया उदाहरण') + '</b><span class="pill">JEE Advanced / Olympiad</span></div><div class="exq">' + L(info.qEn, info.qHi) + '</div><div class="sol-l">' + L('Solution', 'हल') + '</div><div class="exa">' + L(info.sEn, info.sHi) + '</div></article>';
      out += '<h3>12. ' + L('Question Solving Methods', 'अलग-अलग Question Solving Methods') + '</h3><ol><li>' + L('Choose the smartest pivot (usually CM or hinge/contact point), apply τ = Iα or L conservation, and link linear/angular motion via a = αR.', 'सही घूर्णन बिंदु (CM, कब्जा या संपर्क बिंदु) चुनें, τ = Iα या कोणीय संवेग संरक्षण लगाएँ और a = αR से जोड़ें।') + '</li></ol>';
      out += '<h3>13. ' + L('Special Cases & Short Tricks', 'Special Cases और Short Tricks') + '</h3><ul><li>' + L(info.trickEn, info.trickHi) + '</li></ul>';
      out += '<h3>14. ' + L('Common Mistakes & Conceptual Traps', 'Common Mistakes और Conceptual Traps') + '</h3><ul><li>' + L(info.trapEn, info.trapHi) + '</li></ul>';
      out += '<h3>15–17. ' + L('Practice Questions (Board + Level 1 Basic to Level 5 Mastery)', 'अभ्यास प्रश्न (Board + Level 1 से Level 5 Mastery तक)') + '</h3>';
      var lvls = [
        ['Level 1 · Basic', L('Apply the core formula of ' + tEn + ' directly to find CM, τ, I, or ω.', tHi + ' के मुख्य सूत्र से CM, τ, I या ω ज्ञात करें।'), L('Substitute values into: ' + info.fx[0][2], 'मुख्य सूत्र में मान रखें: ' + info.fx[0][2]), L(info.sEn, info.sHi)],
        ['Level 2 · Intermediate', L('Solve a composite-body or axis-theorem problem on ' + tEn + '.', tHi + ' पर संयुक्त पिंड या अक्ष-प्रमेय आधारित प्रश्न हल करें।'), L('Use Parallel/Perpendicular Axis Theorem or negative-mass subtraction.', 'समांतर/लंबवत अक्ष प्रमेय या ऋणात्मक द्रव्यमान विधि लगाएँ।'), L(info.sEn, info.sHi)],
        ['Level 3 · JEE Main', L('PYQ-style numerical on ' + tEn + ': ' + info.qEn.replace(/^\[[^\]]+\]\s*/, ''), tHi + ' पर JEE Main पैटर्न प्रश्न: ' + info.qHi.replace(/^\[[^\]]+\]\s*/, '')), L('Check if external torque about the chosen point is zero.', 'जाँचें कि चुने गए बिंदु के सापेक्ष बाह्य बलाघूर्ण शून्य है या नहीं।'), L(info.sEn, info.sHi)],
        ['Level 4 · JEE Advanced', L(info.qEn, info.qHi), L('Combine τ_cm = I_cm α with F_net = M a_cm and no-slip/hinge constraints.', 'τ_cm = I_cm α को F_net = M a_cm और शुद्ध लुढ़कन/कब्जा बाधा से जोड़ें।'), L(info.sEn, info.sHi)],
        ['Level 5 · Mastery', L('[Olympiad] Analyze the rolling-slipping transition or impulsive rotation in ' + tEn + '.', '[Olympiad] ' + tHi + ' में लुढ़कन–फिसलन सीमा या आवेगी घूर्णन का विश्लेषण करें।'), L('Use angular momentum conservation about contact/hinge point or μ_min = tan θ/(1 + R²/K²).', 'संपर्क/कब्जा बिंदु के सापेक्ष कोणीय संवेग संरक्षण या μ_min सूत्र का उपयोग करें।'), L(info.sEn, info.sHi)],
        ['Board Level', L('State, explain, and derive the core theorem/formula of ' + tEn + '.', tHi + ' का मुख्य प्रमेय लिखें व सूत्र की व्युत्पत्ति करें।'), L(info.defEn, info.defHi), L(info.derivEn, info.derivHi)]
      ];
      lvls.forEach(function (lv, qi) {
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
      d3: (use3D ? (info.d3Key || 'moi3d') : null) || sec.d3 || null,
      cap: sec.cap || { en: tEn, hi: tHi },
      cap3: (use3D ? (sec.cap3 || sec.cap || { en: tEn, hi: tHi }) : null) || sec.cap3 || null,
      visualPlan: sec.visualPlan || null, photo: sec.photo || null, body: { en: buildBody(false), hi: buildBody(true) }
    };
  }

  var ch6 = CH.filter(function (c) { return c.id === 'physics-system-particles-rotation'; })[0];
  if (ch6 && Array.isArray(ch6.sections)) {
    ch6.sections = ch6.sections.map(upgradeSection);
  }
})();
