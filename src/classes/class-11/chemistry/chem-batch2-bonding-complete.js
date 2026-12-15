// Chemistry Batch 2 Upgrade: Class 11 Chemistry — Chapter 4: Chemical Bonding and Molecular Structure (108 concept sections + Hard Problems preserved)
(function () {
  'use strict';
  var CH = window.VENU_CHAPTERS_DATA || [];
  var DG = window.VENU_DG || {};
  DG['chem4_vsepr_i2d'] = '<div class="i2d" data-i2d="chem_vsepr_2d"></div>';
  DG['chem4_mo_i2d'] = '<div class="i2d" data-i2d="mo_diagram_2d"></div>';

  function cleanTitle(str) {
    return String(str || '').replace(/^\d+(?:\.\d+)*\.?\s*/, '').trim();
  }

  var BANK = [
    {
      re: /Lewis|Formal charge|Resonance|Octet|Coordinate|Odd-electron|expanded-octet/i,
      dgOverride: 'chem4_vsepr_i2d',
      defEn: '<b>Formal Charge (FC):</b> FC = V − L − ½B (V = valence e⁻, L = lone-pair e⁻, B = bonding e⁻). <b>Resonance Energy:</b> Energy difference between the actual resonance hybrid and the most stable canonical contributor.',
      defHi: '<b>औपचारिक आवेश (FC):</b> FC = V − L − ½B। <b>अनुनाद ऊर्जा:</b> वास्तविक अनुनाद संकर तथा सर्वाधिक स्थायी विहित संरचना के बीच ऊर्जा का अंतर।',
      physEn: 'Delocalisation of π/lone-pair electrons over multiple nuclei lowers kinetic energy and spreads charge density, stabilising species like CO₃²⁻, SO₄²⁻, and O₃.',
      physHi: 'π अथवा एकाकी इलेक्ट्रॉन युग्म का अनेक नाभिकों पर विस्थानीकरण आवेश घनत्व को फैलाता है और अणु को स्थायित्व प्रदान करता है।',
      fx: [['Formal Charge & Bond Order', 'औपचारिक आवेश व आबंध क्रम', 'FC = V − L − (B/2) ; Resonance Bond Order = (Total bonds in all resonance forms) / (Total resonating σ-positions)']],
      derivEn: 'Summing FC over all atoms gives net ionic charge: ΣFC = q_ion. Among Lewis structures, the lowest-energy contributor minimises |FC| and places negative FC on the most electronegative atom.',
      derivHi: 'सभी परमाणुओं के औपचारिक आवेशों का योग आयन के कुल आवेश के बराबर होता है; न्यूनतम |FC| वाली संरचना सर्वाधिक स्थायी होती है।',
      rulesEn: 'Period 2 elements (C, N, O, F) NEVER exceed an octet (no d-orbitals); Period 3+ (P, S, Cl, Xe) can expand octet via 3d/4d or 3-centre 4-electron (3c-4e) hypervalent bonding.',
      rulesHi: 'आवर्त 2 के तत्व (C, N, O, F) कभी अष्टक का विस्तार नहीं कर सकते; आवर्त 3+ के तत्व d-कक्षक या 3c-4e बंध से अतिसंयोजकता दिखाते हैं।',
      trickEn: 'In oxyanions (SO₄²⁻, PO₄³⁻, ClO₄⁻), average M–O bond order = 1 + (total π bonds / number of equivalent O atoms); e.g., ClO₄⁻ has BO = 1 + 3/4 = 1.75!',
      trickHi: 'ऑक्सी-ऋणायनों (SO₄²⁻, ClO₄⁻) में औसत बंध क्रम = 1 + (कुल π-बंध / समतुल्य O परमाणु); जैसे ClO₄⁻ में BO = 1.75!',
      trapEn: 'Drawing 6 covalent bonds on N in HNO₃ or NO₃⁻—Nitrogen CANNOT have pentavalency (5 covalent bonds); max covalency of N is 4 (e.g., NH₄⁺, N₂O₅)!',
      trapHi: 'NO₃⁻ या HNO₃ में N पर 5 सहसंयोजक बंध बना देना—N की अधिकतम सहसंयोजकता 4 होती है!',
      qEn: '[JEE Adv] Compare the average S–O bond lengths in SO₃, SO₃²⁻, and SO₄²⁻, and find the formal charge on S in SO₄²⁻ for (a) strict-octet structure vs (b) minimum-FC expanded-octet structure.',
      qHi: '[JEE Adv] SO₃, SO₃²⁻ तथा SO₄²⁻ में औसत S–O बंध लंबाई की तुलना करें, तथा SO₄²⁻ में S का औपचारिक आवेश (a) अष्टक संरचना व (b) न्यूनतम-FC संरचना में ज्ञात करें।',
      sEn: 'Bond orders: SO₃ = 2.0 (or 1.33 in strict octet, actually pπ-dπ makes it ~2.0), SO₄²⁻ = 1.5, SO₃²⁻ = 1.33. Thus bond length order: SO₃²⁻ > SO₄²⁻ > SO₃. In SO₄²⁻: (a) strict octet gives FC(S) = 6 − 0 − 4 = +2 (each O is −1); (b) two S=O double bonds give FC(S) = 6 − 0 − 6 = 0.',
      sHi: 'बंध क्रम: SO₃ (~2.0) > SO₄²⁻ (1.5) > SO₃²⁻ (1.33) ⇒ बंध लंबाई: SO₃²⁻ > SO₄²⁻ > SO₃। SO₄²⁻ में अष्टक संरचना पर FC(S) = +2 तथा दो S=O बंध होने पर FC(S) = 0 होता है।'
    },
    {
      re: /Ionic bond|Fajan|Born|Hydration|Lattice/i,
      dgOverride: 'chem4_vsepr_i2d',
      defEn: '<b>Born–Landé Equation:</b> U = −(N_A M z⁺ z⁻ e² / 4πε₀ r₀)(1 − 1/n). <b>Fajan’s Rules:</b> Smaller cation, larger anion, higher charge, and pseudo-noble-gas configuration (18e⁻, e.g., Cu⁺, Ag⁺, Zn²⁺) maximise polarisation (covalent character).',
      defHi: '<b>बॉर्न-लांडे समीकरण:</b> U = −(N_A M z⁺ z⁻ e² / 4πε₀ r₀)(1 − 1/n)। <b>फाजान नियम:</b> छोटा धनायन, बड़ा ऋणायन, उच्च आवेश तथा छद्म-अक्रिय गैस विन्यास ध्रुवण (सहसंयोजक गुण) बढ़ाते हैं।',
      physEn: 'A high charge-density cation distorts the anion’s diffuse electron cloud toward itself, increasing orbital overlap and lowering melting point, water solubility, and thermal stability of carbonates.',
      physHi: 'उच्च आवेश घनत्व वाला धनायन ऋणायन के इलेक्ट्रॉन अभ्र को विकृत कर देता है, जिससे सहसंयोजक गुण बढ़ता है और गलनांक व विलेयता घटती है।',
      fx: [['Born-Landé & Solubility', 'जालक व जलयोजन ऊर्जा', 'U ∝ (z⁺ z⁻)/(r⁺ + r⁻) ; ΔH_sol = −U_lattice + ΔH_hyd ; %Ionic = 16|Δχ| + 3.5(Δχ)²']],
      derivEn: 'Born–Haber cycle equates standard formation enthalpy to atomisation + IE + dissociation + EGE + lattice enthalpy: Δ_f H° = Δ_sub H + IE + ½Δ_diss H + Δ_eg H + U.',
      derivHi: 'बॉर्न-हेबर चक्र में Δ_f H° = Δ_sub H + IE + ½Δ_diss H + Δ_eg H + U (जालक एन्थैल्पी) द्वारा गणना होती है।',
      rulesEn: 'Thermal stability of Group 2 carbonates/nitrates increases down the group (BeCO₃ < MgCO₃ < CaCO₃ < SrCO₃ < BaCO₃) as cation polarising power decreases!',
      rulesHi: 'क्षारीय मृदा कार्बोनेटों का ऊष्मीय स्थायित्व वर्ग में नीचे जाने पर बढ़ता है (BeCO₃ < MgCO₃ < CaCO₃ < BaCO₃)!',
      trickEn: 'Solubility rule of thumb: if r⁺ and r⁻ are vastly different in size (e.g., LiI, CsF, BaSO₄ vs MgSO₄), ΔH_hyd beats U and the salt is MORE soluble; if r⁺ ≈ r⁻ (e.g., LiF, CsI, BaSO₄), lattice energy wins and solubility is LOW!',
      trickHi: 'विलेयता ट्रिक: धनायन व ऋणायन के आकार में बड़ा अंतर (जैसे BeSO₄, CsF) ⇒ उच्च विलेयता; समान आकार (जैसे LiF, BaSO₄) ⇒ अल्प विलेयता!',
      trapEn: 'Assuming AlF₃ is covalent like AlCl₃—due to tiny, hard F⁻, AlF₃ is predominantly ionic (high MP > 1290°C), whereas AlCl₃ is covalent dimer Al₂Cl₆!',
      trapHi: 'AlF₃ को भी AlCl₃ जैसा सहसंयोजक मान लेना—छोटे F⁻ के कारण AlF₃ आयनिक है, जबकि AlCl₃ द्विलक (Al₂Cl₆) बनाता है!',
      qEn: '[JEE Adv] Why is AgI yellow and insoluble in water while AgF is colourless and highly soluble, even though both have Ag⁺?',
      qHi: '[JEE Adv] दोनों में Ag⁺ होने पर भी AgI पीला व जल में अविलेय है, जबकि AgF रंगहीन व अत्यधिक विलेय क्यों है?',
      sEn: 'Ag⁺ has pseudo-noble-gas configuration [Kr]4d¹⁰ (high polarising power). Large, soft I⁻ is strongly polarised by Ag⁺ (charge-transfer transition absorbs blue/violet → yellow colour, high covalent character, low solubility). Small, hard F⁻ resists polarisation → ionic AgF dissolves well.',
      sHi: 'Ag⁺ ([Kr]4d¹⁰) की उच्च ध्रुवण क्षमता बड़े I⁻ को अत्यधिक ध्रुवित करती है (चार्ज-ट्रांसफर से पीला रंग व उच्च सहसंयोजक गुण ⇒ अविलेय), जबकि छोटा F⁻ ध्रुवित नहीं होता।'
    },
    {
      re: /VSEPR|AXE|Hypervalent|Bent rule|Hybridisation|Valence-bond|Axial and lateral|Sigma and pi|Bond parameters|Covalent bond/i,
      dgOverride: 'chem4_vsepr_i2d',
      defEn: '<b>VSEPR & Steric Number (SN):</b> SN = ½(V + M − C + A) = σ-bonds + lone pairs. <b>Bent’s Rule:</b> More electronegative substituents prefer hybrid orbitals with LESS s-character (p-rich); lone pairs prefer MORE s-character.',
      defHi: '<b>VSEPR व स्टीरिक संख्या (SN):</b> SN = ½(V + M − C + A)। <b>बेंट नियम:</b> अधिक विद्युतऋणात्मक परमाणु कम s-गुण वाले संकर कक्षक (अधिक p-गुण) में रहते हैं, जबकि एकाकी युग्म अधिक s-गुण वाले कक्षक में।',
      physEn: 'Lone pair–lone pair > lone pair–bond pair > bond pair–bond pair repulsion dictates exact angles; in sp³d (TBP), axial bonds use pd orbitals (longer/weaker) and equatorial use sp² (shorter/stronger).',
      physHi: 'एकाकी युग्म प्रतिकर्षण (lp–lp > lp–bp > bp–bp) बंध कोण तय करता है; sp³d में अक्षीय बंध (pd) लंबे और निरक्षीय (sp²) छोटे होते हैं।',
      fx: [['Steric Number & Angle', 'स्टीरिक संख्या व कोण', 'SN = ½(V + M − C + A) ; %s = −cosθ / (1 − cosθ) ; Repulsion: lp–lp > lp–bp > bp–bp']],
      derivEn: 'For two equivalent spⁿ hybrid orbitals at angle θ, orthogonality ⟨ψ₁|ψ₂⟩ = 0 gives 1 + n·cosθ = 0 ⇒ cosθ = −1/n (sp³: −1/3 → 109.5°; sp²: −1/2 → 120°; sp: −1 → 180°).',
      derivHi: 'दो तुल्य spⁿ संकर कक्षकों की लांबिकता से cosθ = −1/n प्राप्त होता है (sp³: 109.5°, sp²: 120°, sp: 180°)।',
      rulesEn: 'In sp³d TBP geometry (PCl₅, SF₄, ClF₃, XeF₂), lone pairs ALWAYS occupy equatorial positions, and more electronegative atoms (F) occupy axial positions!',
      rulesHi: 'sp³d त्रिकोणीय द्विपिरामिडीय ज्यामिति में एकाकी युग्म हमेशा निरक्षीय (equatorial) तथा अधिक विद्युतऋणात्मक परमाणु (F) अक्षीय (axial) स्थान पर रहते हैं!',
      trickEn: 'Drago’s Rule: Period 3+ hydrides (PH₃, AsH₃, H₂S, H₂Se) have almost NO hybridisation (~90°–93° bond angles) because s–p energy gap is large and H is weakly electronegative!',
      trickHi: 'ड्रैगो नियम: PH₃, AsH₃, H₂S, H₂Se में संकरण नहीं होता, अतः बंध कोण ~90°–93° रहते हैं!',
      trapEn: 'Saying XeF₄ is tetrahedral or I₃⁻ is bent—XeF₄ is sp³d² Square Planar (2 lp trans), and I₃⁻ is sp³d Linear (3 lp equatorial)!',
      trapHi: 'XeF₄ को चतुष्फलकीय या I₃⁻ को मुड़ा हुआ (bent) मान लेना—XeF₄ वर्ग समतलीय तथा I₃⁻ रैखिक (Linear) है!',
      qEn: '[JEE Adv] Compare the F–P–F (axial), F–C–F (in CF₂=CH₂), and O–N–O (in NO₂⁺, NO₂, NO₂⁻) bond angles, and explain why PCl₃F₂ has zero dipole moment while PCl₂F₃ is polar.',
      qHi: '[JEE Adv] NO₂⁺, NO₂, NO₂⁻ में O–N–O बंध कोण का क्रम बताएँ, तथा समझाएँ कि PCl₃F₂ अध्रुवीय (μ=0) जबकि PCl₂F₃ ध्रुवीय क्यों है।',
      sEn: 'NO₂⁺ (sp, 180°) > NO₂ (sp², 134°, 1 odd e⁻) > NO₂⁻ (sp², 115°, 1 lp). By Bent’s rule, F occupies axial sites in TBP: in PCl₃F₂ both F are axial (180° apart) & 3 Cl are equatorial (120° apart) → μ = 0! In PCl₂F₃, 2 F are axial and the 3rd F is equatorial, breaking symmetry → μ ≠ 0.',
      sHi: 'NO₂⁺ (180°) > NO₂ (134°) > NO₂⁻ (115°)। बेंट नियम से F अक्षीय स्थान लेता है: PCl₃F₂ में दोनों F अक्षीय (180°) व 3 Cl निरक्षीय (120°) ⇒ μ = 0; जबकि PCl₂F₃ में तीसरा F निरक्षीय होने से μ ≠ 0।'
    },
    {
      re: /MO diagrams|Molecular-orbital|Magnetism from molecular|Bond order, magnetic/i,
      dgOverride: 'chem4_mo_i2d',
      defEn: '<b>Molecular Orbital Theory (MOT):</b> Bond Order = ½(N_b − N_a). <b>s–p Mixing (≤ 14 e⁻: B₂, C₂, N₂):</b> π2p_x, π2p_y lie BELOW σ2p_z; for ≥ 15 e⁻ (O₂, F₂, Ne₂), σ2p_z lies BELOW π2p.',
      defHi: '<b>आणविक कक्षक सिद्धांत (MOT):</b> आबंध क्रम = ½(N_b − N_a)। <b>s–p मिश्रण (≤ 14 e⁻):</b> π2p कक्षक σ2p_z से कम ऊर्जा पर होते हैं; ≥ 15 e⁻ में σ2p_z नीचे होता है।',
      physEn: 'Constructive LCAO overlap builds bonding MOs (high electron density between nuclei); destructive overlap creates nodal planes (antibonding MOs). Unpaired e⁻ in degenerate π/π* MOs cause paramagnetism.',
      physHi: 'संपोषी अतिव्यापन आबंधी MO (नाभिकों के बीच घनत्व) तथा विनाशी अतिव्यापन विपरीत-आबंधी MO बनाता है; अयुग्मित e⁻ अनुचुंबकत्व देते हैं।',
      fx: [['MOT Bond Order & Magnetic Moment', 'आबंध क्रम व चुंबकीय आघूर्ण', 'BO = (N_b − N_a)/2 ; μ_spin = √(n(n+2)) BM ; Bond Length ∝ 1/BO']],
      derivEn: 'In B₂ (10 e⁻) and C₂ (12 e⁻), s–p mixing pushes σ2p_z above π2p. Thus B₂ has (π2p_x)¹(π2p_y)¹ (paramagnetic!) and C₂ has (π2p_x)²(π2p_y)² (diamagnetic, BOTH bonds are π bonds!).',
      derivHi: 's–p मिश्रण से B₂ में (π2p_x)¹(π2p_y)¹ (अनुचुंबकीय) और C₂ में (π2p_x)²(π2p_y)² (प्रतिचुंबकीय, दोनों बंध π) बनते हैं।',
      rulesEn: 'Species with 14 e⁻ (N₂, CO, NO⁺, CN⁻, C₂²⁻) all have BO = 3.0 and are diamagnetic! Note: CO⁺ has BO = 3.5 (stronger/shorter bond than CO) because e⁻ is removed from a slightly antibonding-character HOMO!',
      rulesHi: '14 e⁻ वाली प्रजातियाँ (N₂, CO, NO⁺, CN⁻) BO = 3 व प्रतिचुंबकीय हैं; CO⁺ का BO = 3.5 (CO से भी छोटा बंध)!',
      trickEn: 'Quick MO Bond Order table: 10e⁻(1), 11e⁻(1.5), 12e⁻(2), 13e⁻(2.5), 14e⁻(3), 15e⁻(2.5), 16e⁻(2), 17e⁻(1.5), 18e⁻(1)!',
      trickHi: 'त्वरित BO ट्रिक: 14e⁻ पर शिखर (3.0), दोनों ओर प्रति इलेक्ट्रॉन ±0.5 घटता है (15e⁻: 2.5, 16e⁻: 2.0, 17e⁻: 1.5)!',
      trapEn: 'Thinking C₂ has 1 σ + 1 π bond—MOT proves C₂ has TWO π bonds and ZERO σ bonds! Also O₂ is paramagnetic (2 unpaired e⁻ in π*2p), which VBT failed to explain.',
      trapHi: 'C₂ में 1σ + 1π मान लेना—MOT के अनुसार C₂ में दोनों बंध π होते हैं! साथ ही O₂ में π*2p में 2 अयुग्मित e⁻ होते हैं।',
      qEn: '[JEE Adv] Arrange O₂⁺, O₂, O₂⁻, O₂²⁻ in increasing order of O–O bond length and state which are paramagnetic. Also compare stability of N₂⁺ vs N₂⁻ (both BO = 2.5).',
      qHi: '[JEE Adv] O₂⁺, O₂, O₂⁻, O₂²⁻ को O–O बंध लंबाई के बढ़ते क्रम में लिखें व अनुचुंबकीय पहचानें; साथ ही N₂⁺ व N₂⁻ के स्थायित्व की तुलना करें।',
      sEn: 'BO: O₂⁺(2.5) > O₂(2.0) > O₂⁻(1.5) > O₂²⁻(1.0) ⇒ Bond length: O₂⁺ < O₂ < O₂⁻ < O₂²⁻. Paramagnetic: O₂⁺ (1 e⁻), O₂ (2 e⁻), O₂⁻ (1 e⁻); O₂²⁻ is diamagnetic. Between N₂⁺ and N₂⁻ (both BO = 2.5), N₂⁺ is more stable because N₂⁻ has an extra electron in antibonding π*2p.',
      sHi: 'बंध लंबाई: O₂⁺ < O₂ < O₂⁻ < O₂²⁻। O₂²⁻ प्रतिचुंबकीय है, शेष तीन अनुचुंबकीय। N₂⁺, N₂⁻ से अधिक स्थायी है क्योंकि N₂⁻ में अतिरिक्त e⁻ विपरीत-आबंधी π*2p में है।'
    },
    {
      re: /Dipole moment|hydrogen bonding|Intermolecular and intramolecular/i,
      dgOverride: 'chem4_vsepr_i2d',
      defEn: '<b>Dipole Moment (μ):</b> Vector quantity μ = q × d (1 Debye = 3.336 × 10⁻³⁰ C·m), directed from δ⁺ to δ⁻. <b>Hydrogen Bond:</b> Electrostatic + partial covalent X–H···Y attraction (X, Y = F, O, N; strength 10–40 kJ/mol).',
      defHi: '<b>द्विध्रुव आघूर्ण (μ):</b> सदिश राशि μ = q × d (1 D = 3.336 × 10⁻³⁰ C·m)। <b>हाइड्रोजन बंध:</b> F, O, N जैसे प्रबल विद्युतऋणात्मक परमाणुओं से जुड़े H का आकर्षण।',
      physEn: 'Symmetrical geometries (BF₃, CH₄, CCl₄, SF₆, PCl₅, CO₂, trans-1,2-dichloroethene) cancel bond dipoles to μ = 0. Intermolecular H-bonding raises BP/viscosity, while intramolecular H-bonding (o-nitrophenol) lowers BP and makes it steam-volatile.',
      physHi: 'सममित अणुओं (BF₃, SF₆, CO₂) में परिणामी μ = 0 होता है। अंतर-आणविक H-बंध क्वथनांक बढ़ाता है, जबकि अंतरा-आणविक H-बंध (o-नाइट्रोफीनॉल) क्वथनांक घटाता है।',
      fx: [['Dipole Vector & H-Bond', 'द्विध्रुव सदिश व H-बंध', 'μ_net = √(μ₁² + μ₂² + 2μ₁μ₂cosθ) ; 1 D = 3.336×10⁻³⁰ C·m ; %Ionic = (μ_obs / μ_calc)×100']],
      derivEn: 'In NH₃ vs NF₃: in NH₃, N–H bond dipoles and lone-pair orbital dipole point in the SAME direction (μ = 1.47 D); in NF₃, N–F dipoles oppose the lone-pair dipole (μ = 0.24 D)!',
      derivHi: 'NH₃ में N–H बंध द्विध्रुव व एकाकी युग्म द्विध्रुव एक ही दिशा में जुड़ते हैं (1.47 D), जबकि NF₃ में विपरीत दिशा के कारण μ घटकर 0.24 D रह जाता है!',
      rulesEn: 'H-bond strength order: F–H···F⁻ (in KHF₂, strongest ~160 kJ/mol) > F–H···F > O–H···O > N–H···N. Ice floats on water because tetrahedral H-bonded cage leaves empty voids (lower density)!',
      rulesHi: 'H-बंध प्रबलता: [F–H–F]⁻ > F–H···F > O–H···O > N–H···N। बर्फ का घनत्व जल से कम होने का कारण चतुष्फलकीय H-बंध जाल के खाली स्थान हैं!',
      trickEn: 'Boiling point of hydrides: H₂O > HF > NH₃ (all elevated by H-bonding), whereas CH₄ < SiH₄ < GeH₄ < SnH₄ (no H-bond, purely molar mass / van der Waals)!',
      trickHi: 'हाइड्राइड क्वथनांक: H₂O > HF > NH₃ (H-बंध के कारण), जबकि Group 14 में CH₄ < SiH₄ < GeH₄ < SnH₄!',
      trapEn: 'Saying HF has higher BP than H₂O because F is more electronegative—H₂O forms 4 H-bonds per molecule (2 donors + 2 acceptors) vs only 2 in HF, so BP(H₂O) = 100°C > BP(HF) = 19.5°C!',
      trapHi: 'HF का क्वथनांक H₂O से अधिक मान लेना—H₂O प्रति अणु 4 H-बंध बनाता है जबकि HF केवल 2, अतः H₂O (100°C) > HF (19.5°C)!',
      qEn: '[JEE Adv] Explain why: (a) p-dichlorobenzene has μ = 0 while p-dihydroxybenzene (quinol) has μ ≠ 0; (b) KHF₂ exists as K⁺[HF₂]⁻ whereas KHCl₂ does not exist stably.',
      qHi: '[JEE Adv] समझाएँ: (a) p-डाइक्लोरोबेंजीन का μ = 0 है पर p-डाइहाइड्रॉक्सीबेंजीन का μ ≠ 0 क्यों है? (b) KHF₂ स्थायी है पर KHCl₂ नहीं, क्यों?',
      sEn: '(a) In p-C₆H₄Cl₂, C–Cl dipoles are collinear & opposite (180° → μ = 0), whereas in p-C₆H₄(OH)₂, the O–H bonds are bent (~109°) out of the C–O axis and free rotation gives non-cancelling conformations (μ ≠ 0). (b) Strong symmetric H-bond [F···H···F]⁻ stabilises HF₂⁻; Cl⁻ is too large/weakly electronegative to form HCl₂⁻.',
      sHi: '(a) p-C₆H₄(OH)₂ में O–H बंध अक्ष से मुड़े होते हैं जिससे सदिश निरस्त नहीं होते (μ ≠ 0)। (b) प्रबल सममित H-बंध [F···H···F]⁻ के कारण KHF₂ स्थायी है।'
    }
  ];

  function matchBank(enTitle) {
    for (var i = 0; i < BANK.length; i++) if (BANK[i].re.test(enTitle)) return BANK[i];
    return BANK[2];
  }

  function upgradeSection(sec) {
    if (!sec || !sec.h) return sec;
    var enH = sec.h.en || '', hiH = sec.h.hi || enH;
    if (/30 Hard Practice Problems|Chapter practice exercise/i.test(enH)) return sec;
    var info = matchBank(enH), tEn = cleanTitle(enH), tHi = cleanTitle(hiH);
    var origEn = (sec.body && sec.body.en) || '', origHi = (sec.body && sec.body.hi) || origEn;
    var use3D = Boolean(sec.d3);

    function buildBody(isHi) {
      var L = function (e, h) { return isHi ? h : e; }, title = isHi ? tHi : tEn, orig = isHi ? origHi : origEn;
      var out = '<div class="part-topic" data-part-complete="1">';
      out += '<h3>1. ' + L('Introduction', 'Topic का परिचय (Introduction)') + '</h3><p>' + L('This topic covers <b>' + tEn + '</b> in full JEE Advanced depth—linking orbital overlap, electrostatic rules, and molecular geometry.', 'इस टॉपिक में <b>' + tHi + '</b> की पूरी अवधारणा—कक्षक अतिव्यापन, स्थिरवैद्युत नियम व आणविक ज्यामिति सहित—शामिल है।') + '</p>';
      out += '<h3>2. ' + L('Basic Concept — From Scratch', 'Basic Concept – बिल्कुल शुरुआत से') + '</h3>' + orig;
      out += '<div class="def-box"><b>📘 3. ' + L('Definition & Key Terms', 'Definition और महत्वपूर्ण Terms') + ':</b> ' + L(info.defEn, info.defHi) + '</div>';
      out += '<h3>4. ' + L('Physical Meaning — What Really Happens', 'Physical Meaning – असल में क्या हो रहा है') + '</h3><p>' + L(info.physEn, info.physHi) + '</p>';
      out += '<h3>5. ' + L('Types / Classification', 'सभी प्रकार (Types / Classification)') + '</h3><ul><li>' + L('Bonding regimes, symmetry classes, and steric/electronic variations in ' + title + '.', title + ' में बंधन प्रकार, सममिति तथा इलेक्ट्रॉनिक भिन्नताएँ।') + '</li></ul>';
      out += '<h3>6. ' + L('All Necessary Formulas', 'सभी जरूरी Formulas') + '</h3><div class="fbox">' + info.fx.map(function (f) { return '<div class="frow"><div class="fl">' + L(f[0], f[1]) + '</div><div class="fx">' + f[2] + '</div></div>'; }).join('') + '</div>';
      out += '<h3>7. ' + L('Formula Derivation — Step by Step', 'Formula की Derivation – Step by Step') + '</h3><ol><li>' + L(info.derivEn, info.derivHi) + '</li></ol>';
      out += '<h3>8. ' + L('Rules & Conditions', 'सभी नियम और Conditions') + '</h3><ul><li>' + L(info.rulesEn, info.rulesHi) + '</li></ul>';
      out += '<h3>9. ' + L('2D Diagrams & Graphs', '2D Diagrams और Graphs') + '</h3><p>' + L('Explore the interactive molecular geometry / MO energy diagram simulator below.', 'नीचे दिए गए इंटरैक्टिव आणविक ज्यामिति / MO ऊर्जा आरेख सिमुलेटर का उपयोग करें।') + '</p><div class="slot-2d"></div>';
      if (use3D) {
        out += '<h3>10. ' + L('3D Model / Animation', '3D Model / Animation') + '</h3><p>' + L('Rotate and inspect the 3D VSEPR / hybrid orbital geometry below.', 'नीचे दिए गए 3D VSEPR / संकर कक्षक मॉडल को घुमाकर देखें।') + '</p><div class="slot-3d"></div>';
      }
      out += '<h3>11. ' + L('Solved Examples — Easy to Hard', 'Solved Examples – आसान से कठिन') + '</h3><article class="ex"><div class="exh"><b>' + L('Hard Solved Example', 'कठिन हल किया गया उदाहरण') + '</b><span class="pill">JEE Advanced / Olympiad</span></div><div class="exq">' + L(info.qEn, info.qHi) + '</div><div class="sol-l">' + L('Solution', 'हल') + '</div><div class="exa">' + L(info.sEn, info.sHi) + '</div></article>';
      out += '<h3>12. ' + L('Question Solving Methods', 'अलग-अलग Question Solving Methods') + '</h3><ol><li>' + L('Count valence electrons, find steric number SN = ½(V + M − C + A), place lone pairs/electronegative atoms by Bent’s rule, then verify dipole cancellation.', 'संयोजकता e⁻ गिनें, SN निकालें, बेंट नियम से स्थान तय करें और द्विध्रुव आघूर्ण की सममिति जाँचें।') + '</li></ol>';
      out += '<h3>13. ' + L('Special Cases & Short Tricks', 'Special Cases और Short Tricks') + '</h3><ul><li>' + L(info.trickEn, info.trickHi) + '</li></ul>';
      out += '<h3>14. ' + L('Common Mistakes & Conceptual Traps', 'Common Mistakes और Conceptual Traps') + '</h3><ul><li>' + L(info.trapEn, info.trapHi) + '</li></ul>';
      out += '<h3>15–17. ' + L('Practice Questions (Board + Level 1 Basic to Level 5 Mastery)', 'अभ्यास प्रश्न (Board + Level 1 से Level 5 Mastery तक)') + '</h3>';

      var fx0 = info.fx[0][2];
      var qs = [
        ['Level 1 · Basic', L('Determine the hybridisation and shape of SF₄ and XeF₂.', 'SF₄ और XeF₂ का संकरण तथा आकृति ज्ञात करें।'), L('Find steric number using SN = ½(V + M).', 'SN = ½(V + M) से स्टीरिक संख्या निकालें।'), L('SF₄: SN = 5 (4 bp + 1 lp) ⇒ sp³d, See-Saw. XeF₂: SN = 5 (2 bp + 3 lp) ⇒ sp³d, Linear.', 'SF₄: sp³d, सी-सॉ (See-Saw); XeF₂: sp³d, रैखिक (Linear)।')],
        ['Level 2 · Intermediate', L('Arrange LiCl, NaCl, KCl, RbCl in increasing order of covalent character and melting point.', 'LiCl, NaCl, KCl, RbCl को सहसंयोजक गुण व गलनांक के क्रम में लिखें।'), L('Apply Fajan’s rule on cation size.', 'धनायन के आकार पर फाजान नियम लगाएँ।'), L('Smaller Li⁺ polarises Cl⁻ most: Covalent character RbCl < KCl < NaCl < LiCl; Melting point LiCl (605°C) < RbCl < KCl < NaCl.', 'सहसंयोजक गुण: RbCl < KCl < NaCl < LiCl।')],
        ['Level 3 · JEE Main', L('[JEE Main] Which species among B₂, C₂, N₂, O₂ is diamagnetic and has ONLY π bonds?', '[JEE Main] B₂, C₂, N₂, O₂ में से कौन प्रतिचुंबकीय है और केवल π-बंध रखता है?'), L('Check MO filling with s–p mixing for ≤ 14 e⁻.', '≤ 14 e⁻ के लिए s–p मिश्रण सहित MO भरें।'), L('C₂ (12 e⁻): (σ2s)²(σ*2s)²(π2p_x)²(π2p_y)² — 0 unpaired e⁻ (diamagnetic) and BO = 2 from two π bonds!', 'C₂ प्रतिचुंबकीय है तथा इसके दोनों बंध π-बंध हैं।')],
        ['Level 4 · JEE Advanced', L(info.qEn, info.qHi), L(info.trickEn, info.trickHi), L(info.sEn, info.sHi)],
        ['Level 5 · Mastery', L('[Olympiad] Predict the geometry and dipole moment of XeO₂F₂, ICl₄⁻, and XeOF₄, and compare the axial vs equatorial P–F bond lengths in PF₅.', '[Olympiad] XeO₂F₂, ICl₄⁻ व XeOF₄ की ज्यामिति व द्विध्रुव आघूर्ण बताएँ तथा PF₅ में अक्षीय व निरक्षीय बंध लंबाई की तुलना करें।'), L('Place double-bonded O and lone pairs in equatorial positions of sp³d.', 'sp³d में O= व एकाकी युग्म को निरक्षीय स्थान पर रखें।'), L('XeO₂F₂: sp³d see-saw (μ ≠ 0); ICl₄⁻: sp³d² square planar (μ = 0); XeOF₄: sp³d² square pyramidal (μ ≠ 0). In PF₅, axial P–F (157.7 pm) > equatorial P–F (153.4 pm).', 'XeO₂F₂ सी-सॉ (ध्रुवीय), ICl₄⁻ वर्ग समतलीय (अध्रुवीय), XeOF₄ वर्ग पिरामिडीय (ध्रुवीय); PF₅ में अक्षीय बंध लंबा है।')],
        ['Board Level', L('Explain ' + tEn + ' with key rule and formula: ' + fx0, tHi + ' को मुख्य नियम व सूत्र (' + fx0 + ') सहित स्पष्ट करें।'), L(info.defEn, info.defHi), L(info.derivEn, info.derivHi)]
      ];
      qs.forEach(function (lv, qi) {
        out += '<article class="practice-question" data-level="' + lv[0] + '"><h4>' + L('Question ', 'प्रश्न ') + (qi + 1) + ' · ' + lv[0] + '</h4><p>' + lv[1] + '</p>' +
          '<details><summary>' + L('Reveal hint', 'संकेत देखें') + '</summary><p>' + lv[2] + '</p></details>' +
          '<details><summary>' + L('Reveal step-by-step solution', 'उत्तर व विधि देखें') + '</summary><p>' + lv[3] + '</p></details></article>';
      });
      out += '<h3>18. ' + L('Topic Summary & Revision Notes', 'Topic का Summary और Revision Notes') + '</h3><div class="good notes-only"><ul><li>' + L(info.defEn, info.defHi) + '</li><li><b>' + L('Key Formula:', 'मुख्य सूत्र:') + '</b> ' + fx0 + '</li></ul></div></div>';
      return out;
    }

    return { h: sec.h, dg: info.dgOverride || sec.dg || null, d3: use3D ? sec.d3 : null, cap: sec.cap || { en: tEn, hi: tHi }, cap3: use3D ? (sec.cap3 || { en: tEn + ' (3D)', hi: tHi + ' (3D)' }) : null, body: { en: buildBody(false), hi: buildBody(true) } };
  }

  var ch = CH.filter(function (c) { return c.id === 'chemistry-chemical-bonding'; })[0];
  if (ch && Array.isArray(ch.sections)) ch.sections = ch.sections.map(upgradeSection);
})();
