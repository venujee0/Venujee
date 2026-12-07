/* Class XII reference pack: chapter formula sheets, checks and an additional worked example per chapter. */
(function(w){
'use strict';
var CH=w.VENU_CHAPTERS_DATA||[],B=function(en,hi){return {en:en,hi:hi};};
var refs={
'physics-electric-charges-and-fields':[
['Coulomb law / कूलॉम का नियम','F = (1/4πε₀)|q₁q₂|/r²'],['Electric field / विद्युत क्षेत्र','E = F/q₀'],['Dipole moment / द्विध्रुव आघूर्ण','p = q(2a)'],['Dipole torque / द्विध्रुव बलाघूर्ण','τ = pE sinθ'],['Electric flux / विद्युत फ्लक्स','ΦE = EA cosθ'],['Gauss law / गाउस का नियम','∮E·dA = qenclosed/ε₀']],
'physics-electrostatic-potential-and-capacitance':[
['Potential / विभव','V = W/q'],['Point-charge potential / बिंदु आवेश का विभव','V = (1/4πε₀)q/r'],['Capacitance / धारिता','C = Q/V'],['Parallel-plate capacitor / समांतर-पट्ट धारित्र','C = ε₀A/d'],['Stored energy / संचित ऊर्जा','U = ½CV² = Q²/(2C)']],
'physics-current-electricity':[
['Current / विद्युत धारा','I = dQ/dt'],['Ohm law / ओम का नियम','V = IR'],['Resistance / प्रतिरोध','R = ρL/A'],['Drift current / अपवाह धारा','I = neAvd'],['Electrical power / विद्युत शक्ति','P = VI = I²R = V²/R'],['Cell terminal voltage / सेल का टर्मिनल विभव','V = ε − Ir']],
'physics-moving-charges-and-magnetism':[
['Lorentz force / लॉरेंज़ बल','F = qvB sinθ'],['Circular radius / वृत्तीय त्रिज्या','r = mv/(|q|B)'],['Cyclotron frequency / साइक्लोट्रॉन आवृत्ति','f = |q|B/(2πm)'],['Biot–Savart law / बायो-सावर्ट नियम','dB = (μ₀/4π) I dl sinθ/r²'],['Long-wire field / लंबे तार का क्षेत्र','B = μ₀I/(2πr)'],['Force on wire / तार पर बल','F = BIL sinθ']],
'physics-magnetism-and-matter':[
['Magnetic dipole moment / चुंबकीय द्विध्रुव आघूर्ण','m = NIA'],['Torque / बलाघूर्ण','τ = mB sinθ'],['Potential energy / स्थितिज ऊर्जा','U = −mB cosθ'],['Magnetic susceptibility / चुंबकीय प्रवृत्ति','χm = M/H'],['Relative permeability / सापेक्ष पारगम्यता','μr = 1 + χm']],
'physics-electromagnetic-induction':[
['Magnetic flux / चुंबकीय फ्लक्स','ΦB = BA cosθ'],['Faraday law / फैराडे नियम','ε = −N dΦB/dt'],['Motional emf / गतिज प्रेरित emf','ε = Blv'],['Self-induction / स्व-प्रेरकत्व','ε = −L dI/dt'],['Inductor energy / प्रेरक ऊर्जा','U = ½LI²']],
'physics-alternating-current':[
['AC current / प्रत्यावर्ती धारा','i = I₀ sinωt'],['RMS current / RMS धारा','Irms = I₀/√2'],['Inductive reactance / प्रेरकीय प्रतिघात','XL = ωL'],['Capacitive reactance / धारितीय प्रतिघात','XC = 1/(ωC)'],['Impedance / प्रतिबाधा','Z = √(R² + (XL−XC)²)'],['Resonance / अनुनाद','ω₀ = 1/√(LC)']],
'physics-electromagnetic-waves':[
['Wave speed / तरंग चाल','c = νλ'],['Electric-magnetic field relation / विद्युत-चुंबकीय क्षेत्र संबंध','E₀ = cB₀'],['Energy density / ऊर्जा घनत्व','u = ½ε₀E² + B²/(2μ₀)']],
'physics-ray-optics-and-optical-instruments':[
['Mirror formula / दर्पण सूत्र','1/f = 1/v + 1/u'],['Lens formula / लेंस सूत्र','1/f = 1/v − 1/u'],['Magnification / आवर्धन','m = hᵢ/hₒ = v/u (lens)'],['Snell law / स्नेल नियम','n₁ sin i = n₂ sin r'],['Lens power / लेंस की क्षमता','P = 1/f (f in metre)']],
'physics-wave-optics':[
['Path difference / पथांतर','Δ = d sinθ ≈ dy/D'],['YDSE fringe width / फ्रिंज चौड़ाई','β = λD/d'],['Constructive interference / संपोषी व्यतिकरण','Δ = nλ'],['Destructive interference / विनाशी व्यतिकरण','Δ = (n+½)λ'],['Single-slit minima / एकल-झिरी न्यूनतम','a sinθ = nλ']],
'physics-dual-nature-of-radiation-and-matter':[
['Photon energy / फोटॉन ऊर्जा','E = hν = hc/λ'],['Einstein photoelectric equation / आइंस्टीन समीकरण','hν = φ + Kmax'],['Stopping potential / निरोधी विभव','Kmax = eV₀'],['de Broglie wavelength / डी-ब्रॉग्ली तरंगदैर्ध्य','λ = h/p']],
'physics-atoms':[
['Bohr radius / बोहर त्रिज्या','rn = n²a₀/Z'],['Bohr energy / बोहर ऊर्जा','En = −13.6 Z²/n² eV'],['Spectral relation / वर्णक्रम संबंध','1/λ = RZ²(1/n₁²−1/n₂²)']],
'physics-nuclei':[
['Nuclear radius / नाभिकीय त्रिज्या','R = R₀A^(1/3)'],['Mass-energy / द्रव्यमान-ऊर्जा','E = Δmc²'],['Binding energy / बंधन ऊर्जा','BE = Δm × 931.5 MeV (Δm in u)'],['Radioactive decay / रेडियोधर्मी क्षय','N = N₀e^(−λt)'],['Half-life / अर्धायु','T½ = 0.693/λ']],
'physics-semiconductor-electronics':[
['Conductivity / चालकता','σ = neμe + peμh'],['Diode current (ideal model) / डायोड धारा','I = I₀(e^(V/ηVT)−1)'],['Transistor current / ट्रांजिस्टर धारा','IE = IB + IC'],['Current gain / धारा लाभ','β = ΔIC/ΔIB']],
'chemistry-solutions':[
['Molarity / मोलरता','M = nsolute/Vsolution(L)'],['Molality / मोललता','m = nsolute/kg solvent'],['Raoult law / राउल्ट नियम','pA = xA pA°'],['Henry law / हेनरी नियम','p = KH x'],['Elevation / क्वथनांक उन्नयन','ΔTb = iKb m'],['Osmotic pressure / परासरण दाब','π = iCRT']],
'chemistry-electrochemistry':[
['Cell potential / सेल विभव','E°cell = E°cathode − E°anode (both standard reduction potentials)'],['Gibbs energy / गिब्स ऊर्जा','ΔG = −nFEcell'],['Nernst equation / नर्न्स्ट समीकरण','E = E° − (RT/nF)lnQ'],['Conductance / चालकता','G = 1/R'],['Molar conductivity / मोलर चालकता','Λm = κ × 1000/C']],
'chemistry-chemical-kinetics':[
['Rate law / वेग नियम','rate = k[A]^m[B]^n'],['Zero-order integrated law / शून्य कोटि','[A]t = [A]₀ − kt'],['First-order law / प्रथम कोटि','ln([A]₀/[A]t) = kt'],['First-order half-life / प्रथम कोटि अर्धायु','t½ = 0.693/k'],['Arrhenius equation / आरेनियस समीकरण','k = Ae^(−Ea/RT)']],
'chemistry-d-and-f-block-elements':[
['Effective nuclear charge / प्रभावी नाभिकीय आवेश','Zeff ≈ Z − σ'],['Magnetic moment / चुंबकीय आघूर्ण','μ = √(n(n+2)) BM'],['Oxidation number sum / ऑक्सीकरण संख्या योग','Σ(oxidation numbers) = ionic charge']],
'chemistry-coordination-compounds':[
['Oxidation state / ऑक्सीकरण अवस्था','Σ ligand charges + metal oxidation state = complex charge'],['Coordination number / उपसहसंयोजन संख्या','Number of donor atoms directly bonded to metal'],['Magnetic moment / चुंबकीय आघूर्ण','μ = √(n(n+2)) BM'],['EAN / प्रभावी परमाणु संख्या','EAN = Z − oxidation state + electrons donated']],
'chemistry-haloalkanes-and-haloarenes':[
['Nucleophilic substitution / नाभिकस्नेही प्रतिस्थापन','R−X + Nu⁻ → R−Nu + X⁻'],['SN1 rate / SN1 वेग','rate = k[RX]'],['SN2 rate / SN2 वेग','rate = k[RX][Nu⁻]'],['Wurtz reaction / वुर्ट्ज अभिक्रिया','2R−X + 2Na → R−R + 2NaX']],
'chemistry-alcohols-phenols-and-ethers':[
['Alcohol oxidation / ऐल्कोहॉल ऑक्सीकरण','1° alcohol → aldehyde → carboxylic acid'],['Dehydration / निर्जलीकरण','R−CH₂−CH₂OH → alkene + H₂O'],['Williamson synthesis / विलियमसन संश्लेषण','RONa + R′X → ROR′ + NaX'],['Phenol acidity / फीनॉल अम्लता','ArOH ⇌ ArO⁻ + H⁺']],
'chemistry-aldehydes-ketones-and-carboxylic-acids':[
['Carbonyl addition / कार्बोनिल योग','R₂C=O + Nu⁻ → R₂C(O⁻)Nu'],['Tollens test / टॉलेन्स परीक्षण','RCHO → RCOO⁻ (Ag⁺ reduced to Ag)'],['Aldol condition / ऐल्डोल शर्त','Carbonyl compound with α-H + dilute base'],['Esterification / एस्टरीकरण','RCOOH + R′OH ⇌ RCOOR′ + H₂O']],
'chemistry-amines':[
['Basicity / क्षारकता','B + H₂O ⇌ BH⁺ + OH⁻'],['Carbylamine / कार्बाइलऐमीन','RNH₂ + CHCl₃ + 3KOH → RNC + 3KCl + 3H₂O'],['Diazotisation / डाइऐज़ोटीकरण','ArNH₂ + NaNO₂ + 2HCl → ArN₂⁺Cl⁻ + NaCl + 2H₂O']],
'chemistry-biomolecules':[
['Peptide bond / पेप्टाइड बंध','−CO−NH−'],['Glycosidic linkage / ग्लाइकोसिडिक बंध','C−O−C linkage between sugar units'],['Nucleotide / न्यूक्लियोटाइड','Nitrogen base + pentose sugar + phosphate']],
'maths-relations-and-functions':[
['Composite function / संयुक्त फलन','(f∘g)(x) = f(g(x))'],['Inverse / प्रतिलोम','f⁻¹(f(x)) = x (where bijective)'],['Even function / सम फलन','f(−x)=f(x)'],['Odd function / विषम फलन','f(−x)=−f(x)']],
'maths-inverse-trigonometric-functions':[
['Principal range / मुख्य परिसर','sin⁻¹x ∈ [−π/2,π/2]'],['Cosine inverse / कोसाइन प्रतिलोम','cos⁻¹x ∈ [0,π]'],['Complementary identity / पूरक सर्वसमिका','sin⁻¹x + cos⁻¹x = π/2'],['Tangent inverse identity / स्पर्शज्या प्रतिलोम','tan⁻¹x + cot⁻¹x = π/2 (principal convention)']],
'maths-matrices':[
['Matrix product / आव्यूह गुणन','(AB)ij = Σk aik bkj'],['Transpose / परिवर्त','(AB)ᵀ = BᵀAᵀ'],['Inverse / प्रतिलोम','A⁻¹ = adj(A)/|A|, |A| ≠ 0']],
'maths-determinants':[
['2×2 determinant / 2×2 सारणिक','|a b; c d| = ad − bc'],['Area / त्रिभुज का क्षेत्रफल','Δ = ½|x₁(y₂−y₃)+x₂(y₃−y₁)+x₃(y₁−y₂)|'],['Adjugate identity / सहखंडज सर्वसमिका','A adj(A) = |A| I']],
'maths-continuity-and-differentiability':[
['Continuity / सांतत्य','lim(x→a)f(x)=f(a)'],['Product rule / गुणन नियम','(uv)′ = u′v + uv′'],['Chain rule / श्रृंखला नियम','dy/dx = (dy/du)(du/dx)'],['Derivative of inverse trig / प्रतिलोम त्रिकोणमितीय अवकलज','d(sin⁻¹x)/dx = 1/√(1−x²)']],
'maths-applications-of-derivatives':[
['Tangent slope / स्पर्शरेखा ढाल','m = f′(a)'],['Tangent / स्पर्शरेखा','y−f(a)=f′(a)(x−a)'],['Normal slope / अभिलंब ढाल','mn = −1/f′(a), f′(a) ≠ 0; if f′(a)=0, the normal is vertical'],['Critical point / क्रांतिक बिंदु','f′(x)=0 or undefined']],
'maths-integrals':[
['Power rule / घात नियम','∫xⁿdx = xⁿ⁺¹/(n+1)+C, n≠−1'],['Log integral / लघुगणक समाकल','∫dx/x = ln|x|+C'],['By parts / खंडशः समाकलन','∫u dv = uv − ∫v du'],['Definite integral / निश्चित समाकल','∫ₐᵇf(x)dx = F(b)−F(a)']],
'maths-applications-of-integrals':[
['Area under curve / वक्र के नीचे क्षेत्रफल','A = ∫ₐᵇ y dx (y≥0)'],['Area between curves / दो वक्रों के बीच क्षेत्रफल','A = ∫ₐᵇ (top−bottom) dx'],['Horizontal strips / क्षैतिज पट्टियाँ','A = ∫ᶜᵈ (xright−xleft) dy']],
'maths-differential-equations':[
['Order / कोटि','Highest derivative order'],['Degree / घात','Power of highest-order derivative after polynomial form'],['Separable form / पृथक्करणीय रूप','dy/dx = g(x)h(y) ⇒ dy/h(y)=g(x)dx'],['Linear DE / रैखिक अवकल समीकरण','dy/dx + Py = Q; IF = e^(∫Pdx)']],
'maths-vector-algebra':[
['Magnitude / परिमाण','|a| = √(a·a)'],['Dot product / अदिश गुणन','a·b = |a||b|cosθ'],['Cross product / सदिश गुणन','|a×b| = |a||b|sinθ'],['Scalar triple product / अदिश त्रिक गुणन','[a b c] = a·(b×c)']],
'maths-three-dimensional-geometry':[
['Distance / दूरी','d = √((x₂−x₁)²+(y₂−y₁)²+(z₂−z₁)²)'],['Line / रेखा','r = a + λb'],['Plane / समतल','ax + by + cz + d = 0'],['Angle between lines / रेखाओं के बीच कोण','cosθ = |b₁·b₂|/(|b₁||b₂|)']],
'maths-linear-programming':[
['Objective function / उद्देश्य फलन','Z = ax + by'],['Feasible region / साध्य क्षेत्र','Intersection of all constraints and non-negativity conditions'],['Corner-point principle / शीर्ष-बिंदु सिद्धांत','Optimum occurs at a corner point for a bounded feasible polygon']],
'maths-probability-class-12':[
['Conditional probability / सशर्त प्रायिकता','P(A|B)=P(A∩B)/P(B), P(B)>0'],['Multiplication rule / गुणन नियम','P(A∩B)=P(A)P(B|A)'],['Bayes theorem / बेयज़ प्रमेय','P(Ai|B)=P(Ai)P(B|Ai)/ΣjP(Aj)P(B|Aj), P(B)>0'],['Independent events / स्वतंत्र घटनाएँ','P(A∩B)=P(A)P(B)']]
};
var extra={
'physics-electric-charges-and-fields':['A charge of 1 μC experiences a force of 0.02 N. Find the electric field.','1 μC आवेश पर 0.02 N बल लगता है। विद्युत क्षेत्र ज्ञात करें।','E=F/q','q=1×10⁻⁶ C लिखें।','E=0.02/(1×10⁻⁶)=2×10⁴ N/C।','2×10⁴ N/C'],
'physics-electrostatic-potential-and-capacitance':['A 5 μF capacitor stores 100 μC. Find its potential.','5 μF संधारित्र में 100 μC आवेश है। विभव ज्ञात करें।','V=Q/C','Q=100×10⁻⁶ C और C=5×10⁻⁶ F लें।','V=100/5=20 V।','20 V'],
'physics-current-electricity':['A 12 V source drives 0.5 A. Find resistance.','12 V स्रोत से 0.5 A धारा बहती है। प्रतिरोध ज्ञात करें।','R=V/I','R=12/0.5।','R=24 Ω।','24 Ω'],
'physics-moving-charges-and-magnetism':['A 0.1 C charge moves at 5 m/s perpendicular to 2 T. Find force.','0.1 C आवेश 5 m/s से 2 T क्षेत्र के लंबवत चलता है। बल ज्ञात करें।','F=qvB','F=0.1×5×2।','F=1 N।','1 N'],
'physics-magnetism-and-matter':['A dipole moment 3 A m² is parallel to 0.2 T. Find torque.','3 A m² चुंबकीय आघूर्ण 0.2 T क्षेत्र के समांतर है। बलाघूर्ण ज्ञात करें।','τ=mB sinθ','θ=0° होने से sinθ=0।','τ=0 N m।','0 N m'],
'physics-electromagnetic-induction':['Flux changes by 0.04 Wb in 0.2 s in a single-turn coil. Find emf magnitude.','एक फेरे की कुंडली में 0.2 s में फ्लक्स 0.04 Wb बदलता है। प्रेरित emf ज्ञात करें।','|ε|=N|ΔΦ|/Δt','N=1, ΔΦ=0.04 Wb, Δt=0.2 s।','|ε|=0.04/0.2=0.2 V।','0.2 V'],
'physics-alternating-current':['A sinusoidal AC has peak current 5 A. Find RMS current.','साइनाकार AC की शिखर धारा 5 A है। RMS धारा ज्ञात करें।','Irms=I₀/√2','Irms=5/1.414।','Irms≈3.54 A।','3.54 A'],
'physics-electromagnetic-waves':['An EM wave has wavelength 3 m. Find frequency in vacuum.','विद्युतचुंबकीय तरंग की तरंगदैर्ध्य 3 m है। निर्वात में आवृत्ति ज्ञात करें।','ν=c/λ','c=3×10⁸ m/s और λ=3 m रखें।','ν=1×10⁸ Hz।','1×10⁸ Hz'],
'physics-ray-optics-and-optical-instruments':['A lens has focal length 0.5 m. Find its power.','लेंस की फोकस दूरी 0.5 m है। क्षमता ज्ञात करें।','P=1/f','P=1/0.5।','P=+2 D (converging lens)।','+2 D'],
'physics-wave-optics':['In YDSE λ=600 nm, D=1 m and d=0.3 mm. Find fringe width.','YDSE में λ=600 nm, D=1 m और d=0.3 mm है। फ्रिंज चौड़ाई ज्ञात करें।','β=λD/d','β=(6×10⁻⁷×1)/(3×10⁻⁴)।','β=2×10⁻³ m=2 mm।','2 mm'],
'physics-dual-nature-of-radiation-and-matter':['A photon has frequency 6×10¹⁴ Hz. Find its energy (h=6.626×10⁻³⁴ J s).','फोटॉन की आवृत्ति 6×10¹⁴ Hz है। ऊर्जा ज्ञात करें।','E=hν','E=6.626×10⁻³⁴×6×10¹⁴।','E≈3.98×10⁻¹⁹ J।','3.98×10⁻¹⁹ J'],
'physics-atoms':['Find hydrogen atom energy at n=2.','हाइड्रोजन परमाणु की n=2 ऊर्जा ज्ञात करें।','En=−13.6/n² eV','En=−13.6/4।','En=−3.4 eV।','−3.4 eV'],
'physics-nuclei':['A mass defect is 0.01 u. Find binding energy.','द्रव्यमान दोष 0.01 u है। बंधन ऊर्जा ज्ञात करें।','BE=Δm×931.5 MeV','BE=0.01×931.5।','BE=9.315 MeV।','9.315 MeV'],
'physics-semiconductor-electronics':['A transistor has base current 40 μA and collector current 2 mA. Find β.','ट्रांजिस्टर की आधार धारा 40 μA और संग्राहक धारा 2 mA है। β ज्ञात करें।','β=IC/IB','IB=0.04 mA में बदलें।','β=2/0.04=50।','50'],
'chemistry-solutions':['0.2 mol solute is present in 500 mL solution. Find molarity.','500 mL विलयन में 0.2 mol विलेय है। मोलरता ज्ञात करें।','M=n/V(L)','500 mL=0.5 L।','M=0.2/0.5=0.4 M।','0.4 M'],
'chemistry-electrochemistry':['For n=2 and Ecell=1.0 V, find ΔG (F=96500 C mol⁻¹).','n=2 और Ecell=1.0 V है। ΔG ज्ञात करें।','ΔG=−nFE','ΔG=−2×96500×1.0 J mol⁻¹।','ΔG=−193 kJ mol⁻¹।','−193 kJ mol⁻¹'],
'chemistry-chemical-kinetics':['A first-order reaction has k=0.01 s⁻¹. Find half-life.','प्रथम कोटि अभिक्रिया में k=0.01 s⁻¹ है। अर्धायु ज्ञात करें।','t½=0.693/k','t½=0.693/0.01।','t½=69.3 s।','69.3 s'],
'chemistry-d-and-f-block-elements':['Find oxidation state of Cr in K₂Cr₂O₇.','K₂Cr₂O₇ में Cr की ऑक्सीकरण अवस्था ज्ञात करें।','2(+1)+2x+7(−2)=0','2+2x−14=0।','x=+6।','+6'],
'chemistry-coordination-compounds':['Find coordination number in [Co(NH₃)₆]³⁺.','[Co(NH₃)₆]³⁺ की उपसहसंयोजन संख्या ज्ञात करें।','Count directly bonded donor atoms','छह NH₃ लिगैंड के छह N-दाता परमाणु जुड़े हैं।','उपसहसंयोजन संख्या 6 है।','6'],
'chemistry-haloalkanes-and-haloarenes':['Predict product of bromoethane with aqueous KOH.','ब्रोमोएथेन की जलीय KOH से अभिक्रिया का उत्पाद बताएं।','C₂H₅Br + OH⁻ → C₂H₅OH + Br⁻','OH⁻ नाभिकस्नेही है; प्राथमिक हैलोऐल्केन में प्रतिस्थापन होता है।','एथेनॉल मुख्य उत्पाद है।','Ethanol / एथेनॉल'],
'chemistry-alcohols-phenols-and-ethers':['How many moles of H₂ form when 2 mol ethanol reacts with excess sodium?','2 mol एथेनॉल की अधिक Na से अभिक्रिया पर H₂ के कितने मोल बनेंगे?','2ROH + 2Na → 2RONa + H₂','2 mol alcohol से 1 mol H₂ बनता है।','H₂ = 1 mol।','1 mol H₂'],
'chemistry-aldehydes-ketones-and-carboxylic-acids':['How many moles of Ag are produced by 1 mol aldehyde in Tollens test?','टॉलेन्स परीक्षण में 1 mol ऐल्डिहाइड से कितने mol Ag बनते हैं?','RCHO reduces 2Ag⁺ to 2Ag','एक ऐल्डिहाइड समूह दो Ag⁺ आयनों का अपचयन करता है।','2 mol Ag बनते हैं।','2 mol Ag'],
'chemistry-amines':['How many moles of HCl react with 1 mol methylamine?','1 mol मेथिलऐमीन से कितने mol HCl अभिक्रिया करेंगे?','CH₃NH₂ + HCl → CH₃NH₃Cl','अमीन का एक क्षारकीय केंद्र एक HCl ग्रहण करता है।','1 mol HCl।','1 mol HCl'],
'chemistry-biomolecules':['A peptide contains 5 amino-acid residues in one linear chain. Find peptide bonds.','एक रैखिक पेप्टाइड में 5 अमीनो अम्ल अवशेष हैं। पेप्टाइड बंधों की संख्या ज्ञात करें।','Peptide bonds = residues − 1','5 अवशेषों को जोड़ने के लिए 4 बंध चाहिए।','पेप्टाइड बंध = 4।','4'],
'maths-relations-and-functions':['If f(x)=2x+3, find f(4).','यदि f(x)=2x+3 है, तो f(4) ज्ञात करें।','f(4)=2(4)+3','x=4 रखें।','f(4)=11।','11'],
'maths-inverse-trigonometric-functions':['Evaluate sin⁻¹(1/2) using principal values.','मुख्य मान लेकर sin⁻¹(1/2) ज्ञात करें।','sin⁻¹(1/2)=π/6','π/6 का sine 1/2 है और यह मुख्य परिसर में है।','उत्तर π/6 है।','π/6'],
'maths-matrices':['For A=[[1,2],[3,4]], find trace.','A=[[1,2],[3,4]] का trace ज्ञात करें।','tr(A)=sum of diagonal entries','विकर्ण अवयव 1 और 4 हैं।','tr(A)=1+4=5।','5'],
'maths-determinants':['Evaluate |2 3; 1 4|.','|2 3; 1 4| का मान ज्ञात करें।','ad−bc','2×4−3×1 निकालें।','8−3=5।','5'],
'maths-continuity-and-differentiability':['Differentiate y=x³.','y=x³ का अवकलन करें।','d(xⁿ)/dx=nxⁿ⁻¹','n=3 रखें।','dy/dx=3x²।','3x²'],
'maths-applications-of-derivatives':['Find slope of y=x² at x=3.','x=3 पर y=x² की ढाल ज्ञात करें।','slope=dy/dx=2x','x=3 रखें।','ढाल 6 है।','6'],
'maths-integrals':['Evaluate ∫2x dx.','∫2x dx का मान ज्ञात करें।','∫xⁿdx=xⁿ⁺¹/(n+1)+C','2 को स्थिरांक मानकर समाकलन करें।','उत्तर x²+C है।','x²+C'],
'maths-applications-of-integrals':['Find area under y=2 from x=0 to x=3.','x=0 से x=3 तक y=2 के नीचे क्षेत्रफल ज्ञात करें।','A=∫₀³2 dx','A=2[x]₀³।','A=6 square units।','6 वर्ग इकाई'],
'maths-differential-equations':['Solve dy/dx=2x with y(0)=1.','dy/dx=2x को y(0)=1 के साथ हल करें।','y=∫2x dx','y=x²+C; y(0)=1 से C=1।','y=x²+1।','y=x²+1'],
'maths-vector-algebra':['Find magnitude of vector (3,4,0).','सदिश (3,4,0) का परिमाण ज्ञात करें।','|a|=√(x²+y²+z²)','|a|=√(9+16+0)।','|a|=5।','5'],
'maths-three-dimensional-geometry':['Find distance between (0,0,0) and (1,2,2).','(0,0,0) और (1,2,2) के बीच दूरी ज्ञात करें।','d=√(Δx²+Δy²+Δz²)','d=√(1+4+4)।','d=3।','3'],
'maths-linear-programming':['Evaluate Z=3x+2y at (2,1).','(2,1) पर Z=3x+2y का मान ज्ञात करें।','Z=3x+2y','x=2,y=1 रखें।','Z=6+2=8।','8'],
'maths-probability':['A fair die is rolled. Find probability of an even number.','एक निष्पक्ष पासा फेंका जाता है। सम संख्या आने की प्रायिकता ज्ञात करें।','P(E)=favourable outcomes/total outcomes','सम परिणाम 2,4,6 हैं: 3 अनुकूल परिणाम।','P(E)=3/6=1/2।','1/2']
};
var pitfalls={
physics:['चिह्न, दिशा, SI मात्रक और लागू होने की शर्त लिखे बिना सूत्र न लगाएँ।','Do not substitute values before checking signs, units and assumptions.'],
chemistry:['अभिक्रिया में अभिकर्मक, माध्यम, ताप और उत्पाद की चयनात्मकता जाँचें।','Check reagent, medium, temperature, stoichiometry and selectivity before predicting products.'],
maths:['प्रांत, मुख्य मान, परिकल्पना और सीमांत बिंदु जाँचें; हर चरण का औचित्य लिखें।','Check domain, principal branch, hypotheses and boundary points; justify each transformation.']
};
CH.filter(function(c){return c.cls===12&&refs[c.id];}).forEach(function(c){
 c.formulas=refs[c.id].map(function(f){return [B(f[0].split(' / ')[0],f[0].split(' / ')[1]||f[0]),f[1]];});
 var p=pitfalls[c.subject]||pitfalls.maths;
 c.rev=c.rev||{en:[],hi:[]};c.rev.en=(c.rev.en||[]).concat(p[1]);c.rev.hi=(c.rev.hi||[]).concat(p[0]);
 var e=extra[c.id];if(e&&!c.examples.some(function(x){return x.q.en===e[0];})){
  var isMath=c.subject==='maths',isChem=c.subject==='chemistry';
  var stepsEn=isMath?['Identify the relevant definition or rule.','Substitute the given values without changing the domain.','Simplify and verify in the original condition.']:isChem?['Identify the species, charge and reaction conditions.','Choose the applicable relation or reaction pattern.','Check stoichiometry and state the result with units.']:['Write the given values in SI units.','Choose the governing relation and substitute carefully.','Check the unit, sign and physical meaning of the result.'];
  var stepsHi=isMath?['संबंधित परिभाषा या नियम पहचानें।','प्रांत बदले बिना दिए गए मान रखें।','सरल करें और मूल शर्त में जाँचें।']:isChem?['कण, आवेश और अभिक्रिया की परिस्थितियाँ पहचानें।','उपयुक्त संबंध या अभिक्रिया-पद्धति चुनें।','रासायनिक अनुपात जाँचकर उत्तर लिखें।']:['दिए गए मान SI मात्रकों में लिखें।','उपयुक्त नियम चुनकर सावधानी से मान रखें।','मात्रक, चिह्न और भौतिक अर्थ जाँचें।'];
  c.examples.push({lv:'main',q:B(e[0],e[1]),a:B('<h3>Step-by-step solution</h3><div class="fbox"><div class="frow"><div class="fl">Formula / principle</div><div class="fx">'+e[2]+'</div></div></div><ol><li>'+e[3]+'</li><li>'+e[4]+'</li><li>'+e[5]+'</li></ol><p><b>Final answer:</b> '+e[5]+'</p>','<h3>चरण-दर-चरण हल</h3><div class="fbox"><div class="frow"><div class="fl">सूत्र / सिद्धांत</div><div class="fx">'+e[2]+'</div></div></div><ol>'+stepsHi.map(function(x){return '<li>'+x+'</li>';}).join('')+'<li><b>अंतिम उत्तर:</b> '+e[5]+'</li></ol>')});
 }
});
CH.filter(function(c){return c.cls===12&&c.formulas&&c.examples&&c.examples.length<3;}).forEach(function(c){
 var f=c.formulas[0]||[B('Core relation','मुख्य संबंध'),''];
 if(!f||!f[0]||!f[0].en)return;var q=B('Concept check: state when '+f[0].en+' is applicable and define each symbol.','अवधारणा जाँच: बताएँ कि '+f[0].hi+' कब लागू होता है और प्रत्येक संकेत का अर्थ लिखें।');
 var en='<h3>Step-by-step method</h3><ol><li>Write the relation: '+f[1]+'.</li><li>Define every symbol and state the assumptions or domain restrictions.</li><li>Check that the given situation satisfies those conditions before substituting values.</li></ol><p><b>Answer:</b> Use the relation only when its stated conditions are satisfied.</p>';
 var hi='<h3>चरण-दर-चरण विधि</h3><ol><li>संबंध लिखें: '+f[1]+'।</li><li>हर संकेत का अर्थ और आवश्यक मान्यताएँ/प्रांत की शर्तें लिखें।</li><li>मान रखने से पहले जाँचें कि प्रश्न में वे शर्तें पूरी होती हैं।</li></ol><p><b>उत्तर:</b> संबंध का उपयोग केवल उसकी शर्तें पूरी होने पर करें।</p>';
 c.examples.push({lv:'fnd',q:q,a:B(en,hi)});
});
w.VENU_CLASS12_REFERENCE_PACK={chapters:Object.keys(refs).length,formulaSheets:true,extraWorkedExamples:Object.keys(extra).length};
})(window);
