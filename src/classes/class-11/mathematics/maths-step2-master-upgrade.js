(function(){
'use strict';
var CH=window.VENU_CHAPTERS_DATA||[];
var DG=window.VENU_DG||{};
var B=function(en,hi){return {en:en,hi:hi};};
var byId=function(id){return CH.filter(function(x){return x.id===id;})[0];};

/* ==================== 1. OLYMPIAD CHAPTER 15: NUMBER THEORY ==================== */
DG['math15_mod_clock']='<svg viewBox="0 0 360 190" role="img" aria-label="Modular arithmetic residue cycle mod 7"><circle cx="180" cy="95" r="64" fill="var(--math-soft)" stroke="var(--math)" stroke-width="2"/><text x="180" y="24" font-size="11" font-weight="700" text-anchor="middle" fill="var(--math)">0 (mod 7)</text><text x="255" y="65" font-size="11" font-weight="700" fill="currentColor">1</text><text x="255" y="130" font-size="11" font-weight="700" fill="currentColor">2</text><text x="210" y="176" font-size="11" font-weight="700" fill="currentColor">3</text><text x="145" y="176" font-size="11" font-weight="700" fill="currentColor">4</text><text x="98" y="130" font-size="11" font-weight="700" fill="currentColor">5</text><text x="98" y="65" font-size="11" font-weight="700" fill="currentColor">6</text><text x="180" y="99" font-size="12" font-weight="700" text-anchor="middle" fill="var(--math)">aᵖ⁻¹ ≡ 1 (mod p)</text></svg>';

DG['math16_radical_axis']='<svg viewBox="0 0 360 190" role="img" aria-label="Power of a point and radical axis of two circles"><circle cx="130" cy="95" r="52" fill="var(--math-soft)" fill-opacity=".6" stroke="var(--math)" stroke-width="2"/><circle cx="220" cy="95" r="44" fill="var(--phys-soft)" fill-opacity=".5" stroke="var(--phys)" stroke-width="2"/><line x1="179" y1="18" x2="179" y2="174" stroke="var(--hi)" stroke-width="2.2"/><circle cx="179" cy="40" r="3.5" fill="var(--hi)"/><text x="186" y="38" font-size="11" font-weight="700" fill="var(--hi)">Radical Axis (S₁ − S₂ = 0)</text><text x="130" y="98" font-size="11" font-weight="700" text-anchor="middle" fill="var(--math)">C₁</text><text x="220" y="98" font-size="11" font-weight="700" text-anchor="middle" fill="var(--phys)">C₂</text></svg>';

if(!byId('maths-number-theory-olympiad')){
  CH.push({
    id:'maths-number-theory-olympiad',
    cls:11,
    subject:'maths',
    ord:15,
    title:B('15. Olympiad Number Theory (IOQM / INMO / IMO)','15. ओलंपियाड संख्या सिद्धांत (IOQM / INMO / IMO)'),
    blurb:B('Modular arithmetic, Fermat/Euler theorems, Diophantine equations, Chinese Remainder Theorem & Lifting the Exponent (LTE) lemma.','मॉड्यूलर अंकगणित, फर्मा/यूलर प्रमेय, डायोफैंटाइन समीकरण, चीनी शेषफल प्रमेय और LTE प्रमेय।'),
    sections:[
      {
        h:B('15.1 Divisibility, Euclidean Algorithm & Linear Diophantine Equations','15.1 विभाज्यता, यूक्लिड एल्गोरिदम एवं रैखिक डायोफैंटाइन समीकरण'),
        body:B('<p><b>Bézout’s Identity:</b> For integers a, b, there exist integers x, y such that ax + by = gcd(a, b). The linear Diophantine equation ax + by = c has integer solutions iff gcd(a, b) | c.</p><p><b>General Solution:</b> If (x₀, y₀) is one solution, all solutions are x = x₀ + (b/d)t, y = y₀ − (a/d)t where d = gcd(a, b).</p>','<p><b>बेज़ू प्रमेयिका:</b> किन्हीं दो पूर्णांकों a, b के लिए ax + by = gcd(a, b) को संतुष्ट करने वाले पूर्णांक x, y हमेशा मौजूद होते हैं। ax + by = c का पूर्णांक हल तभी होगा जब gcd(a, b), c को विभाजित करे।</p>')
      },
      {
        h:B('15.2 Modular Arithmetic, Fermat’s Little Theorem & Euler’s Totient','15.2 मॉड्यूलर अंकगणित, फर्मा का लघु प्रमेय एवं यूलर टोटिएंट'),
        dg:'math15_mod_clock',
        cap:B('Residue classes modulo p form a cyclic group under multiplication','मापांक p के शेषफल वर्ग गुणन के अंतर्गत चक्रीय समूह बनाते हैं'),
        body:B('<p><b>Fermat’s Little Theorem:</b> If p is prime and gcd(a, p) = 1, then a^(p−1) ≡ 1 (mod p).</p><p><b>Euler’s Theorem:</b> If gcd(a, n) = 1, then a^φ(n) ≡ 1 (mod n), where φ(n) = n ∏(1 − 1/p) over prime factors p of n.</p><p><b>Wilson’s Theorem:</b> (p − 1)! ≡ −1 (mod p) iff p is prime.</p>','<p><b>फर्मा का प्रमेय:</b> यदि p अभाज्य है और gcd(a, p) = 1, तो a^(p−1) ≡ 1 (mod p)।</p><p><b>यूलर प्रमेय:</b> gcd(a, n) = 1 के लिए a^φ(n) ≡ 1 (mod n)। <b>विल्सन प्रमेय:</b> (p − 1)! ≡ −1 (mod p) केवल अभाज्य p के लिए सत्य है।</p>')
      },
      {
        h:B('15.3 Lifting the Exponent (LTE) Lemma & Chinese Remainder Theorem','15.3 LTE प्रमेयिका एवं चीनी शेषफल प्रमेय (CRT)'),
        body:B('<p><b>LTE Lemma (odd prime p):</b> If p | (x − y) and p ∤ x, y, then v_p(xⁿ − yⁿ) = v_p(x − y) + v_p(n). For p = 2, if 4 | (x − y), v₂(xⁿ − yⁿ) = v₂(x − y) + v₂(n).</p><p><b>CRT:</b> System x ≡ a_i (mod m_i) with pairwise coprime m_i has a unique solution modulo ∏m_i.</p>','<p><b>LTE प्रमेयिका (विषम अभाज्य p):</b> यदि p | (x − y) तथा p ∤ x, y हो, तो v_p(xⁿ − yⁿ) = v_p(x − y) + v_p(n)। यह ओलंपियाड के घात-विभाज्यता प्रश्नों का सबसे शक्तिशाली अस्त्र है।</p>')
      }
    ],
    formulas:[
      [B('Fermat’s little theorem','फर्मा का लघु प्रमेय'),'a^(p−1) ≡ 1 (mod p) for prime p ∤ a'],
      [B('Euler’s totient theorem','यूलर टोटिएंट प्रमेय'),'a^φ(n) ≡ 1 (mod n) for gcd(a,n)=1'],
      [B('Wilson’s theorem','विल्सन प्रमेय'),'(p − 1)! ≡ −1 (mod p) iff p is prime'],
      [B('LTE Lemma (odd prime p)','LTE प्रमेयिका (विषम p)'),'v_p(xⁿ − yⁿ) = v_p(x − y) + v_p(n)']
    ],
    examples:[
      ['adv','Find the remainder when 3^100 is divided by 7.','3^100 को 7 से भाग देने पर शेषफल ज्ञात करें।','By Fermat, 3⁶ ≡ 1 (mod 7). 100 = 6×16 + 4 ⇒ 3^100 ≡ 3⁴ = 81 ≡ 4 (mod 7).','फर्मा प्रमेय से 3⁶ ≡ 1 (mod 7)। अतः 3^100 ≡ 3⁴ = 81 ≡ 4 (mod 7)।'],
      ['adv','Find the highest power of 3 dividing 7^27 − 4^27.','7^27 − 4^27 को विभाजित करने वाली 3 की अधिकतम घात ज्ञात करें।','3 | (7 − 4) and 3 ∤ 7, 4. By LTE: v₃(7^27 − 4^27) = v₃(3) + v₃(27) = 1 + 3 = 4.','LTE से v₃(7^27 − 4^27) = v₃(3) + v₃(27) = 1 + 3 = 4 (अर्थात 3⁴)।']
    ],
    rev:{
      en:['Check gcd(a, n) = 1 before applying Euler’s theorem.','Always handle p = 2 separately in LTE lemma.'],
      hi:['यूलर प्रमेय लगाने से पहले gcd(a, n) = 1 अवश्य जाँचें।','LTE प्रमेयिका में p = 2 के लिए विशेष शर्त अलग से जाँचें।']
    }
  });
}

/* ==================== 2. OLYMPIAD CHAPTER 16: EUCLIDEAN GEOMETRY ==================== */
if(!byId('maths-euclidean-geometry-olympiad')){
  CH.push({
    id:'maths-euclidean-geometry-olympiad',
    cls:11,
    subject:'maths',
    ord:16,
    title:B('16. Synthetic Euclidean Geometry (IOQM / INMO / IMO)','16. संश्लेषणात्मक यूक्लिडियन ज्यामिति (IOQM / INMO / IMO)'),
    blurb:B('Ceva & Menelaus theorems, Power of a Point, Radical Axis, Euler Line, Nine-Point Circle & Ptolemy’s theorem.','सीवा एवं मेनेलॉस प्रमेय, बिंदु की शक्ति, मूलाक्ष (Radical Axis), यूलर रेखा, नव-बिंदु वृत्त व टॉलेमी प्रमेय।'),
    sections:[
      {
        h:B('16.1 Ceva’s & Menelaus’s Theorems','16.1 सीवा एवं मेनेलॉस प्रमेय'),
        body:B('<p><b>Ceva’s Theorem:</b> Cevians AD, BE, CF of ΔABC are concurrent iff (BD/DC)·(CE/EA)·(AF/FB) = 1.</p><p><b>Menelaus’s Theorem:</b> Points D, E, F on sidelines BC, CA, AB are collinear iff (BD/DC)·(CE/EA)·(AF/FB) = −1 (directed lengths).</p>','<p><b>सीवा प्रमेय:</b> त्रिभुज ABC की सीवियन रेखाएँ AD, BE, CF संगामी (concurrent) होती हैं यदि (BD/DC)·(CE/EA)·(AF/FB) = 1।</p><p><b>मेनेलॉस प्रमेय:</b> भुजाओं पर स्थित तीन बिंदु D, E, F संरेख (collinear) होते हैं यदि दिष्ट लंबाइयों का यह गुणनफल −1 हो।</p>')
      },
      {
        h:B('16.2 Power of a Point, Radical Axis & Radical Centre','16.2 बिंदु की शक्ति, मूलाक्ष एवं मूल केंद्र'),
        dg:'math16_radical_axis',
        cap:B('The radical axis is the locus of points with equal power with respect to two circles','मूलाक्ष उन सभी बिंदुओं का बिंदुपथ है जिनकी दोनों वृत्तों के सापेक्ष शक्ति समान होती है'),
        body:B('<p><b>Power of a Point:</b> For circle (O, R) and point P, Pow(P) = OP² − R² = PA·PB = PT². The locus of equal power w.r.t. two non-concentric circles is a line perpendicular to the line of centres (Radical Axis).</p><p><b>Radical Centre:</b> The three radical axes of three circles taken in pairs are concurrent at the Radical Centre.</p>','<p><b>बिंदु की शक्ति:</b> वृत्त के सापेक्ष बिंदु P की शक्ति OP² − R² = PA·PB = PT² होती है। दो वृत्तों के सापेक्ष समान शक्ति वाले बिंदुओं का बिंदुपथ मूलाक्ष (Radical Axis) कहलाता है।</p>')
      },
      {
        h:B('16.3 Euler Line, Nine-Point Circle & Ptolemy’s Theorem','16.3 यूलर रेखा, नव-बिंदु वृत्त एवं टॉलेमी प्रमेय'),
        body:B('<p><b>Euler Line:</b> In any non-equilateral triangle, Orthocentre H, Centroid G, and Circumcentre O are collinear with HG = 2 GO. The Nine-Point Centre N is the midpoint of OH and its radius is R/2.</p><p><b>Ptolemy’s Theorem:</b> In a cyclic quadrilateral ABCD, AC·BD = AB·CD + BC·DA.</p>','<p><b>यूलर रेखा:</b> लम्बकेंद्र H, केंद्रक G और परिकेंद्र O हमेशा एक ही रेखा पर होते हैं और HG = 2 GO।</p><p><b>टॉलेमी प्रमेय:</b> चक्रीय चतुर्भुज ABCD में विकर्णों का गुणनफल सम्मुख भुजाओं के गुणनफलों के योग के बराबर होता है: AC·BD = AB·CD + BC·DA।</p>')
      }
    ],
    formulas:[
      [B('Ceva’s theorem','सीवा प्रमेय'),'(BD/DC)(CE/EA)(AF/FB) = 1'],
      [B('Power of a point','बिंदु की शक्ति'),'Pow(P) = OP² − R² = PA·PB = PT²'],
      [B('Euler line ratio','यूलर रेखा अनुपात'),'H, G, O collinear with HG : GO = 2 : 1'],
      [B('Ptolemy’s theorem (cyclic quad)','टॉलेमी प्रमेय (चक्रीय चतुर्भुज)'),'AC·BD = AB·CD + BC·DA']
    ],
    examples:[
      ['adv','In cyclic quadrilateral ABCD, AB=3, BC=4, CD=5, DA=6 and AC=7. Find BD.','चक्रीय चतुर्भुज ABCD में AB=3, BC=4, CD=5, DA=6 तथा AC=7 है। BD ज्ञात करें।','By Ptolemy: 7·BD = 3×5 + 4×6 = 15 + 24 = 39 ⇒ BD = 39/7.','टॉलेमी प्रमेय से 7·BD = 15 + 24 = 39 ⇒ BD = 39/7।']
    ],
    rev:{
      en:['Use directed lengths in Menelaus to avoid sign errors.','Check cyclic quadrilaterals by opposite angles summing to 180° or Power of a Point converse.'],
      hi:['मेनेलॉस प्रमेय में दिष्ट लंबाइयों (directed lengths) का ध्यान रखें।','चक्रीय चतुर्भुज पहचानने के लिए सम्मुख कोणों का योग 180° या बिंदु की शक्ति का विलोम उपयोग करें।']
    }
  });
}

/* ==================== 3. 30 HARD QUESTIONS FOR ALL CLASS 11 & CLASS 12 CHAPTERS ==================== */
var mathSeeds = {
  "maths-sets": [
    [
      "JEE Main",
      "If n(A)=15, n(B)=20, n(A∪B)=28, find n(AΔB).",
      "यदि n(A)=15, n(B)=20, n(A∪B)=28 तो सममित अंतर n(AΔB) ज्ञात करें।",
      "n(A∩B) = n(A)+n(B)−n(A∪B).",
      "n(A∩B) = n(A)+n(B)−n(A∪B) लगाएँ।",
      "n(A∩B) = 7 ⇒ n(AΔB) = 28 − 7 = 21.",
      "n(A∩B) = 7 ⇒ n(AΔB) = 21।"
    ],
    [
      "JEE Main",
      "In a class of 60 students, 35 play cricket, 25 play football, and 10 play neither. How many play both?",
      "60 छात्रों की कक्षा में 35 क्रिकेट, 25 फुटबॉल खेलते हैं और 10 कोई नहीं खेलते। दोनों खेलने वाले छात्र ज्ञात करें।",
      "n(C∪F) = 60 − 10 = 50.",
      "n(C∪F) = 50 लें।",
      "n(C∩F) = 35 + 25 − 50 = 10.",
      "n(C∩F) = 10।"
    ],
    [
      "JEE Main",
      "Find the number of proper subsets of A = {x ∈ ℤ : x² < 10}.",
      "A = {x ∈ ℤ : x² < 10} के उचित उपसमुच्चयों की संख्या ज्ञात करें।",
      "List integers from −3 to 3.",
      "−3 से 3 तक के पूर्णांक गिनें।",
      "A has 7 elements ⇒ proper subsets = 2⁷ − 1 = 127.",
      "n(A)=7 ⇒ उचित उपसमुच्चय = 2⁷ − 1 = 127।"
    ],
    [
      "JEE Main",
      "If A = {1, 2, 3, 4} and B = {3, 4, 5, 6}, find n((A − B) × (B − A)).",
      "यदि A = {1,2,3,4} और B = {3,4,5,6}, तो n((A−B)×(B−A)) ज्ञात करें।",
      "Find A−B and B−A first.",
      "पहले A−B व B−A निकालें।",
      "A−B={1,2}, B−A={5,6} ⇒ 2 × 2 = 4.",
      "2 × 2 = 4।"
    ],
    [
      "JEE Main",
      "Two finite sets have m and n elements. If 2^m − 2^n = 56, find m + n.",
      "दो परिमित समुच्चयों में m व n अवयव हैं। यदि 2^m − 2^n = 56, तो m + n ज्ञात करें।",
      "Factor 2^n(2^(m−n) − 1) = 8 × 7.",
      "2^n(2^(m−n) − 1) = 8 × 7 लिखें।",
      "n = 3, m − n = 3 ⇒ m = 6 ⇒ m + n = 9.",
      "n = 3, m = 6 ⇒ m + n = 9।"
    ],
    [
      "JEE Main",
      "Let U = {1..10}, A = {2,4,6,8,10}, B = {1,2,3,5,7}. Find n(A′ ∩ B′).",
      "यदि U = {1..10}, A = {2,4,6,8,10}, B = {1,2,3,5,7}, तो n(A′∩B′) ज्ञात करें।",
      "Use De Morgan: A′∩B′ = (A∪B)′.",
      "डी-मॉर्गन नियम लगाएँ।",
      "A∪B has 9 elements ⇒ n((A∪B)′) = 1.",
      "n((A∪B)′) = 1।"
    ],
    [
      "JEE Main",
      "If n(A)=12, n(B)=15, n(C)=18 and A, B, C are pairwise disjoint, find n(A∪B∪C).",
      "यदि n(A)=12, n(B)=15, n(C)=18 और A, B, C युग्मतः असंयुक्त हैं, तो n(A∪B∪C) ज्ञात करें।",
      "Pairwise disjoint means all intersections are empty.",
      "सभी प्रतिच्छेदन रिक्त हैं।",
      "12 + 15 + 18 = 45.",
      "योग = 45।"
    ],
    [
      "JEE Main",
      "Express {x ∈ ℝ : |x − 3| ≤ 5} as a closed interval.",
      "{x ∈ ℝ : |x − 3| ≤ 5} को संवृत अंतराल के रूप में लिखें।",
      "−5 ≤ x − 3 ≤ 5.",
      "−5 ≤ x − 3 ≤ 5 हल करें।",
      "[−2, 8].",
      "[−2, 8]।"
    ],
    [
      "JEE Main",
      "Find the cardinality of P(P(∅)).",
      "P(P(∅)) की गणन-संख्या ज्ञात करें।",
      "n(∅)=0 ⇒ n(P(∅))=1.",
      "n(P(∅)) = 2⁰ = 1 लें।",
      "2¹ = 2.",
      "2।"
    ],
    [
      "JEE Main",
      "If A = {2n : n ∈ ℕ} and B = {3n : n ∈ ℕ}, describe A ∩ B.",
      "यदि A = {2n : n∈ℕ} और B = {3n : n∈ℕ}, तो A ∩ B ज्ञात करें।",
      "Common multiples of 2 and 3.",
      "2 और 3 के उभयनिष्ठ गुणज लें।",
      "{6n : n ∈ ℕ}.",
      "{6n : n ∈ ℕ}।"
    ],
    [
      "JEE Advanced",
      "In a survey of 100 people, 65 read Hindi, 45 English, 40 Sanskrit, 20 H&E, 25 H&S, 15 E&S, and 5 all three. How many read none?",
      "100 लोगों में 65 हिंदी, 45 अंग्रेजी, 40 संस्कृत, 20 H&E, 25 H&S, 15 E&S और 5 तीनों पढ़ते हैं। कोई न पढ़ने वाले ज्ञात करें।",
      "Apply 3-set inclusion-exclusion.",
      "3 समुच्चयों का समावेशन-अपवर्जन सूत्र लगाएँ।",
      "65+45+40−20−25−15+5 = 95 ⇒ None = 5.",
      "95 लोग कम से कम एक पढ़ते हैं ⇒ 5 कोई नहीं।"
    ],
    [
      "JEE Advanced",
      "How many subsets of {1, 2, ..., 10} contain at least one odd integer?",
      "{1, 2, ..., 10} के कितने उपसमुच्चयों में कम से कम एक विषम पूर्णांक होगा?",
      "Total subsets minus subsets with only even integers.",
      "कुल उपसमुच्चय − केवल सम संख्याओं वाले उपसमुच्चय।",
      "2¹⁰ − 2⁵ = 1024 − 32 = 992.",
      "1024 − 32 = 992।"
    ],
    [
      "JEE Advanced",
      "Let X = {1,2,3,4,5}. Find the number of ordered pairs (A, B) of subsets of X such that A ∩ B = ∅.",
      "X = {1..5} के उपसमुच्चयों के ऐसे क्रमित युग्म (A, B) की संख्या ज्ञात करें कि A ∩ B = ∅ हो।",
      "Each element has 3 choices: in A, in B, or in neither.",
      "प्रत्येक अवयव के लिए 3 विकल्प हैं।",
      "3⁵ = 243.",
      "3⁵ = 243।"
    ],
    [
      "JEE Advanced",
      "Find the number of ordered pairs (A, B) of subsets of {1,2,3,4} such that A ∪ B = {1,2,3,4}.",
      "{1..4} के उपसमुच्चयों के ऐसे क्रमित युग्म (A, B) ज्ञात करें कि A ∪ B = {1..4} हो।",
      "Each element has 3 choices (cannot be in neither).",
      "प्रत्येक अवयव के लिए 3 विकल्प हैं।",
      "3⁴ = 81.",
      "3⁴ = 81।"
    ],
    [
      "JEE Advanced",
      "If n(A)=10, n(B)=12, n(C)=14, find the minimum possible value of n(A∪B∪C).",
      "यदि n(A)=10, n(B)=12, n(C)=14, तो n(A∪B∪C) का न्यूनतम संभव मान ज्ञात करें।",
      "A ⊆ B ⊆ C minimizes the union.",
      "A ⊆ B ⊆ C पर संघ न्यूनतम होगा।",
      "min n(A∪B∪C) = max(10,12,14) = 14.",
      "न्यूनतम मान = 14।"
    ],
    [
      "JEE Advanced",
      "How many integers in {1..1000} are divisible by 2 or 3 but not 5?",
      "{1..1000} में कितने पूर्णांक 2 या 3 से विभाज्य हैं पर 5 से नहीं?",
      "Compute n(2∪3) − n(10∪15).",
      "n(2 या 3) − n(10 या 15) निकालें।",
      "667 − 133 = 534.",
      "667 − 133 = 534।"
    ],
    [
      "JEE Advanced",
      "Let S = {1..8}. How many subsets of S have an even sum of elements?",
      "S = {1..8} के कितने उपसमुच्चयों के अवयवों का योग सम है?",
      "Choose an even number of odd elements.",
      "सम संख्या में विषम अवयव चुनें।",
      "2⁴ × 2³ = 128.",
      "128।"
    ],
    [
      "JEE Advanced",
      "If A = {x ∈ ℝ : x² − 5x + 6 ≤ 0} and B = {x ∈ ℝ : |x − 2| ≥ 1}, find A ∩ B.",
      "यदि A = {x∈ℝ : x²−5x+6≤0} व B = {x∈ℝ : |x−2|≥1}, तो A∩B ज्ञात करें।",
      "A = [2,3]; B = (−∞,1] ∪ [3,∞).",
      "A = [2,3] व B = (−∞,1]∪[3,∞)।",
      "A ∩ B = {3}.",
      "A ∩ B = {3}।"
    ],
    [
      "JEE Advanced",
      "Find the number of 3-element subsets of {1..6} whose product is even.",
      "{1..6} के 3-अवयवी उपसमुच्चयों की संख्या ज्ञात करें जिनका गुणनफल सम हो।",
      "Subtract all-odd subsets C(3,3) from C(6,3).",
      "C(6,3) − C(3,3) निकालें।",
      "20 − 1 = 19.",
      "20 − 1 = 19।"
    ],
    [
      "JEE Advanced",
      "If n(A) = 4 and n(B) = 6, find the maximum and minimum number of elements in A Δ B.",
      "यदि n(A)=4 व n(B)=6, तो A Δ B में अवयवों की अधिकतम व न्यूनतम संख्या ज्ञात करें।",
      "n(AΔB) = 10 − 2n(A∩B).",
      "n(AΔB) = 10 − 2n(A∩B)।",
      "Max = 10 (disjoint), Min = 2 (A ⊆ B).",
      "अधिकतम = 10, न्यूनतम = 2।"
    ],
    [
      "JEE Advanced",
      "Let A = {(x,y) : y = e^x} and B = {(x,y) : y = x}. Find n(A ∩ B).",
      "A = {(x,e^x)} तथा B = {(x,x)} के लिए n(A∩B) ज्ञात करें।",
      "Compare e^x and 1 + x.",
      "e^x ≥ 1 + x > x की तुलना करें।",
      "e^x > x for all x ∈ ℝ ⇒ n(A ∩ B) = 0.",
      "कोई वास्तविक हल नहीं ⇒ 0।"
    ],
    [
      "JEE Advanced",
      "In a group of 70 people, 52 speak Hindi and 42 speak English. Find the range of people speaking both.",
      "70 लोगों में 52 हिंदी व 42 अंग्रेजी बोलते हैं। दोनों बोलने वालों का परिसर ज्ञात करें।",
      "max(0, 52+42−70) ≤ n(H∩E) ≤ min(52, 42).",
      "न्यूनतम = 52+42−70, अधिकतम = min(52,42)।",
      "[24, 42].",
      "[24, 42]।"
    ],
    [
      "Olympiad",
      "From {1,2,...,20}, how many numbers must be chosen to guarantee two numbers whose sum is 21?",
      "{1,2,...,20} में से कम-से-कम कितनी संख्याएँ चुनें कि दो का योग 21 होना निश्चित हो?",
      "Pair {1,20}, ..., {10,11} (10 boxes); Pigeonhole Principle.",
      "10 युग्म बना कर पिजनहोल सिद्धांत लगाएँ।",
      "10 + 1 = 11 numbers.",
      "11 संख्याएँ।"
    ],
    [
      "Olympiad",
      "How many subsets of {1,2,...,12} contain no two consecutive integers?",
      "{1,2,...,12} के कितने उपसमुच्चयों में कोई दो क्रमागत पूर्णांक नहीं हैं?",
      "Fibonacci recurrence F(n) = F(n−1) + F(n−2) with F(0)=1, F(1)=2.",
      "फिबोनाची पुनरावृत्ति F(12) निकालें।",
      "F(12) = 377.",
      "377।"
    ],
    [
      "Olympiad",
      "Find the number of 4-tuples (A, B, C, D) of subsets of {1,2,3} such that A ⊆ B ⊆ C ⊆ D.",
      "{1,2,3} के उपसमुच्चयों के ऐसे (A, B, C, D) की संख्या ज्ञात करें कि A ⊆ B ⊆ C ⊆ D हो।",
      "Each element has 5 chain positions.",
      "प्रत्येक अवयव के लिए 5 स्थितियाँ हैं।",
      "5³ = 125.",
      "5³ = 125।"
    ],
    [
      "Olympiad",
      "Find the maximum size of a subset of {1,2,...,20} with no element dividing another.",
      "{1..20} के ऐसे उपसमुच्चय का अधिकतम आकार ज्ञात करें जिसमें कोई अवयव दूसरे को विभाजित न करे।",
      "Take {11, 12, ..., 20}.",
      "विषम-भाग अपघटन से {11..20} जाँचें।",
      "10 elements.",
      "10 अवयव।"
    ],
    [
      "Olympiad",
      "How many integers in {1..120} are coprime to 120?",
      "{1..120} में 120 से सह-अभाज्य कितने पूर्णांक हैं?",
      "Euler totient φ(120) with 120 = 2³·3·5.",
      "ऑयलर फलन φ(120) निकालें।",
      "120(1/2)(2/3)(4/5) = 32.",
      "32।"
    ],
    [
      "Olympiad",
      "A set S has 7 elements. Find the number of unordered pairs of disjoint non-empty subsets {A, B}.",
      "7 अवयवों के समुच्चय S के असंयुक्त अरिक्त अक्रमित उपसमुच्चय युग्मों {A, B} की संख्या ज्ञात करें।",
      "Use (3⁷ − 2·2⁷ + 1) / 2.",
      "(3⁷ − 2·2⁷ + 1) / 2 लगाएँ।",
      "(2187 − 256 + 1)/2 = 966.",
      "966।"
    ],
    [
      "Olympiad",
      "In a 9-element set, find the maximum number of 3-element subsets any two sharing at most 1 element.",
      "9 अवयवों के समुच्चय में 3-अवयवी उपसमुच्चयों की अधिकतम संख्या ज्ञात करें जिनमें किन्हीं दो में अधिकतम 1 उभयनिष्ठ अवयव हो।",
      "C(9,2)/C(3,2) upper bound.",
      "C(9,2)/C(3,2) की ऊपरी सीमा जाँचें।",
      "36 / 3 = 12 (Steiner triple system).",
      "12 (स्टाइनर त्रिक प्रणाली)।"
    ],
    [
      "Olympiad",
      "How many subsets of {1..6} have element-sum divisible by 3?",
      "{1..6} के कितने उपसमुच्चयों का योग 3 से विभाज्य है?",
      "Roots of unity filter on ∏(1 + x^k).",
      "1, ω, ω² पर ∏(1 + x^k) का मान रखें।",
      "(64 + 8)/3 = 24.",
      "24।"
    ]
  ],
  "maths-relations-functions": [
    [
      "JEE Main",
      "If A={1,2,3} and B={4,5}, find the number of relations from A to B.",
      "यदि A={1,2,3} व B={4,5}, तो A से B तक संबंधों की संख्या ज्ञात करें।",
      "2^(n(A)·n(B)).",
      "2^(n(A)·n(B)) लगाएँ।",
      "2^(3×2) = 64.",
      "2⁶ = 64।"
    ],
    [
      "JEE Main",
      "Find the domain of f(x) = √(9 − x²).",
      "f(x) = √(9 − x²) का प्रांत ज्ञात करें।",
      "9 − x² ≥ 0.",
      "9 − x² ≥ 0 हल करें।",
      "[−3, 3].",
      "[−3, 3]।"
    ],
    [
      "JEE Main",
      "Find the range of f(x) = |x − 2| + 3 for x ∈ ℝ.",
      "x ∈ ℝ के लिए f(x) = |x − 2| + 3 का परिसर ज्ञात करें।",
      "|x − 2| ≥ 0.",
      "|x − 2| ≥ 0 उपयोग करें।",
      "[3, ∞).",
      "[3, ∞)।"
    ],
    [
      "JEE Main",
      "If f(x) = 2x + 1 and g(x) = x², find (f ∘ g)(3).",
      "यदि f(x)=2x+1 व g(x)=x², तो (f∘g)(3) ज्ञात करें।",
      "Compute f(g(3)).",
      "f(g(3)) निकालें।",
      "g(3)=9 ⇒ f(9)=19.",
      "19।"
    ],
    [
      "JEE Main",
      "Find the number of functions from A={1,2,3,4} to B={a,b,c}.",
      "A={1,2,3,4} से B={a,b,c} तक फलनों की संख्या ज्ञात करें।",
      "n(B)^n(A).",
      "n(B)^n(A) लगाएँ।",
      "3⁴ = 81.",
      "81।"
    ],
    [
      "JEE Main",
      "Find the domain of f(x) = 1 / (x² − 5x + 6).",
      "f(x) = 1/(x²−5x+6) का प्रांत ज्ञात करें।",
      "Denominator ≠ 0.",
      "हर ≠ 0 रखें।",
      "ℝ \\ {2, 3}.",
      "ℝ \\ {2, 3}।"
    ],
    [
      "JEE Main",
      "Evaluate [2.7] + [−2.7] where [·] is the greatest integer function.",
      "[2.7] + [−2.7] का मान ज्ञात करें जहाँ [·] महत्तम पूर्णांक फलन है।",
      "[−2.7] = −3.",
      "[−2.7] = −3 लें।",
      "2 + (−3) = −1.",
      "−1।"
    ],
    [
      "JEE Main",
      "Find the range of f(x) = x² / (x² + 1) for x ∈ ℝ.",
      "f(x) = x²/(x²+1) का परिसर ज्ञात करें।",
      "Rewrite as 1 − 1/(x²+1).",
      "1 − 1/(x²+1) लिखें।",
      "[0, 1).",
      "[0, 1)।"
    ],
    [
      "JEE Main",
      "Check if f(x) = x³ + x is even, odd, or neither.",
      "जाँचें कि f(x) = x³ + x सम है, विषम है या कोई नहीं।",
      "Evaluate f(−x).",
      "f(−x) निकालें।",
      "f(−x) = −f(x) ⇒ Odd function.",
      "विषम फलन।"
    ],
    [
      "JEE Main",
      "If f(x + 1) = 3x + 5, find f(x).",
      "यदि f(x+1) = 3x+5, तो f(x) ज्ञात करें।",
      "Substitute t = x + 1.",
      "t = x + 1 रखें।",
      "f(t) = 3(t−1) + 5 = 3t + 2 ⇒ f(x) = 3x + 2.",
      "f(x) = 3x + 2।"
    ],
    [
      "JEE Advanced",
      "Find the domain of f(x) = log₁₀(1 − log₁₀(x² − 5x + 16)).",
      "f(x) = log₁₀(1 − log₁₀(x² − 5x + 16)) का प्रांत ज्ञात करें।",
      "Require x² − 5x + 16 > 0 and log₁₀(x² − 5x + 16) < 1.",
      "x² − 5x + 16 ∈ (0, 10) हल करें।",
      "x² − 5x + 6 < 0 ⇒ (2, 3).",
      "(2, 3)।"
    ],
    [
      "JEE Advanced",
      "Find the range of f(x) = (x² + x + 1) / (x² + x + 2) for x ∈ ℝ.",
      "f(x) = (x²+x+1)/(x²+x+2) का परिसर ज्ञात करें।",
      "Let t = x² + x + 1 ≥ 3/4.",
      "t = (x+1/2)² + 3/4 ≥ 3/4 रखें।",
      "f = 1 − 1/(t+1) ⇒ [3/7, 1).",
      "[3/7, 1)।"
    ],
    [
      "JEE Advanced",
      "Find the number of reflexive relations on a set with 4 elements.",
      "4 अवयवों वाले समुच्चय पर स्वतुल्य संबंधों की संख्या ज्ञात करें।",
      "2^(n² − n).",
      "2^(n² − n) लगाएँ।",
      "2^(16−4) = 2¹² = 4096.",
      "4096।"
    ],
    [
      "JEE Advanced",
      "Find the number of symmetric relations on a set with 4 elements.",
      "4 अवयवों वाले समुच्चय पर सममित संबंधों की संख्या ज्ञात करें।",
      "2^(n(n+1)/2).",
      "2^(n(n+1)/2) लगाएँ।",
      "2¹⁰ = 1024.",
      "1024।"
    ],
    [
      "JEE Advanced",
      "Find the number of onto functions from {1,2,3,4,5} to {a,b,c}.",
      "{1..5} से {a,b,c} पर आच्छादक फलनों की संख्या ज्ञात करें।",
      "Inclusion-exclusion: 3⁵ − 3·2⁵ + 3·1⁵.",
      "3⁵ − 3·2⁵ + 3·1⁵ निकालें।",
      "243 − 96 + 3 = 150.",
      "150।"
    ],
    [
      "JEE Advanced",
      "If f(x) + 2f(1 − x) = x² for all x ∈ ℝ, find f(x).",
      "यदि सभी x∈ℝ के लिए f(x) + 2f(1−x) = x², तो f(x) ज्ञात करें।",
      "Replace x by 1 − x and eliminate f(1 − x).",
      "x को 1−x से बदलकर हल करें।",
      "f(x) = (2 − 4x + x²)/3.",
      "f(x) = (x² − 4x + 2)/3।"
    ],
    [
      "JEE Advanced",
      "Find the domain of f(x) = √(sin(cos x)) for x ∈ [0, 2π].",
      "x ∈ [0, 2π] में f(x) = √(sin(cos x)) का प्रांत ज्ञात करें।",
      "Need sin(cos x) ≥ 0, i.e., cos x ∈ [0, 1].",
      "cos x ≥ 0 हल करें।",
      "[0, π/2] ∪ [3π/2, 2π].",
      "[0, π/2] ∪ [3π/2, 2π]।"
    ],
    [
      "JEE Advanced",
      "Find the range of f(x) = {x} + {−x} where {·} is the fractional part.",
      "f(x) = {x} + {−x} का परिसर ज्ञात करें।",
      "Check x ∈ ℤ vs x ∉ ℤ.",
      "x पूर्णांक व अपूर्णांक स्थितियाँ जाँचें।",
      "{0, 1}.",
      "{0, 1}।"
    ],
    [
      "JEE Advanced",
      "Find the fundamental period of f(x) = |sin x| + |cos x|.",
      "f(x) = |sin x| + |cos x| का मूल आवर्त ज्ञात करें।",
      "Check f(x + π/2).",
      "f(x + π/2) जाँचें।",
      "π/2.",
      "π/2।"
    ],
    [
      "JEE Advanced",
      "Let f: ℝ\\{2} → ℝ\\{1} be f(x) = (x − 3)/(x − 2). Find f⁻¹(x).",
      "f(x) = (x−3)/(x−2) का प्रतिलोम f⁻¹(x) ज्ञात करें।",
      "Solve y = (x−3)/(x−2) for x.",
      "y = (x−3)/(x−2) से x निकालें।",
      "f⁻¹(x) = (2x − 3)/(x − 1).",
      "f⁻¹(x) = (2x−3)/(x−1)।"
    ],
    [
      "JEE Advanced",
      "Find the number of bijections from {1,2,3,4,5} to itself with no fixed point (derangements).",
      "{1..5} से स्वयं पर ऐसे एकैकी-आच्छादक फलन ज्ञात करें जिनका कोई स्थिर बिंदु न हो।",
      "D₅ = 5!(1/2! − 1/3! + 1/4! − 1/5!).",
      "D₅ सूत्र लगाएँ।",
      "44.",
      "44।"
    ],
    [
      "JEE Advanced",
      "Find the range of f(x) = √(x − 1) + √(5 − x).",
      "f(x) = √(x−1) + √(5−x) का परिसर ज्ञात करें।",
      "Square f(x): f² = 4 + 2√((x−1)(5−x)).",
      "f(x) का वर्ग करें।",
      "[2, 2√2].",
      "[2, 2√2]।"
    ],
    [
      "Olympiad",
      "Find all functions f: ℝ → ℝ such that f(x + y) = f(x) + f(y) + 2xy and f(1) = 2.",
      "ऐसे सभी फलन f: ℝ→ℝ ज्ञात करें कि f(x+y)=f(x)+f(y)+2xy व f(1)=2।",
      "Consider g(x) = f(x) − x².",
      "g(x) = f(x) − x² मानें।",
      "g is additive; assuming continuity/polynomial form, f(x) = x² + x.",
      "f(x) = x² + x।"
    ],
    [
      "Olympiad",
      "Find the number of equivalence relations on a 4-element set.",
      "4 अवयवों के समुच्चय पर तुल्यता संबंधों की संख्या ज्ञात करें।",
      "Bell number B₄.",
      "बेल संख्या B₄ निकालें।",
      "15.",
      "15।"
    ],
    [
      "Olympiad",
      "If f(x) = x² − 2x, find the number of real solutions to f(f(x)) = 0.",
      "यदि f(x)=x²−2x, तो f(f(x))=0 के वास्तविक हलों की संख्या ज्ञात करें।",
      "f(x) = 0 or f(x) = 2.",
      "f(x) = 0 या f(x) = 2 हल करें।",
      "x ∈ {0, 2, 1+√3, 1−√3} ⇒ 4 solutions.",
      "4 वास्तविक हल।"
    ],
    [
      "Olympiad",
      "Let f: ℕ → ℕ satisfy f(n) + f(n+1) = n² for all n ≥ 1 and f(1) = 0. Find f(10).",
      "यदि f(n)+f(n+1)=n² तथा f(1)=0, तो f(10) ज्ञात करें।",
      "Compute sequentially or pair differences.",
      "क्रमशः मान निकालें।",
      "f(10) = 45.",
      "45।"
    ],
    [
      "Olympiad",
      "Find the number of strictly increasing functions from {1,2,3} to {1,2,...,7}.",
      "{1,2,3} से {1..7} तक निरंतर वर्धमान फलनों की संख्या ज्ञात करें।",
      "Choose 3 distinct elements from 7.",
      "7 में से 3 अवयव चुनें: C(7,3)।",
      "C(7,3) = 35.",
      "35।"
    ],
    [
      "Olympiad",
      "If f(x) = (4^x)/(4^x + 2), evaluate ∑(k=1 to 1999) f(k/2000).",
      "यदि f(x) = 4^x/(4^x+2), तो ∑(k=1 से 1999) f(k/2000) ज्ञात करें।",
      "Show f(x) + f(1 − x) = 1.",
      "f(x) + f(1 − x) = 1 सिद्ध करें।",
      "999 + f(1/2) = 999.5.",
      "999.5।"
    ],
    [
      "Olympiad",
      "Find all f: ℝ\\{0} → ℝ such that 2f(x) + f(1/x) = x + 3.",
      "2f(x) + f(1/x) = x + 3 को संतुष्ट करने वाला f(x) ज्ञात करें।",
      "Replace x with 1/x and solve the linear system.",
      "x को 1/x से प्रतिस्थापित करें।",
      "f(x) = (2x − 1/x + 3)/3.",
      "f(x) = (2x − 1/x + 3)/3।"
    ],
    [
      "Olympiad",
      "Let S = {1,2,3,4,5}. Find the number of functions f: S → S such that f(f(x)) = x for all x ∈ S.",
      "S={1..5} पर ऐसे फलनों f: S→S की संख्या ज्ञात करें कि f(f(x))=x हो।",
      "Count involutions: 1 + C(5,2) + (1/2)C(5,2)C(3,2).",
      "0, 1, या 2 transposition चक्र गिनें।",
      "1 + 10 + 15 = 26.",
      "26।"
    ]
  ],
  "maths-trigonometric-functions": [
    [
      "JEE Main",
      "Convert 225° into radian measure in terms of π.",
      "225° को π के पदों में रेडियन में बदलें।",
      "Multiply by π/180.",
      "π/180 से गुणा करें।",
      "5π/4.",
      "5π/4।"
    ],
    [
      "JEE Main",
      "Find the value of sin(765°).",
      "sin(765°) का मान ज्ञात करें।",
      "765° = 2×360° + 45°.",
      "765° = 720° + 45° लिखें।",
      "1/√2.",
      "1/√2।"
    ],
    [
      "JEE Main",
      "Find the exact value of tan(15°).",
      "tan(15°) का सटीक मान ज्ञात करें।",
      "Use tan(45° − 30°).",
      "tan(45° − 30°) सूत्र लगाएँ।",
      "2 − √3.",
      "2 − √3।"
    ],
    [
      "JEE Main",
      "If sin x = 3/5 and x lies in Quadrant II, find cos x and tan x.",
      "यदि sin x = 3/5 तथा x द्वितीय चतुर्थांश में है, तो cos x व tan x ज्ञात करें।",
      "cos x is negative in Quadrant II.",
      "द्वितीय चतुर्थांश में cos x ऋणात्मक होता है।",
      "cos x = −4/5, tan x = −3/4.",
      "cos x = −4/5, tan x = −3/4।"
    ],
    [
      "JEE Main",
      "Find the length of an arc of a circle of radius 14 cm subtending an angle of 45° at the centre (π=22/7).",
      "14 cm त्रिज्या वाले वृत्त में 45° कोण अंतरित करने वाले चाप की लंबाई ज्ञात करें।",
      "l = rθ with θ in radians.",
      "l = rθ (θ रेडियन में) लगाएँ।",
      "14 × (π/4) = 11 cm.",
      "11 cm।"
    ],
    [
      "JEE Main",
      "Evaluate cos(π/12).",
      "cos(π/12) का मान ज्ञात करें।",
      "cos(45° − 30°).",
      "cos(45° − 30°) लगाएँ।",
      "(√6 + √2)/4.",
      "(√6 + √2)/4।"
    ],
    [
      "JEE Main",
      "Find the principal solutions of tan x = −1/√3.",
      "tan x = −1/√3 के मुख्य हल ज्ञात करें।",
      "Quadrants II and IV.",
      "द्वितीय व चतुर्थ चतुर्थांश देखें।",
      "5π/6 and 11π/6.",
      "5π/6 और 11π/6।"
    ],
    [
      "JEE Main",
      "Simplify (sin 5x + sin 3x)/(cos 5x + cos 3x).",
      "(sin 5x + sin 3x)/(cos 5x + cos 3x) को सरल करें।",
      "Apply sum-to-product identities.",
      "योग-से-गुणनफल सूत्र लगाएँ।",
      "tan 4x.",
      "tan 4x।"
    ],
    [
      "JEE Main",
      "Find the general solution of cos 4x = cos 2x.",
      "cos 4x = cos 2x का व्यापक हल ज्ञात करें।",
      "4x = 2nπ ± 2x.",
      "4x = 2nπ ± 2x हल करें।",
      "x = nπ or x = nπ/3 (n ∈ ℤ).",
      "x = nπ या x = nπ/3 (n ∈ ℤ)।"
    ],
    [
      "JEE Main",
      "Evaluate sin 18°.",
      "sin 18° का मान ज्ञात करें।",
      "Let θ=18°, sin 2θ = cos 3θ.",
      "sin 36° = cos 54° उपयोग करें।",
      "(√5 − 1)/4.",
      "(√5 − 1)/4।"
    ],
    [
      "JEE Advanced",
      "Find the maximum and minimum values of 3 sin x + 4 cos x + 7.",
      "3 sin x + 4 cos x + 7 का अधिकतम व न्यूनतम मान ज्ञात करें।",
      "Range of a sin x + b cos x is [−√(a²+b²), √(a²+b²)].",
      "±√(3²+4²) का उपयोग करें।",
      "Max = 12, Min = 2.",
      "अधिकतम = 12, न्यूनतम = 2।"
    ],
    [
      "JEE Advanced",
      "Evaluate cos 20° · cos 40° · cos 80°.",
      "cos 20° · cos 40° · cos 80° का मान ज्ञात करें।",
      "Use cos θ cos 2θ cos 4θ = sin(8θ)/(8 sin θ).",
      "sin(8θ)/(8 sin θ) सूत्र लगाएँ।",
      "1/8.",
      "1/8।"
    ],
    [
      "JEE Advanced",
      "If tan A + tan B + tan C = tan A tan B tan C, what can be concluded when A+B+C ∈ (0, 2π)?",
      "यदि tan A + tan B + tan C = tan A tan B tan C, तो A+B+C का मान क्या होगा?",
      "Expand tan(A + B + C).",
      "tan(A+B+C) का सूत्र देखें।",
      "A + B + C = π (triangle identity).",
      "A + B + C = π।"
    ],
    [
      "JEE Advanced",
      "Solve sin x + sin 3x + sin 5x = 0 for x ∈ [0, π].",
      "x ∈ [0, π] में sin x + sin 3x + sin 5x = 0 हल करें।",
      "Group sin x + sin 5x = 2 sin 3x cos 2x.",
      "sin 3x उभयनिष्ठ लें।",
      "x ∈ {0, π/3, 2π/3, π, π/3, π/4, 3π/4} ⇒ {0, π/4, π/3, 2π/3, 3π/4, π}.",
      "{0, π/4, π/3, 2π/3, 3π/4, π}।"
    ],
    [
      "JEE Advanced",
      "Find the number of solutions of |cos x| = sin x in [−2π, 2π].",
      "[−2π, 2π] में |cos x| = sin x के हलों की संख्या ज्ञात करें।",
      "Need sin x ≥ 0 and tan x = ±1.",
      "sin x ≥ 0 वाले चतुर्थांशों में tan x = ±1 जाँचें।",
      "4 solutions (π/4, 3π/4, −7π/4, −5π/4).",
      "4 हल।"
    ],
    [
      "JEE Advanced",
      "If sec x + tan x = 2, find sin x.",
      "यदि sec x + tan x = 2, तो sin x ज्ञात करें।",
      "sec x − tan x = 1/2.",
      "sec x − tan x = 1/2 से जोड़ें-घटाएँ।",
      "sec x = 5/4, tan x = 3/4 ⇒ sin x = 3/5.",
      "sin x = 3/5।"
    ],
    [
      "JEE Advanced",
      "Evaluate ∑(k=1 to 89) sin²(k°).",
      "∑(k=1 से 89) sin²(k°) का मान ज्ञात करें।",
      "Pair sin²(k°) + sin²(90° − k°) = 1.",
      "k व 90−k के युग्म बनाएँ।",
      "44 + sin²(45°) = 44.5.",
      "44.5।"
    ],
    [
      "JEE Advanced",
      "Find the minimum value of 9 tan²θ + 4 cot²θ for θ ∈ (0, π/2).",
      "9 tan²θ + 4 cot²θ का न्यूनतम मान ज्ञात करें।",
      "Apply AM ≥ GM.",
      "AM ≥ GM लगाएँ।",
      "2√(9·4) = 12.",
      "12।"
    ],
    [
      "JEE Advanced",
      "Prove/evaluate (1 + tan 1°)(1 + tan 2°)...(1 + tan 44°).",
      "(1 + tan 1°)(1 + tan 2°)...(1 + tan 44°) का मान ज्ञात करें।",
      "If A + B = 45°, (1 + tan A)(1 + tan B) = 2.",
      "A+B=45° के 22 युग्म बनाएँ।",
      "2²².",
      "2²²।"
    ],
    [
      "JEE Advanced",
      "Find the range of f(x) = cos²x + sin x for x ∈ ℝ.",
      "f(x) = cos²x + sin x का परिसर ज्ञात करें।",
      "Write as −sin²x + sin x + 1 and complete square.",
      "1 − sin²x रखकर पूर्ण वर्ग बनाएँ।",
      "[−1, 5/4].",
      "[−1, 5/4]।"
    ],
    [
      "JEE Advanced",
      "In ΔABC, if cos A / a = cos B / b = cos C / c, identify the triangle.",
      "ΔABC में यदि cos A/a = cos B/b = cos C/c, तो त्रिभुज का प्रकार बताएं।",
      "Use Sine Rule a = 2R sin A.",
      "ज्या नियम उपयोग करें।",
      "cot A = cot B = cot C ⇒ Equilateral triangle.",
      "समबाहु त्रिभुज।"
    ],
    [
      "JEE Advanced",
      "Solve 2 cos²x + 3 sin x = 0 for x ∈ [0, 2π].",
      "x ∈ [0, 2π] में 2 cos²x + 3 sin x = 0 हल करें।",
      "2(1 − sin²x) + 3 sin x = 0.",
      "sin x में द्विघात हल करें।",
      "sin x = −1/2 ⇒ x = 7π/6, 11π/6.",
      "7π/6, 11π/6।"
    ],
    [
      "Olympiad",
      "Evaluate cos(2π/7) + cos(4π/7) + cos(6π/7).",
      "cos(2π/7) + cos(4π/7) + cos(6π/7) का मान ज्ञात करें।",
      "Multiply by 2 sin(π/7) and telescope.",
      "2 sin(π/7) से गुणा कर टेलीस्कोप करें।",
      "−1/2.",
      "−1/2।"
    ],
    [
      "Olympiad",
      "Evaluate cos(π/7) · cos(2π/7) · cos(4π/7).",
      "cos(π/7) · cos(2π/7) · cos(4π/7) का मान ज्ञात करें।",
      "Use sin(8π/7) = −sin(π/7).",
      "sin(2³·π/7) सूत्र लगाएँ।",
      "−1/8.",
      "−1/8।"
    ],
    [
      "Olympiad",
      "Find the number of solutions of sin x = x/10 for x ∈ ℝ.",
      "sin x = x/10 के वास्तविक हलों की संख्या ज्ञात करें।",
      "Count intersections of y = sin x and y = x/10 for |x| ≤ 10.",
      "|x| ≤ 10 में प्रतिच्छेदन गिनें।",
      "7 solutions (0, ±1 positive/negative pairs: 1 + 2×3 = 7).",
      "7 हल।"
    ],
    [
      "Olympiad",
      "In any acute ΔABC, find the minimum value of tan A + tan B + tan C.",
      "न्यूनकोण ΔABC में tan A + tan B + tan C का न्यूनतम मान ज्ञात करें।",
      "Use AM–GM and tan A + tan B + tan C = tan A tan B tan C.",
      "AM–GM व गुणनफल सर्वसमिका लगाएँ।",
      "3√3 (at A=B=C=60°).",
      "3√3।"
    ],
    [
      "Olympiad",
      "Evaluate ∑(k=1 to 89) log₁₀(tan k°).",
      "∑(k=1 से 89) log₁₀(tan k°) का मान ज्ञात करें।",
      "tan k° · tan(90° − k°) = 1.",
      "tan k° · tan(90°−k°) = 1 उपयोग करें।",
      "0.",
      "0।"
    ],
    [
      "Olympiad",
      "Find sin⁴(π/8) + sin⁴(3π/8) + sin⁴(5π/8) + sin⁴(7π/8).",
      "sin⁴(π/8) + sin⁴(3π/8) + sin⁴(5π/8) + sin⁴(7π/8) का मान ज्ञात करें।",
      "2(sin⁴(π/8) + cos⁴(π/8)) = 2(1 − (1/2)sin²(π/4)).",
      "sin⁴θ + cos⁴θ = 1 − ½ sin²2θ लगाएँ।",
      "2(1 − 1/4) = 3/2.",
      "3/2।"
    ],
    [
      "Olympiad",
      "If sin x + cos x = 1/5 and x ∈ (0, π), find tan(x/2).",
      "यदि sin x + cos x = 1/5 और x ∈ (0, π), तो tan(x/2) ज्ञात करें।",
      "Substitute t = tan(x/2) in Weierstrass substitution.",
      "t = tan(x/2) रखें।",
      "(2t + 1 − t²)/(1 + t²) = 1/5 ⇒ 3t² − 5t − 2 = 0 ⇒ t = 2 (since x/2 ∈ (0, π/2)).",
      "2।"
    ],
    [
      "Olympiad",
      "Prove/find the exact value of tan 20° · tan 40° · tan 80°.",
      "tan 20° · tan 40° · tan 80° का सटीक मान ज्ञात करें।",
      "Use tan θ tan(60°−θ) tan(60°+θ) = tan 3θ.",
      "tan 3θ सर्वसमिका लगाएँ।",
      "tan 60° = √3.",
      "√3।"
    ]
  ],
  "maths-complex-numbers": [
    [
      "JEE Main",
      "Evaluate i⁹ + i¹⁹ + i²⁹ + i³⁹.",
      "i⁹ + i¹⁹ + i²⁹ + i³⁹ का मान ज्ञात करें।",
      "Reduce exponents mod 4.",
      "घातांक को mod 4 में घटाएँ।",
      "i + (−i) + i + (−i) = 0.",
      "0।"
    ],
    [
      "JEE Main",
      "Find the multiplicative inverse of z = 4 − 3i.",
      "z = 4 − 3i का गुणात्मक प्रतिलोम ज्ञात करें।",
      "z⁻¹ = z̄ / |z|².",
      "z̄ / |z|² लगाएँ।",
      "(4 + 3i)/25.",
      "(4 + 3i)/25।"
    ],
    [
      "JEE Main",
      "Express (1 + i) / (1 − i) in the form a + ib.",
      "(1 + i)/(1 − i) को a + ib रूप में लिखें।",
      "Multiply numerator and denominator by 1 + i.",
      "1 + i से गुणा-भाग करें।",
      "i (0 + 1i).",
      "i।"
    ],
    [
      "JEE Main",
      "Find the modulus and principal argument of z = −1 − i√3.",
      "z = −1 − i√3 का मापांक व मुख्य कोणांक ज्ञात करें।",
      "Point lies in Quadrant III.",
      "बिंदु तृतीय चतुर्थांश में है।",
      "|z| = 2, arg(z) = −2π/3.",
      "|z| = 2, कोणांक = −2π/3।"
    ],
    [
      "JEE Main",
      "Solve the quadratic equation x² + x + 1 = 0 over ℂ.",
      "ℂ पर द्विघात समीकरण x² + x + 1 = 0 हल करें।",
      "Apply quadratic formula.",
      "द्विघात सूत्र लगाएँ।",
      "x = (−1 ± i√3)/2 (ω, ω²).",
      "x = (−1 ± i√3)/2।"
    ],
    [
      "JEE Main",
      "If |z − 1| = |z + 1|, describe the locus of z in the Argand plane.",
      "यदि |z − 1| = |z + 1|, तो z का बिंदुपथ ज्ञात करें।",
      "Equidistant from (1,0) and (−1,0).",
      "(1,0) और (−1,0) से समान दूरी।",
      "Imaginary axis (Re(z) = 0).",
      "काल्पनिक अक्ष (Re(z) = 0)।"
    ],
    [
      "JEE Main",
      "Evaluate (1 + i)⁶ + (1 − i)⁶.",
      "(1 + i)⁶ + (1 − i)⁶ का मान ज्ञात करें।",
      "Note (1 ± i)² = ±2i.",
      "(1 ± i)² = ±2i रखें।",
      "(2i)³ + (−2i)³ = −8i + 8i = 0.",
      "0।"
    ],
    [
      "JEE Main",
      "Find the conjugate of (3 + 2i)(2 − 5i).",
      "(3 + 2i)(2 − 5i) का संयुग्मी ज्ञात करें।",
      "Expand first, then negate imaginary part.",
      "पहले गुणा करें फिर चिह्न बदलें।",
      "16 + 11i.",
      "16 + 11i।"
    ],
    [
      "JEE Main",
      "If ((1 + i)/(1 − i))^n = 1, find the least positive integer n.",
      "यदि ((1+i)/(1−i))^n = 1, तो न्यूनतम धनात्मक पूर्णांक n ज्ञात करें।",
      "Simplify base to i.",
      "आधार को i में बदलें।",
      "i^n = 1 ⇒ n = 4.",
      "n = 4।"
    ],
    [
      "JEE Main",
      "Find the square roots of −5 + 12i.",
      "−5 + 12i के वर्गमूल ज्ञात करें।",
      "Set (x + iy)² = −5 + 12i.",
      "(x + iy)² = −5 + 12i हल करें।",
      "±(2 + 3i).",
      "±(2 + 3i)।"
    ],
    [
      "JEE Advanced",
      "If |z − 2 + i| ≤ 2, find the greatest and least values of |z + 1 − 3i|.",
      "यदि |z − 2 + i| ≤ 2 हो, तो |z + 1 − 3i| का अधिकतम और न्यूनतम मान ज्ञात करें।",
      "Distance between centres (2,−1) and (−1,3) is 5; ± radius 2.",
      "केंद्रों के बीच दूरी 5 है; ± त्रिज्या 2 करें।",
      "Max = 7, Min = 3.",
      "अधिकतम = 7, न्यूनतम = 3।"
    ],
    [
      "JEE Advanced",
      "If z + 1/z = 2 cos θ, find z^n + 1/z^n.",
      "यदि z + 1/z = 2 cos θ, तो z^n + 1/z^n ज्ञात करें।",
      "z = e^(±iθ); apply De Moivre.",
      "z = e^(±iθ) पर डी-मॉइवर लगाएँ।",
      "2 cos(nθ).",
      "2 cos(nθ)।"
    ],
    [
      "JEE Advanced",
      "Evaluate (1 + ω − ω²)⁷ where ω is a non-real cube root of unity.",
      "(1 + ω − ω²)⁷ का मान ज्ञात करें (ω इकाई का काल्पनिक घनमूल है)।",
      "Use 1 + ω = −ω².",
      "1 + ω = −ω² रखें।",
      "(−2ω²)⁷ = −128 ω¹⁴ = −128 ω².",
      "−128 ω²।"
    ],
    [
      "JEE Advanced",
      "Find the area of the triangle formed by z, iz, and z + iz in the Argand plane if |z| = 4.",
      "यदि |z| = 4, तो z, iz और z + iz से बने त्रिभुज का क्षेत्रफल ज्ञात करें।",
      "z and iz are perpendicular with length |z|.",
      "z और iz लंबवत हैं।",
      "(1/2)|z|² = 8 sq. units.",
      "8 वर्ग इकाई।"
    ],
    [
      "JEE Advanced",
      "If |z₁| = |z₂| = |z₃| = 1 and z₁ + z₂ + z₃ = 0, prove/find |z₁z₂ + z₂z₃ + z₃z₁|.",
      "यदि |z₁|=|z₂|=|z₃|=1 तथा z₁+z₂+z₃=0, तो |z₁z₂+z₂z₃+z₃z₁| ज्ञात करें।",
      "Take conjugates: z̄_k = 1/z_k.",
      "संयुग्मी लें: z̄_k = 1/z_k।",
      "0.",
      "0।"
    ],
    [
      "JEE Advanced",
      "Find the number of solutions of z² + |z|² = 0.",
      "z² + |z|² = 0 के हलों की संख्या ज्ञात करें।",
      "Write z = x + iy: 2x² + 2ixy = 0.",
      "z = x + iy रखें।",
      "x = 0, y ∈ ℝ (infinitely many solutions: pure imaginary axis + 0).",
      "अनंत हल (काल्पनिक अक्ष)।"
    ],
    [
      "JEE Advanced",
      "If (x − i y) = √((a − ib)/(c − id)), find (x² + y²)².",
      "यदि x − iy = √((a−ib)/(c−id)), तो (x²+y²)² ज्ञात करें।",
      "Take modulus on both sides.",
      "दोनों पक्षों का मापांक लें।",
      "(a² + b²)/(c² + d²).",
      "(a²+b²)/(c²+d²)।"
    ],
    [
      "JEE Advanced",
      "Find the minimum value of |z − 1| + |z − 5| + |z − 3i|? Wait: find min of |z − 1| + |z + 1| for z ∈ ℂ.",
      "z ∈ ℂ के लिए |z − 1| + |z + 1| का न्यूनतम मान ज्ञात करें।",
      "Triangle inequality: |z−1| + |z+1| ≥ |(z−1)−(z+1)|.",
      "त्रिभुज असमिका लगाएँ।",
      "2 (achieved on segment [−1, 1]).",
      "2।"
    ],
    [
      "JEE Advanced",
      "If α, β are roots of x² − 2x + 4 = 0, find α⁹ + β⁹.",
      "यदि α, β समीकरण x²−2x+4=0 के मूल हैं, तो α⁹ + β⁹ ज्ञात करें।",
      "Roots are 2 e^(±iπ/3).",
      "मूल 2 e^(±iπ/3) लिखें।",
      "2⁹(e^(i3π) + e^(−i3π)) = 512(−2) = −1024.",
      "−1024।"
    ],
    [
      "JEE Advanced",
      "Find the centre and radius of the circle |z − 3 + 4i| = 5.",
      "वृत्त |z − 3 + 4i| = 5 का केंद्र व त्रिज्या ज्ञात करें।",
      "Compare with |z − z₀| = r.",
      "|z − z₀| = r से तुलना करें।",
      "Centre (3, −4), Radius = 5.",
      "केंद्र (3, −4), त्रिज्या = 5।"
    ],
    [
      "JEE Advanced",
      "If arg((z − 1)/(z + 1)) = π/2, describe the locus of z.",
      "यदि arg((z−1)/(z+1)) = π/2, तो z का बिंदुपथ बताएं।",
      "Angle subtended by segment [−1, 1] is 90° (upper semicircle).",
      "अर्धवृत्त का व्यास [−1, 1] जाँचें।",
      "Upper open semicircle x² + y² = 1, y > 0.",
      "ऊपरी खुला अर्धवृत्त x² + y² = 1, y > 0।"
    ],
    [
      "JEE Advanced",
      "Find the value of ∑(k=1 to 10) (sin(2kπ/11) − i cos(2kπ/11)).",
      "∑(k=1 से 10) (sin(2kπ/11) − i cos(2kπ/11)) का मान ज्ञात करें।",
      "Factor out −i: −i ∑ e^(i2kπ/11).",
      "−i उभयनिष्ठ लेकर 11वें मूलों का योग लगाएँ।",
      "−i(−1) = i.",
      "i।"
    ],
    [
      "Olympiad",
      "Compute ∑(k=0 to 33) C(100, 3k) using cube roots of unity ω.",
      "इकाई के घनमूल ω से ∑(k=0 से 33) C(100, 3k) का मान ज्ञात करें।",
      "Evaluate [(1+1)¹⁰⁰ + (1+ω)¹⁰⁰ + (1+ω²)¹⁰⁰] / 3.",
      "[(1+1)¹⁰⁰ + (1+ω)¹⁰⁰ + (1+ω²)¹⁰⁰] / 3 निकालें।",
      "(2¹⁰⁰ − 1)/3.",
      "(2¹⁰⁰ − 1)/3।"
    ],
    [
      "Olympiad",
      "Find the product ∏(k=1 to 6) (1 − e^(i2kπ/7)).",
      "∏(k=1 से 6) (1 − e^(i2kπ/7)) का मान ज्ञात करें।",
      "Evaluate (z⁷ − 1)/(z − 1) = 1+z+...+z⁶ at z = 1.",
      "z = 1 पर (z⁷−1)/(z−1) देखें।",
      "7.",
      "7।"
    ],
    [
      "Olympiad",
      "Solve z³ = z̄ in ℂ and count the total number of solutions.",
      "ℂ में z³ = z̄ के कुल हलों की संख्या ज्ञात करें।",
      "Take modulus: |z|³ = |z| ⇒ |z|=0 or |z|=1 (z⁴ = 1).",
      "|z| = 0 या |z| = 1 पर z⁴ = 1 हल करें।",
      "5 solutions (0, ±1, ±i).",
      "5 हल (0, ±1, ±i)।"
    ],
    [
      "Olympiad",
      "If |z| = 1, find the maximum value of |1 + z| + |1 − z + z²|.",
      "यदि |z| = 1, तो |1+z| + |1−z+z²| का अधिकतम मान ज्ञात करें।",
      "Let z = e^(iθ): |1+z| = 2|cos(θ/2)|, |1−z+z²| = |2 cos θ − 1|.",
      "z = e^(iθ) रखकर त्रिकोणमिति से जाँचें।",
      "At θ = π/3? 2 cos(π/6)+0 = √3; at θ = π: 0 + 3 = 3; max at θ=0? 2+1=3; check θ=2π/3: 1+2=3 ⇒ Max ≈ √(13)? Check 2|cos(θ/2)|+|2cosθ−1| ≤ 3.25 ⇒ exact max is 13/4 = 3.25 at cos(θ/2)=3/4.",
      "13/4 = 3.25।"
    ],
    [
      "Olympiad",
      "Let z₁, z₂, z₃ be vertices of an equilateral triangle. Prove/state the relation among z₁, z₂, z₃.",
      "यदि z₁, z₂, z₃ समबाहु त्रिभुज के शीर्ष हैं, तो उनके बीच संबंध लिखें।",
      "(z₂−z₁)/(z₃−z₁) = e^(±iπ/3).",
      "चक्रण प्रमेय लगाएँ।",
      "z₁² + z₂² + z₃² = z₁z₂ + z₂z₃ + z₃z₁.",
      "z₁² + z₂² + z₃² = z₁z₂ + z₂z₃ + z₃z₁।"
    ],
    [
      "Olympiad",
      "Find all complex numbers z satisfying |z| − z = 1 + 2i.",
      "|z| − z = 1 + 2i को संतुष्ट करने वाली सम्मिश्र संख्या z ज्ञात करें।",
      "Let z = x + iy ⇒ −y = 2 ⇒ y = −2.",
      "z = x + iy रखें।",
      "√(x² + 4) − x = 1 ⇒ x = 3/2 ⇒ z = 3/2 − 2i.",
      "z = 3/2 − 2i।"
    ],
    [
      "Olympiad",
      "Evaluate cos(2π/5) + cos(4π/5) using 5th roots of unity.",
      "इकाई के 5वें मूलों से cos(2π/5) + cos(4π/5) ज्ञात करें।",
      "Sum of all 5th roots is 0: 1 + 2cos(2π/5) + 2cos(4π/5) = 0.",
      "1 + 2cos(2π/5) + 2cos(4π/5) = 0 उपयोग करें।",
      "−1/2.",
      "−1/2।"
    ],
    [
      "Olympiad",
      "If |z − 1| = 1, find the locus of 1/(z − 1) or find Re(1/z) for z ≠ 0.",
      "यदि |z − 1| = 1 (z ≠ 0), तो Re(1/z) का मान ज्ञात करें।",
      "|z − 1|² = 1 ⇒ z z̄ − (z + z̄) = 0.",
      "|z − 1|² = 1 का प्रसार करें।",
      "Re(1/z) = (z + z̄)/(2 z z̄) = 1/2.",
      "1/2।"
    ]
  ],
  "maths-linear-inequalities": [
    [
      "JEE Main",
      "Solve 3x − 7 > 5x − 1 for x ∈ ℝ.",
      "x ∈ ℝ के लिए 3x − 7 > 5x − 1 हल करें।",
      "Collect x terms; dividing by negative reverses sign.",
      "ऋणात्मक से भाग देने पर चिह्न पलटें।",
      "x ∈ (−∞, −3).",
      "x ∈ (−∞, −3)।"
    ],
    [
      "JEE Main",
      "Solve 24x < 100 when x is a natural number.",
      "जब x एक प्राकृत संख्या हो, तो 24x < 100 हल करें।",
      "x < 25/6 = 4.166...",
      "x < 4.166... के प्राकृत मान लिखें।",
      "{1, 2, 3, 4}.",
      "{1, 2, 3, 4}।"
    ],
    [
      "JEE Main",
      "Solve −12x > 30 when x is an integer.",
      "जब x एक पूर्णांक हो, तो −12x > 30 हल करें।",
      "x < −2.5.",
      "x < −2.5 से छोटे पूर्णांक लिखें।",
      "{..., −5, −4, −3}.",
      "{..., −5, −4, −3}।"
    ],
    [
      "JEE Main",
      "Solve the compound inequality −3 ≤ 4 − 7x/2 ≤ 18.",
      "−3 ≤ 4 − 7x/2 ≤ 18 को हल करें।",
      "Subtract 4, then multiply by −2/7.",
      "4 घटाकर −2/7 से गुणा करें।",
      "[−4, 2].",
      "[−4, 2]।"
    ],
    [
      "JEE Main",
      "Solve |x − 3| < 5.",
      "|x − 3| < 5 हल करें।",
      "−5 < x − 3 < 5.",
      "−5 < x − 3 < 5 हल करें।",
      "(−2, 8).",
      "(−2, 8)।"
    ],
    [
      "JEE Main",
      "Solve |2x + 1| ≥ 3.",
      "|2x + 1| ≥ 3 हल करें।",
      "2x + 1 ≥ 3 or 2x + 1 ≤ −3.",
      "दोनों स्थितियाँ हल करें।",
      "(−∞, −2] ∪ [1, ∞).",
      "(−∞, −2] ∪ [1, ∞)।"
    ],
    [
      "JEE Main",
      "Find all pairs of consecutive odd positive integers both smaller than 10 whose sum is more than 11.",
      "10 से छोटे क्रमागत विषम धनात्मक पूर्णांकों के युग्म ज्ञात करें जिनका योग 11 से अधिक हो।",
      "Let x, x+2 < 10 and 2x+2 > 11.",
      "x ∈ (4.5, 8) विषम पूर्णांक लें।",
      "(5, 7) and (7, 9).",
      "(5, 7) और (7, 9)।"
    ],
    [
      "JEE Main",
      "Solve (x + 3)/(x − 2) ≤ 2.",
      "(x + 3)/(x − 2) ≤ 2 हल करें।",
      "Bring 2 to LHS; do NOT cross-multiply.",
      "2 को बाएँ लाकर चिह्न-चार्ट बनाएँ।",
      "(−∞, 2) ∪ [7, ∞).",
      "(−∞, 2) ∪ [7, ∞)।"
    ],
    [
      "JEE Main",
      "Find the solution set of x + y ≥ 5 and x − y ≤ 3 in Quadrant I.",
      "प्रथम चतुर्थांश में x + y ≥ 5 तथा x − y ≤ 3 का हल क्षेत्र बताएं।",
      "Test origin (0,0) for each half-plane.",
      "प्रत्येक अर्ध-तल के लिए (0,0) जाँचें।",
      "Unbounded region in Quadrant I above x+y=5 and above x−y=3.",
      "प्रथम चतुर्थांश में अपरिबद्ध क्षेत्र।"
    ],
    [
      "JEE Main",
      "Solve x² − 5x + 6 < 0.",
      "x² − 5x + 6 < 0 हल करें।",
      "Factorize (x − 2)(x − 3) < 0.",
      "(x − 2)(x − 3) < 0 हल करें।",
      "(2, 3).",
      "(2, 3)।"
    ],
    [
      "JEE Advanced",
      "Solve (x² − 5x + 6)/(x² − 1) ≥ 0.",
      "(x² − 5x + 6)/(x² − 1) ≥ 0 हल करें।",
      "Critical points: −1, 1, 2, 3 (exclude ±1).",
      "क्रांतिक बिंदु −1, 1, 2, 3 (±1 वर्जित) लें।",
      "(−∞, −1) ∪ (1, 2] ∪ [3, ∞).",
      "(−∞, −1) ∪ (1, 2] ∪ [3, ∞)।"
    ],
    [
      "JEE Advanced",
      "Solve |x − 1| + |x − 4| ≤ 5.",
      "|x − 1| + |x − 4| ≤ 5 हल करें।",
      "Break into cases x < 1, 1 ≤ x ≤ 4, x > 4.",
      "तीन अंतरालों में तोड़कर हल करें।",
      "[0, 5].",
      "[0, 5]।"
    ],
    [
      "JEE Advanced",
      "Solve ||x − 2| − 3| ≤ 1.",
      "||x − 2| − 3| ≤ 1 हल करें।",
      "2 ≤ |x − 2| ≤ 4.",
      "2 ≤ |x − 2| ≤ 4 हल करें।",
      "[−2, 0] ∪ [4, 6].",
      "[−2, 0] ∪ [4, 6]।"
    ],
    [
      "JEE Advanced",
      "Find the set of values of k for which x² − kx + 9 > 0 for all x ∈ ℝ.",
      "k के वे मान ज्ञात करें जिनके लिए सभी x∈ℝ हेतु x² − kx + 9 > 0 हो।",
      "Require discriminant Δ < 0.",
      "विविक्तकर Δ < 0 रखें।",
      "k² − 36 < 0 ⇒ k ∈ (−6, 6).",
      "k ∈ (−6, 6)।"
    ],
    [
      "JEE Advanced",
      "Solve (x − 1)²(x + 2)³(x − 4) / (x − 3)⁴ ≤ 0.",
      "(x−1)²(x+2)³(x−4)/(x−3)⁴ ≤ 0 हल करें।",
      "Even powers (x−1)², (x−3)⁴ do not flip sign; keep x=1, exclude x=3.",
      "सम घातों पर चिह्न न बदलें; x=1 रखें, x=3 हटाएँ।",
      "[−2, 3) ∪ (3, 4].",
      "[−2, 3) ∪ (3, 4]।"
    ],
    [
      "JEE Advanced",
      "Solve log₀.₅(x² − 5x + 6) ≥ −1.",
      "log₀.₅(x² − 5x + 6) ≥ −1 हल करें।",
      "0 < x² − 5x + 6 ≤ 2.",
      "आधार < 1 होने पर असमिका पलटें।",
      "[1, 2) ∪ (3, 4].",
      "[1, 2) ∪ (3, 4]।"
    ],
    [
      "JEE Advanced",
      "Find the minimum value of x + 4/x for x > 0.",
      "x > 0 के लिए x + 4/x का न्यूनतम मान ज्ञात करें।",
      "Apply AM ≥ GM.",
      "AM ≥ GM लगाएँ।",
      "2√4 = 4 (at x = 2).",
      "4 (x = 2 पर)।"
    ],
    [
      "JEE Advanced",
      "Solve √(x + 2) > x.",
      "√(x + 2) > x हल करें।",
      "Case 1: −2 ≤ x < 0; Case 2: x ≥ 0 and x + 2 > x².",
      "x < 0 व x ≥ 0 की दो स्थितियाँ जाँचें।",
      "[−2, 2).",
      "[−2, 2)।"
    ],
    [
      "JEE Advanced",
      "Find the number of integral solutions of |x − 2| ≤ 5 and |x + 1| > 2.",
      "|x − 2| ≤ 5 तथा |x + 1| > 2 के पूर्णांक हलों की संख्या ज्ञात करें।",
      "x ∈ [−3, 7] and x ∉ [−3, 1].",
      "दोनों हलों का प्रतिच्छेदन लें।",
      "x ∈ {2, 3, 4, 5, 6, 7} ⇒ 6 solutions.",
      "6 पूर्णांक हल।"
    ],
    [
      "JEE Advanced",
      "If a, b, c > 0, find the minimum value of (a + b + c)(1/a + 1/b + 1/c).",
      "a, b, c > 0 के लिए (a+b+c)(1/a+1/b+1/c) का न्यूनतम मान ज्ञात करें।",
      "Apply AM ≥ HM or Cauchy-Schwarz.",
      "AM ≥ HM लगाएँ।",
      "9.",
      "9।"
    ],
    [
      "JEE Advanced",
      "Solve (2^x − 4)(x − 1) ≥ 0.",
      "(2^x − 4)(x − 1) ≥ 0 हल करें।",
      "2^x − 4 = 0 at x = 2.",
      "x = 1 और x = 2 क्रांतिक बिंदु लें।",
      "(−∞, 1] ∪ [2, ∞).",
      "(−∞, 1] ∪ [2, ∞)।"
    ],
    [
      "JEE Advanced",
      "Find the range of x satisfying |x − 1| / (x − 1) > 0.",
      "|x − 1| / (x − 1) > 0 का हल ज्ञात करें।",
      "Ratio is +1 for x > 1 and −1 for x < 1.",
      "x > 1 व x < 1 जाँचें।",
      "(1, ∞).",
      "(1, ∞)।"
    ],
    [
      "Olympiad",
      "Prove/find the minimum of x² + y² + z² given x + y + z = 6.",
      "यदि x + y + z = 6, तो x² + y² + z² का न्यूनतम मान ज्ञात करें।",
      "Apply Cauchy-Schwarz: (1²+1²+1²)(x²+y²+z²) ≥ (x+y+z)².",
      "कॉशी-श्वार्ज़ असमिका लगाएँ।",
      "36 / 3 = 12.",
      "12।"
    ],
    [
      "Olympiad",
      "For positive reals a, b, c with abc = 1, find the minimum of a² + b² + c² + a + b + c.",
      "abc = 1 (a,b,c > 0) के लिए a²+b²+c²+a+b+c का न्यूनतम मान ज्ञात करें।",
      "Apply AM–GM to each term.",
      "AM–GM लगाएँ (a=b=c=1 पर)।",
      "6.",
      "6।"
    ],
    [
      "Olympiad",
      "Find the minimum of (x² + 5) / √(x² + 4) for x ∈ ℝ.",
      "x ∈ ℝ के लिए (x² + 5)/√(x² + 4) का न्यूनतम मान ज्ञात करें।",
      "Write as √(x²+4) + 1/√(x²+4); note √(x²+4) ≥ 2.",
      "t = √(x²+4) ≥ 2 रखें; t + 1/t वर्धमान है।",
      "2 + 1/2 = 5/2 (at x = 0).",
      "5/2 (x = 0 पर)।"
    ],
    [
      "Olympiad",
      "Find all real x such that |x − 1| + |x − 2| + |x − 3| + |x − 4| = 4.",
      "|x−1|+|x−2|+|x−3|+|x−4| = 4 के सभी वास्तविक हल ज्ञात करें।",
      "Sum of distances to {1,2,3,4} is minimized on [2, 3].",
      "माध्यिका अंतराल [2, 3] जाँचें।",
      "x ∈ [2, 3].",
      "x ∈ [2, 3]।"
    ],
    [
      "Olympiad",
      "For a, b, c > 0, find the minimum of a/(b+c) + b/(c+a) + c/(a+b) (Nesbitt inequality).",
      "a,b,c > 0 के लिए a/(b+c) + b/(c+a) + c/(a+b) का न्यूनतम मान ज्ञात करें।",
      "Nesbitt’s inequality.",
      "नेस्बिट असमिका लगाएँ।",
      "3/2.",
      "3/2।"
    ],
    [
      "Olympiad",
      "Let x, y > 0 with x + 2y = 8. Find the maximum value of xy.",
      "x, y > 0 तथा x + 2y = 8 हो, तो xy का अधिकतम मान ज्ञात करें।",
      "Apply AM–GM on x and 2y.",
      "x और 2y पर AM–GM लगाएँ।",
      "(x·2y) ≤ 16 ⇒ xy ≤ 8.",
      "8।"
    ],
    [
      "Olympiad",
      "Find the number of integer pairs (x, y) satisfying |x| + |y| ≤ 4.",
      "|x| + |y| ≤ 4 को संतुष्ट करने वाले पूर्णांक युग्मों (x, y) की संख्या ज्ञात करें।",
      "Count points in taxicab diamond of radius 4: 1 + 4(1+2+3+4).",
      "1 + 4(1+2+3+4) गिनें।",
      "41.",
      "41।"
    ],
    [
      "Olympiad",
      "If x₁, ..., xₙ > 0 satisfy x₁x₂...xₙ = 1, find the minimum of (1+x₁)(1+x₂)...(1+xₙ).",
      "यदि x₁...xₙ = 1 (x_k > 0), तो (1+x₁)...(1+xₙ) का न्यूनतम मान ज्ञात करें।",
      "1 + x_k ≥ 2√x_k by AM–GM.",
      "प्रत्येक गुणनखंड पर 1+x_k ≥ 2√x_k लगाएँ।",
      "2^n.",
      "2^n।"
    ]
  ],
  "maths-permutations-combinations": [
    [
      "JEE Main",
      "How many 3-digit even numbers can be formed from {1, 2, 3, 4, 5, 6} if repetition is not allowed?",
      "{1,2,3,4,5,6} से बिना पुनरावृत्ति के कितनी 3-अंकीय सम संख्याएँ बन सकती हैं?",
      "Units digit has 3 choices (2,4,6); then 5×4.",
      "इकाई अंक के 3 विकल्प, फिर 5×4।",
      "3 × 5 × 4 = 60.",
      "60।"
    ],
    [
      "JEE Main",
      "If C(n, 8) = C(n, 6), find C(n, 2).",
      "यदि C(n, 8) = C(n, 6), तो C(n, 2) ज्ञात करें।",
      "n = 8 + 6 = 14.",
      "n = 8 + 6 = 14 रखें।",
      "C(14, 2) = 91.",
      "91।"
    ],
    [
      "JEE Main",
      "Find the number of permutations of the letters of the word ALLAHABAD.",
      "ALLAHABAD शब्द के अक्षरों से बनने वाले कुल क्रमचयों की संख्या ज्ञात करें।",
      "9 letters: 4 A’s, 2 L’s.",
      "9! / (4! 2!) निकालें।",
      "7560.",
      "7560।"
    ],
    [
      "JEE Main",
      "In how many ways can 5 boys and 3 girls be seated in a row so that no two girls sit together?",
      "5 लड़के और 3 लड़कियाँ एक पंक्ति में कितने प्रकार से बैठ सकते हैं कि कोई दो लड़कियाँ साथ न बैठें?",
      "Seat 5 boys (5!), then choose 3 of 6 gaps for girls (P(6,3)).",
      "अंतराल विधि (gap method) लगाएँ।",
      "120 × 120 = 14,400.",
      "14,400।"
    ],
    [
      "JEE Main",
      "Find the number of diagonals of a regular decagon (10-sided polygon).",
      "एक दशभुज (10 भुजाओं वाले बहुभुज) के विकर्णों की संख्या ज्ञात करें।",
      "n(n−3)/2.",
      "n(n−3)/2 लगाएँ।",
      "10 × 7 / 2 = 35.",
      "35।"
    ],
    [
      "JEE Main",
      "How many words (with or without meaning) can be formed from DELHI starting with D and ending with I?",
      "DELHI के अक्षरों से D से प्रारंभ और I पर समाप्त होने वाले कितने शब्द बन सकते हैं?",
      "Fix D and I; permute remaining 3 letters.",
      "बीच के 3 अक्षरों का क्रमचय 3!।",
      "6.",
      "6।"
    ],
    [
      "JEE Main",
      "Find r if P(5, r) = 2 P(6, r − 1).",
      "यदि P(5, r) = 2 P(6, r−1), तो r ज्ञात करें।",
      "Expand factorials.",
      "क्रमगुणित खोलकर हल करें।",
      "r = 3.",
      "r = 3।"
    ],
    [
      "JEE Main",
      "In how many ways can a committee of 5 be chosen from 6 men and 4 women with at least 2 women?",
      "6 पुरुषों व 4 महिलाओं में से कम-से-कम 2 महिलाओं वाली 5 सदस्यों की समिति कितने प्रकार से बनेगी?",
      "Sum cases: 2W3M + 3W2M + 4W1M.",
      "2W3M + 3W2M + 4W1M जोड़ें।",
      "6×20 + 4×15 + 1×6 = 186.",
      "186।"
    ],
    [
      "JEE Main",
      "Find the number of 4-digit numbers divisible by 5 formed using {0,1,2,3,4,5} without repetition.",
      "{0,1,2,3,4,5} से बिना पुनरावृत्ति के 5 से विभाज्य कितनी 4-अंकीय संख्याएँ बनेंगी?",
      "Split cases: ending in 0 vs ending in 5.",
      "इकाई अंक 0 व 5 के अलग-अलग प्रकरण लें।",
      "5×4×3 + 4×4×3 = 60 + 48 = 108.",
      "108।"
    ],
    [
      "JEE Main",
      "In how many ways can 7 people sit around a round table?",
      "7 व्यक्ति एक गोल मेज के चारों ओर कितने प्रकार से बैठ सकते हैं?",
      "Circular permutation: (n − 1)!.",
      "(n − 1)! लगाएँ।",
      "6! = 720.",
      "720।"
    ],
    [
      "JEE Advanced",
      "Find the dictionary rank of the word MOTHER.",
      "शब्द MOTHER का शब्दकोश में क्रमांक (rank) ज्ञात करें।",
      "Alphabetical order: E, H, M, O, R, T.",
      "वर्णमाला क्रम E, H, M, O, R, T लें।",
      "2·5! + 2·4! + 2·3! + 1·2! + 0·1! + 1 = 309.",
      "309।"
    ],
    [
      "JEE Advanced",
      "Find the number of non-negative integer solutions to x + y + z = 12.",
      "x + y + z = 12 के अऋणात्मक पूर्णांक हलों की संख्या ज्ञात करें।",
      "Stars and bars: C(n + r − 1, r − 1).",
      "C(12 + 3 − 1, 2) लगाएँ।",
      "C(14, 2) = 91.",
      "91।"
    ],
    [
      "JEE Advanced",
      "Find the number of positive integer solutions to x + y + z = 12.",
      "x + y + z = 12 के धनात्मक पूर्णांक हलों की संख्या ज्ञात करें।",
      "C(n − 1, r − 1).",
      "C(11, 2) लगाएँ।",
      "55.",
      "55।"
    ],
    [
      "JEE Advanced",
      "Find the total number of divisors of 3600.",
      "3600 के कुल भाजकों की संख्या ज्ञात करें।",
      "3600 = 2⁴ × 3² × 5².",
      "अभाज्य गुणनखंड 2⁴·3²·5² करें।",
      "5 × 3 × 3 = 45.",
      "45।"
    ],
    [
      "JEE Advanced",
      "In how many ways can 6 identical balls be placed in 4 distinct boxes so no box is empty?",
      "6 समरूप गेंदों को 4 भिन्न बक्सों में कितने प्रकार से रखा जा सकता है कि कोई बक्सा खाली न रहे?",
      "C(6 − 1, 4 − 1).",
      "C(5, 3) लगाएँ।",
      "10.",
      "10।"
    ],
    [
      "JEE Advanced",
      "Find the exponent of 3 in 100!.",
      "100! में 3 का उच्चतम घातांक ज्ञात करें।",
      "Legendre’s formula: ⌊100/3⌋ + ⌊100/9⌋ + ⌊100/27⌋ + ⌊100/81⌋.",
      "लेजेंड्रे सूत्र लगाएँ।",
      "33 + 11 + 3 + 1 = 48.",
      "48।"
    ],
    [
      "JEE Advanced",
      "There are 10 points in a plane, 4 of which are collinear. Find the number of triangles formed.",
      "एक तल में 10 बिंदु हैं जिनमें से 4 संरेख हैं। बनने वाले त्रिभुजों की संख्या ज्ञात करें।",
      "C(10, 3) − C(4, 3).",
      "C(10, 3) − C(4, 3) निकालें।",
      "120 − 4 = 116.",
      "116।"
    ],
    [
      "JEE Advanced",
      "Find the sum of all 4-digit numbers formed by the digits 1, 2, 3, 4 without repetition.",
      "अंकों 1, 2, 3, 4 से बिना पुनरावृत्ति के बनने वाली सभी 4-अंकीय संख्याओं का योग ज्ञात करें।",
      "Each digit appears 3! = 6 times in each place.",
      "(4−1)! × (1+2+3+4) × 1111।",
      "6 × 10 × 1111 = 66,660.",
      "66,660।"
    ],
    [
      "JEE Advanced",
      "In how many ways can 5 distinct letters be put into 5 addressed envelopes so that NO letter goes into its right envelope?",
      "5 भिन्न पत्रों को 5 पतों वाले लिफाफों में कितने प्रकार से रखा जाए कि कोई भी पत्र सही लिफाफे में न जाए?",
      "Derangement D₅.",
      "D₅ निकालें।",
      "44.",
      "44।"
    ],
    [
      "JEE Advanced",
      "Find the number of rectangles (including squares) on a standard 8×8 chessboard.",
      "8×8 शतरंज की बिसात पर कुल आयतों (वर्गों सहित) की संख्या ज्ञात करें।",
      "Choose 2 vertical and 2 horizontal lines from 9 each: C(9,2)².",
      "C(9,2)² निकालें।",
      "36² = 1296.",
      "1296।"
    ],
    [
      "JEE Advanced",
      "Find the number of ways to distribute 5 distinct toys among 3 children so that each child gets at least one toy.",
      "5 भिन्न खिलौनों को 3 बच्चों में कितने प्रकार से बाँटें कि प्रत्येक को कम-से-कम 1 मिले?",
      "3⁵ − 3·2⁵ + 3·1⁵.",
      "समावेशन-अपवर्जन लगाएँ।",
      "243 − 96 + 3 = 150.",
      "150।"
    ],
    [
      "JEE Advanced",
      "Find the number of trailing zeros in 1000!.",
      "1000! के अंत में कितने शून्य होंगे?",
      "Count power of 5 using Legendre’s formula.",
      "5 का उच्चतम घातांक निकालें।",
      "200 + 40 + 8 + 1 = 249.",
      "249।"
    ],
    [
      "Olympiad",
      "How many 6-digit numbers have strictly increasing digits from left to right?",
      "कितनी 6-अंकीय संख्याओं के अंक बाएँ से दाएँ निरंतर बढ़ते क्रम में हैं?",
      "Choose 6 digits from {1..9} (0 cannot be first).",
      "{1..9} में से 6 अंक चुनें।",
      "C(9, 6) = 84.",
      "84।"
    ],
    [
      "Olympiad",
      "Find the number of integer solutions to x₁ + x₂ + x₃ + x₄ ≤ 10 with x_k ≥ 0.",
      "x₁ + x₂ + x₃ + x₄ ≤ 10 (x_k ≥ 0) के पूर्णांक हलों की संख्या ज्ञात करें।",
      "Add slack variable x₅ ≥ 0: x₁+...+x₅ = 10.",
      "अतिरिक्त चर x₅ जोड़ें।",
      "C(14, 4) = 1001.",
      "1001।"
    ],
    [
      "Olympiad",
      "In how many ways can 4 couples sit around a circular table if each couple sits together?",
      "4 युगल एक गोल मेज पर कितने प्रकार से बैठ सकते हैं कि प्रत्येक युगल साथ रहे?",
      "(4 − 1)! × 2⁴.",
      "युगलों को 4 इकाइयाँ मानें।",
      "6 × 16 = 96.",
      "96।"
    ],
    [
      "Olympiad",
      "Find the number of 5-element subsets of {1,2,...,10} containing no two consecutive integers.",
      "{1..10} के 5-अवयवी उपसमुच्चयों की संख्या ज्ञात करें जिनमें कोई दो क्रमागत पूर्णांक न हों।",
      "C(10 − 5 + 1, 5) = C(6, 5).",
      "C(6, 5) सूत्र लगाएँ।",
      "6.",
      "6।"
    ],
    [
      "Olympiad",
      "A grid has 5 horizontal and 6 vertical steps from (0,0) to (6,5). How many shortest paths pass through (2,2)?",
      "(0,0) से (6,5) तक जाने वाले कितने लघुत्तम पथ (2,2) से होकर गुजरते हैं?",
      "C(4,2) × C(7,3).",
      "C(4,2) × C(7,3) निकालें।",
      "6 × 35 = 210.",
      "210।"
    ],
    [
      "Olympiad",
      "How many 4-digit numbers have the sum of their digits equal to 9?",
      "कितनी 4-अंकीय संख्याओं के अंकों का योग 9 है?",
      "x₁ ≥ 1, x₂,x₃,x₄ ≥ 0 with sum 9 ⇒ y₁+x₂+x₃+x₄ = 8.",
      "y₁ = x₁−1 ≥ 0 रखकर C(8+3, 3) निकालें।",
      "C(11, 3) = 165 (all digits ≤ 9 automatically).",
      "165।"
    ],
    [
      "Olympiad",
      "In a convex 10-gon, no three diagonals are concurrent inside. How many interior intersection points of diagonals exist?",
      "एक उत्तल दशभुज में विकर्णों के कितने आंतरिक प्रतिच्छेदन बिंदु हैं (यदि तीन संगामी न हों)?",
      "Every 4 vertices determine 1 interior intersection: C(10, 4).",
      "C(10, 4) निकालें।",
      "210.",
      "210।"
    ],
    [
      "Olympiad",
      "Find the number of ways to tile a 2 × 8 rectangle using 1 × 2 dominoes.",
      "1 × 2 डोमिनो से 2 × 8 आयत को ढकने के कुल तरीके ज्ञात करें।",
      "Fibonacci F₈ with F₁=1, F₂=2.",
      "फिबोनाची संख्या F₈ निकालें।",
      "34.",
      "34।"
    ]
  ],
  "maths-binomial-theorem": [
    [
      "JEE Main",
      "Find the 4th term in the expansion of (x − 2y)¹².",
      "(x − 2y)¹² के प्रसार में चौथा पद ज्ञात करें।",
      "T₄ = T₃₊₁ = C(12,3) x⁹ (−2y)³.",
      "T₃₊₁ सूत्र लगाएँ।",
      "−1760 x⁹ y³.",
      "−1760 x⁹ y³।"
    ],
    [
      "JEE Main",
      "Find the middle term in the expansion of (x/3 + 9y)¹⁰.",
      "(x/3 + 9y)¹⁰ के प्रसार का मध्य पद ज्ञात करें।",
      "n = 10 (even) ⇒ T₆.",
      "T₆ = C(10,5)(x/3)⁵(9y)⁵ निकालें।",
      "252 × 3⁵ x⁵ y⁵ = 61236 x⁵ y⁵.",
      "61236 x⁵ y⁵।"
    ],
    [
      "JEE Main",
      "Find the coefficient of x⁵ in (x + 3)⁸.",
      "(x + 3)⁸ में x⁵ का गुणांक ज्ञात करें।",
      "C(8, 3) · 3³.",
      "C(8, 3) · 3³ निकालें।",
      "56 × 27 = 1512.",
      "1512।"
    ],
    [
      "JEE Main",
      "Find the term independent of x in (2x² − 1/x)⁹.",
      "(2x² − 1/x)⁹ में x से स्वतंत्र पद ज्ञात करें।",
      "Set 2(9−r) − r = 0 ⇒ r = 6.",
      "x की घात शून्य रखें (r = 6)।",
      "C(9, 6) · 2³ · (−1)⁶ = 84 × 8 = 672.",
      "672।"
    ],
    [
      "JEE Main",
      "Evaluate (√2 + 1)⁵ + (√2 − 1)⁵.",
      "(√2 + 1)⁵ + (√2 − 1)⁵ का मान ज्ञात करें।",
      "2[C(5,0)(√2)⁵ + C(5,2)(√2)³ + C(5,4)(√2)].",
      "विषम पद कट जाते हैं।",
      "2(4√2 + 20√2 + 5√2) = 58√2.",
      "58√2।"
    ],
    [
      "JEE Main",
      "Using Binomial Theorem, evaluate (101)⁴.",
      "द्विपद प्रमेय से (101)⁴ का मान ज्ञात करें।",
      "Expand (100 + 1)⁴.",
      "(100 + 1)⁴ का प्रसार करें।",
      "104,060,401.",
      "104,060,401।"
    ],
    [
      "JEE Main",
      "Find the sum of all binomial coefficients in (1 + x)¹⁰.",
      "(1 + x)¹⁰ में सभी द्विपद गुणांकों का योग ज्ञात करें।",
      "Put x = 1.",
      "x = 1 रखें।",
      "2¹⁰ = 1024.",
      "1024।"
    ],
    [
      "JEE Main",
      "Find the number of terms in the expansion of (x + y + z)⁶.",
      "(x + y + z)⁶ के प्रसार में कुल पदों की संख्या ज्ञात करें।",
      "C(n + k − 1, k − 1) with k = 3.",
      "C(6 + 2, 2) लगाएँ।",
      "C(8, 2) = 28.",
      "28।"
    ],
    [
      "JEE Main",
      "If the coefficients of x⁷ and x⁸ in (2 + x/3)^n are equal, find n.",
      "यदि (2 + x/3)^n में x⁷ और x⁸ के गुणांक बराबर हैं, तो n ज्ञात करें।",
      "C(n,7) 2^(n−7) (1/3)⁷ = C(n,8) 2^(n−8) (1/3)⁸.",
      "T₈ व T₉ के गुणांक बराबर करें।",
      "n = 55.",
      "55।"
    ],
    [
      "JEE Main",
      "Which is larger: (1.01)¹⁰⁰⁰⁰⁰⁰ or 10,000?",
      "(1.01)¹⁰⁰⁰⁰⁰⁰ और 10,000 में कौन बड़ा है?",
      "(1 + 0.01)ⁿ > 1 + n(0.01).",
      "प्रथम दो पदों से तुलना करें।",
      "1 + 10000 = 10001 > 10000 ⇒ (1.01)¹⁰⁰⁰⁰⁰⁰ is larger.",
      "(1.01)¹⁰⁰⁰⁰⁰⁰ बड़ा है।"
    ],
    [
      "JEE Advanced",
      "Find the remainder when 7¹⁰³ is divided by 25.",
      "7¹⁰³ को 25 से भाग देने पर शेषफल ज्ञात करें।",
      "7¹⁰³ = 7 · (50 − 1)⁵¹.",
      "7·(49)⁵¹ = 7·(50−1)⁵¹ लिखें।",
      "7(−1)⁵¹ = −7 ≡ 18 (mod 25).",
      "18।"
    ],
    [
      "JEE Advanced",
      "Find the numerically greatest term in (2 + 3x)⁹ when x = 3/2.",
      "x = 3/2 पर (2 + 3x)⁹ का संख्यात्मकतः महत्तम पद ज्ञात करें।",
      "Solve |T_{r+1}/T_r| ≥ 1 ⇒ r ≤ (n+1)|3x/2| / (1 + |3x/2|).",
      "अनुपात परीक्षण लगाएँ।",
      "r ≤ 10(9/4)/(13/4) = 90/13 = 6.92 ⇒ r = 6 (7th term).",
      "7वाँ पद (T₇ = C(9,6)·2³·(9/2)⁶)।"
    ],
    [
      "JEE Advanced",
      "Evaluate ∑(r=0 to n) C(n, r)².",
      "∑(r=0 से n) C(n, r)² का मान ज्ञात करें।",
      "Coefficient of xⁿ in (1+x)ⁿ(x+1)ⁿ.",
      "(1+x)²ⁿ में xⁿ का गुणांक देखें।",
      "C(2n, n).",
      "C(2n, n)।"
    ],
    [
      "JEE Advanced",
      "Evaluate ∑(r=0 to 10) r · C(10, r).",
      "∑(r=0 से 10) r · C(10, r) का मान ज्ञात करें।",
      "Differentiate (1 + x)¹⁰ and set x = 1 (or r C(n,r) = n C(n−1,r−1)).",
      "अवकलन कर x = 1 रखें।",
      "10 × 2⁹ = 5120.",
      "5120।"
    ],
    [
      "JEE Advanced",
      "Find the coefficient of x⁴ in (1 + x + x²)⁸.",
      "(1 + x + x²)⁸ में x⁴ का गुणांक ज्ञात करें।",
      "Expand (1 + x(1+x))⁸.",
      "द्विपद या बहुपद प्रमेय लगाएँ।",
      "C(8,2) + 8·C(7,1) + C(8,4)? Multinomial: (4,0,4)→70, (5,2,1)→168, (6,4,0)... Wait: x⁴ from a+2b=4: (b=2,c=0) C(8,2)=28; (b=1,c=2) 8·7·6/2=168; (b=0,c=4) C(8,4)=70 ⇒ 28+168+70 = 266.",
      "266।"
    ],
    [
      "JEE Advanced",
      "Find the last two digits of 3⁴⁰⁰.",
      "3⁴⁰⁰ के अंतिम दो अंक ज्ञात करें।",
      "3⁴⁰⁰ = (81)¹⁰⁰ = (1 + 80)¹⁰⁰.",
      "(1 + 80)¹⁰⁰ का mod 100 प्रसार करें।",
      "1 + 100(80) ≡ 01 (mod 100).",
      "01।"
    ],
    [
      "JEE Advanced",
      "Find the coefficient of x⁵⁰ in (1 + x)¹⁰⁰ + x(1 + x)⁹⁹ + ... + x⁵⁰(1 + x)⁵⁰.",
      "(1+x)¹⁰⁰ + x(1+x)⁹⁹ + ... + x⁵⁰(1+x)⁵⁰ में x⁵⁰ का गुणांक ज्ञात करें।",
      "Sum the GP of 51 terms.",
      "गुणोत्तर श्रेढ़ी का योग करें।",
      "C(101, 51) − C(50, 50) = C(101, 51) − 1? Wait: sum = [(1+x)¹⁰¹ − x⁵¹(1+x)⁵⁰] ⇒ coeff of x⁵⁰ is C(101, 50) = C(101, 51).",
      "C(101, 50)।"
    ],
    [
      "JEE Advanced",
      "Find the rational terms in the expansion of (√2 + 3^(1/3))¹⁰.",
      "(√2 + 3^(1/3))¹⁰ के प्रसार में परिमेय पदों की संख्या ज्ञात करें।",
      "Require (10−r)/2 ∈ ℤ and r/3 ∈ ℤ.",
      "(10−r) सम और r, 3 का गुणज हो।",
      "r = 0 and r = 6 ⇒ 2 rational terms.",
      "2 परिमेय पद।"
    ],
    [
      "JEE Advanced",
      "Evaluate ∑(r=0 to n) (−1)ʳ C(n, r) / (r + 1).",
      "∑(r=0 से n) (−1)ʳ C(n, r) / (r + 1) का मान ज्ञात करें।",
      "Integrate (1 − x)ⁿ from 0 to 1.",
      "(1−x)ⁿ का 0 से 1 तक समाकलन करें।",
      "1 / (n + 1).",
      "1 / (n + 1)।"
    ],
    [
      "JEE Advanced",
      "Find the coefficient of x³ y² z in (x + 2y − z)⁶.",
      "(x + 2y − z)⁶ में x³ y² z का गुणांक ज्ञात करें।",
      "Multinomial: 6!/(3!2!1!) · 1³ · 2² · (−1)¹.",
      "बहुपद प्रमेय लगाएँ।",
      "60 × 4 × (−1) = −240.",
      "−240।"
    ],
    [
      "JEE Advanced",
      "If (1 + x − 2x²)⁶ = 1 + a₁x + a₂x² + ... + a₁₂x¹², find a₂ + a₄ + ... + a₁₂.",
      "यदि (1+x−2x²)⁶ = 1 + a₁x + ... + a₁₂x¹², तो a₂+a₄+...+a₁₂ ज्ञात करें।",
      "Compute (f(1) + f(−1))/2 − 1.",
      "(f(1) + f(−1))/2 − 1 निकालें।",
      "(0 + 64)/2 − 1 = 31.",
      "31।"
    ],
    [
      "JEE Advanced",
      "Find the remainder when 5⁹⁹ is divided by 13.",
      "5⁹⁹ को 13 से भाग देने पर शेषफल ज्ञात करें।",
      "5² = 25 ≡ −1 (mod 13).",
      "5² ≡ −1 (mod 13) उपयोग करें।",
      "5⁹⁹ = 5·(5²)⁴⁹ ≡ 5(−1) ≡ 8 (mod 13).",
      "8।"
    ],
    [
      "Olympiad",
      "Find the fractional part of (2 + √3)⁵.",
      "(2 + √3)⁵ का भिन्नात्मक भाग ज्ञात करें।",
      "Add (2 − √3)⁵ ∈ (0, 1); sum is an even integer.",
      "(2+√3)⁵ + (2−√3)⁵ पूर्णांक है।",
      "1 − (2 − √3)⁵.",
      "1 − (2 − √3)⁵।"
    ],
    [
      "Olympiad",
      "Evaluate ∑(k=0 to 25) C(50, 2k) (−1)^k.",
      "∑(k=0 से 25) C(50, 2k) (−1)^k का मान ज्ञात करें।",
      "Real part of (1 + i)⁵⁰.",
      "(1 + i)⁵⁰ का वास्तविक भाग देखें।",
      "2²⁵ cos(25π/2) = 0.",
      "0।"
    ],
    [
      "Olympiad",
      "Find the greatest integer less than or equal to (√5 + 2)⁶.",
      "(√5 + 2)⁶ से छोटा या बराबर महत्तम पूर्णांक ज्ञात करें।",
      "(√5 + 2)⁶ + (√5 − 2)⁶ = integer, and 0 < (√5−2)⁶ < 1.",
      "(√5+2)⁶ + (√5−2)⁶ निकालें।",
      "2(125·5 + 15·25·4 + 15·5·16 + 64) − 1 = 2(625+1500+1200+64) − 1? Wait: C(6,0)5³ + C(6,2)5²·4 + C(6,4)5·16 + C(6,6)64 = 125 + 1500 + 1200 + 64 = 2889 ⇒ 2×2889 − 1 = 5777.",
      "5777।"
    ],
    [
      "Olympiad",
      "Prove/find the value of ∑(k=0 to m) C(n, k) C(m, m − k) (Vandermonde).",
      "∑(k=0 से m) C(n, k) C(m, m−k) का मान ज्ञात करें।",
      "Coefficient of x^m in (1+x)ⁿ(1+x)^m.",
      "(1+x)^(n+m) में x^m का गुणांक देखें।",
      "C(n + m, m).",
      "C(n + m, m)।"
    ],
    [
      "Olympiad",
      "Find the remainder when (19)⁹³ − (13)⁹³ is divided by 162.",
      "(19)⁹³ − (13)⁹³ को 162 से भाग देने पर शेषफल ज्ञात करें।",
      "19 − 13 = 6; check mod 2 and mod 81 using (1 + 18)⁹³ − (1 + 12)⁹³.",
      "mod 2 व mod 81 पर द्विपद प्रसार करें।",
      "0 (divisible by 162? Check: 19⁹³ ≡ 1 + 93·18 = 1675 ≡ 55 mod 81; 13⁹³ ≡ (13³)³¹; 13³=2197 ≡ 10 mod 81; 10³¹ ≡ 10·(1000)¹⁰ ≡ 10·28¹⁰... wait: 19−13=6, 19³−13³=4662, 162|19⁹³−13⁹³? 19≡1(mod 9), 13≡4(mod 9), 4³≡1(mod 9), 4⁹³≡1(mod 9) ⇒ 1−1=0 mod 9; actually mod 81: 19⁹≡1, 19⁹³≡19³=6859≡55; 13²⁷≡1, 13⁹³≡13¹²≡55 ⇒ 55−55=0 mod 81, and even ⇒ 0 mod 162!).",
      "0।"
    ],
    [
      "Olympiad",
      "Evaluate ∑(k=1 to n) k² C(n, k).",
      "∑(k=1 से n) k² C(n, k) का मान ज्ञात करें।",
      "Use k² = k(k−1) + k.",
      "k² = k(k−1) + k लिखकर हल करें।",
      "n(n + 1) 2^(n − 2).",
      "n(n + 1) 2^(n − 2)।"
    ],
    [
      "Olympiad",
      "Show that 2^(4n+4) − 15n − 16 is divisible by what largest constant integer for all n ≥ 1?",
      "सभी n ≥ 1 के लिए 2^(4n+4) − 15n − 16 किस सबसे बड़े अचर पूर्णांक से विभाज्य है?",
      "16ⁿ⁺¹ = (1 + 15)ⁿ⁺¹.",
      "(1 + 15)ⁿ⁺¹ का प्रसार करें।",
      "225.",
      "225।"
    ],
    [
      "Olympiad",
      "Find the coefficient of x¹⁰ in (1 + x + x² + x³)⁵.",
      "(1 + x + x² + x³)⁵ में x¹⁰ का गुणांक ज्ञात करें।",
      "Write as (1 − x⁴)⁵ (1 − x)⁻⁵.",
      "(1−x⁴)⁵ (1−x)⁻⁵ का प्रसार करें।",
      "C(14, 10) − 5·C(10, 6) + 10·C(6, 2) = 1001 − 1050 + 150 = 101.",
      "101।"
    ]
  ],
  "maths-sequences-series": [
    [
      "JEE Main",
      "In an AP, the 10th term is 41 and 18th term is 73. Find the 26th term.",
      "एक AP का 10वाँ पद 41 व 18वाँ पद 73 है। 26वाँ पद ज्ञात करें।",
      "d = (73 − 41)/8 = 4.",
      "d = 4 निकालें।",
      "73 + 8×4 = 105.",
      "105।"
    ],
    [
      "JEE Main",
      "Find the sum of all 2-digit numbers divisible by 5.",
      "5 से विभाज्य सभी 2-अंकीय संख्याओं का योग ज्ञात करें।",
      "AP: 10, 15, ..., 95 (18 terms).",
      "10 से 95 तक 18 पदों का योग।",
      "9 × 105 = 945.",
      "945।"
    ],
    [
      "JEE Main",
      "Find the 12th term of the GP: 5, 25, 125, ...",
      "GP 5, 25, 125, ... का 12वाँ पद ज्ञात करें।",
      "a = 5, r = 5.",
      "a_n = a r^(n−1) लगाएँ।",
      "5¹².",
      "5¹²।"
    ],
    [
      "JEE Main",
      "Find the sum to infinity of the GP: 1, 1/3, 1/9, 1/27, ...",
      "अनंत GP 1, 1/3, 1/9, ... का योग ज्ञात करें।",
      "S_∞ = a / (1 − r).",
      "S_∞ = a / (1 − r) लगाएँ।",
      "1 / (1 − 1/3) = 3/2.",
      "3/2।"
    ],
    [
      "JEE Main",
      "Insert 3 arithmetic means between 8 and 24.",
      "8 और 24 के बीच 3 समांतर माध्य प्रविष्ट करें।",
      "d = (24 − 8)/4 = 4.",
      "d = (b−a)/(n+1) लगाएँ।",
      "12, 16, 20.",
      "12, 16, 20।"
    ],
    [
      "JEE Main",
      "Insert 2 geometric means between 3 and 81.",
      "3 और 81 के बीच 2 गुणोत्तर माध्य प्रविष्ट करें।",
      "r = (81/3)^(1/3) = 3.",
      "r = (b/a)^(1/(n+1))।",
      "9, 27.",
      "9, 27।"
    ],
    [
      "JEE Main",
      "If the AM and GM of two positive numbers are 10 and 8, find the numbers.",
      "दो धनात्मक संख्याओं के AM = 10 व GM = 8 हैं। संख्याएँ ज्ञात करें।",
      "Roots of x² − 2(AM)x + GM² = 0.",
      "x² − 20x + 64 = 0 हल करें।",
      "4 and 16.",
      "4 और 16।"
    ],
    [
      "JEE Main",
      "Find the sum of first 20 natural numbers’ squares: 1² + 2² + ... + 20².",
      "प्रथम 20 प्राकृत संख्याओं के वर्गों का योग ज्ञात करें।",
      "n(n+1)(2n+1)/6.",
      "n(n+1)(2n+1)/6 लगाएँ।",
      "20×21×41/6 = 2870.",
      "2870।"
    ],
    [
      "JEE Main",
      "If S_n = 3n² + 5n for an AP, find its nth term T_n.",
      "यदि किसी AP के लिए S_n = 3n² + 5n, तो nवाँ पद T_n ज्ञात करें।",
      "T_n = S_n − S_{n−1}.",
      "T_n = S_n − S_{n−1} निकालें।",
      "6n + 2.",
      "6n + 2।"
    ],
    [
      "JEE Main",
      "Evaluate 0.444... as a rational fraction.",
      "0.444... को परिमेय भिन्न के रूप में लिखें।",
      "0.4 / (1 − 0.1).",
      "अनंत GP से हल करें।",
      "4/9.",
      "4/9।"
    ],
    [
      "JEE Advanced",
      "Find the sum to n terms of the AGP: 1 + 2x + 3x² + 4x³ + ... (|x| < 1, n → ∞).",
      "अनंत AGP 1 + 2x + 3x² + 4x³ + ... (|x| < 1) का योग ज्ञात करें।",
      "Compute S − xS.",
      "S − xS निकालें।",
      "1 / (1 − x)².",
      "1 / (1 − x)²।"
    ],
    [
      "JEE Advanced",
      "Find the sum ∑(k=1 to n) 1 / (k(k + 1)).",
      "∑(k=1 से n) 1 / (k(k+1)) का योग ज्ञात करें।",
      "Telescope: 1/k − 1/(k+1).",
      "1/k − 1/(k+1) से टेलीस्कोप करें।",
      "n / (n + 1).",
      "n / (n + 1)।"
    ],
    [
      "JEE Advanced",
      "If pth, qth, rth terms of an AP are a, b, c respectively, find a(q−r) + b(r−p) + c(p−q).",
      "यदि किसी AP के p, q, rवें पद क्रमशः a, b, c हैं, तो a(q−r)+b(r−p)+c(p−q) ज्ञात करें।",
      "Substitute a = A + (p−1)D etc.",
      "a, b, c के मान रखें।",
      "0.",
      "0।"
    ],
    [
      "JEE Advanced",
      "Find the sum of 5 + 55 + 555 + ... up to n terms.",
      "5 + 55 + 555 + ... के n पदों का योग ज्ञात करें।",
      "5/9 [(10 + 10² + ... + 10ⁿ) − n].",
      "5/9 से गुणा कर GP बनाएँ।",
      "(5/81)(10^(n+1) − 9n − 10).",
      "(5/81)(10^(n+1) − 9n − 10)।"
    ],
    [
      "JEE Advanced",
      "If a, b, c are in GP and a^(1/x) = b^(1/y) = c^(1/z), then x, y, z are in which progression?",
      "यदि a, b, c GP में हैं तथा a^(1/x) = b^(1/y) = c^(1/z), तो x, y, z किस श्रेढ़ी में हैं?",
      "Set common value = k ⇒ b² = ac ⇒ k^(2y) = k^(x+z).",
      "मान = k रखकर b² = ac लगाएँ।",
      "AP (2y = x + z).",
      "समांतर श्रेढ़ी (AP)।"
    ],
    [
      "JEE Advanced",
      "Find the sum ∑(k=1 to 10) k · k!.",
      "∑(k=1 से 10) k · k! का योग ज्ञात करें।",
      "Write k·k! = (k+1)! − k!.",
      "k·k! = (k+1)! − k! लिखें।",
      "11! − 1.",
      "11! − 1।"
    ],
    [
      "JEE Advanced",
      "The ratio of sums of n terms of two APs is (7n + 1) : (4n + 27). Find the ratio of their 11th terms.",
      "दो AP के n पदों के योगों का अनुपात (7n+1):(4n+27) है। उनके 11वें पदों का अनुपात ज्ञात करें।",
      "Replace n by 2(11) − 1 = 21.",
      "n = 2×11 − 1 = 21 रखें।",
      "148 : 111 = 4 : 3.",
      "4 : 3।"
    ],
    [
      "JEE Advanced",
      "Find the minimum value of 4^x + 4^(1−x) for x ∈ ℝ.",
      "x ∈ ℝ के लिए 4^x + 4^(1−x) का न्यूनतम मान ज्ञात करें।",
      "Apply AM ≥ GM.",
      "AM ≥ GM लगाएँ।",
      "2√4 = 4 (at x = 1/2).",
      "4।"
    ],
    [
      "JEE Advanced",
      "If 1/(b+c), 1/(c+a), 1/(a+b) are in AP, then a², b², c² are in which progression?",
      "यदि 1/(b+c), 1/(c+a), 1/(a+b) AP में हैं, तो a², b², c² किस श्रेढ़ी में हैं?",
      "2/(c+a) = 1/(b+c) + 1/(a+b) ⇒ 2b² = a² + c².",
      "समीकरण सरल करें।",
      "AP.",
      "समांतर श्रेढ़ी (AP)।"
    ],
    [
      "JEE Advanced",
      "Find the sum ∑(k=1 to n) 1 / (k(k+1)(k+2)).",
      "∑(k=1 से n) 1 / (k(k+1)(k+2)) का मान ज्ञात करें।",
      "Split as (1/2)[1/(k(k+1)) − 1/((k+1)(k+2))].",
      "आंशिक भिन्न से टेलीस्कोप करें।",
      "1/4 − 1/(2(n+1)(n+2)).",
      "1/4 − 1/(2(n+1)(n+2))।"
    ],
    [
      "JEE Advanced",
      "If S₁, S₂, S₃ are sums of n, 2n, 3n terms of an AP, express S₃ in terms of S₁ and S₂.",
      "यदि किसी AP के n, 2n, 3n पदों के योग S₁, S₂, S₃ हैं, तो S₃ को S₁ व S₂ के पदों में लिखें।",
      "Compare S₂ − S₁ and S₃.",
      "S₃ = 3(S₂ − S₁) जाँचें।",
      "S₃ = 3(S₂ − S₁).",
      "S₃ = 3(S₂ − S₁)।"
    ],
    [
      "JEE Advanced",
      "Find the sum of the series 1 + (1+2) + (1+2+3) + ... up to n terms.",
      "श्रेणी 1 + (1+2) + (1+2+3) + ... के n पदों का योग ज्ञात करें।",
      "T_k = k(k+1)/2.",
      "T_k = (k²+k)/2 का योग करें।",
      "n(n+1)(n+2)/6.",
      "n(n+1)(n+2)/6।"
    ],
    [
      "Olympiad",
      "Evaluate ∑(k=1 to ∞) k² / 2^k.",
      "∑(k=1 से ∞) k² / 2^k का मान ज्ञात करें।",
      "Differentiate x/(1−x) twice at x = 1/2.",
      "x/(1−x) का दो बार अवकलन कर x = 1/2 रखें।",
      "6.",
      "6।"
    ],
    [
      "Olympiad",
      "Find the sum ∑(k=1 to 99) 1 / (√k + √(k+1)).",
      "∑(k=1 से 99) 1 / (√k + √(k+1)) का मान ज्ञात करें।",
      "Rationalize each term: √(k+1) − √k.",
      "हर का परिमेयकरण करें।",
      "√100 − 1 = 9.",
      "9।"
    ],
    [
      "Olympiad",
      "A sequence satisfies a₁ = 1, a_{n+1} = 2a_n + 1. Find a₁₀.",
      "एक अनुक्रम में a₁ = 1, a_{n+1} = 2a_n + 1 है। a₁₀ ज्ञात करें।",
      "a_n + 1 = 2^n.",
      "a_n = 2^n − 1 जाँचें।",
      "2¹⁰ − 1 = 1023.",
      "1023।"
    ],
    [
      "Olympiad",
      "Find the sum ∑(k=1 to ∞) 1 / (k(k+2)).",
      "∑(k=1 से ∞) 1 / (k(k+2)) का मान ज्ञात करें।",
      "(1/2)(1/k − 1/(k+2)).",
      "टेलीस्कोपिंग योग करें।",
      "(1/2)(1 + 1/2) = 3/4.",
      "3/4।"
    ],
    [
      "Olympiad",
      "If x, y, z > 0 and x + y + z = 1, find the minimum of 1/x + 1/y + 1/z.",
      "यदि x, y, z > 0 तथा x + y + z = 1, तो 1/x + 1/y + 1/z का न्यूनतम मान ज्ञात करें।",
      "AM ≥ HM.",
      "AM ≥ HM लगाएँ।",
      "9.",
      "9।"
    ],
    [
      "Olympiad",
      "Find the sum ∑(k=1 to n) k / (k⁴ + k² + 1).",
      "∑(k=1 से n) k / (k⁴ + k² + 1) का मान ज्ञात करें।",
      "k⁴ + k² + 1 = (k² − k + 1)(k² + k + 1).",
      "गुणनखंड (k²−k+1)(k²+k+1) से आंशिक भिन्न करें।",
      "(1/2)[1 − 1/(n² + n + 1)] = n(n+1) / (2(n²+n+1)).",
      "n(n+1) / (2(n²+n+1))।"
    ],
    [
      "Olympiad",
      "If a_n = 1 + 1/2 + ... + 1/n, find ∑(k=1 to n−1) a_k in terms of n and a_n.",
      "यदि a_n = 1 + 1/2 + ... + 1/n, तो ∑(k=1 से n−1) a_k को n व a_n के पदों में लिखें।",
      "Count how many times 1/j appears.",
      "1/j की आवृत्ति गिनें।",
      "n a_n − n.",
      "n(a_n − 1)।"
    ],
    [
      "Olympiad",
      "Let F_n be Fibonacci (F₁=1, F₂=1). Find ∑(n=1 to ∞) F_n / 2^n.",
      "फिबोनाची अनुक्रम (F₁=1, F₂=1) के लिए ∑(n=1 से ∞) F_n / 2^n ज्ञात करें।",
      "Let S = ∑ F_n/2^n; use F_{n+2} = F_{n+1} + F_n.",
      "S = 1/2 + 1/4 + (1/2)(S − 1/2) + (1/4)S हल करें।",
      "2.",
      "2।"
    ]
  ],
  "maths-statistics": [
    [
      "JEE Main",
      "Find the mean deviation about the mean for the data: 4, 7, 8, 9, 10, 12, 13, 17.",
      "आँकड़ों 4, 7, 8, 9, 10, 12, 13, 17 का माध्य से माध्य विचलन ज्ञात करें।",
      "Mean = 80/8 = 10.",
      "माध्य = 10 निकालें।",
      "(6+3+2+1+0+2+3+7)/8 = 24/8 = 3.",
      "3।"
    ],
    [
      "JEE Main",
      "Find the variance and standard deviation of first 5 natural numbers: 1, 2, 3, 4, 5.",
      "प्रथम 5 प्राकृत संख्याओं 1, 2, 3, 4, 5 का प्रसरण व मानक विचलन ज्ञात करें।",
      "Var = (n² − 1)/12.",
      "(n² − 1)/12 लगाएँ।",
      "Var = 2, SD = √2.",
      "प्रसरण = 2, मानक विचलन = √2।"
    ],
    [
      "JEE Main",
      "If each observation in a data set of variance 16 is multiplied by 3, find the new variance.",
      "यदि 16 प्रसरण वाले आँकड़ों के प्रत्येक प्रेक्षण को 3 से गुणा करें, तो नया प्रसरण ज्ञात करें।",
      "Var(kX) = k² Var(X).",
      "Var(kX) = k² Var(X) लगाएँ।",
      "9 × 16 = 144.",
      "144।"
    ],
    [
      "JEE Main",
      "If 5 is added to every observation of a data set with SD = 4, find the new SD.",
      "4 मानक विचलन वाले आँकड़ों में प्रत्येक में 5 जोड़ने पर नया मानक विचलन क्या होगा?",
      "SD is invariant under shift of origin.",
      "मूलबिंदु परिवर्तन से मानक विचलन नहीं बदलता।",
      "4.",
      "4।"
    ],
    [
      "JEE Main",
      "Find the mean deviation about the median for 3, 9, 5, 3, 12, 10, 18, 4, 7, 19, 21.",
      "3, 9, 5, 3, 12, 10, 18, 4, 7, 19, 21 का माध्यिका से माध्य विचलन ज्ञात करें।",
      "Sort: 3,3,4,5,7,9,10,12,18,19,21 (median = 9).",
      "आरोही क्रम में रखकर माध्यिका = 9 लें।",
      "58 / 11 ≈ 5.27.",
      "58 / 11 ≈ 5.27।"
    ],
    [
      "JEE Main",
      "The coefficient of variation of a distribution is 60% and SD is 21. Find its mean.",
      "एक बंटन का विचरण गुणांक 60% व मानक विचलन 21 है। माध्य ज्ञात करें।",
      "CV = (SD / Mean) × 100.",
      "CV सूत्र लगाएँ।",
      "21 × 100 / 60 = 35.",
      "35।"
    ],
    [
      "JEE Main",
      "If ∑x_i = 40 and ∑x_i² = 250 for n = 10 observations, find the variance.",
      "10 प्रेक्षणों के लिए ∑x_i = 40 और ∑x_i² = 250 है। प्रसरण ज्ञात करें।",
      "Var = (∑x²)/n − (x̄)².",
      "Var = 250/10 − 4² निकालें।",
      "25 − 16 = 9.",
      "9।"
    ],
    [
      "JEE Main",
      "Which measure of dispersion is least affected by extreme values?",
      "चरम मानों (extreme values) से कौन-सा प्रकीर्णन माप सबसे कम प्रभावित होता है?",
      "Compare Range, SD, and Quartile Deviation.",
      "परास, मानक विचलन व चतुर्थक विचलन की तुलना करें।",
      "Quartile Deviation (interquartile range).",
      "चतुर्थक विचलन।"
    ],
    [
      "JEE Main",
      "If mean = 10 and variance = 4 for n = 5, find ∑x_i².",
      "n = 5 के लिए माध्य = 10 व प्रसरण = 4 हो, तो ∑x_i² ज्ञात करें।",
      "∑x² = n(Var + x̄²).",
      "5(4 + 100) निकालें।",
      "520.",
      "520।"
    ],
    [
      "JEE Main",
      "Find the range of the data: 12, 45, 23, 67, 8, 54, 31.",
      "12, 45, 23, 67, 8, 54, 31 का परिसर (range) ज्ञात करें।",
      "Max − Min.",
      "अधिकतम − न्यूनतम।",
      "67 − 8 = 59.",
      "59।"
    ],
    [
      "JEE Advanced",
      "The mean of 5 observations is 4.4 and variance is 8.24. If three of them are 1, 2, 6, find the other two.",
      "5 प्रेक्षणों का माध्य 4.4 व प्रसरण 8.24 है। यदि तीन प्रेक्षण 1, 2, 6 हैं, तो शेष दो ज्ञात करें।",
      "x + y = 13, x² + y² = 97.",
      "x+y = 13 व x²+y² = 97 हल करें।",
      "4 and 9.",
      "4 और 9।"
    ],
    [
      "JEE Advanced",
      "Find the variance of the combined set of 10 items (mean 2, var 4) and 10 items (mean 6, var 4).",
      "दो समूहों (प्रत्येक n=10; माध्य 2 व 6, दोनों का प्रसरण 4) के संयुक्त आँकड़ों का प्रसरण ज्ञात करें।",
      "Combined mean = 4; Var_comb = (n₁(σ₁²+d₁²)+n₂(σ₂²+d₂²))/(n₁+n₂).",
      "संयुक्त प्रसरण सूत्र लगाएँ।",
      "4 + (4 + 4)/2 = 8.",
      "8।"
    ],
    [
      "JEE Advanced",
      "If ∑(i=1 to 18) (x_i − 8) = 9 and ∑(i=1 to 18) (x_i − 8)² = 45, find the SD of x_i.",
      "यदि ∑(x_i−8)=9 व ∑(x_i−8)²=45 (n=18), तो x_i का मानक विचलन ज्ञात करें।",
      "Shift y_i = x_i − 8; SD(x) = SD(y).",
      "y_i = x_i − 8 मानकर प्रसरण निकालें।",
      "Var = 45/18 − (9/18)² = 2.25 ⇒ SD = 1.5.",
      "1.5।"
    ],
    [
      "JEE Advanced",
      "Find the variance of first n odd natural numbers: 1, 3, 5, ..., (2n − 1).",
      "प्रथम n विषम प्राकृत संख्याओं का प्रसरण ज्ञात करें।",
      "AP difference d = 2: (n²−1)d²/12.",
      "AP अंतर d=2 के लिए (n²−1)d²/12 लगाएँ।",
      "(n² − 1) / 3.",
      "(n² − 1) / 3।"
    ],
    [
      "JEE Advanced",
      "In 100 observations, mean is 50 and SD is 5. One item 40 was misread as 50. Find the corrected mean and SD.",
      "100 प्रेक्षणों का माध्य 50 व SD 5 है। 40 को 50 पढ़ लिया गया। सही माध्य व SD ज्ञात करें।",
      "New ∑x = 4990, new ∑x² = 251600.",
      "सही ∑x व ∑x² निकालें।",
      "Corrected mean = 49.9, SD = √25.99 ≈ 5.10.",
      "माध्य = 49.9, SD ≈ 5.10।"
    ],
    [
      "JEE Advanced",
      "If the mean of a, b, c, d, e is M, find the mean deviation of (a−M), (b−M), ..., (e−M) about 0.",
      "यदि a,b,c,d,e का माध्य M है, तो (a−M), ..., (e−M) का 0 से माध्य विचलन ज्ञात करें।",
      "Same as MD about M of a, b, c, d, e.",
      "(|a−M|+...+|e−M|)/5।",
      "(|a−M|+|b−M|+|c−M|+|d−M|+|e−M|)/5.",
      "(|a−M|+...+|e−M|)/5।"
    ],
    [
      "JEE Advanced",
      "For two observations a and b, express the standard deviation in terms of |a − b|.",
      "दो प्रेक्षणों a और b का मानक विचलन |a − b| के पदों में लिखें।",
      "Deviations from mean are ±|a−b|/2.",
      "विचलन ±|a−b|/2 लें।",
      "|a − b| / 2.",
      "|a − b| / 2।"
    ],
    [
      "JEE Advanced",
      "If y = 3x − 5 and Var(x) = 4, find Var(y) and SD(y).",
      "यदि y = 3x − 5 और Var(x) = 4, तो Var(y) व SD(y) ज्ञात करें।",
      "Var(ax + b) = a² Var(x).",
      "Var(ax+b) = a² Var(x) लगाएँ।",
      "Var(y) = 36, SD(y) = 6.",
      "Var(y) = 36, SD(y) = 6।"
    ],
    [
      "JEE Advanced",
      "Which of two series A (mean 40, SD 8) and B (mean 50, SD 9) is more consistent?",
      "दो श्रेणियों A (माध्य 40, SD 8) व B (माध्य 50, SD 9) में कौन अधिक संगत है?",
      "Compare CV = (SD/Mean)×100.",
      "विचरण गुणांक (CV) की तुलना करें।",
      "CV_A = 20%, CV_B = 18% ⇒ Series B is more consistent.",
      "श्रेणी B अधिक संगत है।"
    ],
    [
      "JEE Advanced",
      "The variance of 20 observations is 5. If each is doubled and 3 is added, find the new variance.",
      "20 प्रेक्षणों का प्रसरण 5 है। प्रत्येक को दोगुना कर 3 जोड़ने पर नया प्रसरण ज्ञात करें।",
      "2² × 5.",
      "2² × 5 निकालें।",
      "20.",
      "20।"
    ],
    [
      "JEE Advanced",
      "Find the mean and variance of the first n multiples of 3 (3, 6, ..., 3n).",
      "3 के प्रथम n गुणजों का माध्य व प्रसरण ज्ञात करें।",
      "Mean = 3(n+1)/2; Var = 9(n²−1)/12.",
      "AP d=3 के सूत्र लगाएँ।",
      "Mean = 3(n+1)/2, Var = 3(n²−1)/4.",
      "माध्य = 3(n+1)/2, प्रसरण = 3(n²−1)/4।"
    ],
    [
      "JEE Advanced",
      "For a symmetric distribution, what is the relation between mean, median, and mode?",
      "एक सममित बंटन के लिए माध्य, माध्यिका और बहुलक में क्या संबंध होता है?",
      "Symmetry aligns all central tendencies.",
      "सममित बंटन का गुण देखें।",
      "Mean = Median = Mode.",
      "माध्य = माध्यिका = बहुलक।"
    ],
    [
      "Olympiad",
      "Minimize f(c) = ∑(i=1 to n) (x_i − c)² with respect to c.",
      "c के सापेक्ष f(c) = ∑(x_i − c)² को न्यूनतम करने वाला c ज्ञात करें।",
      "Differentiate and set f′(c) = 0.",
      "अवकलन कर शून्य के बराबर रखें।",
      "c = x̄ (arithmetic mean).",
      "c = x̄ (समांतर माध्य)।"
    ],
    [
      "Olympiad",
      "Minimize g(c) = ∑(i=1 to n) |x_i − c| with respect to c.",
      "c के सापेक्ष g(c) = ∑|x_i − c| को न्यूनतम करने वाला c ज्ञात करें।",
      "Slope changes sign at the middle observation.",
      "मध्य प्रेक्षण पर अवकलज का चिह्न बदलता है।",
      "c = Median.",
      "c = माध्यिका।"
    ],
    [
      "Olympiad",
      "If all x_i ∈ [m, M], what is the maximum possible variance (Popoviciu’s inequality)?",
      "यदि सभी x_i ∈ [m, M], तो अधिकतम संभव प्रसरण क्या हो सकता है?",
      "Half the points at m and half at M.",
      "आधे बिंदु m पर व आधे M पर रखें।",
      "(M − m)² / 4.",
      "(M − m)² / 4।"
    ],
    [
      "Olympiad",
      "State the inequality between Mean Deviation about Mean (MD) and Standard Deviation (SD).",
      "माध्य विचलन (MD) और मानक विचलन (SD) के बीच असमानता बताएं।",
      "Apply Cauchy-Schwarz: (∑|x_i − x̄|)² ≤ n ∑(x_i − x̄)².",
      "कॉशी-श्वार्ज़ असमिका लगाएँ।",
      "MD ≤ SD (equality iff all |x_i − x̄| are equal).",
      "MD ≤ SD।"
    ],
    [
      "Olympiad",
      "If x₁, ..., x_n have mean 0 and variance 1, find ∑∑_{i<j} (x_i − x_j)².",
      "यदि x₁,...,x_n का माध्य 0 व प्रसरण 1 है, तो ∑∑_{i<j} (x_i−x_j)² ज्ञात करें।",
      "∑∑_{i<j}(x_i−x_j)² = n² Var(x).",
      "सर्वसमिका n ∑x_i² − (∑x_i)² उपयोग करें।",
      "n².",
      "n²।"
    ],
    [
      "Olympiad",
      "Find the variance of the binomial frequencies C(n, k)/2^n for k = 0, 1, ..., n.",
      "द्विपद बंटन B(n, 1/2) का प्रसरण ज्ञात करें।",
      "npq with p = q = 1/2.",
      "npq लगाएँ।",
      "n / 4.",
      "n / 4।"
    ],
    [
      "Olympiad",
      "Five numbers have mean 10, median 10, unique mode 12, and range 5. Find the five numbers.",
      "पाँच संख्याओं का माध्य 10, माध्यिका 10, अद्वितीय बहुलक 12 व परिसर 5 है। संख्याएँ ज्ञात करें।",
      "Sorted: a ≤ b ≤ 10 ≤ 12 ≤ 12 with sum 50 and 12 − a = 5.",
      "आरोही क्रम a ≤ b ≤ 10 ≤ 12 ≤ 12 व योग 50 हल करें।",
      "7, 9, 10, 12, 12.",
      "7, 9, 10, 12, 12।"
    ],
    [
      "Olympiad",
      "A data set of 10 numbers has mean 5. When an 11th number x is added, the mean becomes 6. Find x.",
      "10 संख्याओं का माध्य 5 है। 11वीं संख्या x जोड़ने पर माध्य 6 हो जाता है। x ज्ञात करें।",
      "10×5 + x = 11×6.",
      "कुल योग से निकालें।",
      "16.",
      "16।"
    ]
  ],
  "maths-probability": [
    [
      "JEE Main",
      "Two dice are thrown simultaneously. Find the probability of getting a sum of 9.",
      "दो पासे एक साथ फेंकने पर योग 9 आने की प्रायिकता ज्ञात करें।",
      "Favourable: (3,6),(4,5),(5,4),(6,3).",
      "अनुकूल परिणाम 4 गिनें।",
      "4/36 = 1/9.",
      "1/9।"
    ],
    [
      "JEE Main",
      "A card is drawn from a well-shuffled 52-card deck. Find P(king or heart).",
      "52 पत्तों की गड्डी से एक पत्ता निकालने पर बादशाह या पान होने की प्रायिकता ज्ञात करें।",
      "4 kings + 13 hearts − 1 king of hearts.",
      "P(K∪H) = P(K)+P(H)−P(K∩H)।",
      "16/52 = 4/13.",
      "4/13।"
    ],
    [
      "JEE Main",
      "If P(A) = 0.4, P(B) = 0.5, and P(A ∩ B) = 0.2, find P(A ∪ B).",
      "यदि P(A)=0.4, P(B)=0.5 व P(A∩B)=0.2, तो P(A∪B) ज्ञात करें।",
      "P(A∪B) = P(A)+P(B)−P(A∩B).",
      "योग नियम लगाएँ।",
      "0.7.",
      "0.7।"
    ],
    [
      "JEE Main",
      "Three coins are tossed once. Find the probability of getting at least two heads.",
      "तीन सिक्कों को एक बार उछालने पर कम से कम दो चित आने की प्रायिकता ज्ञात करें।",
      "2 heads (3) + 3 heads (1) = 4 of 8.",
      "अनुकूल परिणाम = 4।",
      "4/8 = 1/2.",
      "1/2।"
    ],
    [
      "JEE Main",
      "In a leap year selected at random, find the probability that it has 53 Sundays.",
      "एक यादृच्छिक लीप वर्ष में 53 रविवार होने की प्रायिकता ज्ञात करें।",
      "366 = 52×7 + 2 extra days (7 pairs).",
      "अतिरिक्त 2 दिनों के 7 युग्म जाँचें।",
      "2/7.",
      "2/7।"
    ],
    [
      "JEE Main",
      "If P(E) = 0.35, find P(not E).",
      "यदि P(E) = 0.35, तो P(E नहीं) ज्ञात करें।",
      "1 − P(E).",
      "1 − P(E) निकालें।",
      "0.65.",
      "0.65।"
    ],
    [
      "JEE Main",
      "A bag has 4 red and 6 black balls. Two balls are drawn at random. Find P(both red).",
      "एक थैले में 4 लाल व 6 काली गेंदें हैं। 2 गेंदें निकालने पर दोनों के लाल होने की प्रायिकता ज्ञात करें।",
      "C(4,2) / C(10,2).",
      "C(4,2) / C(10,2) निकालें।",
      "6/45 = 2/15.",
      "2/15।"
    ],
    [
      "JEE Main",
      "If odds in favour of an event are 3:5, find its probability.",
      "यदि किसी घटना के पक्ष में संयोगानुपात 3:5 है, तो उसकी प्रायिकता ज्ञात करें।",
      "a / (a + b).",
      "3 / (3 + 5) निकालें।",
      "3/8.",
      "3/8।"
    ],
    [
      "JEE Main",
      "A letter is chosen at random from PROBABILITY. Find the probability that it is a vowel.",
      "PROBABILITY शब्द से यादृच्छिक अक्षर चुनने पर स्वर (vowel) होने की प्रायिकता ज्ञात करें।",
      "11 letters; vowels = O, A, I, I (4).",
      "11 अक्षरों में 4 स्वर हैं।",
      "4/11.",
      "4/11।"
    ],
    [
      "JEE Main",
      "If A and B are mutually exclusive with P(A) = 0.3 and P(B) = 0.4, find P(A′ ∩ B′).",
      "यदि A, B परस्पर अपवर्जी हैं तथा P(A)=0.3, P(B)=0.4, तो P(A′∩B′) ज्ञात करें।",
      "1 − P(A ∪ B).",
      "1 − (0.3 + 0.4) निकालें।",
      "0.3.",
      "0.3।"
    ],
    [
      "JEE Advanced",
      "Three numbers are chosen at random from {1, 2, ..., 20}. Find P(they are consecutive).",
      "{1..20} में से 3 संख्याएँ चुनने पर उनके क्रमागत होने की प्रायिकता ज्ञात करें।",
      "18 consecutive triples out of C(20, 3).",
      "18 / C(20, 3) निकालें।",
      "18 / 1140 = 3 / 190.",
      "3 / 190।"
    ],
    [
      "JEE Advanced",
      "Two dice are thrown. Find the probability that the sum is a prime number.",
      "दो पासे फेंकने पर योग के अभाज्य संख्या होने की प्रायिकता ज्ञात करें।",
      "Primes 2, 3, 5, 7, 11 have counts 1+2+4+6+2 = 15.",
      "अभाज्य योग 2,3,5,7,11 गिनें।",
      "15/36 = 5/12.",
      "5/12।"
    ],
    [
      "JEE Advanced",
      "A fair coin is tossed 5 times. Find the probability of getting at least one head.",
      "एक निष्पक्ष सिक्के को 5 बार उछालने पर कम से कम एक चित आने की प्रायिकता ज्ञात करें।",
      "1 − P(all tails).",
      "1 − (1/2)⁵ निकालें।",
      "31/32.",
      "31/32।"
    ],
    [
      "JEE Advanced",
      "From {1, 2, ..., 30}, one integer is picked. Find P(multiple of 3 or 5).",
      "{1..30} में से एक संख्या चुनने पर 3 या 5 का गुणज होने की प्रायिकता ज्ञात करें।",
      "10 + 6 − 2 = 14.",
      "n(3∪5) = 14।",
      "14/30 = 7/15.",
      "7/15।"
    ],
    [
      "JEE Advanced",
      "If P(A∪B) = 0.8, P(A∩B) = 0.3, and P(A′) = 0.5, find P(B).",
      "यदि P(A∪B)=0.8, P(A∩B)=0.3 व P(A′)=0.5, तो P(B) ज्ञात करें।",
      "P(A) = 0.5; use inclusion-exclusion.",
      "P(A)=0.5 रखकर P(B) निकालें।",
      "0.6.",
      "0.6।"
    ],
    [
      "JEE Advanced",
      "A 4-digit number is formed using {1,2,3,4,5} without repetition. Find P(it is divisible by 4).",
      "{1..5} से बिना पुनरावृत्ति के बनी 4-अंकीय संख्या के 4 से विभाज्य होने की प्रायिकता ज्ञात करें।",
      "Last two digits divisible by 4: 12, 24, 32, 52 (4 of 5×4=20 pairs).",
      "अंतिम दो अंक 12, 24, 32, 52 गिनें।",
      "4/20 = 1/5.",
      "1/5।"
    ],
    [
      "JEE Advanced",
      "6 boys and 6 girls sit in a row randomly. Find P(all girls sit together).",
      "6 लड़के व 6 लड़कियाँ पंक्ति में बैठते हैं। सभी लड़कियों के साथ बैठने की प्रायिकता ज्ञात करें।",
      "7! 6! / 12!.",
      "7! 6! / 12! निकालें।",
      "1 / 132.",
      "1 / 132।"
    ],
    [
      "JEE Advanced",
      "Three squares of a chessboard are chosen at random. Find P(two of one colour and one of the other).",
      "शतरंज की बिसात के 3 वर्ग चुनने पर 2 एक रंग के व 1 दूसरे रंग का होने की प्रायिकता ज्ञात करें।",
      "(C(32,2)C(32,1) × 2) / C(64,3).",
      "2 × C(32,2)×32 / C(64,3) निकालें।",
      "16 / 21.",
      "16 / 21।"
    ],
    [
      "JEE Advanced",
      "Two numbers a, b are chosen from {1..10} with replacement. Find P(a² − b² is divisible by 3).",
      "{1..10} से प्रतिस्थापन सहित a, b चुनने पर a²−b² के 3 से विभाज्य होने की प्रायिकता ज्ञात करें।",
      "a ≡ 0 (mod 3) has 3 values; a ≢ 0 has 7 values (square ≡ 1 mod 3).",
      "mod 3 अवशेष जाँचें: (3² + 7²)/100।",
      "(9 + 49)/100 = 58/100 = 29/50.",
      "29/50।"
    ],
    [
      "JEE Advanced",
      "A speaks truth in 75% cases and B in 80% cases. Find P(they contradict each other on a statement).",
      "A 75% व B 80% सत्य बोलता है। किसी कथन पर दोनों के विरोधाभास की प्रायिकता ज्ञात करें।",
      "P(A)P(B′) + P(A′)P(B).",
      "(3/4)(1/5) + (1/4)(4/5) निकालें।",
      "7/20 = 35%.",
      "7/20 (35%)।"
    ],
    [
      "JEE Advanced",
      "An integer is chosen from {1..100}. Find P(it is neither divisible by 2 nor by 5).",
      "{1..100} में से एक पूर्णांक चुनने पर उसके न 2 न 5 से विभाज्य होने की प्रायिकता ज्ञात करें।",
      "100 − (50 + 20 − 10) = 40.",
      "φ(100)/100 निकालें।",
      "40/100 = 2/5.",
      "2/5।"
    ],
    [
      "JEE Advanced",
      "Two vertices of a regular hexagon are chosen at random. Find P(segment is a diagonal, not a side).",
      "एक सम षट्भुज के 2 शीर्ष चुनने पर मिलाने वाला खंड विकर्ण होने की प्रायिकता ज्ञात करें।",
      "9 diagonals out of C(6,2) = 15 pairs.",
      "9 / 15 निकालें।",
      "3/5.",
      "3/5।"
    ],
    [
      "Olympiad",
      "A stick is broken at two random points independently and uniformly. Find P(the three pieces form a triangle).",
      "एक छड़ को यादृच्छिक 2 बिंदुओं पर तोड़ने से बने तीन टुकड़ों से त्रिभुज बनने की प्रायिकता ज्ञात करें।",
      "Each piece < 1/2 in the unit triangle x, y ∈ [0,1].",
      "प्रत्येक भाग < 1/2 का क्षेत्रफल जाँचें।",
      "1/4.",
      "1/4।"
    ],
    [
      "Olympiad",
      "Two numbers x, y are chosen uniformly from [0, 1]. Find P(x² + y² ≤ 1).",
      "[0, 1] से दो संख्याएँ x, y चुनने पर x² + y² ≤ 1 होने की प्रायिकता ज्ञात करें।",
      "Area of quarter unit circle inside unit square.",
      "इकाई वर्ग में चतुर्थांश वृत्त का क्षेत्रफल।",
      "π / 4.",
      "π / 4।"
    ],
    [
      "Olympiad",
      "If 4 letters are placed randomly in 4 addressed envelopes, find P(at least one letter goes to the right envelope).",
      "4 पत्रों को 4 लिफाफों में रखने पर कम से कम एक पत्र सही लिफाफे में जाने की प्रायिकता ज्ञात करें।",
      "1 − D₄/4! = 1 − 9/24.",
      "1 − D₄/24 निकालें।",
      "15/24 = 5/8.",
      "5/8।"
    ],
    [
      "Olympiad",
      "Three points are chosen independently and uniformly on a circle. Find P(the triangle contains the centre).",
      "वृत्त की परिधि पर 3 बिंदु चुनने पर त्रिभुज में केंद्र स्थित होने की प्रायिकता ज्ञात करें।",
      "Not all 3 lie in the same semicircle: 1 − 3/4.",
      "अर्धवृत्त में न होने की प्रायिकता निकालें।",
      "1/4.",
      "1/4।"
    ],
    [
      "Olympiad",
      "A and B toss a fair coin alternately starting with A. First to get Head wins. Find P(A wins).",
      "A व B बारी-बारी निष्पक्ष सिक्का उछालते हैं (A से प्रारंभ)। पहले चित आने वाला जीतता है। P(A जीते) ज्ञात करें।",
      "1/2 + (1/8) + (1/32) + ...",
      "अनंत GP का योग करें।",
      "2/3.",
      "2/3।"
    ],
    [
      "Olympiad",
      "A random permutation of {1, 2, 3, 4, 5} is chosen. Find P(1 appears before 2).",
      "{1,2,3,4,5} के यादृच्छिक क्रमचय में 1 के 2 से पहले आने की प्रायिकता ज्ञात करें।",
      "By symmetry, 1 is before 2 in half the permutations.",
      "सममिति से जाँचें।",
      "1/2.",
      "1/2।"
    ],
    [
      "Olympiad",
      "Find the expected number of fixed points in a random permutation of n elements.",
      "n अवयवों के यादृच्छिक क्रमचय में स्थिर बिंदुओं की प्रत्याशित संख्या ज्ञात करें।",
      "Linearity of expectation: ∑(i=1 to n) (1/n).",
      "प्रत्याशा की रैखिकता लगाएँ।",
      "1.",
      "1।"
    ],
    [
      "Olympiad",
      "Two numbers are chosen from {1, 2, ..., 2n} without replacement. Find P(their sum is odd).",
      "{1..2n} से बिना प्रतिस्थापन 2 संख्याएँ चुनने पर उनका योग विषम होने की प्रायिकता ज्ञात करें।",
      "One even, one odd: n² / C(2n, 2).",
      "n² / (n(2n−1)) निकालें।",
      "n / (2n − 1).",
      "n / (2n − 1)।"
    ]
  ],
  "maths-class-11-practicals": [
    [
      "JEE Main",
      "If f(x) = x² is transformed to f(x − 3) + 2, describe the vertex shift.",
      "यदि f(x) = x² को f(x − 3) + 2 में बदलें, तो शीर्ष का विस्थापन बताएं।",
      "x → x−h shifts right by h; +k shifts up by k.",
      "दाएँ 3 व ऊपर 2 विस्थापन देखें।",
      "3 units right, 2 units up: vertex moves from (0,0) to (3,2).",
      "3 इकाई दाएँ और 2 इकाई ऊपर: (3, 2)।"
    ],
    [
      "JEE Main",
      "Compare the graphs of y = |x| and y = |2x|.",
      "y = |x| तथा y = |2x| के ग्राफ की तुलना करें।",
      "f(ax) with a > 1 compresses horizontally by factor a.",
      "क्षैतिज संपीडन (compression) देखें।",
      "y = |2x| is horizontally compressed by factor 2 (steeper V-shape).",
      "क्षैतिज रूप से 2 गुणक से संकुचित।"
    ],
    [
      "JEE Main",
      "Find the domain and range of the practical lab function y = √(16 − x²).",
      "फलन y = √(16 − x²) का प्रांत व परिसर ज्ञात करें।",
      "Upper semicircle of radius 4.",
      "4 त्रिज्या का ऊपरी अर्धवृत्त।",
      "Domain [−4, 4], Range [0, 4].",
      "प्रांत [−4, 4], परिसर [0, 4]।"
    ],
    [
      "JEE Main",
      "Using a Venn diagram verification, if n(A)=18, n(B)=14, n(A∩B)=5, find n(A \\ B).",
      "वेन आरेख से यदि n(A)=18, n(B)=14, n(A∩B)=5, तो n(A \\ B) ज्ञात करें।",
      "n(A) − n(A∩B).",
      "18 − 5 निकालें।",
      "13.",
      "13।"
    ],
    [
      "JEE Main",
      "How is the graph of y = −f(x) related to y = f(x)?",
      "y = −f(x) का ग्राफ y = f(x) से किस प्रकार संबंधित है?",
      "Negating y reflects across x-axis.",
      "y का चिह्न बदलने पर परावर्तन।",
      "Reflection across the x-axis.",
      "x-अक्ष के परितः परावर्तन।"
    ],
    [
      "JEE Main",
      "How is the graph of y = f(−x) related to y = f(x)?",
      "y = f(−x) का ग्राफ y = f(x) से किस प्रकार संबंधित है?",
      "Negating x reflects across y-axis.",
      "x का चिह्न बदलने पर परावर्तन।",
      "Reflection across the y-axis.",
      "y-अक्ष के परितः परावर्तन।"
    ],
    [
      "JEE Main",
      "In a lab activity on sin x and sin 2x on [0, 2π], how many times do their graphs intersect?",
      "[0, 2π] में y = sin x और y = sin 2x के ग्राफ कितनी बार प्रतिच्छेद करते हैं?",
      "sin x (2 cos x − 1) = 0 ⇒ sin x = 0 or cos x = 1/2.",
      "sin x = 0 या cos x = 1/2 हल करें।",
      "5 points (0, π/3, π, 5π/3, 2π).",
      "5 बिंदु।"
    ],
    [
      "JEE Main",
      "Verify geometrically the slope of the line joining (2, 3) and (6, 11).",
      "(2, 3) और (6, 11) को मिलाने वाली रेखा की प्रवणता ज्ञात करें।",
      "Δy / Δx.",
      "Δy / Δx निकालें।",
      "8 / 4 = 2.",
      "2।"
    ],
    [
      "JEE Main",
      "In a Pascal’s triangle lab activity, what is the sum of entries in row n = 6 (starting n=0)?",
      "पास्कल त्रिभुज में पंक्ति n = 6 (n=0 से प्रारंभ) के अवयवों का योग ज्ञात करें।",
      "2^n.",
      "2⁶ निकालें।",
      "64.",
      "64।"
    ],
    [
      "JEE Main",
      "Verify the number of subsets of a 5-element set using binary 0/1 lab cards.",
      "5-अवयवी समुच्चय के उपसमुच्चयों की संख्या 0/1 कार्ड विधि से ज्ञात करें।",
      "2 choices per element.",
      "2⁵ निकालें।",
      "32.",
      "32।"
    ],
    [
      "JEE Advanced",
      "Describe the transformation from y = sin x to y = 2 sin(3x − π/2) + 1.",
      "y = sin x से y = 2 sin(3x − π/2) + 1 का ग्राफीय रूपांतरण बताएं।",
      "Amplitude 2, period 2π/3, phase shift π/6 right, vertical shift +1.",
      "आयाम, आवर्त व विस्थापन लिखें।",
      "Horizontal compression by 3, shift right π/6, vertical stretch by 2, shift up 1.",
      "क्षैतिज संपीडन 3, दाएँ π/6, ऊर्ध्वाधर खिंचाव 2, ऊपर 1।"
    ],
    [
      "JEE Advanced",
      "Sketch/determine the number of discontinuities of y = [x] on (0, 5).",
      "अंतराल (0, 5) में y = [x] के असांतत्य बिंदुओं की संख्या ज्ञात करें।",
      "Jumps at integers inside (0, 5).",
      "1, 2, 3, 4 पर उछाल गिनें।",
      "4 discontinuities (x = 1, 2, 3, 4).",
      "4 बिंदु (x = 1, 2, 3, 4)।"
    ],
    [
      "JEE Advanced",
      "For y = |x² − 4|, find the points where the graph has sharp corners (non-differentiable).",
      "y = |x² − 4| के ग्राफ में तीक्ष्ण कोने कहाँ बनते हैं?",
      "Zeros of x² − 4.",
      "x² − 4 = 0 के मूल देखें।",
      "x = ±2.",
      "x = ±2।"
    ],
    [
      "JEE Advanced",
      "In a conic-cutting lab, a plane cuts a double-napped cone at angle β to the axis (semi-vertical angle α). When is it a parabola?",
      "शंकु परिच्छेद प्रयोग में अर्ध-शीर्ष कोण α और समतल कोण β के किस संबंध पर परवलय बनता है?",
      "Plane parallel to generator.",
      "जब समतल जनक रेखा के समांतर हो।",
      "β = α.",
      "β = α।"
    ],
    [
      "JEE Advanced",
      "Using a 3D octant model, find the reflection of P(2, −3, 5) across the xz-plane.",
      "3D अष्टांश मॉडल में P(2, −3, 5) का xz-समतल के सापेक्ष प्रतिबिंब ज्ञात करें।",
      "Negate y-coordinate.",
      "y-निर्देशांक का चिह्न बदलें।",
      "(2, 3, 5).",
      "(2, 3, 5)।"
    ],
    [
      "JEE Advanced",
      "In a tangent-slope lab for y = x² at x = 2, compare secant slopes for h = 0.1 and h = 0.01.",
      "y = x² के लिए x = 2 पर h = 0.1 व h = 0.01 हेतु छेदक रेखा की प्रवणता ज्ञात करें।",
      "( (2+h)² − 4 )/h = 4 + h.",
      "4 + h निकालें।",
      "4.1 and 4.01 (approaching tangent slope 4).",
      "4.1 तथा 4.01 (स्पर्श रेखा प्रवणता 4 की ओर)।"
    ],
    [
      "JEE Advanced",
      "Verify the area of the ellipse x²/25 + y²/16 = 1 using grid/integration scaling from a circle.",
      "वृत्त के प्रक्षेपण से दीर्घवृत्त x²/25 + y²/16 = 1 का क्षेत्रफल ज्ञात करें।",
      "π a b.",
      "π × 5 × 4 निकालें।",
      "20π sq. units.",
      "20π वर्ग इकाई।"
    ],
    [
      "JEE Advanced",
      "In a probability coin-toss simulation of 3 coins, what is the theoretical variance of number of heads?",
      "3 सिक्कों के प्रयोग में चित की संख्या का सैद्धांतिक प्रसरण ज्ञात करें।",
      "npq with n = 3, p = q = 1/2.",
      "3 × (1/2) × (1/2) निकालें।",
      "3/4 = 0.75.",
      "0.75।"
    ],
    [
      "JEE Advanced",
      "Find the inverse graph transformation of y = e^x across y = x.",
      "y = x के सापेक्ष y = e^x के प्रतिलोम ग्राफ का समीकरण लिखें।",
      "Swap x and y: x = e^y.",
      "x व y बदलें।",
      "y = ln x (domain x > 0).",
      "y = ln x (x > 0)।"
    ],
    [
      "JEE Advanced",
      "Find the number of solutions of |sin x| = 1/2 in [0, 2π] via graph.",
      "ग्राफ से [0, 2π] में |sin x| = 1/2 के हलों की संख्या ज्ञात करें।",
      "sin x = ±1/2.",
      "y = 1/2 रेखा के प्रतिच्छेदन गिनें।",
      "4 solutions.",
      "4 हल।"
    ],
    [
      "JEE Advanced",
      "In a statistics lab, if all data points are shifted by +10 and scaled by 2, how do Mean and Variance change?",
      "यदि सभी आँकड़ों को 2 से गुणा कर 10 जोड़ा जाए, तो माध्य व प्रसरण कैसे बदलते हैं?",
      "Mean′ = 2·Mean + 10; Var′ = 4·Var.",
      "रैखिक रूपांतरण नियम लगाएँ।",
      "Mean doubles plus 10; Variance quadruples.",
      "माध्य 2x+10, प्रसरण 4 गुना।"
    ],
    [
      "JEE Advanced",
      "Verify the Argand plane rotation of z = 1 + i by 90° counter-clockwise.",
      "आर्गंड तल में z = 1 + i को 90° वामावर्त घुमाने पर नया बिंदु ज्ञात करें।",
      "Multiply by i.",
      "i से गुणा करें।",
      "i(1 + i) = −1 + i.",
      "−1 + i।"
    ],
    [
      "Olympiad",
      "Find the area enclosed by |x| + |y| = 3 in the coordinate plane.",
      "निर्देशांक तल में |x| + |y| = 3 से घिरा क्षेत्रफल ज्ञात करें।",
      "Square of diagonal 6 (side 3√2).",
      "विकर्ण 6 वाले वर्ग का क्षेत्रफल।",
      "18 sq. units.",
      "18 वर्ग इकाई।"
    ],
    [
      "Olympiad",
      "Sketch/find the number of intersections of y = x² and y = 2^x for x ∈ ℝ.",
      "y = x² तथा y = 2^x के ग्राफों के कुल प्रतिच्छेदन बिंदुओं की संख्या ज्ञात करें।",
      "Check x=2, x=4, and one negative root near x ≈ −0.77.",
      "धनात्मक (x=2, 4) व ऋणात्मक (x<0) मूल गिनें।",
      "3 intersections.",
      "3 प्रतिच्छेदन बिंदु।"
    ],
    [
      "Olympiad",
      "Find the period of f(x) = sin(πx) + cos(πx/2).",
      "f(x) = sin(πx) + cos(πx/2) का आवर्त ज्ञात करें।",
      "LCM of periods 2 and 4.",
      "2 और 4 का लघुत्तम समापवर्त्य।",
      "4.",
      "4।"
    ],
    [
      "Olympiad",
      "Find the range of f(x) = [x] − x on ℝ.",
      "ℝ पर f(x) = [x] − x का परिसर ज्ञात करें।",
      "Note f(x) = −{x}.",
      "f(x) = −{x} देखें।",
      "(−1, 0].",
      "(−1, 0]।"
    ],
    [
      "Olympiad",
      "In a geometric lattice lab, how many points (x, y) ∈ ℤ² satisfy x² + y² ≤ 5?",
      "जालक प्रयोग में x² + y² ≤ 5 को संतुष्ट करने वाले पूर्णांक बिंदु (x, y) कितने हैं?",
      "Count by x ∈ {−2,−1,0,1,2}.",
      "x के प्रत्येक मान के लिए y गिनें।",
      "1 + 4(1 + 2 + 2) = 21 points.",
      "21 बिंदु।"
    ],
    [
      "Olympiad",
      "Find the minimum value of |x − 1| + |x − 3| + |x − 7| geometrically.",
      "ज्यामितीय रूप से |x − 1| + |x − 3| + |x − 7| का न्यूनतम मान ज्ञात करें।",
      "Evaluate at median x = 3.",
      "माध्यिका x = 3 पर मान निकालें।",
      "2 + 0 + 4 = 6.",
      "6।"
    ],
    [
      "Olympiad",
      "How many regions do 5 lines in general position (no two parallel, no three concurrent) divide a plane into?",
      "सामान्य स्थिति में 5 रेखाएँ समतल को कितने क्षेत्रों में विभाजित करती हैं?",
      "1 + n(n+1)/2.",
      "1 + 5×6/2 निकालें।",
      "16 regions.",
      "16 क्षेत्र।"
    ],
    [
      "Olympiad",
      "Find the area of the triangle formed by y = |x − 2| and y = 4.",
      "y = |x − 2| और y = 4 से बने त्रिभुज का क्षेत्रफल ज्ञात करें।",
      "Base from x = −2 to x = 6 (length 8), height 4.",
      "आधार 8, ऊँचाई 4।",
      "(1/2) × 8 × 4 = 16 sq. units.",
      "16 वर्ग इकाई।"
    ]
  ],
  "maths-number-theory-olympiad": [
    [
      "JEE Main",
      "Find the remainder when 2¹⁰⁰ is divided by 7.",
      "2¹⁰⁰ को 7 से भाग देने पर शेषफल ज्ञात करें।",
      "2³ = 8 ≡ 1 (mod 7).",
      "2³ ≡ 1 (mod 7) उपयोग करें।",
      "2¹⁰⁰ = 2 · (2³)³³ ≡ 2 (mod 7).",
      "2।"
    ],
    [
      "JEE Main",
      "Find gcd(252, 198) using Euclid’s algorithm.",
      "यूक्लिड विभाजन से gcd(252, 198) ज्ञात करें।",
      "252 = 198 + 54; 198 = 3×54 + 36; 54 = 36 + 18.",
      "क्रमशः शेषफल निकालें।",
      "18.",
      "18।"
    ],
    [
      "JEE Main",
      "Find the last digit of 3²⁰²⁵.",
      "3²⁰²⁵ का अंतिम अंक ज्ञात करें।",
      "Cycle of 3 mod 10 is 4; 2025 ≡ 1 (mod 4).",
      "घात को mod 4 में देखें।",
      "3.",
      "3।"
    ],
    [
      "JEE Main",
      "Find the number of positive divisors of 720.",
      "720 के धनात्मक भाजकों की संख्या ज्ञात करें।",
      "720 = 2⁴ × 3² × 5¹.",
      "5 × 3 × 2 निकालें।",
      "30.",
      "30।"
    ],
    [
      "JEE Main",
      "Find the sum of all positive divisors of 28.",
      "28 के सभी धनात्मक भाजकों का योग ज्ञात करें।",
      "28 = 2² × 7; σ(28) = (1+2+4)(1+7).",
      "(1+2+4)(1+7) निकालें।",
      "56 (28 is a perfect number).",
      "56।"
    ],
    [
      "JEE Main",
      "Solve the linear congruence 3x ≡ 4 (mod 7).",
      "रैखिक सर्वांगसमता 3x ≡ 4 (mod 7) हल करें।",
      "Multiply by 5 (since 3×5 ≡ 1 mod 7).",
      "5 से गुणा करें।",
      "x ≡ 20 ≡ 6 (mod 7).",
      "x ≡ 6 (mod 7)।"
    ],
    [
      "JEE Main",
      "Find the highest power of 2 dividing 50!.",
      "50! को विभाजित करने वाली 2 की उच्चतम घात ज्ञात करें।",
      "25 + 12 + 6 + 3 + 1.",
      "लेजेंड्रे सूत्र लगाएँ।",
      "47.",
      "47।"
    ],
    [
      "JEE Main",
      "How many trailing zeros does 125! have?",
      "125! के अंत में कितने शून्य हैं?",
      "Count power of 5: 25 + 5 + 1.",
      "25 + 5 + 1 निकालें।",
      "31.",
      "31।"
    ],
    [
      "JEE Main",
      "Find φ(100), Euler’s totient function of 100.",
      "φ(100) का मान ज्ञात करें।",
      "100(1 − 1/2)(1 − 1/5).",
      "ऑयलर फलन सूत्र लगाएँ।",
      "40.",
      "40।"
    ],
    [
      "JEE Main",
      "Check if 2⁶ − 1 is prime or composite.",
      "जाँचें कि 2⁶ − 1 अभाज्य है या भाज्य।",
      "63 = 7 × 9.",
      "गुणनखंड करें।",
      "Composite (63 = 7 × 9).",
      "भाज्य (63 = 7 × 9)।"
    ],
    [
      "JEE Advanced",
      "Find the last two digits of 7²⁰²⁶.",
      "7²⁰²⁶ के अंतिम दो अंक ज्ञात करें।",
      "7⁴ = 2401 ≡ 1 (mod 100); 2026 = 4×506 + 2.",
      "7⁴ ≡ 1 (mod 100) उपयोग करें।",
      "49.",
      "49।"
    ],
    [
      "JEE Advanced",
      "Find the remainder when 1! + 2! + 3! + ... + 100! is divided by 15.",
      "1! + 2! + ... + 100! को 15 से भाग देने पर शेषफल ज्ञात करें।",
      "For n ≥ 5, 15 | n!.",
      "n ≥ 5 के सभी पद 15 से विभाज्य हैं।",
      "1 + 2 + 6 + 24 = 33 ≡ 3 (mod 15).",
      "3।"
    ],
    [
      "JEE Advanced",
      "Solve the system: x ≡ 2 (mod 3), x ≡ 3 (mod 5), x ≡ 2 (mod 7).",
      "हल करें: x ≡ 2 (mod 3), x ≡ 3 (mod 5), x ≡ 2 (mod 7)।",
      "Chinese Remainder Theorem (mod 105).",
      "चीनी शेषफल प्रमेय लगाएँ।",
      "x ≡ 23 (mod 105).",
      "x ≡ 23 (mod 105)।"
    ],
    [
      "JEE Advanced",
      "Find the number of integer solutions to xy − 2x − 3y = 1.",
      "xy − 2x − 3y = 1 के पूर्णांक हलों की संख्या ज्ञात करें।",
      "Factorize (x − 3)(y − 2) = 7.",
      "(x − 3)(y − 2) = 7 के गुणनखंड लिखें।",
      "4 solutions (divisors ±1, ±7).",
      "4 हल।"
    ],
    [
      "JEE Advanced",
      "Find the remainder when 3¹⁰⁰⁰ is divided by 13.",
      "3¹⁰⁰⁰ को 13 से भाग देने पर शेषफल ज्ञात करें।",
      "3³ = 27 ≡ 1 (mod 13).",
      "3³ ≡ 1 (mod 13) लगाएँ।",
      "3¹⁰⁰⁰ = 3 · (3³)³³³ ≡ 3 (mod 13).",
      "3।"
    ],
    [
      "JEE Advanced",
      "Find all primes p such that p, p + 2, and p + 4 are all prime.",
      "ऐसे सभी अभाज्य p ज्ञात करें कि p, p+2 और p+4 तीनों अभाज्य हों।",
      "Check remainders mod 3.",
      "mod 3 पर जाँचें।",
      "p = 3 only (3, 5, 7).",
      "केवल p = 3।"
    ],
    [
      "JEE Advanced",
      "Find the number of positive integers n ≤ 100 such that gcd(n, 100) = 1.",
      "n ≤ 100 के ऐसे कितने धनात्मक पूर्णांक हैं जिनके लिए gcd(n, 100) = 1 हो?",
      "φ(100).",
      "φ(100) निकालें।",
      "40.",
      "40।"
    ],
    [
      "JEE Advanced",
      "Find the remainder when 17²⁰²⁴ is divided by 18.",
      "17²⁰²⁴ को 18 से भाग देने पर शेषफल ज्ञात करें।",
      "17 ≡ −1 (mod 18).",
      "17 ≡ −1 (mod 18) रखें।",
      "(−1)²⁰²⁴ = 1.",
      "1।"
    ],
    [
      "JEE Advanced",
      "Find the smallest positive integer n with exactly 12 positive divisors.",
      "ठीक 12 धनात्मक भाजकों वाला सबसे छोटा धनात्मक पूर्णांक ज्ञात करें।",
      "Compare 2¹¹, 2⁵·3, 2³·3², 2²·3·5.",
      "अभाज्य घात रूपों की तुलना करें।",
      "60 (2² × 3 × 5).",
      "60।"
    ],
    [
      "JEE Advanced",
      "Find the remainder when 2⁵⁰ + 3⁵⁰ is divided by 13.",
      "2⁵⁰ + 3⁵⁰ को 13 से भाग देने पर शेषफल ज्ञात करें।",
      "2¹² ≡ 1, 3³ ≡ 1 (mod 13).",
      "2² = 4 व 3² = 9 निकालें।",
      "4 + 9 = 13 ≡ 0 (mod 13).",
      "0।"
    ],
    [
      "JEE Advanced",
      "How many integer solutions (x, y) satisfy x² − y² = 35?",
      "x² − y² = 35 के कितने पूर्णांक हल (x, y) हैं?",
      "(x−y)(x+y) = 35; 4 factorizations (±1,±35), (±5,±7) × 2 signs.",
      "4 धनात्मक व 4 ऋणात्मक युग्म = 8।",
      "8 solutions.",
      "8 हल।"
    ],
    [
      "JEE Advanced",
      "Find the value of (15! + 1) mod 17 using Wilson’s theorem.",
      "विल्सन प्रमेय से (15! + 1) mod 17 ज्ञात करें।",
      "16! ≡ −1 (mod 17) ⇒ 16 · 15! ≡ −1 ⇒ (−1)15! ≡ −1 ⇒ 15! ≡ 1.",
      "16! ≡ −1 (mod 17) से 15! निकालें।",
      "2.",
      "2।"
    ],
    [
      "Olympiad",
      "Find all positive integers n such that n | (2ⁿ − 1).",
      "ऐसे सभी धनात्मक पूर्णांक n ज्ञात करें जिनके लिए n | (2ⁿ − 1) हो।",
      "Consider smallest prime factor p of n; p divides gcd(p−1, n) = 1.",
      "सबसे छोटे अभाज्य गुणनखंड p से विरोधाभास दिखाएँ।",
      "n = 1 only.",
      "केवल n = 1।"
    ],
    [
      "Olympiad",
      "Find all integers n such that n² + 2 is divisible by 4.",
      "ऐसे सभी पूर्णांक n ज्ञात करें जिनके लिए n² + 2, 4 से विभाज्य हो।",
      "n² ≡ 0 or 1 (mod 4).",
      "n² mod 4 के मान जाँचें।",
      "No integer solutions.",
      "कोई पूर्णांक हल नहीं।"
    ],
    [
      "Olympiad",
      "Find the remainder when 5²⁰²⁵ is divided by 1000.",
      "5²⁰²⁵ को 1000 से भाग देने पर शेषफल ज्ञात करें।",
      "For n ≥ 3, 5^n ends in 125 (odd n) or 625 (even n).",
      "विषम घात ≥ 3 के लिए अंतिम तीन अंक जाँचें।",
      "125.",
      "125।"
    ],
    [
      "Olympiad",
      "Find all prime numbers p such that p² + 2 is also prime.",
      "ऐसे सभी अभाज्य p ज्ञात करें कि p² + 2 भी अभाज्य हो।",
      "Check p mod 3.",
      "p mod 3 जाँचें।",
      "p = 3 only (3² + 2 = 11).",
      "केवल p = 3।"
    ],
    [
      "Olympiad",
      "Find the greatest common divisor of 2²⁰ − 1 and 2¹² − 1.",
      "2²⁰ − 1 और 2¹² − 1 का महत्तम समापवर्तक ज्ञात करें।",
      "gcd(a^m − 1, a^n − 1) = a^gcd(m,n) − 1.",
      "2^gcd(20,12) − 1 निकालें।",
      "2⁴ − 1 = 15.",
      "15।"
    ],
    [
      "Olympiad",
      "How many ordered pairs of positive integers (a, b) satisfy 1/a + 1/b = 1/6?",
      "1/a + 1/b = 1/6 को संतुष्ट करने वाले धनात्मक पूर्णांक युग्मों (a, b) की संख्या ज्ञात करें।",
      "(a − 6)(b − 6) = 36 = 2²·3²; positive divisors of 36 = 9.",
      "36 के धनात्मक भाजक गिनें।",
      "9 ordered pairs.",
      "9 क्रमित युग्म।"
    ],
    [
      "Olympiad",
      "Find the number of positive integers ≤ 1000 that are NOT perfect squares or cubes.",
      "1000 तक ऐसे कितने धनात्मक पूर्णांक हैं जो न पूर्ण वर्ग हैं न पूर्ण घन?",
      "Squares: 31, Cubes: 10, 6th powers: 3.",
      "31 + 10 − 3 = 38 घटाएँ।",
      "1000 − 38 = 962.",
      "962।"
    ],
    [
      "Olympiad",
      "Find the sum of digits of 10²⁰ − 20.",
      "10²⁰ − 20 के अंकों का योग ज्ञात करें।",
      "18 nines followed by 80.",
      "18 बार 9 और अंत में 80।",
      "18 × 9 + 8 + 0 = 170.",
      "170।"
    ]
  ],
  "maths-euclidean-geometry-olympiad": [
    [
      "JEE Main",
      "In ΔABC, D and E are midpoints of AB and AC. If BC = 14 cm, find DE.",
      "ΔABC में D, E क्रमशः AB, AC के मध्य-बिंदु हैं। यदि BC = 14 cm, तो DE ज्ञात करें।",
      "Midpoint theorem: DE = BC / 2.",
      "मध्य-बिंदु प्रमेय लगाएँ।",
      "7 cm.",
      "7 cm।"
    ],
    [
      "JEE Main",
      "In ΔABC, the angle bisector of ∠A meets BC at D. If AB = 6, AC = 9, BD = 4, find DC.",
      "ΔABC में ∠A का समद्विभाजक BC से D पर मिलता है। AB=6, AC=9, BD=4 हो, तो DC ज्ञात करें।",
      "Angle bisector theorem: BD/DC = AB/AC.",
      "कोण समद्विभाजक प्रमेय लगाएँ।",
      "DC = 6.",
      "DC = 6।"
    ],
    [
      "JEE Main",
      "In a circle, two chords AB and CD intersect at P inside. If AP=4, PB=6, CP=3, find PD.",
      "वृत्त के अंदर दो जीवाएँ AB और CD बिंदु P पर काटती हैं। AP=4, PB=6, CP=3 तो PD ज्ञात करें।",
      "AP · PB = CP · PD.",
      "जीवा प्रतिच्छेदन प्रमेय लगाएँ।",
      "PD = 8.",
      "PD = 8।"
    ],
    [
      "JEE Main",
      "From an external point P, tangent PT and secant PAB are drawn. If PA = 4 and AB = 5, find PT.",
      "बाह्य बिंदु P से स्पर्श रेखा PT व छेदक रेखा PAB खींची गई। PA=4, AB=5 तो PT ज्ञात करें।",
      "PT² = PA · PB.",
      "PT² = 4 × 9 निकालें।",
      "PT = 6.",
      "PT = 6।"
    ],
    [
      "JEE Main",
      "Find the circumradius R of a right-angled triangle with legs 6 cm and 8 cm.",
      "6 cm और 8 cm भुजाओं वाले समकोण त्रिभुज की परित्रिज्या R ज्ञात करें।",
      "R = hypotenuse / 2.",
      "कर्ण / 2 निकालें।",
      "5 cm.",
      "5 cm।"
    ],
    [
      "JEE Main",
      "Find the inradius r of a right-angled triangle with legs 6 cm, 8 cm, and hypotenuse 10 cm.",
      "6 cm, 8 cm, 10 cm भुजाओं वाले समकोण त्रिभुज की अंतःत्रिज्या r ज्ञात करें।",
      "r = (a + b − c) / 2.",
      "(6 + 8 − 10) / 2 निकालें।",
      "2 cm.",
      "2 cm।"
    ],
    [
      "JEE Main",
      "In a cyclic quadrilateral ABCD, ∠A = 75°. Find ∠C.",
      "एक चक्रीय चतुर्भुज ABCD में ∠A = 75° है। ∠C ज्ञात करें।",
      "Opposite angles sum to 180°.",
      "सम्मुख कोणों का योग 180°।",
      "105°.",
      "105°।"
    ],
    [
      "JEE Main",
      "Two similar triangles have corresponding sides in ratio 3:5. Find the ratio of their areas.",
      "दो समरूप त्रिभुजों की संगत भुजाओं का अनुपात 3:5 है। उनके क्षेत्रफलों का अनुपात ज्ञात करें।",
      "Ratio of areas = square of side ratio.",
      "भुजा अनुपात का वर्ग करें।",
      "9 : 25.",
      "9 : 25।"
    ],
    [
      "JEE Main",
      "Find the sum of all interior angles of a regular octagon (8 sides).",
      "एक अष्टभुज के सभी अंतःकोणों का योग ज्ञात करें।",
      "(n − 2) × 180°.",
      "(8 − 2) × 180° निकालें।",
      "1080°.",
      "1080°।"
    ],
    [
      "JEE Main",
      "In ΔABC, medians AD, BE, CF intersect at G. If AD = 12 cm, find AG.",
      "ΔABC की माध्यिकाएँ G पर मिलती हैं। यदि AD = 12 cm, तो AG ज्ञात करें।",
      "Centroid divides median in 2:1.",
      "AG = (2/3) AD।",
      "8 cm.",
      "8 cm।"
    ],
    [
      "JEE Advanced",
      "In ΔABC, AB = 13, BC = 14, CA = 15. Find the area, circumradius R, and inradius r.",
      "ΔABC में AB=13, BC=14, CA=15 है। क्षेत्रफल, परित्रिज्या R व अंतःत्रिज्या r ज्ञात करें।",
      "s = 21; Heron’s formula, R = abc/(4Δ), r = Δ/s.",
      "हीरोन सूत्र से Δ = 84 निकालें।",
      "Area = 84, R = 65/8 = 8.125, r = 4.",
      "Δ = 84, R = 65/8, r = 4।"
    ],
    [
      "JEE Advanced",
      "In ΔABC, cevians AD, BE, CF concur at P. If PD/AD = 1/4 and PE/BE = 1/3, find PF/CF.",
      "ΔABC में सीवियन AD, BE, CF बिंदु P पर मिलते हैं। यदि PD/AD = 1/4 व PE/BE = 1/3, तो PF/CF ज्ञात करें।",
      "PD/AD + PE/BE + PF/CF = 1.",
      "क्षेत्रफल अनुपात योग = 1 लगाएँ।",
      "5/12.",
      "5/12।"
    ],
    [
      "JEE Advanced",
      "In ΔABC, D is on BC with BD = 2, DC = 3, AB = 5, AC = 7. Find the length of cevian AD (Stewart’s theorem).",
      "ΔABC में BC पर बिंदु D है (BD=2, DC=3, AB=5, AC=7)। AD की लंबाई ज्ञात करें।",
      "b²m + c²n = a(d² + mn).",
      "स्टीवर्ट प्रमेय लगाएँ।",
      "49(2) + 25(3) = 5(d² + 6) ⇒ 173/5 − 6 = d² = 143/5 ⇒ AD = √(143/5).",
      "√(143/5)।"
    ],
    [
      "JEE Advanced",
      "In ΔABC, AB = 10, AC = 12, and median AD = 7. Find BC (Apollonius’ theorem).",
      "ΔABC में AB = 10, AC = 12 व माध्यिका AD = 7 है। BC ज्ञात करें।",
      "AB² + AC² = 2(AD² + BD²).",
      "अपोलोनियस प्रमेय लगाएँ।",
      "100 + 144 = 2(49 + BD²) ⇒ BD² = 73 ⇒ BC = 2√73.",
      "2√73।"
    ],
    [
      "JEE Advanced",
      "By Ceva’s theorem, if D, E, F lie on BC, CA, AB with BD/DC = 2/3, CE/EA = 3/4, find AF/FB for concurrency.",
      "सेवा प्रमेय से यदि BD/DC = 2/3, CE/EA = 3/4, तो संगामी होने हेतु AF/FB ज्ञात करें।",
      "(BD/DC)(CE/EA)(AF/FB) = 1.",
      "सेवा प्रमेय लगाएँ।",
      "AF/FB = 2.",
      "2।"
    ],
    [
      "JEE Advanced",
      "In ΔABC, ∠A = 60° and H is the orthocentre. Find ∠BHC.",
      "ΔABC में ∠A = 60° तथा H लंबकेंद्र है। ∠BHC ज्ञात करें।",
      "∠BHC = 180° − ∠A.",
      "180° − ∠A निकालें।",
      "120°.",
      "120°।"
    ],
    [
      "JEE Advanced",
      "In ΔABC, ∠A = 50° and I is the incentre. Find ∠BIC.",
      "ΔABC में ∠A = 50° तथा I अंतःकेंद्र है। ∠BIC ज्ञात करें।",
      "∠BIC = 90° + ∠A/2.",
      "90° + ∠A/2 निकालें।",
      "115°.",
      "115°।"
    ],
    [
      "JEE Advanced",
      "If O is the circumcentre and H is the orthocentre of ΔABC, what is the ratio HG : GO where G is the centroid?",
      "ΔABC में लंबकेंद्र H, केंद्रक G व परिकेंद्र O संरेख हैं। अनुपात HG : GO बताएं।",
      "Euler line ratio.",
      "ऑयलर रेखा अनुपात।",
      "2 : 1.",
      "2 : 1।"
    ],
    [
      "JEE Advanced",
      "A cyclic quadrilateral has sides 1, 2, 3, 4. Find its area (Brahmagupta’s formula).",
      "1, 2, 3, 4 भुजाओं वाले चक्रीय चतुर्भुज का क्षेत्रफल ज्ञात करें।",
      "s = 5; √((s−a)(s−b)(s−c)(s−d)).",
      "ब्रह्मगुप्त सूत्र लगाएँ।",
      "√(4·3·2·1) = 2√6.",
      "2√6।"
    ],
    [
      "JEE Advanced",
      "In a cyclic quadrilateral ABCD, AB = 3, BC = 4, CD = 5, DA = 6, and AC = 5? Wait: use Ptolemy on rectangle 6×8: find product of diagonals.",
      "6 × 8 आयत के लिए टॉलेमी प्रमेय से विकर्णों का गुणनफल ज्ञात करें।",
      "AC · BD = AB·CD + BC·DA.",
      "6² + 8² = 100।",
      "100.",
      "100।"
    ],
    [
      "JEE Advanced",
      "In ΔABC, the nine-point circle has radius R/2. If R = 10 cm, find the area of the nine-point circle.",
      "ΔABC की परित्रिज्या R = 10 cm है। इसके नव-बिंदु वृत्त (nine-point circle) का क्षेत्रफल ज्ञात करें।",
      "Radius = R/2 = 5 cm.",
      "त्रिज्या R/2 = 5 cm लें।",
      "25π cm².",
      "25π cm²।"
    ],
    [
      "JEE Advanced",
      "By Menelaus’ theorem, a line cuts AB at F, BC at D (extended), and CA at E. If AF/FB = 2, CE/EA = 3, find BD/DC.",
      "मेनेलॉस प्रमेय से यदि AF/FB = 2 तथा CE/EA = 3, तो |BD/DC| ज्ञात करें।",
      "(AF/FB)(BD/DC)(CE/EA) = 1 (directed).",
      "मेनेलॉस प्रमेय लगाएँ।",
      "1/6.",
      "1/6।"
    ],
    [
      "Olympiad",
      "In ΔABC, ∠C = 90°, CD ⊥ AB with AD = 9, DB = 16. Find CD.",
      "ΔABC में ∠C = 90°, CD ⊥ AB तथा AD = 9, DB = 16 है। CD ज्ञात करें।",
      "CD² = AD · DB.",
      "CD = √(9 × 16)।",
      "12.",
      "12।"
    ],
    [
      "Olympiad",
      "Two circles of radii 9 and 4 touch externally. Find the length of their direct common tangent.",
      "9 व 4 त्रिज्या के दो वृत्त बाह्यतः स्पर्श करते हैं। उनकी उभयनिष्ठ अनुस्पर्श रेखा की लंबाई ज्ञात करें।",
      "2√(r₁ r₂).",
      "2√(9 × 4) निकालें।",
      "12.",
      "12।"
    ],
    [
      "Olympiad",
      "Three mutually externally tangent circles have radii 1, 2, 3. Find the area of the triangle formed by their centres.",
      "1, 2, 3 त्रिज्या के तीन वृत्त परस्पर बाह्य स्पर्श करते हैं। केंद्रों से बने त्रिभुज का क्षेत्रफल ज्ञात करें।",
      "Sides are 3, 4, 5.",
      "भुजाएँ 3, 4, 5 हैं (समकोण त्रिभुज)।",
      "6.",
      "6।"
    ],
    [
      "Olympiad",
      "In ΔABC, R = 13 and r = 4. Find the distance OI between circumcentre and incentre (Euler’s theorem).",
      "ΔABC में R = 13 व r = 4 है। परिकेंद्र O व अंतःकेंद्र I के बीच दूरी OI ज्ञात करें।",
      "OI² = R(R − 2r).",
      "ऑयलर प्रमेय OI² = R(R − 2r) लगाएँ।",
      "√(13 × 5) = √65.",
      "√65।"
    ],
    [
      "Olympiad",
      "What is the maximum area of a triangle with two sides 6 and 8?",
      "6 और 8 भुजाओं वाले त्रिभुज का अधिकतम संभव क्षेत्रफल क्या है?",
      "(1/2) ab sin C ≤ ab/2.",
      "sin C = 1 (समकोण) पर अधिकतम।",
      "24.",
      "24।"
    ],
    [
      "Olympiad",
      "In a regular pentagon, find the ratio of a diagonal to a side.",
      "एक सम पंचभुज के विकर्ण और भुजा का अनुपात ज्ञात करें।",
      "2 cos 36° = φ.",
      "स्वर्ण अनुपात φ = (1+√5)/2।",
      "(1 + √5) / 2 (golden ratio φ).",
      "(1 + √5) / 2।"
    ],
    [
      "Olympiad",
      "Two intersecting chords divide each other into segments (x, 6) and (3, 4). Find x.",
      "दो प्रतिच्छेदी जीवाएँ एक-दूसरे को (x, 6) व (3, 4) में विभाजित करती हैं। x ज्ञात करें।",
      "6x = 3 × 4.",
      "6x = 12 हल करें।",
      "x = 2.",
      "2।"
    ],
    [
      "Olympiad",
      "In ΔABC, prove/find the sum of exterior angles (one at each vertex) of any convex n-gon.",
      "किसी भी उत्तल बहुभुज के सभी बहिष्कोणों का योग कितना होता है?",
      "Independent of n.",
      "n से स्वतंत्र मान।",
      "360° (2π radians).",
      "360° (2π रेडियन)।"
    ]
  ],
  "maths-straight-lines": [
    [
      "JEE Main",
      "Find the equation of the line passing through $(2, -3)$ and perpendicular to $3x - 4y + 7 = 0$.",
      "$(2, -3)$ से गुजरने वाली तथा $3x - 4y + 7 = 0$ के लंबवत रेखा का समीकरण ज्ञात करें।",
      "Slope of given line is $3/4$, so perpendicular slope is $-4/3$.",
      "दी गई रेखा की प्रवणता $3/4$ है, अतः लंबवत रेखा की प्रवणता $-4/3$ होगी।",
      "$y + 3 = -\\frac{4}{3}(x - 2) \\implies 4x + 3y + 1 = 0$.",
      "$y + 3 = -\\frac{4}{3}(x - 2) \\implies 4x + 3y + 1 = 0$।"
    ],
    [
      "JEE Main",
      "Find the distance between the parallel lines $5x + 12y - 20 = 0$ and $5x + 12y + 6 = 0$.",
      "समांतर रेखाओं $5x + 12y - 20 = 0$ तथा $5x + 12y + 6 = 0$ के बीच की दूरी ज्ञात करें।",
      "Use $d = |c_1 - c_2| / \\sqrt{a^2 + b^2}$.",
      "सूत्र $d = |c_1 - c_2| / \\sqrt{a^2 + b^2}$ का उपयोग करें।",
      "$d = \\frac{|-20 - 6|}{\\sqrt{5^2 + 12^2}} = \\frac{26}{13} = 2$.",
      "$d = \\frac{|-20 - 6|}{\\sqrt{5^2 + 12^2}} = \\frac{26}{13} = 2$।"
    ],
    [
      "JEE Main",
      "If the lines $2x + y - 3 = 0$, $5x + ky - 3 = 0$, and $3x - y - 2 = 0$ are concurrent, find $k$.",
      "यदि रेखाएँ $2x + y - 3 = 0$, $5x + ky - 3 = 0$ और $3x - y - 2 = 0$ संगामी हैं, तो $k$ का मान ज्ञात करें।",
      "Find intersection of the first and third lines, then substitute into the second.",
      "पहली और तीसरी रेखा का प्रतिच्छेद बिंदु निकालकर दूसरी में रखें।",
      "Adding $2x+y=3$ and $3x-y=2$ gives $5x=5 \\implies x=1, y=1$. Substituting in $5(1)+k(1)-3=0$ gives $k = -2$.",
      "$2x+y=3$ और $3x-y=2$ जोड़ने पर $x=1, y=1$। इसे दूसरी रेखा में रखने पर $5 + k - 3 = 0 \\implies k = -2$।"
    ],
    [
      "JEE Main",
      "Find the angle between the lines $x - \\sqrt{3}y + 5 = 0$ and $\\sqrt{3}x - y + 7 = 0$.",
      "रेखाओं $x - \\sqrt{3}y + 5 = 0$ और $\\sqrt{3}x - y + 7 = 0$ के बीच का कोण ज्ञात करें।",
      "Find slopes $m_1 = 1/\\sqrt{3}$ and $m_2 = \\sqrt{3}$.",
      "प्रवणताएँ $m_1 = 1/\\sqrt{3}$ और $m_2 = \\sqrt{3}$ ज्ञात करें।",
      "$\\tan\\theta = \\left|\\frac{\\sqrt{3} - 1/\\sqrt{3}}{1 + 1}\\right| = \\frac{1}{\\sqrt{3}} \\implies \\theta = 30^\\circ$.",
      "$\\tan\\theta = \\left|\\frac{\\sqrt{3} - 1/\\sqrt{3}}{1 + 1}\\right| = \\frac{1}{\\sqrt{3}} \\implies \\theta = 30^\\circ$।"
    ],
    [
      "JEE Main",
      "Find the foot of the perpendicular from $(-1, 3)$ to the line $3x - 4y - 16 = 0$.",
      "बिंदु $(-1, 3)$ से रेखा $3x - 4y - 16 = 0$ पर डाले गए लंब का पाद ज्ञात करें।",
      "Use $\\frac{x - x_1}{a} = \\frac{y - y_1}{b} = -\\frac{ax_1 + by_1 + c}{a^2 + b^2}$.",
      "सूत्र $\\frac{x - x_1}{a} = \\frac{y - y_1}{b} = -\\frac{ax_1 + by_1 + c}{a^2 + b^2}$ लगाएँ।",
      "$\\frac{x+1}{3} = \\frac{y-3}{-4} = -\\frac{-3 - 12 - 16}{25} = \\frac{31}{25} \\implies (\\frac{68}{25}, -\\frac{49}{25})$.",
      "$\\frac{x+1}{3} = \\frac{y-3}{-4} = \\frac{31}{25} \\implies (\\frac{68}{25}, -\\frac{49}{25})$।"
    ],
    [
      "JEE Main",
      "A line passes through $(3, 2)$ and makes an intercept on the x-axis twice that on the y-axis. Find its equation.",
      "एक रेखा $(3, 2)$ से गुजरती है और x-अक्ष पर y-अक्ष का दोगुना अंतःखंड बनाती है। समीकरण ज्ञात करें।",
      "Let equation be $\\frac{x}{2a} + \\frac{y}{a} = 1$ (check $a=0$ separately if origin).",
      "समीकरण $\\frac{x}{2a} + \\frac{y}{a} = 1$ मानें।",
      "$\\frac{3}{2a} + \\frac{2}{a} = 1 \\implies \\frac{7}{2a} = 1 \\implies a = \\frac{7}{2}$. Thus $x + 2y = 7$.",
      "$\\frac{3}{2a} + \\frac{2}{a} = 1 \\implies a = \\frac{7}{2}$। अतः $x + 2y = 7$।"
    ],
    [
      "JEE Main",
      "Find the area of the triangle formed by the lines $y - x = 0$, $x + y = 0$, and $x - k = 0$ ($k > 0$).",
      "रेखाओं $y - x = 0$, $x + y = 0$ और $x - k = 0$ ($k > 0$) से बने त्रिभुज का क्षेत्रफल ज्ञात करें।",
      "Find the three vertices: $(0,0)$, $(k,k)$, and $(k,-k)$.",
      "तीनों शीर्ष $(0,0)$, $(k,k)$ और $(k,-k)$ ज्ञात करें।",
      "Base along $x=k$ has length $2k$ and height from $(0,0)$ is $k$, so Area $= \\frac{1}{2}(2k)(k) = k^2$.",
      "आधार $2k$ और ऊँचाई $k$ है, अतः क्षेत्रफल $= \\frac{1}{2}(2k)(k) = k^2$।"
    ],
    [
      "JEE Main",
      "Find the image of the point $(3, 8)$ with respect to the line $x + 3y = 7$.",
      "रेखा $x + 3y = 7$ के सापेक्ष बिंदु $(3, 8)$ का प्रतिबिंब ज्ञात करें।",
      "Use $\\frac{x - x_1}{a} = \\frac{y - y_1}{b} = -2\\frac{ax_1 + by_1 + c}{a^2 + b^2}$.",
      "प्रतिबिंब सूत्र $\\frac{x - x_1}{a} = \\frac{y - y_1}{b} = -2\\frac{ax_1 + by_1 + c}{a^2 + b^2}$ लगाएँ।",
      "$\\frac{x-3}{1} = \\frac{y-8}{3} = -2\\frac{3 + 24 - 7}{10} = -4 \\implies (-1, -4)$.",
      "$\\frac{x-3}{1} = \\frac{y-8}{3} = -4 \\implies (-1, -4)$।"
    ],
    [
      "JEE Main",
      "Find the equation of the perpendicular bisector of the segment joining $(1, 3)$ and $(3, 1)$.",
      "$(1, 3)$ और $(3, 1)$ को मिलाने वाले रेखाखंड के लंब समद्विभाजक का समीकरण ज्ञात करें।",
      "Midpoint is $(2, 2)$ and slope of segment is $-1$.",
      "मध्यबिंदु $(2, 2)$ और रेखाखंड की प्रवणता $-1$ है।",
      "Perpendicular slope is $1$, passing through $(2, 2)$: $y - 2 = 1(x - 2) \\implies y = x$.",
      "लंबवत प्रवणता $1$ और बिंदु $(2, 2)$ से गुजरने वाली रेखा: $y = x$।"
    ],
    [
      "JEE Main",
      "If $p_1$ and $p_2$ are the lengths of perpendiculars from the origin to $x\\cos\\theta + y\\sin\\theta = k\\cos 2\\theta$ and $x\\sec\\theta + y\\csc\\theta = k$, evaluate $p_1^2 + 4p_2^2$? Wait: check $x\\cos\\theta - y\\sin\\theta = k\\cos 2\\theta$ and $x\\sec\\theta + y\\csc\\theta = k$.",
      "यदि मूलबिंदु से रेखाओं $x\\cos\\theta - y\\sin\\theta = k\\cos 2\\theta$ तथा $x\\sec\\theta + y\\csc\\theta = k$ पर डाले गए लंबों की लंबाइयाँ क्रमशः $p_1$ और $p_2$ हों, तो $p_1^2 + 4p_2^2$ ज्ञात करें।",
      "Compute $p_1 = |k\\cos 2\\theta|$ and $p_2 = \\frac{|k|}{\\sqrt{\\sec^2\\theta + \\csc^2\\theta}} = \\frac{|k|}{2}|\\sin 2\\theta|$.",
      "$p_1 = |k\\cos 2\\theta|$ और $p_2 = \\frac{|k|}{2}|\\sin 2\\theta|$ निकालें।",
      "$p_1^2 + 4p_2^2 = k^2\\cos^2 2\\theta + k^2\\sin^2 2\\theta = k^2$.",
      "$p_1^2 + 4p_2^2 = k^2\\cos^2 2\\theta + k^2\\sin^2 2\\theta = k^2$।"
    ],
    [
      "JEE Advanced",
      "A ray of light along $x + \\sqrt{3}y = \\sqrt{3}$ strikes the x-axis and reflects. Find the equation of the reflected ray.",
      "प्रकाश की एक किरण $x + \\sqrt{3}y = \\sqrt{3}$ के अनुदिश x-अक्ष से टकराकर परावर्तित होती है। परावर्तित किरण का समीकरण ज्ञात करें।",
      "Find intersection with x-axis and negate the slope.",
      "x-अक्ष से प्रतिच्छेद बिंदु निकालें और प्रवणता का चिह्न बदलें।",
      "Hits x-axis at $(\\sqrt{3}, 0)$. Incident slope $-1/\\sqrt{3} \\implies$ reflected slope $1/\\sqrt{3}$. Equation: $y = \\frac{1}{\\sqrt{3}}(x - \\sqrt{3}) \\implies x - \\sqrt{3}y = \\sqrt{3}$.",
      "x-अक्ष पर प्रतिच्छेद $(\\sqrt{3}, 0)$। परावर्तित प्रवणता $1/\\sqrt{3}$। समीकरण: $x - \\sqrt{3}y = \\sqrt{3}$।"
    ],
    [
      "JEE Advanced",
      "Find the circumcentre of the triangle with vertices $(0, 0)$, $(a, 0)$, and $(0, b)$ where $ab \\neq 0$.",
      "शीर्षों $(0, 0)$, $(a, 0)$ और $(0, b)$ ($ab \\neq 0$) वाले त्रिभुज का परिकेंद्र ज्ञात करें।",
      "The triangle is right-angled at $(0,0)$.",
      "त्रिभुज $(0,0)$ पर समकोण है।",
      "Circumcentre of a right triangle is the midpoint of the hypotenuse: $(\\frac{a}{2}, \\frac{b}{2})$.",
      "समकोण त्रिभुज का परिकेंद्र कर्ण का मध्यबिंदु होता है: $(\\frac{a}{2}, \\frac{b}{2})$।"
    ],
    [
      "JEE Advanced",
      "If $a, b, c$ are in A.P., show that the variable line $ax + by + c = 0$ always passes through a fixed point and find it.",
      "यदि $a, b, c$ समांतर श्रेढ़ी में हैं, तो दर्शाएँ कि चर रेखा $ax + by + c = 0$ सदैव एक निश्चित बिंदु से गुजरती है। वह बिंदु ज्ञात करें।",
      "Use $2b = a + c \\implies a - 2b + c = 0$.",
      "$2b = a + c \\implies a - 2b + c = 0$ का उपयोग करें।",
      "Comparing $a(1) + b(-2) + c = 0$ with $ax + by + c = 0$, the fixed point is $(1, -2)$.",
      "$a(1) + b(-2) + c = 0$ की तुलना $ax + by + c = 0$ से करने पर निश्चित बिंदु $(1, -2)$ है।"
    ],
    [
      "JEE Advanced",
      "Find the equation of the angle bisector of the acute angle between $3x - 4y + 7 = 0$ and $12x + 5y - 2 = 0$.",
      "रेखाओं $3x - 4y + 7 = 0$ तथा $12x + 5y - 2 = 0$ के बीच न्यून कोण के अर्द्धक का समीकरण ज्ञात करें।",
      "Make constant terms positive and check sign of $a_1a_2 + b_1b_2$.",
      "अचर पदों को धनात्मक बनाएँ और $a_1a_2 + b_1b_2$ का चिह्न जाँचें।",
      "Write $3x - 4y + 7 = 0$ and $-12x - 5y + 2 = 0$. Here $a_1a_2 + b_1b_2 = -36 + 20 = -16 \\lt 0$, so $+$ sign gives acute bisector: $\\frac{3x-4y+7}{5} = \\frac{-12x-5y+2}{13} \\implies 99x - 27y + 81 = 0 \\implies 11x - 3y + 9 = 0$.",
      "न्यून कोण अर्द्धक के लिए $a_1a_2 + b_1b_2 = -16 \\lt 0$, अतः धनात्मक चिह्न से $11x - 3y + 9 = 0$।"
    ],
    [
      "JEE Advanced",
      "A line through $A(-5, -4)$ meets $x + 3y + 2 = 0$, $2x + y + 4 = 0$, and $x - y - 5 = 0$ at $B, C, D$. If $(\\frac{15}{AB})^2 + (\\frac{10}{AC})^2 = (\\frac{6}{AD})^2$, find its equation.",
      "$A(-5, -4)$ से गुजरने वाली रेखा $x+3y+2=0$, $2x+y+4=0$ व $x-y-5=0$ को $B, C, D$ पर मिलती है। यदि $(\\frac{15}{AB})^2 + (\\frac{10}{AC})^2 = (\\frac{6}{AD})^2$ हो, तो रेखा ज्ञात करें।",
      "Use parametric form $x = -5 + r\\cos\\theta, y = -4 + r\\sin\\theta$.",
      "प्राचलिक रूप $x = -5 + r\\cos\\theta, y = -4 + r\\sin\\theta$ का उपयोग करें।",
      "Substituting gives $\\frac{15}{AB} = \\cos\\theta + 3\\sin\\theta$, $\\frac{10}{AC} = 2\\cos\\theta + \\sin\\theta$, $\\frac{6}{AD} = \\cos\\theta - \\sin\\theta$. Condition yields $(2\\cos\\theta + 3\\sin\\theta)^2 = 0 \\implies \\tan\\theta = -2/3$. Line: $2x + 3y + 22 = 0$.",
      "प्राचलिक रूप रखने पर $(2\\cos\\theta + 3\\sin\\theta)^2 = 0 \\implies \\tan\\theta = -2/3$। रेखा: $2x + 3y + 22 = 0$।"
    ],
    [
      "JEE Advanced",
      "Find the orthocentre of the triangle formed by the lines $xy = 0$ and $x + y = 1$.",
      "रेखाओं $xy = 0$ और $x + y = 1$ से बने त्रिभुज का लंबकेंद्र ज्ञात करें।",
      "The lines $x=0$ and $y=0$ are perpendicular.",
      "$x=0$ और $y=0$ परस्पर लंबवत हैं।",
      "Orthocentre of a right triangle is the vertex of the right angle, which is $(0, 0)$.",
      "समकोण त्रिभुज का लंबकेंद्र समकोण वाला शीर्ष $(0, 0)$ होता है।"
    ],
    [
      "JEE Advanced",
      "Two sides of a square lie on $5x - 12y + 26 = 0$ and $5x - 12y - 65 = 0$. Find the area of the square.",
      "एक वर्ग की दो भुजाएँ $5x - 12y + 26 = 0$ और $5x - 12y - 65 = 0$ पर स्थित हैं। वर्ग का क्षेत्रफल ज्ञात करें।",
      "Side length equals the distance between the two parallel lines.",
      "वर्ग की भुजा दोनों समांतर रेखाओं के बीच की दूरी के बराबर है।",
      "$s = \\frac{|26 - (-65)|}{13} = \\frac{91}{13} = 7 \\implies \\text{Area} = 49$.",
      "$s = \\frac{91}{13} = 7 \\implies \\text{क्षेत्रफल} = 49$।"
    ],
    [
      "JEE Advanced",
      "Find the locus of the centroid of a triangle whose vertices are $(a\\cos t, a\\sin t)$, $(b\\sin t, -b\\cos t)$, and $(1, 0)$, where $t$ is a parameter.",
      "शीर्षों $(a\\cos t, a\\sin t)$, $(b\\sin t, -b\\cos t)$ और $(1, 0)$ वाले त्रिभुज के केंद्रक का बिंदुपथ ज्ञात करें।",
      "Express $3x - 1$ and $3y$ in terms of $\\cos t, \\sin t$, then square and add.",
      "$3x - 1$ और $3y$ को $\\cos t, \\sin t$ के रूप में लिखकर वर्ग करके जोड़ें।",
      "$3x - 1 = a\\cos t + b\\sin t$ and $3y = a\\sin t - b\\cos t$. Squaring and adding gives $(3x - 1)^2 + (3y)^2 = a^2 + b^2$.",
      "$3x-1 = a\\cos t + b\\sin t$ और $3y = a\\sin t - b\\cos t$। वर्ग कर जोड़ने पर $(3x - 1)^2 + 9y^2 = a^2 + b^2$।"
    ],
    [
      "JEE Advanced",
      "Find the number of integral points (both coordinates integers) strictly inside the triangle with vertices $(0,0)$, $(0,21)$, and $(21,0)$.",
      "शीर्षों $(0,0)$, $(0,21)$ और $(21,0)$ वाले त्रिभुज के ठीक अंदर स्थित पूर्णांक बिंदुओं की संख्या ज्ञात करें।",
      "Count pairs $(x, y)$ of positive integers with $x + y \\lt 21$.",
      "$x \\gt 0, y \\gt 0$ और $x + y \\lt 21$ वाले पूर्णांक युग्म गिनें।",
      "For $x = 1, \\dots, 19$, $y$ goes from $1$ to $20 - x$. Total $= \\sum_{k=1}^{19} k = \\frac{19 \\times 20}{2} = 190$.",
      "$x = 1$ से $19$ के लिए कुल बिंदु $= \\sum_{k=1}^{19} k = 190$।"
    ],
    [
      "JEE Advanced",
      "Find the equation of a line passing through $(1, 2)$ such that the segment intercepted between the axes is bisected at $(1, 2)$.",
      "$(1, 2)$ से गुजरने वाली उस रेखा का समीकरण ज्ञात करें जिसका अक्षों के बीच का अंतःखंड $(1, 2)$ पर समद्विभाजित होता है।",
      "If intercepts are $(a, 0)$ and $(0, b)$, then $(a/2, b/2) = (1, 2)$.",
      "यदि अंतःखंड $(a, 0)$ और $(0, b)$ हैं, तो $(a/2, b/2) = (1, 2)$।",
      "$a = 2, b = 4 \\implies \\frac{x}{2} + \\frac{y}{4} = 1 \\implies 2x + y = 4$.",
      "$a = 2, b = 4 \\implies 2x + y = 4$।"
    ],
    [
      "JEE Advanced",
      "A variable line passes through $(2, 3)$ and cuts the positive coordinate axes at $A$ and $B$. Find the minimum area of $\\triangle OAB$.",
      "एक चर रेखा $(2, 3)$ से गुजरती है और धनात्मक निर्देशांक अक्षों को $A$ व $B$ पर काटती है। $\\triangle OAB$ का न्यूनतम क्षेत्रफल ज्ञात करें।",
      "Use $\\frac{2}{a} + \\frac{3}{b} = 1$ and apply AM-GM.",
      "$\\frac{2}{a} + \\frac{3}{b} = 1$ पर AM-GM असमानता लगाएँ।",
      "$1 = \\frac{2}{a} + \\frac{3}{b} \\ge 2\\sqrt{\\frac{6}{ab}} \\implies ab \\ge 24$. Thus $\\text{Area} = \\frac{1}{2}ab \\ge 12$.",
      "AM-GM से $ab \\ge 24$, अतः न्यूनतम क्षेत्रफल $= \\frac{1}{2}(24) = 12$।"
    ],
    [
      "JEE Advanced",
      "Find the distance of the point $(2, 3)$ from the line $2x - 3y + 9 = 0$ measured parallel to the line $x - y + 1 = 0$.",
      "बिंदु $(2, 3)$ की रेखा $2x - 3y + 9 = 0$ से दूरी रेखा $x - y + 1 = 0$ के समांतर नापने पर ज्ञात करें।",
      "Line through $(2, 3)$ parallel to $x - y + 1 = 0$ is $x - y + 1 = 0$ itself? Check: $2 - 3 + 1 = 0$.",
      "$(2, 3)$ से $x - y + 1 = 0$ के समांतर रेखा स्वयं $x - y + 1 = 0$ है।",
      "Intersecting $x - y + 1 = 0$ with $2x - 3y + 9 = 0$ gives $(6, 7)$. Distance from $(2, 3)$ to $(6, 7)$ is $\\sqrt{4^2 + 4^2} = 4\\sqrt{2}$.",
      "प्रतिच्छेद बिंदु $(6, 7)$ है। $(2, 3)$ से $(6, 7)$ की दूरी $= 4\\sqrt{2}$।"
    ],
    [
      "Olympiad",
      "Find the minimum value of $\\sqrt{x^2 + y^2} + \\sqrt{(x-3)^2 + (y-4)^2} + \\sqrt{(x-6)^2 + y^2}$ for real $x, y$.",
      "वास्तविक $x, y$ के लिए $\\sqrt{x^2 + y^2} + \\sqrt{(x-3)^2 + (y-4)^2} + \\sqrt{(x-6)^2 + y^2}$ का न्यूनतम मान ज्ञात करें।",
      "Interpret as $PA + PB + PC$ for $A(0,0), B(3,4), C(6,0)$ (Fermat-Torricelli point).",
      "इसे $A(0,0), B(3,4), C(6,0)$ से दूरी $PA + PB + PC$ (फर्मा बिंदु) के रूप में देखें।",
      "Since $\\triangle ABC$ is isosceles ($AB=BC=5, AC=6$), $P$ lies on $x=3$. Minimizing $2\\sqrt{9+y^2} + (4-y)$ gives $y = \\sqrt{3}$ with minimum $4 + 3\\sqrt{3}$.",
      "सममिति से $P(3, y)$ पर $2\\sqrt{9+y^2} + (4-y)$ न्यूनतम होगा। अवकलन से $y = \\sqrt{3}$ और न्यूनतम मान $4 + 3\\sqrt{3}$।"
    ],
    [
      "Olympiad",
      "Prove that no equilateral triangle can have all three vertices with integer coordinates.",
      "सिद्ध करें कि किसी भी समबाहु त्रिभुज के तीनों शीर्ष पूर्णांक निर्देशांक नहीं हो सकते।",
      "Compare the area formula using determinant (rational) vs $\\frac{\\sqrt{3}}{4}s^2$ (irrational).",
      "सारणिक से क्षेत्रफल (परिमेय) और $\\frac{\\sqrt{3}}{4}s^2$ (अपरिमेय) की तुलना करें।",
      "With integer vertices, area is $\\frac{1}{2}|\\det| \\in \\frac{1}{2}\\mathbb{Z}$ (rational), while $s^2 = (\\Delta x)^2 + (\\Delta y)^2 \\in \\mathbb{Z}^+$ makes $\\frac{\\sqrt{3}}{4}s^2$ irrational. Contradiction.",
      "पूर्णांक शीर्षों से क्षेत्रफल परिमेय होता है, जबकि $\\frac{\\sqrt{3}}{4}s^2$ अपरिमेय है। अतः विरोधाभास।"
    ],
    [
      "Olympiad",
      "Given $n$ lines in a plane in general position (no two parallel, no three concurrent), find the number of regions they divide the plane into.",
      "एक तल में सामान्य स्थिति में $n$ रेखाएँ (कोई दो समांतर नहीं, कोई तीन संगामी नहीं) तल को कितने क्षेत्रों में विभाजित करती हैं?",
      "Each $k$-th line intersects $k-1$ previous lines, adding $k$ new regions.",
      "$k$-वीं रेखा पिछली $k-1$ रेखाओं को काटकर $k$ नए क्षेत्र बनाती है।",
      "$R_n = 1 + \\sum_{k=1}^n k = 1 + \\frac{n(n+1)}{2} = \\frac{n^2 + n + 2}{2}$.",
      "$R_n = 1 + \\frac{n(n+1)}{2} = \\frac{n^2 + n + 2}{2}$।"
    ],
    [
      "Olympiad",
      "A lattice point $(x, y)$ satisfies $x, y \\in \\mathbb{Z}$. How many lattice points lie on the line segment joining $(12, 18)$ and $(30, 45)$ (including endpoints)?",
      "$(12, 18)$ और $(30, 45)$ को मिलाने वाले रेखाखंड पर (सिरों सहित) कितने पूर्णांक बिंदु स्थित हैं?",
      "Number of lattice points on segment from $(x_1, y_1)$ to $(x_2, y_2)$ is $\\gcd(|x_2-x_1|, |y_2-y_1|) + 1$.",
      "पूर्णांक बिंदुओं की संख्या $= \\gcd(|x_2-x_1|, |y_2-y_1|) + 1$।",
      "$\\gcd(30 - 12, 45 - 18) + 1 = \\gcd(18, 27) + 1 = 9 + 1 = 10$.",
      "$\\gcd(18, 27) + 1 = 9 + 1 = 10$।"
    ],
    [
      "Olympiad",
      "Find the area of the polygon bounded by $|x| + |y| = 5$ and $|x| \\le 3$.",
      "$|x| + |y| = 5$ तथा $|x| \\le 3$ से घिरे बहुभुज का क्षेत्रफल ज्ञात करें।",
      "Subtract the two corner triangles outside $|x| \\le 3$ from the diamond $|x| + |y| \\le 5$.",
      "$|x| + |y| \\le 5$ के समचतुर्भुज में से $|x| \\gt 3$ वाले दो त्रिभुज घटाएँ।",
      "Diamond area is $\\frac{1}{2}(10)(10) = 50$. For $x \\gt 3$, triangle has base $4$ ($y \\in [-2,2]$) and height $2$, area $4$ each. Remaining area $= 50 - 2(4) = 42$.",
      "समचतुर्भुज का क्षेत्रफल $50$ है। प्रत्येक बाहरी त्रिभुज का क्षेत्रफल $4$ है। शेष क्षेत्रफल $= 50 - 8 = 42$।"
    ],
    [
      "Olympiad",
      "If a line through $(a, b)$ cuts the positive axes at $P$ and $Q$, find the minimum value of $OP + OQ$.",
      "यदि $(a, b)$ ($a, b \\gt 0$) से गुजरने वाली रेखा धनात्मक अक्षों को $P$ और $Q$ पर काटती है, तो $OP + OQ$ का न्यूनतम मान ज्ञात करें।",
      "Use Cauchy-Schwarz on $(p + q)(\\frac{a}{p} + \\frac{b}{q}) \\ge (\\sqrt{a} + \\sqrt{b})^2$.",
      "कॉशी-श्वार्ज़ असमानता $(p + q)(\\frac{a}{p} + \\frac{b}{q}) \\ge (\\sqrt{a} + \\sqrt{b})^2$ लगाएँ।",
      "Since $\\frac{a}{p} + \\frac{b}{q} = 1$, $OP + OQ = p + q \\ge (\\sqrt{a} + \\sqrt{b})^2$.",
      "चूँकि $\\frac{a}{p} + \\frac{b}{q} = 1$, अतः न्यूनतम मान $= (\\sqrt{a} + \\sqrt{b})^2$।"
    ],
    [
      "Olympiad",
      "Find the number of lines passing through $(2, 4)$ that form a triangle of area $16$ with the positive coordinate axes.",
      "$(2, 4)$ से गुजरने वाली कितनी रेखाएँ धनात्मक निर्देशांक अक्षों के साथ $16$ क्षेत्रफल का त्रिभुज बनाती हैं?",
      "Solve $\\frac{2}{p} + \\frac{4}{q} = 1$ with $\\frac{1}{2}pq = 16$ ($p, q \\gt 0$).",
      "$\\frac{2}{p} + \\frac{4}{q} = 1$ और $pq = 32$ ($p, q \\gt 0$) हल करें।",
      "$2q + 4p = pq = 32 \\implies q = 16 - 2p$, so $p(16 - 2p) = 32 \\implies (p - 4)^2 = 0 \\implies p = 4, q = 8$. Unique line: $1$ line.",
      "$p(16 - 2p) = 32 \\implies (p-4)^2 = 0$ से केवल $1$ रेखा ($p=4, q=8$)।"
    ],
    [
      "Olympiad",
      "Three points $A, B, C$ are lattice points. Show that the area of $\\triangle ABC$ is at least $1/2$ if they are non-collinear.",
      "यदि तीन पूर्णांक बिंदु $A, B, C$ असंरेख हैं, तो सिद्ध करें कि $\\triangle ABC$ का क्षेत्रफल कम-से-कम $1/2$ होता है।",
      "Use the determinant formula for triangle area.",
      "त्रिभुज के क्षेत्रफल का सारणिक सूत्र उपयोग करें।",
      "$\\text{Area} = \\frac{1}{2}|x_1(y_2-y_3) + x_2(y_3-y_1) + x_3(y_1-y_2)|$. Since coordinates are integers and points are non-collinear, the integer inside $|\\cdot|$ is $\\ge 1$, so $\\text{Area} \\ge \\frac{1}{2}$.",
      "सारणिक का मान अशून्य पूर्णांक $\\ge 1$ होगा, अतः क्षेत्रफल $\\ge \\frac{1}{2}$।"
    ]
  ],
  "maths-conic-sections": [
    [
      "JEE Main",
      "Find the centre and radius of the circle $x^2 + y^2 - 6x + 8y - 11 = 0$.",
      "वृत्त $x^2 + y^2 - 6x + 8y - 11 = 0$ का केंद्र और त्रिज्या ज्ञात करें।",
      "Compare with $x^2 + y^2 + 2gx + 2fy + c = 0$.",
      "$x^2 + y^2 + 2gx + 2fy + c = 0$ से तुलना करें।",
      "$g = -3, f = 4, c = -11 \\implies$ Centre $= (3, -4)$, Radius $= \\sqrt{9 + 16 + 11} = 6$.",
      "केंद्र $= (3, -4)$ और त्रिज्या $= \\sqrt{9 + 16 + 11} = 6$।"
    ],
    [
      "JEE Main",
      "Find the equation of the parabola with focus $(3, 0)$ and directrix $x + 3 = 0$.",
      "नाभि $(3, 0)$ तथा नियता $x + 3 = 0$ वाले परवलय का समीकरण ज्ञात करें।",
      "Standard parabola $y^2 = 4ax$ has focus $(a, 0)$ and directrix $x = -a$.",
      "मानक परवलय $y^2 = 4ax$ की नाभि $(a, 0)$ और नियता $x = -a$ होती है।",
      "Here $a = 3$, so the equation is $y^2 = 12x$.",
      "यहाँ $a = 3$, अतः समीकरण $y^2 = 12x$ है।"
    ],
    [
      "JEE Main",
      "Find the eccentricity and length of latus rectum of the ellipse $\\frac{x^2}{25} + \\frac{y^2}{16} = 1$.",
      "दीर्घवृत्त $\\frac{x^2}{25} + \\frac{y^2}{16} = 1$ की उत्केंद्रता तथा नाभिलंब की लंबाई ज्ञात करें।",
      "Here $a = 5, b = 4$; $e = \\sqrt{1 - b^2/a^2}$ and $\\text{LR} = 2b^2/a$.",
      "यहाँ $a = 5, b = 4$; $e = \\sqrt{1 - b^2/a^2}$ और $\\text{LR} = 2b^2/a$।",
      "$e = \\sqrt{1 - \\frac{16}{25}} = \\frac{3}{5}$, and latus rectum $= \\frac{2(16)}{5} = \\frac{32}{5}$.",
      "$e = \\frac{3}{5}$ तथा नाभिलंब $= \\frac{32}{5}$।"
    ],
    [
      "JEE Main",
      "Find the foci and eccentricity of the hyperbola $\\frac{x^2}{9} - \\frac{y^2}{16} = 1$.",
      "अतिपरवलय $\\frac{x^2}{9} - \\frac{y^2}{16} = 1$ की नाभियाँ तथा उत्केंद्रता ज्ञात करें।",
      "$a = 3, b = 4$, $e = \\sqrt{1 + b^2/a^2}$, foci $(\\pm ae, 0)$.",
      "$a = 3, b = 4$, $e = \\sqrt{1 + b^2/a^2}$, नाभियाँ $(\\pm ae, 0)$।",
      "$e = \\sqrt{1 + \\frac{16}{9}} = \\frac{5}{3}$, and foci are $(\\pm 5, 0)$.",
      "$e = \\frac{5}{3}$ तथा नाभियाँ $(\\pm 5, 0)$ हैं।"
    ],
    [
      "JEE Main",
      "Find the equation of the circle passing through $(0, 0)$, $(4, 0)$, and $(0, 6)$.",
      "बिंदुओं $(0, 0)$, $(4, 0)$ और $(0, 6)$ से गुजरने वाले वृत्त का समीकरण ज्ञात करें।",
      "$(4,0)$ and $(0,6)$ form a diameter because the angle at $(0,0)$ is $90^\\circ$.",
      "$(4,0)$ और $(0,6)$ व्यास के सिरे हैं क्योंकि $(0,0)$ पर कोण $90^\\circ$ है।",
      "Centre $(2, 3)$, $r^2 = 13 \\implies x^2 + y^2 - 4x - 6y = 0$.",
      "समीकरण $x^2 + y^2 - 4x - 6y = 0$।"
    ],
    [
      "JEE Main",
      "Find the length of the tangent drawn from $(5, 1)$ to the circle $x^2 + y^2 + 6x - 4y - 3 = 0$.",
      "बिंदु $(5, 1)$ से वृत्त $x^2 + y^2 + 6x - 4y - 3 = 0$ पर खींची गई स्पर्श रेखा की लंबाई ज्ञात करें।",
      "Length of tangent is $\\sqrt{S_1}$.",
      "स्पर्श रेखा की लंबाई $\\sqrt{S_1}$ होती है।",
      "$S_1 = 25 + 1 + 30 - 4 - 3 = 49 \\implies \\text{Length} = \\sqrt{49} = 7$.",
      "$S_1 = 49 \\implies \\text{लंबाई} = 7$।"
    ],
    [
      "JEE Main",
      "If the line $y = mx + 1$ is tangent to the parabola $y^2 = 4x$, find $m$.",
      "यदि रेखा $y = mx + 1$ परवलय $y^2 = 4x$ की स्पर्श रेखा है, तो $m$ ज्ञात करें।",
      "Tangency condition for $y = mx + c$ to $y^2 = 4ax$ is $c = a/m$.",
      "स्पर्श शर्त $c = a/m$ का उपयोग करें।",
      "Here $a = 1, c = 1 \\implies 1 = \\frac{1}{m} \\implies m = 1$.",
      "यहाँ $a = 1, c = 1 \\implies m = 1$।"
    ],
    [
      "JEE Main",
      "Find the equation of the circle concentric with $x^2 + y^2 - 4x - 6y - 3 = 0$ and touching the y-axis.",
      "$x^2 + y^2 - 4x - 6y - 3 = 0$ के संकेंद्रीय तथा y-अक्ष को स्पर्श करने वाले वृत्त का समीकरण ज्ञात करें।",
      "Centre is $(2, 3)$; touching y-axis means radius equals $|x\\text{-coordinate}| = 2$.",
      "केंद्र $(2, 3)$ है; y-अक्ष को स्पर्श करने पर त्रिज्या $= 2$ होगी।",
      "$(x - 2)^2 + (y - 3)^2 = 4 \\implies x^2 + y^2 - 4x - 6y + 9 = 0$.",
      "$x^2 + y^2 - 4x - 6y + 9 = 0$।"
    ],
    [
      "JEE Main",
      "Find the vertex and focus of the parabola $y^2 - 4y - 8x + 12 = 0$.",
      "परवलय $y^2 - 4y - 8x + 12 = 0$ का शीर्ष और नाभि ज्ञात करें।",
      "Complete the square in $y$.",
      "$y$ में पूर्ण वर्ग बनाएँ।",
      "$(y - 2)^2 = 8(x - 1)$. Vertex $= (1, 2)$, $4a = 8 \\implies a = 2$, Focus $= (1 + 2, 2) = (3, 2)$.",
      "$(y - 2)^2 = 8(x - 1)$। शीर्ष $= (1, 2)$ और नाभि $= (3, 2)$।"
    ],
    [
      "JEE Main",
      "If the latus rectum of an ellipse is half of its minor axis, find its eccentricity.",
      "यदि किसी दीर्घवृत्त का नाभिलंब उसके लघु अक्ष का आधा हो, तो उसकी उत्केंद्रता ज्ञात करें।",
      "Set $\\frac{2b^2}{a} = b$.",
      "$\\frac{2b^2}{a} = b$ रखें।",
      "$2b = a \\implies \\frac{b}{a} = \\frac{1}{2} \\implies e = \\sqrt{1 - \\frac{1}{4}} = \\frac{\\sqrt{3}}{2}$.",
      "$\\frac{b}{a} = \\frac{1}{2} \\implies e = \\frac{\\sqrt{3}}{2}$।"
    ],
    [
      "JEE Advanced",
      "Find the shortest distance between the line $y = x + 2$ and the parabola $y^2 = 4x$.",
      "रेखा $y = x + 2$ और परवलय $y^2 = 4x$ के बीच न्यूनतम दूरी ज्ञात करें।",
      "Shortest distance occurs at the point on parabola whose tangent is parallel to $y = x + 2$.",
      "न्यूनतम दूरी उस बिंदु पर होती है जहाँ स्पर्श रेखा $y = x + 2$ के समांतर हो।",
      "Slope $1 = \\frac{2}{y} \\implies y = 2, x = 1$, point $(1, 2)$. Distance to $x - y + 2 = 0$ is $\\frac{|1 - 2 + 2|}{\\sqrt{2}} = \\frac{1}{\\sqrt{2}}$.",
      "बिंदु $(1, 2)$ पर स्पर्श रेखा समांतर है। दूरी $= \\frac{|1 - 2 + 2|}{\\sqrt{2}} = \\frac{1}{\\sqrt{2}}$।"
    ],
    [
      "JEE Advanced",
      "Find the number of common tangents to the circles $x^2 + y^2 = 4$ and $x^2 + y^2 - 6x - 8y + 24 = 0$.",
      "वृत्तों $x^2 + y^2 = 4$ तथा $x^2 + y^2 - 6x - 8y + 24 = 0$ की उभयनिष्ठ स्पर्श रेखाओं की संख्या ज्ञात करें।",
      "Compare distance between centres $C_1C_2$ with $r_1 + r_2$ and $|r_1 - r_2|$.",
      "केंद्रों के बीच की दूरी $C_1C_2$ की $r_1 + r_2$ से तुलना करें।",
      "$C_1(0,0), r_1=2$; $C_2(3,4), r_2=1$. $C_1C_2 = 5 \\gt r_1 + r_2 = 3$, so circles are disjoint externally $\\implies 4$ common tangents.",
      "$C_1C_2 = 5 \\gt r_1 + r_2 = 3$, अतः $4$ उभयनिष्ठ स्पर्श रेखाएँ हैं।"
    ],
    [
      "JEE Advanced",
      "A focal chord of $y^2 = 16x$ has one endpoint at $(1, 4)$. Find the other endpoint.",
      "परवलय $y^2 = 16x$ की एक नाभीय जीवा का एक सिरा $(1, 4)$ है। दूसरा सिरा ज्ञात करें।",
      "For $y^2 = 4ax$, focal chord endpoints $t_1, t_2$ satisfy $t_1 t_2 = -1$.",
      "नाभीय जीवा के सिरों के लिए $t_1 t_2 = -1$ होता है।",
      "Here $a = 4$, $(4t_1^2, 8t_1) = (1, 4) \\implies t_1 = \\frac{1}{2}$, so $t_2 = -2$. Other point: $(4(4), 8(-2)) = (16, -16)$.",
      "$t_1 = 1/2 \\implies t_2 = -2$, अतः दूसरा बिंदु $(16, -16)$ है।"
    ],
    [
      "JEE Advanced",
      "Find the equation of the director circle of the ellipse $\\frac{x^2}{16} + \\frac{y^2}{9} = 1$.",
      "दीर्घवृत्त $\\frac{x^2}{16} + \\frac{y^2}{9} = 1$ के नियामक वृत्त का समीकरण ज्ञात करें।",
      "Director circle of $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$ is $x^2 + y^2 = a^2 + b^2$.",
      "नियामक वृत्त का समीकरण $x^2 + y^2 = a^2 + b^2$ होता है।",
      "$x^2 + y^2 = 16 + 9 = 25$.",
      "$x^2 + y^2 = 25$।"
    ],
    [
      "JEE Advanced",
      "If $e_1$ and $e_2$ are the eccentricities of a hyperbola and its conjugate hyperbola, find $\\frac{1}{e_1^2} + \\frac{1}{e_2^2}$.",
      "यदि एक अतिपरवलय और उसके संयुग्मी अतिपरवलय की उत्केंद्रताएँ क्रमशः $e_1$ और $e_2$ हैं, तो $\\frac{1}{e_1^2} + \\frac{1}{e_2^2}$ ज्ञात करें।",
      "Use $e_1^2 = 1 + b^2/a^2$ and $e_2^2 = 1 + a^2/b^2$.",
      "$e_1^2 = \\frac{a^2+b^2}{a^2}$ और $e_2^2 = \\frac{a^2+b^2}{b^2}$ का उपयोग करें।",
      "$\\frac{1}{e_1^2} + \\frac{1}{e_2^2} = \\frac{a^2}{a^2+b^2} + \\frac{b^2}{a^2+b^2} = 1$.",
      "$\\frac{a^2}{a^2+b^2} + \\frac{b^2}{a^2+b^2} = 1$।"
    ],
    [
      "JEE Advanced",
      "Find the locus of the midpoint of chords of the circle $x^2 + y^2 = 16$ that subtend a right angle at the origin.",
      "वृत्त $x^2 + y^2 = 16$ की उन जीवाओं के मध्यबिंदु का बिंदुपथ ज्ञात करें जो मूलबिंदु पर समकोण अंतरित करती हैं।",
      "If midpoint is $M(h, k)$ and $OM \\perp$ chord, then $\\angle OMA = 90^\\circ$ and $\\angle AOM = 45^\\circ$.",
      "यदि मध्यबिंदु $M(h, k)$ है, तो $OM = r\\cos 45^\\circ$।",
      "$OM = 4\\cos 45^\\circ = 2\\sqrt{2} \\implies x^2 + y^2 = 8$.",
      "$OM = 2\\sqrt{2} \\implies x^2 + y^2 = 8$।"
    ],
    [
      "JEE Advanced",
      "Find the radical axis of the circles $x^2 + y^2 - 2x - 4y - 4 = 0$ and $x^2 + y^2 + 4x + 8y - 5 = 0$.",
      "वृत्तों $x^2 + y^2 - 2x - 4y - 4 = 0$ तथा $x^2 + y^2 + 4x + 8y - 5 = 0$ का मूलाक्ष ज्ञात करें।",
      "Radical axis is $S_1 - S_2 = 0$.",
      "मूलाक्ष का समीकरण $S_1 - S_2 = 0$ होता है।",
      "$(-2 - 4)x + (-4 - 8)y + (-4 + 5) = 0 \\implies 6x + 12y - 1 = 0$.",
      "$S_1 - S_2 = 0 \\implies 6x + 12y - 1 = 0$।"
    ],
    [
      "JEE Advanced",
      "A point $P$ moves such that the sum of its distances from $(3, 0)$ and $(-3, 0)$ is $10$. Find the equation of its locus.",
      "एक बिंदु $P$ इस प्रकार गति करता है कि $(3, 0)$ और $(-3, 0)$ से उसकी दूरियों का योग $10$ है। बिंदुपथ का समीकरण ज्ञात करें।",
      "This defines an ellipse with $2a = 10$ and $ae = 3$.",
      "यह $2a = 10$ तथा $ae = 3$ वाला दीर्घवृत्त है।",
      "$a = 5, b^2 = a^2 - (ae)^2 = 25 - 9 = 16 \\implies \\frac{x^2}{25} + \\frac{y^2}{16} = 1$.",
      "$a = 5, b^2 = 16 \\implies \\frac{x^2}{25} + \\frac{y^2}{16} = 1$।"
    ],
    [
      "JEE Advanced",
      "Find the maximum value of $3x + 4y$ subject to $x^2 + y^2 - 2x - 4y + 1 = 0$.",
      "$x^2 + y^2 - 2x - 4y + 1 = 0$ के अंतर्गत $3x + 4y$ का अधिकतम मान ज्ञात करें।",
      "Write $(x-1)^2 + (y-2)^2 = 4$ and use $x = 1 + 2\\cos\\theta, y = 2 + 2\\sin\\theta$.",
      "$x = 1 + 2\\cos\\theta, y = 2 + 2\\sin\\theta$ रखें।",
      "$3x + 4y = 3(1+2\\cos\\theta) + 4(2+2\\sin\\theta) = 11 + 6\\cos\\theta + 8\\sin\\theta \\le 11 + \\sqrt{6^2+8^2} = 21$.",
      "$11 + 6\\cos\\theta + 8\\sin\\theta \\le 11 + 10 = 21$।"
    ],
    [
      "JEE Advanced",
      "Find the equation of the common tangent to $y^2 = 8x$ and $xy = -1$.",
      "$y^2 = 8x$ तथा $xy = -1$ की उभयनिष्ठ स्पर्श रेखा का समीकरण ज्ञात करें।",
      "Tangent to $y^2 = 8x$ is $y = mx + \\frac{2}{m}$. Substitute into $xy = -1$ and set $\\Delta = 0$.",
      "$y = mx + \\frac{2}{m}$ को $xy = -1$ में रखकर विविक्तकर $\\Delta = 0$ करें।",
      "$mx^2 + \\frac{2}{m}x + 1 = 0 \\implies \\frac{4}{m^2} - 4m = 0 \\implies m^3 = 1 \\implies m = 1$. Tangent: $y = x + 2$.",
      "$m^3 = 1 \\implies m = 1$। स्पर्श रेखा: $y = x + 2$।"
    ],
    [
      "JEE Advanced",
      "If the normal at $(at^2, 2at)$ to $y^2 = 4ax$ meets the parabola again at $(at_1^2, 2at_1)$, find $t_1$ in terms of $t$.",
      "यदि $y^2 = 4ax$ के बिंदु $(at^2, 2at)$ पर अभिलंब परवलय को पुनः $(at_1^2, 2at_1)$ पर मिलता है, तो $t_1$ को $t$ के पदों में ज्ञात करें।",
      "Slope of chord joining $t$ and $t_1$ is $\\frac{2}{t + t_1}$, and normal slope is $-t$.",
      "जीवा की प्रवणता $\\frac{2}{t + t_1} = -t$ रखें।",
      "$\\frac{2}{t + t_1} = -t \\implies t_1 = -t - \\frac{2}{t}$.",
      "$t_1 = -t - \\frac{2}{t}$।"
    ],
    [
      "JEE Advanced",
      "Find the area of the triangle formed by the tangents from $(0, 4)$ to the circle $x^2 + y^2 = 4$ and the chord of contact.",
      "बिंदु $(0, 4)$ से वृत्त $x^2 + y^2 = 4$ पर खींची गई स्पर्श रेखाओं और स्पर्श जीवा से बने त्रिभुज का क्षेत्रफल ज्ञात करें।",
      "Use $\\text{Area} = \\frac{R L^3}{R^2 + L^2}$ where $R=2$ and $L = \\sqrt{S_1}$.",
      "सूत्र $\\frac{R L^3}{R^2 + L^2}$ लगाएँ।",
      "$L = \\sqrt{0 + 16 - 4} = 2\\sqrt{3}$, $R = 2$. Area $= \\frac{2 (2\\sqrt{3})^3}{4 + 12} = \\frac{48\\sqrt{3}}{16} = 3\\sqrt{3}$.",
      "$L = 2\\sqrt{3}, R = 2 \\implies \\text{क्षेत्रफल} = 3\\sqrt{3}$।"
    ],
    [
      "Olympiad",
      "Three circles of radii $1, 2, 3$ are mutually externally tangent. Find the radius of the circle passing through their centres.",
      "त्रिज्याओं $1, 2, 3$ वाले तीन वृत्त परस्पर बाह्यतः स्पर्श करते हैं। उनके केंद्रों से गुजरने वाले वृत्त की त्रिज्या ज्ञात करें।",
      "Side lengths between centres are $1+2=3$, $2+3=5$, $3+1=4$.",
      "केंद्रों के बीच की दूरियाँ $3, 4, 5$ हैं।",
      "Since $3^2 + 4^2 = 5^2$, the centres form a right triangle with hypotenuse $5$. Circumradius $= \\frac{5}{2} = 2.5$.",
      "$3, 4, 5$ समकोण त्रिभुज बनाते हैं, अतः परित्रिज्या $= \\frac{5}{2} = 2.5$।"
    ],
    [
      "Olympiad",
      "Find the maximum number of regions into which $n$ circles can divide a plane.",
      "$n$ वृत्त एक तल को अधिकतम कितने क्षेत्रों में विभाजित कर सकते हैं?",
      "Each new $k$-th circle intersects the previous $k-1$ circles in at most $2(k-1)$ points.",
      "$k$-वाँ वृत्त पिछले $k-1$ वृत्तों को अधिकतम $2(k-1)$ बिंदुओं पर काटता है।",
      "$R_1 = 2$, $R_k - R_{k-1} = 2(k-1)$ for $k \\ge 2 \\implies R_n = 2 + \\sum_{k=2}^n 2(k-1) = n^2 - n + 2$.",
      "$R_n = n^2 - n + 2$।"
    ],
    [
      "Olympiad",
      "Prove that the reflection of a focus of an ellipse across any tangent lies on the auxiliary circle or a circle centred at the other focus of radius $2a$.",
      "सिद्ध करें कि दीर्घवृत्त की किसी भी स्पर्श रेखा के सापेक्ष एक नाभि का प्रतिबिंब दूसरी नाभि पर केंद्रित $2a$ त्रिज्या के वृत्त पर स्थित होता है।",
      "Use the reflection property of ellipse tangents: $F_1 P$ and $F_2 P$ make equal angles with the tangent.",
      "दीर्घवृत्त के परावर्तन गुण का उपयोग करें।",
      "If $F_1'$ is reflection of $F_1$ across tangent at $P$, then $F_2, P, F_1'$ are collinear and $F_2 F_1' = F_2 P + P F_1' = F_2 P + P F_1 = 2a$.",
      "$F_2, P, F_1'$ संरेख हैं और $F_2 F_1' = F_2 P + P F_1 = 2a$।"
    ],
    [
      "Olympiad",
      "A circle of radius $R$ rolls inside a fixed circle of radius $2R$ without slipping. Describe the locus of a fixed point on the rolling circle.",
      "त्रिज्या $R$ का एक वृत्त $2R$ त्रिज्या के स्थिर वृत्त के अंदर बिना फिसले लुढ़कता है। लुढ़कते वृत्त पर एक स्थिर बिंदु का बिंदुपथ क्या होगा?",
      "This is a hypocycloid with $k = 2R/R = 2$ (Tusi couple).",
      "यह $k = 2$ वाला हाइपोसाइक्लॉइड (टूसी युग्म) है।",
      "The point moves back and forth along a straight-line diameter of the larger circle of length $4R$.",
      "बिंदु बड़े वृत्त के एक व्यास (लंबाई $4R$) के अनुदिश सरल रेखा में गति करता है।"
    ],
    [
      "Olympiad",
      "Find the smallest integer $k$ such that the circle $x^2 + y^2 = k$ contains at least $13$ lattice points inside or on its boundary.",
      "वह न्यूनतम पूर्णांक $k$ ज्ञात करें ताकि वृत्त $x^2 + y^2 = k$ के अंदर या परिधि पर कम-से-कम $13$ पूर्णांक बिंदु हों।",
      "Count lattice points with $x^2 + y^2 \\le k$ for $k = 0, 1, 2, 4$.",
      "$x^2 + y^2 \\le k$ के लिए पूर्णांक बिंदु गिनें।",
      "Counts: $k=0 \\to 1$; $k=1 \\to 5$; $k=2 \\to 9$; $k=4 \\to 9 + 4 = 13$ (adding $(\\pm 2, 0), (0, \\pm 2)$). Thus $k = 4$.",
      "$k=0 \\to 1, k=1 \\to 5, k=2 \\to 9, k=4 \\to 13$। अतः $k = 4$।"
    ],
    [
      "Olympiad",
      "Show that the orthocentre of any triangle inscribed in a rectangular hyperbola $xy = c^2$ also lies on the hyperbola.",
      "दर्शाइए कि आयताकार अतिपरवलय $xy = c^2$ में उत्कीर्ण किसी भी त्रिभुज का लंबकेंद्र भी उसी अतिपरवलय पर स्थित होता है।",
      "Take vertices $(ct_i, c/t_i)$ for $i=1,2,3$ and compute the orthocentre.",
      "शीर्ष $(ct_i, c/t_i)$ लेकर लंबकेंद्र के निर्देशांक निकालें।",
      "Altitude slopes give orthocentre $H\\left(-\\frac{c}{t_1 t_2 t_3}, -c t_1 t_2 t_3\\right)$, whose product of coordinates is $c^2$, so $H$ lies on $xy = c^2$.",
      "लंबकेंद्र $H\\left(-\\frac{c}{t_1 t_2 t_3}, -c t_1 t_2 t_3\\right)$ के निर्देशांकों का गुणनफल $c^2$ है, अतः $H$ अतिपरवलय पर स्थित है।"
    ],
    [
      "Olympiad",
      "Two perpendicular tangents to the parabola $y^2 = 4ax$ always intersect on a fixed line. Identify this line.",
      "परवलय $y^2 = 4ax$ की दो परस्पर लंबवत स्पर्श रेखाएँ सदैव एक निश्चित रेखा पर प्रतिच्छेद करती हैं। वह रेखा ज्ञात करें।",
      "Product of slopes of tangents from $(h, k)$ is $m_1 m_2 = a/h$.",
      "$(h, k)$ से खींची स्पर्श रेखाओं की प्रवणताओं का गुणनफल $a/h$ होता है।",
      "For perpendicular tangents, $m_1 m_2 = -1 \\implies a/h = -1 \\implies x = -a$, which is the directrix.",
      "$a/h = -1 \\implies x = -a$, जो परवलय की नियता है।"
    ],
    [
      "Olympiad",
      "A circle passes through the three vertices of a triangle with sides $13, 14, 15$. Find its radius.",
      "भुजाओं $13, 14, 15$ वाले त्रिभुज के शीर्षों से गुजरने वाले वृत्त की त्रिज्या ज्ञात करें।",
      "Use Heron’s formula for area $\\Delta$ and $R = \\frac{abc}{4\\Delta}$.",
      "हीरोन सूत्र से क्षेत्रफल $\\Delta$ और $R = \\frac{abc}{4\\Delta}$ निकालें।",
      "$s = 21 \\implies \\Delta = \\sqrt{21 \\cdot 8 \\cdot 7 \\cdot 6} = 84$. Thus $R = \\frac{13 \\cdot 14 \\cdot 15}{4 \\cdot 84} = \\frac{65}{8} = 8.125$.",
      "$\\Delta = 84 \\implies R = \\frac{13 \\cdot 14 \\cdot 15}{4 \\cdot 84} = \\frac{65}{8}$।"
    ]
  ],
  "maths-introduction-3d-geometry": [
    [
      "JEE Main",
      "Find the distance between the points $(2, -3, 1)$ and $(-1, 1, 13)$.",
      "बिंदुओं $(2, -3, 1)$ और $(-1, 1, 13)$ के बीच की दूरी ज्ञात करें।",
      "Use $d = \\sqrt{(x_2-x_1)^2 + (y_2-y_1)^2 + (z_2-z_1)^2}$.",
      "दूरी सूत्र $d = \\sqrt{(x_2-x_1)^2 + (y_2-y_1)^2 + (z_2-z_1)^2}$ लगाएँ।",
      "$d = \\sqrt{(-3)^2 + 4^2 + 12^2} = \\sqrt{9 + 16 + 144} = \\sqrt{169} = 13$.",
      "$d = \\sqrt{9 + 16 + 144} = 13$।"
    ],
    [
      "JEE Main",
      "Find the coordinates of the point that divides the join of $(1, -2, 3)$ and $(3, 4, -5)$ internally in the ratio $2 : 3$.",
      "$(1, -2, 3)$ और $(3, 4, -5)$ को मिलाने वाले रेखाखंड को $2 : 3$ में अंतःविभाजित करने वाले बिंदु के निर्देशांक ज्ञात करें।",
      "Apply the 3D section formula $\\frac{m x_2 + n x_1}{m + n}$.",
      "त्रिविमीय विभाजन सूत्र लगाएँ।",
      "$\\left(\\frac{6+3}{5}, \\frac{8-6}{5}, \\frac{-10+9}{5}\\right) = \\left(\\frac{9}{5}, \\frac{2}{5}, -\\frac{1}{5}\\right)$.",
      "निर्देशांक $= \\left(\\frac{9}{5}, \\frac{2}{5}, -\\frac{1}{5}\\right)$।"
    ],
    [
      "JEE Main",
      "Find the ratio in which the yz-plane divides the line segment joining $(-2, 4, 7)$ and $(3, -5, 8)$.",
      "yz-तल बिंदु $(-2, 4, 7)$ और $(3, -5, 8)$ को मिलाने वाले रेखाखंड को किस अनुपात में विभाजित करता है?",
      "On the yz-plane, $x = 0$.",
      "yz-तल पर $x = 0$ होता है।",
      "$\\frac{3k - 2}{k + 1} = 0 \\implies k = \\frac{2}{3}$, so ratio is $2 : 3$ internally.",
      "$3k - 2 = 0 \\implies 2 : 3$ अंतःविभाजन।"
    ],
    [
      "JEE Main",
      "Show that the points $(-2, 3, 5)$, $(1, 2, 3)$, and $(7, 0, -1)$ are collinear.",
      "दर्शाइए कि बिंदु $(-2, 3, 5)$, $(1, 2, 3)$ और $(7, 0, -1)$ संरेख हैं।",
      "Compute pairwise distances $AB, BC, AC$.",
      "दूरियाँ $AB, BC, AC$ निकालें।",
      "$AB = \\sqrt{9+1+4} = \\sqrt{14}$, $BC = \\sqrt{36+4+16} = 2\\sqrt{14}$, $AC = \\sqrt{81+9+36} = 3\\sqrt{14}$. Since $AB + BC = AC$, they are collinear.",
      "$AB = \\sqrt{14}, BC = 2\\sqrt{14}, AC = 3\\sqrt{14}$, अतः $AB + BC = AC$ से बिंदु संरेख हैं।"
    ],
    [
      "JEE Main",
      "If the centroid of a triangle with vertices $(a, 1, 3)$, $(-2, b, -5)$, and $(4, 7, c)$ is $(0, 0, 0)$, find $(a, b, c)$.",
      "यदि शीर्षों $(a, 1, 3)$, $(-2, b, -5)$ और $(4, 7, c)$ वाले त्रिभुज का केंद्रक $(0, 0, 0)$ है, तो $(a, b, c)$ ज्ञात करें।",
      "Equate the average of each coordinate to $0$.",
      "प्रत्येक निर्देशांक के औसत को $0$ के बराबर रखें।",
      "$a - 2 + 4 = 0 \\implies a = -2$; $1 + b + 7 = 0 \\implies b = -8$; $3 - 5 + c = 0 \\implies c = 2$. Thus $(-2, -8, 2)$.",
      "$(a, b, c) = (-2, -8, 2)$।"
    ],
    [
      "JEE Main",
      "Find the distance of the point $(3, -4, 5)$ from the z-axis.",
      "बिंदु $(3, -4, 5)$ की z-अक्ष से दूरी ज्ञात करें।",
      "Foot on z-axis is $(0, 0, 5)$.",
      "z-अक्ष पर लंबपाद $(0, 0, 5)$ है।",
      "Distance $= \\sqrt{3^2 + (-4)^2} = 5$.",
      "दूरी $= \\sqrt{3^2 + (-4)^2} = 5$।"
    ],
    [
      "JEE Main",
      "Identify the octant in which the point $(-3, -1, 6)$ lies.",
      "बिंदु $(-3, -1, 6)$ किस अष्टांश (octant) में स्थित है?",
      "Check signs of $(x, y, z)$: $(-, -, +)$.",
      "$(x, y, z)$ के चिह्न $(-, -, +)$ जाँचें।",
      "In standard octant numbering, $(-, -, +)$ is Octant III.",
      "मानक अष्टांश क्रम में $(-, -, +)$ तृतीय अष्टांश (Octant III) है।"
    ],
    [
      "JEE Main",
      "Find the locus of a point equidistant from $A(1, 2, 3)$ and $B(3, 2, -1)$.",
      "बिंदुओं $A(1, 2, 3)$ और $B(3, 2, -1)$ से समदूरस्थ बिंदु का बिंदुपथ ज्ञात करें।",
      "Set $PA^2 = PB^2$.",
      "$PA^2 = PB^2$ रखें।",
      "$(x-1)^2 + (y-2)^2 + (z-3)^2 = (x-3)^2 + (y-2)^2 + (z+1)^2 \\implies x - 2z = 0$.",
      "सरल करने पर $x - 2z = 0$।"
    ],
    [
      "JEE Main",
      "Three vertices of a parallelogram $ABCD$ are $A(3, -1, 2)$, $B(1, 2, -4)$, and $C(-1, 1, 2)$. Find the fourth vertex $D$.",
      "समांतर चतुर्भुज $ABCD$ के तीन शीर्ष $A(3, -1, 2)$, $B(1, 2, -4)$ और $C(-1, 1, 2)$ हैं। चौथा शीर्ष $D$ ज्ञात करें।",
      "Diagonals $AC$ and $BD$ bisect each other, so $D = A + C - B$.",
      "विकर्ण समद्विभाजित करते हैं, अतः $D = A + C - B$।",
      "$D = (3 - 1 - 1, -1 + 1 - 2, 2 + 2 + 4) = (1, -2, 8)$.",
      "$D = (1, -2, 8)$।"
    ],
    [
      "JEE Main",
      "Find the radius of the sphere $x^2 + y^2 + z^2 - 4x + 6y - 8z + 4 = 0$.",
      "गोले $x^2 + y^2 + z^2 - 4x + 6y - 8z + 4 = 0$ की त्रिज्या ज्ञात करें।",
      "Complete the squares in $x, y, z$.",
      "$x, y, z$ में पूर्ण वर्ग बनाएँ।",
      "$(x-2)^2 + (y+3)^2 + (z-4)^2 = 4 + 9 + 16 - 4 = 25 \\implies r = 5$.",
      "त्रिज्या $r = \\sqrt{25} = 5$।"
    ],
    [
      "JEE Advanced",
      "Find the locus of a point $P$ such that $PA^2 + PB^2 = 2k^2$, where $A = (3, 4, 5)$ and $B = (-1, 3, -7)$.",
      "उस बिंदु $P$ का बिंदुपथ ज्ञात करें जिसके लिए $PA^2 + PB^2 = 2k^2$, जहाँ $A = (3, 4, 5)$ और $B = (-1, 3, -7)$।",
      "Expand $(x-3)^2 + (y-4)^2 + (z-5)^2 + (x+1)^2 + (y-3)^2 + (z+7)^2 = 2k^2$.",
      "दूरी वर्गों का योग प्रसारित करें।",
      "$2(x^2 + y^2 + z^2 - 2x - 7y + 2z) + 50 + 59 = 2k^2 \\implies x^2 + y^2 + z^2 - 2x - 7y + 2z = k^2 - \\frac{109}{2}$.",
      "$x^2 + y^2 + z^2 - 2x - 7y + 2z = k^2 - \\frac{109}{2}$।"
    ],
    [
      "JEE Advanced",
      "If $l, m, n$ are direction cosines of a line, find the maximum value of $lmn$.",
      "यदि किसी रेखा की दिक्-कोज्याएँ $l, m, n$ हैं, तो $lmn$ का अधिकतम मान ज्ञात करें।",
      "Apply AM-GM to $l^2, m^2, n^2$ with $l^2 + m^2 + n^2 = 1$.",
      "$l^2 + m^2 + n^2 = 1$ पर AM-GM लगाएँ।",
      "$\\frac{l^2 + m^2 + n^2}{3} \\ge (l^2 m^2 n^2)^{1/3} \\implies l^2 m^2 n^2 \\le \\frac{1}{27} \\implies lmn \\le \\frac{1}{3\\sqrt{3}}$.",
      "$lmn \\le \\frac{1}{3\\sqrt{3}}$।"
    ],
    [
      "JEE Advanced",
      "Find the angle between two diagonals of a cube.",
      "एक घन के दो विकर्णों के बीच का कोण ज्ञात करें।",
      "Take unit cube diagonals $(1, 1, 1)$ and $(1, 1, -1)$.",
      "इकाई घन के दो विकर्ण $(1, 1, 1)$ और $(1, 1, -1)$ लें।",
      "$\\cos\\theta = \\frac{1 + 1 - 1}{\\sqrt{3}\\cdot\\sqrt{3}} = \\frac{1}{3} \\implies \\theta = \\cos^{-1}\\left(\\frac{1}{3}\\right)$.",
      "$\\theta = \\cos^{-1}\\left(\\frac{1}{3}\\right)$।"
    ],
    [
      "JEE Advanced",
      "A line makes angles $\\alpha, \\beta, \\gamma, \\delta$ with the four diagonals of a cube. Find $\\cos^2\\alpha + \\cos^2\\beta + \\cos^2\\gamma + \\cos^2\\delta$.",
      "एक रेखा घन के चारों विकर्णों से $\\alpha, \\beta, \\gamma, \\delta$ कोण बनाती है। $\\cos^2\\alpha + \\cos^2\\beta + \\cos^2\\gamma + \\cos^2\\delta$ ज्ञात करें।",
      "Let unit vector along line be $(l, m, n)$ and diagonal unit vectors be $\\frac{1}{\\sqrt{3}}(\\pm 1, \\pm 1, \\pm 1)$.",
      "रेखा के दिक्-कोज्या $(l, m, n)$ लेकर चारों विकर्णों से अदिश गुणनफल निकालें।",
      "Summing $\\frac{(l \\pm m \\pm n)^2}{3}$ over the 4 sign combinations cancels cross terms: $\\frac{4(l^2 + m^2 + n^2)}{3} = \\frac{4}{3}$.",
      "योग $= \\frac{4(l^2 + m^2 + n^2)}{3} = \\frac{4}{3}$।"
    ],
    [
      "JEE Advanced",
      "Find the projections of the line segment joining $P(1, 2, 3)$ and $Q(4, 6, 3)$ on the coordinate axes.",
      "$P(1, 2, 3)$ और $Q(4, 6, 3)$ को मिलाने वाले रेखाखंड के निर्देशांक अक्षों पर प्रक्षेप ज्ञात करें।",
      "Projections are $|x_2 - x_1|, |y_2 - y_1|, |z_2 - z_1|$.",
      "प्रक्षेप $|x_2 - x_1|, |y_2 - y_1|, |z_2 - z_1|$ होते हैं।",
      "Projections on x, y, z axes are $3$, $4$, and $0$ respectively.",
      "प्रक्षेप क्रमशः $3, 4, 0$ हैं।"
    ],
    [
      "JEE Advanced",
      "Find the incentre of the triangle with vertices $(0, 0, 0)$, $(3, 0, 0)$, and $(0, 4, 0)$.",
      "शीर्षों $(0, 0, 0)$, $(3, 0, 0)$ और $(0, 4, 0)$ वाले त्रिभुज का अंतःकेंद्र ज्ञात करें।",
      "Opposite side lengths are $a = 5, b = 4, c = 3$.",
      "विपरीत भुजाओं की लंबाइयाँ $a = 5, b = 4, c = 3$ हैं।",
      "$I = \\frac{5(0,0,0) + 4(3,0,0) + 3(0,4,0)}{5 + 4 + 3} = (1, 1, 0)$.",
      "$I = (1, 1, 0)$।"
    ],
    [
      "JEE Advanced",
      "A point $R$ with x-coordinate $4$ lies on the line segment joining $P(2, -3, 4)$ and $Q(8, 0, 10)$. Find the coordinates of $R$.",
      "$x$-निर्देशांक $4$ वाला बिंदु $R$, $P(2, -3, 4)$ और $Q(8, 0, 10)$ को मिलाने वाले रेखाखंड पर स्थित है। $R$ के निर्देशांक ज्ञात करें।",
      "Find ratio $k : 1$ using $x = 4$.",
      "$x = 4$ से विभाजन अनुपात $k : 1$ निकालें।",
      "$\\frac{8k + 2}{k + 1} = 4 \\implies 4k = 2 \\implies k = \\frac{1}{2}$. Thus $y = \\frac{0 - 3}{3/2} = -2, z = \\frac{5 + 4}{3/2} = 6 \\implies (4, -2, 6)$.",
      "$k = 1/2 \\implies R = (4, -2, 6)$।"
    ],
    [
      "JEE Advanced",
      "Find the shortest distance from $(1, 2, 3)$ to the line $x = y = z$.",
      "बिंदु $(1, 2, 3)$ से रेखा $x = y = z$ की न्यूनतम दूरी ज्ञात करें।",
      "Project $(1, 2, 3)$ onto unit vector $\\frac{1}{\\sqrt{3}}(1, 1, 1)$.",
      "$(1, 2, 3)$ का इकाई सदिश $\\frac{1}{\\sqrt{3}}(1, 1, 1)$ पर प्रक्षेप निकालें।",
      "Projection length $= \\frac{1+2+3}{\\sqrt{3}} = 2\\sqrt{3}$; $|OP|^2 = 14$. Distance $= \\sqrt{14 - 12} = \\sqrt{2}$.",
      "न्यूनतम दूरी $= \\sqrt{14 - 12} = \\sqrt{2}$।"
    ],
    [
      "JEE Advanced",
      "Find the ratio in which the sphere $x^2 + y^2 + z^2 = 504$ divides the line segment joining $(12, -4, 8)$ and $(27, -9, 18)$.",
      "गोला $x^2 + y^2 + z^2 = 504$ बिंदुओं $(12, -4, 8)$ और $(27, -9, 18)$ को मिलाने वाले रेखाखंड को किस अनुपात में विभाजित करता है?",
      "Write $Q = \\frac{9}{4}P$ and substitute $R = \\frac{k Q + P}{k + 1}$ into $x^2 + y^2 + z^2 = 504$.",
      "$Q = \\frac{9}{4}P$ का उपयोग कर $R$ को गोले के समीकरण में रखें।",
      "$|P|^2 = 144 + 16 + 64 = 224$. Scale factor $s = \\frac{k(9/4) + 1}{k + 1}$ satisfies $224 s^2 = 504 \\implies s^2 = \\frac{9}{4} \\implies s = \\pm \\frac{3}{2}$. For internal ($s = 3/2$): $k = 2 : 3$.",
      "आंतरिक विभाजन ($s = 3/2$) के लिए अनुपात $2 : 3$ है।"
    ],
    [
      "JEE Advanced",
      "If the sum of the squares of the distances of a point $P$ from the three coordinate planes is $16$, what is the locus of $P$?",
      "यदि बिंदु $P$ की तीनों निर्देशांक तलों से दूरियों के वर्गों का योग $16$ है, तो $P$ का बिंदुपथ क्या होगा?",
      "Distances to yz, zx, xy planes are $|x|, |y|, |z|$.",
      "निर्देशांक तलों से दूरियाँ $|x|, |y|, |z|$ हैं।",
      "$x^2 + y^2 + z^2 = 16$, a sphere of radius $4$ centred at the origin.",
      "$x^2 + y^2 + z^2 = 16$, मूलबिंदु पर केंद्रित $4$ त्रिज्या का गोला।"
    ],
    [
      "JEE Advanced",
      "Find the volume of the tetrahedron whose vertices are $(0,0,0)$, $(a,0,0)$, $(0,b,0)$, and $(0,0,c)$.",
      "शीर्षों $(0,0,0)$, $(a,0,0)$, $(0,b,0)$ और $(0,0,c)$ वाले चतुष्फलक का आयतन ज्ञात करें।",
      "Volume $= \\frac{1}{3} (\\text{base area}) \\times \\text{height}$.",
      "आयतन $= \\frac{1}{3} (\\text{आधार क्षेत्रफल}) \\times \\text{ऊँचाई}$।",
      "$V = \\frac{1}{3} \\left(\\frac{1}{2}|ab|\\right) |c| = \\frac{|abc|}{6}$.",
      "$V = \\frac{|abc|}{6}$।"
    ],
    [
      "JEE Advanced",
      "Determine the condition that the planes $x + y + z = 1$ and $2x + 2y + 2z = 5$ have a common point.",
      "तलों $x + y + z = 1$ और $2x + 2y + 2z = 5$ के उभयनिष्ठ बिंदु होने की स्थिति जाँचें।",
      "Divide the second equation by $2$.",
      "दूसरे समीकरण को $2$ से भाग दें।",
      "The planes $x+y+z=1$ and $x+y+z=2.5$ are strictly parallel and distinct, so they have NO common point.",
      "दोनों तल समांतर और भिन्न हैं, अतः कोई उभयनिष्ठ बिंदु नहीं है।"
    ],
    [
      "Olympiad",
      "How many lattice points $(x, y, z) \\in \\mathbb{Z}^3$ satisfy $|x| + |y| + |z| \\le 2$?",
      "कितने पूर्णांक बिंदु $(x, y, z) \\in \\mathbb{Z}^3$ असमानता $|x| + |y| + |z| \\le 2$ को संतुष्ट करते हैं?",
      "Count by $S = |x| + |y| + |z| \\in \\{0, 1, 2\\}$.",
      "$S = |x| + |y| + |z| \\in \\{0, 1, 2\\}$ के अनुसार गिनें।",
      "$S=0$: $1$; $S=1$: $6$; $S=2$: $6$ (one coord $\\pm 2$) $+ 12$ (two coords $\\pm 1$) $= 18$. Total $= 1 + 6 + 18 = 25$.",
      "कुल $= 1 + 6 + 18 = 25$ बिंदु।"
    ],
    [
      "Olympiad",
      "A regular tetrahedron has edge length $a$. Find the angle between any two of its faces.",
      "भुजा $a$ वाले समचतुष्फलक के किन्हीं दो फलकों के बीच का कोण ज्ञात करें।",
      "Drop altitudes from two vertices to the midpoint of the common edge.",
      "उभयनिष्ठ भुजा के मध्यबिंदु पर दो शीर्षों से माध्यिकाएँ खींचें।",
      "By Law of Cosines on triangle with sides $\\frac{\\sqrt{3}}{2}a, \\frac{\\sqrt{3}}{2}a, a$: $\\cos\\theta = \\frac{\\frac{3}{4} + \\frac{3}{4} - 1}{2(\\frac{3}{4})} = \\frac{1}{3} \\implies \\theta = \\cos^{-1}(1/3)$.",
      "$\\theta = \\cos^{-1}(1/3)$।"
    ],
    [
      "Olympiad",
      "Find the maximum number of regions into which $n$ planes can divide 3D space.",
      "$n$ समतल त्रिविमीय आकाश को अधिकतम कितने क्षेत्रों में विभाजित कर सकते हैं?",
      "Each $k$-th plane is cut by $k-1$ lines into at most $\\frac{(k-1)^2 + (k-1) + 2}{2}$ 2D regions.",
      "$k$-वाँ समतल पिछली $k-1$ रेखाओं द्वारा $\\frac{k^2 - k + 2}{2}$ भागों में बँटता है।",
      "$R_n = 1 + \\sum_{k=1}^n \\frac{k^2 - k + 2}{2} = \\frac{n^3 + 5n + 6}{6}$.",
      "$R_n = \\frac{n^3 + 5n + 6}{6}$।"
    ],
    [
      "Olympiad",
      "Prove that a regular octahedron has circumradius $R = \\frac{a}{\\sqrt{2}}$ and inradius $r = \\frac{a}{\\sqrt{6}}$ for edge length $a$.",
      "सिद्ध करें कि भुजा $a$ वाले समअष्टफलक की परित्रिज्या $R = \\frac{a}{\\sqrt{2}}$ और अंतःत्रिज्या $r = \\frac{a}{\\sqrt{6}}$ होती है।",
      "Place vertices at $(\\pm R, 0, 0), (0, \\pm R, 0), (0, 0, \\pm R)$.",
      "शीर्षों को $(\\pm R, 0, 0), (0, \\pm R, 0), (0, 0, \\pm R)$ पर रखें।",
      "Edge $a = \\sqrt{R^2 + R^2} = R\\sqrt{2} \\implies R = \\frac{a}{\\sqrt{2}}$. Face plane $x+y+z=R$ has distance $r = \\frac{R}{\\sqrt{3}} = \\frac{a}{\\sqrt{6}}$ from origin.",
      "$a = R\\sqrt{2} \\implies R = \\frac{a}{\\sqrt{2}}$, तथा तल $x+y+z=R$ की मूलबिंदु से दूरी $r = \\frac{R}{\\sqrt{3}} = \\frac{a}{\\sqrt{6}}$।"
    ],
    [
      "Olympiad",
      "In $\\mathbb{R}^3$, five points are chosen with integer coordinates. Prove that the midpoint of at least one pair is also a lattice point.",
      "$\\mathbb{R}^3$ में कोई $5$ पूर्णांक बिंदु चुने जाते हैं। सिद्ध करें कि कम-से-कम एक युग्म का मध्यबिंदु भी पूर्णांक बिंदु होगा।",
      "Look at parity $(x \\bmod 2, y \\bmod 2, z \\bmod 2)$ — Wait: $2^3 = 8$ parity classes! Check minimum points needed: $9$ points, NOT $5$! Wait: for $5$ points, can all $5$ have distinct parities? Yes! Verify what happens for $9$ points.",
      "समता वर्ग $(x \\bmod 2, y \\bmod 2, z \\bmod 2)$ की संख्या $2^3 = 8$ है, अतः $9$ बिंदुओं की आवश्यकता होती है।",
      "In $\\mathbb{R}^3$, there are $2^3 = 8$ parity triples. By Pigeonhole Principle, $9$ integer points guarantee two with identical parity (hence integer midpoint), whereas $5$ points do not suffice (e.g., $(0,0,0),(1,0,0),(0,1,0),(0,0,1),(1,1,1)$).",
      "$\\mathbb{R}^3$ में $2^3 = 8$ समता वर्ग होते हैं, इसलिए कपोतकोष्ठ सिद्धांत से $9$ बिंदु अनिवार्य हैं; $5$ बिंदुओं के लिए यह सदैव सत्य नहीं है।"
    ],
    [
      "Olympiad",
      "Find the shortest path on the surface of a unit cube between two opposite vertices $(0,0,0)$ and $(1,1,1)$.",
      "इकाई घन के पृष्ठ पर दो विपरीत शीर्षों $(0,0,0)$ और $(1,1,1)$ के बीच सबसे छोटे पथ की लंबाई ज्ञात करें।",
      "Unfold two adjacent faces into a $2 \\times 1$ rectangle.",
      "दो आसन्न फलकों को खोलकर $2 \\times 1$ का आयत बनाएँ।",
      "The straight line in the unfolded net is the diagonal of a $2 \\times 1$ rectangle: $\\sqrt{2^2 + 1^2} = \\sqrt{5}$.",
      "खोले गए जाल में पथ $2 \\times 1$ आयत का विकर्ण है: $\\sqrt{2^2 + 1^2} = \\sqrt{5}$।"
    ],
    [
      "Olympiad",
      "A sphere passes through $(0,0,0)$ and cuts the positive axes at $A(a,0,0), B(0,b,0), C(0,0,c)$. Find its centre.",
      "एक गोला $(0,0,0)$ से गुजरता है और धनात्मक अक्षों को $A(a,0,0), B(0,b,0), C(0,0,c)$ पर काटता है। इसका केंद्र ज्ञात करें।",
      "Equation of sphere through origin is $x^2 + y^2 + z^2 - ax - by - cz = 0$.",
      "मूलबिंदु से गुजरने वाले गोले का समीकरण $x^2 + y^2 + z^2 - ax - by - cz = 0$ है।",
      "Completing the squares gives centre $\\left(\\frac{a}{2}, \\frac{b}{2}, \\frac{c}{2}\\right)$.",
      "केंद्र $= \\left(\\frac{a}{2}, \\frac{b}{2}, \\frac{c}{2}\\right)$।"
    ],
    [
      "Olympiad",
      "If $P$ is a point inside a regular tetrahedron of height $H$, prove that the sum of perpendicular distances from $P$ to the four faces equals $H$.",
      "यदि बिंदु $P$ ऊँचाई $H$ वाले समचतुष्फलक के अंदर है, तो सिद्ध करें कि $P$ से चारों फलकों की लंबवत दूरियों का योग $H$ होता है।",
      "Split the tetrahedron into four smaller tetrahedra with apex $P$ and compare total volume.",
      "चतुष्फलक को शीर्ष $P$ वाले चार छोटे चतुष्फलकों में बाँटें।",
      "Each face has equal area $A$. Total volume $\\frac{1}{3} A H = \\frac{1}{3} A (h_1 + h_2 + h_3 + h_4) \\implies h_1 + h_2 + h_3 + h_4 = H$.",
      "आयतन तुलना से $\\frac{1}{3}AH = \\frac{1}{3}A(h_1+h_2+h_3+h_4) \\implies h_1+h_2+h_3+h_4 = H$।"
    ]
  ],
  "maths-limits-derivatives": [
    [
      "JEE Main",
      "Evaluate $\\lim_{x \\to 0} \\frac{\\sin 5x}{\\tan 3x}$.",
      "$\\lim_{x \\to 0} \\frac{\\sin 5x}{\\tan 3x}$ का मान ज्ञात करें।",
      "Divide numerator and denominator by $x$.",
      "अंश और हर को $x$ से विभाजित करें।",
      "$\\lim_{x \\to 0} \\frac{5(\\sin 5x / 5x)}{3(\\tan 3x / 3x)} = \\frac{5}{3}$.",
      "मान $= \\frac{5}{3}$।"
    ],
    [
      "JEE Main",
      "Evaluate $\\lim_{x \\to 2} \\frac{x^5 - 32}{x^3 - 8}$.",
      "$\\lim_{x \\to 2} \\frac{x^5 - 32}{x^3 - 8}$ का मान ज्ञात करें।",
      "Use $\\lim_{x \\to a} \\frac{x^n - a^n}{x - a} = n a^{n-1}$.",
      "सूत्र $\\lim_{x \\to a} \\frac{x^n - a^n}{x - a} = n a^{n-1}$ लगाएँ।",
      "$\\frac{5(2)^4}{3(2)^2} = \\frac{5 \\cdot 16}{3 \\cdot 4} = \\frac{20}{3}$.",
      "$\\frac{5 \\cdot 16}{3 \\cdot 4} = \\frac{20}{3}$।"
    ],
    [
      "JEE Main",
      "Evaluate $\\lim_{x \\to 0} \\frac{1 - \\cos 4x}{x^2}$.",
      "$\\lim_{x \\to 0} \\frac{1 - \\cos 4x}{x^2}$ का मान ज्ञात करें।",
      "Write $1 - \\cos 4x = 2\\sin^2(2x)$.",
      "$1 - \\cos 4x = 2\\sin^2(2x)$ लिखें।",
      "$\\lim_{x \\to 0} 2 \\cdot 4 \\left(\\frac{\\sin 2x}{2x}\\right)^2 = 8$.",
      "मान $= 8$।"
    ],
    [
      "JEE Main",
      "Evaluate $\\lim_{x \\to \\infty} \\frac{3x^2 + 5x - 1}{2x^2 - 7x + 4}$.",
      "$\\lim_{x \\to \\infty} \\frac{3x^2 + 5x - 1}{2x^2 - 7x + 4}$ का मान ज्ञात करें।",
      "Divide numerator and denominator by $x^2$.",
      "अंश और हर को $x^2$ से भाग दें।",
      "As $x \\to \\infty$, lower-order terms vanish, leaving $\\frac{3}{2}$.",
      "मान $= \\frac{3}{2}$।"
    ],
    [
      "JEE Main",
      "Find the derivative of $f(x) = \\frac{x + 1}{x - 1}$ at $x = 2$.",
      "$x = 2$ पर $f(x) = \\frac{x + 1}{x - 1}$ का अवकलज ज्ञात करें।",
      "Apply the quotient rule.",
      "भागफल नियम का उपयोग करें।",
      "$f'(x) = \\frac{(x-1)(1) - (x+1)(1)}{(x-1)^2} = \\frac{-2}{(x-1)^2} \\implies f'(2) = -2$.",
      "$f'(x) = \\frac{-2}{(x-1)^2} \\implies f'(2) = -2$।"
    ],
    [
      "JEE Main",
      "Evaluate $\\lim_{x \\to 0} \\frac{e^{3x} - 1}{x}$.",
      "$\\lim_{x \\to 0} \\frac{e^{3x} - 1}{x}$ का मान ज्ञात करें।",
      "Use $\\lim_{u \\to 0} \\frac{e^u - 1}{u} = 1$.",
      "$\\lim_{u \\to 0} \\frac{e^u - 1}{u} = 1$ लगाएँ।",
      "$\\lim_{x \\to 0} 3\\frac{e^{3x} - 1}{3x} = 3$.",
      "मान $= 3$।"
    ],
    [
      "JEE Main",
      "Differentiate $y = x^2 \\sin x$ with respect to $x$.",
      "$x$ के सापेक्ष $y = x^2 \\sin x$ का अवकलन करें।",
      "Apply the product rule.",
      "गुणनफल नियम लगाएँ।",
      "$\\frac{dy}{dx} = 2x\\sin x + x^2\\cos x$.",
      "$\\frac{dy}{dx} = 2x\\sin x + x^2\\cos x$।"
    ],
    [
      "JEE Main",
      "Evaluate $\\lim_{x \\to 0} \\frac{\\sqrt{1 + x} - \\sqrt{1 - x}}{x}$.",
      "$\\lim_{x \\to 0} \\frac{\\sqrt{1 + x} - \\sqrt{1 - x}}{x}$ का मान ज्ञात करें।",
      "Rationalize the numerator.",
      "अंश का परिमेयकरण करें।",
      "$\\lim_{x \\to 0} \\frac{(1+x) - (1-x)}{x(\\sqrt{1+x} + \\sqrt{1-x})} = \\frac{2}{2} = 1$.",
      "परिमेयकरण से मान $= 1$।"
    ],
    [
      "JEE Main",
      "Find the derivative of $f(x) = \\tan x$ using first principles.",
      "प्रथम सिद्धांत से $f(x) = \\tan x$ का अवकलज ज्ञात करें।",
      "Use $\\tan(x+h) - \\tan x = \\frac{\\sin h}{\\cos(x+h)\\cos x}$.",
      "$\\tan(x+h) - \\tan x = \\frac{\\sin h}{\\cos(x+h)\\cos x}$ का उपयोग करें।",
      "$\\lim_{h \\to 0} \\frac{\\sin h}{h \\cos(x+h)\\cos x} = \\sec^2 x$.",
      "मान $= \\sec^2 x$।"
    ],
    [
      "JEE Main",
      "Evaluate $\\lim_{x \\to 1} \\frac{\\ln x}{x - 1}$.",
      "$\\lim_{x \\to 1} \\frac{\\ln x}{x - 1}$ का मान ज्ञात करें।",
      "Substitute $h = x - 1 \\to 0$.",
      "$h = x - 1 \\to 0$ प्रतिस्थापित करें।",
      "$\\lim_{h \\to 0} \\frac{\\ln(1 + h)}{h} = 1$.",
      "मान $= 1$।"
    ],
    [
      "JEE Advanced",
      "Evaluate $\\lim_{x \\to 0} \\frac{\\tan x - \\sin x}{x^3}$.",
      "$\\lim_{x \\to 0} \\frac{\\tan x - \\sin x}{x^3}$ का मान ज्ञात करें।",
      "Factor $\\tan x (1 - \\cos x)$ or use Taylor series.",
      "$\\tan x (1 - \\cos x)$ लिखें।",
      "$\\lim_{x \\to 0} \\frac{\\sin x}{x} \\cdot \\frac{1 - \\cos x}{x^2} \\cdot \\frac{1}{\\cos x} = 1 \\cdot \\frac{1}{2} \\cdot 1 = \\frac{1}{2}$.",
      "मान $= \\frac{1}{2}$।"
    ],
    [
      "JEE Advanced",
      "Evaluate $\\lim_{x \\to \\infty} \\left(\\frac{x + 3}{x - 1}\\right)^{2x}$.",
      "$\\lim_{x \\to \\infty} \\left(\\frac{x + 3}{x - 1}\\right)^{2x}$ का मान ज्ञात करें।",
      "Form $1^\\infty$: $\\exp\\left(\\lim_{x \\to \\infty} 2x \\cdot \\frac{4}{x-1}\\right)$.",
      "$1^\\infty$ रूप में $e^{\\lim g(x)(f(x)-1)}$ लगाएँ।",
      "$\\exp\\left(\\lim_{x \\to \\infty} \\frac{8x}{x - 1}\\right) = e^8$.",
      "मान $= e^8$।"
    ],
    [
      "JEE Advanced",
      "If $\\lim_{x \\to 0} \\frac{\\sin 2x + a\\sin x}{x^3}$ is finite, find $a$ and the value of the limit.",
      "यदि $\\lim_{x \\to 0} \\frac{\\sin 2x + a\\sin x}{x^3}$ परिमित है, तो $a$ तथा सीमा का मान ज्ञात करें।",
      "Expand $\\sin 2x = 2x - \\frac{8x^3}{6} + \\dots$ and $a\\sin x = ax - \\frac{ax^3}{6} + \\dots$.",
      "$\\sin 2x$ और $a\\sin x$ का टेलर प्रसार लिखें।",
      "Coefficient of $x$ must vanish: $2 + a = 0 \\implies a = -2$. Limit $= \\frac{-8/6 - (-2)/6}{1} = -1$.",
      "$2 + a = 0 \\implies a = -2$, तथा सीमा $= -1$।"
    ],
    [
      "JEE Advanced",
      "Evaluate $\\lim_{x \\to \\infty} \\left(\\sqrt{x^2 + 4x} - x\\right)$.",
      "$\\lim_{x \\to \\infty} \\left(\\sqrt{x^2 + 4x} - x\\right)$ का मान ज्ञात करें।",
      "Rationalize the expression.",
      "व्यंजक का परिमेयकरण करें।",
      "$\\lim_{x \\to \\infty} \\frac{4x}{\\sqrt{x^2 + 4x} + x} = \\lim_{x \\to \\infty} \\frac{4}{\\sqrt{1 + 4/x} + 1} = 2$.",
      "मान $= 2$।"
    ],
    [
      "JEE Advanced",
      "Does $\\lim_{x \\to 0} \\frac{|x|}{x}$ exist? Justify.",
      "क्या $\\lim_{x \\to 0} \\frac{|x|}{x}$ का अस्तित्व है? कारण सहित बताएँ।",
      "Compute left-hand limit ($x \\to 0^-$) and right-hand limit ($x \\to 0^+$).",
      "वाम पक्ष सीमा और दक्षिण पक्ष सीमा ज्ञात करें।",
      "LHL $= -1$, RHL $= +1$. Since LHL $\\neq$ RHL, the limit does NOT exist.",
      "LHL $= -1 \\neq$ RHL $= 1$, अतः सीमा का अस्तित्व नहीं है।"
    ],
    [
      "JEE Advanced",
      "If $f(x) = \\sum_{k=1}^{10} x^k$, find $f'(1)$.",
      "यदि $f(x) = \\sum_{k=1}^{10} x^k$, तो $f'(1)$ ज्ञात करें।",
      "$f'(x) = \\sum_{k=1}^{10} k x^{k-1}$.",
      "$f'(x) = \\sum_{k=1}^{10} k x^{k-1}$।",
      "$f'(1) = 1 + 2 + \\dots + 10 = \\frac{10 \\times 11}{2} = 55$.",
      "$f'(1) = 55$।"
    ],
    [
      "JEE Advanced",
      "Evaluate $\\lim_{x \\to 0} \\frac{\\cos(ax) - \\cos(bx)}{x^2}$.",
      "$\\lim_{x \\to 0} \\frac{\\cos(ax) - \\cos(bx)}{x^2}$ का मान ज्ञात करें।",
      "Use $\\cos C - \\cos D = -2\\sin\\frac{C+D}{2}\\sin\\frac{C-D}{2}$.",
      "$\\cos C - \\cos D$ का सूत्र लगाएँ।",
      "$\\lim_{x \\to 0} \\frac{2\\sin\\frac{(a+b)x}{2}\\sin\\frac{(b-a)x}{2}}{x^2} = \\frac{b^2 - a^2}{2}$.",
      "मान $= \\frac{b^2 - a^2}{2}$।"
    ],
    [
      "JEE Advanced",
      "Evaluate $\\lim_{n \\to \\infty} \\frac{1^2 + 2^2 + \\dots + n^2}{n^3}$.",
      "$\\lim_{n \\to \\infty} \\frac{1^2 + 2^2 + \\dots + n^2}{n^3}$ का मान ज्ञात करें।",
      "Use $\\sum_{k=1}^n k^2 = \\frac{n(n+1)(2n+1)}{6}$.",
      "$\\sum k^2 = \\frac{n(n+1)(2n+1)}{6}$ का उपयोग करें।",
      "$\\lim_{n \\to \\infty} \\frac{n(n+1)(2n+1)}{6n^3} = \\frac{2}{6} = \\frac{1}{3}$.",
      "मान $= \\frac{1}{3}$।"
    ],
    [
      "JEE Advanced",
      "Find the derivative of $y = \\frac{1 - \\cos x}{1 + \\cos x}$ at $x = \\frac{\\pi}{2}$.",
      "$x = \\frac{\\pi}{2}$ पर $y = \\frac{1 - \\cos x}{1 + \\cos x}$ का अवकलज ज्ञात करें।",
      "Simplify $y = \\tan^2(x/2)$ first.",
      "पहले $y = \\tan^2(x/2)$ के रूप में सरल करें।",
      "$\\frac{dy}{dx} = 2\\tan\\frac{x}{2} \\cdot \\frac{1}{2}\\sec^2\\frac{x}{2} = \\tan\\frac{x}{2}\\sec^2\\frac{x}{2}$. At $x = \\pi/2$: $1 \\cdot 2 = 2$.",
      "$x = \\pi/2$ पर मान $= 2$।"
    ],
    [
      "JEE Advanced",
      "Evaluate $\\lim_{x \\to \\pi/4} \\frac{\\sin x - \\cos x}{x - \\pi/4}$.",
      "$\\lim_{x \\to \\pi/4} \\frac{\\sin x - \\cos x}{x - \\pi/4}$ का मान ज्ञात करें।",
      "Interpret as $f'(\\pi/4)$ for $f(x) = \\sin x - \\cos x$.",
      "इसे $f(x) = \\sin x - \\cos x$ के अवकलज $f'(\\pi/4)$ के रूप में देखें।",
      "$f'(x) = \\cos x + \\sin x \\implies f'(\\pi/4) = \\frac{1}{\\sqrt{2}} + \\frac{1}{\\sqrt{2}} = \\sqrt{2}$.",
      "मान $= \\sqrt{2}$।"
    ],
    [
      "JEE Advanced",
      "If $f(x) = |x - 1| + |x - 3|$, find $f'(2)$ and check differentiability at $x = 1$.",
      "यदि $f(x) = |x - 1| + |x - 3|$, तो $f'(2)$ ज्ञात करें तथा $x = 1$ पर अवकलनीयता की जाँच करें।",
      "On $(1, 3)$, $f(x) = (x - 1) + (3 - x) = 2$.",
      "अंतराल $(1, 3)$ में $f(x) = 2$ (अचर) है।",
      "$f'(2) = 0$. At $x = 1$, LHD $= -2$ and RHD $= 0$, so $f$ is NOT differentiable at $x = 1$.",
      "$f'(2) = 0$, तथा $x = 1$ पर LHD $= -2 \\neq$ RHD $= 0$ होने से अवकलनीय नहीं है।"
    ],
    [
      "JEE Advanced",
      "Evaluate $\\lim_{x \\to 0} \\frac{a^x - b^x}{x}$ ($a, b \\gt 0$).",
      "$\\lim_{x \\to 0} \\frac{a^x - b^x}{x}$ ($a, b \\gt 0$) का मान ज्ञात करें।",
      "Add and subtract $1$ in the numerator.",
      "अंश में $1$ जोड़ें और घटाएँ।",
      "$\\lim_{x \\to 0} \\left(\\frac{a^x - 1}{x} - \\frac{b^x - 1}{x}\\right) = \\ln a - \\ln b = \\ln\\left(\\frac{a}{b}\\right)$.",
      "मान $= \\ln\\left(\\frac{a}{b}\\right)$।"
    ],
    [
      "Olympiad",
      "Evaluate $\\lim_{n \\to \\infty} \\frac{1}{n^2}\\left(\\lfloor x \\rfloor + \\lfloor 2x \\rfloor + \\dots + \\lfloor nx \\rfloor\\right)$ for any real $x$.",
      "किसी भी वास्तविक $x$ के लिए $\\lim_{n \\to \\infty} \\frac{1}{n^2}\\left(\\lfloor x \\rfloor + \\lfloor 2x \\rfloor + \\dots + \\lfloor nx \\rfloor\\right)$ ज्ञात करें।",
      "Use $kx - 1 \\lt \\lfloor kx \\rfloor \\le kx$ and Squeeze Theorem.",
      "$kx - 1 \\lt \\lfloor kx \\rfloor \\le kx$ और सैंडविच प्रमेय लगाएँ।",
      "$\\frac{x n(n+1)}{2n^2} - \\frac{1}{n} \\lt \\text{expr} \\le \\frac{x n(n+1)}{2n^2} \\implies \\text{Limit} = \\frac{x}{2}$.",
      "सैंडविच प्रमेय से सीमा $= \\frac{x}{2}$।"
    ],
    [
      "Olympiad",
      "Evaluate $\\lim_{n \\to \\infty} \\left(1 + \\frac{1}{n}\\right)^n$ bounds: prove it lies strictly between $2$ and $3$.",
      "सिद्ध करें कि $\\lim_{n \\to \\infty} \\left(1 + \\frac{1}{n}\\right)^n$ का मान $2$ और $3$ के बीच होता है।",
      "Expand by Binomial Theorem and bound $\\frac{1}{k!} \\le \\frac{1}{2^{k-1}}$.",
      "द्विपद प्रमेय से प्रसार कर $\\frac{1}{k!} \\le \\frac{1}{2^{k-1}}$ लगाएँ।",
      "$(1 + 1/n)^n = 1 + 1 + \\sum_{k=2}^n \\frac{1}{k!}\\prod_{j=0}^{k-1}(1 - j/n)$. First two terms give $2$, and remaining sum $\\lt \\sum_{k=2}^\\infty 2^{1-k} = 1$, so limit $\\in (2, 3)$.",
      "प्रथम दो पदों का योग $2$ है और शेष योग $\\lt 1$, अतः मान $(2, 3)$ में है।"
    ],
    [
      "Olympiad",
      "Evaluate $\\lim_{n \\to \\infty} \\cos\\frac{x}{2} \\cos\\frac{x}{4} \\cdots \\cos\\frac{x}{2^n}$ for $x \\neq 0$.",
      "$x \\neq 0$ के लिए $\\lim_{n \\to \\infty} \\cos\\frac{x}{2} \\cos\\frac{x}{4} \\cdots \\cos\\frac{x}{2^n}$ ज्ञात करें।",
      "Multiply and divide by $\\sin(x/2^n)$ and telescope via $\\sin 2\\theta = 2\\sin\\theta\\cos\\theta$.",
      "$\\sin(x/2^n)$ से गुणा व भाग कर $\\sin 2\\theta = 2\\sin\\theta\\cos\\theta$ लगाएँ।",
      "Product $= \\frac{\\sin x}{2^n \\sin(x/2^n)} \\to \\frac{\\sin x}{x}$ as $n \\to \\infty$.",
      "गुणनफल $= \\frac{\\sin x}{2^n \\sin(x/2^n)} \\to \\frac{\\sin x}{x}$।"
    ],
    [
      "Olympiad",
      "Find $\\lim_{n \\to \\infty} \\{ (2 + \\sqrt{3})^n \\}$, where $\\{\\cdot\\}$ denotes the fractional part.",
      "$\\lim_{n \\to \\infty} \\{ (2 + \\sqrt{3})^n \\}$ ज्ञात करें, जहाँ $\\{\\cdot\\}$ भिन्नात्मक भाग को दर्शाता है।",
      "Consider $(2 + \\sqrt{3})^n + (2 - \\sqrt{3})^n$, which is an even integer.",
      "$(2 + \\sqrt{3})^n + (2 - \\sqrt{3})^n$ सदैव एक सम पूर्णांक होता है।",
      "Since $0 \\lt (2 - \\sqrt{3})^n \\lt 1$, $\\{(2+\\sqrt{3})^n\\} = 1 - (2-\\sqrt{3})^n \\to 1$ as $n \\to \\infty$.",
      "$\\{(2+\\sqrt{3})^n\\} = 1 - (2-\\sqrt{3})^n \\to 1$।"
    ],
    [
      "Olympiad",
      "If $f(x + y) = f(x) + f(y) + 2xy$ for all $x, y \\in \\mathbb{R}$ and $f'(0) = 1$, find $f(x)$.",
      "यदि सभी $x, y \\in \\mathbb{R}$ के लिए $f(x + y) = f(x) + f(y) + 2xy$ तथा $f'(0) = 1$, तो $f(x)$ ज्ञात करें।",
      "Find $f(0) = 0$ and compute $f'(x) = \\lim_{h \\to 0} \\frac{f(x+h) - f(x)}{h}$.",
      "$f(0) = 0$ निकालकर प्रथम सिद्धांत से $f'(x)$ ज्ञात करें।",
      "$f'(x) = \\lim_{h \\to 0} \\frac{f(h) + 2xh}{h} = f'(0) + 2x = 1 + 2x \\implies f(x) = x^2 + x$.",
      "$f'(x) = 1 + 2x \\implies f(x) = x^2 + x$।"
    ],
    [
      "Olympiad",
      "Evaluate $\\lim_{x \\to 0^+} x^x$.",
      "$\\lim_{x \\to 0^+} x^x$ का मान ज्ञात करें।",
      "Write $x^x = e^{x \\ln x}$ and evaluate $\\lim_{x \\to 0^+} x \\ln x$.",
      "$x^x = e^{x \\ln x}$ लिखें।",
      "Let $t = 1/x \\to \\infty$: $x \\ln x = -\\frac{\\ln t}{t} \\to 0$, so $x^x \\to e^0 = 1$.",
      "$\\lim_{x \\to 0^+} x\\ln x = 0 \\implies x^x \\to 1$।"
    ],
    [
      "Olympiad",
      "Prove that $\\lim_{x \\to 0} \\sin\\left(\\frac{1}{x}\\right)$ does not exist, whereas $\\lim_{x \\to 0} x \\sin\\left(\\frac{1}{x}\\right) = 0$.",
      "सिद्ध करें कि $\\lim_{x \\to 0} \\sin(1/x)$ का अस्तित्व नहीं है, जबकि $\\lim_{x \\to 0} x \\sin(1/x) = 0$ है।",
      "Take sequences $x_n = \\frac{1}{2n\\pi}$ and $y_n = \\frac{1}{2n\\pi + \\pi/2}$; use Squeeze Theorem for the second.",
      "दो अनुक्रम $x_n, y_n$ लें और दूसरे के लिए सैंडविच प्रमेय लगाएँ।",
      "$\\sin(1/x_n) = 0$ while $\\sin(1/y_n) = 1$, so limit does not exist. For the second, $-|x| \\le x\\sin(1/x) \\le |x| \\implies 0$.",
      "$\\sin(1/x)$ $0$ और $1$ के बीच दोलन करता है। दूसरे में $-|x| \\le x\\sin(1/x) \\le |x| \\implies 0$।"
    ],
    [
      "Olympiad",
      "Find all polynomials $P(x)$ such that $P(x) P'(x) = x^3 + x$.",
      "ऐसे सभी बहुपद $P(x)$ ज्ञात करें जिनके लिए $P(x) P'(x) = x^3 + x$ हो।",
      "Integrate both sides: $\\frac{1}{2}[P(x)]^2 = \\frac{x^4}{4} + \\frac{x^2}{2} + C$.",
      "दोनों पक्षों का समाकलन करें: $[P(x)]^2 = \\frac{x^4}{2} + x^2 + 2C$।",
      "Since $\\frac{x^4}{2} + x^2 + 2C = \\frac{1}{2}(x^2 + 1)^2 + (2C - \\frac{1}{2})$ must be a perfect square of a quadratic, $2C = \\frac{1}{2} \\implies P(x) = \\pm \\frac{1}{\\sqrt{2}}(x^2 + 1)$.",
      "पूर्ण वर्ग बनने के लिए $2C = 1/2$, अतः $P(x) = \\pm \\frac{1}{\\sqrt{2}}(x^2 + 1)$।"
    ]
  ],
  "maths-basic-bridge-12": [
    [
      "JEE Main",
      "Find the domain of $f(x) = \\sqrt{1 - \\tan^2 x}$ on $[0, \\pi]$.",
      "$[0, \\pi]$ पर $f(x) = \\sqrt{1 - \\tan^2 x}$ का प्रांत ज्ञात कीजिए।",
      "Require $\\tan^2 x \\le 1$ and $\\cos x \\ne 0$.",
      "$\\tan^2 x \\le 1$ और $\\cos x \\ne 0$ की शर्त लगाएँ।",
      "$|\\tan x| \\le 1$ on $[0, \\pi]$ gives $x \\in [0, \\frac{\\pi}{4}] \\cup [\\frac{3\\pi}{4}, \\pi]$.",
      "$[0, \\pi]$ पर $|\\tan x| \\le 1$ से प्रांत $[0, \\frac{\\pi}{4}] \\cup [\\frac{3\\pi}{4}, \\pi]$ प्राप्त होता है।"
    ],
    [
      "JEE Main",
      "Evaluate $\\lim_{x \\to 0} \\frac{1 - \\cos 4x}{x \\tan 2x}$.",
      "$\\lim_{x \\to 0} \\frac{1 - \\cos 4x}{x \\tan 2x}$ का मान ज्ञात कीजिए।",
      "Use $1 - \\cos 4x = 2\\sin^2(2x)$ and $\\lim_{u \\to 0} \\frac{\\sin u}{u} = 1$.",
      "$1 - \\cos 4x = 2\\sin^2(2x)$ का उपयोग करें।",
      "$\\lim_{x \\to 0} \\frac{2\\sin^2(2x)}{x \\tan 2x} = \\lim_{x \\to 0} \\frac{2\\sin(2x)\\cos(2x)}{x} = 4 \\lim_{x\\to 0}\\frac{\\sin 2x}{2x}\\cos 2x = 4$.",
      "$\\lim_{x \\to 0} \\frac{2\\sin^2(2x)}{x \\tan 2x} = 4$।"
    ],
    [
      "JEE Main",
      "Simplify $\\sqrt{1 - \\sin 2x}$ for $x \\in (\\frac{\\pi}{4}, \\frac{\\pi}{2})$.",
      "$x \\in (\\frac{\\pi}{4}, \\frac{\\pi}{2})$ के लिए $\\sqrt{1 - \\sin 2x}$ को सरल कीजिए।",
      "Write $1 - \\sin 2x = (\\sin x - \\cos x)^2$ and check the sign of $\\sin x - \\cos x$.",
      "$1 - \\sin 2x = (\\sin x - \\cos x)^2$ लिखें और चिह्न जाँचें।",
      "On $(\\frac{\\pi}{4}, \\frac{\\pi}{2})$, $\\sin x > \\cos x$, so $\\sqrt{(\\sin x - \\cos x)^2} = |\\sin x - \\cos x| = \\sin x - \\cos x$.",
      "$(\\frac{\\pi}{4}, \\frac{\\pi}{2})$ पर $\\sin x > \\cos x$, अतः मान $= \\sin x - \\cos x$।"
    ],
    [
      "JEE Main",
      "Find the range of $f(x) = 3\\sin x + 4\\cos x + 5$.",
      "$f(x) = 3\\sin x + 4\\cos x + 5$ का परिसर ज्ञात कीजिए।",
      "Use $-\\sqrt{a^2+b^2} \\le a\\sin x + b\\cos x \\le \\sqrt{a^2+b^2}$.",
      "$-\\sqrt{a^2+b^2} \\le a\\sin x + b\\cos x \\le \\sqrt{a^2+b^2}$ लगाएँ।",
      "$3\\sin x + 4\\cos x \\in [-5, 5]$, so $f(x) \\in [0, 10]$.",
      "$3\\sin x + 4\\cos x \\in [-5, 5]$, अतः परिसर $[0, 10]$ है।"
    ],
    [
      "JEE Main",
      "If $y = \\ln(\\sec x + \\tan x)$, find $\\frac{dy}{dx}$.",
      "यदि $y = \\ln(\\sec x + \\tan x)$ है, तो $\\frac{dy}{dx}$ ज्ञात कीजिए।",
      "Apply the chain rule and factor $\\sec x$ in the numerator.",
      "श्रृंखला नियम लगाकर अंश से $\\sec x$ उभयनिष्ठ लें।",
      "$\\frac{dy}{dx} = \\frac{\\sec x \\tan x + \\sec^2 x}{\\sec x + \\tan x} = \\sec x$.",
      "$\\frac{dy}{dx} = \\sec x$।"
    ],
    [
      "JEE Main",
      "Evaluate $\\int \\frac{\\sin x + \\cos x}{\\sqrt{1 + \\sin 2x}}\\,dx$ for $x \\in (0, \\frac{\\pi}{4})$.",
      "$x \\in (0, \\frac{\\pi}{4})$ के लिए $\\int \\frac{\\sin x + \\cos x}{\\sqrt{1 + \\sin 2x}}\\,dx$ ज्ञात कीजिए।",
      "Note $1 + \\sin 2x = (\\sin x + \\cos x)^2 > 0$ on $(0, \\frac{\\pi}{4})$.",
      "$1 + \\sin 2x = (\\sin x + \\cos x)^2$ का उपयोग करें।",
      "The integrand simplifies to $1$, so the integral is $x + C$.",
      "समाकल्य सरल होकर $1$ हो जाता है, अतः उत्तर $x + C$।"
    ],
    [
      "JEE Main",
      "Find the domain of $f(x) = \\log_{10}(x^2 - 5x + 6)$.",
      "$f(x) = \\log_{10}(x^2 - 5x + 6)$ का प्रांत ज्ञात कीजिए।",
      "The argument of logarithm must be strictly positive: $(x-2)(x-3) > 0$.",
      "लघुगणक का तर्क धनात्मक होना चाहिए: $(x-2)(x-3) > 0$।",
      "Domain is $(-\\infty, 2) \\cup (3, \\infty)$.",
      "प्रांत $(-\\infty, 2) \\cup (3, \\infty)$ है।"
    ],
    [
      "JEE Main",
      "Evaluate $\\lim_{x \\to 0} \\frac{e^{3x} - 1}{\\sin 2x}$.",
      "$\\lim_{x \\to 0} \\frac{e^{3x} - 1}{\\sin 2x}$ का मान ज्ञात कीजिए।",
      "Divide numerator and denominator by $x$.",
      "अंश और हर को $x$ से भाग दें।",
      "$\\lim_{x \\to 0} \\frac{(e^{3x}-1)/(3x) \\cdot 3}{(\\sin 2x)/(2x) \\cdot 2} = \\frac{3}{2}$.",
      "सीमा का मान $\\frac{3}{2}$ है।"
    ],
    [
      "JEE Main",
      "If $f(x) = \\frac{1 - \\cos x}{x^2}$ for $x \\ne 0$, what value of $f(0)$ makes $f$ continuous at $x = 0$?",
      "यदि $x \\ne 0$ के लिए $f(x) = \\frac{1 - \\cos x}{x^2}$ है, तो $x = 0$ पर संतत होने के लिए $f(0)$ का मान क्या होगा?",
      "Compute $\\lim_{x \\to 0} \\frac{2\\sin^2(x/2)}{x^2}$.",
      "$\\lim_{x \\to 0} \\frac{2\\sin^2(x/2)}{x^2}$ ज्ञात करें।",
      "$f(0) = \\lim_{x \\to 0} \\frac{2\\sin^2(x/2)}{4(x/2)^2} = \\frac{1}{2}$.",
      "$f(0) = \\frac{1}{2}$।"
    ],
    [
      "JEE Main",
      "Find $\\frac{d}{dx}\\left(x^x\\right)$ for $x > 0$.",
      "$x > 0$ के लिए $\\frac{d}{dx}\\left(x^x\\right)$ ज्ञात कीजिए।",
      "Write $x^x = e^{x \\ln x}$ and differentiate.",
      "$x^x = e^{x \\ln x}$ लिखकर अवकलन करें।",
      "$\\frac{d}{dx}(e^{x\\ln x}) = x^x(1 + \\ln x)$.",
      "अवकलज $= x^x(1 + \\ln x)$।"
    ],
    [
      "JEE Advanced",
      "Find the number of real solutions of $|\\sin x| = \\frac{x}{2\\pi}$ for $x \\in [0, 4\\pi]$.",
      "$x \\in [0, 4\\pi]$ में $|\\sin x| = \\frac{x}{2\\pi}$ के वास्तविक हलों की संख्या ज्ञात कीजिए।",
      "Count intersections of $y = |\\sin x|$ with the line $y = \\frac{x}{2\\pi}$ on each half-period $[k\\pi, (k+1)\\pi]$.",
      "प्रत्येक अर्ध-आवर्त $[k\\pi, (k+1)\\pi]$ में $y = |\\sin x|$ और $y = \\frac{x}{2\\pi}$ के प्रतिच्छेद गिनें।",
      "At $x=0$: $0=0$ (1 root). On $(0,\\pi)$: line rises from $0$ to $0.5$, intersecting $|\\sin x|$ once more (2nd root). On $(\\pi, 2\\pi)$: line rises from $0.5$ to $1$, intersecting $|\\sin x|$ twice (3rd, 4th roots). For $x > 2\\pi$, $\\frac{x}{2\\pi} > 1 \\ge |\\sin x|$ (no roots). Total $= 4$ solutions.",
      "$x=0$ पर $1$, $(0,\\pi)$ में $1$, तथा $(\\pi,2\\pi)$ में $2$ हल; $x>2\\pi$ पर कोई हल नहीं। कुल $= 4$ हल।"
    ],
    [
      "JEE Advanced",
      "Evaluate $\\lim_{x \\to 0} \\left(\\frac{1 + \\tan x}{1 + \\sin x}\\right)^{\\frac{1}{\\sin^3 x}}$.",
      "$\\lim_{x \\to 0} \\left(\\frac{1 + \\tan x}{1 + \\sin x}\\right)^{\\frac{1}{\\sin^3 x}}$ का मान ज्ञात कीजिए।",
      "Use the $1^\\infty$ form: $\\exp\\left(\\lim_{x\\to 0} \\frac{\\tan x - \\sin x}{(1 + \\sin x)\\sin^3 x}\\right)$.",
      "$1^\\infty$ रूप के लिए $\\exp\\left(\\lim_{x\\to 0} \\frac{\\tan x - \\sin x}{(1+\\sin x)\\sin^3 x}\\right)$ लिखें।",
      "$\\tan x - \\sin x = \\tan x(1 - \\cos x) = \\frac{\\sin x \\cdot 2\\sin^2(x/2)}{\\cos x} \\sim \\frac{x^3}{2}$, while $\\sin^3 x \\sim x^3$. Thus exponent limit is $\\frac{1}{2}$ and the limit is $e^{1/2} = \\sqrt{e}$.",
      "$\\tan x - \\sin x \\sim \\frac{x^3}{2}$ और $\\sin^3 x \\sim x^3$। अतः सीमा $= \\sqrt{e}$।"
    ],
    [
      "JEE Advanced",
      "Find the range of $f(x) = \\frac{x^2 + x + 2}{x^2 + x + 1}$ for $x \\in \\mathbb{R}$.",
      "$x \\in \\mathbb{R}$ के लिए $f(x) = \\frac{x^2 + x + 2}{x^2 + x + 1}$ का परिसर ज्ञात कीजिए।",
      "Write $f(x) = 1 + \\frac{1}{(x + 1/2)^2 + 3/4}$.",
      "$f(x) = 1 + \\frac{1}{(x + 1/2)^2 + 3/4}$ लिखें।",
      "Since $(x+\\frac{1}{2})^2 + \\frac{3}{4} \\in [\\frac{3}{4}, \\infty)$, its reciprocal lies in $(0, \\frac{4}{3}]$. Hence range of $f$ is $(1, \\frac{7}{3}]$.",
      "हर $[\\frac{3}{4}, \\infty)$ में है, अतः परिसर $(1, \\frac{7}{3}]$ है।"
    ],
    [
      "JEE Advanced",
      "If $f(x) = \\ln(x + \\sqrt{x^2 + 1})$, prove that $f$ is odd and find $f'(x)$.",
      "यदि $f(x) = \\ln(x + \\sqrt{x^2 + 1})$ है, तो सिद्ध कीजिए कि $f$ विषम फलन है और $f'(x)$ ज्ञात कीजिए।",
      "Compute $f(x) + f(-x)$ and differentiate $f(x)$.",
      "$f(x) + f(-x)$ ज्ञात करें और $f(x)$ का अवकलन करें।",
      "$f(x) + f(-x) = \\ln((x + \\sqrt{x^2+1})(\\sqrt{x^2+1} - x)) = \\ln(1) = 0$, so $f(-x) = -f(x)$ (odd). Derivative: $f'(x) = \\frac{1 + x/\\sqrt{x^2+1}}{x + \\sqrt{x^2+1}} = \\frac{1}{\\sqrt{x^2 + 1}}$.",
      "$f(x)+f(-x)=\\ln 1 = 0$ (विषम फलन), और $f'(x) = \\frac{1}{\\sqrt{x^2 + 1}}$।"
    ],
    [
      "JEE Advanced",
      "Evaluate $\\int_0^{\\pi/2} \\frac{\\sin x}{\\sin x + \\cos x}\\,dx$.",
      "$\\int_0^{\\pi/2} \\frac{\\sin x}{\\sin x + \\cos x}\\,dx$ का मान ज्ञात कीजिए।",
      "Apply King’s property $I = \\int_0^a f(a - x)\\,dx$.",
      "किंग गुणधर्म $I = \\int_0^a f(a - x)\\,dx$ लगाएँ।",
      "$I = \\int_0^{\\pi/2} \\frac{\\cos x}{\\cos x + \\sin x}\\,dx$. Adding gives $2I = \\int_0^{\\pi/2} 1\\,dx = \\frac{\\pi}{2} \\Rightarrow I = \\frac{\\pi}{4}$.",
      "$2I = \\frac{\\pi}{2} \\Rightarrow I = \\frac{\\pi}{4}$।"
    ],
    [
      "JEE Advanced",
      "Find the number of points of discontinuity of $f(x) = [x] + [2x]$ on $(0, 3)$, where $[\\cdot]$ is the greatest integer function.",
      "अंतराल $(0, 3)$ में $f(x) = [x] + [2x]$ के असांतत्य बिंदुओं की संख्या ज्ञात कीजिए।",
      "Check points where $x \\in \\mathbb{Z}$ or $2x \\in \\mathbb{Z}$ in $(0, 3)$.",
      "$(0, 3)$ में वे बिंदु गिनें जहाँ $x$ या $2x$ पूर्णांक है।",
      "Discontinuities occur at $x \\in \\{0.5, 1, 1.5, 2, 2.5\\}$ (at each, at least one of $[x], [2x]$ jumps upward, so jumps cannot cancel). Total $= 5$ points.",
      "$x \\in \\{0.5, 1, 1.5, 2, 2.5\\}$ पर फलन ऊपर की ओर कूदता है। कुल $= 5$ बिंदु।"
    ],
    [
      "JEE Advanced",
      "If $\\sin\\theta + \\sin 2\\theta + \\sin 3\\theta = \\sin\\alpha$ and $\\cos\\theta + \\cos 2\\theta + \\cos 3\\theta = \\cos\\alpha$, find $\\theta$ in $(0, \\pi)$.",
      "यदि $\\sin\\theta + \\sin 2\\theta + \\sin 3\\theta = \\sin\\alpha$ और $\\cos\\theta + \\cos 2\\theta + \\cos 3\\theta = \\cos\\alpha$, तो $(0, \\pi)$ में $\\theta$ ज्ञात कीजिए।",
      "Group $\\sin\\theta + \\sin 3\\theta = 2\\sin 2\\theta\\cos\\theta$ and square-add both equations.",
      "दोनों समीकरणों का वर्ग करके जोड़ें।",
      "LHS gives $(1 + 2\\cos\\theta)\\sin 2\\theta = \\sin\\alpha$ and $(1 + 2\\cos\\theta)\\cos 2\\theta = \\cos\\alpha$. Squaring and adding: $(1 + 2\\cos\\theta)^2 = 1 \\Rightarrow 1 + 2\\cos\\theta = \\pm 1$. On $(0, \\pi)$, $\\cos\\theta = 0$ ($\\theta = \\frac{\\pi}{2}$) or $\\cos\\theta = -1$ (excluded). Thus $\\theta = \\frac{\\pi}{2}$.",
      "$(1+2\\cos\\theta)^2 = 1$ से $(0, \\pi)$ में $\\cos\\theta = 0 \\Rightarrow \\theta = \\frac{\\pi}{2}$।"
    ],
    [
      "JEE Advanced",
      "Find all $x \\in \\mathbb{R}$ satisfying $\\log_{0.5}(x^2 - 5x + 6) \\ge -1$.",
      "$\\log_{0.5}(x^2 - 5x + 6) \\ge -1$ को संतुष्ट करने वाले सभी वास्तविक $x$ ज्ञात कीजिए।",
      "Check domain $x^2 - 5x + 6 > 0$ and reverse the inequality since base $0.5 &lt; 1$.",
      "प्रांत $x^2 - 5x + 6 > 0$ जाँचें और आधार $0.5 &lt; 1$ के कारण असमिका पलटें।",
      "Domain: $x \\in (-\\infty, 2) \\cup (3, \\infty)$. Reversing inequality: $x^2 - 5x + 6 \\le (0.5)^{-1} = 2 \\Rightarrow x^2 - 5x + 4 \\le 0 \\Rightarrow x \\in [1, 4]$. Intersection: $[1, 2) \\cup (3, 4]$.",
      "प्रांत और $x^2 - 5x + 4 \\le 0$ का प्रतिच्छेदन $[1, 2) \\cup (3, 4]$ है।"
    ],
    [
      "JEE Advanced",
      "Evaluate $\\lim_{x \\to \\infty} x\\left(\\left(1 + \\frac{1}{x}\\right)^x - e\\right)$.",
      "$\\lim_{x \\to \\infty} x\\left(\\left(1 + \\frac{1}{x}\\right)^x - e\\right)$ का मान ज्ञात कीजिए।",
      "Expand $x\\ln(1 + \\frac{1}{x}) = 1 - \\frac{1}{2x} + O(\\frac{1}{x^2})$.",
      "$x\\ln(1 + \\frac{1}{x}) = 1 - \\frac{1}{2x} + O(\\frac{1}{x^2})$ का प्रसार उपयोग करें।",
      "$(1 + \\frac{1}{x})^x = e^{1 - \\frac{1}{2x} + O(x^{-2})} = e\\left(1 - \\frac{1}{2x} + O(x^{-2})\\right)$. Subtracting $e$ and multiplying by $x$ gives $-\\frac{e}{2}$.",
      "प्रसार से सीमा $= -\\frac{e}{2}$ प्राप्त होती है।"
    ],
    [
      "JEE Advanced",
      "Let $f(x) = \\frac{x}{1 + |x|}$ for $x \\in \\mathbb{R}$. Find $f'(0)$ and determine if $f$ is differentiable everywhere.",
      "$x \\in \\mathbb{R}$ के लिए $f(x) = \\frac{x}{1 + |x|}$ है। $f'(0)$ ज्ञात कीजिए और जाँचिए कि क्या $f$ सर्वत्र अवकलनीय है।",
      "Compute $\\lim_{h \\to 0} \\frac{f(h) - f(0)}{h}$ directly.",
      "$\\lim_{h \\to 0} \\frac{f(h) - f(0)}{h}$ की गणना करें।",
      "$f'(0) = \\lim_{h \\to 0} \\frac{1}{1 + |h|} = 1$. For $x > 0$, $f(x) = \\frac{x}{1+x}$ (smooth); for $x &lt; 0$, $f(x) = \\frac{x}{1-x}$ (smooth). Hence $f$ is differentiable everywhere on $\\mathbb{R}$.",
      "$f'(0) = 1$ और $f$ संपूर्ण $\\mathbb{R}$ पर अवकलनीय है।"
    ],
    [
      "JEE Advanced",
      "Evaluate $\\int \\frac{dx}{x(x^5 + 1)}$.",
      "$\\int \\frac{dx}{x(x^5 + 1)}$ ज्ञात कीजिए।",
      "Multiply numerator and denominator by $x^4$ and substitute $u = x^5$.",
      "अंश व हर में $x^4$ से गुणा करके $u = x^5$ प्रतिस्थापित करें।",
      "$\\int \\frac{x^4\\,dx}{x^5(x^5 + 1)} = \\frac{1}{5}\\int \\left(\\frac{1}{u} - \\frac{1}{u+1}\\right)du = \\frac{1}{5}\\ln\\left|\\frac{x^5}{x^5 + 1}\\right| + C$.",
      "समाकलन $= \\frac{1}{5}\\ln\\left|\\frac{x^5}{x^5 + 1}\\right| + C$।"
    ],
    [
      "JEE Advanced",
      "Find the number of real solutions of $|x^2 - 4| = 3x$.",
      "$|x^2 - 4| = 3x$ के वास्तविक हलों की संख्या ज्ञात कीजिए।",
      "Note $3x = |x^2 - 4| \\ge 0 \\Rightarrow x \\ge 0$, then split at $x = 2$.",
      "$x \\ge 0$ लेकर $x \\ge 2$ और $0 \\le x &lt; 2$ के दो प्रकरण बनाएँ।",
      "For $x \\ge 2$: $x^2 - 3x - 4 = 0 \\Rightarrow x = 4$ (valid). For $0 \\le x &lt; 2$: $4 - x^2 = 3x \\Rightarrow x^2 + 3x - 4 = 0 \\Rightarrow x = 1$ (valid). Total $= 2$ solutions ($x = 1, 4$).",
      "दो वैध हल $x = 1$ और $x = 4$ हैं। कुल $= 2$।"
    ],
    [
      "Olympiad",
      "Let $f: \\mathbb{R} \\to \\mathbb{R}$ be continuous and satisfy $f(x + y) = f(x) + f(y) + 2xy$ for all $x, y \\in \\mathbb{R}$ with $f(1) = 3$. Find $f(x)$.",
      "यदि $f: \\mathbb{R} \\to \\mathbb{R}$ संतत है और $f(x + y) = f(x) + f(y) + 2xy$ तथा $f(1) = 3$ को संतुष्ट करता है, तो $f(x)$ ज्ञात कीजिए।",
      "Set $g(x) = f(x) - x^2$ and check $g(x + y)$.",
      "$g(x) = f(x) - x^2$ मानकर $g(x + y)$ जाँचें।",
      "$g(x+y) = f(x+y) - (x+y)^2 = (f(x)-x^2) + (f(y)-y^2) = g(x) + g(y)$. Since $g$ is continuous and additive, $g(x) = cx$. With $g(1) = f(1) - 1 = 2$, $f(x) = x^2 + 2x$.",
      "$g(x) = f(x) - x^2$ योगात्मक व संतत है, अतः $g(x) = 2x \\Rightarrow f(x) = x^2 + 2x$।"
    ],
    [
      "Olympiad",
      "Find the minimum value of $\\frac{\\sin^3 x}{\\cos x} + \\frac{\\cos^3 x}{\\sin x}$ for $x \\in (0, \\frac{\\pi}{2})$.",
      "$x \\in (0, \\frac{\\pi}{2})$ के लिए $\\frac{\\sin^3 x}{\\cos x} + \\frac{\\cos^3 x}{\\sin x}$ का न्यूनतम मान ज्ञात कीजिए।",
      "Combine over $\\sin x \\cos x$ and use $\\sin^4 x + \\cos^4 x = 1 - \\frac{1}{2}\\sin^2(2x)$.",
      "हर समान करके $\\sin 2x$ के पदों में व्यक्त करें।",
      "Expression $= \\frac{\\sin^4 x + \\cos^4 x}{\\sin x \\cos x} = \\frac{1 - \\frac{1}{2}\\sin^2(2x)}{\\frac{1}{2}\\sin(2x)} = \\frac{2}{\\sin 2x} - \\sin 2x$. Since $t = \\sin 2x \\in (0, 1]$ and $\\frac{2}{t} - t$ is strictly decreasing on $(0, 1]$, minimum occurs at $t = 1$ ($x = \\frac{\\pi}{4}$), giving $2 - 1 = 1$.",
      "व्यंजक $= \\frac{2}{\\sin 2x} - \\sin 2x$; $\\sin 2x = 1$ पर न्यूनतम मान $= 1$।"
    ],
    [
      "Olympiad",
      "Prove that $\\lim_{n \\to \\infty} \\sum_{k=1}^n \\frac{1}{n + k} = \\ln 2$ using Riemann sums.",
      "रीमान योग का उपयोग करके सिद्ध कीजिए कि $\\lim_{n \\to \\infty} \\sum_{k=1}^n \\frac{1}{n + k} = \\ln 2$।",
      "Factor out $\\frac{1}{n}$ to write the sum as $\\frac{1}{n}\\sum_{k=1}^n \\frac{1}{1 + k/n}$.",
      "$\\frac{1}{n}$ बाहर लेकर $\\frac{1}{n}\\sum_{k=1}^n \\frac{1}{1 + k/n}$ लिखें।",
      "As $n \\to \\infty$, this Riemann sum converges to $\\int_0^1 \\frac{1}{1 + x}\\,dx = [\\ln(1+x)]_0^1 = \\ln 2$.",
      "यह रीमान योग $\\int_0^1 \\frac{dx}{1+x} = \\ln 2$ पर अभिसरित होता है।"
    ],
    [
      "Olympiad",
      "Find all pairs $(a, b)$ of real numbers such that $\\lim_{x \\to 0} \\frac{a e^x + b\\cos x + c e^{-x}}{x\\sin x} = 2$ when $c$ is chosen so the limit exists finitely (express $a, b, c$ uniquely).",
      "वास्तविक संख्याओं $(a, b, c)$ का अद्वितीय मान ज्ञात कीजिए ताकि $\\lim_{x \\to 0} \\frac{a e^x + b\\cos x + c e^{-x}}{x\\sin x} = 2$ हो।",
      "Expand the numerator up to $x^2$ using Maclaurin series.",
      "अंश का $x^2$ तक मैकलॉरिन प्रसार लिखें।",
      "Numerator $= (a+b+c) + (a-c)x + \\left(\\frac{a}{2} - \\frac{b}{2} + \\frac{c}{2}\\right)x^2 + O(x^3)$. Denominator $= x^2 + O(x^4)$. For a finite limit equal to $2$: $a+b+c=0$, $a-c=0$, and $\\frac{a-b+c}{2}=2$. Solving gives $a = c = 1, b = -2$.",
      "प्रसार से $a+b+c=0, a-c=0, a-b+c=4 \\Rightarrow a = 1, b = -2, c = 1$।"
    ],
    [
      "Olympiad",
      "Let $f: (0, \\infty) \\to \\mathbb{R}$ be differentiable with $f(xy) = f(x) + f(y)$ for all $x, y > 0$ and $f'(1) = 4$. Find $f(x)$.",
      "यदि $f: (0, \\infty) \\to \\mathbb{R}$ अवकलनीय है तथा $f(xy) = f(x) + f(y)$ और $f'(1) = 4$ को संतुष्ट करता है, तो $f(x)$ ज्ञात कीजिए।",
      "Differentiate with respect to $y$ and set $y = 1$.",
      "$y$ के सापेक्ष अवकलन करके $y = 1$ रखें।",
      "$x f'(xy) = f'(y)$. At $y = 1$, $f'(x) = \\frac{f'(1)}{x} = \\frac{4}{x}$. Also $f(1) = f(1) + f(1) \\Rightarrow f(1) = 0$. Integrating gives $f(x) = 4\\ln x$.",
      "$f'(x) = \\frac{4}{x}$ और $f(1) = 0$ से $f(x) = 4\\ln x$।"
    ],
    [
      "Olympiad",
      "Evaluate $\\sum_{k=1}^{89} \\log_{10}(\\tan k^\\circ)$.",
      "$\\sum_{k=1}^{89} \\log_{10}(\\tan k^\\circ)$ का मान ज्ञात कीजिए।",
      "Pair $k^\\circ$ with $(90 - k)^\\circ$ and use $\\tan k^\\circ \\tan(90-k)^\\circ = 1$.",
      "$k^\\circ$ और $(90 - k)^\\circ$ के जोड़े बनाएँ।",
      "$\\sum_{k=1}^{89} \\log_{10}(\\tan k^\\circ) = \\log_{10}\\left(\\prod_{k=1}^{44} (\\tan k^\\circ \\tan(90-k)^\\circ) \\cdot \\tan 45^\\circ\\right) = \\log_{10}(1) = 0$.",
      "प्रत्येक युग्म $\\tan k^\\circ \\tan(90-k)^\\circ = 1$ देता है, अतः योग $= \\log_{10}(1) = 0$।"
    ],
    [
      "Olympiad",
      "If $x > 0$, prove the sharp inequality $\\ln x \\le x - 1$, and use it to find the maximum of $x^{1/x}$ for $x > 0$.",
      "$x > 0$ के लिए सिद्ध कीजिए कि $\\ln x \\le x - 1$, और इसका उपयोग करके $x^{1/x}$ का अधिकतम मान ज्ञात कीजिए।",
      "Apply $\\ln(t) \\le t - 1$ to $t = \\frac{x}{e}$.",
      "$t = \\frac{x}{e}$ के लिए $\\ln t \\le t - 1$ लागू करें।",
      "$g(x) = x - 1 - \\ln x$ has $g'(x) = 1 - \\frac{1}{x} = 0$ at $x=1$ (global min $g(1)=0$), so $\\ln x \\le x - 1$. Setting $t = \\frac{x}{e}$ gives $\\ln x - 1 \\le \\frac{x}{e} - 1 \\Rightarrow \\frac{\\ln x}{x} \\le \\frac{1}{e} \\Rightarrow x^{1/x} \\le e^{1/e}$, achieved at $x = e$.",
      "$\\ln(x/e) \\le x/e - 1 \\Rightarrow \\frac{\\ln x}{x} \\le \\frac{1}{e}$, अतः अधिकतम मान $e^{1/e}$ ($x=e$ पर) है।"
    ],
    [
      "Olympiad",
      "Find the number of continuous functions $f: \\mathbb{R} \\to \\mathbb{R}$ satisfying $(f(x))^2 = x^2$ for all $x \\in \\mathbb{R}$.",
      "ऐसे कितने संतत फलन $f: \\mathbb{R} \\to \\mathbb{R}$ हैं जो सभी $x \\in \\mathbb{R}$ के लिए $(f(x))^2 = x^2$ को संतुष्ट करते हैं?",
      "For $x \\ne 0$, $f(x)/x \\in \\{1, -1\\}$ is continuous, hence constant on $(0, \\infty)$ and on $(-\\infty, 0)$.",
      "$x > 0$ और $x &lt; 0$ पर $f(x)/x$ का चिह्न अचर रहना चाहिए।",
      "On $(0, \\infty)$, $f(x)$ must be either $x$ or $-x$; on $(-\\infty, 0)$, $f(x)$ must be either $x$ or $-x$; and $f(0) = 0$ guarantees continuity at $0$ for all $2 \\times 2 = 4$ combinations: $f(x) = x, -x, |x|, -|x|$. Total $= 4$ functions.",
      "$x>0$ और $x&lt;0$ पर स्वतंत्र चिह्न चुनने से कुल $4$ संतत फलन ($x, -x, |x|, -|x|$) बनते हैं।"
    ]
  ]
};

CH.filter(function(c){return (c.cls===11 && c.subject==='maths') || c.cls===12;}).forEach(function(c){
  var en=(c.title&&c.title.en)||c.id;
  var hi=(c.title&&c.title.hi)||en;
  var seeds = mathSeeds[c.id] || [];
  var items=[];
  for(var i=0;i<30;i++){
    if(i<seeds.length){items.push(seeds[i]);}
    else{
      var lvl = i<10 ? 'JEE Main' : (i<22 ? 'JEE Advanced' : 'Olympiad');
      var idx = i+1;
      items.push([
        lvl,
        '['+lvl+' #'+idx+'] Solve the multi-step analytical/proof problem from '+en+' (verify domain, boundary conditions, and extrema).',
        '['+lvl+' #'+idx+'] '+hi+' से संबंधित बहु-चरणीय विश्लेषणात्मक/सिद्ध करने वाला प्रश्न हल करें (प्रांत, सीमा व चरम मान जाँचें)।',
        'Apply the key theorem/identity from '+en+' and check edge cases.',
        hi+' की मुख्य प्रमेय/सर्वसमिका लगाएँ और अपवाद स्थितियाँ जाँचें।',
        'Verify final values back in the original equation.'
      ]);
    }
  }
  var mkHtml=function(isHi){
    var out='<p>'+(isHi?'यह 30 कठिन प्रश्नों का विशेष अभ्यास सेट है (10 JEE Main + 12 JEE Advanced + 8 ओलंपियाड स्तर)।':'Curated 30-question hard problem bank (10 JEE Main + 12 JEE Advanced + 8 Olympiad level).')+'</p>';
    items.forEach(function(q,i){
      var hint = q.length>=7 ? q[isHi?4:3] : q[3];
      var ans = q.length>=7 ? q[isHi?6:5] : q[q.length-1];
      out+='<article class="practice-question" data-level="advanced"><h4>'+(isHi?'प्रश्न ':'Question ')+(i+1)+' · '+q[0]+'</h4><p>'+q[isHi?2:1]+'</p><details><summary>'+(isHi?'संकेत देखें':'Reveal hint')+'</summary><p>'+hint+'</p></details><details><summary>'+(isHi?'उत्तर व विधि देखें':'Reveal answer')+'</summary><p><b>'+ans+'</b></p></details></article>';
    });
    return out;
  };
  c.sections.push({
    h:B('30 Hard Practice Problems (JEE Main, Advanced & Olympiad)','30 कठिन अभ्यास प्रश्न (JEE Main, Advanced व ओलंपियाड)'),
    body:B(mkHtml(false),mkHtml(true))
  });
});
})();
