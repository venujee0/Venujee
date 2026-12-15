// Part 25 Complete Upgrade: Class 11 Maths — Chapter 10: Conic Sections (All 42 Topics)
(function () {
  'use strict';
  var STEP3B_M11 = [{"re": "circle|tangent|normal|chord|radical|orthogonal", "defEn": "<b>Circles:</b> Standard $(x-h)^2+(y-k)^2=r^2$ and general $x^2+y^2+2gx+2fy+c=0$ (centre $(-g,-f)$, radius $\\sqrt{g^2+f^2-c}$, real iff $g^2+f^2-c\\ge 0$).", "defHi": "<b>वृत्त:</b> व्यापक समीकरण $x^2+y^2+2gx+2fy+c=0$ का केंद्र $(-g,-f)$ व त्रिज्या $\\sqrt{g^2+f^2-c}$ ($g^2+f^2-c\\ge 0$) होती है।", "physEn": "Power of a point: $S_1 \\lt  0$ (inside), $=0$ (on), $>0$ (outside); tangent length $=\\sqrt{S_1}$. Two circles cut orthogonally iff $2g_1g_2+2f_1f_2=c_1+c_2$.", "physHi": "बिंदु की शक्ति $S_1>0$ बाहर, $=0$ ऊपर, $\\lt 0$ अंदर; लंबकोणीय वृत्तों के लिए $2g_1g_2+2f_1f_2=c_1+c_2$।", "rulesEn": "Tangent condition for $y=mx+c$ to $x^2+y^2=r^2$ is $c^2 = r^2(1+m^2)$; $T=0$ gives tangent at $(x_1,y_1)$ AND chord of contact from outside.", "rulesHi": "स्पर्श रेखा शर्त $c=\\pm r\\sqrt{1+m^2}$; $T=0$ वृत्त पर स्पर्श रेखा तथा बाह्य बिंदु से स्पर्श जीवा देता है।", "trickEn": "Radical axis $S_1-S_2=0$ (with $x^2,y^2$ coeff $=1$) is perpendicular to the line of centres.", "trickHi": "मूलाक्ष $S_1-S_2=0$ केंद्रों को मिलाने वाली रेखा के लंबवत होता है।"}, {"re": "parabola|ellipse|hyperbola|eccentricity|latus rectum|focus|directrix|asymptote", "defEn": "<b>Conics (Parabola, Ellipse, Hyperbola):</b> Locus where $PS/PM = e$: Parabola ($e=1$, $y^2=4ax$, LR $=4a$), Ellipse ($0\\lt e\\lt 1$, $\\frac{x^2}{a^2}+\\frac{y^2}{b^2}=1$, $b^2=a^2(1-e^2)$), Hyperbola ($e>1$, $\\frac{x^2}{a^2}-\\frac{y^2}{b^2}=1$, $b^2=a^2(e^2-1)$).", "defHi": "<b>शांकव परिच्छेद (परवलय, दीर्घवृत्त, अतिपरवलय):</b> $PS/PM=e$ से परिभाषित: परवलय ($e=1$), दीर्घवृत्त ($0\\lt e\\lt 1$), अतिपरवलय ($e>1$)।", "physEn": "Focal property: sum of focal distances $= 2a$ (ellipse); difference $= 2a$ (hyperbola). Parametric points: $(at^2, 2at)$, $(a\\cos\\theta, b\\sin\\theta)$, $(a\\sec\\theta, b\\tan\\theta)$.", "physHi": "दीर्घवृत्त में नाभीय दूरियों का योग $2a$ और अतिपरवलय में अंतर $2a$ नियत रहता है।", "rulesEn": "Check whether $a>b$ or $b>a$ in an ellipse before identifying major axis and foci $(\\pm ae, 0)$ vs $(0, \\pm be)$.", "rulesHi": "दीर्घवृत्त में $a>b$ या $b>a$ देखकर ही मुख्य अक्ष और नाभियाँ तय करें।", "trickEn": "Director circle: $x^2+y^2 = a^2+b^2$ (ellipse), $x^2+y^2 = a^2-b^2$ (hyperbola), $x+a=0$ directrix (parabola).", "trickHi": "नियामक वृत्त: दीर्घवृत्त $x^2+y^2=a^2+b^2$, अतिपरवलय $x^2+y^2=a^2-b^2$, परवलय हेतु नियता $x=-a$।"}];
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
  DG['math_conic_i2d'] = '<div class="i2d" data-i2d="conic_2d"></div>';

  function cleanTitle(str) {
    return String(str || '').replace(/^\d+(?:\.\d+)*\.?\s*/, '').replace(/\s*—\s*अवधारणा$/, '').trim();
  }

  var BANK = [
    {
      re: /Conics and eccentricity|Degenerate conics|Identify conics|Focus–directrix|general second-degree/i,
      has3D: true,
      defEn: '<b>Focus–Directrix Definition:</b> A conic is the locus of a point P such that SP / PM = e (eccentricity): Circle (e = 0), Ellipse (0 < e < 1), Parabola (e = 1), Hyperbola (e > 1). <b>3D Cone Slicing:</b> Plane angle β vs cone semi-vertical angle α determines the section!',
      defHi: '<b>फोकस–नियता परिभाषा:</b> SP / PM = e (उत्केन्द्रता): वृत्त (e=0), दीर्घवृत्त (0<e<1), परवलय (e=1), अतिपरवलय (e>1)। <b>3D शंकु परिच्छेद:</b> समतल कोण β व शंकु अर्धकोण α परिच्छेद तय करते हैं!',
      physEn: 'General 2nd-degree equation ax² + 2hxy + by² + 2gx + 2fy + c = 0: Let Δ = abc + 2fgh − af² − bg² − ch². If Δ = 0 ⇒ degenerate (pair of lines/point); if Δ ≠ 0 ⇒ Parabola (h²=ab), Ellipse (h²<ab), Hyperbola (h²>ab), Circle (a=b, h=0)!',
      physHi: 'Δ ≠ 0 होने पर h²=ab (परवलय), h²<ab (दीर्घवृत्त), h²>ab (अतिपरवलय), तथा a=b, h=0 (वृत्त); Δ = 0 होने पर अपभ्रष्ट शंकु (रेखा युग्म/बिंदु)!',
      fx: [['Conic Classification & Δ', 'शंकु वर्गीकरण व Δ', 'SP = e·PM ; Δ≠0: h²<ab (Ellipse), h²=ab (Parabola), h²>ab (Hyperbola) ; Δ=0 ⇒ Degenerate']],
      derivEn: 'Slicing a double-napped right circular cone of semi-vertical angle α by a plane at angle β to the axis: β = 90° (Circle), α < β < 90° (Ellipse), β = α (Parabola), 0 ≤ β < α (Hyperbola).',
      derivHi: 'अर्धकोण α वाले द्विशंकु को अक्ष से β कोण पर काटने पर β=90° (वृत्त), α<β<90° (दीर्घवृत्त), β=α (परवलय), β<α (अतिपरवलय) बनते हैं।',
      rulesEn: 'A Rectangular Hyperbola has h² > ab AND a + b = 0 (asymptotes perpendicular)!',
      rulesHi: 'आयताकार अतिपरवलय हेतु h² > ab तथा a + b = 0 होना आवश्यक है!',
      trickEn: 'Always check Δ FIRST before checking h² − ab—a pair of intersecting lines also has h² > ab, NOT a hyperbola!',
      trickHi: 'h² − ab देखने से पहले हमेशा Δ ≠ 0 जाँचें—प्रतिच्छेदी रेखा युग्म में भी h² > ab होता है!',
      trapEn: 'Assuming every equation with x² + y² + … = 0 is a real circle—if g² + f² − c < 0, it is an imaginary circle!',
      trapHi: 'बिना g² + f² − c ≥ 0 जाँचे प्रत्येक x² + y² + … समीकरण को वास्तविक वृत्त मान लेना!',
      qEn: '[JEE Adv] Identify the conic 2x² − 4xy + 2y² + 3x − 5y + 1 = 0, and find the condition on λ for x² + 4xy + y² + λ(x + y) + 1 = 0 to be degenerate.',
      qHi: '[JEE Adv] 2x² − 4xy + 2y² + 3x − 5y + 1 = 0 शंकु पहचानें, तथा x²+4xy+y²+λ(x+y)+1=0 के अपभ्रष्ट होने हेतु λ ज्ञात करें।',
      sEn: 'First: a=2, h=−2, b=2 ⇒ h² − ab = 4 − 4 = 0, and Δ ≠ 0 ⇒ Parabola! Second: a=1, h=2, b=1, g=f=λ/2, c=1. Δ = 1 + 2(λ/2)²(2) − 1(λ/2)² − 1(λ/2)² − 1(4) = λ²/2 − 3 = 0 ⇒ λ = ±√6.',
      sHi: 'प्रथम में h²=ab व Δ≠0 ⇒ परवलय! दूसरे में Δ = λ²/2 − 3 = 0 ⇒ λ = ±√6।'
    },
    {
      re: /Circle|circle|Radical axis|coaxal|power of a point|three non-collinear|Position of a point/i,
      has3D: false,
      defEn: '<b>Circle:</b> x² + y² + 2gx + 2fy + c = 0 has centre (−g, −f) and radius r = √(g²+f²−c). <b>Diameter Form:</b> (x−x₁)(x−x₂) + (y−y₁)(y−y₂) = 0. <b>Parametric:</b> x = h + r cos θ, y = k + r sin θ.',
      defHi: '<b>वृत्त:</b> x²+y²+2gx+2fy+c=0 का केंद्र (−g, −f) व त्रिज्या r = √(g²+f²−c)। <b>व्यास रूप:</b> (x−x₁)(x−x₂)+(y−y₁)(y−y₂)=0।',
      physEn: '<b>Power of a Point P:</b> S₁ = x₁² + y₁² + 2gx₁ + 2fy₁ + c; tangent length = √S₁. <b>Radical Axis:</b> S − S′ = 0 (perpendicular to line of centres!). <b>Orthogonal Circles:</b> 2g₁g₂ + 2f₁f₂ = c₁ + c₂.',
      physHi: '<b>बिंदु की घात:</b> S₁; स्पर्शरेखा लंबाई = √S₁। <b>मूलाक्ष:</b> S − S′ = 0। <b>लंबकोणीय वृत्त:</b> 2g₁g₂ + 2f₁f₂ = c₁ + c₂।',
      fx: [['Circle, Power & Orthogonality', 'वृत्त, घात व लंबकोणीयता', 'r = √(g²+f²−c) ; L_t = √S₁ ; Radical Axis: S₁ − S₂ = 0 ; Orthogonal: 2g₁g₂ + 2f₁f₂ = c₁ + c₂']],
      derivEn: 'At intersection of two orthogonal circles, r₁² + r₂² = d² ⇒ (g₁²+f₁²−c₁) + (g₂²+f₂²−c₂) = (g₁−g₂)² + (f₁−f₂)² ⇒ 2g₁g₂ + 2f₁f₂ = c₁ + c₂.',
      derivHi: 'लंबकोणीय प्रतिच्छेद पर r₁² + r₂² = d² हल करने से 2g₁g₂ + 2f₁f₂ = c₁ + c₂ सिद्ध होता है।',
      rulesEn: 'Before taking S₁ − S₂ = 0 for the radical axis, ALWAYS make the coefficients of x² and y² equal to 1 in BOTH circles!',
      rulesHi: 'मूलाक्ष S₁ − S₂ = 0 निकालने से पहले दोनों वृत्तों में x² और y² के गुणांक 1 अवश्य बनाएँ!',
      trickEn: 'Director circle of x² + y² = r² (locus of perpendicular tangents) is x² + y² = 2r²!',
      trickHi: 'वृत्त x² + y² = r² का निर्देशक वृत्त (लंबवत स्पर्शरेखाओं का बिंदुपथ) x² + y² = 2r² होता है!',
      trapEn: 'Thinking S₁ − S₂ = 0 is ALWAYS a common chord—if circles do not intersect, S₁ − S₂ = 0 is still the radical axis (locus of equal tangent lengths), NOT a chord!',
      trapHi: 'अप्रतिच्छेदी वृत्तों में भी S₁ − S₂ = 0 को उभयनिष्ठ जीवा समझ लेना (वह केवल मूलाक्ष होता है)!',
      qEn: '[JEE Adv] Find the equation of the circle orthogonal to x² + y² − 2x + 4y + 1 = 0, passing through (0, 0) and (2, 0). Also find the length of their common chord if shifted.',
      qHi: '[JEE Adv] (0, 0) व (2, 0) से गुजरने वाला तथा x²+y²−2x+4y+1=0 के लंबकोणीय वृत्त का समीकरण ज्ञात करें।',
      sEn: 'Passing through (0,0) ⇒ c = 0. Through (2,0) ⇒ 4 + 4g = 0 ⇒ g = −1. Orthogonality with (−1, 2, 1): 2(−1)(−1) + 2f(2) = 0 + 1 ⇒ 2 + 4f = 1 ⇒ f = −1/4. Circle: x² + y² − 2x − (1/2)y = 0.',
      sHi: '(0,0) से c=0, (2,0) से g=−1 तथा लंबकोणीयता 2(−1)(−1)+4f=1 से f=−1/4 ⇒ x²+y²−2x−y/2=0।'
    },
    {
      re: /Parabola|parabola/i,
      has3D: false,
      defEn: '<b>Standard Parabola:</b> y² = 4ax: Focus S(a, 0), Directrix x = −a, Latus Rectum = 4a, Parametric point (at², 2at). <b>Tangent at t:</b> ty = x + at²; <b>Slope-m tangent:</b> y = mx + a/m.',
      defHi: '<b>मानक परवलय:</b> y² = 4ax: फोकस (a, 0), नियता x = −a, नाभिलंब = 4a, प्राचलिक बिंदु (at², 2at)। <b>स्पर्शरेखा:</b> ty = x + at² तथा y = mx + a/m।',
      physEn: '<b>Focal Chord:</b> Ends t₁, t₂ satisfy t₁t₂ = −1; length = a(t₁ − t₂)² = 4a csc² α. <b>Normal at t:</b> y + tx = 2at + at³; 3 normals from a point satisfy t₁ + t₂ + t₃ = 0!',
      physHi: '<b>नाभीय जीवा:</b> t₁t₂ = −1, लंबाई = a(t+1/t)²। <b>अभिलंब:</b> y+tx = 2at+at³; किसी बिंदु से खींचे 3 अभिलंबों हेतु t₁+t₂+t₃ = 0!',
      fx: [['Parabola Tangents, Normals & Focal Chords', 'परवलय सूत्र', 'ty = x+at² ; y = mx+a/m ; Normal: y+tx = 2at+at³ ; Focal chord: t₁t₂ = −1']],
      derivEn: 'Slope of tangent at (at², 2at) is dy/dx = 1/t ⇒ equation y − 2at = (1/t)(x − at²) ⇒ ty = x + at². Normal has slope −t.',
      derivHi: 'dy/dx = 1/t से स्पर्शरेखा ty = x + at² तथा ढाल −t से अभिलंब y + tx = 2at + at³ प्राप्त होता है।',
      rulesEn: 'Tangents at the ends of ANY focal chord (t₁t₂ = −1) intersect at RIGHT angles ON the directrix x = −a!',
      rulesHi: 'किसी भी नाभीय जीवा के सिरों पर स्पर्शरेखाएँ नियता x = −a पर लंबवत प्रतिच्छेद करती हैं!',
      trickEn: 'Reflection property: Any ray parallel to the axis reflects off the parabola directly through the Focus S(a, 0)!',
      trickHi: 'परावर्तन गुण: अक्ष के समांतर आने वाली प्रत्येक किरण परवलय से परावर्तित होकर फोकस से गुजरती है!',
      trapEn: 'Applying y = mx + a/m to a vertical parabola x² = 4ay—for x² = 4ay, tangent is y = mx − am²!',
      trapHi: 'ऊर्ध्वाधर परवलय x² = 4ay पर भी y = mx + a/m लगा देना (उसके लिए y = mx − am² होता है)!',
      qEn: '[JEE Adv] If a focal chord of y² = 16x has one end at (1, 4), find the other end, length of the focal chord, and the point of intersection of tangents at its ends.',
      qHi: '[JEE Adv] y² = 16x की नाभीय जीवा का एक सिरा (1, 4) है, तो दूसरा सिरा, जीवा की लंबाई व सिरों की स्पर्शरेखाओं का प्रतिच्छेद बिंदु ज्ञात करें।',
      sEn: 'Here 4a = 16 ⇒ a = 4. (at₁², 2at₁) = (1, 4) ⇒ t₁ = 1/2. Other end: t₂ = −1/t₁ = −2 ⇒ (4(4), 8(−2)) = (16, −16). Length = a(t₁ − t₂)² = 4(1/2 + 2)² = 25. Tangents meet at (at₁t₂, a(t₁+t₂)) = (−4, 4(−3/2)) = (−4, −6) on directrix x = −4!',
      sHi: 'a=4, t₁=1/2 ⇒ t₂=−2 ⇒ दूसरा सिरा (16, −16), लंबाई = 25, स्पर्शरेखा प्रतिच्छेद = (−4, −6)।'
    },
    {
      re: /Ellipse|ellipse|auxiliary circle|director circle|Conjugate diameters/i,
      has3D: false,
      defEn: '<b>Ellipse (a > b):</b> x²/a² + y²/b² = 1; b² = a²(1 − e²), Foci (±ae, 0), Directrices x = ±a/e, Latus Rectum = 2b²/a. <b>Focal distances:</b> SP + S′P = 2a.',
      defHi: '<b>दीर्घवृत्त (a > b):</b> x²/a² + y²/b² = 1; b² = a²(1−e²), फोकस (±ae, 0), नाभिलंब = 2b²/a। <b>नाभीय दूरी:</b> SP + S′P = 2a।',
      physEn: '<b>Parametric:</b> (a cos θ, b sin θ) where θ is eccentric angle on auxiliary circle x²+y²=a². <b>Tangent (slope m):</b> y = mx ± √(a²m² + b²). <b>Director Circle:</b> x² + y² = a² + b².',
      physHi: '<b>प्राचलिक:</b> (a cos θ, b sin θ)। <b>स्पर्शरेखा:</b> y = mx ± √(a²m²+b²)। <b>निर्देशक वृत्त:</b> x² + y² = a² + b²।',
      fx: [['Ellipse Properties & Tangents', 'दीर्घवृत्त सूत्र', 'b² = a²(1−e²) ; SP+S′P = 2a ; y = mx ± √(a²m²+b²) ; Director: x²+y² = a²+b²']],
      derivEn: 'Substituting y = mx + c into b²x² + a²y² = a²b² and setting discriminant D = 0 yields c² = a²m² + b².',
      derivHi: 'y = mx + c को दीर्घवृत्त में रखकर विविक्तकर D = 0 करने पर c = ±√(a²m² + b²) प्राप्त होता है।',
      rulesEn: 'Product of perpendiculars from foci (±ae, 0) onto ANY tangent equals b²!',
      rulesHi: 'किसी भी स्पर्शरेखा पर दोनों फोकस से डाले गए लंबों का गुणनफल सदैव b² होता है!',
      trickEn: 'Conjugate diameters with eccentric angles θ₁, θ₂ satisfy θ₁ − θ₂ = ±π/2, so m₁m₂ = −b²/a²!',
      trickHi: 'संयुग्मी व्यासों के उत्केन्द्र कोणों में |θ₁ − θ₂| = π/2 व ढालों का गुणनफल m₁m₂ = −b²/a² होता है!',
      trapEn: 'Using b² = a²(1 − e²) when b > a (vertical major axis)—always put the LARGER denominator as a² or use e² = 1 − (minor²/major²)!',
      trapHi: 'ऊर्ध्वाधर दीर्घवृत्त (b > a) में भी b² = a²(1 − e²) लगा देना—हमेशा e² = 1 − (लघु अक्ष²/दीर्घ अक्ष²) प्रयोग करें!',
      qEn: '[JEE Adv] Find the eccentricity, foci, and equation of tangents with slope 1 to 9x² + 16y² = 144, and the radius of its director circle.',
      qHi: '[JEE Adv] 9x² + 16y² = 144 की उत्केन्द्रता, फोकस, ढाल 1 वाली स्पर्शरेखाएँ तथा निर्देशक वृत्त की त्रिज्या ज्ञात करें।',
      sEn: 'Divide by 144: x²/16 + y²/9 = 1 ⇒ a=4, b=3. e = √(1 − 9/16) = √7/4; Foci (±√7, 0). Slope-1 tangents: y = x ± √(16(1) + 9) = x ± 5. Director circle: x² + y² = 16 + 9 = 25 (radius = 5).',
      sHi: 'a=4, b=3 ⇒ e = √7/4, फोकस (±√7, 0), स्पर्शरेखाएँ y = x ± 5, निर्देशक वृत्त त्रिज्या = 5।'
    },
    {
      re: /Hyperbola|hyperbola|asymptotes|Rectangular and conjugate|Reflection|Pair of tangents|Pole-polar|locus|Olympiad|Practice|challenge|drills|Hard Practice/i,
      has3D: false,
      defEn: '<b>Hyperbola:</b> x²/a² − y²/b² = 1; b² = a²(e² − 1), Foci (±ae, 0), |SP − S′P| = 2a, Asymptotes y = ±(b/a)x. <b>Conjugate Hyperbola:</b> y²/b² − x²/a² = 1 with e₁^{−2} + e₂^{−2} = 1.',
      defHi: '<b>अतिपरवलय:</b> x²/a² − y²/b² = 1; b² = a²(e²−1), |SP−S′P| = 2a, अनंतस्पर्शी y = ±(b/a)x। <b>संयुग्मी:</b> e₁^{−2} + e₂^{−2} = 1।',
      physEn: '<b>Tangent (slope m):</b> y = mx ± √(a²m² − b²) (valid for |m| > b/a). <b>Director Circle:</b> x² + y² = a² − b² (exists only if a > b). <b>Rectangular Hyperbola (xy = c²):</b> e = √2, parametric (ct, c/t).',
      physHi: '<b>स्पर्शरेखा:</b> y = mx ± √(a²m² − b²)। <b>निर्देशक वृत्त:</b> x² + y² = a² − b²। <b>आयताकार अतिपरवलय xy = c²:</b> e = √2, बिंदु (ct, c/t)।',
      fx: [['Hyperbola, Asymptotes & Chord of Contact', 'अतिपरवलय व अनंतस्पर्शी', 'b² = a²(e²−1) ; |SP−S′P| = 2a ; y = mx ± √(a²m²−b²) ; Pair of tangents: SS₁ = T² ; Chord: T = 0']],
      derivEn: 'Pair of tangents from P(x₁, y₁) to ANY conic S = 0 is SS₁ = T², while Chord of Contact / Polar of P is T = 0, and Chord bisected at P is T = S₁!',
      derivHi: 'किसी भी शंकु S=0 पर बाह्य बिंदु से स्पर्शरेखा युग्म SS₁ = T², स्पर्श जीवा T = 0 तथा मध्यबिंदु जीवा T = S₁ होती है!',
      rulesEn: 'For rectangular hyperbola xy = c², the orthocentre of ANY triangle inscribed in xy = c² ALSO lies on xy = c²!',
      rulesHi: 'आयताकार अतिपरवलय xy = c² में अंतर्निहित किसी भी त्रिभुज का लंबकेन्द्र भी सदैव xy = c² पर स्थित होता है!',
      trickEn: 'Confocal ellipse and hyperbola (same foci) ALWAYS intersect ORTHOGONALLY at every common point!',
      trickHi: 'समान फोकस (Confocal) वाले दीर्घवृत्त और अतिपरवलय सदैव एक-दूसरे को समकोण (90°) पर काटते हैं!',
      trapEn: 'Writing y = mx ± √(a²m² + b²) for a hyperbola—it has a MINUS sign √(a²m² − b²), so tangents exist only for |m| > b/a!',
      trapHi: 'अतिपरवलय की स्पर्शरेखा में +b² लगा देना—सही सूत्र y = mx ± √(a²m² − b²) है!',
      qEn: '[JEE Adv] If e₁ and e₂ are eccentricities of x²/9 − y²/16 = 1 and its conjugate hyperbola, find e₁⁻² + e₂⁻². Also find the locus of midpoints of chords of y² = 4ax passing through the vertex.',
      qHi: '[JEE Adv] x²/9 − y²/16 = 1 व इसके संयुग्मी की उत्केन्द्रताओं हेतु e₁⁻² + e₂⁻² ज्ञात करें। परवलय y² = 4ax के शीर्ष से गुजरने वाली जीवाओं के मध्यबिंदुओं का बिंदुपथ निकालें।',
      sEn: 'e₁² = 1 + 16/9 = 25/9 ⇒ e₁⁻² = 9/25; e₂² = 1 + 9/16 = 25/16 ⇒ e₂⁻² = 16/25; sum = 1! Second: Let midpoint be (h, k). Chord T = S₁ ⇒ ky − 2a(x + h) = k² − 4ah. Passes through (0, 0) ⇒ −2ah = k² − 4ah ⇒ k² = 2ah ⇒ locus y² = 2ax!',
      sHi: 'e₁⁻² + e₂⁻² = 9/25 + 16/25 = 1। दूसरे में T = S₁ को (0,0) से गुजारने पर बिंदुपथ y² = 2ax।'
    }
  ];

  var FALLBACK = BANK[4];

  function pickInfo(title) {
    for (var i = 0; i < BANK.length; i++) {
      if (BANK[i].re.test(title)) return BANK[i];
    }
    return FALLBACK;
  }

  function upgradeSection(sec) {
    if (/Hard Practice/i.test((sec.h && (sec.h.en || sec.h)) || '')) return sec;
    var tEn = cleanTitle(sec.h && (sec.h.en || sec.h) || 'Conic Sections');
    var tHi = cleanTitle(sec.h && (sec.h.hi || sec.h.en || sec.h) || tEn);
    var info = enrichM11(pickInfo(tEn), tEn);
    var use3D = !!info.has3D;

    function buildBody(isHi) {
      var L = function (e, h) { return isHi ? h : e; };
      var out = '<div class="part-topic" data-part-complete="1">';
      out += '<h3>1. ' + L('Introduction', 'परिचय (Introduction)') + '</h3><p>' + L('This topic covers <b>' + tEn + '</b> completely—from focus-directrix geometry to JEE Advanced tangents, normals, and conic loci.', 'यह विषय <b>' + tHi + '</b> को फोकस-नियता ज्यामिति से लेकर JEE Advanced की स्पर्शरेखाओं, अभिलंबों और बिंदुपथ तक पूर्णतः स्पष्ट करता है।') + '</p>';
      out += '<h3>2. ' + L('Basic Concept — From Scratch', 'Basic Concept — बिल्कुल शून्य से') + '</h3><p>' + L(info.defEn, info.defHi) + '</p>';
      out += '<h3>3. ' + L('Core Conic Insight', 'मुख्य शंकु-ज्यामितीय अवधारणा') + '</h3><p>' + L(info.physEn, info.physHi) + '</p>';
      out += '<h3>4. ' + L('Main Formulae', 'मुख्य सूत्र (Main Formulae)') + '</h3>';
      info.fx.forEach(function (f) {
        out += '<div class="fbox"><b>' + L(f[0], f[1]) + ':</b> ' + f[2] + '</div>';
      });
      out += '<h3>5. ' + L('Derivation / Proof', 'सूत्र की उत्पत्ति (Derivation / Proof)') + '</h3><p>' + L(info.derivEn, info.derivHi) + '</p>';
      out += '<h3>6. ' + L('Conditions & Rules', 'नियम व शर्तें (Conditions & Rules)') + '</h3><ul><li>' + L(info.rulesEn, info.rulesHi) + '</li></ul>';
      out += '<h3>7. ' + L('Standard vs Parametric Forms', 'मानक व प्राचलिक रूप') + '</h3><p>' + L('Use parametric coordinates whenever finding chords, tangents, normals, or locus of midpoints (T = S₁).', 'जीवा, स्पर्शरेखा, अभिलंब या मध्यबिंदु बिंदुपथ (T = S₁) हेतु प्राचलिक रूप का उपयोग करें।') + '</p>';
      out += '<h3>8. ' + L('Step-by-Step Method', 'प्रश्न हल करने की क्रमबद्ध विधि') + '</h3><ol><li>' + L('Reduce the conic to standard shifted form and identify vertex/centre, a, b, and e.', 'समीकरण को मानक रूप में लाकर केंद्र/शीर्ष, a, b व e निकालें।') + '</li><li>' + L('Apply slope-form tangent y = mx + c(m) or parametric tangent T = 0.', 'ढाल-रूप स्पर्शरेखा या प्राचलिक स्पर्शरेखा T = 0 लगाएँ।') + '</li><li>' + L('Check domain constraints (|m| > b/a for hyperbola, Δ ≠ 0 for non-degenerate).', 'प्रांत शर्तें (अतिपरवलय हेतु |m| > b/a, Δ ≠ 0) अवश्य जाँचें।') + '</li></ol>';
      out += '<h3>9. ' + L('2D Diagrams & Interactive Conic Explorer', '2D Diagrams और Graphs') + '</h3><p>' + L('Slide eccentricity e from 0 to 1.8 below to morph Circle → Ellipse → Parabola → Hyperbola and verify SP / PM = e live.', 'नीचे उत्केन्द्रता e को 0 से 1.8 तक बदलकर वृत्त → दीर्घवृत्त → परवलय → अतिपरवलय व SP/PM = e का सत्यापन देखें।') + '</p><div class="slot-2d"></div>';
      if (use3D) {
        out += '<h3>10. ' + L('3D Double-Napped Cone Model', '3D द्विशंकु परिच्छेद मॉडल') + '</h3><p>' + L('Explore in 3D how tilting the cutting plane relative to the cone generates Circle, Ellipse, Parabola, Hyperbola, and Degenerate lines.', '3D मॉडल में देखें कि द्विशंकु को अलग-अलग कोणों पर काटने से वृत्त, दीर्घवृत्त, परवलय, अतिपरवलय व अपभ्रष्ट रेखाएँ कैसे बनती हैं।') + '</p><div class="slot-3d"></div>';
      }
      out += '<h3>11. ' + L('Solved Examples — Hard JEE Advanced & Olympiad', 'Solved Examples — कठिन JEE Advanced व Olympiad') + '</h3>';
      out += '<div class="ex"><b>' + L('Example 1 (JEE Advanced / Olympiad):', 'उदाहरण 1 (JEE Advanced / Olympiad):') + '</b><p>' + L(info.qEn, info.qHi) + '</p><p><b>' + L('Solution:', 'हल:') + '</b> ' + L(info.sEn, info.sHi) + '</p></div>';
      out += '<div class="ex"><b>' + L('Example 2 (Proof & Identity):', 'उदाहरण 2 (प्रमेय व्युत्पत्ति):') + '</b><p>' + L('Derive the key theorem of ' + tEn + '.', tHi + ' का मुख्य प्रमेय सिद्ध करें।') + '</p><p><b>' + L('Solution:', 'हल:') + '</b> ' + L(info.derivEn, info.derivHi) + '</p></div>';
      out += '<h3>12. ' + L('JEE Main, Advanced & Olympiad Notes', 'JEE Main, Advanced और Olympiad के मुख्य बिंदु') + '</h3><ul><li>' + L(info.physEn, info.physHi) + '</li></ul>';
      out += '<h3>13. ' + L('Special Cases & Short Tricks', 'Special Cases और Short Tricks') + '</h3><ul><li>' + L(info.trickEn, info.trickHi) + '</li></ul>';
      out += '<h3>14. ' + L('Common Mistakes & Conceptual Traps', 'Common Mistakes और Conceptual Traps') + '</h3><ul><li>' + L(info.trapEn, info.trapHi) + '</li></ul>';
      out += '<h3>15–17. ' + L('Practice Questions (Board + Level 1 Basic to Level 5 Mastery)', 'अभ्यास प्रश्न (Board + Level 1 से Level 5 Mastery तक)') + '</h3>';
      [['Level 1 · Basic', L('Apply ' + info.fx[0][2] + ' directly on ' + tEn + '.', tHi + ' में सीधे मुख्य सूत्र लागू करें।'), L(info.fx[0][2], info.fx[0][2]), L(info.sEn, info.sHi)],
       ['Level 2 · Intermediate', L('Find focus, directrix, latus rectum, or tangent equation in ' + tEn + '.', tHi + ' में फोकस, नियता, नाभिलंब या स्पर्शरेखा ज्ञात करें।'), L(info.rulesEn, info.rulesHi), L(info.sEn, info.sHi)],
       ['Level 3 · JEE Main', L(info.qEn.replace(/^\[[^\]]+\]\s*/, ''), info.qHi.replace(/^\[[^\]]+\]\s*/, '')), L(info.trickEn, info.trickHi), L(info.sEn, info.sHi)],
       ['Level 4 · JEE Advanced', L(info.qEn, info.qHi), L(info.derivEn, info.derivHi), L(info.sEn, info.sHi)],
       ['Level 5 · Mastery', L('[Olympiad] Prove the focal / orthogonal / reflection property in ' + tEn + '.', '[Olympiad] ' + tHi + ' में नाभीय / लंबकोणीय / परावर्तन गुण सिद्ध करें।'), L(info.derivEn, info.derivHi), L(info.sEn, info.sHi)],
       ['Board Level', L('Derive the standard equation and key parameters of ' + tEn + ' with a neat diagram.', tHi + ' का मानक समीकरण व मुख्य प्राचल चित्र सहित व्युत्पन्न करें।'), L(info.defEn, info.defHi), L(info.derivEn, info.derivHi)]
      ].forEach(function (lv, qi) {
        out += '<article class="practice-question" data-level="' + lv[0] + '"><h4>' + L('Question ', 'प्रश्न ') + (qi + 1) + ' · ' + lv[0] + '</h4><p>' + lv[1] + '</p><details><summary>' + L('Reveal hint', 'संकेत देखें') + '</summary><p>' + lv[2] + '</p></details><details><summary>' + L('Reveal step-by-step solution', 'उत्तर व विधि देखें') + '</summary><p>' + lv[3] + '</p></details></article>';
      });
      out += '<h3>18. ' + L('Topic Summary & Revision Notes', 'Topic का Summary और Revision Notes') + '</h3><div class="good notes-only"><ul><li>' + L(info.defEn, info.defHi) + '</li><li><b>' + L('Key Formula:', 'मुख्य सूत्र:') + '</b> ' + info.fx[0][2] + '</li></ul></div></div>';
      return out;
    }

    return {
      h: sec.h,
      dg: 'math_conic_i2d',
      d3: use3D ? (sec.d3 || 'conic3d') : null,
      cap: sec.cap || { en: tEn, hi: tHi },
      cap3: use3D ? (sec.cap3 || { en: '3D Double-Napped Cone Section', hi: '3D द्विशंकु परिच्छेद' }) : null,
      body: { en: buildBody(false), hi: buildBody(true) }
    };
  }

  var ch = CH.filter(function (c) { return c.id === 'maths-conic-sections'; })[0];
  if (ch && Array.isArray(ch.sections)) {
    ch.sections = ch.sections.map(upgradeSection);
  }
})();
