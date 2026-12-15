// Part 21 Complete Upgrade: Class 11 Maths — Chapter 6: Permutations and Combinations (All 40 Topics)
(function () {
  'use strict';
  var STEP3B_M11 = [{"re": "fundamental principle|counting|factorial|permutation|npr|distinct|alike|repetition", "defEn": "<b>FPC & Permutations:</b> Multiplication rule counts sequential independent choices ($m\\times n$); addition rule counts mutually exclusive alternatives ($m+n$). Linear arrangements of $n$ distinct objects taken $r$ at a time: ${}^n P_r = \\frac{n!}{(n-r)!}$; with $p,q,r$ identical: $\\frac{n!}{p!q!r!}$.", "defHi": "<b>गणना का मूल सिद्धांत एवं क्रमचय:</b> क्रमागत स्वतंत्र विकल्पों के लिए गुणन नियम और परस्पर अपवर्जी विकल्पों के लिए योग नियम लगता है; ${}^n P_r = \\frac{n!}{(n-r)!}$।", "physEn": "String/tie method groups always-together items as 1 unit; gap method places never-together items in $(m+1)$ gaps around $m$ other items.", "physHi": "साथ-साथ रखने हेतु बंडल विधि तथा अलग-अलग रखने हेतु रिक्ति (Gap) विधि का प्रयोग होता है।", "rulesEn": "Circular permutations of $n$ distinct objects: $(n-1)!$ if clockwise/anticlockwise differ, and $\\frac{(n-1)!}{2}$ for necklaces/garlands.", "rulesHi": "वृत्ताकार क्रमचय $(n-1)!$ होते हैं, और माला/हार के लिए $\\frac{(n-1)!}{2}$।", "trickEn": "Derangements (no item in its own place): $D_n = n!\\sum_{k=0}^n \\frac{(-1)^k}{k!}$ ($D_3=2, D_4=9, D_5=44$).", "trickHi": "विस्थापन (Derangement) संख्या: $D_3=2, D_4=9, D_5=44$।"}, {"re": "combination|ncr|selection|divisibility|geometry|identical|multinomial|beggar|grouping", "defEn": "<b>Combinations & Distribution:</b> Selections of $r$ from $n$ distinct objects: ${}^n C_r = \\frac{n!}{r!(n-r)!}$, with ${}^n C_r = {}^n C_{n-r}$ and Pascal’s identity ${}^n C_r + {}^n C_{r-1} = {}^{n+1}C_r$.", "defHi": "<b>संचय एवं वितरण:</b> $n$ भिन्न वस्तुओं से $r$ के चयन की संख्या ${}^n C_r = \\frac{n!}{r!(n-r)!}$ है; पास्कल सर्वसमिका ${}^n C_r + {}^n C_{r-1} = {}^{n+1}C_r$।", "physEn": "Beggar’s/Stars-and-Bars method: $n$ identical items into $r$ distinct boxes $= {}^{n+r-1}C_{r-1}$ (non-negative) or ${}^{n-1}C_{r-1}$ (each $\\ge 1$). Dividing $mn$ distinct items into $m$ equal groups of $n$: $\\frac{(mn)!}{(n!)^m m!}$ (unlabelled) vs $\\frac{(mn)!}{(n!)^m}$ (labelled).", "physHi": "समान वस्तुओं का भिन्न पात्रों में वितरण: ${}^{n+r-1}C_{r-1}$ (शून्य सहित) तथा ${}^{n-1}C_{r-1}$ (प्रत्येक $\\ge 1$)।", "rulesEn": "In geometry counting (triangles/diagonals), subtract collinear triplets ${}^k C_3$ and beware of double-counting lines from collinear points.", "rulesHi": "ज्यामितीय गणना में संरेख बिंदुओं से बनने वाले अतिरिक्त संयोजन अवश्य घटाएँ।", "trickEn": "Exponent of prime $p$ in $n!$ is $\\sum_{k\\ge 1}\\lfloor n/p^k\\rfloor$ (Legendre’s formula).", "trickHi": "लेजेन्ड्रे सूत्र से $n!$ में अभाज्य $p$ की अधिकतम घात $\\sum \\lfloor n/p^k\\rfloor$ मिलती है।"}];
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
  DG['math_pnc_i2d'] = '<div class="i2d" data-i2d="pnc_count_2d"></div>';

  function cleanTitle(str) {
    return String(str || '').replace(/^\d+(?:\.\d+)*\.?\s*/, '').replace(/\s*—\s*अवधारणा$/, '').trim();
  }

  var BANK = [
    {
      re: /Counting principle|Addition principle|Factorials|Fundamental counting/i,
      dgOverride: 'math_pnc_i2d',
      defEn: '<b>Multiplication Principle (AND):</b> Independent sequential tasks in m and n ways happen in m × n ways. <b>Addition Principle (OR):</b> Mutually exclusive tasks happen in m + n ways. <b>Factorial:</b> n! = 1·2·…·n, 0! = 1.',
      defHi: '<b>गुणन सिद्धांत (तथा):</b> क्रमिक कार्य m×n विधियों से होते हैं। <b>योग सिद्धांत (या):</b> परस्पर अपवर्जी कार्य m+n विधियों से होते हैं। <b>क्रमगुणित:</b> n! = 1·2·…·n, 0! = 1।',
      physEn: 'Exponent of prime p in n! (Legendre’s Formula): E_p(n!) = ⌊n/p⌋ + ⌊n/p²⌋ + ⌊n/p³⌋ + … — used to count trailing zeros in n! via E₅(n!)!',
      physHi: 'लेजेन्ड्रे सूत्र: n! में अभाज्य p की अधिकतम घात E_p(n!) = ⌊n/p⌋ + ⌊n/p²⌋ + … होती है!',
      fx: [['Counting & Legendre Formula', 'गणना व लेजेन्ड्रे सूत्र', 'AND ⇒ m×n ; OR ⇒ m+n ; n! = n(n−1)! ; E_p(n!) = Σ ⌊n/p^k⌋']],
      derivEn: '0! = 1 follows from the recurrence n! = n·(n−1)! at n = 1: 1! = 1·0! ⇒ 0! = 1 (and there is 1 empty permutation of 0 objects).',
      derivHi: '1! = 1·0! से 0! = 1 सिद्ध होता है। लेजेन्ड्रे सूत्र p, p², p³,… के गुणजों की गिनती से आता है।',
      rulesEn: 'Break complex counting into mutually exclusive cases (Addition Principle) ONLY when cases have ZERO overlap!',
      rulesHi: 'योग सिद्धांत लगाने से पहले सुनिश्चित करें कि सभी स्थितियाँ परस्पर अपवर्जी (अतिव्यापन रहित) हों!',
      trickEn: 'Trailing zeros in 1000!: ⌊1000/5⌋ + ⌊1000/25⌋ + ⌊1000/125⌋ + ⌊1000/625⌋ = 200 + 40 + 8 + 1 = 249!',
      trickHi: 'n! के अंत में शून्यों की संख्या सीधे E₅(n!) से मिलती है (1000! में 249 शून्य)!',
      trapEn: 'Double-counting overlapping OR cases instead of subtracting A ∩ B!',
      trapHi: 'परस्पर अतिव्यापी स्थितियों को सीधे जोड़कर दोहरी गिनती कर देना!',
      qEn: '[JEE Adv / IOQM] Find the number of trailing zeros in 125! and the highest power of 12 dividing 50!.',
      qHi: '[JEE Adv / IOQM] 125! के अंत में शून्यों की संख्या तथा 50! को विभाजित करने वाली 12 की अधिकतम घात ज्ञात करें।',
      sEn: 'Zeros in 125!: E₅(125!) = 25 + 5 + 1 = 31. For 12 = 2² × 3: E₂(50!) = 25 + 12 + 6 + 3 + 1 = 47 ⇒ ⌊47/2⌋ = 23 pairs of 2²; E₃(50!) = 16 + 5 + 1 = 22. Limiting factor is min(23, 22) = 22!',
      sHi: 'E₅(125!) = 25+5+1 = 31। 12 = 2²×3 के लिए E₂(50!) = 47 ⇒ ⌊47/2⌋ = 23 और E₃(50!) = 22 ⇒ अधिकतम घात = 22।'
    },
    {
      re: /Permutations|r-permutations|Repeated and circular|Repeated objects, blocks and gaps|Circular permutations|Necklace and bracelet|Digit formation|Rank of a word|Dictionary order|Restricted permutations|Worked example — Arrangement/i,
      dgOverride: 'math_pnc_i2d',
      defEn: '<b>ⁿP_r:</b> n!/(n−r)!. <b>Identical Objects:</b> n! / (p₁! p₂! … p_k!). <b>Circular Permutation:</b> (n−1)! (clockwise ≠ anticlockwise); <b>Necklace/Garland:</b> (n−1)!/2.',
      defHi: '<b>ⁿP_r:</b> n!/(n−r)!। <b>समान वस्तुएँ:</b> n!/(p₁!p₂!…)। <b>वृत्तीय क्रमचय:</b> (n−1)!; <b>हार/माला:</b> (n−1)!/2।',
      physEn: 'Gap Method: To keep k items separated among n others, arrange the n others first, creating (n + 1) gaps, then place the k items in ⁿ⁺¹C_k · k! ways!',
      physHi: 'अंतराल विधि (Gap Method): k वस्तुओं को अलग रखने हेतु पहले शेष n को सजाएँ, फिर (n+1) अंतरालों में k को रखें!',
      fx: [['Permutations, Circular & Repetition', 'क्रमचय व वृत्तीय सूत्र', 'ⁿP_r = n!/(n−r)! ; P_rep = n!/(p₁!p₂!…) ; Circular = (n−1)! ; Necklace = (n−1)!/2']],
      derivEn: 'In a circle of n seats, every arrangement has n identical rotations, so n! linear arrangements collapse to n!/n = (n−1)! circular ones.',
      derivHi: 'वृत्त में प्रत्येक विन्यास के n घूर्णन समान होते हैं, अतः वृत्तीय क्रमचय = n!/n = (n−1)!।',
      rulesEn: 'In digit problems with 0: NEVER place 0 in the leading (leftmost) position! For divisibility by 4, check last 2 digits; by 3/9, check digit sum!',
      rulesHi: 'अंक निर्माण में 0 को कभी सबसे बाएँ स्थान पर न रखें! 4 से विभाज्यता के लिए अंतिम 2 अंक देखें!',
      trickEn: 'Dictionary Rank shortcut: Write letters of word in alphabetical order, count smaller unused letters to the right of each position, multiply by (k)! and add 1!',
      trickHi: 'शब्दकोश क्रम (Rank) ट्रिक: प्रत्येक अक्षर के दाएँ उससे छोटे अक्षरों की संख्या गिनकर क्रमशः (n−1)!, (n−2)!… से गुणा करें और अंत में 1 जोड़ें!',
      trapEn: 'Applying (n−1)! circular formula AFTER fixing a gap—once ANY object is placed on a circle, symmetry breaks and remaining spots behave linearly!',
      trapHi: 'वृत्त पर पहला समूह रखने के बाद भी बाकी वस्तुओं पर (n−1)! लगा देना—एक संदर्भ तय होते ही शेष स्थान रैखिक हो जाते हैं!',
      qEn: '[JEE Adv] Find the dictionary rank of the word "MOTHER" and the number of 5-digit numbers divisible by 3 formed using {0,1,2,3,4,5} without repetition.',
      qHi: '[JEE Adv] "MOTHER" शब्द का शब्दकोश क्रमांक तथा {0,1,2,3,4,5} से बिना पुनरावृत्ति 3 से विभाज्य 5-अंकीय संख्याओं की गिनती ज्ञात करें।',
      sEn: 'Rank of MOTHER (alphabetical: E, H, M, O, R, T): M(2×5!) + O(2×4!) + T(3×3!) + H(1×2!) + E(0×1!) + R(0×0!) + 1 = 240 + 48 + 18 + 2 + 0 + 0 + 1 = 309. Divisible by 3 (sum of 0..5 is 15): exclude 0 ⇒ {1,2,3,4,5} gives 5! = 120; exclude 3 ⇒ {0,1,2,4,5} gives 4×4! = 96. Total = 216.',
      sHi: 'MOTHER का क्रमांक = 240+48+18+2+0+0+1 = 309। 3 से विभाज्य संख्याएँ = 5! + 4×4! = 120 + 96 = 216।'
    },
    {
      re: /Combinations|Permutation-combination relation|Combination identities|Restricted selections|Combinations with repetition|JEE Advanced reasoning|Practice exercise/i,
      dgOverride: 'math_pnc_i2d',
      defEn: '<b>ⁿC_r:</b> Number of ways to choose r objects from n distinct ones: n! / [r!(n−r)!]. <b>Pascal’s Identity:</b> ⁿC_r + ⁿC_{r−1} = ⁿ⁺¹C_r. <b>Symmetry:</b> ⁿC_r = ⁿC_{n−r}.',
      defHi: '<b>संयोजन (ⁿC_r):</b> n भिन्न वस्तुओं में से r चुनने के तरीके = n!/[r!(n−r)!]। <b>पास्कल नियम:</b> ⁿC_r + ⁿC_{r−1} = ⁿ⁺¹C_r।',
      physEn: 'ALWAYS "Select first, then Arrange" (ⁿC_r × r! = ⁿP_r) whenever identical objects or restrictions are involved!',
      physHi: 'जटिल प्रश्नों में हमेशा पहले चयन (ⁿC_r) करें और फिर क्रमबद्ध (× r!) करें!',
      fx: [['Combination Identities & Geometry', 'संयोजन व ज्यामितीय गिनती', 'ⁿC_r + ⁿC_{r−1} = ⁿ⁺¹C_r ; r·ⁿC_r = n·ⁿ⁻¹C_{r−1} ; Diagonals = n(n−3)/2 ; Max grid squares = Σ r²']],
      derivEn: 'To select r items from n+1, either include a fixed item (choose r−1 from remaining n in ⁿC_{r−1} ways) or exclude it (choose r from n in ⁿC_r ways) ⇒ ⁿ⁺¹C_r = ⁿC_r + ⁿC_{r−1}.',
      derivHi: 'n+1 में से एक विशेष वस्तु चुनें (ⁿC_{r−1}) या छोड़ें (ⁿC_r)—दोनों के योग से पास्कल सर्वसमिका सिद्ध होती है।',
      rulesEn: 'If ⁿC_x = ⁿC_y, then EITHER x = y OR x + y = n!',
      rulesHi: 'यदि ⁿC_x = ⁿC_y है, तो या तो x = y या x + y = n होता है!',
      trickEn: 'Hockey-Stick Identity: Σ_{k=r}^{n} ᵏC_r = ⁿ⁺¹C_{r+1}! And Vandermonde: Σ_{k=0}^{r} ᵐC_k · ⁿC_{r−k} = ᵐ⁺ⁿC_r!',
      trickHi: 'हॉकी-स्टिक सर्वसमिका: Σ_{k=r}^n ᵏC_r = ⁿ⁺¹C_{r+1} तथा वेंडरमोंडे: Σ ᵐC_k·ⁿC_{r−k} = ᵐ⁺ⁿC_r!',
      trapEn: 'Selecting 2 items from a set by ⁿC₁ · ⁿ⁻¹C₁ (which overcounts by 2! due to order)! Always divide by r! or use ⁿC_r.',
      trapHi: 'बिना क्रम के चयन में ⁿC₁ × ⁿ⁻¹C₁ लिख देना—इससे हर युग्म 2 बार गिना जाता है!',
      qEn: '[JEE Adv] A committee of 6 is to be chosen from 8 men and 5 women so that it contains at least 2 women and at most 4 men, and two particular men refuse to serve together. Find the total ways.',
      qHi: '[JEE Adv] 8 पुरुषों व 5 महिलाओं में से 6 सदस्यों की समिति बनानी है जिसमें कम से कम 2 महिलाएँ व अधिकतम 4 पुरुष हों, और दो विशेष पुरुष साथ न रहें। कुल तरीके ज्ञात करें।',
      sEn: 'Valid (M, W) pairs: (4,2), (3,3), (2,4), (1,5). Without restriction: ⁸C₄·⁵C₂ + ⁸C₃·⁵C₃ + ⁸C₂·⁵C₄ + ⁸C₁·⁵C₅ = 700 + 560 + 140 + 8 = 1408. Subtract cases with BOTH particular men M₁, M₂ included (choose 4 more from 6M, 5W with ≥2W, ≤2M): ⁶C₂·⁵C₂ + ⁶C₁·⁵C₃ + ⁶C₀·⁵C₄ = 150 + 60 + 5 = 215. Answer = 1408 − 215 = 1193.',
      sHi: 'बिना प्रतिबंध कुल = 700+560+140+8 = 1408। दोनों विशेष पुरुषों के साथ होने के तरीके = 150+60+5 = 215 ⇒ अभीष्ट = 1193।'
    },
    {
      re: /Distribution of identical|Distribution of distinct|Stars and bars/i,
      dgOverride: 'math_pnc_i2d',
      defEn: '<b>Stars & Bars (Identical → Distinct):</b> Non-negative integer solutions to x₁+…+x_r = n is ⁿ⁺ʳ⁻¹C_{r−1}. Positive solutions (xᵢ ≥ 1) is ⁿ⁻¹C_{r−1}. <b>Distinct → Distinct (Onto):</b> Σ_{k=0}^r (−1)^k ʳC_k (r−k)ⁿ.',
      defHi: '<b>स्टार्स एंड बार्स (समान → भिन्न):</b> x₁+…+x_r = n के अऋणात्मक पूर्णांक हल = ⁿ⁺ʳ⁻¹C_{r−1}; धनात्मक हल = ⁿ⁻¹C_{r−1}। <b>भिन्न → भिन्न (रिक्त नहीं):</b> Σ(−1)^k ʳC_k (r−k)ⁿ।',
      physEn: 'When distributing n distinct objects into r IDENTICAL boxes (no box empty), use Stirling numbers of the second kind S(n, r) = (1/r!) Σ (−1)^k ʳC_k (r−k)ⁿ!',
      physHi: 'जब n भिन्न वस्तुओं को r समान डिब्बों में (कोई खाली न रहे) बाँटना हो, तो र! से भाग देकर स्टर्लिंग संख्या S(n,r) मिलती है!',
      fx: [['Distribution & Group Division', 'वितरण व समूह विभाजन', 'x₁+…+x_r=n (xᵢ≥0) ⇒ ⁿ⁺ʳ⁻¹C_{r−1} ; Equal groups of k (m groups): (mk)! / [(k!)^m · m!]']],
      derivEn: 'Line up n identical stars and r−1 identical bars in n+r−1 slots; choosing which r−1 slots hold bars uniquely determines (x₁,…,x_r) in ⁿ⁺ʳ⁻¹C_{r−1} ways.',
      derivHi: 'n समान तारों और r−1 विभाजक डंडों को (n+r−1) स्थानों में रखने के ⁿ⁺ʳ⁻¹C_{r−1} तरीके अऋणात्मक हल देते हैं।',
      rulesEn: 'For lower bound xᵢ ≥ aᵢ, substitute yᵢ = xᵢ − aᵢ ≥ 0 first! For inequality x₁+…+x_r ≤ n, add a dummy slack variable x_{r+1} ≥ 0 so sum = n!',
      rulesHi: 'न्यूनतम सीमा xᵢ ≥ aᵢ हेतु पहले yᵢ = xᵢ − aᵢ रखें; असमिका x₁+…+x_r ≤ n में अतिरिक्त चर जोड़कर समीकरण बनाएँ!',
      trickEn: 'Group division of 2n distinct items into n equal pairs (unlabeled): (2n)! / (2!ⁿ · n!); if distributed to n distinct people, multiply by n! ⇒ (2n)!/2ⁿ!',
      trickHi: 'समान आकार के m समूह बनाने पर m! से भाग दें; यदि उन्हें m भिन्न व्यक्तियों को बाँटना हो तो पुनः m! से गुणा करें!',
      trapEn: 'Forgetting to divide by m! when partitioning into m IDENTICAL-sized unlabeled groups!',
      trapHi: 'बराबर आकार के समूह बनाते समय समूहों की संख्या के क्रमगुणित (m!) से भाग देना भूल जाना!',
      qEn: '[JEE Adv] Find the number of integral solutions to x₁ + x₂ + x₃ + x₄ = 20 such that x₁ ≥ 1, x₂ ≥ 2, x₃ ≥ 0, and x₄ ≥ 3. Also find ways to divide 12 distinct books equally among 3 students.',
      qHi: '[JEE Adv] x₁ + x₂ + x₃ + x₄ = 20 (x₁≥1, x₂≥2, x₃≥0, x₄≥3) के पूर्णांक हलों की संख्या तथा 12 भिन्न पुस्तकों को 3 छात्रों में बराबर बाँटने के तरीके ज्ञात करें।',
      sEn: 'Shift variables: y₁=x₁−1, y₂=x₂−2, y₃=x₃, y₄=x₄−3 ≥ 0 ⇒ y₁+y₂+y₃+y₄ = 20 − 6 = 14 ⇒ ¹⁴⁺⁴⁻¹C₃ = ¹⁷C₃ = 680. Books to 3 distinct students (4 each): 12! / (4!)³.',
      sHi: 'चर रूपांतरण से y₁+y₂+y₃+y₄ = 14 ⇒ ¹⁷C₃ = 680। 3 भिन्न छात्रों को 4-4 पुस्तकें देने के तरीके = 12! / (4!)³।'
    },
    {
      re: /Pigeonhole principle|Generalized pigeonhole|Inclusion-exclusion|Double counting|Recurrence-based|Elementary graph|Olympiad combinatorics/i,
      dgOverride: 'math_pnc_i2d',
      defEn: '<b>Pigeonhole Principle (PHP):</b> Placing n > kn_b pigeons into m boxes guarantees at least one box has ≥ ⌈n/m⌉ pigeons. <b>Derangements (Dₙ):</b> Permutations with NO fixed point: Dₙ = n! Σ_{k=0}^n (−1)^k / k!.',
      defHi: '<b>पिजनहोल सिद्धांत:</b> n वस्तुओं को m डिब्बों में रखने पर कम से कम एक डिब्बे में ≥ ⌈n/m⌉ वस्तुएँ होंगी। <b>विस्थापन (Derangement):</b> Dₙ = n!(1 − 1/1! + 1/2! − … + (−1)ⁿ/n!)।',
      physEn: 'Memorize small derangement values: D₁ = 0, D₂ = 1, D₃ = 2, D₄ = 9, D₅ = 44, D₆ = 265, and recurrence Dₙ = (n−1)(D_{n−1} + D_{n−2})!',
      physHi: 'प्रमुख विस्थापन मान याद रखें: D₁=0, D₂=1, D₃=2, D₄=9, D₅=44, D₆=265; पुनरावृत्ति Dₙ = (n−1)(D_{n−1}+D_{n−2})!',
      fx: [['Derangements, PIE & PHP', 'विस्थापन, PIE व पिजनहोल', 'Dₙ = n! Σ_{k=0}^n (−1)^k/k! ; Dₙ = (n−1)(D_{n−1}+D_{n−2}) ; Max box ≥ ⌈n/m⌉']],
      derivEn: 'By Inclusion-Exclusion on total n! permutations minus those fixing ≥1 element: Dₙ = n! − ⁿC₁(n−1)! + ⁿC₂(n−2)! − … = n! Σ (−1)^k/k!.',
      derivHi: 'समावेशन-अपवर्जन सिद्धांत से कम से कम एक स्थिर बिंदु वाले क्रमचय घटाने पर Dₙ = n! Σ (−1)^k/k! प्राप्त होता है।',
      rulesEn: 'To guarantee a collision of k items in m categories, worst-case adversarial count is m(k−1), so you MUST pick m(k−1) + 1 items!',
      rulesHi: 'm श्रेणियों में कम से कम k समान वस्तुएँ सुनिश्चित करने के लिए न्यूनतम m(k−1) + 1 वस्तुएँ चुननी होती हैं!',
      trickEn: 'Bijective / Double Counting: Prove combinatorial identities by counting the SAME set in two different ways (e.g., committee + captain = n·2^(n−1) = Σ k·ⁿC_k)!',
      trickHi: 'दोहरी गिनती (Double Counting): एक ही समुच्चय को दो अलग तरीकों से गिनकर कठिन सर्वसमिकाएँ तुरंत सिद्ध होती हैं!',
      trapEn: 'Using Dₙ ≈ n!/e without rounding to the nearest integer—remember Dₙ = round(n!/e) for n ≥ 1!',
      trapHi: 'Dₙ का मान बिना पूर्णांक सन्निकटन के दशमलव में छोड़ देना—n ≥ 1 के लिए Dₙ = [n!/e] का निकटतम पूर्णांक होता है!',
      qEn: '[JEE Adv / IOQM] 6 letters are placed in 6 addressed envelopes. Find the number of ways such that AT LEAST 4 letters go into wrong envelopes. Also find minimum people needed to guarantee 4 born in the same month.',
      qHi: '[JEE Adv / IOQM] 6 पत्रों को 6 लिफाफों में रखने के कितने तरीकों में कम से कम 4 पत्र गलत लिफाफे में जाएँगे? तथा एक ही माह में जन्मे 4 व्यक्ति सुनिश्चित करने हेतु न्यूनतम कितने लोग चाहिए?',
      sEn: 'Wrong count ≥ 4 means wrong ∈ {4, 5, 6}: ⁶C₂·D₄ + ⁶C₁·D₅ + ⁶C₀·D₆ = 15(9) + 6(44) + 1(265) = 135 + 264 + 265 = 664. Second (PHP): 12 months × 3 + 1 = 37 people.',
      sHi: 'गलत पत्र ≥ 4 ⇒ ⁶C₂D₄ + ⁶C₁D₅ + D₆ = 135 + 264 + 265 = 664। पिजनहोल से न्यूनतम व्यक्ति = 12×3 + 1 = 37।'
    }
  ];

  var FALLBACK = BANK[2];

  function pickInfo(title) {
    for (var i = 0; i < BANK.length; i++) {
      if (BANK[i].re.test(title)) return BANK[i];
    }
    return FALLBACK;
  }

  function makeUniquePncQuestions(tEn, tHi, secIdx, info) {
    var k = secIdx + 1;
    var n1 = 5 + (secIdx % 5);
    var r1 = 2 + (secIdx % 3);
    var factVal = function(n){ var f=1; for(var i=2;i<=n;i++)f*=i; return f; };
    var nCr = function(n,r){ return factVal(n)/(factVal(r)*factVal(n-r)); };
    var nPr = function(n,r){ return factVal(n)/factVal(n-r); };
    var p = 2 + (secIdx % 4), q = 3 + ((secIdx + 1) % 3);
    var mMen = 6 + (secIdx % 4), wWom = 4 + (secIdx % 3);
    var totD = nCr(n1 + 2, 2) - (n1 + 2);
    var stars = 8 + (secIdx % 7), boxes = 3 + (secIdx % 3);
    var sbAns = nCr(stars + boxes - 1, boxes - 1);
    var sbPos = nCr(stars - 1, boxes - 1);
    var derN = [1, 0, 1, 2, 9, 44, 265, 1854];
    var dnIdx = 3 + (secIdx % 4);
    var circN = 4 + (secIdx % 5);
    var circAns = factVal(circN - 1);
    var neckAns = circAns / 2;
    var wordLen = 5 + (secIdx % 3);
    var pPow = 20 + secIdx * 2;
    var leg5 = Math.floor(pPow/5) + Math.floor(pPow/25);
    var colPts = 8 + (secIdx % 5), colLine = 3 + (secIdx % 2);
    var triAns = nCr(colPts, 3) - nCr(colLine, 3);
    var diagAns = nCr(colPts, 2) - colPts;
    var wordSeeds = ['MATHEMATICS','STATISTICS','PERMUTATION','COMBINATION','ALGEBRAIC','TRIGONOMETRY','DIFFERENTIAL','PROBABILITY'];
    var wSeed = wordSeeds[secIdx % wordSeeds.length];
    var freq = {};
    for (var wi=0; wi<wSeed.length; wi++) freq[wSeed[wi]] = (freq[wSeed[wi]]||0)+1;
    var denStr = Object.keys(freq).filter(function(c){return freq[c]>1;}).map(function(c){return freq[c]+'!';}).join('·') || '1';
    var denVal = Object.keys(freq).reduce(function(acc,c){return acc*factVal(freq[c]);}, 1);

    return [
      [
        'Level 1 · Basic',
        'Topic #' + k + ' (' + tEn + '): Evaluate ⁿP_r and ⁿC_r for n = ' + (n1+2) + ', r = ' + r1 + ', and find the number of diagonals in a convex ' + colPts + '-gon.',
        'विषय #' + k + ' (' + tHi + '): n = ' + (n1+2) + ', r = ' + r1 + ' के लिए ⁿP_r और ⁿC_r का मान तथा ' + colPts + '-भुज के विकर्णों की संख्या ज्ञात करें।',
        'Use ⁿP_r = n!/(n−r)!, ⁿC_r = ⁿP_r/r!, and Diagonals = ⁿC₂ − n.',
        'ⁿP_r = n!/(n−r)!, ⁿC_r = ⁿP_r/r! तथा विकर्ण = ⁿC₂ − n का प्रयोग करें।',
        'ⁿP_r = ' + nPr(n1+2, r1) + ', ⁿC_r = ' + nCr(n1+2, r1) + '. Number of diagonals = ' + colPts + '(' + colPts + '−3)/2 = ' + diagAns + '.',
        'ⁿP_r = ' + nPr(n1+2, r1) + ', ⁿC_r = ' + nCr(n1+2, r1) + '। विकर्णों की संख्या = ' + diagAns + '।'
      ],
      [
        'Level 2 · Intermediate',
        'Topic #' + k + ' (' + tEn + '): In how many ways can ' + (n1+1) + ' distinct books be arranged on a shelf if ' + p + ' specific books must NEVER sit together (use gap method)?',
        'विषय #' + k + ' (' + tHi + '): ' + (n1+1) + ' भिन्न पुस्तकों को अलमारी में कितने तरीकों से सजाया जा सकता है कि ' + p + ' विशेष पुस्तकें कभी साथ न आएँ?',
        'Arrange the remaining ' + (n1+1-p) + ' books first to create ' + (n1+2-p) + ' gaps, then place the ' + p + ' books in those gaps.',
        'पहले शेष ' + (n1+1-p) + ' पुस्तकों को सजाएँ जिससे ' + (n1+2-p) + ' अंतराल बनें, फिर उनमें ' + p + ' पुस्तकें रखें।',
        'Remaining ' + (n1+1-p) + ' books arrange in ' + (n1+1-p) + '! ways, creating ' + (n1+2-p) + ' gaps. Place ' + p + ' books in ⁿC_p·p! ways = ' + factVal(n1+1-p) + ' × ' + nPr(n1+2-p, p) + ' = ' + (factVal(n1+1-p)*nPr(n1+2-p, p)) + ' ways.',
        'शेष ' + (n1+1-p) + ' पुस्तकों के ' + (n1+1-p) + '! विन्यासों से ' + (n1+2-p) + ' अंतराल बनते हैं। कुल तरीके = ' + (factVal(n1+1-p)*nPr(n1+2-p, p)) + '।'
      ],
      [
        'Level 3 · JEE Main',
        'Topic #' + k + ' (' + tEn + '): Find the number of distinct permutations of all letters of "' + wSeed + '" and the exponent of 5 in (' + pPow + ')!.',
        'विषय #' + k + ' (' + tHi + '): "' + wSeed + '" के सभी अक्षरों के भिन्न क्रमचयों की संख्या तथा (' + pPow + ')! में 5 की अधिकतम घात ज्ञात करें।',
        'Divide ' + wSeed.length + '! by product of factorials of repeated letters; use Legendre formula Σ⌊' + pPow + '/5^j⌋.',
        wSeed.length + '! को दोहराए अक्षरों के क्रमगुणित से भाग दें; लेजेन्ड्रे सूत्र Σ⌊' + pPow + '/5^j⌋ लगाएँ।',
        'Distinct permutations = ' + wSeed.length + '! / (' + denStr + ') = ' + (factVal(wSeed.length)/denVal) + '. Exponent of 5 in ' + pPow + '! = ⌊' + pPow + '/5⌋ + ⌊' + pPow + '/25⌋ = ' + leg5 + '.',
        'भिन्न क्रमचय = ' + wSeed.length + '! / (' + denStr + ') = ' + (factVal(wSeed.length)/denVal) + '। ' + pPow + '! में 5 की घात = ' + leg5 + '।'
      ],
      [
        'Level 4 · JEE Advanced',
        'Topic #' + k + ' (' + tEn + '): Find the number of non-negative and positive integer solutions to x₁ + … + x_' + boxes + ' = ' + stars + ', and count triangles formed by ' + colPts + ' points of which ' + colLine + ' are collinear.',
        'विषय #' + k + ' (' + tHi + '): x₁ + … + x_' + boxes + ' = ' + stars + ' के अऋणात्मक व धनात्मक पूर्णांक हल तथा ' + colPts + ' बिंदुओं (जिनमें ' + colLine + ' संरेख हैं) से बनने वाले त्रिभुज ज्ञात करें।',
        'Use Stars & Bars ⁿ⁺ʳ⁻¹C_{r−1} / ⁿ⁻¹C_{r−1} and subtract collinear triplets ᵏC₃.',
        'स्टार्स-बार्स सूत्र तथा संरेख त्रिक ᵏC₃ घटाने की विधि अपनाएँ।',
        'Non-negative solutions = ' + (stars+boxes-1) + 'C_' + (boxes-1) + ' = ' + sbAns + '; positive solutions = ' + (stars-1) + 'C_' + (boxes-1) + ' = ' + sbPos + '. Triangles = ' + colPts + 'C₃ − ' + colLine + 'C₃ = ' + triAns + '.',
        'अऋणात्मक हल = ' + sbAns + '; धनात्मक हल = ' + sbPos + '। त्रिभुजों की संख्या = ' + triAns + '।'
      ],
      [
        'Level 5 · Mastery',
        'Topic #' + k + ' (' + tEn + '): ' + dnIdx + ' letters are placed into ' + dnIdx + ' addressed envelopes. Find the number of derangements D_' + dnIdx + ' and the number of ways ' + circN + ' beads form a necklace vs a circular seating.',
        'विषय #' + k + ' (' + tHi + '): ' + dnIdx + ' पत्रों को ' + dnIdx + ' पते लिखे लिफाफों में रखने पर पूर्ण विस्थापन D_' + dnIdx + ' तथा ' + circN + ' मोतियों की माला बनाम वृत्ताकार बैठने के तरीके ज्ञात करें।',
        'Use D_n = n! Σ_{j=0}^n (−1)^j/j!, circular = (n−1)!, necklace = (n−1)!/2.',
        'D_n = n! Σ (−1)^j/j!, वृत्ताकार = (n−1)! तथा माला = (n−1)!/2 का उपयोग करें।',
        'Derangements D_' + dnIdx + ' = ' + derN[dnIdx] + '. Circular seating of ' + circN + ' = (' + circN + '−1)! = ' + circAns + '; Necklace = ' + circAns + '/2 = ' + neckAns + '.',
        'पूर्ण विस्थापन D_' + dnIdx + ' = ' + derN[dnIdx] + '। वृत्ताकार बैठना = ' + circAns + '; माला = ' + neckAns + '।'
      ],
      [
        'Board Level',
        'Topic #' + k + ' (' + tEn + '): A committee of 4 is formed from ' + mMen + ' men and ' + wWom + ' women containing at least 2 women. Find total valid committees and verify Pascal’s identity for n = ' + (n1+3) + ', r = ' + r1 + '.',
        'विषय #' + k + ' (' + tHi + '): ' + mMen + ' पुरुषों व ' + wWom + ' महिलाओं में से 4 सदस्यों की समिति कितने प्रकार से बनेगी जिसमें कम से कम 2 महिलाएँ हों? साथ ही n = ' + (n1+3) + ', r = ' + r1 + ' के लिए पास्कल नियम सत्यापित करें।',
        'Sum disjoint cases (2W,2M), (3W,1M), (4W,0M); check ⁿC_r + ⁿC_{r−1} = ⁿ⁺¹C_r.',
        'असंयुक्त स्थितियाँ (2W,2M), (3W,1M), (4W,0M) जोड़ें और ⁿC_r + ⁿC_{r−1} = ⁿ⁺¹C_r सत्यापित करें।',
        'Committees = ' + wWom + 'C₂·' + mMen + 'C₂ + ' + wWom + 'C₃·' + mMen + 'C₁ + ' + wWom + 'C₄ = ' + (nCr(wWom,2)*nCr(mMen,2) + nCr(wWom,3)*nCr(mMen,1) + nCr(wWom,4)) + '. Pascal: ' + (n1+3) + 'C_' + r1 + ' + ' + (n1+3) + 'C_' + (r1-1) + ' = ' + nCr(n1+3, r1) + ' + ' + nCr(n1+3, r1-1) + ' = ' + nCr(n1+4, r1) + ' = ' + (n1+4) + 'C_' + r1 + '.',
        'कुल समितियाँ = ' + (nCr(wWom,2)*nCr(mMen,2) + nCr(wWom,3)*nCr(mMen,1) + nCr(wWom,4)) + '। पास्कल सर्वसमिका: ' + nCr(n1+3, r1) + ' + ' + nCr(n1+3, r1-1) + ' = ' + nCr(n1+4, r1) + '।'
      ]
    ];
  }

  function upgradeSection(sec, secIdx) {
    if (/Hard Practice/i.test((sec.h && (sec.h.en || sec.h)) || '')) return sec;
    var tEn = cleanTitle(sec.h && (sec.h.en || sec.h) || 'Permutations and Combinations');
    var tHi = cleanTitle(sec.h && (sec.h.hi || sec.h.en || sec.h) || tEn);
    var info = enrichM11(pickInfo(tEn), tEn);
    var qs = makeUniquePncQuestions(tEn, tHi, secIdx || 0, info);

    function buildBody(isHi) {
      var L = function (e, h) { return isHi ? h : e; };
      var out = '<div class="part-topic" data-part-complete="1">';
      out += '<h3>1. ' + L('Introduction', 'परिचय (Introduction)') + '</h3><p>' + L('This topic covers <b>' + tEn + '</b> completely—from foundational counting logic to JEE Advanced & Olympiad combinatorics.', 'यह विषय <b>' + tHi + '</b> को मूल गणना सिद्धांत से लेकर JEE Advanced और Olympiad संयोजनिकी तक पूर्णतः स्पष्ट करता है।') + '</p>';
      out += '<h3>2. ' + L('Basic Concept — From Scratch', 'Basic Concept — बिल्कुल शून्य से') + '</h3><p>' + L(info.defEn, info.defHi) + '</p>';
      out += '<h3>3. ' + L('Core Combinatorial Insight', 'मुख्य गणनात्मक अवधारणा') + '</h3><p>' + L(info.physEn, info.physHi) + '</p>';
      out += '<h3>4. ' + L('Main Formulae', 'मुख्य सूत्र (Main Formulae)') + '</h3>';
      info.fx.forEach(function (f) {
        out += '<div class="fbox"><b>' + L(f[0], f[1]) + ':</b> ' + f[2] + '</div>';
      });
      out += '<h3>5. ' + L('Derivation / Combinatorial Proof', 'सूत्र की उत्पत्ति (Derivation / Proof)') + '</h3><p>' + L(info.derivEn, info.derivHi) + '</p>';
      out += '<h3>6. ' + L('Conditions & Counting Rules', 'नियम व शर्तें (Conditions & Rules)') + '</h3><ul><li>' + L(info.rulesEn, info.rulesHi) + '</li></ul>';
      out += '<h3>7. ' + L('Decision Tree / Slot Model', 'निर्णय वृक्ष व रिक्त-स्थान मॉडल') + '</h3><p>' + L('Model every counting problem using boxes/slots, stars & bars, or mutually exclusive case trees.', 'प्रत्येक गणना प्रश्न को रिक्त-स्थान बॉक्स, स्टार्स एंड बार्स या अपवर्जी स्थितियों के वृक्ष से दर्शाएँ।') + '</p>';
      out += '<h3>8. ' + L('Step-by-Step Method', 'प्रश्न हल करने की क्रमबद्ध विधि') + '</h3><ol><li>' + L('Decide whether order matters (Permutation) or only selection (Combination), and whether objects are distinct or identical.', 'तय करें कि क्रम मायने रखता है या नहीं, तथा वस्तुएँ भिन्न हैं या समान।') + '</li><li>' + L('Apply Gap Method, Block Method, Complement (Total − Unwanted), or Stars & Bars.', 'गैप विधि, ब्लॉक विधि, पूरक विधि (कुल − अवांछित) या स्टार्स-बार्स लगाएँ।') + '</li><li>' + L('Check for overcounting by symmetry (identical groups or circular rotations).', 'सममिति से होने वाली दोहरी गिनती की जाँच अवश्य करें।') + '</li></ol>';
      out += '<h3>9. ' + L('2D Diagrams & Interactive Combinatorics Simulator', '2D Diagrams और Graphs') + '</h3><p>' + L('Experiment with n, r, Stars & Bars partitions, and Derangements interactively below.', 'नीचे दिए गए इंटरैक्टिव 2D सिमुलेटर में n, r, स्टार्स-बार्स और विस्थापन बदलकर देखें।') + '</p><div class="slot-2d"></div>';
      out += '<h3>11. ' + L('Solved Examples — Hard JEE Advanced & Olympiad', 'Solved Examples — कठिन JEE Advanced व Olympiad') + '</h3>';
      out += '<div class="ex"><b>' + L('Example 1 (JEE Advanced / Olympiad):', 'उदाहरण 1 (JEE Advanced / Olympiad):') + '</b><p>' + L(info.qEn, info.qHi) + '</p><p><b>' + L('Solution:', 'हल:') + '</b> ' + L(info.sEn, info.sHi) + '</p></div>';
      out += '<div class="ex"><b>' + L('Example 2 (Proof & Identity):', 'उदाहरण 2 (प्रमेय व्युत्पत्ति):') + '</b><p>' + L('Prove the core counting identity of ' + tEn + '.', tHi + ' की मुख्य गणना सर्वसमिका सिद्ध करें।') + '</p><p><b>' + L('Solution:', 'हल:') + '</b> ' + L(info.derivEn, info.derivHi) + '</p></div>';
      out += '<h3>12. ' + L('JEE Main, Advanced & Olympiad Notes', 'JEE Main, Advanced और Olympiad के मुख्य बिंदु') + '</h3><ul><li>' + L(info.physEn, info.physHi) + '</li></ul>';
      out += '<h3>13. ' + L('Special Cases & Short Tricks', 'Special Cases और Short Tricks') + '</h3><ul><li>' + L(info.trickEn, info.trickHi) + '</li></ul>';
      out += '<h3>14. ' + L('Common Mistakes & Conceptual Traps', 'Common Mistakes और Conceptual Traps') + '</h3><ul><li>' + L(info.trapEn, info.trapHi) + '</li></ul>';
      out += '<h3>15–17. ' + L('Practice Questions (Board + Level 1 Basic to Level 5 Mastery)', 'अभ्यास प्रश्न (Board + Level 1 से Level 5 Mastery तक)') + '</h3>';
      qs.forEach(function (lv, qi) {
        out += '<article class="practice-question" data-level="' + lv[0] + '"><h4>' + L('Question ', 'प्रश्न ') + (qi + 1) + ' · ' + lv[0] + '</h4><p>' + L(lv[1], lv[2]) + '</p><details><summary>' + L('Reveal hint', 'संकेत देखें') + '</summary><p>' + L(lv[3], lv[4]) + '</p></details><details><summary>' + L('Reveal step-by-step solution', 'उत्तर व विधि देखें') + '</summary><p>' + L(lv[5], lv[6]) + '</p></details></article>';
      });
      out += '<h3>18. ' + L('Topic Summary & Revision Notes', 'Topic का Summary और Revision Notes') + '</h3><div class="good notes-only"><ul><li>' + L(info.defEn, info.defHi) + '</li><li><b>' + L('Key Formula:', 'मुख्य सूत्र:') + '</b> ' + info.fx[0][2] + '</li></ul></div></div>';
      return out;
    }

    return { h: sec.h, dg: info.dgOverride || 'math_pnc_i2d', d3: null, cap: sec.cap || { en: tEn, hi: tHi }, cap3: null, body: { en: buildBody(false), hi: buildBody(true) } };
  }

  var ch = CH.filter(function (c) { return c.id === 'maths-permutations-combinations'; })[0];
  if (ch && Array.isArray(ch.sections)) {
    ch.sections = ch.sections.map(upgradeSection);
  }
})();
