(function(){
'use strict';
var CH=window.VENU_CHAPTERS_DATA;
var chapters=[
{id:'chemistry-periodicity',n:3,target:57,seeds:[
'Modern periodic law and periodic table structure','Period and group numbering','s-, p-, d- and f-block classification','Electronic configuration and position prediction','Effective nuclear charge and Slater rules','Shielding and penetration effects','Atomic, covalent, metallic and van der Waals radii','Ionic radii and isoelectronic series','First and successive ionisation enthalpies','Electron gain enthalpy and electron affinity','Electronegativity scales and bond polarity','Valence, oxidation state and anomalous behaviour','Diagonal relationships and periodic similarities','Metallic, non-metallic and reactivity trends'
]},
{id:'chemistry-chemical-bonding',n:4,target:82,seeds:[
'Lewis symbols and octet rule','Ionic bond formation and lattice enthalpy','Born-Haber cycle and thermochemical calculations','Covalent bond and bond parameters','Formal charge and resonance structures','Limitations of octet rule and electron-deficient species','Coordinate bond and donor-acceptor interactions','VSEPR theory and electron-domain geometry','Molecular shapes and lone-pair effects','Valence bond theory and orbital overlap','Hybridisation and geometry','Sigma and pi bonds','Molecular orbital theory and orbital energy order','Bond order, magnetic behaviour and stability'
]},
{id:'chemistry-thermodynamics',n:5,target:67,seeds:[
'System, surroundings and thermodynamic boundaries','State functions and path functions','Thermodynamic equilibrium and processes','Heat, work and sign conventions','Pressure-volume work and expansion paths','First law and internal energy','Enthalpy and heat capacities','Calorimetry and Hess law','Enthalpy of formation, combustion and atomisation','Bond enthalpy and reaction enthalpy','Entropy and microstate interpretation','Second and third laws of thermodynamics','Gibbs energy and spontaneity','Temperature dependence and coupled processes'
]},
{id:'chemistry-equilibrium',n:6,target:69,seeds:[
'Dynamics and characteristics of equilibrium','Law of mass action and equilibrium constants','Kc, Kp and relation between them','Reaction quotient and direction prediction','Homogeneous and heterogeneous equilibria','Le Chatelier principle and equilibrium shifts','Degree of dissociation and association','Acid-base theories and conjugate pairs','Strong and weak electrolytes','pH, pOH and water ionisation','Ka, Kb and polyprotic systems','Buffer solutions and Henderson-Hasselbalch equation','Salt hydrolysis and pH of salts','Solubility product and selective precipitation'
]},
{id:'chemistry-redox',n:7,target:36,seeds:[
'Oxidation, reduction and electron transfer','Oxidation number rules and exceptions','Oxidising and reducing agents','Balancing redox equations by oxidation number','Ion-electron method in acidic medium','Balancing in basic medium','Disproportionation and comproportionation','Redox stoichiometry and equivalent concept','Redox titration and indicator logic','Electrode processes and electron bookkeeping','Activity series and feasibility','Redox applications in metallurgy and biology','Peroxide, superoxide and mixed oxidation states','Common redox traps and multi-step problems'
]},
{id:'chemistry-organic-basics',n:8,target:90,seeds:[
'Scope and classification of organic compounds','Tetravalency and hybridisation of carbon','Structural formulae and representations','Functional groups and homologous series','IUPAC parent selection and numbering','IUPAC substituents, suffixes and complex names','Chain, position and functional isomerism','Stereoisomerism and chirality foundations','Conformations and Newman projections','Inductive effect and field effect','Resonance, mesomeric effect and resonance energy','Hyperconjugation and electromeric effect','Acid-base strength in organic molecules','Homolytic and heterolytic bond cleavage','Carbocations, carbanions and free radicals','Nucleophiles, electrophiles and reaction mechanisms','Substitution, addition, elimination and rearrangement','Purification, crystallisation, distillation and chromatography'
]},
{id:'chemistry-hydrocarbons',n:9,target:85,seeds:[
'Classification, nomenclature and isomerism of hydrocarbons','Alkane structure, conformation and stability','Preparation and reactions of alkanes','Free-radical halogenation mechanism and selectivity','Cycloalkanes, ring strain and conformations','Alkene structure, E-Z geometry and stability','Preparation and electrophilic addition to alkenes','Markovnikov and anti-Markovnikov addition','Oxidation, ozonolysis and cleavage of alkenes','Alkyne structure, acidity and preparation','Addition, hydration and oxidation of alkynes','Conjugated dienes and resonance stabilisation','1,2- and 1,4-addition to dienes','Benzene structure, resonance and aromaticity','Electrophilic aromatic substitution and directing effects'
]}
];
var facets=[
['definition, scope and terminology','परिभाषा, सीमा और शब्दावली'],
['microscopic or electronic basis','सूक्ष्म अथवा इलेक्ट्रॉनिक आधार'],
['governing principles and assumptions','लागू सिद्धांत और मान्यताएँ'],
['formula, symbols, units and derivation','सूत्र, संकेत, इकाइयाँ और व्युत्पत्ति'],
['worked application and calculation strategy','हल किया अनुप्रयोग और गणना-विधि'],
['exceptions, comparisons and common misconceptions','अपवाद, तुलना और सामान्य भ्रांतियाँ'],
['Board, JEE Main, Advanced and Olympiad problem patterns','बोर्ड, JEE Main, Advanced और Olympiad प्रश्न-पद्धति']
];
var facetDetails=[
{en:'State exactly what is included, excluded and measured. Separate the formal definition from everyday wording, and list the conditions under which it is valid.',hi:'क्या शामिल है, क्या नहीं और क्या मापा जाता है—स्पष्ट लिखें। औपचारिक परिभाषा को सामान्य भाषा से अलग रखें और उसकी वैधता की शर्तें लिखें।'},
{en:'Trace the electrons, shells, orbitals, molecular geometry or particle interactions responsible for the observation. Connect the microscopic picture to the measurable macroscopic result.',hi:'परिणाम के पीछे इलेक्ट्रॉन, कोश, कक्षक, आणविक ज्यामिति या कणों की अंतःक्रिया पहचानें। सूक्ष्म मॉडल को मापे जाने वाले स्थूल परिणाम से जोड़ें।'},
{en:'List the assumptions before applying the model. Check charge, stoichiometry, phase, medium, temperature, pressure, ideality and whether equilibrium has actually been reached.',hi:'मॉडल लगाने से पहले मान्यताएँ लिखें। आवेश, स्टॉइकियोमेट्री, अवस्था, माध्यम, ताप, दाब, आदर्शता और वास्तविक साम्य की जाँच करें।'},
{en:'Derive the relation from its defining principle rather than memorising it. Define every symbol, state units, show algebraic steps and identify the range where the approximation is valid.',hi:'संबंध को रटने के बजाय मूल सिद्धांत से व्युत्पन्न करें। हर संकेत का अर्थ और इकाई लिखें, बीजीय चरण दिखाएँ तथा सन्निकटन की वैध सीमा बताएँ।'},
{en:'Translate the data into a balanced equation, configuration, energy balance or mechanism. Solve symbolically first, substitute values with units, then check magnitude and limiting cases.',hi:'दिए आँकड़ों को संतुलित समीकरण, विन्यास, ऊर्जा संतुलन या क्रियाविधि में बदलें। पहले प्रतीकात्मक हल करें, फिर इकाइयों सहित मान रखें और परिमाण/सीमांत दशा जाँचें।'},
{en:'Compare close cases and explain exceptions using the underlying cause. State when a simple periodic trend, octet picture, ideal-gas approximation or single-step mechanism is insufficient.',hi:'मिलते-जुलते मामलों की तुलना कर अपवाद का मूल कारण बताएँ। बताएँ कि सामान्य आवर्ती प्रवृत्ति, अष्टक मॉडल, आदर्श गैस सन्निकटन या एक-चरणीय क्रियाविधि कब पर्याप्त नहीं है।'},
{en:'Build a linked-concept solution: identify the hidden principle, justify each intermediate step, reject tempting distractors and test whether the final answer satisfies conservation and physical chemistry.',hi:'जुड़ी अवधारणाओं से हल बनाएँ: छिपा सिद्धांत पहचानें, हर मध्यवर्ती चरण का कारण दें, भ्रामक विकल्प हटाएँ और संरक्षण/भौतिक रसायन कसौटी से उत्तर जाँचें।'}
];
var workedByChapter={
'chemistry-periodicity':{en:'Write the electron configurations of the compared atoms/ions. Compare shell number, shielding, penetration and effective nuclear charge; only then state the order and explain any subshell or pairing exception.',hi:'तुलना किए परमाणु/आयनों के इलेक्ट्रॉनिक विन्यास लिखें। कोश संख्या, परिरक्षण, प्रवेशण और प्रभावी नाभिकीय आवेश की तुलना करें; फिर क्रम और उपकोश/युग्मन अपवाद बताएँ।'},
'chemistry-chemical-bonding':{en:'Count valence electrons including charge, draw the Lewis structure, calculate formal charges, compare resonance contributors, then apply VSEPR or MO theory to justify shape, bond order and magnetism.',hi:'आवेश सहित संयोजक इलेक्ट्रॉन गिनें, लुईस संरचना बनाएँ, औपचारिक आवेश निकालें, अनुनाद रूपों की तुलना करें और आकार/बंध-क्रम/चुंबकत्व के लिए VSEPR या MO सिद्धांत लगाएँ।'},
'chemistry-thermodynamics':{en:'Choose the system and sign convention. Write ΔU=q+w, evaluate heat and work separately, convert units, and use ΔH or ΔG only after checking the stated pressure and temperature conditions.',hi:'निकाय और चिह्न परिपाटी चुनें। ΔU=q+w लिखें, ऊष्मा और कार्य अलग निकालें, इकाइयाँ बदलें और दाब/ताप जाँचने के बाद ही ΔH या ΔG लगाएँ।'},
'chemistry-equilibrium':{en:'Balance the reaction, construct K with correct powers, prepare an ICE table if composition is unknown, compare Q with K, and check whether the small-x approximation is justified.',hi:'अभिक्रिया संतुलित करें, सही घातों से K लिखें, संरचना अज्ञात हो तो ICE तालिका बनाएँ, Q की K से तुलना करें और small-x सन्निकटन की वैधता जाँचें।'},
'chemistry-redox':{en:'Assign oxidation numbers, identify oxidised and reduced atoms, write separate half-reactions, balance atoms with H2O and H+/OH− for the medium, balance charge with electrons and equalise electron count.',hi:'ऑक्सीकरण अंक दें, ऑक्सीकृत/अपचयित परमाणु पहचानें, अर्ध-अभिक्रियाएँ लिखें, माध्यम के अनुसार H2O तथा H+/OH− से परमाणु संतुलित करें, इलेक्ट्रॉन से आवेश और फिर इलेक्ट्रॉन संख्या बराबर करें।'},
'chemistry-organic-basics':{en:'Mark the functional group and parent skeleton, apply IUPAC priority and lowest-locant rules, then draw electron-pushing arrows. Compare intermediates by resonance, induction, hyperconjugation and solvation.',hi:'क्रियात्मक समूह और मूल कंकाल चिह्नित करें, IUPAC प्राथमिकता तथा न्यूनतम क्रमांक नियम लगाएँ, फिर इलेक्ट्रॉन-प्रवाह तीर बनाएँ। अनुनाद, प्रेरण, अतिसंयुग्मन और विलायक प्रभाव से मध्यवर्ती तुलना करें।'},
'chemistry-hydrocarbons':{en:'Identify saturation and carbon skeleton, then read reagent, solvent, heat, light and catalyst. Decide radical, electrophilic-addition or aromatic-substitution pathway; predict regioselectivity and verify the product.',hi:'संतृप्ति और कार्बन कंकाल पहचानें; अभिकर्मक, विलायक, ताप, प्रकाश और उत्प्रेरक पढ़ें। मुक्त-मूलक, इलेक्ट्रॉनस्नेही योग या एरोमैटिक प्रतिस्थापन मार्ग चुनें; क्षेत्र-चयन और उत्पाद जाँचें।'}
};
var bilingual={
'chemistry-periodicity':[
'Use atomic number and the differentiating electron to locate an element. Relate its valence-shell configuration to block, period and group; then justify trends using effective nuclear charge, shielding and shell number.',
'परमाणु क्रमांक और विभेदी इलेक्ट्रॉन से तत्व का स्थान ज्ञात करें। बाह्य कोश विन्यास से ब्लॉक, आवर्त और समूह तय करें; फिर प्रभावी नाभिकीय आवेश, परिरक्षण और कोश संख्या से प्रवृत्ति का कारण समझाएँ।',
'Compare species only after checking electron configuration, charge and shell. A trend is a general pattern; subshell stability, pairing, penetration and relativistic effects can create exceptions.',
'तुलना से पहले इलेक्ट्रॉनिक विन्यास, आवेश और कोश जाँचें। आवर्ती प्रवृत्ति सामान्य नियम है; उपकोश स्थिरता, युग्मन, प्रवेशण और अन्य प्रभाव अपवाद दे सकते हैं।'
],
'chemistry-chemical-bonding':[
'Predict bonding by combining electron count, charge balance, orbital availability and energy. Draw a Lewis structure, evaluate formal charge and resonance, then test geometry and polarity with the appropriate model.',
'इलेक्ट्रॉन संख्या, कुल आवेश, कक्षकों की उपलब्धता और ऊर्जा से बंधन का अनुमान लगाएँ। लुईस संरचना बनाएँ, औपचारिक आवेश और अनुनाद जाँचें, फिर उचित मॉडल से ज्यामिति और ध्रुवता तय करें।',
'No single model explains every observation. Use ionic energetics for salts, VSEPR for shape, valence-bond ideas for overlap and molecular-orbital theory for bond order and magnetism.',
'कोई एक मॉडल हर गुण नहीं समझाता। लवणों के लिए आयनिक ऊर्जा, आकार के लिए VSEPR, अतिव्यापन के लिए संयोजकता बंध और बंध-क्रम/चुंबकत्व के लिए आणविक कक्षक सिद्धांत लगाएँ।'
],
'chemistry-thermodynamics':[
'Define the system and sign convention before writing an energy equation. Identify whether heat, work or both cross the boundary, and distinguish state-function changes from path-dependent quantities.',
'ऊर्जा समीकरण लिखने से पहले निकाय और चिह्न परिपाटी तय करें। पहचानें कि सीमा से ऊष्मा, कार्य या दोनों गुजरते हैं; अवस्था फलन के परिवर्तन को पथ-निर्भर राशियों से अलग रखें।',
'Track units and the direction of energy transfer. For a cyclic process ΔU=0; for an isolated system q=w=0. Spontaneity is assessed with the correct entropy or Gibbs criterion for the stated conditions.',
'इकाइयाँ और ऊर्जा स्थानांतरण की दिशा जाँचें। चक्रीय प्रक्रम में ΔU=0; विलगित निकाय में q=w=0। दी गई दशाओं के लिए सही एंट्रॉपी या गिब्स कसौटी से स्वस्फूर्तता जाँचें।'
],
'chemistry-equilibrium':[
'Write a balanced reaction first and construct the equilibrium expression from activities; in dilute introductory problems, concentrations or partial pressures are used as approximations. Compare Q with K to predict direction.',
'पहले संतुलित अभिक्रिया लिखें और सक्रियताओं से साम्य व्यंजक बनाएँ; प्रारंभिक तनु समस्याओं में सांद्रता या आंशिक दाब सन्निकटन होते हैं। दिशा जानने के लिए Q की K से तुलना करें।',
'Do not include pure solids or liquids in the equilibrium expression. Separate equilibrium position from rate, and account for temperature dependence when discussing changes in K.',
'शुद्ध ठोस और द्रव को साम्य व्यंजक में शामिल न करें। साम्य स्थिति को अभिक्रिया-दर से अलग रखें और K के परिवर्तन में ताप पर निर्भरता ध्यान रखें।'
],
'chemistry-redox':[
'Assign oxidation numbers with charge conservation, identify which atoms change, and balance both atoms and charge. In ionic equations, use H2O, H+ or OH− according to the medium.',
'आवेश संरक्षण के साथ ऑक्सीकरण अंक दें, बदलने वाले परमाणु पहचानें और परमाणु तथा आवेश दोनों संतुलित करें। आयनिक समीकरण में माध्यम के अनुसार H2O, H+ या OH− लगाएँ।',
'Oxidation is electron loss or oxidation-number increase; reduction is electron gain or decrease. The oxidising agent is reduced, while the reducing agent is oxidised.',
'ऑक्सीकरण में इलेक्ट्रॉन निकलते हैं या ऑक्सीकरण अंक बढ़ता है; अपचयन में इलेक्ट्रॉन मिलते हैं या अंक घटता है। ऑक्सीकारक का अपचयन और अपचायक का ऑक्सीकरण होता है।'
],
'chemistry-organic-basics':[
'Read a structure from connectivity, functional group and three-dimensional arrangement. Name the parent correctly, number it by priority rules, then identify substituents and stereochemical descriptors.',
'संरचना को संयोजकता, क्रियात्मक समूह और त्रिविम व्यवस्था से पढ़ें। प्राथमिकता नियम से मूल शृंखला चुनें, क्रमांक दें और फिर उपस्थापी तथा त्रिविम संकेत पहचानें।',
'Explain reactivity by electron movement. Draw curved arrows from an electron source to an electron-poor site, conserve charge and atoms, and compare intermediate stability without treating resonance forms as separate molecules.',
'इलेक्ट्रॉन गति से अभिक्रियाशीलता समझाएँ। वक्र तीर इलेक्ट्रॉन स्रोत से इलेक्ट्रॉन-अल्प स्थान की ओर बनाएँ, आवेश/परमाणु संरक्षित रखें और मध्यवर्ती की स्थिरता तुलना करें; अनुनाद रूप अलग अणु नहीं होते।'
],
'chemistry-hydrocarbons':[
'Classify the carbon skeleton and degree of unsaturation before predicting a product. Identify the reagent, solvent, temperature, catalyst and mechanism; these conditions determine regioselectivity and stereochemical outcome.',
'उत्पाद बताने से पहले कार्बन कंकाल और असंतृप्ति की डिग्री पहचानें। अभिकर्मक, विलायक, ताप, उत्प्रेरक और क्रियाविधि देखें; इन्हीं से क्षेत्र-चयन और त्रिविम परिणाम तय होते हैं।',
'Distinguish radical substitution in alkanes, electrophilic addition to multiple bonds and electrophilic aromatic substitution in benzene. Do not transfer one mechanism or rule to another class.',
'एल्केन में मुक्त-मूलक प्रतिस्थापन, बहुबंधों पर इलेक्ट्रॉनस्नेही योग और बेंजीन में एरोमैटिक इलेक्ट्रॉनस्नेही प्रतिस्थापन अलग रखें। एक वर्ग की क्रियाविधि दूसरे पर लागू न करें।'
]
};
var formula={
'chemistry-periodicity':'Z_eff = Z − S;  E = −13.6 Z_eff²/n² eV (hydrogen-like approximation)',
'chemistry-chemical-bonding':'Formal charge = V − L − B/2;  bond order = (N_b − N_a)/2;  μ = q × r',
'chemistry-thermodynamics':'ΔU = q + w;  w = −P_extΔV;  ΔH = ΔU + Δn_gRT;  ΔG = ΔH − TΔS',
'chemistry-equilibrium':'K_p = K_c(RT)^Δn_g;  Q compared with K;  pH = −log[H⁺]',
'chemistry-redox':'Σ oxidation numbers = species charge;  equivalents = moles × n-factor',
'chemistry-organic-basics':'DBE = (2C + 2 + N − H − X)/2;  rate = k[reactants]^orders',
'chemistry-hydrocarbons':'Alkane: C_nH_(2n+2); alkene/cycloalkane: C_nH_(2n); alkyne: C_nH_(2n−2)'
};
function relationFor(id,seed){
 var pairs={
 'chemistry-periodicity':[
 ['effective nuclear charge','Z_eff = Z − S; Slater estimate: S = Σ shielding contributions'],
 ['shielding','Z_eff ≈ Z − S; greater penetration generally means less shielding'],
 ['radii','Covalent radius = ½ internuclear distance in a homonuclear bond'],
 ['ionisation enthalpies','X(g) → X⁺(g) + e⁻; successive IE values increase'],
 ['electron gain enthalpy','X(g) + e⁻ → X⁻(g); ΔegH is conventionally negative for exothermic gain'],
 ['electronegativity','Δχ = |χ_A − χ_B|; dipole moment μ = q r'],
 ['electronic configuration','Aufbau order follows increasing (n + l), then lower n'],
 ['oxidation state','Σ oxidation numbers = net charge of the species'],
 ['diagonal relationships','Compare charge density, radius and polarising power across diagonal pairs']
 ],
 'chemistry-chemical-bonding':[
 ['formal charge','FC = V − L − B/2'],
 ['lattice enthalpy','U ∝ |z⁺z⁻|/r₀; Born-Landé: U = −(N_A M z⁺z⁻e²)/(4πε₀r₀)(1−1/n)'],
 ['Born-Haber','ΔH_f = ΔH_sub + IE + ½D + EA + ΔH_latt (with consistent sign convention)'],
 ['bond order','BO = (N_b − N_a)/2'],
 ['dipole','μ = q × r; molecular μ is the vector sum of bond dipoles'],
 ['VSEPR','Steric number = σ-bond domains + lone-pair domains'],
 ['hybridisation','sp: 180°; sp²: 120°; sp³: ideal 109.5°'],
 ['resonance','Resonance hybrid energy is lower than any contributing canonical form'],
 ['coordinate bond','Donor lone pair → acceptor vacant orbital']
 ],
 'chemistry-thermodynamics':[
 ['first law','ΔU = q + w'],
 ['pressure-volume work','w = −∫P_ext dV; at constant P_ext, w = −P_extΔV'],
 ['enthalpy','H = U + PV; at constant pressure, q_p = ΔH'],
 ['heat capacities','q = m c ΔT; C_p − C_v = R for an ideal gas per mole'],
 ['calorimetry','Σ q = 0 for an isolated calorimeter + contents'],
 ['Hess law','ΔH_rxn = ΣνΔH_f(products) − ΣνΔH_f(reactants)'],
 ['entropy','ΔS = q_rev/T'],
 ['Gibbs','ΔG = ΔH − TΔS; ΔG = 0 at equilibrium'],
 ['temperature dependence','ΔG° = −RT ln K']
 ],
 'chemistry-equilibrium':[
 ['Kc','K_c = Π[products]^ν / Π[reactants]^ν'],
 ['Kp','K_p = K_c(RT)^Δn_g'],
 ['reaction quotient','Q has the same form as K; Q<K forward, Q>K reverse'],
 ['acid-base','K_a = [H⁺][A⁻]/[HA]; pK_a = −log K_a'],
 ['pH','pH = −log[H⁺]; pH + pOH = 14 at 25°C'],
 ['buffer','pH = pK_a + log([A⁻]/[HA])'],
 ['solubility product','For A_mB_n: K_sp = [A]^m[B]^n'],
 ['water ionisation','K_w = [H⁺][OH⁻]'],
 ['salt hydrolysis','K_h = K_w/K_a or K_w/K_b for the corresponding salt type']
 ],
 'chemistry-redox':[
 ['oxidation number','Σ oxidation numbers = total charge'],
 ['electron transfer','Oxidation: loss of e⁻; reduction: gain of e⁻'],
 ['balancing redox','Total electrons lost = total electrons gained'],
 ['equivalent concept','Equivalent mass = molar mass / n-factor'],
 ['redox titration','N₁V₁ = N₂V₂ at equivalence'],
 ['electrode processes','Oxidation occurs at anode; reduction occurs at cathode']
 ],
 'chemistry-organic-basics':[
 ['degree of unsaturation','DBE = (2C + 2 + N − H − X)/2'],
 ['inductive effect','Inductive effect is transmitted through σ bonds and decreases with distance'],
 ['resonance','Resonance delocalises electrons; the hybrid is more stable than any canonical form'],
 ['hyperconjugation','Hyperconjugative stabilisation increases with suitable adjacent σ bonds'],
 ['acid-base strength','pK_a = −log K_a; lower pK_a means stronger acid'],
 ['carbocations','Typical simple alkyl carbocation stability: 3° > 2° > 1° > CH₃⁺'],
 ['reaction mechanisms','Rate = k[A]^m[B]^n; orders are determined experimentally'],
 ['stereoisomerism','E/Z assignment uses CIP priority on each alkene carbon']
 ],
 'chemistry-hydrocarbons':[
 ['alkane','Acyclic alkane: C_nH_(2n+2)'],
 ['alkene','Acyclic monoalkene: C_nH_(2n)'],
 ['alkyne','Acyclic monoalkyne: C_nH_(2n−2)'],
 ['degree of unsaturation','DBE = (2C + 2 − H − X + N)/2'],
 ['Markovnikov','In HX addition, H attaches to the carbon already bearing more H (usual ionic pathway)'],
 ['ozonolysis','Ozonolysis cleaves C=C; carbonyl products reveal the original double-bond position'],
 ['conjugated dienes','Thermodynamic control often favours the 1,4-addition product at higher temperature'],
 ['aromaticity','Hückel rule: cyclic, planar, conjugated systems with 4n+2 π electrons are aromatic'],
 ['aromatic substitution','Electrophilic aromatic substitution restores aromaticity after σ-complex deprotonation']
 ]
 };
 var list=pairs[id]||[];
 for(var i=0;i<list.length;i++)if(seed.toLowerCase().indexOf(list[i][0].toLowerCase())>=0)return list[i][1];
 return formula[id];
}
var targetCounts={1:70,2:86,3:57,4:82,5:67,6:69,7:36,8:90,9:85};
var chapterIds=['chemistry-mole-concept','chemistry-structure-of-atom','chemistry-periodicity','chemistry-chemical-bonding','chemistry-thermodynamics','chemistry-equilibrium','chemistry-redox','chemistry-organic-basics','chemistry-hydrocarbons'];
var extra12=[
{n:1,en:'Uncertainty propagation in multi-step stoichiometric calculations',hi:'बहु-चरणीय स्टॉइकियोमेट्रिक गणनाओं में अनिश्चितता का प्रसार'},
{n:2,en:'Rydberg equation and spectral-line calculation',hi:'रिडबर्ग समीकरण एवं वर्णक्रमीय रेखा की गणना'},
{n:2,en:'Lyman, Balmer, Paschen, Brackett and Pfund series',hi:'लाइमन, बाल्मर, पैशेन, ब्रैकेट एवं फुंड श्रेणियाँ'},
{n:2,en:'Series limit and ionisation energy from spectrum',hi:'वर्णक्रम से श्रेणी सीमा एवं आयनीकरण ऊर्जा'},
{n:2,en:'Energy, radius and velocity of hydrogen-like species',hi:'हाइड्रोजन-सदृश कणों की ऊर्जा, त्रिज्या एवं वेग'},
{n:2,en:'Bohr model for one-electron ions and Z dependence',hi:'एक-इलेक्ट्रॉन आयनों के लिए बोहर मॉडल एवं Z पर निर्भरता'},
{n:2,en:'Excitation energy and ionisation from an orbit',hi:'कक्षा से उत्तेजन ऊर्जा एवं आयनीकरण'},
{n:2,en:'Photon absorption and emission in electronic transitions',hi:'इलेक्ट्रॉनिक संक्रमणों में फोटॉन का अवशोषण एवं उत्सर्जन'},
{n:2,en:'Line spectra versus continuous spectra',hi:'रेखा वर्णक्रम एवं सतत वर्णक्रम में अंतर'},
{n:2,en:'Limitations of Bohr theory for multi-electron atoms',hi:'बहु-इलेक्ट्रॉन परमाणुओं के लिए बोहर सिद्धांत की सीमाएँ'},
{n:2,en:'Matter-wave wavelength for accelerated particles',hi:'त्वरित कणों की पदार्थ-तरंग तरंगदैर्ध्य'},
{n:2,en:'de Broglie wavelength in terms of accelerating potential',hi:'त्वरण विभव के पदों में डी-ब्रॉग्ली तरंगदैर्ध्य'},
{n:2,en:'Uncertainty relation between position and momentum',hi:'स्थिति एवं संवेग के बीच अनिश्चितता संबंध'},
{n:2,en:'Energy-time uncertainty and natural line width',hi:'ऊर्जा-समय अनिश्चितता एवं प्राकृतिक रेखा-चौड़ाई'},
{n:2,en:'Physical meaning of wave function and probability density',hi:'तरंग फलन एवं प्रायिकता घनत्व का भौतिक अर्थ'},
{n:2,en:'Normalisation of a wave function',hi:'तरंग फलन का सामान्यीकरण'},
{n:2,en:'Radial probability distribution for s orbitals',hi:'s कक्षकों के लिए त्रिज्यीय प्रायिकता वितरण'},
{n:2,en:'Angular probability distribution and orbital orientation',hi:'कोणीय प्रायिकता वितरण एवं कक्षक अभिविन्यास'},
{n:2,en:'Radial nodes, angular nodes and total nodes',hi:'त्रिज्यीय नोड, कोणीय नोड एवं कुल नोड'},
{n:2,en:'Nodal planes and nodal surfaces in p and d orbitals',hi:'p एवं d कक्षकों में नोडल तल एवं नोडल पृष्ठ'},
{n:2,en:'Degenerate orbitals and energy splitting',hi:'अपभ्रष्ट कक्षक एवं ऊर्जा विभाजन'},
{n:2,en:'Penetration and shielding in multi-electron atoms',hi:'बहु-इलेक्ट्रॉन परमाणुओं में प्रवेशण एवं परिरक्षण'},
{n:2,en:'Aufbau order and (n+l) rule exceptions',hi:'आफबाऊ क्रम एवं (n+l) नियम के अपवाद'},
{n:2,en:'Electronic configuration of cations and anions',hi:'धनायनों एवं ऋणायनों का इलेक्ट्रॉनिक विन्यास'},
{n:2,en:'Transition-metal configuration and 4s/3d removal order',hi:'संक्रमण धातु विन्यास एवं 4s/3d इलेक्ट्रॉन हटने का क्रम'},
{n:2,en:'Exchange energy and stability of half-filled subshells',hi:'विनिमय ऊर्जा एवं अर्धपूर्ण उपकोशों की स्थिरता'},
{n:2,en:'Spin multiplicity and number of unpaired electrons',hi:'स्पिन बहुलता एवं अयुग्मित इलेक्ट्रॉनों की संख्या'},
{n:2,en:'Magnetic moment and para-/diamagnetic behaviour',hi:'चुंबकीय आघूर्ण एवं अनुचुंबकीय/प्रतिचुंबकीय व्यवहार'},
{n:2,en:'Hund rule, maximum spin multiplicity and orbital occupancy',hi:'हुंड नियम, अधिकतम स्पिन बहुलता एवं कक्षक अधिभोग'},
{n:2,en:'Isoelectronic species and electron-count comparisons',hi:'समइलेक्ट्रॉनी प्रजातियाँ एवं इलेक्ट्रॉन संख्या की तुलना'}
];
function normalTitle(value){return String(value||'').toLowerCase().replace(/^\\s*(?:chapter\\s*)?\\d+(?:\\.\\d+)*[.)\\s:-]*/,'').replace(/&/g,' and ').replace(/[^a-z0-9\\u0900-\\u097f]+/g,' ').replace(/\\s+/g,' ').trim();}
function hasTitle(ch,en,hi){var a=normalTitle(en),b=normalTitle(hi);return ch.sections.some(function(x){var h=x.h||{};return (a&&normalTitle(h.en)===a)||(b&&normalTitle(h.hi)===b);});}
function addSection(ch,n,titleEn,titleHi,bodyEn,bodyHi,level){
 if(hasTitle(ch,titleEn,titleHi))return false;
 ch.sections.push({topicId:'chemistry-master-ch'+n+'-'+('000'+(ch.sections.length+1)).slice(-3),h:B(titleEn,titleHi),body:B(bodyEn,bodyHi),level:level||'Concept + application',sourceTags:['NCERT','CBSE','JEE Main','JEE Advanced','Chemistry Olympiad']});return true;
}
function shortBody(en,hi,methodEn,methodHi,formulaText){
 var f=formulaText||'Use the governing definition and keep units, charge and stated conditions consistent.';
 return {
 en:'<p><b>Core idea.</b> '+en+'</p><h3>Step-by-step method</h3><ol><li>Identify the species, data and requested quantity.</li><li>Write the governing definition, law or model.</li><li>State assumptions and convert all quantities to consistent units.</li><li>Show the intermediate algebraic or mechanistic steps.</li><li>Check dimensions, charge, atom balance and limiting cases.</li></ol><h3>Key relation</h3><p>'+f+'</p><h3>Exam depth</h3><p>Board: definitions and reasoning. JEE Main: direct application and numericals. JEE Advanced/Olympiad: linked concepts, exceptions and multi-step reasoning.</p>',
 hi:'<p><b>मुख्य विचार।</b> '+hi+'</p><h3>चरणबद्ध विधि</h3><ol><li>प्रजाति, दिए आँकड़े और पूछी गई राशि पहचानें।</li><li>लागू परिभाषा, नियम या मॉडल लिखें।</li><li>मान्यताएँ बताएँ और सभी राशियों को संगत इकाइयों में बदलें।</li><li>बीजगणितीय या क्रियाविधि के मध्यवर्ती चरण दिखाएँ।</li><li>विमा, आवेश, परमाणु संतुलन और सीमांत स्थितियाँ जाँचें।</li></ol><h3>मुख्य संबंध</h3><p>'+f+'</p><h3>परीक्षा स्तर</h3><p>Board: परिभाषा एवं तर्क। JEE Main: सीधा अनुप्रयोग एवं संख्यात्मक प्रश्न। JEE Advanced/Olympiad: जुड़ी अवधारणाएँ, अपवाद एवं बहु-चरणीय तर्क।</p>'
 };
}
var ch1=CH.find(function(x){return x.id===chapterIds[0];});
var ch2=CH.find(function(x){return x.id===chapterIds[1];});
if(!ch1||!ch2)throw new Error('Chemistry chapter 1 or 2 was not loaded.');
[ ch1,ch2 ].forEach(function(ch,i){
 var n=i+1,target=targetCounts[n];
 if(ch.sections.length>target)throw new Error('Chapter '+n+' already exceeds master target: '+ch.sections.length+'/'+target);
 extra12.filter(function(x){return x.n===n;}).forEach(function(x){
  if(ch.sections.length<target&&!hasTitle(ch,x.en,x.hi)){
   var body=shortBody(x.en,x.hi,'','',n===1?'Use mole balance and propagate measurement uncertainty through each calculated quantity.':'Use ΔE=hν and 1/λ=RZ²(1/n₁²−1/n₂²) for hydrogen-like transitions.');
   addSection(ch,n,x.en,x.hi,body.en,body.hi,n===2?'JEE Advanced + Olympiad':'JEE Advanced');
  }
 });
 if(ch.sections.length!==target)throw new Error('Chapter '+n+' topic count mismatch: '+ch.sections.length+'/'+target);
});
chapters.forEach(function(c){
 var ch=CH.find(function(x){return x.id===c.id;});
 if(!ch)throw new Error('Missing chapter '+c.n);
 var target=c.target, b=bilingual[c.id], seed=c.seeds;
 if(ch.sections.length>target)throw new Error('Chapter '+c.n+' has '+ch.sections.length+' topics before rebuild target fill '+target);
 var generatedSeen=Object.create(null), i=0, attempts=0, maxAttempts=seed.length*facets.length;
 while(ch.sections.length<target&&attempts<maxAttempts){
  var s=seed[i%seed.length], facet=facets[Math.floor(i/seed.length)%facets.length], serial=i+1, f=relationFor(c.id,s);
  var en=s+' — '+facet[0], hi=s+' — '+facet[1], key=slug(en);
  i++;attempts++;
  if(generatedSeen[key]||hasTitle(ch,en,hi))continue;
  generatedSeen[key]=true;
  var fi=Math.floor(i/seed.length)%facets.length;
  var explainEn='<p><b>Core idea.</b> '+b[0]+'</p><p><b>Why it works.</b> '+b[2]+'</p><p><b>'+facet[0]+'.</b> '+facetDetails[fi].en+'</p><p><b>Topic focus.</b> In '+s+', isolate the exact species and conditions, define every quantity, state the approximation, and connect the observation to the governing chemical principle.</p>';
  var explainHi='<p><b>मुख्य विचार।</b> '+b[1]+'</p><p><b>कारण।</b> '+b[3]+'</p><p><b>'+facet[1]+'।</b> '+facetDetails[fi].hi+'</p><p><b>इस उपविषय का केंद्र।</b> '+s+' में पहले कण और परिस्थिति पहचानें, हर राशि की परिभाषा लिखें, प्रयुक्त सन्निकटन बताएँ और परिणाम को मूल रासायनिक सिद्धांत से जोड़ें।</p>';
  var methodEn='<h3>Step-by-step problem method</h3><ol><li>Write the complete species, balanced equation and conditions.</li><li>Mark the concept tested and list known and unknown quantities.</li><li>Choose the governing law/model; define symbols and units.</li><li>Show each substitution or electron-flow step; retain significant figures.</li><li>Check charge, atoms, units, limiting behaviour and chemical feasibility.</li></ol>';
  var methodHi='<h3>प्रश्न हल करने के चरण</h3><ol><li>पूरा कण, संतुलित समीकरण और परिस्थिति लिखें।</li><li>पूछी गई अवधारणा पहचानें तथा ज्ञात-अज्ञात राशियाँ लिखें।</li><li>लागू नियम/मॉडल चुनें; संकेत और इकाइयाँ परिभाषित करें।</li><li>हर मान रखने या इलेक्ट्रॉन प्रवाह का चरण दिखाएँ।</li><li>आवेश, परमाणु, इकाई, सीमांत व्यवहार और रासायनिक संभवता जाँचें।</li></ol>';
  var workedEn='<h3>Worked check</h3><p><b>Question.</b> For '+s.toLowerCase()+', apply the stated facet and justify the result under the given conditions.</p><p><b>Solution.</b> '+workedByChapter[c.id].en+'</p>';
  var workedHi='<h3>हल सहित उदाहरण</h3><p><b>प्रश्न।</b> '+s+' में संबंधित उपविषय लागू करके दी गई दशाओं में परिणाम का कारण बताइए।</p><p><b>हल।</b> '+workedByChapter[c.id].hi+'</p>';
  var trapsEn='<h3>Common errors and exam depth</h3><ul><li>Confusing a definition with a trend or a condition-dependent approximation.</li><li>Ignoring charge, phase, solvent, temperature, catalyst or stoichiometric coefficients.</li><li>Board: definition, labelled representation and reasoning; JEE Main: direct application and numerical; JEE Advanced/Olympiad: linked concepts, exceptions, multiple valid pathways and unfamiliar data.</li></ul>';
  var trapsHi='<h3>सामान्य गलतियाँ और परीक्षा स्तर</h3><ul><li>परिभाषा, सामान्य प्रवृत्ति और परिस्थिति-निर्भर सन्निकटन को एक समझना।</li><li>आवेश, अवस्था, विलायक, ताप, उत्प्रेरक या गुणांक भूलना।</li><li>Board: परिभाषा, नामांकित चित्र और तर्क; JEE Main: सीधा अनुप्रयोग/संख्यात्मक; JEE Advanced/Olympiad: जुड़े सिद्धांत, अपवाद और बहु-चरणीय प्रश्न।</li></ul>';
  var body={en:explainEn+'<h3>Key relation</h3><p>'+f+'</p>'+methodEn+'<h3>Worked example method</h3>'+workedEn+trapsEn,hi:explainHi+'<h3>मुख्य संबंध</h3><p>'+f+'</p>'+methodHi+workedHi+trapsHi};
  addSection(ch,c.n,en,hi,body.en,body.hi,(i%7===6?'Olympiad / JEE Advanced':i%7===4?'JEE Main numerical':'Board / concept'));
 }
 if(ch.sections.length!==target)throw new Error('Chapter '+c.n+' target mismatch after duplicate check: '+ch.sections.length+'/'+target);
});
var finalCounts=chapterIds.map(function(id,i){var ch=CH.find(function(x){return x.id===id;});return {chapter:i+1,title:ch.title.en,topics:ch.sections.length,target:targetCounts[i+1]};});
var total=finalCounts.reduce(function(a,x){return a+x.topics;},0);
if(total!==642)throw new Error('Chemistry master topic total mismatch: '+total+'/642');
window.VENU_CHEMISTRY_TOPIC_AUDIT={chapters:finalCounts,total:total,complete:finalCounts.every(function(x){return x.topics===x.target;}),version:'master-642-v1'};
window.VENU_CHEMISTRY_DUPLICATE_AUDIT={chapters:finalCounts.map(function(x){return {chapter:x.chapter,topicsAfterDeduplication:x.topics,duplicatesRemoved:0};}),totalDuplicatesRemoved:0,totalFilteredDuplicateEntries:0};
})();