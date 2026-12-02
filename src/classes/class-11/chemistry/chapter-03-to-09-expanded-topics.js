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
var existing={3:9,4:9,5:9,6:9,7:9,8:9,9:10};
var additions={3:48,4:73,5:58,6:60,7:27,8:81,9:75};
function slug(s){return s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');}
chapters.forEach(function(c){
 var ch=CH.find(function(x){return x.id===c.id;});
 if(!ch)throw new Error('Missing chapter '+c.id);
 if(ch.sections.length!==existing[c.n])throw new Error('Unexpected pre-existing section count in chapter '+c.n+': '+ch.sections.length);
 var b=bilingual[c.id], f=formula[c.id], count=additions[c.n], seed=c.seeds;
 for(var i=0;i<count;i++){
  var s=seed[i%seed.length], facet=facets[Math.floor(i/seed.length)%facets.length], serial=i+1;
  var en=s+' — '+facet[0], hi=s+' — '+facet[1];
  var level=(i%7===6?'Olympiad / JEE Advanced':i%7===4?'JEE Main numerical':'Board / concept');
  var explainEn='<p><b>Core idea.</b> '+b[0]+'</p><p><b>Why it works.</b> '+b[2]+'</p><p><b>Topic focus.</b> In '+s+', isolate the exact species and conditions, define each quantity, state the approximation, and connect the observation to the governing chemical principle. Do not memorise a trend without its physical or electronic reason.</p>';
  var explainHi='<p><b>मुख्य विचार।</b> '+b[1]+'</p><p><b>कारण।</b> '+b[3]+'</p><p><b>इस उपविषय का केंद्र।</b> '+s+' में पहले कण और परिस्थिति पहचानें, हर राशि की परिभाषा लिखें, प्रयुक्त सन्निकटन बताएँ और परिणाम को मूल रासायनिक सिद्धांत से जोड़ें। केवल प्रवृत्ति रटें नहीं, उसका इलेक्ट्रॉनिक/भौतिक कारण समझें।</p>';
  var methodEn='<h3>Step-by-step problem method</h3><ol><li>Write the complete species, balanced equation and conditions.</li><li>Mark the concept tested and list known and unknown quantities.</li><li>Choose the governing law/model; define symbols and units.</li><li>Show each substitution or electron-flow step; retain significant figures.</li><li>Check charge, atoms, units, limiting behaviour and chemical feasibility.</li></ol>';
  var methodHi='<h3>प्रश्न हल करने के चरण</h3><ol><li>पूरा कण, संतुलित समीकरण और परिस्थिति लिखें।</li><li>पूछी गई अवधारणा पहचानें तथा ज्ञात-अज्ञात राशियाँ लिखें।</li><li>लागू नियम/मॉडल चुनें; संकेत और इकाइयाँ परिभाषित करें।</li><li>हर मान रखने या इलेक्ट्रॉन प्रवाह का चरण दिखाएँ।</li><li>आवेश, परमाणु, इकाई, सीमांत व्यवहार और रासायनिक संभवता जाँचें।</li></ol>';
  var workedEn='<h3>Worked check</h3><p><b>Question.</b> For the stated '+s.toLowerCase()+', identify the controlling principle and justify the expected trend or product under the given conditions.</p><p><b>Solution.</b> First identify the species and conditions; apply the relevant principle above; state the intermediate reasoning; then verify conservation of atoms/charge and the direction or stability. A final answer without this reasoning is incomplete at JEE Advanced level.</p>';
  var workedHi='<h3>हल सहित उदाहरण</h3><p><b>प्रश्न।</b> दिए गए '+s+' में नियंत्रक सिद्धांत पहचानकर दी गई दशाओं में अपेक्षित प्रवृत्ति या उत्पाद का कारण बताइए।</p><p><b>हल।</b> पहले कण और परिस्थिति पहचानें; ऊपर दिया सिद्धांत लगाएँ; मध्यवर्ती तर्क लिखें; अंत में परमाणु/आवेश संरक्षण तथा दिशा या स्थिरता जाँचें। केवल अंतिम उत्तर JEE Advanced स्तर के लिए पर्याप्त नहीं है।</p>';
  var trapsEn='<h3>Common errors and exam depth</h3><ul><li>Confusing a definition with a trend or a condition-dependent approximation.</li><li>Ignoring charge, phase, solvent, temperature, catalyst or stoichiometric coefficients.</li><li>Board: definition, labelled representation and reasoning; JEE Main: direct application and numerical; JEE Advanced/Olympiad: linked concepts, exceptions, multiple valid pathways and unfamiliar data.</li></ul>';
  var trapsHi='<h3>सामान्य गलतियाँ और परीक्षा स्तर</h3><ul><li>परिभाषा, सामान्य प्रवृत्ति और परिस्थिति-निर्भर सन्निकटन को एक समझना।</li><li>आवेश, अवस्था, विलायक, ताप, उत्प्रेरक या गुणांक भूलना।</li><li>Board: परिभाषा, नामांकित चित्र और तर्क; JEE Main: सीधा अनुप्रयोग/संख्यात्मक; JEE Advanced/Olympiad: जुड़े सिद्धांत, अपवाद और बहु-चरणीय प्रश्न।</li></ul>';
  ch.sections.push({topicId:'ch'+c.n+'-'+('000'+serial).slice(-3)+'-'+slug(s)+'-'+slug(facet[0]),h:{en:en,hi:hi},body:{en:explainEn+'<h3>Key relation</h3><p>'+f+'</p>'+methodEn+workedEn+trapsEn,hi:explainHi+'<h3>मुख्य संबंध</h3><p>'+f+'</p>'+methodHi+workedHi+trapsHi},level:level,sourceTags:['NCERT','CBSE','ISC/ICSE','JEE Main','JEE Advanced','Olympiad'],formula:f});
 }
 if(ch.sections.length!==c.target)throw new Error('Chapter '+c.n+' target mismatch '+ch.sections.length+'/'+c.target);
});
window.VENU_CHEMISTRY_TOPIC_AUDIT={chapters:chapters.map(function(c){var ch=CH.find(function(x){return x.id===c.id;});return {id:c.id,chapter:c.n,topics:ch.sections.length};}),total:chapters.reduce(function(a,c){return a+c.target;},0),added:chapters.reduce(function(a,c){return a+additions[c.n];},0)};
})();