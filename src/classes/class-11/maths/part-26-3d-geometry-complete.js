// Part 26 Complete Upgrade: Class 11 Maths — Chapter 11: Introduction to 3D Geometry (All 27 Concept Topics)
(function () {
  'use strict';
  var STEP3B_M11 = [{"re": "octant|coordinate|distance|section|centroid|direction|collinear|3d", "defEn": "<b>3D Coordinate Geometry:</b> Three mutually perpendicular coordinate planes divide $\\mathbb{R}^3$ into 8 octants. Distance $PQ = \\sqrt{(x_2-x_1)^2+(y_2-y_1)^2+(z_2-z_1)^2}$; section formula divides internally ($m:n$) or externally ($m:-n$).", "defHi": "<b>त्रिविमीय ज्यामिति:</b> तीन लंबवत निर्देशांक तल अंतरिक्ष को 8 अष्टांशों में बाँटते हैं; दूरी व विभाजन सूत्र सभी तीन निर्देशांकों पर लागू होते हैं।", "physEn": "Direction cosines $(l,m,n) = (\\cos\\alpha, \\cos\\beta, \\cos\\gamma)$ satisfy $l^2+m^2+n^2=1$; coordinate planes cut a segment in ratios $-x_1/x_2$, $-y_1/y_2$, $-z_1/z_2$.", "physHi": "दिक्-कोज्याएँ $l^2+m^2+n^2=1$ का पालन करती हैं; $xy$-तल रेखाखंड को $-z_1:z_2$ में बाँटता है।", "rulesEn": "A point on the $x$-axis has $y=z=0$; on the $yz$-plane has $x=0$. Distance of $(x,y,z)$ from $x$-axis is $\\sqrt{y^2+z^2}$ (NOT $|x|$!).", "rulesHi": "$(x,y,z)$ की $x$-अक्ष से दूरी $\\sqrt{y^2+z^2}$ होती है, $|x|$ नहीं!", "trickEn": "Midpoint/centroid of tetrahedron is $\\frac{A+B+C+D}{4}$; collinearity in 3D checks proportional direction ratios $(x_2-x_1):(y_2-y_1):(z_2-z_1)$.", "trickHi": "चतुष्फलक का केंद्रक चारों शीर्षों का औसत होता है और संरेखता समानुपाती दिक्-अनुपात से जाँचते हैं।"}];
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
  DG['math_3d_i2d'] = '<div class="i2d" data-i2d="geom3d_proj_2d"></div>';

  function cleanTitle(str) {
    return String(str || '').replace(/^\d+(?:\.\d+)*\.?\s*/, '').replace(/\s*—\s*अवधारणा$/, '').trim();
  }

  var BANK = [
    {
      re: /Three perpendicular axes|Octants|signs of coordinates|Coordinate planes|projections|Distance from a coordinate|Distance from coordinate/i,
      d3Key: 'octants3d',
      defEn: '<b>3D Cartesian System:</b> Three mutually perpendicular axes X, Y, Z intersect at O(0,0,0), dividing space into <b>8 Octants</b>. Point P(x, y, z) has perpendicular distances: from YZ-plane = |x|, ZX-plane = |y|, XY-plane = |z|; from X-axis = √(y²+z²), Y-axis = √(x²+z²), Z-axis = √(x²+y²).',
      defHi: '<b>3D कार्तीय तंत्र:</b> परस्पर लंबवत X, Y, Z अक्ष मूलबिंदु O पर मिलकर अंतरिक्ष को <b>8 अष्टांशों (Octants)</b> में बाँटते हैं। P(x,y,z) की समतल से दूरी: YZ से |x|, ZX से |y|, XY से |z|; तथा X-अक्ष से √(y²+z²), Y-अक्ष से √(x²+z²), Z-अक्ष से √(x²+y²)।',
      physEn: 'Foot of perpendicular from P(x,y,z) on XY-plane is (x,y,0) and on X-axis is (x,0,0). Image of P(x,y,z) in XY-plane is (x,y,−z), and in X-axis is (x,−y,−z)!',
      physHi: 'P(x,y,z) का XY-समतल पर लंबपाद (x,y,0) तथा प्रतिबिंब (x,y,−z) होता है; X-अक्ष पर लंबपाद (x,0,0) व प्रतिबिंब (x,−y,−z) होता है!',
      fx: [['Axes, Planes & Octant Distances', 'अक्ष, समतल व अष्टांश दूरी', 'd(XY)=|z| ; d(X-axis)=√(y²+z²) ; Image in XY=(x,y,−z) ; Image in X-axis=(x,−y,−z)']],
      derivEn: 'Projecting OP onto the XY-plane gives Q(x,y,0) with OQ² = x² + y². Since PQ ⊥ OQ and PQ = |z|, right triangle OPQ gives OP² = x² + y² + z².',
      derivHi: 'XY-समतल पर प्रक्षेप Q(x,y,0) से OQ² = x²+y² और लंब PQ = |z| से ΔOPQ में OP² = x²+y²+z² प्राप्त होता है।',
      rulesEn: 'Sign of z decides Octants I–IV (z > 0) vs V–VIII (z < 0), while (x, y) signs follow standard 2D quadrants!',
      rulesHi: 'z > 0 से अष्टांश I–IV व z < 0 से V–VIII तय होते हैं, तथा (x,y) के चिह्न 2D चतुर्थांश जैसे रहते हैं!',
      trickEn: 'In any reflection across a coordinate plane, ONLY the missing coordinate flips sign; across a coordinate axis, BOTH missing coordinates flip sign!',
      trickHi: 'समतल में प्रतिबिंब लेने पर केवल अनुपस्थित निर्देशांक का चिह्न बदलता है; अक्ष के सापेक्ष दोनों अनुपस्थित निर्देशांक चिह्न बदलते हैं!',
      trapEn: 'Confusing distance of P(x,y,z) from X-axis (|x| WRONG!) with distance from YZ-plane (|x| RIGHT). Distance from X-axis is √(y² + z²)!',
      trapHi: 'X-अक्ष से दूरी को |x| लिख देना (गलत!)—X-अक्ष से दूरी √(y²+z²) होती है, जबकि |x| तो YZ-समतल से दूरी है!',
      qEn: '[JEE Adv] If the sum of squares of distances of a point P(x,y,z) from the three coordinate axes is 36, find the locus of P and its minimum distance from the plane x + y + z = 6√2.',
      qHi: '[JEE Adv] यदि P(x,y,z) की तीनों निर्देशांक अक्षों से दूरियों के वर्गों का योग 36 है, तो P का बिंदुपथ व समतल x+y+z = 6√2 से न्यूनतम दूरी ज्ञात करें।',
      sEn: 'Sum = (y²+z²) + (x²+z²) + (x²+y²) = 2(x²+y²+z²) = 36 ⇒ Sphere x²+y²+z² = 18 (centre O, R = 3√2). Distance of O from plane = 6√2 / √3 = 2√6. Min distance = |2√6 − 3√2| = 2√6 − 3√2.',
      sHi: 'योग = 2(x²+y²+z²) = 36 ⇒ गोला x²+y²+z² = 18 (त्रिज्या 3√2)। मूलबिंदु से समतल दूरी = 2√6 ⇒ न्यूनतम दूरी = 2√6 − 3√2।'
    },
    {
      re: /Distance between two points|Midpoint and section|Section formula|Centroid|ratio applications|collinearity|Worked example — Distance/i,
      d3Key: 'distance3d',
      defEn: '<b>Distance Formula:</b> AB = √[(x₂−x₁)² + (y₂−y₁)² + (z₂−z₁)²]. <b>Section Formula:</b> Point dividing AB internally in ratio m : n is ((mx₂+nx₁)/(m+n), (my₂+ny₁)/(m+n), (mz₂+nz₁)/(m+n)). <b>Centroid:</b> G = ((x₁+x₂+x₃)/3, …).',
      defHi: '<b>दूरी सूत्र:</b> AB = √[(x₂−x₁)²+(y₂−y₁)²+(z₂−z₁)²]। <b>विभाजन सूत्र:</b> आंतरिक विभाजन m:n हेतु ((mx₂+nx₁)/(m+n), …)। <b>केन्द्रक:</b> ((x₁+x₂+x₃)/3, …)।',
      physEn: 'Ratio in which XY-plane (z = 0) divides join of A(x₁,y₁,z₁) and B(x₂,y₂,z₂) is −z₁ : z₂! For tetrahedron ABCD, centroid is (A+B+C+D)/4.',
      physHi: 'XY-समतल (z=0) रेखाखंड AB को −z₁ : z₂ अनुपात में विभाजित करता है! चतुष्फलक का केन्द्रक (A+B+C+D)/4 होता है।',
      fx: [['3D Distance, Section & Centroid', '3D दूरी, विभाजन व केन्द्रक', 'd = √(ΣΔxᵢ²) ; P = (mB+nA)/(m+n) ; Ratio by z=0: −z₁:z₂ ; Tetrahedron G = (A+B+C+D)/4']],
      derivEn: 'Constructing a cuboid with opposite vertices A(x₁,y₁,z₁) and B(x₂,y₂,z₂) gives edge lengths |Δx|, |Δy|, |Δz|; space diagonal = √(Δx²+Δy²+Δz²).',
      derivHi: 'A व B को विपरीत शीर्ष मानकर बने घनाभ की भुजाएँ |Δx|, |Δy|, |Δz| हैं, अतः विकर्ण √(Δx²+Δy²+Δz²) होता है।',
      rulesEn: 'To prove A, B, C collinear, show C divides AB in the SAME ratio λ across x, y, and z coordinates!',
      rulesHi: 'A, B, C को संरेख सिद्ध करने हेतु x, y, z तीनों निर्देशांकों से समान विभाजन अनुपात λ प्राप्त होना चाहिए!',
      trickEn: 'In any triangle, if midpoints of sides are D, E, F, then centroid of ΔDEF equals centroid of ΔABC, and A = E + F − D!',
      trickHi: 'यदि भुजाओं के मध्यबिंदु D, E, F हों, तो ΔDEF का केन्द्रक = ΔABC का केन्द्रक, तथा शीर्ष A = E + F − D!',
      trapEn: 'Using +m:n when the ratio −z₁:z₂ comes out negative—negative ratio means EXTERNAL division!',
      trapHi: 'अनुपात −z₁:z₂ ऋणात्मक आने पर भी आंतरिक विभाजन मान लेना—ऋणात्मक चिह्न बाह्य विभाजन दर्शाता है!',
      qEn: '[JEE Adv] Three vertices of a tetrahedron are (0,0,0), (6,−5,−1), (−4,1,3) and its centroid is (1,−2,5). Find the 4th vertex and the ratio in which the YZ-plane divides the join of the 4th vertex and the origin.',
      qHi: '[JEE Adv] एक चतुष्फलक के तीन शीर्ष (0,0,0), (6,−5,−1), (−4,1,3) और केन्द्रक (1,−2,5) है। चौथा शीर्ष तथा YZ-समतल द्वारा मूलबिंदु से इसके मिलाने वाले रेखाखंड का विभाजन अनुपात ज्ञात करें।',
      sEn: 'D = 4G − (A+B+C) = (4,−8,20) − (2,−4,2) = (2,−4,18). YZ-plane (x=0) divides O(0,0,0) and D(2,−4,18) at O itself (ratio 0:2); with A′(6,−5,−1), ratio = −6:2 = −3:1 (external 3:1).',
      sHi: 'चौथा शीर्ष D = 4G − (A+B+C) = (2,−4,18)। A′(6,−5,−1) व D को YZ-समतल −6:2 = 3:1 बाह्य अनुपात में विभाजित करता है।'
    },
    {
      re: /Direction ratios|Direction cosines|Angle between two directions/i,
      d3Key: 'directioncosines3d',
      defEn: '<b>Direction Cosines (DCs):</b> If a line makes angles α, β, γ with +X, +Y, +Z axes, then l = cos α, m = cos β, n = cos γ satisfy <b>l² + m² + n² = 1</b>. <b>Direction Ratios (DRs):</b> Any (a, b, c) proportional to (l, m, n) give l = ±a/√(a²+b²+c²).',
      defHi: '<b>दिक-कोज्या (DCs):</b> l = cos α, m = cos β, n = cos γ जहाँ <b>l² + m² + n² = 1</b>। <b>दिक-अनुपात (DRs):</b> (a,b,c) ∝ (l,m,n) ⇒ l = ±a/√(a²+b²+c²)।',
      physEn: 'Angle θ between two lines with DCs (l₁,m₁,n₁) and (l₂,m₂,n₂): cos θ = |l₁l₂ + m₁m₂ + n₁n₂|. Parallel: a₁/a₂ = b₁/b₂ = c₁/c₂; Perpendicular: a₁a₂ + b₁b₂ + c₁c₂ = 0.',
      physHi: 'दो रेखाओं के बीच कोण: cos θ = |l₁l₂ + m₁m₂ + n₁n₂|। समांतर: a₁/a₂ = b₁/b₂ = c₁/c₂; लंबवत: a₁a₂ + b₁b₂ + c₁c₂ = 0।',
      fx: [['DCs, DRs & Angle Formula', 'दिक-कोज्या, अनुपात व कोण', 'l²+m²+n² = 1 ; sin²α+sin²β+sin²γ = 2 ; cos θ = |(a₁a₂+b₁b₂+c₁c₂)/(|r₁||r₂|)|']],
      derivEn: 'Unit vector along the line is û = lî + mĵ + nk̂; taking |û|² = 1 yields l² + m² + n² = 1, and cos²α + cos²β + cos²γ = 1 ⇒ Σsin²α = 2.',
      derivHi: 'रेखा के अनुदिश इकाई सदिश û = lî+mĵ+nk̂ से |û|² = 1 ⇒ l²+m²+n² = 1 तथा sin²α+sin²β+sin²γ = 2 सिद्ध होता है।',
      rulesEn: 'A line equally inclined to all 3 axes has DCs (±1/√3, ±1/√3, ±1/√3)—there are 4 such main diagonals of a cube!',
      rulesHi: 'तीनों अक्षों से समान कोण बनाने वाली रेखा की दिक-कोज्या (±1/√3, ±1/√3, ±1/√3) होती हैं (घन के 4 मुख्य विकर्ण)!',
      trickEn: 'Angle between any two diagonals of a cube is always cos⁻¹(1/3)! Projection of segment AB onto direction (l,m,n) is |lΔx + mΔy + nΔz|.',
      trickHi: 'घन के किन्हीं दो विकर्णों के बीच कोण हमेशा cos⁻¹(1/3) होता है! (l,m,n) दिशा पर AB का प्रक्षेप = |lΔx+mΔy+nΔz|।',
      trapEn: 'Assuming (a, b, c) are DCs when a² + b² + c² ≠ 1! Always divide by √(a² + b² + c²) before applying cos θ = l₁l₂ + m₁m₂ + n₁n₂.',
      trapHi: 'a²+b²+c² ≠ 1 होने पर भी (a,b,c) को सीधे DCs मान लेना—हमेशा √(a²+b²+c²) से भाग दें!',
      qEn: '[JEE Adv] A line makes angles α, β, γ, δ with the four diagonals of a cube. Prove that cos²α + cos²β + cos²γ + cos²δ = 4/3.',
      qHi: '[JEE Adv] यदि एक रेखा घन के चारों विकर्णों से α, β, γ, δ कोण बनाए, तो सिद्ध करें कि cos²α + cos²β + cos²γ + cos²δ = 4/3।',
      sEn: 'DCs of the 4 diagonals are (1/√3, ±1/√3, ±1/√3). If line has DCs (l,m,n), then cos α = (l+m+n)/√3, cos β = (l−m+n)/√3, cos γ = (l+m−n)/√3, cos δ = (l−m−n)/√3. Squaring & adding: Σcos² = (4/3)(l²+m²+n²) = 4/3.',
      sHi: 'चारों विकर्णों की DCs (1/√3, ±1/√3, ±1/√3) हैं। वर्ग करके जोड़ने पर Σcos² = (4/3)(l²+m²+n²) = 4/3।'
    },
    {
      re: /Equation of a line|Skew lines|shortest distance|Coplanarity|Planes|point-plane|Locus|Sphere|JEE mixed 3D/i,
      d3Key: 'skewlines',
      defEn: '<b>3D Line:</b> r⃗ = a⃗ + λb⃗ or (x−x₁)/a = (y−y₁)/b = (z−z₁)/c. <b>Skew Lines Shortest Distance:</b> d = |(a⃗₂ − a⃗₁) · (b⃗₁ × b⃗₂)| / |b⃗₁ × b⃗₂|. <b>Plane:</b> ax + by + cz + d = 0; point distance = |ax₀+by₀+cz₀+d|/√(a²+b²+c²).',
      defHi: '<b>3D रेखा:</b> (x−x₁)/a = (y−y₁)/b = (z−z₁)/c। <b>विषमतलीय रेखाओं की न्यूनतम दूरी:</b> d = |(a⃗₂−a⃗₁)·(b⃗₁×b⃗₂)| / |b⃗₁×b⃗₂|। <b>समतल:</b> ax+by+cz+d=0।',
      physEn: 'Two lines are coplanar iff [(a⃗₂−a⃗₁) b⃗₁ b⃗₂] = 0! For a sphere (x−h)²+(y−k)²+(z−l)² = R², general equation is x²+y²+z²+2ux+2vy+2wz+d=0 with R = √(u²+v²+w²−d).',
      physHi: 'दो रेखाएँ समतलीय होंगी यदि [(a⃗₂−a⃗₁) b⃗₁ b⃗₂] = 0! गोले की त्रिज्या R = √(u²+v²+w²−d)।',
      fx: [['3D Line, Skew Distance & Plane', 'रेखा, विषमतलीय दूरी व समतल', 'd_skew = |[(a₂−a₁) b₁ b₂]|/|b₁×b₂| ; d_parallel = |(a₂−a₁)×b|/|b| ; d_plane = |ax₀+by₀+cz₀+d|/√(a²+b²+c²)']],
      derivEn: 'The common perpendicular direction to skew lines along b⃗₁ and b⃗₂ is n̂ = (b⃗₁ × b⃗₂)/|b⃗₁ × b⃗₂|; projecting (a⃗₂ − a⃗₁) onto n̂ gives shortest distance d.',
      derivHi: 'दोनों रेखाओं की उभयनिष्ठ लंब दिशा b⃗₁×b⃗₂ पर सदिश (a⃗₂−a⃗₁) का प्रक्षेप लेने से न्यूनतम दूरी d प्राप्त होती है।',
      rulesEn: 'Before applying the skew-line formula, check whether b⃗₁ × b⃗₂ = 0! If parallel, use d = |(a⃗₂ − a⃗₁) × b⃗| / |b⃗|.',
      rulesHi: 'न्यूनतम दूरी सूत्र से पहले जाँचें कि b⃗₁×b⃗₂ = 0 तो नहीं! समांतर होने पर d = |(a⃗₂−a⃗₁)×b⃗|/|b⃗| लगाएँ।',
      trickEn: 'To find foot of perpendicular / image of point P(x₁,y₁,z₁) in plane ax+by+cz+d=0: (x−x₁)/a = (y−y₁)/b = (z−z₁)/c = −k(ax₁+by₁+cz₁+d)/(a²+b²+c²) with k=1 for foot, k=2 for image!',
      trickHi: 'समतल में लंबपाद (k=1) व प्रतिबिंब (k=2) हेतु सीधा सूत्र: (x−x₁)/a = (y−y₁)/b = (z−z₁)/c = −k(ax₁+by₁+cz₁+d)/(a²+b²+c²)!',
      trapEn: 'Forgetting to convert symmetric line form (2x−1)/3 = (1−y)/2 = z/1 into standard positive-unit-coefficient form (x−1/2)/(3/2) = (y−1)/(−2) = z/1 before reading DRs!',
      trapHi: '(1−y)/2 में y का गुणांक −1 होने पर भी DR को +2 पढ़ लेना—हमेशा (y−y₁)/b मानक रूप में बदलकर DR पढ़ें!',
      qEn: '[JEE Adv] Find the shortest distance between the lines (x−1)/2 = (y−2)/3 = (z−3)/4 and (x−2)/3 = (y−4)/4 = (z−5)/5.',
      qHi: '[JEE Adv] रेखाओं (x−1)/2 = (y−2)/3 = (z−3)/4 व (x−2)/3 = (y−4)/4 = (z−5)/5 के बीच न्यूनतम दूरी ज्ञात करें।',
      sEn: 'a⃗₂−a⃗₁ = (1,2,2), b⃗₁ = (2,3,4), b⃗₂ = (3,4,5). b⃗₁×b⃗₂ = (−1, 2, −1), |b⃗₁×b⃗₂| = √6. Scalar triple product = 1(−1) + 2(2) + 2(−1) = 1. Shortest distance d = 1/√6.',
      sHi: 'b⃗₁×b⃗₂ = (−1,2,−1), अदिश त्रिक गुणनफल = 1 ⇒ न्यूनतम दूरी d = 1/√6।'
    }
  ];

  var FALLBACK = BANK[0];

  function pickInfo(title) {
    for (var i = 0; i < BANK.length; i++) {
      if (BANK[i].re.test(title)) return BANK[i];
    }
    return FALLBACK;
  }

  function upgradeSection(sec) {
    var tEn = cleanTitle(sec.h && (sec.h.en || sec.h) || '3D Geometry');
    var tHi = cleanTitle(sec.h && (sec.h.hi || sec.h.en || sec.h) || tEn);
    if (/Hard Practice/i.test((sec.h && (sec.h.en || sec.h)) || '')) return sec;
    var info = enrichM11(pickInfo(tEn), tEn);
    var d3Key = sec.d3 || info.d3Key || 'spacecoordinates';

    function buildBody(isHi) {
      var L = function (e, h) { return isHi ? h : e; };
      var out = '<div class="part-topic" data-part-complete="1">';
      out += '<h3>1. ' + L('Introduction', 'परिचय (Introduction)') + '</h3><p>' + L('This topic covers <b>' + tEn + '</b> completely—from 3D Cartesian axes and direction cosines to JEE Advanced skew lines, planes, and spatial loci.', 'यह विषय <b>' + tHi + '</b> को 3D कार्तीय अक्षों व दिक-कोज्याओं से लेकर JEE Advanced की विषमतलीय रेखाओं, समतलों व बिंदुपथ तक पूर्णतः स्पष्ट करता है।') + '</p>';
      out += '<h3>2. ' + L('Basic Concept — From Scratch', 'Basic Concept — बिल्कुल शून्य से') + '</h3><p>' + L(info.defEn, info.defHi) + '</p>';
      out += '<h3>3. ' + L('Core 3D Spatial Insight', 'मुख्य 3D ज्यामितीय अवधारणा') + '</h3><p>' + L(info.physEn, info.physHi) + '</p>';
      out += '<h3>4. ' + L('Main Formulae', 'मुख्य सूत्र (Main Formulae)') + '</h3>';
      info.fx.forEach(function (f) {
        out += '<div class="fbox"><b>' + L(f[0], f[1]) + ':</b> ' + f[2] + '</div>';
      });
      out += '<h3>5. ' + L('Derivation / Proof', 'सूत्र की उत्पत्ति (Derivation / Proof)') + '</h3><p>' + L(info.derivEn, info.derivHi) + '</p>';
      out += '<h3>6. ' + L('Conditions & Rules', 'नियम व शर्तें (Conditions & Rules)') + '</h3><ul><li>' + L(info.rulesEn, info.rulesHi) + '</li></ul>';
      out += '<h3>7. ' + L('Vector vs Cartesian Form', 'सदिश व कार्तीय रूप') + '</h3><p>' + L('Convert symmetric Cartesian equations into vector form r⃗ = a⃗ + λb⃗ whenever using dot/cross products for angles, projections, or shortest distances.', 'कोण, प्रक्षेप या न्यूनतम दूरी हेतु सदिश बिंदुगुणन/वज्रगुणन उपयोग करने से पहले सममित कार्तीय रूप को r⃗ = a⃗ + λb⃗ में बदलें।') + '</p>';
      out += '<h3>8. ' + L('Step-by-Step Method', 'प्रश्न हल करने की क्रमबद्ध विधि') + '</h3><ol><li>' + L('Write coordinates, direction ratios (a,b,c), and normalize to DCs (l,m,n) if needed.', 'निर्देशांक व दिक-अनुपात (a,b,c) लिखें और आवश्यकतानुसार DCs (l,m,n) में बदलें।') + '</li><li>' + L('Apply projection, section, or cross-product distance formula.', 'प्रक्षेप, विभाजन या वज्रगुणन दूरी सूत्र लगाएँ।') + '</li><li>' + L('Verify signs of octants, external division ratios, or parallel lines (b⃗₁ × b⃗₂ = 0).', 'अष्टांश चिह्न, बाह्य अनुपात व समांतर रेखा शर्त अवश्य जाँचें।') + '</li></ol>';
      out += '<h3>9. ' + L('2D Diagrams & Interactive 3D-Projection Explorer', '2D Diagrams और Graphs') + '</h3><p>' + L('Adjust x, y, z sliders below to watch the isometric 3D vector, octant, axis distances, and l² + m² + n² = 1 update live.', 'नीचे x, y, z स्लाइडर बदलकर सममितीय 3D सदिश, अष्टांश, अक्ष-दूरियाँ व l²+m²+n²=1 का लाइव सत्यापन देखें।') + '</p><div class="slot-2d"></div>';
      out += '<h3>10. ' + L('3D Spatial Geometry Model', '3D अंतरिक्ष ज्यामिति मॉडल') + '</h3><p>' + L('Rotate and zoom the interactive 3D spatial model to visualize axes, octants, direction cosines, and skew-line geometry.', 'अक्षों, अष्टांशों, दिक-कोज्याओं व विषमतलीय रेखाओं को 3D में घुमाकर स्पष्ट समझें।') + '</p><div class="slot-3d"></div>';
      out += '<h3>11. ' + L('Solved Examples — Hard JEE Advanced & Olympiad', 'Solved Examples — कठिन JEE Advanced व Olympiad') + '</h3>';
      out += '<div class="ex"><b>' + L('Example 1 (JEE Advanced / Olympiad):', 'उदाहरण 1 (JEE Advanced / Olympiad):') + '</b><p>' + L(info.qEn, info.qHi) + '</p><p><b>' + L('Solution:', 'हल:') + '</b> ' + L(info.sEn, info.sHi) + '</p></div>';
      out += '<div class="ex"><b>' + L('Example 2 (Proof & Spatial Identity):', 'उदाहरण 2 (प्रमेय व्युत्पत्ति):') + '</b><p>' + L('Prove the core 3D relation of ' + tEn + '.', tHi + ' का मुख्य 3D संबंध सिद्ध करें।') + '</p><p><b>' + L('Solution:', 'हल:') + '</b> ' + L(info.derivEn, info.derivHi) + '</p></div>';
      out += '<h3>12. ' + L('JEE Main, Advanced & Olympiad Notes', 'JEE Main, Advanced और Olympiad के मुख्य बिंदु') + '</h3><ul><li>' + L(info.physEn, info.physHi) + '</li></ul>';
      out += '<h3>13. ' + L('Special Cases & Short Tricks', 'Special Cases और Short Tricks') + '</h3><ul><li>' + L(info.trickEn, info.trickHi) + '</li></ul>';
      out += '<h3>14. ' + L('Common Mistakes & Conceptual Traps', 'Common Mistakes और Conceptual Traps') + '</h3><ul><li>' + L(info.trapEn, info.trapHi) + '</li></ul>';
      out += '<h3>15–17. ' + L('Practice Questions (Board + Level 1 Basic to Level 5 Mastery)', 'अभ्यास प्रश्न (Board + Level 1 से Level 5 Mastery तक)') + '</h3>';
      [['Level 1 · Basic', L('Apply ' + info.fx[0][2] + ' directly on ' + tEn + '.', tHi + ' में सीधे मुख्य सूत्र लागू करें।'), L(info.fx[0][2], info.fx[0][2]), L(info.sEn, info.sHi)],
       ['Level 2 · Intermediate', L('Find octant, ratio of division by coordinate plane, or DCs in ' + tEn + '.', tHi + ' में अष्टांश, समतल द्वारा विभाजन अनुपात या दिक-कोज्या ज्ञात करें।'), L(info.rulesEn, info.rulesHi), L(info.sEn, info.sHi)],
       ['Level 3 · JEE Main', L(info.qEn.replace(/^\[[^\]]+\]\s*/, ''), info.qHi.replace(/^\[[^\]]+\]\s*/, '')), L(info.trickEn, info.trickHi), L(info.sEn, info.sHi)],
       ['Level 4 · JEE Advanced', L(info.qEn, info.qHi), L(info.derivEn, info.derivHi), L(info.sEn, info.sHi)],
       ['Level 5 · Mastery', L('[Olympiad] Prove the general 3D vector/projection identity in ' + tEn + '.', '[Olympiad] ' + tHi + ' में सामान्य 3D सदिश/प्रक्षेप सर्वसमिका सिद्ध करें।'), L(info.derivEn, info.derivHi), L(info.sEn, info.sHi)],
       ['Board Level', L('Derive the formula and solve a coordinate example of ' + tEn + '.', tHi + ' का सूत्र व्युत्पन्न कर एक मानक उदाहरण हल करें।'), L(info.defEn, info.defHi), L(info.derivEn, info.derivHi)]
      ].forEach(function (lv, qi) {
        out += '<article class="practice-question" data-level="' + lv[0] + '"><h4>' + L('Question ', 'प्रश्न ') + (qi + 1) + ' · ' + lv[0] + '</h4><p>' + lv[1] + '</p><details><summary>' + L('Reveal hint', 'संकेत देखें') + '</summary><p>' + lv[2] + '</p></details><details><summary>' + L('Reveal step-by-step solution', 'उत्तर व विधि देखें') + '</summary><p>' + lv[3] + '</p></details></article>';
      });
      out += '<h3>18. ' + L('Topic Summary & Revision Notes', 'Topic का Summary और Revision Notes') + '</h3><div class="good notes-only"><ul><li>' + L(info.defEn, info.defHi) + '</li><li><b>' + L('Key Formula:', 'मुख्य सूत्र:') + '</b> ' + info.fx[0][2] + '</li></ul></div></div>';
      return out;
    }

    return {
      h: sec.h,
      dg: 'math_3d_i2d',
      d3: d3Key,
      cap: sec.cap || { en: tEn, hi: tHi },
      cap3: sec.cap3 || { en: '3D Spatial Model: ' + tEn, hi: '3D अंतरिक्ष मॉडल: ' + tHi },
      body: { en: buildBody(false), hi: buildBody(true) }
    };
  }

  var ch = CH.filter(function (c) { return c.id === 'maths-introduction-3d-geometry'; })[0];
  if (ch && Array.isArray(ch.sections)) {
    ch.sections = ch.sections.map(upgradeSection);
  }
})();
