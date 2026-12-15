// Chemistry Batch 3 Upgrade: Class 11 Chemistry — Chapter 9: Hydrocarbons (110 concept sections + Hard Problems preserved)
(function () {
  'use strict';
  var CH = window.VENU_CHAPTERS_DATA || [];
  var DG = window.VENU_DG || {};
  DG['chem9_hc_i2d'] = '<div class="i2d" data-i2d="hydrocarbon_rxn_2d"></div>';

  function cleanTitle(str) {
    return String(str || '').replace(/^\d+(?:\.\d+)*\.?\s*/, '').trim();
  }

  var BANK = [
    {
      re: /Wurtz|Decarboxylation|soda-lime|Kolbe|Ethane|eclipsed|staggered|Baeyer|halogenation|combustion|cracking|pyrolysis|Alkane|Cycloalkanes/i,
      dgOverride: 'chem9_hc_i2d',
      defEn: '<b>Alkanes & Conformations:</b> Saturated C_n H_(2n+2) hydrocarbons with sp³ carbons (109.5°). <b>Wurtz Reaction:</b> 2R–X + 2Na → R–R (best for symmetrical, even-carbon alkanes). <b>Kolbe Electrolysis:</b> 2RCOO⁻ → R–R + 2CO₂ at anode (H₂ at cathode). <b>Conformations:</b> Staggered (anti) is minimum energy; eclipsed (syn) has torsional + steric strain.',
      defHi: '<b>ऐल्केन व संरूपण:</b> sp³ संकरित संतृप्त हाइड्रोकार्बन। <b>वुर्ट्ज अभिक्रिया:</b> 2R–X + 2Na → R–R (सममित ऐल्केन हेतु उत्तम)। <b>कोल्बे वैद्युत-अपघटन:</b> ऐनोड पर R–R + 2CO₂। <b>संरूपण:</b> सांतरित (anti) सर्वाधिक स्थायी व ग्रसित (eclipsed) सर्वाधिक अस्थायी।',
      physEn: 'In ethane, the 12 kJ/mol rotational barrier arises from torsional strain (Pauli repulsion between eclipsed C–H bonding orbitals). In n-butane, syn-eclipsed (~19 kJ/mol) > eclipsed (~16) > gauche (3.8) > anti (0 kJ/mol). Exception: HOCH₂–CH₂OH prefers GAUCHE due to intramolecular H-bonding!',
      physHi: 'एथेन में 12 kJ/mol घूर्णन अवरोध मरोड़ी विकृति के कारण होता है। n-ब्यूटेन में स्थायित्व: Anti > Gauche > Eclipsed > Syn। अपवाद: एथिलीन ग्लाइकॉल (HOCH₂CH₂OH) में अंतरा-आण्विक H-बंध के कारण Gauche अधिक स्थायी होता है!',
      fx: [['Alkanes, Conformations & Selectivity', 'ऐल्केन, संरूपण व चयनात्मकता', 'n-Butane: ΔE(Anti→Gauche) = 3.8 kJ/mol ; Br₂ selectivity (3°:2°:1°) ≈ 1600 : 82 : 1 ; Cl₂ ≈ 5 : 3.8 : 1']],
      derivEn: 'In free-radical halogenation, chlorination has an early, exothermic transition state (low selectivity: 5 : 3.8 : 1), whereas bromination is endothermic in the H-abstraction step (Hammond postulate ⇒ late TS ⇒ massive 3° selectivity: 1600 : 82 : 1)!',
      derivHi: 'मुक्त-मूलक हैलोजनीकरण में क्लोरीनीकरण ऊष्माक्षेपी व कम चयनात्मक (5:3.8:1) है, जबकि ब्रोमीनीकरण ऊष्माशोषी होने से हैमंड अभिगृहीत के अनुसार 3° के प्रति अत्यधिक चयनात्मक (1600:82:1) होता है!',
      rulesEn: 'Wurtz reaction FAILS for 3° alkyl halides (gives elimination alkene instead of coupling!) and gives a mixture of 3 alkanes (R–R, R′–R′, R–R′) when two different R–X are used.',
      rulesHi: '3° ऐल्किल हैलाइड से वुर्ट्ज अभिक्रिया विलोपन (ऐल्कीन) देती है, और दो भिन्न R–X लेने पर 3 ऐल्केनों का मिश्रण बनता है।',
      trickEn: 'In soda-lime decarboxylation (RCOONa + NaOH/CaO → R–H + Na₂CO₃), the intermediate is a CARBANION (R⁻), so rate increases with −I/−M groups (e.g., β-keto acids & CCl₃COOH decarboxylate even on gentle warming without soda-lime)!',
      trickHi: 'सोडा-लाइम विकार्बोक्सिलीकरण में मध्यवर्ती कार्बऋणायन (R⁻) होता है—अतः β-कीटो अम्ल व CCl₃COOH हल्का गर्म करने मात्र से CO₂ त्याग देते हैं!',
      trapEn: 'Assuming cyclopropane has the least heat of combustion per CH₂! Actually cyclopropane has the HIGHEST Baeyer angle strain (~115 kJ/mol total), whereas chair CYCLOHEXANE is completely strain-free (0 kJ/mol)!',
      trapHi: 'साइक्लोहेक्सेन को भी वलय-विकृत मान लेना—चेयर साइक्लोहेक्सेन में कोण व मरोड़ी विकृति लगभग शून्य (strain-free) होती है!',
      qEn: '[JEE Adv] Predict the major organic product(s) of: (a) Kolbe electrolysis of aqueous potassium fumarate vs potassium maleate, and (b) monobromination (Br₂/hν) of 2-methylbutane.',
      qHi: '[JEE Adv] मुख्य उत्पाद बताएँ: (a) जलीय पोटैशियम फ्यूमरेट बनाम मैलिएट का कोल्बे वैद्युत-अपघटन, (b) 2-मेथिलब्यूटेन का मोनोब्रोमीनीकरण (Br₂/hν)।',
      sEn: '(a) Both potassium fumarate and potassium maleate undergo decarboxylation + radical coupling at anode to give ACETYLENE (HC≡CH) + 2CO₂ (plus H₂ + KOH at cathode)! (b) 2-methylbutane has one 3° H (C-2), two 2° H (C-3), and nine 1° H: relative yields = 1×1600 : 2×82 : 9×1 = 1600 : 164 : 9 ⇒ 2-bromo-2-methylbutane (>90% major product)!',
      sHi: '(a) फ्यूमरेट व मैलिएट दोनों से ऐनोड पर ऐसीटिलीन (HC≡CH) + 2CO₂ बनता है! (b) Br₂ की 3° H (1600×) चयनात्मकता के कारण 2-ब्रोमो-2-मेथिलब्यूटेन (>90%) मुख्य उत्पाद बनता है!'
    },
    {
      re: /Alkene|Saytzeff|Hofmann|Peroxide|Halohydrin|Hydroboration|KMnO4|Ozonolysis|Oxymercuration|hydration|Markovnikov|Diels-Alder|diene|1,4-addition|Allylic|NBS/i,
      dgOverride: 'chem9_hc_i2d',
      defEn: '<b>Alkene Reactions:</b> <b>Markovnikov Addition:</b> H⁺ adds to give the MORE stable carbocation (rearrangements possible in H₃O⁺/HX!). <b>Oxymercuration–Demercuration (Hg(OAc)₂/H₂O, NaBH₄):</b> Markovnikov, NO rearrangement. <b>Hydroboration–Oxidation (BH₃·THF, H₂O₂/OH⁻):</b> Anti-Markovnikov, SYN addition, NO rearrangement. <b>Peroxide Effect (HBr + ROOR):</b> Radical anti-Markovnikov (ONLY for HBr!).',
      defHi: '<b>ऐल्कीन अभिक्रियाएँ:</b> <b>मार्कोनीकॉफ योग:</b> अधिक स्थायी कार्बधनायन मध्यवर्ती (पुनर्विन्यास संभव)। <b>ऑक्सीमर्क्युरीकरण:</b> मार्कोनीकॉफ, बिना पुनर्विन्यास। <b>हाइड्रोबोरोनीकरण:</b> एंटी-मार्कोनीकॉफ, SYN योग। <b>परॉक्साइड प्रभाव:</b> केवल HBr के साथ मुक्त-मूलक एंटी-मार्कोनीकॉफ योग!',
      physEn: 'In 1,3-butadiene + HBr: at low T (−80°C), kinetic control favours the 1,2-adduct (faster protonation/closer ion-pair); at higher T (+40°C), thermodynamic control favours the more substituted, more stable 1,4-adduct!',
      physHi: '1,3-ब्यूटाडाइन + HBr में कम ताप (−80°C) पर गतिक 1,2-उत्पाद और उच्च ताप (+40°C) पर अधिक स्थायी ऊष्मागतिक 1,4-उत्पाद मुख्य बनता है!',
      fx: [['Alkene Stereospecificity Matrix', 'ऐल्कीन त्रिविम-विशिष्टता मैट्रिक्स', 'X₂/CCl₄, HOX: Anti | Cold KMnO₄, OsO₄, BH₃, H₂/Pd: Syn | Saytzeff: More subst. | Hofmann (t-BuO⁻/NR₃⁺): Less subst.']],
      derivEn: 'Syn-anti mnemonic (CAR / TAM): Cis-alkene + Anti addition → Racemic (±); Cis-alkene + Syn addition → Meso; Trans-alkene + Anti addition → Meso; Trans-alkene + Syn addition → Racemic (±) (for symmetrically substituted alkenes)!',
      derivHi: 'त्रिविम ट्रिक: Cis + Syn = Meso; Cis + Anti = Racemic; Trans + Anti = Meso; Trans + Syn = Racemic (सममित ऐल्कीन हेतु)!',
      rulesEn: 'Kharasch Peroxide Effect works ONLY with HBr (NOT HCl or HI!) because only with Br• are BOTH propagation steps exothermic; with HCl step 2 is endothermic and with HI step 1 is endothermic!',
      rulesHi: 'खराश परॉक्साइड प्रभाव केवल HBr के साथ होता है (HCl या HI के साथ नहीं), क्योंकि केवल HBr में दोनों श्रृंखला प्रसारण चरण ऊष्माक्षेपी हैं!',
      trickEn: 'Ozonolysis (O₃, Zn/H₂O) reverse trick: Simply delete the two =O atoms from the carbonyl products and weld the two C= carbons together with a C=C double bond to reconstruct the original alkene!',
      trickHi: 'ओज़ोनी-अपघटन रिवर्स ट्रिक: प्राप्त कार्बोनिल उत्पादों से दोनों =O हटाकर उनके C को सीधे C=C द्वि-बंध से जोड़ दें—मूल ऐल्कीन मिल जाएगी!',
      trapEn: 'Missing carbocation rearrangement in acid-catalysed hydration (H₂O/H⁺) of 3,3-dimethylbut-1-ene! The 2° carbocation undergoes 1,2-methyl shift to a 3° carbocation, giving 2,3-dimethylbutan-2-ol—whereas oxymercuration gives 3,3-dimethylbutan-2-ol without rearrangement!',
      trapHi: '3,3-डाइमेथिलब्यूट-1-ईन के अम्ल-उत्प्रेरित जलयोजन में 1,2-मेथिल शिफ्ट भूल जाना—H₃O⁺ में पुनर्विन्यास होता है, पर ऑक्सीमर्क्युरीकरण में नहीं!',
      qEn: '[JEE Adv] 3-methylbut-1-ene reacts separately with: (i) HBr (no peroxide), (ii) HBr/ROOR, (iii) B₂H₆ followed by H₂O₂/OH⁻, and (iv) Hg(OAc)₂/H₂O followed by NaBH₄. Write the major product in each case.',
      qHi: '[JEE Adv] 3-मेथिलब्यूट-1-ईन की अभिक्रिया (i) HBr, (ii) HBr/ROOR, (iii) B₂H₆ + H₂O₂/OH⁻, तथा (iv) Hg(OAc)₂/H₂O + NaBH₄ से कराने पर प्रत्येक का मुख्य उत्पाद लिखें।',
      sEn: '(i) 2° carbocation rearranges via 1,2-hydride shift → 2-bromo-2-methylbutane! (ii) Radical anti-Markovnikov (no rearrangement) → 1-bromo-3-methylbutane. (iii) Anti-Markovnikov syn-hydration → 3-methylbutan-1-ol. (iv) Markovnikov without rearrangement → 3-methylbutan-2-ol.',
      sHi: '(i) 1,2-हाइड्राइड शिफ्ट से 2-ब्रोमो-2-मेथिलब्यूटेन; (ii) 1-ब्रोमो-3-मेथिलब्यूटेन; (iii) 3-मेथिलब्यूटेन-1-ऑल; (iv) 3-मेथिलब्यूटेन-2-ऑल।'
    },
    {
      re: /Alkyne|keto-enol|Reduction of alkynes|Terminal alkyne|Trimerisation|Acetylide|Oxidative cleavage of alkynes/i,
      dgOverride: 'chem9_hc_i2d',
      defEn: '<b>Alkynes:</b> sp-hybridised C≡C (180°, linear). <b>Terminal Alkyne Acidity:</b> sp C–H has 50% s-character (pK_a ≈ 25), reacts with NaNH₂/Na and gives white ppt with [Ag(NH₃)₂]⁺ (Tollens) and red ppt with [Cu(NH₃)₂]⁺. <b>Stereoselective Reduction:</b> H₂/Lindlar’s catalyst (Pd/CaCO₃ + quinoline) → CIS-alkene; Na/liq. NH₃ (Birch) → TRANS-alkene.',
      defHi: '<b>ऐल्काइन:</b> sp संकरित C≡C (180°, रैखिक)। <b>अम्लीयता:</b> 50% s-लक्षण के कारण अंतिम ऐल्काइन टॉलेंस अभिकर्मक (सफेद अवक्षेप) व Cu₂Cl₂/NH₄OH (लाल अवक्षेप) देते हैं। <b>अपचयन:</b> लिंडलार उत्प्रेरक → CIS-ऐल्कीन; Na/द्रव NH₃ → TRANS-ऐल्कीन।',
      physEn: 'In Kucherov’s hydration (HgSO₄/H₂SO₄), alkynes form an unstable enol that tautomerises immediately to a ketone (except ethyne → ethanal). Terminal alkynes are actually LESS reactive than alkenes toward electrophilic addition (vinyl cation is unstable), yet MORE reactive toward nucleophilic addition!',
      physHi: 'कुचेरोव जलयोजन (HgSO₄/H₂SO₄) में ऐल्काइन से अस्थायी ईनॉल बनता है जो चलावयवता (tautomerism) द्वारा कीटोन (एथाइन से एथेनैल) में बदल जाता है।',
      fx: [['Alkyne Reduction & Hydration', 'ऐल्काइन अपचयन व जलयोजन', 'Lindlar (H₂, Pd/CaCO₃): Alkyne → cis-Alkene | Na/NH₃(l): Alkyne → trans-Alkene | Hg²⁺/H⁺: R–C≡CH → R–CO–CH₃']],
      derivEn: 'In Birch reduction (Na/liq. NH₃), single-electron transfer forms a radical anion where the two bulky R groups adopt the TRANS geometry to minimise steric repulsion before protonation by NH₃.',
      derivHi: 'बर्च अपचयन (Na/द्रव NH₃) में मूलक-ऋणायन मध्यवर्ती में बड़े R समूह प्रतिकर्षण कम करने हेतु TRANS स्थिति में रहते हैं, जिससे trans-ऐल्कीन बनता है।',
      rulesEn: 'To convert terminal alkynes into ALDEHYDES (anti-Markovnikov hydration), use hindered dialkylborane (Sia₂BH or 9-BBN) followed by H₂O₂/OH⁻—gives R–CH₂–CHO!',
      rulesHi: 'अंतिम ऐल्काइन से ऐल्डिहाइड (एंटी-मार्कोनीकॉफ उत्पाद) बनाने के लिए बाधित बोरेन (Sia₂BH) + H₂O₂/OH⁻ उपयोग करते हैं!',
      trickEn: 'Red-hot Fe tube at 873 K: 3 HC≡CH → Benzene (C₆H₆); 3 CH₃–C≡CH → Mesitylene (1,3,5-trimethylbenzene)!',
      trickHi: 'तप्त लोहे की नली (873 K) में 3 HC≡CH → बेंजीन, तथा 3 प्रोपाइन → मेसिटिलीन (1,3,5-ट्राइमेथिलबेंजीन) बनता है!',
      trapEn: 'Expecting 2-butyne to react with ammoniacal AgNO₃ or NaNH₂—ONLY terminal alkynes (R–C≡C–H) with an acidic sp C–H proton give precipitates!',
      trapHi: '2-ब्यूटाइन को टॉलेंस अभिकर्मक से अभिक्रिया करा देना—केवल अंतिम ऐल्काइन (–C≡C–H) ही सफेद/लाल अवक्षेप देते हैं!',
      qEn: '[JEE Adv] Starting from propyne, design a 2-step synthesis for (a) cis-but-2-ene vs (b) trans-but-2-ene, and distinguish between but-1-yne and but-2-yne chemically.',
      qHi: '[JEE Adv] प्रोपाइन से (a) cis-ब्यूट-2-ईन व (b) trans-ब्यूट-2-ईन का 2-चरणीय संश्लेषण लिखें, तथा ब्यूट-1-आइन व ब्यूट-2-आइन में रासायनिक विभेद करें।',
      sEn: 'Step 1: CH₃C≡CH + NaNH₂ → CH₃C≡C⁻Na⁺; + CH₃Br → CH₃C≡CCH₃ (but-2-yne). Step 2a: + H₂/Lindlar’s catalyst → cis-but-2-ene. Step 2b: + Na/liq. NH₃ → trans-but-2-ene. Chemical test: But-1-yne gives white ppt with ammoniacal AgNO₃ (and red with Cu₂Cl₂/NH₄OH); but-2-yne gives no reaction.',
      sHi: 'चरण 1: प्रोपाइन + NaNH₂ + CH₃Br → ब्यूट-2-आइन। चरण 2a: लिंडलार → cis-ब्यूट-2-ईन; चरण 2b: Na/द्रव NH₃ → trans-ब्यूट-2-ईन। ब्यूट-1-आइन टॉलेंस अभिकर्मक से सफेद अवक्षेप देता है।'
    },
    {
      re: /Huckel|antiaromaticity|Friedel-Crafts|Ortho, para and meta|Benzylic|benzene|aromaticity|Electrophilic aromatic|Pericyclic|Woodward/i,
      dgOverride: 'chem9_hc_i2d',
      defEn: '<b>Aromaticity (Hückel Rule):</b> Cyclic, planar, completely conjugated ring with (4n + 2) π electrons (2, 6, 10, 14…). <b>Antiaromatic:</b> Cyclic, planar, conjugated with 4n π electrons (4, 8, 12… — extremely unstable!). <b>EAS (Electrophilic Aromatic Substitution):</b> Arenium ion (σ-complex) intermediate; EDG (+M/+H/+I) = activating & o/p-directing; EWG (−M/−I) = deactivating & m-directing (halogens: deactivating yet o/p-directing!).',
      defHi: '<b>एरोमैटिकता (हकल नियम):</b> चक्रीय, समतलीय, पूर्ण संयुग्मित वलय जिसमें (4n + 2) π इलेक्ट्रॉन हों। <b>एंटी-एरोमैटिक:</b> 4n π इलेक्ट्रॉन (अत्यधिक अस्थायी)। <b>EAS:</b> ऐरीनियम आयन मध्यवर्ती; EDG सक्रियक व o/p-निर्देशक; EWG निष्क्रियक व m-निर्देशक (हैलोजेन: निष्क्रियक पर o/p-निर्देशक)।',
      physEn: 'Benzene has 150.5 kJ/mol resonance stabilisation energy, so it resists addition (which destroys aromaticity) and undergoes EAS (which restores the 6π aromatic sextet). Cyclooctatetraene (8π) avoids antiaromaticity by puckering into a non-planar tub shape (non-aromatic)!',
      physHi: 'बेंजीन की अनुनाद ऊर्जा 150.5 kJ/mol है, अतः यह योगात्मक के बजाय इलेक्ट्रॉनस्नेही प्रतिस्थापन (EAS) देता है। COT (8π) टब (tub) आकार लेकर एंटी-एरोमैटिकता से बचता है (नॉन-एरोमैटिक)!',
      fx: [['Aromaticity & Friedel-Crafts', 'एरोमैटिकता व फ्रीडल-क्राफ्ट्स', 'Aromatic: (4n+2)π | Antiaromatic: 4nπ | FC Fails on: −NO₂, −CN, −SO₃H, −NR₃⁺, −NH₂ (complexes AlCl₃)']],
      derivEn: 'In Friedel–Crafts alkylation (R–Cl + AlCl₃), the free carbocation R⁺ forms and REARRANGES before attacking benzene (e.g., n-propyl chloride + benzene + AlCl₃ gives ISOPROPYLBENZENE / cumene as major product!). Use Friedel–Crafts ACYLATION (RCOCl/AlCl₃ → acylium ion R–C≡O⁺, NO rearrangement) followed by Clemmensen/Wolff–Kishner reduction to make straight-chain alkylbenzenes!',
      derivHi: 'फ्रीडल-क्राफ्ट्स ऐल्किलीकरण में मुक्त कार्बधनायन R⁺ पुनर्विन्यासित हो जाता है (n-प्रोपिल क्लोराइड से क्यूमीन बनता है)! सीधी श्रृंखला हेतु ऐसिलीकरण (RCOCl/AlCl₃) + क्लेमेन्सन अपचयन करें!',
      rulesEn: 'Side-chain oxidation with hot KMnO₄/OH⁻ converts ANY alkylbenzene having at least ONE benzylic C–H bond into benzoic acid (ArCOOH); tert-butylbenzene (no benzylic H) resists oxidation!',
      rulesHi: 'तप्त KMnO₄ से पार्श्व-शृंखला ऑक्सीकरण तभी होता है जब कम से कम 1 बेंजिलिक H उपस्थित हो—अतः tert-ब्यूटिलबेंजीन का ऑक्सीकरण नहीं होता!',
      trickEn: 'In disubstituted benzene EAS, the STRONGER activating group ALWAYS wins control of orientation! Also in [4n+2] vs [4n] pericyclic electrocyclisation (Woodward–Hoffmann): thermal 4n = conrotatory, thermal (4n+2) = disrotatory (photochemical hν reverses!).',
      trickHi: 'द्वि-प्रतिस्थापित बेंजीन में प्रबलतम सक्रियक समूह ही नए इलेक्ट्रॉनस्नेही की स्थिति तय करता है! वुडवर्ड-हॉफमैन: ऊष्मीय 4n = conrotatory, ऊष्मीय (4n+2) = disrotatory!',
      trapEn: 'Trying Friedel–Crafts reaction on aniline (PhNH₂) or nitrobenzene (PhNO₂)! Nitrobenzene is too strongly deactivated, and aniline forms a salt PhNH₂⁺–AlCl₃⁻ that turns –NH₂ into a strongly deactivating meta-directing group!',
      trapHi: 'ऐनिलीन या नाइट्रोबेंजीन पर फ्रीडल-क्राफ्ट्स अभिक्रिया कराना—नाइट्रोबेंजीन अत्यधिक निष्क्रिय है, और ऐनिलीन AlCl₃ के साथ लवण बनाकर निष्क्रिय हो जाता है!',
      qEn: '[JEE Adv] Predict the major product of: (a) Benzene + CH₃CH₂CH₂Cl + AlCl₃, (b) Nitrobenzene + Br₂/FeBr₃, and (c) Identify which of cyclopentadienyl anion, tropylium cation, and cyclobutadiene are aromatic vs antiaromatic.',
      qHi: '[JEE Adv] मुख्य उत्पाद व एरोमैटिकता बताएँ: (a) बेंजीन + n-PrCl + AlCl₃, (b) नाइट्रोबेंजीन + Br₂/FeBr₃, (c) साइक्लोपेंटाडाइनाइल ऋणायन, ट्रोपिलियम धनायन व साइक्लोब्यूटाडाइन।',
      sEn: '(a) Isopropylbenzene (cumene, via 1° → 2° carbocation hydride shift). (b) m-Bromonitrobenzene (–NO₂ is meta-directing). (c) Cyclopentadienyl anion (6π, aromatic), Tropylium cation C₇H₇⁺ (6π, aromatic), Cyclobutadiene (4π, antiaromatic!).',
      sHi: '(a) आइसोप्रोपिलबेंजीन (क्यूमीन, 1,2-H शिफ्ट द्वारा); (b) m-ब्रोमोनाइट्रोबेंजीन; (c) C₅H₅⁻ व C₇H₇⁺ दोनों (6π) एरोमैटिक हैं, जबकि साइक्लोब्यूटाडाइन (4π) एंटी-एरोमैटिक है!'
    }
  ];

  function matchBank(enTitle) {
    for (var i = 0; i < BANK.length; i++) if (BANK[i].re.test(enTitle)) return BANK[i];
    return BANK[1];
  }

  function upgradeSection(sec) {
    if (!sec || !sec.h) return sec;
    var enH = sec.h.en || '', hiH = sec.h.hi || enH;
    if (/30 Hard Practice Problems|Chapter practice exercise/i.test(enH)) return sec;
    var info = matchBank(enH), tEn = cleanTitle(enH), tHi = cleanTitle(hiH);
    var origEn = (sec.body && sec.body.en) || '', origHi = (sec.body && sec.body.hi) || origEn;
    var has3D = !!(sec.d3);

    function buildBody(isHi) {
      var L = function (e, h) { return isHi ? h : e; }, title = isHi ? tHi : tEn, orig = isHi ? origHi : origEn;
      var out = '<div class="part-topic" data-part-complete="1">';
      out += '<h3>1. ' + L('Introduction', 'Topic का परिचय (Introduction)') + '</h3><p>' + L('This topic covers <b>' + tEn + '</b> completely—from alkane conformations and regioselective alkene/alkyne additions to Hückel aromaticity and electrophilic aromatic substitution.', 'इस टॉपिक में <b>' + tHi + '</b> की पूरी अवधारणा—ऐल्केन संरूपण, ऐल्कीन/ऐल्काइन योग अभिक्रियाएँ, हकल एरोमैटिकता व EAS तक—शामिल है।') + '</p>';
      out += '<h3>2. ' + L('Basic Concept — From Scratch', 'Basic Concept – बिल्कुल शुरुआत से') + '</h3>' + orig;
      out += '<div class="def-box"><b>📘 3. ' + L('Definition & Key Terms', 'Definition और महत्वपूर्ण Terms') + ':</b> ' + L(info.defEn, info.defHi) + '</div>';
      out += '<h3>4. ' + L('Physical Meaning — What Really Happens', 'Physical Meaning – असल में क्या हो रहा है') + '</h3><p>' + L(info.physEn, info.physHi) + '</p>';
      out += '<h3>5. ' + L('Types / Classification', 'सभी प्रकार (Types / Classification)') + '</h3><ul><li>' + L('Regioselectivity (Markovnikov/anti-Markovnikov), stereospecificity (syn/anti), and kinetic vs thermodynamic control in ' + title + '.', title + ' में क्षेत्र-चयनात्मकता, त्रिविम-विशिष्टता व गतिक बनाम ऊष्मागतिक नियंत्रण।') + '</li></ul>';
      out += '<h3>6. ' + L('All Necessary Formulas', 'सभी जरूरी Formulas') + '</h3><div class="fbox">' + info.fx.map(function (f) { return '<div class="frow"><div class="fl">' + L(f[0], f[1]) + '</div><div class="fx">' + f[2] + '</div></div>'; }).join('') + '</div>';
      out += '<h3>7. ' + L('Formula Derivation — Step by Step', 'Formula की Derivation – Step by Step') + '</h3><ol><li>' + L(info.derivEn, info.derivHi) + '</li></ol>';
      out += '<h3>8. ' + L('Rules & Conditions', 'सभी नियम और Conditions') + '</h3><ul><li>' + L(info.rulesEn, info.rulesHi) + '</li></ul>';
      out += '<h3>9. ' + L('2D Diagrams & Graphs', '2D Diagrams और Graphs') + '</h3><p>' + L('Use the interactive Hydrocarbon Conformation & Diene Addition simulator below to explore Newman torsional barriers and 1,2- vs 1,4-addition.', 'नीचे दिए गए इंटरैक्टिव हाइड्रोकार्बन संरूपण व डाइन योग सिमुलेटर में न्यूमैन मरोड़ी ऊर्जा व 1,2- बनाम 1,4-योग देखें।') + '</p><div class="slot-2d"></div>';
      if (has3D) {
        out += '<h3>10. ' + L('3D Model / Animation', '3D Model / Animation') + '</h3><p>' + L('Rotate the 3D conformation / ring-strain molecular model below to inspect eclipsed vs staggered steric clashes.', 'नीचे दिए गए 3D मॉडल को घुमाकर ग्रसित बनाम सांतरित संरूपण व वलय विकृति स्पष्ट देखें।') + '</p><div class="slot-3d"></div>';
      }
      out += '<h3>11. ' + L('Solved Examples — Easy to Hard', 'Solved Examples – आसान से कठिन') + '</h3><article class="ex"><div class="exh"><b>' + L('Hard Solved Example', 'कठिन हल किया गया उदाहरण') + '</b><span class="pill">JEE Advanced / Olympiad</span></div><div class="exq">' + L(info.qEn, info.qHi) + '</div><div class="sol-l">' + L('Solution', 'हल') + '</div><div class="exa">' + L(info.sEn, info.sHi) + '</div></article>';
      out += '<h3>12. ' + L('Question Solving Methods', 'अलग-अलग Question Solving Methods') + '</h3><ol><li>' + L('Identify the reactive intermediate (carbocation, radical, carbanion, or cyclic halonium/mercurinium), check for 1,2-shifts, and apply syn/anti stereochemistry.', 'मध्यवर्ती (कार्बधनायन, मुक्त-मूलक, चक्रीय हैलोनियम) पहचानें, पुनर्विन्यास जाँचें व syn/anti त्रिविम लागू करें।') + '</li></ol>';
      out += '<h3>13. ' + L('Special Cases & Short Tricks', 'Special Cases और Short Tricks') + '</h3><ul><li>' + L(info.trickEn, info.trickHi) + '</li></ul>';
      out += '<h3>14. ' + L('Common Mistakes & Conceptual Traps', 'Common Mistakes और Conceptual Traps') + '</h3><ul><li>' + L(info.trapEn, info.trapHi) + '</li></ul>';
      out += '<h3>15–17. ' + L('Practice Questions (Board + Level 1 Basic to Level 5 Mastery)', 'अभ्यास प्रश्न (Board + Level 1 से Level 5 Mastery तक)') + '</h3>';

      var fx0 = info.fx[0][2];
      var qs = [
        ['Level 1 · Basic', L('An alkene on reductive ozonolysis (O₃, Zn/H₂O) gives only acetone (CH₃COCH₃). Identify the alkene.', 'एक ऐल्कीन अपचायक ओज़ोनी-अपघटन से केवल ऐसीटोन (CH₃COCH₃) देती है। ऐल्कीन पहचानें।'), L('Remove =O from two molecules of CH₃COCH₃ and join the C= carbons.', 'दो CH₃COCH₃ अणुओं से =O हटाकर C=C जोड़ें।'), L('2,3-dimethylbut-2-ene: (CH₃)₂C=C(CH₃)₂.', '2,3-डाइमेथिलब्यूट-2-ईन।')],
        ['Level 2 · Intermediate', L('What is the major product when propene reacts with HBr in the presence of benzoyl peroxide?', 'बेंजॉयल परॉक्साइड की उपस्थिति में प्रोपीन की HBr से अभिक्रिया का मुख्य उत्पाद क्या होगा?'), L('Peroxide effect gives anti-Markovnikov radical addition.', 'परॉक्साइड प्रभाव से एंटी-मार्कोनीकॉफ मुक्त-मूलक योग होता है।'), L('1-bromopropane (CH₃–CH₂–CH₂Br).', '1-ब्रोमोप्रोपेन।')],
        ['Level 3 · JEE Main', L('[JEE Main] Treating cis-but-2-ene with Br₂ in CCl₄ gives which stereoisomeric product(s)?', '[JEE Main] cis-ब्यूट-2-ईन की CCl₄ में Br₂ से अभिक्रिया पर कौन-सा त्रिविम समावयवी उत्पाद बनता है?'), L('Br₂ addition is ANTI; use Cis + Anti = Racemic.', 'Br₂ योग ANTI होता है; Cis + Anti = रेसिमिक मिश्रण।'), L('A racemic mixture of (2R,3R)- and (2S,3S)-2,3-dibromobutane.', '(2R,3R) व (2S,3S)-2,3-डाइब्रोमोब्यूटेन का रेसिमिक मिश्रण।')],
        ['Level 4 · JEE Advanced', L(info.qEn, info.qHi), L(info.trickEn, info.trickHi), L(info.sEn, info.sHi)],
        ['Level 5 · Mastery', L('[Olympiad] When 1,3-butadiene reacts with DBr at −80°C vs +40°C, compare the major products and explain why.', '[Olympiad] −80°C बनाम +40°C पर 1,3-ब्यूटाडाइन + DBr के मुख्य उत्पादों की तुलना व कारण बताएँ।'), L('D⁺ adds at C-1 to form allylic carbocation; compare C-2 (kinetic) vs C-4 (thermodynamic) Br⁻ attack.', 'D⁺ के C-1 पर योग से ऐलिलिक कार्बधनायन बनता है; C-2 (गतिक) व C-4 (ऊष्मागतिक) आक्रमण की तुलना करें।'), L('At −80°C (kinetic), 3-bromo-4-deuteriobut-1-ene (1,2-adduct, lower E_a) dominates; at +40°C (thermodynamic), 1-bromo-4-deuteriobut-2-ene (1,4-adduct, more substituted internal alkene) dominates!', '−80°C पर 1,2-उत्पाद (कम E_a) तथा +40°C पर 1,4-उत्पाद (अधिक प्रतिस्थापित व स्थायी ऐल्कीन) मुख्य होता है!')],
        ['Board Level', L('Explain ' + tEn + ' with mechanism and key rule: ' + fx0, tHi + ' को क्रियाविधि व मुख्य नियम (' + fx0 + ') सहित स्पष्ट करें।'), L(info.defEn, info.defHi), L(info.derivEn, info.derivHi)]
      ];
      qs.forEach(function (lv, qi) {
        out += '<article class="practice-question" data-level="' + lv[0] + '"><h4>' + L('Question ', 'प्रश्न ') + (qi + 1) + ' · ' + lv[0] + '</h4><p>' + lv[1] + '</p>' +
          '<details><summary>' + L('Reveal hint', 'संकेत देखें') + '</summary><p>' + lv[2] + '</p></details>' +
          '<details><summary>' + L('Reveal step-by-step solution', 'उत्तर व विधि देखें') + '</summary><p>' + lv[3] + '</p></details></article>';
      });
      out += '<h3>18. ' + L('Topic Summary & Revision Notes', 'Topic का Summary और Revision Notes') + '</h3><div class="good notes-only"><ul><li>' + L(info.defEn, info.defHi) + '</li><li><b>' + L('Key Formula:', 'मुख्य सूत्र:') + '</b> ' + fx0 + '</li></ul></div></div>';
      return out;
    }

    return {
      h: sec.h,
      dg: info.dgOverride || sec.dg || null,
      d3: has3D ? sec.d3 : null,
      cap: sec.cap || { en: tEn, hi: tHi },
      cap3: has3D ? (sec.cap3 || { en: tEn + ' (3D)', hi: tHi + ' (3D)' }) : null,
      body: { en: buildBody(false), hi: buildBody(true) }
    };
  }

  var ch = CH.filter(function (c) { return c.id === 'chemistry-hydrocarbons'; })[0];
  if (ch && Array.isArray(ch.sections)) ch.sections = ch.sections.map(upgradeSection);
})();
