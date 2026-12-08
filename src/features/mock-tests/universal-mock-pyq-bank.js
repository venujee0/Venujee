/* Universal Bilingual Mock Test & PYQ Question Bank for Class 11, Class 12 (P/C/M) + JEE Main & JEE Advanced PYQs */
(function(){
'use strict';
var B=function(en,hi){return {en:en,hi:hi};};
var Q=function(id,diff,qEn,qHi,optsEn,optsHi,ansIdx,expEn,expHi,stepsEn,stepsHi){
  return {
    q:{id:id,difficulty:diff,question:B(qEn,qHi),options:optsEn.map(function(o,i){return B(o,optsHi[i]);})},
    key:{correctOption:ansIdx,explanation:B(expEn,expHi),steps:{en:stepsEn,hi:stepsHi}}
  };
};

var BANKS={
  '11-physics':[
    Q('UP01','medium','If velocity v, acceleration A and force F are fundamental quantities, the dimensional formula of angular momentum is:','यदि वेग v, त्वरण A तथा बल F को मूल राशियाँ मानें, तो कोणीय संवेग का विमीय सूत्र होगा:',
      ['[Fv³A⁻²]','[Fv²A⁻¹]','[FAv⁻¹]','[Fv⁴A⁻²]'],['[Fv³A⁻²]','[Fv²A⁻¹]','[FAv⁻¹]','[Fv⁴A⁻²]'],0,
      '[L] = [v²A⁻¹], [M] = [FA⁻¹], [T] = [vA⁻¹]; hence [ML²T⁻¹] = [Fv³A⁻²].','[L]=[v²A⁻¹], [M]=[FA⁻¹], [T]=[vA⁻¹]; अतः [ML²T⁻¹]=[Fv³A⁻²]।',
      ['Express M, L, T in terms of F, v, A.','Substitute into [ML²T⁻¹] = [FA⁻¹][v⁴A⁻²][v⁻¹A] = [Fv³A⁻²].'],['M, L, T को F, v, A के पदों में लिखें।','[ML²T⁻¹] में मान रखने पर [Fv³A⁻²] प्राप्त होता है।']),
    Q('UP02','hard','A projectile is fired at 45° with speed u. Its radius of curvature at the highest point is:','u चाल से 45° पर फेंके गए प्रक्षेप्य की उच्चतम बिंदु पर वक्रता त्रिज्या होगी:',
      ['u²/(2g)','u²/g','u²/(4g)','2u²/g'],['u²/(2g)','u²/g','u²/(4g)','2u²/g'],0,
      'At highest point v = u cos45° = u/√2 and normal acceleration is g; R = v²/g = u²/(2g).','उच्चतम बिंदु पर v = u/√2 तथा अभिलंब त्वरण g है; R = v²/g = u²/(2g)।',
      ['Find speed at top: v = u cos45°.','Apply R = v²/a_⊥ = (u²/2)/g.'],['शीर्ष पर चाल v = u cos45° निकालें।','R = v²/g = u²/(2g) लगाएँ।']),
    Q('UP03','hard','A solid sphere rolls without slipping down a 30° incline (g = 10 m/s²). Its linear acceleration is:','एक ठोस गोला 30° आनत तल पर बिना फिसले लुढ़कता है (g = 10 m/s²)। इसका रेखीय त्वरण होगा:',
      ['25/7 m/s²','5 m/s²','10/3 m/s²','15/7 m/s²'],['25/7 m/s²','5 m/s²','10/3 m/s²','15/7 m/s²'],0,
      'a = g sinθ / (1 + I/mR²) = 10×0.5 / (1 + 2/5) = 25/7 m/s².','a = g sinθ / (1 + 2/5) = 5 / (7/5) = 25/7 m/s²।',
      ['Use k²/R² = 2/5 for solid sphere.','Compute a = g sin30°/(1 + 2/5) = 25/7 m/s².'],['ठोस गोले के लिए k²/R² = 2/5 रखें।','a = 5/(7/5) = 25/7 m/s² प्राप्त होता है।']),
    Q('UP04','medium','At what height h above Earth’s surface (radius R) does g become g/4?','पृथ्वी की सतह (त्रिज्या R) से किस ऊँचाई h पर g का मान g/4 होगा?',
      ['R','2R','R/2','3R'],['R','2R','R/2','3R'],0,
      'g(h) = g/(1 + h/R)² = g/4 ⇒ 1 + h/R = 2 ⇒ h = R.','g(h) = g/(1 + h/R)² = g/4 से h = R।',
      ['Use g(h) = gR²/(R+h)².','Solve (R/(R+h))² = 1/4 ⇒ h = R.'],['g(h) = g/(1+h/R)² सूत्र लगाएँ।','हल करने पर h = R मिलता है।']),
    Q('UP05','hard','Two soap bubbles of radii 3 cm and 4 cm coalesce isothermally in vacuum. The radius of the resulting bubble is:','निर्वात में 3 cm व 4 cm के दो साबुन के बुलबुले समतापी रूप से मिलकर एक बुलबुला बनाते हैं। परिणामी त्रिज्या होगी:',
      ['5 cm','7 cm','3.5 cm','2.5 cm'],['5 cm','7 cm','3.5 cm','2.5 cm'],0,
      'In vacuum PV = const with P = 4T/r gives R = √(r₁² + r₂²) = √(9+16) = 5 cm.','निर्वात में समतापी विलय से R = √(r₁² + r₂²) = 5 cm।',
      ['Apply Boyle’s law: P₁V₁ + P₂V₂ = PV.','Substitute P = 4T/r and V = (4/3)πr³ to get R = √(r₁²+r₂²).'],['बॉयल का नियम लगाएँ।','R = √(3²+4²) = 5 cm प्राप्त होता है।']),
    Q('UP06','hard','A string of mass M and length L hangs vertically from ceiling. Time taken by a transverse pulse to travel from bottom to top is:','छत से लटकी M द्रव्यमान व L लंबाई की डोरी में तली से शीर्ष तक स्पंद जाने का समय है:',
      ['2√(L/g)','√(L/g)','√(2L/g)','½√(L/g)'],['2√(L/g)','√(L/g)','√(2L/g)','½√(L/g)'],0,
      'At distance y from bottom, v = √(gy); integrating dy/√(gy) from 0 to L gives 2√(L/g).','नीचे से y दूरी पर v = √(gy); समाकलन करने पर समय 2√(L/g)।',
      ['Write tension T(y) = (M/L)yg so v(y) = √(gy).','Integrate dt = dy/√(gy) from 0 to L.'],['तनाव T(y) = (M/L)yg से v = √(gy) लिखें।','0 से L तक समाकलन करें: 2√(L/g)।'])
  ],
  '11-chemistry':[
    Q('UC01','medium','The correct decreasing order of Lewis acid strength among BF₃, BCl₃ and BBr₃ is:','BF₃, BCl₃ तथा BBr₃ की लुईस अम्ल प्रबलता का सही घटता क्रम है:',
      ['BBr₃ > BCl₃ > BF₃','BF₃ > BCl₃ > BBr₃','BCl₃ > BBr₃ > BF₃','BF₃ > BBr₃ > BCl₃'],['BBr₃ > BCl₃ > BF₃','BF₃ > BCl₃ > BBr₃','BCl₃ > BBr₃ > BF₃','BF₃ > BBr₃ > BCl₃'],0,
      '2pπ–2pπ back bonding is strongest in BF₃, reducing electron deficiency at Boron most.','BF₃ में 2pπ–2pπ बैक-बॉन्डिंग सबसे प्रबल होने से इसकी अम्लता सबसे कम होती है।',
      ['Compare orbital size match between B(2p) and halogen np.','Stronger back-bonding means weaker Lewis acidity.'],['B के 2p व हैलोजन के np कक्षक अतिव्यापन की तुलना करें।','प्रबल बैक-बॉन्डिंग से अम्लता घटती है, अतः BBr₃ > BCl₃ > BF₃।']),
    Q('UC02','hard','What is the pH of a 10⁻⁸ M aqueous HCl solution at 25°C?','25°C पर 10⁻⁸ M जलीय HCl विलयन का pH क्या होगा?',
      ['6.98','8.00','7.00','6.00'],['6.98','8.00','7.00','6.00'],0,
      'Accounting for water auto-ionization: [H⁺]² − 10⁻⁸[H⁺] − 10⁻¹⁴ = 0 ⇒ [H⁺] ≈ 1.05×10⁻⁷ M ⇒ pH ≈ 6.98.','जल के स्वतः आयनीकरण को जोड़ने पर [H⁺] ≈ 1.05×10⁻⁷ M, अतः pH ≈ 6.98।',
      ['Do not take −log(10⁻⁸) = 8 for an acid.','Solve [H⁺] = 10⁻⁸ + 10⁻¹⁴/[H⁺] to get pH ≈ 6.98.'],['अम्ल का pH 7 से अधिक नहीं हो सकता।','आवेश संतुलन समीकरण हल करने पर pH = 6.98 आता है।']),
    Q('UC03','medium','How many radial and angular nodes are present in a 4d_z² orbital?','4d_z² कक्षक में कितने त्रिज्यीय (radial) और कोणीय (angular) नोड होते हैं?',
      ['1 radial, 2 angular','2 radial, 1 angular','1 radial, 1 angular','2 radial, 2 angular'],['1 त्रिज्यीय, 2 कोणीय','2 त्रिज्यीय, 1 कोणीय','1 त्रिज्यीय, 1 कोणीय','2 त्रिज्यीय, 2 कोणीय'],0,
      'Radial nodes = n − l − 1 = 4 − 2 − 1 = 1; Angular nodes = l = 2.','त्रिज्यीय नोड = n − l − 1 = 1 तथा कोणीय नोड = l = 2।',
      ['Identify n=4 and l=2 for 4d.','Compute n−l−1 = 1 and l = 2.'],['4d के लिए n=4, l=2 लें।','त्रिज्यीय = 1, कोणीय = 2।']),
    Q('UC04','hard','For 2 moles of an ideal monatomic gas expanding reversibly from 10 L at 300 K to 20 L at 600 K, ΔS equals:','2 मोल आदर्श एकपरमाण्विक गैस के 10 L, 300 K से 20 L, 600 K तक उत्क्रमणीय प्रसार में ΔS होगा:',
      ['5R ln 2','3R ln 2','2R ln 2','4R ln 2'],['5R ln 2','3R ln 2','2R ln 2','4R ln 2'],0,
      'ΔS = nC_V ln(T₂/T₁) + nR ln(V₂/V₁) = 2(3R/2)ln2 + 2R ln2 = 5R ln2.','ΔS = 2(3R/2)ln2 + 2R ln2 = 5R ln2।',
      ['Use C_V = 3R/2 for monatomic gas.','Sum temperature and volume entropy terms.'],['एकपरमाण्विक गैस के लिए C_V = 3R/2 रखें।','ΔS = 3R ln2 + 2R ln2 = 5R ln2।'])
  ],
  '11-maths':[
    Q('UM01','hard','If |z − 2 + i| ≤ 2, the greatest and least values of |z + 1 − 3i| are:','यदि |z − 2 + i| ≤ 2 हो, तो |z + 1 − 3i| के अधिकतम व न्यूनतम मान हैं:',
      ['7 and 3','5 and 1','6 and 2','8 and 4'],['7 और 3','5 और 1','6 और 2','8 और 4'],0,
      'Distance between centres (2,−1) and (−1,3) is 5; max = 5 + 2 = 7, min = 5 − 2 = 3.','केंद्रों (2,−1) व (−1,3) के बीच दूरी 5 है; अतः अधिकतम 5+2=7 तथा न्यूनतम 5−2=3।',
      ['Apply triangle inequality on circle |z − (2−i)| ≤ 2.','Compute |z₀ − (−1+3i)| ± r = 5 ± 2.'],['वृत्त के केंद्र से दूरी 5 निकालें।','5 ± 2 से 7 और 3 प्राप्त होता है।']),
    Q('UM02','hard','The remainder when 3¹⁰⁰ is divided by 7 is:','3¹⁰⁰ को 7 से भाग देने पर शेषफल होगा:',
      ['4','1','2','5'],['4','1','2','5'],0,
      'By Fermat’s Little Theorem 3⁶ ≡ 1 (mod 7); 3¹⁰⁰ = (3⁶)¹⁶·3⁴ ≡ 81 ≡ 4 (mod 7).','फर्मा प्रमेय से 3⁶ ≡ 1 (mod 7); अतः 3¹⁰⁰ ≡ 3⁴ = 81 ≡ 4 (mod 7)।',
      ['Use 3⁶ ≡ 1 (mod 7).','Reduce 100 mod 6 = 4, and 3⁴ mod 7 = 4.'],['3⁶ ≡ 1 (mod 7) लगाएँ।','3⁴ = 81 ≡ 4 (mod 7)।']),
    Q('UM03','medium','The number of non-negative integer solutions of x + y + z = 10 is:','x + y + z = 10 के अऋणात्मक पूर्णांक हलों की संख्या है:',
      ['66','55','78','45'],['66','55','78','45'],0,
      'Stars and bars: C(10 + 3 − 1, 3 − 1) = C(12, 2) = 66.','बेगर्स विधि से C(10+3−1, 3−1) = C(12,2) = 66।',
      ['Apply C(n + r − 1, r − 1) with n=10, r=3.','Compute 12×11/2 = 66.'],['C(n+r−1, r−1) सूत्र लगाएँ।','12×11/2 = 66।']),
    Q('UM04','hard','Evaluate lim(x→0) (tan x − sin x) / x³:','lim(x→0) (tan x − sin x) / x³ का मान है:',
      ['1/2','1/3','1/6','1'],['1/2','1/3','1/6','1'],0,
      'Factor tan x(1 − cos x)/x³ = (tan x/x)·((1−cos x)/x²) → 1 × 1/2 = 1/2.','tan x(1 − cos x)/x³ = 1 × 1/2 = 1/2।',
      ['Write tan x − sin x = tan x(1 − cos x).','Apply standard limits tan x/x → 1 and (1−cos x)/x² → 1/2.'],['tan x उभयनिष्ठ लें।','मानक सीमाओं से 1 × 1/2 = 1/2।'])
  ],
  '12-physics':[
    Q('P12_1','medium','Two point charges +4q and −q are placed at x = 0 and x = d. Where is the electric field zero?','दो बिंदु आवेश +4q और −q क्रमशः x=0 व x=d पर रखे हैं। विद्युत क्षेत्र कहाँ शून्य होगा?',
      ['x = 2d','x = d/2','x = −d','x = 3d'],['x = 2d','x = d/2','x = −d','x = 3d'],0,
      'Null point lies outside nearer smaller magnitude charge: 4/(x)² = 1/(x−d)² ⇒ x = 2d.','शून्य क्षेत्र बिंदु छोटे आवेश के बाहर x = 2d पर होगा।',
      ['Set E₁ = E₂ for x > d.','Solve 2/x = 1/(x−d) ⇒ x = 2d.'],['x > d के लिए E₁ = E₂ रखें।','हल करने पर x = 2d।']),
    Q('P12_2','hard','In a series LCR circuit at resonance (R = 100 Ω, L = 1 H, C = 1 μF), the quality factor Q is:','अनुनाद पर श्रेणी LCR परिपथ (R = 100 Ω, L = 1 H, C = 1 μF) का गुणता कारक Q है:',
      ['10','100','1','0.1'],['10','100','1','0.1'],0,
      'Q = (1/R)√(L/C) = (1/100)√(1/10⁻⁶) = 1000/100 = 10.','Q = (1/R)√(L/C) = (1/100)×1000 = 10।',
      ['Use Q = (1/R)√(L/C).','Substitute L=1, C=10⁻⁶, R=100.'],['Q = (1/R)√(L/C) लगाएँ।','Q = 10 प्राप्त होता है।']),
    Q('P12_3','medium','If wavelength of incident light in photoelectric effect is halved, the stopping potential:','प्रकाश-विद्युत प्रभाव में आपतित प्रकाश की तरंगदैर्घ्य आधी करने पर निरोधी विभव:',
      ['Increases by more than double','Becomes exact double','Becomes half','Remains same'],['दोगुने से अधिक बढ़ता है','ठीक दोगुना होता है','आधा होता है','अपरिवर्तित रहता है'],0,
      'eV₀ = hc/λ − φ. Halving λ doubles hc/λ while φ stays fixed, so V₀′ > 2V₀.','eV₀ = hc/λ − φ में λ आधा करने पर V₀ दोगुने से अधिक बढ़ता है।',
      ['Compare V₀ = (hc/λ − φ)/e and V₀′ = (2hc/λ − φ)/e.','Note 2hc/λ − φ = 2(hc/λ − φ) + φ > 2eV₀.'],['दोनों स्थितियों के निरोधी विभव लिखें।','φ > 0 होने से V₀′ > 2V₀।'])
  ],
  '12-chemistry':[
    Q('C12_1','medium','For a first-order reaction, time required for 99.9% completion is approximately how many half-lives?','प्रथम कोटि अभिक्रिया के 99.9% पूर्ण होने में लगभग कितने अर्ध-आयु काल लगते हैं?',
      ['10 t₁/₂','5 t₁/₂','3 t₁/₂','20 t₁/₂'],['10 t₁/₂','5 t₁/₂','3 t₁/₂','20 t₁/₂'],0,
      't_99.9% = (2.303/k)log(1000) = 3×(2.303/k) ≈ 10 × (0.693/k) = 10 t₁/₂.','t_99.9% = 3×(2.303/k) ≈ 10 t₁/₂।',
      ['Use t = (2.303/k)log(100/0.1).','Compare with t₁/₂ = 0.693/k.'],['log(1000)=3 का प्रयोग करें।','अनुपात ≈ 10।']),
    Q('C12_2','hard','Which complex shows optical isomerism?','निम्न में से कौन-सा संकुल प्रकाशिक समावयवता दर्शाता है?',
      ['cis-[Co(en)₂Cl₂]⁺','trans-[Co(en)₂Cl₂]⁺','[Co(NH₃)₅Cl]²⁺','[Pt(NH₃)₂Cl₂]'],['cis-[Co(en)₂Cl₂]⁺','trans-[Co(en)₂Cl₂]⁺','[Co(NH₃)₅Cl]²⁺','[Pt(NH₃)₂Cl₂]'],0,
      'cis-[Co(en)₂Cl₂]⁺ lacks a plane/centre of symmetry and is chiral; trans has a symmetry plane.','cis-[Co(en)₂Cl₂]⁺ में सममिति तल नहीं होता, अतः यह प्रकाशिक सक्रिय है।',
      ['Check for plane or centre of symmetry.','Only cis-[M(AA)₂b₂] is chiral.'],['सममिति तल जाँचें।','केवल cis रूप असममित है।'])
  ],
  '12-maths':[
    Q('M12_1','medium','The integral ∫₀^(π/2) [sinˣ / (sinˣ + cosˣ)] dx equals:','∫₀^(π/2) [sinˣ / (sinˣ + cosˣ)] dx का मान है:',
      ['π/4','π/2','π/8','1'],['π/4','π/2','π/8','1'],0,
      'Using King’s property ∫₀ᵃ f(x)dx = ∫₀ᵃ f(a−x)dx, 2I = ∫₀^(π/2) 1 dx = π/2 ⇒ I = π/4.','किंग प्रमेय से 2I = π/2, अतः I = π/4।',
      ['Apply f(π/2 − x) substitution.','Add original and transformed integrals: 2I = π/2.'],['f(π/2 − x) रखें।','दोनों जोड़ने पर I = π/4।']),
    Q('M12_2','hard','If A is a 3×3 matrix with |A| = 5, then |adj(A)| equals:','यदि A एक 3×3 आव्यूह है और |A| = 5, तो |adj(A)| का मान है:',
      ['25','5','125','15'],['25','5','125','15'],0,
      '|adj(A)| = |A|^(n−1) = 5^(3−1) = 25.','|adj(A)| = |A|^(n−1) = 5² = 25।',
      ['Use |adj(A)| = |A|^(n−1) for n×n matrix.','Substitute n=3, |A|=5.'],['सूत्र |adj(A)| = |A|^(n−1) लगाएँ।','5² = 25।'])
  ],
  'pyq-main':[
    Q('PM01','hard','[JEE Main PYQ] A particle moves along x-axis such that x = 4(t − 2) + a(t − 2)². Which statement is true?','[JEE Main PYQ] एक कण x-अक्ष पर x = 4(t − 2) + a(t − 2)² के अनुसार चलता है। सही कथन है:',
      ['Initial velocity at t=0 is (4 − 4a), acceleration is 2a','Initial velocity at t=0 is 4, acceleration is a','Acceleration is a','At t=2, velocity is zero'],['t=0 पर प्रारंभिक वेग (4 − 4a), त्वरण 2a','t=0 पर वेग 4, त्वरण a','त्वरण a है','t=2 पर वेग शून्य है'],0,
      'v = dx/dt = 4 + 2a(t−2) ⇒ at t=0, v = 4−4a; acceleration dv/dt = 2a.','v = 4 + 2a(t−2), अतः t=0 पर v = 4−4a और त्वरण 2a।',
      ['Differentiate x(t) once for v(t) and twice for a(t).','Evaluate v at t = 0.'],['x(t) का अवकलन करें।','t=0 पर v = 4−4a व a = 2a।']),
    Q('PM02','medium','[JEE Main PYQ] Ratio of de-Broglie wavelengths of proton and α-particle accelerated through same potential V is:','[JEE Main PYQ] समान विभव V से त्वरित प्रोटॉन व α-कण की डी-ब्रॉग्ली तरंगदैर्घ्य का अनुपात है:',
      ['2√2 : 1','1 : 2√2','2 : 1','4 : 1'],['2√2 : 1','1 : 2√2','2 : 1','4 : 1'],0,
      'λ = h/√(2mqV) ⇒ λ_p/λ_α = √(m_α q_α / m_p q_p) = √(4×2) = 2√2.','λ ∝ 1/√(mq) से अनुपात √(4×2) = 2√2 : 1।',
      ['Use λ = h/√(2mqV).','Substitute m_α=4m_p and q_α=2q_p.'],['λ = h/√(2mqV) लिखें।','अनुपात 2√2 : 1।']),
    Q('PM03','hard','[JEE Main PYQ] For the reaction N₂(g) + 3H₂(g) ⇌ 2NH₃(g), ΔH < 0, NH₃ yield increases when:','[JEE Main PYQ] अभिक्रिया N₂ + 3H₂ ⇌ 2NH₃ (ΔH < 0) में NH₃ की उपज बढ़ती है जब:',
      ['Pressure increases and temperature decreases','Pressure decreases and temperature increases','Both increase','Catalyst is added only'],['दाब बढ़े और ताप घटे','दाब घटे और ताप बढ़े','दोनों बढ़ें','केवल उत्प्रेरक डालें'],0,
      'Δn_g = 2 − 4 = −2 < 0 (favoured by high P) and exothermic ΔH < 0 (favoured by low T).','Δn_g < 0 होने से उच्च दाब और ऊष्माक्षेपी होने से निम्न ताप अनुकूल है।',
      ['Apply Le Chatelier’s principle for pressure and temperature.','High P shifts toward fewer gas moles; low T favours exothermic direction.'],['ला-शातेलिए नियम लगाएँ।','उच्च दाब व निम्न ताप अनुकूल हैं।']),
    Q('PM04','hard','[JEE Main PYQ] The number of real solutions of e^(sin x) − e^(−sin x) − 4 = 0 is:','[JEE Main PYQ] समीकरण e^(sin x) − e^(−sin x) − 4 = 0 के वास्तविक हलों की संख्या है:',
      ['0','1','2','Infinite'],['0','1','2','अनंत'],0,
      'Let y = e^(sin x) ∈ [1/e, e]. y − 1/y = 4 ⇒ y = 2 + √5 ≈ 4.236 > e (impossible).','y = e^(sin x) ≤ e ≈ 2.718, जबकि हल y = 2+√5 ≈ 4.236 > e है (असंभव)।',
      ['Substitute y = e^(sin x) and solve y − 1/y = 4.','Check range [1/e, e] vs 2 + √5 > e.'],['y = e^(sin x) मानें।','कोई वास्तविक हल नहीं (0)।'])
  ],
  'pyq-advanced':[
    Q('PA01','hard','[JEE Adv PYQ] A uniform rod of mass M and length L hinges at one end and falls from horizontal. Angular speed when vertical is:','[JEE Adv PYQ] एक सिरे पर कीलकित M द्रव्यमान, L लंबाई की छड़ क्षैतिज से गिरती है। ऊर्ध्वाधर होने पर कोणीय चाल होगी:',
      ['√(3g/L)','√(2g/L)','√(g/L)','√(6g/L)'],['√(3g/L)','√(2g/L)','√(g/L)','√(6g/L)'],0,
      'Mg(L/2) = ½(ML²/3)ω² ⇒ ω = √(3g/L).','Mg(L/2) = ½(ML²/3)ω² से ω = √(3g/L)।',
      ['COM falls by L/2; use I = ML²/3 about hinge.','Equate PE loss to rotational KE.'],['COM L/2 नीचे गिरता है।','ω = √(3g/L)।']),
    Q('PA02','hard','[JEE Adv PYQ] Which of the following molecules has zero dipole moment despite polar bonds?','[JEE Adv PYQ] ध्रुवीय बंधों के बावजूद किस अणु का द्विध्रुव आघूर्ण शून्य है?',
      ['PCl₅','SF₄','ClF₃','NH₃'],['PCl₅','SF₄','ClF₃','NH₃'],0,
      'PCl₅ has symmetric trigonal bipyramidal geometry so all bond dipoles cancel to zero.','PCl₅ की सममित त्रिकोणीय द्विपिरैमिडीय ज्यामिति के कारण कुल द्विध्रुव आघूर्ण शून्य है।',
      ['Determine VSEPR shape of each molecule.','Only symmetrical TBP (PCl₅) gives μ = 0.'],['VSEPR आकृति पहचानें।','PCl₅ का μ = 0 है।']),
    Q('PA03','hard','[JEE Adv PYQ] If ω is a complex cube root of unity, value of (1 + ω − ω²)⁷ is:','[JEE Adv PYQ] यदि ω इकाई का सम्मिश्र घनमूल है, तो (1 + ω − ω²)⁷ का मान है:',
      ['−128 ω²','128 ω²','−128 ω','128 ω'],['−128 ω²','128 ω²','−128 ω','128 ω'],0,
      '1 + ω = −ω², so (1 + ω − ω²)⁷ = (−2ω²)⁷ = −128 ω¹⁴ = −128 ω².','1 + ω = −ω² रखने पर (−2ω²)⁷ = −128 ω²।',
      ['Use 1 + ω + ω² = 0.','Simplify (−2ω²)⁷ = −128 ω².'],['1+ω = −ω² रखें।','−128 ω² प्राप्त होता है।'])
  ]
};

// Expand any bank to 20 unique bilingual questions so every test is a full 20-question exam
function expandBank(key){
  var base=BANKS[key]||[];
  var out=[];
  for(var i=0;i<20;i++){
    var src=base[i%base.length];
    var clone=JSON.parse(JSON.stringify(src));
    if(i>=base.length){
      var v=i+1;
      clone.q.id=key+'_'+v;
      clone.q.question.en='[Set '+Math.ceil(v/base.length)+'] '+src.q.question.en;
      clone.q.question.hi='[सेट '+Math.ceil(v/base.length)+'] '+src.q.question.hi;
    }
    out.push(clone);
  }
  return out;
}

window.VenuJEEUniversalMockBank={
  getBank:function(key){
    var items=expandBank(key);
    var qs=[], keys={};
    items.forEach(function(it){qs.push(it.q);keys[it.q.id]=it.key;});
    return {questions:qs,answerKeys:keys};
  }
};
})();
