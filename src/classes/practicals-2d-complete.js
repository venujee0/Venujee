/* Complete NCERT Class 11 & 12 Board Practicals (Physics, Chemistry, Maths) + 2D SVG Diagrams */
(function () {
  'use strict';
  var CH = window.VENU_CHAPTERS_DATA || [];
  var DG = window.VENU_DG || (window.VENU_DG = {});
  var B = function (en, hi) { return { en: en, hi: hi }; };
  var F = function (n, d) { return '<span class="fr"><span>' + n + '</span><span>' + d + '</span></span>'; };
  var byId = function (id) { return CH.filter(function (x) { return x.id === id; })[0]; };
  var PRACTICAL_TITLES_HI={"prac_vernier":"वर्नियर कैलिपर्स","prac_screw_gauge":"स्क्रू गेज","prac_pendulum":"सरल लोलक","prac_moments":"मीटर स्केल द्वारा आघूर्ण का सिद्धांत","prac_young_searle":"सीयर्ल उपकरण द्वारा यंग प्रत्यास्थता गुणांक","prac_capillary":"केशिका उत्थान द्वारा पृष्ठ तनाव","prac_stokes_visc":"स्टोक्स नियम द्वारा श्यानता","prac_resonance_tube":"अनुनाद नली द्वारा ध्वनि का वेग","prac_calorimeter":"मिश्रण विधि द्वारा कैलोरीमापी","prac_ohms_law":"ओम का नियम परिपथ","prac_galv_half":"गैल्वेनोमीटर अर्ध-विक्षेप विधि","prac_optics_bench":"उत्तल लेंस और अवतल दर्पण किरण आरेख","prac_prism_dev":"काँच प्रिज्म का न्यूनतम विचलन","prac_glass_slab":"काँच पट्टिका में पार्श्व विस्थापन","prac_pn_diode":"PN जंक्शन डायोड का V-I वक्र","prac_potentiometer":"पोटेंशियोमीटर द्वारा EMF तुलना","prac_spherometer":"स्फेरोमीटर द्वारा वक्रता त्रिज्या","prac_forces_parallelogram":"बलों का समांतर चतुर्भुज नियम","prac_inclined_friction":"आनत तल पर सीमांत घर्षण","prac_spring":"हेलिकल स्प्रिंग का बल नियतांक","prac_boyles_cooling":"बॉयल नियम और न्यूटन का शीतलन वक्र","prac_sonometer":"सोनोमीटर में अप्रगामी तरंगें","prac_beam_balance":"भौतिक तुला","prac11_titration_ab":"अम्ल-क्षार अनुमापन: ब्यूरेट और शंक्वाकार फ्लास्क","prac11_ph_scale":"सार्वत्रिक सूचक द्वारा pH पैमाना 0 से 14","prac12_salt_flame":"लवण विश्लेषण: ज्वाला परीक्षण और समूह अभिकर्मक","prac12_func_groups":"कार्बनिक क्रियात्मक समूहों के परीक्षण","prac12_daniell_cell":"डेनियल सेल और लवण सेतु","prac_math_venn":"वेन आरेख: संघ और प्रतिच्छेद","prac_math_func_map":"एकैकी और आच्छादक फलन मानचित्रण","prac_math_max_min":"अधिकतम और न्यूनतम वक्र","prac_math_integral_lpp":"वक्र के नीचे का क्षेत्रफल और रैखिक प्रोग्रामन का संभव क्षेत्र"};
  var PRACTICAL_LABELS_HI={"Vernier Calipers":"वर्नियर कैलिपर्स","Vernier Scale":"वर्नियर पैमाना","Main Scale":"मुख्य पैमाना","Screw Gauge":"स्क्रू गेज","Simple Pendulum":"सरल लोलक","Time Period":"आवर्तकाल","Burette":"ब्यूरेट","Conical Flask":"शंक्वाकार फ्लास्क","Universal Indicator":"सार्वत्रिक सूचक","Acid-Base Titration":"अम्ल-क्षार अनुमापन","Acidic":"अम्लीय","Neutral":"उदासीन","Basic":"क्षारीय","Flame Test":"ज्वाला परीक्षण","Brick Red":"ईंट जैसा लाल","Crimson Red":"गहरा लाल","Apple Green":"सेब जैसा हरा","Union":"संघ","Intersection":"प्रतिच्छेद","Venn Diagram":"वेन आरेख","Domain":"प्रांत","Codomain":"सहप्रांत","One-One":"एकैकी","Onto":"आच्छादक","Maxima":"अधिकतम","Minima":"न्यूनतम","Reading":"पठन","Least Count":"अल्पतमांक","Pitch":"पिच","Resistance":"प्रतिरोध","Current":"विद्युत धारा","Voltage":"विभवांतर","Focal Length":"फोकस दूरी","Angle of Deviation":"विचलन कोण"};
  function escapeSvgText(value){return String(value).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c];});}
  function bilingualPracticalSvg(key,titleEn,source){
    return function(lang){
      var hi=lang==='hi';
      var title=hi?(PRACTICAL_TITLES_HI[key]||'प्रायोगिक आरेख'):titleEn;
      var output=source.replace(/aria-label="[^"]*"/,'aria-label="'+escapeSvgText(title)+'"');
      output=output.replace(/<svg([^>]*)>/,function(match,attrs){var cls=/\\bclass\\s*=/.test(attrs)?'':' class="diagram2d"';return '<svg'+cls+attrs+'><title>'+escapeSvgText(title)+'</title>';});
      if(hi)Object.keys(PRACTICAL_LABELS_HI).forEach(function(en){output=output.split(en).join(PRACTICAL_LABELS_HI[en]);});
      return output;
    };
  }


  /* =========================================================
     1. 2D SVG DIAGRAMS FOR CLASS 11 & 12 PRACTICALS
     ========================================================= */
  DG['prac_vernier'] = bilingualPracticalSvg('prac_vernier', "Vernier Calipers", "<svg viewBox=\"0 0 360 155\" role=\"img\" aria-label=\"Vernier Calipers\"><rect x=\"30\" y=\"50\" width=\"290\" height=\"24\" fill=\"var(--phys-soft)\" stroke=\"var(--phys)\" stroke-width=\"1.6\"/><path d=\"M30,74 V120 L48,104 V74\" fill=\"var(--phys-soft)\" stroke=\"var(--phys)\" stroke-width=\"1.6\"/><path d=\"M125,74 V120 L107,104 V74\" fill=\"var(--hi)\" fill-opacity=\".22\" stroke=\"var(--hi)\" stroke-width=\"1.6\"/><rect x=\"107\" y=\"46\" width=\"88\" height=\"32\" fill=\"none\" stroke=\"var(--hi)\" stroke-width=\"1.8\"/><circle cx=\"78\" cy=\"96\" r=\"14\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.6\"/><text x=\"78\" y=\"100\" font-size=\"10\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">d</text><text x=\"150\" y=\"38\" font-size=\"10\" font-weight=\"700\" text-anchor=\"middle\" fill=\"var(--hi)\">Vernier Scale (10 VSD = 9 mm)</text><text x=\"255\" y=\"66\" font-size=\"10\" font-weight=\"700\" fill=\"var(--phys)\">Main Scale (mm)</text><text x=\"180\" y=\"142\" font-size=\"10\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">Reading = MSR + (VSR × LC) − Zero Error</text></svg>");

  DG['prac_screw_gauge'] = bilingualPracticalSvg('prac_screw_gauge', "Screw Gauge", "<svg viewBox=\"0 0 360 155\" role=\"img\" aria-label=\"Screw Gauge\"><path d=\"M50,65 C50,125 135,125 135,65\" fill=\"none\" stroke=\"var(--phys)\" stroke-width=\"6\"/><rect x=\"44\" y=\"54\" width=\"14\" height=\"16\" fill=\"var(--phys)\"/><rect x=\"130\" y=\"52\" width=\"115\" height=\"22\" fill=\"var(--phys-soft)\" stroke=\"var(--phys)\" stroke-width=\"1.6\"/><rect x=\"195\" y=\"44\" width=\"60\" height=\"38\" fill=\"var(--hi)\" fill-opacity=\".18\" stroke=\"var(--hi)\" stroke-width=\"1.8\"/><rect x=\"255\" y=\"54\" width=\"35\" height=\"18\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.4\"/><circle cx=\"92\" cy=\"62\" r=\"8\" fill=\"var(--hi)\" fill-opacity=\".35\" stroke=\"var(--hi)\" stroke-width=\"1.5\"/><text x=\"92\" y=\"42\" font-size=\"10\" font-weight=\"700\" text-anchor=\"middle\" fill=\"var(--hi)\">Wire (d)</text><text x=\"162\" y=\"38\" font-size=\"10\" font-weight=\"700\" text-anchor=\"middle\" fill=\"var(--phys)\">Pitch Scale</text><text x=\"225\" y=\"100\" font-size=\"10\" font-weight=\"700\" text-anchor=\"middle\" fill=\"var(--hi)\">Circular Scale (LC = 0.01 mm)</text><text x=\"285\" y=\"44\" font-size=\"10\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">Ratchet</text></svg>");

  DG['prac_pendulum'] = bilingualPracticalSvg('prac_pendulum', "Simple Pendulum", "<svg viewBox=\"0 0 360 165\" role=\"img\" aria-label=\"Simple Pendulum\"><line x1=\"90\" y1=\"20\" x2=\"270\" y2=\"20\" stroke=\"currentColor\" stroke-width=\"3\"/><line x1=\"180\" y1=\"20\" x2=\"180\" y2=\"128\" stroke=\"currentColor\" stroke-dasharray=\"4 3\" stroke-width=\"1.4\"/><line x1=\"180\" y1=\"20\" x2=\"232\" y2=\"118\" stroke=\"var(--phys)\" stroke-width=\"2\"/><circle cx=\"180\" cy=\"128\" r=\"12\" fill=\"var(--phys-soft)\" stroke=\"var(--phys)\" stroke-width=\"1.8\"/><circle cx=\"232\" cy=\"118\" r=\"12\" fill=\"var(--hi)\" fill-opacity=\".28\" stroke=\"var(--hi)\" stroke-width=\"1.8\"/><path d=\"M180,62 A42,42 0 0,0 200,56\" fill=\"none\" stroke=\"var(--hi)\" stroke-width=\"1.6\"/><text x=\"196\" y=\"52\" font-size=\"10\" font-weight=\"700\" fill=\"var(--hi)\">θ (&lt;10°)</text><text x=\"148\" y=\"80\" font-size=\"10\" font-weight=\"700\" fill=\"var(--phys)\">L = l + r</text><text x=\"255\" y=\"122\" font-size=\"10\" font-weight=\"700\" fill=\"var(--hi)\">Bob (m)</text><text x=\"180\" y=\"154\" font-size=\"10\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">T = 2π√(L/g)  ⇒  g = 4π²L / T²</text></svg>");

  DG['prac_moments'] = bilingualPracticalSvg('prac_moments', "Principle of Moments Meter Scale", "<svg viewBox=\"0 0 360 145\" role=\"img\" aria-label=\"Principle of Moments Meter Scale\"><rect x=\"40\" y=\"64\" width=\"280\" height=\"10\" fill=\"var(--phys-soft)\" stroke=\"var(--phys)\" stroke-width=\"1.6\"/><polygon points=\"180,74 168,104 192,104\" fill=\"var(--hi)\" fill-opacity=\".35\" stroke=\"var(--hi)\" stroke-width=\"1.8\"/><line x1=\"95\" y1=\"74\" x2=\"95\" y2=\"104\" stroke=\"var(--phys)\" stroke-width=\"1.6\"/><rect x=\"83\" y=\"104\" width=\"24\" height=\"20\" fill=\"var(--phys-soft)\" stroke=\"var(--phys)\" stroke-width=\"1.5\"/><text x=\"95\" y=\"118\" font-size=\"10\" font-weight=\"700\" text-anchor=\"middle\" fill=\"var(--phys)\">m₁</text><line x1=\"255\" y1=\"74\" x2=\"255\" y2=\"104\" stroke=\"var(--hi)\" stroke-width=\"1.6\"/><rect x=\"243\" y=\"104\" width=\"24\" height=\"20\" fill=\"var(--hi)\" fill-opacity=\".28\" stroke=\"var(--hi)\" stroke-width=\"1.5\"/><text x=\"255\" y=\"118\" font-size=\"10\" font-weight=\"700\" text-anchor=\"middle\" fill=\"var(--hi)\">m₂</text><text x=\"136\" y=\"54\" font-size=\"10\" font-weight=\"700\" text-anchor=\"middle\" fill=\"var(--phys)\">← d₁ →</text><text x=\"218\" y=\"54\" font-size=\"10\" font-weight=\"700\" text-anchor=\"middle\" fill=\"var(--hi)\">← d₂ →</text><text x=\"180\" y=\"136\" font-size=\"10\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">m₁ d₁ = m₂ d₂  (Pivot at 50 cm)</text></svg>");

  DG['prac_young_searle'] = bilingualPracticalSvg('prac_young_searle', "Searles Apparatus Youngs Modulus", "<svg viewBox=\"0 0 360 160\" role=\"img\" aria-label=\"Searles Apparatus Youngs Modulus\"><line x1=\"80\" y1=\"18\" x2=\"280\" y2=\"18\" stroke=\"currentColor\" stroke-width=\"3\"/><line x1=\"135\" y1=\"18\" x2=\"135\" y2=\"112\" stroke=\"var(--phys)\" stroke-width=\"2\"/><line x1=\"225\" y1=\"18\" x2=\"225\" y2=\"112\" stroke=\"var(--hi)\" stroke-width=\"2\"/><rect x=\"122\" y=\"112\" width=\"26\" height=\"20\" fill=\"var(--phys-soft)\" stroke=\"var(--phys)\" stroke-width=\"1.5\"/><text x=\"135\" y=\"126\" font-size=\"9\" font-weight=\"700\" text-anchor=\"middle\" fill=\"var(--phys)\">Ref</text><rect x=\"212\" y=\"112\" width=\"26\" height=\"24\" fill=\"var(--hi)\" fill-opacity=\".25\" stroke=\"var(--hi)\" stroke-width=\"1.5\"/><text x=\"225\" y=\"128\" font-size=\"9\" font-weight=\"700\" text-anchor=\"middle\" fill=\"var(--hi)\">Load</text><rect x=\"135\" y=\"80\" width=\"90\" height=\"10\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.4\"/><text x=\"180\" y=\"74\" font-size=\"9\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">Spirit Level + Micrometer</text><text x=\"180\" y=\"152\" font-size=\"10\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">Y = (MgL) / (πr² · Δl)</text></svg>");

  DG['prac_capillary'] = bilingualPracticalSvg('prac_capillary', "Surface Tension Capillary Rise", "<svg viewBox=\"0 0 360 160\" role=\"img\" aria-label=\"Surface Tension Capillary Rise\"><rect x=\"115\" y=\"75\" width=\"130\" height=\"65\" fill=\"var(--phys-soft)\" stroke=\"var(--phys)\" stroke-width=\"1.6\"/><line x1=\"115\" y1=\"95\" x2=\"245\" y2=\"95\" stroke=\"var(--phys)\" stroke-width=\"1.6\" stroke-dasharray=\"4 3\"/><rect x=\"174\" y=\"24\" width=\"12\" height=\"102\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.6\"/><rect x=\"175\" y=\"48\" width=\"10\" height=\"78\" fill=\"var(--hi)\" fill-opacity=\".35\"/><path d=\"M175,48 Q180,53 185,48\" fill=\"none\" stroke=\"var(--hi)\" stroke-width=\"1.8\"/><line x1=\"152\" y1=\"48\" x2=\"152\" y2=\"95\" stroke=\"var(--hi)\" stroke-width=\"1.6\" marker-start=\"url(#ah)\" marker-end=\"url(#ah)\"/><text x=\"142\" y=\"75\" font-size=\"11\" font-weight=\"700\" text-anchor=\"end\" fill=\"var(--hi)\">h</text><text x=\"255\" y=\"54\" font-size=\"10\" font-weight=\"700\" fill=\"var(--hi)\">Concave Meniscus</text><text x=\"180\" y=\"152\" font-size=\"10\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">T = (r · h · ρ · g) / (2 cosθ)</text></svg>");

  DG['prac_stokes_visc'] = bilingualPracticalSvg('prac_stokes_visc', "Terminal Velocity Stokes Law", "<svg viewBox=\"0 0 360 160\" role=\"img\" aria-label=\"Terminal Velocity Stokes Law\"><rect x=\"150\" y=\"18\" width=\"60\" height=\"122\" rx=\"6\" fill=\"var(--phys-soft)\" stroke=\"var(--phys)\" stroke-width=\"1.8\"/><line x1=\"150\" y1=\"48\" x2=\"210\" y2=\"48\" stroke=\"var(--hi)\" stroke-dasharray=\"4 3\" stroke-width=\"1.4\"/><line x1=\"150\" y1=\"114\" x2=\"210\" y2=\"114\" stroke=\"var(--hi)\" stroke-dasharray=\"4 3\" stroke-width=\"1.4\"/><circle cx=\"180\" cy=\"80\" r=\"8\" fill=\"var(--hi)\" stroke=\"currentColor\" stroke-width=\"1.4\"/><line x1=\"180\" y1=\"70\" x2=\"180\" y2=\"54\" stroke=\"var(--phys)\" stroke-width=\"1.6\" marker-end=\"url(#ah)\"/><line x1=\"180\" y1=\"90\" x2=\"180\" y2=\"108\" stroke=\"var(--hi)\" stroke-width=\"1.6\" marker-end=\"url(#ah)\"/><text x=\"142\" y=\"52\" font-size=\"10\" font-weight=\"700\" text-anchor=\"end\" fill=\"var(--hi)\">Mark A</text><text x=\"142\" y=\"118\" font-size=\"10\" font-weight=\"700\" text-anchor=\"end\" fill=\"var(--hi)\">Mark B</text><text x=\"220\" y=\"62\" font-size=\"10\" font-weight=\"700\" fill=\"var(--phys)\">F_v + U</text><text x=\"220\" y=\"102\" font-size=\"10\" font-weight=\"700\" fill=\"var(--hi)\">mg (↓)</text><text x=\"180\" y=\"154\" font-size=\"10\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">η = 2r²(ρ − σ)g / (9 v_t)</text></svg>");

  DG['prac_resonance_tube'] = bilingualPracticalSvg('prac_resonance_tube', "Resonance Tube Speed of Sound", "<svg viewBox=\"0 0 360 165\" role=\"img\" aria-label=\"Resonance Tube Speed of Sound\"><rect x=\"155\" y=\"34\" width=\"24\" height=\"110\" fill=\"var(--paper)\" stroke=\"var(--phys)\" stroke-width=\"1.8\"/><rect x=\"156\" y=\"76\" width=\"22\" height=\"67\" fill=\"var(--phys-soft)\"/><path d=\"M167,34 C178,44 156,56 167,76\" fill=\"none\" stroke=\"var(--hi)\" stroke-width=\"1.8\"/><text x=\"195\" y=\"56\" font-size=\"10\" font-weight=\"700\" fill=\"var(--hi)\">l₁ (1st Resonance)</text><text x=\"195\" y=\"76\" font-size=\"10\" font-weight=\"700\" fill=\"var(--phys)\">Water Level</text><path d=\"M160,16 L160,26 M174,16 L174,26 M160,26 Q167,30 174,26\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"180\" y=\"158\" font-size=\"10\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">λ = 2(l₂ − l₁)  ⇒  v = 2ν(l₂ − l₁)</text></svg>");

  DG['prac_calorimeter'] = bilingualPracticalSvg('prac_calorimeter', "Calorimeter Method of Mixtures", "<svg viewBox=\"0 0 360 155\" role=\"img\" aria-label=\"Calorimeter Method of Mixtures\"><rect x=\"115\" y=\"42\" width=\"130\" height=\"86\" rx=\"6\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"132\" y=\"54\" width=\"96\" height=\"64\" fill=\"var(--phys-soft)\" stroke=\"var(--phys)\" stroke-width=\"1.6\"/><rect x=\"133\" y=\"78\" width=\"94\" height=\"39\" fill=\"var(--hi)\" fill-opacity=\".22\"/><line x1=\"158\" y1=\"22\" x2=\"158\" y2=\"104\" stroke=\"var(--hi)\" stroke-width=\"2.5\"/><line x1=\"202\" y1=\"28\" x2=\"202\" y2=\"106\" stroke=\"currentColor\" stroke-width=\"1.8\"/><text x=\"158\" y=\"16\" font-size=\"9\" font-weight=\"700\" text-anchor=\"middle\" fill=\"var(--hi)\">Thermometer</text><text x=\"202\" y=\"22\" font-size=\"9\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">Stirrer</text><text x=\"180\" y=\"144\" font-size=\"10\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">Heat Lost (Solid) = Heat Gained (Water + Calorimeter)</text></svg>");

  DG['prac_ohms_law'] = bilingualPracticalSvg('prac_ohms_law', "Ohms Law Circuit", "<svg viewBox=\"0 0 360 165\" role=\"img\" aria-label=\"Ohms Law Circuit\"><rect x=\"60\" y=\"34\" width=\"240\" height=\"96\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"145\" y=\"24\" width=\"70\" height=\"20\" fill=\"var(--phys-soft)\" stroke=\"var(--phys)\" stroke-width=\"1.6\"/><text x=\"180\" y=\"38\" font-size=\"10\" font-weight=\"700\" text-anchor=\"middle\" fill=\"var(--phys)\">R (Wire)</text><rect x=\"145\" y=\"64\" width=\"70\" height=\"20\" fill=\"none\" stroke=\"var(--hi)\" stroke-width=\"1.4\"/><line x1=\"145\" y1=\"34\" x2=\"145\" y2=\"74\" stroke=\"var(--hi)\" stroke-width=\"1.4\"/><line x1=\"215\" y1=\"34\" x2=\"215\" y2=\"74\" stroke=\"var(--hi)\" stroke-width=\"1.4\"/><circle cx=\"180\" cy=\"74\" r=\"12\" fill=\"var(--paper)\" stroke=\"var(--hi)\" stroke-width=\"1.8\"/><text x=\"180\" y=\"78\" font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\" fill=\"var(--hi)\">V</text><circle cx=\"95\" cy=\"34\" r=\"12\" fill=\"var(--paper)\" stroke=\"var(--phys)\" stroke-width=\"1.8\"/><text x=\"95\" y=\"38\" font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\" fill=\"var(--phys)\">A</text><rect x=\"125\" y=\"120\" width=\"55\" height=\"18\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.5\"/><text x=\"152\" y=\"133\" font-size=\"9\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">Battery</text><rect x=\"205\" y=\"120\" width=\"60\" height=\"18\" fill=\"var(--phys-soft)\" stroke=\"var(--phys)\" stroke-width=\"1.5\"/><text x=\"235\" y=\"133\" font-size=\"9\" font-weight=\"700\" text-anchor=\"middle\" fill=\"var(--phys)\">Rheostat</text><text x=\"180\" y=\"156\" font-size=\"10\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">V = I · R  (Slope of V–I Graph = R)</text></svg>");

  DG['prac_galv_half'] = bilingualPracticalSvg('prac_galv_half', "Galvanometer Half Deflection", "<svg viewBox=\"0 0 360 160\" role=\"img\" aria-label=\"Galvanometer Half Deflection\"><rect x=\"60\" y=\"36\" width=\"240\" height=\"90\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"105\" y=\"26\" width=\"52\" height=\"20\" fill=\"var(--phys-soft)\" stroke=\"var(--phys)\" stroke-width=\"1.5\"/><text x=\"131\" y=\"40\" font-size=\"10\" font-weight=\"700\" text-anchor=\"middle\" fill=\"var(--phys)\">R (High)</text><circle cx=\"220\" cy=\"36\" r=\"13\" fill=\"var(--paper)\" stroke=\"var(--hi)\" stroke-width=\"1.8\"/><text x=\"220\" y=\"40\" font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\" fill=\"var(--hi)\">G</text><line x1=\"185\" y1=\"36\" x2=\"185\" y2=\"82\" stroke=\"var(--hi)\" stroke-width=\"1.6\"/><line x1=\"255\" y1=\"36\" x2=\"255\" y2=\"82\" stroke=\"var(--hi)\" stroke-width=\"1.6\"/><line x1=\"185\" y1=\"82\" x2=\"255\" y2=\"82\" stroke=\"var(--hi)\" stroke-width=\"1.6\"/><rect x=\"202\" y=\"72\" width=\"36\" height=\"20\" fill=\"var(--hi)\" fill-opacity=\".22\" stroke=\"var(--hi)\" stroke-width=\"1.5\"/><text x=\"220\" y=\"86\" font-size=\"10\" font-weight=\"700\" text-anchor=\"middle\" fill=\"var(--hi)\">S, K₂</text><text x=\"180\" y=\"148\" font-size=\"10\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">G = RS / (R − S)  ≈  S   &amp;   k = E / [(R + G)θ]</text></svg>");

  DG['prac_optics_bench'] = bilingualPracticalSvg('prac_optics_bench', "Convex Lens and Concave Mirror Ray Diagram", "<svg viewBox=\"0 0 360 160\" role=\"img\" aria-label=\"Convex Lens and Concave Mirror Ray Diagram\"><line x1=\"25\" y1=\"88\" x2=\"335\" y2=\"88\" stroke=\"currentColor\" stroke-width=\"1.5\"/><ellipse cx=\"180\" cy=\"88\" rx=\"8\" ry=\"44\" fill=\"var(--phys-soft)\" stroke=\"var(--phys)\" stroke-width=\"1.8\"/><line x1=\"75\" y1=\"88\" x2=\"75\" y2=\"54\" stroke=\"var(--hi)\" stroke-width=\"2.2\" marker-end=\"url(#ah)\"/><line x1=\"75\" y1=\"54\" x2=\"180\" y2=\"54\" stroke=\"var(--phys)\" stroke-width=\"1.5\"/><line x1=\"180\" y1=\"54\" x2=\"290\" y2=\"122\" stroke=\"var(--phys)\" stroke-width=\"1.5\"/><line x1=\"75\" y1=\"54\" x2=\"290\" y2=\"122\" stroke=\"var(--hi)\" stroke-width=\"1.5\"/><line x1=\"290\" y1=\"88\" x2=\"290\" y2=\"122\" stroke=\"var(--hi)\" stroke-width=\"2.2\" marker-end=\"url(#ah)\"/><text x=\"75\" y=\"46\" font-size=\"10\" font-weight=\"700\" text-anchor=\"middle\" fill=\"var(--hi)\">Object (u)</text><text x=\"290\" y=\"138\" font-size=\"10\" font-weight=\"700\" text-anchor=\"middle\" fill=\"var(--hi)\">Image (v)</text><text x=\"232\" y=\"80\" font-size=\"10\" font-weight=\"700\" fill=\"var(--phys)\">F</text><text x=\"180\" y=\"154\" font-size=\"10\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">1/f = 1/v − 1/u (Lens)   |   1/f = 1/v + 1/u (Mirror)</text></svg>");

  DG['prac_prism_dev'] = bilingualPracticalSvg('prac_prism_dev', "Glass Prism Minimum Deviation", "<svg viewBox=\"0 0 360 160\" role=\"img\" aria-label=\"Glass Prism Minimum Deviation\"><polygon points=\"180,26 112,126 248,126\" fill=\"var(--phys-soft)\" stroke=\"var(--phys)\" stroke-width=\"2\"/><line x1=\"55\" y1=\"104\" x2=\"144\" y2=\"78\" stroke=\"var(--hi)\" stroke-width=\"2\" marker-end=\"url(#ah)\"/><line x1=\"144\" y1=\"78\" x2=\"216\" y2=\"78\" stroke=\"var(--phys)\" stroke-width=\"2\"/><line x1=\"216\" y1=\"78\" x2=\"305\" y2=\"104\" stroke=\"var(--hi)\" stroke-width=\"2\" marker-end=\"url(#ah)\"/><line x1=\"144\" y1=\"78\" x2=\"245\" y2=\"48\" stroke=\"currentColor\" stroke-dasharray=\"4 3\" stroke-width=\"1.3\"/><text x=\"180\" y=\"48\" font-size=\"10\" font-weight=\"700\" text-anchor=\"middle\" fill=\"var(--phys)\">A</text><text x=\"78\" y=\"88\" font-size=\"10\" font-weight=\"700\" fill=\"var(--hi)\">i</text><text x=\"280\" y=\"88\" font-size=\"10\" font-weight=\"700\" fill=\"var(--hi)\">e</text><text x=\"238\" y=\"66\" font-size=\"10\" font-weight=\"700\" fill=\"currentColor\">δ_m</text><text x=\"180\" y=\"150\" font-size=\"10\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">n = sin[(A + δ_m)/2] / sin(A/2)</text></svg>");

  DG['prac_glass_slab'] = bilingualPracticalSvg('prac_glass_slab', "Glass Slab Lateral Shift", "<svg viewBox=\"0 0 360 155\" role=\"img\" aria-label=\"Glass Slab Lateral Shift\"><rect x=\"105\" y=\"44\" width=\"150\" height=\"62\" fill=\"var(--phys-soft)\" stroke=\"var(--phys)\" stroke-width=\"1.8\"/><line x1=\"145\" y1=\"20\" x2=\"145\" y2=\"132\" stroke=\"currentColor\" stroke-dasharray=\"4 3\" stroke-width=\"1.2\"/><line x1=\"88\" y1=\"14\" x2=\"145\" y2=\"44\" stroke=\"var(--hi)\" stroke-width=\"2\" marker-end=\"url(#ah)\"/><line x1=\"145\" y1=\"44\" x2=\"178\" y2=\"106\" stroke=\"var(--phys)\" stroke-width=\"2\"/><line x1=\"178\" y1=\"106\" x2=\"235\" y2=\"136\" stroke=\"var(--hi)\" stroke-width=\"2\" marker-end=\"url(#ah)\"/><line x1=\"145\" y1=\"44\" x2=\"255\" y2=\"102\" stroke=\"currentColor\" stroke-dasharray=\"3 3\" stroke-width=\"1.2\"/><text x=\"100\" y=\"34\" font-size=\"10\" font-weight=\"700\" fill=\"var(--hi)\">i</text><text x=\"160\" y=\"80\" font-size=\"10\" font-weight=\"700\" fill=\"var(--phys)\">r</text><text x=\"262\" y=\"122\" font-size=\"10\" font-weight=\"700\" fill=\"currentColor\">Lateral Shift d</text></svg>");

  DG['prac_pn_diode'] = bilingualPracticalSvg('prac_pn_diode', "PN Junction Diode V-I Curve", "<svg viewBox=\"0 0 360 160\" role=\"img\" aria-label=\"PN Junction Diode V-I Curve\"><line x1=\"40\" y1=\"90\" x2=\"320\" y2=\"90\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"180\" y1=\"20\" x2=\"180\" y2=\"145\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M180,90 L225,88 Q245,86 270,30\" fill=\"none\" stroke=\"var(--phys)\" stroke-width=\"2.4\"/><path d=\"M180,90 L85,96 L72,135\" fill=\"none\" stroke=\"var(--hi)\" stroke-width=\"2.2\"/><text x=\"275\" y=\"42\" font-size=\"10\" font-weight=\"700\" fill=\"var(--phys)\">Forward Bias (mA)</text><text x=\"235\" y=\"106\" font-size=\"10\" font-weight=\"700\" fill=\"var(--phys)\">V_k ≈ 0.7V (Si)</text><text x=\"65\" y=\"78\" font-size=\"10\" font-weight=\"700\" fill=\"var(--hi)\">Reverse Bias (μA)</text><text x=\"105\" y=\"132\" font-size=\"10\" font-weight=\"700\" fill=\"var(--hi)\">Breakdown V_z</text></svg>");

  DG['prac_potentiometer'] = bilingualPracticalSvg('prac_potentiometer', "Potentiometer EMF Comparison", "<svg viewBox=\"0 0 360 160\" role=\"img\" aria-label=\"Potentiometer EMF Comparison\"><rect x=\"40\" y=\"34\" width=\"280\" height=\"18\" fill=\"var(--phys-soft)\" stroke=\"var(--phys)\" stroke-width=\"1.6\"/><text x=\"180\" y=\"47\" font-size=\"10\" font-weight=\"700\" text-anchor=\"middle\" fill=\"var(--phys)\">400 cm Uniform Wire (AB)</text><line x1=\"40\" y1=\"43\" x2=\"40\" y2=\"108\" stroke=\"currentColor\" stroke-width=\"1.8\"/><line x1=\"40\" y1=\"108\" x2=\"145\" y2=\"108\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"145\" y=\"96\" width=\"38\" height=\"22\" fill=\"var(--hi)\" fill-opacity=\".22\" stroke=\"var(--hi)\" stroke-width=\"1.5\"/><text x=\"164\" y=\"111\" font-size=\"10\" font-weight=\"700\" text-anchor=\"middle\" fill=\"var(--hi)\">E₁/E₂</text><line x1=\"183\" y1=\"108\" x2=\"230\" y2=\"108\" stroke=\"currentColor\" stroke-width=\"1.8\"/><circle cx=\"242\" cy=\"108\" r=\"11\" fill=\"var(--paper)\" stroke=\"var(--hi)\" stroke-width=\"1.8\"/><text x=\"242\" y=\"112\" font-size=\"10\" font-weight=\"700\" text-anchor=\"middle\" fill=\"var(--hi)\">G</text><line x1=\"242\" y1=\"97\" x2=\"242\" y2=\"52\" stroke=\"var(--hi)\" stroke-width=\"1.6\" marker-end=\"url(#ah)\"/><text x=\"255\" y=\"76\" font-size=\"10\" font-weight=\"700\" fill=\"var(--hi)\">Jockey J (l)</text><text x=\"180\" y=\"148\" font-size=\"10\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">E₁ / E₂ = l₁ / l₂   |   r = R (l₁/l₂ − 1)</text></svg>");

  DG['prac_spherometer'] = bilingualPracticalSvg('prac_spherometer', "Spherometer Radius of Curvature", "<svg viewBox=\"0 0 360 155\" role=\"img\" aria-label=\"Spherometer Radius of Curvature\"><path d=\"M80,115 Q180,78 280,115\" fill=\"var(--phys-soft)\" stroke=\"var(--phys)\" stroke-width=\"2\"/><line x1=\"115\" y1=\"68\" x2=\"245\" y2=\"68\" stroke=\"currentColor\" stroke-width=\"3\"/><line x1=\"120\" y1=\"68\" x2=\"120\" y2=\"103\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"240\" y1=\"68\" x2=\"240\" y2=\"103\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"180\" y1=\"24\" x2=\"180\" y2=\"96\" stroke=\"var(--hi)\" stroke-width=\"2.2\"/><ellipse cx=\"180\" cy=\"40\" rx=\"28\" ry=\"8\" fill=\"var(--hi)\" fill-opacity=\".28\" stroke=\"var(--hi)\" stroke-width=\"1.6\"/><text x=\"245\" y=\"42\" font-size=\"10\" font-weight=\"700\" fill=\"var(--hi)\">Circular Disc (100 div)</text><text x=\"192\" y=\"88\" font-size=\"10\" font-weight=\"700\" fill=\"var(--hi)\">h (Sagitta)</text><text x=\"180\" y=\"144\" font-size=\"10\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">R = l² / (6h) + h / 2</text></svg>");

  DG['prac_forces_parallelogram'] = bilingualPracticalSvg('prac_forces_parallelogram', "Parallelogram Law of Forces", "<svg viewBox=\"0 0 360 155\" role=\"img\" aria-label=\"Parallelogram Law of Forces\"><line x1=\"130\" y1=\"115\" x2=\"250\" y2=\"115\" stroke=\"var(--phys)\" stroke-width=\"2.2\" marker-end=\"url(#ah)\"/><line x1=\"130\" y1=\"115\" x2=\"175\" y2=\"42\" stroke=\"var(--phys)\" stroke-width=\"2.2\" marker-end=\"url(#ah)\"/><line x1=\"250\" y1=\"115\" x2=\"295\" y2=\"42\" stroke=\"currentColor\" stroke-dasharray=\"4 3\" stroke-width=\"1.4\"/><line x1=\"175\" y1=\"42\" x2=\"295\" y2=\"42\" stroke=\"currentColor\" stroke-dasharray=\"4 3\" stroke-width=\"1.4\"/><line x1=\"130\" y1=\"115\" x2=\"295\" y2=\"42\" stroke=\"var(--hi)\" stroke-width=\"2.4\" marker-end=\"url(#ah)\"/><text x=\"195\" y=\"132\" font-size=\"10\" font-weight=\"700\" fill=\"var(--phys)\">Force P</text><text x=\"135\" y=\"72\" font-size=\"10\" font-weight=\"700\" fill=\"var(--phys)\">Force Q</text><text x=\"235\" y=\"72\" font-size=\"10\" font-weight=\"700\" fill=\"var(--hi)\">R = √(P² + Q² + 2PQ cosθ)</text></svg>");

  DG['prac_inclined_friction'] = bilingualPracticalSvg('prac_inclined_friction', "Inclined Plane Limiting Friction", "<svg viewBox=\"0 0 360 155\" role=\"img\" aria-label=\"Inclined Plane Limiting Friction\"><polygon points=\"65,126 275,126 275,44\" fill=\"var(--phys-soft)\" stroke=\"var(--phys)\" stroke-width=\"1.8\"/><rect x=\"172\" y=\"56\" width=\"38\" height=\"22\" transform=\"rotate(-21 191 67)\" fill=\"var(--hi)\" fill-opacity=\".3\" stroke=\"var(--hi)\" stroke-width=\"1.6\"/><line x1=\"275\" y1=\"44\" x2=\"315\" y2=\"44\" stroke=\"currentColor\" stroke-width=\"1.5\"/><circle cx=\"288\" cy=\"40\" r=\"8\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"296\" y1=\"40\" x2=\"296\" y2=\"96\" stroke=\"var(--hi)\" stroke-width=\"1.6\"/><rect x=\"284\" y=\"96\" width=\"24\" height=\"20\" fill=\"var(--hi)\" fill-opacity=\".25\" stroke=\"var(--hi)\" stroke-width=\"1.5\"/><text x=\"296\" y=\"110\" font-size=\"9\" font-weight=\"700\" text-anchor=\"middle\" fill=\"var(--hi)\">Pan</text><text x=\"108\" y=\"118\" font-size=\"10\" font-weight=\"700\" fill=\"var(--phys)\">θ</text><text x=\"180\" y=\"148\" font-size=\"10\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">μ_s = tan θ  (Angle of Repose)  |  f_s = μ_s N</text></svg>");

  DG['prac_spring'] = bilingualPracticalSvg('prac_spring', "Helical Spring Force Constant", "<svg viewBox=\"0 0 360 155\" role=\"img\" aria-label=\"Helical Spring Force Constant\"><line x1=\"120\" y1=\"20\" x2=\"240\" y2=\"20\" stroke=\"currentColor\" stroke-width=\"3\"/><path d=\"M180,20 L168,32 L192,44 L168,56 L192,68 L168,80 L180,92\" fill=\"none\" stroke=\"var(--phys)\" stroke-width=\"2.2\"/><rect x=\"162\" y=\"92\" width=\"36\" height=\"24\" fill=\"var(--hi)\" fill-opacity=\".28\" stroke=\"var(--hi)\" stroke-width=\"1.6\"/><text x=\"180\" y=\"108\" font-size=\"10\" font-weight=\"700\" text-anchor=\"middle\" fill=\"var(--hi)\">m</text><line x1=\"225\" y1=\"20\" x2=\"225\" y2=\"122\" stroke=\"currentColor\" stroke-width=\"1.6\"/><text x=\"235\" y=\"75\" font-size=\"10\" font-weight=\"700\" fill=\"currentColor\">Scale (Δx)</text><text x=\"180\" y=\"144\" font-size=\"10\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">F = k · Δx   &amp;   T = 2π√(m/k)</text></svg>");

  DG['prac_boyles_cooling'] = bilingualPracticalSvg('prac_boyles_cooling', "Boyles Law and Newtons Cooling Curve", "<svg viewBox=\"0 0 360 155\" role=\"img\" aria-label=\"Boyles Law and Newtons Cooling Curve\"><line x1=\"50\" y1=\"125\" x2=\"165\" y2=\"125\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"50\" y1=\"25\" x2=\"50\" y2=\"125\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M62,34 Q78,96 155,112\" fill=\"none\" stroke=\"var(--phys)\" stroke-width=\"2.2\"/><text x=\"108\" y=\"24\" font-size=\"10\" font-weight=\"700\" text-anchor=\"middle\" fill=\"var(--phys)\">P vs V (PV = const)</text><line x1=\"205\" y1=\"125\" x2=\"325\" y2=\"125\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"205\" y1=\"25\" x2=\"205\" y2=\"125\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M215,34 Q248,88 318,108\" fill=\"none\" stroke=\"var(--hi)\" stroke-width=\"2.2\"/><line x1=\"205\" y1=\"112\" x2=\"325\" y2=\"112\" stroke=\"currentColor\" stroke-dasharray=\"3 3\" stroke-width=\"1.2\"/><text x=\"268\" y=\"24\" font-size=\"10\" font-weight=\"700\" text-anchor=\"middle\" fill=\"var(--hi)\">T vs t (Cooling Curve)</text></svg>");

  DG['prac_sonometer'] = bilingualPracticalSvg('prac_sonometer', "Sonometer Standing Waves", "<svg viewBox=\"0 0 360 150\" role=\"img\" aria-label=\"Sonometer Standing Waves\"><rect x=\"45\" y=\"74\" width=\"245\" height=\"32\" fill=\"var(--phys-soft)\" stroke=\"var(--phys)\" stroke-width=\"1.6\"/><polygon points=\"85,74 77,58 93,58\" fill=\"var(--hi)\"/><polygon points=\"245,74 237,58 253,58\" fill=\"var(--hi)\"/><line x1=\"50\" y1=\"58\" x2=\"305\" y2=\"58\" stroke=\"currentColor\" stroke-width=\"1.8\"/><path d=\"M85,58 Q165,30 245,58 Q165,86 85,58\" fill=\"none\" stroke=\"var(--hi)\" stroke-width=\"1.6\"/><circle cx=\"305\" cy=\"64\" r=\"8\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"313\" y1=\"64\" x2=\"313\" y2=\"108\" stroke=\"var(--phys)\" stroke-width=\"1.6\"/><rect x=\"301\" y=\"108\" width=\"24\" height=\"18\" fill=\"var(--phys-soft)\" stroke=\"var(--phys)\" stroke-width=\"1.4\"/><text x=\"313\" y=\"121\" font-size=\"9\" font-weight=\"700\" text-anchor=\"middle\" fill=\"var(--phys)\">M</text><text x=\"165\" y=\"136\" font-size=\"10\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">f = (1 / 2l) √(T / μ)  — Resonance Paper Rider</text></svg>");

  DG['prac_beam_balance'] = bilingualPracticalSvg('prac_beam_balance', "Physical Beam Balance", "<svg viewBox=\"0 0 360 150\" role=\"img\" aria-label=\"Physical Beam Balance\"><line x1=\"180\" y1=\"34\" x2=\"180\" y2=\"128\" stroke=\"currentColor\" stroke-width=\"3\"/><line x1=\"75\" y1=\"44\" x2=\"285\" y2=\"44\" stroke=\"var(--phys)\" stroke-width=\"2.6\"/><path d=\"M75,44 L55,96 H95 Z\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M285,44 L265,96 H305 Z\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"53\" y=\"96\" width=\"44\" height=\"8\" fill=\"var(--hi)\"/><rect x=\"263\" y=\"96\" width=\"44\" height=\"8\" fill=\"var(--phys)\"/><text x=\"180\" y=\"142\" font-size=\"10\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">Null Method: Equal Pointer Swings on Scale</text></svg>");

  /* Chemistry 2D SVG Diagrams */
  DG['prac11_titration_ab'] = bilingualPracticalSvg('prac11_titration_ab', "Acid-Base Titration Burette and Conical Flask", "<svg viewBox=\"0 0 360 175\" role=\"img\" aria-label=\"Acid-Base Titration Burette and Conical Flask\"><rect x=\"158\" y=\"14\" width=\"16\" height=\"82\" fill=\"var(--chem-soft)\" stroke=\"var(--chem)\" stroke-width=\"1.8\"/><line x1=\"166\" y1=\"96\" x2=\"166\" y2=\"110\" stroke=\"var(--hi)\" stroke-width=\"2\"/><polygon points=\"136,158 196,158 176,116 156,116\" fill=\"var(--chem-soft)\" stroke=\"var(--chem)\" stroke-width=\"1.8\"/><rect x=\"144\" y=\"140\" width=\"44\" height=\"17\" fill=\"var(--hi)\" fill-opacity=\".3\"/><text x=\"235\" y=\"45\" font-size=\"10\" font-weight=\"700\" fill=\"var(--chem)\">Burette: HCl / NaOH</text><text x=\"235\" y=\"62\" font-size=\"10\" fill=\"currentColor\">(Meniscus at Eye Level)</text><text x=\"235\" y=\"144\" font-size=\"10\" font-weight=\"700\" fill=\"var(--hi)\">Flask: Oxalic / Na₂CO₃</text><text x=\"235\" y=\"160\" font-size=\"10\" fill=\"currentColor\">Phenolphthalein / Methyl Orange</text></svg>");

  DG['prac11_ph_scale'] = bilingualPracticalSvg('prac11_ph_scale', "Universal Indicator pH Scale 0 to 14", "<svg viewBox=\"0 0 360 140\" role=\"img\" aria-label=\"Universal Indicator pH Scale 0 to 14\"><rect x=\"30\" y=\"44\" width=\"43\" height=\"28\" fill=\"#ef4444\"/><rect x=\"73\" y=\"44\" width=\"43\" height=\"28\" fill=\"#f97316\"/><rect x=\"116\" y=\"44\" width=\"43\" height=\"28\" fill=\"#eab308\"/><rect x=\"159\" y=\"44\" width=\"42\" height=\"28\" fill=\"#22c55e\"/><rect x=\"201\" y=\"44\" width=\"43\" height=\"28\" fill=\"#06b6d4\"/><rect x=\"244\" y=\"44\" width=\"43\" height=\"28\" fill=\"#3b82f6\"/><rect x=\"287\" y=\"44\" width=\"43\" height=\"28\" fill=\"#7c3aed\"/><text x=\"51\" y=\"90\" font-size=\"10\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">0–2</text><text x=\"94\" y=\"90\" font-size=\"10\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">3–4</text><text x=\"137\" y=\"90\" font-size=\"10\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">5–6</text><text x=\"180\" y=\"90\" font-size=\"10\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#16a34a\">7 (Neutral)</text><text x=\"222\" y=\"90\" font-size=\"10\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">8–9</text><text x=\"265\" y=\"90\" font-size=\"10\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">10–11</text><text x=\"308\" y=\"90\" font-size=\"10\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">12–14</text><text x=\"180\" y=\"26\" font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\" fill=\"var(--chem)\">Universal Indicator / pH Paper Scale</text><text x=\"180\" y=\"120\" font-size=\"10\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">Acidic (&lt; 7)  ←  pH = −log₁₀[H⁺]  →  Basic (&gt; 7)</text></svg>");

  DG['prac12_salt_flame'] = bilingualPracticalSvg('prac12_salt_flame', "Salt Analysis Flame Test & Group Reagents", "<svg viewBox=\"0 0 360 155\" role=\"img\" aria-label=\"Salt Analysis Flame Test & Group Reagents\"><rect x=\"35\" y=\"28\" width=\"68\" height=\"90\" rx=\"8\" fill=\"var(--chem-soft)\" stroke=\"var(--chem)\" stroke-width=\"1.6\"/><path d=\"M69,44 Q82,68 69,92 Q56,68 69,44\" fill=\"#f59e0b\" fill-opacity=\".65\"/><text x=\"69\" y=\"135\" font-size=\"10\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">Bunsen Flame</text><rect x=\"122\" y=\"26\" width=\"210\" height=\"26\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"227\" y=\"43\" font-size=\"10\" font-weight=\"700\" text-anchor=\"middle\" fill=\"var(--chem)\">Ca²⁺ Brick Red | Sr²⁺ Crimson | Ba²⁺ Apple Green</text><rect x=\"122\" y=\"60\" width=\"210\" height=\"26\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"227\" y=\"77\" font-size=\"10\" font-weight=\"700\" text-anchor=\"middle\" fill=\"var(--hi)\">Grp I: dil HCl | Grp II: H₂S | Grp III: NH₄OH</text><rect x=\"122\" y=\"94\" width=\"210\" height=\"26\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"227\" y=\"111\" font-size=\"10\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">Grp IV: H₂S+NH₄OH | Grp V: (NH₄)₂CO₃</text></svg>");

  DG['prac12_func_groups'] = bilingualPracticalSvg('prac12_func_groups', "Organic Functional Group Tests", "<svg viewBox=\"0 0 360 155\" role=\"img\" aria-label=\"Organic Functional Group Tests\"><rect x=\"28\" y=\"24\" width=\"96\" height=\"106\" rx=\"8\" fill=\"var(--chem-soft)\" stroke=\"var(--chem)\" stroke-width=\"1.6\"/><text x=\"76\" y=\"48\" font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\" fill=\"var(--chem)\">−OH (Alcohol)</text><text x=\"76\" y=\"76\" font-size=\"9.5\" text-anchor=\"middle\" fill=\"currentColor\">Cerric NH₄ Nitrate</text><text x=\"76\" y=\"98\" font-size=\"10\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#dc2626\">→ Red Colour</text><rect x=\"132\" y=\"24\" width=\"96\" height=\"106\" rx=\"8\" fill=\"var(--chem-soft)\" stroke=\"var(--chem)\" stroke-width=\"1.6\"/><text x=\"180\" y=\"48\" font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\" fill=\"var(--chem)\">−CHO (Aldehyde)</text><text x=\"180\" y=\"76\" font-size=\"9.5\" text-anchor=\"middle\" fill=\"currentColor\">Tollens’ / Fehling’s</text><text x=\"180\" y=\"98\" font-size=\"10\" font-weight=\"700\" text-anchor=\"middle\" fill=\"var(--hi)\">→ Silver Mirror / Red</text><rect x=\"236\" y=\"24\" width=\"96\" height=\"106\" rx=\"8\" fill=\"var(--chem-soft)\" stroke=\"var(--chem)\" stroke-width=\"1.6\"/><text x=\"284\" y=\"48\" font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\" fill=\"var(--chem)\">−COOH (Acid)</text><text x=\"284\" y=\"76\" font-size=\"9.5\" text-anchor=\"middle\" fill=\"currentColor\">NaHCO₃ Solution</text><text x=\"284\" y=\"98\" font-size=\"10\" font-weight=\"700\" text-anchor=\"middle\" fill=\"var(--chem)\">→ CO₂ Effervescence</text></svg>");

  DG['prac12_daniell_cell'] = bilingualPracticalSvg('prac12_daniell_cell', "Daniell Cell Salt Bridge", "<svg viewBox=\"0 0 360 160\" role=\"img\" aria-label=\"Daniell Cell Salt Bridge\"><rect x=\"50\" y=\"65\" width=\"75\" height=\"65\" fill=\"var(--chem-soft)\" stroke=\"var(--chem)\" stroke-width=\"1.6\"/><rect x=\"235\" y=\"65\" width=\"75\" height=\"65\" fill=\"var(--phys-soft)\" stroke=\"var(--phys)\" stroke-width=\"1.6\"/><rect x=\"72\" y=\"42\" width=\"12\" height=\"72\" fill=\"#64748b\"/><rect x=\"276\" y=\"42\" width=\"12\" height=\"72\" fill=\"#d97706\"/><path d=\"M110,80 V48 H250 V80\" fill=\"none\" stroke=\"var(--hi)\" stroke-width=\"10\"/><text x=\"180\" y=\"52\" font-size=\"9\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#fff\">Salt Bridge</text><path d=\"M78,42 V20 H282 V42\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/><circle cx=\"180\" cy=\"20\" r=\"10\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.6\"/><text x=\"180\" y=\"24\" font-size=\"10\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">V</text><text x=\"87\" y=\"146\" font-size=\"10\" font-weight=\"700\" text-anchor=\"middle\" fill=\"var(--chem)\">Zn | ZnSO₄ (Anode −)</text><text x=\"273\" y=\"146\" font-size=\"10\" font-weight=\"700\" text-anchor=\"middle\" fill=\"var(--phys)\">Cu | CuSO₄ (Cathode +)</text></svg>");

  /* Maths Lab Manual 2D SVG Diagrams */
  DG['prac_math_venn'] = bilingualPracticalSvg('prac_math_venn', "Venn Diagram Union & Intersection", "<svg viewBox=\"0 0 360 150\" role=\"img\" aria-label=\"Venn Diagram Union & Intersection\"><circle cx=\"148\" cy=\"74\" r=\"44\" fill=\"var(--math-soft)\" fill-opacity=\".55\" stroke=\"var(--math)\" stroke-width=\"2\"/><circle cx=\"212\" cy=\"74\" r=\"44\" fill=\"var(--hi)\" fill-opacity=\".28\" stroke=\"var(--hi)\" stroke-width=\"2\"/><text x=\"122\" y=\"78\" font-size=\"12\" font-weight=\"700\" fill=\"var(--math)\">A</text><text x=\"180\" y=\"78\" font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">A∩B</text><text x=\"234\" y=\"78\" font-size=\"12\" font-weight=\"700\" fill=\"var(--hi)\">B</text><text x=\"180\" y=\"140\" font-size=\"10\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">n(A ∪ B) = n(A) + n(B) − n(A ∩ B)</text></svg>");

  DG['prac_math_func_map'] = bilingualPracticalSvg('prac_math_func_map', "One-One and Onto Function Mapping", "<svg viewBox=\"0 0 360 150\" role=\"img\" aria-label=\"One-One and Onto Function Mapping\"><ellipse cx=\"105\" cy=\"74\" rx=\"44\" ry=\"52\" fill=\"var(--math-soft)\" stroke=\"var(--math)\" stroke-width=\"1.8\"/><ellipse cx=\"255\" cy=\"74\" rx=\"44\" ry=\"52\" fill=\"var(--hi)\" fill-opacity=\".18\" stroke=\"var(--hi)\" stroke-width=\"1.8\"/><circle cx=\"105\" cy=\"46\" r=\"4\" fill=\"currentColor\"/><circle cx=\"105\" cy=\"74\" r=\"4\" fill=\"currentColor\"/><circle cx=\"105\" cy=\"102\" r=\"4\" fill=\"currentColor\"/><circle cx=\"255\" cy=\"46\" r=\"4\" fill=\"currentColor\"/><circle cx=\"255\" cy=\"74\" r=\"4\" fill=\"currentColor\"/><circle cx=\"255\" cy=\"102\" r=\"4\" fill=\"currentColor\"/><line x1=\"109\" y1=\"46\" x2=\"249\" y2=\"46\" stroke=\"var(--math)\" stroke-width=\"1.8\" marker-end=\"url(#ah)\"/><line x1=\"109\" y1=\"74\" x2=\"249\" y2=\"74\" stroke=\"var(--math)\" stroke-width=\"1.8\" marker-end=\"url(#ah)\"/><line x1=\"109\" y1=\"102\" x2=\"249\" y2=\"102\" stroke=\"var(--math)\" stroke-width=\"1.8\" marker-end=\"url(#ah)\"/><text x=\"105\" y=\"140\" font-size=\"10\" font-weight=\"700\" text-anchor=\"middle\" fill=\"var(--math)\">Domain A</text><text x=\"255\" y=\"140\" font-size=\"10\" font-weight=\"700\" text-anchor=\"middle\" fill=\"var(--hi)\">Codomain B</text></svg>");

  DG['prac_math_max_min'] = bilingualPracticalSvg('prac_math_max_min', "Maxima and Minima Curve", "<svg viewBox=\"0 0 360 155\" role=\"img\" aria-label=\"Maxima and Minima Curve\"><line x1=\"45\" y1=\"125\" x2=\"315\" y2=\"125\" stroke=\"currentColor\" stroke-width=\"1.4\"/><line x1=\"55\" y1=\"22\" x2=\"55\" y2=\"132\" stroke=\"currentColor\" stroke-width=\"1.4\"/><path d=\"M70,110 Q130,22 185,78 T295,45\" fill=\"none\" stroke=\"var(--math)\" stroke-width=\"2.4\"/><circle cx=\"128\" cy=\"54\" r=\"4.5\" fill=\"var(--hi)\"/><circle cx=\"238\" cy=\"102\" r=\"4.5\" fill=\"var(--hi)\"/><line x1=\"95\" y1=\"54\" x2=\"162\" y2=\"54\" stroke=\"var(--hi)\" stroke-dasharray=\"4 3\" stroke-width=\"1.4\"/><line x1=\"205\" y1=\"102\" x2=\"272\" y2=\"102\" stroke=\"var(--hi)\" stroke-dasharray=\"4 3\" stroke-width=\"1.4\"/><text x=\"128\" y=\"38\" font-size=\"10\" font-weight=\"700\" text-anchor=\"middle\" fill=\"var(--hi)\">Local Max (f″ &lt; 0)</text><text x=\"238\" y=\"118\" font-size=\"10\" font-weight=\"700\" text-anchor=\"middle\" fill=\"var(--hi)\">Local Min (f″ &gt; 0)</text></svg>");

  DG['prac_math_integral_lpp'] = bilingualPracticalSvg('prac_math_integral_lpp', "Area Under Curve & LPP Feasible Region", "<svg viewBox=\"0 0 360 155\" role=\"img\" aria-label=\"Area Under Curve & LPP Feasible Region\"><line x1=\"40\" y1=\"122\" x2=\"170\" y2=\"122\" stroke=\"currentColor\" stroke-width=\"1.4\"/><line x1=\"50\" y1=\"26\" x2=\"50\" y2=\"130\" stroke=\"currentColor\" stroke-width=\"1.4\"/><path d=\"M62,92 Q105,34 155,66 L155,122 L62,122 Z\" fill=\"var(--math-soft)\" stroke=\"var(--math)\" stroke-width=\"2\"/><text x=\"108\" y=\"142\" font-size=\"10\" font-weight=\"700\" text-anchor=\"middle\" fill=\"var(--math)\">Area = ∫ y dx</text><line x1=\"205\" y1=\"122\" x2=\"335\" y2=\"122\" stroke=\"currentColor\" stroke-width=\"1.4\"/><line x1=\"215\" y1=\"26\" x2=\"215\" y2=\"130\" stroke=\"currentColor\" stroke-width=\"1.4\"/><polygon points=\"215,122 215,58 268,72 298,122\" fill=\"var(--hi)\" fill-opacity=\".28\" stroke=\"var(--hi)\" stroke-width=\"2\"/><text x=\"272\" y=\"142\" font-size=\"10\" font-weight=\"700\" text-anchor=\"middle\" fill=\"var(--hi)\">LPP Feasible Region</text></svg>");

  /* =========================================================
     2. ATTACH 2D DIAGRAMS TO CLASS 11 PHYSICS EXPERIMENTAL SKILLS
     ========================================================= */
  var es = byId('physics-experimental-skills');
  if (es && Array.isArray(es.sections)) {
    var phys11Map = {
      'lab-vernier-calipers': ['prac_vernier', B('Vernier Calipers: MSR + (VSR × LC) − Zero Error', 'वर्नियर कैलिपर्स: MSR + (VSR × LC) − शून्य त्रुटि')],
      'lab-screw-gauge': ['prac_screw_gauge', B('Screw Gauge: Pitch Scale + (Circular Scale × LC)', 'स्क्रू गेज: पिच पैमाना + (वृत्ताकार पैमाना × LC)')],
      'lab-simple-pendulum': ['prac_pendulum', B('Simple Pendulum: T = 2π√(L/g)', 'सरल लोलक: T = 2π√(L/g)')],
      'lab-meter-scale-moments': ['prac_moments', B('Principle of Moments: m₁d₁ = m₂d₂', 'आघूर्ण सिद्धांत: m₁d₁ = m₂d₂')],
      'lab-young-modulus': ['prac_young_searle', B('Searle’s Apparatus for Young’s Modulus Y', 'यंग प्रत्यास्थता गुणांक Y के लिए सर्ल उपकरण')],
      'lab-surface-tension': ['prac_capillary', B('Capillary Rise Method: T = rhρg / (2 cosθ)', 'केशिका उन्नयन विधि: T = rhρg / (2 cosθ)')],
      'lab-viscosity': ['prac_stokes_visc', B('Stokes’ Law Terminal Velocity Tube', 'स्टोक्स नियम: सीमांत वेग नली')],
      'lab-resonance-tube': ['prac_resonance_tube', B('Resonance Tube: v = 2ν(l₂ − l₁)', 'अनुनाद नली: ध्वनि वेग v = 2ν(l₂ − l₁)')],
      'lab-specific-heat': ['prac_calorimeter', B('Calorimeter Method of Mixtures', 'कैलोरीमीटर मिश्रण विधि')],
      'lab-ohms-law': ['prac_ohms_law', B('Ohm’s Law Circuit Diagram (V = IR)', 'ओम का नियम परिपथ चित्र (V = IR)')],
      'lab-meter-bridge': ['prac12_meter_bridge', B('Meter Bridge Wheatstone Circuit', 'मीटर ब्रिज व्हीटस्टोन परिपथ')],
      'lab-resistivity': ['prac12_meter_bridge', B('Specific Resistance ρ = Xπr²/L', 'विशिष्ट प्रतिरोध ρ = Xπr²/L')],
      'lab-galvanometer-half-deflection': ['prac_galv_half', B('Galvanometer Half-Deflection Circuit', 'गैल्वेनोमीटर अर्ध-विक्षेप परिपथ')],
      'lab-focal-length-parallax': ['prac_optics_bench', B('Optical Bench Parallax & Ray Diagram', 'प्रकाशीय बेंच किरण आरेख')],
      'lab-prism-deviation-graph': ['prac_prism_dev', B('Prism Refraction & Minimum Deviation δ_m', 'प्रिज्म अपवर्तन एवं न्यूनतम विचलन δ_m')],
      'lab-glass-slab-index': ['prac_glass_slab', B('Glass Slab Refraction & Lateral Shift', 'काँच स्लैब अपवर्तन एवं पार्श्व विस्थापन')],
      'lab-pn-junction-characteristics': ['prac_pn_diode', B('PN Junction Diode V-I Characteristics', 'PN संधि डायोड V-I अभिलाक्षणिक वक्र')],
      'lab-zener-characteristics': ['prac_pn_diode', B('Zener Diode Reverse Breakdown V-I Curve', 'ज़ेनर डायोड पश्च भंजन वक्र')],
      'lab-component-identification': ['prac_ohms_law', B('Multimeter & Circuit Component Testing', 'मल्टीमीटर और परिपथ घटक पहचान')],
      'lab-spherometer': ['prac_spherometer', B('Spherometer: R = l²/(6h) + h/2', 'स्फेरोमीटर: वक्रता त्रिज्या R = l²/(6h) + h/2')],
      'lab-concurrent_forces': ['prac_forces_parallelogram', B('Parallelogram Law of Concurrent Forces', 'समांतर चतुर्भुज बल नियम')],
      'lab-inclined_plane_friction': ['prac_inclined_friction', B('Inclined Plane Friction: μ_s = tanθ', 'नत तल घर्षण: μ_s = tanθ')],
      'lab-spring_constant': ['prac_spring', B('Helical Spring Force Constant k', 'कुंडलित स्प्रिंग बल नियतांक k')],
      'lab-boyles-law': ['prac_boyles_cooling', B('Boyle’s Law P-V & Cooling Curve', 'बॉयल नियम P-V एवं शीतलन वक्र')],
      'lab-cooling-curve': ['prac_boyles_cooling', B('Newton’s Law of Cooling T vs t Curve', 'न्यूटन का शीतलन नियम वक्र')],
      'lab-sonometer-frequency': ['prac_sonometer', B('Sonometer Standing Wave & Paper Rider', 'सोनोमीटर अप्रगामी तरंग')],
      'lab-focal-length-uv': ['prac_optics_bench', B('Convex Lens / Concave Mirror u-v Method', 'उत्तल लेंस / अवतल दर्पण u-v विधि')],
      'lab-post-office-box': ['prac12_meter_bridge', B('Wheatstone Principle (Post Office Box)', 'व्हीटस्टोन सिद्धांत (पोस्ट ऑफिस बॉक्स)')],
      'lab-beam-balance': ['prac_beam_balance', B('Physical Beam Balance Null Swings', 'भौतिक तुला शून्य विक्षेप विधि')],
      'lab-cbse-practical-activities': ['prac_ohms_law', B('CBSE Practical Activities Circuit & Optics', 'CBSE प्रायोगिक गतिविधियाँ')],
      'lab-calibration-repeatability': ['prac_vernier', B('Calibration, Zero Error & Repeatability', 'अंशांकन, शून्य त्रुटि एवं पुनरावृत्ति')]
    };
    es.sections.forEach(function (sec) {
      var m = phys11Map[sec.id];
      if (m && !sec.dg) {
        sec.dg = m[0];
        if (!sec.cap) sec.cap = m[1];
      }
    });
  }

  /* =========================================================
     3. UPGRADE CLASS 12 PHYSICS & CHEMISTRY PRACTICALS WITH ALL 2D DIAGRAMS
     ========================================================= */
  var p12 = byId('physics-class-12-practicals');
  if (p12 && Array.isArray(p12.sections)) {
    var existingTitles = p12.sections.map(function (s) { return s.h && s.h.en; });
    if (p12.sections[1] && !p12.sections[1].dg) {
      p12.sections[1].dg = 'prac_optics_bench';
      p12.sections[1].cap = B('Optical Bench Ray Diagram (1/f = 1/v − 1/u)', 'प्रकाशीय बेंच किरण आरेख (1/f = 1/v − 1/u)');
    }
    if (existingTitles.join('|').indexOf('Ohm') === -1) {
      p12.sections.push(
        {
          h: B('15.3 Ohm’s Law & Galvanometer Half-Deflection', '15.3 ओम का नियम एवं गैल्वेनोमीटर अर्ध-विक्षेप'),
          dg: 'prac_ohms_law',
          cap: B('Series Ammeter + Parallel Voltmeter Circuit for R = V/I', 'श्रेणीक्रम अमीटर व समांतरक्रम वोल्टमीटर परिपथ'),
          body: B('<p><b>Ohm’s Law:</b> Plot V vs I graph; slope gives resistance R and resistivity ρ = Rπr²/L. <b>Half-Deflection:</b> Use G = RS/(R − S) and convert galvanometer into ammeter/voltmeter.</p>', '<p><b>ओम का नियम:</b> V-I ग्राफ की ढाल से प्रतिरोध R व प्रतिरोधकता ρ = Rπr²/L निकालें। <b>अर्ध-विक्षेप:</b> G = RS/(R − S) से गैल्वेनोमीटर का प्रतिरोध ज्ञात करें।</p>')
        },
        {
          h: B('15.4 Glass Prism Minimum Deviation & PN Junction Diode', '15.4 काँच प्रिज्म न्यूनतम विचलन एवं PN संधि डायोड'),
          dg: 'prac_prism_dev',
          cap: B('Prism Minimum Deviation δ_m and Refractive Index n', 'प्रिज्म न्यूनतम विचलन δ_m और अपवर्तनांक n'),
          body: B('<p><b>Prism:</b> Measure deviation δ for incidence angles 35°–60°. <b>PN Diode:</b> Plot Forward (mA, knee ≈ 0.7 V for Si) and Reverse (μA) V-I curves.</p>', '<p><b>प्रिज्म:</b> आपतन कोण 35°–60° के लिए विचलन δ मापें। <b>PN डायोड:</b> अग्र अभिनति (mA) व पश्च अभिनति (μA) V-I वक्र खींचें।</p>')
        },
        {
          h: B('15.5 PN Diode V-I Curve & Potentiometer EMF Comparison', '15.5 PN डायोड V-I वक्र एवं विभवमापी से EMF तुलना'),
          dg: 'prac_pn_diode',
          cap: B('Forward knee voltage (0.7 V) & Reverse Zener breakdown', 'अग्र नी-वोल्टेज (0.7 V) एवं पश्च भंजन वक्र'),
          body: B('<p><b>Potentiometer:</b> Balance two cells E₁ and E₂ at lengths l₁ and l₂ so E₁/E₂ = l₁/l₂ without drawing current at null point.</p>', '<p><b>विभवमापी:</b> शून्य विक्षेप पर दोनों सेलों की संतुलन लंबाई l₁ व l₂ मापकर E₁/E₂ = l₁/l₂ ज्ञात करें।</p>')
        }
      );
    }
  }

  var c12 = byId('chemistry-class-12-practicals');
  if (c12 && Array.isArray(c12.sections)) {
    var c12Titles = c12.sections.map(function (s) { return s.h && s.h.en; }).join('|');
    if (c12Titles.indexOf('Salt Analysis') === -1) {
      c12.sections.push(
        {
          h: B('11.2 Systematic Salt Analysis & Flame Test (Cations/Anions)', '11.2 क्रमबद्ध लवण विश्लेषण एवं ज्वाला परीक्षण'),
          dg: 'prac12_salt_flame',
          cap: B('Group I–V Cation Reagents & Characteristic Flame Colours', 'समूह I–V धनायन अभिकर्मक एवं ज्वाला रंग'),
          body: B('<p><b>Anions:</b> Dilute H₂SO₄ (CO₃²⁻, S²⁻, SO₃²⁻, NO₂⁻), Conc. H₂SO₄ (Cl⁻, Br⁻, I⁻, NO₃⁻), Independent (SO₄²⁻, PO₄³⁻). <b>Cations:</b> Group I (Pb²⁺), II (Cu²⁺), III (Fe³⁺, Al³⁺), IV (Zn²⁺, Mn²⁺), V (Ca²⁺, Sr²⁺, Ba²⁺).</p>', '<p><b>ऋणायन:</b> तनु H₂SO₄, सांद्र H₂SO₄ एवं स्वतंत्र परीक्षण। <b>धनायन:</b> समूह I से V तक क्रमबद्ध अवक्षेपण और ज्वाला परीक्षण।</p>')
        },
        {
          h: B('11.3 Organic Functional Group Tests (−OH, −CHO, −COOH)', '11.3 कार्बनिक क्रियात्मक समूह परीक्षण (−OH, −CHO, −COOH)'),
          dg: 'prac12_func_groups',
          cap: B('Cerric Ammonium Nitrate, Tollens’/Fehling’s & NaHCO₃ Tests', 'सेरिक अमोनियम नाइट्रेट, टॉलेन/फेलिंग व NaHCO₃ परीक्षण'),
          body: B('<p><b>Alcohol (−OH):</b> Red colour with Cerric Ammonium Nitrate. <b>Aldehyde (−CHO):</b> Silver mirror with Tollens’ reagent & red Cu₂O with Fehling’s. <b>Carboxylic (−COOH):</b> Brisk CO₂ effervescence with NaHCO₃.</p>', '<p><b>ऐल्कोहॉल:</b> सेरिक अमोनियम नाइट्रेट से लाल रंग। <b>ऐल्डिहाइड:</b> टॉलेन अभिकर्मक से रजत दर्पण। <b>कार्बोक्सिलिक अम्ल:</b> NaHCO₃ से तेज़ CO₂ बुदबुदाहट।</p>')
        },
        {
          h: B('11.4 Electrochemical Cell (Daniell Cell EMF)', '11.4 वैद्युत रासायनिक सेल (डेनियल सेल EMF)'),
          dg: 'prac12_daniell_cell',
          cap: B('Zn|Zn²⁺ || Cu²⁺|Cu Salt Bridge Cell (E° = 1.10 V)', 'Zn|Zn²⁺ || Cu²⁺|Cu लवण सेतु सेल (E° = 1.10 V)'),
          body: B('<p><b>Cell Reaction:</b> Zn(s) + Cu²⁺(aq) → Zn²⁺(aq) + Cu(s). Salt bridge (KCl/KNO₃ agar) maintains electrical neutrality and prevents liquid junction potential.</p>', '<p><b>सेल अभिक्रिया:</b> Zn(s) + Cu²⁺(aq) → Zn²⁺(aq) + Cu(s)। लवण सेतु वैद्युत उदासीनता बनाए रखता है।</p>')
        }
      );
    }
  }

  /* =========================================================
     4. ADD CLASS 11 CHEMISTRY BOARD PRACTICALS CHAPTER
     ========================================================= */
  if (!byId('chemistry-class-11-practicals')) {
    CH.push({
      id: 'chemistry-class-11-practicals',
      cls: 11,
      subject: 'chemistry',
      ord: 10,
      title: B('10. Class 11 Board Practicals (Titration, pH & Salt Analysis)', '10. कक्षा 11 बोर्ड प्रैक्टिकल (अनुमापन, pH एवं लवण विश्लेषण)'),
      blurb: B('Complete NCERT Class 11 Chemistry practicals with 2D apparatus diagrams: Acid-Base Titration, Universal pH Scale, Equilibrium Shift & Qualitative Analysis.', 'NCERT कक्षा 11 रसायन के सभी बोर्ड प्रैक्टिकल 2D चित्रों सहित: अम्ल-क्षार अनुमापन, pH पैमाना, साम्य विस्थापन और लवण विश्लेषण।'),
      sections: [
        {
          h: B('10.1 Acid-Base Volumetric Titration (NaOH vs Oxalic Acid / HCl vs Na₂CO₃)', '10.1 अम्ल-क्षार आयतनमितीय अनुमापन'),
          dg: 'prac11_titration_ab',
          cap: B('Burette + Conical Flask Endpoint with Phenolphthalein / Methyl Orange', 'ब्यूरेट व शंक्वाकार फ्लास्क अनुमापन'),
          body: B('<p><b>Principle:</b> Prepare standard M/10 Oxalic acid or Na₂CO₃ solution and titrate against NaOH or HCl using M₁V₁/n₁ = M₂V₂/n₂. Read lower meniscus for colourless solutions.</p>', '<p><b>सिद्धांत:</b> मानक M/10 ऑक्सैलिक अम्ल या Na₂CO₃ विलयन बनाकर M₁V₁/n₁ = M₂V₂/n₂ से अज्ञात मोलरता ज्ञात करें। रंगहीन विलयन में निचला मेनिस्कस पढ़ें।</p>')
        },
        {
          h: B('10.2 pH Determination (pH Paper & Universal Indicator)', '10.2 pH मान ज्ञात करना (pH पेपर व सार्वत्रिक सूचक)'),
          dg: 'prac11_ph_scale',
          cap: B('Universal Indicator Color Scale (pH 0–14)', 'सार्वत्रिक सूचक रंग पैमाना (pH 0–14)'),
          body: B('<p><b>Method:</b> Compare colour of fruit juices, acids, bases and salt solutions on pH paper against the standard 0–14 chart (pH = −log₁₀[H⁺]).</p>', '<p><b>विधि:</b> अम्ल, क्षार और लवण विलयनों का रंग मानक 0–14 pH चार्ट से मिलाकर pH ज्ञात करें।</p>')
        },
        {
          h: B('10.3 Systematic Salt Analysis & Flame Test', '10.3 क्रमबद्ध लवण विश्लेषण एवं ज्वाला परीक्षण'),
          dg: 'prac12_salt_flame',
          cap: B('Dry Heating, Flame Test & Wet Group Tests', 'शुष्क तापन, ज्वाला परीक्षण व समूह अभिकर्मक'),
          body: B('<p><b>Identification:</b> Test one acidic radical (anion) and one basic radical (cation) via dry flame tests and wet group precipitation.</p>', '<p><b>पहचान:</b> शुष्क ज्वाला परीक्षण और आर्द्र समूह परीक्षणों द्वारा एक अम्लीय और एक क्षारीय मूलक की पहचान करें।</p>')
        }
      ],
      formulas: [
        [B('Molarity Titration Law', 'मोलरता अनुमापन सूत्र'), F('M₁V₁', 'n₁') + ' = ' + F('M₂V₂', 'n₂')],
        [B('pH Relation', 'pH संबंध'), 'pH = −log₁₀[H⁺], pH + pOH = 14']
      ],
      examples: [
        ['fnd', '20 mL of 0.1 M Na₂CO₃ neutralises 25 mL HCl. Find molarity of HCl.', '20 mL 0.1 M Na₂CO₃ से 25 mL HCl उदासीन होता है। HCl की मोलरता निकालें।', 'Na₂CO₃ + 2HCl → 2NaCl + H₂O + CO₂ ⇒ M₂ = (2 × 0.1 × 20)/25 = 0.16 M.', 'M₂ = (2 × 0.1 × 20)/25 = 0.16 M।']
      ],
      rev: { en: ['Rinse burette with titrant and pipette with analyte before use.', 'Always read lower meniscus for colourless solutions.'], hi: ['उपयोग से पहले ब्यूरेट को उसी विलयन से धोएँ।', 'रंगहीन विलयन में हमेशा निचला मेनिस्कस पढ़ें।'] }
    });
  }

  /* =========================================================
     5. ADD CLASS 11 & 12 MATHS NCERT LAB MANUAL PRACTICALS
     ========================================================= */
  if (!byId('maths-class-11-practicals')) {
    CH.push({
      id: 'maths-class-11-practicals',
      cls: 11,
      subject: 'maths',
      ord: 15,
      title: B('15. Class 11 NCERT Maths Lab Activities & Practicals', '15. कक्षा 11 NCERT गणित लैब प्रैक्टिकल एवं गतिविधियाँ'),
      blurb: B('CBSE/NCERT Class 11 Mathematics Lab Manual activities with 2D diagrams: Venn Diagrams, Functions, Trig Graphs & Conic Sections.', 'NCERT कक्षा 11 गणित लैब मैनुअल प्रैक्टिकल 2D चित्रों सहित: वेन आरेख, फलन, त्रिकोणमिति ग्राफ और शांकव परिच्छेद।'),
      sections: [
        {
          h: B('15.1 Set Operations via Venn Diagrams', '15.1 वेन आरेख द्वारा समुच्चय संक्रियाएँ'),
          dg: 'prac_math_venn',
          cap: B('Visualizing A ∪ B, A ∩ B, A − B and De Morgan’s Laws', 'A ∪ B, A ∩ B और डी-मॉर्गन नियम का सत्यापन'),
          body: B('<p><b>Activity:</b> Verify n(A ∪ B) = n(A) + n(B) − n(A ∩ B) and (A ∪ B)′ = A′ ∩ B′ using shaded Venn region cutouts.</p>', '<p><b>गतिविधि:</b> छायांकित वेन आरेख से n(A ∪ B) = n(A) + n(B) − n(A ∩ B) और डी-मॉर्गन नियमों का सत्यापन करें।</p>')
        },
        {
          h: B('15.2 Relations vs Functions & Mapping Activity', '15.2 संबंध बनाम फलन एवं प्रतिचित्रण गतिविधि'),
          dg: 'prac_math_func_map',
          cap: B('Domain–Codomain Arrow Mapping & Vertical Line Test', 'प्रांत–सहप्रांत तीर प्रतिचित्रण'),
          body: B('<p><b>Activity:</b> Distinguish a relation from a function: every element in Domain A must have a unique image in Codomain B.</p>', '<p><b>गतिविधि:</b> जाँचें कि प्रांत A के प्रत्येक अवयव का सहप्रांत B में अद्वितीय प्रतिबिंब हो तभी वह फलन होता है।</p>')
        }
      ],
      formulas: [
        [B('Inclusion–Exclusion', 'समुच्चय सूत्र'), 'n(A ∪ B) = n(A) + n(B) − n(A ∩ B)'],
        [B('Radian–Degree', 'रेडियन–डिग्री'), '1 rad = ' + F('180°', 'π')]
      ],
      examples: [
        ['fnd', 'If n(A)=25, n(B)=18, n(A∩B)=7, find n(A∪B).', 'यदि n(A)=25, n(B)=18, n(A∩B)=7 हो तो n(A∪B) निकालें।', 'n(A∪B) = 25 + 18 − 7 = 36.', 'n(A∪B) = 25 + 18 − 7 = 36।']
      ],
      rev: { en: ['Every function is a relation, but not every relation is a function.'], hi: ['प्रत्येक फलन एक संबंध है, पर प्रत्येक संबंध फलन नहीं होता।'] }
    });
  }

  if (!byId('maths-class-12-practicals')) {
    CH.push({
      id: 'maths-class-12-practicals',
      cls: 12,
      subject: 'maths',
      ord: 14,
      title: B('14. Class 12 NCERT Maths Lab Activities & Practicals', '14. कक्षा 12 NCERT गणित लैब प्रैक्टिकल एवं गतिविधियाँ'),
      blurb: B('CBSE/NCERT Class 12 Mathematics Lab Manual activities with 2D diagrams: One-One/Onto Functions, Maxima/Minima, Definite Integral Area & LPP.', 'NCERT कक्षा 12 गणित लैब प्रैक्टिकल 2D चित्रों सहित: एकैकी/आच्छादक फलन, उच्चिष्ठ/निम्निष्ठ, निश्चित समाकलन क्षेत्रफल और LPP।'),
      sections: [
        {
          h: B('14.1 One-One & Onto Function Verification', '14.1 एकैकी एवं आच्छादक फलन का सत्यापन'),
          dg: 'prac_math_func_map',
          cap: B('Bijective Mapping: One-One (Injective) + Onto (Surjective)', 'एकैकी आच्छादक प्रतिचित्रण'),
          body: B('<p><b>Activity:</b> Verify f(x₁) = f(x₂) ⇒ x₁ = x₂ (One-One) and Range = Codomain (Onto) using arrow diagrams.</p>', '<p><b>गतिविधि:</b> तीर आरेख द्वारा एकैकी (f(x₁)=f(x₂) ⇒ x₁=x₂) और आच्छादक (परिसर = सहप्रांत) फलन की जाँच करें।</p>')
        },
        {
          h: B('14.2 Local Maxima & Minima (Derivative Sign Test)', '14.2 स्थानीय उच्चिष्ठ एवं निम्निष्ठ (अवकलज परीक्षण)'),
          dg: 'prac_math_max_min',
          cap: B('f′(x) = 0 Critical Points & Second Derivative f″(x) Test', 'f′(x) = 0 क्रांतिक बिंदु व द्वितीय अवकलज परीक्षण'),
          body: B('<p><b>Activity:</b> At stationary point f′(c) = 0, if f″(c) &lt; 0 then local maximum; if f″(c) &gt; 0 then local minimum.</p>', '<p><b>गतिविधि:</b> f′(c) = 0 पर यदि f″(c) &lt; 0 हो तो स्थानीय उच्चिष्ठ और f″(c) &gt; 0 हो तो स्थानीय निम्निष्ठ होता है।</p>')
        },
        {
          h: B('14.3 Definite Integral Area & LPP Corner-Point Method', '14.3 निश्चित समाकलन क्षेत्रफल एवं रैखिक प्रोग्रामन (LPP)'),
          dg: 'prac_math_integral_lpp',
          cap: B('Area = ∫ₐᵇ f(x) dx and Feasible Region Corner Vertices', 'क्षेत्रफल = ∫ y dx और LPP सुसंगत क्षेत्र'),
          body: B('<p><b>Activity:</b> Approximate ∫ₐᵇ y dx using rectangular strips and optimise Z = ax + by at corner vertices of the feasible polygon.</p>', '<p><b>गतिविधि:</b> वक्र के नीचे आयताकार पट्टियों से क्षेत्रफल निकालें और LPP के कोनीय बिंदुओं पर Z = ax + by का अधिकतम/न्यूनतम मान ज्ञात करें।</p>')
        }
      ],
      formulas: [
        [B('Second Derivative Test', 'द्वितीय अवकलज परीक्षण'), 'f′(c)=0, f″(c)&lt;0 ⇒ Max; f″(c)&gt;0 ⇒ Min'],
        [B('Area Under Curve', 'वक्र क्षेत्रफल'), 'A = ∫ₐᵇ |y| dx']
      ],
      examples: [
        ['fnd', 'Maximise Z = 3x + 4y for vertices (0,0), (4,0), (2,3), (0,4).', 'शीर्ष (0,0), (4,0), (2,3), (0,4) पर Z = 3x + 4y का अधिकतम मान निकालें।', 'Z(2,3)=18 is maximum (at (0,4) Z=16, at (4,0) Z=12).', 'Z(2,3) = 18 अधिकतम है।']
      ],
      rev: { en: ['Always check all corner points of the bounded LPP feasible region.'], hi: ['परिबद्ध LPP सुसंगत क्षेत्र के सभी कोनीय बिंदुओं की जाँच करें।'] }
    });
  }

  var uCh = byId('physics-units-dimensions');
  if (uCh && Array.isArray(uCh.sections)) {
    uCh.sections.forEach(function (sec) {
      var ttl = (sec.h && sec.h.en) || '';
      if (/1\.10\s+Vernier/i.test(ttl)) { sec.dg = 'prac_vernier'; sec.cap = B('Vernier Calipers: MSR + (VSR × LC) − Zero Error', 'वर्नियर कैलिपर्स: MSR + (VSR × LC) − शून्य त्रुटि'); }
      if (/1\.11\s+Screw/i.test(ttl)) { sec.dg = 'prac_screw_gauge'; sec.cap = B('Screw Gauge: Pitch Scale + (Circular Scale × LC)', 'स्क्रू गेज: पिच पैमाना + (वृत्ताकार पैमाना × LC)'); }
    });
  }
})();