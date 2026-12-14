/* Class 12 Physics & Chemistry Board Practicals (CBSE / ISC / NCERT) with 2D SVG Apparatus + 3D PBR Models */
(function(){
'use strict';
var CH=window.VENU_CHAPTERS_DATA||[];
var DG=window.VENU_DG||{};
  function bilingualDiagram(svg, titleEn, titleHi) {
    function escapeXml(value) {
      return String(value).replace(/[&<>"']/g, function (ch) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' }[ch]; });
    }
    return function (lang) {
      var title = escapeXml(lang === 'hi' ? titleHi : titleEn);
      var markup = svg.replace(/<svg\b([^>]*)>/, function (_match, attrs) {
        attrs = attrs.replace(/\s+aria-label="[^"]*"/, '');
        if (!/\sxmlns=/.test(attrs)) attrs += ' xmlns="http://www.w3.org/2000/svg"';
        return '<svg' + attrs + ' role="img" aria-label="' + title + '"><title>' + title + '</title><desc>' + title + '</desc>';
      });
      return markup;
    };
  }

var B=function(en,hi){return {en:en,hi:hi};};
var byId=function(id){return CH.filter(function(x){return x.id===id;})[0];};

DG['prac12_meter_bridge']=bilingualDiagram('<svg viewBox="0 0 360 180" role="img" aria-label="Meter Bridge Wheatstone apparatus"><rect x="30" y="130" width="300" height="12" fill="var(--phys-soft)" stroke="var(--phys)" stroke-width="1.6"/><line x1="40" y1="120" x2="320" y2="120" stroke="var(--hi)" stroke-width="2.4"/><path d="M40,120 V45 H115" fill="none" stroke="currentColor" stroke-width="1.8"/><rect x="115" y="34" width="42" height="22" fill="var(--phys-soft)" stroke="var(--phys)" stroke-width="1.5"/><text x="136" y="49" font-size="11" font-weight="700" text-anchor="middle" fill="var(--phys)">R</text><line x1="157" y1="45" x2="205" y2="45" stroke="currentColor" stroke-width="1.8"/><rect x="205" y="34" width="42" height="22" fill="var(--phys-soft)" stroke="var(--phys)" stroke-width="1.5"/><text x="226" y="49" font-size="11" font-weight="700" text-anchor="middle" fill="var(--phys)">X</text><path d="M247,45 H320 V120" fill="none" stroke="currentColor" stroke-width="1.8"/><line x1="181" y1="45" x2="181" y2="85" stroke="currentColor" stroke-width="1.5"/><circle cx="181" cy="95" r="11" fill="var(--paper)" stroke="var(--hi)" stroke-width="1.8"/><text x="181" y="99" font-size="11" font-weight="700" text-anchor="middle" fill="var(--hi)">G</text><line x1="181" y1="106" x2="181" y2="120" stroke="var(--hi)" stroke-width="1.6"/><text x="110" y="160" font-size="11" font-weight="700" fill="currentColor">l cm</text><text x="245" y="160" font-size="11" font-weight="700" fill="currentColor">(100 − l) cm</text></svg>', "Metre bridge experiment", "मीटर सेतु प्रयोग");
DG['prac12_titration_kmno4']=bilingualDiagram('<svg viewBox="0 0 360 190" role="img" aria-label="KMnO4 vs Oxalic Acid / Mohr Salt Titration"><rect x="158" y="14" width="16" height="88" fill="var(--chem-soft)" stroke="var(--chem)" stroke-width="1.8"/><line x1="166" y1="102" x2="166" y2="114" stroke="var(--hi)" stroke-width="2"/><polygon points="140,170 192,170 174,122 158,122" fill="var(--chem-soft)" stroke="var(--chem)" stroke-width="1.8"/><rect x="148" y="150" width="36" height="19" fill="var(--hi)" fill-opacity=".35"/><text x="245" y="55" font-size="11" font-weight="700" fill="var(--chem)">Burette: KMnO₄</text><text x="245" y="74" font-size="10" fill="currentColor">(Self-Indicator)</text><text x="245" y="156" font-size="11" font-weight="700" fill="var(--hi)">Flask: Mohr’s Salt + H₂SO₄</text></svg>', "Potassium permanganate titration", "पोटैशियम परमैंगनेट अनुमापन");
if(!byId('physics-class-12-practicals')){
  CH.push({
    id:'physics-class-12-practicals',
    cls:12,
    subject:'physics',
    ord:15,
    title:B('15. Class 12 Board Practicals & Lab Experiments','15. कक्षा 12 बोर्ड प्रैक्टिकल एवं प्रयोगशाला प्रयोग'),
    blurb:B('Complete CBSE/ISC Class 12 Physics board practicals: Meter Bridge, Potentiometer, Ohm’s Law, Optical Bench (Mirror/Lens) & Prism Deviation.','CBSE/ISC कक्षा 12 भौतिकी के सभी बोर्ड प्रैक्टिकल: मीटर ब्रिज, विभवमापी, ओम का नियम, दर्पण/लेंस फोकस दूरी और प्रिज्म विचलन।'),
    sections:[
      {
        h:B('15.1 Meter Bridge & Potentiometer (Resistance & EMF)','15.1 मीटर ब्रिज एवं विभवमापी (प्रतिरोध व वि.वा.बल)'),
        dg:'prac12_meter_bridge',
        d3:'pbr_phys4_capstan',
        cap:B('Balanced Wheatstone bridge on 100 cm uniform wire: X = R(100 − l)/l','100 cm तार पर संतुलित व्हीटस्टोन सेतु: X = R(100 − l)/l'),
        cap3:B('Interactive 3D Lab Setup — adjust parameters with controls below','इंटरैक्टिव 3D प्रयोगशाला मॉडल — नीचे दिए गए बटन से मान बदलें'),
        body:B('<p><b>Aim & Formula:</b> Find unknown resistance X using X = R(100 − l)/l and resistivity ρ = Xπr²/L. Keep null point l between 30 cm and 70 cm to minimize end-resistance error.</p><p><b>Precautions (NCERT):</b> Clean wire ends with sandpaper, avoid sliding the jockey tightly (which scrapes wire thickness), and take readings with R and X interchanged.</p>','<p><b>उद्देश्य व सूत्र:</b> X = R(100 − l)/l से अज्ञात प्रतिरोध तथा ρ = Xπr²/L से प्रतिरोधकता ज्ञात करना। त्रुटि कम रखने के लिए शून्य विक्षेप बिंदु l को 30–70 cm के बीच रखें।</p><p><b>सावधानियाँ (NCERT):</b> जॉकी को तार पर रगड़ें नहीं और एक बार R व X को आपस में बदलकर भी पाठ्यांक लें।</p>')
      },
      {
        h:B('15.2 Optical Bench: Concave Mirror, Convex Lens & Glass Prism','15.2 प्रकाशीय बेंच: अवतल दर्पण, उत्तल लेंस एवं प्रिज्म'),
        d3:'pbr_math_cone_cut',
        cap3:B('Interactive 3D Ray/Optics geometry — drag to inspect angles','इंटरैक्टिव 3D प्रकाशिकी मॉडल — कोण देखने के लिए घुमाएँ'),
        body:B('<p><b>Mirror & Lens Formulae:</b> Concave mirror 1/f = 1/v + 1/u; Convex lens 1/f = 1/v − 1/u (with sign convention). Remove parallax tip-to-tip between object needle and inverted image.</p><p><b>Prism Minimum Deviation:</b> Plot i vs δ curve to find δ_m and refractive index n = sin[(A+δ_m)/2] / sin(A/2).</p>','<p><b>दर्पण व लेंस सूत्र:</b> अवतल दर्पण 1/f = 1/v + 1/u तथा उत्तल लेंस 1/f = 1/v − 1/u। पिनों की नोक मिलाकर लंबन (parallax) दूर करें।</p><p><b>प्रिज्म प्रयोग:</b> i और δ के बीच ग्राफ बनाकर न्यूनतम विचलन δ_m और अपवर्तनांक n निकालें।</p>')
      }
    ],
    formulas:[
      [B('Meter bridge','मीटर ब्रिज'),'X = R(100 − l)/l ; ρ = Xπr²/L'],
      [B('Potentiometer EMF ratio','विभवमापी वि.वा.बल अनुपात'),'E₁/E₂ = l₁/l₂ ; r = R(l₁/l₂ − 1)'],
      [B('Prism refractive index','प्रिज्म अपवर्तनांक'),'n = sin[(A + δ_m)/2] / sin(A/2)']
    ],
    examples:[
      ['fnd','In a meter bridge with R = 10 Ω, null point is at l = 40 cm. Find X.','मीटर ब्रिज में R = 10 Ω पर संतुलन बिंदु l = 40 cm है। X ज्ञात करें।','X = 10 × (100−40)/40 = 15 Ω.','X = 10 × 60/40 = 15 Ω।']
    ],
    rev:{en:['Always keep null point in middle 30–70 cm range.','Remove parallax completely before recording u and v.'],hi:['शून्य बिंदु हमेशा 30–70 cm के बीच रखें।','u और v पढ़ने से पहले लंबन (parallax) पूरी तरह हटाएँ।']}
  });
}

if(!byId('chemistry-class-12-practicals')){
  CH.push({
    id:'chemistry-class-12-practicals',
    cls:12,
    subject:'chemistry',
    ord:11,
    title:B('11. Class 12 Board Practicals (Titration & Salt Analysis)','11. कक्षा 12 बोर्ड प्रैक्टिकल (अनुमापन एवं लवण विश्लेषण)'),
    blurb:B('CBSE/ISC Class 12 Chemistry practicals: KMnO₄ vs Mohr’s Salt/Oxalic Acid titration, Systematic Cation/Anion Salt Analysis & Functional Group Tests.','CBSE/ISC कक्षा 12 रसायन प्रैक्टिकल: KMnO₄ अनुमापन, धनायन-ऋणायन लवण विश्लेषण और क्रियात्मक समूह परीक्षण।'),
    sections:[
      {
        h:B('11.1 Redox Titration: KMnO₄ vs Mohr’s Salt & Oxalic Acid','11.1 रेडॉक्स अनुमापन: KMnO₄ बनाम मोहर लवण व ऑक्सैलिक अम्ल'),
        dg:'prac12_titration_kmno4',
        d3:'pbr_chem_titration',
        cap:B('KMnO₄ acts as self-indicator; permanent pale pink endpoint in acidic H₂SO₄ medium','KMnO₄ स्वतः सूचक है; अम्लीय माध्यम में स्थायी हल्का गुलाबी रंग अंत्य बिंदु है'),
        cap3:B('Interactive 3D Glass Burette & Conical Flask — adjust pH/color below','इंटरैक्टिव 3D काँच ब्यूरेट व फ्लास्क मॉडल'),
        body:B('<p><b>Reactions & Molarity Equation:</b> MnO₄⁻ + 5Fe²⁺ + 8H⁺ → Mn²⁺ + 5Fe³⁺ + 4H₂O ⇒ 5 M₁V₁(KMnO₄) = 1 M₂V₂(Mohr’s salt). Always add dilute H₂SO₄ (never HCl or HNO₃) to prevent Cl₂ oxidation. Heat oxalic acid to 60–70°C before titrating.</p>','<p><b>समीकरण:</b> 5 M₁V₁(KMnO₄) = 1 M₂V₂(मोहर लवण)। माध्यम के लिए हमेशा तनु H₂SO₄ लें (HCl या HNO₃ नहीं)। ऑक्सैलिक अम्ल को 60–70°C तक गर्म करके अनुमापन करें।</p>')
      },
      {
        h:B('11.2 Qualitative Salt Analysis & Functional Group Tests','11.2 गुणात्मक लवण विश्लेषण एवं क्रियात्मक समूह परीक्षण'),
        d3:'pbr_chem_frost',
        cap3:B('Interactive 3D Molecular/Crystal Visualization','इंटरैक्टिव 3D आणविक संरचना'),
        body:B('<p><b>Cation Groups:</b> Gr I (Pb²⁺ as PbCl₂ with dil HCl), Gr II (Cu²⁺/As³⁺ with H₂S in acidic medium), Gr III (Fe³⁺/Al³⁺ with NH₄OH + NH₄Cl), Gr IV (Zn²⁺/Mn²⁺/Ni²⁺/Co²⁺ with H₂S in basic medium), Gr V (Ba²⁺/Sr²⁺/Ca²⁺ with (NH₄)₂CO₃).</p><p><b>Organic Functional Groups:</b> Alcohol (Ceric ammonium nitrate red), Phenol (Neutral FeCl₃ violet), Aldehyde (Tollens’ silver mirror / Fehling red ppt), Carboxylic acid (NaHCO₃ brisk effervescence).</p>','<p><b>धनायन समूह:</b> समूह I (Pb²⁺), समूह II (Cu²⁺), समूह III (Fe³⁺/Al³⁺), समूह IV (Zn²⁺/Ni²⁺), समूह V (Ba²⁺/Ca²⁺)।</p><p><b>क्रियात्मक समूह:</b> ऐल्कोहॉल (सेरिक अमोनियम नाइट्रेट), फीनॉल (FeCl₃ बैंगनी), ऐल्डिहाइड (टॉलेन रजत दर्पण) और अम्ल (NaHCO₃ बुदबुदाहट)।</p>')
      }
    ],
    formulas:[
      [B('KMnO₄ vs Mohr’s salt','KMnO₄ बनाम मोहर लवण'),'5 M₁V₁ (KMnO₄) = 1 M₂V₂ (Mohr’s salt)'],
      [B('KMnO₄ vs Oxalic acid','KMnO₄ बनाम ऑक्सैलिक अम्ल'),'2 M₁V₁ (KMnO₄) = 5 M₂V₂ (Oxalic acid)']
    ],
    examples:[
      ['fnd','20 mL of 0.1 M Mohr’s salt requires 20 mL of KMnO₄. Find molarity of KMnO₄.','20 mL, 0.1 M मोहर लवण के लिए 20 mL KMnO₄ लगता है। KMnO₄ की मोलरता ज्ञात करें।','5×M₁×20 = 1×0.1×20 ⇒ M₁ = 0.02 M.','M₁ = 0.1 / 5 = 0.02 M।']
    ],
    rev:{en:['Never use HCl or HNO₃ to acidify KMnO₄ titration.','Record burette upper meniscus for dark KMnO₄ solution.'],hi:['KMnO₄ अनुमापन में कभी HCl या HNO₃ न मिलाएँ।','गहरे KMnO₄ विलयन के लिए ब्यूरेट का ऊपरी मेनिस्कस पढ़ें।']}
  });
}
})();
