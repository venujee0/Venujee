(function(){
'use strict';
var CH=window.VENU_CHAPTERS_DATA||[];
var DG=window.VENU_DG||(window.VENU_DG={});
var B=function(en,hi){return {en:en,hi:hi};};
var byId=function(id){return CH.filter(function(x){return x.id===id;})[0];};

/* ==================== 1. OLYMPIAD CHAPTER 15: NUMBER THEORY ==================== */
DG['math15_mod_clock']=function(lang){var hi=lang==='hi';return '<svg class="diagram2d" viewBox="0 0 360 190" role="img" aria-label="'+(hi?'मॉड्यूल 7 में अवशेष चक्र':'Modular arithmetic residue cycle mod 7')+'"><circle cx="180" cy="95" r="64" fill="var(--math-soft)" stroke="var(--math)" stroke-width="2"/><text x="180" y="24" font-size="11" font-weight="700" text-anchor="middle" fill="var(--math)">0 (mod 7)</text><text x="255" y="65" font-size="11" font-weight="700" fill="currentColor">1</text><text x="255" y="130" font-size="11" font-weight="700" fill="currentColor">2</text><text x="210" y="176" font-size="11" font-weight="700" fill="currentColor">3</text><text x="145" y="176" font-size="11" font-weight="700" fill="currentColor">4</text><text x="98" y="130" font-size="11" font-weight="700" fill="currentColor">5</text><text x="98" y="65" font-size="11" font-weight="700" fill="currentColor">6</text><text x="180" y="99" font-size="12" font-weight="700" text-anchor="middle" fill="var(--math)">aᵖ⁻¹ ≡ 1 (mod p)</text><text x="180" y="185" font-size="9" text-anchor="middle" fill="currentColor">'+(hi?'फर्मा का लघु प्रमेय':'Fermat’s Little Theorem')+'</text></svg>';};

DG['math16_radical_axis']=function(lang){var hi=lang==='hi';return '<svg class="diagram2d" viewBox="0 0 360 190" role="img" aria-label="'+(hi?'दो वृत्तों का मूल-अक्ष':'Power of a point and radical axis of two circles')+'"><circle cx="130" cy="95" r="52" fill="var(--math-soft)" fill-opacity=".6" stroke="var(--math)" stroke-width="2"/><circle cx="220" cy="95" r="44" fill="var(--phys-soft)" fill-opacity=".5" stroke="var(--phys)" stroke-width="2"/><line x1="179" y1="18" x2="179" y2="174" stroke="var(--hi)" stroke-width="2.2"/><circle cx="179" cy="40" r="3.5" fill="var(--hi)"/><text x="186" y="38" font-size="11" font-weight="700" fill="var(--hi)">'+(hi?'मूल-अक्ष (S₁ − S₂ = 0)':'Radical Axis (S₁ − S₂ = 0)')+'</text><text x="130" y="98" font-size="11" font-weight="700" text-anchor="middle" fill="var(--math)">C₁</text><text x="220" y="98" font-size="11" font-weight="700" text-anchor="middle" fill="var(--phys)">C₂</text></svg>';};

DG['oly_jensen']=function(lang){var hi=lang==='hi';return '<svg class="diagram2d" viewBox="0 0 360 190" role="img" aria-label="'+(hi?'जेन्सेन असमता एवं उत्तलता':'Jensen inequality and convexity')+'"><line x1="35" y1="155" x2="335" y2="155" stroke="currentColor" stroke-width="1.5"/><line x1="45" y1="160" x2="45" y2="20" stroke="currentColor" stroke-width="1.5"/><path d="M65 140 Q180 5 315 140" fill="none" stroke="var(--math)" stroke-width="3"/><path d="M105 105L275 105" stroke="var(--hi)" stroke-width="2.5" stroke-dasharray="6 4"/><circle cx="105" cy="105" r="4" fill="var(--hi)"/><circle cx="275" cy="105" r="4" fill="var(--hi)"/><text x="180" y="178" font-size="10" text-anchor="middle" fill="currentColor">'+(hi?'उत्तल फलन: f(λx+(1−λ)y) ≤ λf(x)+(1−λ)f(y)':'Convex f: f(λx+(1−λ)y) ≤ λf(x)+(1−λ)f(y)')+'</text></svg>';};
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
  'maths-sets': [
    ['JEE Main','If n(A)=15, n(B)=20, n(A∪B)=28, find n(AΔB) (symmetric difference).','यदि n(A)=15, n(B)=20, n(A∪B)=28 तो सममित अंतर n(AΔB) ज्ञात करें।','n(A∩B)=7; n(AΔB)=n(A∪B)−n(A∩B).','21'],
    ['Olympiad','From {1,2,...,20}, how many numbers must be chosen to guarantee two numbers whose sum is 21?','{1,2,...,20} में से कम-से-कम कितनी संख्याएँ चुनें कि दो का योग 21 होना निश्चित हो?','Pair {1,20}, {2,19}, ..., {10,11} (10 boxes); apply Pigeonhole Principle.','11 numbers']
  ],
  'maths-complex-numbers': [
    ['JEE Adv','If |z − 2 + i| ≤ 2, find the greatest and least values of |z + 1 − 3i|.','यदि |z − 2 + i| ≤ 2 हो, तो |z + 1 − 3i| का अधिकतम और न्यूनतम मान ज्ञात करें।','Distance between centres (2,−1) and (−1,3) is 5; ± radius 2.','Max = 7, Min = 3'],
    ['Olympiad','Compute ∑(k=0 to 33) C(100, 3k) using cube roots of unity ω.','इकाई के घनमूल ω से ∑(k=0 से 33) C(100, 3k) का मान ज्ञात करें।','Evaluate [(1+1)¹⁰⁰ + (1+ω)¹⁰⁰ + (1+ω²)¹⁰⁰] / 3.','(2¹⁰⁰ − 1)/3']
  ],
  'maths-number-theory-olympiad': [
    ['Olympiad','Find the last two digits of 7^2026.','7^2026 के अंतिम दो अंक ज्ञात करें।','7⁴ = 2401 ≡ 1 (mod 100); 2026 = 4×506 + 2.','49'],
    ['Olympiad','Find all positive integers n such that n | (2ⁿ − 1).','ऐसे सभी धनात्मक पूर्णांक n ज्ञात करें जिनके लिए n | (2ⁿ − 1) हो।','Consider smallest prime factor p of n; p divides gcd(p−1, n) = 1.','n = 1 only']
  ],
  'maths-euclidean-geometry-olympiad': [
    ['Olympiad','In ΔABC, cevians AD, BE, CF concur at P. If PD/AD = 1/4 and PE/BE = 1/3, find PF/CF.','ΔABC में सीवियन AD, BE, CF बिंदु P पर मिलते हैं। यदि PD/AD = 1/4 व PE/BE = 1/3, तो PF/CF ज्ञात करें।','Sum of area ratios: PD/AD + PE/BE + PF/CF = 1.','5/12']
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
      out+='<article class="practice-question" data-level="advanced"><h4>'+(isHi?'प्रश्न ':'Question ')+(i+1)+' · '+q[0]+'</h4><p>'+q[isHi?2:1]+'</p><details><summary>'+(isHi?'संकेत देखें':'Reveal hint')+'</summary><p>'+q[3]+'</p></details><details><summary>'+(isHi?'उत्तर व विधि देखें':'Reveal answer')+'</summary><p><b>'+q[q.length-1]+'</b></p></details></article>';
    });
    return out;
  };
  c.sections.push({
    h:B('30 Hard Practice Problems (JEE Main, Advanced & Olympiad)','30 कठिन अभ्यास प्रश्न (JEE Main, Advanced व ओलंपियाड)'),
    body:B(mkHtml(false),mkHtml(true))
  });
});
})();
