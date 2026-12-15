(function(){
'use strict';
  if(window.VENU_TOPIC_2D)window.VENU_TOPIC_2D.register("dg_physics-thermal-properties_s10",{"titleEn":"Specific heat capacity","titleHi":"विशिष्ट ऊष्मा धारिता","badge":"Class 11 · PHYSICS","formula":"Q = m c ΔT ; Q = m L ; W_eq = m_cal c_cal / c_water ; T_mix = Σ(m_i c_i T_i)/Σ(m_i c_i)","kind":"capacitor_dielectric","variant":"default","p1":{"label":"κ","min":1,"max":8,"step":0.5,"val":3},"p2":{"label":"d (mm)","min":1,"max":8,"step":0.5,"val":3}});
  if(window.VENU_TOPIC_2D)window.VENU_TOPIC_2D.register("dg_physics-thermal-properties_s25",{"titleEn":"Newton’s law of cooling","titleHi":"न्यूटन का शीतलन नियम","badge":"Class 11 · PHYSICS","formula":"C/5 = (F − 32)/9 = (K − 273.15)/5 ; ΔK = ΔC = (5/9)ΔF","kind":"fbd_incline","variant":"default","p1":{"label":"θ (°)","min":10,"max":60,"step":2,"val":28},"p2":{"label":"μ","min":0,"max":0.8,"step":0.05,"val":0.25}});
  if(window.VENU_TOPIC_2D)window.VENU_TOPIC_2D.register("dg_physics-thermal-properties_s26",{"titleEn":"Kirchhoff law of thermal radiation","titleHi":"तापीय विकिरण का किर्खॉफ नियम","badge":"Class 11 · PHYSICS","formula":"H = ΔT/R_th (R_th=L/kA) ; λ_m T = b ; P = eσAT⁴ ; (T₁−T₂)/t = K[(T₁+T₂)/2 − T₀]","kind":"wheatstone_bridge","variant":"default","p1":{"label":"R₁ (Ω)","min":2,"max":30,"step":1,"val":10},"p2":{"label":"R₃ (Ω)","min":2,"max":30,"step":1,"val":15}});
  if(window.VENU_TOPIC_2D)window.VENU_TOPIC_2D.register("dg_physics-thermal-properties_s29",{"titleEn":"Blackbody radiation, absorptive/emissive power and Kirchhoff law","titleHi":"कृष्णिका विकिरण, अवशोषण/उत्सर्जन शक्ति और किरचॉफ नियम।","badge":"Class 11 · PHYSICS","formula":"H = ΔT/R_th (R_th=L/kA) ; λ_m T = b ; P = eσAT⁴ ; (T₁−T₂)/t = K[(T₁+T₂)/2 − T₀]","kind":"wheatstone_bridge","variant":"default","p1":{"label":"R₁ (Ω)","min":2,"max":30,"step":1,"val":10},"p2":{"label":"R₃ (Ω)","min":2,"max":30,"step":1,"val":15}});
  var ch=(window.VENU_CHAPTERS_DATA||[]).find(function(c){return c.id==="physics-thermal-properties";});
  if(ch&&ch.sections&&ch.sections[10])ch.sections[10].dg="dg_physics-thermal-properties_s10";
  if(ch&&ch.sections&&ch.sections[25])ch.sections[25].dg="dg_physics-thermal-properties_s25";
  if(ch&&ch.sections&&ch.sections[26])ch.sections[26].dg="dg_physics-thermal-properties_s26";
  if(ch&&ch.sections&&ch.sections[29])ch.sections[29].dg="dg_physics-thermal-properties_s29";
})();
