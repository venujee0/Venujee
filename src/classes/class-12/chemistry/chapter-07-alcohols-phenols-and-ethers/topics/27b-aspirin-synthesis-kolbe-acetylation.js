(function(){
  'use strict';
  var ch = (window.VENU_CHAPTERS_DATA || []).filter(function(x){ return x.id === 'chemistry-alcohols-phenols-and-ethers'; })[0];
  if (!ch || !Array.isArray(ch.sections)) return;
  if (ch.sections.some(function(s){ return s.id === 'chem12-aspirin-synthesis'; })) return;
  var B = function(en, hi){ return { en: en, hi: hi }; };
  ch.sections.push({
    id: 'chem12-aspirin-synthesis',
    syllabusTag: B('JEE Advanced 2026–27 (Phenols) & Practical Chemistry','JEE Advanced 2026–27 (फीनॉल) एवं प्रायोगिक रसायन'),
    h: B('7.28 Synthesis of Aspirin (Acetylsalicylic Acid)','7.28 एस्पिरिन (एसिटिलसैलिसिलिक अम्ल) का संश्लेषण'),
    body: B(
      '<p><b>Core Concept:</b> Aspirin (2-acetoxybenzoic acid) is synthesised from phenol in two key steps: (1) <b>Kolbe–Schmitt carboxylation</b> of sodium phenoxide with CO₂ (400 K, 4–7 atm) followed by acidification gives <b>salicylic acid</b> (2-hydroxybenzoic acid); (2) <b>Acetylation</b> of the phenolic –OH group of salicylic acid with acetic anhydride (CH₃CO)₂O in the presence of an acid catalyst (conc. H₂SO₄ or H₃PO₄) yields <b>aspirin</b> and acetic acid.</p>' +
      '<h3>Key Equations & Conditions</h3>' +
      '<p class="fx">C₆H₅OH + NaOH → C₆H₅ONa + CO₂ (400 K, 4–7 atm) → [H⁺] → o-HO–C₆H₄–COOH (Salicylic acid)</p>' +
      '<p class="fx">o-HO–C₆H₄–COOH + (CH₃CO)₂O —[H⁺, 325–335 K]→ o-(CH₃COO)–C₆H₄–COOH (Aspirin) + CH₃COOH</p>' +
      '<h3>Why Acetylation Targets Phenolic –OH</h3>' +
      '<p>In salicylic acid, the carboxylic –COOH group stays intact while the nucleophilic phenolic –OH attacks the electrophilic carbonyl carbon of acetic anhydride. Neutral FeCl₃ test gives a <b>violet colour</b> with unreacted salicylic acid (free phenolic –OH), whereas pure aspirin gives <b>no violet colour</b>.</p>' +
      '<h3>Worked Example (JEE / Practical)</h3>' +
      '<p><b>Q:</b> 13.8 g of salicylic acid (M = 138 g/mol) is treated with 15.3 g of acetic anhydride (M = 102 g/mol) in presence of H₂SO₄. If the isolated yield of aspirin (M = 180 g/mol) is 80%, find the mass of aspirin obtained.</p>' +
      '<p><b>Solution:</b> Moles of salicylic acid = 13.8/138 = 0.10 mol; moles of (CH₃CO)₂O = 15.3/102 = 0.15 mol. Salicylic acid is the limiting reagent (1:1 stoichiometry). Theoretical aspirin = 0.10 × 180 = 18.0 g. At 80% yield, mass = 0.80 × 18.0 = <b>14.4 g</b>.</p>' +
      '<h3>Common Mistakes</h3>' +
      '<ul><li>Using acetyl chloride without removing HCl cleanly or overheating above 340 K (causes hydrolysis/polymerisation).</li><li>Forgetting that aspirin still contains a free –COOH group, so it gives brisk CO₂ effervescence with NaHCO₃.</li></ul>',
      '<p><b>मुख्य अवधारणा:</b> एस्पिरिन (2-एसिटॉक्सीबेंज़ोइक अम्ल) फीनॉल से दो मुख्य चरणों में बनता है: (1) सोडियम फीनॉक्साइड की CO₂ (400 K, 4–7 atm) के साथ <b>कोल्बे–श्मिट अभिक्रिया</b> और अम्लीकरण से <b>सैलिसिलिक अम्ल</b> (2-हाइड्रॉक्सीबेंज़ोइक अम्ल) बनता है; (2) अम्ल उत्प्रेरक (सांद्र H₂SO₄ या H₃PO₄) की उपस्थिति में एसिटिक एनहाइड्राइड (CH₃CO)₂O द्वारा सैलिसिलिक अम्ल के फीनॉलिक –OH का <b>एसिटिलीकरण</b> करने पर <b>एस्पिरिन</b> तथा एसिटिक अम्ल प्राप्त होते हैं।</p>' +
      '<h3>मुख्य समीकरण एवं परिस्थितियाँ</h3>' +
      '<p class="fx">C₆H₅OH + NaOH → C₆H₅ONa + CO₂ (400 K, 4–7 atm) → [H⁺] → o-HO–C₆H₄–COOH (सैलिसिलिक अम्ल)</p>' +
      '<p class="fx">o-HO–C₆H₄–COOH + (CH₃CO)₂O —[H⁺, 325–335 K]→ o-(CH₃COO)–C₆H₄–COOH (एस्पिरिन) + CH₃COOH</p>' +
      '<h3>फीनॉलिक –OH का एसिटिलीकरण व शुद्धता जाँच</h3>' +
      '<p>अभिक्रिया में –COOH अप्रभावित रहता है और फीनॉलिक –OH एसिटिक एनहाइड्राइड पर आक्रमण करता है। उदासीन FeCl₃ परीक्षण से अशुद्ध सैलिसिलिक अम्ल <b>बैंगनी रंग</b> देता है, जबकि शुद्ध एस्पिरिन <b>कोई बैंगनी रंग नहीं</b> देता।</p>' +
      '<h3>हल किया हुआ उदाहरण (JEE / प्रायोगिक)</h3>' +
      '<p><b>प्रश्न:</b> 13.8 g सैलिसिलिक अम्ल (M = 138 g/mol) की अभिक्रिया 15.3 g एसिटिक एनहाइड्राइड (M = 102 g/mol) से 80% लब्धि (yield) पर कराने पर कितना एस्पिरिन (M = 180 g/mol) प्राप्त होगा?</p>' +
      '<p><b>हल:</b> सैलिसिलिक अम्ल = 13.8/138 = 0.10 mol (सीमांत अभिकर्मक); एसिटिक एनहाइड्राइड = 0.15 mol। सैद्धांतिक एस्पिरिन = 0.10 × 180 = 18.0 g। 80% लब्धि पर द्रव्यमान = 0.80 × 18.0 = <b>14.4 g</b>।</p>' +
      '<h3>सामान्य त्रुटियाँ</h3>' +
      '<ul><li>340 K से अधिक गर्म करने पर जल-अपघटन या उप-उत्पाद बन सकते हैं।</li><li>एस्पिरिन में –COOH समूह मौजूद रहता है, अतः यह NaHCO₃ के साथ CO₂ के बुलबुले देता है।</li></ul>'
    )
  });
})();
