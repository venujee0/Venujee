// Part 5 Complete Upgrade: Class 11 Physics — Chapter 4: Laws of Motion
// Preserves ALL 46 original topics of Chapter 4 in exact order and upgrades EVERY topic
// with the 18-point structure + hard JEE Advanced / Olympiad examples & 5-level questions
// + interactive 2D sliders (atwood_2d, friction_2d, incline_2d, banked_2d) + selective 3D models.
(function () {
  'use strict';
  var CH = window.VENU_CHAPTERS_DATA || [];
  var DG = window.VENU_DG || {};

  DG['phys4_atwood_i2d'] = '<div class="i2d" data-i2d="atwood_2d"></div>';
  DG['phys4_friction_i2d'] = '<div class="i2d" data-i2d="friction_2d"></div>';
  DG['phys4_incline_i2d'] = '<div class="i2d" data-i2d="incline_2d"></div>';
  DG['phys4_banked_i2d'] = '<div class="i2d" data-i2d="banked_2d"></div>';

  function cleanTitle(str) {
    return String(str || '').replace(/^\d+(?:\.\d+)*\.?\s*/, '').replace(/\s*—\s*अवधारणा$/, '').trim();
  }

  var BANK = [
    {
      re: /Force and interaction|System and surroundings/i,
      defEn: '<b>Force:</b> A push or pull arising from mutual interaction between two bodies that tends to change the state of rest, uniform motion, or shape. <b>System:</b> Chosen object(s) under study; everything outside is <b>Surroundings</b>.',
      defHi: '<b>बल (Force):</b> दो वस्तुओं की पारस्परिक क्रिया से उत्पन्न धक्का या खिंचाव जो विराम, गति या आकार बदलने की प्रवृत्ति रखता है। <b>निकाय (System):</b> अध्ययन के लिए चुनी गई वस्तु(एँ); इसके बाहर सब कुछ <b>परिवेश</b> है।',
      physEn: 'Internal forces between parts of a chosen system cancel in pairs by Newton’s 3rd Law and CANNOT accelerate the system’s center of mass—only EXTERNAL forces from surroundings can!',
      physHi: 'निकाय के भीतर के आंतरिक बल न्यूटन के तीसरे नियम से आपस में कट जाते हैं—केवल बाह्य बल ही निकाय के द्रव्यमान केंद्र को त्वरित कर सकते हैं!',
      fx: [['Fundamental Forces & Net Force', 'बल व निकाय समीकरण', 'F_net = ΣF_ext (Internal forces ΣF_int = 0) ; 1 N = 1 kg·m/s² = 10⁵ dyne']],
      derivEn: 'By Newton’s 3rd Law, F_ij + F_ji = 0 for every internal pair (i, j) inside the system, so ΣF_all = ΣF_ext + ΣF_int = ΣF_ext.',
      derivHi: 'न्यूटन के तीसरे नियम से प्रत्येक आंतरिक युग्म F_ij + F_ji = 0 होता है, अतः कुल बल ΣF_all = ΣF_ext रह जाता है।',
      rulesEn: 'Choose your system boundary smartly: include connected blocks together to find acceleration quickly, then isolate one block to find internal tension/normal!',
      rulesHi: 'त्वरण निकालने के लिए जुड़े गुटकों को एक निकाय मानें, और आंतरिक तनाव/अभिलंब बल निकालने के लिए अलग-अलग मुक्त-पिंड आरेख बनाएँ।',
      trickEn: 'In a multi-block train pulled by F, acceleration a = F / M_total, and contact force behind mass m₁ is simply F × (M_behind / M_total)!',
      trickHi: 'F बल से खींची जा रही कई गुटकों की श्रृंखला में किसी डोरी का तनाव = F × (पीछे का कुल द्रव्यमान / कुल द्रव्यमान)!',
      trapEn: 'Including internal tension T in F_net when all blocks are taken as a single combined system.',
      trapHi: 'पूरे जुड़े निकाय का समीकरण लिखते समय आंतरिक तनाव T को भी बाह्य बल में जोड़ देना।',
      qEn: '[JEE Adv] Three blocks of masses 2 kg, 3 kg, and 5 kg on a smooth horizontal floor are pushed by a horizontal force F = 40 N applied on the 2 kg block. Find the contact force between the 3 kg and 5 kg blocks.',
      qHi: '[JEE Adv] चिकने क्षैतिज फर्श पर रखे 2 kg, 3 kg व 5 kg के तीन गुटकों को 2 kg पर F = 40 N बल से धकेला जाता है। 3 kg व 5 kg के बीच संपर्क बल ज्ञात करें।',
      sEn: 'System of all 3 blocks: a = 40 / (2 + 3 + 5) = 4 m/s². Isolate the 5 kg block: N₂₃ = 5 × 4 = 20 N.',
      sHi: 'तीनों का संयुक्त त्वरण a = 40 / 10 = 4 m/s²। 5 kg गुटके का FBD लेने पर संपर्क बल N = 5 × 4 = 20 N।'
    },
    {
      re: /Inertia and Newton's first law|Mass as a measure of inertia|Newton's first law and equilibrium/i,
      defEn: '<b>Newton’s 1st Law (Law of Inertia):</b> Every body continues in its state of rest or uniform straight-line motion unless compelled by a non-zero net external force. <b>Inertial Mass:</b> Quantitative measure of translational inertia.',
      defHi: '<b>न्यूटन का प्रथम नियम (जड़त्व का नियम):</b> जब तक कोई बाह्य असंतुलित बल न लगे, कोई वस्तु अपनी विराम या एकसमान सरल रेखीय गति की अवस्था में बनी रहती है। <b>द्रव्यमान</b> जड़त्व की माप है।',
      physEn: 'A body does NOT need a force to keep moving at constant velocity—force is needed only to CHANGE velocity (acceleration). More mass = greater resistance to velocity change!',
      physHi: 'नियत वेग से चलते रहने के लिए बल की आवश्यकता नहीं होती—बल केवल वेग बदलने (त्वरण) के लिए चाहिए। अधिक द्रव्यमान = अधिक जड़त्व!',
      fx: [['Equilibrium Condition', 'संतुलन शर्त', 'ΣF_ext = 0 ⇔ a = 0 (v = constant or 0)']],
      derivEn: 'From Newton’s 2nd Law F_net = ma: if F_net = 0 and m > 0, then a = dv/dt = 0 ⇒ v = constant vector.',
      derivHi: 'F_net = ma में F_net = 0 रखने पर a = dv/dt = 0 ⇒ वेग v नियत सदिश रहता है।',
      rulesEn: 'Newton’s 1st Law defines BOTH force and inertial reference frames—it holds ONLY in inertial frames.',
      rulesHi: 'प्रथम नियम बल तथा जड़त्वीय निर्देश तंत्र दोनों को परिभाषित करता है; यह केवल जड़त्वीय तंत्र में मान्य है।',
      trickEn: 'When a sudden jerk pulls the lower string of a suspended heavy block, the upper string doesn’t stretch in time and the LOWER string snaps; a slow pull snaps the UPPER string (tension = mg + F)!',
      trickHi: 'लटके भारी गुटके की निचली डोरी को झटके से खींचने पर जड़त्व के कारण निचली डोरी टूटती है, जबकि धीरे खींचने पर ऊपरी डोरी टूटती है!',
      trapEn: 'Thinking a body moving with constant speed in a circle is in equilibrium—its direction changes, so ΣF ≠ 0!',
      trapHi: 'नियत चाल से वृत्त में घूमती वस्तु को संतुलन में मान लेना—वेग की दिशा बदलने से वहाँ भी नेट बल अशून्य होता है!',
      qEn: '[JEE Adv] A heavy uniform chain of mass M and length L hangs vertically from a ceiling. A sudden downward jerk of impulse J is given at its bottom end. Why does the bottom link experience tension immediately while the ceiling support feels it only after an elastic wave travels up?',
      qHi: '[JEE Adv] छत से लटकी M द्रव्यमान व L लंबाई की भारी जंजीर के निचले सिरे पर अचानक झटका दिया जाता है। निचली कड़ी पहले क्यों टूटती है जबकि धीरे खींचने पर ऊपरी कड़ी टूटती है?',
      sEn: 'In a sudden jerk (Δt → 0), inertia of mass M resists instantaneous displacement of the top, so upper tension stays Mg while bottom tension exceeds breaking strength. In a slow pull, quasi-static equilibrium gives T_top = Mg + F > T_bottom = F, breaking the top.',
      sHi: 'तेज़ झटके में द्रव्यमान के जड़त्व से ऊपरी भाग तुरंत नहीं खिसकता, अतः निचला भाग टूटता है। धीमे खिंचाव में T_top = Mg + F > T_bottom होने से ऊपरी डोरी टूटती है।'
    },
    {
      re: /Linear momentum|Newton's second law|Force as rate of change of momentum/i,
      defEn: '<b>Linear Momentum:</b> p = mv (vector). <b>Newton’s 2nd Law:</b> Rate of change of linear momentum equals net external force: F_net = dp/dt = m(dv/dt) + v(dm/dt). For constant mass, F_net = ma.',
      defHi: '<b>रेखीय संवेग:</b> p = mv (सदिश)। <b>न्यूटन का द्वितीय नियम:</b> संवेग परिवर्तन की दर बाह्य नेट बल के बराबर होती है: F_net = dp/dt। नियत द्रव्यमान के लिए F_net = ma।',
      physEn: 'F_net = dp/dt is universal (even for rockets and relativistic particles), whereas F = ma applies ONLY when mass m is constant!',
      physHi: 'F_net = dp/dt सार्वत्रिक है (रॉकेट व परिवर्ती द्रव्यमान में भी लागू), जबकि F = ma केवल नियत द्रव्यमान के लिए ही मान्य है!',
      fx: [['Momentum & 2nd Law', 'संवेग व द्वितीय नियम', 'p = mv ; F_net = dp/dt = ma (const m) ; F_bullets = n m v ; F_jet = ρ A v²']],
      derivEn: 'Differentiate p = mv using product rule: dp/dt = m(dv/dt) + v(dm/dt). When dm/dt = 0, F = ma.',
      derivHi: 'p = mv का t के सापेक्ष अवकलन करने पर dp/dt = m(dv/dt) + v(dm/dt) मिलता है; dm/dt = 0 पर F = ma।',
      rulesEn: 'Acceleration a at any instant depends ONLY on the net force at THAT instant—not on past forces or velocity!',
      rulesHi: 'किसी क्षण त्वरण a केवल उसी क्षण के नेट बल पर निर्भर करता है, पिछले वेग या पिछले बल पर नहीं!',
      trickEn: 'When a liquid jet of density ρ, area A, speed v hits a wall and stops: F = ρAv²; if it rebounds elastically at speed v: F = 2ρAv²!',
      trickHi: 'दीवार से टकराकर रुकने वाली जल-धारा का बल F = ρAv²; और यदि उसी चाल से वापस लौटे तो F = 2ρAv²!',
      trapEn: 'Using F = ma directly on variable-mass problems like conveyor belts or rockets without accounting for v_rel(dm/dt).',
      trapHi: 'कन्वेयर बेल्ट या रॉकेट जैसे परिवर्ती द्रव्यमान प्रश्नों में v_rel(dm/dt) छोड़े बिना सीधे F = ma लगा देना।',
      qEn: '[JEE Adv] Sand falls vertically onto a horizontal conveyor belt at rate dm/dt = 2 kg/s while the belt moves at constant speed v = 3 m/s. Find the extra horizontal force required to keep the belt moving at 3 m/s.',
      qHi: '[JEE Adv] क्षैतिज कन्वेयर बेल्ट (v = 3 m/s) पर ऊर्ध्वाधर रेत dm/dt = 2 kg/s की दर से गिर रही है। बेल्ट की चाल 3 m/s बनाए रखने के लिए आवश्यक अतिरिक्त क्षैतिज बल ज्ञात करें।',
      sEn: 'Sand enters with zero horizontal velocity and is accelerated to v = 3 m/s: F = dp_x/dt = v(dm/dt) = 3 × 2 = 6 N.',
      sHi: 'रेत का प्रारंभिक क्षैतिज वेग 0 है; बेल्ट उसे v = 3 m/s तक त्वरित करती है। अतः F = v(dm/dt) = 3 × 2 = 6 N।'
    },
    {
      re: /Newton's third law|Identifying action–reaction/i,
      defEn: '<b>Newton’s 3rd Law:</b> To every action there is an equal and opposite reaction: F_AB = −F_BA. Action and reaction act simultaneously, are of the same nature, and ALWAYS act on TWO DIFFERENT bodies.',
      defHi: '<b>न्यूटन का तृतीय नियम:</b> प्रत्येक क्रिया के बराबर और विपरीत प्रतिक्रिया होती है: F_AB = −F_BA। ये दोनों बल एक ही समय, समान प्रकृति के होते हैं और सदैव दो अलग-अलग वस्तुओं पर लगते हैं।',
      physEn: 'Because action and reaction act on DIFFERENT bodies, they NEVER cancel each other when writing the equation of motion for a single body!',
      physHi: 'क्रिया और प्रतिक्रिया दो भिन्न पिंडों पर लगती हैं, इसलिए वे एक अकेले पिंड पर कभी एक-दूसरे को निरस्त नहीं करतीं!',
      fx: [['Action–Reaction Pair', 'क्रिया–प्रतिक्रिया युग्म', 'F_AB = −F_BA (Same nature, simultaneous, different bodies)']],
      derivEn: 'For an isolated two-body system (F_ext = 0), d(p_A + p_B)/dt = 0 ⇒ dp_A/dt = −dp_B/dt ⇒ F_AB = −F_BA.',
      derivHi: 'विलगित दो-कण निकाय में d(p_A + p_B)/dt = 0 से dp_A/dt = −dp_B/dt ⇒ F_AB = −F_BA प्राप्त होता है।',
      rulesEn: 'Weight (mg, Earth pulling block) and Normal reaction (N, floor pushing block) are NOT an action–reaction pair—both act on the SAME block!',
      rulesHi: 'भार (mg) और अभिलंब प्रतिक्रिया (N) क्रिया–प्रतिक्रिया युग्म नहीं हैं क्योंकि दोनों एक ही गुटके पर लगते हैं!',
      trickEn: 'To verify an action-reaction pair, swap the two nouns: "Force ON A BY B" ↔ "Force ON B BY A" (same interaction type: gravity↔gravity, normal↔normal).',
      trickHi: 'युग्म जाँचने के लिए दोनों नाम पलट दें: "A पर B द्वारा बल" ↔ "B पर A द्वारा बल" (दोनों की प्रकृति भी समान होनी चाहिए)।',
      trapEn: 'Thinking action happens first and reaction happens slightly later—both arise instantaneously together!',
      trapHi: 'यह सोचना कि क्रिया पहले होती है और प्रतिक्रिया बाद में—दोनों ठीक एक ही क्षण उत्पन्न होती हैं!',
      qEn: '[JEE Main/Adv] A horse pulls a cart forward. Why does the cart move if the pull of the cart on the horse is equal and opposite to the pull of the horse on the cart?',
      qHi: '[JEE Main/Adv] यदि गाड़ी घोड़े पर बराबर व विपरीत बल लगाती है, तो घोड़ा गाड़ी को आगे कैसे खींच पाता है?',
      sEn: 'The cart’s motion depends ONLY on forces acting ON THE CART: forward pull T exceeds backward friction f_c. The horse moves forward because backward push of horse on ground yields forward ground friction f_g > T.',
      sHi: 'गाड़ी की गति केवल गाड़ी पर लगने वाले बलों (T > f_cart) से होती है। घोड़ा जमीन को पीछे धकेलता है जिससे जमीन का आगे वाला घर्षण f_g > T होकर पूरे तंत्र को आगे बढ़ाता है।'
    },
    {
      re: /Impulse|Impulse-momentum|Collision preview/i,
      defEn: '<b>Impulse (J):</b> Product of large force acting for short duration, J = ∫F dt = Δp = p_f − p_i (area under F–t graph). <b>Coefficient of Restitution:</b> e = (v₂ − v₁)/(u₁ − u₂), 0 ≤ e ≤ 1.',
      defHi: '<b>आवेग (J):</b> अल्प समय में लगे बल का कुल प्रभाव, J = ∫F dt = Δp (F–t ग्राफ़ का क्षेत्रफल)। <b>प्रत्यास्थता गुणांक:</b> e = पृथक्करण वेग / उपगमन वेग।',
      physEn: 'Catching a fast ball while pulling hands backward increases Δt, reducing peak impact force F_avg = Δp / Δt for the same momentum change Δp!',
      physHi: 'कैच लेते समय हाथ पीछे खींचने से Δt बढ़ता है और समान संवेग परिवर्तन Δp के लिए चोट का बल F_avg = Δp/Δt घट जाता है!',
      fx: [['Impulse & Restitution', 'आवेग व टक्कर सूत्र', 'J = ∫F dt = Δp = m(v − u) ; F_avg = Δp / Δt ; e = (v₂ − v₁)/(u₁ − u₂)']],
      derivEn: 'Integrate Newton’s 2nd Law F = dp/dt from t₁ to t₂: ∫F dt = ∫dp = p₂ − p₁ = Δp.',
      derivHi: 'F = dp/dt का t₁ से t₂ तक समाकलन करने पर ∫F dt = p₂ − p₁ = Δp प्राप्त होता है।',
      rulesEn: 'Impulse is a VECTOR; if a ball of mass m hits a wall at angle θ with speed u and rebounds elastically at θ, Δp = 2mu cos θ normal to wall!',
      rulesHi: 'आवेग एक सदिश है; यदि गेंद दीवार से अभिलंब से θ कोण पर टकराकर उसी चाल से लौटे तो Δp = 2mu cos θ अभिलंब दिशा में होगा!',
      trickEn: 'In string-jerk problems where a slack string suddenly becomes taut, impulsive tension acts so momentum along the string’s line is conserved for the combined system!',
      trickHi: 'ढीली डोरी के अचानक तनने पर आवेगी तनाव उत्पन्न होता है; ऐसे में डोरी की दिशा में कुल संवेग संरक्षित करें!',
      trapEn: 'Computing Δp as m(v − u) algebraically instead of vector subtraction when the ball bounces back (sign reverses: Δp = m(−v − u))!',
      trapHi: 'गेंद के वापस लौटने पर वेग का चिह्न न पलटना—दिशा उलटने पर Δp = m(v + u) जुड़ जाता है!',
      qEn: '[JEE Adv] Two blocks A (mass m) and B (mass 2m) lie on a smooth horizontal table connected by a slack light inextensible string. Block A is given a horizontal velocity u away from B. Find the common velocity just after the string becomes taut and the impulse of tension.',
      qHi: '[JEE Adv] चिकनी मेज पर ढीली डोरी से जुड़े दो गुटके A (द्रव्यमान m) व B (द्रव्यमान 2m) रखे हैं। A को B से दूर वेग u दिया जाता है। डोरी तनने के ठीक बाद उभयनिष्ठ वेग और तनाव का आवेग ज्ञात करें।',
      sEn: 'Impulse J of tension is internal to (A + B), so horizontal momentum is conserved: mu = (m + 2m)v ⇒ v = u/3. Impulse on B: J = 2mv = 2mu/3.',
      sHi: 'तनाव का आवेग आंतरिक है, अतः कुल संवेग संरक्षण से mu = 3mv ⇒ v = u/3। B पर आवेग J = 2mv = 2mu/3।'
    },
    {
      re: /Conservation of linear momentum|Recoil, explosions and collisions/i,
      defEn: '<b>Conservation of Linear Momentum:</b> If net external force on a system along an axis is zero (F_ext,x = 0), total linear momentum along that axis remains constant: Σp_initial,x = Σp_final,x.',
      defHi: '<b>रेखीय संवेग संरक्षण:</b> यदि किसी दिशा में निकाय पर कुल बाह्य बल शून्य हो (F_ext,x = 0), तो उस दिशा में कुल रेखीय संवेग नियत रहता है: Σp_i = Σp_f।',
      physEn: 'During explosions or gun recoil, chemical/spring energy increases total kinetic energy, yet total linear momentum stays ZERO because explosion forces are purely internal!',
      physHi: 'बम विस्फोट या बंदूक के प्रतिक्षेप में आंतरिक बलों के कारण गतिज ऊर्जा तो बढ़ती है, पर कुल रेखीय संवेग हमेशा संरक्षित (शून्य) रहता है!',
      fx: [['Momentum Conservation', 'संवेग संरक्षण सूत्र', 'Σm_i u_i = Σm_i v_i ; Gun recoil: V_g = −(m v_b)/M ; Wedge-block: M v_w = m v_b,x']],
      derivEn: 'From F_ext = dP_sys/dt: if F_ext = 0, then dP_sys/dt = 0 ⇒ P_sys = p₁ + p₂ + ... = constant.',
      derivHi: 'F_ext = dP_sys/dt में F_ext = 0 रखने पर P_sys = नियतांक सिद्ध होता है।',
      rulesEn: 'Momentum can be conserved along ONE axis (e.g., horizontal x) even when external gravity acts along y (e.g., bomb exploding in mid-air or wedge sliding on smooth floor)!',
      rulesHi: 'यदि y-अक्ष में गुरुत्व लग रहा हो तब भी x-अक्ष में बाह्य बल शून्य होने पर केवल x-अक्ष में संवेग संरक्षित रहता है!',
      trickEn: 'In a 3-piece explosion from rest where pieces 1 and 2 fly at right angles with momenta p₁ and p₂, piece 3 MUST fly opposite to their resultant with p₃ = √(p₁² + p₂²)!',
      trickHi: 'विराम से 3 टुकड़ों में विस्फोट होने पर यदि दो टुकड़े 90° पर जाएँ, तो तीसरे टुकड़े का संवेग p₃ = √(p₁² + p₂²) होगा!',
      trapEn: 'Applying kinetic energy conservation in inelastic explosions or recoil—always conserve MOMENTUM, never KE unless elastic!',
      trapHi: 'विस्फोट या अप्रत्यास्थ टक्कर में भी गतिज ऊर्जा संरक्षण लगा देना—यहाँ केवल संवेग संरक्षित रहता है!',
      qEn: '[JEE Adv] A shell of mass 3m moving horizontally at speed u explodes into three equal fragments of mass m. One stops immediately, and the second flies vertically upward with speed u. Find the speed and direction of the third fragment.',
      qHi: '[JEE Adv] क्षैतिज दिशा में u चाल से चलता 3m द्रव्यमान का गोला बराबर m द्रव्यमान के तीन टुकड़ों में फटता है। एक रुक जाता है और दूसरा u चाल से ठीक ऊपर जाता है। तीसरे टुकड़े की चाल व दिशा ज्ञात करें।',
      sEn: 'Initial momentum P_i = 3mu î. Final momentum: 0 + mu ĵ + m v₃ = 3mu î ⇒ v₃ = 3u î − u ĵ. Speed |v₃| = u√(3² + 1²) = u√10 at tan⁻¹(1/3) below horizontal.',
      sHi: 'संवेग संरक्षण से m v₃ = 3mu î − mu ĵ ⇒ v₃ = 3u î − u ĵ। चाल = u√10, क्षैतिज से नीचे tan⁻¹(1/3) कोण पर।'
    },
    {
      re: /Equilibrium of concurrent|Resultant force and vector resolution|Lami/i,
      defEn: '<b>Concurrent Equilibrium:</b> Forces meeting at a point keep the body in equilibrium iff ΣF_x = 0, ΣF_y = 0, ΣF_z = 0. <b>Lami’s Theorem:</b> For 3 coplanar equilibrium forces, F₁/sin α = F₂/sin β = F₃/sin γ.',
      defHi: '<b>संगामी बलों का संतुलन:</b> ΣF_x = 0, ΣF_y = 0, ΣF_z = 0। <b>लैमी प्रमेय:</b> तीन समतलीय बलों के संतुलन में F₁/sin α = F₂/sin β = F₃/sin γ।',
      physEn: 'Each force is proportional to the sine of the angle between the OTHER TWO forces—larger angle opposite a force means smaller force!',
      physHi: 'प्रत्येक बल शेष दो बलों के बीच के कोण की ज्या (sine) के समानुपाती होता है।',
      fx: [['Lami & Resolution', 'लैमी व घटक संतुलन', 'F₁/sin α = F₂/sin β = F₃/sin γ ; ΣF_x = 0, ΣF_y = 0']],
      derivEn: 'Form a closed force triangle with F₁, F₂, F₃; internal angles are (π−α), (π−β), (π−γ). Sine rule directly yields F₁/sin α = F₂/sin β = F₃/sin γ.',
      derivHi: 'तीन संतुलित बलों के बंद त्रिभुज पर ज्या नियम लगाने से लैमी प्रमेय सिद्ध होता है।',
      rulesEn: 'Never apply Lami’s theorem when more than 3 forces act at the junction—use orthogonal resolution ΣF_x = 0, ΣF_y = 0 instead.',
      rulesHi: '3 से अधिक बल होने पर लैमी प्रमेय न लगाएँ, बल्कि x व y घटक शून्य करें।',
      trickEn: 'In a hanging Y-junction with two strings at angles θ₁, θ₂ to ceiling: horizontal balance T₁ cos θ₁ = T₂ cos θ₂ immediately tells which string has higher tension (the STEEPER string)!',
      trickHi: 'दो डोरियों से लटके भार में जो डोरी ऊर्ध्वाधर के अधिक निकट (अधिक खड़ी) होती है, उसमें तनाव हमेशा अधिक होता है!',
      trapEn: 'Taking α as the angle adjacent to F₁ instead of the angle OPPOSITE to F₁ (between F₂ and F₃).',
      trapHi: 'लैमी प्रमेय में α को F₁ के सामने वाले कोण के बजाय पास वाला कोण ले लेना।',
      qEn: '[JEE Adv] A block of mass M is suspended by two strings making angles 37° and 53° with the horizontal ceiling. Find the tensions T₁ and T₂ in the two strings.',
      qHi: '[JEE Adv] M द्रव्यमान का गुटका छत से क्षैतिज के साथ 37° व 53° कोण बनाने वाली दो डोरियों से लटका है। डोरियों में तनाव T₁ व T₂ ज्ञात करें।',
      sEn: 'Angles between forces: angle opposite T₁ is 90°+53° = 143°, opposite T₂ is 90°+37° = 127°, opposite Mg is 90°. By Lami: T₁ = Mg sin 143° = Mg cos 53° = 0.6 Mg; T₂ = Mg sin 127° = Mg cos 37° = 0.8 Mg.',
      sHi: 'लैमी प्रमेय से T₁ = Mg cos 53° = 0.6 Mg और T₂ = Mg cos 37° = 0.8 Mg।'
    },
    {
      re: /Free-body diagrams|Tension in strings|Normal reaction/i,
      defEn: '<b>Free-Body Diagram (FBD):</b> Isolated sketch of a single body showing ALL external forces acting ON it (weight mg, normal N pushing toward body, tension T pulling away along string, friction f).',
      defHi: '<b>मुक्त-पिंड आरेख (FBD):</b> किसी एक पिंड को अलग कर उस पर लगने वाले सभी बाह्य बलों (भार mg, अभिलंब N, तनाव T, घर्षण f) को दर्शाने वाला चित्र।',
      physEn: 'Strings can ONLY PULL (T ≥ 0, never push); smooth surfaces can ONLY PUSH (Normal N ≥ 0 along common normal, never pull unless glued)!',
      physHi: 'डोरी केवल खींच सकती है (T ≥ 0); चिकनी सतह केवल धकेल सकती है (N ≥ 0, संपर्क छूटते ही N = 0)!',
      fx: [['FBD & Spring/String', 'FBD, डोरी व स्प्रिंग', 'T_{massless string} = constant ; F_spring = kx ; Lift: N = m(g ± a)']],
      derivEn: 'For a massless string segment (m → 0): T₁ − T₂ = m·a = 0 ⇒ T₁ = T₂ everywhere along a light string over smooth pulleys.',
      derivHi: 'द्रव्यमानहीन डोरी (m → 0) के लिए T₁ − T₂ = m·a = 0 ⇒ पूरी डोरी में तनाव समान रहता है।',
      rulesEn: 'If a string is cut, tension T drops to ZERO instantaneously, whereas a SPRING force kx CANNOT change instantaneously!',
      rulesHi: 'डोरी काटने पर तनाव T तुरंत शून्य हो जाता है, लेकिन स्प्रिंग बल kx अचानक नहीं बदल सकता!',
      trickEn: 'In "spring-cut" JEE questions: just before cutting, write equilibrium equations; just after cutting, set T = 0 while keeping spring force kx UNCHANGED!',
      trickHi: 'स्प्रिंग–डोरी काटने वाले JEE प्रश्नों में काटने के ठीक बाद T = 0 रखें, लेकिन स्प्रिंग बल kx को वही बनाए रखें!',
      trapEn: 'Assuming Normal reaction N is always equal to mg (on an incline N = mg cos θ; in an accelerated lift N = m(g ± a); with vertical push F, N = mg ± F)!',
      trapHi: 'हर स्थिति में N = mg मान लेना—त्वरित लिफ्ट में N = m(g ± a) और आनत तल पर N = mg cos θ होता है!',
      qEn: '[JEE Adv] Two identical blocks of mass m are connected by a light spring (k) and suspended from a ceiling by a light string attached to the upper block. Find the instantaneous accelerations of both blocks immediately after the top string is cut.',
      qHi: '[JEE Adv] समान द्रव्यमान m के दो गुटके हल्की स्प्रिंग से जुड़े हैं और ऊपरी गुटका छत से डोरी द्वारा लटका है। डोरी काटने के ठीक बाद दोनों गुटकों के तात्क्षणिक त्वरण ज्ञात करें।',
      sEn: 'Before cut: spring tension kx = mg. Just after top string is cut, T = 0 while kx stays mg. Lower block: mg − kx = 0 ⇒ a_lower = 0. Upper block: mg + kx = 2mg downward ⇒ a_upper = 2g downward!',
      sHi: 'काटने से पहले स्प्रिंग बल kx = mg। काटने के ठीक बाद T = 0 पर kx = mg बना रहेगा। निचला गुटका: a = 0; ऊपरी गुटका: F_net = mg + mg = 2mg ⇒ a = 2g (नीचे)।'
    },
    {
      re: /Connected bodies and pulley|Advanced pulley|Constrained motion and string-length|Wedge and constraint/i,
      has3D: true,
      d3Key: 'pulley',
      dgOverride: 'phys4_atwood_i2d',
      defEn: '<b>String & Wedge Constraints:</b> Inextensible string length L = Σl_i = constant ⇒ Σv_i = 0 and Σa_i = 0 along string. <b>Virtual Work:</b> Σ(T · a_i) = 0 and Σ(N · a_i) = 0. <b>Wedge Constraint:</b> Velocity/acceleration components perpendicular to contact surface MUST match.',
      defHi: '<b>डोरी व कील बाधाएँ:</b> अवितान्य डोरी की कुल लंबाई नियत होने से Σ(T · a_i) = 0। <b>कील बाधा:</b> संपर्क सतह के लंबवत दोनों पिंडों का वेग व त्वरण समान होता है।',
      physEn: 'Virtual work theorem ΣT·a = 0 solves ANY multi-pulley system in 10 seconds without messy geometry!',
      physHi: 'आभासी कार्य प्रमेय ΣT·a = 0 से किसी भी जटिल चरखी तंत्र का त्वरण-संबंध 10 सेकंड में निकल आता है!',
      fx: [['Atwood & Constraints', 'एटवुड व बाधा सूत्र', 'a = (m₁ − m₂)g/(m₁ + m₂) ; T = 2m₁m₂g/(m₁ + m₂) ; Σ(T·a_i) = 0 ; a_pulley = (a₁ + a₂)/2']],
      derivEn: 'For Atwood machine: m₁g − T = m₁a and T − m₂g = m₂a. Adding eliminates T: (m₁ − m₂)g = (m₁ + m₂)a. For a movable pulley, L = (y_p − y₁) + (y_p − y₂) + const ⇒ 2y_p = y₁ + y₂ ⇒ a_p = (a₁ + a₂)/2.',
      derivHi: 'एटवुड मशीन में m₁g − T = m₁a व T − m₂g = m₂a जोड़ने पर a = (m₁ − m₂)g/(m₁ + m₂) मिलता है। चल चरखी के लिए a_p = (a₁ + a₂)/2।',
      rulesEn: 'For a wedge of angle θ moving horizontally with acceleration A while block slides along wedge with relative acceleration a_rel, total block acceleration is a_block = a_rel + A (vectorially)!',
      rulesHi: 'यदि कील (कोण θ) क्षैतिज A से चले और गुटका कील के सापेक्ष a_rel से फिसले, तो गुटके का कुल त्वरण a_rel + A (सदिश योग) होता है।',
      trickEn: 'Use Σ(T·a) = 0: count how many string segments pull each block upward! If block 1 has 2T upward and block 2 has 1T upward, then 2a₁ + a₂ = 0 (magnitudes: a₂ = 2a₁)!',
      trickHi: 'Σ(T·a) = 0 ट्रिक: हर गुटके पर ऊपर लगने वाले T गिनें; यदि गुटका 1 पर 2T व गुटका 2 पर T हो, तो a₂ = 2a₁!',
      trapEn: 'Assuming a movable pulley has the same tension on both sides of the pulley axle—axle string has 2T while side strings have T!',
      trapHi: 'चल चरखी की धुरी और किनारों की डोरियों में एक ही तनाव T मान लेना—धुरी पर 2T होता है!',
      qEn: '[JEE Adv] A block of mass m rests on a smooth wedge of mass M and angle θ placed on a smooth horizontal floor. Find the horizontal acceleration A of the wedge when the system is released from rest.',
      qHi: '[JEE Adv] चिकने क्षैतिज फर्श पर रखे M द्रव्यमान व θ कोण की चिकनी कील पर m द्रव्यमान का गुटका रखा है। विराम से छोड़ने पर कील का क्षैतिज त्वरण A ज्ञात करें।',
      sEn: 'Horizontal equation for wedge: N sin θ = M A. In wedge frame, pseudo force mA acts forward along horizontal. Normal to incline: N + mA sin θ = mg cos θ ⇒ N = mg cos θ − mA sin θ. Substitute N: (mg cos θ − mA sin θ) sin θ = M A ⇒ A = (mg sin θ cos θ) / (M + m sin²θ).',
      sHi: 'कील के लिए N sin θ = MA। कील के तंत्र में छद्म बल mA आगे लगेगा: N = mg cos θ − mA sin θ। हल करने पर A = (mg sin θ cos θ) / (M + m sin²θ)।'
    },
    {
      re: /Static friction|Limiting friction|Kinetic friction|Coulomb's laws|Coefficient of friction|Friction versus applied force/i,
      dgOverride: 'phys4_friction_i2d',
      defEn: '<b>Static Friction (f_s):</b> Self-adjusting force opposing impending relative slip: 0 ≤ f_s ≤ μ_s N. <b>Limiting Friction:</b> Maximum static friction f_max = μ_s N. <b>Kinetic Friction:</b> Opposes actual relative slip: f_k = μ_k N (μ_k &lt; μ_s).',
      defHi: '<b>स्थैतिक घर्षण (f_s):</b> स्वतः समायोजित होने वाला बल: 0 ≤ f_s ≤ μ_s N। <b>सीमांत घर्षण:</b> f_max = μ_s N। <b>गतिज घर्षण:</b> वास्तविक फिसलन पर f_k = μ_k N (μ_k &lt; μ_s)।',
      physEn: 'Friction does NOT oppose motion—it opposes RELATIVE SLIPPING between surfaces in contact! Friction on driving car wheels pushes the car FORWARD!',
      physHi: 'घर्षण गति का नहीं, बल्कि संपर्क सतहों के बीच सापेक्ष फिसलन का विरोध करता है—चलने में यही घर्षण हमें आगे धकेलता है!',
      fx: [['Friction Laws', 'घर्षण के नियम', '0 ≤ f_s ≤ μ_s N ; f_max = μ_s N ; f_k = μ_k N ; Independent of apparent contact area']],
      derivEn: 'At microscopic level, cold-welded asperities interlock; real contact area is proportional to Normal load N, giving f_max ∝ N ⇒ f_max = μ_s N.',
      derivHi: 'सूक्ष्म स्तर पर वास्तविक संपर्क क्षेत्र अभिलंब भार N के समानुपाती होता है, जिससे f_max = μ_s N प्राप्त होता है।',
      rulesEn: 'In any static problem, FIRST assume no slip and compute required f_req; if f_req ≤ μ_s N, then f_s = f_req (NOT μ_s N)!',
      rulesHi: 'स्थैतिक प्रश्नों में पहले आवश्यक घर्षण f_req निकालें; यदि f_req ≤ μ_s N हो तो वास्तविक घर्षण f_req ही होगा, μ_s N नहीं!',
      trickEn: 'In Two-Block problems (upper m₁, lower m₂ on smooth floor, friction μ between them): max acceleration of the block NOT pulled directly is a_max = μg (if pulled on lower block), so F_max = (m₁ + m₂)μg!',
      trickHi: 'दो-गुटका प्रश्नों में यदि निचले गुटके को खींचें और ऊपरी (m₁) पर घर्षण μ हो, तो बिना फिसले अधिकतम त्वरण a_max = μg ⇒ F_max = (m₁ + m₂)μg!',
      trapEn: 'Blindly putting f = μ_s N when the block is actually at rest under a small applied force F &lt; μ_s N!',
      trapHi: 'कम बल F &lt; μ_s N लगने पर भी घर्षण को सीधे μ_s N रख देना—जबकि तब f_s = F होता है!',
      qEn: '[JEE Adv] Block A (2 kg) rests on block B (4 kg) on a smooth horizontal floor. Coefficient of friction between A and B is μ = 0.3. Find the acceleration of each block when a horizontal force F = 24 N pulls block B. (g = 10 m/s²)',
      qHi: '[JEE Adv] चिकने फर्श पर रखे B (4 kg) के ऊपर A (2 kg) रखा है; A व B के बीच μ = 0.3 है। B पर क्षैतिज बल F = 24 N लगाने पर दोनों के त्वरण ज्ञात करें। (g = 10 m/s²)',
      sEn: 'Max friction on A is f_max = μ m_A g = 0.3×2×10 = 6 N ⇒ a_A,max = 6/2 = 3 m/s². Combined acceleration if no slip = 24/(2+4) = 4 m/s² > 3 m/s², so they SLIP! Therefore a_A = 3 m/s², and for B: a_B = (24 − 6)/4 = 4.5 m/s².',
      sHi: 'A पर अधिकतम घर्षण = 0.3×2×10 = 6 N ⇒ a_A,max = 3 m/s²। संयुक्त त्वरण = 24/6 = 4 m/s² > 3, अतः फिसलन होगी! इसलिए a_A = 3 m/s² व a_B = (24−6)/4 = 4.5 m/s²।'
    },
    {
      re: /Angle of friction|Angle of repose|Rolling friction|Motion on a rough inclined plane/i,
      has3D: true,
      d3Key: 'incline',
      dgOverride: 'phys4_incline_i2d',
      defEn: '<b>Angle of Friction (λ):</b> Angle between resultant contact reaction R = √(N² + f_max²) and Normal N: tan λ = μ_s. <b>Angle of Repose (θ_r):</b> Minimum incline angle at which block just slides: tan θ_r = μ_s (so θ_r = λ). <b>Rolling Friction:</b> f_r ≪ f_k ≪ f_s.',
      defHi: '<b>घर्षण कोण (λ):</b> परिणामी संपर्क बल R व अभिलंब N के बीच कोण, tan λ = μ_s। <b>विश्राम कोण (θ_r):</b> वह न्यूनतम झुकाव जिस पर गुटका फिसलना शुरू करे, tan θ_r = μ_s। <b>लुढ़कन घर्षण</b> सबसे कम होता है।',
      physEn: 'Minimum force to pull a block on a rough horizontal surface is NOT horizontal—pulling upward at angle λ (= tan⁻¹ μ_s) reduces N and gives F_min = mg sin λ = μmg / √(1 + μ²)!',
      physHi: 'खुरदरी क्षैतिज सतह पर गुटके को खिसकाने के लिए न्यूनतम बल क्षैतिज नहीं, बल्कि घर्षण कोण λ पर ऊपर की ओर लगाने से मिलता है: F_min = μmg / √(1 + μ²)!',
      fx: [['Repose & Rough Incline', 'विश्राम कोण व आनत तल', 'tan λ = tan θ_r = μ_s ; a_down = g(sin θ − μ_k cos θ) ; a_up = g(sin θ + μ_k cos θ) ; F_min = μmg/√(1+μ²)']],
      derivEn: 'At verge of sliding on incline: mg sin θ_r = f_max = μ_s N = μ_s mg cos θ_r ⇒ tan θ_r = μ_s. For F at angle α: F cos α = μ(mg − F sin α) ⇒ F = μmg/(cos α + μ sin α), minimized when cos α + μ sin α = √(1 + μ²).',
      derivHi: 'फिसलने की सीमा पर mg sin θ_r = μ_s mg cos θ_r ⇒ tan θ_r = μ_s। न्यूनतम बल के लिए हर (cos α + μ sin α) को अधिकतम √(1+μ²) करते हैं।',
      rulesEn: 'If θ ≤ θ_r on a rough incline, block stays at rest and static friction f_s = mg sin θ (NOT μ_s mg cos θ)!',
      rulesHi: 'यदि θ ≤ θ_r हो तो गुटका स्थिर रहता है और स्थैतिक घर्षण केवल mg sin θ होता है!',
      trickEn: 'Always check whether θ > tan⁻¹(μ_s) FIRST on any rough incline before applying a = g(sin θ − μ_k cos θ)!',
      trickHi: 'खुरदरे आनत तल पर a = g(sin θ − μ_k cos θ) लगाने से पहले हमेशा जाँचें कि tan θ > μ_s है या नहीं!',
      trapEn: 'Pushing a block downward at an angle instead of pulling upward—pushing increases N and increases friction, making motion harder!',
      trapHi: 'गुटके को ऊपर खींचने के बजाय नीचे की ओर दबाना—इससे N व घर्षण दोनों बढ़ जाते हैं!',
      qEn: '[JEE Adv] A block of mass m rests on a rough horizontal floor with coefficient of friction μ = 3/4. Find the minimum force F_min required to just move the block, and the angle α above horizontal at which it must be applied. (g = 10 m/s²)',
      qHi: '[JEE Adv] खुरदरे क्षैतिज फर्श (μ = 3/4) पर रखे m द्रव्यमान के गुटके को ठीक खिसकाने के लिए आवश्यक न्यूनतम बल F_min और क्षैतिज से उसका कोण α ज्ञात करें।',
      sEn: 'tan α = μ = 3/4 ⇒ α = 37°, sin α = 3/5. Minimum force F_min = mg sin α = 0.6 mg = 6m Newtons!',
      sHi: 'न्यूनतम बल के लिए tan α = μ = 3/4 ⇒ α = 37° तथा F_min = mg sin 37° = 0.6 mg।'
    },
    {
      re: /Centripetal acceleration and force|Angular velocity and acceleration|Conical pendulum/i,
      has3D: true,
      d3Key: 'pendulum',
      defEn: '<b>Centripetal Force:</b> Net radial inward force required for circular motion: F_c = mv²/r = mω²r (not a separate force—supplied by T, N, f, or gravity). <b>Conical Pendulum:</b> Bob of mass m on string L revolves in horizontal circle of radius r = L sin θ: T cos θ = mg, T sin θ = mω²r.',
      defHi: '<b>अभिकेंद्रीय बल:</b> वृत्तीय गति के लिए आवश्यक केंद्रोन्मुखी नेट बल F_c = mv²/r = mω²r। <b>शंक्वाकार लोलक:</b> क्षैतिज वृत्त में घूमते गोलक के लिए T cos θ = mg तथा T sin θ = mω²(L sin θ)।',
      physEn: 'In a conical pendulum, time period T_p = 2π √(L cos θ / g) depends ONLY on the vertical height h = L cos θ below the pivot!',
      physHi: 'शंक्वाकार लोलक का आवर्तकाल T_p = 2π √(L cos θ / g) केवल निलंबन बिंदु से ऊर्ध्वाधर गहराई h = L cos θ पर निर्भर करता है!',
      fx: [['Circular & Conical Pendulum', 'अभिकेंद्रीय बल व शंक्वाकार लोलक', 'F_c = mv²/r = mω²r ; tan θ = v²/(rg) ; T_period = 2π√(L cos θ / g) ; ω_min = √(g/L)']],
      derivEn: 'Divide T sin θ = mω²(L sin θ) by T cos θ = mg: sin θ cancels (for θ > 0) ⇒ ω² = g / (L cos θ) ⇒ T_p = 2π/ω = 2π√(L cos θ / g).',
      derivHi: 'T sin θ = mω²L sin θ को T cos θ = mg से भाग देने पर ω = √(g / L cos θ) व आवर्तकाल T_p = 2π√(L cos θ / g) प्राप्त होता है।',
      rulesEn: 'Never draw BOTH centripetal force AND real forces in an inertial FBD—F_c IS the net inward force! Centrifugal force mv²/r outward appears ONLY in the rotating frame.',
      rulesHi: 'जड़त्वीय FBD में अलग से अभिकेंद्रीय बल न जोड़ें—वास्तविक बलों का केंद्र की ओर परिणामी ही F_c होता है!',
      trickEn: 'For a conical pendulum to lift off the vertical (θ > 0), angular speed MUST exceed √(g/L)!',
      trickHi: 'शंक्वाकार लोलक के घूमने (θ > 0) के लिए कोणीय चाल ω > √(g/L) होना अनिवार्य है!',
      trapEn: 'Adding mv²/r inward AND T sin θ inward in the same equation (double-counting centripetal force)!',
      trapHi: 'एक ही समीकरण में T sin θ के साथ अलग से mv²/r जोड़ देना (अभिकेंद्रीय बल दो बार गिन लेना)।',
      qEn: '[JEE Adv] A bead of mass m slides without friction on a vertical circular hoop of radius R rotating about its vertical diameter at constant angular speed ω. Find the equilibrium angle θ (from bottom) and the minimum ω for θ > 0.',
      qHi: '[JEE Adv] R त्रिज्या का चिकना ऊर्ध्वाधर वृत्ताकार छल्ला अपने ऊर्ध्वाधर व्यास के परितः नियत कोणीय चाल ω से घूम रहा है। उस पर फिसलते मनके का संतुलन कोण θ व न्यूनतम ω ज्ञात करें।',
      sEn: 'In rotating frame: N cos θ = mg and N sin θ = mω²(R sin θ) ⇒ N = mω²R (for θ > 0) ⇒ cos θ = g/(ω²R). For θ > 0, cos θ &lt; 1 ⇒ ω_min = √(g/R).',
      sHi: 'घूर्णन तंत्र में N sin θ = mω²R sin θ से N = mω²R व N cos θ = mg ⇒ cos θ = g/(ω²R)। अतः θ > 0 के लिए ω_min = √(g/R)।'
    },
    {
      re: /Vehicle on a level circular road|Banking of roads/i,
      has3D: true,
      d3Key: 'banked',
      dgOverride: 'phys4_banked_i2d',
      defEn: '<b>Level Circular Road:</b> Static friction provides F_c ⇒ v_max = √(μ_s R g). <b>Banked Road (angle θ):</b> Ideal speed (zero friction) v₀ = √(R g tan θ); Maximum safe speed v_max = √[R g (μ_s + tan θ)/(1 − μ_s tan θ)].',
      defHi: '<b>समतल वृत्तीय सड़क:</b> v_max = √(μ_s R g)। <b>बैंक की गई सड़क (कोण θ):</b> आदर्श चाल (बिना घर्षण) v₀ = √(R g tan θ); अधिकतम सुरक्षित चाल v_max = √[R g (μ_s + tan θ)/(1 − μ_s tan θ)]।',
      physEn: 'Banking tilts the Normal reaction N inward so N sin θ supplies centripetal force without wearing out tires! Friction reverses direction depending on whether v > v₀ (inward) or v &lt; v₀ (outward).',
      physHi: 'सड़क को θ कोण झुकाने से अभिलंब N का क्षैतिज घटक N sin θ बिना घर्षण के ही आवश्यक अभिकेंद्रीय बल दे देता है!',
      fx: [['Level & Banked Curves', 'मोड़ पर सुरक्षित चाल', 'v_level = √(μ_s Rg) ; v_ideal = √(Rg tan θ) ; v_max = √[Rg(μ_s+tanθ)/(1−μ_s tanθ)]']],
      derivEn: 'At v_max (car tends to skid UP the bank, friction f = μ_s N acts DOWN the bank): N cos θ − μ_s N sin θ = mg and N sin θ + μ_s N cos θ = mv²/R. Dividing yields v_max.',
      derivHi: 'v_max पर कार ऊपर फिसलना चाहती है अतः घर्षण नीचे की ओर लगता है: (N sin θ + μ_s N cos θ)/(N cos θ − μ_s N sin θ) = v²/(Rg) से v_max मिलता है।',
      rulesEn: 'For v &lt; v₀ on a banked road (when tan θ > μ_s), minimum speed before sliding inward is v_min = √[R g (tan θ − μ_s)/(1 + μ_s tan θ)].',
      rulesHi: 'यदि v &lt; v₀ व tan θ > μ_s हो, तो नीचे फिसलने से बचने की न्यूनतम चाल v_min = √[Rg(tan θ − μ_s)/(1 + μ_s tan θ)]।',
      trickEn: 'In a "Death Well" (vertical cylindrical wall, θ = 90°): N = mv²/R and f_s = mg ≤ μ_s N ⇒ v_min = √(R g / μ_s)!',
      trickHi: 'मौत के कुएँ (ऊर्ध्वाधर दीवार) में N = mv²/R व μ_s N ≥ mg से न्यूनतम चाल v_min = √(Rg / μ_s)!',
      trapEn: 'Thinking friction ALWAYS acts down the banked road—when v &lt; √(Rg tan θ), car tends to slip inward so friction acts UP the bank!',
      trapHi: 'हर चाल पर घर्षण को नीचे की ओर मान लेना—यदि v &lt; √(Rg tan θ) हो तो घर्षण ऊपर की ओर लगता है!',
      qEn: '[JEE Adv] A car travels on a circular track of radius R = 100 m banked at θ = 45° with μ_s = 0.5. Find the range of safe speeds [v_min, v_max] without skidding. (g = 10 m/s²)',
      qHi: '[JEE Adv] R = 100 m त्रिज्या और θ = 45° झुकाव वाले वृत्तीय पथ पर μ_s = 0.5 है। बिना फिसले सुरक्षित चाल की सीमा [v_min, v_max] ज्ञात करें। (g = 10 m/s²)',
      sEn: 'tan 45° = 1. v_max = √[100×10×(0.5+1)/(1−0.5)] = √3000 ≈ 54.77 m/s. v_min = √[100×10×(1−0.5)/(1+0.5)] = √(1000/3) ≈ 18.26 m/s.',
      sHi: 'v_max = √[1000×(1.5/0.5)] = √3000 ≈ 54.77 m/s तथा v_min = √[1000×(0.5/1.5)] = √(1000/3) ≈ 18.26 m/s।'
    },
    {
      re: /Motion in a vertical circle/i,
      has3D: true,
      d3Key: 'loop',
      defEn: '<b>Vertical Circular Motion (string length L):</b> Energy conservation gives v² = u² − 2gL(1 − cos θ) and tension T = mv²/L + mg cos θ. To complete the full circle (string stays taut at top, T_top ≥ 0): u_min = √(5gL), v_top,min = √(gL).',
      defHi: '<b>ऊर्ध्वाधर वृत्त में गति (डोरी लंबाई L):</b> v² = u² − 2gL(1 − cos θ) तथा तनाव T = mv²/L + mg cos θ। पूरा चक्कर लगाने के लिए न्यूनतम चाल: नीचे u_min = √(5gL) तथा शीर्ष पर √(gL)।',
      physEn: 'Unlike a string (which goes slack at T = 0), a massless RIGID ROD can push, so it only needs v_top ≥ 0 ⇒ u_min(rod) = √(4gL)!',
      physHi: 'डोरी (T ≥ 0) के लिए u_min = √(5gL) चाहिए, जबकि दृढ़ छड़ (rod) के लिए शीर्ष पर v_top = 0 भी पर्याप्त है अतः u_min(rod) = √(4gL)!',
      fx: [['Vertical Circle Metrics', 'ऊर्ध्वाधर वृत्त सूत्र', 'u_min(string) = √(5gL) ; u_min(rod) = √(4gL) ; v_top,min = √(gL) ; T_bottom − T_top = 6 mg']],
      derivEn: 'At top (θ = 180°): T_top + mg = mv_top²/L ≥ mg ⇒ v_top² ≥ gL. By energy conservation: ½mu² = ½mv_top² + mg(2L) ⇒ u² = gL + 4gL = 5gL ⇒ u_min = √(5gL).',
      derivHi: 'शीर्ष पर T_top = mv_top²/L − mg ≥ 0 ⇒ v_top² ≥ gL। ऊर्जा संरक्षण से ½mu² = ½m(gL) + 2mgL ⇒ u_min = √(5gL)।',
      rulesEn: 'If √(2gL) &lt; u &lt; √(5gL), the ball crosses horizontal (θ = 90°) and leaves the circular path (T = 0) in the upper half before θ = 180°, becoming a projectile!',
      rulesHi: 'यदि √(2gL) &lt; u &lt; √(5gL) हो, तो ऊपरी अर्धवृत्त में T = 0 होकर कण वृत्त छोड़कर प्रक्षेप्य बन जाता है!',
      trickEn: 'For ANY speed u ≥ √(5gL), the difference in tension between bottom and top is ALWAYS T_bottom − T_top = 6mg (independent of u)!',
      trickHi: 'पूरा चक्कर लगने पर निम्नतम व उच्चतम बिंदु के तनाव का अंतर हमेशा T_bottom − T_top = 6mg रहता है!',
      trapEn: 'Using u_min = √(5gL) for a bead on a wire or rod—beads and rods cannot go slack, so u_min = √(4gL)!',
      trapHi: 'तार पर फिसलते मनके या छड़ के लिए भी √(5gL) लगा देना—वहाँ u_min = √(4gL) होता है!',
      qEn: '[JEE Adv] A small block slides down from rest from the top of a smooth fixed sphere of radius R. At what angle θ from the vertical does it lose contact with the sphere, and what is its speed there?',
      qHi: '[JEE Adv] R त्रिज्या के चिकने स्थिर गोले के शीर्ष से एक छोटा गुटका विराम से फिसलता है। ऊर्ध्वाधर से किस कोण θ पर यह गोले से संपर्क छोड़ेगा और उस समय इसकी चाल क्या होगी?',
      sEn: 'At angle θ: mg cos θ − N = mv²/R, and energy gives ½mv² = mgR(1 − cos θ) ⇒ v² = 2gR(1 − cos θ). Loss of contact (N = 0): g cos θ = 2g(1 − cos θ) ⇒ 3 cos θ = 2 ⇒ cos θ = 2/3 (θ = cos⁻¹(2/3) ≈ 48.2°), and v = √(2gR/3).',
      sHi: 'ऊर्जा संरक्षण से v² = 2gR(1 − cos θ)। संपर्क छूटने (N = 0) पर g cos θ = 2g(1 − cos θ) ⇒ cos θ = 2/3 तथा v = √(2gR/3)।'
    },
    {
      re: /Inertial and non-inertial frames|pseudo force|Lift apparent weight/i,
      defEn: '<b>Non-Inertial Frame & Pseudo Force:</b> In a frame accelerating at a₀, Newton’s 2nd Law holds after adding a fictitious pseudo force F_pseudo = −m a₀ (opposite to frame acceleration) to every mass m. <b>Lift Apparent Weight:</b> N = m(g + a) accelerating up, N = m(g − a) down, N = 0 in free fall.',
      defHi: '<b>अजड़त्वीय निर्देश तंत्र व छद्म बल:</b> a₀ त्वरण से चलते तंत्र में हर द्रव्यमान m पर F_pseudo = −m a₀ (तंत्र के त्वरण के विपरीत) जोड़कर F = ma लागू करते हैं। <b>लिफ्ट में आभासी भार:</b> N = m(g ± a)।',
      physEn: 'Pseudo force has NO physical source and NO Newton’s 3rd Law reaction pair—it is purely an inertial effect seen from an accelerating frame!',
      physHi: 'छद्म बल का कोई वास्तविक स्रोत या क्रिया-प्रतिक्रिया युग्म नहीं होता—यह केवल त्वरित तंत्र से देखने का गणितीय प्रभाव है!',
      fx: [['Pseudo Force & Lift', 'छद्म बल व लिफ्ट सूत्र', 'F_pseudo = −m a_frame ; N_lift = m(g ± a) ; Pendulum tilt: tan θ = a / g ; g_eff = √(g² + a²)']],
      derivEn: 'Since a_ground = a_rel + a₀, multiplying by m gives m a_rel = F_real − m a₀ = F_real + F_pseudo.',
      derivHi: 'a_ground = a_rel + a₀ को m से गुणा करने पर m a_rel = F_real − m a₀ प्राप्त होता है।',
      rulesEn: 'In a car accelerating horizontally at a, a plumb bob tilts backward by θ = tan⁻¹(a/g) and effective gravity becomes g_eff = √(g² + a²)!',
      rulesHi: 'क्षैतिज त्वरण a वाली कार में लटका लोलक पीछे tan θ = a/g कोण पर झुकता है और प्रभावी गुरुत्व g_eff = √(g² + a²) हो जाता है!',
      trickEn: 'Inside an accelerating elevator (upward a), replace g with g_eff = g + a in ALL formulas (Atwood machine, pendulum period T = 2π√(L/(g+a)), buoyancy)!',
      trickHi: 'ऊपर त्वरित लिफ्ट में सभी सूत्रों (एटवुड, लोलक आवर्तकाल, उत्प्लावन) में सीधे g को (g + a) से बदल दें!',
      trapEn: 'Applying pseudo force in the SAME direction as the frame’s acceleration instead of OPPOSITE (−m a₀).',
      trapHi: 'छद्म बल की दिशा तंत्र के त्वरण के विपरीत रखने के बजाय उसी दिशा में लगा देना।',
      qEn: '[JEE Adv] A simple pendulum of length L is suspended from the roof of a trolley sliding freely down a smooth inclined plane of angle θ. Find the equilibrium angle of the string with the normal to the incline and the time period of small oscillations.',
      qHi: '[JEE Adv] θ कोण वाले चिकने आनत तल पर मुक्त रूप से फिसलती ट्रॉली की छत से L लंबाई का लोलक लटका है। साम्यावस्था में डोरी का तल के अभिलंब से कोण और छोटे दोलनों का आवर्तकाल ज्ञात करें।',
      sEn: 'Trolley accelerates down incline at a₀ = g sin θ. Pseudo force m g sin θ acts UP the incline, cancelling the mg sin θ component of gravity! Thus g_eff = mg cos θ / m = g cos θ perpendicular to incline. Equilibrium string is PERPENDICULAR to the incline (angle 0° with normal), and T = 2π√(L / (g cos θ)).',
      sHi: 'ट्रॉली का त्वरण a₀ = g sin θ नीचे की ओर है, अतः छद्म बल mg sin θ ऊपर लगकर गुरुत्व के समानांतर घटक को काट देता है! डोरी तल के ठीक लंबवत रहेगी और आवर्तकाल T = 2π√(L / (g cos θ))।'
    },
    {
      re: /Variable-mass systems and rocket thrust/i,
      defEn: '<b>Variable-Mass Equation:</b> F_ext + v_rel (dm/dt) = m (dv/dt), where v_rel is the velocity of incoming/exhausted mass relative to the body. <b>Rocket Thrust:</b> F_thrust = −v_ex (dm/dt) = v_ex |dm/dt|.',
      defHi: '<b>परिवर्ती द्रव्यमान समीकरण:</b> F_ext + v_rel (dm/dt) = m (dv/dt)। <b>रॉकेट प्रणोद बल:</b> F_thrust = v_ex |dm/dt|।',
      physEn: 'A rocket moves forward NOT by pushing against air (it works best in vacuum!), but by expelling exhaust gases backward and conserving total momentum!',
      physHi: 'रॉकेट हवा को धकेलकर नहीं बल्कि पीछे गैसें छोड़कर संवेग संरक्षण से आगे बढ़ता है—इसीलिए यह निर्वात में सबसे बेहतर चलता है!',
      fx: [['Rocket Thrust & Velocity', 'रॉकेट प्रणोद व वेग', 'F_thrust = v_ex |dm/dt| ; v = v₀ + v_ex ln(m₀/m) − gt (under gravity g)']],
      derivEn: 'In dt, exhaust dm leaves at v − v_ex. Momentum conservation (without F_ext): mv = (m − dm)(v + dv) + dm(v − v_ex) ⇒ m dv = v_ex (−dm) ⇒ dv = −v_ex dm/m. Integrating gives v = v₀ + v_ex ln(m₀/m).',
      derivHi: 'dt समय में dm गैस v − v_ex से निकलती है: m dv = −v_ex dm का समाकलन करने पर v = v₀ + v_ex ln(m₀/m) प्राप्त होता है।',
      rulesEn: 'For lift-off from Earth’s surface, thrust MUST exceed initial weight: v_ex |dm/dt| ≥ m₀ g.',
      rulesHi: 'पृथ्वी से ऊपर उठने के लिए प्रणोद बल प्रारंभिक भार से अधिक होना चाहिए: v_ex |dm/dt| ≥ m₀ g।',
      trickEn: 'Always check the sign of dm/dt: mass leaving ⇒ dm/dt &lt; 0, exhaust backward ⇒ v_rel &lt; 0, so v_rel(dm/dt) > 0 (forward thrust)!',
      trickHi: 'रॉकेट में द्रव्यमान घटता है (dm/dt &lt; 0) और गैस पीछे जाती है (v_rel &lt; 0), अतः दोनों का गुणनफल धनात्मक आगे का प्रणोद देता है!',
      trapEn: 'Forgetting to subtract gt when a rocket rises vertically under gravity!',
      trapHi: 'गुरुत्व के अधीन ऊपर जाते रॉकेट के वेग सूत्र में −gt घटाना भूल जाना।',
      qEn: '[JEE Adv] A rocket of initial mass 6000 kg ejects gas at constant relative speed v_ex = 1000 m/s. Find the minimum rate of fuel consumption |dm/dt| needed just to lift off vertically, and the acceleration when |dm/dt| = 80 kg/s. (g = 10 m/s²)',
      qHi: '[JEE Adv] 6000 kg प्रारंभिक द्रव्यमान का रॉकेट v_ex = 1000 m/s से गैस छोड़ता है। ठीक ऊपर उठने के लिए न्यूनतम ईंधन खपत दर और |dm/dt| = 80 kg/s पर प्रारंभिक त्वरण ज्ञात करें। (g = 10 m/s²)',
      sEn: 'Just lift off: v_ex |dm/dt| = m₀ g ⇒ |dm/dt|_min = (6000 × 10)/1000 = 60 kg/s. At 80 kg/s: Thrust = 1000 × 80 = 80,000 N; a = (80,000 − 60,000)/6000 = 10/3 ≈ 3.33 m/s².',
      sHi: 'न्यूनतम दर = (6000×10)/1000 = 60 kg/s। 80 kg/s पर प्रणोद = 80,000 N ⇒ प्रारंभिक त्वरण a = (80,000 − 60,000)/6000 = 3.33 m/s²।'
    },
    {
      re: /JEE problem strategy|Olympiad dynamics/i,
      defEn: '<b>JEE & Olympiad Dynamics Protocol:</b> (1) Define inertial or non-inertial frame clearly, (2) Draw clean FBD with ONLY real forces (+ pseudo −ma₀ if non-inertial), (3) Write string/wedge constraints ΣT·a = 0, (4) Apply ΣF = ma along and perpendicular to motion.',
      defHi: '<b>JEE व ओलंपियाड गतिकी रणनीति:</b> (1) निर्देश तंत्र तय करें, (2) सभी वास्तविक बलों (+ छद्म बल यदि त्वरित तंत्र हो) का FBD बनाएँ, (3) बाधा समीकरण ΣT·a = 0 लिखें, (4) गति के अनुदिश व लंबवत ΣF = ma लगाएँ।',
      physEn: 'Most "impossible-looking" pulley/wedge/friction problems collapse into 3 linear equations once constraints and frames are chosen cleanly!',
      physHi: 'सही निर्देश तंत्र और बाधा समीकरण चुनते ही सबसे कठिन दिखने वाले चरखी-कील-घर्षण प्रश्न 3 सरल समीकरणों में सिमट जाते हैं!',
      fx: [['Master Checklist', 'मास्टर चेकलिस्ट', 'ΣF_ext = M a_cm ; Σ(T·a_i) = 0 ; a_1⊥ = a_2⊥ ; Check f_req ≤ μ_s N']],
      derivEn: 'Combine D’Alembert’s principle Σ(F_i − m_i a_i)·δr_i = 0 with constraint equations to eliminate unknown normal/tension forces.',
      derivHi: 'बाधा समीकरणों और F = ma को जोड़कर अज्ञात तनाव व अभिलंब बल विलोपित करें।',
      rulesEn: 'Always test limiting cases (m₁ = m₂, θ = 0°, μ = 0) on your final algebraic expression to catch sign errors!',
      rulesHi: 'अपने अंतिम बीजगणितीय उत्तर में हमेशा चरम स्थितियाँ (m₁ = m₂, θ = 0°, μ = 0) रखकर जाँचें!',
      trickEn: 'If a chain of mass M and length L hangs with fraction 1/n over a smooth table edge, it just begins to slide when μ_s = 1/(n − 1)!',
      trickHi: 'चिकनी मेज पर रखी जंजीर का 1/n भाग लटकने पर जंजीर फिसलना शुरू करती है यदि μ_s = 1/(n − 1)!',
      trapEn: 'Assuming blocks stick together in friction problems without checking whether required friction exceeds μ_s N.',
      trapHi: 'घर्षण प्रश्नों में f_req ≤ μ_s N की जाँच किए बिना दोनों गुटकों को साथ चलता मान लेना।',
      qEn: '[Olympiad / JEE Adv] A uniform chain of mass M and length L lies on a rough horizontal table with coefficient of friction μ. Find the maximum fraction of its length that can hang vertically over the edge without the chain sliding.',
      qHi: '[Olympiad / JEE Adv] M द्रव्यमान व L लंबाई की समरूप जंजीर खुरदरी मेज (घर्षण गुणांक μ) पर रखी है। बिना फिसले इसकी लंबाई का अधिकतम कितना भाग किनारे से नीचे लटक सकता है?',
      sEn: 'Let hanging length be x. Hanging weight = (M/L)xg. Friction on remaining length (L − x) is μ(M/L)(L − x)g. At verge of sliding: x = μ(L − x) ⇒ x(1 + μ) = μL ⇒ x/L = μ / (1 + μ).',
      sHi: 'लटकी लंबाई x का भार (M/L)xg = मेज पर बची लंबाई का घर्षण μ(M/L)(L−x)g ⇒ x/L = μ / (1 + μ)।'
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
      out += '<h3>1. ' + L('Introduction', 'Topic का परिचय (Introduction)') + '</h3><p>' + L('This topic covers <b>' + tEn + '</b> completely—from foundational FBD intuition to JEE Advanced & Olympiad multi-body dynamics.', 'इस टॉपिक में <b>' + tHi + '</b> की पूरी अवधारणा—बुनियादी FBD समझ से लेकर JEE Advanced व Olympiad स्तर के प्रश्नों तक—शामिल है।') + '</p>';
      out += '<h3>2. ' + L('Basic Concept — From Scratch', 'Basic Concept – बिल्कुल शुरुआत से') + '</h3>' + orig;
      out += '<div class="def-box"><b>📘 3. ' + L('Definition & Key Terms', 'Definition और महत्वपूर्ण Terms') + ':</b> ' + L(info.defEn, info.defHi) + '</div>';
      out += '<h3>4. ' + L('Physical Meaning — What Really Happens', 'Physical Meaning – असल में क्या हो रहा है') + '</h3><p>' + L(info.physEn, info.physHi) + '</p>';
      out += '<h3>5. ' + L('Types / Classification', 'सभी प्रकार (Types / Classification)') + '</h3><ul><li>' + L('Inertial vs Non-Inertial Frames, Contact vs Non-Contact Forces, and Static vs Kinetic regimes in ' + title + '.', title + ' में जड़त्वीय बनाम अजड़त्वीय तंत्र, संपर्क/असंपर्क बल तथा स्थैतिक व गतिज स्थितियाँ।') + '</li></ul>';
      out += '<h3>6. ' + L('All Necessary Formulas', 'सभी जरूरी Formulas') + '</h3><div class="fbox">' +
        info.fx.map(function (f) { return '<div class="frow"><div class="fl">' + L(f[0], f[1]) + '</div><div class="fx">' + f[2] + '</div></div>'; }).join('') + '</div>';
      out += '<h3>7. ' + L('Formula Derivation — Step by Step', 'Formula की Derivation – Step by Step') + '</h3><ol><li>' + L(info.derivEn, info.derivHi) + '</li></ol>';
      out += '<h3>8. ' + L('Rules & Conditions', 'सभी नियम और Conditions') + '</h3><ul><li>' + L(info.rulesEn, info.rulesHi) + '</li></ul>';
      out += '<h3>9. ' + L('2D Diagrams & Graphs', '2D Diagrams और Graphs') + '</h3><p>' + L('Use the interactive 2D simulator / labelled diagram below to adjust masses, angles, or friction and observe live force changes.', 'नीचे दिए गए इंटरैक्टिव 2D सिमुलेटर / आरेख में स्लाइडर चलाकर बल, त्वरण व घर्षण का बदलाव देखें।') + '</p><div class="slot-2d"></div>';
      if (use3D) {
        out += '<h3>10. ' + L('3D Model / Animation', '3D Model / Animation') + '</h3><p>' + L('Explore the interactive 3D dynamics model below using the topic sliders.', 'नीचे दिए गए 3D मॉडल में स्लाइडर की मदद से त्रिविमीय गति और बल देखें।') + '</p><div class="slot-3d"></div>';
      }
      out += '<h3>11. ' + L('Solved Examples — Easy to Hard', 'Solved Examples – आसान से कठिन') + '</h3><article class="ex"><div class="exh"><b>' + L('Hard Solved Example', 'कठिन हल किया गया उदाहरण') + '</b><span class="pill">JEE Advanced / Olympiad</span></div><div class="exq">' + L(info.qEn, info.qHi) + '</div><div class="sol-l">' + L('Solution', 'हल') + '</div><div class="exa">' + L(info.sEn, info.sHi) + '</div></article>';
      out += '<h3>12. ' + L('Question Solving Methods', 'अलग-अलग Question Solving Methods') + '</h3><ol><li>' + L('Draw isolated FBDs for each mass, write constraint relations, and solve ΣF = ma along and perpendicular to motion.', 'प्रत्येक पिंड का अलग FBD बनाएँ, बाधा समीकरण लिखें और गति के अनुदिश व लंबवत ΣF = ma हल करें।') + '</li></ol>';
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
    if (/friction|repose|rough|rolling|lubrication/i.test(t)) {
      l1En = 'A 5 kg block rests on a horizontal floor with μ_s = 0.4. Find the friction force if horizontal force F = 12 N is applied. (g = 10 m/s²)'; l1Hi = 'μ_s = 0.4 वाले फर्श पर रखे 5 kg गुटके पर F = 12 N लगाने पर घर्षण बल ज्ञात करें।'; l1sEn = 'f_max = 0.4 × 50 = 20 N. Since F = 12 N &lt; 20 N, block stays at rest and f_s = 12 N.'; l1sHi = 'f_max = 0.4 × 50 = 20 N. Since F = 12 N &lt; 20 N, block stays at rest and f_s = 12 N.';
      l2En = 'A block slides down a rough 37° incline (μ_k = 0.25). Find its acceleration. (g = 10 m/s²)'; l2Hi = '37° खुरदरे आनत तल (μ_k = 0.25) पर फिसलते गुटके का त्वरण ज्ञात करें।'; l2sEn = 'a = 10(sin 37° − 0.25 cos 37°) = 10(0.6 − 0.2) = 4 m/s².'; l2sHi = 'a = 10(sin 37° − 0.25 cos 37°) = 10(0.6 − 0.2) = 4 m/s².';
      l3En = '[JEE Main] A block of mass 4 kg rests on a rough inclined plane of angle 30° (μ_s = 0.6, μ_k = 0.5). Find the minimum horizontal force required to just start pushing the block UP the plane. (g = 10 m/s²)'; l3Hi = '[JEE Main] 30° खुरदरे आनत तल (μ_s = 0.6) पर 4 kg का गुटका रखा है। इसे ठीक ऊपर धकेलने के लिए आवश्यक न्यूनतम क्षैतिज बल ज्ञात करें। (g = 10 m/s²)'; l3sEn = 'Normal N = mg cos 30° + F sin 30°. Verge of upward motion: F cos 30° = mg sin 30° + μ_s N ⇒ F(cos 30° − μ_s sin 30°) = mg(sin 30° + μ_s cos 30°) ⇒ F = 40(0.5 + 0.52)/(0.866 − 0.3) ≈ 72.1 N.'; l3sHi = 'Normal N = mg cos 30° + F sin 30°. Verge of upward motion: F cos 30° = mg sin 30° + μ_s N ⇒ F(cos 30° − μ_s sin 30°) = mg(sin 30° + μ_s cos 30°) ⇒ F = 40(0.5 + 0.52)/(0.866 − 0.3) ≈ 72.1 N.';
      l5En = '[Olympiad / Irodov] A small bar of mass m rests on a horizontal board of mass M resting on a smooth horizontal floor. Coefficient of friction between bar and board is μ. A horizontal force F(t) = α t (increasing linearly with time) is applied to the board. Find the time t₀ when slipping starts between m and M, and plot/derive acceleration of both for t > t₀.'; l5Hi = '[Olympiad / Irodov] चिकने फर्श पर रखे M द्रव्यमान के तख्ते पर m द्रव्यमान का गुटका (घर्षण μ) रखा है। तख्ते पर बल F(t) = αt लगता है। फिसलन शुरू होने का समय t₀ और t > t₀ पर दोनों के त्वरण ज्ञात करें।'; l5sEn = 'No slip while a = αt/(M+m) ≤ μg ⇒ slipping starts at t₀ = μg(M + m)/α. For t > t₀: bar has constant a_m = μg, and board has a_M = (αt − μmg)/M.'; l5sHi = 'No slip while a = αt/(M+m) ≤ μg ⇒ slipping starts at t₀ = μg(M + m)/α. For t > t₀: bar has constant a_m = μg, and board has a_M = (αt − μmg)/M.';
    }
    else {
      l1En = 'Two masses 4 kg and 6 kg hang from a smooth light pulley. Find acceleration and string tension. (g = 10 m/s²)'; l1Hi = 'हल्की चिकनी चरखी से लटके 4 kg व 6 kg द्रव्यमानों का त्वरण व डोरी तनाव ज्ञात करें।'; l1sEn = 'a = (6−4)10/10 = 2 m/s²; T = 2(4)(6)(10)/10 = 48 N.'; l1sHi = 'a = (6−4)10/10 = 2 m/s²; T = 2(4)(6)(10)/10 = 48 N.';
      l2En = 'A 60 kg person stands on a weighing scale in a lift accelerating downward at 2 m/s². Find the scale reading.'; l2Hi = '2 m/s² से नीचे त्वरित लिफ्ट में 60 kg व्यक्ति का तुला पाठ्यांक ज्ञात करें।'; l2sEn = 'N = m(g − a) = 60(10 − 2) = 480 N (48 kgf).'; l2sHi = 'N = m(g − a) = 60(10 − 2) = 480 N (48 kgf).';
      l3En = '[JEE Main] A block of mass m = 2 kg is placed on a smooth wedge of angle 37°. What horizontal acceleration must be given to the wedge so that the block remains stationary relative to the wedge? Also find the normal reaction. (g = 10 m/s²)'; l3Hi = '[JEE Main] 37° चिकनी कील पर 2 kg गुटका रखा है। कील को कितना क्षैतिज त्वरण दिया जाए कि गुटका कील के सापेक्ष स्थिर रहे? अभिलंब प्रतिक्रिया भी ज्ञात करें।'; l3sEn = 'Pseudo force ma cos 37° = mg sin 37° ⇒ a = g tan 37° = 10 × (3/4) = 7.5 m/s². N = mg / cos 37° = 20 / 0.8 = 25 N.'; l3sHi = 'Pseudo force ma cos 37° = mg sin 37° ⇒ a = g tan 37° = 10 × (3/4) = 7.5 m/s². N = mg / cos 37° = 20 / 0.8 = 25 N.';
      l5En = '[Olympiad / Irodov] A uniform flexible chain of mass m and length l hangs over a small smooth peg with unequal lengths on the two sides. Initially held with length x₀ (> l/2) on one side and released from rest, find the speed of the chain when it just leaves the peg.'; l5Hi = '[Olympiad / Irodov] m द्रव्यमान व l लंबाई की जंजीर छोटी चिकनी खूँटी पर लटकी है (एक ओर x₀ > l/2 लंबाई)। विराम से छोड़ने पर खूँटी छोड़ते समय जंजीर की चाल ज्ञात करें।'; l5sEn = 'Equation of motion: (m/l)(2x − l)g = m(d²x/dt²) ⇒ v(dv/dx) = (g/l)(2x − l). Integrating from x₀ to l: ½v² = (g/l)[x² − lx]_{x₀}^l = (g/l)(l x₀ − x₀²) ⇒ At x = l, x² − lx = 0, so ½v² = −(g/l)(x₀² − lx₀) = (g/l)x₀(l − x₀) ⇒ v = √[2g(l − x₀)x₀ / l].'; l5sHi = 'Equation of motion: (m/l)(2x − l)g = m(d²x/dt²) ⇒ v(dv/dx) = (g/l)(2x − l). Integrating from x₀ to l: ½v² = (g/l)[x² − lx]_{x₀}^l = (g/l)(l x₀ − x₀²) ⇒ At x = l, x² − lx = 0, so ½v² = −(g/l)(x₀² − lx₀) = (g/l)x₀(l − x₀) ⇒ v = √[2g(l − x₀)x₀ / l].';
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
      d3: use3D ? (info.d3Key || 'pulley') : null,
      cap: sec.cap || { en: tEn, hi: tHi },
      cap3: use3D ? (sec.cap3 || sec.cap || { en: tEn, hi: tHi }) : null,
      body: { en: buildBody(false), hi: buildBody(true) }
    };
  }

  var ch4 = CH.filter(function (c) { return c.id === 'physics-laws-of-motion'; })[0];
  if (ch4 && Array.isArray(ch4.sections)) {
    ch4.sections = ch4.sections.map(upgradeSection);
  }
})();
