// Part 17 Complete Upgrade: Class 11 Maths — Chapter 3: Trigonometric Functions (All 45 Topics)
(function () {
  'use strict';
  var CH = window.VENU_CHAPTERS_DATA || [];
  var DG = window.VENU_DG || {};
  DG['math_trig_unit_i2d'] = '<div class="i2d" data-i2d="math_trig_unit_2d"></div>';
  DG['math_itf_i2d'] = '<div class="i2d" data-i2d="math_itf_2d"></div>';

  function cleanTitle(str) {
    return String(str || '').replace(/^\d+(?:\.\d+)*\.?\s*/, '').replace(/\s*—\s*अवधारणा$/, '').trim();
  }

  var BANK = [
    {
      re: /Angles and rotation|Degree measure|Radian measure|Degree-radian conversion|Arc length and sector area/i,
      dgOverride: 'math_trig_unit_i2d',
      defEn: '<b>Directed Angle:</b> Counterclockwise rotation is positive (+θ), clockwise is negative (−θ). <b>Radian:</b> Angle subtended at center by arc equal to radius (1 rad ≈ 57°17′45″). <b>Arc & Sector:</b> l = rθ, A = ½r²θ = ½rl (θ in radians).',
      defHi: '<b>दिशात्मक कोण:</b> वामावर्त घूर्णन धनात्मक (+θ) और दक्षिणावर्त ऋणात्मक (−θ)। <b>रेडियन:</b> θ = l/r (π rad = 180°)। <b>त्रिज्यखंड क्षेत्रफल:</b> A = ½r²θ = ½rl (θ रेडियन में)।',
      physEn: 'Radian is a pure dimensionless ratio (arc/radius), which is WHY calculus derivatives d/dx(sin x) = cos x and small-angle limit (sin x)/x → 1 ONLY hold when x is in radians!',
      physHi: 'रेडियन एक विमाहीन अनुपात (चाप/त्रिज्या) है—इसीलिए अवकलन d/dx(sin x) = cos x और (sin x)/x → 1 केवल रेडियन में सत्य होते हैं!',
      fx: [['Radian, Arc & Sector', 'रेडियन, चाप व त्रिज्यखंड', 'θ(rad) = (π/180°)×D ; l = rθ ; Area = ½r²θ = ½rl ; 1° = 60′ = 3600″']],
      derivEn: 'Full circle circumference is 2πr, so full angle 360° corresponds to l/r = 2πr/r = 2π radians ⇒ π rad = 180°.',
      derivHi: 'पूर्ण वृत्त की परिधि 2πr होने से 360° = 2πr/r = 2π रेडियन ⇒ π rad = 180°।',
      rulesEn: 'ALWAYS convert degrees to radians BEFORE substituting θ into l = rθ or A = ½r²θ!',
      rulesHi: 'l = rθ या A = ½r²θ सूत्र लगाने से पहले कोण को डिग्री से रेडियन में अवश्य बदलें!',
      trickEn: 'Clock hands angle: |30H − 5.5M| degrees! Minute hand moves 6°/min, hour hand moves 0.5°/min ⇒ relative speed = 5.5°/min!',
      trickHi: 'घड़ी की सुइयों के बीच का कोण सीधे |30H − 5.5M| डिग्री होता है (सापेक्ष चाल 5.5°/min)!',
      trapEn: 'Comparing sin 1° vs sin 1: 1 rad ≈ 57.3° ≫ 1°, so sin 1 ≫ sin 1°!',
      trapHi: 'sin 1° और sin 1 को बराबर समझ लेना—1 रेडियन ≈ 57.3° होता है, अतः sin 1 > sin 1°!',
      qEn: '[JEE Adv / IOQM] A wire of length 20 cm is bent into a circular sector of maximum possible area. Find the radius r, central angle θ (in radians), and maximum area.',
      qHi: '[JEE Adv / IOQM] 20 cm लंबे तार को मोड़कर अधिकतम क्षेत्रफल का वृत्तीय त्रिज्यखंड बनाया गया है। त्रिज्या r, कोण θ (रेडियन) व अधिकतम क्षेत्रफल ज्ञात करें।',
      sEn: 'Perimeter P = 2r + l = 20 ⇒ l = 20 − 2r. Area A = ½ r l = ½ r(20 − 2r) = 10r − r² = 25 − (r − 5)². Maximum A = 25 cm² at r = 5 cm, l = 10 cm ⇒ θ = l/r = 10/5 = 2 radians!',
      sHi: 'परिमाप 2r + l = 20 ⇒ A = ½r(20−2r) = 25 − (r−5)²। अधिकतम क्षेत्रफल = 25 cm² जब r = 5 cm, l = 10 cm ⇒ θ = 2 रेडियन!'
    },
    {
      re: /Trigonometric ratios in a right|Reciprocal and quotient|Fundamental Pythagorean/i,
      dgOverride: 'math_trig_unit_i2d',
      defEn: '<b>Pythagorean Identities:</b> sin²θ + cos²θ = 1; 1 + tan²θ = sec²θ (θ ≠ (2n+1)π/2); 1 + cot²θ = cosec²θ (θ ≠ nπ). <b>Reciprocals:</b> cosec θ = 1/sin θ, sec θ = 1/cos θ, cot θ = 1/tan θ.',
      defHi: '<b>मूल सर्वसमिकाएँ:</b> sin²θ + cos²θ = 1; sec²θ − tan²θ = 1; cosec²θ − cot²θ = 1।',
      physEn: 'sec²θ − tan²θ = 1 factors as (sec θ − tan θ)(sec θ + tan θ) = 1, turning sec θ + tan θ = k into an instant linear system with sec θ − tan θ = 1/k!',
      physHi: '(sec θ − tan θ)(sec θ + tan θ) = 1 होने से sec θ + tan θ = k देने पर sec θ − tan θ = 1/k तुरंत मिल जाता है!',
      fx: [['Pythagorean & Symmetric Identities', 'पाइथागोरस सर्वसमिकाएँ', 'sin²θ+cos²θ=1 ; sec θ−tan θ = 1/(sec θ+tan θ) ; sin⁴θ+cos⁴θ = 1−2sin²θcos²θ ; sin⁶θ+cos⁶θ = 1−3sin²θcos²θ']],
      derivEn: 'Squaring sin²θ + cos²θ = 1 gives sin⁴θ + cos⁴θ = 1 − 2sin²θcos²θ; cubing gives sin⁶θ + cos⁶θ = 1 − 3sin²θcos²θ.',
      derivHi: 'sin²θ + cos²θ = 1 का वर्ग करने पर sin⁴θ + cos⁴θ और घन करने पर sin⁶θ + cos⁶θ के सूत्र निकलते हैं।',
      rulesEn: '2(sin⁶θ + cos⁶θ) − 3(sin⁴θ + cos⁴θ) + 1 = 0 identically for ALL θ!',
      rulesHi: '2(sin⁶θ + cos⁶θ) − 3(sin⁴θ + cos⁴θ) + 1 = 0 सभी θ के लिए सदैव शून्य होता है!',
      trickEn: 'If a sin θ + b cos θ = c, then (a cos θ − b sin θ)² = a² + b² − c²!',
      trickHi: 'यदि a sin θ + b cos θ = c हो, तो सीधे (a cos θ − b sin θ)² = a² + b² − c² लगाएँ!',
      trapEn: 'Writing √(1 − sin²θ) = cos θ without absolute value—correct is |cos θ|!',
      trapHi: '√(1 − sin²θ) को सीधे cos θ लिख देना—सही मान |cos θ| होता है!',
      qEn: '[JEE Adv] If sec θ + tan θ = p (p ≠ 0), find sin θ in terms of p, and evaluate 3(sin x − cos x)⁴ + 6(sin x + cos x)² + 4(sin⁶x + cos⁶x).',
      qHi: '[JEE Adv] यदि sec θ + tan θ = p हो तो sin θ का मान निकालें, तथा 3(sin x − cos x)⁴ + 6(sin x + cos x)² + 4(sin⁶x + cos⁶x) का मान ज्ञात करें।',
      sEn: 'sec θ − tan θ = 1/p ⇒ sec θ = (p²+1)/(2p), tan θ = (p²−1)/(2p) ⇒ sin θ = (p² − 1)/(p² + 1). Second expression: 3(1 − sin 2x)² + 6(1 + sin 2x) + 4(1 − ¾ sin²2x) = 3(1 − 2sin2x + sin²2x) + 6 + 6sin2x + 4 − 3sin²2x = 13 (independent of x!).',
      sHi: 'sec θ − tan θ = 1/p से sin θ = (p² − 1)/(p² + 1)। दूसरे व्यंजक में sin 2x के सभी पद कट जाते हैं और उत्तर 13 आता है!'
    },
    {
      re: /Unit circle|Signs in the four quadrants|Standard-angle values/i,
      dgOverride: 'math_trig_unit_i2d',
      defEn: '<b>Unit Circle:</b> Point P(cos θ, sin θ) on x² + y² = 1. <b>ASTC Rule:</b> Q1: All +; Q2: sin/cosec +; Q3: tan/cot +; Q4: cos/sec +. <b>Standard Values:</b> sin 15° = (√6−√2)/4, sin 18° = (√5−1)/4, cos 36° = (√5+1)/4.',
      defHi: '<b>एकक वृत्त:</b> x² + y² = 1 पर बिंदु P(cos θ, sin θ)। <b>ASTC नियम:</b> Q1 सभी +, Q2 sin +, Q3 tan +, Q4 cos +। sin 18° = (√5−1)/4, cos 36° = (√5+1)/4।',
      physEn: 'On the unit circle, cos θ is literally the x-coordinate and sin θ is the y-coordinate—that instantly explains why |cos θ| ≤ 1, |sin θ| ≤ 1, and ASTC signs!',
      physHi: 'एकक वृत्त पर cos θ x-निर्देशांक और sin θ y-निर्देशांक है—इसी से ASTC चिह्न व सीमा [−1, 1] स्वतः सिद्ध होते हैं!',
      fx: [['Golden & Standard Angles', 'मानक व स्वर्ण कोण', 'sin 18° = (√5−1)/4 ; cos 36° = (√5+1)/4 ; sin 15° = (√6−√2)/4 ; tan 15° = 2−√3 ; tan 22.5° = √2−1']],
      derivEn: 'Let θ = 18° ⇒ 5θ = 90° ⇒ 2θ = 90° − 3θ ⇒ sin 2θ = cos 3θ ⇒ 2 sin θ cos θ = 4cos³θ − 3cos θ ⇒ 4sin²θ + 2sin θ − 1 = 0 ⇒ sin 18° = (√5 − 1)/4.',
      derivHi: 'θ = 18° में 2θ = 90° − 3θ से sin 2θ = cos 3θ हल करने पर 4sin²θ + 2sin θ − 1 = 0 ⇒ sin 18° = (√5−1)/4 प्राप्त होता है।',
      rulesEn: 'For any angle in Q2/Q3/Q4, reduce using reference angle α from the x-axis (180° ± α or 360° − α) and apply ASTC!',
      rulesHi: 'किसी भी चतुर्थांश में x-अक्ष (180° ± α, 360° − α) से संदर्भ कोण लेकर ASTC चिह्न लगाएँ!',
      trickEn: 'Check quadrant signs of sin(1999°) by dividing 1999 by 360: 1999 = 5×360 + 199° (Q3 ⇒ sin < 0, tan > 0)!',
      trickHi: 'बड़े कोणों को 360° से भाग देकर शेषफल से चतुर्थांश तुरंत पहचानें!',
      trapEn: 'Forgetting that cos 1° > cos 2° > … > cos 89°, whereas sin increases on (0, π/2)!',
      trapHi: '(0, π/2) में sin बढ़ता है जबकि cos घटता है—अतः cos 1 > sin 1 गलत नहीं, पर cos 1 (rad) < sin 1 (rad) क्योंकि 1 rad ≈ 57.3° > 45°!',
      qEn: '[JEE Adv] Find the exact value of tan 9° − tan 27° − tan 63° + tan 81°.',
      qHi: '[JEE Adv] tan 9° − tan 27° − tan 63° + tan 81° का सटीक मान ज्ञात करें।',
      sEn: 'Pair (tan 9° + cot 9°) − (tan 27° + cot 27°) = 2/sin 18° − 2/sin 54° = 2/[(√5−1)/4] − 2/[(√5+1)/4] = 8[(√5+1) − (√5−1)] / (5 − 1) = 16 / 4 = 4.',
      sHi: '(tan 9° + cot 9°) − (tan 27° + cot 27°) = 2/sin 18° − 2/cos 36° = 8/(√5−1) − 8/(√5+1) = 4।'
    },
    {
      re: /six trigonometric functions|Domain and range|Periodicity|Even and odd|Allied angles/i,
      dgOverride: 'math_trig_unit_i2d',
      defEn: '<b>Periods:</b> sin, cos, sec, cosec have period 2π; tan, cot have period π; |sin x|, |cos x| have period π. <b>Parity:</b> cos(−x) = cos x, sec(−x) = sec x (EVEN); others are ODD. <b>Allied:</b> 90°±θ, 270°±θ swap function (sin ↔ cos, tan ↔ cot); 180°±θ, 360°±θ keep function.',
      defHi: '<b>आवर्तकाल:</b> sin/cos/sec/cosec का 2π; tan/cot व |sin x| का π। <b>सम फलन:</b> cos(−x)=cos x; शेष विषम। <b>संबद्ध कोण:</b> 90°/270° पर फलन बदलता है, 180°/360° पर नहीं।',
      physEn: 'Period of f(ax + b) is T/|a|, and period of LCM(T₁, T₂) applies to sums of periodic functions (if ratio T₁/T₂ is rational)!',
      physHi: 'f(ax + b) का आवर्तकाल T/|a| होता है, और योग का आवर्तकाल दोनों आवर्तकालों का LCM होता है!',
      fx: [['Period & Allied Rules', 'आवर्तकाल व संबद्ध कोण', 'T(sin^n x) = π (n even), 2π (n odd) ; T(f(ax+b)) = T/|a| ; sin(π/2 + θ) = cos θ ; cos(π − θ) = −cos θ']],
      derivEn: 'In sin(nπ/2 ± θ), if n is odd the co-function appears; if n is even the same function stays; sign is ALWAYS decided by the quadrant of the ORIGINAL function!',
      derivHi: 'nπ/2 ± θ में विषम n पर सह-फलन और सम n पर वही फलन आता है; चिह्न सदैव मूल फलन के चतुर्थांश से तय होता है!',
      rulesEn: 'sin x + cos x has period 2π, whereas |sin x| + |cos x| has period π/2 (since swapping sin ↔ cos leaves it unchanged at π/2)!',
      rulesHi: '|sin x| + |cos x| का आवर्तकाल π/2 होता है (π नहीं!), क्योंकि x + π/2 पर sin व cos आपस में बदल जाते हैं!',
      trickEn: 'Always test T/2 as a candidate period for symmetric combinations like sin⁴x + cos⁴x (period π/2)!',
      trickHi: 'sin⁴x + cos⁴x जैसे सममित व्यंजकों के लिए हमेशा π/2 की जाँच करें!',
      trapEn: 'Saying sin x + sin(√2 x) is periodic—since √2 is irrational, no common LCM exists, so it is NON-periodic!',
      trapHi: 'sin x + sin(√2 x) को आवर्ती मान लेना—√2 अपरिमेय होने से यह अनावर्ती (non-periodic) है!',
      qEn: '[JEE Adv] Find the fundamental period of f(x) = sin⁴(πx/2) + cos⁴(πx/2) + |tan(πx)|, and evaluate Π_{k=1}^{89} tan(k°).',
      qHi: '[JEE Adv] f(x) = sin⁴(πx/2) + cos⁴(πx/2) + |tan(πx)| का मूल आवर्तकाल निकालें, तथा Π_{k=1}^{89} tan(k°) का मान ज्ञात करें।',
      sEn: 'sin⁴u + cos⁴u = 1 − ½sin²(2u) has u-period π/2 ⇒ x-period (π/2)/(π/2) = 1. |tan(πx)| has x-period π/π = 1 ⇒ LCM(1, 1) = 1. Product: pair tan(k°)tan(90°−k°) = 1 for k = 1..44, leaving tan 45° = 1!',
      sHi: 'पहले भाग का आवर्तकाल 1 और |tan(πx)| का भी 1 ⇒ कुल आवर्तकाल = 1। गुणनफल में tan k°·tan(90°−k°) = 1 से उत्तर 1!'
    },
    {
      re: /Graphs of all six|graph transformations|Amplitude, period and phase shift/i,
      dgOverride: 'math_trig_unit_i2d',
      defEn: '<b>Wave Form:</b> y = A sin(ωx + φ) + D has Amplitude |A|, Period 2π/|ω|, Phase shift −φ/ω, and Vertical shift D. <b>Asymptotes:</b> tan x, sec x undefined at (2n+1)π/2; cot x, cosec x undefined at nπ.',
      defHi: '<b>तरंग रूप:</b> y = A sin(ωx + φ) + D का आयाम |A|, आवर्तकाल 2π/|ω|, कला विस्थापन −φ/ω।',
      physEn: 'Counting roots of a transcendental equation like sin x = x/10 is impossible algebraically—you MUST count intersections of y = sin x and y = x/10 graphically!',
      physHi: 'sin x = x/10 जैसे समीकरणों के मूलों की संख्या केवल ग्राफ़ के प्रतिच्छेदन बिंदुओं को गिनकर ही निकलती है!',
      fx: [['Graph & Transformation', 'आलेख व रूपांतरण', 'y = A sin(ωx+φ)+D ⇒ Range [D−|A|, D+|A|] ; Period = 2π/|ω| ; Roots of sin x = x/k']],
      derivEn: 'Replacing x with ωx compresses horizontally by factor |ω|; adding φ shifts left by φ/ω; multiplying y by A stretches vertically by |A|.',
      derivHi: 'x को ωx से बदलने पर क्षैतिज संकुचन |ω| गुना होता है और +φ से ग्राफ़ बाईं ओर φ/ω खिसकता है।',
      rulesEn: 'Near x = 0, sin x < x < tan x for x ∈ (0, π/2)—the curve y = sin x lies BELOW y = x and y = tan x lies ABOVE y = x!',
      rulesHi: 'x ∈ (0, π/2) में सदैव sin x < x < tan x होता है (sin x का ग्राफ़ y = x से नीचे रहता है)!',
      trickEn: 'For roots of |sin x| = |x|/k, check how many half-lobes of |sin x| stay above the line y = x/k before x/k > 1!',
      trickHi: '|sin x| = |x|/k के मूल गिनने के लिए x = k तक |sin x| के अर्ध-चक्र गिनें और सममिति से दोगुना करें!',
      trapEn: 'Assuming sin x = x/π has roots at x = ±π—at x = ±π, sin(±π) = 0 ≠ ±1!',
      trapHi: 'sin x = x/π में x = π को मूल समझ लेना—वहाँ sin π = 0 जबकि π/π = 1!',
      qEn: '[JEE Adv] Find the exact number of real solutions of the equation sin x = x / 10.',
      qHi: '[JEE Adv] समीकरण sin x = x / 10 के वास्तविक हलों की सटीक संख्या ज्ञात करें।',
      sEn: 'x = 0 is 1 root. Since both sides are odd, count positive roots and double. Line y = x/10 reaches y = 1 at x = 10 ≈ 3.18π. In (0, π]: 1 root (since at π/2, 1 > π/20); in (2π, 3π]: 2 roots (at 5π/2 ≈ 7.85, 1 > 7.85/10 = 0.785, and at 3π ≈ 9.42 < 10, sin=0 < 0.942). Total positive = 3 ⇒ Total real roots = 3 + 1 + 3 = 7!',
      sHi: 'x = 0 (1 हल)। धनात्मक दिशा में x = 10 ≈ 3.18π तक: (0, π] में 1 हल और (2π, 3π] में 2 हल ⇒ कुल 3 धनात्मक, 3 ऋणात्मक व x=0 मिलाकर 7 वास्तविक हल!'
    },
    {
      re: /Sum and difference identities|compound-angle|Tangent and cotangent addition|Exact value using angle addition/i,
      dgOverride: 'math_trig_unit_i2d',
      defEn: '<b>Compound Angles:</b> sin(A±B) = sin A cos B ± cos A sin B; cos(A±B) = cos A cos B ∓ sin A sin B; tan(A±B) = (tan A ± tan B)/(1 ∓ tan A tan B).',
      defHi: '<b>संयुक्त कोण सूत्र:</b> sin(A±B) = sin A cos B ± cos A sin B; cos(A±B) = cos A cos B ∓ sin A sin B; tan(A±B) = (tan A ± tan B)/(1 ∓ tan A tan B)।',
      physEn: 'If A + B = 45° (or π/4), then (1 + tan A)(1 + tan B) = 2 identically! Similarly if A + B + C = π, Σtan A = Πtan A!',
      physHi: 'यदि A + B = 45° हो तो (1 + tan A)(1 + tan B) = 2 होता है; और A + B + C = π पर Σtan A = Πtan A!',
      fx: [['Compound Angle Identities', 'संयुक्त कोण सर्वसमिकाएँ', 'sin(A+B)sin(A−B) = sin²A − sin²B ; tan(A+B)−tan A−tan B = tan A tan B tan(A+B)']],
      derivEn: 'Divide sin(A+B) by cos(A+B) and divide numerator & denominator by cos A cos B to obtain tan(A+B).',
      derivHi: 'sin(A+B)/cos(A+B) के अंश व हर को cos A cos B से भाग देने पर tan(A+B) सूत्र सिद्ध होता है।',
      rulesEn: 'In any triangle (A + B + C = π): Σ tan A = tan A tan B tan C, and Σ cot A cot B = 1!',
      rulesHi: 'किसी त्रिभुज (A+B+C = π) में Σ tan A = tan A tan B tan C और Σ cot A cot B = 1 सदैव सत्य है!',
      trickEn: 'Telescoping tan differences: tan(k+1)θ − tan kθ = sin θ / [cos(k+1)θ cos kθ], so Σ sec(kθ)sec((k+1)θ) telescopes via tan!',
      trickHi: 'Σ sec(kθ)sec((k+1)θ) जैसी श्रेणी को [tan(k+1)θ − tan kθ]/sin θ में बदलकर दूरबीन (telescope) योग करें!',
      trapEn: 'Applying tan(A+B) formula when A + B = π/2 (denominator 1 − tan A tan B = 0)!',
      trapHi: 'A + B = π/2 होने पर tan(A+B) का सूत्र लगाना—वहाँ 1 − tan A tan B = 0 हो जाता है!',
      qEn: '[JEE Adv] Evaluate Σ_{k=1}^{44} log_{10}(1 + tan k°) and simplify sin(A+B)sin(A−B) + sin(B+C)sin(B−C) + sin(C+A)sin(C−A).',
      qHi: '[JEE Adv] Σ_{k=1}^{44} log_{10}(1 + tan k°) का मान निकालें तथा sin(A+B)sin(A−B) + sin(B+C)sin(B−C) + sin(C+A)sin(C−A) सरल करें।',
      sEn: 'Pair k and 45−k (k=1..22): (1+tan k°)(1+tan(45°−k°)) = 2 ⇒ log₁₀(2²²) = 22 log₁₀ 2. Second: (sin²A−sin²B) + (sin²B−sin²C) + (sin²C−sin²A) = 0!',
      sHi: 'k व 45−k के 22 युग्मों से प्रत्येक का गुणनफल 2 आता है ⇒ उत्तर 22 log₁₀ 2। दूसरा व्यंजक (sin²A−sin²B)+… = 0!'
    },
    {
      re: /Multiple-angle|Double-angle|Triple-angle|Half-angle|one-third-angle/i,
      dgOverride: 'math_trig_unit_i2d',
      defEn: '<b>Double Angle:</b> sin 2A = 2sin A cos A = 2tan A/(1+tan²A); cos 2A = cos²A − sin²A = (1−tan²A)/(1+tan²A). <b>Triple Angle:</b> sin 3A = 3sin A − 4sin³A; cos 3A = 4cos³A − 3cos A; tan 3A = (3t − t³)/(1 − 3t²).',
      defHi: '<b>द्विगुण व त्रिगुण कोण:</b> sin 2A = 2tan A/(1+tan²A); sin 3A = 3sin A − 4sin³A; cos 3A = 4cos³A − 3cos A।',
      physEn: 'Triple-angle identity sin θ · sin(60°−θ) · sin(60°+θ) = ¼ sin 3θ is one of the highest-yield identities in JEE & Olympiad trigonometry!',
      physHi: 'sin θ · sin(60°−θ) · sin(60°+θ) = ¼ sin 3θ और tan θ · tan(60°−θ) · tan(60°+θ) = tan 3θ JEE के सबसे महत्वपूर्ण सूत्र हैं!',
      fx: [['Multiple & Triple-Angle', 'बहुगुण व त्रिगुण सूत्र', 'sin θ sin(60°−θ) sin(60°+θ) = ¼ sin 3θ ; cos θ cos(60°−θ) cos(60°+θ) = ¼ cos 3θ ; tan θ tan(60°−θ) tan(60°+θ) = tan 3θ']],
      derivEn: 'sin(60°−θ)sin(60°+θ) = sin²60° − sin²θ = ¾ − sin²θ ⇒ multiplying by sin θ gives ¼(3sin θ − 4sin³θ) = ¼ sin 3θ.',
      derivHi: 'sin(60°−θ)sin(60°+θ) = ¾ − sin²θ को sin θ से गुणा करने पर ¼(3sin θ − 4sin³θ) = ¼ sin 3θ सिद्ध होता है।',
      rulesEn: 'Half-angle signs: sin(A/2) = ±√[(1−cos A)/2]—the ± sign MUST be chosen from the quadrant of A/2, NOT A!',
      rulesHi: 'अर्ध-कोण में ± चिह्न हमेशा A/2 के चतुर्थांश से चुनें, A के चतुर्थांश से नहीं!',
      trickEn: 'Repeated square-root reduction: √(2 + √(2 + 2 cos 4θ)) = 2 cos θ for θ ∈ [0, π/4]!',
      trickHi: '1 + cos 2θ = 2cos²θ से नेस्टेड वर्गमूल √(2 + √(2 + 2 cos 4θ)) सीधे 2 cos θ बन जाता है!',
      trapEn: 'Writing √(1 − sin 2x) = cos x − sin x without |cos x − sin x|—it flips sign at x = π/4!',
      trapHi: '√(1 − sin 2x) को |cos x − sin x| की जगह सीधे cos x − sin x लिख देना!',
      qEn: '[JEE Adv] Evaluate cos(π/7) · cos(2π/7) · cos(4π/7) and sin 20° · sin 40° · sin 60° · sin 80°.',
      qHi: '[JEE Adv] cos(π/7) · cos(2π/7) · cos(4π/7) तथा sin 20° · sin 40° · sin 60° · sin 80° का मान ज्ञात करें।',
      sEn: 'First: sin(8π/7) / [8 sin(π/7)] = −sin(π/7) / [8 sin(π/7)] = −1/8. Second: [sin 20° sin(60°−20°) sin(60°+20°)] · sin 60° = (¼ sin 60°) · sin 60° = ¼ (¾) = 3/16.',
      sHi: 'प्रथम: sin(8π/7)/(8 sin(π/7)) = −1/8। द्वितीय: (¼ sin 60°) × sin 60° = ¼ × ¾ = 3/16।'
    },
    {
      re: /Product-to-sum|Sum-to-product|Maximum and minimum trigonometric|extrema/i,
      dgOverride: 'math_trig_unit_i2d',
      defEn: '<b>Sum-to-Product:</b> sin C + sin D = 2sin[(C+D)/2]cos[(C−D)/2]; cos C − cos D = −2sin[(C+D)/2]sin[(C−D)/2]. <b>Extrema:</b> a sin x + b cos x ∈ [−√(a²+b²), √(a²+b²)].',
      defHi: '<b>योग-से-गुणनफल:</b> sin C + sin D = 2sin[(C+D)/2]cos[(C−D)/2]; cos C − cos D = 2sin[(C+D)/2]sin[(D−C)/2]। <b>चरम सीमा:</b> |a sin x + b cos x| ≤ √(a²+b²)।',
      physEn: 'When a function has both sin x + cos x and sin x cos x, substitute t = sin x + cos x ∈ [−√2, √2] so sin x cos x = (t² − 1)/2!',
      physHi: 'जहाँ sin x + cos x व sin x cos x दोनों हों, वहाँ t = sin x + cos x ∈ [−√2, √2] रखने से प्रश्न द्विघात में बदल जाता है!',
      fx: [['Sum-Product & Extrema', 'योग-गुणन व चरम मान', '2sinAcosB = sin(A+B)+sin(A−B) ; cos C−cos D = 2sin((C+D)/2)sin((D−C)/2) ; a²tan²x + b²cot²x ≥ 2ab']],
      derivEn: 'Write a = R cos α, b = R sin α with R = √(a² + b²), so a sin x + b cos x = R sin(x + α) ∈ [−R, R].',
      derivHi: 'a = R cos α, b = R sin α रखने पर a sin x + b cos x = R sin(x + α) मिलता है जिसका परिसर [−R, R] है।',
      rulesEn: 'Before applying AM ≥ GM to a tan²x + b cot²x, remember equality holds iff a tan²x = b cot²x!',
      rulesHi: 'AM ≥ GM लगाते समय जाँच लें कि समता की शर्त (a tan²x = b cot²x) वास्तविक x पर संभव है या नहीं!',
      trickEn: 'To sum Σ_{k=1}^n sin(a + kd), multiply & divide by 2 sin(d/2) to telescope: Σ sin(a + kd) = sin(n d/2) sin(a + (n+1)d/2) / sin(d/2)!',
      trickHi: 'समान अंतराल वाले sin/cos श्रेणी का योग करने के लिए 2 sin(d/2) से गुणा-भाग करें!',
      trapEn: 'Writing cos C − cos D = 2 sin[(C+D)/2] sin[(C−D)/2]—the second factor is (D − C)/2, NOT (C − D)/2!',
      trapHi: 'cos C − cos D के सूत्र में (D − C)/2 की जगह (C − D)/2 लिखकर चिह्न की गलती कर देना!',
      qEn: '[JEE Adv] Find the minimum value of f(x) = sec²x + cosec²x + 4 sin x cos x for x ∈ (0, π/2).',
      qHi: '[JEE Adv] x ∈ (0, π/2) के लिए f(x) = sec²x + cosec²x + 4 sin x cos x का न्यूनतम मान ज्ञात करें।',
      sEn: 'sec²x + cosec²x = 1/(sin²x cos²x) = 4/sin²(2x). Let t = sin 2x ∈ (0, 1]. Then f(x) = 4/t² + 2t = 2/t² + 2/t² + t + t ≥ 4 (4/t²)^{1/4}… Better: by AM–GM on 2/t² + 2/t² + t + t? Check equality: 2/t² = t ⇒ t³ = 2 > 1 (not in (0,1]!). Since derivative of 4/t² + 2t is −8/t³ + 2 < 0 on (0, 1], f is strictly decreasing on (0, 1], so minimum occurs at boundary t = 1: f_min = 4 + 2 = 6!',
      sHi: 'f = 4/t² + 2t (t = sin 2x ∈ (0, 1])। t ∈ (0, 1] पर अवकलज −8/t³ + 2 < 0 है, अतः न्यूनतम मान t = 1 पर 4 + 2 = 6 होगा (यहाँ AM-GM की समता t³=2 सीमा से बाहर है)!'
    },
    {
      re: /Trigonometric equations|General solutions|inequalities and sign|Inverse trigonometric/i,
      dgOverride: 'math_itf_i2d',
      defEn: '<b>General Solutions:</b> sin θ = sin α ⇒ θ = nπ + (−1)^n α; cos θ = cos α ⇒ θ = 2nπ ± α; tan θ = tan α ⇒ θ = nπ + α. <b>Squared Equations:</b> sin²θ = sin²α ⇒ θ = nπ ± α. <b>Principal ITF:</b> sin⁻¹x ∈ [−π/2, π/2], cos⁻¹x ∈ [0, π], tan⁻¹x ∈ (−π/2, π/2).',
      defHi: '<b>व्यापक हल:</b> sin θ = sin α ⇒ nπ + (−1)^n α; cos θ = cos α ⇒ 2nπ ± α; tan θ = tan α ⇒ nπ + α; sin²θ = sin²α ⇒ nπ ± α।',
      physEn: 'General solution of a cos θ + b sin θ = c exists IFF |c| ≤ √(a² + b²); divide by √(a² + b²) to turn it into cos(θ − α) = c/R!',
      physHi: 'a cos θ + b sin θ = c का हल तभी संभव है जब |c| ≤ √(a² + b²) हो!',
      fx: [['Trig Equations & Principal ITF', 'समीकरण व मुख्य मान', 'sin θ = sin α ⇒ nπ+(−1)^n α ; sin²θ = sin²α ⇒ nπ±α ; sin⁻¹x + cos⁻¹x = π/2']],
      derivEn: 'For sin θ = sin α, either θ − α = 2kπ or θ + α = (2k+1)π; both cases combine cleanly into θ = nπ + (−1)^n α (n ∈ ℤ).',
      derivHi: 'sin θ = sin α के दोनों प्रकरण θ = 2kπ + α और θ = (2k+1)π − α मिलकर nπ + (−1)^n α बनते हैं।',
      rulesEn: 'ALWAYS discard values where tan/sec/cosec/cot become undefined AND reject roots introduced by squaring!',
      rulesHi: 'वर्ग करने पर आए अतिरिक्त मूल तथा tan/sec के अपरिभाषित बिंदुओं को अंतिम उत्तर से अवश्य हटाएँ!',
      trickEn: 'When solving f(x) = g(x) where f(x) ≤ M and g(x) ≥ M (extremum/bound method), equality holds IFF f(x) = M AND g(x) = M simultaneously!',
      trickHi: 'यदि LHS ≤ M और RHS ≥ M हो, तो समीकरण केवल तभी हल होगा जब LHS = M और RHS = M एक साथ हों!',
      trapEn: 'Cancelling common factor sin x or cos x from both sides—losing all roots of sin x = 0 or cos x = 0!',
      trapHi: 'दोनों पक्षों से sin x या cos x काटकर उसके मूल खो देना!',
      qEn: '[JEE Adv] Find the number of solutions of sin(πx) = x² − x + 5/4, and solve sin x + cos x = 1 + sin x cos x for x ∈ [0, 2π].',
      qHi: '[JEE Adv] sin(πx) = x² − x + 5/4 के हलों की संख्या बताएँ, तथा x ∈ [0, 2π] में sin x + cos x = 1 + sin x cos x हल करें।',
      sEn: 'First: x² − x + 5/4 = (x − ½)² + 1 ≥ 1, while sin(πx) ≤ 1. Equality needs BOTH = 1: x = ½ AND sin(π/2) = 1 (TRUE!) ⇒ unique solution x = 1/2. Second: (sin x − 1)(1 − cos x) = 0 ⇒ sin x = 1 or cos x = 1 ⇒ x = 0, π/2, 2π (3 solutions).',
      sHi: 'प्रथम: RHS = (x−½)² + 1 ≥ 1 व LHS ≤ 1 ⇒ केवल x = 1/2 पर दोनों = 1! द्वितीय: (sin x − 1)(1 − cos x) = 0 ⇒ x = 0, π/2, 2π।'
    },
    {
      re: /Sine rule|cosine rule|Projection formula|Triangle area|Heights and distances|Olympiad trigonometric/i,
      dgOverride: 'math_trig_unit_i2d',
      defEn: '<b>Sine Rule:</b> a/sin A = b/sin B = c/sin C = 2R. <b>Cosine Rule:</b> cos A = (b²+c²−a²)/(2bc). <b>Projection:</b> a = b cos C + c cos B. <b>Radii:</b> R = abc/(4Δ), r = Δ/s, r_1 = Δ/(s−a).',
      defHi: '<b>ज्या नियम:</b> a/sin A = b/sin B = c/sin C = 2R। <b>कोज्या नियम:</b> cos A = (b²+c²−a²)/(2bc)। <b>त्रिज्याएँ:</b> R = abc/(4Δ), r = Δ/s।',
      physEn: 'In any acute triangle, cos A + cos B + cos C = 1 + r/R ≤ 3/2 (by Jensen’s inequality on concave sin/cos), giving the classic Olympiad bound!',
      physHi: 'किसी भी त्रिभुज में cos A + cos B + cos C = 1 + r/R ≤ 3/2 होता है (ओलंपियाड असमानता)!',
      fx: [['Solution of Triangles', 'त्रिभुज के हल सूत्र', 'a/sin A = 2R ; c² = a²+b²−2ab cos C ; Δ = ½ab sin C = rs ; r = 4R sin(A/2)sin(B/2)sin(C/2)']],
      derivEn: 'Dropping altitude h = b sin A from C onto AB gives Δ = ½ c h = ½ b c sin A; equating 2Δ/(abc) yields sin A / a = sin B / b = sin C / c = 1/(2R).',
      derivHi: 'शीर्ष C से लंब h = b sin A डालने पर Δ = ½bc sin A मिलता है, जिससे ज्या नियम सिद्ध होता है।',
      rulesEn: 'In ambiguous case (given a, b, A with A acute): no triangle if a < b sin A; 1 right triangle if a = b sin A; 2 triangles if b sin A < a < b; 1 triangle if a ≥ b.',
      rulesHi: 'संदिग्ध स्थिति (a, b, A दिए हों): यदि b sin A < a < b तो दो भिन्न त्रिभुज बनते हैं!',
      trickEn: 'Napier’s Analogy: tan[(B−C)/2] = [(b−c)/(b+c)] cot(A/2) solves SAS triangles in ONE step!',
      trickHi: 'नेपियर सूत्र tan[(B−C)/2] = [(b−c)/(b+c)] cot(A/2) से दो भुजा व मध्य कोण वाला त्रिभुज एक चरण में हल होता है!',
      trapEn: 'Assuming sin A = sin B allows A + B = π in a triangle; since A + B < π in any non-degenerate triangle, A = B is forced.',
      trapHi: 'sin A = sin B होने पर त्रिभुज में A + B = π संभव नहीं है, अतः A = B ही होता है!',
      qEn: '[JEE Adv / IOQM] In ΔABC, prove that a cos A + b cos B + c cos C = 2a sin B sin C, and find the maximum value of sin A + sin B + sin C.',
      qHi: '[JEE Adv / IOQM] ΔABC में सिद्ध करें a cos A + b cos B + c cos C = 2a sin B sin C, तथा sin A + sin B + sin C का अधिकतम मान ज्ञात करें।',
      sEn: 'Substitute a = 2R sin A etc.: LHS = R(sin 2A + sin 2B + sin 2C) = R(4 sin A sin B sin C) = 2(2R sin A) sin B sin C = 2a sin B sin C. By Jensen’s inequality (sin is concave on (0, π)), (sin A + sin B + sin C)/3 ≤ sin((A+B+C)/3) = sin(π/3) = √3/2 ⇒ Max = 3√3 / 2.',
      sHi: 'a = 2R sin A रखने पर LHS = R(4 sin A sin B sin C) = 2a sin B sin C। जेन्सन असमिका से अधिकतम मान 3 × sin 60° = 3√3 / 2।'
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
      var L = function (e, h) { return isHi ? h : e; }, orig = isHi ? origHi : origEn;
      var out = '<div class="part-topic" data-part-complete="1">';
      out += '<h3>1. ' + L('Introduction', 'Topic का परिचय (Introduction)') + '</h3><p>' + L('This topic covers <b>' + tEn + '</b> completely—from unit-circle geometry to JEE Advanced & Olympiad trigonometric proofs and equations.', 'इस टॉपिक में <b>' + tHi + '</b> की पूरी अवधारणा—एकक वृत्त ज्यामिति से लेकर JEE Advanced व ओलंपियाड स्तर के प्रश्नों तक—शामिल है।') + '</p>';
      out += '<h3>2. ' + L('Basic Concept — From Scratch', 'Basic Concept – बिल्कुल शुरुआत से') + '</h3>' + orig;
      out += '<div class="def-box"><b>📘 3. ' + L('Definition & Key Terms', 'Definition और महत्वपूर्ण Terms') + ':</b> ' + L(info.defEn, info.defHi) + '</div>';
      out += '<h3>4. ' + L('Geometric & Mathematical Meaning', 'ज्यामितीय व गणितीय अर्थ') + '</h3><p>' + L(info.physEn, info.physHi) + '</p>';
      out += '<h3>5. ' + L('Types / Classification', 'सभी प्रकार (Types / Classification)') + '</h3><ul><li>' + L('Standard forms, quadrant cases, and domain restrictions in ' + tEn + '.', tHi + ' में मानक रूप, चतुर्थांश स्थितियाँ और प्रांत प्रतिबंध।') + '</li></ul>';
      out += '<h3>6. ' + L('All Necessary Formulas', 'सभी जरूरी Formulas') + '</h3><div class="fbox">' + info.fx.map(function (f) { return '<div class="frow"><div class="fl">' + L(f[0], f[1]) + '</div><div class="fx">' + f[2] + '</div></div>'; }).join('') + '</div>';
      out += '<h3>7. ' + L('Formula Derivation / Proof — Step by Step', 'Formula की Derivation – Step by Step') + '</h3><ol><li>' + L(info.derivEn, info.derivHi) + '</li></ol>';
      out += '<h3>8. ' + L('Rules & Conditions', 'सभी नियम और Conditions') + '</h3><ul><li>' + L(info.rulesEn, info.rulesHi) + '</li></ul>';
      out += '<h3>9. ' + L('2D Diagrams & Interactive Simulator', '2D Diagrams और Interactive Simulator') + '</h3><p>' + L('Move the angle and parameter sliders below to watch live unit-circle projections and trigonometric graphs.', 'नीचे दिए गए स्लाइडर चलाकर एकक वृत्त प्रक्षेप व त्रिकोणमितीय आलेख लाइव देखें।') + '</p><div class="slot-2d"></div>';
      out += '<h3>11. ' + L('Solved Examples — Hard JEE Advanced / Olympiad', 'Solved Examples – कठिन JEE Advanced / Olympiad') + '</h3><article class="ex"><div class="exh"><b>' + L('Hard Solved Example', 'कठिन हल किया गया उदाहरण') + '</b><span class="pill">JEE Advanced / Olympiad</span></div><div class="exq">' + L(info.qEn, info.qHi) + '</div><div class="sol-l">' + L('Solution', 'हल') + '</div><div class="exa">' + L(info.sEn, info.sHi) + '</div></article>';
      out += '<h3>12. ' + L('Question Solving Methods', 'अलग-अलग Question Solving Methods') + '</h3><ol><li>' + L('Check domain/quadrant first, convert to sin/cos or tan(θ/2), and verify boundary/extraneous roots.', 'पहले प्रांत व चतुर्थांश जाँचें, सर्वसमिका या प्रतिस्थापन लगाएँ, और अतिरिक्त मूल हटाएँ।') + '</li></ol>';
      out += '<h3>13. ' + L('Special Cases & Short Tricks', 'Special Cases और Short Tricks') + '</h3><ul><li>' + L(info.trickEn, info.trickHi) + '</li></ul>';
      out += '<h3>14. ' + L('Common Mistakes & Conceptual Traps', 'Common Mistakes और Conceptual Traps') + '</h3><ul><li>' + L(info.trapEn, info.trapHi) + '</li></ul>';
      out += '<h3>15–17. ' + L('Practice Questions (Board + Level 1 Basic to Level 5 Mastery)', 'अभ्यास प्रश्न (Board + Level 1 से Level 5 Mastery तक)') + '</h3>';
      [['Level 1 · Basic', L('Apply ' + info.fx[0][2] + ' directly on ' + tEn + '.', tHi + ' में सीधे मुख्य सूत्र का उपयोग करें।'), L(info.fx[0][2], info.fx[0][2]), L(info.sEn, info.sHi)],
       ['Level 2 · Intermediate', L('Solve a quadrant-sign or identity problem on ' + tEn + '.', tHi + ' पर चतुर्थांश चिह्न या सर्वसमिका प्रश्न हल करें।'), L(info.rulesEn, info.rulesHi), L(info.sEn, info.sHi)],
       ['Level 3 · JEE Main', L(info.qEn.replace(/^\[[^\]]+\]\s*/, ''), info.qHi.replace(/^\[[^\]]+\]\s*/, '')), L(info.trickEn, info.trickHi), L(info.sEn, info.sHi)],
       ['Level 4 · JEE Advanced', L(info.qEn, info.qHi), L(info.derivEn, info.derivHi), L(info.sEn, info.sHi)],
       ['Level 5 · Mastery', L('[Olympiad] Prove the general trigonometric bound or telescoping identity for ' + tEn + '.', '[Olympiad] ' + tHi + ' में व्यापक त्रिकोणमितीय सीमा या श्रेणी योग सिद्ध करें।'), L(info.derivEn, info.derivHi), L(info.sEn, info.sHi)],
       ['Board Level', L('Derive and state the fundamental formula of ' + tEn + ' with proper domain conditions.', tHi + ' का मुख्य सूत्र प्रांत शर्तों सहित व्युत्पन्न करें।'), L(info.defEn, info.defHi), L(info.derivEn, info.derivHi)]
      ].forEach(function (lv, qi) {
        out += '<article class="practice-question" data-level="' + lv[0] + '"><h4>' + L('Question ', 'प्रश्न ') + (qi + 1) + ' · ' + lv[0] + '</h4><p>' + lv[1] + '</p><details><summary>' + L('Reveal hint', 'संकेत देखें') + '</summary><p>' + lv[2] + '</p></details><details><summary>' + L('Reveal step-by-step solution', 'उत्तर व विधि देखें') + '</summary><p>' + lv[3] + '</p></details></article>';
      });
      out += '<h3>18. ' + L('Topic Summary & Revision Notes', 'Topic का Summary और Revision Notes') + '</h3><div class="good notes-only"><ul><li>' + L(info.defEn, info.defHi) + '</li><li><b>' + L('Key Formula:', 'मुख्य सूत्र:') + '</b> ' + info.fx[0][2] + '</li></ul></div></div>';
      return out;
    }

    return { h: sec.h, dg: info.dgOverride || sec.dg || 'math_trig_unit_i2d', d3: null, cap: sec.cap || { en: tEn, hi: tHi }, cap3: null, body: { en: buildBody(false), hi: buildBody(true) } };
  }

  var ch = CH.filter(function (c) { return c.id === 'maths-trigonometric-functions'; })[0];
  if (ch && Array.isArray(ch.sections)) {
    ch.sections = ch.sections.map(upgradeSection);
  }
})();
