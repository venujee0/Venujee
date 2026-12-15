(function(w){
'use strict';
var CH=w.VENU_CHAPTERS_DATA||(w.VENU_CHAPTERS_DATA=[]),B=function(en,hi){return {en:en,hi:hi};};
var rules=[
{cls:11,ord:6,re:/buffer|hydrolysis|solubility product|common ion|neutralisation|acid.base|ionic equilibrium/i,items:[
["CH₃COOH + H₂O ⇌ CH₃COO⁻ + H₃O⁺","Weak-acid ionisation; write Ka using equilibrium concentrations.","दुर्बल अम्ल का आयनीकरण; साम्य सांद्रताओं से Ka लिखें।"],
["CH₃COONa → CH₃COO⁻ + Na⁺","Salt dissociation; acetate hydrolysis makes an aqueous solution basic.","लवण का वियोजन; एसीटेट का जल-अपघटन विलयन को क्षारीय बनाता है।"],
["NH₄⁺ + H₂O ⇌ NH₃ + H₃O⁺","Conjugate-acid hydrolysis; the solution is acidic.","संयुग्मी अम्ल का जल-अपघटन; विलयन अम्लीय होता है।"],
["AgCl(s) ⇌ Ag⁺(aq) + Cl⁻(aq)","Ksp = [Ag⁺][Cl⁻]; omit the pure solid from the expression.","Ksp = [Ag⁺][Cl⁻]; शुद्ध ठोस को व्यंजक में शामिल न करें।"]
]},
{cls:11,ord:7,re:/permanganate|dichromate|redox|oxidation number|half.reaction|disproportionation/i,items:[
["MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O","Acidic medium: Mn(+7) is reduced to Mn(+2); five electrons are accepted.","अम्लीय माध्यम: Mn(+7) से Mn(+2) बनता है; पाँच इलेक्ट्रॉन ग्रहण होते हैं।"],
["Cr₂O₇²⁻ + 14H⁺ + 6e⁻ → 2Cr³⁺ + 7H₂O","Acidic medium: dichromate accepts six electrons.","अम्लीय माध्यम में डाइक्रोमेट छह इलेक्ट्रॉन ग्रहण करता है।"],
["Cl₂ + 2OH⁻ → Cl⁻ + ClO⁻ + H₂O","Cold, dilute alkali: chlorine disproportionates to chloride and hypochlorite.","ठंडे, तनु क्षार में क्लोरीन का असमानुपातन होकर क्लोराइड और हाइपोक्लोराइट बनते हैं।"]
]},
{cls:11,ord:8,re:/lassaigne|nitrogen|sulphur|sulfur|halogen|phosphorus|functional.group test|purification|chromatography/i,items:[
["Na + C + N → NaCN","Lassaigne fusion converts covalently bound nitrogen into water-soluble sodium cyanide (idealised representation).","लैसैग्ने संलयन सहसंयोजक नाइट्रोजन को जल-विलेय सोडियम सायनाइड में बदलता है (आदर्शीकृत रूप)।"],
["Na₂S + Pb(CH₃COO)₂ → PbS↓ + 2CH₃COONa","Sulphur test: black PbS precipitate with lead acetate after sodium fusion.","सल्फर परीक्षण: सोडियम संलयन के बाद लेड एसीटेट से काला PbS अवक्षेप।"],
["NaX + AgNO₃ → AgX↓ + NaNO₃","Halogen test after acidifying the extract with HNO₃; AgCl white, AgBr pale yellow, AgI yellow.","HNO₃ से अम्लीकरण के बाद हैलोजन परीक्षण; AgCl सफेद, AgBr हल्का पीला, AgI पीला।"]
]},
{cls:11,ord:9,re:/wurtz|decarboxylation|kolbe electrolysis|alkane|halogenation|combustion|alkene|addition|hydrogenation|ozonolysis|alkyne|benzene|aromatic|friedel|polymerisation|polymerization/i,items:[
["2CH₃Br + 2Na → C₂H₆ + 2NaBr","Wurtz coupling; dry ether; best for symmetrical alkanes.","वुर्ट्ज युग्मन; शुष्क ईथर; सममित ऐल्केन बनाने के लिए उपयुक्त।"],
["CH₃COONa + NaOH → CH₄ + Na₂CO₃","Soda-lime decarboxylation on heating; the alkane has one carbon fewer.","गर्म सोडा-लाइम से विकार्बोक्सिलीकरण; ऐल्केन में एक कार्बन कम होता है।"],
["CH₃COONa + H₂O → CH₃COOH + NaOH","Kolbe electrolysis is not this hydrolysis; use the anode equation below.","कोल्बे विद्युत-अपघटन यह जल-अपघटन नहीं है; नीचे ऐनोड समीकरण देखें।"],
["2CH₃COO⁻ → C₂H₆ + 2CO₂ + 2e⁻","Kolbe electrolysis: carboxylate radicals couple at the anode; aqueous electrolysis.","कोल्बे विद्युत-अपघटन: ऐनोड पर कार्बोक्सिलेट मूलक युग्मित होते हैं; जलीय विद्युत-अपघटन।"],
["CH₃CH=CH₂ + HBr → CH₃CHBrCH₃","No peroxide: Markovnikov addition gives 2-bromopropane.","परॉक्साइड नहीं: मार्कोवनीकॉफ योग से 2-ब्रोमोप्रोपेन बनता है।"],
["CH₃CH=CH₂ + HBr → CH₃CH₂CH₂Br","Peroxide present: radical anti-Markovnikov addition of HBr.","परॉक्साइड की उपस्थिति: HBr का मुक्त-मूलक एंटी-मार्कोवनीकॉफ योग।"],
["C₆H₆ + Br₂ → C₆H₅Br + HBr","FeBr₃ catalyst; electrophilic aromatic substitution preserves aromaticity.","FeBr₃ उत्प्रेरक; इलेक्ट्रॉनस्नेही एरोमैटिक प्रतिस्थापन एरोमैटिकता बनाए रखता है।"],
["HC≡CH + 2H₂ → CH₃CH₃","Excess H₂ with Ni/Pt/Pd; complete catalytic hydrogenation.","Ni/Pt/Pd के साथ अधिक H₂; पूर्ण उत्प्रेरकीय हाइड्रोजनीकरण।"]
]},
{cls:11,id:"chemistry-hydrogen-advanced",re:/hydrogen peroxide|H₂O₂|hydrogen preparation|hydrides|water|heavy water/i,items:[
["2H₂O₂ → 2H₂O + O₂","Decomposition; MnO₂ catalyses the reaction.","अपघटन; MnO₂ अभिक्रिया को उत्प्रेरित करता है।"],
["Zn + 2HCl → ZnCl₂ + H₂↑","Laboratory preparation of hydrogen using a reactive metal and dilute acid.","सक्रिय धातु और तनु अम्ल से हाइड्रोजन की प्रयोगशाला तैयारी।"],
["2Na + 2H₂O → 2NaOH + H₂↑","Vigorous reaction of sodium with cold water.","ठंडे जल के साथ सोडियम की तीव्र अभिक्रिया।"]
]},
{cls:11,id:"chemistry-s-block-advanced",re:/group 1|group 2|important compounds|carbonate|bicarbonate|plaster of paris|lime|sodium hydroxide/i,items:[
["2Na + 2H₂O → 2NaOH + H₂↑","Alkali metal with cold water; reactivity increases down Group 1.","ठंडे जल के साथ क्षार धातु; समूह 1 में नीचे जाने पर अभिक्रियाशीलता बढ़ती है।"],
["2NaHCO₃ → Na₂CO₃ + CO₂ + H₂O","Thermal decomposition of sodium hydrogencarbonate.","सोडियम हाइड्रोजनकार्बोनेट का ऊष्मीय अपघटन।"],
["CaCO₃ → CaO + CO₂","Thermal decomposition (calcination) of limestone.","चूना पत्थर का ऊष्मीय अपघटन (निस्तापन)।"],
["CaSO₄·½H₂O + 1½H₂O → CaSO₄·2H₂O","Plaster of Paris sets to gypsum by hydration.","जलयोजन से प्लास्टर ऑफ पेरिस जिप्सम बनकर जमता है।"]
]},
{cls:12,id:"chemistry-p-block-advanced",re:/borax|boric acid|aluminium|ammonia|nitric acid|phosphorus|halogen|sulphur|sulfur|group 13|group 14|group 15|group 16|group 17|group 18/i,items:[
["NH₃ + HCl → NH₄Cl","White fumes of ammonium chloride; acid-base reaction.","अमोनियम क्लोराइड के सफेद धुएँ; अम्ल-क्षार अभिक्रिया।"],
["2Al + 6HCl → 2AlCl₃ + 3H₂↑","Aluminium reacts with dilute hydrochloric acid.","ऐलुमिनियम तनु हाइड्रोक्लोरिक अम्ल से अभिक्रिया करता है।"],
["Cl₂ + 2NaOH → NaCl + NaClO + H₂O","Cold, dilute alkali; hot concentrated alkali gives chlorate instead.","ठंडा, तनु क्षार; गर्म सान्द्र क्षार में क्लोरेट बनता है।"]
]},
{cls:12,id:"chemistry-metallurgy-advanced",re:/metallurgy|roasting|calcination|reduction|extraction|thermite|flux|slag/i,items:[
["2ZnS + 3O₂ → 2ZnO + 2SO₂","Roasting of sulphide ore in excess air.","सल्फाइड अयस्क का अधिक वायु में भर्जन।"],
["ZnCO₃ → ZnO + CO₂","Calcination of carbonate ore in limited/no air.","कार्बोनेट अयस्क का सीमित/बिना वायु निस्तापन।"],
["Fe₂O₃ + 2Al → 2Fe + Al₂O₃","Thermite reduction; highly exothermic; used for rail welding.","थर्माइट अपचयन; अत्यधिक ऊष्माक्षेपी; रेल वेल्डिंग में उपयोग।"]
]},
{cls:11,id:"chemistry-qualitative-analysis-advanced",re:/qualitative|salt analysis|cation|anion|confirmatory test|precipitation/i,items:[
["Ag⁺ + Cl⁻ → AgCl↓","White curdy precipitate; dissolves in dilute NH₃.","सफेद दही जैसा अवक्षेप; तनु NH₃ में घुलता है।"],
["Ba²⁺ + SO₄²⁻ → BaSO₄↓","White precipitate insoluble in dilute mineral acids.","सफेद अवक्षेप जो तनु खनिज अम्लों में अघुलनशील है।"],
["Fe³⁺ + SCN⁻ ⇌ [FeSCN]²⁺","Blood-red complex in the confirmatory test.","पुष्टिकरण परीक्षण में रक्त-लाल संकुल बनता है।"]
]},
{cls:12,id:"chemistry-polymers-advanced",re:/polymer|addition polymer|condensation polymer|nylon|terylene|bakelite|polythene|PVC/i,items:[
["nCH₂=CH₂ → (−CH₂−CH₂−)ₙ","Polyethene by addition polymerisation; initiator/catalyst and pressure depend on process.","योगात्मक बहुलकीकरण से पॉलीएथीन; आरंभक/उत्प्रेरक और दाब प्रक्रिया पर निर्भर।"],
["nCH₂=CHCl → (−CH₂−CHCl−)ₙ","PVC from vinyl chloride by addition polymerisation.","विनाइल क्लोराइड के योगात्मक बहुलकीकरण से PVC।"],
["nH₂N(CH₂)₆NH₂ + nHOOC(CH₂)₄COOH → [−NH(CH₂)₆NHCO(CH₂)₄CO−]ₙ + 2nH₂O","Nylon-6,6 by condensation polymerisation; idealised repeat-unit equation.","संघनन बहुलकीकरण से नायलॉन-6,6; आदर्शीकृत पुनरावृत्ति-इकाई समीकरण।"]
]},
{cls:12,id:"chemistry-everyday-life-advanced",re:/soap|detergent|saponification|drug|antacid|antibiotic|analgesic|food preservative/i,items:[
["C₃H₅(OOCR)₃ + 3NaOH → C₃H₅(OH)₃ + 3RCOONa","Saponification of a triglyceride; forms glycerol and sodium salts of fatty acids (soap).","ट्राइग्लिसराइड का साबुनीकरण; ग्लिसरॉल और वसीय अम्लों के सोडियम लवण (साबुन) बनते हैं।"],
["HCl + NaHCO₃ → NaCl + H₂O + CO₂","Representative antacid neutralisation reaction.","प्रतिनिधि एंटासिड उदासीनीकरण अभिक्रिया।"]
]},
{cls:12,ord:2,re:/cell reactions|daniel|galvanic|cell notation|electrode reaction|anode|cathode|lead storage|fuel cell|corrosion|electrolysis/i,items:[
["Zn(s) → Zn²⁺(aq) + 2e⁻","Daniell cell anode (oxidation).","डेनियल सेल का ऐनोड (ऑक्सीकरण)।"],
["Cu²⁺(aq) + 2e⁻ → Cu(s)","Daniell cell cathode (reduction).","डेनियल सेल का कैथोड (अपचयन)।"],
["2H₂(g) + O₂(g) → 2H₂O(l)","Overall hydrogen–oxygen fuel-cell reaction; alkaline half-cells differ by medium.","हाइड्रोजन–ऑक्सीजन ईंधन सेल की कुल अभिक्रिया; क्षारीय अर्ध-सेलों में माध्यम के अनुसार रूप अलग होता है।"],
["Fe → Fe²⁺ + 2e⁻;  O₂ + 2H₂O + 4e⁻ → 4OH⁻","Simplified anodic/cathodic steps in neutral, aerated rusting conditions.","उदासीन, वायुमिश्रित दशा में जंग लगने के सरल ऐनोड/कैथोड चरण।"]
]},
{cls:12,ord:4,re:/dichromate|permanganate|potassium dichromate|potassium permanganate|oxidising action|oxidizing action/i,items:[
["Cr₂O₇²⁻ + 14H⁺ + 6e⁻ → 2Cr³⁺ + 7H₂O","Acidic medium; orange dichromate is reduced to green Cr³⁺.","अम्लीय माध्यम; नारंगी डाइक्रोमेट का अपचयन हरे Cr³⁺ में।"],
["MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O","Acidic medium; purple permanganate is reduced to nearly colourless Mn²⁺.","अम्लीय माध्यम; बैंगनी परमैंगनेट का अपचयन लगभग रंगहीन Mn²⁺ में।"],
["2MnO₄⁻ + 2H₂O + 3e⁻ → MnO₂ + 4OH⁻","Neutral/weakly alkaline medium gives MnO₂; use balanced half-reaction form for quantitative work.","उदासीन/कम क्षारीय माध्यम में MnO₂ बनता है; मात्रात्मक कार्य में संतुलित अर्ध-अभिक्रिया लिखें।"]
]},
{cls:12,ord:5,re:/complex formation|coordination entity|ligand|werner|isomerism|complex ion|nomenclature/i,items:[
["Ag⁺ + 2NH₃ ⇌ [Ag(NH₃)₂]⁺","Formation of diamminesilver(I); ligand substitution/complex formation.","डाइऐम्मीनसिल्वर(I) का निर्माण; लिगैंड प्रतिस्थापन/संकुल निर्माण।"],
["Cu²⁺ + 4NH₃ ⇌ [Cu(NH₃)₄]²⁺","Deep-blue tetraamminecopper(II) complex in excess ammonia.","अधिक NH₃ में गहरा नीला टेट्राऐम्मीनकॉपर(II) संकुल।"],
["[Co(H₂O)₆]²⁺ + 4Cl⁻ ⇌ [CoCl₄]²⁻ + 6H₂O","Ligand substitution; equilibrium and colour depend on chloride concentration and temperature.","लिगैंड प्रतिस्थापन; साम्य और रंग क्लोराइड सांद्रता तथा ताप पर निर्भर।"]
]},
{cls:12,ord:6,re:/sn1|sn2|nucleophilic substitution|wurtz|finkelstein|swarts|grignard|dehydrohalogenation|haloalkane|haloarene/i,items:[
["CH₃CH₂Br + OH⁻ → CH₃CH₂OH + Br⁻","Aqueous hydroxide; primary haloalkane undergoes SN2 substitution.","जलीय हाइड्रॉक्साइड; प्राथमिक हैलोऐल्केन SN2 प्रतिस्थापन करता है।"],
["CH₃CH₂Br + KOH(alc) → CH₂=CH₂ + KBr + H₂O","Alcoholic KOH and heat favour β-elimination.","ऐल्कोहॉलिक KOH और ताप β-विलोपन को बढ़ाते हैं।"],
["2CH₃Br + 2Na → C₂H₆ + 2NaBr","Wurtz reaction in dry ether; symmetrical coupling.","शुष्क ईथर में वुर्ट्ज अभिक्रिया; सममित युग्मन।"],
["RBr + NaI → RI + NaBr","Finkelstein halogen exchange; typically acetone, driven by NaBr precipitation.","फिंकेलस्टीन हैलोजन विनिमय; सामान्यतः एसीटोन में NaBr अवक्षेपण से आगे बढ़ता है।"],
["RBr + Mg → RMgBr","Grignard reagent formation in absolutely dry ether; moisture destroys RMgBr.","पूर्णतः शुष्क ईथर में ग्रिग्नार्ड अभिकर्मक; नमी RMgBr नष्ट करती है।"]
]},
{cls:12,ord:7,re:/dehydration|oxidation of alcohol|esterification|phenol|kolbe.schmitt|reimer|williamson|ether cleavage|alcohol|ether/i,items:[
["CH₃CH₂OH → CH₂=CH₂ + H₂O","Conc. H₂SO₄, about 443 K; dehydration of ethanol to ethene.","सान्द्र H₂SO₄, लगभग 443 K; एथेनॉल का निर्जलीकरण होकर एथीन।"],
["2CH₃CH₂OH + 2Na → 2CH₃CH₂ONa + H₂↑","Alcohol reacts with sodium to form sodium ethoxide.","ऐल्कोहॉल सोडियम से अभिक्रिया कर सोडियम एथॉक्साइड बनाता है।"],
["C₆H₅OH + 3Br₂(aq) → 2,4,6-C₆H₂Br₃OH↓ + 3HBr","Bromine water; phenol gives a white 2,4,6-tribromophenol precipitate.","ब्रोमीन जल; फीनॉल से सफेद 2,4,6-ट्राइब्रोमोफीनॉल अवक्षेप।"],
["C₆H₅ONa + CO₂ → o-HOC₆H₄COONa →(H⁺) o-HOC₆H₄COOH","Kolbe–Schmitt reaction; sodium phenoxide, CO₂ pressure/heat, then acidification.","कोल्बे–श्मिट अभिक्रिया; सोडियम फीनॉक्साइड, CO₂ दाब/ताप, फिर अम्लीकरण।"],
["C₆H₅OH + CHCl₃ + 3NaOH → o-HOC₆H₄CHO + 3NaCl + 2H₂O","Reimer–Tiemann; alkaline medium and heat, followed by work-up.","रीमर–टीमैन; क्षारीय माध्यम और ताप, फिर वर्क-अप।"],
["RONa + R'X → ROR' + NaX","Williamson ether synthesis; primary alkyl halide favours SN2.","विलियमसन ईथर संश्लेषण; प्राथमिक ऐल्किल हैलाइड SN2 को बढ़ाता है।"]
]},
{cls:12,ord:8,re:/tollens|fehling|aldol|cannizzaro|haloform|iodoform|cyanohydrin|bisulphite|bisulfite|grignard|clemmensen|wolff|carboxylic acid|esterification|carbonyl|aldehyde|ketone/i,items:[
["RCHO + 2[Ag(NH₃)₂]⁺ + 3OH⁻ → RCOO⁻ + 2Ag↓ + 4NH₃ + 2H₂O","Tollens' test; aldehyde gives a silver mirror, ketones generally do not.","टोलेन्स परीक्षण; ऐल्डिहाइड रजत दर्पण देता है, सामान्य कीटोन नहीं।"],
["RCHO + 2Cu²⁺ + 5OH⁻ → RCOO⁻ + Cu₂O↓ + 3H₂O","Fehling's test for suitable aliphatic aldehydes; brick-red Cu₂O.","उपयुक्त ऐलिफैटिक ऐल्डिहाइड के लिए फेलिंग परीक्षण; ईंट-लाल Cu₂O।"],
["2CH₃CHO → CH₃CH(OH)CH₂CHO","Aldol addition with dilute base; heating can dehydrate the β-hydroxy aldehyde.","तनु क्षार में ऐल्डोल योग; गर्म करने पर β-हाइड्रॉक्सी ऐल्डिहाइड का निर्जलीकरण हो सकता है।"],
["2HCHO + NaOH → HCOONa + CH₃OH","Cannizzaro reaction; aldehyde has no α-hydrogen; concentrated alkali.","कैनिज़ारो अभिक्रिया; ऐल्डिहाइड में α-H नहीं; सान्द्र क्षार।"],
["CH₃COCH₃ + 3I₂ + 4NaOH → CHI₃↓ + CH₃COONa + 3NaI + 3H₂O","Iodoform test; methyl ketone gives yellow CHI₃ precipitate.","आयोडोफॉर्म परीक्षण; मिथाइल कीटोन से पीला CHI₃ अवक्षेप।"],
["CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O","Acid-catalysed esterification; equilibrium reaction.","अम्ल-उत्प्रेरित एस्टरीकरण; साम्य अभिक्रिया।"]
]},
{cls:12,ord:9,re:/diazot|sandmeyer|carbylamine|gabriel|hoffmann|hofmann|hinsberg|nitrous acid|azo coupling|amine|nitro|nitrile/i,items:[
["C₆H₅NH₂ + NaNO₂ + 2HCl → C₆H₅N₂⁺Cl⁻ + NaCl + 2H₂O","Diazotisation at 273–278 K; aromatic primary amine gives diazonium salt.","273–278 K पर डाइऐज़ोटीकरण; प्राथमिक एरोमैटिक ऐमीन से डाइऐज़ोनियम लवण।"],
["C₆H₅N₂⁺ + Cl⁻ → C₆H₅Cl + N₂↑","Sandmeyer reaction; copper(I) chloride replaces diazonium group.","सैंडमेयर अभिक्रिया; कॉपर(I) क्लोराइड डाइऐज़ोनियम समूह को बदलता है।"],
["C₆H₅N₂⁺Cl⁻ + H₂O → C₆H₅OH + N₂↑ + HCl","Hydrolysis on warming gives phenol.","गर्म करने पर जल-अपघटन से फीनॉल बनता है।"],
["RNH₂ + CHCl₃ + 3KOH → RNC + 3KCl + 3H₂O","Carbylamine test; only primary amines, on heating with alcoholic KOH.","कार्बाइलऐमीन परीक्षण; केवल प्राथमिक ऐमीन, ऐल्कोहॉलिक KOH के साथ गर्म करने पर।"],
["RCONH₂ + Br₂ + 4NaOH → RNH₂ + Na₂CO₃ + 2NaBr + 2H₂O","Hofmann bromamide degradation; product amine has one carbon fewer.","हॉफमैन ब्रोमामाइड अपघटन; उत्पाद ऐमीन में एक कार्बन कम होता है।"]
]},
{cls:12,ord:10,re:/glucose|fructose|reducing sugar|sucrose|maltose|lactose|starch|cellulose|protein|peptide|amino acid/i,items:[
["C₆H₁₂O₆ + Br₂ + H₂O → C₆H₁₂O₇ + 2HBr","Bromine water oxidises the aldehyde group of glucose to gluconic acid.","ब्रोमीन जल ग्लूकोज़ के ऐल्डिहाइड समूह का ऑक्सीकरण ग्लूकोनिक अम्ल में करता है।"],
["C₆H₁₂O₆ + H₂ → C₆H₁₄O₆","Hydrogenation/reduction of glucose gives sorbitol (glucitol).","ग्लूकोज़ का हाइड्रोजनीकरण/अपचयन करने पर सोर्बिटॉल (ग्लूसीटॉल) बनता है।"],
["C₁₂H₂₂O₁₁ + H₂O → C₆H₁₂O₆ + C₆H₁₂O₆","Sucrose hydrolysis gives glucose and fructose; enzyme/invertase or dilute acid.","सुक्रोज के जल-अपघटन से ग्लूकोज़ और फ्रक्टोज़; इन्वर्टेज़ या तनु अम्ल।"]
]}
];
var topicRules=[
{cls:11,id:"chemistry-practical-organic-analysis-advanced",re:/Lassaigne tests/i,items:[["Na₂S + Pb(CH₃COO)₂ → PbS↓ + 2CH₃COONa","Sulphur in the sodium-fusion extract gives black PbS with lead acetate.","सोडियम संलयन अर्क का सल्फर लेड एसीटेट से काला PbS देता है।"],["NaX + AgNO₃ → AgX↓ + NaNO₃","After boiling the extract with HNO₃; AgCl white, AgBr cream, AgI yellow.","अर्क को HNO₃ के साथ उबालने के बाद; AgCl सफेद, AgBr क्रीम, AgI पीला।"]]},
{cls:11,id:"chemistry-practical-organic-analysis-advanced",re:/Functional.group identification/i,items:[["RCOOH + NaHCO₃ → RCOONa + CO₂↑ + H₂O","Carboxylic acid gives brisk CO₂ effervescence with sodium hydrogencarbonate.","कार्बोक्सिलिक अम्ल सोडियम हाइड्रोजनकार्बोनेट से CO₂ के बुलबुले देता है।"],["RNH₂ + CHCl₃ + 3KOH → RNC + 3KCl + 3H₂O","Carbylamine test for primary amines; alcoholic KOH and heat.","प्राथमिक ऐमीन का कार्बाइलऐमीन परीक्षण; ऐल्कोहॉलिक KOH और ताप।"]]},
{cls:11,id:"chemistry-practical-organic-analysis-advanced",re:/Qualitative salt analysis/i,items:[["Ag⁺ + Cl⁻ → AgCl↓","White curdy precipitate; dissolves in dilute NH₃.","सफेद दही जैसा अवक्षेप; तनु NH₃ में घुलता है।"],["Ba²⁺ + SO₄²⁻ → BaSO₄↓","White precipitate insoluble in dilute mineral acid.","सफेद अवक्षेप जो तनु खनिज अम्ल में अघुलनशील है।"],["NH₄⁺ + OH⁻ → NH₃↑ + H₂O","Warm with alkali; ammonia turns moist red litmus blue.","क्षार के साथ गर्म करने पर अमोनिया निकलती है; नम लाल लिटमस नीला होता है।"]]},
{cls:11,id:"chemistry-practical-organic-analysis-advanced",re:/Titrimetric practicals/i,items:[["2MnO₄⁻ + 5C₂O₄²⁻ + 16H⁺ → 2Mn²⁺ + 10CO₂ + 8H₂O","Acidic permanganate–oxalate titration; warm the solution as prescribed.","अम्लीय परमैंगनेट–ऑक्सेलेट अनुमापन; निर्देशानुसार विलयन गर्म करें।"],["MnO₄⁻ + 5Fe²⁺ + 8H⁺ → Mn²⁺ + 5Fe³⁺ + 4H₂O","Acidic permanganate titration of Fe²⁺; KMnO₄ is self-indicating.","Fe²⁺ का अम्लीय परमैंगनेट अनुमापन; KMnO₄ स्वयं सूचक है।"]]},
{cls:11,id:"chemistry-practical-organic-analysis-advanced",re:/Practical preparations/i,items:[["C₆H₅NH₂ + (CH₃CO)₂O → C₆H₅NHCOCH₃ + CH₃COOH","Acetylation of aniline gives acetanilide.","ऐनिलीन के एसीटिलीकरण से एसीटेनिलाइड बनता है।"],["CH₃COCH₃ + 3I₂ + 4NaOH → CHI₃↓ + CH₃COONa + 3NaI + 3H₂O","Iodoform preparation/test; yellow CHI₃ precipitate.","आयोडोफॉर्म तैयारी/परीक्षण; पीला CHI₃ अवक्षेप।"]]},
{cls:11,id:"chemistry-practical-organic-analysis-advanced",re:/iodide.*H₂O₂ kinetics|enthalpy of solution/i,items:[["H₂O₂ + 2I⁻ + 2H⁺ → I₂ + 2H₂O","Iodide–hydrogen peroxide reaction in acidic medium; follow iodine formation with time.","अम्लीय माध्यम में आयोडाइड–हाइड्रोजन परॉक्साइड अभिक्रिया; समय के साथ आयोडीन निर्माण देखें।"]]},
{cls:11,id:"chemistry-practical-organic-analysis-advanced",re:/JEE Main practical salt.analysis ion list/i,items:[["Ag⁺ + Br⁻ → AgBr↓; Ag⁺ + I⁻ → AgI↓","Silver halide colours: AgBr cream/pale yellow; AgI yellow.","सिल्वर हैलाइड रंग: AgBr क्रीम/हल्का पीला; AgI पीला।"],["Ni²⁺ + 2DMG + 2OH⁻ → Ni(DMG)₂↓ + 2H₂O","Dimethylglyoxime gives a red precipitate with Ni²⁺ in ammoniacal medium.","अमोनियायुक्त माध्यम में डाइमेथिलग्लायॉक्साइम Ni²⁺ से लाल अवक्षेप देता है।"]]},

{cls:12,ord:2,re:/Cell reactions|Daniell cell|Galvanic\/voltaic cell/i,items:[["Zn(s) → Zn²⁺(aq) + 2e⁻","Daniell cell anode; zinc is oxidised.","डेनियल सेल का ऐनोड; जस्ता ऑक्सीकृत होता है।"],["Cu²⁺(aq) + 2e⁻ → Cu(s)","Daniell cell cathode; copper(II) is reduced.","डेनियल सेल का कैथोड; कॉपर(II) का अपचयन होता है।"]]},
{cls:12,ord:2,re:/Dry cell/i,items:[["Zn + 2MnO₂ + 2NH₄Cl → ZnCl₂ + Mn₂O₃ + 2NH₃ + H₂O","Representative overall discharge reaction of a Leclanché dry cell.","लेक्लांशे शुष्क सेल की निरूपक कुल विसर्जन अभिक्रिया।"]]},
{cls:12,ord:2,re:/Lead storage battery/i,items:[["Pb + PbO₂ + 2H₂SO₄ ⇌ 2PbSO₄ + 2H₂O","Overall lead–acid battery reaction; discharge proceeds to the right, charging reverses it.","लेड-अम्ल बैटरी की कुल अभिक्रिया; विसर्जन दाईं ओर, चार्जिंग में उलटी दिशा।"]]},
{cls:12,ord:2,re:/Fuel cells/i,items:[["2H₂ + O₂ → 2H₂O","Overall hydrogen–oxygen fuel-cell reaction; water is the product.","हाइड्रोजन–ऑक्सीजन ईंधन सेल की कुल अभिक्रिया; जल उत्पाद है।"]]},
{cls:12,ord:2,re:/Corrosion|rusting/i,items:[["Fe → Fe²⁺ + 2e⁻","Anodic dissolution of iron during corrosion.","संक्षारण के दौरान लोहे का ऐनोडिक विलयन।"],["O₂ + 2H₂O + 4e⁻ → 4OH⁻","Cathodic oxygen reduction in neutral aerated water.","उदासीन वायुमिश्रित जल में कैथोडिक ऑक्सीजन अपचयन।"]]},
{cls:12,ord:2,re:/Electrolysis|Faraday.*law/i,items:[["2H₂O(l) → 2H₂(g) + O₂(g)","Overall water electrolysis; actual electrode products depend on electrolyte and electrode material.","जल का कुल विद्युत-अपघटन; वास्तविक उत्पाद विद्युत-अपघट्य और इलेक्ट्रोड पदार्थ पर निर्भर।"]]},
{cls:12,ord:4,re:/Dichromate in acidic medium|potassium dichromate|dichromate.*oxidising/i,items:[["Cr₂O₇²⁻ + 14H⁺ + 6e⁻ → 2Cr³⁺ + 7H₂O","Acidic medium; orange dichromate is reduced to green Cr³⁺.","अम्लीय माध्यम; नारंगी डाइक्रोमेट का अपचयन हरे Cr³⁺ में।"]]},
{cls:12,ord:4,re:/Permanganate reactions in acidic|potassium permanganate|permanganate.*acidic/i,items:[["MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O","Acidic medium; purple permanganate is reduced to Mn²⁺.","अम्लीय माध्यम; बैंगनी परमैंगनेट का अपचयन Mn²⁺ में।"]]},
{cls:12,ord:4,re:/neutral and alkaline media|permanganate.*neutral|permanganate.*alkaline/i,items:[["MnO₄⁻ + 2H₂O + 3e⁻ → MnO₂ + 4OH⁻","Neutral/alkaline medium; brown MnO₂ is formed.","उदासीन/क्षारीय माध्यम; भूरा MnO₂ बनता है।"]]},
{cls:12,ord:5,re:/Formation of complexes|complex formation/i,items:[["Cu²⁺ + 4NH₃ ⇌ [Cu(NH₃)₄]²⁺","Excess ammonia forms the deep-blue tetraamminecopper(II) complex.","अधिक अमोनिया से गहरा नीला टेट्राऐम्मीनकॉपर(II) संकुल बनता है।"]]},
{cls:12,ord:5,re:/Importance in qualitative analysis|selective precipitation/i,items:[["AgCl(s) + 2NH₃ ⇌ [Ag(NH₃)₂]⁺ + Cl⁻","White AgCl dissolves in aqueous ammonia by complex formation.","सफेद AgCl जलीय अमोनिया में संकुल निर्माण से घुलता है।"]]},
{cls:12,ord:5,re:/Linkage isomerism|ambidentate ligand/i,items:[["[Co(NH₃)₅NO₂]²⁺ ⇌ [Co(NH₃)₅ONO]²⁺","Nitro/nitrito linkage isomerism: the ambidentate NO₂⁻ ligand binds through N or O.","नाइट्रो/नाइट्रिटो लिंकिज समावयवता: द्विदंती NO₂⁻ लिगैंड N या O से जुड़ता है।"]]},

{cls:11,ord:6,re:/pH of strong acid.base mixtures/i,items:[["HCl + NaOH → NaCl + H₂O","Strong acid–strong base neutralisation; at equivalence, pH is approximately 7 at 25 °C.","प्रबल अम्ल–प्रबल क्षार उदासीनीकरण; 25 °C पर तुल्यता बिंदु के निकट pH लगभग 7।"]]},
{cls:11,ord:6,re:/salt hydrolysis|salt.solution pH|pH of salts/i,items:[["CH₃COO⁻ + H₂O ⇌ CH₃COOH + OH⁻","Hydrolysis of acetate; basic salt solution.","एसीटेट का जल-अपघटन; लवण का विलयन क्षारीय।"],["NH₄⁺ + H₂O ⇌ NH₃ + H₃O⁺","Hydrolysis of ammonium; acidic salt solution.","अमोनियम का जल-अपघटन; लवण का विलयन अम्लीय।"]]},
{cls:11,ord:6,re:/buffer capacity|buffer solutions|Henderson.Hasselbalch/i,items:[["CH₃COOH ⇌ H⁺ + CH₃COO⁻","Acid component of an acetate buffer; added H⁺ is consumed by CH₃COO⁻.","एसीटेट बफर का अम्ल घटक; जोड़ा गया H⁺, CH₃COO⁻ द्वारा उपभोग होता है।"],["CH₃COONa → CH₃COO⁻ + Na⁺","Salt supplies the conjugate base in the buffer.","लवण बफर में संयुग्मी क्षार उपलब्ध कराता है।"]]},
{cls:11,ord:6,re:/solubility product|selective precipitation|pH effect on salt solubility/i,items:[["AgCl(s) ⇌ Ag⁺(aq) + Cl⁻(aq)","Ksp = [Ag⁺][Cl⁻]; precipitation begins when ionic product exceeds Ksp.","Ksp = [Ag⁺][Cl⁻]; आयनिक गुणनफल Ksp से अधिक होने पर अवक्षेपण शुरू होता है।"]]},
{cls:11,ord:6,re:/degree of ionisation|Ostwald dilution law/i,items:[["HA + H₂O ⇌ H₃O⁺ + A⁻","Weak-acid ionisation; for a weak 1:1 electrolyte, Ostwald's dilution law applies under ideal dilute conditions.","दुर्बल अम्ल का आयनीकरण; आदर्श तनु दशा में दुर्बल 1:1 विद्युत-अपघट्य पर ऑस्टवाल्ड का तनुता नियम लागू।"]]},
{cls:11,ord:7,re:/half.reaction balancing in acidic|ion.electron method in acidic/i,items:[["MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O","Acidic medium; permanganate accepts five electrons.","अम्लीय माध्यम; परमैंगनेट पाँच इलेक्ट्रॉन ग्रहण करता है।"]]},
{cls:11,ord:7,re:/half.reaction balancing in basic|balancing redox equations in basic/i,items:[["MnO₄⁻ + 2H₂O + 3e⁻ → MnO₂ + 4OH⁻","Neutral/basic medium; Mn(+7) is reduced to Mn(+4).","उदासीन/क्षारीय माध्यम; Mn(+7) का अपचयन Mn(+4) में।"]]},
{cls:11,ord:7,re:/disproportionation of halogens|disproportionation and comproportionation/i,items:[["Cl₂ + 2OH⁻ → Cl⁻ + ClO⁻ + H₂O","Cold, dilute alkali; hot concentrated alkali instead forms chlorate.","ठंडा, तनु क्षार; गर्म सान्द्र क्षार में क्लोरेट बनता है।"]]},
{cls:11,ord:7,re:/redox of metals with acids and water/i,items:[["Zn + 2H⁺ → Zn²⁺ + H₂↑","Metal oxidation coupled to proton reduction; use the activity series to assess feasibility.","धातु का ऑक्सीकरण प्रोटॉन के अपचयन के साथ; संभवता के लिए सक्रियता श्रेणी देखें।"]]},
{cls:11,ord:7,re:/peroxides, superoxides/i,items:[["2H₂O₂ → 2H₂O + O₂","Disproportionation of peroxide oxygen (−1) into water oxygen (−2) and oxygen gas (0).","परॉक्साइड का असमानुपातन: ऑक्सीजन −1 से जल में −2 और O₂ में 0।"]]},
{cls:11,ord:8,re:/Lassaigne test/i,items:[["Na + C + N → NaCN","Fusion converts covalently bound nitrogen into water-soluble cyanide; idealised test representation.","संलयन सहसंयोजक नाइट्रोजन को जल-विलेय सायनाइड में बदलता है; परीक्षण का आदर्शीकृत निरूपण।"],["Na₂S + Pb(CH₃COO)₂ → PbS↓ + 2CH₃COONa","Sulphur gives black PbS with lead acetate.","सल्फर लेड एसीटेट से काला PbS देता है।"],["NaX + AgNO₃ → AgX↓ + NaNO₃","After acidifying the extract with HNO₃: AgCl white, AgBr cream, AgI yellow.","अर्क को HNO₃ से अम्लीकृत करने के बाद: AgCl सफेद, AgBr क्रीम, AgI पीला।"]]},
{cls:11,ord:9,re:/Terminal alkyne qualitative tests/i,items:[["HC≡CH + 2Ag⁺ → AgC≡CAg↓ + 2H⁺","Ammoniacal AgNO₃ gives silver acetylide with terminal alkynes; internal alkynes do not give this test.","अमोनियायुक्त AgNO₃ टर्मिनल ऐल्काइन से सिल्वर एसीटिलाइड देता है; आंतरिक ऐल्काइन यह परीक्षण नहीं देते।"],["HC≡CH + 2Cu⁺ → CuC≡CCu↓ + 2H⁺","Ammoniacal Cu(I) gives a red copper acetylide precipitate with terminal alkynes.","अमोनियायुक्त Cu(I) टर्मिनल ऐल्काइन से लाल कॉपर एसीटिलाइड अवक्षेप देता है।"]]},
{cls:11,ord:9,re:/Trimerisation of ethyne/i,items:[["3HC≡CH → C₆H₆","Red-hot iron/nickel tube; cyclic trimerisation of ethyne to benzene.","लाल-तप्त लोहा/निकेल नली; एथाइन का चक्रीय त्रिमेरीकरण होकर बेंजीन बनता है।"]]},
{cls:11,ord:9,re:/Hydrogenation of benzene/i,items:[["C₆H₆ + 3H₂ → C₆H₁₂","Ni catalyst, elevated temperature and pressure; benzene gives cyclohexane.","Ni उत्प्रेरक, अधिक ताप और दाब; बेंजीन से साइक्लोहेक्सेन।"]]},
{cls:11,ord:9,re:/Hydrocarbon combustion/i,items:[["CH₄ + 2O₂ → CO₂ + 2H₂O","Complete combustion; use stoichiometric oxygen to calculate heat of combustion.","पूर्ण दहन; दहन ऊष्मा निकालने के लिए स्टॉइकियोमेट्रिक ऑक्सीजन लें।"]]},
{cls:11,ord:9,re:/Thermal cracking/i,items:[["C₁₀H₂₂ → C₅H₁₂ + C₅H₁₀","Thermal/catalytic cracking gives smaller alkanes and alkenes; products depend on conditions.","ऊष्मीय/उत्प्रेरकीय क्रैकिंग से छोटे ऐल्केन और ऐल्कीन; उत्पाद दशाओं पर निर्भर।"]]},
{cls:11,ord:9,re:/Acid.catalysed hydration of alkenes/i,items:[["CH₃CH=CH₂ + H₂O → CH₃CH(OH)CH₃","Dilute acid; Markovnikov hydration gives propan-2-ol.","तनु अम्ल; मार्कोवनीकॉफ जलयोजन से प्रोपेन-2-ऑल।"]]},
{cls:11,ord:9,re:/Oxymercuration/i,items:[["CH₃CH=CH₂ + H₂O → CH₃CH(OH)CH₃","Hg(OAc)₂/H₂O followed by NaBH₄; Markovnikov hydration without carbocation rearrangement.","Hg(OAc)₂/H₂O के बाद NaBH₄; कार्बधनायन पुनर्विन्यास के बिना मार्कोवनीकॉफ जलयोजन।"]]},
{cls:11,ord:9,re:/Acetylide ions/i,items:[["HC≡CH + NaNH₂ → HC≡CNa + NH₃","Strong base removes the terminal alkyne proton; acetylide ion acts as a carbon nucleophile.","प्रबल क्षार टर्मिनल ऐल्काइन का प्रोटॉन हटाता है; एसीटिलाइड कार्बन नाभिकस्नेही है।"],["HC≡CNa + CH₃I → CH₃C≡CH + NaI","SN2 alkylation extends the carbon chain; primary alkyl halides are preferred.","SN2 ऐल्किलीकरण से कार्बन शृंखला बढ़ती है; प्राथमिक ऐल्किल हैलाइड उपयुक्त।"]]},
{cls:11,ord:9,re:/Oxidative cleavage of alkynes/i,items:[["CH₃C≡CCH₃ + 3[O] + H₂O → 2CH₃COOH","Hot KMnO₄ or oxidative work-up cleaves the triple bond; internal symmetrical alkyne gives two acids.","गर्म KMnO₄ या ऑक्सीकारक वर्क-अप त्रिबंध तोड़ता है; सममित आंतरिक ऐल्काइन से दो अम्ल।"]]},
{cls:11,ord:9,re:/Allylic bromination/i,items:[["CH₂=CHCH₃ + Br₂ → CH₂=CHCH₂Br + HBr","NBS, light or peroxide; low Br₂ concentration favours allylic substitution rather than addition across C=C.","मुक्त-मूलक दशा में प्रकाश/परॉक्साइड के साथ NBS; ऐलिलिक प्रतिस्थापन, C=C पर योग नहीं।"]]},

{cls:11,ord:9,re:/Wurtz reaction/i,items:[["2CH₃Br + 2Na → C₂H₆ + 2NaBr","Dry ether; symmetrical alkane coupling.","शुष्क ईथर; सममित ऐल्केन युग्मन।"]]},
{cls:11,ord:9,re:/soda.lime|decarboxylation/i,items:[["CH₃COONa + NaOH → CH₄ + Na₂CO₃","Soda-lime and heat; one carbon is removed as carbonate.","सोडा-लाइम और ताप; एक कार्बन कार्बोनेट के रूप में निकलता है।"]]},
{cls:11,ord:9,re:/Kolbe electrolysis/i,items:[["2CH₃COO⁻ → C₂H₆ + 2CO₂ + 2e⁻","Anodic coupling of acetate ions during Kolbe electrolysis.","कोल्बे विद्युत-अपघटन में ऐनोड पर एसीटेट आयनों का युग्मन।"]]},
{cls:11,ord:9,re:/alkane.*halogenation|free.radical substitution/i,items:[["CH₄ + Cl₂ → CH₃Cl + HCl","UV light; radical substitution, followed by possible further substitution.","UV प्रकाश; मुक्त-मूलक प्रतिस्थापन, आगे बहु-प्रतिस्थापन संभव।"]]},
{cls:11,ord:9,re:/Markovnikov|peroxide effect|addition of hydrogen halides/i,items:[["CH₃CH=CH₂ + HBr → CH₃CHBrCH₃","No peroxide: Markovnikov addition gives 2-bromopropane.","परॉक्साइड नहीं: मार्कोवनीकॉफ योग से 2-ब्रोमोप्रोपेन।"],["CH₃CH=CH₂ + HBr → CH₃CH₂CH₂Br","Peroxide: radical anti-Markovnikov addition of HBr.","परॉक्साइड: HBr का मुक्त-मूलक एंटी-मार्कोवनीकॉफ योग।"]]},
{cls:11,ord:9,re:/hydrogenation of alkene|catalytic hydrogenation/i,items:[["CH₂=CH₂ + H₂ → CH₃CH₃","Ni, Pt or Pd catalyst; addition across the double bond.","Ni, Pt या Pd उत्प्रेरक; द्विबंध पर योग।"]]},
{cls:11,ord:9,re:/ozonolysis/i,items:[["CH₃CH=CH₂ → CH₃CHO + HCHO","O₃ followed by reductive work-up (e.g. Zn/H₂O); cleaves the C=C bond.","O₃ के बाद अपचयी वर्क-अप (जैसे Zn/H₂O); C=C बंध टूटता है।"]]},
{cls:11,ord:9,re:/benzene.*nitration|nitration of benzene/i,items:[["C₆H₆ + HNO₃ → C₆H₅NO₂ + H₂O","Conc. H₂SO₄; electrophilic aromatic substitution.","सान्द्र H₂SO₄; इलेक्ट्रॉनस्नेही एरोमैटिक प्रतिस्थापन।"]]},
{cls:11,ord:9,re:/benzene.*halogenation|bromination of benzene/i,items:[["C₆H₆ + Br₂ → C₆H₅Br + HBr","FeBr₃ catalyst; substitution preserves aromaticity.","FeBr₃ उत्प्रेरक; प्रतिस्थापन एरोमैटिकता बनाए रखता है।"]]},
{cls:11,ord:9,re:/Diels.Alder/i,items:[["CH₂=CH−CH=CH₂ + CH₂=CH₂ → cyclohexene","Thermal [4+2] cycloaddition; use a conjugated diene and dienophile.","ऊष्मीय [4+2] चक्रीय योग; संयुग्मित डाइईन और डाइईनोफाइल आवश्यक।"]]},
{cls:11,ord:9,re:/polymerisation|polymerization/i,items:[["nCH₂=CH₂ → (−CH₂−CH₂−)ₙ","Addition polymerisation to polyethene.","योगात्मक बहुलकीकरण से पॉलीएथीन।"]]},
{cls:12,ord:6,re:/SN2 mechanism/i,items:[["CH₃CH₂Br + OH⁻ → CH₃CH₂OH + Br⁻","Aqueous hydroxide; one-step backside attack and inversion at a chiral centre.","जलीय हाइड्रॉक्साइड; एक-चरणीय पीछे से आक्रमण और किरैल केंद्र पर प्रतिलोमन।"]]},
{cls:12,ord:6,re:/SN1 mechanism/i,items:[["(CH₃)₃CBr + H₂O → (CH₃)₃COH + HBr","Polar protic medium; tertiary substrate forms a carbocation, often giving racemisation if chiral.","ध्रुवीय प्रोटिक माध्यम; तृतीयक अभिकारक कार्बधनायन बनाता है; किरैल स्थिति में प्रायः रेसिमीकरण।"]]},
{cls:12,ord:6,re:/Finkelstein/i,items:[["R−Cl + NaI → R−I + NaCl","Dry acetone; precipitation of NaCl drives halogen exchange.","शुष्क एसीटोन; NaCl का अवक्षेपण हैलोजन विनिमय को आगे बढ़ाता है।"]]},
{cls:12,ord:6,re:/Swarts/i,items:[["3R−Cl + SbF₃ → 3R−F + SbCl₃","Swarts fluorination using a metal fluoride reagent.","धातु फ्लोराइड अभिकर्मक से स्वार्ट्स फ्लोरीनीकरण।"]]},
{cls:12,ord:6,re:/Wurtz/i,items:[["2CH₃Br + 2Na → C₂H₆ + 2NaBr","Dry ether; coupling of alkyl halides.","शुष्क ईथर; ऐल्किल हैलाइडों का युग्मन।"]]},
{cls:12,ord:6,re:/Grignard reagent/i,items:[["R−X + Mg → R−MgX","Absolutely dry ether; water protonates and destroys the Grignard reagent.","पूर्णतः शुष्क ईथर; जल प्रोटोनीकरण करके ग्रिग्नार्ड अभिकर्मक नष्ट करता है।"]]},
{cls:12,ord:6,re:/dehydrohalogenation|elimination/i,items:[["CH₃CHBrCH₂CH₃ + KOH(alc) → CH₃CH=CHCH₃ + KBr + H₂O","Alcoholic KOH and heat; Saytzeff product is usually major (but-2-ene).","ऐल्कोहॉलिक KOH और ताप; सामान्यतः सैट्ज़ेफ उत्पाद (ब्यूट-2-ईन) मुख्य।"]]},
{cls:12,ord:7,re:/dehydration of alcohol|dehydration of ethanol/i,items:[["CH₃CH₂OH → CH₂=CH₂ + H₂O","Conc. H₂SO₄, about 443 K; intramolecular dehydration.","सान्द्र H₂SO₄, लगभग 443 K; अंतःअणुक निर्जलीकरण।"]]},
{cls:12,ord:7,re:/oxidation of primary, secondary and tertiary alcohols/i,items:[["CH₃CH₂OH + [O] → CH₃CHO + H₂O","Controlled oxidation of a primary alcohol gives an aldehyde; stronger oxidation can give the carboxylic acid.","प्राथमिक ऐल्कोहॉल के नियंत्रित ऑक्सीकरण से ऐल्डिहाइड; प्रबल ऑक्सीकरण से कार्बोक्सिलिक अम्ल।"],["(CH₃)₂CHOH + [O] → (CH₃)₂CO + H₂O","Oxidation of a secondary alcohol gives a ketone.","द्वितीयक ऐल्कोहॉल के ऑक्सीकरण से कीटोन।"]]},
{cls:12,ord:7,re:/oxidation of secondary alcohol/i,items:[["(CH₃)₂CHOH + [O] → (CH₃)₂CO + H₂O","Secondary alcohol oxidation gives a ketone.","द्वितीयक ऐल्कोहॉल के ऑक्सीकरण से कीटोन बनता है।"]]},
{cls:12,ord:7,re:/esterification/i,items:[["CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O","Conc. H₂SO₄ and heat; reversible esterification.","सान्द्र H₂SO₄ और ताप; उत्क्रमणीय एस्टरीकरण।"]]},
{cls:12,ord:7,re:/bromination of phenol|phenol.*bromination/i,items:[["C₆H₅OH + 3Br₂(aq) → 2,4,6-C₆H₂Br₃OH↓ + 3HBr","Bromine water; white tribromophenol precipitate.","ब्रोमीन जल; सफेद ट्राइब्रोमोफीनॉल अवक्षेप।"]]},
{cls:12,ord:7,re:/Kolbe.Schmitt reaction and Reimer/i,items:[["C₆H₅ONa + CO₂ → o-HOC₆H₄COONa →(H⁺) o-HOC₆H₄COOH","Kolbe–Schmitt reaction; CO₂ pressure/heat followed by acidification gives salicylic acid.","कोल्बे–श्मिट अभिक्रिया; CO₂ दाब/ताप के बाद अम्लीकरण से सैलिसिलिक अम्ल।"],["C₆H₅OH + CHCl₃ + 3NaOH → o-HOC₆H₄CHO + 3NaCl + 2H₂O","Reimer–Tiemann reaction; alkaline medium and heat gives salicylaldehyde after work-up.","रीमर–टीमैन अभिक्रिया; क्षारीय माध्यम और ताप के बाद वर्क-अप से सैलिसिलऐल्डिहाइड।"]]},
{cls:12,ord:7,re:/Kolbe.Schmitt/i,items:[["C₆H₅ONa + CO₂ → o-HOC₆H₄COONa →(H⁺) o-HOC₆H₄COOH","CO₂ pressure/heat, then acidification; salicylic acid is formed.","CO₂ दाब/ताप, फिर अम्लीकरण; सैलिसिलिक अम्ल बनता है।"]]},
{cls:12,ord:7,re:/Reimer.Tiemann/i,items:[["C₆H₅OH + CHCl₃ + 3NaOH → o-HOC₆H₄CHO + 3NaCl + 2H₂O","Aqueous alkali and heat; after work-up, salicylaldehyde is major.","जलीय क्षार और ताप; वर्क-अप के बाद सैलिसिलऐल्डिहाइड मुख्य उत्पाद।"]]},
{cls:12,ord:7,re:/Williamson ether synthesis/i,items:[["RONa + R'X → ROR' + NaX","Primary alkyl halide favours SN2; avoid tertiary halides because elimination competes.","प्राथमिक ऐल्किल हैलाइड SN2 को बढ़ाता है; तृतीयक हैलाइड में विलोपन प्रतिस्पर्धा करता है।"]]},
{cls:12,ord:7,re:/cleavage of ethers/i,items:[["ROR' + HI → RI + R'OH","Concentrated HI and heat; excess HI can cleave the alcohol further.","सान्द्र HI और ताप; अधिक HI ऐल्कोहॉल का भी आगे विखंडन कर सकता है।"]]},
{cls:12,ord:8,re:/addition of HCN|cyanohydrin/i,items:[["R₂C=O + HCN ⇌ R₂C(OH)CN","HCN adds to the carbonyl carbon; cyanohydrin formation.","HCN कार्बोनिल कार्बन पर जुड़ता है; सायनोहाइड्रिन बनता है।"]]},
{cls:12,ord:8,re:/sodium bisulphite|sodium bisulfite/i,items:[["R₂C=O + NaHSO₃ ⇌ R₂C(OH)SO₃Na","Bisulphite addition; crystalline adduct for suitable aldehydes/ketones.","बाइसल्फाइट योग; उपयुक्त ऐल्डिहाइड/कीटोन का क्रिस्टलीय योगज।"]]},
{cls:12,ord:8,re:/ammonia derivatives|oximes|hydrazones/i,items:[["R₂C=O + NH₂OH → R₂C=NOH + H₂O","Hydroxylamine gives an oxime under mildly acidic conditions.","हाइड्रॉक्सिलऐमीन से हल्की अम्लीय दशा में ऑक्साइम बनता है।"]]},
{cls:12,ord:8,re:/Tollens|Fehling/i,items:[["RCHO + 2[Ag(NH₃)₂]⁺ + 3OH⁻ → RCOO⁻ + 2Ag↓ + 4NH₃ + 2H₂O","Tollens' reagent oxidises aldehyde; silver mirror forms.","टोलेन्स अभिकर्मक ऐल्डिहाइड का ऑक्सीकरण करता है; रजत दर्पण बनता है।"],["RCHO + 2Cu²⁺ + 5OH⁻ → RCOO⁻ + Cu₂O↓ + 3H₂O","Fehling's reagent gives brick-red Cu₂O with suitable aliphatic aldehydes.","उपयुक्त ऐलिफैटिक ऐल्डिहाइड से फेलिंग अभिकर्मक ईंट-लाल Cu₂O देता है।"]]},
{cls:12,ord:8,re:/Clemmensen reduction and Wolff.Kishner reduction/i,items:[["R₂C=O + 4[H] → R₂CH₂ + H₂O","Clemmensen: Zn(Hg)/conc. HCl; Wolff–Kishner: NH₂NH₂, KOH and heat. Both reduce C=O to CH₂ under different conditions.","क्लीमेन्सन: Zn(Hg)/सान्द्र HCl; वोल्फ–किश्नर: NH₂NH₂, KOH और ताप। दोनों अलग दशाओं में C=O को CH₂ में घटाते हैं।"]]},
{cls:12,ord:8,re:/Formation of acid chlorides|acid chlorides, anhydrides/i,items:[["RCOOH + SOCl₂ → RCOCl + SO₂ + HCl","Thionyl chloride converts a carboxylic acid to an acid chloride.","थायोनिल क्लोराइड कार्बोक्सिलिक अम्ल को अम्ल क्लोराइड में बदलता है।"]]},
{cls:12,ord:8,re:/Reduction and decarboxylation of carboxylic acids/i,items:[["RCOONa + NaOH → RH + Na₂CO₃","Soda-lime decarboxylation of a sodium carboxylate; one carbon is lost.","सोडा-लाइम से सोडियम कार्बोक्सिलेट का विकार्बोक्सिलीकरण; एक कार्बन कम होता है।"]]},
{cls:12,ord:8,re:/Hell.Volvhard.Zelinsky/i,items:[["RCH₂COOH + Br₂ → RCHBrCOOH + HBr","HVZ reaction; Br₂/red phosphorus, α-bromination of a carboxylic acid with α-H.","HVZ अभिक्रिया; Br₂/लाल फॉस्फोरस से α-H वाले कार्बोक्सिलिक अम्ल का α-ब्रोमीनीकरण।"]]},
{cls:12,ord:8,re:/Aldol condensation/i,items:[["2CH₃CHO → CH₃CH(OH)CH₂CHO →(heat) CH₃CH=CHCHO + H₂O","Dilute base gives aldol; heating dehydrates it to crotonaldehyde.","तनु क्षार से ऐल्डॉल; गर्म करने पर निर्जलीकरण से क्रोटोनऐल्डिहाइड।"]]},
{cls:12,ord:8,re:/Cannizzaro/i,items:[["2HCHO + NaOH → HCOONa + CH₃OH","Concentrated alkali; aldehyde without α-hydrogen disproportionates.","सान्द्र क्षार; α-H रहित ऐल्डिहाइड का असमानुपातन।"]]},
{cls:12,ord:8,re:/iodoform|haloform/i,items:[["CH₃COCH₃ + 3I₂ + 4NaOH → CHI₃↓ + CH₃COONa + 3NaI + 3H₂O","Methyl ketone; yellow iodoform precipitate.","मिथाइल कीटोन; पीला आयोडोफॉर्म अवक्षेप।"]]},
{cls:12,ord:9,re:/nitro compounds/i,items:[["C₆H₅NO₂ + 6[H] → C₆H₅NH₂ + 2H₂O","Sn/HCl or Fe/HCl followed by basification; nitrobenzene gives aniline.","Sn/HCl या Fe/HCl, फिर क्षारीकरण; नाइट्रोबेंजीन से ऐनिलीन।"]]},
{cls:12,ord:9,re:/Gabriel phthalimide/i,items:[["Potassium phthalimide + R−X → N-alkylphthalimide →(hydrolysis) RNH₂","Primary aliphatic amine synthesis; not suitable for aryl halides.","प्राथमिक ऐलिफैटिक ऐमीन संश्लेषण; एरिल हैलाइड के लिए उपयुक्त नहीं।"]]},
{cls:12,ord:9,re:/Hoffmann bromamide|Hofmann bromamide/i,items:[["RCONH₂ + Br₂ + 4NaOH → RNH₂ + Na₂CO₃ + 2NaBr + 2H₂O","Bromine and aqueous alkali; amine has one carbon fewer.","ब्रोमीन और जलीय क्षार; ऐमीन में एक कार्बन कम।"]]},
{cls:12,ord:9,re:/Carbylamine/i,items:[["RNH₂ + CHCl₃ + 3KOH → RNC + 3KCl + 3H₂O","Primary amine; alcoholic KOH and heat; foul-smelling isocyanide.","प्राथमिक ऐमीन; ऐल्कोहॉलिक KOH और ताप; दुर्गंधयुक्त आइसोसायनाइड।"]]},
{cls:12,ord:9,re:/diazotisation|diazonium salts: formation/i,items:[["C₆H₅NH₂ + NaNO₂ + 2HCl → C₆H₅N₂⁺Cl⁻ + NaCl + 2H₂O","273–278 K; aromatic primary amine gives diazonium salt.","273–278 K; प्राथमिक एरोमैटिक ऐमीन से डाइऐज़ोनियम लवण।"]]},
{cls:12,ord:9,re:/Sandmeyer/i,items:[["C₆H₅N₂⁺ + Cl⁻ → C₆H₅Cl + N₂↑","CuCl catalyses replacement of the diazonium group by chlorine; the equation shown is the net ionic balance.","CuCl डाइऐज़ोनियम समूह को क्लोरीन से बदलता है।"]]},
{cls:12,ord:9,re:/Azo coupling/i,items:[["C₆H₅N₂⁺Cl⁻ + C₆H₅OH → p-HOC₆H₄−N=N−C₆H₅ + HCl","Coupling with phenol in mildly alkaline medium gives an azo dye.","हल्के क्षारीय माध्यम में फीनॉल से युग्मन होकर ऐज़ो रंग बनता है।"]]},
{cls:12,ord:10,re:/glucose.*oxidation|bromine water/i,items:[["C₆H₁₂O₆ + Br₂ + H₂O → C₆H₁₂O₇ + 2HBr","Bromine water oxidises the aldehyde group of glucose to gluconic acid.","ब्रोमीन जल ग्लूकोज़ के ऐल्डिहाइड समूह का ऑक्सीकरण ग्लूकोनिक अम्ल में करता है।"]]},
{cls:12,ord:10,re:/glucose.*reduction|hydrogenation of glucose/i,items:[["C₆H₁₂O₆ + H₂ → C₆H₁₄O₆","Hydrogenation gives sorbitol (glucitol).","हाइड्रोजनीकरण से सोर्बिटॉल (ग्लूसीटॉल) बनता है।"]]},
{cls:12,ord:10,re:/sucrose hydrolysis|Disaccharides: sucrose/i,items:[["C₁₂H₂₂O₁₁ + H₂O → C₆H₁₂O₆ + C₆H₁₂O₆","Hydrolysis gives glucose and fructose; invertase or dilute acid.","जल-अपघटन से ग्लूकोज़ और फ्रक्टोज़; इन्वर्टेज़ या तनु अम्ल।"]]}
];
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function addPanel(section,items){
 var en='<section class="vj-chemistry-reaction-sheet" style="margin:16px 0;padding:12px;border:1px solid var(--edge,#94a3b8);border-radius:10px;background:var(--card,#f8fafc);color:var(--ink,#172033)"><h3>Topic-specific reactions</h3><p>Each equation below is tied to this topic. Check the substrate, reagent, medium, temperature and product before applying it.</p><ol style="padding-left:22px;margin:8px 0 0">';
 var hi='<section class="vj-chemistry-reaction-sheet" style="margin:16px 0;padding:12px;border:1px solid var(--edge,#94a3b8);border-radius:10px;background:var(--card,#f8fafc);color:var(--ink,#172033)"><h3>इस विषय की विशिष्ट अभिक्रियाएँ</h3><p>हर समीकरण इसी विषय से संबंधित है। उपयोग से पहले अभिकारक, अभिकर्मक, माध्यम, ताप और उत्पाद जाँचें।</p><ol style="padding-left:22px;margin:8px 0 0">';
 items.forEach(function(x){en+='<li style="margin:10px 0"><code dir="ltr" style="display:block;white-space:normal;overflow-wrap:anywhere;padding:8px;border-radius:6px;background:var(--soft,#e2e8f0);color:var(--ink,#0f172a);font-size:14px">'+esc(x[0])+'</code><p>'+esc(x[1])+'</p></li>';hi+='<li style="margin:10px 0"><code dir="ltr" style="display:block;white-space:normal;overflow-wrap:anywhere;padding:8px;border-radius:6px;background:var(--soft,#e2e8f0);color:var(--ink,#0f172a);font-size:14px">'+esc(x[0])+'</code><p>'+esc(x[2])+'</p></li>';});
 en+='</ol></section>';hi+='</ol></section>';
 section.body=section.body||B('','');
 if(typeof section.body==='object'){section.body.en=(section.body.en||'')+en;section.body.hi=(section.body.hi||'')+hi;}
 section.reactionExamples=items.map(function(x){return {equation:x[0],conditions:x[1],conditionsHi:x[2]};});
 return items.length;
}
var count=0,byChapter=[];
var count=0,byChapter=[];
CH.filter(function(ch){return ch.subject==='chemistry'&&(ch.cls===11||ch.cls===12);}).forEach(function(ch){
 var matched=0,examples=0;
 ch.sections.forEach(function(section){
  var title=section.h&&section.h.en?section.h.en:'';
  var selected=topicRules.find(function(rule){return rule.cls===ch.cls&&(rule.id?rule.id===ch.id:rule.ord===ch.ord)&&rule.re.test(title);});
  if(!selected&&!(ch.cls===11&&ch.ord>=6&&ch.ord<=9)&&!(ch.cls===12&&ch.ord>=2&&ch.ord<=10))selected=rules.find(function(rule){return rule.cls===ch.cls&&(rule.id?rule.id===ch.id:rule.ord===ch.ord)&&rule.re.test(title);});
  if(selected){var n=addPanel(section,selected.items);count+=n;examples+=n;matched++;}
 });
 if(matched)byChapter.push({id:ch.id,matchedTopics:matched,reactionExamples:examples});
});
var xii=CH.find(function(c){return c.subject==='chemistry'&&c.cls===12&&c.ord===1;});
var xii2=CH.find(function(c){return c.subject==='chemistry'&&c.cls===12&&c.ord===2;});
var xii3=CH.find(function(c){return c.subject==='chemistry'&&c.cls===12&&c.ord===3;});
function formulas(ch,items){if(!ch)return;ch.formulas=items.map(function(x){return [B(x[0],x[1]),x[2]];});}
formulas(xii,[["Concentration terms","सांद्रता की पदावली","M = n/V(solution); m = n/mass(solvent); xᵢ = nᵢ/Σnᵢ; ppm = (mass solute/mass solution)×10⁶"],["Raoult's law","राउल्ट का नियम","pᵢ = xᵢpᵢ°; Ptotal = Σpᵢ"],["Elevation of boiling point","क्वथनांक में उन्नयन","ΔTb = Kb m; for electrolytes, ΔTb = iKb m"],["Depression of freezing point","हिमांक में अवनमन","ΔTf = Kf m; for electrolytes, ΔTf = iKf m"],["Osmotic pressure","परासरण दाब","π = CRT = (n/V)RT"],["van't Hoff factor","वान्ट हॉफ गुणांक","i = observed colligative property/calculated value for no association or dissociation"]]);
formulas(xii2,[["Nernst equation","नर्न्स्ट समीकरण","E = E° − (RT/nF)ln Q; at 298 K: E = E° − (0.0591/n)log₁₀Q"],["Cell potential","सेल विभव","E°cell = E°cathode − E°anode"],["Gibbs energy and cell potential","गिब्स ऊर्जा एवं सेल विभव","ΔG = −nFE; ΔG° = −nFE°"],["Equilibrium constant","साम्य स्थिरांक","ΔG° = −RT ln K; E° = (RT/nF)ln K"],["Conductivity","चालकता","κ = cell constant/R; Λm = κ×1000/C (C in mol L⁻¹)"],["Faraday electrolysis","फैराडे विद्युत-अपघटन","m = (MIt)/(nF); Q = It; F ≈ 96485 C mol⁻¹"]]);
formulas(xii3,[["Rate law","दर नियम","rate = k[A]^m[B]^n; overall order = m+n"],["Zero-order integrated law","शून्य-कोटि समाकलित नियम","[A]t = [A]₀ − kt; t½ = [A]₀/(2k)"],["First-order integrated law","प्रथम-कोटि समाकलित नियम","ln([A]₀/[A]t) = kt; t½ = 0.693/k"],["Arrhenius equation","आर्हेनियस समीकरण","k = Ae^(−Ea/RT); ln(k₂/k₁) = (Ea/R)(1/T₁−1/T₂)"],["Rate constant units","दर स्थिरांक के मात्रक","For order n: [k] = (concentration)^(1−n) time⁻¹"]]);
var extensionSupport={
"chemistry-states-of-matter-advanced":{
f:[["Ideal gas equation","आदर्श गैस समीकरण","PV=nRT"],["Dalton partial pressure","डाल्टन आंशिक दाब","Ptotal=Σpᵢ; pᵢ=xᵢPtotal"],["RMS speed","RMS चाल","urms=√(3RT/M)"],["van der Waals equation","वान डर वाल्स समीकरण","(P+an²/V²)(V−nb)=nRT"]],
q:["A 2 mol ideal gas occupies 10 L at 300 K. Find pressure using R=0.0821 L atm mol⁻¹ K⁻¹.","2 mol आदर्श गैस 300 K पर 10 L आयतन घेरती है। R=0.0821 L atm mol⁻¹ K⁻¹ से दाब ज्ञात करें।"],
a:["P=nRT/V=2×0.0821×300/10=4.926 atm.","P=nRT/V=2×0.0821×300/10=4.926 atm।"]},
"chemistry-solid-state-advanced":{
f:[["Unit-cell density","एकक कोश घनत्व","ρ=ZM/(a³Nₐ)"],["SC radius relation","SC त्रिज्या संबंध","a=2r"],["BCC radius relation","BCC त्रिज्या संबंध","√3a=4r"],["FCC radius relation","FCC त्रिज्या संबंध","√2a=4r"]],
q:["An FCC unit cell has how many atoms effectively?","FCC एकक कोश में प्रभावी रूप से कितने परमाणु होते हैं?"],
a:["8 corners×1/8 + 6 faces×1/2 = 1+3 = 4 atoms per unit cell.","8 कोने×1/8 + 6 फलक×1/2 = 1+3 = 4 परमाणु प्रति एकक कोश।"]},
"chemistry-surface-chemistry-advanced":{
f:[["Freundlich adsorption isotherm","फ्रेन्डलिख अधिशोषण समतापी","x/m=kP^(1/n)"],["Logarithmic Freundlich form","लघुगणकीय फ्रेन्डलिख रूप","log(x/m)=log k+(1/n)log P"],["Langmuir coverage","लैंगम्यूर आवरण","θ=KP/(1+KP)"],["Arrhenius rate constant","आर्हेनियस दर स्थिरांक","k=Ae^(−Ea/RT)"]],
q:["If 2 g adsorbent adsorbs 0.6 g gas, find x/m.","यदि 2 g अधिशोषक 0.6 g गैस अधिशोषित करता है, तो x/m ज्ञात करें।"],
a:["x/m=0.6/2=0.30 g gas per g adsorbent.","x/m=0.6/2=0.30 g गैस प्रति g अधिशोषक।"]},
"chemistry-hydrogen-advanced":{
f:[["Hydrogen peroxide decomposition","हाइड्रोजन परॉक्साइड अपघटन","2H₂O₂→2H₂O+O₂"],["Oxidation number sum","ऑक्सीकरण अंक योग","Σ oxidation numbers = species charge"],["Isotope mass number","समस्थानिक द्रव्यमान संख्या","A=Z+N"]],
q:["Find the oxidation number of oxygen in H₂O₂.","H₂O₂ में ऑक्सीजन की ऑक्सीकरण अवस्था ज्ञात करें।"],
a:["2(+1)+2x=0, so x=−1.","2(+1)+2x=0, अतः x=−1।"]},
"chemistry-s-block-advanced":{
f:[["Alkali metal with water","जल के साथ क्षार धातु","2M+2H₂O→2MOH+H₂ (Group 1)"],["Alkaline earth metal with water","जल के साथ क्षारीय मृदा धातु","M+2H₂O→M(OH)₂+H₂ (reactive metals)"],["Carbonate decomposition","कार्बोनेट अपघटन","MCO₃→MO+CO₂ (on heating)"]],
q:["Write the balanced reaction of calcium with water.","जल के साथ कैल्शियम की संतुलित अभिक्रिया लिखें।"],
a:["Ca+2H₂O→Ca(OH)₂+H₂.","Ca+2H₂O→Ca(OH)₂+H₂।"]},
"chemistry-p-block-advanced":{
f:[["Oxidation number sum","ऑक्सीकरण अंक योग","Σ oxidation numbers = net charge"],["Ammonia oxidation","अमोनिया ऑक्सीकरण","4NH₃+5O₂→4NO+6H₂O (Pt, heat)"],["Halogen displacement","हैलोजन विस्थापन","Cl₂+2Br⁻→2Cl⁻+Br₂"]],
q:["Balance the oxidation of ammonia to nitric oxide.","अमोनिया के नाइट्रिक ऑक्साइड में ऑक्सीकरण को संतुलित करें।"],
a:["4NH₃+5O₂→4NO+6H₂O; N changes from −3 to +2.","4NH₃+5O₂→4NO+6H₂O; N की अवस्था −3 से +2 होती है।"]},
"chemistry-metallurgy-advanced":{
f:[["Ellingham Gibbs relation","एलिंघम गिब्स संबंध","ΔG°=ΔH°−TΔS°"],["Roasting of zinc blende","जिंक ब्लेन्ड का भर्जन","2ZnS+3O₂→2ZnO+2SO₂"],["Calcination of zinc carbonate","जिंक कार्बोनेट निस्तापन","ZnCO₃→ZnO+CO₂"]],
q:["How much ZnO forms from 2 mol ZnS on complete roasting?","पूर्ण भर्जन पर 2 mol ZnS से कितना ZnO बनेगा?"],
a:["2ZnS+3O₂→2ZnO+2SO₂; the mole ratio ZnS:ZnO is 1:1, so 2 mol ZnO forms.","2ZnS+3O₂→2ZnO+2SO₂; ZnS:ZnO मोल अनुपात 1:1 है, अतः 2 mol ZnO बनेगा।"]},
"chemistry-qualitative-analysis-advanced":{
f:[["Solubility product","विलेयता गुणनफल","Ksp=product of ion concentrations raised to stoichiometric powers"],["Acid-base pH","अम्ल-क्षार pH","pH=−log[H₃O⁺]"],["Common-ion precipitation","सम-आयन अवक्षेपण","Qsp>Ksp ⇒ precipitation"]],
q:["What precipitate forms when AgNO₃ is added to a chloride solution?","क्लोराइड विलयन में AgNO₃ मिलाने पर कौन-सा अवक्षेप बनता है?"],
a:["Ag⁺+Cl⁻→AgCl(s), a white curdy precipitate.","Ag⁺+Cl⁻→AgCl(s), सफेद दही जैसा अवक्षेप।"]},
"chemistry-environmental-advanced":{
f:[["Acid-rain pH criterion","अम्ल वर्षा pH कसौटी","pH<5.6 (unpolluted rain reference)"],["Photochemical ozone formation","प्रकाश-रासायनिक ओज़ोन निर्माण","NO₂+hν→NO+O; O+O₂+M→O₃+M"],["Ozone titration with NO","NO से ओज़ोन अभिक्रिया","O₃+NO→NO₂+O₂"]],
q:["Write the two elementary steps for photochemical ozone formation.","प्रकाश-रासायनिक ओज़ोन निर्माण के दो प्राथमिक चरण लिखें।"],
a:["NO₂+hν→NO+O, then O+O₂+M→O₃+M.","NO₂+hν→NO+O, फिर O+O₂+M→O₃+M।"]},
"chemistry-polymers-advanced":{
f:[["Degree of polymerisation","बहुलकीकरण की डिग्री","DP = molar mass of polymer / molar mass of repeat unit"],["Polyethene formation","पॉलीएथीन निर्माण","nCH₂=CH₂→(−CH₂−CH₂−)ₙ"],["PVC formation","PVC निर्माण","nCH₂=CHCl→(−CH₂−CHCl−)ₙ"]],
q:["A polymer has molar mass 28,000 g mol⁻¹ and repeat-unit mass 28 g mol⁻¹. Find DP.","एक बहुलक का मोलर द्रव्यमान 28,000 g mol⁻¹ और पुनरावृत्ति इकाई का द्रव्यमान 28 g mol⁻¹ है। DP ज्ञात करें।"],
a:["DP=28000/28=1000 repeat units.","DP=28000/28=1000 पुनरावृत्ति इकाइयाँ।"]},
"chemistry-practical-organic-analysis-advanced":{
f:[["Chromatography Rf","वर्णलेखन Rf","Rf = distance travelled by solute / distance travelled by solvent front"],["Combustion analysis","दहन विश्लेषण","n(C)=n(CO₂); n(H)=2n(H₂O)"],["Titration equivalence","अनुमापन तुल्यता","n₁/ν₁=n₂/ν₂"],["Calorimetry","ऊष्मामिति","q=mcΔT; ΔH=−qreaction/n"],["Solubility product","विलेयता गुणनफल","Qsp>Ksp ⇒ precipitation"]],
q:["In paper chromatography, a spot moves 3.0 cm while solvent front moves 6.0 cm. Find Rf.","कागज़ वर्णलेखन में धब्बा 3.0 cm और विलायक अग्रभाग 6.0 cm चलता है। Rf ज्ञात करें।"],
a:["Rf=3.0/6.0=0.50; it is dimensionless.","Rf=3.0/6.0=0.50; यह विमाहीन है।"]},
"chemistry-everyday-life-advanced":{
f:[["Saponification","साबुनीकरण","Triglyceride+3NaOH→glycerol+3RCOONa"],["Acid-base neutralisation","अम्ल-क्षार उदासीनीकरण","HCl+NaHCO₃→NaCl+H₂O+CO₂"],["Drug concentration","औषधि सांद्रता","mass percentage=(mass solute/mass solution)×100"]],
q:["What products form in alkaline hydrolysis of a triglyceride?","ट्राइग्लिसराइड के क्षारीय जल-अपघटन से कौन-से उत्पाद बनते हैं?"],
a:["Glycerol and sodium/potassium salts of fatty acids (soap).","ग्लिसरॉल और वसीय अम्लों के सोडियम/पोटैशियम लवण (साबुन)।"]}
};
Object.keys(extensionSupport).forEach(function(id){
 var ch=CH.find(function(x){return (x.cls===11||x.cls===12)&&x.subject==='chemistry'&&x.id===id;});
 if(!ch)return;
 var d=extensionSupport[id];
 ch.formulas=d.f.map(function(x){return [B(x[0],x[1]),x[2]];});
 ch.examples=[{no:1,x:{lv:'easy',q:B(d.q[0],d.q[1]),a:B(d.a[0],d.a[1])}}];
});
w.VENU_CHEMISTRY_REACTION_AUDIT={matchedTopics:byChapter.reduce(function(n,x){return n+x.matchedTopics;},0),reactionExamples:count,chapters:byChapter,formulaSheets:{solutions:!!xii&&xii.formulas.length,electrochemistry:!!xii2&&xii2.formulas.length,kinetics:!!xii3&&xii3.formulas.length}};
})(window);
