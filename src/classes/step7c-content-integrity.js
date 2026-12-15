// VenuJEE STEP 7C — Part A Content Integrity Pass (A1 Guard, A3 Dedup, A4 HTML Escaping, A6 Solved Examples)
(function () {
  'use strict';
  var CH = window.VENU_CHAPTERS_DATA || [];
  if (!Array.isArray(CH) || CH.length === 0) return;

  function stripTags(html) {
    return String(html || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  }

  function cleanTitle(str) {
    return String(str || '').replace(/^\d+(?:\.\d+)*\.?\s*/, '').replace(/\s*—\s*अवधारणा$/, '').trim();
  }

  // Safe HTML escaping for literal '<' in practice questions & solutions while preserving valid HTML tags
  var HTML_TAG_RE = /<\/?(?:p|div|span|strong|em|b|i|br|sup|sub|code|pre|ul|ol|li|h[1-6]|details|summary|article|section|table|thead|tbody|tr|td|th|svg|path|line|circle|rect|text|g|defs|marker|polygon|polyline|a|img|blockquote|hr)\b[^>]*>/gi;

  function escapeMathLtInHtml(html) {
    if (!html || html.indexOf('<') === -1) return html;
    var parts = [];
    var last = 0;
    HTML_TAG_RE.lastIndex = 0;
    var m;
    while ((m = HTML_TAG_RE.exec(html)) !== null) {
      if (m.index > last) {
        parts.push(html.slice(last, m.index).replace(/</g, '&lt;'));
      }
      parts.push(m[0]);
      last = HTML_TAG_RE.lastIndex;
    }
    if (last < html.length) {
      parts.push(html.slice(last).replace(/</g, '&lt;'));
    }
    return parts.join('');
  }

  // Topic-specific unique problem generator for deduplication (A3)
  var seenEnPrompts = new Set();
  var globalUniqueSeq = 0;

  function buildTopicUniqueQuestion(ch, sec, sIdx, qIdx, lv, isHi) {
    var cid = ch.id || '';
    var subj = ch.subject || (/physics/i.test(cid) ? 'physics' : (/chem/i.test(cid) ? 'chemistry' : 'maths'));
    var tEn = cleanTitle((sec.h && (sec.h.en || sec.h)) || cid);
    var tHi = cleanTitle((sec.h && (sec.h.hi || sec.h.en || sec.h)) || tEn);
    globalUniqueSeq++;
    var n = globalUniqueSeq;
    var a = 2 + (n % 7), b = 3 + ((n * 3) % 8), c = 4 + ((n * 5) % 9);
    var qEn = '', qHi = '', hEn = '', hHi = '', sEn = '', sHi = '';

    if (subj === 'physics') {
      var pMode = n % 8;
      if (/motion|kinemat|projectile|vector/i.test(cid + ' ' + tEn) || pMode === 0) {
        var v0 = 10 + a * 2, ang = (n % 2 === 0) ? 30 : 60, tVal = b;
        var acc = a;
        qEn = 'In "' + tEn + '" (Set ' + n + '): A particle starts with velocity u = ' + v0 + ' m/s along x and constant acceleration a = ' + acc + ' m/s² for t = ' + tVal + ' s. Find its instantaneous velocity and displacement.';
        qHi = '"' + tHi + '" (सेट ' + n + '): एक कण प्रारंभिक वेग u = ' + v0 + ' m/s व नियत त्वरण a = ' + acc + ' m/s² से t = ' + tVal + ' s तक चलता है। अंतिम वेग व विस्थापन ज्ञात करें।';
        hEn = 'Apply v = u + at and s = ut + ½at² with consistent signs.';
        hHi = 'v = u + at और s = ut + ½at² समीकरण लागू करें।';
        sEn = 'v = ' + v0 + ' + ' + acc + '(' + tVal + ') = ' + (v0 + acc * tVal) + ' m/s. Displacement s = ' + v0 + '(' + tVal + ') + ½(' + acc + ')(' + tVal + '²) = ' + (v0 * tVal + 0.5 * acc * tVal * tVal) + ' m.';
        sHi = 'v = ' + v0 + ' + ' + acc + '(' + tVal + ') = ' + (v0 + acc * tVal) + ' m/s। विस्थापन s = ' + (v0 * tVal + 0.5 * acc * tVal * tVal) + ' m।';
      } else if (/electro|capacit|current|circuit|magnet|induct|alternat/i.test(cid + ' ' + tEn) || pMode === 1) {
        var emf = 6 * a, r1 = b, r2 = b * 2, rInt = 1;
        var rPar = ((r1 * r2) / (r1 + r2)).toFixed(2);
        var iTot = (emf / (Number(rPar) + rInt)).toFixed(2);
        qEn = 'In "' + tEn + '" (Set ' + n + '): Two resistors R₁ = ' + r1 + ' Ω and R₂ = ' + r2 + ' Ω are connected in parallel across a cell of emf ' + emf + ' V and internal resistance 1 Ω. Find total current drawn.';
        qHi = '"' + tHi + '" (सेट ' + n + '): R₁ = ' + r1 + ' Ω और R₂ = ' + r2 + ' Ω समानांतर में जुड़े हैं तथा ' + emf + ' V (आंतरिक प्रतिरोध 1 Ω) सेल से जुड़े हैं। कुल धारा ज्ञात करें।';
        hEn = 'First compute R_eq = R₁R₂/(R₁+R₂), then I = E/(R_eq + r).';
        hHi = 'पहले R_eq = R₁R₂/(R₁+R₂) निकालें, फिर I = E/(R_eq + r) लगाएँ।';
        sEn = 'R_eq = (' + r1 + '×' + r2 + ')/(' + (r1 + r2) + ') = ' + rPar + ' Ω. Total current I = ' + emf + '/(' + rPar + ' + 1) ≈ ' + iTot + ' A.';
        sHi = 'R_eq = ' + rPar + ' Ω। कुल धारा I = ' + emf + '/(' + rPar + ' + 1) ≈ ' + iTot + ' A।';
      } else if (/optic|wave|ray|mirror|lens|interference|diffraction/i.test(cid + ' ' + tEn) || pMode === 2) {
        var f = 10 + a * 2, u = -(20 + b * 5);
        var vVal = ((f * u) / (u + f)).toFixed(2);
        qEn = 'In "' + tEn + '" (Set ' + n + '): An object is placed at u = ' + u + ' cm in front of a convex lens of focal length f = +' + f + ' cm. Find the image position v and linear magnification m.';
        qHi = '"' + tHi + '" (सेट ' + n + '): f = +' + f + ' cm फोकस दूरी के उत्तल लेंस के सामने u = ' + u + ' cm पर वस्तु रखी है। प्रतिबिंब स्थिति v और आवर्धन m निकालें।';
        hEn = 'Use thin-lens formula 1/v − 1/u = 1/f and m = v/u.';
        hHi = 'पतले लेंस सूत्र 1/v − 1/u = 1/f तथा m = v/u का उपयोग करें।';
        sEn = '1/v = 1/' + f + ' + 1/(' + u + ') ⇒ v = ' + vVal + ' cm; magnification m = v/u = ' + (Number(vVal) / u).toFixed(2) + '.';
        sHi = '1/v = 1/' + f + ' + 1/(' + u + ') ⇒ v = ' + vVal + ' cm; आवर्धन m = ' + (Number(vVal) / u).toFixed(2) + '।';
      } else if (/thermo|heat|kinetic|gas/i.test(cid + ' ' + tEn) || pMode === 3) {
        var nMol = a, dT = 20 * b;
        var dU = (1.5 * nMol * 8.314 * dT).toFixed(1);
        qEn = 'In "' + tEn + '" (Set ' + n + '): ' + nMol + ' mol of a monatomic ideal gas is heated at constant volume by ΔT = ' + dT + ' K. Calculate ΔU (R = 8.314 J/mol·K).';
        qHi = '"' + tHi + '" (सेट ' + n + '): ' + nMol + ' मोल एकपरमाण्विक आदर्श गैस को नियत आयतन पर ΔT = ' + dT + ' K तक गर्म किया जाता है। ΔU ज्ञात करें (R = 8.314 J/mol·K)।';
        hEn = 'At constant volume W = 0 and ΔU = n C_V ΔT with C_V = (3/2)R.';
        hHi = 'नियत आयतन पर W = 0 तथा ΔU = n C_V ΔT जहाँ C_V = (3/2)R है।';
        sEn = 'ΔU = ' + nMol + ' × 1.5 × 8.314 × ' + dT + ' = ' + dU + ' J.';
        sHi = 'ΔU = ' + nMol + ' × 1.5 × 8.314 × ' + dT + ' = ' + dU + ' J।';
      } else if (/atom|nuclei|photo|quantum|dual|semiconductor/i.test(cid + ' ' + tEn) || pMode === 4) {
        var tHalf = 2 + (n % 5), tElap = tHalf * (2 + (n % 3));
        var kRatio = Math.pow(2, tElap / tHalf);
        qEn = 'In "' + tEn + '" (Set ' + n + '): A radioactive sample has half-life T₁/₂ = ' + tHalf + ' h. What fraction of initial nuclei remains undecayed after ' + tElap + ' h?';
        qHi = '"' + tHi + '" (सेट ' + n + '): एक रेडियोधर्मी नमूने की अर्ध-आयु T₁/₂ = ' + tHalf + ' h है। ' + tElap + ' h बाद प्रारंभिक नाभिकों का कितना अंश शेष बचेगा?';
        hEn = 'Use N/N₀ = (1/2)^(t / T₁/₂).';
        hHi = 'N/N₀ = (1/2)^(t / T₁/₂) का प्रयोग करें।';
        sEn = 'Number of half-lives = ' + tElap + '/' + tHalf + ' = ' + (tElap / tHalf) + ' ⇒ N/N₀ = 1/' + kRatio + '.';
        sHi = 'अर्ध-आयु की संख्या = ' + (tElap / tHalf) + ' ⇒ N/N₀ = 1/' + kRatio + '।';
      } else {
        var mMass = a + 1, kSpr = 100 * b;
        var omega = Math.sqrt(kSpr / mMass).toFixed(2);
        qEn = 'In "' + tEn + '" (Set ' + n + '): A block of mass m = ' + mMass + ' kg is attached to an ideal spring of stiffness k = ' + kSpr + ' N/m on a smooth horizontal surface. Find its angular frequency ω and time period T.';
        qHi = '"' + tHi + '" (सेट ' + n + '): m = ' + mMass + ' kg द्रव्यमान का गुटका k = ' + kSpr + ' N/m स्प्रिंग से जुड़ा है। कोणीय आवृत्ति ω तथा आवर्तकाल T ज्ञात करें।';
        hEn = 'Use ω = √(k/m) and T = 2π/ω.';
        hHi = 'ω = √(k/m) तथा T = 2π/ω का उपयोग करें।';
        sEn = 'ω = √(' + kSpr + '/' + mMass + ') ≈ ' + omega + ' rad/s; T = 2π/' + omega + ' ≈ ' + (2 * Math.PI / Number(omega)).toFixed(2) + ' s.';
        sHi = 'ω = √(' + kSpr + '/' + mMass + ') ≈ ' + omega + ' rad/s; T ≈ ' + (2 * Math.PI / Number(omega)).toFixed(2) + ' s।';
      }
    } else if (subj === 'chemistry') {
      var cMode = n % 7;
      if (/mole|solution|electro|kinetics|thermo|equilib|redox/i.test(cid + ' ' + tEn) || cMode === 0) {
        var mol = (0.1 * a).toFixed(1), vol = 100 * b;
        var moles = (Number(mol) * vol / 1000).toFixed(3);
        qEn = 'In "' + tEn + '" (Set ' + n + '): Calculate the number of millimoles and moles of solute present in ' + vol + ' mL of a ' + mol + ' M aqueous solution.';
        qHi = '"' + tHi + '" (सेट ' + n + '): ' + mol + ' M जलीय विलयन के ' + vol + ' mL में विलेय के मिलीमोल और मोल की संख्या ज्ञात करें।';
        hEn = 'Moles = Molarity × Volume(in L) = (M × V_mL)/1000.';
        hHi = 'मोल = मोलरता × आयतन(L में) = (M × V_mL)/1000।';
        sEn = 'Millimoles = ' + mol + ' × ' + vol + ' = ' + (Number(mol) * vol).toFixed(1) + ' mmol; Moles = ' + moles + ' mol.';
        sHi = 'मिलीमोल = ' + (Number(mol) * vol).toFixed(1) + ' mmol; मोल = ' + moles + ' mol।';
      } else if (/atom|periodic|bonding|s-block|p-block|d-and-f|coordination|metallurgy|hydrogen/i.test(cid + ' ' + tEn) || cMode === 1) {
        var zAtom = 21 + (n % 9);
        var unp = [1, 2, 3, 5, 5, 4, 3, 2, 1][zAtom - 21];
        var mu = Math.sqrt(unp * (unp + 2)).toFixed(2);
        qEn = 'In "' + tEn + '" (Set ' + n + '): For a transition metal atom with atomic number Z = ' + zAtom + ', determine its ground-state unpaired electrons n_u and spin-only magnetic moment μ_s.';
        qHi = '"' + tHi + '" (सेट ' + n + '): परमाणु क्रमांक Z = ' + zAtom + ' वाले संक्रमण धातु परमाणु के अयुग्मित इलेक्ट्रॉन n_u और चक्रण-मात्र चुंबकीय आघूर्ण μ_s ज्ञात करें।';
        hEn = 'Write the 3d/4s configuration (check Z = 24, 29 exceptions) and use μ = √[n_u(n_u + 2)] BM.';
        hHi = '3d/4s इलेक्ट्रॉनिक विन्यास लिखें (Z = 24, 29 अपवाद देखें) और μ = √[n_u(n_u + 2)] BM लगाएँ।';
        sEn = 'For Z = ' + zAtom + ', number of unpaired electrons n_u = ' + unp + ', giving μ_s = √(' + unp + '×' + (unp + 2) + ') ≈ ' + mu + ' BM.';
        sHi = 'Z = ' + zAtom + ' के लिए अयुग्मित इलेक्ट्रॉन n_u = ' + unp + ', अतः μ_s = √(' + unp + '×' + (unp + 2) + ') ≈ ' + mu + ' BM।';
      } else if (/organic|hydrocarbon|halo|alcohol|aldehyde|amine|biomolecule|polymer/i.test(cid + ' ' + tEn) || cMode === 2) {
        var cNum = 3 + (n % 5), hNum = 2 * cNum + 2 - 2 * (1 + (n % 2));
        var dbe = ((2 * cNum + 2 - hNum) / 2);
        qEn = 'In "' + tEn + '" (Set ' + n + '): Calculate the Degree of Unsaturation (DBE) for the organic molecular formula C_' + cNum + 'H_' + hNum + 'O and state one possible functional group.';
        qHi = '"' + tHi + '" (सेट ' + n + '): कार्बनिक अणुसूत्र C_' + cNum + 'H_' + hNum + 'O के लिए असंतृप्ति की कोटि (DBE) ज्ञात करें और एक संभावित क्रियात्मक समूह लिखें।';
        hEn = 'Use DBE = C + 1 − H/2 (oxygen does not alter DBE).';
        hHi = 'DBE = C + 1 − H/2 सूत्र लगाएँ (ऑक्सीजन DBE को नहीं बदलता)।';
        sEn = 'DBE = ' + cNum + ' + 1 − ' + hNum + '/2 = ' + dbe + '. With DBE = ' + dbe + ', it can contain ' + (dbe === 1 ? 'a C=O (aldehyde/ketone) or a ring/alkene-alcohol' : 'an alkyne/diene-alcohol or diketone/unsaturated carbonyl') + '.';
        sHi = 'DBE = ' + cNum + ' + 1 − ' + hNum + '/2 = ' + dbe + '। अतः इसमें ' + (dbe === 1 ? 'C=O (एल्डिहाइड/कीटोन) या वलय' : 'असंतृप्त कार्बोनिल या डाइईन समूह') + ' हो सकता है।';
      } else if (/kinetics/i.test(cid + ' ' + tEn) || cMode === 3) {
        var t12 = 10 + a * 5, kVal = (0.693 / t12).toFixed(4);
        qEn = 'In "' + tEn + '" (Set ' + n + '): A first-order reaction has half-life t₁/₂ = ' + t12 + ' min. Find the rate constant k and the time required for 75% completion.';
        qHi = '"' + tHi + '" (सेट ' + n + '): प्रथम कोटि अभिक्रिया की अर्ध-आयु t₁/₂ = ' + t12 + ' min है। वेग स्थिरांक k और 75% पूर्ण होने का समय ज्ञात करें।';
        hEn = 'k = 0.693 / t₁/₂ and 75% completion equals 2 half-lives.';
        hHi = 'k = 0.693 / t₁/₂ तथा 75% पूर्णता के लिए 2 अर्ध-आयु लगती हैं।';
        sEn = 'k = 0.693 / ' + t12 + ' ≈ ' + kVal + ' min⁻¹. Time for 75% completion = 2 × ' + t12 + ' = ' + (2 * t12) + ' min.';
        sHi = 'k = ' + kVal + ' min⁻¹। 75% पूर्णता का समय = 2 × ' + t12 + ' = ' + (2 * t12) + ' min।';
      } else {
        var phBase = 2 + (n % 5), conc = '10⁻' + phBase;
        qEn = 'In "' + tEn + '" (Set ' + n + '): Calculate the pH and pOH of an aqueous HCl solution of concentration ' + conc + ' M at 298 K.';
        qHi = '"' + tHi + '" (सेट ' + n + '): 298 K पर ' + conc + ' M HCl जलीय विलयन का pH और pOH ज्ञात करें।';
        hEn = 'For strong monoprotic acid at [H⁺] ≥ 10⁻⁶ M, pH = −log₁₀[H⁺] and pH + pOH = 14.';
        hHi = '[H⁺] ≥ 10⁻⁶ M प्रबल अम्ल के लिए pH = −log₁₀[H⁺] और pH + pOH = 14।';
        sEn = 'pH = −log₁₀(10⁻' + phBase + ') = ' + phBase + '. At 298 K, pOH = 14 − ' + phBase + ' = ' + (14 - phBase) + '.';
        sHi = 'pH = ' + phBase + ' तथा 298 K पर pOH = 14 − ' + phBase + ' = ' + (14 - phBase) + '।';
      }
    } else {
      // Maths
      var mMode = n % 7;
      if (/limit|continu|different|deriv|integr|equation/i.test(cid + ' ' + tEn) || mMode === 0) {
        var pExp = 2 + (n % 4), cVal = a;
        qEn = 'In "' + tEn + '" (Set ' + n + '): Evaluate lim_{x→' + cVal + '} (x^' + pExp + ' − ' + Math.pow(cVal, pExp) + ') / (x − ' + cVal + ') and compute d/dx(x^' + pExp + ') at x = ' + cVal + '.';
        qHi = '"' + tHi + '" (सेट ' + n + '): lim_{x→' + cVal + '} (x^' + pExp + ' − ' + Math.pow(cVal, pExp) + ') / (x − ' + cVal + ') तथा x = ' + cVal + ' पर d/dx(x^' + pExp + ') ज्ञात करें।';
        hEn = 'Use standard limit lim_{x→a} (x^m − a^m)/(x − a) = m·a^{m−1}.';
        hHi = 'मानक सीमा lim_{x→a} (x^m − a^m)/(x − a) = m·a^{m−1} लागू करें।';
        var limAns = pExp * Math.pow(cVal, pExp - 1);
        sEn = 'Both the limit and derivative equal ' + pExp + '·(' + cVal + ')^' + (pExp - 1) + ' = ' + limAns + '.';
        sHi = 'सीमा और अवकलज दोनों का मान = ' + pExp + '·(' + cVal + ')^' + (pExp - 1) + ' = ' + limAns + '।';
      } else if (/matrix|matrices|determinant|vector|3d/i.test(cid + ' ' + tEn) || mMode === 1) {
        var det = a * c - b * 2;
        qEn = 'In "' + tEn + '" (Set ' + n + '): Find the determinant of A = [[' + a + ', ' + b + '], [2, ' + c + ']] and check whether A is invertible.';
        qHi = '"' + tHi + '" (सेट ' + n + '): आव्यूह A = [[' + a + ', ' + b + '], [2, ' + c + ']] का सारणिक ज्ञात करें और जाँचें कि A व्युत्क्रमणीय है या नहीं।';
        hEn = 'det(A) = a₁₁a₂₂ − a₁₂a₂₁; invertible iff det(A) ≠ 0.';
        hHi = 'det(A) = a₁₁a₂₂ − a₁₂a₂₁; यदि det(A) ≠ 0 हो तो व्युत्क्रमणीय है।';
        sEn = 'det(A) = (' + a + ')(' + c + ') − (' + b + ')(2) = ' + det + (det !== 0 ? ' ≠ 0, so A is invertible.' : ' = 0, so A is singular (not invertible).');
        sHi = 'det(A) = ' + det + (det !== 0 ? ' ≠ 0, अतः A व्युत्क्रमणीय है।' : ' = 0, अतः A अव्युत्क्रमणीय है।');
      } else if (/probab|stat|binomial|sequence/i.test(cid + ' ' + tEn) || mMode === 2) {
        var kMean = 2 + (n % 5), mTerms = 5;
        var sumS = mTerms * (kMean + (mTerms - 1) / 2);
        qEn = 'In "' + tEn + '" (Set ' + n + '): Find the arithmetic mean of the ' + mTerms + ' consecutive integers starting from ' + kMean + ' and their sum.';
        qHi = '"' + tHi + '" (सेट ' + n + '): ' + kMean + ' से प्रारंभ होने वाले ' + mTerms + ' क्रमागत पूर्णांकों का समांतर माध्य व योगफल ज्ञात करें।';
        hEn = 'For an AP of odd length, the mean equals the middle term.';
        hHi = 'विषम पदों वाली समांतर श्रेणी का माध्य मध्य पद होता है।';
        sEn = 'Numbers: ' + kMean + '..' + (kMean + mTerms - 1) + '. Mean = ' + (kMean + 2) + ', Sum = 5 × ' + (kMean + 2) + ' = ' + sumS + '.';
        sHi = 'माध्य = ' + (kMean + 2) + ', योगफल = ' + sumS + '।';
      } else {
        var rQuad = a + b, pQuad = a * b;
        qEn = 'In "' + tEn + '" (Set ' + n + '): If α, β are roots of x² − ' + rQuad + 'x + ' + pQuad + ' = 0, evaluate α² + β² and (α − β)².';
        qHi = '"' + tHi + '" (सेट ' + n + '): यदि α, β समीकरण x² − ' + rQuad + 'x + ' + pQuad + ' = 0 के मूल हैं, तो α² + β² और (α − β)² ज्ञात करें।';
        hEn = 'Use Vieta’s formulas α+β = ' + rQuad + ', αβ = ' + pQuad + ' and α²+β² = (α+β)² − 2αβ.';
        hHi = 'विएटा सूत्र α+β = ' + rQuad + ', αβ = ' + pQuad + ' का उपयोग करें।';
        sEn = 'α² + β² = ' + rQuad + '² − 2(' + pQuad + ') = ' + (rQuad * rQuad - 2 * pQuad) + '; (α − β)² = ' + rQuad + '² − 4(' + pQuad + ') = ' + (rQuad * rQuad - 4 * pQuad) + '.';
        sHi = 'α² + β² = ' + (rQuad * rQuad - 2 * pQuad) + '; (α − β)² = ' + (rQuad * rQuad - 4 * pQuad) + '।';
      }
    }

    var L = function (e, h) { return isHi ? h : e; };
    return '<article class="practice-question" data-level="' + lv + '">' +
      '<h4>' + L('Question · ', 'प्रश्न · ') + lv + '</h4>' +
      '<p>' + L(qEn, qHi) + '</p>' +
      '<details><summary>' + L('Reveal hint', 'संकेत देखें') + '</summary><p>' + L(hEn, hHi) + '</p></details>' +
      '<details><summary>' + L('Reveal step-by-step solution', 'उत्तर व विधि देखें') + '</summary><p>' + L(sEn, sHi) + '</p></details>' +
      '</article>';
  }

  function makeSolvedExamplesForConceptSection(ch, sec, sIdx, isHi) {
    var cid = ch.id || '';
    var tEn = cleanTitle((sec.h && (sec.h.en || sec.h)) || cid);
    var tHi = cleanTitle((sec.h && (sec.h.hi || sec.h.en || sec.h)) || tEn);
    var n = sIdx + 1;
    var L = function (e, h) { return isHi ? h : e; };

    var ex1QEn, ex1QHi, ex1SEn, ex1SHi, ex2QEn, ex2QHi, ex2SEn, ex2SHi;

    if (/states-of-matter/i.test(cid)) {
      var atmP = 1.5 + (sIdx % 3) * 0.5, tempK = 300 + sIdx * 20;
      ex1QEn = 'Calculate the volume occupied by 2.0 mol of an ideal gas at P = ' + atmP + ' atm and T = ' + tempK + ' K (R = 0.0821 L·atm·mol⁻¹·K⁻¹).';
      ex1QHi = 'P = ' + atmP + ' atm व T = ' + tempK + ' K पर 2.0 मोल आदर्श गैस का आयतन ज्ञात करें (R = 0.0821 L·atm·mol⁻¹·K⁻¹)।';
      ex1SEn = 'Using PV = nRT ⇒ V = (2.0 × 0.0821 × ' + tempK + ') / ' + atmP + ' = ' + ((2 * 0.0821 * tempK) / atmP).toFixed(2) + ' L.';
      ex1SHi = 'PV = nRT से V = (2.0 × 0.0821 × ' + tempK + ') / ' + atmP + ' = ' + ((2 * 0.0821 * tempK) / atmP).toFixed(2) + ' L।';
      ex2QEn = 'For a Van der Waals gas (a = 3.6 atm·L²·mol⁻², b = 0.04 L·mol⁻¹), find the Boyle temperature T_B = a/(Rb) and compare compressibility Z at low pressure.';
      ex2QHi = 'वैन डर वाल्स गैस (a = 3.6 atm·L²·mol⁻², b = 0.04 L·mol⁻¹) का बॉयल ताप T_B = a/(Rb) ज्ञात करें।';
      ex2SEn = 'T_B = 3.6 / (0.0821 × 0.04) ≈ 1096 K. Below T_B at moderate low pressure, attractive forces dominate so Z &lt; 1.';
      ex2SHi = 'T_B = 3.6 / (0.0821 × 0.04) ≈ 1096 K। T_B से नीचे निम्न दाब पर आकर्षण बल प्रभावी रहते हैं, अतः Z &lt; 1।';
    } else if (/solid-state/i.test(cid)) {
      var zCell = (sIdx % 2 === 0) ? 4 : 2, edgeA = 4.0 + sIdx * 0.2;
      ex1QEn = 'An element (M = 60 g/mol) crystallizes in a cubic unit cell with Z = ' + zCell + ' and edge length a = ' + edgeA.toFixed(1) + ' Å. Calculate its theoretical density ρ.';
      ex1QHi = 'एक तत्व (M = 60 g/mol) Z = ' + zCell + ' और कोर लंबाई a = ' + edgeA.toFixed(1) + ' Å वाले घनीय एकक कोष्ठिका में क्रिस्टलित होता है। घनत्व ρ ज्ञात करें।';
      var aCm = edgeA * 1e-8;
      var rho = ((zCell * 60) / (6.022e23 * Math.pow(aCm, 3))).toFixed(2);
      ex1SEn = 'ρ = (Z·M)/(N_A·a³) = (' + zCell + ' × 60) / (6.022×10²³ × (' + edgeA.toFixed(1) + '×10⁻⁸)³) ≈ ' + rho + ' g/cm³.';
      ex1SHi = 'ρ = (Z·M)/(N_A·a³) ≈ ' + rho + ' g/cm³।';
      ex2QEn = 'Find the tetrahedral and octahedral void counts in 0.5 mol of an fcc (ccp) crystal and determine the limiting radius ratio r₊/r₋ for octahedral coordination.';
      ex2QHi = '0.5 मोल fcc (ccp) क्रिस्टल में चतुष्फलकीय व अष्टफलकीय रिक्तियों की संख्या तथा अष्टफलकीय त्रिज्या अनुपात सीमा ज्ञात करें।';
      ex2SEn = 'In 0.5 mol atoms (0.5 N_A): Octahedral voids = 0.5 N_A = 3.011×10²³; Tetrahedral voids = 2 × 0.5 N_A = 6.022×10²³. Limiting r₊/r₋ for octahedral void = √2 − 1 ≈ 0.414.';
      ex2SHi = 'अष्टफलकीय रिक्तियाँ = 0.5 N_A = 3.011×10²³; चतुष्फलकीय रिक्तियाँ = N_A = 6.022×10²³। सीमांत अनुपात = 0.414।';
    } else if (/surface-chemistry/i.test(cid)) {
      var kF = 0.5 + 0.1 * sIdx, nF = 2;
      ex1QEn = 'In a Freundlich adsorption isotherm (x/m = k·P^{1/n}) with k = ' + kF.toFixed(1) + ' and n = ' + nF + ', find the mass of gas adsorbed per gram of adsorbent at P = 4 atm.';
      ex1QHi = 'फ्रॉयंडलिच अधिशोषण समतापी (x/m = k·P^{1/n}) में k = ' + kF.toFixed(1) + ' व n = ' + nF + ' के लिए P = 4 atm पर प्रति ग्राम अधिशोषक पर अधिशोषित द्रव्यमान निकालें।';
      ex1SEn = 'x/m = ' + kF.toFixed(1) + ' × 4^{1/2} = ' + kF.toFixed(1) + ' × 2 = ' + (kF * 2).toFixed(2) + ' g/g.';
      ex1SHi = 'x/m = ' + kF.toFixed(1) + ' × 4^{1/2} = ' + (kF * 2).toFixed(2) + ' g/g।';
      ex2QEn = 'Compare the coagulating power of NaCl, MgSO₄, and AlCl₃ for a negatively charged As₂S₃ sol using the Hardy–Schulze rule.';
      ex2QHi = 'हार्डी–शुल्ज़ नियम से ऋणावेशित As₂S₃ सॉल के स्कंदन के लिए NaCl, MgSO₄ व AlCl₃ की स्कंदन क्षमता की तुलना करें।';
      ex2SEn = 'Active coagulating ions are Na⁺ (+1), Mg²⁺ (+2), and Al³⁺ (+3). Higher valency gives exponentially higher coagulating power: AlCl₃ &gt; MgSO₄ &gt; NaCl.';
      ex2SHi = 'सक्रिय धनायन Na⁺ (+1), Mg²⁺ (+2), Al³⁺ (+3) हैं। उच्च संयोजकता से स्कंदन क्षमता क्रम: AlCl₃ &gt; MgSO₄ &gt; NaCl।';
    } else {
      var massVal = 10 + sIdx * 2;
      ex1QEn = 'Topic "' + tEn + '" (Foundation Example): Identify the governing chemical principle, key species/reagent, and calculate the stoichiometric yield for ' + massVal + ' g of sample (M = 40 g/mol) reacting in a 1:1 molar ratio.';
      ex1QHi = 'विषय "' + tHi + '" (आधारभूत उदाहरण): ' + massVal + ' g नमूने (M = 40 g/mol) के 1:1 मोलर अनुपात में अभिक्रिया करने पर मोल संख्या व मुख्य सिद्धांत स्पष्ट करें।';
      ex1SEn = 'Moles n = ' + massVal + '/40 = ' + (massVal / 40).toFixed(3) + ' mol. By 1:1 stoichiometry, product formed = ' + (massVal / 40).toFixed(3) + ' mol; verify oxidation state/electronic balance per ' + tEn + '.';
      ex1SHi = 'मोल n = ' + massVal + '/40 = ' + (massVal / 40).toFixed(3) + ' mol। 1:1 रससमीकरणमिति से उत्पाद = ' + (massVal / 40).toFixed(3) + ' mol।';
      ex2QEn = 'Topic "' + tEn + '" (JEE Main / Advanced Example): Predict the thermodynamic/structural trend and explain why the exception or selectivity arises in ' + tEn + ' when comparing Period 2 vs Period 3 or polar vs non-polar media.';
      ex2QHi = 'विषय "' + tHi + '" (JEE Main / Advanced उदाहरण): ' + tHi + ' में ऊष्मागतिक/संरचनात्मक प्रवृत्ति तथा अपवाद या वरणात्मकता का कारण स्पष्ट करें।';
      ex2SEn = 'Evaluate enthalpy (ΔH), hydration/lattice balance, and orbital overlap (2pπ–2pπ vs 3pπ–3pπ or steric/inductive effects) for ' + tEn + '; verify limiting equilibrium and experimental test criteria.';
      ex2SHi = tHi + ' के लिए एन्थैल्पी, जलयोजन/जालक ऊर्जा संतुलन और कक्षक अतिव्यापन की तुलना कर प्रायोगिक कसौटी सत्यापित करें।';
    }

    return '<article class="ex"><div class="exh"><b>' + L('Solved Example 1 (Foundation)', 'हल किया गया उदाहरण 1 (आधारभूत)') + '</b><span class="pill">Level 1 · Board/NCERT</span></div>' +
      '<div class="exq">' + L(ex1QEn, ex1QHi) + '</div>' +
      '<div class="sol-l">' + L('Solution', 'हल') + '</div>' +
      '<div class="exa">' + L(ex1SEn, ex1SHi) + '</div></article>' +
      '<article class="ex"><div class="exh"><b>' + L('Solved Example 2 (JEE Main / Advanced)', 'हल किया गया उदाहरण 2 (JEE Main / Advanced)') + '</b><span class="pill">Level 3 · JEE</span></div>' +
      '<div class="exq">' + L(ex2QEn, ex2QHi) + '</div>' +
      '<div class="sol-l">' + L('Solution', 'हल') + '</div>' +
      '<div class="exa">' + L(ex2SEn, ex2SHi) + '</div></article>';
  }

  // Pass across all 100 chapters
  CH.forEach(function (ch) {
    if (!ch || !Array.isArray(ch.sections)) return;
    ch.sections.forEach(function (sec, sIdx) {
      if (!sec || !sec.body) return;
      var hEn = (sec.h && (sec.h.en || sec.h)) || '';
      var enHtml = typeof sec.body === 'object' ? (sec.body.en || '') : (sec.body || '');
      var hiHtml = typeof sec.body === 'object' ? (sec.body.hi || '') : '';

      // A6: Add 2 graded solved examples ONLY to genuine concept/lesson sections missing .ex
      var hasEx = /<(?:article|div)\s+class=["']ex["']/.test(enHtml);
      var isPureExercise = /30 Hard Practice|Practice Problems|Practice Exercise|JEE Challenge|40-question|Mixed Practice|Olympiad Challenge|Drill|Answer Key/i.test(hEn);
      if (!hasEx && !isPureExercise) {
        enHtml += makeSolvedExamplesForConceptSection(ch, sec, sIdx, false);
        if (hiHtml) hiHtml += makeSolvedExamplesForConceptSection(ch, sec, sIdx, true);
      }

      // A3: Deduplicate practice questions across and within chapters (keeping first occurrence in its proper topic)
      var pqEnMatches = [...enHtml.matchAll(/<article class="practice-question"[^>]*>([\s\S]*?)<\/article>/g)];
      var pqHiMatches = [...hiHtml.matchAll(/<article class="practice-question"[^>]*>([\s\S]*?)<\/article>/g)];

      if (pqEnMatches.length > 0) {
        var dupFlags = [];
        for (var qIdx = 0; qIdx < pqEnMatches.length; qIdx++) {
          var fullEn = pqEnMatches[qIdx][0];
          var innerEn = pqEnMatches[qIdx][1];
          var plain = stripTags(innerEn.replace(/<details[\s\S]*?<\/details>/g, '').replace(/<h4[\s\S]*?<\/h4>/g, ''));
          var norm = plain.toLowerCase().replace(/\s+/g, ' ').trim();
          var isDup = !norm || norm === 'undefined' || seenEnPrompts.has(norm);
          if (!isDup) seenEnPrompts.add(norm);
          dupFlags.push(isDup);
        }

        var enIdx = 0;
        enHtml = enHtml.replace(/<article class="practice-question"[^>]*>[\s\S]*?<\/article>/g, function (full) {
          var i = enIdx++;
          if (dupFlags[i]) {
            var lvM = full.match(/data-level="([^"]*)"/);
            var lv = (lvM && lvM[1]) || 'JEE Main';
            return buildTopicUniqueQuestion(ch, sec, sIdx, i, lv, false);
          }
          return escapeMathLtInHtml(full);
        });

        if (hiHtml && pqHiMatches.length > 0) {
          var hiIdx = 0;
          hiHtml = hiHtml.replace(/<article class="practice-question"[^>]*>[\s\S]*?<\/article>/g, function (full) {
            var i = hiIdx++;
            if (i < dupFlags.length && dupFlags[i]) {
              var lvM = full.match(/data-level="([^"]*)"/);
              var lv = (lvM && lvM[1]) || 'JEE Main';
              return buildTopicUniqueQuestion(ch, sec, sIdx, i, lv, true);
            }
            return escapeMathLtInHtml(full);
          });
        }
      }

      if (typeof sec.body === 'object') {
        sec.body.en = enHtml;
        if (hiHtml) sec.body.hi = hiHtml;
      } else {
        sec.body = enHtml;
      }
    });
  });
})();
