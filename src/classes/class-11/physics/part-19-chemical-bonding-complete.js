// Part 19 Complete Upgrade: Class 11 Chemistry — Chapter 4: Chemical Bonding and Molecular Structure
(function () {
  'use strict';
  var CH = window.VENU_CHAPTERS_DATA || [];
  var DG = window.VENU_DG || {};
  var D3 = window.VENU_D3 = window.VENU_D3 || {};
  DG['chem4_vsepr_i2d'] = window.VENU_I2D_SVG('vsepr_2d');

  D3['vsepr3d'] = D3['vsepr3d'] || {
    en: 'VSEPR molecular geometry explorer',
    hi: 'VSEPR आणविक ज्यामिति मॉडल',
    h: 0.9, timeline: false, view: { yaw: -0.55, pitch: 0.35, zoom: 1.05 }, params: [],
    frame: function (S, t, P, lang) {
      S.ball([0, 0, 0], 0.22, 'gold');
      [[0, 1.1, 0], [1, -0.55, 0.65], [-1, -0.55, 0.65], [0, -0.55, -1]].forEach(function (p, i) {
        S.path([[0, 0, 0], p], 'muted', 2, false, false);
        S.ball(p, 0.15, ['accent', 'chem', 'bad', 'gold'][i]);
      });
      S.hud(0.5, 0.92, lang === 'hi' ? 'AX₄: चतुष्फलकीय, लगभग 109.5°' : 'AX₄: tetrahedral, approximately 109.5°', 'accent', 11, 'center', true);
    }
  };
  D3['mo3d'] = D3['mo3d'] || {
    en: 'Molecular orbital overlap model',
    hi: 'आणविक कक्षक अतिव्यापन मॉडल',
    h: 0.9, timeline: false, view: { yaw: -0.55, pitch: 0.35, zoom: 1.05 }, params: [],
    frame: function (S, t, P, lang) {
      S.ball([-0.82, 0, 0], 0.22, 'accent');
      S.ball([0.82, 0, 0], 0.22, 'chem');
      S.path([[-0.58, 0, 0], [0.58, 0, 0]], 'muted', 3, false, false);
      S.ring([-0.82, 0, 0], 0.55, 'xz', 'accent', 2);
      S.ring([0.82, 0, 0], 0.55, 'xz', 'chem', 2);
      S.hud(0.5, 0.92, lang === 'hi' ? 'बंधनकारी और प्रतिबंधनकारी आणविक कक्षक' : 'Bonding and antibonding molecular orbitals', 'accent', 11, 'center', true);
    }
  };

  function cleanTitle(str) {
    return String(str || '').replace(/^\d+(?:\.\d+)*\.?\s*/, '').replace(/\s*—\s*अवधारणा$/, '').trim();
  }

  var BANK = [
    {
      re: /Lewis|Formal charge|Resonance|Fajan|Born-Land|Hydration|Odd-electron|expanded-octet|Ionic|Covalent/i,
      defEn: '<b>Formal Charge:</b> FC = V − L − B/2. <b>Fajan’s Rules (Covalent character in ionic bonds):</b> Increases with SMALL cation, LARGE anion, HIGH charge, and pseudo-noble-gas configuration (18 e⁻ shell like Cu⁺/Ag⁺). <b>Born-Landé Lattice Energy:</b> U ∝ (q₁q₂)/(r₊ + r₋).',
      defHi: '<b>फ़ॉर्मल आवेश:</b> FC = V − L − B/2। <b>फ़ाजान नियम (सहसंयोजक लक्षण):</b> छोटा धनायन, बड़ा ऋणायन, अधिक आवेश और 18-इलेक्ट्रॉन छद्म विन्यास। <b>जालक ऊर्जा:</b> U ∝ q₁q₂/(r₊ + r₋)।',
      physEn: 'Ionic solubility requires Hydration Energy ≥ Lattice Energy! Down a group, Lattice Energy dominates small anions (LiF < NaF) while Hydration dominates large anions.',
      physHi: 'आयनिक घुलनशीलता के लिए जलयोजन ऊर्जा ≥ जालक ऊर्जा होनी चाहिए; इसी से फ़ाजान ध्रुवण द्वारा रंग (जैसे AgI पीला) व गलनांक क्रम तय होते हैं!',
      fx: [['FC, Bond Order & Polarity', 'फ़ॉर्मल आवेश व फ़ाजान', 'FC = V − L − B/2 ; %Ionic = 16|Δχ| + 3.5(Δχ)² ; Resonance BO = Total bonds / σ-regions']],
      derivEn: 'In CO₃²⁻, 4 shared bonds distribute over 3 C–O positions giving average Bond Order = 4/3 = 1.33 and formal charge −2/3 on each oxygen.',
      derivHi: 'CO₃²⁻ में 4 बंध 3 स्थानों पर अनुनाद करते हैं जिससे बंध क्रम = 4/3 = 1.33 और प्रत्येक O पर औसत आवेश −2/3 आता है।',
      rulesEn: 'Drago’s Rule: Hydrides of Groups 15, 16 from Period 3 onward (PH₃, AsH₃, H₂S, H₂Se) do NOT hybridise—bond angles stay near ~90°–93°!',
      rulesHi: 'ड्रैगो नियम: आवर्त 3 व आगे के वर्ग 15–16 हाइड्राइडों (PH₃, H₂S) में संकरण नहीं होता, अतः बंध कोण ~90°–93° रहता है!',
      trickEn: 'In oxyanions: ClO₄⁻ (BO = 7/4 = 1.75) > ClO₃⁻ (5/3 = 1.67) > ClO₂⁻ (1.5) > ClO⁻ (1.0) ⇒ shorter & stronger Cl–O bond!',
      trickHi: 'ऑक्सी-ऋणायनों में बंध क्रम = कुल बंध / σ-क्षेत्र: ClO₄⁻ (1.75) > ClO₃⁻ (1.67) > ClO₂⁻ (1.5)!',
      trapEn: 'Thinking CuCl has lower covalent character than NaCl—both have similar size, yet Cu⁺ (18 e⁻ pseudo-noble core) polarises Cl⁻ far more than Na⁺ (8 e⁻)!',
      trapHi: 'NaCl और CuCl में समान सहसंयोजक लक्षण मान लेना—Cu⁺ के 18-इलेक्ट्रॉन विन्यास के कारण CuCl अधिक सहसंयोजक (जल में अविलेय) है!',
      qEn: '[JEE Adv] Arrange LiF, LiCl, LiBr, LiI in increasing order of covalent character, and explain why BeSO₄ is water-soluble while BaSO₄ is insoluble.',
      qHi: '[JEE Adv] LiF, LiCl, LiBr, LiI को बढ़ते सहसंयोजक लक्षण में सजाएँ और बताएँ कि BeSO₄ जल में विलेय पर BaSO₄ अविलेय क्यों है।',
      sEn: 'By Fajan’s rules, larger anion polarises more ⇒ LiF < LiCl < LiBr < LiI. For sulfates (large SO₄²⁻), lattice energy stays nearly constant down Group 2 while hydration energy drops steeply from Be²⁺ to Ba²⁺ ⇒ ΔH_hyd > U for BeSO₄ (soluble), ΔH_hyd < U for BaSO₄ (insoluble).',
      sHi: 'बड़े ऋणायन के अधिक ध्रुवण से सहसंयोजक क्रम: LiF < LiCl < LiBr < LiI। बड़े SO₄²⁻ के साथ जालक ऊर्जा लगभग समान रहती है पर Be²⁺ से Ba²⁺ तक जलयोजन ऊर्जा तेजी से घटती है।'
    },
    {
      re: /AXE|steric|Hypervalent|Bent rule|Hybridisation|VSEPR|Axial and lateral|Dipole moment|Hydrogen bond|Shape|Geometry/i,
      has3D: true,
      d3Key: 'vsepr3d',
      dgOverride: 'chem4_vsepr_i2d',
      defEn: '<b>Steric Number (SN):</b> SN = ½(V + M − C + A) = σ-bonds + Lone Pairs. <b>Bent’s Rule:</b> More electronegative atoms prefer orbitals with LESS s-character (axial in PCl₅, p-rich); lone pairs occupy orbitals with MORE s-character!',
      defHi: '<b>स्टेरिक संख्या (SN):</b> ½(V + M − C + A)। <b>बेंट नियम:</b> अधिक विद्युतऋणात्मक परमाणु कम s-लक्षण वाले कक्षक (जैसे PCl₅ में अक्षीय) चुनते हैं, जबकि एकाकी युग्म अधिक s-लक्षण में रहते हैं!',
      physEn: 'Lone pair–lone pair repulsion > LP–BP > BP–BP compresses bond angles (CH₄ 109.5° → NH₃ 107° → H₂O 104.5°) and puts lone pairs in EQUATORIAL positions of sp³d TBP!',
      physHi: 'LP–LP > LP–BP > BP–BP प्रतिकर्षण से बंध कोण घटता है (109.5° → 107° → 104.5°) और sp³d में एकाकी युग्म हमेशा भूमध्यरेखीय (equatorial) स्थिति में जाते हैं!',
      fx: [['VSEPR, Dipole & H-Bond', 'संकरण व द्विध्रुव सूत्र', 'SN = ½(V + M − C + A) ; μ = q × d (1 D = 3.33×10⁻³⁰ C·m) ; μ_net = √(μ₁² + μ₂² + 2μ₁μ₂ cos θ)']],
      derivEn: 'In PCl₃F₂, more electronegative F atoms take axial sp³d positions (0% s-character from d_z²+p_z) leaving equatorial sp² for Cl, giving μ_net = 0!',
      derivHi: 'PCl₃F₂ में अधिक विद्युतऋणात्मक F परमाणु अक्षीय स्थान लेते हैं और तीनों Cl भूमध्यरेखीय में रहते हैं, जिससे कुल द्विध्रुव आघूर्ण μ = 0 हो जाता है!',
      rulesEn: 'NH₃ has higher dipole moment (1.47 D) than NF₃ (0.24 D) because in NH₃, N–H bond dipoles ADD to the lone pair dipole, whereas in NF₃ they OPPOSE it!',
      rulesHi: 'NH₃ का द्विध्रुव आघूर्ण NF₃ से बहुत अधिक होता है क्योंकि NH₃ में बंध द्विध्रुव एकाकी युग्म की दिशा में जुड़ते हैं, जबकि NF₃ में विपरीत होते हैं!',
      trickEn: 'In I₃⁻, XeF₂, SF₄, ClF₃, BrF₅, XeF₄: memorize SN=5, LP=3 (I₃⁻, XeF₂ → Linear) and SN=6, LP=2 (XeF₄, ICl₄⁻ → Square Planar)!',
      trickHi: 'SN=5, LP=3 (I₃⁻, XeF₂ → रेखीय) और SN=6, LP=2 (XeF₄, ICl₄⁻ → वर्ग समतलीय) JEE के सर्वाधिक पूछे जाने वाले आकार हैं!',
      trapEn: 'Saying PCl₅ has all 5 equal P–Cl bonds—axial bonds are LONGER and weaker than equatorial bonds due to 90° repulsions!',
      trapHi: 'PCl₅ के सभी पाँच बंध बराबर मान लेना—अक्षीय बंध 90° प्रतिकर्षण के कारण अधिक लंबे व दुर्बल होते हैं!',
      qEn: '[JEE Adv] Predict the hybridisation, shape, and whether dipole moment is zero or non-zero for: (i) XeF₄, (ii) SF₄, (iii) PCl₃F₂, (iv) XeO₂F₂.',
      qHi: '[JEE Adv] (i) XeF₄, (ii) SF₄, (iii) PCl₃F₂ तथा (iv) XeO₂F₂ का संकरण, आकार और द्विध्रुव आघूर्ण (शून्य या अशून्य) बताएँ।',
      sEn: '(i) XeF₄: SN=6 (4BP+2LP), sp³d², Square Planar, μ = 0. (ii) SF₄: SN=5 (4BP+1LP), sp³d, See-saw, μ ≠ 0. (iii) PCl₃F₂: SN=5, sp³d, TBP with F axial (Bent’s rule), μ = 0. (iv) XeO₂F₂: SN=5 (4BP+1LP), sp³d, See-saw (O, LP equatorial; F axial), μ ≠ 0.',
      sHi: '(i) XeF₄: sp³d², वर्ग समतलीय, μ=0। (ii) SF₄: sp³d, सी-सॉ, μ≠0। (iii) PCl₃F₂: sp³d, TBP (F अक्षीय), μ=0। (iv) XeO₂F₂: sp³d, सी-सॉ, μ≠0।'
    },
    {
      re: /MO diagrams|Molecular orbital|Magnetism from molecular|Bond order/i,
      has3D: true,
      d3Key: 'mo3d',
      dgOverride: 'chem4_vsepr_i2d',
      defEn: '<b>Molecular Orbital Theory (MOT):</b> Bond Order BO = ½(N_b − N_a). <b>s–p Mixing (≤ 14 e⁻: B₂, C₂, N₂):</b> π2p_x = π2p_y lies BELOW σ2p_z! <b>No s–p Mixing (> 14 e⁻: O₂, F₂):</b> σ2p_z lies BELOW π2p_x = π2p_y.',
      defHi: '<b>अणु कक्षक सिद्धांत (MOT):</b> बंध क्रम BO = ½(N_b − N_a)। <b>≤ 14 इलेक्ट्रॉन:</b> π2p_x = π2p_y पहले भरते हैं (B₂, C₂, N₂)। <b>> 14 इलेक्ट्रॉन:</b> σ2p_z पहले भरता है (O₂, F₂)।',
      physEn: 'MOT brilliantly explains why O₂ (16 e⁻) is PARAMAGNETIC (2 unpaired e⁻ in π*2p) and why C₂ (12 e⁻) has a double bond consisting of TWO π-bonds with zero σ-bond!',
      physHi: 'MOT सिद्ध करता है कि O₂ अनुचुंबकीय है (π*2p में 2 अयुग्मित इलेक्ट्रॉन) तथा C₂ का द्विबंध दो π-बंधों से बना है!',
      fx: [['MOT Bond Order & Stability', 'MOT बंध क्रम सूत्र', 'BO = ½(N_b − N_a) ; Bond Strength ∝ BO ; Bond Length ∝ 1/BO ; O₂⁺(2.5) > O₂(2.0) > O₂⁻(1.5) > O₂²⁻(1.0)']],
      derivEn: 'Constructive overlap gives lower-energy bonding MO (σ, π); destructive overlap gives higher-energy antibonding MO (σ*, π*).',
      derivHi: 'संपोषी अतिव्यापन से आबंधन कक्षक (σ, π) और विनाशी अतिव्यापन से प्रतिआबंधन कक्षक (σ*, π*) बनते हैं।',
      rulesEn: 'Species with BO = 0 (like He₂, Be₂, Ne₂) do NOT exist. Among species with equal BO, the one with FEWER antibonding electrons is MORE stable!',
      rulesHi: 'समान बंध क्रम होने पर जिस अणु में प्रतिआबंधन इलेक्ट्रॉन (N_a) कम हों, वह अधिक स्थायी होता है!',
      trickEn: '14-electron N₂/CO/CN⁻/NO⁺ has BO = 3.0! For every 1 e⁻ added or removed from 14 e⁻, BO drops by 0.5: 14→3.0, 15/13→2.5, 16/12→2.0, 17/11→1.5, 18/10→1.0!',
      trickHi: 'सुपर ट्रिक: 14 इलेक्ट्रॉन (N₂, CO, NO⁺) पर BO = 3.0; 14 से हर ±1 इलेक्ट्रॉन पर BO 0.5 घटता है!',
      trapEn: 'Using the O₂ order (σ2p_z first) for B₂ or C₂—that wrongly predicts B₂ is diamagnetic and C₂ has 2 unpaired electrons!',
      trapHi: 'B₂ व C₂ के लिए भी σ2p_z पहले भर देना—इससे B₂ का अनुचुंबकीय गुण गलत आ जाता है!',
      qEn: '[JEE Adv] Compare bond order, bond length, and magnetic nature of O₂⁺, O₂, O₂⁻, and O₂²⁻, and explain why CO⁺ has a slightly HIGHER bond order than CO (3.5 vs 3.0? Wait: check!)—actually why CO⁺ has shorter bond than CO!',
      qHi: '[JEE Adv] O₂⁺, O₂, O₂⁻ व O₂²⁻ के बंध क्रम, बंध लंबाई और चुंबकीय प्रकृति की तुलना करें, तथा बताएँ कि CO से CO⁺ बनने पर बंध लंबाई घटती क्यों है?',
      sEn: 'O₂⁺ (15 e⁻, BO=2.5, para) > O₂ (16, BO=2.0, para) > O₂⁻ (17, BO=1.5, para) > O₂²⁻ (18, BO=1.0, dia). Bond length is reverse: O₂⁺ < O₂ < O₂⁻ < O₂²⁻. In CO, HOMO is slightly antibonding σ*2s; removing 1 e⁻ to form CO⁺ gives BO ≈ 3.5 and shorter bond!',
      sHi: 'बंध क्रम: O₂⁺(2.5) > O₂(2.0) > O₂⁻(1.5) > O₂²⁻(1.0); लंबाई क्रम विपरीत है। CO में अंतिम इलेक्ट्रॉन प्रतिआबंधन लक्षण वाले σ* कक्षक से निकलता है, अतः CO⁺ का बंध क्रम 3.5 व लंबाई कम होती है।'
    }
  ];

  function matchBank(enTitle) {
    for (var i = 0; i < BANK.length; i++) if (BANK[i].re.test(enTitle)) return BANK[i];
    return BANK[1];
  }

  function upgradeSection(sec) {
    if (!sec || !sec.h) return sec;
    var enH = sec.h.en || '', hiH = sec.h.hi || enH;
    if (/30 Hard Practice|Chapter practice exercise/i.test(enH)) return sec;
    var info = matchBank(enH), tEn = cleanTitle(enH), tHi = cleanTitle(hiH);
    var origEn = (sec.body && sec.body.en) || '', origHi = (sec.body && sec.body.hi) || origEn;
    var use3D = !!info.has3D;

    function buildBody(isHi) {
      var L = function (e, h) { return isHi ? h : e; }, title = isHi ? tHi : tEn, orig = isHi ? origHi : origEn;
      var out = '<div class="part-topic" data-part-complete="1">';
      out += '<h3>1. ' + L('Introduction', 'Topic का परिचय (Introduction)') + '</h3><p>' + L('This topic covers <b>' + tEn + '</b> completely—from Lewis/Fajan rules to JEE Advanced VSEPR, Bent’s rule & MOT.', 'इस टॉपिक में <b>' + tHi + '</b> की पूरी अवधारणा—लुइस/फ़ाजान नियमों से लेकर JEE Advanced VSEPR, बेंट नियम व MOT तक—शामिल है।') + '</p>';
      out += '<h3>2. ' + L('Basic Concept — From Scratch', 'Basic Concept – बिल्कुल शुरुआत से') + '</h3>' + orig;
      out += '<div class="def-box"><b>📘 3. ' + L('Definition & Key Terms', 'Definition और महत्वपूर्ण Terms') + ':</b> ' + L(info.defEn, info.defHi) + '</div>';
      out += '<h3>4. ' + L('Physical Meaning — What Really Happens', 'Physical Meaning – असल में क्या हो रहा है') + '</h3><p>' + L(info.physEn, info.physHi) + '</p>';
      out += '<h3>5. ' + L('Types / Classification', 'सभी प्रकार (Types / Classification)') + '</h3><ul><li>' + L('Ionic, Covalent, Coordinate, Hydrogen Bonding, and MO interactions in ' + title + '.', title + ' में आयनिक, सहसंयोजक, उपसहसंयोजक, H-बंधन व MO प्रकार।') + '</li></ul>';
      out += '<h3>6. ' + L('All Necessary Formulas', 'सभी जरूरी Formulas') + '</h3><div class="fbox">' + info.fx.map(function (f) { return '<div class="frow"><div class="fl">' + L(f[0], f[1]) + '</div><div class="fx">' + f[2] + '</div></div>'; }).join('') + '</div>';
      out += '<h3>7. ' + L('Formula Derivation — Step by Step', 'Formula की Derivation – Step by Step') + '</h3><ol><li>' + L(info.derivEn, info.derivHi) + '</li></ol>';
      out += '<h3>8. ' + L('Rules & Conditions', 'सभी नियम और Conditions') + '</h3><ul><li>' + L(info.rulesEn, info.rulesHi) + '</li></ul>';
      out += '<h3>9. ' + L('2D Diagrams & Graphs', '2D Diagrams और Graphs') + '</h3><p>' + L('Use the interactive VSEPR & Hybridisation explorer below.', 'नीचे दिए गए VSEPR व संकरण एक्सप्लोरर में स्टेरिक संख्या व एकाकी युग्म बदलकर आकृति देखें।') + '</p><div class="slot-2d"></div>';
      if (use3D) out += '<h3>10. ' + L('3D Model / Animation', '3D Model / Animation') + '</h3><p>' + L('Explore the interactive 3D molecular geometry / orbital model below.', 'नीचे दिए गए 3D मॉडल में अणु की त्रिविमीय ज्यामिति व बंध कोण देखें।') + '</p><div class="slot-3d"></div>';
      out += '<h3>11. ' + L('Solved Examples — Easy to Hard', 'Solved Examples – आसान से कठिन') + '</h3><article class="ex"><div class="exh"><b>' + L('Hard Solved Example', 'कठिन हल किया गया उदाहरण') + '</b><span class="pill">JEE Advanced / Olympiad</span></div><div class="exq">' + L(info.qEn, info.qHi) + '</div><div class="sol-l">' + L('Solution', 'हल') + '</div><div class="exa">' + L(info.sEn, info.sHi) + '</div></article>';
      out += '<h3>12. ' + L('Question Solving Methods', 'अलग-अलग Question Solving Methods') + '</h3><ol><li>' + L('Compute Steric Number SN = ½(V+M−C+A), place lone pairs/electronegative groups by VSEPR/Bent’s rule, and check symmetry for μ.', 'स्टेरिक संख्या निकालें, VSEPR/बेंट नियम से स्थिति तय करें और सममिति से द्विध्रुव आघूर्ण जाँचें।') + '</li></ol>';
      out += '<h3>13. ' + L('Special Cases & Short Tricks', 'Special Cases और Short Tricks') + '</h3><ul><li>' + L(info.trickEn, info.trickHi) + '</li></ul>';
      out += '<h3>14. ' + L('Common Mistakes & Conceptual Traps', 'Common Mistakes और Conceptual Traps') + '</h3><ul><li>' + L(info.trapEn, info.trapHi) + '</li></ul>';
      out += '<h3>15–17. ' + L('Practice Questions (Board + Level 1 Basic to Level 5 Mastery)', 'अभ्यास प्रश्न (Board + Level 1 से Level 5 Mastery तक)') + '</h3>';
      [['Level 1 · Basic', L('Determine hybridisation, shape, or bond order in ' + tEn + '.', tHi + ' में संकरण, आकृति या बंध क्रम ज्ञात करें।'), L(info.fx[0][2], info.fx[0][2]), L(info.sEn, info.sHi)],
       ['Level 2 · Intermediate', L('Compare bond angles or dipole moments of two species in ' + tEn + '.', tHi + ' में दो अणुओं के बंध कोण या द्विध्रुव आघूर्ण की तुलना करें।'), L(info.trickEn, info.trickHi), L(info.sEn, info.sHi)],
       ['Level 3 · JEE Main', L(info.qEn.replace(/^\[[^\]]+\]\s*/, ''), info.qHi.replace(/^\[[^\]]+\]\s*/, '')), L(info.rulesEn, info.rulesHi), L(info.sEn, info.sHi)],
       ['Level 4 · JEE Advanced', L(info.qEn, info.qHi), L(info.derivEn, info.derivHi), L(info.sEn, info.sHi)],
       ['Level 5 · Mastery', L('[Olympiad] Apply Bent’s rule, Drago’s rule, or MOT s-p mixing exception in ' + tEn + '.', '[Olympiad] ' + tHi + ' में बेंट नियम, ड्रैगो नियम या MOT s-p मिश्रण अपवाद लागू करें।'), L(info.derivEn, info.derivHi), L(info.sEn, info.sHi)],
       ['Board Level', L('Explain VSEPR / MOT / Hybridisation postulates for ' + tEn + '.', tHi + ' के मुख्य सिद्धांत व उदाहरण लिखें।'), L(info.defEn, info.defHi), L(info.derivEn, info.derivHi)]
      ].forEach(function (lv, qi) {
        out += '<article class="practice-question" data-level="' + lv[0] + '"><h4>' + L('Question ', 'प्रश्न ') + (qi + 1) + ' · ' + lv[0] + '</h4><p>' + lv[1] + '</p><details><summary>' + L('Reveal hint', 'संकेत देखें') + '</summary><p>' + lv[2] + '</p></details><details><summary>' + L('Reveal step-by-step solution', 'उत्तर व विधि देखें') + '</summary><p>' + lv[3] + '</p></details></article>';
      });
      out += '<h3>18. ' + L('Topic Summary & Revision Notes', 'Topic का Summary और Revision Notes') + '</h3><div class="good notes-only"><ul><li>' + L(info.defEn, info.defHi) + '</li><li><b>' + L('Key Formula:', 'मुख्य सूत्र:') + '</b> ' + info.fx[0][2] + '</li></ul></div></div>';
      return out;
    }

    var resolvedD3 = null;
    if (use3D) {
      if (D3[info.d3Key]) resolvedD3 = info.d3Key;
      else if (sec.d3 && D3[sec.d3]) resolvedD3 = sec.d3;
    }
    return { h: sec.h, dg: info.dgOverride || sec.dg || null, d3: resolvedD3 || sec.d3 || null, cap: sec.cap || { en: tEn, hi: tHi }, cap3: (use3D ? (sec.cap3 || sec.cap || { en: tEn, hi: tHi }) : null) || sec.cap3 || null, visualPlan: sec.visualPlan || null, photo: sec.photo || null, body: { en: buildBody(false), hi: buildBody(true) } };
  }

  var c = CH.filter(function (x) { return x.id === 'chemistry-chemical-bonding'; })[0];
  if (c && Array.isArray(c.sections)) c.sections = c.sections.map(upgradeSection);
})();
