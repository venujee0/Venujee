// Part 16 Math Complete Upgrade: Class 11 Mathematics — Chapter 16: Synthetic Euclidean Geometry (IOQM / INMO / IMO)
(function () {
  'use strict';
  var CH = window.VENU_CHAPTERS_DATA || [];
  var DG = window.VENU_DG || {};
  DG['math_geom_ceva_i2d'] = '<div class="i2d" data-i2d="geom_ceva_menelaus_2d"></div>';
  DG['math_geom_rad_i2d'] = '<div class="i2d" data-i2d="geom_radical_2d"></div>';
  DG['math_geom_euler_i2d'] = '<div class="i2d" data-i2d="geom_euler_2d"></div>';

  function cleanTitle(str) {
    return String(str || '').replace(/^\d+(?:\.\d+)*\.?\s*/, '').replace(/\s*—\s*अवधारणा$/, '').trim();
  }

  var BANK = [
    {
      re: /Ceva|Menelaus/i,
      dgOverride: 'math_geom_ceva_i2d',
      defEn: '<b>Ceva’s Theorem:</b> In △ABC, cevians AD, BE, CF (with D on BC, E on CA, F on AB) are concurrent (or parallel) iff (BD/DC)(CE/EA)(AF/FB) = +1 (directed). <b>Menelaus’s Theorem:</b> Points D, E, F on lines BC, CA, AB are collinear iff (BD/DC)(CE/EA)(AF/FB) = −1 (directed; odd number of external divisions).',
      defHi: '<b>सीवा का प्रमेय (Ceva’s Theorem):</b> △ABC में सीवियन AD, BE, CF एक बिंदु पर संगामी (या समांतर) होती हैं यदि और केवल यदि (BD/DC)(CE/EA)(AF/FB) = +1। <b>मेनेलॉस प्रमेय:</b> भुजाओं BC, CA, AB (या उनके विस्तार) पर बिंदु D, E, F संरेख (collinear) होते हैं यदि और केवल यदि निर्देशित अनुपातों का गुणनफल (BD/DC)(CE/EA)(AF/FB) = −1 हो।',
      physEn: 'Ceva balances area/barycentric weights around a triangle: if masses m_A, m_B, m_C sit at vertices A, B, C, their center of mass P lies on the three balancing cevians! Menelaus flips the sign to −1 because a straight line cutting a triangle must cross either 2 sides internally and 1 externally, or all 3 externally.',
      physHi: 'सीवा प्रमेय त्रिभुज के शीर्षों पर द्रव्यमान (बैरिसेंट्रिक भार) के संतुलन को दर्शाता है—जहाँ तीनों सीवियन गुरुत्व केंद्र P पर मिलती हैं! मेनेलॉस में चिह्न −1 होता है क्योंकि कोई भी सरल रेखा त्रिभुज की दो भुजाओं को अंतः और एक को बाह्यतः (या तीनों को बाह्यतः) काटती है।',
      fx: [
        ['Ceva &amp; Trigonometric Ceva', 'सीवा एवं त्रिकोणमितीय सीवा', '(BD/DC)(CE/EA)(AF/FB) = +1 ; (sin∠BAD/sin∠DAC)(sin∠CBE/sin∠EBA)(sin∠ACF/sin∠FCB) = 1'],
        ['Menelaus &amp; Van Aubel', 'मेनेलॉस व वान ऑबेल', '(BD/DC)(CE/EA)(AF/FB) = −1 ; AP/PD = AE/EC + AF/FB']
      ],
      derivEn: 'For Ceva (concurrent at P): area ratios give BD/DC = [△ABD]/[△ACD] = [△PBD]/[△PCD] = ([△ABD]−[△PBD])/([△ACD]−[△PCD]) = [△APB]/[△APC]. Similarly CE/EA = [△BPC]/[△BPA] and AF/FB = [△CPA]/[△CPB]. Multiplying the three ratios telescopes to 1! For Menelaus, drop perpendiculars from A, B, C to transversal DEF and use similar right triangles.',
      derivHi: 'सीवा सिद्ध करने के लिए क्षेत्रफल अनुपात लें: BD/DC = [△APB]/[△APC], CE/EA = [△BPC]/[△BPA], AF/FB = [△CPA]/[△CPB]। तीनों को गुणा करने पर गुणनफल 1 आता है! मेनेलॉस के लिए A, B, C से रेखा DEF पर लंब डालकर समरूप त्रिभुज लगाएँ।',
      rulesEn: 'Always track <b>directed segments</b> (XY / YZ is positive if X→Y→Z are in the same direction, negative if opposite)! Use Trigonometric Ceva whenever angle bisectors, symmedians, or isogonal conjugates appear.',
      rulesHi: 'सदैव <b>निर्देशित खंडों (directed segments)</b> का चिह्न ध्यान रखें! कोण समद्विभाजक, सिममीडियन या आइसोगोनल संयुग्मी में त्रिकोणमितीय सीवा सबसे तेज़ काम करता है।',
      trickEn: '<b>Van Aubel’s Theorem:</b> If AD, BE, CF concur at P, then AP/PD = AE/EC + AF/FB! Also, Ceva + Menelaus together immediately prove Harmonic Bundles: (B, C; D, D\') = −1!',
      trickHi: '<b>वान ऑबेल ट्रिक:</b> यदि AD, BE, CF बिंदु P पर मिलें, तो AP/PD = AE/EC + AF/FB! साथ ही सीवा + मेनेलॉस मिलकर तुरंत हार्मोनिक चतुष्क (B, C; D, D\') = −1 सिद्ध करते हैं!',
      trapEn: 'Using undirected lengths in Menelaus without checking whether 1 or 3 points lie on side extensions—if you get +1 with 0 external points, the points are NOT collinear (that\'s Ceva, not Menelaus)!',
      trapHi: 'बिना बाह्य/अंतः विभाजन जाँचे मेनेलॉस लगा देना—अंतः विभाजन वाले 3 बिंदुओं का गुणनफल +1 होता है, वे कभी संरेख नहीं हो सकते!',
      qEn: '[INMO / IMO Shortlist] In △ABC, D, E, F are points on BC, CA, AB such that AD, BE, CF concur at P. If BD/DC = 2/3, CE/EA = 3/4, and [△ABC] = 105, find AF/FB, AP/PD, and the area [△PBC].',
      qHi: '[INMO / IMO Shortlist] △ABC में AD, BE, CF बिंदु P पर संगामी हैं। यदि BD/DC = 2/3, CE/EA = 3/4 तथा [△ABC] = 105 है, तो AF/FB, AP/PD और [△PBC] का क्षेत्रफल ज्ञात करें।',
      sEn: 'By Ceva: (2/3)(3/4)(AF/FB) = 1 ⇒ (1/2)(AF/FB) = 1 ⇒ AF/FB = 2/1 = 2. By Van Aubel: AP/PD = AE/EC + AF/FB = 4/3 + 2 = 10/3. Therefore PD/AD = 3/(10+3) = 3/13. Since [△PBC]/[△ABC] = PD/AD = 3/13, we get [△PBC] = 105 × 3/13 = 315/13.',
      sHi: 'सीवा से (2/3)(3/4)(AF/FB) = 1 ⇒ AF/FB = 2। वान ऑबेल से AP/PD = 4/3 + 2 = 10/3 ⇒ PD/AD = 3/13। अतः [△PBC] = 105 × (3/13) = 315/13।',
      l1En: 'In △ABC, D is the midpoint of BC, E lies on CA with CE : EA = 1 : 2, and AD, BE, CF concur at P. Find AF : FB.',
      l1Hi: '△ABC में D, BC का मध्य-बिंदु है, CE : EA = 1 : 2 और AD, BE, CF संगामी हैं। AF : FB ज्ञात करें।',
      l1sEn: 'By Ceva: (1)(1/2)(AF/FB) = 1 ⇒ AF/FB = 2 : 1.',
      l1sHi: 'सीवा से 1 × (1/2) × (AF/FB) = 1 ⇒ AF : FB = 2 : 1।',
      l2En: 'Line l cuts sides AB, BC of △ABC at F, D respectively with AF/FB = 2 and BD/DC = 3, and meets AC extended at E. Find CE/EA.',
      l2Hi: 'रेखा l, △ABC की भुजाओं AB, BC को F, D पर (AF/FB = 2, BD/DC = 3) काटती है और AC के विस्तार को E पर मिलती है। CE/EA (परिमाण) ज्ञात करें।',
      l2sEn: 'By Menelaus (magnitude): (BD/DC)(CE/EA)(AF/FB) = 1 ⇒ 3 × (CE/EA) × 2 = 1 ⇒ CE/EA = 1/6 (external).',
      l2sHi: 'मेनेलॉस से 3 × (CE/EA) × 2 = 1 ⇒ CE/EA = 1/6 (बाह्य)।',
      l3En: '[IOQM] Using Trigonometric Ceva, prove that the three angle bisectors of △ABC are concurrent.',
      l3Hi: '[IOQM] त्रिकोणमितीय सीवा का उपयोग करके सिद्ध करें कि △ABC के तीनों कोण समद्विभाजक संगामी होते हैं।',
      l3sEn: 'For angle bisectors, ∠BAD = ∠DAC = A/2, ∠CBE = ∠EBA = B/2, ∠ACF = ∠FCB = C/2. Thus the product of sine ratios is (sin(A/2)/sin(A/2))·(sin(B/2)/sin(B/2))·(sin(C/2)/sin(C/2)) = 1!',
      l3sHi: 'कोण समद्विभाजकों के लिए प्रत्येक sin अनुपात 1 होता है, अतः गुणनफल = 1 ⇒ तीनों संगामी हैं!',
      l5En: '[IMO / INMO] Let AD, BE, CF be the altitudes of acute △ABC, and let EF meet BC at X. Prove that (B, C; D, X) = −1 (harmonic bundle), i.e., BD/DC = BX/XC.',
      l5Hi: '[INMO] न्यूनकोण △ABC के शीर्षलंब AD, BE, CF हैं और EF, BC को X पर मिलता है। सिद्ध करें कि BD/DC = BX/XC (हार्मोनिक संयुग्म)।',
      l5sEn: 'AD, BE, CF concur at the orthocenter H, so by Ceva (BD/DC)(CE/EA)(AF/FB) = +1. Since X, E, F are collinear on BC, CA, AB, by Menelaus (BX/XC)(CE/EA)(AF/FB) = −1. Dividing gives (BD/DC)/(BX/XC) = −1, i.e., BD/DC = BX/XC in magnitude with opposite signs!'
      ,l5sHi: 'AD, BE, CF लंबकेंद्र H पर संगामी हैं (सीवा = +1), और X, E, F संरेख हैं (मेनेलॉस = −1)। दोनों का अनुपात लेने पर BD/DC = −BX/XC प्राप्त होता है!'
    },
    {
      re: /Power of a Point|Radical Axis|Radical Centre/i,
      dgOverride: 'math_geom_rad_i2d',
      defEn: '<b>Power of a Point P w.r.t. Circle (O, R):</b> Pow(P) = OP² − R² = PA · PB (signed product for any secant through P) = PT² (if P is outside and PT is tangent). <b>Radical Axis:</b> Locus of points having equal power w.r.t. two circles (a line ⊥ to O₁O₂). <b>Radical Centre:</b> Concurrency point of the three pairwise radical axes of 3 non-coaxial circles.',
      defHi: '<b>बिंदु की शक्ति (Power of a Point):</b> वृत्त (O, R) के सापेक्ष बिंदु P की शक्ति Pow(P) = OP² − R² = PA · PB (कोई भी छेदक रेखा) = PT² (स्पर्श रेखा)। <b>मूलाक्ष (Radical Axis):</b> उन बिंदुओं का बिंदुपथ जिनकी दो वृत्तों के सापेक्ष शक्तियाँ बराबर हों (O₁O₂ के लंबवत सरल रेखा)। <b>मूल केंद्र:</b> तीन वृत्तों के तीनों युग्मवार मूलाक्षों का संगामी बिंदु।',
      physEn: 'Power of a Point turns circle-chord geometry into pure algebra: S(x, y) = (x − h)² + (y − k)² − R² is literally Pow(P)! Subtracting S₁(x, y) − S₂(x, y) = 0 cancels x² + y², leaving the linear Radical Axis—which passes through both intersection points (if circles intersect) and bisects their common tangents!',
      physHi: 'बिंदु की शक्ति वृत्त की ज्यामिति को शुद्ध बीजगणित में बदल देती है: S(x, y) = OP² − R² ही Pow(P) है! S₁ − S₂ = 0 करने पर x² + y² कट जाता है और रैखिक मूलाक्ष मिलता है, जो प्रतिच्छेदी वृत्तों की उभयनिष्ठ जीवा तथा उभयनिष्ठ स्पर्श रेखाओं के मध्य-बिंदु से गुजरता है!',
      fx: [
        ['Power of a Point &amp; Radical Axis', 'शक्ति एवं मूलाक्ष', 'Pow(P) = OP² − R² = PA·PB = PT² ; Radical Axis: S₁ − S₂ = 0 (⊥ O₁O₂)'],
        ['Concyclic / Intersecting Chords', 'चक्रीय व प्रतिच्छेदी जीवाएँ', 'PA·PB = PC·PD ⇒ A, B, C, D concyclic ; Tangent-Secant: PT² = PA·PB']
      ],
      derivEn: 'Let secant through P meet circle (O, R) at A, B, and let M be the midpoint of AB. Then OM ⊥ AB. By Pythagoras: PA·PB = (PM − MA)(PM + MA) = PM² − MA² = (OP² − OM²) − (R² − OM²) = OP² − R² (independent of secant angle!). For three circles ω₁, ω₂, ω₃, if R is the intersection of rad(ω₁, ω₂) and rad(ω₂, ω₃), then Pow₁(R) = Pow₂(R) = Pow₃(R), so R lies on rad(ω₁, ω₃) too!',
      derivHi: 'जीवा AB का मध्य-बिंदु M लें (OM ⊥ AB)। पाइथागोरस से PA·PB = (PM − MA)(PM + MA) = PM² − MA² = (OP² − OM²) − (R² − OM²) = OP² − R²। तीन वृत्तों में दो मूलाक्षों के प्रतिच्छेद बिंदु R पर Pow₁(R) = Pow₂(R) = Pow₃(R) होने से तीसरा मूलाक्ष भी R से गुजरता है!',
      rulesEn: 'Use Radical Axis Theorem (three circles ⇒ three radical axes concur) whenever you need to prove three lines/chords are concurrent! Remember: if two circles are concentric, they have NO radical axis.',
      rulesHi: 'जब भी तीन जीवाओं या रेखाओं को संगामी सिद्ध करना हो, मूल केंद्र (Radical Centre) प्रमेय का उपयोग करें! संकेंद्रित वृत्तों का कोई मूलाक्ष नहीं होता।',
      trickEn: '<b>Common Tangent Bisection Trick:</b> If AB is a direct or transverse common tangent to circles ω₁ and ω₂, its midpoint M satisfies MA² = MB², so the Radical Axis ALWAYS passes through M!',
      trickHi: '<b>उभयनिष्ठ स्पर्श रेखा ट्रिक:</b> दो वृत्तों की किसी भी उभयनिष्ठ स्पर्श रेखा AB का मध्य-बिंदु M सदैव मूलाक्ष पर स्थित होता है क्योंकि MA² = MB²!',
      trapEn: 'Forgetting signs in PA · PB = PC · PD! If P is inside one circle and outside another, their powers have opposite signs; use directed lengths so PA · PB &lt; 0 inside the circle.',
      trapHi: 'PA · PB में चिह्न भूल जाना—वृत्त के भीतर बिंदु की शक्ति ऋणात्मक (OP² − R² &lt; 0) होती है, अतः निर्देशित लंबाई लें!',
      qEn: '[INMO / IMO Shortlist] Two circles ω₁ and ω₂ intersect at A and B. A common tangent touches ω₁ at P and ω₂ at Q. Line AB meets PQ at M. If chord AB has length 8 and the distance from M to A is 4, find PQ.',
      qHi: '[INMO / IOQM] दो वृत्त ω₁ व ω₂ बिंदु A और B पर प्रतिच्छेद करते हैं। उनकी उभयनिष्ठ स्पर्श रेखा उन्हें P और Q पर स्पर्श करती है, और रेखा AB, PQ को M पर काटती है। यदि MA = 4 तथा AB = 8 (A, M और B के बीच नहीं, M बाहर है), तो PQ की लंबाई ज्ञात करें।',
      sEn: 'Line AB is the radical axis of ω₁ and ω₂! Since M lies on AB, Pow₁(M) = Pow₂(M), meaning MP² = MQ² ⇒ MP = MQ (M is the midpoint of PQ!). By Power of a Point on ω₁: MP² = MA · MB = 4 × (4 + 8) = 48 ⇒ MP = 4√3. Hence PQ = 2 MP = 8√3!',
      sHi: 'रेखा AB दोनों वृत्तों का मूलाक्ष है, अतः M पर MP² = MQ² = MA · MB = 4 × (4 + 8) = 48 ⇒ MP = 4√3 ⇒ PQ = 2 MP = 8√3!',
      l1En: 'A tangent PT of length 12 cm is drawn from P to a circle, and a secant PAB meets the circle at A and B with PA = 8 cm. Find AB.',
      l1Hi: 'वृत्त के बाह्य बिंदु P से स्पर्श रेखा PT = 12 cm तथा छेदक PAB खींची गई है। यदि PA = 8 cm है, तो AB ज्ञात करें।',
      l1sEn: 'PT² = PA · PB ⇒ 144 = 8 × (8 + AB) ⇒ 8 + AB = 18 ⇒ AB = 10 cm.',
      l1sHi: '12² = 8(8 + AB) ⇒ 8 + AB = 18 ⇒ AB = 10 cm।',
      l2En: 'Find the equation of the radical axis of x² + y² − 4x + 6y − 3 = 0 and x² + y² + 2x − 2y − 11 = 0.',
      l2Hi: 'वृत्तों x² + y² − 4x + 6y − 3 = 0 और x² + y² + 2x − 2y − 11 = 0 के मूलाक्ष का समीकरण ज्ञात करें।',
      l2sEn: 'S₁ − S₂ = 0 ⇒ −6x + 8y + 8 = 0 ⇒ 3x − 4y − 4 = 0.',
      l2sHi: 'S₁ − S₂ = 0 से −6x + 8y + 8 = 0 ⇒ 3x − 4y − 4 = 0।',
      l3En: '[IOQM] Point P lies inside a circle of radius 10 at distance 6 from the center. Find the product PA · PB for any chord AB passing through P.',
      l3Hi: '[IOQM] त्रिज्या 10 के वृत्त के भीतर केंद्र से 6 दूरी पर बिंदु P स्थित है। P से गुजरने वाली किसी भी जीवा AB के लिए PA · PB का मान ज्ञात करें।',
      l3sEn: '|Pow(P)| = R² − OP² = 10² − 6² = 64.',
      l3sHi: 'PA · PB = R² − OP² = 100 − 36 = 64।',
      l5En: '[IMO / INMO Classic] Let AD, BE, CF be the altitudes of △ABC. Prove using Radical Centre that AD, BE, CF are concurrent.',
      l5Hi: '[INMO] मूलाक्ष/मूल केंद्र प्रमेय का उपयोग करके सिद्ध करें कि △ABC के तीनों शीर्षलंब AD, BE, CF संगामी होते हैं।',
      l5sEn: 'Draw circles ω_A, ω_B, ω_C with diameters BC, CA, AB respectively. Since ∠BEC = ∠BFC = 90°, E and F lie on ω_A; similarly F, D ∈ ω_B and D, E ∈ ω_C. Taking circles ω₁ (diam BC) through E, F; ω₂ (diam CA) through D, F; and ω₃ (diam AB) through D, E: rad(ω₂, ω₃) passes through A and D (since ∠ADB = ∠ADC = 90° ⇒ D ∈ ω₂ ∩ ω₃ and A ∈ ω₂ ∩ ω₃)! Thus AD, BE, CF are the three pairwise radical axes of ω₁, ω₂, ω₃, so they concur at the Radical Centre H!'
      ,l5sHi: 'BC, CA, AB को व्यास मानकर क्रमशः वृत्त ω₁, ω₂, ω₃ खींचें। चूँकि ∠ADB = ∠ADC = 90°, बिंदु A व D दोनों ω₂ व ω₃ पर स्थित हैं, अतः AD = rad(ω₂, ω₃)! इसी प्रकार BE = rad(ω₁, ω₃) व CF = rad(ω₁, ω₂)। अतः तीनों शीर्षलंब मूल केंद्र H पर संगामी हैं!'
    },
    {
      re: /Euler Line|Nine-Point|Ptolemy/i,
      dgOverride: 'math_geom_euler_i2d',
      defEn: '<b>Euler Line:</b> In any non-equilateral triangle, Circumcenter O, Centroid G, Nine-Point Center N₉, and Orthocenter H are collinear with OG : GH = 1 : 2 and N₉ = midpoint(OH). <b>Nine-Point Circle:</b> Passes through 3 side midpoints, 3 altitude feet, and 3 midpoints of AH, BH, CH (radius R/2). <b>Ptolemy’s Theorem:</b> For cyclic ABCD, AC · BD = AB · CD + BC · DA.',
      defHi: '<b>यूलर रेखा (Euler Line):</b> किसी भी असमबाहु त्रिभुज में परिकेंद्र O, केंद्रक G, नव-बिंदु केंद्र N₉ और लंबकेंद्र H सदैव एक रेखा पर होते हैं जहाँ OG : GH = 1 : 2 तथा N₉, OH का मध्य-बिंदु है। <b>नव-बिंदु वृत्त:</b> भुजाओं के 3 मध्य-बिंदुओं, 3 शीर्षलंब पादों और AH, BH, CH के 3 मध्य-बिंदुओं से गुजरता है (त्रिज्या R/2)। <b>टॉलेमी प्रमेय:</b> चक्रीय चतुर्भुज ABCD में AC · BD = AB · CD + BC · DA।',
      physEn: 'A homothety (scaling) centered at G with factor −1/2 maps △ABC to its medial triangle M_a M_b M_c, sending Orthocenter H to Circumcenter O (so GH = −2 GO)! Similarly, a homothety centered at H with factor +1/2 maps the circumcircle (center O, radius R) directly onto the Nine-Point Circle (center N₉ = (O+H)/2, radius R/2)!',
      physHi: 'केंद्रक G पर −1/2 स्केल वाली समरूपता (homothety) △ABC को मध्य-बिंदु त्रिभुज पर ले जाती है, जिससे लंबकेंद्र H सीधे परिकेंद्र O पर पहुँचता है (GH = 2 OG)! इसी प्रकार H से +1/2 समरूपता परिवृत्त को सीधे नव-बिंदु वृत्त (केंद्र N₉, त्रिज्या R/2) पर मैप करती है!',
      fx: [
        ['Euler Line &amp; Vectors', 'यूलर रेखा व सदिश', 'H = A + B + C − 2O ; G = (A+B+C)/3 ; N₉ = (O+H)/2 ; GH = 2 OG ; R₉ = R/2'],
        ['Ptolemy &amp; Inequality', 'टॉलेमी प्रमेय व असमिका', 'AC·BD ≤ AB·CD + BC·DA (Equality ⇔ A,B,C,D concyclic in order)']
      ],
      derivEn: 'Place origin at O (|A|=|B|=|C|=R). Let H\' = A + B + C. Then (H\' − A)·(B − C) = (B + C)·(B − C) = |B|² − |C|² = R² − R² = 0! Thus H\'A ⊥ BC, and symmetrically H\'B ⊥ CA, H\'C ⊥ AB ⇒ H\' is the Orthocenter H! Since G = (A+B+C)/3 = H/3 (with O = 0), O, G, H are collinear and GH = 2 OG.',
      derivHi: 'मूल बिंदु O पर लें (|A|=|B|=|C|=R) और H\' = A + B + C मानें। तब (H\' − A)·(B − C) = |B|² − |C|² = 0 ⇒ H\'A ⊥ BC। अतः H = A + B + C = 3G, जिससे O, G, H संरेख हैं और GH = 2 OG सिद्ध होता है!',
      rulesEn: 'In Ptolemy’s Theorem, vertices A, B, C, D MUST be in cyclic order around the circle! For an equilateral triangle, O = G = N₉ = H, so the Euler line is undefined (any line through O).',
      rulesHi: 'टॉलेमी प्रमेय में शीर्ष A, B, C, D चक्रीय क्रम में होने चाहिए! समबाहु त्रिभुज में O, G, N₉, H संपाती होते हैं।',
      trickEn: '<b>Ptolemy + Equilateral Trick:</b> If P lies on arc BC of the circumcircle of equilateral △ABC, Ptolemy on ABPC immediately gives PA = PB + PC! Also OH² = 9R² − (a² + b² + c²)!',
      trickHi: '<b>टॉलेमी शॉर्टकट:</b> समबाहु △ABC के परिवृत्त की चाप BC पर बिंदु P हो, तो PA = PB + PC! साथ ही यूलर दूरी सूत्र: OH² = 9R² − (a² + b² + c²) होता है!',
      trapEn: 'Thinking the Incenter I lies on the Euler line—I lies on the Euler line ONLY when the triangle is isosceles (or equilateral)!',
      trapHi: 'अंतःकेंद्र I को भी यूलर रेखा पर मान लेना—I केवल समद्विबाहु (या समबाहु) त्रिभुज में ही यूलर रेखा पर होता है!',
      qEn: '[INMO / AIME] In △ABC, AB = 13, BC = 14, CA = 15. Find the circumradius R, the distance OH between circumcenter and orthocenter, and the radius of the Nine-Point Circle.',
      qHi: '[INMO / AIME] △ABC में AB = 13, BC = 14, CA = 15 है। परिवृत्त त्रिज्या R, परिकेंद्र व लंबकेंद्र के बीच दूरी OH तथा नव-बिंदु वृत्त की त्रिज्या ज्ञात करें।',
      sEn: 'Area [△ABC] by Heron (s = 21): √(21·8·7·6) = 84. Circumradius R = abc/(4Δ) = (13·14·15)/(4·84) = 65/8 = 8.125. Nine-Point radius R₉ = R/2 = 65/16 = 4.0625. Using OH² = 9R² − (a² + b² + c²) = 9(4225/64) − (196 + 225 + 169) = 38025/64 − 590 = (38025 − 37760)/64 = 265/64 ⇒ OH = √265 / 8!',
      sHi: 'क्षेत्रफल Δ = 84 ⇒ R = (13·14·15)/(4·84) = 65/8, अतः नव-बिंदु त्रिज्या R₉ = 65/16। OH² = 9R² − (a²+b²+c²) = 265/64 ⇒ OH = √265 / 8।',
      l1En: 'In a triangle, the distance between circumcenter O and centroid G is 5 cm. Find GH and OH.',
      l1Hi: 'किसी त्रिभुज में परिकेंद्र O व केंद्रक G की दूरी 5 cm है। GH और OH ज्ञात करें।',
      l1sEn: 'GH = 2 OG = 10 cm, and OH = OG + GH = 15 cm.',
      l1sHi: 'GH = 2 × 5 = 10 cm तथा OH = 15 cm।',
      l2En: 'In cyclic quadrilateral ABCD, AB = 3, BC = 4, CD = 5, DA = 6, and diagonal AC = 7. Find diagonal BD.',
      l2Hi: 'चक्रीय चतुर्भुज ABCD में AB = 3, BC = 4, CD = 5, DA = 6 और AC = 7 है। विकर्ण BD ज्ञात करें।',
      l2sEn: 'By Ptolemy: 7 · BD = 3·5 + 4·6 = 15 + 24 = 39 ⇒ BD = 39/7.',
      l2sHi: 'टॉलेमी से 7 · BD = 15 + 24 = 39 ⇒ BD = 39/7।',
      l3En: '[IOQM] If the circumradius of △ABC is 12 cm, find the radius of its Nine-Point Circle.',
      l3Hi: '[IOQM] यदि △ABC की परिवृत्त त्रिज्या 12 cm है, तो इसके नव-बिंदु वृत्त की त्रिज्या ज्ञात करें।',
      l3sEn: 'R₉ = R/2 = 12/2 = 6 cm.',
      l3sHi: 'R₉ = R/2 = 6 cm।',
      l5En: '[IMO / INMO Classic] Prove Feuerbach’s Nine-Point Circle property: the midpoint N₉ of OH is equidistant (distance R/2) from all 3 side midpoints M_a, M_b, M_c and all 3 altitude feet D, E, F.',
      l5Hi: '[INMO] सिद्ध करें कि OH का मध्य-बिंदु N₉ सभी भुजाओं के मध्य-बिंदुओं व तीनों शीर्षलंब पादों से R/2 दूरी पर है।',
      l5sEn: 'Take origin at O. Then N₉ = (A+B+C)/2 and M_a = (B+C)/2 ⇒ |N₉ − M_a| = |A|/2 = R/2! For altitude foot D on BC, consider diameter AA\' of circumcircle (A\' = −A). In △AHA\', since H = A+B+C, midpoint of A\'H is (−A + A+B+C)/2 = (B+C)/2 = M_a! Moreover, D lies on the circle with diameter K_a M_a where K_a = (A+H)/2 is the midpoint of AH: since M_a K_a = (B+C−A−(A+B+C))/2 = −A, since M_a = (B+C)/2 and K_a = (A+H)/2 = A + (B+C)/2, so midpoint of K_a M_a is (A+B+C)/2 = N₉, and |K_a − M_a| = |A| = R! Since ∠K_a D M_a = 90°? Yes, K_a M_a is a diameter of the Nine-Point circle (parallel to OA and length R), and ∠K_a D M_a = 90° because K_a M_a passes through N₉, and D is the projection of A onto BC, while AH ⊥ BC and OM_a ⊥ BC, so K_a D M_a forms a right angle? Actually even simpler: reflect H across BC to H_a on circumcircle ⇒ |OH_a| = R; since N₉ = (O+H)/2 and D = (H+H_a)/2 (D is the midpoint of HH_a)! So in △OHH_a, N₉D is the midline = (1/2) OH_a = R/2!'
      ,l5sHi: 'मूल बिंदु O पर लेने पर |N₉ − M_a| = |A|/2 = R/2। इसी प्रकार लंबकेंद्र H का BC में परावर्तन H_a परिवृत्त पर होता है (|OH_a| = R) और D, HH_a का मध्य-बिंदु है; अतः △OHH_a में मध्य-रेखा N₉D = (1/2)OH_a = R/2!'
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
      var L = function (e, h) { return isHi ? h : e; }, title = isHi ? tHi : tEn, orig = isHi ? origHi : origEn;
      var out = '<div class="part-topic" data-part-complete="1">';
      out += '<h3>1. ' + L('Introduction', 'Topic का परिचय (Introduction)') + '</h3><p>' + L('This topic covers <b>' + tEn + '</b> in full synthetic depth—from foundational theorems to IOQM, INMO, and IMO Olympiad proofs.', 'इस टॉपिक में <b>' + tHi + '</b> की पूरी संश्लेषणात्मक ज्यामिति—बुनियादी प्रमेयों से लेकर IOQM, INMO व IMO ओलंपियाड उपपत्तियों तक—शामिल है।') + '</p>';
      out += '<h3>2. ' + L('Basic Concept — From Scratch', 'Basic Concept – बिल्कुल शुरुआत से') + '</h3>' + orig;
      out += '<div class="def-box"><b>📘 3. ' + L('Definition &amp; Key Terms', 'Definition और महत्वपूर्ण Terms') + ':</b> ' + L(info.defEn, info.defHi) + '</div>';
      out += '<h3>4. ' + L('Conceptual Meaning — What Really Happens', 'Conceptual Meaning – असल में क्या हो रहा है') + '</h3><p>' + L(info.physEn, info.physHi) + '</p>';
      out += '<h3>5. ' + L('Types / Classification', 'सभी प्रकार (Types / Classification)') + '</h3><ul><li>' + L('Standard configurations, directed-length / vector / homothety viewpoints in ' + title + '.', title + ' की मानक ज्यामितीय स्थितियाँ, निर्देशित लंबाई व समरूपता (homothety) दृष्टिकोण।') + '</li></ul>';
      out += '<h3>6. ' + L('All Necessary Formulas', 'सभी जरूरी Formulas') + '</h3><div class="fbox">' + info.fx.map(function (f) { return '<div class="frow"><div class="fl">' + L(f[0], f[1]) + '</div><div class="fx">' + f[2] + '</div></div>'; }).join('') + '</div>';
      out += '<h3>7. ' + L('Theorem Proof — Step by Step', 'प्रमेय की व्युत्पत्ति (Proof – Step by Step)') + '</h3><ol><li>' + L(info.derivEn, info.derivHi) + '</li></ol>';
      out += '<h3>8. ' + L('Rules &amp; Conditions', 'सभी नियम और Conditions') + '</h3><ul><li>' + L(info.rulesEn, info.rulesHi) + '</li></ul>';
      out += '<h3>9. ' + L('2D Diagrams &amp; Interactive Geometry Lab', '2D Diagrams और Interactive Geometry Lab') + '</h3><p>' + L('Drag the sliders below to explore the live geometric configuration.', 'नीचे दिए गए स्लाइडर चलाकर लाइव ज्यामितीय आकृति का व्यवहार देखें।') + '</p><div class="slot-2d"></div>';
      out += '<h3>11. ' + L('Solved Examples — Easy to Hard', 'Solved Examples – आसान से कठिन') + '</h3><article class="ex"><div class="exh"><b>' + L('Hard Solved Example', 'कठिन हल किया गया उदाहरण') + '</b><span class="pill">IOQM / INMO / IMO</span></div><div class="exq">' + L(info.qEn, info.qHi) + '</div><div class="sol-l">' + L('Solution', 'हल') + '</div><div class="exa">' + L(info.sEn, info.sHi) + '</div></article>';
      out += '<h3>12. ' + L('Question Solving Methods', 'अलग-अलग Question Solving Methods') + '</h3><ol><li>' + L('Identify concurrency vs collinearity, mark equal powers/radical axes, or apply homothety &amp; cyclic angle-chasing.', 'संगामिता बनाम संरेखता पहचानें, समान शक्तियाँ/मूलाक्ष खोजें या समरूपता व चक्रीय कोण पीछा करें।') + '</li></ol>';
      out += '<h3>13. ' + L('Special Cases &amp; Short Tricks', 'Special Cases और Short Tricks') + '</h3><ul><li>' + L(info.trickEn, info.trickHi) + '</li></ul>';
      out += '<h3>14. ' + L('Common Mistakes &amp; Conceptual Traps', 'Common Mistakes और Conceptual Traps') + '</h3><ul><li>' + L(info.trapEn, info.trapHi) + '</li></ul>';
      out += '<h3>15–17. ' + L('Practice Questions (Board + Level 1 Basic to Level 5 Mastery)', 'अभ्यास प्रश्न (Board + Level 1 से Level 5 Mastery तक)') + '</h3>';

      var fx0 = (info.fx && info.fx[0] && info.fx[0][2]) || '';
      var levels = [
        ['Level 1 · Basic', L(info.l1En, info.l1Hi), L('Apply: ' + fx0, 'सूत्र लगाएँ: ' + fx0), L(info.l1sEn, info.l1sHi)],
        ['Level 2 · Intermediate', L(info.l2En, info.l2Hi), L(info.trickEn, info.trickHi), L(info.l2sEn, info.l2sHi)],
        ['Level 3 · IOQM / JEE Main', L(info.l3En, info.l3Hi), L(info.rulesEn, info.rulesHi), L(info.l3sEn, info.l3sHi)],
        ['Level 4 · JEE Advanced / INMO', L(info.qEn, info.qHi), L(info.trickEn, info.trickHi), L(info.sEn, info.sHi)],
        ['Level 5 · IMO Mastery', L(info.l5En, info.l5Hi), L(info.derivEn, info.derivHi), L(info.l5sEn, info.l5sHi)],
        ['Board / Proof Level', L('State and prove the core theorem of ' + tEn + ': ' + fx0, tHi + ' के मुख्य प्रमेय का कथन लिखें और चरणबद्ध सिद्ध करें: ' + fx0), L(info.defEn, info.defHi), L(info.derivEn, info.derivHi)]
      ];
      levels.forEach(function (lv, qi) {
        out += '<article class="practice-question" data-level="' + lv[0] + '"><h4>' + L('Question ', 'प्रश्न ') + (qi + 1) + ' · ' + lv[0] + '</h4><p>' + lv[1] + '</p>' +
          '<details><summary>' + L('Reveal hint', 'संकेत देखें') + '</summary><p>' + lv[2] + '</p></details>' +
          '<details><summary>' + L('Reveal step-by-step solution', 'उत्तर व विधि देखें') + '</summary><p>' + lv[3] + '</p></details></article>';
      });
      out += '<h3>18. ' + L('Topic Summary &amp; Revision Notes', 'Topic का Summary और Revision Notes') + '</h3><div class="good notes-only"><ul><li>' + L(info.defEn, info.defHi) + '</li><li><b>' + L('Key Formula:', 'मुख्य सूत्र:') + '</b> ' + info.fx[0][2] + '</li></ul></div></div>';
      return out;
    }

    return { h: sec.h, dg: info.dgOverride || sec.dg || null, d3: null, cap: sec.cap || { en: tEn, hi: tHi }, cap3: null, body: { en: buildBody(false), hi: buildBody(true) } };
  }

  var ch = CH.filter(function (c) { return c.id === 'maths-euclidean-geometry-olympiad'; })[0];
  if (ch && Array.isArray(ch.sections)) ch.sections = ch.sections.map(upgradeSection);
})();
