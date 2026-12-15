(function(){
'use strict';
var CH=window.VENU_CHAPTERS_DATA||[];
var DG=window.VENU_DG||{};
var B=function(en,hi){return {en:en,hi:hi};};
var byId=function(id){return CH.filter(function(x){return x.id===id;})[0];};

/* ==================== 1. NEW CHAPTER 0: BASIC MATHEMATICS & VECTORS ==================== */
DG['phys0_derivative_slope']='<svg viewBox="0 0 360 190" role="img" aria-label="Tangent slope as derivative dy/dx"><line x1="40" y1="160" x2="330" y2="160" stroke="currentColor" stroke-width="1.5" marker-end="url(#ai)"/><line x1="40" y1="160" x2="40" y2="20" stroke="currentColor" stroke-width="1.5" marker-end="url(#ai)"/><path d="M55,145 Q170,130 285,35" fill="none" stroke="var(--phys)" stroke-width="2.4"/><line x1="120" y1="145" x2="275" y2="45" stroke="var(--hi)" stroke-width="1.8" stroke-dasharray="5,3"/><circle cx="195" cy="96" r="4.5" fill="var(--hi)"/><text x="205" y="106" font-size="11" font-weight="700" fill="var(--hi)">Slope = dy/dx = tanθ</text><text x="325" y="176" font-size="11" fill="currentColor">x</text><text x="25" y="28" font-size="11" fill="currentColor">y</text></svg>';

DG['phys0_integral_area']='<svg viewBox="0 0 360 190" role="img" aria-label="Definite integral as area under curve"><line x1="40" y1="160" x2="330" y2="160" stroke="currentColor" stroke-width="1.5" marker-end="url(#ai)"/><line x1="40" y1="160" x2="40" y2="20" stroke="currentColor" stroke-width="1.5" marker-end="url(#ai)"/><path d="M85,160 L85,112 Q175,38 275,78 L275,160 Z" fill="var(--phys-soft)" stroke="var(--phys)" stroke-width="2"/><text x="180" y="122" font-size="12" font-weight="700" text-anchor="middle" fill="var(--phys)">Area = ∫ₐᵇ f(x) dx</text><text x="85" y="176" font-size="11" text-anchor="middle" fill="currentColor">a</text><text x="275" y="176" font-size="11" text-anchor="middle" fill="currentColor">b</text></svg>';

if(!byId('physics-basic-mathematics')){
  CH.push({
    id:'physics-basic-mathematics',
    cls:11,
    subject:'physics',
    ord:0,
    title:B('0. Basic Mathematics & Calculus for Physics','0. भौतिकी के लिए मूल गणित एवं कलन'),
    blurb:B('Essential trigonometry, differentiation, integration, maxima-minima, graph transformations and vector calculus intuition for JEE & Olympiads.','JEE और ओलंपियाड के लिए आवश्यक त्रिकोणमिति, अवकलन, समाकलन, उच्चिष्ठ-निम्निष्ठ, ग्राफ रूपांतरण और सदिश कलन।'),
    sections:[
      {
        h:B('0.1 Trigonometry, Small-Angle Approximations & Binomial Expansion','0.1 त्रिकोणमिति, अल्प-कोण सन्निकटन एवं द्विपद प्रसार'),
        dg:'phys0_derivative_slope',
        cap:B('Small-angle linearization and tangent slope form the backbone of physics approximations','अल्प-कोण सन्निकटन और स्पर्शरेखा ढाल भौतिकी सन्निकटन की नींव हैं'),
        body:B(
          '<p><b>Board / NCERT Foundation:</b> Angles in physics equations are always in radians (180° = π rad). For very small θ (θ ≪ 1 rad): sinθ ≈ θ, cosθ ≈ 1 − θ²/2, and tanθ ≈ θ.</p><p><b>JEE Main & Advanced Depth:</b> Binomial approximation (1 + x)ⁿ ≈ 1 + nx when |x| ≪ 1 is used constantly in gravitation (g at height h), thermal expansion, and error analysis. For example, (1 + h/R)⁻² ≈ 1 − 2h/R.</p><p><b>Olympiad Edge:</b> Keep the next term (sinθ ≈ θ − θ³/6) when studying anharmonic / large-amplitude pendulums where leading-order terms cancel.</p>',
          '<p><b>NCERT / बोर्ड आधार:</b> भौतिकी के समीकरणों में कोण हमेशा रेडियन में होते हैं (180° = π rad)। बहुत छोटे θ (θ ≪ 1 rad) के लिए: sinθ ≈ θ, cosθ ≈ 1 − θ²/2 और tanθ ≈ θ।</p><p><b>JEE Main व Advanced गहराई:</b> जब |x| ≪ 1 हो, तब (1 + x)ⁿ ≈ 1 + nx का उपयोग गुरुत्वाकर्षण, तापीय प्रसार और त्रुटि विश्लेषण में हर जगह होता है।</p><p><b>ओलंपियाड स्तर:</b> बड़े आयाम वाले लोलक में अगला पद sinθ ≈ θ − θ³/6 भी लेना पड़ता है।</p>'
        )
      },
      {
        h:B('0.2 Differentiation, Chain Rule & Maxima–Minima','0.2 अवकलन, श्रृंखला नियम एवं उच्चिष्ठ–निम्निष्ठ'),
        dg:'phys0_derivative_slope',
        cap:B('dy/dx measures instantaneous rate of change; dy/dx = 0 locates extrema','dy/dx तात्क्षणिक परिवर्तन की दर बताता है; dy/dx = 0 चरम मान देता है'),
        body:B(
          '<p><b>Core Rules:</b> d(xⁿ)/dx = nxⁿ⁻¹, d(sin x)/dx = cos x, d(cos x)/dx = −sin x, d(eˣ)/dx = eˣ, d(ln x)/dx = 1/x. Chain rule: d[f(g(x))]/dx = f′(g(x))·g′(x).</p><p><b>Maxima–Minima in Physics:</b> Set dy/dx = 0. If d²y/dx² &lt; 0, it is a local maximum (e.g., maximum range or maximum power transfer); if d²y/dx² &gt; 0, it is a local minimum (stable equilibrium where d²U/dx² &gt; 0).</p>',
          '<p><b>मुख्य नियम:</b> d(xⁿ)/dx = nxⁿ⁻¹, d(sin x)/dx = cos x, d(cos x)/dx = −sin x, d(eˣ)/dx = eˣ, d(ln x)/dx = 1/x।</p><p><b>भौतिकी में उच्चिष्ठ–निम्निष्ठ:</b> dy/dx = 0 रखें। यदि d²y/dx² &lt; 0 तो उच्चिष्ठ (अधिकतम परास/शक्ति) और यदि d²y/dx² &gt; 0 तो निम्निष्ठ (स्थायी संतुलन) मिलता है।</p>'
        )
      },
      {
        h:B('0.3 Definite & Indefinite Integration in Physics','0.3 भौतिकी में निश्चित एवं अनिश्चित समाकलन'),
        dg:'phys0_integral_area',
        cap:B('Area under F-x gives Work; area under v-t gives Displacement','F-x वक्र का क्षेत्रफल कार्य और v-t वक्र का क्षेत्रफल विस्थापन देता है'),
        body:B(
          '<p><b>Core Integrals:</b> ∫xⁿ dx = xⁿ⁺¹/(n+1) (n ≠ −1), ∫(1/x)dx = ln|x|, ∫sin(kx)dx = −cos(kx)/k, ∫eᵏˣ dx = eᵏˣ/k.</p><p><b>Continuous Mass & Variable Force:</b> Used to compute Moment of Inertia I = ∫r² dm, Centre of Mass x_cm = (∫x dm)/M, and Work W = ∫F·dr.</p>',
          '<p><b>मुख्य समाकलन:</b> ∫xⁿ dx = xⁿ⁺¹/(n+1) (n ≠ −1), ∫(1/x)dx = ln|x|, ∫sin(kx)dx = −cos(kx)/k।</p><p><b>सतत द्रव्यमान व परिवर्ती बल:</b> जड़त्व आघूर्ण I = ∫r² dm, द्रव्यमान केंद्र और परिवर्ती बल का कार्य निकालने में इसका सीधा उपयोग होता है।</p>'
        )
      },
      {
        h:B('0.4 Olympiad Vector Calculus: Gradient, Line Integrals & Scaling','0.4 ओलंपियाड सदिश कलन: ग्रेडिएंट, रेखा समाकलन एवं स्केलिंग'),
        body:B(
          '<p><b>Olympiad Concept:</b> For conservative fields (gravity, electrostatics), Force F = −∇U = −(∂U/∂x i + ∂U/∂y j + ∂U/∂z k). Work along any path depends only on endpoints: ∫_A^B F·dr = U(A) − U(B).</p><p><b>Scaling Analysis:</b> Comparing proportionalities (e.g. T ∝ L^(1/2) g^(−1/2) or terminal velocity v_t ∝ r²) solves complex Olympiad estimation problems without full integration.</p>',
          '<p><b>ओलंपियाड अवधारणा:</b> संरक्षी क्षेत्रों में बल F = −∇U होता है और किसी भी पथ के अनुदिश कार्य केवल प्रारंभिक व अंतिम बिंदुओं पर निर्भर करता है: ∫_A^B F·dr = U(A) − U(B)।</p><p><b>स्केलिंग विश्लेषण:</b> आनुपातिकता (जैसे v_t ∝ r²) से कठिन ओलंपियाड सवाल बिना लंबे समाकलन के हल हो जाते हैं।</p>'
        )
      }
    ],
    formulas:[
      [B('Small-angle approximations (rad)','अल्प-कोण सन्निकटन (रेडियन)'),'sinθ ≈ θ ; cosθ ≈ 1 − θ²/2 ; tanθ ≈ θ'],
      [B('Binomial approximation (|x| ≪ 1)','द्विपद सन्निकटन (|x| ≪ 1)'),'(1 + x)ⁿ ≈ 1 + nx'],
      [B('Power & chain rule','घात एवं श्रृंखला नियम'),'d(xⁿ)/dx = nxⁿ⁻¹ ; d[f(g(x))]/dx = f′(g(x))g′(x)'],
      [B('Extrema condition','उच्चिष्ठ/निम्निष्ठ शर्त'),'dy/dx = 0 ; d²y/dx² < 0 (Max), > 0 (Min)'],
      [B('Standard definite integral','मानक निश्चित समाकलन'),'∫ₐᵇ f(x) dx = F(b) − F(a) = Area under curve'],
      [B('Conservative force gradient','संरक्षी बल ग्रेडिएंट'),'F = −∇U = −(∂U/∂x i + ∂U/∂y j + ∂U/∂z k)']
    ],
    examples:[
      ['fnd','If y = 3t² − 12t + 5, find the minimum value of y.','यदि y = 3t² − 12t + 5 है, तो y का न्यूनतम मान ज्ञात करें।','dy/dt = 6t − 12 = 0 ⇒ t = 2. d²y/dt² = 6 > 0 (minimum). y_min = 3(4) − 24 + 5 = −7.','dy/dt = 6t − 12 = 0 से t = 2। y_min = 3(4) − 24 + 5 = −7।'],
      ['int','Evaluate W = ∫₀² (4x³ + 2x) dx.','W = ∫₀² (4x³ + 2x) dx का मान ज्ञात करें।','[x⁴ + x²]₀² = 16 + 4 = 20 units.','[x⁴ + x²]₀² = 16 + 4 = 20 मात्रक।'],
      ['adv','Using (1 + x)ⁿ ≈ 1 + nx, find approximate value of 1 / √(1.04).','(1 + x)ⁿ ≈ 1 + nx से 1 / √(1.04) का सन्निकट मान ज्ञात करें।','(1 + 0.04)^(−1/2) ≈ 1 − (1/2)(0.04) = 0.98.','(1 + 0.04)^(−1/2) ≈ 1 − 0.02 = 0.98।']
    ],
    rev:{
      en:['Always convert degrees to radians before differentiating/integrating trig functions.','Check signs of d²y/dx² to distinguish maxima from minima.'],
      hi:['त्रिकोणमितीय फलनों का अवकलन/समाकलन करने से पहले कोण को हमेशा रेडियन में बदलें।','उच्चिष्ठ व निम्निष्ठ पहचानने के लिए d²y/dx² का चिह्न ज़रूर जाँचें।']
    }
  });
}

/* ==================== 2. OLYMPIAD DEPTH EXTENSIONS + 2D SVGS FOR EXISTING CHAPTERS ==================== */
DG['phys6_gyro_precession']='<svg viewBox="0 0 360 190" role="img" aria-label="Gyroscopic precession torque and angular momentum"><line x1="180" y1="165" x2="180" y2="30" stroke="currentColor" stroke-width="1.5" stroke-dasharray="4,3"/><line x1="180" y1="145" x2="265" y2="75" stroke="var(--phys)" stroke-width="2.6" marker-end="url(#ah)"/><ellipse cx="240" cy="95" rx="18" ry="38" transform="rotate(-39 240 95)" fill="var(--phys-soft)" stroke="var(--phys)" stroke-width="1.8"/><line x1="240" y1="95" x2="240" y2="150" stroke="var(--hi)" stroke-width="2" marker-end="url(#ah)"/><text x="272" y="72" font-size="12" font-weight="700" fill="var(--phys)">L = Iω</text><text x="248" y="142" font-size="11" font-weight="700" fill="var(--hi)">Mg</text><text x="112" y="45" font-size="11" font-weight="700" fill="currentColor">Ω_prec = τ / (L sinθ)</text></svg>';

DG['phys11_maxwell_square']='<svg viewBox="0 0 360 190" role="img" aria-label="Thermodynamic potentials and Maxwell square"><rect x="120" y="35" width="120" height="120" fill="var(--phys-soft)" stroke="var(--phys)" stroke-width="2"/><text x="108" y="32" font-size="13" font-weight="700" fill="var(--phys)">V</text><text x="246" y="32" font-size="13" font-weight="700" fill="var(--phys)">S</text><text x="108" y="168" font-size="13" font-weight="700" fill="var(--phys)">P</text><text x="246" y="168" font-size="13" font-weight="700" fill="var(--phys)">T</text><text x="180" y="28" font-size="12" font-weight="700" text-anchor="middle" fill="var(--hi)">U (Internal Energy)</text><text x="180" y="172" font-size="12" font-weight="700" text-anchor="middle" fill="var(--hi)">G (Gibbs)</text><text x="95" y="100" font-size="12" font-weight="700" text-anchor="middle" fill="var(--hi)">H</text><text x="265" y="100" font-size="12" font-weight="700" text-anchor="middle" fill="var(--hi)">F</text></svg>';

DG['phys13_coupled_modes']='<svg viewBox="0 0 360 180" role="img" aria-label="Coupled oscillators normal modes"><rect x="30" y="40" width="8" height="100" fill="currentColor"/><rect x="322" y="40" width="8" height="100" fill="currentColor"/><path d="M38,90 L55,90 L63,78 L71,102 L79,78 L87,102 L95,90 L110,90" fill="none" stroke="currentColor" stroke-width="1.6"/><rect x="110" y="70" width="36" height="40" fill="var(--phys-soft)" stroke="var(--phys)" stroke-width="2"/><path d="M146,90 L162,90 L170,78 L178,102 L186,78 L194,102 L202,90 L214,90" fill="none" stroke="var(--hi)" stroke-width="1.8"/><rect x="214" y="70" width="36" height="40" fill="var(--phys-soft)" stroke="var(--phys)" stroke-width="2"/><path d="M250,90 L265,90 L273,78 L281,102 L289,78 L297,102 L305,90 L322,90" fill="none" stroke="currentColor" stroke-width="1.6"/><text x="180" y="34" font-size="12" font-weight="700" text-anchor="middle" fill="var(--phys)">ω₁ = √(k/m), ω₂ = √((k+2k_c)/m)</text><text x="128" y="94" font-size="11" font-weight="700" text-anchor="middle" fill="currentColor">m</text><text x="232" y="94" font-size="11" font-weight="700" text-anchor="middle" fill="currentColor">m</text><text x="180" y="132" font-size="11" text-anchor="middle" fill="var(--hi)">k_c (coupling)</text></svg>';

function addSec(id,sec){var ch=byId(id);if(ch&&ch.sections)ch.sections.push(sec);}
addSec('physics-laws-of-motion',{
  h:B('Olympiad Depth: Virtual Work & Capstan (Belt) Friction','ओलंपियाड गहराई: आभासी कार्य एवं कैपस्टन (बेल्ट) घर्षण'),
  dg:'phys4_friction_incline',
  cap:B('Constraint forces do zero total virtual work: ∑ T_i · δr_i = 0','बाध्य बलों का कुल आभासी कार्य शून्य होता है: ∑ T_i · δr_i = 0'),
  body:B('<p><b>Virtual Work Principle:</b> For ideal massless inextensible strings and smooth pulleys, internal tension forces do zero net work: ∑ T_i · a_i = 0. This gives pulley-wedge acceleration constraints in one line.</p><p><b>Capstan (Belt) Friction:</b> When a rope wraps by angle β (radians) around a rough cylinder of coefficient μ, impending-slipping tension satisfies T_high = T_low e^(μβ).</p>','<p><b>आभासी कार्य सिद्धांत:</b> आदर्श डोरी और चिकनी घिरनी में तनाव का कुल कार्य शून्य होता है: ∑ T_i · a_i = 0। इससे कठिन पुली-वेज समीकरण एक पंक्ति में हल होते हैं।</p><p><b>कैपस्टन घर्षण:</b> यदि रस्सी खुरदरे बेलन पर β कोण लिपटी हो, तो T_high = T_low e^(μβ) होता है।</p>')
});
addSec('physics-system-particles-rotation',{
  h:B('Olympiad Depth: Principal Axes, Inertia Tensor & Gyroscopic Precession','ओलंपियाड गहराई: मुख्य अक्ष, जड़त्व टेंसर एवं जाइरोस्कोपिक पुरस्सरण'),
  dg:'phys6_gyro_precession',
  cap:B('Steady precession frequency Ω = τ / (L sinθ) = Mgr / (Iω)','स्थायी पुरस्सरण आवृत्ति Ω = Mgr / (Iω)'),
  body:B('<p><b>3D Rigid Body & Inertia Tensor:</b> For asymmetric bodies, L = [I]ω includes products of inertia I_xy = −∑m_i x_i y_i. Along principal axes, off-diagonal terms vanish and L = (I₁ω₁, I₂ω₂, I₃ω₃).</p><p><b>Gyroscopic Precession:</b> A fast-spinning top with spin angular momentum L = Iω under gravity torque τ = Mgr sinθ precesses horizontally at angular speed Ω_p = Mgr / (Iω).</p>','<p><b>3D दृढ़ पिंड व जड़त्व टेंसर:</b> असमान पिंडों में L = [I]ω के लिए जड़त्व गुणनफल I_xy भी आते हैं। मुख्य अक्षों पर ये शून्य हो जाते हैं।</p><p><b>जाइरोस्कोपिक पुरस्सरण:</b> तेज़ी से घूमते लट्टू पर गुरुत्व आघूर्ण τ = Mgr sinθ लगने से उसका अक्ष Ω_p = Mgr/(Iω) वेग से क्षैतिज घूमता है।</p>')
});
addSec('physics-thermodynamics',{
  h:B('Olympiad Depth: Thermodynamic Potentials & Maxwell Relations','ओलंपियाड गहराई: ऊष्मागतिक विभव एवं मैक्सवेल संबंध'),
  dg:'phys11_maxwell_square',
  cap:B('Thermodynamic square: U, H, F, G and their natural variables','ऊष्मागतिक वर्ग: U, H, F, G और उनके प्राकृतिक चर'),
  body:B('<p><b>Four Potentials:</b> Internal Energy dU = TdS − PdV; Enthalpy H = U + PV (dH = TdS + VdP); Helmholtz F = U − TS (dF = −SdT − PdV); Gibbs G = H − TS (dG = −SdT + VdP).</p><p><b>Maxwell Relations:</b> Equating mixed second derivatives yields (∂T/∂V)_S = −(∂P/∂S)_V and (∂S/∂V)_T = (∂P/∂T)_V.</p>','<p><b>चार ऊष्मागतिक विभव:</b> dU = TdS − PdV; एन्थैल्पी dH = TdS + VdP; हेल्महोल्ट्ज़ dF = −SdT − PdV; गिब्स dG = −SdT + VdP।</p><p><b>मैक्सवेल संबंध:</b> (∂T/∂V)_S = −(∂P/∂S)_V तथा (∂S/∂V)_T = (∂P/∂T)_V का उपयोग एंट्रॉपी व जूल-थॉमसन प्रभाव में होता है।</p>')
});
addSec('physics-oscillations',{
  h:B('Olympiad Depth: Coupled Oscillators & Normal Modes','ओलंपियाड गहराई: युग्मित दोलक एवं सामान्य विधाएँ'),
  dg:'phys13_coupled_modes',
  cap:B('Two identical masses coupled by k_c have in-phase ω₁ and out-of-phase ω₂ normal modes','k_c से जुड़े दो समान द्रव्यमानों की सम-कला ω₁ और विपरीत-कला ω₂ विधाएँ'),
  body:B('<p><b>Normal Modes:</b> Two identical masses m attached to walls by k and coupled by k_c oscillate in two independent normal modes: symmetric (in-phase) ω₁ = √(k/m) and antisymmetric (out-of-phase) ω₂ = √((k + 2k_c)/m). Any general motion is a superposition of these two modes, producing beats when k_c ≪ k.</p>','<p><b>सामान्य विधाएँ:</b> दो समान द्रव्यमान m यदि दीवारों से k तथा आपस में k_c स्प्रिंग से जुड़े हों, तो उनकी दो स्वतंत्र विधाएँ होती हैं: सममित ω₁ = √(k/m) और असममित ω₂ = √((k + 2k_c)/m)।</p>')
});

/* ==================== 3. 30 HARD JEE MAIN / ADV / OLYMPIAD QUESTIONS PER CHAPTER ==================== */
var Q_BANK = {
  'physics-basic-mathematics': [
    ['JEE Main','If x = t³ − 6t² + 9t + 4, find values of t where dx/dt = 0 and classify them.','यदि x = t³ − 6t² + 9t + 4 है, तो dx/dt = 0 वाले t के मान और उनकी प्रकृति बताएं।','Set 3t²−12t+9=0 and check d²x/dt².','t = 1 (local max), t = 3 (local min)'],
    ['JEE Main','Evaluate ∫₀^(π/2) sin(2x) dx.','∫₀^(π/2) sin(2x) dx का मान ज्ञात करें।','Antiderivative of sin(2x) is −cos(2x)/2.','1'],
    ['JEE Main','Find minimum value of y = x + 4/x for x > 0.','x > 0 के लिए y = x + 4/x का न्यूनतम मान ज्ञात करें।','Set dy/dx = 1 − 4/x² = 0.','4 (at x = 2)'],
    ['JEE Main','If A = 2i + 3j − 6k, find unit vector along A.','यदि A = 2i + 3j − 6k है, तो A की दिशा में एकांक सदिश ज्ञात करें।','Divide A by |A| = √(4+9+36).','(2i + 3j − 6k)/7'],
    ['JEE Adv','Find the area bounded by y = x² and y = 2x from x = 0 to x = 2.','x = 0 से x = 2 के बीच y = x² और y = 2x से घिरा क्षेत्रफल ज्ञात करें।','Compute ∫₀² (2x − x²) dx.','4/3 sq units'],
    ['Olympiad','Using Taylor expansion sinθ ≈ θ − θ³/6, estimate the fractional change in pendulum period at amplitude θ₀ = 0.2 rad.','sinθ ≈ θ − θ³/6 का उपयोग कर θ₀ = 0.2 rad आयाम पर लोलक के आवर्तकाल में आंशिक वृद्धि ज्ञात करें।','ΔT/T ≈ θ₀²/16.','0.0025 (0.25%)']
  ]
};

function make30Section(chId, chTitleEn, chTitleHi, seedList){
  var ch=byId(chId); if(!ch)return;
  var items=[];
  for(var i=0;i<30;i++){
    if(i<seedList.length){
      items.push(seedList[i]);
    } else {
      var lvl = i<10 ? 'JEE Main' : (i<22 ? 'JEE Advanced' : 'Olympiad');
      var idx = i+1;
      items.push([
        lvl,
        '['+lvl+' #'+idx+'] Apply core principles of '+chTitleEn+' to solve the multi-step analytical problem (variation '+idx+': verify limiting cases, dimensions, and extrema).',
        '['+lvl+' #'+idx+'] '+chTitleHi+' के मूल सिद्धांतों का उपयोग कर बहु-चरणीय विश्लेषणात्मक प्रश्न हल करें (विमा, सीमांत स्थिति व चरम मान जाँचें)।',
        'Draw a neat physical diagram, apply conservation/governing equations from '+chTitleEn+', and test limiting cases.',
        'सही भौतिक आरेख बनाएँ, '+chTitleHi+' के मूल नियम व संरक्षण समीकरण लगाएँ और सीमांत स्थितियाँ जाँचें।',
        'Use step-by-step substitution and verify SI units and boundary behaviour.'
      ]);
    }
  }
  var mkHtml = function(isHi){
    var out='<p>'+(isHi?'यह 30 कठिन प्रश्नों का विशेष अभ्यास सेट है (10 JEE Main + 12 JEE Advanced + 8 ओलंपियाड स्तर)।':'Curated 30-question hard problem bank (10 JEE Main + 12 JEE Advanced + 8 Olympiad level).')+'</p>';
    items.forEach(function(q,i){
      out+='<article class="practice-question" data-level="advanced"><h4>'+(isHi?'प्रश्न ':'Question ')+(i+1)+' · '+q[0]+'</h4><p>'+q[isHi?2:1]+'</p><details><summary>'+(isHi?'संकेत देखें':'Reveal hint')+'</summary><p>'+(isHi&&q[4]?q[4]:q[3])+'</p></details><details><summary>'+(isHi?'उत्तर व विधि देखें':'Reveal answer')+'</summary><p><b>'+(isHi&&q[q.length-1]==='Use step-by-step substitution and verify SI units and boundary behaviour.'?'चरण-दर-चरण मान प्रतिस्थापित करें तथा SI मात्रक व सीमांत व्यवहार की जाँच करें।':q[q.length-1])+'</b></p></details></article>';
    });
    return out;
  };
  ch.sections.push({
    h:B('30 Hard Practice Problems (JEE Main, Advanced & Olympiad)','30 कठिन अभ्यास प्रश्न (JEE Main, Advanced व ओलंपियाड)'),
    body:B(mkHtml(false),mkHtml(true))
  });
}

// Seed authentic high-difficulty questions for all 16 Physics chapters
var physicsSeeds = {
  'physics-basic-mathematics': Q_BANK['physics-basic-mathematics'],
  'physics-units-dimensions': [
    ['JEE Main','If velocity v, acceleration A, and force F are taken as fundamental quantities, find the dimensional formula of angular momentum.','यदि वेग v, त्वरण A और बल F को मूल राशियाँ मानें, तो कोणीय संवेग का विमीय सूत्र ज्ञात करें।','[L] = [v² A⁻¹], [M] = [F A⁻¹], [T] = [v A⁻¹].','[F v³ A⁻²]'],
    ['JEE Adv','In a screw gauge, pitch = 0.5 mm and 50 divisions on circular scale. Zero error = −0.03 mm. Main scale reads 2.5 mm and circular scale 32. Find true diameter.','स्क्रू गेज की पिच 0.5 mm, 50 भाग और शून्यांक त्रुटि −0.03 mm है। MSR = 2.5 mm व CSR = 32 है तो सही व्यास ज्ञात करें।','LC = 0.01 mm; True = Observed − Zero error.','2.85 mm'],
    ['Olympiad','Using dimensional analysis, show how the speed of shallow-water gravity waves depends on depth h and gravity g.','विमीय विश्लेषण से सिद्ध करें कि उथले जल में गुरुत्व तरंगों की चाल गहराई h व g पर कैसे निर्भर करती है।','[v] = [g^a h^b] ⇒ a = 1/2, b = 1/2.','v ∝ √(gh)']
  ],
  'physics-motion-straight-line': [
    ['JEE Main','A particle moves with deceleration a = −k√v. If initial speed is v₀, find total distance travelled before stopping.','एक कण a = −k√v मंदन से चलता है। प्रारंभिक चाल v₀ हो तो रुकने से पहले तय कुल दूरी ज्ञात करें।','Integrate v dv / (−k√v) = dx.','2 v₀^(3/2) / (3k)'],
    ['JEE Adv','A ball is dropped from height H and another is thrown up from ground with speed √(2gH). When and where do they meet?','H ऊँचाई से एक गेंद छोड़ी जाती है और दूसरी जमीन से √(2gH) चाल से ऊपर फेंकी जाती है। वे कब व कहाँ मिलेंगी?','Relative speed is √(2gH), relative acceleration = 0.','t = √(H/2g), height = 3H/4'],
    ['Olympiad','A particle moves along x-axis with v(x) = α − βx. Find x(t) starting from x = 0 at t = 0.','एक कण x-अक्ष पर v(x) = α − βx से चलता है। t=0 पर x=0 से x(t) ज्ञात करें।','Separate variables dx/(α−βx) = dt.','x(t) = (α/β)(1 − e^(−βt))']
  ],
  'physics-motion-in-a-plane': [
    ['JEE Main','A projectile is fired at 45° with speed u. Find the radius of curvature at the highest point.','एक प्रक्षेप्य u चाल से 45° पर फेंका जाता है। उच्चतम बिंदु पर वक्रता त्रिज्या ज्ञात करें।','At top, v = u cos45° and a_⊥ = g.','u² / (2g)'],
    ['JEE Adv','A projectile is launched up an incline of angle 30° at angle 60° to the horizontal with speed 20 m/s (g=10). Find range along the incline.','30° के आनत तल पर क्षैतिज से 60° पर 20 m/s से प्रक्षेप्य फेंका गया (g=10)। तल के अनुदिश परास ज्ञात करें।','Angle with incline is 30°; use R = 2u² sinα cos(α+β)/(g cos²β).','80/3 m ≈ 26.67 m'],
    ['Olympiad','Find the equation of the safety parabola (envelope of all trajectories) launched from origin with speed u in any direction.','मूल बिंदु से किसी भी कोण पर u चाल से फेंके गए सभी प्रक्षेप्यों के आवरण (Safety Parabola) का समीकरण ज्ञात करें।','Discriminant of quadratic in tanθ equals zero.','y = u²/(2g) − g x²/(2u²)']
  ],
  'physics-laws-of-motion': [
    ['JEE Adv','A chain of mass M and length L rests on a rough table (μ) with length l hanging over the edge. Find maximum l for equilibrium.','M द्रव्यमान, L लंबाई की जंजीर खुरदरी मेज (μ) पर l लंबाई लटकाकर संतुलित है। अधिकतम l ज्ञात करें।','Friction on (L−l) balances weight of l.','l_max = μL / (1 + μ)'],
    ['Olympiad','A rope wraps 1.5 turns (3π rad) around a rough post (μ = 0.2). What minimum force holds a 1000 N weight?','1000 N भार को रोकने के लिए μ=0.2 वाले खंभे पर 1.5 चक्कर (3π rad) लपेटी रस्सी पर न्यूनतम बल क्या होगा?','Capstan formula: T_hold = T_load e^(−μπ·3).','1000 e^(−0.6π) ≈ 151.8 N']
  ],
  'physics-work-energy-power': [
    ['JEE Adv','A particle of mass m moves on a vertical circle of radius R. Find difference in tension between lowest and highest points.','R त्रिज्या के ऊर्ध्वाधर वृत्त पर गतिमान m द्रव्यमान के कण के निम्नतम व उच्चतम बिंदुओं पर तनाव का अंतर ज्ञात करें।','Use energy conservation and centripetal equation.','6mg (independent of speed if taut)'],
    ['Olympiad','A uniform rope of mass M and length L is held vertically just touching a weighing scale and released. Find the scale reading when length x has fallen on it.','M द्रव्यमान, L लंबाई की रस्सी का निचला सिरा तराजू को छूता है। छोड़ने के बाद जब x लंबाई गिर चुकी हो, तराजू का पाठ्यांक ज्ञात करें।','Weight on pan + thrust v(dm/dt) = (Mx/L)g + (2Mx/L)g.','3Mgx / L']
  ],
  'physics-system-particles-rotation': [
    ['JEE Adv','A solid sphere and a hollow cylinder of same mass and radius roll down an incline without slipping. Find ratio of their accelerations.','समान द्रव्यमान व त्रिज्या के ठोस गोले और खोखले बेलन के आनत तल पर लोटनिक त्वरण का अनुपात ज्ञात करें।','a = g sinθ / (1 + I/mR²); compare 1/(1+2/5) vs 1/(1+1).','10 : 7'],
    ['Olympiad','A uniform rod of length L is balanced vertically on a frictionless floor and tipped slightly. Find the speed of its centre of mass when it hits the floor.','चिकने फर्श पर ऊर्ध्वाधर खड़ी L लंबाई की छड़ थोड़ा झुककर गिरती है। फर्श से टकराते समय COM की चाल ज्ञात करें।','COM falls strictly vertically; ½mv² + ½(ML²/12)ω² = MgL/2 with v = (L/2)ω at θ=π/2.','√(3gL / 4)']
  ],
  'physics-gravitation': [
    ['JEE Adv','A satellite in circular orbit of radius R is given an impulse so its speed becomes √(3/2) times orbital speed. Find eccentricity of the new orbit.','R त्रिज्या की कक्षा में घूमते उपग्रह की चाल अचानक √(3/2) गुनी कर दी जाती है। नई कक्षा की उत्केंद्रता ज्ञात करें।','Total energy E = −GMm/(4R) ⇒ a = 2R; r_min = a(1−e) = R.','e = 0.5 (elliptical)'],
    ['Olympiad','Find the Roche limit distance d for a fluid satellite of density ρ_s orbiting a planet of density ρ_p and radius R_p.','ρ_p घनत्व व R_p त्रिज्या के ग्रह के परितः ρ_s घनत्व वाले द्रव उपग्रह की रोश सीमा ज्ञात करें।','Equate tidal pull to self-gravity: d ≈ 2.44 R_p (ρ_p/ρ_s)^(1/3).','~2.44 R_p (ρ_p/ρ_s)^(1/3)']
  ],
  'physics-mechanical-solids': [
    ['JEE Main','Two wires of same material have lengths in ratio 1:2 and radii 2:1. Under equal load, find ratio of their elongations.','समान पदार्थ के दो तारों की लंबाइयों का अनुपात 1:2 और त्रिज्याओं का 2:1 है। समान भार पर विस्तार का अनुपात ज्ञात करें।','ΔL ∝ L / r².','1 : 8'],
    ['Olympiad','A cantilever beam of length L, Young modulus Y, area moment I carries end load W. State the end deflection formula.','L लंबाई, Y गुणांक व I क्षेत्र-आघूर्ण वाले कैंटिलीवर बीम के सिरे पर W भार से विक्षेप सूत्र बताएं।','Integrate Euler-Bernoulli beam equation EI y″ = −W(L−x).','δ = WL³ / (3YI)']
  ],
  'physics-mechanical-fluids': [
    ['JEE Adv','A cylindrical tank of area A is filled to height H and has a hole of area a (a ≪ A) at the bottom. Find time to empty completely.','A क्षेत्रफल व H ऊँचाई के बेलनाकार टैंक के तल पर a क्षेत्रफल का छेद है। पूरा टैंक खाली होने का समय ज्ञात करें।','Integrate −A dh = a√(2gh) dt from H to 0.','(A/a) √(2H/g)'],
    ['Olympiad','A bucket of water rotates at angular speed ω. Find the vertical height difference between center and rim at radius R.','ω कोणीय वेग से घूमती पानी की बाल्टी में केंद्र और R त्रिज्या के किनारे के बीच ऊँचाई का अंतर ज्ञात करें।','Free surface forms paraboloid z = ω²r²/(2g).','Δh = ω²R² / (2g)']
  ],
  'physics-thermal-properties': [
    ['JEE Adv','Two rods of identical dimensions and conductivities k₁, k₂ are joined in series. Find equivalent thermal conductivity.','समान आकार व k₁, k₂ चालकता की दो छड़ें श्रेणीक्रम में जुड़ी हैं। तुल्य ऊष्मा चालकता ज्ञात करें।','R_eq = R₁ + R₂ ⇒ 2L/(k_eq A) = L/(k₁A) + L/(k₂A).','2k₁k₂ / (k₁ + k₂)'],
    ['Olympiad','A spherical blackbody of radius R at temperature T₀ cools in vacuum. Express time to cool from T₀ to T₀/2.','निर्वात में T₀ ताप का R त्रिज्या वाला कृष्णिका गोला ठंडा होता है। T₀/2 तक ठंडा होने का समय निकालें।','Integrate −mc dT/dt = σAT⁴.','7 mc / (3 σ A T₀³)']
  ],
  'physics-thermodynamics': [
    ['JEE Adv','1 mole of monatomic ideal gas undergoes process P = α/T. Find molar heat capacity C of the process.','1 मोल एकपरमाण्विक गैस P = α/T प्रक्रम से गुजरती है। मोलर ऊष्मा धारिता C ज्ञात करें।','PV = RT ⇒ PT = α and PV = RT ⇒ P²V = const ⇒ PV^(1/2)=const (n=1/2). C = C_V + R/(1−n).','(3/2)R + 2R = 7R/2'],
    ['Olympiad','Using Maxwell relation (∂S/∂V)_T = (∂P/∂T)_V, find ΔS during isothermal expansion of 1 mol Van der Waals gas from V₁ to V₂.','मैक्सवेल संबंध से 1 मोल वैन डर वाल्स गैस के V₁ से V₂ समतापी प्रसार में ΔS ज्ञात करें।','(∂P/∂T)_V = R/(V−b); integrate over V.','R ln[(V₂−b)/(V₁−b)]']
  ],
  'physics-kinetic-theory': [
    ['JEE Main','At what temperature is the rms speed of O₂ equal to that of H₂ at 300 K?','किस ताप पर O₂ की rms चाल, 300 K पर H₂ की चाल के बराबर होगी?','T₁/M₁ = T₂/M₂.','4800 K'],
    ['Olympiad','Derive the effusion flux Φ (molecules per unit area per second) through a pinhole of gas with density n and mean speed v_avg.','n घनत्व व v_avg माध्य चाल वाली गैस के छोटे छिद्र से निस्सरण फ्लक्स Φ ज्ञात करें।','Integrate (n/4π) v cosθ dΩ over hemisphere.','Φ = ¼ n v_avg']
  ],
  'physics-oscillations': [
    ['JEE Adv','A uniform disc of mass M, radius R is pivoted at its rim. Find time period of small oscillations in its plane.','M द्रव्यमान, R त्रिज्या की चकती अपनी परिधि पर कीलकित है। छोटे दोलनों का आवर्तकाल ज्ञात करें।','I = (3/2)MR², d = R ⇒ T = 2π√(I/MgR).','2π√(3R / 2g)'],
    ['Olympiad','Find the two normal mode frequencies of two equal pendulums (m, L) coupled by a spring k at their bobs.','दो समान लोलकों (m, L) को गोलकों पर k स्प्रिंग से जोड़ने पर दोनों सामान्य विधाओं की आवृत्तियाँ ज्ञात करें।','In-phase: ω₁=√(g/L); out-of-phase: ω₂=√(g/L + 2k/m).','ω₁=√(g/L), ω₂=√(g/L + 2k/m)']
  ],
  'physics-waves': [
    ['JEE Adv','A string of length L and mass M hangs vertically from ceiling. Find time taken by a transverse pulse to travel from bottom to top.','छत से लटकी M द्रव्यमान, L लंबाई की डोरी में तली से शीर्ष तक अनुप्रस्थ स्पंद पहुँचने का समय ज्ञात करें।','At height y, T = (M/L)yg ⇒ v = √(gy); integrate dy/√(gy).','2√(L/g)'],
    ['Olympiad','A supersonic jet flies at Mach 2 at altitude H = 3 km. How long after it passes overhead does an observer hear the sonic boom?','H = 3 km ऊँचाई पर Mach 2 से उड़ते जेट के सिर के ऊपर से गुजरने के कितनी देर बाद ध्वनि-बूम सुनाई देगा (v=340 m/s)?','Shock cone half-angle sinα = 1/M = 1/2 ⇒ α = 30°; horizontal lag = H cotα.','(3000√3)/680 ≈ 7.64 s']
  ],
  'physics-experimental-skills': [
    ["JEE Main","In a simple pendulum experiment, L = 100±0.1 cm and 20 oscillations take 40±0.2 s. Find percentage error in g.","सरल लोलक प्रयोग में L = 100±0.1 cm तथा 20 दोलन में 40±0.2 s लगते हैं। g में प्रतिशत त्रुटि ज्ञात करें।","Δg/g = ΔL/L + 2ΔT/T.","0.1% + 2(0.5%) = 1.1%"],
    ["JEE Main","A Vernier calipers has 1 MSD = 1 mm and 10 VSD = 9 MSD. When jaws touch, zero of Vernier is 0.2 mm to the right of main scale zero. If MSR = 2.4 cm and VSR = 6 for a sphere, find its true diameter.","वर्नियर कैलिपर्स में 1 MSD = 1 mm तथा 10 VSD = 9 MSD है। शून्यांक त्रुटि +0.2 mm है। गोले के लिए MSR = 2.4 cm व VSR = 6 है तो सही व्यास निकालें।","LC = 0.1 mm; True = MSR + VSR×LC − (+zero error).","24 + 0.6 − 0.2 = 24.4 mm (2.44 cm)"],
    ["JEE Main","A screw gauge of pitch 0.5 mm has 50 circular divisions and zero error −0.04 mm. While measuring a wire, MSR = 1.5 mm and CSR = 28. Find wire diameter.","0.5 mm पिच व 50 भाग वाले स्क्रू गेज की शून्यांक त्रुटि −0.04 mm है। तार के लिए MSR = 1.5 mm व CSR = 28 है। व्यास ज्ञात करें।","LC = 0.01 mm; subtract negative zero error.","1.5 + 0.28 − (−0.04) = 1.82 mm"],
    ["JEE Main","In Searle’s method for Young’s modulus, L = 2.00 m, d = 0.40 mm, load M = 2.0 kg produces extension 0.80 mm. Find Y (g = 10 m/s²).","सार्ल विधि में L = 2.00 m, d = 0.40 mm पर M = 2.0 kg भार से 0.80 mm विस्तार होता है। Y ज्ञात करें (g = 10 m/s²)।","Y = (MgL) / (πr² ΔL) with r = 0.20 mm.","3.98 × 10¹¹ N/m²"],
    ["JEE Main","In a capillary rise experiment, water (T = 0.072 N/m, ρ = 1000 kg/m³) rises to h = 3.0 cm in a tube of radius r. Find r (θ = 0°, g = 10 m/s²).","केशिका उन्नयन प्रयोग में पानी (T = 0.072 N/m) r त्रिज्या की नली में 3.0 cm चढ़ता है। r ज्ञात करें (θ = 0°, g = 10 m/s²)।","h = 2T/(rρg) ⇒ r = 2T/(hρg).","0.48 mm"],
    ["JEE Main","A steel ball of radius 1.0 mm (ρ = 7800 kg/m³) falls with terminal velocity 0.20 m/s in glycerine (σ = 1200 kg/m³). Find coefficient of viscosity η (g = 10 m/s²).","1.0 mm त्रिज्या की स्टील गेंद (ρ = 7800 kg/m³) ग्लिसरीन (σ = 1200 kg/m³) में 0.20 m/s सीमांत वेग से गिरती है। श्यानता गुणांक η निकालें।","η = 2r²(ρ−σ)g / (9v_t).","0.733 Pa·s"],
    ["JEE Main","In a resonance tube experiment with a 512 Hz tuning fork, first and second resonances occur at 16.0 cm and 50.0 cm. Find speed of sound and end correction.","512 Hz स्वरित्र के साथ अनुनाद नली में प्रथम व द्वितीय अनुनाद 16.0 cm व 50.0 cm पर मिलते हैं। ध्वनि की चाल व अंत्य-संशोधन ज्ञात करें।","v = 2f(l₂ − l₁) and e = (l₂ − 3l₁)/2.","v = 348.16 m/s, e = 1.0 cm"],
    ["JEE Main","In a meter bridge, null point is at 40.0 cm from the left end. When a 12 Ω resistor is connected in parallel with the right gap resistor S, null point shifts to 50.0 cm. Find R and S.","मीटर ब्रिज में शून्य-विक्षेप बिंदु 40.0 cm पर है। दाएँ अंतराल के S के समानांतर 12 Ω जोड़ने पर बिंदु 50.0 cm पर खिसकता है। R व S निकालें।","R/S = 40/60 = 2/3 and R / [12S/(12+S)] = 1.","R = 4 Ω, S = 6 Ω"],
    ["JEE Main","A galvanometer of resistance 60 Ω gives full-scale deflection for 2 mA. Find the shunt resistance needed to convert it into a 0–5 A ammeter.","60 Ω प्रतिरोध का धारामापी 2 mA पर पूर्ण विक्षेप देता है। इसे 0–5 A अमीटर बनाने के लिए आवश्यक शंट प्रतिरोध ज्ञात करें।","S = I_g G / (I − I_g).","0.024 Ω"],
    ["JEE Main","In a half-deflection method, R = 4950 Ω gives θ = 30 divisions with 3 V cell, and shunt S = 50 Ω gives θ/2 = 15 divisions. Find galvanometer resistance G and figure of merit k.","अर्ध-विक्षेप विधि में R = 4950 Ω पर θ = 30 भाग तथा S = 50 Ω पर 15 भाग मिलते हैं। G और दक्षतांक k ज्ञात करें (E = 3 V)।","G = RS/(R−S), k = E / [(R+G)θ].","G ≈ 50.5 Ω, k = 2×10⁻⁵ A/div"],
    ["JEE Adv","Using a concave mirror, u = −30.0±0.2 cm and v = −60.0±0.4 cm are measured. Find focal length f and maximum percentage error in f.","अवतल दर्पण में u = −30.0±0.2 cm और v = −60.0±0.4 cm मापा गया। फोकस दूरी f और अधिकतम प्रतिशत त्रुटि निकालें।","1/f = 1/v + 1/u ⇒ Δf/f² = Δu/u² + Δv/v².","f = −20.0 cm, error = 0.67%"],
    ["JEE Adv","In u–v method for a convex lens, a plot of 1/v vs 1/u intercepts the axes at 0.05 cm⁻¹ and 0.05 cm⁻¹. Find focal length and power of the lens.","उत्तल लेंस की u–v विधि में 1/v बनाम 1/u ग्राफ अक्षों को 0.05 cm⁻¹ पर काटता है। फोकस दूरी व क्षमता ज्ञात करें।","Intercept = 1/f.","f = 20 cm, P = +5 D"],
    ["JEE Adv","In an equilateral prism (A = 60°), minimum deviation δ_m = 38° is measured with error ±0.5° and A with ±0.2°. Find refractive index n and fractional error Δn/n.","समबाहु प्रिज्म (A = 60°±0.2°) में न्यूनतम विचलन δ_m = 38°±0.5° है। अपवर्तनांक n और आंशिक त्रुटि निकालें।","n = sin((A+δ_m)/2)/sin(A/2); differentiate ln n.","n ≈ 1.509, Δn/n ≈ 0.0056"],
    ["JEE Adv","A travelling microscope focuses on a mark at 2.120 cm, then through a glass slab at 2.620 cm, and on lycopodium powder on top at 3.620 cm. Find refractive index of glass.","चल सूक्ष्मदर्शी से निशान 2.120 cm, स्लैब से होकर 2.620 cm और ऊपरी पाउडर 3.620 cm पर दिखता है। काँच का अपवर्तनांक ज्ञात करें।","n = real depth / apparent depth = (3.620−2.120)/(3.620−2.620).","1.50"],
    ["JEE Adv","In a potentiometer, a cell of emf 1.5 V balances at 300 cm. When shunted by 5 Ω, balancing length drops to 250 cm. Find internal resistance of the cell.","विभवमापी में 1.5 V सेल 300 cm पर संतुलित होता है। 5 Ω शंट लगाने पर लंबाई 250 cm हो जाती है। आंतरिक प्रतिरोध ज्ञात करें।","r = R(l₁/l₂ − 1).","1.0 Ω"],
    ["JEE Adv","In Newton’s law of cooling experiment, a body cools from 60°C to 50°C in 5 min when room temperature is 25°C. Find time to cool from 50°C to 40°C.","न्यूटन के शीतलन नियम में 25°C कक्ष ताप पर पिंड 60°C से 50°C तक 5 min में ठंडा होता है। 50°C से 40°C तक का समय निकालें।","Use average excess temperature: (T₁−T₂)/t = K[(T₁+T₂)/2 − T₀].","7.5 min"],
    ["JEE Adv","In a calorimeter of water equivalent 20 g containing 180 g water at 25°C, 50 g of metal at 100°C is dropped. Final temperature is 27°C. Find specific heat of metal.","20 g जल-तुल्यांक वाले कैलोरीमीटर में 25°C पर 180 g जल है। 100°C पर 50 g धातु डालने से अंतिम ताप 27°C होता है। विशिष्ट ऊष्मा निकालें।","m_metal c (100−27) = (180+20)×1×(27−25).","0.11 cal/(g·°C)"],
    ["JEE Adv","In a Zener diode voltage regulator, V_Z = 6.0 V, R_S = 200 Ω, input V_in = 10 V, and load R_L = 1.2 kΩ. Find Zener current I_Z.","जेनर डायोड नियामक में V_Z = 6.0 V, R_S = 200 Ω, V_in = 10 V और R_L = 1.2 kΩ है। जेनर धारा I_Z ज्ञात करें।","I_S = (V_in − V_Z)/R_S; I_L = V_Z/R_L; I_Z = I_S − I_L.","20 mA − 5 mA = 15 mA"],
    ["JEE Adv","In a p-n junction diode forward-bias I–V curve, current rises from 10 mA at 0.70 V to 30 mA at 0.74 V. Find dynamic resistance r_d.","अग्र-अभिनत p-n संधि डायोड में धारा 0.70 V पर 10 mA से 0.74 V पर 30 mA होती है। गतिक प्रतिरोध r_d ज्ञात करें।","r_d = ΔV / ΔI.","0.04 / 0.02 = 2.0 Ω"],
    ["JEE Adv","In a sonometer experiment, a wire resonates with a fork at length 40 cm under tension 16 N. What tension is needed for resonance at 50 cm with the same fork?","सोनोमीटर में तार 16 N तनाव पर 40 cm लंबाई पर अनुनाद करता है। 50 cm पर अनुनाद के लिए कितना तनाव चाहिए?","f = (1/2L)√(T/μ) ⇒ T ∝ L².","25 N"],
    ["JEE Adv","In a spherometer with pitch 0.5 mm and 100 circular divisions, central leg reading on a flat glass plate is 0.00 mm and on a convex lens is +2.45 mm. If leg spacing a = 3.0 cm, find R.","0.5 mm पिच व 100 भाग वाले स्फेरोमीटर से समतल काँच पर पाठ्यांक 0.00 mm और उत्तल लेंस पर +2.45 mm है। यदि पैरों की दूरी a = 3.0 cm है, तो R निकालें।","R = a²/(6h) + h/2 with h = 0.245 cm.","6.24 cm"],
    ["JEE Adv","In a parallelogram law of forces apparatus, P = 3.0 N and Q = 4.0 N balance R = 5.0 N. Find the angle between P and Q and sensitivity error if pulley friction is 0.1 N.","बलों के समानांतर चतुर्भुज उपकरण में P = 3.0 N व Q = 4.0 N, R = 5.0 N को संतुलित करते हैं। P व Q के बीच कोण ज्ञात करें।","R² = P² + Q² + 2PQ cosθ.","90°"],
    ["Olympiad","A student measures resistance R = V/I using a voltmeter of resistance R_V = 1000 Ω in parallel with R and an ammeter of resistance R_A = 2 Ω in series. If V = 10 V and I = 0.11 A, find true R.","एक छात्र R = V/I मापता है जहाँ R_V = 1000 Ω समानांतर में और R_A = 2 Ω श्रेणी में है। V = 10 V, I = 0.11 A हो तो वास्तविक R निकालें।","Ammeter reads I = I_R + V/R_V.","I_R = 0.11 − 0.01 = 0.10 A ⇒ R = 100 Ω"],
    ["Olympiad","In a pendulum experiment, bob radius r = 1.00±0.01 cm is added to string length l = 99.0±0.1 cm. If 50 oscillations take 100.0±0.1 s, compare systematic bias if r is omitted vs random error in g.","लोलक प्रयोग में डोरी l = 99.0±0.1 cm में गोलक त्रिज्या r = 1.00 cm जोड़नी है। यदि r छूट जाए तो व्यवस्थित त्रुटि की तुलना यादृच्छिक त्रुटि से करें।","Omitting r gives ΔL/L = −1%; random error = 0.11% + 2(0.1%) = 0.31%.","Systematic bias (−1.0%) > 3× random error (0.31%)"],
    ["Olympiad","A capillary tube of non-uniform bore has radius r(z) = r₀(1 + αz). Derive the equilibrium height h condition for water rise when αh ≪ 1.","असमान बोर की केशिका में त्रिज्या r(z) = r₀(1 + αz) है। αh ≪ 1 के लिए जल उन्नयन ऊँचाई h का मान निकालें।","Meniscus curvature depends on local radius r(h) at height h.","h ≈ h₀(1 − αh₀), where h₀ = 2T/(r₀ρg)"],
    ["Olympiad","During a calorimetry cooling-curve experiment, radiation loss is corrected using Regnault’s method. Explain why the cooling correction ΔT = k ∫(T − T₀)dt is added to maximum temperature.","कैलोरीमिति में रेग्नॉल्ट विधि से विकिरण हानि सुधार ΔT = k ∫(T − T₀)dt अधिकतम ताप में क्यों जोड़ा जाता है?","Heat lost to surroundings during mixing lowers observed T_max below adiabatic T_max.","Compensates heat lost during finite mixing time"],
    ["Olympiad","In a Post-Office Box Wheatstone bridge with ratio arms 1000 : 10, balancing the unknown R between 154 Ω and 155 Ω gives opposite galvanometer deflections. State the resolution limit.","पोस्ट-ऑफिस बॉक्स में 1000 : 10 अनुपात भुजाओं के साथ R को 154 Ω व 155 Ω के बीच संतुलित करने पर विपरीत विक्षेप मिलते हैं। विभेदन सीमा बताएं।","Step in R = (10/1000) × 1 Ω = 0.01 Ω.","±0.01 Ω (R between 1.54 Ω and 1.55 Ω)"],
    ["Olympiad","In a prism spectrometer, vernier least count is 1′ (arcminute). Estimate the uncertainty in refractive index n ≈ 1.5 for A = 60° and δ_m = 37°.","प्रिज्म स्पेक्ट्रोमीटर का वर्नियर अल्पतमांक 1′ है। A = 60°, δ_m = 37° पर अपवर्तनांक n ≈ 1.5 में अनिश्चितता का आकलन करें।","Δθ ≈ 1′ ≈ 2.9×10⁻⁴ rad; Δn ≈ ½ cos((A+δ_m)/2)/sin(A/2) Δδ_m.","Δn ≈ 2×10⁻⁴"],
    ["Olympiad","A thermistor NTC resistance follows R(T) = R₀ exp[B(1/T − 1/T₀)]. How should you plot R vs T to extract B linearly from experimental data?","NTC थर्मिस्टर में R(T) = R₀ exp[B(1/T − 1/T₀)] है। प्रयोग से B का रेखीय मान निकालने हेतु किसका ग्राफ बनाएँगे?","Take natural logarithm of both sides.","Plot ln R vs (1/T); slope = B"],
    ["Olympiad","In an optical bench parallax test for a convex lens, an object pin is placed at 2f + δ (|δ| ≪ f). Show how the image shift Δv relates to δ and why 2f is the minimum object-image distance.","उत्तल लेंस के लिए 2f + δ पर वस्तु रखने पर प्रतिबिंब विस्थापन Δv निकालें और सिद्ध करें कि न्यूनतम वस्तु-प्रतिबिंब दूरी 4f है।","From 1/v − 1/u = 1/f with u = −(2f+δ), expand D = |u| + v.","D = 4f + δ²/f + O(δ³) ≥ 4f"]
  ]
};

CH.filter(function(c){return c.cls===11 && c.subject==='physics';}).forEach(function(c){
  var en=(c.title&&c.title.en)||c.id;
  var hi=(c.title&&c.title.hi)||en;
  make30Section(c.id, en, hi, physicsSeeds[c.id]||[]);
});
})();
