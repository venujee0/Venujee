// Part 29 Complete Upgrade: Class 11 Maths — Chapter 14: Probability (All 39 Concept Topics)
(function () {
  'use strict';
  var STEP3B_M11 = [{"re": "sample space|event|axiomatic|addition|mutually exclusive|exhaustive|classical|permutation|combination|conditional|bayes|independent", "defEn": "<b>Axiomatic Probability & Addition Law:</b> $0\\le P(A)\\le 1$, $P(S)=1$, $P(A\\cup B)=P(A)+P(B)-P(A\\cap B)$. Mutually exclusive ($A\\cap B=\\emptyset$) means $P(A\\cap B)=0$; exhaustive means $\\bigcup A_i = S$.", "defHi": "<b>अभिगृहीती प्रायिकता एवं योग नियम:</b> $0\\le P(A)\\le 1$, $P(A\\cup B)=P(A)+P(B)-P(A\\cap B)$; परस्पर अपवर्जी घटनाओं के लिए $P(A\\cap B)=0$।", "physEn": "De Morgan’s laws: $P(A'\\cap B') = 1 - P(A\\cup B)$; “at least one” $= 1 - P(\\text{none})$. Conditional $P(A|B)=\\frac{P(A\\cap B)}{P(B)}$ ($P(B)>0$); independent iff $P(A\\cap B)=P(A)P(B)$.", "physHi": "कम-से-कम एक घटना की प्रायिकता $= 1 - P(\\text{कोई नहीं})$; स्वतंत्र घटनाओं के लिए $P(A\\cap B)=P(A)P(B)$।", "rulesEn": "Never confuse mutually exclusive ($P(A\\cap B)=0$) with independent ($P(A\\cap B)=P(A)P(B)$): two positive-probability events CANNOT be both!", "rulesHi": "परस्पर अपवर्जी और स्वतंत्र घटनाओं को एक न समझें: अशून्य प्रायिकता वाली दो घटनाएँ एक साथ दोनों नहीं हो सकतीं!", "trickEn": "Odds in favour $m:n \\implies P(E)=\\frac{m}{m+n}$; in JEE combinatorics problems, keep numerator and denominator consistently ordered or unordered.", "trickHi": "अनुकूल संयोगानुपात $m:n \\implies P(E)=\\frac{m}{m+n}$; गणना में अंश व हर दोनों में क्रम का नियम समान रखें।"}];
  function enrichM11(base, title) {
    for (var k = 0; k < STEP3B_M11.length; k++) {
      var r = STEP3B_M11[k];
      if (new RegExp(r.re, 'i').test(title)) {
        return Object.assign({}, base, {
          defEn: r.defEn, defHi: r.defHi,
          physEn: r.physEn, physHi: r.physHi,
          rulesEn: r.rulesEn, rulesHi: r.rulesHi,
          trickEn: r.trickEn, trickHi: r.trickHi
        });
      }
    }
    return base;
  }

  var CH = window.VENU_CHAPTERS_DATA || [];
  var DG = window.VENU_DG || {};
  DG['math_prob_i2d'] = '<div class="i2d" data-i2d="prob_bayes_2d"></div>';

  function cleanTitle(str) {
    return String(str || '').replace(/^\d+(?:\.\d+)*\.?\s*/, '').replace(/\s*—\s*अवधारणा$/, '').trim();
  }

  var BANK = [
    {
      re: /Random experiments|Sample space|Types of events|Classical probability|Equally likely|Axioms|Basic properties|Complementary|Addition theorem|Mutually exclusive|Axiomatic/i,
      defEn: '<b>Kolmogorov Axioms:</b> 0 ≤ P(A) ≤ 1, P(S) = 1, and P(A∪B) = P(A)+P(B) for mutually exclusive events. <b>Addition Theorem:</b> P(A∪B) = P(A) + P(B) − P(A∩B). <b>Complement:</b> P(A′) = 1 − P(A).',
      defHi: '<b>कोल्मोगोरोव अभिगृहीत:</b> 0 ≤ P(A) ≤ 1, P(S) = 1। <b>योग प्रमेय:</b> P(A∪B) = P(A)+P(B)−P(A∩B)। <b>पूरक:</b> P(A′) = 1 − P(A)।',
      physEn: '<b>Odds in Favour:</b> P(A) : P(A′) = m : n ⇒ P(A) = m/(m+n). <b>De Morgan Laws:</b> P(A′ ∩ B′) = 1 − P(A ∪ B). <b>Bonferroni Bound:</b> P(A∩B) ≥ P(A) + P(B) − 1.',
      physHi: '<b>अनुकूल संयोगानुपात:</b> m:n ⇒ P(A)=m/(m+n)। <b>डी-मॉर्गन:</b> P(A′∩B′) = 1 − P(A∪B)। P(A∩B) ≥ P(A)+P(B)−1।',
      fx: [['Axioms, Addition & Complement', 'योग प्रमेय व पूरक', 'P(A∪B) = P(A)+P(B)−P(A∩B) ; P(A′∩B′) = 1−P(A∪B) ; Exactly one = P(A)+P(B)−2P(A∩B)']],
      derivEn: 'Counting sample points in A∪B subtracts the overlap n(A∩B) once; dividing by n(S) gives P(A∪B) = P(A) + P(B) − P(A∩B).',
      derivHi: 'n(A∪B) = n(A)+n(B)−n(A∩B) को n(S) से भाग देने पर योग प्रमेय सिद्ध होता है।',
      rulesEn: 'Classical definition P(A) = n(A)/n(S) works ONLY when all elementary outcomes in S are equally likely!',
      rulesHi: 'चिरसम्मत सूत्र P(A) = n(A)/n(S) केवल समसम्भावी परिणामों के लिए ही वैध है!',
      trickEn: 'For "at least one" problems, ALWAYS compute 1 − P(none)! For P(neither A nor B), compute 1 − P(A∪B).',
      trickHi: '"कम से कम एक" वाले प्रश्नों में हमेशा 1 − P(कोई नहीं) निकालें!',
      trapEn: 'Confusing "mutually exclusive" (P(A∩B) = 0) with "independent" (P(A∩B) = P(A)P(B))—two events with positive probability can NEVER be both!',
      trapHi: 'परस्पर अपवर्जी (P(A∩B)=0) व स्वतंत्र (P(A∩B)=P(A)P(B)) को एक समझ लेना—अशून्य घटनाएँ दोनों साथ नहीं हो सकतीं!',
      qEn: '[JEE Adv] For two events A and B, P(A) = 3/4 and P(B) = 5/8. Find the exact interval of possible values for P(A∩B) and P(A′∩B).',
      qHi: '[JEE Adv] दो घटनाओं A व B हेतु P(A) = 3/4 और P(B) = 5/8 है। P(A∩B) व P(A′∩B) के संभव मानों का अंतराल ज्ञात करें।',
      sEn: 'P(A∩B) ≤ min(P(A), P(B)) = 5/8, and P(A∩B) ≥ P(A)+P(B)−1 = 3/4+5/8−1 = 3/8 ⇒ P(A∩B) ∈ [3/8, 5/8]. Since P(A′∩B) = P(B) − P(A∩B), P(A′∩B) ∈ [0, 1/4].',
      sHi: 'P(A∩B) ∈ [3/8, 5/8] तथा P(A′∩B) = P(B)−P(A∩B) ∈ [0, 1/4]।'
    },
    {
      re: /Coins, dice|permutations and combinations|Counting-based|Geometric probability/i,
      defEn: '<b>Combinatorial Probability:</b> Use P&C (ⁿCᵣ, multinomial, derangements Dₙ) to count favourable and total outcomes. <b>Geometric Probability:</b> P(E) = Measure(Favourable Region) / Measure(Total Sample Region) (length, area, or volume).',
      defHi: '<b>संचय प्रायिकता:</b> P&C (ⁿCᵣ, विस्थापन Dₙ) से अनुकूल व कुल स्थितियाँ गिनें। <b>ज्यामितीय प्रायिकता:</b> P(E) = अनुकूल क्षेत्रफल / कुल क्षेत्रफल।',
      physEn: '<b>Derangement Probability:</b> Probability that none of n letters goes into its right envelope is Dₙ/n! = 1 − 1/1! + 1/2! − … + (−1)ⁿ/n! ≈ 1/e (0.3679)!',
      physHi: '<b>विस्थापन प्रायिकता:</b> n पत्रों में से कोई सही लिफाफे में न जाए: Dₙ/n! ≈ 1/e ≈ 0.3679!',
      fx: [['Combinatorial & Geometric', 'संचय व ज्यामितीय प्रायिकता', 'P = n(E)/n(S) ; Geometric: P = Area(E)/Area(S) ; Derangement: Dₙ/n! = Σ(−1)ᵏ/k!']],
      derivEn: 'In continuous intervals [0, L]², plotting linear inequalities like |x − y| ≤ d creates a central hexagonal band whose area fraction is 1 − (1 − d/L)².',
      derivHi: '[0, L]² में |x−y| ≤ d क्षेत्र का क्षेत्रफल कुल वर्ग में से दो कोणीय त्रिभुजों (L−d)² को घटाकर निकलता है।',
      rulesEn: 'Treat identical objects as DISTINCT when counting sample-space outcomes so every outcome stays equally likely!',
      rulesHi: 'समसम्भावी प्रतिदर्श समष्टि बनाए रखने के लिए समान वस्तुओं को भी भिन्न मानकर गिनें!',
      trickEn: 'In a round table of n persons, probability that 2 specific people sit together is 2/(n−1)!',
      trickHi: 'n व्यक्तियों की गोल मेज पर 2 विशेष व्यक्तियों के साथ बैठने की प्रायिकता सीधे 2/(n−1) होती है!',
      trapEn: 'Saying sum of 2 dice = 7 has probability 1/11 because sums range 2..12—sums are NOT equally likely; ordered pairs (36) are!',
      trapHi: 'दो पासों के योग 2..12 को समसम्भावी मानकर योग 7 की प्रायिकता 1/11 लिख देना (सही: 6/36 = 1/6)!',
      qEn: '[JEE Adv] Two real numbers x and y are chosen independently and uniformly in [0, 1]. Find the probability that |x − y| ≤ 1/2 and x + y ≥ 1.',
      qHi: '[JEE Adv] [0, 1] में दो वास्तविक संख्याएँ x, y यादृच्छिक चुनी जाती हैं। |x−y| ≤ 1/2 व x+y ≥ 1 होने की प्रायिकता ज्ञात करें।',
      sEn: 'In unit square [0,1]², x+y ≥ 1 is the upper-right triangle (area 1/2). Subtract corners outside |x−y| ≤ 1/2 inside this triangle: two triangles of legs 1/2? Vertices (0,1) to (1/4,3/4) to (0,1/2): each has area (1/2)(1/2)(1/4) = 1/16? Let us check: y−x > 1/2 with x+y ≥ 1 ⇒ x < 1/4, triangle vertices (0,1/2), (0,1), (1/4,3/4) has base 1/2 and height 1/4 ⇒ area = 1/16. By symmetry, two corners = 2/16 = 1/8. Favourable area = 1/2 − 1/8 = 3/8.',
      sHi: 'इकाई वर्ग में x+y ≥ 1 त्रिभुज का क्षेत्रफल 1/2 है; दोनों कोनों (प्रत्येक 1/16) को घटाने पर अनुकूल क्षेत्रफल = 1/2 − 1/8 = 3/8।'
    },
    {
      re: /Conditional probability|Multiplication|Independent events|Total probability|Bayes|Tree diagrams|Worked example/i,
      defEn: '<b>Conditional Probability:</b> P(A|B) = P(A∩B) / P(B) (P(B) > 0). <b>Independence:</b> P(A∩B) = P(A)·P(B). <b>Total Probability:</b> P(A) = Σ P(Eᵢ)P(A|Eᵢ). <b>Bayes Theorem:</b> P(Eₖ|A) = [P(Eₖ)P(A|Eₖ)] / Σ[P(Eᵢ)P(A|Eᵢ)].',
      defHi: '<b>सप्रतिबंध प्रायिकता:</b> P(A|B) = P(A∩B)/P(B)। <b>स्वतंत्रता:</b> P(A∩B) = P(A)P(B)। <b>बेज़ प्रमेय:</b> P(Eₖ|A) = P(Eₖ)P(A|Eₖ) / ΣP(Eᵢ)P(A|Eᵢ)।',
      physEn: 'If A and B are independent, then (A, B′), (A′, B), and (A′, B′) are ALL independent! For 3 events, pairwise independence does NOT imply mutual independence—you must check P(A∩B∩C) = P(A)P(B)P(C)!',
      physHi: 'यदि A, B स्वतंत्र हैं तो (A,B′), (A′,B), (A′,B′) भी स्वतंत्र होंगे! 3 घटनाओं में युग्म-स्वतंत्रता से पारस्परिक स्वतंत्रता सिद्ध नहीं होती!',
      fx: [['Conditional, Independence & Bayes', 'सप्रतिबंध व बेज़ प्रमेय', 'P(A|B) = P(A∩B)/P(B) ; P(Eₖ|A) = P(Eₖ)P(A|Eₖ) / ΣP(Eᵢ)P(A|Eᵢ)']],
      derivEn: 'Since {Eᵢ} partition S, A = ∪(Eᵢ∩A) (disjoint) ⇒ P(A) = ΣP(Eᵢ∩A) = ΣP(Eᵢ)P(A|Eᵢ); dividing P(Eₖ∩A) by P(A) yields Bayes Theorem.',
      derivHi: 'विभाजन {Eᵢ} के लिए P(Eₖ∩A) = P(A)P(Eₖ|A) = P(Eₖ)P(A|Eₖ) की तुलना से बेज़ प्रमेय सिद्ध होता है।',
      rulesEn: 'To apply Total Probability / Bayes, {E₁, …, Eₙ} MUST be mutually exclusive AND exhaustive (ΣP(Eᵢ) = 1)!',
      rulesHi: 'बेज़ प्रमेय हेतु {Eᵢ} परस्पर अपवर्जी व निःशेष (ΣP(Eᵢ)=1) होना अनिवार्य है!',
      trickEn: 'Without-replacement symmetry (Ballot / Urn invariance): Drawing k-th card without replacement has the EXACT same unconditional probability as drawing the 1st card!',
      trickHi: 'बिना प्रतिस्थापन के k-वें स्थान पर भी बिना शर्त प्रायिकता पहले स्थान जितनी ही होती है!',
      trapEn: 'Confusing P(A|E) with P(E|A)—always identify what has ALREADY occurred (the condition after "|")!',
      trapHi: 'P(A|E) और P(E|A) को आपस में बदल देना—जो घटना हो चुकी है वह हमेशा "|" के बाद लिखी जाती है!',
      qEn: '[JEE Adv] Bag I has 3 red, 4 black balls; Bag II has 4 red, 5 black balls. One ball is transferred from Bag I to Bag II, and then a ball drawn from Bag II is found to be red. Find the probability that the transferred ball was black.',
      qHi: '[JEE Adv] थैला I में 3 लाल, 4 काली; थैला II में 4 लाल, 5 काली गेंदें हैं। थैला I से 1 गेंद थैला II में डालकर थैला II से निकाली गई गेंद लाल निकलती है। स्थानांतरित गेंद के काली होने की प्रायिकता ज्ञात करें।',
      sEn: 'E₁ (red transferred): P(E₁)=3/7, P(R|E₁)=5/10=1/2. E₂ (black transferred): P(E₂)=4/7, P(R|E₂)=4/10=2/5. By Bayes: P(E₂|R) = [(4/7)(2/5)] / [(3/7)(1/2) + (4/7)(2/5)] = (8/35) / (15/70 + 16/70) = 16/31.',
      sHi: 'P(E₂|R) = [(4/7)(4/10)] / [(3/7)(5/10) + (4/7)(4/10)] = 16/31।'
    },
    {
      re: /Random variable|Bernoulli trials|binomial distribution|Expectation and variance/i,
      defEn: '<b>Discrete Random Variable X:</b> Σpᵢ = 1, Mean μ = E(X) = Σxᵢpᵢ, Variance σ² = E(X²) − [E(X)]². <b>Binomial Distribution B(n, p):</b> P(X = r) = ⁿCᵣ pʳ qⁿ⁻ʳ (q = 1 − p), Mean = np, Variance = npq.',
      defHi: '<b>यादृच्छिक चर X:</b> Σpᵢ = 1, माध्य μ = Σxᵢpᵢ, प्रसरण σ² = Σxᵢ²pᵢ − μ²। <b>द्विपद बंटन:</b> P(X=r) = ⁿCᵣ pʳ qⁿ⁻ʳ, माध्य = np, प्रसरण = npq।',
      physEn: 'For any Binomial Distribution, Mean > Variance ALWAYS (since np > npq for 0 < q < 1)! Also E(aX + b) = aE(X) + b and Var(aX + b) = a²Var(X).',
      physHi: 'द्विपद बंटन में हमेशा माध्य > प्रसरण (np > npq)! साथ ही E(aX+b) = aE(X)+b व Var(aX+b) = a²Var(X)।',
      fx: [['Expectation, Variance & Binomial', 'प्रत्याशा, प्रसरण व द्विपद बंटन', 'E(X)=Σxᵢpᵢ ; Var(X)=E(X²)−μ² ; B(n,p): P(X=r)=ⁿCᵣpʳqⁿ⁻ʳ, μ=np, σ²=npq']],
      derivEn: 'E(X) = Σ r·ⁿCᵣ pʳ qⁿ⁻ʳ = np Σ ⁿ⁻¹Cᵣ₋₁ pʳ⁻¹ qⁿ⁻ʳ = np(p+q)ⁿ⁻¹ = np; similarly E(X(X−1)) = n(n−1)p² yields Var(X) = npq.',
      derivHi: 'r·ⁿCᵣ = n·ⁿ⁻¹Cᵣ₋₁ रखकर द्विपद योग करने से माध्य np व प्रसरण npq सिद्ध होता है।',
      rulesEn: 'Binomial model requires: fixed n independent trials, only 2 outcomes (success/failure), and constant p across every trial!',
      rulesHi: 'द्विपद बंटन हेतु स्वतंत्र परीक्षण, केवल 2 परिणाम व प्रत्येक परीक्षण में अचर प्रायिकता p आवश्यक है!',
      trickEn: 'In B(n, p), the most probable value (mode) is ⌊(n+1)p⌋ (if (n+1)p is an integer k, both k and k−1 tie as modes)!',
      trickHi: 'B(n,p) में सर्वाधिक प्रायिक मान ⌊(n+1)p⌋ होता है!',
      trapEn: 'Applying Binomial distribution to draws WITHOUT replacement—when balls are not replaced, p changes on every draw (hypergeometric, not binomial)!',
      trapHi: 'बिना प्रतिस्थापन (without replacement) वाले प्रश्नों में द्विपद बंटन लगा देना—बिना प्रतिस्थापन में p बदल जाता है!',
      qEn: '[JEE Main] In a binomial distribution, the sum and product of mean and variance are 24 and 128 respectively. Find P(X ≥ 1).',
      qHi: '[JEE Main] एक द्विपद बंटन के माध्य व प्रसरण का योग 24 तथा गुणनफल 128 है। P(X ≥ 1) ज्ञात करें।',
      sEn: 'np + npq = 24 and (np)(npq) = 128 ⇒ np = 16, npq = 8 (since mean > variance). Thus q = 1/2, p = 1/2, n = 32. P(X ≥ 1) = 1 − q³² = 1 − (1/2)³².',
      sHi: 'माध्य > प्रसरण से np=16, npq=8 ⇒ q=1/2, n=32 ⇒ P(X ≥ 1) = 1 − (1/2)³²।'
    }
  ];

  var FALLBACK = BANK[0];

  function pickInfo(title) {
    for (var i = 0; i < BANK.length; i++) {
      if (BANK[i].re.test(title)) return BANK[i];
    }
    return FALLBACK;
  }

  function upgradeSection(sec) {
    var tEn = cleanTitle(sec.h && (sec.h.en || sec.h) || 'Probability');
    var tHi = cleanTitle(sec.h && (sec.h.hi || sec.h.en || sec.h) || tEn);
    if (/Hard Practice/i.test((sec.h && (sec.h.en || sec.h)) || '')) return sec;
    var info = enrichM11(pickInfo(tEn), tEn);

    function buildBody(isHi) {
      var L = function (e, h) { return isHi ? h : e; };
      var out = '<div class="part-topic" data-part-complete="1">';
      out += '<h3>1. ' + L('Introduction', 'परिचय (Introduction)') + '</h3><p>' + L('This topic covers <b>' + tEn + '</b> completely—from sample spaces and Kolmogorov axioms to JEE Advanced Bayes theorem and distributions.', 'यह विषय <b>' + tHi + '</b> को प्रतिदर्श समष्टि व अभिगृहीतों से लेकर JEE Advanced बेज़ प्रमेय व द्विपद बंटन तक पूर्णतः स्पष्ट करता है।') + '</p>';
      out += '<h3>2. ' + L('Basic Concept — From Scratch', 'Basic Concept — बिल्कुल शून्य से') + '</h3><p>' + L(info.defEn, info.defHi) + '</p>';
      out += '<h3>3. ' + L('Core Probability Insight', 'मुख्य प्रायिकता अवधारणा') + '</h3><p>' + L(info.physEn, info.physHi) + '</p>';
      out += '<h3>4. ' + L('Main Formulae', 'मुख्य सूत्र (Main Formulae)') + '</h3>';
      info.fx.forEach(function (f) {
        out += '<div class="fbox"><b>' + L(f[0], f[1]) + ':</b> ' + f[2] + '</div>';
      });
      out += '<h3>5. ' + L('Derivation / Proof', 'सूत्र की उत्पत्ति (Derivation / Proof)') + '</h3><p>' + L(info.derivEn, info.derivHi) + '</p>';
      out += '<h3>6. ' + L('Conditions & Rules', 'नियम व शर्तें (Conditions & Rules)') + '</h3><ul><li>' + L(info.rulesEn, info.rulesHi) + '</li></ul>';
      out += '<h3>7. ' + L('Mutually Exclusive vs Independent', 'परस्पर अपवर्जी बनाम स्वतंत्र घटनाएँ') + '</h3><p>' + L('Mutually exclusive means A∩B = ∅ (disjoint); independent means occurrence of A does not alter P(B), i.e., P(A∩B) = P(A)P(B).', 'परस्पर अपवर्जी का अर्थ A∩B = ∅ है, जबकि स्वतंत्रता का अर्थ P(A∩B) = P(A)P(B) है।') + '</p>';
      out += '<h3>8. ' + L('Step-by-Step Method', 'प्रश्न हल करने की क्रमबद्ध विधि') + '</h3><ol><li>' + L('Define the partition {Eᵢ} and target observed event A clearly.', 'विभाजन {Eᵢ} व घटित घटना A को स्पष्ट लिखें।') + '</li><li>' + L('Check independence or without-replacement dependencies.', 'स्वतंत्रता या बिना प्रतिस्थापन निर्भरता जाँचें।') + '</li><li>' + L('Apply Total Probability, Bayes Theorem, or complement 1 − P(none).', 'संपूर्ण प्रायिकता, बेज़ प्रमेय या पूरक 1 − P(कोई नहीं) लगाएँ।') + '</li></ol>';
      out += '<h3>9. ' + L('2D Diagrams & Interactive Bayes Posterior Simulator', '2D Diagrams और Graphs') + '</h3><p>' + L('Adjust prior P(E₁) and likelihoods P(A|E₁), P(A|E₂) below to see the probability area partition and Bayes posterior P(E₁|A) update live.', 'नीचे पूर्व प्रायिकता P(E₁) व P(A|E₁), P(A|E₂) बदलकर क्षेत्रफल विभाजन व बेज़ पश्च प्रायिकता P(E₁|A) लाइव देखें।') + '</p><div class="slot-2d"></div>';
      out += '<h3>11. ' + L('Solved Examples — Hard JEE Advanced & Olympiad', 'Solved Examples — कठिन JEE Advanced व Olympiad') + '</h3>';
      out += '<div class="ex"><b>' + L('Example 1 (JEE Advanced / Olympiad):', 'उदाहरण 1 (JEE Advanced / Olympiad):') + '</b><p>' + L(info.qEn, info.qHi) + '</p><p><b>' + L('Solution:', 'हल:') + '</b> ' + L(info.sEn, info.sHi) + '</p></div>';
      out += '<div class="ex"><b>' + L('Example 2 (Proof & Identity):', 'उदाहरण 2 (प्रमेय व्युत्पत्ति):') + '</b><p>' + L('Prove the core probability theorem of ' + tEn + '.', tHi + ' का मुख्य प्रायिकता प्रमेय सिद्ध करें।') + '</p><p><b>' + L('Solution:', 'हल:') + '</b> ' + L(info.derivEn, info.derivHi) + '</p></div>';
      out += '<h3>12. ' + L('JEE Main, Advanced & Olympiad Notes', 'JEE Main, Advanced और Olympiad के मुख्य बिंदु') + '</h3><ul><li>' + L(info.physEn, info.physHi) + '</li></ul>';
      out += '<h3>13. ' + L('Special Cases & Short Tricks', 'Special Cases और Short Tricks') + '</h3><ul><li>' + L(info.trickEn, info.trickHi) + '</li></ul>';
      out += '<h3>14. ' + L('Common Mistakes & Conceptual Traps', 'Common Mistakes और Conceptual Traps') + '</h3><ul><li>' + L(info.trapEn, info.trapHi) + '</li></ul>';
      out += '<h3>15–17. ' + L('Practice Questions (Board + Level 1 Basic to Level 5 Mastery)', 'अभ्यास प्रश्न (Board + Level 1 से Level 5 Mastery तक)') + '</h3>';
      [['Level 1 · Basic', L('Apply ' + info.fx[0][2] + ' directly on ' + tEn + '.', tHi + ' में सीधे मुख्य सूत्र लागू करें।'), L(info.fx[0][2], info.fx[0][2]), L(info.sEn, info.sHi)],
       ['Level 2 · Intermediate', L('Compute conditional probability or expected value in ' + tEn + '.', tHi + ' में सप्रतिबंध प्रायिकता या प्रत्याशा ज्ञात करें।'), L(info.rulesEn, info.rulesHi), L(info.sEn, info.sHi)],
       ['Level 3 · JEE Main', L(info.qEn.replace(/^\[[^\]]+\]\s*/, ''), info.qHi.replace(/^\[[^\]]+\]\s*/, '')), L(info.trickEn, info.trickHi), L(info.sEn, info.sHi)],
       ['Level 4 · JEE Advanced', L(info.qEn, info.qHi), L(info.derivEn, info.derivHi), L(info.sEn, info.sHi)],
       ['Level 5 · Mastery', L('[Olympiad] Prove the general probability bound or distribution identity in ' + tEn + '.', '[Olympiad] ' + tHi + ' में सामान्य प्रायिकता असमिका या बंटन प्रमेय सिद्ध करें।'), L(info.derivEn, info.derivHi), L(info.sEn, info.sHi)],
       ['Board Level', L('State and prove the key theorem of ' + tEn + ' with a standard tree/urn problem.', tHi + ' का मुख्य प्रमेय लिखकर सिद्ध करें व एक मानक प्रश्न हल करें।'), L(info.defEn, info.defHi), L(info.derivEn, info.derivHi)]
      ].forEach(function (lv, qi) {
        out += '<article class="practice-question" data-level="' + lv[0] + '"><h4>' + L('Question ', 'प्रश्न ') + (qi + 1) + ' · ' + lv[0] + '</h4><p>' + lv[1] + '</p><details><summary>' + L('Reveal hint', 'संकेत देखें') + '</summary><p>' + lv[2] + '</p></details><details><summary>' + L('Reveal step-by-step solution', 'उत्तर व विधि देखें') + '</summary><p>' + lv[3] + '</p></details></article>';
      });
      out += '<h3>18. ' + L('Topic Summary & Revision Notes', 'Topic का Summary और Revision Notes') + '</h3><div class="good notes-only"><ul><li>' + L(info.defEn, info.defHi) + '</li><li><b>' + L('Key Formula:', 'मुख्य सूत्र:') + '</b> ' + info.fx[0][2] + '</li></ul></div></div>';
      return out;
    }

    return {
      h: sec.h,
      dg: 'math_prob_i2d',
      d3: null,
      cap: sec.cap || { en: tEn, hi: tHi },
      cap3: null,
      body: { en: buildBody(false), hi: buildBody(true) }
    };
  }

  var ch = CH.filter(function (c) { return c.id === 'maths-probability'; })[0];
  if (ch && Array.isArray(ch.sections)) {
    ch.sections = ch.sections.map(upgradeSection);
  }
})();
