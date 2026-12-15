// Part 3 Complete Upgrade: Class 11 Physics — Chapter 2: Motion in a Straight Line
// Preserves ALL 30 original topics of Chapter 2 in their exact order and upgrades EVERY topic
// with the 18-point structure + 5-level question bank + interactive 2D sliders + Car/Road/Trees 3D model on 2.1.
(function () {
  'use strict';
  var CH = window.VENU_CHAPTERS_DATA || [];
  var DG = window.VENU_DG || {};

  DG['phys2_kin_i2d'] = '<div class="i2d" data-i2d="kin_graphs"></div>';
  DG['phys2_rel_i2d'] = '<div class="i2d" data-i2d="rel_motion_1d"></div>';

  function cleanTitle(str) {
    return String(str || '').replace(/^\d+(?:\.\d+)*\.?\s*/, '').replace(/\s*—\s*अवधारणा$/, '').trim();
  }

  var BANK = [
    {
      re: /Motion and reference frame|Point object|Position, coordinate/i,
      defEn: '<b>Frame of Reference:</b> Coordinate system + clock used by an observer to specify position x(t). <b>Point Object:</b> Size negligible compared to distance travelled.',
      defHi: '<b>निर्देश तंत्र:</b> प्रेक्षक द्वारा स्थिति x(t) मापने के लिए चुना गया निर्देशांक अक्ष और घड़ी। <b>बिंदु वस्तु:</b> जिसका आकार तय की गई दूरी की तुलना में नगण्य हो।',
      physEn: 'Rest and motion are relative—a passenger inside a moving car is at rest w.r.t. the car, but in motion w.r.t. roadside trees.',
      physHi: 'विराम व गति सापेक्ष हैं—चलती कार में बैठा यात्री कार के सापेक्ष विराम में है, पर सड़क के पेड़ों के सापेक्ष गति में है।',
      fx: [['1D Position', '1D स्थिति', 'Δx = x_final − x_initial (Origin x = 0)']],
      qEn: 'Can an object be at rest and in motion simultaneously? Explain.',
      qHi: 'क्या कोई वस्तु एक ही समय विराम और गति दोनों में हो सकती है? समझाएँ।',
      sEn: 'Yes, depending on the reference frame (e.g., passenger vs bus vs ground).',
      sHi: 'हाँ, अलग-अलग निर्देश तंत्रों के सापेक्ष (जैसे बस में बैठा यात्री बस के सापेक्ष स्थिर व ज़मीन के सापेक्ष गतिमान)।'
    },
    {
      re: /Distance and displacement|Piecewise motion/i,
      defEn: '<b>Distance:</b> Total actual path length (scalar, always ≥ 0). <b>Displacement:</b> Shortest directed vector Δx = x₂ − x₁ (can be +, −, or 0).',
      defHi: '<b>दूरी:</b> तय किए गए वास्तविक पथ की कुल लंबाई (अदिश, हमेशा ≥ 0)। <b>विस्थापन:</b> प्रारंभिक से अंतिम बिंदु तक न्यूनतम सदिश Δx = x₂ − x₁ (+, − या 0 संभव)।',
      physEn: 'For straight-line motion without turning back, Distance = |Displacement|; whenever direction reverses, Distance > |Displacement|.',
      physHi: 'बिना मुड़े सीधी गति में दूरी = |विस्थापन|; दिशा बदलते ही दूरी > |विस्थापन| हो जाती है।',
      fx: [['Inequality', 'दूरी–विस्थापन संबंध', 'Distance ≥ |Displacement| ; Δx = x₂ − x₁']],
      qEn: '[JEE Adv] A particle moves along x-axis as x(t) = t³ − 6t² + 9t + 4 (SI). Find total distance travelled in t = 0 to t = 4 s.',
      qHi: '[JEE Adv] एक कण x(t) = t³ − 6t² + 9t + 4 (SI) के अनुसार चलता है। t = 0 से t = 4 s तक तय की गई कुल दूरी ज्ञात करें।',
      sEn: 'v = 3t² − 12t + 9 = 3(t−1)(t−3) = 0 at t = 1, 3 s. x(0)=4, x(1)=8, x(3)=4, x(4)=8 ⇒ Distance = |8−4| + |4−8| + |8−4| = 12 m.',
      sHi: 'v = 3(t−1)(t−3) = 0 ⇒ कण t = 1 व 3 s पर मुड़ता है। x(0)=4, x(1)=8, x(3)=4, x(4)=8 ⇒ कुल दूरी = 4 + 4 + 4 = 12 m।'
    },
    {
      re: /Average speed|Scalar speed|Instantaneous velocity/i,
      defEn: '<b>Average Speed:</b> Total Distance / Total Time. <b>Average Velocity:</b> Δx / Δt. <b>Instantaneous Velocity:</b> v = dx/dt.',
      defHi: '<b>औसत चाल:</b> कुल दूरी / कुल समय। <b>औसत वेग:</b> Δx / Δt। <b>तात्क्षणिक वेग:</b> v = dx/dt।',
      physEn: 'Equal distances at speeds v₁, v₂ give harmonic mean 2v₁v₂/(v₁+v₂); equal times give arithmetic mean (v₁+v₂)/2.',
      physHi: 'समान दूरी के लिए औसत चाल = 2v₁v₂/(v₁+v₂) और समान समय के लिए (v₁+v₂)/2 होती है।',
      fx: [['Speed & Velocity', 'चाल व वेग', 'v_avg(eq dist) = 2v₁v₂/(v₁+v₂) ; v_inst = dx/dt']],
      qEn: 'A car covers half distance at 40 km/h and half at 60 km/h. Find average speed.',
      qHi: 'एक कार आधी दूरी 40 km/h और आधी 60 km/h से तय करती है। औसत चाल ज्ञात करें।',
      sEn: 'v_avg = 2(40)(60)/(40+60) = 48 km/h.',
      sHi: 'v_avg = 2(40)(60)/100 = 48 km/h।'
    },
    {
      re: /Acceleration|retardation/i,
      defEn: '<b>Acceleration:</b> Rate of change of velocity a = dv/dt = d²x/dt² = v(dv/dx). Negative acceleration opposing velocity is retardation.',
      defHi: '<b>त्वरण:</b> वेग में परिवर्तन की दर a = dv/dt = d²x/dt² = v(dv/dx)। वेग की विपरीत दिशा में लगने वाला त्वरण मंदन कहलाता है।',
      physEn: 'Speed increases when v and a have the SAME sign (both + or both −), and decreases when v and a have OPPOSITE signs!',
      physHi: 'चाल तब बढ़ती है जब v और a का चिह्न समान हो (+,+ या −,−), और विपरीत चिह्न होने पर चाल घटती है!',
      fx: [['Acceleration Forms', 'त्वरण के रूप', 'a = dv/dt = d²x/dt² = v(dv/dx)']],
      qEn: '[JEE Adv] A particle decelerates according to dv/dt = −k√v with initial speed v₀. Find total time and total distance before stopping.',
      qHi: '[JEE Adv] प्रारंभिक चाल v₀ से चलता कण dv/dt = −k√v से मंदित होता है। रुकने तक का कुल समय और तय की गई दूरी ज्ञात करें।',
      sEn: '∫ v⁻¹/² dv = −k ∫ dt ⇒ t_stop = 2√v₀ / k; v(dv/dx) = −k√v ⇒ ∫ √v dv = −k ∫ dx ⇒ s_stop = 2 v₀^(3/2) / (3k).',
      sHi: '∫ v⁻¹/² dv = −k ∫ dt से t = 2√v₀/k; तथा v(dv/dx) = −k√v के समाकलन से दूरी s = 2v₀^(3/2)/(3k)।'
    },
    {
      re: /Equations of uniformly|Uniform and non-uniform|Derivation of equations|Reaction time|braking|Calculus description/i,
      dgOverride: 'phys2_kin_i2d',
      defEn: '<b>Kinematic Equations (Constant a):</b> v = u + at, s = ut + ½at², v² = u² + 2as, s_n = u + a(n − ½).',
      defHi: '<b>समान त्वरण के समीकरण:</b> v = u + at, s = ut + ½at², v² = u² + 2as, s_n = u + a(n − ½)।',
      physEn: 'Stopping distance d_s = u²/(2a) scales as u² (doubling speed makes braking distance 4×!).',
      physHi: 'ब्रेक लगाने की दूरी d_s = u²/(2a) चाल के वर्ग (u²) के समानुपाती है—चाल दुगनी करने पर रुकने की दूरी 4 गुना हो जाती है!',
      fx: [['3 Equations + nth sec', 'गति के समीकरण', 'v = u + at ; s = ut + ½at² ; v² = u² + 2as ; s_n = u + a(n − ½)']],
      qEn: 'A car at 20 m/s brakes with retardation 4 m/s². Find stopping distance.',
      qHi: '20 m/s से चलती कार में 4 m/s² का मंदन लगता है। रुकने की दूरी ज्ञात करें।',
      sEn: 'd = u²/(2a) = 400 / 8 = 50 m.',
      sHi: 'd = u²/(2a) = 400 / 8 = 50 m।'
    },
    {
      re: /Position-time|Velocity-time|Acceleration-time|slope, area|Variable acceleration/i,
      dgOverride: 'phys2_kin_i2d',
      defEn: '<b>x–t Slope:</b> Velocity (v = dx/dt). <b>v–t Slope:</b> Acceleration (a = dv/dt). <b>v–t Area:</b> Displacement. <b>a–t Area:</b> Change in velocity Δv.',
      defHi: '<b>x–t ढाल:</b> वेग। <b>v–t ढाल:</b> त्वरण। <b>v–t क्षेत्रफल:</b> विस्थापन। <b>a–t क्षेत्रफल:</b> वेग में परिवर्तन Δv।',
      physEn: 'Area above t-axis is positive; area below t-axis is negative. For total distance, add absolute values of all areas.',
      physHi: 't-अक्ष के ऊपर का क्षेत्रफल धनात्मक और नीचे का ऋणात्मक होता है; कुल दूरी के लिए सभी क्षेत्रों के परिमाण जोड़ते हैं।',
      fx: [['Graph Rules', 'ग्राफ़ नियम', 'Slope(x–t) = v ; Slope(v–t) = a ; Area(v–t) = Δx ; Area(a–t) = Δv']],
      qEn: 'A particle accelerates from rest at 2 m/s² for 4 s, then moves uniformly for 4 s. Find total displacement.',
      qHi: 'एक कण विराम से 2 m/s² त्वरण से 4 s चलता है, फिर 4 s एकसमान वेग से। कुल विस्थापन ज्ञात करें।',
      sEn: 'Triangle area (½×4×8 = 16 m) + Rectangle area (4×8 = 32 m) = 48 m.',
      sHi: 'त्रिभुज (16 m) + आयत (32 m) = 48 m।'
    },
    {
      re: /Free fall|Vertical throw/i,
      defEn: '<b>Free Fall:</b> Motion solely under gravity (a = −g upward or +g downward, g ≈ 9.8 or 10 m/s²).',
      defHi: '<b>मुक्त पतन:</b> केवल गुरुत्व के अधीन गति (ऊपर जाते समय a = −g, नीचे आते समय +g)।',
      physEn: 'Galileo’s Odd Number Law: from rest, distances fallen in consecutive equal seconds are in ratio 1 : 3 : 5 : 7...',
      physHi: 'गैलीलियो का विषम अंक नियम: विराम से गिरने पर प्रत्येक सेकंड में तय दूरियाँ 1 : 3 : 5 : 7... अनुपात में होती हैं।',
      fx: [['Vertical Throw', 'ऊर्ध्वाधर प्रक्षेप', 'H_max = u²/(2g) ; T_total = 2u/g ; v_impact = √(2gh)']],
      qEn: '[JEE Adv] From a tower of height H, ball A is dropped and simultaneously ball B is thrown up at speed u. Find the time when their relative separation is H/2 and their relative speed at that instant.',
      qHi: '[JEE Adv] H ऊँचाई की मीनार से गेंद A गिराई जाती है और उसी क्षण नीचे से गेंद B वेग u से ऊपर फेंकी जाती है। जब इनके बीच दूरी H/2 हो, तब समय और सापेक्ष वेग ज्ञात करें।',
      sEn: 'a_rel = g − g = 0 ⇒ v_rel = u (constant!). Initial gap = H, remaining gap H/2 means they closed H/2 ⇒ t = H/(2u), and relative speed = u.',
      sHi: 'दोनों का त्वरण g नीचे है अतः a_rel = 0 और सापेक्ष वेग u नियत रहता है! H/2 दूरी तय करने में लगा समय t = H/(2u) और सापेक्ष वेग = u।'
    },
    {
      re: /Relative motion/i,
      dgOverride: 'phys2_rel_i2d',
      defEn: '<b>Relative Velocity (1D):</b> Velocity of A w.r.t. B is v_AB = v_A − v_B; relative acceleration a_AB = a_A − a_B.',
      defHi: '<b>सापेक्ष वेग (1D):</b> B के सापेक्ष A का वेग v_AB = v_A − v_B; सापेक्ष त्वरण a_AB = a_A − a_B।',
      physEn: 'Same direction: speeds subtract (v_A − v_B). Opposite direction: speeds add (v_A + v_B).',
      physHi: 'एक ही दिशा में सापेक्ष चाल घटती है (v_A − v_B) और विपरीत दिशा में जुड़ती है (v_A + v_B)।',
      fx: [['1D Relative Motion', 'सापेक्ष गति सूत्र', 'v_AB = v_A − v_B ; a_AB = a_A − a_B ; t_meet = d / v_rel']],
      qEn: 'Two trains of lengths 100 m and 150 m move in opposite directions at 20 m/s and 30 m/s. Find crossing time.',
      qHi: '100 m व 150 m लंबी दो ट्रेनें विपरीत दिशा में 20 m/s व 30 m/s से चल रही हैं। पार करने का समय ज्ञात करें।',
      sEn: 'Total distance = 250 m, v_rel = 50 m/s ⇒ t = 250/50 = 5 s.',
      sHi: 'कुल दूरी = 250 m, सापेक्ष वेग = 50 m/s ⇒ t = 5 s।'
    }
  ];

  function matchBank(enTitle) {
    for (var i = 0; i < BANK.length; i++) {
      if (BANK[i].re.test(enTitle)) return BANK[i];
    }
    return BANK[4];
  }

  function upgradeSection(sec) {
    if (!sec || !sec.h) return sec;
    var enH = sec.h.en || '', hiH = sec.h.hi || enH;
    if (/30 Hard Practice|Chapter practice exercise/i.test(enH)) return sec;

    var info = matchBank(enH);
    var tEn = cleanTitle(enH), tHi = cleanTitle(hiH);
    var origEn = (sec.body && sec.body.en) || '';
    var origHi = (sec.body && sec.body.hi) || origEn;
    var isCar3D = /Motion and reference frame/i.test(enH);

    function buildBody(isHi) {
      var L = function (e, h) { return isHi ? h : e; };
      var title = isHi ? tHi : tEn;
      var orig = isHi ? origHi : origEn;
      var out = '<div class="part-topic" data-part-complete="1">';
      out += '<h3>1. ' + L('Introduction', 'Topic का परिचय (Introduction)') + '</h3><p>' + L('This topic covers <b>' + tEn + '</b> with complete NCERT/JEE theory, calculus & graph intuition, and multi-level problems.', 'इस टॉपिक में <b>' + tHi + '</b> की पूरी अवधारणा, ग्राफ़, सूत्र, व्युत्पत्ति और परीक्षा-स्तर के प्रश्न शामिल हैं।') + '</p>';
      out += '<h3>2. ' + L('Basic Concept — From Scratch', 'Basic Concept – बिल्कुल शुरुआत से') + '</h3>' + orig;
      out += '<div class="def-box"><b>📘 3. ' + L('Definition & Key Terms', 'Definition और महत्वपूर्ण Terms') + ':</b> ' + L(info.defEn, info.defHi) + '</div>';
      out += '<h3>4. ' + L('Physical Meaning — What Really Happens', 'Physical Meaning – असल में क्या हो रहा है') + '</h3><p>' + L(info.physEn, info.physHi) + '</p>';
      out += '<h3>5. ' + L('Types / Classification', 'सभी प्रकार (Types / Classification)') + '</h3><ul><li>' + L('Uniform vs Non-uniform, Scalar vs Vector, and Sign Convention cases in ' + title + '.', title + ' में एकसमान बनाम असमान गति, अदिश/सदिश और चिह्न परंपरा के प्रकार।') + '</li></ul>';
      out += '<h3>6. ' + L('All Necessary Formulas', 'सभी जरूरी Formulas') + '</h3><div class="fbox">' +
        info.fx.map(function (f) { return '<div class="frow"><div class="fl">' + L(f[0], f[1]) + '</div><div class="fx">' + f[2] + '</div></div>'; }).join('') + '</div>';
      out += '<h3>7. ' + L('Formula Derivation — Step by Step', 'Formula की Derivation – Step by Step') + '</h3><ol><li>' + L('Start from v = dx/dt and a = dv/dt, integrate or take v–t graph area under constant acceleration.', 'v = dx/dt व a = dv/dt से शुरुआत कर नियत त्वरण के लिए समाकलन या v–t ग्राफ़ का क्षेत्रफल निकालें।') + '</li></ol>';
      out += '<h3>8. ' + L('Rules & Conditions', 'सभी नियम और Conditions') + '</h3><ul><li>' + L('Standard equations v = u + at, s = ut + ½at² apply ONLY when acceleration is constant!', 'v = u + at, s = ut + ½at² तभी लागू होते हैं जब त्वरण नियत (constant) हो!') + '</li></ul>';
      out += '<h3>9. ' + L('2D Diagrams & Graphs', '2D Diagrams और Graphs') + '</h3><p>' + L('See the labelled 2D graph / interactive kinematics simulator below.', 'नीचे दिया गया 2D आरेख व इंटरैक्टिव गतिकी सिमुलेटर देखें।') + '</p><div class="slot-2d"></div>';
      if (isCar3D) out += '<h3>10. ' + L('3D Model / Animation', '3D Model / Animation') + '</h3><p>' + L('Interactive 3D Car / Man / Bike on Road with Trees, Gear Box, Accelerator & Brake is attached below.', 'नीचे सड़क, पेड़, कार/बाइक/आदमी, गियर बॉक्स, एक्सीलेरेटर और ब्रेक वाला असली 3D मॉडल दिया गया है।') + '</p><div class="slot-3d"></div>';
      out += '<h3>11. ' + L('Solved Examples — Easy to Hard', 'Solved Examples – आसान से कठिन') + '</h3><article class="ex"><div class="exh"><b>' + L('Solved Example', 'हल किया गया उदाहरण') + '</b><span class="pill">JEE Advanced / Olympiad</span></div><div class="exq">' + L(info.qEn, info.qHi) + '</div><div class="sol-l">' + L('Solution', 'हल') + '</div><div class="exa">' + L(info.sEn, info.sHi) + '</div></article>';
      out += '<h3>12. ' + L('Question Solving Methods', 'अलग-अलग Question Solving Methods') + '</h3><ol><li>' + L('Choose positive direction first, list u, v, a, s, t with signs, and pick the equation missing the unknown you don’t have.', 'पहले धनात्मक दिशा चुनें, चिह्नों सहित u, v, a, s, t लिखें और सही समीकरण चुनें।') + '</li></ol>';
      out += '<h3>13. ' + L('Special Cases & Short Tricks', 'Special Cases और Short Tricks') + '</h3><ul><li>' + L('For free fall from rest, 1:3:5:7 ratio and t = √(2h/g) save huge time in MCQs.', 'विराम से मुक्त पतन में 1:3:5:7 अनुपात और t = √(2h/g) से सवाल सेकंडों में हल होते हैं।') + '</li></ul>';
      out += '<h3>14. ' + L('Common Mistakes & Conceptual Traps', 'Common Mistakes और Conceptual Traps') + '</h3><ul><li>' + L('Confusing Distance with Displacement when a particle reverses direction (v = 0), or thinking a &lt; 0 always means slowing down.', 'दिशा पलटने पर दूरी व विस्थापन को एक समझ लेना, या a &lt; 0 का अर्थ हमेशा मंदन मान लेना।') + '</li></ul>';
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
    {
      l1En = 'A car covers first half distance at 30 km/h and second half at 60 km/h. Find average speed.'; l1Hi = 'एक कार आधी दूरी 30 km/h और आधी 60 km/h से तय करती है। औसत चाल ज्ञात करें।'; l1sEn = 'v_avg = 2(30)(60)/(30+60) = 40 km/h.'; l1sHi = 'v_avg = 2(30)(60)/(30+60) = 40 km/h.';
      l2En = 'A particle starts from rest with acceleration a = 4 m/s². Find distance covered in the 5th second.'; l2Hi = 'विराम से a = 4 m/s² से चलते कण द्वारा 5वें सेकंड में तय दूरी ज्ञात करें।'; l2sEn = 's₅ = 0 + ½(4)(2×5 − 1) = 18 m.'; l2sHi = 's₅ = 0 + ½(4)(2×5 − 1) = 18 m.';
      l3En = '[JEE Main] A particle moves along x-axis as x = (t − 2)² + 4(t − 2) (SI). Find the total distance travelled by it in the interval t = 0 to t = 5 s.'; l3Hi = '[JEE Main] एक कण x = (t − 2)² + 4(t − 2) (SI) के अनुसार चलता है। t = 0 से t = 5 s के बीच तय कुल दूरी ज्ञात करें।'; l3sEn = 'v = dx/dt = 2(t − 2) + 4 = 2t ≥ 0 for all t ≥ 0 (never reverses!). Distance = x(5) − x(0) = (9 + 12) − (4 − 8) = 21 − (−4) = 25 m.'; l3sHi = 'v = dx/dt = 2(t − 2) + 4 = 2t ≥ 0 for all t ≥ 0 (never reverses!). Distance = x(5) − x(0) = (9 + 12) − (4 − 8) = 21 − (−4) = 25 m.';
      l5En = '[Olympiad / Irodov] A point moves rectilinearly with deceleration proportional to the cube of its velocity: dv/dt = −k v³. At t = 0 its velocity is v₀. Find (i) velocity as a function of distance x, and (ii) total distance covered and time elapsed when velocity drops to v₀/n.'; l5Hi = '[Olympiad / Irodov] एक कण मंदन dv/dt = −k v³ से सीधी रेखा में चलता है (t=0 पर वेग v₀)। (i) दूरी x के फलन में वेग v(x), तथा (ii) वेग v₀/n होने तक तय दूरी व समय ज्ञात करें।'; l5sEn = '(i) v(dv/dx) = −kv³ ⇒ −dv/v² = k dx ⇒ 1/v − 1/v₀ = kx ⇒ v = v₀/(1 + kv₀x). (ii) At v = v₀/n: x = (n−1)/(kv₀). From dv/v³ = −k dt: ½(1/v² − 1/v₀²) = kt ⇒ t = (n² − 1)/(2kv₀²).'; l5sHi = '(i) v(dv/dx) = −kv³ ⇒ −dv/v² = k dx ⇒ 1/v − 1/v₀ = kx ⇒ v = v₀/(1 + kv₀x). (ii) At v = v₀/n: x = (n−1)/(kv₀). From dv/v³ = −k dt: ½(1/v² − 1/v₀²) = kt ⇒ t = (n² − 1)/(2kv₀²).';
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
      out += '<h3>18. ' + L('Topic Summary & Revision Notes', 'Topic का Summary और Revision Notes') + '</h3><div class="good notes-only"><ul><li>' + L(info.defEn, info.defHi) + '</li><li><b>' + L('Key Formula:', 'मुख्य सूत्र:') + '</b> ' + info.fx[0][2] + '</li></ul></div>';
      out += '</div>';
      return out;
    }

    return {
      h: sec.h,
      dg: info.dgOverride || sec.dg || null,
      d3: isCar3D ? 'motiontrack' : null,
      cap: sec.cap || { en: tEn, hi: tHi },
      cap3: sec.cap3 || sec.cap || { en: tEn, hi: tHi },
      body: { en: buildBody(false), hi: buildBody(true) }
    };
  }

  var ch2 = CH.filter(function (c) { return c.id === 'physics-motion-straight-line'; })[0];
  if (ch2 && Array.isArray(ch2.sections)) {
    ch2.sections = ch2.sections.map(upgradeSection);
  }
})();
