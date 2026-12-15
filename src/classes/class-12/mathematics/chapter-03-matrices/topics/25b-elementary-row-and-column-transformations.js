(function(){
  'use strict';
  var ch = (window.VENU_CHAPTERS_DATA || []).filter(function(x){ return x.id === 'maths-matrices'; })[0];
  if (!ch || !Array.isArray(ch.sections)) return;
  if (ch.sections.some(function(s){ return s.id === 'math12-elementary-transformations'; })) return;
  var B = function(en, hi){ return { en: en, hi: hi }; };
  ch.sections.push({
    id: 'math12-elementary-transformations',
    syllabusTag: B('JEE Main / Adv & ISC · Optional/Legacy in CBSE','JEE Main / Adv एवं ISC · CBSE में वैकल्पिक/लीगेसी'),
    h: B('3.26 Elementary Row and Column Transformations & Inverse','3.26 प्रारंभिक पंक्ति एवं स्तंभ रूपांतरण तथा व्युत्क्रम'),
    body: B(
      '<p><b>Core Concept:</b> Elementary operations transform a matrix into an equivalent matrix without changing its rank or invertibility. There are three types of row (R) or column (C) operations:</p>' +
      '<ul><li><b>Type 1 (Interchange):</b> Rᵢ ↔ Rⱼ (or Cᵢ ↔ Cⱼ).</li><li><b>Type 2 (Scaling):</b> Rᵢ → kRᵢ where k ≠ 0 (or Cᵢ → kCᵢ).</li><li><b>Type 3 (Row/Column addition):</b> Rᵢ → Rᵢ + kRⱼ with i ≠ j (or Cᵢ → Cᵢ + kCⱼ).</li></ul>' +
      '<h3>Finding A⁻¹ by Elementary Operations (Gauss–Jordan Method)</h3>' +
      '<p class="fx">Row operations: Write A = IA → apply row ops to A (LHS) and I (first factor on RHS) until I = BA ⇒ B = A⁻¹</p>' +
      '<p class="fx">Column operations: Write A = AI → apply column ops to A (LHS) and I (second factor on RHS) until I = AB ⇒ B = A⁻¹</p>' +
      '<p><b>Golden Rule:</b> Never mix row and column operations in the same inverse calculation. If an entire row (or column) of the reduced LHS becomes zero, A is singular and A⁻¹ does not exist.</p>' +
      '<h3>Worked Example</h3>' +
      '<p><b>Q:</b> Find the inverse of A = [[1, 2], [2, 5]] using elementary row transformations.</p>' +
      '<p><b>Solution:</b> Start with A = IA: [[1,2],[2,5]] = [[1,0],[0,1]] A.<br>Apply R₂ → R₂ − 2R₁: [[1,2],[0,1]] = [[1,0],[−2,1]] A.<br>Apply R₁ → R₁ − 2R₂: [[1,0],[0,1]] = [[5,−2],[−2,1]] A.<br>Hence <b>A⁻¹ = [[5, −2], [−2, 1]]</b>. Check: A·A⁻¹ = I.</p>' +
      '<h3>Elementary Matrices & Determinant Effect</h3>' +
      '<p>Every elementary row operation equals left-multiplication by an elementary matrix E (det E = −1 for swap, k for scaling by k, +1 for Rᵢ + kRⱼ).</p>',
      '<p><b>मुख्य अवधारणा:</b> प्रारंभिक संक्रियाएँ किसी आव्यूह की कोटि (rank) और व्युत्क्रमणीयता को बदले बिना उसे तुल्य आव्यूह में बदलती हैं। पंक्ति (R) या स्तंभ (C) की तीन संक्रियाएँ हैं:</p>' +
      '<ul><li><b>प्रकार 1 (परस्पर विनिमय):</b> Rᵢ ↔ Rⱼ (या Cᵢ ↔ Cⱼ)।</li><li><b>प्रकार 2 (अदिश गुणन):</b> Rᵢ → kRᵢ जहाँ k ≠ 0 (या Cᵢ → kCᵢ)।</li><li><b>प्रकार 3 (जोड़/घटाव):</b> Rᵢ → Rᵢ + kRⱼ, i ≠ j (या Cᵢ → Cᵢ + kCⱼ)।</li></ul>' +
      '<h3>प्रारंभिक संक्रियाओं द्वारा A⁻¹ ज्ञात करना (गॉस–जॉर्डन विधि)</h3>' +
      '<p class="fx">पंक्ति संक्रिया: A = IA लिखें → बाएँ A और दाएँ के पहले I पर पंक्ति संक्रिया लगाएँ जब तक I = BA न बने ⇒ B = A⁻¹</p>' +
      '<p class="fx">स्तंभ संक्रिया: A = AI लिखें → बाएँ A और दाएँ के दूसरे I पर स्तंभ संक्रिया लगाएँ जब तक I = AB न बने ⇒ B = A⁻¹</p>' +
      '<p><b>मुख्य नियम:</b> एक ही प्रश्न में पंक्ति और स्तंभ संक्रियाएँ कभी न मिलाएँ। यदि बाईं ओर की कोई पूरी पंक्ति (या स्तंभ) शून्य हो जाए, तो A अव्युत्क्रमणीय है और A⁻¹ का अस्तित्व नहीं है।</p>' +
      '<h3>हल किया हुआ उदाहरण</h3>' +
      '<p><b>प्रश्न:</b> प्रारंभिक पंक्ति रूपांतरण से A = [[1, 2], [2, 5]] का व्युत्क्रम ज्ञात करें।</p>' +
      '<p><b>हल:</b> A = IA से प्रारंभ करें: [[1,2],[2,5]] = [[1,0],[0,1]] A.<br>R₂ → R₂ − 2R₁: [[1,2],[0,1]] = [[1,0],[−2,1]] A.<br>R₁ → R₁ − 2R₂: [[1,0],[0,1]] = [[5,−2],[−2,1]] A.<br>अतः <b>A⁻¹ = [[5, −2], [−2, 1]]</b>। जाँच: A·A⁻¹ = I।</p>' +
      '<h3>प्रारंभिक आव्यूह एवं सारणिक प्रभाव</h3>' +
      '<p>प्रत्येक पंक्ति संक्रिया प्रारंभिक आव्यूह E के बाएँ गुणन के बराबर है (विनिमय पर det E = −1, k से गुणन पर k, तथा Rᵢ + kRⱼ पर +1)।</p>'
    )
  });
})();
