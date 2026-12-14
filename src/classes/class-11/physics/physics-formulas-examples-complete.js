(function(){'use strict';
var CH=window.VENU_CHAPTERS_DATA||[];
var DG=window.VENU_DG||{};
var B=function(en,hi){return {en:en,hi:hi};};
var byId=function(id){return CH.filter(function(x){return x.id===id;})[0];};

function addF(id,list){
  var ch=byId(id); if(!ch)return;
  if(!ch.formulas)ch.formulas=[];
  list.forEach(function(item){ch.formulas.push([B(item[0],item[1]),item[2]]);});
}
function addE(id,list){
  var ch=byId(id); if(!ch)return;
  if(!ch.examples)ch.examples=[];
  list.forEach(function(item){ch.examples.push({lv:item[0],q:B(item[1],item[2]),a:B(item[3],item[4])});});
}

/* ==================== FORMULAS (12 MISSING CHAPTERS) ==================== */
addF('physics-laws-of-motion',[
  ['Newton’s 2nd law & momentum','न्यूटन का द्वितीय नियम एवं संवेग','F = dp/dt = ma + v(dm/dt)'],
  ['Impulse–momentum theorem','आवेग–संवेग प्रमेय','J = ∫F dt = Δp = m(v_f − v_i)'],
  ['Static & kinetic friction','स्थैतिक एवं गतिक घर्षण','f_s ≤ μ_s N ; f_k = μ_k N'],
  ['Angle of friction & repose','घर्षण कोण एवं विश्राम कोण','tanλ = μ_s ; θ_repose = tan⁻¹(μ_s)'],
  ['Pseudo force in non-inertial frame','अजड़त्वीय फ्रेम में छद्म बल','F_pseudo = −m a_frame'],
  ['Spring force & combinations','स्प्रिंग बल एवं संयोजन','F = −kx ; k_parallel = k₁+k₂ ; 1/k_series = 1/k₁+1/k₂'],
  ['Banking of roads (no friction)','सड़क का बंकन (घर्षण रहित)','tanθ = v²/(rg) ; v = √(rg tanθ)'],
  ['Banking with friction (v_max, v_min)','घर्षण सहित बंकन वेग सीमा','v_max = √[rg(tanθ+μ)/(1−μ tanθ)]'],
  ['Conical pendulum','शंक्वाकार लोलक','T cosθ = mg ; T sinθ = mω²r ; T_period = 2π√(L cosθ/g)'],
  ['Rocket propulsion (variable mass)','रॉकेट प्रणोदन (परिवर्ती द्रव्यमान)','F_thrust = v_rel(−dm/dt) ; v = v₀ + v_rel ln(m₀/m) − gt']
]);

addF('physics-work-energy-power',[
  ['Work done by variable force','परिवर्ती बल द्वारा किया गया कार्य','W = ∫F·dr = ∫(F_x dx + F_y dy + F_z dz)'],
  ['Work–energy theorem','कार्य–ऊर्जा प्रमेय','W_all = ΔK = ½mv_f² − ½mv_i²'],
  ['Kinetic energy & momentum','गतिज ऊर्जा एवं संवेग','K = ½mv² = p²/(2m) ; p = √(2mK)'],
  ['Conservative force & potential energy','संरक्षी बल एवं स्थितिज ऊर्जा','F_x = −∂U/∂x ; ΔU = −W_conservative'],
  ['Spring potential energy','स्प्रिंग की स्थितिज ऊर्जा','U_s = ½kx² ; W_s = ½k(x_i² − x_f²)'],
  ['Equilibrium conditions','संतुलन की शर्तें','dU/dx = 0 (stable: d²U/dx² > 0; unstable: < 0)'],
  ['Instantaneous & average power','तात्क्षणिक एवं औसत शक्ति','P = dW/dt = F·v ; P_avg = ΔW/Δt'],
  ['Vertical circular motion (string)','ऊर्ध्वाधर वृत्तीय गति (डोरी)','v_bottom ≥ √(5gR) ; v_top ≥ √(gR) ; T_B − T_T = 6mg'],
  ['1D elastic collision velocities','1D प्रत्यास्थ टक्कर के वेग','v₁ = [(m₁−m₂)u₁ + 2m₂u₂]/(m₁+m₂)'],
  ['Coefficient of restitution','प्रत्यावस्थान गुणांक','e = (v₂−v₁)/(u₁−u₂) ; ΔK = ½μ(u₁−u₂)²(1−e²)']
]);

addF('physics-system-particles-rotation',[
  ['Centre of mass (COM)','द्रव्यमान केंद्र (COM)','r_cm = (∑m_i r_i)/(∑m_i) = (∫r dm)/(∫dm)'],
  ['Motion of COM','द्रव्यमान केंद्र की गति','M a_cm = F_ext ; p_sys = M v_cm'],
  ['Moment of inertia (standard)','जड़त्व आघूर्ण (मानक पिंड)','Rod(mid)=ML²/12; Ring=MR²; Disc=MR²/2; Solid Sphere=2MR²/5'],
  ['Parallel & perpendicular axes','समानांतर एवं लंबवत अक्ष प्रमेय','I = I_cm + Md² ; I_z = I_x + I_y (planar)'],
  ['Radius of gyration','परिभ्रमण त्रिज्या','I = Mk² ; k = √(I/M)'],
  ['Torque & angular acceleration','बल आघूर्ण एवं कोणीय त्वरण','τ = r×F ; τ_ext = Iα'],
  ['Angular momentum & conservation','कोणीय संवेग एवं संरक्षण','L = r×p = Iω + r_cm×Mv_cm ; dL/dt = τ_ext'],
  ['Rotational kinetic energy & work','घूर्णी गतिज ऊर्जा एवं कार्य','K_rot = ½Iω² ; W = ∫τ dθ ; P = τω'],
  ['Pure rolling condition','शुद्ध लोटनिक गति (Pure Rolling)','v_cm = ωR ; a_cm = αR ; K_total = ½Mv²(1 + k²/R²)'],
  ['Rolling acceleration on incline','आनत तल पर लोटनिक त्वरण','a = g sinθ / (1 + k²/R²) ; f_req = Iα/R'],
  ['Angular impulse','कोणीय आवेग','J_ang = ∫τ dt = ΔL = I(ω_f − ω_i)'],
  ['Toppling condition on block','गुटके के पलटने की शर्त','Topples before sliding if μ > b/(2h)']
]);

addF('physics-gravitation',[
  ['Newton’s law of gravitation','न्यूटन का गुरुत्वाकर्षण नियम','F = G m₁m₂/r² (G = 6.674×10⁻¹¹ N·m²/kg²)'],
  ['Acceleration due to gravity','गुरुत्वीय त्वरण (g)','g = GM/R² = (4/3)πGρR'],
  ['Variation of g with height & depth','ऊँचाई एवं गहराई के साथ g','g(h) = g/(1+h/R)² ≈ g(1−2h/R) ; g(d) = g(1−d/R)'],
  ['Effect of Earth’s rotation on g','पृथ्वी के घूर्णन का g पर प्रभाव','g′ = g − ω²R cos²λ'],
  ['Gravitational field & potential (shell/sphere)','गुरुत्वीय क्षेत्र एवं विभव','V_out = −GM/r ; V_in(sphere) = −GM(3R²−r²)/(2R³)'],
  ['Gravitational potential energy','गुरुत्वीय स्थितिज ऊर्जा','U = −GMm/r ; ΔU = mgh/(1+h/R)'],
  ['Escape velocity','पलायन वेग','v_e = √(2GM/R) = √(2gR) ≈ 11.2 km/s (Earth)'],
  ['Orbital speed & time period','कक्षीय चाल एवं आवर्तकाल','v_o = √(GM/r) ; T = 2π√(r³/GM)'],
  ['Total energy of satellite','उपग्रह की कुल ऊर्जा','K = GMm/(2r) ; U = −GMm/r ; E = −GMm/(2r)'],
  ['Kepler’s 3rd law & areal velocity','केप्लर का तृतीय नियम व क्षेत्रीय वेग','T² = (4π²/GM)a³ ; dA/dt = L/(2m) = constant']
]);

addF('physics-mechanical-solids',[
  ['Stress & strain','प्रतिबल एवं विकृति','σ = F/A ; ε_long = ΔL/L ; ε_shear = θ = Δx/L'],
  ['Hooke’s law & Young’s modulus','हुक का नियम एवं यंग प्रत्यास्थता गुणांक','Y = σ/ε = (FL)/(AΔL)'],
  ['Bulk modulus & compressibility','आयतन प्रत्यास्थता गुणांक एवं संपीड्यता','B = −ΔP/(ΔV/V) ; κ = 1/B'],
  ['Shear modulus (modulus of rigidity)','दृढ़ता गुणांक','η = (F/A)/θ'],
  ['Poisson’s ratio & elastic relations','पॉइसन अनुपात एवं संबंध','ν = −(Δr/r)/(ΔL/L) ; Y = 2η(1+ν) = 3B(1−2ν)'],
  ['Elastic potential energy density','प्रत्यास्थ स्थितिज ऊर्जा घनत्व','u = ½σε = ½Yε² = σ²/(2Y)'],
  ['Thermal stress & strain','तापीय प्रतिबल एवं विकृति','ε_th = αΔT ; σ_th = YαΔT ; F = YAαΔT']
]);

addF('physics-mechanical-fluids',[
  ['Hydrostatic pressure & Pascal’s law','द्रवस्थैतिक दाब एवं पास्कल नियम','P = P₀ + ρgh ; F₁/A₁ = F₂/A₂'],
  ['Accelerated fluid surface slope','त्वरित द्रव सतह की ढाल','tanθ = a_x/(g + a_y)'],
  ['Archimedes’ principle & buoyancy','आर्किमिडीज सिद्धांत व उत्प्लावन','F_B = V_sub ρ_liq g'],
  ['Equation of continuity','सांतत्य समीकरण','A₁v₁ = A₂v₂ (incompressible steady flow)'],
  ['Bernoulli’s theorem','बर्नूली प्रमेय','P + ½ρv² + ρgh = constant'],
  ['Torricelli’s efflux speed & range','टॉरिसेली बहिःस्राव वेग व परास','v = √(2gh) ; R = 2√[h(H−h)]'],
  ['Newton’s law of viscosity & Poiseuille','श्यानता नियम एवं पॉइज़्युइल सूत्र','F = −ηA(dv/dy) ; Q = πPr⁴/(8ηL)'],
  ['Stokes’ law & terminal velocity','स्टोक्स नियम एवं सीमांत वेग','F_v = 6πηrv ; v_t = 2r²(ρ−σ)g/(9η)'],
  ['Excess pressure in drop & bubble','बूंद और बुलबुले में आधिक्य दाब','ΔP_drop = 2T/R ; ΔP_bubble = 4T/R'],
  ['Capillary rise (Jurin’s law)','केशिका उन्नयन','h = 2T cosθ/(ρgr)']
]);

addF('physics-thermal-properties',[
  ['Temperature scale conversion','तापमान पैमाना रूपांतरण','C/100 = (F−32)/180 = (K−273.15)/100'],
  ['Thermal expansion (1D, 2D, 3D)','तापीय प्रसार (रेखीय, क्षेत्रीय, आयतन)','ΔL = LαΔT ; ΔA = AβΔT ; ΔV = VγΔT ; γ = 3α, β = 2α'],
  ['Apparent expansion of liquid','द्रव का आभासी प्रसार','γ_app = γ_liquid − γ_vessel'],
  ['Calorimetry & latent heat','ऊष्मामिति एवं गुप्त ऊष्मा','Q = mcΔT ; Q = mL ; ∑Q = 0'],
  ['Thermal conduction (Fourier’s law)','ऊष्मा चालन (फूरियर नियम)','dQ/dt = −kA(dT/dx) = ΔT/R_th ; R_th = L/(kA)'],
  ['Series & parallel thermal rods','श्रेणी एवं समानांतर ऊष्मीय प्रतिरोध','R_s = R₁+R₂ ; 1/R_p = 1/R₁+1/R₂'],
  ['Newton’s law of cooling','न्यूटन का शीतलन नियम','−dT/dt = K(T − T₀) ; (T₁−T₂)/t ≈ K[(T₁+T₂)/2 − T₀]'],
  ['Wien’s displacement law','वीन का विस्थापन नियम','λ_m T = b ≈ 2.898×10⁻³ m·K'],
  ['Stefan–Boltzmann & Kirchhoff law','स्टीफन–बोल्ट्ज़मान व किरचॉफ नियम','P = eσAT⁴ ; P_net = eσA(T⁴−T₀⁴) ; a_λ = e_λ']
]);

addF('physics-thermodynamics',[
  ['First law of thermodynamics','ऊष्मागतिकी का प्रथम नियम','ΔQ = ΔU + ΔW ; dW = P dV'],
  ['Internal energy & Mayer’s relation','आंतरिक ऊर्जा एवं मेयर संबंध','ΔU = nC_VΔT ; C_P − C_V = R ; γ = C_P/C_V'],
  ['Isothermal work','समतापी प्रक्रम में कार्य','W = nRT ln(V₂/V₁) = nRT ln(P₁/P₂) ; ΔU = 0'],
  ['Adiabatic process & work','रुद्धोष्म प्रक्रम एवं कार्य','PV^γ = const ; TV^(γ−1) = const ; W = (P₁V₁−P₂V₂)/(γ−1)'],
  ['Polytropic process (PV^n = C)','पॉलिट्रोपिक प्रक्रम','C = C_V + R/(1−n) ; W = nR(T₁−T₂)/(n−1)'],
  ['Heat engine & Carnot efficiency','ऊष्मा इंजन एवं कार्नो दक्षता','η = W/Q₁ = 1 − Q₂/Q₁ ; η_Carnot = 1 − T₂/T₁'],
  ['Refrigerator / heat pump COP','प्रशीतक / ऊष्मा पंप निष्पादन गुणांक','β = Q₂/W = T₂/(T₁−T₂) ; COP_pump = 1 + β'],
  ['Entropy change (ideal gas)','एंट्रॉपी परिवर्तन (आदर्श गैस)','ΔS = ∫dQ_rev/T = nC_V ln(T₂/T₁) + nR ln(V₂/V₁)'],
  ['Mixture of non-reacting gases','अक्रियाशील गैसों का मिश्रण','C_V,mix = (n₁C_V1+n₂C_V2)/(n₁+n₂) ; γ_mix = C_P,mix/C_V,mix'],
  ['Bulk modulus of ideal gas','आदर्श गैस का आयतन गुणांक','B_isothermal = P ; B_adiabatic = γP']
]);

addF('physics-kinetic-theory',[
  ['Ideal gas equation','आदर्श गैस समीकरण','PV = nRT = Nk_BT (R = 8.314 J/mol·K)'],
  ['Kinetic pressure of ideal gas','आदर्श गैस का अणुगति दाब','P = (1/3)ρ v_rms² = (2/3)(E_trans/V)'],
  ['Molecular speeds (Maxwell)','आणविक चालें (मैक्सवेल वितरण)','v_rms = √(3RT/M) ; v_avg = √(8RT/πM) ; v_mp = √(2RT/M)'],
  ['Law of equipartition of energy','ऊर्जा समविभाजन नियम','E_per molecule = (f/2)k_BT ; U = (f/2)nRT'],
  ['Degrees of freedom & γ','स्वतंत्रता की कोटि एवं γ','f=3 (mono), 5 (di/linear), 6 (non-linear) ; γ = 1 + 2/f'],
  ['Mean free path','माध्य मुक्त पथ','λ = 1/(√2 π d² n_v) = k_BT/(√2 π d² P)'],
  ['Graham’s law of effusion/diffusion','ग्राहम का विसरण नियम','r₁/r₂ = √(M₂/M₁)']
]);

addF('physics-oscillations',[
  ['SHM displacement, velocity & acceleration','सरल आवर्त गति (SHM) समीकरण','x = A sin(ωt+φ) ; v = ±ω√(A²−x²) ; a = −ω²x'],
  ['Energy in SHM','SHM में ऊर्जा','K = ½k(A²−x²) ; U = ½kx² ; E_total = ½kA² = ½mω²A²'],
  ['Spring–mass & reduced mass','स्प्रिंग–द्रव्यमान एवं समानीत द्रव्यमान','T = 2π√(m/k) ; Two-body: T = 2π√(μ/k), μ = m₁m₂/(m₁+m₂)'],
  ['Series & parallel springs','श्रेणी व समानांतर स्प्रिंग','k_p = k₁+k₂ ; 1/k_s = 1/k₁+1/k₂'],
  ['Simple pendulum & effective g','सरल लोलक एवं प्रभावी g','T = 2π√(L/g_eff) ; Long pendulum: T = 2π√[1/(g(1/L+1/R))]'],
  ['Physical (compound) pendulum','भौतिक (पिंड) लोलक','T = 2π√(I / mgd) ; k_min at d = k_gyration'],
  ['Torsional & angular SHM','मरोड़ी एवं कोणीय SHM','T = 2π√(I/κ) ; τ = −κθ'],
  ['Superposition of perpendicular SHMs','लंबवत SHMs का अध्यारोपण','(x/A)²+(y/B)²−(2xy/AB)cosΔφ = sin²Δφ'],
  ['Damped & forced resonance','अवमंदित दोलन एवं अनुनाद','x = A₀e^(−bt/2m)cos(ω′t+φ) ; ω′ = √(ω₀² − b²/4m²)']
]);

addF('physics-waves',[
  ['Travelling wave equation','प्रगामी तरंग समीकरण','y(x,t) = A sin(ωt ∓ kx + φ) ; k = 2π/λ ; v = ω/k'],
  ['Wave speed on stretched string','तनी हुई डोरी पर तरंग चाल','v = √(T/μ) (μ = mass/length)'],
  ['Speed of sound (Newton–Laplace)','ध्वनि की चाल (न्यूटन–लाप्लास)','v = √(γP/ρ) = √(γRT/M)'],
  ['Wave power & intensity','तरंग शक्ति एवं तीव्रता','P_avg = ½μvω²A² ; I = 2π²f²A²ρv ; β = 10 log₁₀(I/I₀)'],
  ['Interference & resultant amplitude','व्यतिकरण व परिणामी आयाम','A_res = √(A₁²+A₂²+2A₁A₂cosΔφ) ; Δφ = (2π/λ)Δx'],
  ['Standing waves on string','डोरी पर अप्रगामी तरंगें','y = 2A sin(kx)cos(ωt) ; f_n = nv/(2L)'],
  ['Organ pipes (open & closed)','ऑर्गन पाइप (खुला व बंद)','Open: f_n = nv/(2L) ; Closed: f_n = (2n−1)v/(4L)'],
  ['Beats frequency','विस्पंद आवृत्ति','f_beat = |f₁ − f₂|'],
  ['Doppler effect in sound','ध्वनि में डॉपलर प्रभाव','f′ = f (v ± v_o)/(v ∓ v_s)']
]);

addF('physics-experimental-skills',[
  ['Vernier calipers least count','वर्नियर कैलिपर्स अल्पतमांक','LC = 1 MSD − 1 VSD ; Reading = MSR + (VSR × LC) − zero error'],
  ['Screw gauge / micrometer','स्क्रू गेज (माइक्रोमीटर)','LC = Pitch / N_circular ; Reading = PSR + (CSR × LC) − zero error'],
  ['Spherometer radius of curvature','स्फेरोमीटर वक्रता त्रिज्या','R = l²/(6h) + h/2'],
  ['Simple pendulum g measurement','सरल लोलक से g का मापन','g = 4π²L/T² ; Δg/g = ΔL/L + 2ΔT/T'],
  ['Searle’s apparatus (Young’s modulus)','सर्ल उपकरण (यंग गुणांक)','Y = MgL/(πr²l)'],
  ['Resonance column end correction','अनुनाद नली अंत्य संशोधन','e = (L₂ − 3L₁)/2 ; λ = 2(L₂ − L₁)'],
  ['Error propagation','त्रुटि संचरण','If Z = AᵃBᵇ/Cᶜ, ΔZ/Z = |a|ΔA/A + |b|ΔB/B + |c|ΔC/C']
]);

/* ==================== EXAMPLES (9 MISSING CHAPTERS) ==================== */
addE('physics-laws-of-motion',[
  ['fnd','A 5 kg block rests on a rough horizontal floor (μ_s = 0.4, μ_k = 0.3). A horizontal force of 15 N is applied. Find friction force and acceleration (g = 10 m/s²).','5 kg का गुटका खुरदरी क्षैतिज सतह (μ_s = 0.4, μ_k = 0.3) पर रखा है। 15 N का क्षैतिज बल लगाने पर घर्षण बल और त्वरण ज्ञात करें (g = 10 m/s²)।','f_s,max = μ_s N = 0.4×50 = 20 N. Since F = 15 N < 20 N, the block stays at rest: f = 15 N, a = 0.','f_s,max = μ_s N = 0.4×50 = 20 N। चूँकि F = 15 N < 20 N, गुटका विराम में रहेगा: f = 15 N, a = 0।'],
  ['int','Two blocks 4 kg and 6 kg are connected by a light string over a frictionless pulley. Find acceleration and string tension (g = 10 m/s²).','4 kg और 6 kg के दो गुटके घर्षणरहित घिरनी से हल्की डोरी द्वारा जुड़े हैं। त्वरण और डोरी में तनाव ज्ञात करें (g = 10 m/s²)।','a = (m₂−m₁)g/(m₁+m₂) = 20/10 = 2 m/s². T = 2m₁m₂g/(m₁+m₂) = 48 N.','a = (m₂−m₁)g/(m₁+m₂) = 20/10 = 2 m/s²। T = 2m₁m₂g/(m₁+m₂) = 48 N।'],
  ['adv','A block of mass m rests on a smooth wedge of mass M and angle θ on a smooth floor. Find horizontal acceleration of the wedge when the block slides down.','चिकने फर्श पर रखे M द्रव्यमान और θ कोण के चिकने वेज पर m द्रव्यमान का गुटका फिसलता है। वेज का क्षैतिज त्वरण ज्ञात करें।','In wedge frame, N = m(g cosθ − a_w sinθ) and horizontal equation for wedge gives M a_w = N sinθ. Solving yields a_w = (mg sinθ cosθ)/(M + m sin²θ).','वेज के फ्रेम में N = m(g cosθ − a_w sinθ) तथा वेज के लिए M a_w = N sinθ। हल करने पर a_w = (mg sinθ cosθ)/(M + m sin²θ)।'],
  ['adv','A rope of mass M and length L wraps halfway (π rad) around a rough cylindrical post with coefficient of friction μ. What minimum force holds a load Mg?','M द्रव्यमान वाली डोरी खुरदरे बेलनाकार खंभे (घर्षण गुणांक μ) पर आधे चक्कर (π rad) लिपटी है। Mg भार को रोकने हेतु न्यूनतम बल क्या होगा?','By Capstan (Euler-Eytelwein) friction formula, T_load = T_hold e^(μβ) with β = π. Thus T_hold = Mg e^(−μπ).','कैपस्टन घर्षण सूत्र से T_load = T_hold e^(μβ), जहाँ β = π। अतः न्यूनतम बल T_hold = Mg e^(−μπ)।']
]);

addE('physics-work-energy-power',[
  ['fnd','A force F = (3x² + 2) N acts along the x-axis from x = 0 to x = 2 m. Find the work done.','एक बल F = (3x² + 2) N, x-अक्ष के अनुदिश x = 0 से x = 2 m तक लगता है। किया गया कार्य ज्ञात करें।','W = ∫₀² (3x² + 2) dx = [x³ + 2x]₀² = 8 + 4 = 12 J.','W = ∫₀² (3x² + 2) dx = [x³ + 2x]₀² = 8 + 4 = 12 J।'],
  ['int','A pendulum bob of mass m and length L is given horizontal speed √(4gL) at its lowest point. Find the angle θ where the string goes slack.','m द्रव्यमान और L लंबाई के लोलक को निम्नतम बिंदु पर √(4gL) क्षैतिज चाल दी जाती है। डोरी किस कोण θ पर ढीली होगी?','At angle θ from lowest vertical, T = 0 gives v² = gL cos(π−θ) = −gL cosθ. Energy conservation: ½m(4gL) = ½mv² + mgL(1−cosθ) ⇒ cosθ = −2/3 (about 131.8° from bottom).','ऊर्जा संरक्षण और T = 0 शर्त से cosθ = −2/3 प्राप्त होता है (निम्नतम बिंदु से लगभग 131.8° ऊपर)।'],
  ['adv','A uniform chain of mass M and length L rests on a smooth table with 1/3 of its length hanging over the edge. Find its speed when it just leaves the table.','M द्रव्यमान व L लंबाई की एकसमान जंजीर चिकनी मेज पर इस तरह रखी है कि उसका 1/3 भाग किनारे से लटका है। मेज छोड़ते समय उसकी चाल ज्ञात करें।','Initial PE = −(M/3)g(L/6) = −MgL/18. Final PE = −MgL/2. Loss in PE = ½Mv² ⇒ v = √(8gL/9).','प्रारंभिक PE = −MgL/18 तथा अंतिम PE = −MgL/2। PE में कमी = ½Mv² से v = √(8gL/9)।'],
  ['adv','A ball falls from height H onto a horizontal floor with coefficient of restitution e. Find total distance travelled before stopping.','एक गेंद H ऊँचाई से फर्श (प्रत्यावस्थान गुणांक e) पर गिरती है। रुकने से पहले तय कुल दूरी ज्ञात करें।','D = H + 2e²H + 2e⁴H + ... = H + 2e²H/(1−e²) = H(1+e²)/(1−e²).','D = H + 2e²H/(1−e²) = H(1+e²)/(1−e²)।']
]);

addE('physics-system-particles-rotation',[
  ['fnd','Find the moment of inertia of a uniform disc of mass M and radius R about a tangent in its own plane.','M द्रव्यमान और R त्रिज्या की एकसमान चकती का उसके तल में स्पर्शरेखा के परितः जड़त्व आघूर्ण ज्ञात करें।','About a diameter, I_d = MR²/4. By parallel axis theorem, I_tangent = I_d + MR² = (5/4)MR².','व्यास के परितः I_d = MR²/4। समानांतर अक्ष प्रमेय से I_tangent = MR²/4 + MR² = (5/4)MR²।'],
  ['int','A solid sphere rolls without slipping down an incline of angle 30° (g = 10 m/s²). Find its acceleration and minimum μ_s needed.','एक ठोस गोला 30° के आनत तल पर बिना फिसले लुढ़कता है (g = 10 m/s²)। त्वरण व आवश्यक न्यूनतम μ_s ज्ञात करें।','k²/R² = 2/5, so a = g sin30°/(1 + 2/5) = 5/(7/5) = 25/7 ≈ 3.57 m/s². μ_min = tanθ/(1 + R²/k²) = tan30°/(7/2) = 2/(7√3).','a = g sin30°/(1 + 2/5) = 25/7 ≈ 3.57 m/s²। μ_min = 2/(7√3)।'],
  ['adv','A uniform rod of mass M and length L lies on a smooth horizontal table and is struck at one end by an impulse J perpendicular to the rod. Find the speed of the other end immediately after.','चिकनी मेज पर रखी M द्रव्यमान, L लंबाई की छड़ के एक सिरे पर लंबवत आवेग J दिया जाता है। दूसरे सिरे की तात्क्षणिक चाल ज्ञात करें।','v_cm = J/M and ω = (J·L/2)/(ML²/12) = 6J/(ML). Opposite end speed = |v_cm − ωL/2| = |J/M − 3J/M| = 2J/M (opposite to J).','v_cm = J/M तथा ω = 6J/(ML)। दूसरे सिरे की चाल = |J/M − 3J/M| = 2J/M (आवेग के विपरीत दिशा में)।'],
  ['adv','A solid cylinder of mass m and radius R is placed on a rough plank of mass M pulled with force F on a smooth floor. If there is no slipping, find acceleration of the plank.','चिकने फर्श पर रखे M द्रव्यमान के तख्ते को F बल से खींचा जाता है, जिस पर R त्रिज्या व m द्रव्यमान का ठोस बेलन बिना फिसले लुढ़कता है। तख्ते का त्वरण ज्ञात करें।','For cylinder: f = m a_c, fR = (½mR²)α ⇒ a_c = 2f/m? Wait: a_plank − a_c = αR = 2f/m ⇒ f = m a_plank/3. For plank: F − f = M a_plank ⇒ a_plank = 3F/(3M + m).','बिना फिसले लोटन के लिए f = m a_plank/3; अतः तख्ते का त्वरण a_plank = 3F/(3M + m)।']
]);

addE('physics-gravitation',[
  ['fnd','At what height above Earth’s surface (radius R) does g become 1/4 of its surface value?','पृथ्वी की सतह (त्रिज्या R) से किस ऊँचाई पर g का मान सतह के मान का 1/4 रह जाएगा?','g(h) = g/(1 + h/R)² = g/4 ⇒ 1 + h/R = 2 ⇒ h = R.','g(h) = g/(1 + h/R)² = g/4 से 1 + h/R = 2 ⇒ h = R।'],
  ['int','Two stars of masses M and 2M separated by distance d rotate about their common COM. Find their orbital time period.','d दूरी पर स्थित M और 2M द्रव्यमान के दो तारे अपने उभयनिष्ठ COM के परितः घूमते हैं। आवर्तकाल ज्ञात करें।','Reduced mass equation gives ω²d = G(M+2M)/d² ⇒ T = 2π√[d³/(3GM)].','द्वि-तारा निकाय में ω²d = G(3M)/d² से T = 2π√[d³/(3GM)]।'],
  ['adv','A particle is projected vertically upward from Earth’s surface with speed v = v_e/√2. Find maximum height reached in terms of R.','पृथ्वी की सतह से एक कण v = v_e/√2 चाल से ऊपर फेंका जाता है। R के पदों में अधिकतम ऊँचाई ज्ञात करें।','½mv² − GMm/R = −GMm/(R+h). With v² = GM/R, ½ − 1 = −R/(R+h) ⇒ R/(R+h) = ½ ⇒ h = R.','ऊर्जा संरक्षण से ½(GM/R) − GM/R = −GM/(R+h) ⇒ h = R।'],
  ['adv','A uniform solid sphere of mass M and radius R has a spherical cavity of radius R/2 carved out tangent to the surface and center. Find gravitational field at the center of the cavity.','R त्रिज्या व M द्रव्यमान के ठोस गोले से R/2 त्रिज्या की गुहिका काटी जाती है जो केंद्र व सतह को छूती है। गुहिका के केंद्र पर गुरुत्वीय क्षेत्र ज्ञात करें।','Inside full sphere at distance d = R/2, g_full = GM(R/2)/R³ = GM/(2R²). Cavity center has zero field from removed sphere, so g_net = GM/(2R²) toward full sphere center.','अध्यारोपण सिद्धांत से गुहिका के केंद्र पर क्षेत्र केवल पूरे गोले के कारण होगा: g_net = GM/(2R²)।']
]);

addE('physics-mechanical-solids',[
  ['fnd','A steel wire of length 2 m and cross-section 1 mm² is stretched by a 10 kg load (Y = 2×10¹¹ N/m², g = 10 m/s²). Find the extension.','2 m लंबे और 1 mm² अनुप्रस्थ काट वाले स्टील तार पर 10 kg भार लटकाया गया (Y = 2×10¹¹ N/m²)। लंबाई में वृद्धि ज्ञात करें।','ΔL = FL/(AY) = (100×2)/(10⁻⁶ × 2×10¹¹) = 10⁻³ m = 1 mm.','ΔL = FL/(AY) = (100×2)/(10⁻⁶ × 2×10¹¹) = 1 mm।'],
  ['int','A uniform rod of mass M, length L, cross-section A and modulus Y hangs vertically under its own weight. Find total elongation.','M द्रव्यमान, L लंबाई और A क्षेत्रफल की एकसमान छड़ अपने ही भार से ऊर्ध्वाधर लटकी है। कुल विस्तार ज्ञात करें।','Average tension is Mg/2, so ΔL = ∫₀^L (Mgx/L)/(AY) dx = MgL/(2AY).','समाकलन द्वारा ΔL = MgL/(2AY)।'],
  ['adv','A rigid steel rod is clamped between two rigid walls at 20°C. If heated to 70°C (α = 1.2×10⁻⁵/°C, Y = 2×10¹¹ Pa), find thermal stress developed.','दो दृढ़ दीवारों के बीच कसी स्टील छड़ को 20°C से 70°C तक गर्म किया जाता है। उत्पन्न तापीय प्रतिबल ज्ञात करें।','σ = YαΔT = 2×10¹¹ × 1.2×10⁻⁵ × 50 = 1.2×10⁸ Pa = 120 MPa.','σ = YαΔT = 1.2×10⁸ Pa = 120 MPa।']
]);

addE('physics-mechanical-fluids',[
  ['fnd','A tank filled with water up to height H = 5 m has a small hole at depth h = 1.25 m from the top. Find horizontal range of the water jet.','H = 5 m ऊँचाई तक पानी से भरे टैंक में ऊपर से h = 1.25 m गहराई पर छेद है। जल धारा का क्षैतिज परास ज्ञात करें।','R = 2√[h(H−h)] = 2√[1.25×3.75] = 2√4.6875 ≈ 4.33 m.','R = 2√[h(H−h)] = 2√[1.25×3.75] ≈ 4.33 m।'],
  ['int','Eight identical water droplets of radius r coalesce into one big drop. Find the ratio of terminal velocity of the big drop to one small droplet.','r त्रिज्या की 8 एकसमान पानी की बूंदें मिलकर एक बड़ी बूंद बनाती हैं। बड़ी और छोटी बूंद के सीमांत वेग का अनुपात ज्ञात करें।','Volume conservation: R³ = 8r³ ⇒ R = 2r. Since v_t ∝ r², v_big / v_small = (2r/r)² = 4.','R = 2r तथा v_t ∝ r² होने से अनुपात 4:1 होगा।'],
  ['adv','Two soap bubbles of radii r₁ = 3 cm and r₂ = 4 cm coalesce isothermally in vacuum to form a single bubble of radius R. Find R.','निर्वात में r₁ = 3 cm व r₂ = 4 cm के दो साबुन के बुलबुले समतापी रूप से मिलकर R त्रिज्या का एक बुलबुला बनाते हैं। R ज्ञात करें।','In vacuum, PV = const and P = 4T/r gives (4T/r₁)(4/3 πr₁³) + (4T/r₂)(4/3 πr₂³) = (4T/R)(4/3 πR³) ⇒ R = √(r₁² + r₂²) = 5 cm.','निर्वात में समतापी विलय के लिए R = √(r₁² + r₂²) = √(9+16) = 5 cm।'],
  ['adv','A U-tube containing liquid of density ρ accelerates horizontally with a = g/2. If arm separation is L, find the height difference between the two arms.','L चौड़ाई की U-नली में ρ घनत्व का द्रव भरा है और यह a = g/2 से क्षैतिज त्वरित होती है। दोनों भुजाओं में ऊँचाई का अंतर ज्ञात करें।','Surface slope tanθ = a/g = ½, so Δh = L tanθ = L/2.','सतह की ढाल tanθ = a/g = ½ से Δh = L/2।']
]);

addE('physics-oscillations',[
  ['fnd','A particle in SHM has amplitude 10 cm and maximum speed 50 cm/s. Find its angular frequency ω and maximum acceleration.','SHM करते कण का आयाम 10 cm और अधिकतम चाल 50 cm/s है। कोणीय आवृत्ति ω तथा अधिकतम त्वरण ज्ञात करें।','v_max = ωA ⇒ ω = 50/10 = 5 rad/s. a_max = ω²A = 25×0.1 = 2.5 m/s².','ω = 5 rad/s तथा a_max = ω²A = 2.5 m/s²।'],
  ['int','A uniform rod of length L is pivoted at a distance L/4 from its centre. Find its time period for small oscillations.','L लंबाई की एकसमान छड़ अपने केंद्र से L/4 दूरी पर कीलकित है। छोटे दोलनों का आवर्तकाल ज्ञात करें।','I = ML²/12 + M(L/4)² = 7ML²/48, d = L/4. T = 2π√(I/mgd) = 2π√(7L / 12g).','T = 2π√(I/mgd) में I = 7ML²/48 और d = L/4 रखने पर T = 2π√(7L/12g)।'],
  ['adv','Two particles of masses m and 2m connected by a spring of constant k oscillate along the line joining them. Find the angular frequency.','k स्प्रिंग नियतांक से जुड़े m व 2m द्रव्यमान के दो कण परस्पर दोलन करते हैं। कोणीय आवृत्ति ज्ञात करें।','Reduced mass μ = (m·2m)/(3m) = 2m/3. ω = √(k/μ) = √(3k / 2m).','समानीत द्रव्यमान μ = 2m/3, अतः ω = √(3k/2m)।'],
  ['adv','A solid cylinder of mass M and radius R rolls without slipping while attached at its axis to a spring of constant k. Find time period.','k स्प्रिंग से अक्ष पर जुड़ा M द्रव्यमान, R त्रिज्या का ठोस बेलन बिना फिसले लुढ़कता है। आवर्तकाल ज्ञात करें।','Total KE = ½Mv² + ½(½MR²)(v/R)² = ¾Mv², so effective mass m_eff = 3M/2. T = 2π√(3M / 2k).','लोटन के कारण प्रभावी द्रव्यमान 3M/2 है, अतः T = 2π√(3M/2k)।']
]);

addE('physics-waves',[
  ['fnd','A wave is given by y = 0.02 sin(10πt − 2πx) in SI units. Find frequency, wavelength and wave speed.','SI मात्रकों में तरंग y = 0.02 sin(10πt − 2πx) है। आवृत्ति, तरंगदैर्घ्य और तरंग चाल ज्ञात करें।','ω = 10π ⇒ f = 5 Hz; k = 2π ⇒ λ = 1 m; v = fλ = 5 m/s.','f = 5 Hz, λ = 1 m तथा तरंग चाल v = 5 m/s।'],
  ['int','An open organ pipe of length 50 cm resonates in its fundamental mode (v_sound = 340 m/s). Find the fundamental frequency.','50 cm लंबा खुला ऑर्गन पाइप मूल विधा में अनुनाद करता है (v = 340 m/s)। मूल आवृत्ति ज्ञात करें।','f₁ = v/(2L) = 340/(2×0.5) = 340 Hz.','f₁ = v/(2L) = 340 Hz।'],
  ['adv','A train moving at 20 m/s approaches a stationary observer while blowing a horn of 600 Hz (v_sound = 340 m/s). Find observed frequency.','20 m/s से आती ट्रेन 600 Hz का हॉर्न बजाती है (v_sound = 340 m/s)। स्थिर श्रोता को सुनाई देने वाली आवृत्ति ज्ञात करें।','f′ = f·v/(v − v_s) = 600×340/(340−20) = 637.5 Hz.','f′ = 600 × 340/320 = 637.5 Hz।'],
  ['adv','In a resonance tube experiment, first and second resonances occur at 17 cm and 53 cm for a 500 Hz fork. Find speed of sound and end correction.','अनुनाद नली में 500 Hz स्वरित्र के साथ प्रथम व द्वितीय अनुनाद 17 cm और 53 cm पर मिलते हैं। ध्वनि की चाल व अंत्य संशोधन ज्ञात करें।','λ/2 = L₂ − L₁ = 36 cm ⇒ λ = 0.72 m ⇒ v = 500×0.72 = 360 m/s. e = (L₂ − 3L₁)/2 = (53 − 51)/2 = 1 cm.','v = 360 m/s तथा अंत्य संशोधन e = 1 cm।']
]);

addE('physics-experimental-skills',[
  ['fnd','A vernier caliper has 1 MSD = 1 mm and 10 VSD = 9 MSD. Find its least count and reading if MSR = 2.4 cm and VSR = 6 (no zero error).','एक वर्नियर कैलिपर्स में 1 MSD = 1 mm और 10 VSD = 9 MSD है। अल्पतमांक व पाठ्यांक ज्ञात करें यदि MSR = 2.4 cm और VSR = 6।','LC = 1 mm − 0.9 mm = 0.1 mm = 0.01 cm. Reading = 2.4 + 6×0.01 = 2.46 cm.','LC = 0.01 cm तथा पाठ्यांक = 2.46 cm।'],
  ['int','A screw gauge of pitch 0.5 mm and 50 circular divisions has zero error +0.04 mm. Measured reading is PSR = 2.5 mm, CSR = 28. Find true thickness.','0.5 mm पिच व 50 भाग वाले स्क्रू गेज में शून्यांक त्रुटि +0.04 mm है। PSR = 2.5 mm, CSR = 28 हो तो सही मोटाई ज्ञात करें।','LC = 0.5/50 = 0.01 mm. Observed = 2.5 + 28×0.01 = 2.78 mm. True = 2.78 − 0.04 = 2.74 mm.','सही मोटाई = 2.78 − 0.04 = 2.74 mm।'],
  ['adv','In Searle’s experiment, percentage errors in M, L, r, l are 1%, 0.5%, 2% and 1% respectively. Find maximum percentage error in Y.','सर्ल प्रयोग में M, L, r, l में प्रतिशत त्रुटियाँ क्रमशः 1%, 0.5%, 2% व 1% हैं। Y में अधिकतम प्रतिशत त्रुटि ज्ञात करें।','Y = MgL/(πr²l) ⇒ ΔY/Y = 1% + 0.5% + 2(2%) + 1% = 6.5%.','ΔY/Y = 1% + 0.5% + 2×2% + 1% = 6.5%।']
]);

/* ==================== MISSING 2D DIAGRAMS IN LAWS OF MOTION ==================== */
DG['phys4_impulse_momentum'] = function(lang) { var hi=lang==='hi'; return '<svg viewBox="0 0 360 190" role="img" aria-label="'+(hi?'आवेग बल-समय वक्र के नीचे का क्षेत्रफल है':'Impulse equals area under Force-Time curve')+'"><rect x="10" y="10" width="340" height="170" rx="8" fill="none" stroke="currentColor" stroke-opacity=".18"/><line x1="45" y1="150" x2="325" y2="150" stroke="currentColor" stroke-width="1.6"/><line x1="45" y1="150" x2="45" y2="28" stroke="currentColor" stroke-width="1.6"/><path d="M75,150 Q140,40 190,42 Q240,44 285,150 Z" fill="var(--phys-soft)" stroke="var(--phys)" stroke-width="2"/><text x="180" y="108" font-size="12" font-weight="700" text-anchor="middle" fill="var(--phys)">J = ∫F dt = Δp</text><text x="320" y="168" font-size="11" fill="currentColor">t</text><text x="28" y="34" font-size="11" fill="currentColor">F(t)</text><text x="75" y="166" font-size="11" text-anchor="middle" fill="currentColor">t₁</text><text x="285" y="166" font-size="11" text-anchor="middle" fill="currentColor">t₂</text><text x="180" y="24" font-size="10" text-anchor="middle" fill="currentColor">'+(hi?'आवेग = क्षेत्रफल':'Impulse = Area')+'</text></svg>'; };

DG['phys4_friction_incline'] = function(lang) { var hi=lang==='hi'; return '<svg viewBox="0 0 360 200" role="img" aria-label="'+(hi?'खुरदरे आनत तल पर ब्लॉक का मुक्त पिंड आरेख':'Free-body diagram of a block on a rough inclined plane')+'"><polygon points="40,170 310,170 310,55" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="88" y="162" font-size="12" fill="currentColor">θ</text><g transform="translate(185,108) rotate(-23.1)"><rect x="-26" y="-20" width="52" height="20" fill="var(--phys-soft)" stroke="var(--phys)" stroke-width="1.8"/><line x1="0" y1="-20" x2="0" y2="-65" stroke="var(--phys)" stroke-width="2"/><text x="8" y="-58" font-size="11" font-weight="700" fill="var(--phys)">N = mg cosθ</text><line x1="-26" y1="-10" x2="-78" y2="-10" stroke="var(--hi)" stroke-width="2"/><text x="-82" y="-16" font-size="11" font-weight="700" text-anchor="end" fill="var(--hi)">mg sinθ</text><line x1="26" y1="-10" x2="74" y2="-10" stroke="var(--good)" stroke-width="2"/><text x="78" y="-15" font-size="11" font-weight="700" fill="var(--good)">f ≤ μN</text></g><line x1="185" y1="108" x2="185" y2="178" stroke="currentColor" stroke-width="1.8"/><text x="193" y="176" font-size="11" font-weight="700" fill="currentColor">mg</text><text x="180" y="18" font-size="10" text-anchor="middle" fill="currentColor">'+(hi?'आनत तल पर बलों का संतुलन':'Forces on an inclined block')+'</text></svg>'; };

var lom=byId('physics-laws-of-motion');
if(lom&&lom.sections){
  lom.sections.forEach(function(s){
    var en=(s.h&&s.h.en)||'';
    if(/Impulse and momentum theorem/i.test(en)&&!s.dg){s.dg='phys4_impulse_momentum';s.cap=B('Area under F–t graph equals impulse Δp','F–t ग्राफ के नीचे का क्षेत्रफल आवेग Δp के बराबर होता है');}
    if(/Friction on an inclined plane/i.test(en)&&!s.dg){s.dg='phys4_friction_incline';s.cap=B('FBD of a block on a rough incline: N = mg cosθ, mg sinθ and friction f','खुरदरे आनत तल पर गुटके का FBD: N = mg cosθ, mg sinθ तथा घर्षण f');}
  });
}
})();
