// Part 4 Complete Upgrade: Class 11 Physics — Chapter 3: Motion in a Plane
// Preserves ALL 38 original topics of Chapter 3 in exact order and upgrades EVERY topic
// with the 18-point structure + hard JEE Advanced / Olympiad examples & 5-level questions
// + interactive 2D sliders (vec_add, proj_2d, river_boat, circ_2d) + selective 3D models.
(function () {
  'use strict';
  var CH = window.VENU_CHAPTERS_DATA || [];
  var DG = window.VENU_DG || {};

  DG['phys3_vec_i2d'] = '<div class="i2d" data-i2d="vec_add"></div>';
  DG['phys3_proj_i2d'] = '<div class="i2d" data-i2d="proj_2d"></div>';
  DG['phys3_river_i2d'] = '<div class="i2d" data-i2d="river_boat"></div>';
  DG['phys3_circ_i2d'] = '<div class="i2d" data-i2d="circ_2d"></div>';

  function cleanTitle(str) {
    return String(str || '').replace(/^\d+(?:\.\d+)*\.?\s*/, '').replace(/\s*—\s*अवधारणा$/, '').trim();
  }

  var BANK = [
    {
      re: /Scalars and vectors/i,
      defEn: '<b>Scalar:</b> Physical quantity with magnitude only and obeying ordinary algebra (e.g., mass, speed, work, electric current). <b>Vector:</b> Quantity with magnitude, direction, AND obeying the triangle/parallelogram law of vector addition (e.g., displacement, velocity, force, torque).',
      defHi: '<b>अदिश:</b> वह भौतिक राशि जिसमें केवल परिमाण हो और जो सामान्य बीजगणित का पालन करे (जैसे द्रव्यमान, चाल, कार्य, विद्युत धारा)। <b>सदिश:</b> जिसमें परिमाण, दिशा दोनों हों और जो सदिश योग के त्रिभुज नियम का पालन करे।',
      physEn: 'Electric current has both magnitude and direction along a wire, yet it is a SCALAR because two currents add algebraically (I₁ + I₂), not by vector parallelogram law!',
      physHi: 'विद्युत धारा में परिमाण और तार में दिशा दोनों होते हैं, फिर भी यह अदिश है क्योंकि धाराएँ सदिश नियम से नहीं बल्कि सामान्य बीजगणित से जुड़ती हैं!',
      fx: [['Tensor / Vector Hierarchy', 'राशि वर्गीकरण', 'Scalar (Rank 0) ; Vector (Rank 1: |A|, θ, Triangle Law) ; Tensor (Rank ≥ 2: Moment of Inertia)']],
      derivEn: 'Test any directed quantity by rotating axes by θ: if components transform as A\'_x = A_x cos θ + A_y sin θ and obey A + B = R via parallelogram law, it is a true vector.',
      derivHi: 'अक्षों को θ कोण घुमाकर जाँचें: यदि घटक A\'_x = A_x cos θ + A_y sin θ से बदलें और त्रिभुज नियम मानें, तभी वह सदिश है।',
      rulesEn: 'Finite angular displacement Δθ is NOT a vector (since Δθ₁ + Δθ₂ ≠ Δθ₂ + Δθ₁ in 3D), whereas infinitesimal dθ IS an axial vector.',
      rulesHi: 'सीमित कोणीय विस्थापन Δθ सदिश नहीं है (क्रमविनिमेय नहीं), पर अनंतसूक्ष्म dθ अक्षीय सदिश है।',
      trickEn: 'In any multiple-choice trap asking "which is not a vector despite having direction", check Electric Current, Pressure, and Finite Angular Rotation.',
      trickHi: 'यदि प्रश्न पूछे कि दिशा होते हुए भी कौन सदिश नहीं है, तो विद्युत धारा, दाब और सीमित घूर्णन कोण जाँचें।',
      trapEn: 'Thinking any quantity with magnitude and direction is a vector—obeying vector addition law is the mandatory third condition.',
      trapHi: 'केवल परिमाण व दिशा देखकर सदिश मान लेना; सदिश योग नियम का पालन तीसरी अनिवार्य शर्त है।',
      qEn: '[JEE Adv] A rigid body is rotated by 90° about the x-axis and then by 90° about the y-axis. Compare the final orientation of point (1, 0, 0) with reversing the order of rotations. What does this prove about finite rotations?',
      qHi: '[JEE Adv] एक दृढ़ पिंड को पहले x-अक्ष के परितः 90° और फिर y-अक्ष के परितः 90° घुमाया जाता है। बिंदु (1, 0, 0) की अंतिम स्थिति की तुलना विपरीत क्रम के घूर्णन से करें। यह क्या सिद्ध करता है?',
      sEn: 'Order 1 (Rx then Ry): (1,0,0) → (1,0,0) → (0,0,−1). Order 2 (Ry then Rx): (1,0,0) → (0,0,−1) → (0,1,0). Since (0,0,−1) ≠ (0,1,0), finite rotations are non-commutative and therefore NOT vectors!',
      sHi: 'क्रम 1 (Rx फिर Ry): (1,0,0) → (1,0,0) → (0,0,−1)। क्रम 2 (Ry फिर Rx): (1,0,0) → (0,0,−1) → (0,1,0)। परिणाम भिन्न हैं, अतः सीमित घूर्णन सदिश नहीं है!'
    },
    {
      re: /Geometrical representation/i,
      defEn: '<b>Geometrical Vector:</b> Represented by a directed line segment whose length is proportional to magnitude |A| and arrowhead points in the direction of A.',
      defHi: '<b>ज्यामितीय निरूपण:</b> सदिश को एक तीरयुक्त रेखाखंड से दर्शाते हैं जिसकी लंबाई परिमाण |A| के समानुपाती और नोक दिशा बताती है।',
      physEn: 'Translating a free vector parallel to itself without changing length or direction leaves the vector completely unchanged—essential for placing tail-to-tail or head-to-tail.',
      physHi: 'मुक्त सदिश को बिना लंबाई या दिशा बदले समानांतर खिसकाने पर सदिश नहीं बदलता; इसी से शीर्ष-पुच्छ मिलान संभव होता है।',
      fx: [['Angle Between Vectors', 'दो सदिशों के बीच का कोण', '0° ≤ θ ≤ 180° (Always measured Tail-to-Tail or Head-to-Head)']],
      derivEn: 'If tail of B touches head of A and external angle is φ, extend A forward so tails coincide: true angle θ = 180° − φ.',
      derivHi: 'यदि B की पुच्छ A के शीर्ष से जुड़ी है और बाह्य कोण φ है, तो A को आगे बढ़ाने पर पुच्छ-पुच्छ कोण θ = 180° − φ मिलता है।',
      rulesEn: 'Never measure the angle between two vectors head-to-tail! Always slide one vector parallel until both tails meet.',
      rulesHi: 'दो सदिशों के बीच कोण कभी शीर्ष-पुच्छ स्थिति में न मापें; हमेशा दोनों की पुच्छ मिलाकर छोटा कोण (≤ 180°) लें।',
      trickEn: 'In an equilateral triangle ABC traversed cyclically (AB, BC, CA), every exterior tail-to-tail angle is 120°, NOT 60°!',
      trickHi: 'समबाहु त्रिभुज की चक्रीय भुजाओं AB, BC, CA के बीच सदिश कोण 60° नहीं बल्कि 120° होता है!',
      trapEn: 'Taking internal triangle angle 60° instead of 120° when vectors are arranged head-to-tail.',
      trapHi: 'शीर्ष-पुच्छ क्रम में जुड़े सदिशों के बीच आंतरिक कोण 60° ले लेना, जबकि सही कोण 180°−60° = 120° है।',
      qEn: '[JEE Main/Adv] Vectors A, B, C form a closed triangle cyclically with |A| = 3, |B| = 4, |C| = 5. Find the angle between (i) A and B, (ii) B and C, and (iii) C and A.',
      qHi: '[JEE Main/Adv] सदिश A, B, C चक्रीय रूप से बंद त्रिभुज बनाते हैं जहाँ |A|=3, |B|=4, |C|=5। (i) A व B, (ii) B व C, तथा (iii) C व A के बीच कोण ज्ञात करें।',
      sEn: '3-4-5 right triangle has internal angles 90° (between A,B), 37° (between A,C), 53° (between B,C). Since cyclic (head-to-tail), tail-to-tail angles are supplements: (i) 90°, (ii) 180° − 53° = 127°, (iii) 180° − 37° = 143°.',
      sHi: '3-4-5 त्रिभुज के आंतरिक कोण 90°, 53°, 37° हैं। चक्रीय होने से पुच्छ-पुच्छ कोण संपूरक होंगे: (i) 90°, (ii) 127°, (iii) 143°।'
    },
    {
      re: /Types of vectors/i,
      defEn: '<b>Key Vector Types:</b> Equal (same |A| & dir), Negative (−A, opposite dir), Collinear (θ = 0° or 180°), Coplanar (lie in one plane), Null/Zero (|0|=0, arbitrary dir), Unit Vector (â = A/|A|, dimensionless, |â|=1).',
      defHi: '<b>मुख्य प्रकार:</b> समान सदिश, ऋणात्मक सदिश (−A), संरेख (0° या 180°), समतलीय, शून्य सदिश (परिमाण 0), और एकांक सदिश (â = A/|A|, मात्रकहीन)।',
      physEn: 'Any three non-zero vectors whose sum is zero MUST be coplanar, and any two vectors are always coplanar.',
      physHi: 'कोई भी दो सदिश हमेशा समतलीय होते हैं, और यदि तीन सदिशों का योग शून्य हो तो वे तीनों अनिवार्यतः एक ही तल में होते हैं।',
      fx: [['Unit & Collinear', 'एकांक व संरेख सदिश', 'â = A / |A| ; Parallel: A = λB (λ > 0) ; Antiparallel: λ &lt; 0']],
      derivEn: 'Dividing vector A by its positive scalar magnitude |A| preserves direction while scaling length to 1: |A/|A|| = |A|/|A| = 1.',
      derivHi: 'सदिश A को उसके धनात्मक परिमाण |A| से भाग देने पर दिशा वही रहती है और परिमाण 1 हो जाता है।',
      rulesEn: 'A unit vector has NO units and NO dimensions—its sole job is to specify direction.',
      rulesHi: 'एकांक सदिश की कोई इकाई या विमा नहीं होती; यह केवल दिशा बताता है।',
      trickEn: 'Three vectors are coplanar iff their scalar triple product [A B C] = A·(B×C) = 0.',
      trickHi: 'तीन सदिश समतलीय होते हैं यदि और केवल यदि उनका अदिश त्रिक गुणनफल A·(B×C) = 0 हो।',
      trapEn: 'Assuming a unit vector has the same physical unit as the original vector.',
      trapHi: 'एकांक सदिश की इकाई मूल सदिश जैसी मान लेना—वास्तव में यह मात्रकहीन होता है।',
      qEn: '[JEE Adv] Find the value of p for which vectors A = 2î − ĵ + k̂, B = î + 2ĵ − 3k̂, and C = 3î + pĵ + 5k̂ are coplanar.',
      qHi: '[JEE Adv] p का वह मान ज्ञात करें जिसके लिए सदिश A = 2î − ĵ + k̂, B = î + 2ĵ − 3k̂ तथा C = 3î + pĵ + 5k̂ समतलीय हों।',
      sEn: 'Set det([2,−1,1; 1,2,−3; 3,p,5]) = 0 ⇒ 2(10+3p) + 1(5+9) + 1(p−6) = 0 ⇒ 20 + 6p + 14 + p − 6 = 0 ⇒ 7p = −28 ⇒ p = −4.',
      sHi: 'सारणिक A·(B×C) = 0 रखने पर 2(10+3p) + 1(14) + 1(p−6) = 0 ⇒ 7p + 28 = 0 ⇒ p = −4।'
    },
    {
      re: /Components of a vector in 2D|Scalar multiplication and vector addition by components/i,
      dgOverride: 'phys3_vec_i2d',
      defEn: '<b>2D Components:</b> Any vector A in the xy-plane is uniquely resolved as A = A_x î + A_y ĵ, where A_x = A cos θ and A_y = A sin θ (θ measured from +x axis).',
      defHi: '<b>2D घटक:</b> xy-तल में किसी सदिश A को A = A_x î + A_y ĵ लिखते हैं जहाँ A_x = A cos θ और A_y = A sin θ।',
      physEn: 'Component along a line is the perpendicular shadow (projection) of the vector on that axis; changing coordinate axes changes components, NOT the vector itself!',
      physHi: 'किसी अक्ष के अनुदिश घटक उस अक्ष पर सदिश की लंबवत छाया है; अक्ष घुमाने पर घटक बदलते हैं पर मूल सदिश वही रहता है!',
      fx: [['2D Magnitude & Angle', '2D परिमाण व कोण', '|A| = √(A_x² + A_y²) ; tan θ = A_y / A_x ; A_x = A cos θ, A_y = A sin θ']],
      derivEn: 'From the right triangle formed by A_x along x and A_y along y, Pythagoras gives |A|² = A_x² + A_y², and trigonometry gives cos θ = A_x/|A|, sin θ = A_y/|A|.',
      derivHi: 'समकोण त्रिभुज में पाइथागोरस प्रमेय से |A|² = A_x² + A_y² तथा त्रिकोणमिति से cos θ = A_x/|A| व sin θ = A_y/|A| प्राप्त होता है।',
      rulesEn: 'Always check the quadrant of (A_x, A_y) before writing θ = tan⁻¹(A_y/A_x), because tan⁻¹ returns only (−90°, +90°).',
      rulesHi: 'θ = tan⁻¹(A_y/A_x) लिखने से पहले (A_x, A_y) का चतुर्थांश अवश्य जाँचें।',
      trickEn: 'Component adjacent to θ gets cos θ; component opposite to θ gets sin θ.',
      trickHi: 'कोण θ से सटे घटक में cos θ और सामने वाले घटक में sin θ आता है।',
      trapEn: 'Writing A_x = A cos θ blindly even when θ is given with the y-axis instead of the x-axis!',
      trapHi: 'यदि कोण θ y-अक्ष से दिया हो तब भी आँख मूँदकर A_x = A cos θ लिख देना।',
      qEn: '[JEE Adv] If coordinate axes are rotated counterclockwise by 30° in the xy-plane, find the new components of A = 4î + 2√3 ĵ.',
      qHi: '[JEE Adv] यदि xy-तल में निर्देशांक अक्षों को वामावर्त 30° घुमाया जाए, तो A = 4î + 2√3 ĵ के नए घटक ज्ञात करें।',
      sEn: 'A_x\' = A_x cos 30° + A_y sin 30° = 4(√3/2) + 2√3(1/2) = 3√3. A_y\' = −A_x sin 30° + A_y cos 30° = −4(1/2) + 2√3(√3/2) = −2 + 3 = 1. Check: (3√3)² + 1² = 28 = 4² + (2√3)².',
      sHi: 'A_x\' = 4(√3/2) + 2√3(1/2) = 3√3 तथा A_y\' = −4(1/2) + 2√3(√3/2) = 1। जाँच: (3√3)²+1² = 28।'
    },
    {
      re: /Unit vectors i, j and k|Vector components in three dimensions/i,
      has3D: true,
      d3Key: 'vector',
      defEn: '<b>Orthogonal Basis (î, ĵ, k̂):</b> Mutually perpendicular unit vectors along +x, +y, +z axes. In 3D, A = A_x î + A_y ĵ + A_z k̂.',
      defHi: '<b>लंबकोणीय एकांक सदिश (î, ĵ, k̂):</b> +x, +y, +z अक्षों के अनुदिश परस्पर लंबवत एकांक सदिश। 3D में A = A_x î + A_y ĵ + A_z k̂।',
      physEn: 'Direction cosines l = cos α = A_x/|A|, m = cos β = A_y/|A|, n = cos γ = A_z/|A| satisfy the fundamental identity l² + m² + n² = 1.',
      physHi: 'दिक्-कोज्याएँ l = cos α, m = cos β, n = cos γ हमेशा l² + m² + n² = 1 को संतुष्ट करती हैं।',
      fx: [['3D Vector & Direction Cosines', '3D परिमाण व दिक्-कोज्या', '|A| = √(A_x² + A_y² + A_z²) ; cos²α + cos²β + cos²γ = 1 ; sin²α + sin²β + sin²γ = 2']],
      derivEn: 'Applying Pythagoras twice in 3D cuboid: base diagonal = √(A_x² + A_y²), space diagonal |A| = √(A_x² + A_y² + A_z²). Dividing by |A|² yields cos²α + cos²β + cos²γ = 1.',
      derivHi: 'घनाभ में दो बार पाइथागोरस प्रमेय लगाने पर |A|² = A_x² + A_y² + A_z² मिलता है; |A|² से भाग देने पर cos²α + cos²β + cos²γ = 1 सिद्ध होता है।',
      rulesEn: 'î, ĵ, k̂ form a right-handed system: î × ĵ = k̂, ĵ × k̂ = î, k̂ × î = ĵ.',
      rulesHi: 'î, ĵ, k̂ दक्षिणावर्त तंत्र बनाते हैं: î × ĵ = k̂, ĵ × k̂ = î, k̂ × î = ĵ।',
      trickEn: 'If a vector makes equal angles with all three coordinate axes, then cos α = cos β = cos γ = ±1/√3 (angle ≈ 54.7°).',
      trickHi: 'यदि कोई सदिश तीनों अक्षों से समान कोण बनाए, तो प्रत्येक दिशा कोज्या ±1/√3 (कोण ≈ 54.7°) होती है।',
      trapEn: 'Assuming sin²α + sin²β + sin²γ = 1; in 3D it equals 2 (since Σ(1 − cos²α) = 3 − 1 = 2)!',
      trapHi: 'sin²α + sin²β + sin²γ = 1 मान लेना—वास्तव में इसका मान 3 − 1 = 2 होता है!',
      qEn: '[JEE Adv] A cube of side a has one corner at the origin and edges along +x, +y, +z. Find the angle between a body diagonal and a face diagonal passing through the origin.',
      qHi: '[JEE Adv] a भुजा वाले घन का एक कोना मूलबिंदु पर और भुजाएँ +x, +y, +z पर हैं। मूलबिंदु से गुजरने वाले काय-विकर्ण और फलक-विकर्ण के बीच कोण ज्ञात करें।',
      sEn: 'Body diagonal d₁ = a(î + ĵ + k̂), |d₁| = a√3. Face diagonal d₂ = a(î + ĵ), |d₂| = a√2. cos θ = (d₁·d₂)/(|d₁||d₂|) = 2a²/(a²√6) = √(2/3) ⇒ θ = cos⁻¹(√(2/3)) ≈ 35.26°.',
      sHi: 'काय-विकर्ण d₁ = a(î+ĵ+k̂) व फलक-विकर्ण d₂ = a(î+ĵ)। cos θ = 2/(√3·√2) = √(2/3) ⇒ θ = cos⁻¹(√(2/3))।'
    },
    {
      re: /Triangle law|Polygon law/i,
      dgOverride: 'phys3_vec_i2d',
      defEn: '<b>Triangle Law:</b> If two vectors A and B are represented in magnitude and direction by two sides of a triangle taken in the same order, their resultant R = A + B is the closing side in the opposite order. <b>Polygon Law:</b> Closing side of an open polygon gives sum of all vectors; closed polygon ⇒ sum = 0.',
      defHi: '<b>त्रिभुज नियम:</b> यदि दो सदिश A व B त्रिभुज की दो क्रमिक भुजाओं से दर्शाये जाएँ, तो विपरीत क्रम में तीसरी बंद भुजा परिणामी R = A + B देती है। <b>बहुभुज नियम:</b> बंद बहुभुज में सभी सदिशों का योग शून्य होता है।',
      physEn: 'Vector addition is commutative (A + B = B + A) and associative ((A + B) + C = A + (B + C)).',
      physHi: 'सदिश योग क्रमविनिमेय और साहचर्य दोनों नियमों का पालन करता है।',
      fx: [['Triangle Inequality', 'त्रिभुज असमिका', '||A| − |B|| ≤ |A + B| ≤ |A| + |B|']],
      derivEn: 'Place tail of B at head of A; closing vector from tail of A to head of B equals A + B. Dropping perpendicular from head of B onto A yields R² = (A + B cos θ)² + (B sin θ)² = A² + B² + 2AB cos θ.',
      derivHi: 'A के शीर्ष पर B की पुच्छ रखकर लंब डालने पर R² = (A + B cos θ)² + (B sin θ)² = A² + B² + 2AB cos θ प्राप्त होता है।',
      rulesEn: 'Three forces of magnitudes F₁, F₂, F₃ can be in equilibrium (form a closed triangle) ONLY if the sum of any two is ≥ the third.',
      rulesHi: 'तीन बल F₁, F₂, F₃ संतुलन में तभी हो सकते हैं जब किसी भी दो का योग तीसरे से बड़ा या बराबर हो।',
      trickEn: 'Sum of n equal vectors of magnitude F arranged at consecutive angles 2π/n (forming a regular n-gon) is ALWAYS zero!',
      trickHi: 'समबहुभुज की n क्रमिक भुजाओं के अनुदिश समान परिमाण के n सदिशों का योग हमेशा शून्य होता है!',
      trapEn: 'Checking if forces 2 N, 3 N, 7 N can give zero resultant—since 2 + 3 &lt; 7, they can NEVER give zero resultant!',
      trapHi: '2 N, 3 N, 7 N का योग शून्य संभव मान लेना; चूँकि 2 + 3 &lt; 7, इनका परिणामी कभी शून्य नहीं हो सकता!',
      qEn: '[JEE Adv / Olympiad] Eleven forces each of magnitude F act at a point toward the 11 vertices of a regular 12-gon (one vertex missing). Find the magnitude of their resultant.',
      qHi: '[JEE Adv / Olympiad] एक सम-द्वादशभुज (12-भुजा) के 11 शीर्षों की ओर एक बिंदु से F परिमाण के 11 बल लग रहे हैं (1 शीर्ष खाली है)। परिणामी बल का परिमाण ज्ञात करें।',
      sEn: 'By symmetry of a regular 12-gon, all 12 forces sum to 0: Σ₁¹¹ F_i + F₁₂ = 0 ⇒ |Σ₁¹¹ F_i| = |−F₁₂| = F (directed opposite to the missing vertex)!',
      sHi: 'सममिति से 12 बलों का कुल योग 0 होता है: Σ₁¹¹ F_i + F₁₂ = 0 ⇒ |परिणामी| = F (खाली शीर्ष के विपरीत दिशा में)!'
    },
    {
      re: /Parallelogram law|Subtraction and resultant/i,
      dgOverride: 'phys3_vec_i2d',
      defEn: '<b>Parallelogram Law:</b> If A and B act tail-to-tail at angle θ, the diagonal through their common tail is R = A + B, and the other diagonal is D = A − B.',
      defHi: '<b>समानांतर चतुर्भुज नियम:</b> यदि A व B एक ही बिंदु पर θ कोण पर हों, तो उभयनिष्ठ शीर्ष वाला विकर्ण R = A + B और दूसरा विकर्ण D = A − B दर्शाता है।',
      physEn: 'Resultant R always leans closer to the LARGER vector! When |A| = |B| = P, R = 2P cos(θ/2) bisects θ, and |A − B| = 2P sin(θ/2).',
      physHi: 'परिणामी R हमेशा बड़े सदिश की ओर अधिक झुका रहता है। यदि |A|=|B|=P हो, तो |A+B| = 2P cos(θ/2) और |A−B| = 2P sin(θ/2)।',
      fx: [['Resultant & Difference', 'योग व अंतर सूत्र', 'R = √(A² + B² + 2AB cos θ) ; tan α = B sin θ / (A + B cos θ) ; |A − B| = √(A² + B² − 2AB cos θ)']],
      derivEn: 'In parallelogram OACB with OA=A, OB=B, ∠AOB=θ, drop perpendicular CD onto OA extended: OD = A + B cos θ, CD = B sin θ ⇒ OC² = A² + B² + 2AB cos θ. For A − B, replace θ by (180° − θ), flipping +2AB cos θ to −2AB cos θ.',
      derivHi: 'समानांतर चतुर्भुज OACB में लंब CD डालने पर OC² = (A + B cos θ)² + (B sin θ)² = A² + B² + 2AB cos θ। अंतर के लिए θ को 180°−θ रखने पर −2AB cos θ मिलता है।',
      rulesEn: 'α is the angle that R makes with vector A; notice A sits alone in the denominator (A + B cos θ).',
      rulesHi: 'α, R का सदिश A के साथ बना कोण है; ध्यान रहे हर में A अकेला (A + B cos θ) रहता है।',
      trickEn: 'If |â + b̂| = 1 for two unit vectors, then θ = 120° and |â − b̂| = √3! Also R² + D² = 2(A² + B²).',
      trickHi: 'यदि दो एकांक सदिशों के लिए |â + b̂| = 1 हो, तो θ = 120° और |â − b̂| = √3 होगा! साथ ही R² + D² = 2(A² + B²)।',
      trapEn: 'Swapping A and B in tan α = B sin θ / (A + B cos θ) and reporting the angle with B instead of A.',
      trapHi: 'tan α के सूत्र में A और B बदलकर कोण गलत अक्ष से बता देना।',
      qEn: '[JEE Adv] Two forces P and Q have resultant R. If Q is doubled, the new resultant is perpendicular to P. Find the magnitude of R in terms of P and Q.',
      qHi: '[JEE Adv] दो बलों P व Q का परिणामी R है। यदि Q को दोगुना कर दिया जाए तो नया परिणामी P के लंबवत हो जाता है। R का मान P व Q के पदों में ज्ञात करें।',
      sEn: 'New resultant ⊥ P ⇒ P + 2Q cos θ = 0 ⇒ cos θ = −P/(2Q). Then R² = P² + Q² + 2PQ(−P/(2Q)) = P² + Q² − P² = Q² ⇒ R = Q!',
      sHi: 'नया परिणामी ⊥ P ⇒ P + 2Q cos θ = 0 ⇒ cos θ = −P/(2Q)। अतः R² = P² + Q² + 2PQ(−P/2Q) = Q² ⇒ R = Q!'
    },
    {
      re: /Resolution of vectors and equilibrium/i,
      dgOverride: 'phys3_vec_i2d',
      defEn: '<b>Equilibrium of Concurrent Forces:</b> A body is in translational equilibrium iff ΣF = 0, i.e., ΣF_x = 0, ΣF_y = 0, ΣF_z = 0. <b>Lami’s Theorem:</b> For 3 coplanar forces in equilibrium, F₁/sin α = F₂/sin β = F₃/sin γ.',
      defHi: '<b>संतुलन की शर्त:</b> कोई पिंड स्थानांतरीय संतुलन में तभी होगा जब ΣF_x = 0, ΣF_y = 0, ΣF_z = 0। <b>लामि का प्रमेय:</b> तीन समतलीय बलों के संतुलन में F₁/sin α = F₂/sin β = F₃/sin γ।',
      physEn: 'Resolving forces along two perpendicular axes (e.g., along and perpendicular to an inclined plane) converts 2D vector equations into simple 1D scalar equations.',
      physHi: 'बलों को दो लंबवत अक्षों (जैसे आनत तल के अनुदिश व लंबवत) में वियोजित करने से 2D सदिश समीकरण सरल 1D समीकरण बन जाते हैं।',
      fx: [['Equilibrium & Lami', 'संतुलन व लामि प्रमेय', 'ΣF_x = 0, ΣF_y = 0 ; F₁/sin α = F₂/sin β = F₃/sin γ']],
      derivEn: 'Arranging 3 equilibrium forces head-to-tail forms a closed triangle with internal angles (180°−α), (180°−β), (180°−γ). Sine rule gives F₁/sin(180°−α) = F₂/sin(180°−β) = F₃/sin(180°−γ).',
      derivHi: 'तीन संतुलित बलों को त्रिभुज रूप में रखने पर ज्या नियम से F₁/sin α = F₂/sin β = F₃/sin γ सिद्ध होता है।',
      rulesEn: 'Lami’s theorem applies ONLY to exactly THREE coplanar, concurrent forces in equilibrium.',
      rulesHi: 'लामि प्रमेय केवल ठीक तीन समतलीय व संगामी बलों के संतुलन पर ही लागू होता है।',
      trickEn: 'When a force F acts on a wedge of angle θ, choose axes parallel and perpendicular to the incline so Normal reaction N sits along one axis only!',
      trickHi: 'आनत तल पर अक्ष तल के समानांतर व लंबवत चुनने से अभिलंब प्रतिक्रिया N केवल एक अक्ष पर आती है।',
      trapEn: 'Applying Lami’s theorem when 4 forces act or when forces are not concurrent.',
      trapHi: '4 बलों या असंगामी बलों पर लामि प्रमेय लगा देना।',
      qEn: '[JEE Adv] A uniform sphere of weight W rests between two smooth planes inclined at 30° and 60° to the horizontal. Find the normal reactions N₁ (on 30° plane) and N₂ (on 60° plane).',
      qHi: '[JEE Adv] W भार का एक चिकना गोला क्षैतिज से 30° व 60° झुके दो समतलों के बीच टिका है। दोनों समतलों पर अभिलंब प्रतिक्रियाएँ N₁ व N₂ ज्ञात करें।',
      sEn: 'N₁ is 30° from vertical, N₂ is 60° from vertical, angle between N₁ and N₂ is 90°. By Lami: N₁/sin(120°) = N₂/sin(150°) = W/sin(90°) ⇒ N₁ = W√3/2, N₂ = W/2.',
      sHi: 'N₁ ऊर्ध्वाधर से 30° और N₂ 60° पर है; दोनों के बीच कोण 90° है। लामि प्रमेय से N₁ = W sin 60° = W√3/2 व N₂ = W sin 30° = W/2।'
    },
    {
      re: /Scalar or dot product|Geometrical meaning and projection of dot product/i,
      dgOverride: 'phys3_vec_i2d',
      defEn: '<b>Dot Product:</b> A · B = |A||B| cos θ = A_x B_x + A_y B_y + A_z B_z (a SCALAR). <b>Projection of A on B:</b> A_∥ = (A · B) / |B| = A · b̂.',
      defHi: '<b>अदिश गुणनफल:</b> A · B = |A||B| cos θ = A_x B_x + A_y B_y + A_z B_z। <b>B पर A का प्रक्षेप:</b> (A · B)/|B| = A · b̂।',
      physEn: 'Dot product measures how much two vectors align—work done W = F · d is maximum when F ∥ d and zero when F ⊥ d!',
      physHi: 'अदिश गुणनफल दो सदिशों के संरेखण की माप है—कार्य W = F · d तब शून्य होता है जब बल विस्थापन के लंबवत हो!',
      fx: [['Dot Product & Projection', 'अदिश गुणनफल व प्रक्षेप', 'A·B = AB cos θ = A_x B_x + A_y B_y + A_z B_z ; Proj_B(A) = (A·B)/|B| ; A ⊥ B ⇔ A·B = 0']],
      derivEn: 'Expand (A_x î + A_y ĵ + A_z k̂)·(B_x î + B_y ĵ + B_z k̂) using î·î = ĵ·ĵ = k̂·k̂ = 1 and î·ĵ = ĵ·k̂ = k̂·î = 0 to get A_x B_x + A_y B_y + A_z B_z.',
      derivHi: 'î·î = 1 तथा î·ĵ = 0 का उपयोग कर प्रसार करने पर A_x B_x + A_y B_y + A_z B_z प्राप्त होता है।',
      rulesEn: 'Dot product is commutative (A·B = B·A) and distributive, and A·A = |A|².',
      rulesHi: 'अदिश गुणनफल क्रमविनिमेय व बंटनशील है, तथा A·A = |A|²।',
      trickEn: 'To decompose vector A parallel and perpendicular to B: A_∥ = ((A·B)/|B|²)B and A_⊥ = A − A_∥.',
      trickHi: 'सदिश A को B के समानांतर व लंबवत भागों में बाँटने के लिए: A_∥ = ((A·B)/|B|²)B और A_⊥ = A − A_∥।',
      trapEn: 'Writing vector projection as (A·B)/|B| instead of multiplying by unit vector b̂ = B/|B| when a vector is asked!',
      trapHi: 'जब सदिश प्रक्षेप पूछा जाए तो अदिश मान (A·B)/|B| ही लिख देना और दिशा b̂ न लगाना।',
      qEn: '[JEE Adv] Find the component of A = 2î + 3ĵ − k̂ perpendicular to B = î − ĵ + 2k̂.',
      qHi: '[JEE Adv] सदिश A = 2î + 3ĵ − k̂ का B = î − ĵ + 2k̂ के लंबवत सदिश घटक ज्ञात करें।',
      sEn: 'A·B = 2(1) + 3(−1) + (−1)(2) = −3; |B|² = 1 + 1 + 4 = 6. A_∥ = (−3/6)(î − ĵ + 2k̂) = −0.5î + 0.5ĵ − k̂. Therefore A_⊥ = A − A_∥ = 2.5î + 2.5ĵ + 0k̂.',
      sHi: 'A·B = −3, |B|² = 6 ⇒ A_∥ = −0.5(î−ĵ+2k̂)। अतः A_⊥ = A − A_∥ = 2.5î + 2.5ĵ।'
    },
    {
      re: /Vector or cross product|Geometrical meaning and direction of cross product|Vector triple product/i,
      has3D: true,
      d3Key: 'cross',
      defEn: '<b>Cross Product:</b> A × B = (|A||B| sin θ) n̂, where n̂ is perpendicular to both A and B by the Right-Hand Thumb Rule. <b>Triple Product:</b> A × (B × C) = (A · C)B − (A · B)C (BAC–CAB rule).',
      defHi: '<b>सदिश गुणनफल:</b> A × B = (|A||B| sin θ) n̂, जिसकी दिशा दाएँ हाथ के अंगूठे के नियम से मिलती है। <b>सदिश त्रिक गुणनफल:</b> A × (B × C) = (A·C)B − (A·B)C।',
      physEn: '|A × B| equals the area of the parallelogram with sides A and B (half of it is the triangle area); torque τ = r × F and L = r × p are axial vectors!',
      physHi: '|A × B| समानांतर चतुर्भुज का क्षेत्रफल दर्शाता है; बलाघूर्ण τ = r × F व कोणीय संवेग L = r × p इसी से परिभाषित होते हैं!',
      fx: [['Cross & BAC-CAB', 'सदिश गुणनफल', 'A×B = det([î,ĵ,k̂; A_x,A_y,A_z; B_x,B_y,B_z]) ; |A×B| = AB sin θ ; A×(B×C) = (A·C)B − (A·B)C']],
      derivEn: 'Using î×ĵ = k̂, ĵ×k̂ = î, k̂×î = ĵ and anti-commutativity (ĵ×î = −k̂), expanding A × B produces the 3×3 determinant.',
      derivHi: 'î×ĵ = k̂ आदि तथा प्रति-क्रमविनिमेयता (ĵ×î = −k̂) से प्रसार करने पर 3×3 सारणिक सूत्र प्राप्त होता है।',
      rulesEn: 'Cross product is ANTI-commutative: A × B = −(B × A) and NOT associative: (A × B) × C ≠ A × (B × C).',
      rulesHi: 'सदिश गुणनफल प्रति-क्रमविनिमेय है: A × B = −(B × A) और साहचर्य नहीं है।',
      trickEn: 'Area of triangle with vertices P, Q, R is ½ |(Q − P) × (R − P)|. Also |A × B|² + (A · B)² = A²B² (Lagrange identity).',
      trickHi: 'त्रिभुज PQR का क्षेत्रफल = ½ |(Q−P)×(R−P)|। तथा |A×B|² + (A·B)² = A²B²।',
      trapEn: 'Swapping order in r × F to F × r reverses torque direction! Always keep position vector r FIRST.',
      trapHi: 'τ = r × F में क्रम बदलकर F × r कर देना—इससे दिशा उलट जाती है!',
      qEn: '[JEE Adv] If |A × B| = √3 (A · B) and |A| = 2, |B| = 3, find |A + 2B|.',
      qHi: '[JEE Adv] यदि |A × B| = √3 (A · B) तथा |A| = 2, |B| = 3 हो, तो |A + 2B| ज्ञात करें।',
      sEn: 'AB sin θ = √3 AB cos θ ⇒ tan θ = √3 ⇒ θ = 60°. |A + 2B| = √(2² + 4(3²) + 2(2)(6) cos 60°) = √(4 + 36 + 12) = √52 = 2√13.',
      sHi: 'tan θ = √3 ⇒ θ = 60°। |A+2B| = √(4 + 36 + 24×0.5) = √52 = 2√13।'
    },
    {
      re: /Position, velocity and acceleration vectors|Motion in a plane: independent components|Motion in three dimensions/i,
      has3D: true,
      d3Key: 'projectile',
      defEn: '<b>2D/3D Kinematics:</b> r(t) = x(t)î + y(t)ĵ + z(t)k̂, instantaneous velocity v = dr/dt (always tangent to path), acceleration a = dv/dt = d²r/dt².',
      defHi: '<b>2D/3D गतिकी:</b> r(t) = x(t)î + y(t)ĵ + z(t)k̂, वेग v = dr/dt (हमेशा पथ की स्पर्शरेखा) और त्वरण a = dv/dt।',
      physEn: 'Motions along mutually perpendicular x, y, z axes are completely INDEPENDENT—linked ONLY by the common time variable t!',
      physHi: 'परस्पर लंबवत x, y, z अक्षों के अनुदिश गतियाँ पूर्णतः स्वतंत्र होती हैं—इन्हें केवल समय t जोड़ता है!',
      fx: [['Vector Kinematics', 'सदिश गतिकी समीकरण', 'r = r₀ + ut + ½at² ; v = u + at ; v² − u² = 2 a·Δr']],
      derivEn: 'Differentiating r = xî + yĵ + zk̂ w.r.t. t gives v = (dx/dt)î + (dy/dt)ĵ + (dz/dt)k̂, and differentiating once more gives a = a_x î + a_y ĵ + a_z k̂.',
      derivHi: 'r(t) का t के सापेक्ष अवकलन करने पर v व पुनः अवकलन करने पर त्वरण के घटक प्राप्त होते हैं।',
      rulesEn: 'Constant acceleration in 2D/3D produces a straight line (if u ∥ a) or a parabola (if u not ∥ a).',
      rulesHi: 'नियत त्वरण से गति सीधी रेखा (यदि u ∥ a) या परवलय (यदि u ∦ a) होती है।',
      trickEn: 'Eliminate t between x(t) and y(t) to directly obtain the trajectory equation y(x)!',
      trickHi: 'x(t) व y(t) से t को विलोपित करने पर सीधे पथ का समीकरण y(x) मिलता है।',
      trapEn: 'Assuming zero velocity means zero acceleration, or constant speed means zero acceleration (in 2D/3D, direction change gives centripetal acceleration!).',
      trapHi: 'नियत चाल होने पर त्वरण शून्य मान लेना—दिशा बदलने से भी त्वरण उत्पन्न होता है!',
      qEn: '[JEE Adv] A particle moves in xy-plane with r(t) = (2t)î + (4t − 2t²)ĵ (SI). Find (i) equation of trajectory, (ii) time when velocity is perpendicular to acceleration.',
      qHi: '[JEE Adv] एक कण r(t) = (2t)î + (4t − 2t²)ĵ (SI) से चलता है। (i) पथ का समीकरण तथा (ii) वह समय ज्ञात करें जब वेग, त्वरण के लंबवत हो।',
      sEn: '(i) t = x/2 ⇒ y = 4(x/2) − 2(x/2)² = 2x − x²/2 (parabola). (ii) v = 2î + (4 − 4t)ĵ, a = −4ĵ. v·a = 0 ⇒ −4(4 − 4t) = 0 ⇒ t = 1 s.',
      sHi: '(i) t = x/2 रखने पर y = 2x − x²/2। (ii) v = 2î + (4−4t)ĵ, a = −4ĵ; v·a = 0 से t = 1 s।'
    },
    {
      re: /Projectile motion and launch components|Oblique projection/i,
      dgOverride: 'phys3_proj_i2d',
      defEn: '<b>Oblique Projectile:</b> Particle projected at speed u and angle θ with horizontal under uniform gravity g downward: u_x = u cos θ (constant), u_y = u sin θ, a_x = 0, a_y = −g.',
      defHi: '<b>तिर्यक प्रक्षेप्य गति:</b> क्षैतिज से θ कोण पर u वेग से फेंका गया कण जहाँ u_x = u cos θ (नियत), u_y = u sin θ, a_x = 0, a_y = −g।',
      physEn: 'Because there is zero horizontal acceleration, horizontal velocity remains u cos θ throughout; at the highest point, vertical velocity v_y = 0 so speed is minimum = u cos θ!',
      physHi: 'क्षैतिज त्वरण शून्य होने से क्षैतिज वेग सदैव u cos θ रहता है; उच्चतम बिंदु पर v_y = 0 होने से न्यूनतम चाल u cos θ होती है!',
      fx: [['Launch & Peak', 'प्रक्षेपण व शीर्ष बिंदु', 'v_x = u cos θ ; v_y = u sin θ − gt ; v_peak = u cos θ ; Δp_total = 2mu sin θ (down)']],
      derivEn: 'Resolve initial velocity u into horizontal u_x = u cos θ and vertical u_y = u sin θ. Apply 1D equations independently along x and y.',
      derivHi: 'प्रारंभिक वेग u को x व y घटकों में बाँटकर दोनों अक्षों पर स्वतंत्र 1D समीकरण लगाएँ।',
      rulesEn: 'Valid when air resistance is neglected, g is constant, and Earth curvature is negligible.',
      rulesHi: 'वायु प्रतिरोध नगण्य व g नियत होने पर लागू।',
      trickEn: 'Momentum change from launch to peak is mu sin θ downward; from launch to landing is 2mu sin θ downward!',
      trickHi: 'प्रक्षेपण से शीर्ष तक संवेग परिवर्तन mu sin θ (नीचे) और पूर्ण उड़ान में 2mu sin θ (नीचे) होता है!',
      trapEn: 'Saying velocity at the highest point is zero—only v_y is zero, v_x = u cos θ is still non-zero!',
      trapHi: 'शीर्ष बिंदु पर वेग शून्य मान लेना—केवल v_y शून्य होता है, v_x = u cos θ बना रहता है!',
      qEn: '[JEE Adv] A projectile is launched at speed u and angle θ. Find the time t when its velocity vector becomes perpendicular to its initial velocity vector u.',
      qHi: '[JEE Adv] एक प्रक्षेप्य को θ कोण व u वेग से फेंका गया। वह समय t ज्ञात करें जब उसका वेग प्रारंभिक वेग u के लंबवत हो जाए।',
      sEn: 'u = (u cos θ)î + (u sin θ)ĵ; v(t) = (u cos θ)î + (u sin θ − gt)ĵ. u · v = 0 ⇒ u² cos²θ + u² sin²θ − ugt sin θ = 0 ⇒ u² = ugt sin θ ⇒ t = u / (g sin θ). (Possible only if sin θ ≥ u/(gT) ⇒ θ ≥ 45° for ground-to-ground!)',
      sHi: 'u·v = 0 रखने पर u²(cos²θ + sin²θ) − ugt sin θ = 0 ⇒ t = u/(g sin θ) (यह उड़ान काल 2u sin θ/g से कम तभी होगा जब θ ≥ 45°)।'
    },
    {
      re: /Equation of trajectory/i,
      dgOverride: 'phys3_proj_i2d',
      defEn: '<b>Trajectory Equation:</b> Path y(x) = x tan θ − g x² / (2 u² cos²θ) = x tan θ (1 − x / R), a downward-opening parabola.',
      defHi: '<b>प्रक्षेप पथ समीकरण:</b> y(x) = x tan θ − g x² / (2 u² cos²θ) = x tan θ (1 − x / R), जो नीचे की ओर खुलने वाला परवलय है।',
      physEn: 'The second form y = x tan θ (1 − x/R) directly links height y, horizontal position x, launch angle θ, and total Range R without needing u or g!',
      physHi: 'दूसरा रूप y = x tan θ (1 − x/R) बिना u या g के सीधे y, x, θ और परास R को जोड़ता है!',
      fx: [['Trajectory Forms', 'पथ के दोनों रूप', 'y = x tan θ − gx²/(2u² cos²θ) ; y = x tan θ (1 − x/R)']],
      derivEn: 'x = (u cos θ)t ⇒ t = x/(u cos θ). Substitute into y = (u sin θ)t − ½gt² to get y = x tan θ − gx²/(2u² cos²θ). Factor x tan θ and use R = u² sin 2θ / g to get y = x tan θ (1 − x/R).',
      derivHi: 'x = (u cos θ)t से t = x/(u cos θ) को y = (u sin θ)t − ½gt² में रखने पर पथ समीकरण प्राप्त होता है।',
      rulesEn: 'At any height y &lt; H_max, solving the quadratic in x gives TWO horizontal positions x₁ and x₂ where x₁ + x₂ = R!',
      rulesHi: 'किसी ऊँचाई y &lt; H_max पर x के दो मान x₁, x₂ मिलते हैं जहाँ x₁ + x₂ = R होता है!',
      trickEn: 'If a projectile just clears a wall of height h at distance a and lands at distance b past the wall, then R = a + b and tan θ = h(a + b)/(ab)!',
      trickHi: 'यदि प्रक्षेप्य दीवार (ऊँचाई h, दूरी a) को छूकर b आगे गिरे, तो R = a + b तथा tan θ = h(a + b)/(ab)!',
      trapEn: 'Forgetting cos²θ in the denominator of gx²/(2u² cos²θ).',
      trapHi: 'gx²/(2u² cos²θ) के हर में cos²θ वर्ग लगाना भूल जाना।',
      qEn: '[JEE Adv] A ball thrown from ground just clears two vertical poles of equal height h at distances 20 m and 60 m from the launch point. Find the total range R and launch angle θ if h = 15 m.',
      qHi: '[JEE Adv] ज़मीन से फेंकी गई गेंद प्रक्षेपण बिंदु से 20 m व 60 m दूर स्थित h = 15 m ऊँचाई के दो खंभों को ठीक पार करती है। कुल परास R व कोण θ ज्ञात करें।',
      sEn: 'By symmetry of parabola, x₁ + x₂ = R ⇒ R = 20 + 60 = 80 m. Use y = x tan θ (1 − x/R) at x = 20, y = 15: 15 = 20 tan θ (1 − 20/80) = 15 tan θ ⇒ tan θ = 1 ⇒ θ = 45°.',
      sHi: 'सममिति से R = x₁ + x₂ = 20 + 60 = 80 m। y = x tan θ (1 − x/R) में x=20, y=15 रखने पर 15 = 20 tan θ (3/4) ⇒ tan θ = 1 ⇒ θ = 45°।'
    },
    {
      re: /Time of flight, maximum height and range|Maximum range and complementary/i,
      dgOverride: 'phys3_proj_i2d',
      defEn: '<b>Key Metrics (Ground-to-Ground):</b> Time of flight T = 2u sin θ / g, Max Height H = u² sin²θ / (2g), Horizontal Range R = u² sin 2θ / g.',
      defHi: '<b>मुख्य सूत्र:</b> उड्डयन काल T = 2u sin θ / g, अधिकतम ऊँचाई H = u² sin²θ / (2g), क्षैतिज परास R = u² sin 2θ / g।',
      physEn: 'Range is maximum (R_max = u²/g) at θ = 45°, and complementary angles θ and (90° − θ) give the EXACT SAME Range R!',
      physHi: 'परास θ = 45° पर अधिकतम (u²/g) होता है, तथा पूरक कोणों θ व (90°−θ) के लिए परास समान रहता है!',
      fx: [['T, H, R Relations', 'T, H, R संबंध', 'T = 2u sin θ / g ; H = u² sin²θ / (2g) ; R = u² sin 2θ / g ; 4H / R = tan θ ; H = gT² / 8']],
      derivEn: 'At peak v_y = 0 ⇒ t_up = u sin θ / g ⇒ T = 2 t_up. Peak height H = u_y²/(2g). Range R = u_x · T = (u cos θ)(2u sin θ / g) = u² sin 2θ / g.',
      derivHi: 'शीर्ष पर v_y = 0 से t_up = u sin θ / g ⇒ T = 2t_up, H = u_y²/(2g) तथा R = u_x · T।',
      rulesEn: 'For complementary angles θ and 90°−θ with same u: R₁ = R₂, T₁/T₂ = tan θ, H₁/H₂ = tan²θ, and R = 4√(H₁H₂)!',
      rulesHi: 'पूरक कोणों के लिए R₁ = R₂, T₁/T₂ = tan θ, H₁/H₂ = tan²θ तथा R = 4√(H₁H₂)।',
      trickEn: 'Memorize 4H = R tan θ and H = gT²/8—these two shortcuts solve 50% of JEE Main projectile MCQs in 10 seconds!',
      trickHi: '4H = R tan θ और H = gT²/8 याद रखें—ये दो सूत्र आधे से अधिक JEE प्रश्नों को 10 सेकंड में हल कर देते हैं!',
      trapEn: 'Using T = 2u sin θ/g when landing height differs from launch height! Always use y = u_y t − ½gt² when levels differ.',
      trapHi: 'असमान ऊँचाई पर उतरते समय भी T = 2u sin θ/g लगा देना!',
      qEn: '[JEE Adv] A projectile has range R and time of flight T₁ when launched at θ, and the same range R with time of flight T₂ when launched at 90°−θ (same speed u). Prove that R = ½ g T₁ T₂.',
      qHi: '[JEE Adv] समान चाल u से θ व 90°−θ पर फेंके जाने पर उड्डयन काल क्रमशः T₁ व T₂ हैं और परास समान R है। सिद्ध करें R = ½ g T₁ T₂।',
      sEn: 'T₁ = 2u sin θ / g and T₂ = 2u cos θ / g. Product T₁T₂ = 4u² sin θ cos θ / g² = (2/g)(u² sin 2θ / g) = 2R/g ⇒ R = ½ g T₁ T₂.',
      sHi: 'T₁ = 2u sin θ/g व T₂ = 2u cos θ/g का गुणा करने पर T₁T₂ = 2R/g ⇒ R = ½ g T₁ T₂।'
    },
    {
      re: /Horizontal projection from a height|Projectile launched horizontally or vertically from a height/i,
      dgOverride: 'phys3_proj_i2d',
      defEn: '<b>Horizontal Projection from Height h:</b> Initial u_x = u, u_y = 0. Time to hit ground t = √(2h/g), Horizontal range R = u√(2h/g), Impact speed v = √(u² + 2gh).',
      defHi: '<b>h ऊँचाई से क्षैतिज प्रक्षेपण:</b> प्रारंभिक u_x = u, u_y = 0। जमीन तक समय t = √(2h/g), परास R = u√(2h/g), टकराते समय चाल v = √(u² + 2gh)।',
      physEn: 'Time to reach ground depends ONLY on height h and NOT on horizontal speed u—a bullet fired horizontally and one dropped simultaneously hit flat ground at the exact same instant!',
      physHi: 'जमीन पर गिरने का समय केवल ऊँचाई h पर निर्भर करता है, क्षैतिज चाल u पर नहीं!',
      fx: [['Tower Projection', 'मीनार से प्रक्षेपण', 't = √(2h/g) ; R = u√(2h/g) ; y = gx²/(2u²) ; tan β = √(2gh)/u']],
      derivEn: 'Along y (downward +): h = 0 + ½gt² ⇒ t = √(2h/g). Along x: R = ut = u√(2h/g). Vertical impact velocity v_y = gt = √(2gh), so v = √(u² + 2gh).',
      derivHi: 'ऊर्ध्वाधर नीचे की ओर h = ½gt² से t = √(2h/g), और क्षैतिज दूरी R = ut।',
      rulesEn: 'If projected at angle θ above/below horizontal from height h, solve −h = (u sin θ)t − ½gt² (above) or +h = (u sin θ)t + ½gt² (below).',
      rulesHi: 'यदि क्षैतिज से किसी कोण θ पर फेंका जाए तो ऊर्ध्वाधर समीकरण ±h = u_y t − ½gt² से समय t निकालें।',
      trickEn: 'For a staircase of steps (width b, height h), ball hits the nth step when nb ≤ u√(2nh/g) ⇒ n ≥ 2hu²/(gb²)!',
      trickHi: 'सीढ़ियों (चौड़ाई b, ऊँचाई h) पर गेंद nवीं सीढ़ी से टकराएगी यदि n ≥ 2hu²/(gb²)!',
      trapEn: 'Thinking faster horizontal throw takes longer to fall—time of fall is strictly √(2h/g)!',
      trapHi: 'तेज़ क्षैतिज वेग से गिरने में अधिक समय लगेगा ऐसा मान लेना—गिरने का समय केवल h पर निर्भर है!',
      qEn: '[JEE Adv] A ball rolls horizontally off the top of a staircase with speed u = 4 m/s. Each step is 0.2 m high and 0.4 m wide. Which step will the ball hit first? (g = 10 m/s²)',
      qHi: '[JEE Adv] एक गेंद 4 m/s की क्षैतिज चाल से सीढ़ियों के शीर्ष से लुढ़कती है। प्रत्येक सीढ़ी 0.2 m ऊँची और 0.4 m चौड़ी है। गेंद सबसे पहले किस सीढ़ी से टकराएगी? (g = 10 m/s²)',
      sEn: 'To clear n−1 steps horizontally while falling nh vertically: (n−1)b &lt; x(nh) ≤ nb. Here x = u√(2nh/g) = 4√(2n(0.2)/10) = 0.8√n. Set 0.8√n ≤ 0.4n ⇒ n ≥ 4. At n = 4: x = 1.6 m = 4×0.4 m (hits edge of 4th step!).',
      sHi: 'nवीं सीढ़ी के लिए x = u√(2nh/g) = 0.8√n ≤ 0.4n ⇒ √n ≥ 2 ⇒ n = 4 (चौथी सीढ़ी के किनारे से टकराएगी)।'
    },
    {
      re: /Relative velocity in two dimensions|Rain-man|Boat-river|Relative motion of projectiles/i,
      dgOverride: 'phys3_river_i2d',
      defEn: '<b>2D Relative Velocity:</b> v_AB = v_A − v_B (vectorially!). <b>River-Boat (width d):</b> Shortest time t_min = d / v_br (steer ⊥ bank, drift = v_r · t_min); Shortest path (zero drift, requires v_br > v_r): steer upstream at sin α = v_r / v_br, t = d / √(v_br² − v_r²).',
      defHi: '<b>2D सापेक्ष वेग:</b> v_AB = v_A − v_B। <b>नदी-नाव (चौड़ाई d):</b> न्यूनतम समय t_min = d/v_br (लंबवत खेना); शून्य बहाव (लघुत्तम पथ, v_br > v_r): धारा के विपरीत α कोण पर खेना जहाँ sin α = v_r/v_br।',
      physEn: 'Between two projectiles in mid-air, BOTH have acceleration g downward, so a_rel = g − g = 0! Thus relative velocity between two projectiles is CONSTANT and their relative path is a STRAIGHT LINE!',
      physHi: 'हवा में दो प्रक्षेप्यों का गुरुत्वीय त्वरण समान होने से सापेक्ष त्वरण a_rel = 0 होता है—अतः एक प्रक्षेप्य से देखने पर दूसरा सीधी रेखा में चलता दिखता है!',
      fx: [['River, Rain & Mid-air Collisions', 'नदी, वर्षा व प्रक्षेप्य सापेक्षता', 'v_AB = v_A − v_B ; t_min = d/v_br ; Zero drift: sin α = v_r/v_br ; v_rm = v_r − v_m ; a_rel(proj) = 0']],
      derivEn: 'For rain-man: v_r = −v_r ĵ, v_m = v_m î ⇒ v_rm = −v_m î − v_r ĵ; umbrella must point along −v_rm at tan θ = v_m / v_r with vertical.',
      derivHi: 'वर्षा-मनुष्य: v_rm = v_r − v_m = −v_m î − v_r ĵ; छाता ऊर्ध्वाधर से tan θ = v_m/v_r कोण पर आगे की ओर रखना होगा।',
      rulesEn: 'If v_br ≤ v_r, zero drift is IMPOSSIBLE; minimum drift is achieved when cos α = −v_br / v_r (upstream angle sin θ = v_br/v_r with bank).',
      rulesHi: 'यदि v_br ≤ v_r हो तो शून्य बहाव असंभव है; न्यूनतम बहाव के लिए sin θ = v_br/v_r (धारा के विपरीत)।',
      trickEn: 'For minimum distance between two moving ships/particles A & B: move into B’s rest frame (v_rel = v_A − v_B), drop perpendicular from B onto the line of v_rel!',
      trickHi: 'दो गतिमान कणों के बीच न्यूनतम दूरी के लिए B के सापेक्ष तंत्र में जाकर B से v_rel रेखा पर लंब डालें!',
      trapEn: 'Thinking steering perpendicular to the bank gives shortest path—it gives shortest TIME, while the river still drifts the boat downstream!',
      trapHi: 'नदी के लंबवत नाव चलाने से सबसे छोटा रास्ता मिलेगा ऐसा मान लेना—इससे समय न्यूनतम होता है, रास्ता नहीं!',
      qEn: '[JEE Adv] A river of width 400 m flows at 5 m/s. A boat has speed 4 m/s in still water. Find the minimum possible downstream drift while crossing the river.',
      qHi: '[JEE Adv] 400 m चौड़ी नदी 5 m/s से बह रही है। शांत जल में नाव की चाल 4 m/s है। नदी पार करते समय न्यूनतम संभव बहाव (drift) ज्ञात करें।',
      sEn: 'Since v_b (4) &lt; v_r (5), zero drift is impossible. Let boat steer at angle θ upstream from perpendicular: x = (5 − 4 sin θ) · 400/(4 cos θ) = 100(5 sec θ − 4 tan θ). Set dx/dθ = 0 ⇒ 5 sec θ tan θ − 4 sec²θ = 0 ⇒ sin θ = 4/5 ⇒ cos θ = 3/5. Minimum drift x_min = 100(5(5/3) − 4(4/3)) = 100(9/3) = 300 m!',
      sHi: 'यहाँ v_b &lt; v_r है। बहाव x = 100(5 sec θ − 4 tan θ); dx/dθ = 0 से sin θ = 4/5, cos θ = 3/5 ⇒ न्यूनतम बहाव x_min = 300 m!'
    },
    {
      re: /Uniform circular motion|Angular displacement and angular velocity/i,
      dgOverride: 'phys3_circ_i2d',
      defEn: '<b>Uniform Circular Motion (UCM):</b> Motion in a circle of radius r at constant speed v. Angular velocity ω = dθ/dt = 2π/T = 2πf, v = ωr, Centripetal acceleration a_c = v²/r = ω²r directed ALWAYS toward the center.',
      defHi: '<b>एकसमान वृत्तीय गति:</b> r त्रिज्या के वृत्त में नियत चाल v से गति। ω = dθ/dt = 2πf, v = ωr, अभिकेंद्रीय त्वरण a_c = v²/r = ω²r हमेशा केंद्र की ओर लगता है।',
      physEn: 'In UCM, speed is constant so tangential acceleration a_t = 0, yet velocity continuously changes direction—hence UCM is an ACCELERATED motion with |Δv| = 2v sin(Δθ/2)!',
      physHi: 'UCM में चाल नियत रहने पर भी वेग की दिशा लगातार बदलती है—अतः यह त्वरित गति है जहाँ |Δv| = 2v sin(Δθ/2)!',
      fx: [['UCM & Angular Relations', 'वृत्तीय गति सूत्र', 'v = ωr ; a_c = v²/r = ω²r ; v = ω × r ; |Δv| = 2v sin(θ/2) ; a_avg = |Δv|/Δt']],
      derivEn: 'In small time Δt, angle sweeps Δθ; velocity rotates by Δθ so |Δv| ≈ v Δθ = v ω Δt ⇒ a_c = lim |Δv|/Δt = v ω = v²/r = ω²r.',
      derivHi: 'अल्प समय Δt में कोण Δθ घूमने पर |Δv| ≈ v Δθ ⇒ a_c = v(dθ/dt) = vω = v²/r।',
      rulesEn: 'In UCM: v ⊥ r, a_c ⊥ v, and a_c is antiparallel to r (a_c = −ω² r⃗).',
      rulesHi: 'UCM में v ⊥ r, a_c ⊥ v तथा a_c त्रिज्या सदिश r के विपरीत (−ω² r⃗) होता है।',
      trickEn: 'Remember: Centripetal acceleration is NOT constant in UCM—its magnitude is constant, but its DIRECTION changes continuously!',
      trickHi: 'UCM में अभिकेंद्रीय त्वरण नियत सदिश नहीं है—परिमाण नियत है पर दिशा हर क्षण बदलती है!',
      trapEn: 'Thinking average acceleration over a semicircle is zero—it is |Δv|/Δt = 2v / (πr/v) = 2v²/(πr)!',
      trapHi: 'अर्धवृत्त में औसत त्वरण शून्य मान लेना—सही मान 2v²/(πr) होता है!',
      qEn: '[JEE Adv] A particle moves in a circle of radius R = 2 m with constant speed v = 4 m/s. Find the magnitude of its average acceleration as it sweeps an angle of 120°.',
      qHi: '[JEE Adv] एक कण R = 2 m त्रिज्या के वृत्त में 4 m/s की नियत चाल से चल रहा है। 120° कोण घूमने के दौरान इसके औसत त्वरण का परिमाण ज्ञात करें।',
      sEn: '|Δv| = 2v sin(120°/2) = 2(4) sin 60° = 4√3 m/s. Time Δt = (2πR/3)/v = (4π/3)/4 = π/3 s. Therefore |a_avg| = |Δv|/Δt = (4√3)/(π/3) = 12√3 / π m/s².',
      sHi: '|Δv| = 2v sin 60° = 4√3 m/s तथा Δt = (2πR/3)/v = π/3 s। अतः |a_avg| = 12√3 / π m/s²।'
    },
    {
      re: /Vector analysis of circular motion|Centripetal and tangential acceleration/i,
      dgOverride: 'phys3_circ_i2d',
      defEn: '<b>Non-Uniform Circular Motion:</b> Speed varies with time. Total acceleration a = a_c + a_t, where a_c = v²/r (radial inward, changes direction) and a_t = dv/dt = rα (tangential, changes speed).',
      defHi: '<b>असमान वृत्तीय गति:</b> जब चाल भी बदले। कुल त्वरण a = a_c + a_t जहाँ a_c = v²/r (दिशा बदलता है) और a_t = dv/dt = rα (चाल बदलता है)।',
      physEn: 'a_c and a_t are ALWAYS perpendicular (a_c · a_t = 0), so |a_net| = √(a_c² + a_t²) and angle φ with radius is tan φ = a_t / a_c!',
      physHi: 'a_c व a_t हमेशा लंबवत रहते हैं, अतः |a_net| = √(a_c² + a_t²) तथा त्रिज्या से कोण tan φ = a_t / a_c!',
      fx: [['Non-Uniform Circular', 'असमान वृत्तीय गति', 'a_c = v²/r ; a_t = dv/dt = rα ; a_net = √(a_c² + a_t²) ; a = α × r + ω × (ω × r)']],
      derivEn: 'Differentiate v = v t̂ w.r.t. t: a = (dv/dt) t̂ + v (dt̂/dt) = a_t t̂ + (v²/r) (−r̂) = a_t + a_c.',
      derivHi: 'v = v t̂ का अवकलन करने पर a = (dv/dt) t̂ + v(dt̂/dt) = a_t t̂ − (v²/r) r̂ प्राप्त होता है।',
      rulesEn: 'Radius of curvature at ANY point on a general curve is R_c = v² / a_⊥ (where a_⊥ is acceleration component perpendicular to velocity).',
      rulesHi: 'किसी भी वक्र के किसी बिंदु पर वक्रता त्रिज्या R_c = v² / a_⊥ होती है।',
      trickEn: 'In projectile motion, radius of curvature at the peak is R_peak = u² cos²θ / g (since v = u cos θ and a_⊥ = g)!',
      trickHi: 'प्रक्षेप्य के शीर्ष बिंदु पर वक्रता त्रिज्या R_peak = u² cos²θ / g होती है!',
      trapEn: 'Using a_net = v²/r when speed is changing (forgetting a_t = dv/dt)!',
      trapHi: 'चाल बदलते समय भी कुल त्वरण को केवल v²/r मान लेना (a_t भूल जाना)।',
      qEn: '[JEE Adv] A particle starts from rest on a circle of radius R = 2 m with constant tangential acceleration a_t = 1 m/s². Find the time when total acceleration makes an angle of 45° with the velocity vector.',
      qHi: '[JEE Adv] एक कण R = 2 m त्रिज्या के वृत्त पर विराम से नियत स्पर्शरेखीय त्वरण a_t = 1 m/s² से चलता है। वह समय ज्ञात करें जब कुल त्वरण, वेग से 45° का कोण बनाए।',
      sEn: 'Angle 45° with velocity (tangent) ⇒ a_c = a_t. Here v = a_t t = t, so a_c = v²/R = t²/2. Set t²/2 = 1 ⇒ t = √2 s.',
      sHi: 'वेग से 45° कोण का अर्थ है a_c = a_t। यहाँ v = t ⇒ a_c = t²/2 = 1 ⇒ t = √2 s।'
    },
    {
      re: /inclined plane/i,
      dgOverride: 'phys3_proj_i2d',
      defEn: '<b>Projectile on an Inclined Plane (inclination β):</b> Launched at angle α with the incline (speed u): u_∥ = u cos α, u_⊥ = u sin α, g_∥ = −g sin β (up incline), g_⊥ = −g cos β.',
      defHi: '<b>आनत तल पर प्रक्षेप्य (झुकाव β):</b> तल से α कोण पर प्रक्षेपण: u_∥ = u cos α, u_⊥ = u sin α, g_∥ = −g sin β, g_⊥ = −g cos β।',
      physEn: 'Rotating coordinate axes to align with the incline makes perpendicular motion a pure 1D problem with effective gravity g cos β!',
      physHi: 'अक्षों को आनत तल के अनुदिश व लंबवत घुमाने से लंबवत गति प्रभावी गुरुत्व g cos β के साथ सरल हो जाती है!',
      fx: [['Inclined Projectile', 'आनत तल प्रक्षेप्य', 'T = 2u sin α / (g cos β) ; R_up = u² [sin(2α + β) − sin β] / (g cos²β) ; R_max(up) = u² / [g(1 + sin β)]']],
      derivEn: 'Perpendicular displacement y\' = (u sin α)t − ½(g cos β)t² = 0 ⇒ T = 2u sin α / (g cos β). Along incline, x\' = (u cos α)T − ½(g sin β)T² simplifies to R_up.',
      derivHi: 'लंबवत विस्थापन y\' = 0 से T = 2u sin α / (g cos β), और तल के अनुदिश x\' से R_up प्राप्त होता है।',
      rulesEn: 'Maximum range UP the incline occurs when 2α + β = 90° (i.e., α = 45° − β/2), bisecting the angle between vertical and incline!',
      rulesHi: 'ऊपर की ओर अधिकतम परास तब मिलता है जब 2α + β = 90° (अर्थात् α = 45° − β/2)।',
      trickEn: 'For throwing DOWN the incline, just replace β with −β: R_max(down) = u² / [g(1 − sin β)]!',
      trickHi: 'नीचे की ओर प्रक्षेपण के लिए बस β को −β से बदल दें: R_max(down) = u² / [g(1 − sin β)]!',
      trapEn: 'Measuring α from horizontal instead of from the inclined plane in the formula T = 2u sin α / (g cos β).',
      trapHi: 'सूत्र में कोण α को आनत तल के बजाय क्षैतिज से माप लेना।',
      qEn: '[JEE Adv] A particle is projected up an incline of angle 30° with speed u = 20 m/s. Find the maximum possible range up the incline and the corresponding time of flight. (g = 10 m/s²)',
      qHi: '[JEE Adv] 30° आनत तल पर ऊपर की ओर u = 20 m/s से कण फेंका जाता है। अधिकतम परास और संगत उड्डयन काल ज्ञात करें। (g = 10 m/s²)',
      sEn: 'R_max = u² / [g(1 + sin 30°)] = 400 / [10(1.5)] = 80/3 ≈ 26.67 m. Optimal angle α = 45° − 30°/2 = 30° with incline ⇒ T = 2(20) sin 30° / (10 cos 30°) = 4/√3 ≈ 2.31 s.',
      sHi: 'R_max = 400 / [10(1 + 0.5)] = 80/3 ≈ 26.67 m। कोण α = 45° − 15° = 30° ⇒ T = 2(20)(0.5)/(10×√3/2) = 4/√3 s।'
    },
    {
      re: /Olympiad vector/i,
      dgOverride: 'phys3_proj_i2d',
      defEn: '<b>Olympiad Vector & Projectile Strategy:</b> Combine vector triangle geometry (v = u + gt and Δr = ut + ½gt²) with energy/envelope parabola or relative-frame invariants.',
      defHi: '<b>ओलंपियाड सदिश व प्रक्षेप्य रणनीति:</b> सदिश त्रिभुज (v = u + gt व Δr = ut + ½gt²) को सापेक्ष तंत्र व परिवेष्टक परवलय के साथ जोड़ना।',
      physEn: 'Because Δr = ut + ½gt² and v = u + gt form closed vector triangles, any problem about velocity turning by 90° or minimum speed between two projectiles collapses to pure geometry!',
      physHi: 'सदिश त्रिभुज विधि से प्रक्षेप्यों के बीच न्यूनतम दूरी या वेग के 90° घूमने जैसे कठिन सवाल शुद्ध ज्यामिति से हल हो जाते हैं!',
      fx: [['Vector Trajectory Identity', 'सदिश पथ प्रमेय', 'v = u + gt ; Δr = ut + ½gt² ; Envelope: y_max(x) = u²/(2g) − g x²/(2u²)']],
      derivEn: 'At constant speed u, maximizing y(x) = x tan θ − gx²(1 + tan²θ)/(2u²) over tan θ gives tan θ_opt = u²/(gx), yielding the safety parabola y = u²/(2g) − gx²/(2u²).',
      derivHi: 'नियत चाल u पर tan θ के सापेक्ष y(x) को अधिकतम करने पर परिवेष्टक (सुरक्षा) परवलय y = u²/(2g) − gx²/(2u²) प्राप्त होता है।',
      rulesEn: 'Any point inside the safety parabola can be hit by TWO launch angles; points on it by ONE; points outside cannot be reached at speed u.',
      rulesHi: 'सुरक्षा परवलय के अंदर के किसी भी बिंदु पर दो प्रक्षेपण कोणों से निशाना लगाया जा सकता है।',
      trickEn: 'In a vector triangle of u, gt, and v where v ⊥ u: Since u + gt = v and u ⊥ v, the vector triangle has hypotenuse gt, giving (gt)² = u² + v² ⇒ From v = u + gt and u·v = 0 ⇒ u·(u + gt) = 0 ⇒ |v|² = (gt)² − u².',
      trickHi: 'यदि v ⊥ u हो तो u + gt = v में gt कर्ण होता है, अतः (gt)² = u² + v² से v = √((gt)² − u²) तुरंत मिलता है!',
      trapEn: 'Applying brute-force x(t), y(t) algebra when a 2-line vector dot product (u·v = 0) or relative-frame perpendicular solves it instantly.',
      trapHi: 'जहाँ u·v = 0 या सापेक्ष तंत्र से 2 पंक्तियों में हल संभव हो, वहाँ लंबे x(t), y(t) समीकरणों में उलझ जाना।',
      qEn: '[IPhO / JEE Adv] A stone is thrown from ground at speed u = 20 m/s. Find the maximum area on the horizontal ground it can cover, and the maximum height of the safety envelope at x = 20 m. (g = 10 m/s²)',
      qHi: '[IPhO / JEE Adv] एक पत्थर को ज़मीन से u = 20 m/s से किसी भी दिशा में फेंका जा सकता है। क्षैतिज भूमि पर अधिकतम क्षेत्रफल और x = 20 m पर सुरक्षा परवलय की अधिकतम ऊँचाई ज्ञात करें। (g = 10 m/s²)',
      sEn: 'R_max = u²/g = 400/10 = 40 m ⇒ Area = π R_max² = 1600π m². Envelope height at x = 20 m: y_env = u²/(2g) − gx²/(2u²) = 20 − 10(400)/(800) = 15 m.',
      sHi: 'R_max = u²/g = 40 m ⇒ क्षेत्रफल = π(40)² = 1600π m²। x = 20 m पर सुरक्षा ऊँचाई = 20 − 5 = 15 m।'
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
      out += '<h3>1. ' + L('Introduction', 'Topic का परिचय (Introduction)') + '</h3><p>' + L('This topic covers <b>' + tEn + '</b> in full depth—from foundational 2D/3D vector intuition to JEE Advanced & Olympiad multi-concept mastery.', 'इस टॉपिक में <b>' + tHi + '</b> की पूरी अवधारणा—बुनियादी सदिश समझ से लेकर JEE Advanced व Olympiad स्तर के प्रश्नों तक—शामिल है।') + '</p>';
      out += '<h3>2. ' + L('Basic Concept — From Scratch', 'Basic Concept – बिल्कुल शुरुआत से') + '</h3>' + orig;
      out += '<div class="def-box"><b>📘 3. ' + L('Definition & Key Terms', 'Definition और महत्वपूर्ण Terms') + ':</b> ' + L(info.defEn, info.defHi) + '</div>';
      out += '<h3>4. ' + L('Physical Meaning — What Really Happens', 'Physical Meaning – असल में क्या हो रहा है') + '</h3><p>' + L(info.physEn, info.physHi) + '</p>';
      out += '<h3>5. ' + L('Types / Classification', 'सभी प्रकार (Types / Classification)') + '</h3><ul><li>' + L('Geometric, Component (î, ĵ, k̂), and Frame-Dependent cases in ' + title + '.', title + ' में ज्यामितीय, घटक (î, ĵ, k̂) और निर्देश-तंत्र आधारित प्रकार।') + '</li></ul>';
      out += '<h3>6. ' + L('All Necessary Formulas', 'सभी जरूरी Formulas') + '</h3><div class="fbox">' +
        info.fx.map(function (f) { return '<div class="frow"><div class="fl">' + L(f[0], f[1]) + '</div><div class="fx">' + f[2] + '</div></div>'; }).join('') + '</div>';
      out += '<h3>7. ' + L('Formula Derivation — Step by Step', 'Formula की Derivation – Step by Step') + '</h3><ol><li>' + L(info.derivEn, info.derivHi) + '</li></ol>';
      out += '<h3>8. ' + L('Rules & Conditions', 'सभी नियम और Conditions') + '</h3><ul><li>' + L(info.rulesEn, info.rulesHi) + '</li></ul>';
      out += '<h3>9. ' + L('2D Diagrams & Graphs', '2D Diagrams और Graphs') + '</h3><p>' + L('Use the interactive 2D simulator / labelled diagram below to adjust parameters and observe live vector & trajectory changes.', 'नीचे दिए गए इंटरैक्टिव 2D सिमुलेटर / आरेख में स्लाइडर चलाकर सदिश व पथ का बदलाव देखें।') + '</p><div class="slot-2d"></div>';
      if (use3D) {
        out += '<h3>10. ' + L('3D Model / Animation', '3D Model / Animation') + '</h3><p>' + L('Explore the interactive 3D spatial model below using the topic sliders.', 'नीचे दिए गए 3D मॉडल में स्लाइडर की मदद से त्रिविमीय दिशा व गति देखें।') + '</p><div class="slot-3d"></div>';
      }
      out += '<h3>11. ' + L('Solved Examples — Easy to Hard', 'Solved Examples – आसान से कठिन') + '</h3><article class="ex"><div class="exh"><b>' + L('Hard Solved Example', 'कठिन हल किया गया उदाहरण') + '</b><span class="pill">JEE Advanced / Olympiad</span></div><div class="exq">' + L(info.qEn, info.qHi) + '</div><div class="sol-l">' + L('Solution', 'हल') + '</div><div class="exa">' + L(info.sEn, info.sHi) + '</div></article>';
      out += '<h3>12. ' + L('Question Solving Methods', 'अलग-अलग Question Solving Methods') + '</h3><ol><li>' + L('Resolve into orthogonal components (x, y, z) or switch to the relative frame where acceleration vanishes (a_rel = 0).', 'लंबकोणीय घटकों (x, y, z) में वियोजित करें या उस सापेक्ष तंत्र में जाएँ जहाँ सापेक्ष त्वरण शून्य हो।') + '</li></ol>';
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
    if (/projectile|trajectory|range|inclined|horizontal projection|oblique|olympiad/i.test(t)) {
      l1En = 'A ball is projected at 20 m/s at 30° above horizontal (g = 10 m/s²). Find its time of flight and maximum height.'; l1Hi = '20 m/s से 30° पर फेंकी गेंद का उड्डयन काल व अधिकतम ऊँचाई ज्ञात करें। (g = 10 m/s²)'; l1sEn = 'T = 2(20)sin 30°/10 = 2 s; H = 400 sin²30°/20 = 5 m.'; l1sHi = 'T = 2(20)sin 30°/10 = 2 s; H = 400 sin²30°/20 = 5 m.';
      l2En = 'A projectile has range 80 m and max height 20 m. Find the launch angle θ.'; l2Hi = 'किसी प्रक्षेप्य का परास 80 m और अधिकतम ऊँचाई 20 m है। प्रक्षेपण कोण θ ज्ञात करें।'; l2sEn = 'tan θ = 4H/R = 80/80 = 1 ⇒ θ = 45°.'; l2sHi = 'tan θ = 4H/R = 80/80 = 1 ⇒ θ = 45°.';
      l3En = '[JEE Main] A ball is thrown from ground at speed u = 20√2 m/s at 45° above horizontal toward a vertical wall 30 m away. Find the height at which it strikes the wall and its velocity magnitude at impact. (g = 10 m/s²)'; l3Hi = '[JEE Main] ज़मीन से 20√2 m/s चाल व 45° कोण पर फेंकी गेंद 30 m दूर ऊर्ध्वाधर दीवार से टकराती है। टकराने की ऊँचाई और चाल ज्ञात करें। (g = 10 m/s²)'; l3sEn = 'R = u²/g = 800/10 = 80 m. y = x tan 45° (1 − x/R) = 30(1)(1 − 30/80) = 18.75 m. By energy: v = √(u² − 2gy) = √(800 − 375) = √425 ≈ 20.6 m/s.'; l3sHi = 'R = u²/g = 800/10 = 80 m. y = x tan 45° (1 − x/R) = 30(1)(1 − 30/80) = 18.75 m. By energy: v = √(u² − 2gy) = √(800 − 375) = √425 ≈ 20.6 m/s.';
      l5En = '[Olympiad / Irodov] Two particles are projected simultaneously from points A and B at horizontal separation d and heights h₁, h₂ with speeds u₁, u₂ at angles θ₁, θ₂. Find the minimum distance between them during flight if they are launched from the same level (h₁ = h₂) at speeds u₁ = u₂ = u with θ₁ = 60°, θ₂ = 30° toward each other.'; l5Hi = '[Olympiad / Irodov] क्षैतिज दूरी d पर स्थित दो बिंदुओं से दो कण समान चाल u से एक-दूसरे की ओर θ₁ = 60° व θ₂ = 30° कोण पर एक साथ फेंके जाते हैं। उड़ान के दौरान उनके बीच न्यूनतम दूरी ज्ञात करें।'; l5sEn = 'In relative frame a_rel = 0! v_rel,x = u cos 60° + u cos 30° = u(1+√3)/2; v_rel,y = u sin 60° − u sin 30° = u(√3−1)/2. Minimum distance d_min = d |sin α| where tan α = v_rel,y / v_rel,x = (√3−1)/(√3+1) = 2 − √3 ⇒ α = 15° ⇒ d_min = d sin 15° = d(√6 − √2)/4!'; l5sHi = 'In relative frame a_rel = 0! v_rel,x = u cos 60° + u cos 30° = u(1+√3)/2; v_rel,y = u sin 60° − u sin 30° = u(√3−1)/2. Minimum distance d_min = d |sin α| where tan α = v_rel,y / v_rel,x = (√3−1)/(√3+1) = 2 − √3 ⇒ α = 15° ⇒ d_min = d sin 15° = d(√6 − √2)/4!';
    }
    else {
      l1En = 'Find the angle between vectors A = î + ĵ and B = î − ĵ.'; l1Hi = 'सदिश A = î + ĵ और B = î − ĵ के बीच कोण ज्ञात करें।'; l1sEn = 'A·B = 1 − 1 = 0 ⇒ θ = 90°.'; l1sHi = 'A·B = 1 − 1 = 0 ⇒ θ = 90°.';
      l2En = 'If |A + B| = |A − B|, find the angle between A and B.'; l2Hi = 'यदि |A + B| = |A − B| हो तो A और B के बीच कोण ज्ञात करें।'; l2sEn = 'A² + B² + 2AB cos θ = A² + B² − 2AB cos θ ⇒ cos θ = 0 ⇒ θ = 90°.'; l2sHi = 'A² + B² + 2AB cos θ = A² + B² − 2AB cos θ ⇒ cos θ = 0 ⇒ θ = 90°.';
      l3En = '[JEE Main] A boat crosses a 300 m wide river flowing at 4 m/s. The boat’s speed in still water is 5 m/s. Find (i) minimum time to cross and drift in that case, and (ii) time to cross along the shortest path.'; l3Hi = '[JEE Main] 4 m/s से बहती 300 m चौड़ी नदी को 5 m/s चाल वाली नाव पार करती है। (i) न्यूनतम समय व बहाव, और (ii) लघुत्तम पथ से पार करने का समय ज्ञात करें।'; l3sEn = '(i) t_min = 300/5 = 60 s, drift = 4 × 60 = 240 m. (ii) Shortest path: v_net = √(5² − 4²) = 3 m/s ⇒ t = 300/3 = 100 s.'; l3sHi = '(i) t_min = 300/5 = 60 s, drift = 4 × 60 = 240 m. (ii) Shortest path: v_net = √(5² − 4²) = 3 m/s ⇒ t = 300/3 = 100 s.';
      l5En = '[Olympiad / Irodov] A particle moves along a circle of radius R with tangential acceleration a_t = k t (starting from rest at t = 0). Find the time t when the total acceleration vector makes an angle of 45° with the radius vector, and the total angle θ swept up to that instant.'; l5Hi = '[Olympiad / Irodov] R त्रिज्या के वृत्त पर विराम से स्पर्शरेखीय त्वरण a_t = kt से चलते कण का कुल त्वरण कब त्रिज्या से 45° कोण बनाएगा, और तब तक तय कोणीय विस्थापन θ ज्ञात करें।'; l5sEn = 'v = ∫kt dt = ½kt². a_c = v²/R = k²t⁴/(4R). Angle 45° with radius ⇒ a_t = a_c ⇒ kt = k²t⁴/(4R) ⇒ t = (4R/k)^{1/3}. θ = ∫(v/R)dt = kt³/(6R) = (2/3) rad!'; l5sHi = 'v = ∫kt dt = ½kt². a_c = v²/R = k²t⁴/(4R). Angle 45° with radius ⇒ a_t = a_c ⇒ kt = k²t⁴/(4R) ⇒ t = (4R/k)^{1/3}. θ = ∫(v/R)dt = kt³/(6R) = (2/3) rad!';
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
      d3: use3D ? (info.d3Key || 'vector') : null,
      cap: sec.cap || { en: tEn, hi: tHi },
      cap3: use3D ? (sec.cap3 || sec.cap || { en: tEn, hi: tHi }) : null,
      body: { en: buildBody(false), hi: buildBody(true) }
    };
  }

  var ch3 = CH.filter(function (c) { return c.id === 'physics-motion-in-a-plane'; })[0];
  if (ch3 && Array.isArray(ch3.sections)) {
    ch3.sections = ch3.sections.map(upgradeSection);
  }
})();
