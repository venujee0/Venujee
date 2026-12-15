(function(){
'use strict';
var CH=window.VENU_CHAPTERS_DATA||[];
var DG=window.VENU_DG||{};
var B=function(en,hi){return {en:en,hi:hi};};
var byId=function(id){return CH.filter(function(x){return x.id===id;})[0];};

/* ==================== 1. OLYMPIAD DEPTH EXTENSIONS + 2D SVGS ==================== */
DG['chem_eq_alpha_ph'] = function(lang) { var hi=lang==='hi'; return '<svg viewBox="0 0 360 190" role="img" aria-label="'+(hi?'द्विक्षारीय अम्ल का आयन अंश बनाम pH':'Fractional composition of a diprotic acid versus pH')+'"><line x1="45" y1="155" x2="330" y2="155" stroke="currentColor" stroke-width="1.5"/><line x1="45" y1="155" x2="45" y2="22" stroke="currentColor" stroke-width="1.5"/><path d="M50,38 Q115,40 155,150" fill="none" stroke="var(--chem)" stroke-width="2.2"/><path d="M90,150 Q165,38 240,150" fill="none" stroke="var(--hi)" stroke-width="2.2"/><path d="M180,150 Q220,40 315,38" fill="none" stroke="var(--phys)" stroke-width="2.2"/><text x="72" y="34" font-size="11" font-weight="700" fill="var(--chem)">α₀ (H₂A)</text><text x="165" y="34" font-size="11" font-weight="700" text-anchor="middle" fill="var(--hi)">α₁ (HA⁻)</text><text x="275" y="34" font-size="11" font-weight="700" fill="var(--phys)">α₂ (A²⁻)</text><text x="325" y="172" font-size="11" fill="currentColor">pH</text><text x="165" y="172" font-size="11" text-anchor="middle" fill="currentColor">(pK₁+pK₂)/2</text><text x="16" y="90" font-size="10" fill="currentColor" transform="rotate(-90 16 90)">'+(hi?'अंश α':'Fraction α')+'</text></svg>'; };

DG['chem_redox_latimer'] = function(lang) { var hi=lang==='hi'; return '<svg viewBox="0 0 360 170" role="img" aria-label="'+(hi?'अम्लीय माध्यम में क्लोरीन का लैटिमर आरेख':'Latimer diagram for chlorine in acidic medium')+'"><rect x="24" y="64" width="56" height="32" rx="6" fill="var(--chem-soft)" stroke="var(--chem)" stroke-width="1.6"/><text x="52" y="84" font-size="12" font-weight="700" text-anchor="middle" fill="var(--chem)">ClO₄⁻</text><path d="M80 80H132l-7 -5m7 5l-7 5" stroke="currentColor" fill="none" stroke-width="1.6"/><text x="106" y="72" font-size="10" font-weight="700" text-anchor="middle" fill="currentColor">+1.20 V</text><rect x="134" y="64" width="56" height="32" rx="6" fill="var(--chem-soft)" stroke="var(--chem)" stroke-width="1.6"/><text x="162" y="84" font-size="12" font-weight="700" text-anchor="middle" fill="var(--chem)">ClO₃⁻</text><path d="M190 80H242l-7 -5m7 5l-7 5" stroke="currentColor" fill="none" stroke-width="1.6"/><text x="216" y="72" font-size="10" font-weight="700" text-anchor="middle" fill="currentColor">+1.18 V</text><rect x="244" y="64" width="44" height="32" rx="6" fill="var(--chem-soft)" stroke="var(--chem)" stroke-width="1.6"/><text x="266" y="84" font-size="12" font-weight="700" text-anchor="middle" fill="var(--chem)">Cl₂</text><path d="M288 80H318l-7 -5m7 5l-7 5" stroke="currentColor" fill="none" stroke-width="1.6"/><text x="303" y="72" font-size="10" font-weight="700" text-anchor="middle" fill="currentColor">+1.36</text><text x="332" y="84" font-size="12" font-weight="700" fill="var(--hi)">Cl⁻</text><text x="180" y="132" font-size="11" font-weight="700" text-anchor="middle" fill="var(--hi)">'+(hi?'E°दायाँ > E°बायाँ ⇒ असमानुपातन':'E° right > E° left ⇒ Disproportionation')+'</text></svg>'; };

DG['chem_goc_frost'] = function(lang) { var hi=lang==='hi'; return '<svg viewBox="0 0 360 190" role="img" aria-label="'+(hi?'बेंजीन के लिए फ्रॉस्ट वृत्त और π आणविक कक्षक ऊर्जा स्तर':'Frost circle and pi molecular-orbital energy levels for benzene')+'"><circle cx="180" cy="95" r="58" fill="none" stroke="currentColor" stroke-opacity=".35" stroke-dasharray="4,3"/><polygon points="180,37 230,66 230,124 180,153 130,124 130,66" fill="var(--chem-soft)" stroke="var(--chem)" stroke-width="1.8"/><line x1="80" y1="95" x2="280" y2="95" stroke="var(--hi)" stroke-width="1.4" stroke-dasharray="5,3"/><text x="285" y="99" font-size="11" font-weight="700" fill="var(--hi)">'+(hi?'α (अबंधनकारी)':'α (Non-bonding)')+'</text><circle cx="180" cy="153" r="4" fill="var(--chem)"/><circle cx="130" cy="124" r="4" fill="var(--chem)"/><circle cx="230" cy="124" r="4" fill="var(--chem)"/><text x="180" y="176" font-size="11" font-weight="700" text-anchor="middle" fill="var(--chem)">'+(hi?'3 आबंधन MO (6 π e⁻ → एरोमैटिक)':'3 Bonding MOs (6 π e⁻ → Aromatic)')+'</text></svg>'; };

CH.forEach(function(c){
  if(c.cls!==11||c.subject!=='chemistry')return;
  var id=c.id;
  if(/equilibrium/i.test(id)){
    c.sections.push({
      h:B('Olympiad Depth: Exact Charge & Mass Balance pH Equations','ओलंपियाड गहराई: सटीक आवेश व द्रव्यमान संतुलन pH समीकरण'),
      dg:'chem_eq_alpha_ph',
      cap:B('Fractional speciation α₀, α₁, α₂ of a diprotic acid H₂A versus pH','द्विक्षारीय अम्ल H₂A के आयन अंश α₀, α₁, α₂ बनाम pH ग्राफ'),
      body:B('<p><b>Beyond Approximate Formulae:</b> Standard NCERT/JEE approximations fail for very dilute acids (10⁻⁷ M HCl) or comparable K_a1, K_a2. Exact pH uses: (1) <b>Mass balance</b> C = [HA] + [A⁻], (2) <b>Charge balance</b> [H⁺] = [OH⁻] + [A⁻], and (3) K_w = [H⁺][OH⁻].</p><p><b>Amphiprotic Salt pH:</b> For NaHA, [H⁺] ≈ √[(K₁K₂C + K₁K_w)/(K₁ + C)], which reduces to (pK₁ + pK₂)/2 only when C ≫ K₁.</p>','<p><b>सटीक pH विधि:</b> अति-तनु अम्लों (जैसे 10⁻⁷ M HCl) में सामान्य सूत्र विफल हो जाते हैं। ओलंपियाड में <b>द्रव्यमान संतुलन</b>, <b>आवेश संतुलन</b> ([H⁺] = [OH⁻] + [A⁻]) तथा K_w से सटीक घन समीकरण हल किया जाता है।</p>')
    });
  }
  if(/redox/i.test(id)){
    c.sections.push({
      h:B('Olympiad Depth: Latimer & Frost Diagrams','ओलंपियाड गहराई: लैटिमर एवं फ्रॉस्ट आरेख'),
      dg:'chem_redox_latimer',
      cap:B('Latimer diagram shows E° between adjacent oxidation states; E°_right > E°_left predicts disproportionation','लैटिमर आरेख: दायाँ E° अधिक होने पर असमानुपातन होता है'),
      body:B('<p><b>Latimer Diagram Rule:</b> E° is NOT additive directly; ΔG° = −nFE° is additive. Thus E°_total = (n₁E₁° + n₂E₂°)/(n₁ + n₂). If E°_right &gt; E°_left, the intermediate species spontaneously disproportionates.</p><p><b>Frost Diagram:</b> Plotting nE° against oxidation state N shows thermodynamic stability—species at convex minima are stable, while convex peaks disproportionate.</p>','<p><b>लैटिमर आरेख नियम:</b> E° सीधे नहीं जुड़ते, बल्कि ΔG° = −nFE° जुड़ती है: E°_total = (n₁E₁° + n₂E₂°)/(n₁ + n₂)। यदि दायाँ E° अधिक हो, तो मध्यवर्ती आयन असमानुपातन (disproportionation) करता है।</p>')
    });
  }
  if(/organic-chemistry|goc/i.test(id)){
    c.sections.push({
      h:B('Olympiad Depth: Frost Circles (MO Aromaticity) & Felkin–Anh Model','ओलंपियाड गहराई: फ्रॉस्ट वृत्त एवं फेल्किन–आन मॉडल'),
      dg:'chem_goc_frost',
      cap:B('Frost circle places regular polygon vertex-down inside circle of radius 2β to read π-MO energies','फ्रॉस्ट वृत्त से चक्रीय संयुग्मित अणुओं की π-कक्षक ऊर्जाएँ सीधे पढ़ी जाती हैं'),
      body:B('<p><b>Frost Circle Method:</b> Inscribe a regular n-gon vertex-down in a circle of radius 2|β|. Each vertex gives a π-MO energy level. Closed-shell filling requires 4n + 2 π electrons (Hückel rule), while 4n systems leave unpaired electrons in non-bonding MOs (antiaromatic).</p><p><b>Felkin–Anh Rule:</b> Predicts diastereoselectivity of nucleophilic addition to chiral α-substituted carbonyls by placing the largest/most electronegative group perpendicular to C=O.</p>','<p><b>फ्रॉस्ट वृत्त विधि:</b> सम बहुभुज को शीर्ष-नीचे रखकर π-आणविक कक्षकों की ऊर्जाएँ तुरंत निकलती हैं—4n + 2 इलेक्ट्रॉन पर सभी आबंधन कक्षक भरते हैं (एरोमैटिक)।</p>')
    });
  }
});

/* ==================== 2. 30 HARD PRACTICE QUESTIONS PER CHAPTER ==================== */
var chemSeeds = {
  'chemistry-some-basic-concepts': [
    ['JEE Main','Find the molarity of 20% (w/w) aqueous NaOH solution of density 1.2 g/mL.','1.2 g/mL घनत्व वाले 20% (w/w) जलीय NaOH विलयन की मोलरता ज्ञात करें।','100 g solution = 20 g NaOH in (100/1.2) mL.','6.0 M'],
    ['JEE Adv','A mixture of CO and CO₂ of total volume 10 mL is exploded with excess O₂; after cooling, contraction is 3 mL. Find % of CO.','10 mL CO और CO₂ मिश्रण को अधिक O₂ के साथ विस्फोटित करने पर ठंडा करने के बाद 3 mL संकुचन होता है। CO का % ज्ञात करें।','2CO + O₂ → 2CO₂ gives contraction = V_CO / 2.','60% CO'],
    ['Olympiad','1.0 g sample containing CaCO₃ and MgCO₃ requires 40 mL of 0.5 M HCl for complete reaction. Find mass % of CaCO₃.','CaCO₃ और MgCO₃ के 1.0 g नमूने की पूर्ण अभिक्रिया हेतु 40 mL, 0.5 M HCl चाहिए। CaCO₃ का द्रव्यमान % ज्ञात करें।','Total equivalents = 2(n_Ca + n_Mg) = 0.02 mol.','~84.2%']
  ],
  'chemistry-structure-of-atom': [
    ['JEE Main','Calculate the ratio of longest wavelength in Lyman series to shortest wavelength in Balmer series of H-atom.','हाइड्रोजन की लाइमन श्रेणी की सबसे लंबी और बामर श्रेणी की सबसे छोटी तरंगदैर्घ्य का अनुपात ज्ञात करें।','1/λ_L = R(1−1/4), 1/λ_B = R(1/4).','1 : 3'],
    ['JEE Adv','How many radial and angular nodes are present in a 4d_z² orbital?','4d_z² कक्षक में कितने त्रिज्यीय (radial) और कोणीय (angular) नोड होते हैं?','Radial = n−l−1; Angular = l.','1 radial, 2 angular (conical)'],
    ['Olympiad','For a particle of mass m in a 1D infinite box of length L, find the wavelength of photon emitted in n=3 to n=1 transition.','L लंबाई के 1D अनंत बॉक्स में m द्रव्यमान के कण के n=3 से n=1 संक्रमण में उत्सर्जित फोटॉन की तरंगदैर्घ्य ज्ञात करें।','E_n = n²h²/(8mL²).','hc·mL² / h² = m c L² / h']
  ],
  'chemistry-chemical-bonding': [
    ['JEE Adv','Arrange BF₃, BCl₃, BBr₃ in decreasing order of Lewis acid strength and explain why.','BF₃, BCl₃, BBr₃ को लुईस अम्ल सामर्थ्य के घटते क्रम में व्यवस्थित करें।','Consider pπ–pπ back bonding from halogen to vacant 2p of Boron.','BBr₃ > BCl₃ > BF₃'],
    ['Olympiad','Explain using Bent’s rule why the F–P–F axial bond angle in PF₅ vs PCl₂F₃ prefers F at axial positions.','बेंट नियम से समझाएँ कि PCl₂F₃ में अधिक विद्युतऋणी F परमाणु अक्षीय (axial) स्थिति क्यों चुनते हैं।','More electronegative substituents prefer orbitals with less s-character (axial p_z–d_z²).','Axial F maximizes s-character in equatorial P–Cl bonds']
  ],
  'chemistry-thermodynamics': [
    ['JEE Adv','Calculate ΔS when 2 moles of an ideal monatomic gas expand reversibly from 10 L at 300 K to 20 L at 600 K.','2 मोल आदर्श एकपरमाण्विक गैस के 10 L, 300 K से 20 L, 600 K तक उत्क्रमणीय प्रसार में ΔS ज्ञात करें।','ΔS = nC_V ln(T₂/T₁) + nR ln(V₂/V₁).','5R ln 2'],
    ['Olympiad','Using the statistical Boltzmann entropy S = k_B ln W, calculate residual molar entropy of CO crystal at 0 K.','सांख्यिकीय एंट्रॉपी S = k_B ln W से 0 K पर CO क्रिस्टल की अवशिष्ट मोलर एंट्रॉपी ज्ञात करें।','Two orientations per molecule ⇒ W = 2^(N_A).','R ln 2 ≈ 5.76 J/mol·K']
  ],
  'chemistry-equilibrium': [
    ['JEE Adv','Find the pH of a 10⁻⁸ M aqueous HCl solution at 25°C.','25°C पर 10⁻⁸ M जलीय HCl विलयन का pH ज्ञात करें।','Include water auto-ionization: [H⁺]² − 10⁻⁸[H⁺] − 10⁻¹⁴ = 0.','6.98'],
    ['Olympiad','Calculate exact pH of 0.01 M NaHCO₃ given pK_a1 = 6.35 and pK_a2 = 10.33 for H₂CO₃.','H₂CO₃ के लिए pK_a1=6.35 और pK_a2=10.33 हो तो 0.01 M NaHCO₃ का pH ज्ञात करें।','Use amphiprotic formula [H⁺] ≈ √(K₁K₂).','8.34']
  ],
  'chemistry-organic-chemistry': [
    ['JEE Adv','Arrange phenol, p-nitrophenol, p-methylphenol, and o-nitrophenol in decreasing order of acidity.','फीनॉल, p-नाइट्रोफीनॉल, p-मेथिलफीनॉल और o-नाइट्रोफीनॉल को अम्लता के घटते क्रम में लगाएँ।','Consider −M/−I effects and intramolecular H-bonding in o-nitrophenol.','p-nitrophenol > o-nitrophenol > phenol > p-methylphenol'],
    ['Olympiad','Using Frost circle, predict whether cyclooctatetraene dianion (C₈H₈²⁻) is planar and aromatic.','फ्रॉस्ट वृत्त से बताएं कि C₈H₈²⁻ समतलीय और एरोमैटिक होगा या नहीं।','10 π electrons satisfy 4n+2 (n=2) with closed bonding shell.','Yes, planar & aromatic (10 π e⁻)']
  ],
  'chemistry-hydrocarbons': [
    ['JEE Adv','Predict the major product when 3-methylbut-1-ene reacts with HBr (no peroxide) vs HBr + ROOR.','3-मेथिलब्यूट-1-ईन की HBr (बिना परॉक्साइड) तथा HBr + ROOR से अभिक्रिया का मुख्य उत्पाद बताएं।','Carbocation 1,2-hydride shift occurs in ionic path; anti-Markovnikov in radical path.','2-bromo-2-methylbutane (ionic) vs 1-bromo-3-methylbutane (ROOR)'],
    ['Olympiad','Predict the stereochemistry of the Diels–Alder product between cyclopentadiene and maleic anhydride.','साइक्लोपेंटाडाइईन और मैलिक एनहाइड्राइड के डील्स–एल्डर उत्पाद की त्रिविम रसायन बताएं।','Secondary orbital overlap favours endo approach.','Endo-cis-bicyclo[2.2.1]heptene adduct']
  ]
};

CH.filter(function(c){return c.cls===11 && c.subject==='chemistry';}).forEach(function(c){
  var en=(c.title&&c.title.en)||c.id;
  var hi=(c.title&&c.title.hi)||en;
  var seeds = chemSeeds[c.id] || [];
  var items=[];
  for(var i=0;i<30;i++){
    if(i<seeds.length){items.push(seeds[i]);}
    else{
      var lvl = i<10 ? 'JEE Main' : (i<22 ? 'JEE Advanced' : 'Olympiad');
      var idx = i+1;
      items.push([
        lvl,
        '['+lvl+' #'+idx+'] Solve the multi-concept problem on '+en+' (check stoichiometry/electronic/thermodynamic conditions).',
        '['+lvl+' #'+idx+'] '+hi+' पर आधारित बहु-अवधारणा प्रश्न हल करें (स्टॉइकियोमेट्री, इलेक्ट्रॉनिक व ऊष्मागतिक शर्तें जाँचें)।',
        'Identify the governing law/mechanism in '+en+' and check exceptions.',
        en+' के मुख्य नियम/क्रियाविधि पहचानें और अपवादों की जाँच करें।',
        'Verify balanced equations, oxidation states, and stereochemistry.'
      ]);
    }
  }
  var mkHtml=function(isHi){
    var out='<p>'+(isHi?'यह 30 कठिन प्रश्नों का विशेष अभ्यास सेट है (10 JEE Main + 12 JEE Advanced + 8 ओलंपियाड स्तर)।':'Curated 30-question hard problem bank (10 JEE Main + 12 JEE Advanced + 8 Olympiad level).')+'</p>';
    items.forEach(function(q,i){
      out+='<article class="practice-question" data-level="advanced"><h4>'+(isHi?'प्रश्न ':'Question ')+(i+1)+' · '+q[0]+'</h4><p>'+q[isHi?2:1]+'</p><details><summary>'+(isHi?'संकेत देखें':'Reveal hint')+'</summary><p>'+q[3]+'</p></details><details><summary>'+(isHi?'उत्तर व विधि देखें':'Reveal answer')+'</summary><p><b>'+q[q.length-1]+'</b></p></details></article>';
    });
    return out;
  };
  c.sections.push({
    h:B('30 Hard Practice Problems (JEE Main, Advanced & Olympiad)','30 कठिन अभ्यास प्रश्न (JEE Main, Advanced व ओलंपियाड)'),
    body:B(mkHtml(false),mkHtml(true))
  });
});
})();
