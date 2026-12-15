// Chemistry Batch 1 Upgrade: Class 11 Chemistry — Chapter 2: Structure of Atom (102 sections)
(function () {
  'use strict';
  var CH = window.VENU_CHAPTERS_DATA || [];
  var DG = window.VENU_DG || {};
  DG['chem2_photo_i2d'] = '<div class="i2d" data-i2d="photoelectric_2d"></div>';
  DG['chem2_bohr_i2d'] = '<div class="i2d" data-i2d="chem_bohr_2d"></div>';
  DG['chem2_qorb_i2d'] = '<div class="i2d" data-i2d="quantum_orb_2d"></div>';

  function cleanTitle(str) {
    return String(str || '').replace(/^\d+(?:\.\d+)*\.?\s*/, '').trim();
  }

  var BANK = [
    {
      re: /Introduction|Subatomic|Discovery of electron|Cathode ray|Charge-to-mass|Millikan|Charge of electron|Discovery of proton|Canal rays|neutron|Atomic number|Mass number|Isotopes|Isobars|Isotones|Isoelectronic|Development of atomic|Thomson|Rutherford/i,
      dgOverride: 'chem2_bohr_i2d',
      defEn: '<b>Atomic Number (Z):</b> Number of protons. <b>Mass Number (A):</b> Protons + Neutrons. <b>Rutherford Scattering:</b> Most α-particles pass undeflected (empty space); 1 in ~20,000 rebounds (tiny dense positive nucleus, R ≈ R₀ A^(1/3), R₀ ≈ 1.3 fm).',
      defHi: '<b>परमाणु क्रमांक (Z):</b> प्रोटॉनों की संख्या। <b>द्रव्यमान संख्या (A):</b> प्रोटॉन + न्यूट्रॉन। <b>रदरफोर्ड प्रकीर्णन:</b> अधिकांश α-कण सीधे निकल जाते हैं; ~20,000 में से 1 वापस लौटता है (अति सूक्ष्म धनात्मक नाभिक)।',
      physEn: 'At distance of closest approach r_min in head-on α-scattering, all initial kinetic energy ½mv² converts into electrostatic potential energy (1/4πε₀)(Z·2e²/r_min).',
      physHi: 'निकटतम पहुँच दूरी r_min पर α-कण की संपूर्ण गतिज ऊर्जा स्थिरवैद्युत स्थितिज ऊर्जा में बदल जाती है।',
      fx: [['Subatomic & Rutherford', 'उप-परमाण्विक व रदरफोर्ड सूत्र', 'e/m_e = 1.7588×10¹¹ C/kg ; R = R₀ A^(1/3) ; r_min = (2 k Z e²) / K_α']],
      derivEn: 'Equating kinetic energy K_α to Coulomb repulsion k(Ze)(2e)/r_min gives r_min = 2kZe²/K_α; Millikan quantized oil-drop charges as q = n·e (e = 1.602×10⁻¹⁹ C).',
      derivHi: 'गतिज ऊर्जा K_α = k(Ze)(2e)/r_min रखने पर r_min = 2kZe²/K_α मिलता है; मिलिकन ने आवेश का क्वांटीकरण q = ne सिद्ध किया।',
      rulesEn: 'Isoelectronic species have identical total electrons (e.g., N³⁻, O²⁻, F⁻, Ne, Na⁺, Mg²⁺ each have 10 e⁻); higher Z means smaller radius.',
      rulesHi: 'समइलेक्ट्रॉनी प्रजातियों में इलेक्ट्रॉन संख्या समान होती है; अधिक Z होने पर त्रिज्या घटती है।',
      trickEn: 'In Rutherford scattering, fraction scattered at angle θ obeys N(θ) ∝ 1 / sin⁴(θ/2)!',
      trickHi: 'रदरफोर्ड प्रकीर्णन में कोण θ पर प्रकीर्णित कणों की संख्या N(θ) ∝ 1 / sin⁴(θ/2) होती है!',
      trapEn: 'Assuming canal rays (anode rays) have fixed e/m like cathode rays—anode ray e/m depends on the gas filled in the discharge tube!',
      trapHi: 'कैनाल किरणों का e/m मान भी कैथोड किरणों की तरह नियत मान लेना—यह नलिका में भरी गैस पर निर्भर करता है!',
      qEn: '[JEE Adv] An α-particle of kinetic energy 5.0 MeV is projected directly towards a stationary gold nucleus (Z = 79). Calculate the distance of closest approach r_min in femtometres (1 fm = 10⁻¹⁵ m).',
      qHi: '[JEE Adv] 5.0 MeV गतिज ऊर्जा का α-कण स्थिर स्वर्ण नाभिक (Z = 79) की ओर सीधा दागा जाता है। निकटतम पहुँच दूरी r_min (fm में) ज्ञात करें।',
      sEn: 'K_α = 5.0 × 10⁶ × 1.6 × 10⁻¹⁹ = 8.0 × 10⁻¹³ J. r_min = (9×10⁹ × 79 × 2 × (1.6×10⁻¹⁹)²) / (8.0×10⁻¹³) = 4.55 × 10⁻¹⁴ m = 45.5 fm.',
      sHi: 'r_min = (9×10⁹ × 79 × 2 × (1.6×10⁻¹⁹)²) / (5.0×10⁶ × 1.6×10⁻¹⁹) = 4.55 × 10⁻¹⁴ m = 45.5 fm।'
    },
    {
      re: /Electromagnetic|Wavelength|Frequency|Speed of light|Wavenumber|Planck|Quantum and photon|Energy of photon|Photoelectric|Threshold|Work function|stopping-potential/i,
      dgOverride: 'chem2_photo_i2d',
      defEn: '<b>Planck Quantum:</b> E = hν = hc/λ (h = 6.626×10⁻³⁴ J·s). <b>Photoelectric Equation:</b> K_max = eV₀ = hν − Φ₀ = h(ν − ν₀), where Φ₀ = hν₀ is work function.',
      defHi: '<b>प्लांक क्वांटम:</b> E = hν = hc/λ। <b>प्रकाशविद्युत समीकरण:</b> K_max = eV₀ = hν − Φ₀ = h(ν − ν₀), जहाँ Φ₀ = hν₀ कार्य फलन है।',
      physEn: 'Increasing light intensity at fixed frequency increases photon flux (more photoelectrons/sec ⇒ higher photocurrent) WITHOUT changing K_max or stopping potential V₀!',
      physHi: 'नियत आवृत्ति पर तीव्रता बढ़ाने से फोटॉनों की संख्या (प्रकाश-धारा) बढ़ती है, पर इलेक्ट्रॉनों की अधिकतम गतिज ऊर्जा K_max व निरोधी विभव V₀ नहीं बदलते!',
      fx: [['Photon & Photoelectric', 'फोटॉन व प्रकाशविद्युत सूत्र', 'c = νλ ; ν̄ = 1/λ ; E(eV) = 1240 / λ(nm) ; K_max = eV₀ = hν − Φ₀']],
      derivEn: 'Energy conservation for one photon–electron collision: incoming photon energy hν supplies binding threshold Φ₀ plus maximum kinetic energy K_max ⇒ eV₀ = (h/e)ν − Φ₀/e (slope of V₀ vs ν is h/e for ALL metals!).',
      derivHi: 'ऊर्जा संरक्षण से hν = Φ₀ + K_max ⇒ V₀ = (h/e)ν − Φ₀/e; सभी धातुओं के लिए V₀ बनाम ν ग्राफ की ढाल h/e समान होती है।',
      rulesEn: 'Photoelectric emission occurs instantaneously (10⁻⁹ s) ONLY when ν ≥ ν₀ (λ ≤ λ₀), regardless of how high the intensity is.',
      rulesHi: 'प्रकाशविद्युत उत्सर्जन तभी संभव है जब ν ≥ ν₀ (या λ ≤ λ₀) हो, चाहे तीव्रता कितनी भी अधिक क्यों न हो।',
      trickEn: 'Use E(eV) ≈ 12400 / λ(Å) = 1240 / λ(nm) for instant mental calculation in JEE!',
      trickHi: 'JEE में तेज गणना के लिए हमेशा E(eV) = 1240 / λ(nm) सूत्र का प्रयोग करें!',
      trapEn: 'Thinking higher intensity ejects faster electrons—only higher frequency (shorter λ) increases K_max!',
      trapHi: 'यह सोचना कि अधिक तीव्रता से तेज इलेक्ट्रॉन निकलते हैं—गतिज ऊर्जा केवल आवृत्ति (या छोटी λ) बढ़ाने पर बढ़ती है!',
      qEn: '[JEE Adv] Light of wavelength 200 nm falls on a metal of work function 4.20 eV. Find the stopping potential V₀ and the de Broglie wavelength of the fastest emitted photoelectron.',
      qHi: '[JEE Adv] 200 nm तरंगदैर्ध्य का प्रकाश 4.20 eV कार्य-फलन वाली धातु पर गिरता है। निरोधी विभव V₀ तथा तीव्रतम इलेक्ट्रॉन की डी-ब्रॉग्ली तरंगदैर्ध्य ज्ञात करें।',
      sEn: 'E_photon = 1240 / 200 = 6.20 eV. K_max = 6.20 − 4.20 = 2.00 eV ⇒ V₀ = 2.00 V. For electron, λ_dB = 12.27 / √V₀ Å = 12.27 / √2 = 8.68 Å = 0.868 nm.',
      sHi: 'E = 1240/200 = 6.20 eV ⇒ K_max = 2.00 eV ⇒ V₀ = 2.00 V। λ_dB = 12.27 / √2 = 8.68 Å।'
    },
    {
      re: /Atomic emission|absorption spectrum|Hydrogen spectrum|Lyman|Balmer|Paschen|Brackett|Pfund|Rydberg|Bohr|Radius of Bohr|Velocity of electron|Energy of electron|Energy-level|Ionisation energy|Excitation|Spectral line|convergence|angular momentum|nth orbit|Successive ionisation/i,
      dgOverride: 'chem2_bohr_i2d',
      defEn: '<b>Bohr Quantisation:</b> mvr = n(h/2π). <b>Hydrogen-like Species (Z):</b> r_n = 0.529(n²/Z) Å, v_n = 2.18×10⁶(Z/n) m/s, E_n = −13.6(Z²/n²) eV.',
      defHi: '<b>बोहर क्वांटीकरण:</b> mvr = nh/(2π)। <b>हाइड्रोजन-सदृश प्रजाति:</b> r_n = 0.529(n²/Z) Å, v_n = 2.18×10⁶(Z/n) m/s, E_n = −13.6(Z²/n²) eV।',
      physEn: 'In a bound Coulomb orbit, Virial Theorem holds strictly: KE = −E_total = +13.6(Z²/n²) eV and PE = 2 E_total = −27.2(Z²/n²) eV.',
      physHi: 'परिबद्ध कूलॉम कक्षा में विरियल प्रमेय लागू होती है: KE = −E_कुल और PE = 2 E_कुल।',
      fx: [['Bohr & Rydberg Equations', 'बोहर व राइडबर्ग सूत्र', 'r_n = 0.529 n²/Z Å ; E_n = −13.6 Z²/n² eV ; ν̄ = R_H Z²(1/n₁² − 1/n₂²) ; N_lines = Δn(Δn+1)/2']],
      derivEn: 'Balancing centripetal force mv²/r = kZe²/r² with mvr = nh/(2π) yields r_n = n²h²/(4π²mkZe²) = 0.529(n²/Z) Å and total energy E_n = ½PE = −13.6(Z²/n²) eV.',
      derivHi: 'अभिकेंद्र बल mv²/r = kZe²/r² तथा mvr = nh/2π को हल करने पर r_n = 0.529(n²/Z) Å व E_n = −13.6(Z²/n²) eV प्राप्त होते हैं।',
      rulesEn: 'For a sample of MANY atoms excited to level n₂, max distinct emission lines = n₂(n₂−1)/2 (or (n₂−n₁)(n₂−n₁+1)/2 to n₁); a SINGLE atom emits at most (n₂−n₁) photons!',
      rulesHi: 'अनेक परमाणुओं के नमूने से अधिकतम रेखाएँ = (n₂−n₁)(n₂−n₁+1)/2, पर एक अकेला परमाणु अधिकतम (n₂−n₁) फोटॉन ही उत्सर्जित कर सकता है!',
      trickEn: 'Ratio of KE : PE : Total Energy in any Bohr orbit is ALWAYS 1 : −2 : −1!',
      trickHi: 'किसी भी बोहर कक्षा में KE : PE : कुल ऊर्जा का अनुपात हमेशा 1 : −2 : −1 होता है!',
      trapEn: 'Using R_H = 1.097×10⁷ m⁻¹ without Z² for He⁺ (Z=2) or Li²⁺ (Z=3), or ignoring reduced-mass correction μ = m_e M/(m_e + M) in positronium/muonic atoms!',
      trapHi: 'He⁺ या Li²⁺ में राइडबर्ग सूत्र में Z² से गुणा करना भूल जाना, या पॉजिट्रोनियम में समानीत द्रव्यमान μ न लेना!',
      qEn: '[JEE Adv] Electrons in a sample of H-atoms are excited to the 4th orbit (n = 4). Find (a) max number of spectral lines emitted, (b) shortest wavelength in Balmer series, and (c) ratio of de Broglie wavelength of electron in n = 4 to n = 1.',
      qHi: '[JEE Adv] H-परमाणुओं के नमूने में इलेक्ट्रॉन n = 4 कक्षा में उत्तेजित हैं। (a) अधिकतम उत्सर्जित रेखाएँ, (b) बाल्मर श्रेणी की न्यूनतम तरंगदैर्ध्य, व (c) n=4 और n=1 में इलेक्ट्रॉन की डी-ब्रॉग्ली तरंगदैर्ध्य का अनुपात ज्ञात करें।',
      sEn: '(a) N = 4×3/2 = 6 lines. (b) Shortest Balmer line in this sample is n=4 → n=2: ΔE = 13.6(1/4 − 1/16) = 2.55 eV ⇒ λ = 1240/2.55 = 486.3 nm. (c) 2πr_n = nλ ⇒ λ_n ∝ r_n/n ∝ n ⇒ λ₄/λ₁ = 4/1 = 4.',
      sHi: '(a) 4×3/2 = 6 रेखाएँ। (b) n=4→2 के लिए ΔE = 2.55 eV ⇒ λ = 486.3 nm। (c) λ_n ∝ n ⇒ λ₄/λ₁ = 4।'
    },
    {
      re: /de Broglie|Matter waves|Davisson|Heisenberg|uncertainty/i,
      dgOverride: 'chem2_qorb_i2d',
      defEn: '<b>de Broglie Wavelength:</b> λ = h / p = h / (mv) = h / √(2mK). <b>Heisenberg Uncertainty:</b> Δx · Δp ≥ h / (4π) ⇒ Δx · Δv ≥ h / (4πm).',
      defHi: '<b>डी-ब्रॉग्ली तरंगदैर्ध्य:</b> λ = h / mv = h / √(2mK)। <b>हाइजेनबर्ग अनिश्चितता:</b> Δx · Δp ≥ h / (4π)।',
      physEn: 'Standing-wave condition along a Bohr circumference 2πr_n = nλ directly gives mvr_n = nh/(2π)—explaining WHY Bohr angular momentum is quantized!',
      physHi: 'बोहर परिधि पर अप्रगामी तरंग शर्त 2πr_n = nλ से ही mvr_n = nh/(2π) स्वतः सिद्ध होता है!',
      fx: [['Matter Waves & Uncertainty', 'द्रव्य तरंग व अनिश्चितता', 'λ = h / √(2mqV) ; λ_e(Å) = 12.27 / √V ; Δx·Δp ≥ h/(4π) ; ΔE·Δt ≥ h/(4π)']],
      derivEn: 'Combining photon momentum p = E/c = h/λ with matter particle momentum p = mv gives λ = h/(mv); accelerating charge q through potential V gives K = qV ⇒ λ = h/√(2mqV).',
      derivHi: 'p = mv और K = qV को λ = h/p में रखने पर त्वरित कण की तरंगदैर्ध्य λ = h/√(2mqV) मिलती है।',
      rulesEn: 'Uncertainty principle is an intrinsic quantum wave property (Fourier limit), NOT due to crude measuring instruments!',
      rulesHi: 'अनिश्चितता सिद्धांत उपकरण की कमी नहीं बल्कि क्वांटम तरंग प्रकृति का मूलभूत नियम है।',
      trickEn: 'For same KE, λ ∝ 1/√m (electron > proton > α); for same accelerating potential V, λ ∝ 1/√(mq)!',
      trickHi: 'समान KE पर λ ∝ 1/√m, तथा समान विभव V पर λ ∝ 1/√(mq) होता है!',
      trapEn: 'Using h/(2π) instead of h/(4π) in Heisenberg numericals, or mixing up speed uncertainty Δv with velocity v!',
      trapHi: 'हाइजेनबर्ग गणना में h/(4π) की जगह h/(2π) रख देना!',
      qEn: '[JEE Adv] If an electron’s position is measured within an uncertainty equal to its de Broglie wavelength (Δx = λ), show that the minimum uncertainty in its velocity Δv_min is ≥ v / (4π).',
      qHi: '[JEE Adv] यदि किसी इलेक्ट्रॉन की स्थिति में अनिश्चितता उसकी डी-ब्रॉग्ली तरंगदैर्ध्य (Δx = λ) के बराबर हो, तो वेग में न्यूनतम अनिश्चितता Δv_min ≥ v/(4π) सिद्ध करें।',
      sEn: 'Given Δx = λ = h/(mv). From Δx · (m Δv) ≥ h/(4π) ⇒ [h/(mv)] · m Δv ≥ h/(4π) ⇒ Δv / v ≥ 1/(4π) ⇒ Δv_min = v/(4π).',
      sHi: 'Δx = h/(mv) को Δx·mΔv ≥ h/(4π) में रखने पर (h/mv)·mΔv ≥ h/(4π) ⇒ Δv_min = v/(4π)।'
    },
    {
      re: /Quantum mechanical|Schrodinger|Schrödinger|Wave function|probability|Orbitals and quantum|Principal quantum|Azimuthal|Magnetic quantum|Spin quantum|Shapes of s|Nodes|Radial|Angular|Normalisation|Degeneracy|spin multiplicity|Allowed combinations|Number of orbitals/i,
      dgOverride: 'chem2_qorb_i2d',
      defEn: '<b>Quantum Numbers:</b> n (1,2,3.. shell/energy), l (0..n−1 subshell/shape), m_l (−l..+l orientation), m_s (±½ spin). <b>Nodes:</b> Radial = n−l−1, Angular = l, Total = n−1.',
      defHi: '<b>क्वांटम संख्याएँ:</b> n (कोश), l (उपकोश/आकृति: 0..n−1), m_l (−l..+l), m_s (±½)। <b>नोड:</b> त्रिज्यीय = n−l−1, कोणीय = l, कुल = n−1।',
      physEn: 'ψ has no direct physical meaning (can be + or −), whereas |ψ|² (and radial probability 4πr²R²dr) gives electron finding probability density.',
      physHi: 'ψ का प्रत्यक्ष भौतिक अर्थ नहीं है, परंतु |ψ|² और त्रिज्यीय प्रायिकता 4πr²R²dr इलेक्ट्रॉन मिलने की प्रायिकता बताते हैं।',
      fx: [['Quantum Numbers & Nodes', 'क्वांटम संख्या व नोड सूत्र', 'L_orb = √[l(l+1)] ħ ; Radial nodes = n−l−1 ; Angular = l ; Orbitals/shell = n² ; Max e⁻ = 2n²']],
      derivEn: 'Solving Ĥψ = Eψ in spherical polar coordinates separates ψ(r,θ,φ) = R_nl(r)·Y_lm(θ,φ); R_nl(r) has (n−l−1) zeros (spherical nodal surfaces) while Y_lm has l nodal planes/cones.',
      derivHi: 'Ĥψ = Eψ को गोलीय निर्देशांक में हल करने पर ψ = R_nl(r)Y_lm(θ,φ) मिलता है, जहाँ R_nl के (n−l−1) त्रिज्यीय नोड व Y_lm के l कोणीय नोड होते हैं।',
      rulesEn: 'In a single-electron species (H, He⁺), energy depends ONLY on n (2s = 2p); in multi-electron atoms, energy depends on (n + l) due to shielding!',
      rulesHi: 'एकल-इलेक्ट्रॉन प्रजाति में ऊर्जा केवल n पर (2s = 2p), पर बहु-इलेक्ट्रॉन परमाणु में (n + l) पर निर्भर करती है!',
      trickEn: 'Magnetic moment μ = √[n(n+2)] BM where n = number of unpaired electrons; d_z² has 2 conical nodal surfaces (NOT planar)!',
      trickHi: 'चुंबकीय आघूर्ण μ = √[n(n+2)] BM (n = अयुग्मित e⁻); d_z² में 2 शंक्वाकार नोडल पृष्ठ होते हैं (समतलीय नहीं)!',
      trapEn: 'Confusing orbital angular momentum √[l(l+1)]ħ with Bohr angular momentum nħ, or counting r = 0 / r = ∞ as radial nodes!',
      trapHi: 'कक्षीय कोणीय संवेग √[l(l+1)]ħ को nħ समझ लेना, या r = 0 व r = ∞ को त्रिज्यीय नोड गिन लेना!',
      qEn: '[JEE Adv] For a hydrogenic orbital ψ = k · r · e^(−r/2a₀) sin θ cos φ: (a) identify n, l, and the orbital name, (b) find total radial & angular nodes, and (c) find the radius of maximum radial probability.',
      qHi: '[JEE Adv] हाइड्रोजनी कक्षक ψ = k · r · e^(−r/2a₀) sin θ cos φ के लिए: (a) n, l व कक्षक पहचानें, (b) त्रिज्यीय व कोणीय नोड बताएँ, (c) अधिकतम त्रिज्यीय प्रायिकता की त्रिज्या ज्ञात करें।',
      sEn: '(a) Exponential e^(−r/na₀) ⇒ n = 2; angular part sin θ cos φ = x/r ⇒ p_x orbital (l = 1). So it is 2p_x! (b) Radial nodes = 2−1−1 = 0; Angular nodes = l = 1 (yz plane). (c) P(r) ∝ r² ψ² ∝ r⁴ e^(−r/a₀). Setting dP/dr = 0 ⇒ 4r³ − r⁴/a₀ = 0 ⇒ r_max = 4a₀.',
      sHi: '(a) e^(−r/2a₀) से n = 2 तथा sin θ cos φ से p_x (l = 1) ⇒ 2p_x कक्षक। (b) त्रिज्यीय नोड = 0, कोणीय नोड = 1। (c) P(r) ∝ r⁴e^(−r/a₀) का dP/dr = 0 करने पर r_max = 4a₀।'
    },
    {
      re: /Aufbau|Pauli|Hund|Electronic configuration|Stability of half-filled|exceptions|n\+l rule|Exchange energy/i,
      dgOverride: 'chem2_qorb_i2d',
      defEn: '<b>Aufbau (n+l) Rule:</b> Lower (n+l) fills first; if tied, lower n fills first. <b>Pauli Principle:</b> No two electrons can have all 4 quantum numbers identical. <b>Hund Rule:</b> Degenerate orbitals fill singly with parallel spins first.',
      defHi: '<b>आफबाऊ (n+l) नियम:</b> कम (n+l) वाला उपकोश पहले भरता है। <b>पाउली नियम:</b> दो इलेक्ट्रॉनों की चारों क्वांटम संख्याएँ समान नहीं हो सकतीं। <b>हुंड नियम:</b> समान ऊर्जा कक्षकों में पहले एक-एक समानांतर चक्रण वाले इलेक्ट्रॉन भरते हैं।',
      physEn: 'Half-filled (d⁵, f⁷) and fully-filled (d¹⁰, f¹⁴) subshells gain extra stability from (1) symmetrical spherical charge distribution and (2) maximum Exchange Energy: E_ex ∝ N(N−1)/2 pairs of parallel-spin electrons.',
      physHi: 'अर्धपूर्ण (d⁵) व पूर्णपूर्ण (d¹⁰) उपकोश सममित आवेश वितरण और अधिकतम विनिमय ऊर्जा (N(N−1)/2 युग्म) के कारण अतिरिक्त स्थिर होते हैं।',
      fx: [['Filling & Exchange Pairs', 'इलेक्ट्रॉन विन्यास व विनिमय', 'Exchange pairs = Σ [k(k−1)/2] ; Total spin S = n_unpaired / 2 ; Multiplicity = 2S + 1']],
      derivEn: 'In a d⁵ configuration with 5 parallel spins, number of pairwise exchanges = ⁵C₂ = 10, vs only ⁴C₂ + ¹ = 6 in d⁴s¹ (for the 4s→3d transition in Cr, d⁵s¹ has 10 + 0 = 10 exchanges vs d⁴s² with 6 + 0 = 6 exchanges).',
      derivHi: 'Cr में 3d⁵ 4s¹ में समानांतर विनिमय युग्म = ⁵C₂ = 10 होते हैं जबकि 3d⁴ 4s² में केवल ⁴C₂ = 6 युग्म होते हैं; यही Cr व Cu के अपवाद का कारण है।',
      rulesEn: 'When forming CATIONS of d-block elements (e.g., Fe²⁺, Cr³⁺), ALWAYS remove electrons from the outermost 4s orbital BEFORE removing from 3d!',
      rulesHi: 'संक्रमण तत्वों का धनायन (जैसे Fe²⁺) बनाते समय इलेक्ट्रॉन हमेशा पहले बाहरी 4s से निकालें, फिर 3d से!',
      trickEn: 'Total spin multiplicity = (number of unpaired electrons) + 1! For Cr (3d⁵ 4s¹), 6 unpaired e⁻ ⇒ multiplicity = 7!',
      trickHi: 'चक्रण बहुलता = (अयुग्मित इलेक्ट्रॉन) + 1! जैसे Cr (3d⁵4s¹) में 6 अयुग्मित e⁻ ⇒ बहुलता = 7!',
      trapEn: 'Writing Fe²⁺ as [Ar] 3d⁴ 4s² instead of [Ar] 3d⁶ 4s⁰, or forgetting exceptions Cr (3d⁵4s¹), Cu (3d¹⁰4s¹), Mo, Pd (4d¹⁰5s⁰)!',
      trapHi: 'Fe²⁺ का विन्यास [Ar] 3d⁴4s² लिख देना (सही विन्यास [Ar] 3d⁶ है)!',
      qEn: '[JEE Adv] Calculate the number of exchange pairs in the 3d subshell of Cr (Z=24, 3d⁵4s¹) vs Mn²⁺ (Z=25), and determine the spin-only magnetic moment of Fe³⁺.',
      qHi: '[JEE Adv] Cr (3d⁵4s¹) तथा Mn²⁺ के 3d उपकोश में विनिमय युग्मों की संख्या ज्ञात करें, और Fe³⁺ का चक्रण-मात्र चुंबकीय आघूर्ण निकालें।',
      sEn: 'Both Cr (3d⁵) and Mn²⁺ (3d⁵) have 5 parallel-spin d-electrons ⇒ exchange pairs = 5×4/2 = 10. Fe³⁺ is [Ar]3d⁵ ⇒ 5 unpaired e⁻ ⇒ μ = √(5×7) = √35 = 5.92 BM.',
      sHi: 'Cr व Mn²⁺ दोनों में 3d⁵ विन्यास है ⇒ विनिमय युग्म = ⁵C₂ = 10। Fe³⁺ में 5 अयुग्मित e⁻ ⇒ μ = √35 = 5.92 BM।'
    }
  ];

  function matchBank(enTitle) {
    for (var i = 0; i < BANK.length; i++) if (BANK[i].re.test(enTitle)) return BANK[i];
    return BANK[2];
  }

  function upgradeSection(sec) {
    if (!sec || !sec.h) return sec;
    var enH = sec.h.en || '', hiH = sec.h.hi || enH;
    var info = matchBank(enH), tEn = cleanTitle(enH), tHi = cleanTitle(hiH);
    var origEn = (sec.body && sec.body.en) || '', origHi = (sec.body && sec.body.hi) || origEn;
    var use3D = Boolean(sec.d3);

    function buildBody(isHi) {
      var L = function (e, h) { return isHi ? h : e; }, title = isHi ? tHi : tEn, orig = isHi ? origHi : origEn;
      var out = '<div class="part-topic" data-part-complete="1">';
      out += '<h3>1. ' + L('Introduction', 'Topic का परिचय (Introduction)') + '</h3><p>' + L('This topic covers <b>' + tEn + '</b> completely—from atomic experiments and quantum equations to JEE Advanced problems.', 'इस टॉपिक में <b>' + tHi + '</b> की पूरी अवधारणा—परमाण्विक प्रयोगों व क्वांटम समीकरणों से लेकर JEE Advanced प्रश्नों तक—शामिल है।') + '</p>';
      out += '<h3>2. ' + L('Basic Concept — From Scratch', 'Basic Concept – बिल्कुल शुरुआत से') + '</h3>' + orig;
      out += '<div class="def-box"><b>📘 3. ' + L('Definition & Key Terms', 'Definition और महत्वपूर्ण Terms') + ':</b> ' + L(info.defEn, info.defHi) + '</div>';
      out += '<h3>4. ' + L('Physical Meaning — What Really Happens', 'Physical Meaning – असल में क्या हो रहा है') + '</h3><p>' + L(info.physEn, info.physHi) + '</p>';
      out += '<h3>5. ' + L('Types / Classification', 'सभी प्रकार (Types / Classification)') + '</h3><ul><li>' + L('Classical particle models vs quantized Bohr & wave-mechanical orbital descriptions in ' + title + '.', title + ' में क्लासिकल मॉडल, बोहर सिद्धांत व क्वांटम तरंग-यांत्रिकी वर्गीकरण।') + '</li></ul>';
      out += '<h3>6. ' + L('All Necessary Formulas', 'सभी जरूरी Formulas') + '</h3><div class="fbox">' + info.fx.map(function (f) { return '<div class="frow"><div class="fl">' + L(f[0], f[1]) + '</div><div class="fx">' + f[2] + '</div></div>'; }).join('') + '</div>';
      out += '<h3>7. ' + L('Formula Derivation — Step by Step', 'Formula की Derivation – Step by Step') + '</h3><ol><li>' + L(info.derivEn, info.derivHi) + '</li></ol>';
      out += '<h3>8. ' + L('Rules & Conditions', 'सभी नियम और Conditions') + '</h3><ul><li>' + L(info.rulesEn, info.rulesHi) + '</li></ul>';
      out += '<h3>9. ' + L('2D Diagrams & Graphs', '2D Diagrams और Graphs') + '</h3><p>' + L('Explore the interactive atomic, photoelectric, or radial probability simulator below.', 'नीचे दिए गए परमाणु, प्रकाशविद्युत या कक्षक प्रायिकता सिमुलेटर को चलाकर देखें।') + '</p><div class="slot-2d"></div>';
      if (use3D) {
        out += '<h3>10. ' + L('3D Model / Animation', '3D Model / Animation') + '</h3><p>' + L('Rotate and inspect the 3D atomic / orbital geometry below.', 'नीचे दिए गए 3D परमाणु / कक्षक मॉडल को घुमाकर देखें।') + '</p><div class="slot-3d"></div>';
      }
      out += '<h3>11. ' + L('Solved Examples — Easy to Hard', 'Solved Examples – आसान से कठिन') + '</h3><article class="ex"><div class="exh"><b>' + L('Hard Solved Example', 'कठिन हल किया गया उदाहरण') + '</b><span class="pill">JEE Advanced / Olympiad</span></div><div class="exq">' + L(info.qEn, info.qHi) + '</div><div class="sol-l">' + L('Solution', 'हल') + '</div><div class="exa">' + L(info.sEn, info.sHi) + '</div></article>';
      out += '<h3>12. ' + L('Question Solving Methods', 'अलग-अलग Question Solving Methods') + '</h3><ol><li>' + L('Identify whether the system is single-electron (Bohr/Rydberg Z² scaling) or multi-electron (n+l & shielding).', 'पहले पहचानें कि प्रणाली एक-इलेक्ट्रॉन (Z² स्केलिंग) है या बहु-इलेक्ट्रॉन (n+l व परिरक्षण)।') + '</li></ol>';
      out += '<h3>13. ' + L('Special Cases & Short Tricks', 'Special Cases और Short Tricks') + '</h3><ul><li>' + L(info.trickEn, info.trickHi) + '</li></ul>';
      out += '<h3>14. ' + L('Common Mistakes & Conceptual Traps', 'Common Mistakes और Conceptual Traps') + '</h3><ul><li>' + L(info.trapEn, info.trapHi) + '</li></ul>';
      out += '<h3>15–17. ' + L('Practice Questions (Board + Level 1 Basic to Level 5 Mastery)', 'अभ्यास प्रश्न (Board + Level 1 से Level 5 Mastery तक)') + '</h3>';

      var fx0 = info.fx[0][2];
      var qs = [
        ['Level 1 · Basic', L('Calculate the energy (in eV) of a photon of wavelength 310 nm.', '310 nm तरंगदैर्ध्य वाले फोटॉन की ऊर्जा (eV में) ज्ञात करें।'), L('Use E(eV) = 1240 / λ(nm).', 'E(eV) = 1240 / λ(nm) का उपयोग करें।'), L('E = 1240 / 310 = 4.0 eV.', 'E = 1240 / 310 = 4.0 eV।')],
        ['Level 2 · Intermediate', L('Find the number of radial nodes and angular nodes in a 4d orbital.', '4d कक्षक में त्रिज्यीय नोड व कोणीय नोड की संख्या ज्ञात करें।'), L('For 4d: n = 4, l = 2.', '4d के लिए n = 4, l = 2 है।'), L('Radial nodes = n − l − 1 = 4 − 2 − 1 = 1; Angular nodes = l = 2.', 'त्रिज्यीय नोड = 1, कोणीय नोड = 2।')],
        ['Level 3 · JEE Main', L('[JEE Main] Calculate the ratio of radius of 2nd orbit of He⁺ to the 3rd orbit of Li²⁺.', '[JEE Main] He⁺ की दूसरी कक्षा और Li²⁺ की तीसरी कक्षा की त्रिज्या का अनुपात ज्ञात करें।'), L('Use r_n ∝ n² / Z.', 'r_n ∝ n² / Z का उपयोग करें।'), L('r(He⁺,2)/r(Li²⁺,3) = (4/2) / (9/3) = 2 / 3.', 'अनुपात = (2²/2) / (3²/3) = 2 / 3।')],
        ['Level 4 · JEE Advanced', L(info.qEn, info.qHi), L(info.trickEn, info.trickHi), L(info.sEn, info.sHi)],
        ['Level 5 · Mastery', L('[Olympiad] In a hydrogen atom, an electron transitions from n = 3 to n = 1. Accounting for nuclear recoil (mass M_H ≈ 1836 m_e), find the fractional shift Δλ/λ in photon wavelength.', '[Olympiad] H-परमाणु में इलेक्ट्रॉन n=3 से n=1 में जाता है। नाभिकीय प्रतिक्षेप (M_H ≈ 1836 m_e) को शामिल करते हुए फोटॉन तरंगदैर्ध्य में आंशिक परिवर्तन Δλ/λ ज्ञात करें।'), L('Recoil kinetic energy of H-atom = p²/(2M_H) where p = E/c.', 'प्रतिक्षेप ऊर्जा = p²/(2M_H) जहाँ p = E/c।'), L('ΔE_recoil / E = E / (2 M_H c²) ≈ 12.09 eV / (2 × 938×10⁶ eV) ≈ 6.4 × 10⁻⁹, so Δλ/λ ≈ +6.4 × 10⁻⁹.', 'Δλ/λ ≈ E/(2M_H c²) ≈ 6.4 × 10⁻⁹।')],
        ['Board Level', L('Explain ' + tEn + ' with its postulates/rules and main formulas: ' + fx0, tHi + ' को प्रमुख नियमों व सूत्रों (' + fx0 + ') सहित स्पष्ट करें।'), L(info.defEn, info.defHi), L(info.derivEn, info.derivHi)]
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

  var ch = CH.filter(function (c) { return c.id === 'chemistry-structure-of-atom'; })[0];
  if (ch && Array.isArray(ch.sections)) ch.sections = ch.sections.map(upgradeSection);
})();
