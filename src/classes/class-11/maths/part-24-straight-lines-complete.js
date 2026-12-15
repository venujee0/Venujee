// Part 24 Complete Upgrade: Class 11 Maths — Chapter 9: Straight Lines (All 31 Topics)
(function () {
  'use strict';
  var STEP3B_M11 = [{"re": "slope|distance|section|area|collinear|centroid|orthocentre|incentre|circumcentre", "defEn": "<b>Cartesian Coordinates, Slope & Triangle Centres:</b> Slope $m = \\tan\\theta = \\frac{y_2-y_1}{x_2-x_1}$ ($x_1\\neq x_2$). Two non-vertical lines are parallel iff $m_1=m_2$ and perpendicular iff $m_1 m_2 = -1$.", "defHi": "<b>निर्देशांक, ढाल एवं त्रिभुज केंद्र:</b> ढाल $m = \\frac{y_2-y_1}{x_2-x_1}$; समांतर के लिए $m_1=m_2$ और लंबवत के लिए $m_1 m_2 = -1$।", "physEn": "Triangle centres: Centroid $G$ divides $OH$ (orthocentre–circumcentre) in ratio $2:1$ (Euler line); incentre $I$ uses side-length weights $(a,b,c)$.", "physHi": "ऑयलर रेखा पर केंद्रक $G$, लंबकेंद्र $O$ व परिकेंद्र $H$ को $2:1$ में विभाजित करता है।", "rulesEn": "Always check vertical lines ($m=\\infty$, $x=c$) separately so perpendicularity with $y=k$ ($m=0$) is not missed.", "rulesHi": "ऊर्ध्वाधर रेखाओं ($x=c$) की अलग जाँच करें ताकि $m=0$ से लंबवतता न छूटे।", "trickEn": "Shoelace determinant gives signed area; take absolute value for geometric area, and set $=0$ for collinearity.", "trickHi": "सारणिक क्षेत्रफल शून्य होने पर तीनों बिंदु संरेख होते हैं।"}, {"re": "form|normal|intercept|angle|distance of a point|concurrent|family|bisector|locus|shift", "defEn": "<b>Forms of Line, Distance & Angle Bisectors:</b> Point-slope $y-y_1=m(x-x_1)$, intercept $\\frac{x}{a}+\\frac{y}{b}=1$, normal $x\\cos\\omega+y\\sin\\omega=p$ ($p\\ge 0$). Distance from $(x_0,y_0)$ to $ax+by+c=0$ is $\\frac{|ax_0+by_0+c|}{\\sqrt{a^2+b^2}}$.", "defHi": "<b>रेखा के रूप, दूरी एवं कोण समद्विभाजक:</b> अंतःखंड रूप $\\frac{x}{a}+\\frac{y}{b}=1$, अभिलंब रूप $x\\cos\\omega+y\\sin\\omega=p$ ($p\\ge 0$), और बिंदु से दूरी $\\frac{|ax_0+by_0+c|}{\\sqrt{a^2+b^2}}$।", "physEn": "Family of lines through $L_1\\cap L_2$ is $L_1+\\lambda L_2=0$; angle bisectors are $\\frac{a_1x+b_1y+c_1}{\\sqrt{a_1^2+b_1^2}} = \\pm \\frac{a_2x+b_2y+c_2}{\\sqrt{a_2^2+b_2^2}}$.", "physHi": "$L_1+\\lambda L_2=0$ प्रतिच्छेदन बिंदु से जाने वाली रेखाओं का निकाय है; कोण समद्विभाजक $\\pm$ चिह्नों से मिलते हैं।", "rulesEn": "Parallel-line distance $\\frac{|c_1-c_2|}{\\sqrt{a^2+b^2}}$ requires making $(a,b)$ coefficients identical in both equations FIRST!", "rulesHi": "समांतर रेखाओं की दूरी $\\frac{|c_1-c_2|}{\\sqrt{a^2+b^2}}$ लगाने से पहले दोनों में $x,y$ के गुणांक बराबर करें!", "trickEn": "To pick acute vs obtuse bisector: make $c_1, c_2 > 0$; then $a_1a_2+b_1b_2 > 0$ makes $+$ the obtuse bisector and $-$ the acute bisector.", "trickHi": "$c_1, c_2 > 0$ बनाकर $a_1a_2+b_1b_2 > 0$ हो तो $+$ अधिककोण तथा $-$ न्यूनकोण समद्विभाजक देता है।"}];
  function enrichM11(base, title) {
    for (var k = 0; k < STEP3B_M11.length; k++) {
      var r = STEP3B_M11[k];
      if (new RegExp(r.re, 'i').test(title)) {
        return Object.assign({}, base, {
          defEn: r.defEn, defHi: r.defHi,
          physEn: r.physEn, physHi: r.physHi,
          rulesEn: r.rulesEn, rulesHi: r.rulesHi,
          trickEn: r.trickEn, trickHi: r.trickHi
        });
      }
    }
    return base;
  }

  var CH = window.VENU_CHAPTERS_DATA || [];
  var DG = window.VENU_DG || {};
  DG['math_line_i2d'] = '<div class="i2d" data-i2d="straight_line_2d"></div>';

  function cleanTitle(str) {
    return String(str || '').replace(/^\d+(?:\.\d+)*\.?\s*/, '').replace(/\s*—\s*अवधारणा$/, '').trim();
  }

  var BANK = [
    {
      re: /Cartesian plane|Distance, section|Coordinate area|collinearity|Centroid, orthocentre|circumcentre|incentre|Shifting the origin|Shift of origin/i,
      defEn: '<b>Distance & Section:</b> d = √((x₂−x₁)² + (y₂−y₁)²); internal division (mx₂+nx₁)/(m+n). <b>Triangle Centres:</b> Centroid G = ((x₁+x₂+x₃)/3, (y₁+y₂+y₃)/3); Incentre I = ((ax₁+bx₂+cx₃)/(a+b+c), …); Euler Line: HG : GO = 2 : 1.',
      defHi: '<b>दूरी व विभाजन:</b> d = √((x₂−x₁)² + (y₂−y₁)²) ; अंतःविभाजन (mx₂+nx₁)/(m+n)। <b>त्रिभुज केंद्र:</b> केंद्रक G = (Σxᵢ/3, Σyᵢ/3); अंतःकेंद्र I = (Σaxᵢ/Σa, Σayᵢ/Σa); ऑयलर रेखा: HG : GO = 2 : 1।',
      physEn: 'Shoelace Area Formula: Δ = ½ |x₁(y₂−y₃) + x₂(y₃−y₁) + x₃(y₁−y₂)|. Three points are collinear iff Δ = 0. Shift of origin to (h, k): x = X + h, y = Y + k!',
      physHi: 'क्षेत्रफल सूत्र: Δ = ½ |x₁(y₂−y₃)+x₂(y₃−y₁)+x₃(y₁−y₂)|; संरेखता ⇔ Δ = 0। मूलबिंदु स्थानांतरण (h, k) पर: x = X + h, y = Y + k!',
      fx: [['Coordinate Geometry & Centres', 'निर्देशांक व त्रिभुज केंद्र', 'G = (Σxᵢ/3, Σyᵢ/3) ; I = (Σaxᵢ/Σa, Σayᵢ/Σa) ; HG:GO = 2:1 ; Δ = ½|Σ x₁(y₂−y₃)|']],
      derivEn: 'In any non-equilateral triangle, orthocentre H, centroid G, and circumcentre O are collinear with G dividing HO internally in ratio 2 : 1, so H = 3G − 2O.',
      derivHi: 'प्रत्येक त्रिभुज में लंबकेन्द्र H, केन्द्रक G व परिकेन्द्र O संरेख होते हैं तथा G, HO को 2:1 में बाँटता है ⇒ H = 3G − 2O।',
      rulesEn: 'In a RIGHT-angled triangle, the orthocentre H is at the right-angled vertex, and the circumcentre O is the midpoint of the hypotenuse!',
      rulesHi: 'समकोण त्रिभुज में लंबकेन्द्र H समकोण शीर्ष पर और परिकेन्द्र O कर्ण के मध्यबिंदु पर होता है!',
      trickEn: 'Translate one vertex to (0, 0) before computing area: Δ = ½ |x₂′y₃′ − x₃′y₂′|!',
      trickHi: 'एक शीर्ष को मूलबिंदु (0, 0) पर खिसकाने से क्षेत्रफल सीधे ½ |x₂′y₃′ − x₃′y₂′| हो जाता है!',
      trapEn: 'Confusing circumcentre O (perpendicular bisectors, equidistant from vertices) with orthocentre H (altitudes)!',
      trapHi: 'परिकेन्द्र O (लंब समद्विभाजक) और लंबकेन्द्र H (शीर्षलंब) के सूत्रों को आपस में मिला देना!',
      qEn: '[JEE Adv] If two vertices of a triangle are (0, 2) and (4, 3) and its orthocentre is at (0, 0), find the third vertex and circumcentre.',
      qHi: '[JEE Adv] किसी त्रिभुज के दो शीर्ष (0, 2) और (4, 3) हैं तथा लंबकेन्द्र (0, 0) है, तो तीसरा शीर्ष व परिकेन्द्र ज्ञात करें।',
      sEn: 'Let C = (h, k). Altitude from C ⊥ AB (slope = (3−2)/(4−0) = 1/4) ⇒ slope of HC = k/h = −4 ⇒ k = −4h. Altitude from A(0,2) ⊥ BC ⇒ vertical line (x=0) ⊥ BC ⇒ BC is horizontal ⇒ k = 2! Thus h = −1/2, so C = (−1/2, 2). Centroid G = (7/6, 7/3), so O = (3G − H)/2 = (7/4, 7/2).',
      sHi: 'C=(h,k) लेने पर HC ⊥ AB से k = −4h तथा A(0,2) से शीर्षलंब x=0 ⊥ BC से k=2 ⇒ C=(−1/2, 2)। अतः O = (3G−H)/2 = (7/4, 7/2)।'
    },
    {
      re: /Inclination and slope|Parallel, perpendicular|Angle between|Point-slope|Slope-intercept|General and normal|Intercepts/i,
      defEn: '<b>Slope:</b> m = tan θ = (y₂−y₁)/(x₂−x₁). <b>Angle between lines:</b> tan φ = |(m₁ − m₂)/(1 + m₁m₂)|. <b>Line Forms:</b> Point-slope y−y₁ = m(x−x₁); Intercept x/a + y/b = 1; Normal x cos α + y sin α = p.',
      defHi: '<b>ढाल:</b> m = tan θ = (y₂−y₁)/(x₂−x₁)। <b>दो रेखाओं का कोण:</b> tan φ = |(m₁−m₂)/(1+m₁m₂)|। <b>रूप:</b> बिंदु-ढाल y−y₁ = m(x−x₁); अंतःखंड x/a + y/b = 1; अभिलंब x cos α + y sin α = p।',
      physEn: 'Parametric (Symmetric) form of a line through (x₁, y₁) at angle θ: (x − x₁)/cos θ = (y − y₁)/sin θ = r, where |r| is the EXACT directed distance along the line!',
      physHi: 'प्राचलिक रूप (x − x₁)/cos θ = (y − y₁)/sin θ = r में |r| बिंदु (x₁, y₁) से रेखा के अनुदिश सटीक दूरी देता है!',
      fx: [['Forms of Straight Line & Angle', 'रेखा के रूप व कोण', 'tan φ = |(m₁−m₂)/(1+m₁m₂)| ; x/a + y/b = 1 ; x cos α + y sin α = p ; (x−x₁)/cos θ = (y−y₁)/sin θ = r']],
      derivEn: 'Dividing ax + by + c = 0 by −√(a² + b²) (keeping p = |c|/√(a² + b²) > 0) converts any general line into normal form x cos α + y sin α = p.',
      derivHi: 'ax + by + c = 0 को ±√(a²+b²) से भाग देकर अचर पद धनात्मक बनाने पर अभिलंब रूप x cos α + y sin α = p मिलता है।',
      rulesEn: 'Parallel lines: m₁ = m₂ (a₁/a₂ = b₁/b₂). Perpendicular lines: m₁m₂ = −1 (a₁a₂ + b₁b₂ = 0). Vertical lines have undefined slope (m = ∞)!',
      rulesHi: 'समांतर: m₁ = m₂; लंबवत: m₁m₂ = −1 (a₁a₂ + b₁b₂ = 0)। ऊर्ध्वाधर रेखा का ढाल अपरिभाषित होता है!',
      trickEn: 'Line rotated by angle ±α around (x₁, y₁): Use parametric form or tan(θ ± α) to get both candidate slopes instantly!',
      trickHi: 'किसी बिंदु के परितः α कोण से घूर्णित रेखा हेतु tan(θ ± α) से दोनों संभावित ढाल तुरंत निकलते हैं!',
      trapEn: 'Dropping the vertical line case (x = x₁) when solving tan φ = |(m − m₁)/(1 + m·m₁)| gives only ONE slope value for m!',
      trapHi: 'tan φ के सूत्र से m का केवल एक मान मिलने पर दूसरी ऊर्ध्वाधर रेखा x = x₁ को छोड़ देना!',
      qEn: '[JEE Adv] A line through P(2, 3) makes an angle π/4 with x − 2y + 3 = 0. Find the equations of both possible lines and the distance of P along y = x + 1 to 2x + y = 10.',
      qHi: '[JEE Adv] P(2, 3) से गुजरने वाली रेखाएँ जो x − 2y + 3 = 0 से π/4 कोण बनाती हैं, ज्ञात करें।',
      sEn: 'Given slope m₁ = 1/2. |(m − 1/2)/(1 + m/2)| = tan(π/4) = 1 ⇒ (2m − 1)/(m + 2) = ±1 ⇒ m = 3 or m = −1/3. Lines: 3x − y − 3 = 0 and x + 3y − 11 = 0. Parametric along y=x+1 (θ=45°): (2 + r/√2, 3 + r/√2) on 2x+y=10 ⇒ 4+3 + 3r/√2 = 10 ⇒ r = √2.',
      sHi: 'm₁=1/2 से |(2m−1)/(m+2)|=1 ⇒ m = 3, −1/3। रेखाएँ: 3x−y−3=0 तथा x+3y−11=0।'
    },
    {
      re: /Point-line and parallel|Foot of perpendicular|Reflection|Angle bisectors|Intersection and concurrence|Family of lines/i,
      defEn: '<b>Point-Line Distance:</b> d = |ax₁+by₁+c|/√(a²+b²). <b>Parallel Lines:</b> |c₁−c₂|/√(a²+b²). <b>Foot M(h,k) & Reflection P′(x′,y′):</b> (h−x₁)/a = (k−y₁)/b = −(ax₁+by₁+c)/(a²+b²) (multiply by 2 for reflection!).',
      defHi: '<b>बिंदु-रेखा दूरी:</b> |ax₁+by₁+c|/√(a²+b²)। <b>समांतर दूरी:</b> |c₁−c₂|/√(a²+b²)। <b>लंबपाद व प्रतिबिंब:</b> (h−x₁)/a = (k−y₁)/b = −(ax₁+by₁+c)/(a²+b²) (प्रतिबिंब हेतु 2 से गुणा करें)।',
      physEn: 'Angle Bisectors of L₁ = 0 and L₂ = 0: L₁/√(a₁²+b₁²) = ± L₂/√(a₂²+b₂²). With c₁, c₂ > 0: (+) gives bisector containing ORIGIN; if a₁a₂ + b₁b₂ > 0, (−) gives ACUTE angle bisector!',
      physHi: 'कोण समद्विभाजक: L₁/√(a₁²+b₁²) = ± L₂/√(a₂²+b₂²)। c₁, c₂ > 0 पर (+) मूलबिंदु वाला व a₁a₂+b₁b₂ > 0 पर (−) न्यूनकोण समद्विभाजक देता है!',
      fx: [['Distance, Foot, Reflection & Bisectors', 'दूरी, लंबपाद, प्रतिबिंब व समद्विभाजक', 'd = |L(x₁,y₁)|/√(a²+b²) ; Foot: −L₁/(a²+b²) ; Mirror: −2L₁/(a²+b²) ; Bisectors: L₁/√(a₁²+b₁²) = ±L₂/√(a₂²+b₂²)']],
      derivEn: 'Vectorially, the normal vector is n = (a, b). Stepping from P₁ along −n by distance d = |L(P₁)|/|n| gives foot M = P₁ − [L(P₁)/(a²+b²)](a, b).',
      derivHi: 'अभिलंब सदिश n = (a, b) के अनुदिश लंब दूरी चलने पर लंबपाद (h−x₁)/a = (k−y₁)/b = −L(P₁)/(a²+b²) प्राप्त होता है।',
      rulesEn: 'Family of lines through L₁ = 0 and L₂ = 0 is L₁ + λL₂ = 0. Three lines are concurrent iff the 3×3 determinant of coefficients |aᵢ bᵢ cᵢ| = 0!',
      rulesHi: 'L₁ व L₂ के प्रतिच्छेद से जाने वाली रेखाओं का परिवार L₁ + λL₂ = 0 है। तीन रेखाएँ संगामी हैं ⇔ सारणिक |aᵢ bᵢ cᵢ| = 0!',
      trickEn: 'To reflect a ray off a mirror line L = 0 from A to B: reflect A to A′ across L = 0, then the reflection point P is simply A′B ∩ L!',
      trickHi: 'परावर्तन पथ A → P → B हेतु A का दर्पण में प्रतिबिंब A′ निकालें; न्यूनतम पथ लंबाई A′B होगी!',
      trapEn: 'Using |c₁ − c₂|/√(a²+b²) BEFORE scaling both parallel lines so their x and y coefficients (a, b) are identical!',
      trapHi: 'दोनों समांतर रेखाओं के a, b गुणांक बराबर किए बिना सीधे |c₁ − c₂|/√(a²+b²) लगा देना!',
      qEn: '[JEE Adv] Find the reflection of P(3, 4) in the line 2x − y + 1 = 0, and find the fixed point through which (a + 2b)x + (a − 3b)y + (a − 8b) = 0 always passes.',
      qHi: '[JEE Adv] रेखा 2x − y + 1 = 0 में बिंदु P(3, 4) का प्रतिबिंब तथा (a+2b)x + (a−3b)y + (a−8b) = 0 का स्थिर बिंदु ज्ञात करें।',
      sEn: 'Mirror: (x′−3)/2 = (y′−4)/(−1) = −2(6−4+1)/(4+1) = −6/5 ⇒ x′ = 3 − 12/5 = 3/5, y′ = 4 + 6/5 = 26/5. Family: a(x + y + 1) + b(2x − 3y − 8) = 0 ⇒ solve x+y+1=0 & 2x−3y−8=0 ⇒ (1, −2).',
      sHi: 'प्रतिबिंब सूत्र से P′ = (3/5, 26/5)। परिवार a(x+y+1)+b(2x−3y−8)=0 का स्थिर बिंदु (1, −2)।'
    },
    {
      re: /Pair of straight lines|homogeneous|Locus|Ceva|Menelaus|JEE Advanced|Practice|challenge|drills|Hard Practice/i,
      defEn: '<b>Pair of Lines through Origin:</b> ax² + 2hxy + by² = 0 (real iff h² ≥ ab). Sum of slopes m₁+m₂ = −2h/b, product m₁m₂ = a/b. <b>Angle:</b> tan θ = 2√(h²−ab)/|a+b|; perpendicular iff a + b = 0!',
      defHi: '<b>मूलबिंदु से रेखा युग्म:</b> ax² + 2hxy + by² = 0। m₁+m₂ = −2h/b, m₁m₂ = a/b। <b>कोण:</b> tan θ = 2√(h²−ab)/|a+b|; लंबवत ⇔ a + b = 0!',
      physEn: '<b>Angle Bisectors of ax²+2hxy+by²=0:</b> (x² − y²)/(a − b) = xy/h. <b>Homogenization:</b> To find lines from origin to intersection of conic S = 0 and line lx + my = n, replace 1 by (lx+my)/n and 1² by [(lx+my)/n]²!',
      physHi: '<b>समद्विभाजक युग्म:</b> (x²−y²)/(a−b) = xy/h। <b>समघातीकरण (Homogenization):</b> शंकु व रेखा के प्रतिच्छेद बिंदुओं को मूलबिंदु से मिलाने हेतु 1 को (lx+my)/n से प्रतिस्थापित करें!',
      fx: [['Pair of Lines & Homogenization', 'रेखा युग्म व समघातीकरण', 'tan θ = 2√(h²−ab)/|a+b| ; ⊥ ⇔ a+b=0 ; Bisectors: (x²−y²)/(a−b) = xy/h']],
      derivEn: 'Dividing ax² + 2hxy + by² = 0 by x² gives bm² + 2hm + a = 0 where m = y/x, immediately yielding m₁+m₂ = −2h/b and m₁m₂ = a/b.',
      derivHi: 'x² से भाग देने पर bm² + 2hm + a = 0 मिलता है, जिससे m₁+m₂ = −2h/b व m₁m₂ = a/b सिद्ध होते हैं।',
      rulesEn: 'General 2nd degree ax² + 2hxy + by² + 2gx + 2fy + c = 0 represents a pair of straight lines iff Δ = abc + 2fgh − af² − bg² − ch² = 0!',
      rulesHi: 'सामान्य द्विघात समीकरण रेखा युग्म दर्शाता है ⇔ Δ = abc + 2fgh − af² − bg² − ch² = 0!',
      trickEn: 'In homogenization problems where chord subtends 90° at the origin, simply set coeff(x²) + coeff(y²) = 0 WITHOUT even factoring!',
      trickHi: 'यदि जीवा मूलबिंदु पर 90° कोण बनाए, तो समघातीकरण के बाद सीधे coeff(x²) + coeff(y²) = 0 रख दें!',
      trapEn: 'Forgetting to check h² ≥ ab when Δ = 0 (if h² < ab, it represents just a single point, not two real lines)!',
      trapHi: 'Δ = 0 होने पर h² ≥ ab न जाँचना (h² < ab पर केवल एक वास्तविक बिंदु मिलता है)!',
      qEn: '[JEE Adv] Find the condition that the chord lx + my = 1 of the circle x² + y² = a² subtends a right angle at the origin. Also find the angle bisectors of 3x² − 10xy + 3y² = 0.',
      qHi: '[JEE Adv] वृत्त x² + y² = a² की जीवा lx + my = 1 मूलबिंदु पर समकोण अंतरित करे, इसकी शर्त ज्ञात करें। 3x² − 10xy + 3y² = 0 के समद्विभाजक भी निकालें।',
      sEn: 'Homogenize: x² + y² − a²(lx + my)² = 0 ⇒ (1 − a²l²)x² − 2a²lm·xy + (1 − a²m²)y² = 0. Perpendicular at origin ⇒ coeff(x²) + coeff(y²) = 0 ⇒ 2 − a²(l² + m²) = 0 ⇒ a²(l² + m²) = 2! Second: (x²−y²)/(3−3) = xy/(−5) ⇒ x² − y² = 0 (x = ±y).',
      sHi: 'समघातीकरण से (1−a²l²) + (1−a²m²) = 0 ⇒ a²(l²+m²) = 2। दूसरे में x² − y² = 0।'
    }
  ];

  var FALLBACK = BANK[1];

  function pickInfo(title) {
    for (var i = 0; i < BANK.length; i++) {
      if (BANK[i].re.test(title)) return BANK[i];
    }
    return FALLBACK;
  }

  function upgradeSection(sec) {
    if (/Hard Practice/i.test((sec.h && (sec.h.en || sec.h)) || '')) return sec;
    var tEn = cleanTitle(sec.h && (sec.h.en || sec.h) || 'Straight Lines');
    var tHi = cleanTitle(sec.h && (sec.h.hi || sec.h.en || sec.h) || tEn);
    var info = enrichM11(pickInfo(tEn), tEn);

    function buildBody(isHi) {
      var L = function (e, h) { return isHi ? h : e; };
      var out = '<div class="part-topic" data-part-complete="1">';
      out += '<h3>1. ' + L('Introduction', 'परिचय (Introduction)') + '</h3><p>' + L('This topic covers <b>' + tEn + '</b> completely—from Cartesian line geometry to JEE Advanced homogenization, locus, and triangle centres.', 'यह विषय <b>' + tHi + '</b> को कार्तीय रेखा ज्यामिति से लेकर JEE Advanced के समघातीकरण, बिंदुपथ और त्रिभुज केंद्रों तक पूर्णतः स्पष्ट करता है।') + '</p>';
      out += '<h3>2. ' + L('Basic Concept — From Scratch', 'Basic Concept — बिल्कुल शून्य से') + '</h3><p>' + L(info.defEn, info.defHi) + '</p>';
      out += '<h3>3. ' + L('Core Geometric Insight', 'मुख्य ज्यामितीय अवधारणा') + '</h3><p>' + L(info.physEn, info.physHi) + '</p>';
      out += '<h3>4. ' + L('Main Formulae', 'मुख्य सूत्र (Main Formulae)') + '</h3>';
      info.fx.forEach(function (f) {
        out += '<div class="fbox"><b>' + L(f[0], f[1]) + ':</b> ' + f[2] + '</div>';
      });
      out += '<h3>5. ' + L('Derivation / Geometric Proof', 'सूत्र की उत्पत्ति (Derivation / Proof)') + '</h3><p>' + L(info.derivEn, info.derivHi) + '</p>';
      out += '<h3>6. ' + L('Conditions & Rules', 'नियम व शर्तें (Conditions & Rules)') + '</h3><ul><li>' + L(info.rulesEn, info.rulesHi) + '</li></ul>';
      out += '<h3>7. ' + L('Coordinate Sketch & Locus Model', 'निर्देशांक आरेख व बिंदुपथ मॉडल') + '</h3><p>' + L('Sketch axes, intercepts, and normal vectors before writing algebraic equations.', 'बीजगणितीय समीकरण लिखने से पहले अक्ष, अंतःखंड व अभिलंब सदिश अवश्य बनाएँ।') + '</p>';
      out += '<h3>8. ' + L('Step-by-Step Method', 'प्रश्न हल करने की क्रमबद्ध विधि') + '</h3><ol><li>' + L('Choose the smartest line form (parametric for distance, normal for perpendicular distance, L₁+λL₂ for concurrency).', 'सही रूप चुनें (दूरी हेतु प्राचलिक, लंब हेतु अभिलंब, प्रतिच्छेद हेतु परिवार रूप)।') + '</li><li>' + L('Eliminate parameters cleanly for locus questions.', 'बिंदुपथ प्रश्नों में प्राचल को शुद्ध रूप से विलोपित करें।') + '</li><li>' + L('Verify vertical/infinite-slope edge cases.', 'ऊर्ध्वाधर रेखा (अनंत ढाल) की सीमा स्थिति जाँचें।') + '</li></ol>';
      out += '<h3>9. ' + L('2D Diagrams & Interactive Line Explorer', '2D Diagrams और Graphs') + '</h3><p>' + L('Adjust slope m, intercept c, and point P(x₀, y₀) below to see perpendicular distance PM, foot M, and mirror reflection P′ live.', 'नीचे ढाल m, अंतःखंड c और बिंदु P(x₀, y₀) बदलकर लंबपाद M व प्रतिबिंब P′ देखें।') + '</p><div class="slot-2d"></div>';
      out += '<h3>11. ' + L('Solved Examples — Hard JEE Advanced & Olympiad', 'Solved Examples — कठिन JEE Advanced व Olympiad') + '</h3>';
      out += '<div class="ex"><b>' + L('Example 1 (JEE Advanced / Olympiad):', 'उदाहरण 1 (JEE Advanced / Olympiad):') + '</b><p>' + L(info.qEn, info.qHi) + '</p><p><b>' + L('Solution:', 'हल:') + '</b> ' + L(info.sEn, info.sHi) + '</p></div>';
      out += '<div class="ex"><b>' + L('Example 2 (Proof & Identity):', 'उदाहरण 2 (प्रमेय व्युत्पत्ति):') + '</b><p>' + L('Prove the core geometric relation of ' + tEn + '.', tHi + ' का मुख्य ज्यामितीय संबंध सिद्ध करें।') + '</p><p><b>' + L('Solution:', 'हल:') + '</b> ' + L(info.derivEn, info.derivHi) + '</p></div>';
      out += '<h3>12. ' + L('JEE Main, Advanced & Olympiad Notes', 'JEE Main, Advanced और Olympiad के मुख्य बिंदु') + '</h3><ul><li>' + L(info.physEn, info.physHi) + '</li></ul>';
      out += '<h3>13. ' + L('Special Cases & Short Tricks', 'Special Cases और Short Tricks') + '</h3><ul><li>' + L(info.trickEn, info.trickHi) + '</li></ul>';
      out += '<h3>14. ' + L('Common Mistakes & Conceptual Traps', 'Common Mistakes और Conceptual Traps') + '</h3><ul><li>' + L(info.trapEn, info.trapHi) + '</li></ul>';
      out += '<h3>15–17. ' + L('Practice Questions (Board + Level 1 Basic to Level 5 Mastery)', 'अभ्यास प्रश्न (Board + Level 1 से Level 5 Mastery तक)') + '</h3>';
      [['Level 1 · Basic', L('Apply ' + info.fx[0][2] + ' directly on ' + tEn + '.', tHi + ' में सीधे मुख्य सूत्र लागू करें।'), L(info.fx[0][2], info.fx[0][2]), L(info.sEn, info.sHi)],
       ['Level 2 · Intermediate', L('Find line equation, foot/reflection, or triangle centre in ' + tEn + '.', tHi + ' में रेखा समीकरण, लंबपाद या केंद्र ज्ञात करें।'), L(info.rulesEn, info.rulesHi), L(info.sEn, info.sHi)],
       ['Level 3 · JEE Main', L(info.qEn.replace(/^\[[^\]]+\]\s*/, ''), info.qHi.replace(/^\[[^\]]+\]\s*/, '')), L(info.trickEn, info.trickHi), L(info.sEn, info.sHi)],
       ['Level 4 · JEE Advanced', L(info.qEn, info.qHi), L(info.derivEn, info.derivHi), L(info.sEn, info.sHi)],
       ['Level 5 · Mastery', L('[Olympiad] Derive the locus / homogenization / concurrency condition in ' + tEn + '.', '[Olympiad] ' + tHi + ' में बिंदुपथ / समघातीकरण / संगामिता शर्त सिद्ध करें।'), L(info.derivEn, info.derivHi), L(info.sEn, info.sHi)],
       ['Board Level', L('Derive the standard straight-line formula of ' + tEn + ' with a diagram.', tHi + ' का मानक सूत्र चित्र सहित व्युत्पन्न करें।'), L(info.defEn, info.defHi), L(info.derivEn, info.derivHi)]
      ].forEach(function (lv, qi) {
        out += '<article class="practice-question" data-level="' + lv[0] + '"><h4>' + L('Question ', 'प्रश्न ') + (qi + 1) + ' · ' + lv[0] + '</h4><p>' + lv[1] + '</p><details><summary>' + L('Reveal hint', 'संकेत देखें') + '</summary><p>' + lv[2] + '</p></details><details><summary>' + L('Reveal step-by-step solution', 'उत्तर व विधि देखें') + '</summary><p>' + lv[3] + '</p></details></article>';
      });
      out += '<h3>18. ' + L('Topic Summary & Revision Notes', 'Topic का Summary और Revision Notes') + '</h3><div class="good notes-only"><ul><li>' + L(info.defEn, info.defHi) + '</li><li><b>' + L('Key Formula:', 'मुख्य सूत्र:') + '</b> ' + info.fx[0][2] + '</li></ul></div></div>';
      return out;
    }

    return { h: sec.h, dg: 'math_line_i2d', d3: null, cap: sec.cap || { en: tEn, hi: tHi }, cap3: null, body: { en: buildBody(false), hi: buildBody(true) } };
  }

  var ch = CH.filter(function (c) { return c.id === 'maths-straight-lines'; })[0];
  if (ch && Array.isArray(ch.sections)) {
    ch.sections = ch.sections.map(upgradeSection);
  }
})();
