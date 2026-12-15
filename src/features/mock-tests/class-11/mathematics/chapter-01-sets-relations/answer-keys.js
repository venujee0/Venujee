(function(root){'use strict';var keys={
  "Q001": {
    "correctOption": 1,
    "explanation": {
      "en": "A set is well-defined when membership can be decided objectively. Primality and the bound 50 are precise; 'best', 'intelligent' and 'difficult' are subjective.",
      "hi": "समुच्चय सुस्पष्ट तब होता है जब यह वस्तुनिष्ठ रूप से तय किया जा सके कि कोई वस्तु उसमें है या नहीं। अभाज्य संख्या होना और 50 से कम होना निश्चित शर्तें हैं; 'सर्वश्रेष्ठ', 'बुद्धिमान' और 'कठिन' व्यक्तिपरक हैं।"
    }
  },
  "Q002": {
    "correctOption": 0,
    "explanation": {
      "en": "Factor x² − 5x + 6 = (x − 2)(x − 3) = 0. Thus x = 2 or 3; both are natural numbers.",
      "hi": "x² − 5x + 6 = (x − 2)(x − 3) = 0 का गुणनखंड करें। इसलिए x = 2 या 3; दोनों प्राकृतिक संख्याएँ हैं।"
    }
  },
  "Q003": {
    "correctOption": 2,
    "explanation": {
      "en": "A set with n elements has 2ⁿ subsets. Here n = 3, so |P(A)| = 2³ = 8.",
      "hi": "n अवयवों वाले समुच्चय के कुल 2ⁿ उपसमुच्चय होते हैं। यहाँ n = 3 है, इसलिए |P(A)| = 2³ = 8।"
    }
  },
  "Q004": {
    "correctOption": 0,
    "explanation": {
      "en": "A \\ B contains elements that are in A but not in B. The elements 1 and 2 satisfy this condition; 3 and 4 also belong to B.",
      "hi": "A \\ B में वे अवयव होते हैं जो A में हैं, लेकिन B में नहीं। 1 और 2 इस शर्त को पूरा करते हैं; 3 और 4, B में भी हैं।"
    }
  },
  "Q005": {
    "correctOption": 0,
    "explanation": {
      "en": "The symmetric difference contains elements belonging to exactly one of A or B. Remove the common part A ∩ B from the union A ∪ B.",
      "hi": "सममित अंतर में वे अवयव होते हैं जो A या B में से ठीक एक में हों। इसके लिए संघ A ∪ B में से साझा भाग A ∩ B हटा देते हैं।"
    }
  },
  "Q006": {
    "correctOption": 0,
    "explanation": {
      "en": "Use n(A ∪ B) = n(A) + n(B) − n(A ∩ B). Hence 30 = 15 + 20 − x, so x = 5.",
      "hi": "सूत्र n(A ∪ B) = n(A) + n(B) − n(A ∩ B) लगाएँ। अतः 30 = 15 + 20 − x, इसलिए x = 5।"
    }
  },
  "Q007": {
    "correctOption": 1,
    "explanation": {
      "en": "De Morgan’s law says the complement of a union is the intersection of the complements: (A ∪ B)′ = A′ ∩ B′.",
      "hi": "डी मॉर्गन के नियम के अनुसार संघ का पूरक, पूरकों के प्रतिच्छेद के बराबर होता है: (A ∪ B)′ = A′ ∩ B′।"
    }
  },
  "Q008": {
    "correctOption": 2,
    "explanation": {
      "en": "The intersection cannot contain more elements than the smaller set. Therefore n(A ∩ B) ≤ min(4, 3) = 3, and the maximum is 3.",
      "hi": "प्रतिच्छेद में छोटे समुच्चय से अधिक अवयव नहीं हो सकते। इसलिए n(A ∩ B) ≤ min(4, 3) = 3 और अधिकतम संख्या 3 है।"
    }
  },
  "Q009": {
    "correctOption": 2,
    "explanation": {
      "en": "There are 2⁵ = 32 subsets in total. Exclude the empty set and the set itself: 32 − 2 = 30.",
      "hi": "कुल उपसमुच्चय 2⁵ = 32 हैं। रिक्त समुच्चय और स्वयं समुच्चय को हटाएँ: 32 − 2 = 30।"
    }
  },
  "Q010": {
    "correctOption": 2,
    "explanation": {
      "en": "Every element of A is already in B. Thus the common elements of A and B are exactly the elements of A, so A ∩ B = A.",
      "hi": "A का प्रत्येक अवयव पहले से B में है। इसलिए A और B के साझा अवयव ठीक A के अवयव हैं; अतः A ∩ B = A।"
    }
  },
  "Q011": {
    "correctOption": 1,
    "explanation": {
      "en": "All diagonal pairs are present, so R is reflexive. The pair (1,2) is accompanied by (2,1), so it is symmetric. The only non-diagonal pairs connect 1 and 2, and their required compositions are already present; hence R is transitive too. Therefore it is an equivalence relation.",
      "hi": "सभी विकर्ण युग्म मौजूद हैं, इसलिए R स्वतुल्य है। (1,2) के साथ (2,1) भी है, इसलिए यह सममित है। 1 और 2 से जुड़े गैर-विकर्ण युग्मों की आवश्यक संयोजन-प्राप्तियाँ भी R में हैं; अतः R संक्रामक भी है। इसलिए यह तुल्यता संबंध है।"
    },
    "sourceKeyAudit": "The PDF answer key marks option (a), but direct transitivity checking shows the relation is transitive; the mathematically correct answer is option (b), an equivalence relation."
  },
  "Q012": {
    "correctOption": 2,
    "explanation": {
      "en": "A × B has 2 × 2 = 4 ordered pairs. Every relation is a subset of A × B, so the number of relations is 2⁴ = 16.",
      "hi": "A × B में 2 × 2 = 4 क्रमित युग्म हैं। प्रत्येक संबंध A × B का उपसमुच्चय है, इसलिए संबंधों की संख्या 2⁴ = 16 है।"
    }
  },
  "Q013": {
    "correctOption": 1,
    "explanation": {
      "en": "The integer solutions of x² + y² = 25 allow x² = 25, 16 or 9 (with y² = 0, 9 or 16 respectively). Thus x can be −5, −4, −3, 0, 3, 4 or 5.",
      "hi": "x² + y² = 25 के पूर्णांक हलों में x² = 25, 16 या 9 हो सकता है (तदनुसार y² = 0, 9 या 16)। इसलिए x के मान −5, −4, −3, 0, 3, 4 और 5 हैं।"
    }
  },
  "Q014": {
    "correctOption": 0,
    "explanation": {
      "en": "Reflexivity requires every element to be related to itself. Therefore every diagonal pair (a,a) must belong to R.",
      "hi": "स्वतुल्यता के लिए प्रत्येक अवयव का स्वयं से संबंधित होना आवश्यक है। इसलिए प्रत्येक विकर्ण युग्म (a,a), R में होना चाहिए।"
    }
  },
  "Q015": {
    "correctOption": 1,
    "explanation": {
      "en": "A × B contains pq ordered pairs, giving 2^(pq) possible subsets (relations). Excluding the empty relation leaves 2^(pq) − 1.",
      "hi": "A × B में pq क्रमित युग्म हैं, इसलिए उसके 2^(pq) उपसमुच्चय (संबंध) हैं। रिक्त संबंध हटाने पर 2^(pq) − 1 बचते हैं।"
    }
  },
  "Q016": {
    "correctOption": 0,
    "explanation": {
      "en": "Taking ℕ as the positive integers, x = 10 − 2y must also be positive. This gives y = 1, 2, 3, 4, so the range is {1,2,3,4}.",
      "hi": "यहाँ ℕ को धनात्मक पूर्णांकों का समुच्चय मानते हैं। x = 10 − 2y भी धनात्मक होना चाहिए। इससे y = 1, 2, 3, 4 मिलते हैं; अतः परिसर {1,2,3,4} है।"
    }
  },
  "Q017": {
    "correctOption": 1,
    "explanation": {
      "en": "The distinct letters are M, A, T, H, E, I, C and S. There are 8 distinct letters; repeated occurrences are counted only once.",
      "hi": "अलग-अलग अक्षर M, A, T, H, E, I, C और S हैं। कुल 8 अलग अक्षर हैं; दोहराए गए अक्षर को केवल एक बार गिनते हैं।"
    }
  },
  "Q018": {
    "correctOption": 2,
    "explanation": {
      "en": "The strict inequality at 2 excludes 2, so use a round bracket. The inequality x ≤ 7 includes 7, so use a square bracket: (2,7].",
      "hi": "2 पर सख्त असमानता होने से 2 शामिल नहीं है, इसलिए गोल कोष्ठक लगेगा। x ≤ 7 होने से 7 शामिल है, इसलिए वर्ग कोष्ठक लगेगा: (2,7]।"
    }
  },
  "Q019": {
    "correctOption": 1,
    "explanation": {
      "en": "An empty intersection means A and B have no common element. Such sets are called disjoint sets.",
      "hi": "रिक्त प्रतिच्छेद का अर्थ है कि A और B में कोई साझा अवयव नहीं है। ऐसे समुच्चय वियुक्त समुच्चय कहलाते हैं।"
    }
  },
  "Q020": {
    "correctOption": 1,
    "explanation": {
      "en": "The Cartesian product has n(A) × n(B) ordered pairs. Therefore n(A × B) = 2 × 3 = 6.",
      "hi": "कार्तीय गुणनफल में n(A) × n(B) क्रमित युग्म होते हैं। इसलिए n(A × B) = 2 × 3 = 6।"
    }
  },
  "Q021": {
    "correctOption": 0,
    "explanation": {
      "en": "The empty set has no elements, so it is a subset of every set.",
      "hi": "रिक्त समुच्चय में कोई अवयव नहीं होता, इसलिए वह प्रत्येक समुच्चय का उपसमुच्चय होता है।"
    }
  },
  "Q022": {
    "correctOption": 1,
    "explanation": {
      "en": "There are no common elements, so the intersection is empty.",
      "hi": "दोनों समुच्चयों में कोई समान अवयव नहीं है, इसलिए प्रतिच्छेद रिक्त समुच्चय है।"
    }
  },
  "Q023": {
    "correctOption": 2,
    "explanation": {
      "en": "For natural numbers, x² − 9 = 0 gives only x = 3, so this set is finite.",
      "hi": "प्राकृतिक संख्याओं के लिए x² − 9 = 0 से केवल x = 3 मिलता है, इसलिए यह समुच्चय परिमित है।"
    }
  },
  "Q024": {
    "correctOption": 0,
    "explanation": {
      "en": "The complement consists of elements of U that are not in A.",
      "hi": "पूरक में U के वे अवयव आते हैं जो A में नहीं हैं।"
    }
  },
  "Q025": {
    "correctOption": 3,
    "explanation": {
      "en": "Equality is reflexive, symmetric and transitive; hence it is an equivalence relation.",
      "hi": "समानता स्वतुल्य, सममित और संक्रामक होती है; अतः यह तुल्यता संबंध है।"
    }
  },
  "Q026": {
    "correctOption": 0,
    "explanation": {
      "en": "Equating corresponding components gives x + 1 = 3 and y − 2 = 1, so x = 2 and y = 3.",
      "hi": "संगत अवयव बराबर करने पर x + 1 = 3 और y − 2 = 1 मिलता है। इसलिए x = 2 और y = 3।"
    }
  },
  "Q027": {
    "correctOption": 2,
    "explanation": {
      "en": "A and its complement together make the universal set: A ∪ A′ = U.",
      "hi": "A और उसका पूरक मिलकर सार्वत्रिक समुच्चय बनाते हैं: A ∪ A′ = U।"
    }
  },
  "Q028": {
    "correctOption": 1,
    "explanation": {
      "en": "A × A has 25 pairs. The 5 diagonal pairs are compulsory; the other 20 are optional. Count = 2²⁰.",
      "hi": "A × A में 25 युग्म हैं। 5 विकर्ण युग्म अनिवार्य हैं और शेष 20 वैकल्पिक हैं। संख्या = 2²⁰।"
    }
  },
  "Q029": {
    "correctOption": 0,
    "explanation": {
      "en": "The first component comes from A and the second from B, giving (1, 3) and (2, 3).",
      "hi": "पहला अवयव A से और दूसरा B से आता है, इसलिए युग्म (1, 3) और (2, 3) हैं।"
    }
  },
  "Q030": {
    "correctOption": 0,
    "explanation": {
      "en": "Every element of A belongs to B and hence to C. Thus A ⊆ C.",
      "hi": "A का प्रत्येक अवयव B और इसलिए C में भी है। अतः A ⊆ C।"
    }
  },
  "Q031": {
    "correctOption": 0,
    "explanation": {
      "en": "Put n = 1, 2, 3 and 4 in n/(n+1). This gives 1/2, 2/3, 3/4 and 4/5 exactly.",
      "hi": "n = 1, 2, 3 और 4 रखने पर n/(n+1) से क्रमशः 1/2, 2/3, 3/4 और 4/5 मिलते हैं।"
    }
  },
  "Q032": {
    "correctOption": 1,
    "explanation": {
      "en": "The union is the disjoint sum of A\\B, B\\A and A∩B. Thus n(B\\A) = 45 − 18 − 7 = 20, and n(B) = 20 + 7 = 27.",
      "hi": "संघ, A\\B, B\\A और A∩B के असंयुक्त योग के बराबर है। अतः n(B\\A) = 45 − 18 − 7 = 20 और n(B) = 20 + 7 = 27।"
    }
  },
  "Q033": {
    "correctOption": 2,
    "explanation": {
      "en": "A relation that satisfies all three properties—reflexivity, symmetry and transitivity—is, by definition, an equivalence relation.",
      "hi": "जो संबंध तीनों गुण—स्वतुल्यता, सममितता और संक्रामकता—पूरा करता है, परिभाषा से तुल्यता संबंध कहलाता है।"
    }
  },
  "Q034": {
    "correctOption": 0,
    "explanation": {
      "en": "The identity relation contains exactly the diagonal pairs (a,a) for every a in A. For A = {1,2}, these are (1,1) and (2,2).",
      "hi": "तादात्म्य संबंध में A के प्रत्येक a के लिए केवल विकर्ण युग्म (a,a) होते हैं। A = {1,2} के लिए ये (1,1) और (2,2) हैं।"
    }
  },
  "Q035": {
    "correctOption": 2,
    "explanation": {
      "en": "P(∅) = {∅}, a one-element set. Its power set has 2¹ = 2 elements: ∅ and {∅}.",
      "hi": "P(∅) = {∅}, जिसमें एक अवयव है। इसके घात समुच्चय में 2¹ = 2 अवयव हैं: ∅ और {∅}।"
    }
  },
  "Q036": {
    "correctOption": 0,
    "explanation": {
      "en": "By inclusion–exclusion, n(T∪C) = 150 + 225 − 100 = 275. Therefore neither = 600 − 275 = 325.",
      "hi": "समावेशन–बहिष्करण से n(T∪C) = 150 + 225 − 100 = 275। इसलिए न चाय न कॉफी लेने वाले = 600 − 275 = 325।"
    }
  },
  "Q037": {
    "correctOption": 0,
    "explanation": {
      "en": "Congruence modulo 5 is reflexive, symmetric and transitive: every integer differs from itself by 0, reversing a divisible difference preserves divisibility, and sums of multiples of 5 are multiples of 5.",
      "hi": "मापांक 5 के अनुसार सर्वांगसमता स्वतुल्य, सममित और संक्रामक है: प्रत्येक पूर्णांक का स्वयं से अंतर 0 है, अंतर का चिह्न बदलने पर विभाज्यता बनी रहती है और 5 के गुणजों का योग भी 5 का गुणज है।"
    }
  },
  "Q038": {
    "correctOption": 1,
    "explanation": {
      "en": "Since y = x + 1 and both coordinates belong to A, x can be 1 through 5. The corresponding y-values are 2, 3, 4, 5 and 6.",
      "hi": "y = x + 1 है और दोनों निर्देशांक A में हैं, इसलिए x के मान 1 से 5 तक होंगे। संगत y-मान 2, 3, 4, 5 और 6 हैं।"
    }
  },
  "Q039": {
    "correctOption": 1,
    "explanation": {
      "en": "The union is smallest when the smaller set A is completely contained in B. Then A∪B = B and its size is 6.",
      "hi": "संघ न्यूनतम तब होगा जब छोटा समुच्चय A पूरी तरह B में समाहित हो। तब A∪B = B और उसकी गणनसंख्या 6 होगी।"
    }
  },
  "Q040": {
    "correctOption": 0,
    "explanation": {
      "en": "Factor the quadratics: A = {1,2} and B = {2,3}. The symmetric difference contains elements in exactly one set, so A Δ B = {1,3}.",
      "hi": "द्विघातों के गुणनखंड करने पर A = {1,2} और B = {2,3} मिलते हैं। सममित अंतर में वे अवयव होते हैं जो ठीक एक समुच्चय में हों; अतः A Δ B = {1,3}।"
    }
  },
  "Q041": {
    "correctOption": 1,
    "explanation": {
      "en": "A symmetric relation must include diagonal pairs independently (4 choices), while each of the 6 unordered off-diagonal pairs is either included in both directions or omitted. Hence 2⁴ × 2⁶ = 2¹⁰.",
      "hi": "सममित संबंध में 4 विकर्ण युग्म स्वतंत्र रूप से चुने जा सकते हैं। 6 अव्यवस्थित गैर-विकर्ण युग्मों में से प्रत्येक के लिए दोनों दिशाओं वाले युग्म साथ शामिल होंगे या दोनों बाहर रहेंगे। अतः 2⁴ × 2⁶ = 2¹⁰।"
    }
  },
  "Q042": {
    "correctOption": 0,
    "explanation": {
      "en": "Reflexivity forces all n diagonal pairs. Symmetry makes each of the n(n−1)/2 unordered off-diagonal pairs a single yes/no choice. Count = 2^[n(n−1)/2].",
      "hi": "स्वतुल्यता के कारण सभी n विकर्ण युग्म अनिवार्य हैं। सममितता के कारण n(n−1)/2 अव्यवस्थित गैर-विकर्ण युग्मों में से प्रत्येक के लिए एक स्वतंत्र हाँ/नहीं विकल्प है। संख्या = 2^[n(n−1)/2]।"
    }
  },
  "Q043": {
    "correctOption": 2,
    "explanation": {
      "en": "R is not reflexive because none of (1,1), (2,2), (3,3), (4,4) is present. It is not symmetric because (2,3) is present but (3,2) is absent.",
      "hi": "R स्वतुल्य नहीं है, क्योंकि (1,1), (2,2), (3,3), (4,4) में से कोई भी मौजूद नहीं है। यह सममित भी नहीं है, क्योंकि (2,3) मौजूद है लेकिन (3,2) मौजूद नहीं है।"
    }
  },
  "Q044": {
    "correctOption": 0,
    "explanation": {
      "en": "The printed answer 15 follows only if all 50 people speak at least one of the two languages: English-only = 50 − 35 = 15. Without that assumption, the data are insufficient to determine the number.",
      "hi": "मुद्रित उत्तर 15 तभी मिलता है जब माना जाए कि सभी 50 लोग कम-से-कम इन दोनों में से एक भाषा बोलते हैं: केवल अंग्रेज़ी = 50 − 35 = 15। यह मान्यता न हो तो दी गई जानकारी से संख्या निर्धारित नहीं की जा सकती।"
    }
  },
  "Q045": {
    "correctOption": 1,
    "explanation": {
      "en": "An equivalence relation corresponds to a partition. Since (1,2) must belong, 1 and 2 must be in the same block. The third element 3 either joins that block or forms its own block: 2 possibilities.",
      "hi": "तुल्यता संबंध एक विभाजन के अनुरूप होता है। (1,2) शामिल होने के लिए 1 और 2 एक ही खंड में होंगे। तीसरा अवयव 3 या तो उसी खंड में आएगा या अपना अलग खंड बनाएगा: कुल 2 संभावनाएँ।"
    }
  },
  "Q046": {
    "correctOption": 1,
    "explanation": {
      "en": "By De Morgan's law, A′∩B′=(A∪B)′. First n(A∪B)=200+300−100=400. Hence the complement has 700−400=300 elements.",
      "hi": "डी मॉर्गन के नियम से A′∩B′=(A∪B)′। पहले n(A∪B)=200+300−100=400। इसलिए पूरक में 700−400=300 अवयव हैं।"
    }
  },
  "Q047": {
    "correctOption": 0,
    "explanation": {
      "en": "It is reflexive because 1+a²>0, and symmetric because ab=ba. It is not transitive: take a=2, b=0, c=−2. Then 1+ab>0 and 1+bc>0, but 1+ac=−3 is not positive.",
      "hi": "यह स्वतुल्य है क्योंकि 1+a²>0, और सममित है क्योंकि ab=ba। यह संक्रामक नहीं है: a=2, b=0, c=−2 लें। तब 1+ab>0 और 1+bc>0, लेकिन 1+ac=−3 धनात्मक नहीं है।"
    }
  },
  "Q049": {
    "correctOption": 1,
    "explanation": {
      "en": "The two elements are ∅ and {∅}; these are distinct sets. A two-element set has 2²=4 subsets.",
      "hi": "इस समुच्चय के दो अलग अवयव ∅ और {∅} हैं। दो अवयवों वाले समुच्चय के 2²=4 उपसमुच्चय होते हैं।"
    }
  },
  "Q050": {
    "correctOption": 0,
    "explanation": {
      "en": "A∪B is the disjoint union of A∩B′, B∩A′ and A∩B. Thus 30=9+14+x, giving x=7.",
      "hi": "A∪B, A∩B′, B∩A′ और A∩B का असंयुक्त संघ है। अतः 30=9+14+x, जिससे x=7 मिलता है।"
    }
  },
  "Q051": {
    "correctOption": 0,
    "explanation": {
      "en": "It is reflexive since |a−a|=0, and symmetric since |a−b|=|b−a|. It is not transitive: 0 R 1 and 1 R 2, but 0 is not related to 2.",
      "hi": "यह स्वतुल्य है क्योंकि |a−a|=0, और सममित है क्योंकि |a−b|=|b−a|। यह संक्रामक नहीं है: 0 R 1 और 1 R 2, लेकिन 0 का 2 से संबंध नहीं है।"
    }
  },
  "Q052": {
    "correctOption": 0,
    "explanation": {
      "en": "There are 2⁴=16 functions in total. Exclude the two constant functions that miss one element of B: 16−2=14.",
      "hi": "कुल 2⁴=16 फलन हैं। उन दो अचर फलनों को हटाएँ जिनमें B का एक अवयव छूट जाता है: 16−2=14।"
    }
  },
  "Q053": {
    "correctOption": 1,
    "explanation": {
      "en": "There are 2⁵=32 subsets. Subsets containing no odd number use only {2,4}, giving 2²=4. Required count =32−4=28.",
      "hi": "कुल 2⁵=32 उपसमुच्चय हैं। जिनमें कोई विषम संख्या नहीं है, वे केवल {2,4} से बनेंगे: 2²=4। अपेक्षित संख्या =32−4=28।"
    }
  },
  "Q054": {
    "correctOption": 0,
    "explanation": {
      "en": "Having the same parity is reflexive, symmetric and transitive. Therefore R is an equivalence relation.",
      "hi": "समान सम-विषमता होना स्वतुल्य, सममित और संक्रामक है। इसलिए R एक तुल्यता संबंध है।"
    }
  },
  "Q055": {
    "correctOption": 2,
    "explanation": {
      "en": "By De Morgan’s law, (A∪B)′=A′∩B′. Thus A∩(A′∩B′)=(A∩A′)∩B′=∅.",
      "hi": "डी मॉर्गन के नियम से (A∪B)′=A′∩B′। अतः A∩(A′∩B′)=(A∩A′)∩B′=∅।"
    }
  },
  "Q056": {
    "correctOption": 0,
    "explanation": {
      "en": "For each of 4 diagonal pairs, inclusion is optional (2 choices). For each of 6 unordered distinct pairs, choose neither direction, one direction, or the reverse direction (3 choices). Count=2⁴×3⁶.",
      "hi": "4 विकर्ण युग्मों में प्रत्येक को शामिल करने या न करने के 2 विकल्प हैं। 6 अलग-अलग अव्यवस्थित युग्मों में दोनों दिशाएँ साथ नहीं हो सकतीं; विकल्प हैं कोई दिशा नहीं, पहली दिशा या उलटी दिशा (3 विकल्प)। संख्या=2⁴×3⁶।"
    }
  },
  "Q057": {
    "correctOption": 0,
    "explanation": {
      "en": "The union is largest when the sets are disjoint. Then n(A∪B)=3+6=9.",
      "hi": "संघ अधिकतम तब होगा जब दोनों समुच्चय असंयुक्त हों। तब n(A∪B)=3+6=9।"
    }
  },
  "Q058": {
    "correctOption": 1,
    "explanation": {
      "en": "Count by x: x=0 gives 5 values of y; x=±1 gives 3 each; x=±2 gives 1 each. Total=5+6+2=13.",
      "hi": "x के अनुसार गिनें: x=0 पर y के 5 मान; x=±1 पर प्रत्येक के 3 मान; x=±2 पर प्रत्येक के 1 मान। कुल=5+6+2=13।"
    }
  },
  "Q059": {
    "correctOption": 1,
    "explanation": {
      "en": "A number divisible by both 3 and 5 is divisible by their least common multiple, 15.",
      "hi": "जो संख्या 3 और 5 दोनों से विभाज्य है, वह उनके लघुत्तम समापवर्त्य 15 से विभाज्य होगी।"
    }
  },
  "Q060": {
    "correctOption": 0,
    "explanation": {
      "en": "Every equivalence relation must be reflexive, so it must contain all diagonal pairs. The identity relation contains only these pairs and is therefore the smallest.",
      "hi": "प्रत्येक तुल्यता संबंध स्वतुल्य होना चाहिए, इसलिए उसमें सभी विकर्ण युग्म होंगे। तादात्म्य संबंध में केवल यही युग्म होते हैं, अतः वही सबसे छोटा है।"
    }
  },
  "Q061": {
    "correctOption": 0,
    "explanation": {
      "en": "The universal relation A×A is reflexive, symmetric and transitive, and it contains every relation on A. Hence it is the largest equivalence relation.",
      "hi": "सार्वत्रिक संबंध A×A स्वतुल्य, सममित और संक्रामक है तथा A पर हर संबंध को समाहित करता है। इसलिए यही सबसे बड़ा तुल्यता संबंध है।"
    }
  },
  "Q062": {
    "correctOption": 0,
    "explanation": {
      "en": "The equal intersections show that B and C contain the same elements inside A. The equal unions show they contain the same elements outside A. Thus B=C.",
      "hi": "समान प्रतिच्छेद से पता चलता है कि A के भीतर B और C के अवयव समान हैं। समान संघ से पता चलता है कि A के बाहर भी उनके अवयव समान हैं। अतः B=C।"
    }
  },
  "Q063": {
    "correctOption": 0,
    "explanation": {
      "en": "If the universal set has at least 25 elements, A and B can be disjoint. Since no smaller intersection size than zero is possible, the minimum is 0.",
      "hi": "यदि सार्वत्रिक समुच्चय में कम-से-कम 25 अवयव हैं, तो A और B असंयुक्त हो सकते हैं। प्रतिच्छेद शून्य से कम नहीं हो सकता, इसलिए न्यूनतम 0 है।"
    }
  },
  "Q064": {
    "correctOption": 0,
    "explanation": {
      "en": "Every positive integer divides itself, and divisibility is transitive. It is not symmetric: 2 divides 4, but 4 does not divide 2.",
      "hi": "प्रत्येक धनात्मक पूर्णांक स्वयं को विभाजित करता है और विभाज्यता संक्रामक है। यह सममित नहीं है: 2, 4 को विभाजित करता है, लेकिन 4, 2 को नहीं।"
    }
  },
  "Q065": {
    "correctOption": 0,
    "explanation": {
      "en": "Element 1 is fixed as included. Each of the remaining 4 elements may be included or excluded independently, giving 2⁴=16 subsets.",
      "hi": "अवयव 1 का शामिल होना निश्चित है। शेष 4 अवयवों में से प्रत्येक को स्वतंत्र रूप से शामिल या बाहर कर सकते हैं, इसलिए 2⁴=16 उपसमुच्चय हैं।"
    }
  },
  "Q066": {
    "correctOption": 0,
    "explanation": {
      "en": "There are 2^(m²) relations in total. A reflexive relation must contain all m diagonal pairs; the other m²−m pairs are optional, giving 2^(m²−m) reflexive relations. Subtract.",
      "hi": "कुल संबंध 2^(m²) हैं। स्वतुल्य संबंध में सभी m विकर्ण युग्म अनिवार्य हैं; शेष m²−m युग्म वैकल्पिक हैं, इसलिए स्वतुल्य संबंध 2^(m²−m) हैं। इसे कुल संख्या से घटाएँ।"
    }
  },
  "Q067": {
    "correctOption": 0,
    "explanation": {
      "en": "A only = A − (A∩B) − (A∩C) + (A∩B∩C) = 40−5−4+2 = 33% of 10,000 = 3,300.",
      "hi": "केवल A = A − (A∩B) − (A∩C) + (A∩B∩C) = 40−5−4+2 = 33%। 10,000 का 33% = 3,300 परिवार।"
    }
  },
  "Q068": {
    "correctOption": 0,
    "explanation": {
      "en": "A={−4,4}. Factoring the second equation gives B={1,4}. Removing elements of B from A leaves {−4}.",
      "hi": "A={−4,4}। दूसरे समीकरण का गुणनखंड करने पर B={1,4} मिलता है। A में से B के अवयव हटाने पर {−4} बचता है।"
    }
  },
  "Q069": {
    "correctOption": 0,
    "explanation": {
      "en": "Not reflexive: 1/2≤(1/2)² is false. Not symmetric: 0≤1 is true but 1≤0 is false. Not transitive: 1 R −1 and −1 R 0, but 1 is not R-related to 0.",
      "hi": "स्वतुल्य नहीं: 1/2≤(1/2)² असत्य है। सममित नहीं: 0≤1 सत्य है, लेकिन 1≤0 असत्य है। संक्रामक नहीं: 1 R −1 और −1 R 0, लेकिन 1 का 0 से संबंध नहीं है।"
    }
  },
  "Q070": {
    "correctOption": 0,
    "explanation": {
      "en": "Always A∩B⊆A,B⊆A∪B. If union equals intersection, every element in either set must be common to both. Hence A=B.",
      "hi": "हमेशा A∩B⊆A,B⊆A∪B होता है। यदि संघ और प्रतिच्छेद बराबर हैं, तो किसी भी समुच्चय का प्रत्येक अवयव दोनों में होगा। अतः A=B।"
    }
  },
  "Q071": {
    "correctOption": 0,
    "explanation": {
      "en": "For each of the 5 elements, there are 3 independent choices: it belongs to A only, B only, or neither. It cannot belong to both. Total=3⁵.",
      "hi": "5 अवयवों में से प्रत्येक के लिए 3 स्वतंत्र विकल्प हैं: वह केवल A में हो, केवल B में हो या किसी में न हो। वह दोनों में नहीं हो सकता। कुल=3⁵।"
    }
  },
  "Q072": {
    "correctOption": 0,
    "explanation": {
      "en": "There are 5 odd and 5 even elements. For every choice of the even elements, exactly half of the 2⁵ choices of odd elements have an odd sum. Count=2⁵×2⁴=2⁹=512.",
      "hi": "समुच्चय में 5 विषम और 5 सम अवयव हैं। सम अवयवों के प्रत्येक चयन के लिए विषम अवयवों के 2⁵ चयन में से ठीक आधे चयन विषम योग देंगे। संख्या=2⁵×2⁴=2⁹=512।"
    }
  },
  "Q073": {
    "correctOption": 0,
    "explanation": {
      "en": "AΔA=∅, so R is reflexive. Symmetric difference is symmetric. Also AΔC⊆(AΔB)∪(BΔC); a union of two finite sets is finite, so R is transitive.",
      "hi": "AΔA=∅, इसलिए R स्वतुल्य है। सममित अंतर सममित होता है। साथ ही AΔC⊆(AΔB)∪(BΔC); दो परिमित समुच्चयों का संघ परिमित होता है, इसलिए R संक्रामक है।"
    }
  },
  "Q075": {
    "correctOption": 0,
    "explanation": {
      "en": "Equivalence relations correspond one-to-one with set partitions. The number of partitions of a 4-element set is the Bell number B₄=15.",
      "hi": "तुल्यता संबंध और समुच्चय के विभाजन के बीच एक-से-एक संबंध होता है। 4 अवयवों वाले समुच्चय के विभाजनों की संख्या चौथी बेल संख्या B₄=15 है।"
    }
  },
  "Q076": {
    "correctOption": 0,
    "explanation": {
      "en": "Each element of A must be in X only, Y only, or both. These are 3 choices per element, independently, giving 3ⁿ ordered pairs.",
      "hi": "A का प्रत्येक अवयव केवल X में, केवल Y में या दोनों में होना चाहिए। प्रत्येक अवयव के लिए 3 स्वतंत्र विकल्प हैं, इसलिए क्रमित युग्मों की संख्या 3ⁿ है।"
    }
  },
  "Q077": {
    "correctOption": 0,
    "explanation": {
      "en": "The class consists of all (x,y) satisfying x²+y²=3²+4²=25, which is a circle centered at the origin with radius 5.",
      "hi": "इस वर्ग में वे सभी (x,y) हैं जिनके लिए x²+y²=3²+4²=25 है। यह मूलबिंदु केंद्र और 5 त्रिज्या वाला वृत्त है।"
    }
  },
  "Q078": {
    "correctOption": 0,
    "explanation": {
      "en": "If an element belonged to both A\\C and B\\C, it would belong to A∩B but not C, contradicting A∩B⊆C. Hence the intersection is empty.",
      "hi": "यदि कोई अवयव A\\C और B\\C दोनों में होता, तो वह A∩B में होता लेकिन C में नहीं—यह A∩B⊆C के विरुद्ध है। इसलिए प्रतिच्छेद रिक्त है।"
    }
  },
  "Q079": {
    "correctOption": 1,
    "explanation": {
      "en": "A subset of {1,...,6} with no consecutive elements has at most 3 elements. The 3-element choices are {1,3,5}, {1,3,6}, {1,4,6}, {2,4,6}: exactly 4.",
      "hi": "{1,...,6} के ऐसे उपसमुच्चय में अधिकतम 3 अवयव हो सकते हैं। 3-अवयव वाले चयन हैं {1,3,5}, {1,3,6}, {1,4,6}, {2,4,6}; कुल 4।"
    }
  },
  "Q080": {
    "correctOption": 0,
    "explanation": {
      "en": "The intersection preserves all three properties: every (a,a) is in both (reflexive), reversing a pair keeps it in both (symmetric), and composing pairs stays in both (transitive).",
      "hi": "प्रतिच्छेद तीनों गुण बनाए रखता है: प्रत्येक (a,a) दोनों में है (स्वतुल्य), युग्म उलटने पर वह दोनों में रहता है (सममित), और युग्मों के संयोजन से प्राप्त युग्म दोनों में रहता है (संक्रामक)।"
    }
  },
  "Q081": {
    "correctOption": 0,
    "explanation": {
      "en": "The union is reflexive and symmetric, but may fail transitivity. For example, on {1,2,3}, take partitions {{1,2},{3}} and {{1},{2,3}}; their relation union contains 1R2 and 2R3 but not 1R3.",
      "hi": "संघ स्वतुल्य और सममित होता है, लेकिन संक्रामकता विफल हो सकती है। उदाहरण: {1,2,3} पर विभाजन {{1,2},{3}} और {{1},{2,3}} लें। इनके संबंधों के संघ में 1R2 और 2R3 हैं, लेकिन 1R3 नहीं है।"
    }
  },
  "Q082": {
    "correctOption": 0,
    "explanation": {
      "en": "A product is even exactly when the subset contains at least one even number. There are 2¹⁰⁰ total subsets; subsets containing only odd numbers are 2⁵⁰. Required count=2¹⁰⁰−2⁵⁰.",
      "hi": "गुणनफल सम तभी होगा जब उपसमुच्चय में कम-से-कम एक सम संख्या हो। कुल उपसमुच्चय 2¹⁰⁰ हैं; केवल विषम संख्याओं से बने उपसमुच्चय 2⁵⁰ हैं। अपेक्षित संख्या=2¹⁰⁰−2⁵⁰।"
    }
  },
  "Q084": {
    "correctOption": 0,
    "explanation": {
      "en": "Such a function is an involution: its cycles can only have length 1 or 2. Count = 1 (no swaps) + C(5,2) (one swap) + 15 (two disjoint swaps) = 1+10+15=26.",
      "hi": "ऐसा फलन involution कहलाता है; इसके चक्रों की लंबाई केवल 1 या 2 हो सकती है। संख्या=1 (कोई अदला-बदली नहीं)+C(5,2) (एक अदला-बदली)+15 (दो असंयुक्त अदला-बदलियाँ)=1+10+15=26।"
    }
  },
  "Q086": {
    "correctOption": 0,
    "explanation": {
      "en": "A set X belongs to both power sets exactly when X⊆A and X⊆B, equivalently X⊆A∩B. Hence P(A)∩P(B)=P(A∩B).",
      "hi": "कोई समुच्चय X दोनों घात समुच्चयों में तभी होगा जब X⊆A और X⊆B, अर्थात X⊆A∩B। इसलिए P(A)∩P(B)=P(A∩B)।"
    }
  },
  "Q087": {
    "correctOption": 0,
    "explanation": {
      "en": "Every subset of A is also a subset of A∪B, and every subset of B is also a subset of A∪B. Thus both power sets are contained in P(A∪B).",
      "hi": "A का प्रत्येक उपसमुच्चय A∪B का भी उपसमुच्चय है, और B का प्रत्येक उपसमुच्चय भी A∪B का उपसमुच्चय है। इसलिए दोनों घात समुच्चय P(A∪B) में समाहित हैं।"
    }
  },
  "Q089": {
    "correctOption": 0,
    "explanation": {
      "en": "For y=0, x=−2,−1,0,1,2: 5 pairs. For y=1 and y=−1, x can again be −2 through 2: 5 each. No |y|≥2 is possible. Total=5+5+5=15. The PDF key's option (c) is incorrect.",
      "hi": "y=0 पर x=−2,−1,0,1,2: 5 युग्म। y=1 और y=−1 पर भी x के मान −2 से 2 तक हैं: प्रत्येक के 5 युग्म। |y|≥2 संभव नहीं। कुल=5+5+5=15। PDF की answer key में विकल्प (c) गलत है।"
    },
    "sourceKeyAudit": "The printed answer key is mathematically incorrect; the correct option is recorded after independent verification."
  },
  "Q090": {
    "correctOption": 1,
    "explanation": {
      "en": "There are C(5,2)=10 ways to choose 2 non-consecutive elements. There are C(4,3)=4 ways to choose 3 non-consecutive elements. Total=10+4=14. The PDF key's option (c) is incorrect.",
      "hi": "2 गैर-क्रमागत अवयव चुनने के C(5,2)=10 तरीके हैं। 3 गैर-क्रमागत अवयव चुनने के C(4,3)=4 तरीके हैं। कुल=10+4=14। PDF की answer key में विकल्प (c) गलत है।"
    },
    "sourceKeyAudit": "The printed answer key is mathematically incorrect; the correct option is recorded after independent verification."
  },
  "Q091": {
    "correctOption": 0,
    "explanation": {
      "en": "For each element, there are four membership patterns consistent with A⊆B⊆C: in none, in C only, in B and C, or in all three. Thus 4⁵=1024.",
      "hi": "प्रत्येक अवयव के लिए A⊆B⊆C के अनुकूल चार स्थितियाँ हैं: किसी में नहीं, केवल C में, B और C में, या तीनों में। अतः 4⁵=1024।"
    }
  },
  "Q092": {
    "correctOption": 0,
    "explanation": {
      "en": "It is reflexive because a−a+√2=√2 is irrational. It is not symmetric: choose a−b=√2; then the forward expression is 2√2 (irrational), while the reverse expression is 0 (rational). It is not transitive either; choose a−b=√2 and b−c=−2√2.",
      "hi": "यह स्वतुल्य है क्योंकि a−a+√2=√2 अपरिमेय है। सममित नहीं: a−b=√2 लें; आगे का व्यंजक 2√2 अपरिमेय है, जबकि उलटी दिशा में 0 परिमेय है। संक्रामक भी नहीं: a−b=√2 और b−c=−2√2 लें।"
    }
  },
  "Q093": {
    "correctOption": 0,
    "explanation": {
      "en": "The number of k-element subsets of {1,...,n} with no consecutive elements is C(n−k+1,k). Here C(n−2,3)=56=C(8,3), so n−2=8 and n=10.",
      "hi": "{1,...,n} के ऐसे k-अवयवी उपसमुच्चयों की संख्या C(n−k+1,k) होती है जिनमें क्रमागत अवयव न हों। यहाँ C(n−2,3)=56=C(8,3), इसलिए n−2=8 और n=10।"
    }
  },
  "Q094": {
    "correctOption": 0,
    "explanation": {
      "en": "Reflexivity forces (1,1),(2,2),(3,3), and transitivity forces (1,3). The pairs (2,1) and (3,2) may each be independently present or absent, but (3,1) is forced if either reverse pair is present. Checking these cases gives 3 valid non-symmetric relations.",
      "hi": "स्वतुल्यता से (1,1),(2,2),(3,3) और संक्रामकता से (1,3) अनिवार्य हैं। (2,1) और (3,2) में से प्रत्येक उपस्थित या अनुपस्थित हो सकता है, लेकिन इनमें से कोई उलटा युग्म उपस्थित होने पर (3,1) भी अनिवार्य है। इन स्थितियों की जाँच से 3 वैध असममित संबंध मिलते हैं।"
    }
  },
  "Q095": {
    "correctOption": 0,
    "explanation": {
      "en": "The symmetric difference and intersection are disjoint and together form the union. Hence n(A∪B)=24+10=34.",
      "hi": "सममित अंतर और प्रतिच्छेद असंयुक्त होते हैं और मिलकर संघ बनाते हैं। अतः n(A∪B)=24+10=34।"
    }
  },
  "Q096": {
    "correctOption": 0,
    "explanation": {
      "en": "This relation expresses equality of the ratios a/b and c/d (with positive natural coordinates). Equality is reflexive, symmetric and transitive, so R is an equivalence relation.",
      "hi": "यह संबंध a/b और c/d के बराबर होने को व्यक्त करता है (धनात्मक प्राकृतिक निर्देशांकों के लिए)। समानता स्वतुल्य, सममित और संक्रामक है, इसलिए R तुल्यता संबंध है।"
    }
  },
  "Q097": {
    "correctOption": 0,
    "explanation": {
      "en": "For any non-empty finite set, exactly half of all subsets have odd cardinality. There are 2⁷=128 subsets, so the answer is 64.",
      "hi": "किसी भी अशून्य परिमित समुच्चय के ठीक आधे उपसमुच्चयों में विषम संख्या में अवयव होते हैं। कुल 2⁷=128 उपसमुच्चय हैं, इसलिए उत्तर 64 है।"
    }
  },
  "Q098": {
    "correctOption": 0,
    "explanation": {
      "en": "A×B has 4×3=12 ordered pairs. Every relation is a subset of A×B, so there are 2¹² relations; excluding the empty relation gives 2¹²−1=4095.",
      "hi": "A×B में 4×3=12 क्रमित युग्म हैं। प्रत्येक संबंध A×B का उपसमुच्चय है, इसलिए कुल 2¹² संबंध हैं। रिक्त संबंध हटाने पर 2¹²−1=4095 बचते हैं।"
    }
  },
  "Q099": {
    "correctOption": 0,
    "explanation": {
      "en": "Since x−x=0∈ℚ, R is reflexive. If x−y is rational, then y−x=−(x−y) is rational, so it is symmetric. If x−y and y−z are rational, their sum x−z is rational, so it is transitive.",
      "hi": "क्योंकि x−x=0∈ℚ, इसलिए R स्वतुल्य है। यदि x−y परिमेय है, तो y−x=−(x−y) भी परिमेय है, इसलिए सममित है। यदि x−y और y−z परिमेय हैं, तो उनका योग x−z परिमेय है, इसलिए संक्रामक है।"
    }
  },
  "Q101": {
    "correctOption": 0,
    "explanation": {
      "en": "For real x, x²≥0, so x²+1=0 has no real solution. The other choices are non-empty.",
      "hi": "वास्तविक x के लिए x²≥0 होता है, इसलिए x²+1=0 का कोई वास्तविक हल नहीं है। अन्य विकल्प रिक्त नहीं हैं।"
    }
  },
  "Q102": {
    "correctOption": 1,
    "explanation": {
      "en": "A={C,O,L,E,G} and B={L,U,G,A,E}. Their common letters are L, G and E, so the intersection has 3 elements.",
      "hi": "A={C,O,L,E,G} और B={L,U,G,A,E}। दोनों में L, G और E समान हैं, इसलिए प्रतिच्छेद में 3 अवयव हैं।"
    }
  },
  "Q103": {
    "correctOption": 1,
    "explanation": {
      "en": "The union is smallest when the smaller set B is contained in A. Then A∪B=A and has 8 elements.",
      "hi": "संघ न्यूनतम तब होगा जब छोटा समुच्चय B, A में समाहित हो। तब A∪B=A और उसमें 8 अवयव होंगे।"
    }
  },
  "Q104": {
    "correctOption": 0,
    "explanation": {
      "en": "The only even prime number is 2. Hence the set is {2}, a singleton.",
      "hi": "एकमात्र सम अभाज्य संख्या 2 है। इसलिए समुच्चय {2} है, जिसमें एक ही अवयव है।"
    }
  },
  "Q105": {
    "correctOption": 0,
    "explanation": {
      "en": "A pair belongs to both products only when both coordinates lie in A∩B={2,3}. Thus the intersection is {2,3}×{2,3}, containing the four listed pairs.",
      "hi": "कोई युग्म दोनों गुणनफलों में तभी होगा जब उसके दोनों निर्देशांक A∩B={2,3} में हों। अतः प्रतिच्छेद {2,3}×{2,3} है, जिसमें दिए गए चार युग्म हैं।"
    }
  },
  "Q106": {
    "correctOption": 0,
    "explanation": {
      "en": "A\\B contains the elements of A that are not in B. Removing those from A leaves exactly the elements common to A and B: A∩B.",
      "hi": "A\\B में A के वे अवयव हैं जो B में नहीं हैं। इन्हें A से हटाने पर केवल A और B के साझा अवयव बचते हैं: A∩B।"
    }
  },
  "Q107": {
    "correctOption": 0,
    "explanation": {
      "en": "A={1,2,3,4} has 4 elements, so it has 2⁴=16 subsets. Excluding the empty set leaves 15.",
      "hi": "A={1,2,3,4} में 4 अवयव हैं, इसलिए इसके 2⁴=16 उपसमुच्चय हैं। रिक्त समुच्चय हटाने पर 15 बचते हैं।"
    }
  },
  "Q108": {
    "correctOption": 0,
    "explanation": {
      "en": "Each pair has its reverse, so R is symmetric. It is not reflexive because diagonal pairs are missing, and not transitive because (1,2),(2,1) would require (1,1).",
      "hi": "प्रत्येक युग्म का उलटा युग्म मौजूद है, इसलिए R सममित है। विकर्ण युग्म न होने से यह स्वतुल्य नहीं है; और (1,2),(2,1) से (1,1) चाहिए, जो मौजूद नहीं है, इसलिए संक्रामक भी नहीं है।"
    }
  },
  "Q109": {
    "correctOption": 0,
    "explanation": {
      "en": "The positive factors are 1, 2, 3, 4, 6 and 12. There are 6.",
      "hi": "धनात्मक गुणनखंड 1, 2, 3, 4, 6 और 12 हैं। कुल 6 गुणनखंड हैं।"
    }
  },
  "Q110": {
    "correctOption": 0,
    "explanation": {
      "en": "Disjoint sets have no common elements, so no element of A is removed when taking A\\B. Hence A\\B=A.",
      "hi": "असंयुक्त समुच्चयों में कोई साझा अवयव नहीं होता, इसलिए A\\B निकालते समय A का कोई अवयव नहीं हटता। अतः A\\B=A।"
    }
  },
  "Q111": {
    "correctOption": 0,
    "explanation": {
      "en": "Reflexivity requires (1,1),(2,2) and (3,3). None is currently present, so 3 pairs must be added.",
      "hi": "स्वतुल्यता के लिए (1,1),(2,2) और (3,3) आवश्यक हैं। इनमें से कोई भी अभी मौजूद नहीं है, इसलिए 3 युग्म जोड़ने होंगे।"
    }
  },
  "Q112": {
    "correctOption": 0,
    "explanation": {
      "en": "A×A has 3×3=9 ordered pairs. Its number of subsets is 2⁹=512.",
      "hi": "A×A में 3×3=9 क्रमित युग्म हैं। इसके उपसमुच्चयों की संख्या 2⁹=512 है।"
    }
  },
  "Q113": {
    "correctOption": 0,
    "explanation": {
      "en": "Use n(A∪B)=n(A)+n(B)−n(A∩B). Thus 20=10+n(B)−4, so n(B)=14.",
      "hi": "सूत्र n(A∪B)=n(A)+n(B)−n(A∩B) लगाएँ। 20=10+n(B)−4, इसलिए n(B)=14।"
    }
  },
  "Q114": {
    "correctOption": 0,
    "explanation": {
      "en": "The endpoint −3 is included (square bracket), while 5 is excluded (round bracket). Hence [−3,5).",
      "hi": "−3 शामिल है, इसलिए वर्ग कोष्ठक लगेगा; 5 शामिल नहीं है, इसलिए गोल कोष्ठक लगेगा। अतः [−3,5)।"
    }
  },
  "Q115": {
    "correctOption": 0,
    "explanation": {
      "en": "The power set contains every subset: the empty set, the two singleton subsets, and A itself.",
      "hi": "घात समुच्चय में सभी उपसमुच्चय होते हैं: रिक्त समुच्चय, दो एक-अवयवी उपसमुच्चय और स्वयं A।"
    }
  },
  "Q116": {
    "correctOption": 0,
    "explanation": {
      "en": "The inverse relation is obtained by reversing the coordinates in every ordered pair.",
      "hi": "प्रतिलोम संबंध पाने के लिए प्रत्येक क्रमित युग्म के दोनों निर्देशांकों का स्थान बदल देते हैं।"
    }
  },
  "Q117": {
    "correctOption": 0,
    "explanation": {
      "en": "If the union adds no elements beyond A, every element of B must already belong to A. Hence B⊆A.",
      "hi": "यदि संघ में A से अतिरिक्त कोई अवयव नहीं आता, तो B का प्रत्येक अवयव पहले से A में होगा। अतः B⊆A।"
    }
  },
  "Q118": {
    "correctOption": 0,
    "explanation": {
      "en": "The condition is simply a=b. Equality is reflexive, symmetric and transitive, so R is an equivalence relation.",
      "hi": "यह शर्त केवल a=b है। समानता स्वतुल्य, सममित और संक्रामक होती है, इसलिए R तुल्यता संबंध है।"
    }
  },
  "Q119": {
    "correctOption": 0,
    "explanation": {
      "en": "A×B has 4×2=8 ordered pairs. Every relation is a subset, so there are 2⁸=256 relations.",
      "hi": "A×B में 4×2=8 क्रमित युग्म हैं। प्रत्येक संबंध इसका उपसमुच्चय है, इसलिए संबंधों की संख्या 2⁸=256 है।"
    }
  },
  "Q120": {
    "correctOption": 0,
    "explanation": {
      "en": "For real x, x² is non-negative, so x²+4 cannot equal zero. There are no real solutions; the set is empty.",
      "hi": "वास्तविक x के लिए x² ऋणात्मक नहीं हो सकता, इसलिए x²+4 शून्य नहीं हो सकता। कोई वास्तविक हल नहीं है; समुच्चय रिक्त है।"
    }
  },
  "Q121": {
    "correctOption": 0,
    "explanation": {
      "en": "AΔB contains elements in exactly one set: {1,2,3,6,7}. Its cardinality is 5.",
      "hi": "AΔB में वे अवयव हैं जो ठीक एक समुच्चय में हैं: {1,2,3,6,7}। इसकी गणनसंख्या 5 है।"
    }
  },
  "Q122": {
    "correctOption": 0,
    "explanation": {
      "en": "A∩B′=∅ means no element of A lies outside B. Therefore every element of A belongs to B, so A⊆B.",
      "hi": "A∩B′=∅ का अर्थ है कि A का कोई अवयव B के बाहर नहीं है। इसलिए A का प्रत्येक अवयव B में है और A⊆B।"
    }
  },
  "Q123": {
    "correctOption": 0,
    "explanation": {
      "en": "Infinitely many distinct circles can pass through the origin, for example with different centers and radii. The other listed sets are finite.",
      "hi": "मूलबिंदु से अनंत अलग-अलग वृत्त गुजर सकते हैं, जैसे अलग-अलग केंद्रों और त्रिज्याओं वाले वृत्त। अन्य दिए गए समुच्चय परिमित हैं।"
    }
  },
  "Q124": {
    "correctOption": 0,
    "explanation": {
      "en": "B∩∅=∅, and the Cartesian product of any set with the empty set is empty. Hence A×(B∩∅)=∅.",
      "hi": "B∩∅=∅ होता है और किसी भी समुच्चय का रिक्त समुच्चय के साथ कार्तीय गुणनफल रिक्त होता है। अतः A×(B∩∅)=∅।"
    }
  },
  "Q125": {
    "correctOption": 0,
    "explanation": {
      "en": "The complement contains elements of the universal set that are not in U. There are none, so U′=∅.",
      "hi": "पूरक में सार्वत्रिक समुच्चय के वे अवयव होते हैं जो U में नहीं हैं। ऐसा कोई अवयव नहीं है, इसलिए U′=∅।"
    }
  },
  "Q126": {
    "correctOption": 0,
    "explanation": {
      "en": "If n(A)=n, then n(P(A))=2ⁿ. Since 2ⁿ=64=2⁶, n=6.",
      "hi": "यदि n(A)=n है, तो n(P(A))=2ⁿ। चूँकि 2ⁿ=64=2⁶, इसलिए n=6।"
    }
  },
  "Q127": {
    "correctOption": 0,
    "explanation": {
      "en": "Distribute intersection: A∩(A′∪B)=(A∩A′)∪(A∩B)=∅∪(A∩B)=A∩B.",
      "hi": "वितरण नियम से A∩(A′∪B)=(A∩A′)∪(A∩B)=∅∪(A∩B)=A∩B।"
    }
  },
  "Q128": {
    "correctOption": 0,
    "explanation": {
      "en": "The primes less than 10 are 2,3,5,7. Their squares form the range {4,9,25,49}.",
      "hi": "10 से छोटी अभाज्य संख्याएँ 2,3,5,7 हैं। इनके वर्गों से परिसर {4,9,25,49} मिलता है।"
    }
  },
  "Q129": {
    "correctOption": 0,
    "explanation": {
      "en": "Each product has 2×2=4 pairs. Since A and B are disjoint, A×B and B×A have no common ordered pairs. Total=4+4=8.",
      "hi": "प्रत्येक गुणनफल में 2×2=4 युग्म हैं। A और B असंयुक्त हैं, इसलिए A×B और B×A में कोई साझा युग्म नहीं है। कुल=4+4=8।"
    }
  },
  "Q130": {
    "correctOption": 0,
    "explanation": {
      "en": "Taking complements reverses set inclusion. Thus A⊆B implies B′⊆A′.",
      "hi": "पूरक लेने पर समावेशन की दिशा उलट जाती है। इसलिए A⊆B से B′⊆A′ मिलता है।"
    }
  },
  "Q131": {
    "correctOption": 0,
    "explanation": {
      "en": "The common elements are numbers divisible by both 2 and 3, i.e. multiples of lcm(2,3)=6.",
      "hi": "साझा अवयव वे संख्याएँ हैं जो 2 और 3 दोनों से विभाज्य हों, अर्थात lcm(2,3)=6 के गुणज।"
    }
  },
  "Q132": {
    "correctOption": 0,
    "explanation": {
      "en": "This is the identity relation. It is reflexive, symmetric and transitive, so it is also an equivalence relation.",
      "hi": "यह तादात्म्य संबंध है। यह स्वतुल्य, सममित और संक्रामक है, इसलिए तुल्यता संबंध भी है।"
    }
  },
  "Q133": {
    "correctOption": 0,
    "explanation": {
      "en": "P(A) has 2³=8 elements. Its power set has 2⁸=256 subsets. Excluding the empty set and P(A) itself leaves 256−2=254 non-empty proper subsets.",
      "hi": "P(A) में 2³=8 अवयव हैं। इसके घात समुच्चय में 2⁸=256 उपसमुच्चय हैं। रिक्त समुच्चय और स्वयं P(A) हटाने पर 256−2=254 अशून्य उचित उपसमुच्चय बचते हैं।"
    }
  },
  "Q134": {
    "correctOption": 0,
    "explanation": {
      "en": "A relation on A is any subset of A×A. Since A×A has 4²=16 ordered pairs, the largest relation is A×A with 16 pairs.",
      "hi": "A पर संबंध, A×A का कोई भी उपसमुच्चय है। A×A में 4²=16 क्रमित युग्म हैं, इसलिए सबसे बड़े संबंध A×A में 16 युग्म होंगे।"
    }
  },
  "Q135": {
    "correctOption": 0,
    "explanation": {
      "en": "The left side is the symmetric difference, which excludes all common elements. It equals the full union only if there are no common elements, so A∩B=∅.",
      "hi": "बायाँ पक्ष सममित अंतर है, जिसमें साझा अवयव शामिल नहीं होते। यह पूरे संघ के बराबर तभी होगा जब कोई साझा अवयव न हो। अतः A∩B=∅।"
    }
  },
  "Q136": {
    "correctOption": 0,
    "explanation": {
      "en": "By inclusion–exclusion, the number playing at least one game is 30+25−10=45. Neither=50−45=5.",
      "hi": "समावेशन–बहिष्करण से कम-से-कम एक खेल खेलने वाले 30+25−10=45 हैं। कोई भी खेल न खेलने वाले=50−45=5।"
    }
  },
  "Q137": {
    "correctOption": 0,
    "explanation": {
      "en": "The condition is |x|=|y|. Equality of absolute values is reflexive, symmetric and transitive, so R is an equivalence relation.",
      "hi": "यह शर्त |x|=|y| के बराबर है। निरपेक्ष मानों की समानता स्वतुल्य, सममित और संक्रामक है, इसलिए R तुल्यता संबंध है।"
    }
  },
  "Q138": {
    "correctOption": 0,
    "explanation": {
      "en": "A×A has 25 pairs. The 5 diagonal pairs are compulsory in a reflexive relation; the other 20 are optional. Count=2²⁰.",
      "hi": "A×A में 25 युग्म हैं। स्वतुल्य संबंध में 5 विकर्ण युग्म अनिवार्य हैं और शेष 20 वैकल्पिक हैं। संख्या=2²⁰।"
    }
  },
  "Q139": {
    "correctOption": 0,
    "explanation": {
      "en": "n(A∪B)=n(B)+n(A\\B)=326+47=373, so option (a) is correct.",
      "hi": "n(A∪B)=n(B)+n(A\\B)=326+47=373। इसलिए सही उत्तर 373, विकल्प (a) है।"
    },
    "sourceKeyAudit": "The PDF answer key marks option (b), but direct calculation gives 373, option (a)."
  },
  "Q140": {
    "correctOption": 0,
    "explanation": {
      "en": "The usual ≤ relation is reflexive (a≤a), transitive, and antisymmetric (a≤b and b≤a imply a=b). Hence it is a partial order.",
      "hi": "सामान्य ≤ संबंध स्वतुल्य (a≤a), संक्रामक और प्रतिसममित है (a≤b तथा b≤a से a=b)। अतः यह आंशिक क्रम है।"
    }
  },
  "Q141": {
    "correctOption": 0,
    "explanation": {
      "en": "n(A×B)=n(A)n(B). Thus 12=3n(B), so n(B)=4.",
      "hi": "n(A×B)=n(A)n(B)। अतः 12=3n(B), इसलिए n(B)=4।"
    }
  },
  "Q142": {
    "correctOption": 0,
    "explanation": {
      "en": "A symmetric relation has 3 optional diagonal pairs and 3 optional off-diagonal unordered pairs, giving 2⁶=64. Reflexive symmetric relations require all 3 diagonals, leaving 2³=8. Difference=64−8=56.",
      "hi": "सममित संबंध में 3 विकर्ण युग्म और 3 अव्यवस्थित गैर-विकर्ण युग्म स्वतंत्र हैं, इसलिए 2⁶=64 संबंध हैं। स्वतुल्य सममित संबंधों में तीनों विकर्ण युग्म अनिवार्य हैं, इसलिए 2³=8 हैं। अंतर=64−8=56।"
    }
  },
  "Q143": {
    "correctOption": 0,
    "explanation": {
      "en": "By De Morgan’s law, A′∪B′=(A∩B)′. Therefore its cardinality is 800−150=650.",
      "hi": "डी मॉर्गन के नियम से A′∪B′=(A∩B)′। इसलिए इसकी गणनसंख्या 800−150=650 है।"
    }
  },
  "Q144": {
    "correctOption": 0,
    "explanation": {
      "en": "It is reflexive because x−x+√3=√3 is irrational. It is not symmetric: take x−y=√3; the forward expression is 2√3 irrational, but the reverse expression is 0 rational. It also fails transitivity by choosing differences √3 and −2√3.",
      "hi": "यह स्वतुल्य है क्योंकि x−x+√3=√3 अपरिमेय है। सममित नहीं: x−y=√3 लें; आगे का व्यंजक 2√3 अपरिमेय है, लेकिन उलटी दिशा में 0 परिमेय है। √3 और −2√3 अंतर चुनने पर संक्रामकता भी विफल होती है।"
    }
  },
  "Q146": {
    "correctOption": 0,
    "explanation": {
      "en": "A×A has 16 ordered pairs. The specified pair must be included, while the remaining 15 pairs are independently optional. Count=2¹⁵.",
      "hi": "A×A में 16 क्रमित युग्म हैं। दिया गया युग्म शामिल होना अनिवार्य है, जबकि शेष 15 युग्म स्वतंत्र रूप से शामिल या बाहर हो सकते हैं। संख्या=2¹⁵।"
    }
  },
  "Q147": {
    "correctOption": 0,
    "explanation": {
      "en": "The union is the disjoint union of the symmetric difference and intersection. Thus 50=30+n(A∩B), giving 20.",
      "hi": "संघ, सममित अंतर और प्रतिच्छेद का असंयुक्त संघ है। अतः 50=30+n(A∩B), इसलिए उत्तर 20 है।"
    }
  },
  "Q148": {
    "correctOption": 0,
    "explanation": {
      "en": "For positive natural y, x=12−3y must also be positive. y=1,2,3 gives x=9,6,3. Therefore the domain is {3,6,9}.",
      "hi": "धनात्मक प्राकृतिक y के लिए x=12−3y भी धनात्मक होना चाहिए। y=1,2,3 पर x=9,6,3 मिलता है। इसलिए प्रांत {3,6,9} है।"
    }
  },
  "Q149": {
    "correctOption": 0,
    "explanation": {
      "en": "Each product has 9 pairs. Their intersection is (A∩B)×(A∩B)={(3,3)}, with one pair. Hence the difference has 9−1=8 pairs.",
      "hi": "प्रत्येक गुणनफल में 9 युग्म हैं। उनका प्रतिच्छेद (A∩B)×(A∩B)={(3,3)} है, जिसमें 1 युग्म है। अतः अंतर में 9−1=8 युग्म हैं।"
    }
  },
  "Q150": {
    "correctOption": 1,
    "explanation": {
      "en": "Choose 2 of the 3 even numbers in C(3,2)=3 ways. Any of the 3 odd numbers may be independently included or excluded, giving 2³=8 choices. Total=3×8=24.",
      "hi": "3 सम संख्याओं में से 2 चुनने के C(3,2)=3 तरीके हैं। 3 विषम संख्याओं में से प्रत्येक को स्वतंत्र रूप से शामिल या बाहर कर सकते हैं, इसलिए 2³=8 तरीके हैं। कुल=3×8=24।"
    }
  },
  "Q151": {
    "correctOption": 0,
    "explanation": {
      "en": "For any point on the unit circle, b ranges from −1 to 1 inclusive. Every value in this interval occurs, so the range is [−1,1].",
      "hi": "इकाई वृत्त पर किसी भी बिंदु के लिए b का मान −1 से 1 तक, दोनों सिरों सहित, होता है। इस अंतराल का प्रत्येक मान संभव है, इसलिए परिसर [−1,1] है।"
    }
  },
  "Q152": {
    "correctOption": 0,
    "explanation": {
      "en": "A×B contains mn ordered pairs, so there are 2^(mn) subsets (relations). Excluding the empty relation gives 2^(mn)−1.",
      "hi": "A×B में mn क्रमित युग्म हैं, इसलिए इसके 2^(mn) उपसमुच्चय (संबंध) हैं। रिक्त संबंध हटाने पर 2^(mn)−1 बचते हैं।"
    }
  },
  "Q153": {
    "correctOption": 0,
    "explanation": {
      "en": "By inclusion–exclusion, n(A∪B∪C)=65+45+40−25−15−20+10=100. Therefore none=100−100=0.",
      "hi": "समावेशन–बहिष्करण से n(A∪B∪C)=65+45+40−25−15−20+10=100। इसलिए कोई भी न पढ़ने वाले=100−100=0।"
    }
  },
  "Q154": {
    "correctOption": 0,
    "explanation": {
      "en": "A={−2,−1,0,1,2}. Factoring x²−3x+2=(x−1)(x−2) gives B={1,2}. Removing B leaves {−2,−1,0}.",
      "hi": "A={−2,−1,0,1,2}। x²−3x+2=(x−1)(x−2) से B={1,2} मिलता है। B के अवयव हटाने पर {−2,−1,0} बचता है।"
    }
  },
  "Q155": {
    "correctOption": 0,
    "explanation": {
      "en": "It is reflexive and symmetric. It is not transitive: 0 R 2 since |0−4|=4, and 2 R 3 since |4−9|=5, but 0 is not R-related to 3 since |0−9|=9>5.",
      "hi": "यह स्वतुल्य और सममित है। संक्रामक नहीं: 0 R 2 क्योंकि |0−4|=4, और 2 R 3 क्योंकि |4−9|=5, लेकिन 0 का 3 से संबंध नहीं क्योंकि |0−9|=9>5।"
    }
  },
  "Q156": {
    "correctOption": 0,
    "explanation": {
      "en": "The two pairs force 1 and 2 into the same equivalence class. Element 3 either joins that class or forms its own class. Hence there are 2 partitions and 2 equivalence relations.",
      "hi": "दोनों युग्म 1 और 2 को एक ही तुल्यता वर्ग में रखते हैं। अवयव 3 या तो उसी वर्ग में आएगा या अपना अलग वर्ग बनाएगा। इसलिए 2 विभाजन और 2 तुल्यता संबंध हैं।"
    }
  },
  "Q157": {
    "correctOption": 0,
    "explanation": {
      "en": "The symmetric difference is largest when A and B are disjoint. Then n(AΔB)=n(A)+n(B)=4+5=9.",
      "hi": "सममित अंतर अधिकतम तब होगा जब A और B असंयुक्त हों। तब n(AΔB)=n(A)+n(B)=4+5=9।"
    }
  },
  "Q158": {
    "correctOption": 0,
    "explanation": {
      "en": "Two nonzero integers have positive product exactly when they have the same sign. Having the same sign is reflexive, symmetric and transitive.",
      "hi": "दो अशून्य पूर्णांकों का गुणनफल धनात्मक तभी होता है जब उनके चिह्न समान हों। समान चिह्न होना स्वतुल्य, सममित और संक्रामक है।"
    }
  },
  "Q159": {
    "correctOption": 0,
    "explanation": {
      "en": "P(∅)={∅} has 1 element. Its power set has 2 elements, and the power set of that set has 2²=4 elements.",
      "hi": "P(∅)={∅} में 1 अवयव है। इसके घात समुच्चय में 2 अवयव हैं और उस समुच्चय के घात समुच्चय में 2²=4 अवयव हैं।"
    }
  },
  "Q160": {
    "correctOption": 0,
    "explanation": {
      "en": "The closure must add (1,3), (2,4) and (1,4) to the original three pairs. The resulting relation has 6 pairs.",
      "hi": "संवरण में मूल तीन युग्मों के साथ (1,3), (2,4) और (1,4) जोड़ने होंगे। इस प्रकार संबंध में कुल 6 युग्म होंगे।"
    }
  },
  "Q161": {
    "correctOption": 0,
    "explanation": {
      "en": "By inclusion–exclusion, 100=50+40+30−10−8−5+x. Thus 100=97+x and x=3.",
      "hi": "समावेशन–बहिष्करण से 100=50+40+30−10−8−5+x। अतः 100=97+x और x=3।"
    }
  },
  "Q162": {
    "correctOption": 0,
    "explanation": {
      "en": "For a non-empty set of n elements, half of its 2ⁿ subsets have even cardinality. Here 2⁵/2=16.",
      "hi": "n अवयवों वाले अशून्य समुच्चय के 2ⁿ उपसमुच्चयों में आधे उपसमुच्चयों में सम संख्या में अवयव होते हैं। यहाँ 2⁵/2=16।"
    }
  },
  "Q163": {
    "correctOption": 0,
    "explanation": {
      "en": "If a−b+√5 and b−c+√5 are rational, their sum a−c+2√5 is rational. Then a−c+√5 equals a rational number minus √5, which is irrational. Thus transitivity fails.",
      "hi": "यदि a−b+√5 और b−c+√5 परिमेय हैं, तो उनका योग a−c+2√5 परिमेय है। तब a−c+√5 एक परिमेय संख्या में से √5 घटाने के बराबर है, जो अपरिमेय है। अतः संक्रामकता विफल होती है।"
    }
  },
  "Q165": {
    "correctOption": 0,
    "explanation": {
      "en": "The pairs (1,2) and (2,3) force all three elements into one equivalence class. The full relation A×A has 9 pairs; 5 are already present, so 4 must be added.",
      "hi": "(1,2) और (2,3) के कारण तीनों अवयव एक ही तुल्यता वर्ग में होंगे। पूर्ण संबंध A×A में 9 युग्म हैं; 5 पहले से मौजूद हैं, इसलिए 4 जोड़ने होंगे।"
    }
  },
  "Q166": {
    "correctOption": 0,
    "explanation": {
      "en": "n(A∪B)=7+4−2=9. The Cartesian product has 9×2=18 ordered pairs.",
      "hi": "n(A∪B)=7+4−2=9। कार्तीय गुणनफल में 9×2=18 क्रमित युग्म होंगे।"
    }
  },
  "Q167": {
    "correctOption": 0,
    "explanation": {
      "en": "For positive natural numbers, test y=1,2,3,4,5. Only y=3 gives x=4 as a positive integer. Thus R has one pair, (4,3).",
      "hi": "धनात्मक प्राकृतिक संख्याओं के लिए y=1,2,3,4,5 जाँचें। केवल y=3 पर x=4 धनात्मक पूर्णांक मिलता है। इसलिए R में केवल एक युग्म (4,3) है।"
    }
  },
  "Q168": {
    "correctOption": 0,
    "explanation": {
      "en": "The common interval is [2,4]. Removing it from the union [1,6] leaves [1,2) and (4,6]. Since 6 is included in B, the right endpoint is closed: [1,2)∪(4,6].",
      "hi": "साझा अंतराल [2,4] है। संघ [1,6] में से इसे हटाने पर [1,2) और (4,6] बचते हैं। इसलिए AΔB=[1,2)∪(4,6]।"
    }
  },
  "Q169": {
    "correctOption": 0,
    "explanation": {
      "en": "If a relation is both symmetric and antisymmetric, no off-diagonal pair can occur: (a,b) would force (b,a), and antisymmetry would then force a=b. Only diagonal pairs may be selected. There are 2³=8 choices.",
      "hi": "यदि संबंध सममित और प्रतिसममित दोनों है, तो कोई गैर-विकर्ण युग्म नहीं हो सकता: (a,b) से (b,a) आएगा और प्रतिसममितता से a=b होना पड़ेगा। केवल विकर्ण युग्म चुने जा सकते हैं। कुल 2³=8 विकल्प हैं।"
    }
  },
  "Q170": {
    "correctOption": 0,
    "explanation": {
      "en": "An injective function maps the 3 elements of A to 3 distinct elements of B. The number is 4×3×2=4P3=24.",
      "hi": "एकैकी फलन में A के 3 अवयव, B के 3 अलग-अलग अवयवों पर जाते हैं। संख्या 4×3×2=4P3=24 है।"
    }
  },
  "Q171": {
    "correctOption": 0,
    "explanation": {
      "en": "Since 1 is included, 2 is excluded. The remaining choices are independent sets of the path {3,4,5,6,7,8}. The number of subsets of 6 consecutive integers with no adjacent elements is F₈=21.",
      "hi": "1 शामिल होने के कारण 2 शामिल नहीं हो सकता। अब {3,4,5,6,7,8} से ऐसे उपसमुच्चय चुनने हैं जिनमें क्रमागत अवयव न हों। 6 क्रमागत संख्याओं के लिए संख्या F₈=21 है।"
    }
  },
  "Q172": {
    "correctOption": 0,
    "explanation": {
      "en": "Elements 1 and 2 must belong to both X and Y. Each of the remaining 3 elements may be in X only, Y only, or neither—3 choices each. Total=3³=27.",
      "hi": "1 और 2 दोनों X और Y में होने चाहिए। शेष 3 अवयवों में से प्रत्येक केवल X में, केवल Y में या किसी में नहीं हो सकता है—प्रत्येक के 3 विकल्प। कुल=3³=27।"
    }
  },
  "Q173": {
    "correctOption": 0,
    "explanation": {
      "en": "It is reflexive and symmetric. It is not transitive: take A={1}, B={1,2}, C={2}. A is comparable with B and B with C, but A and C are incomparable.",
      "hi": "यह स्वतुल्य और सममित है। संक्रामक नहीं: A={1}, B={1,2}, C={2} लें। A, B से तुलनीय है और B, C से, लेकिन A और C तुलनीय नहीं हैं।"
    }
  },
  "Q174": {
    "correctOption": 0,
    "explanation": {
      "en": "Reflexivity fixes all 4 diagonal pairs. For each of the 6 unordered pairs of distinct elements, antisymmetry allows 3 choices: neither direction, one direction, or the reverse direction. Count=3⁶=729.",
      "hi": "स्वतुल्यता के कारण सभी 4 विकर्ण युग्म निश्चित हैं। 6 अलग-अलग अव्यवस्थित युग्मों में से प्रत्येक के लिए प्रतिसममितता के अनुसार 3 विकल्प हैं: कोई दिशा नहीं, एक दिशा या उलटी दिशा। संख्या=3⁶=729।"
    }
  },
  "Q175": {
    "correctOption": 0,
    "explanation": {
      "en": "Equivalence relations correspond to partitions of the set. The fifth Bell number is B₅=52.",
      "hi": "तुल्यता संबंध समुच्चय के विभाजनों के अनुरूप होते हैं। पाँचवीं बेल संख्या B₅=52 है।"
    }
  },
  "Q176": {
    "correctOption": 0,
    "explanation": {
      "en": "For each element, the allowed states are: outside Y, in Y\\X, or in X (and therefore Y), giving 3ⁿ pairs with X⊆Y. Exclude X=Y, which gives 2ⁿ pairs. Answer=3ⁿ−2ⁿ.",
      "hi": "प्रत्येक अवयव के लिए स्थितियाँ हैं: Y के बाहर, Y\\X में, या X में (और इसलिए Y में)—कुल 3ⁿ युग्म जहाँ X⊆Y। X=Y वाले 2ⁿ युग्म हटाएँ। उत्तर=3ⁿ−2ⁿ।"
    }
  },
  "Q177": {
    "correctOption": 0,
    "explanation": {
      "en": "The usual ≤ relation on the squared norms is reflexive and transitive. It is not symmetric: (0,0) R (1,0), but (1,0) is not R-related to (0,0).",
      "hi": "वर्गित मानों के बीच सामान्य ≤ संबंध स्वतुल्य और संक्रामक है। सममित नहीं: (0,0) R (1,0), लेकिन (1,0) का (0,0) से संबंध नहीं है।"
    }
  },
  "Q178": {
    "correctOption": 0,
    "explanation": {
      "en": "The number of k-element subsets of {1,...,n} with no consecutive elements is C(n−k+1,k). Here C(12−4+1,4)=C(9,4)=126.",
      "hi": "{1,...,n} के ऐसे k-अवयवी उपसमुच्चयों की संख्या C(n−k+1,k) होती है जिनमें क्रमागत अवयव न हों। यहाँ C(9,4)=126।"
    }
  },
  "Q179": {
    "correctOption": 0,
    "explanation": {
      "en": "Symmetric difference with A is reversible: taking symmetric difference with A on both sides gives (AΔA)ΔB=(AΔA)ΔC. Since AΔA=∅, B=C.",
      "hi": "दोनों पक्षों का A के साथ फिर से सममित अंतर लेने पर (AΔA)ΔB=(AΔA)ΔC मिलता है। AΔA=∅ होने से B=C।"
    }
  },
  "Q180": {
    "correctOption": 0,
    "explanation": {
      "en": "If (a,b) and (b,c) belong to R₁∩R₂, they belong to both R₁ and R₂. Transitivity of each gives (a,c) in both, hence in the intersection.",
      "hi": "यदि (a,b) और (b,c), R₁∩R₂ में हैं, तो वे R₁ और R₂ दोनों में हैं। दोनों की संक्रामकता से (a,c) दोनों में होगा, इसलिए प्रतिच्छेद में भी होगा।"
    }
  },
  "Q181": {
    "correctOption": 0,
    "explanation": {
      "en": "There are 25 odd and 25 even numbers. For an odd-sized subset with even sum, it must contain an even number of odd elements and an odd number of even elements. Each parity class of 25 elements has 2²⁴ choices of the required parity. Total=2²⁴×2²⁴=2⁴⁸.",
      "hi": "25 विषम और 25 सम संख्याएँ हैं। विषम आकार और सम योग के लिए विषम संख्याओं में से सम संख्या तथा सम संख्याओं में से विषम संख्या चुननी होगी। 25 अवयवों वाले प्रत्येक वर्ग में अपेक्षित parity के 2²⁴ चयन हैं। कुल=2²⁴×2²⁴=2⁴⁸।"
    }
  },
  "Q183": {
    "correctOption": 0,
    "explanation": {
      "en": "Use the derangement formula D₆=6!(1−1+1/2!−1/3!+1/4!−1/5!+1/6!)=265.",
      "hi": "अव्यवस्था सूत्र लगाएँ: D₆=6!(1−1+1/2!−1/3!+1/4!−1/5!+1/6!)=265।"
    }
  },
  "Q184": {
    "correctOption": 0,
    "explanation": {
      "en": "The minimum m can be 1,2,3,4,5, with maximum m+10. Both endpoints must be included; the 9 integers strictly between them may be chosen freely. Count=5×2⁹=2560.",
      "hi": "न्यूनतम m का मान 1,2,3,4,5 हो सकता है और अधिकतम m+10 होगा। दोनों सिरों को शामिल करना है; इनके बीच की 9 संख्याओं को स्वतंत्र रूप से चुन सकते हैं। संख्या=5×2⁹=2560।"
    }
  },
  "Q185": {
    "correctOption": 0,
    "explanation": {
      "en": "Cartesian product distributes over union: (A∪B)×C=(A×C)∪(B×C). Take C=A∩B.",
      "hi": "कार्तीय गुणनफल संघ पर वितरण करता है: (A∪B)×C=(A×C)∪(B×C)। यहाँ C=A∩B रखें।"
    }
  },
  "Q187": {
    "correctOption": 0,
    "explanation": {
      "en": "If neither set contains the other, choose a∈A\\B and b∈B\\A. Then {a,b} is a subset of A∪B but is a subset of neither A nor B, contradicting the equality. Thus one set must contain the other.",
      "hi": "यदि कोई भी समुच्चय दूसरे में समाहित नहीं है, तो a∈A\\B और b∈B\\A चुनें। तब {a,b}, A∪B का उपसमुच्चय है लेकिन न A का, न B का—यह समानता के विरुद्ध है। अतः एक समुच्चय दूसरे में समाहित होना चाहिए।"
    }
  },
  "Q190": {
    "correctOption": 0,
    "explanation": {
      "en": "Write the progression as (a,a+d,a+2d), where d≥1 and a+2d≤20. For d=1 to 9, the number of starts is 20−2d. Sum=18+16+...+2=90.",
      "hi": "श्रेणी को (a,a+d,a+2d) लिखें, जहाँ d≥1 और a+2d≤20। d=1 से 9 तक आरंभिक मानों की संख्या 20−2d है। योग=18+16+...+2=90।"
    }
  },
  "Q191": {
    "correctOption": 0,
    "explanation": {
      "en": "Each of the 3 elements has 5 possible membership patterns consistent with the chain: in none, only D, C and D, B,C,D, or all four. Total=5³=125.",
      "hi": "तीन अवयवों में से प्रत्येक के लिए इस समावेशन-श्रृंखला के अनुकूल 5 स्थितियाँ हैं: किसी में नहीं, केवल D में, C और D में, B,C,D में, या चारों में। कुल=5³=125।"
    }
  },
  "Q193": {
    "correctOption": 0,
    "explanation": {
      "en": "The number of subsets of an n-element chain with no adjacent elements is Fₙ₊₂. For n=15, this is F₁₇=1597.",
      "hi": "n क्रमागत अवयवों वाले समुच्चय के ऐसे उपसमुच्चयों की संख्या Fₙ₊₂ होती है। n=15 पर F₁₇=1597।"
    }
  },
  "Q195": {
    "correctOption": 0,
    "explanation": {
      "en": "Partition elements by their membership pattern in A,B,C. The 25 elements where A and C differ are required. The remaining 10 units of pairwise-difference count can be supplied by 5 elements where A=C but B differs, so at least 30 elements are needed; this bound is attainable.",
      "hi": "A,B,C में सदस्यता के pattern के अनुसार अवयव बाँटें। A और C में अलग होने वाले 25 अवयव आवश्यक हैं। शेष pairwise-difference count 10, ऐसे 5 अवयवों से मिल सकता है जहाँ A=C लेकिन B अलग हो। इसलिए कम-से-कम 30 अवयव चाहिए और यह सीमा प्राप्त की जा सकती है।"
    }
  },
  "Q196": {
    "correctOption": 0,
    "explanation": {
      "en": "The condition is equivalent to a−b=c−d. Equality of the difference is reflexive, symmetric and transitive, so R is an equivalence relation.",
      "hi": "यह शर्त a−b=c−d के बराबर है। अंतर की समानता स्वतुल्य, सममित और संक्रामक है, इसलिए R तुल्यता संबंध है।"
    }
  },
  "Q197": {
    "correctOption": 0,
    "explanation": {
      "en": "There are 4 primes {2,3,5,7} and 4 non-primes. Subsets containing no prime are formed from the 4 non-primes: 2⁴=16. Required count=2⁸−2⁴=240.",
      "hi": "अभाज्य संख्याएँ {2,3,5,7} कुल 4 हैं और गैर-अभाज्य भी 4 हैं। कोई अभाज्य न रखने वाले उपसमुच्चय 4 गैर-अभाज्यों से बनेंगे: 2⁴=16। अपेक्षित संख्या=2⁸−2⁴=240।"
    }
  },
  "Q199": {
    "correctOption": 0,
    "explanation": {
      "en": "Factor: (x−y)(x−3y)=0. Reflexivity holds because x=y satisfies it. It is not symmetric (take x=3,y=1: relation holds, but reversed pair does not), and not transitive (3R1 and 1R1/3 hold, but 3 is not related to 1/3).",
      "hi": "गुणनखंड करें: (x−y)(x−3y)=0। स्वतुल्यता है क्योंकि x=y रखने पर शर्त पूरी होती है। सममित नहीं (x=3,y=1 लें; उलटा युग्म शर्त पूरी नहीं करता) और संक्रामक भी नहीं (3 R 1 तथा 1 R 1/3, लेकिन 3 का 1/3 से संबंध नहीं)।"
    }
  },
  "Q201": {
    "correctOption": 0,
    "explanation": {
      "en": "Equivalence relations correspond to partitions. The count is S(6,3)=90.",
      "hi": "तुल्यता संबंध समुच्चय के विभाजनों के अनुरूप होते हैं। संख्या S(6,3)=90 है।"
    }
  },
  "Q202": {
    "correctOption": 0,
    "explanation": {
      "en": "Choose k elements for X and k from the remaining 8−k for Y: Σ C(8,k)C(8−k,k)=1107.",
      "hi": "X के लिए k और शेष 8−k में से Y के लिए k चुनें: Σ C(8,k)C(8−k,k)=1107।"
    }
  },
  "Q203": {
    "correctOption": 0,
    "explanation": {
      "en": "For a k-element subset with gaps at least 3, the count is C(20−2(k−1),k). Sum over k=0,...,7 gives 2745.",
      "hi": "k अवयवों के लिए संख्या C(20−2(k−1),k) है। k=0 से 7 तक जोड़ने पर 2745 मिलता है।"
    }
  },
  "Q204": {
    "correctOption": 0,
    "explanation": {
      "en": "The singleton subsets form a basis, so the dimension equals |S|=10.",
      "hi": "एकल-अवयवी उपसमुच्चय आधार बनाते हैं, इसलिए आयाम |S|=10 है।"
    }
  },
  "Q205": {
    "correctOption": 0,
    "explanation": {
      "en": "The residue classes mod 3 among 1,...,6 each have two elements. A roots-of-unity count, including the empty set, gives 22.",
      "hi": "1 से 6 तक प्रत्येक modulo-3 अवशेष वर्ग में दो अवयव हैं। रिक्त समुच्चय सहित गणना 22 देती है।"
    }
  },
  "Q206": {
    "correctOption": 0,
    "explanation": {
      "en": "There are five numbers in each residue class mod 3. Count triples with residues (0,0,0), (1,1,1), (2,2,2), or (0,1,2): 3C(5,3)+5³=155.",
      "hi": "प्रत्येक modulo-3 वर्ग में 5 संख्याएँ हैं। तीन समान अवशेष या एक-एक 0,1,2 वाले त्रिक गिनने पर 3C(5,3)+5³=155।"
    }
  },
  "Q207": {
    "correctOption": 0,
    "explanation": {
      "en": "The established count of labelled partial orders on five elements is 4231.",
      "hi": "पाँच लेबल वाले अवयवों पर आंशिक क्रमों की ज्ञात संख्या 4231 है।"
    }
  },
  "Q208": {
    "correctOption": 0,
    "explanation": {
      "en": "Modulo 3, there are two elements in each residue class; coefficient counting gives 22 subsets.",
      "hi": "Modulo 3 प्रत्येक अवशेष वर्ग में दो अवयव हैं; गुणांक गणना से 22 उपसमुच्चय मिलते हैं।"
    }
  },
  "Q209": {
    "correctOption": 0,
    "explanation": {
      "en": "There are C(5,2)=10 optional unordered off-diagonal pairs. Excluding the empty relation gives 2¹⁰−1=1023.",
      "hi": "C(5,2)=10 वैकल्पिक अव्यवस्थित विकर्णेतर युग्म हैं। रिक्त संबंध हटाने पर 2¹⁰−1=1023।"
    }
  },
  "Q210": {
    "correctOption": 0,
    "explanation": {
      "en": "Choose the five distinct image values in increasing order: C(8,5)=56.",
      "hi": "वृद्धिमान क्रम में पाँच अलग प्रतिबिंब मान चुनें: C(8,5)=56।"
    }
  },
  "Q211": {
    "correctOption": 0,
    "explanation": {
      "en": "Each element is either included or excluded, giving 2^2=4.",
      "hi": "प्रत्येक अवयव शामिल या बाहर हो सकता है, इसलिए 2^2=4।"
    }
  },
  "Q212": {
    "correctOption": 0,
    "explanation": {
      "en": "All 3 diagonal ordered pairs are compulsory; the remaining 6 pairs are optional.",
      "hi": "सभी 3 विकर्ण क्रमित युग्म अनिवार्य हैं; शेष 6 युग्म वैकल्पिक हैं।"
    }
  },
  "Q213": {
    "correctOption": 0,
    "explanation": {
      "en": "Each diagonal pair is optional, and each unordered distinct pair is selected in both directions or neither: 2^[n(n+1)/2].",
      "hi": "प्रत्येक विकर्ण युग्म वैकल्पिक है और प्रत्येक अलग अव्यवस्थित युग्म दोनों दिशाओं में साथ चुना जाता है: 2^[n(n+1)/2]।"
    }
  },
  "Q214": {
    "correctOption": 0,
    "explanation": {
      "en": "All diagonal pairs are forbidden, leaving 20 independently selectable ordered pairs.",
      "hi": "सभी विकर्ण युग्म निषिद्ध हैं; 20 क्रमित युग्म स्वतंत्र रूप से चुने जा सकते हैं।"
    }
  },
  "Q215": {
    "correctOption": 0,
    "explanation": {
      "en": "Equivalence relations correspond one-to-one with set partitions; the Bell number B_6 gives the count.",
      "hi": "तुल्यता संबंध समुच्चय के विभाजनों के साथ एक-एक अनुरूप होते हैं; बेल संख्या B_6 यही संख्या देती है।"
    }
  },
  "Q216": {
    "correctOption": 1,
    "explanation": {
      "en": "A strictly increasing function is uniquely determined by choosing 2 distinct values from 6, giving C(6, 2) = 15.",
      "hi": "6 में से 2 भिन्न मान चुनने पर निरंतर वर्धमान फलन अद्वितीय रूप से तय होता है: C(6, 2) = 15।"
    }
  },
  "Q217": {
    "correctOption": 2,
    "explanation": {
      "en": "A strictly increasing function is uniquely determined by choosing 3 distinct values from 6, giving C(6, 3) = 20.",
      "hi": "6 में से 3 भिन्न मान चुनने पर निरंतर वर्धमान फलन अद्वितीय रूप से तय होता है: C(6, 3) = 20।"
    }
  },
  "Q218": {
    "correctOption": 3,
    "explanation": {
      "en": "A strictly increasing function is uniquely determined by choosing 4 distinct values from 6, giving C(6, 4) = 15.",
      "hi": "6 में से 4 भिन्न मान चुनने पर निरंतर वर्धमान फलन अद्वितीय रूप से तय होता है: C(6, 4) = 15।"
    }
  },
  "Q219": {
    "correctOption": 0,
    "explanation": {
      "en": "A strictly increasing function is uniquely determined by choosing 5 distinct values from 6, giving C(6, 5) = 6.",
      "hi": "6 में से 5 भिन्न मान चुनने पर निरंतर वर्धमान फलन अद्वितीय रूप से तय होता है: C(6, 5) = 6।"
    }
  },
  "Q220": {
    "correctOption": 1,
    "explanation": {
      "en": "A strictly increasing function is uniquely determined by choosing 2 distinct values from 7, giving C(7, 2) = 21.",
      "hi": "7 में से 2 भिन्न मान चुनने पर निरंतर वर्धमान फलन अद्वितीय रूप से तय होता है: C(7, 2) = 21।"
    }
  },
  "Q221": {
    "correctOption": 2,
    "explanation": {
      "en": "A strictly increasing function is uniquely determined by choosing 3 distinct values from 7, giving C(7, 3) = 35.",
      "hi": "7 में से 3 भिन्न मान चुनने पर निरंतर वर्धमान फलन अद्वितीय रूप से तय होता है: C(7, 3) = 35।"
    }
  },
  "Q222": {
    "correctOption": 3,
    "explanation": {
      "en": "A strictly increasing function is uniquely determined by choosing 4 distinct values from 7, giving C(7, 4) = 35.",
      "hi": "7 में से 4 भिन्न मान चुनने पर निरंतर वर्धमान फलन अद्वितीय रूप से तय होता है: C(7, 4) = 35।"
    }
  },
  "Q223": {
    "correctOption": 0,
    "explanation": {
      "en": "A strictly increasing function is uniquely determined by choosing 5 distinct values from 7, giving C(7, 5) = 21.",
      "hi": "7 में से 5 भिन्न मान चुनने पर निरंतर वर्धमान फलन अद्वितीय रूप से तय होता है: C(7, 5) = 21।"
    }
  },
  "Q224": {
    "correctOption": 1,
    "explanation": {
      "en": "A strictly increasing function is uniquely determined by choosing 2 distinct values from 8, giving C(8, 2) = 28.",
      "hi": "8 में से 2 भिन्न मान चुनने पर निरंतर वर्धमान फलन अद्वितीय रूप से तय होता है: C(8, 2) = 28।"
    }
  },
  "Q225": {
    "correctOption": 2,
    "explanation": {
      "en": "A strictly increasing function is uniquely determined by choosing 3 distinct values from 8, giving C(8, 3) = 56.",
      "hi": "8 में से 3 भिन्न मान चुनने पर निरंतर वर्धमान फलन अद्वितीय रूप से तय होता है: C(8, 3) = 56।"
    }
  },
  "Q226": {
    "correctOption": 3,
    "explanation": {
      "en": "A strictly increasing function is uniquely determined by choosing 4 distinct values from 8, giving C(8, 4) = 70.",
      "hi": "8 में से 4 भिन्न मान चुनने पर निरंतर वर्धमान फलन अद्वितीय रूप से तय होता है: C(8, 4) = 70।"
    }
  },
  "Q227": {
    "correctOption": 0,
    "explanation": {
      "en": "A strictly increasing function is uniquely determined by choosing 5 distinct values from 8, giving C(8, 5) = 56.",
      "hi": "8 में से 5 भिन्न मान चुनने पर निरंतर वर्धमान फलन अद्वितीय रूप से तय होता है: C(8, 5) = 56।"
    }
  },
  "Q228": {
    "correctOption": 1,
    "explanation": {
      "en": "A strictly increasing function is uniquely determined by choosing 2 distinct values from 9, giving C(9, 2) = 36.",
      "hi": "9 में से 2 भिन्न मान चुनने पर निरंतर वर्धमान फलन अद्वितीय रूप से तय होता है: C(9, 2) = 36।"
    }
  },
  "Q229": {
    "correctOption": 2,
    "explanation": {
      "en": "A strictly increasing function is uniquely determined by choosing 3 distinct values from 9, giving C(9, 3) = 84.",
      "hi": "9 में से 3 भिन्न मान चुनने पर निरंतर वर्धमान फलन अद्वितीय रूप से तय होता है: C(9, 3) = 84।"
    }
  },
  "Q230": {
    "correctOption": 3,
    "explanation": {
      "en": "A strictly increasing function is uniquely determined by choosing 4 distinct values from 9, giving C(9, 4) = 126.",
      "hi": "9 में से 4 भिन्न मान चुनने पर निरंतर वर्धमान फलन अद्वितीय रूप से तय होता है: C(9, 4) = 126।"
    }
  },
  "Q231": {
    "correctOption": 0,
    "explanation": {
      "en": "A strictly increasing function is uniquely determined by choosing 5 distinct values from 9, giving C(9, 5) = 126.",
      "hi": "9 में से 5 भिन्न मान चुनने पर निरंतर वर्धमान फलन अद्वितीय रूप से तय होता है: C(9, 5) = 126।"
    }
  },
  "Q232": {
    "correctOption": 1,
    "explanation": {
      "en": "A strictly increasing function is uniquely determined by choosing 2 distinct values from 10, giving C(10, 2) = 45.",
      "hi": "10 में से 2 भिन्न मान चुनने पर निरंतर वर्धमान फलन अद्वितीय रूप से तय होता है: C(10, 2) = 45।"
    }
  },
  "Q233": {
    "correctOption": 2,
    "explanation": {
      "en": "A strictly increasing function is uniquely determined by choosing 3 distinct values from 10, giving C(10, 3) = 120.",
      "hi": "10 में से 3 भिन्न मान चुनने पर निरंतर वर्धमान फलन अद्वितीय रूप से तय होता है: C(10, 3) = 120।"
    }
  },
  "Q234": {
    "correctOption": 3,
    "explanation": {
      "en": "A strictly increasing function is uniquely determined by choosing 4 distinct values from 10, giving C(10, 4) = 210.",
      "hi": "10 में से 4 भिन्न मान चुनने पर निरंतर वर्धमान फलन अद्वितीय रूप से तय होता है: C(10, 4) = 210।"
    }
  },
  "Q235": {
    "correctOption": 0,
    "explanation": {
      "en": "A strictly increasing function is uniquely determined by choosing 5 distinct values from 10, giving C(10, 5) = 252.",
      "hi": "10 में से 5 भिन्न मान चुनने पर निरंतर वर्धमान फलन अद्वितीय रूप से तय होता है: C(10, 5) = 252।"
    }
  },
  "Q236": {
    "correctOption": 1,
    "explanation": {
      "en": "A strictly increasing function is uniquely determined by choosing 2 distinct values from 11, giving C(11, 2) = 55.",
      "hi": "11 में से 2 भिन्न मान चुनने पर निरंतर वर्धमान फलन अद्वितीय रूप से तय होता है: C(11, 2) = 55।"
    }
  },
  "Q237": {
    "correctOption": 2,
    "explanation": {
      "en": "A strictly increasing function is uniquely determined by choosing 3 distinct values from 11, giving C(11, 3) = 165.",
      "hi": "11 में से 3 भिन्न मान चुनने पर निरंतर वर्धमान फलन अद्वितीय रूप से तय होता है: C(11, 3) = 165।"
    }
  },
  "Q238": {
    "correctOption": 3,
    "explanation": {
      "en": "A strictly increasing function is uniquely determined by choosing 4 distinct values from 11, giving C(11, 4) = 330.",
      "hi": "11 में से 4 भिन्न मान चुनने पर निरंतर वर्धमान फलन अद्वितीय रूप से तय होता है: C(11, 4) = 330।"
    }
  },
  "Q239": {
    "correctOption": 0,
    "explanation": {
      "en": "A strictly increasing function is uniquely determined by choosing 5 distinct values from 11, giving C(11, 5) = 462.",
      "hi": "11 में से 5 भिन्न मान चुनने पर निरंतर वर्धमान फलन अद्वितीय रूप से तय होता है: C(11, 5) = 462।"
    }
  },
  "Q240": {
    "correctOption": 1,
    "explanation": {
      "en": "A strictly increasing function is uniquely determined by choosing 2 distinct values from 12, giving C(12, 2) = 66.",
      "hi": "12 में से 2 भिन्न मान चुनने पर निरंतर वर्धमान फलन अद्वितीय रूप से तय होता है: C(12, 2) = 66।"
    }
  },
  "Q241": {
    "correctOption": 2,
    "explanation": {
      "en": "A strictly increasing function is uniquely determined by choosing 3 distinct values from 12, giving C(12, 3) = 220.",
      "hi": "12 में से 3 भिन्न मान चुनने पर निरंतर वर्धमान फलन अद्वितीय रूप से तय होता है: C(12, 3) = 220।"
    }
  },
  "Q242": {
    "correctOption": 3,
    "explanation": {
      "en": "A strictly increasing function is uniquely determined by choosing 4 distinct values from 12, giving C(12, 4) = 495.",
      "hi": "12 में से 4 भिन्न मान चुनने पर निरंतर वर्धमान फलन अद्वितीय रूप से तय होता है: C(12, 4) = 495।"
    }
  },
  "Q243": {
    "correctOption": 0,
    "explanation": {
      "en": "A strictly increasing function is uniquely determined by choosing 5 distinct values from 12, giving C(12, 5) = 792.",
      "hi": "12 में से 5 भिन्न मान चुनने पर निरंतर वर्धमान फलन अद्वितीय रूप से तय होता है: C(12, 5) = 792।"
    }
  },
  "Q244": {
    "correctOption": 1,
    "explanation": {
      "en": "A strictly increasing function is uniquely determined by choosing 2 distinct values from 13, giving C(13, 2) = 78.",
      "hi": "13 में से 2 भिन्न मान चुनने पर निरंतर वर्धमान फलन अद्वितीय रूप से तय होता है: C(13, 2) = 78।"
    }
  },
  "Q245": {
    "correctOption": 2,
    "explanation": {
      "en": "A strictly increasing function is uniquely determined by choosing 3 distinct values from 13, giving C(13, 3) = 286.",
      "hi": "13 में से 3 भिन्न मान चुनने पर निरंतर वर्धमान फलन अद्वितीय रूप से तय होता है: C(13, 3) = 286।"
    }
  },
  "Q246": {
    "correctOption": 3,
    "explanation": {
      "en": "A strictly increasing function is uniquely determined by choosing 4 distinct values from 13, giving C(13, 4) = 715.",
      "hi": "13 में से 4 भिन्न मान चुनने पर निरंतर वर्धमान फलन अद्वितीय रूप से तय होता है: C(13, 4) = 715।"
    }
  },
  "Q247": {
    "correctOption": 0,
    "explanation": {
      "en": "A strictly increasing function is uniquely determined by choosing 5 distinct values from 13, giving C(13, 5) = 1287.",
      "hi": "13 में से 5 भिन्न मान चुनने पर निरंतर वर्धमान फलन अद्वितीय रूप से तय होता है: C(13, 5) = 1287।"
    }
  },
  "Q248": {
    "correctOption": 1,
    "explanation": {
      "en": "A strictly increasing function is uniquely determined by choosing 2 distinct values from 14, giving C(14, 2) = 91.",
      "hi": "14 में से 2 भिन्न मान चुनने पर निरंतर वर्धमान फलन अद्वितीय रूप से तय होता है: C(14, 2) = 91।"
    }
  },
  "Q249": {
    "correctOption": 2,
    "explanation": {
      "en": "A strictly increasing function is uniquely determined by choosing 3 distinct values from 14, giving C(14, 3) = 364.",
      "hi": "14 में से 3 भिन्न मान चुनने पर निरंतर वर्धमान फलन अद्वितीय रूप से तय होता है: C(14, 3) = 364।"
    }
  },
  "Q250": {
    "correctOption": 3,
    "explanation": {
      "en": "A strictly increasing function is uniquely determined by choosing 4 distinct values from 14, giving C(14, 4) = 1001.",
      "hi": "14 में से 4 भिन्न मान चुनने पर निरंतर वर्धमान फलन अद्वितीय रूप से तय होता है: C(14, 4) = 1001।"
    }
  },
  "Q251": {
    "correctOption": 0,
    "explanation": {
      "en": "A strictly increasing function is uniquely determined by choosing 5 distinct values from 14, giving C(14, 5) = 2002.",
      "hi": "14 में से 5 भिन्न मान चुनने पर निरंतर वर्धमान फलन अद्वितीय रूप से तय होता है: C(14, 5) = 2002।"
    }
  },
  "Q252": {
    "correctOption": 1,
    "explanation": {
      "en": "A strictly increasing function is uniquely determined by choosing 2 distinct values from 15, giving C(15, 2) = 105.",
      "hi": "15 में से 2 भिन्न मान चुनने पर निरंतर वर्धमान फलन अद्वितीय रूप से तय होता है: C(15, 2) = 105।"
    }
  },
  "Q253": {
    "correctOption": 2,
    "explanation": {
      "en": "A strictly increasing function is uniquely determined by choosing 3 distinct values from 15, giving C(15, 3) = 455.",
      "hi": "15 में से 3 भिन्न मान चुनने पर निरंतर वर्धमान फलन अद्वितीय रूप से तय होता है: C(15, 3) = 455।"
    }
  },
  "Q254": {
    "correctOption": 3,
    "explanation": {
      "en": "A strictly increasing function is uniquely determined by choosing 4 distinct values from 15, giving C(15, 4) = 1365.",
      "hi": "15 में से 4 भिन्न मान चुनने पर निरंतर वर्धमान फलन अद्वितीय रूप से तय होता है: C(15, 4) = 1365।"
    }
  },
  "Q255": {
    "correctOption": 0,
    "explanation": {
      "en": "A strictly increasing function is uniquely determined by choosing 5 distinct values from 15, giving C(15, 5) = 3003.",
      "hi": "15 में से 5 भिन्न मान चुनने पर निरंतर वर्धमान फलन अद्वितीय रूप से तय होता है: C(15, 5) = 3003।"
    }
  },
  "Q256": {
    "correctOption": 1,
    "explanation": {
      "en": "By stars and bars, non-decreasing maps from 2 elements to 4 elements equal C(4+2−1, 2) = C(5, 2) = 10.",
      "hi": "स्टार्स-एंड-बार्स से अ-ह्रासमान फलनों की संख्या C(5, 2) = 10 है।"
    }
  },
  "Q257": {
    "correctOption": 2,
    "explanation": {
      "en": "By stars and bars, non-decreasing maps from 3 elements to 4 elements equal C(4+3−1, 3) = C(6, 3) = 20.",
      "hi": "स्टार्स-एंड-बार्स से अ-ह्रासमान फलनों की संख्या C(6, 3) = 20 है।"
    }
  },
  "Q258": {
    "correctOption": 3,
    "explanation": {
      "en": "By stars and bars, non-decreasing maps from 4 elements to 4 elements equal C(4+4−1, 4) = C(7, 4) = 35.",
      "hi": "स्टार्स-एंड-बार्स से अ-ह्रासमान फलनों की संख्या C(7, 4) = 35 है।"
    }
  },
  "Q259": {
    "correctOption": 0,
    "explanation": {
      "en": "By stars and bars, non-decreasing maps from 5 elements to 4 elements equal C(4+5−1, 5) = C(8, 5) = 56.",
      "hi": "स्टार्स-एंड-बार्स से अ-ह्रासमान फलनों की संख्या C(8, 5) = 56 है।"
    }
  },
  "Q260": {
    "correctOption": 1,
    "explanation": {
      "en": "By stars and bars, non-decreasing maps from 6 elements to 4 elements equal C(4+6−1, 6) = C(9, 6) = 84.",
      "hi": "स्टार्स-एंड-बार्स से अ-ह्रासमान फलनों की संख्या C(9, 6) = 84 है।"
    }
  },
  "Q261": {
    "correctOption": 2,
    "explanation": {
      "en": "By stars and bars, non-decreasing maps from 2 elements to 5 elements equal C(5+2−1, 2) = C(6, 2) = 15.",
      "hi": "स्टार्स-एंड-बार्स से अ-ह्रासमान फलनों की संख्या C(6, 2) = 15 है।"
    }
  },
  "Q262": {
    "correctOption": 3,
    "explanation": {
      "en": "By stars and bars, non-decreasing maps from 3 elements to 5 elements equal C(5+3−1, 3) = C(7, 3) = 35.",
      "hi": "स्टार्स-एंड-बार्स से अ-ह्रासमान फलनों की संख्या C(7, 3) = 35 है।"
    }
  },
  "Q263": {
    "correctOption": 0,
    "explanation": {
      "en": "By stars and bars, non-decreasing maps from 4 elements to 5 elements equal C(5+4−1, 4) = C(8, 4) = 70.",
      "hi": "स्टार्स-एंड-बार्स से अ-ह्रासमान फलनों की संख्या C(8, 4) = 70 है।"
    }
  },
  "Q264": {
    "correctOption": 1,
    "explanation": {
      "en": "By stars and bars, non-decreasing maps from 5 elements to 5 elements equal C(5+5−1, 5) = C(9, 5) = 126.",
      "hi": "स्टार्स-एंड-बार्स से अ-ह्रासमान फलनों की संख्या C(9, 5) = 126 है।"
    }
  },
  "Q265": {
    "correctOption": 2,
    "explanation": {
      "en": "By stars and bars, non-decreasing maps from 6 elements to 5 elements equal C(5+6−1, 6) = C(10, 6) = 210.",
      "hi": "स्टार्स-एंड-बार्स से अ-ह्रासमान फलनों की संख्या C(10, 6) = 210 है।"
    }
  },
  "Q266": {
    "correctOption": 3,
    "explanation": {
      "en": "By stars and bars, non-decreasing maps from 2 elements to 6 elements equal C(6+2−1, 2) = C(7, 2) = 21.",
      "hi": "स्टार्स-एंड-बार्स से अ-ह्रासमान फलनों की संख्या C(7, 2) = 21 है।"
    }
  },
  "Q267": {
    "correctOption": 0,
    "explanation": {
      "en": "By stars and bars, non-decreasing maps from 3 elements to 6 elements equal C(6+3−1, 3) = C(8, 3) = 56.",
      "hi": "स्टार्स-एंड-बार्स से अ-ह्रासमान फलनों की संख्या C(8, 3) = 56 है।"
    }
  },
  "Q268": {
    "correctOption": 1,
    "explanation": {
      "en": "By stars and bars, non-decreasing maps from 4 elements to 6 elements equal C(6+4−1, 4) = C(9, 4) = 126.",
      "hi": "स्टार्स-एंड-बार्स से अ-ह्रासमान फलनों की संख्या C(9, 4) = 126 है।"
    }
  },
  "Q269": {
    "correctOption": 2,
    "explanation": {
      "en": "By stars and bars, non-decreasing maps from 5 elements to 6 elements equal C(6+5−1, 5) = C(10, 5) = 252.",
      "hi": "स्टार्स-एंड-बार्स से अ-ह्रासमान फलनों की संख्या C(10, 5) = 252 है।"
    }
  },
  "Q270": {
    "correctOption": 3,
    "explanation": {
      "en": "By stars and bars, non-decreasing maps from 6 elements to 6 elements equal C(6+6−1, 6) = C(11, 6) = 462.",
      "hi": "स्टार्स-एंड-बार्स से अ-ह्रासमान फलनों की संख्या C(11, 6) = 462 है।"
    }
  },
  "Q271": {
    "correctOption": 0,
    "explanation": {
      "en": "By stars and bars, non-decreasing maps from 2 elements to 7 elements equal C(7+2−1, 2) = C(8, 2) = 28.",
      "hi": "स्टार्स-एंड-बार्स से अ-ह्रासमान फलनों की संख्या C(8, 2) = 28 है।"
    }
  },
  "Q272": {
    "correctOption": 1,
    "explanation": {
      "en": "By stars and bars, non-decreasing maps from 3 elements to 7 elements equal C(7+3−1, 3) = C(9, 3) = 84.",
      "hi": "स्टार्स-एंड-बार्स से अ-ह्रासमान फलनों की संख्या C(9, 3) = 84 है।"
    }
  },
  "Q273": {
    "correctOption": 2,
    "explanation": {
      "en": "By stars and bars, non-decreasing maps from 4 elements to 7 elements equal C(7+4−1, 4) = C(10, 4) = 210.",
      "hi": "स्टार्स-एंड-बार्स से अ-ह्रासमान फलनों की संख्या C(10, 4) = 210 है।"
    }
  },
  "Q274": {
    "correctOption": 3,
    "explanation": {
      "en": "By stars and bars, non-decreasing maps from 5 elements to 7 elements equal C(7+5−1, 5) = C(11, 5) = 462.",
      "hi": "स्टार्स-एंड-बार्स से अ-ह्रासमान फलनों की संख्या C(11, 5) = 462 है।"
    }
  },
  "Q275": {
    "correctOption": 0,
    "explanation": {
      "en": "By stars and bars, non-decreasing maps from 6 elements to 7 elements equal C(7+6−1, 6) = C(12, 6) = 924.",
      "hi": "स्टार्स-एंड-बार्स से अ-ह्रासमान फलनों की संख्या C(12, 6) = 924 है।"
    }
  },
  "Q276": {
    "correctOption": 1,
    "explanation": {
      "en": "By stars and bars, non-decreasing maps from 2 elements to 8 elements equal C(8+2−1, 2) = C(9, 2) = 36.",
      "hi": "स्टार्स-एंड-बार्स से अ-ह्रासमान फलनों की संख्या C(9, 2) = 36 है।"
    }
  },
  "Q277": {
    "correctOption": 2,
    "explanation": {
      "en": "By stars and bars, non-decreasing maps from 3 elements to 8 elements equal C(8+3−1, 3) = C(10, 3) = 120.",
      "hi": "स्टार्स-एंड-बार्स से अ-ह्रासमान फलनों की संख्या C(10, 3) = 120 है।"
    }
  },
  "Q278": {
    "correctOption": 3,
    "explanation": {
      "en": "By stars and bars, non-decreasing maps from 4 elements to 8 elements equal C(8+4−1, 4) = C(11, 4) = 330.",
      "hi": "स्टार्स-एंड-बार्स से अ-ह्रासमान फलनों की संख्या C(11, 4) = 330 है।"
    }
  },
  "Q279": {
    "correctOption": 0,
    "explanation": {
      "en": "By stars and bars, non-decreasing maps from 5 elements to 8 elements equal C(8+5−1, 5) = C(12, 5) = 792.",
      "hi": "स्टार्स-एंड-बार्स से अ-ह्रासमान फलनों की संख्या C(12, 5) = 792 है।"
    }
  },
  "Q280": {
    "correctOption": 1,
    "explanation": {
      "en": "By stars and bars, non-decreasing maps from 6 elements to 8 elements equal C(8+6−1, 6) = C(13, 6) = 1716.",
      "hi": "स्टार्स-एंड-बार्स से अ-ह्रासमान फलनों की संख्या C(13, 6) = 1716 है।"
    }
  },
  "Q281": {
    "correctOption": 2,
    "explanation": {
      "en": "By stars and bars, non-decreasing maps from 2 elements to 9 elements equal C(9+2−1, 2) = C(10, 2) = 45.",
      "hi": "स्टार्स-एंड-बार्स से अ-ह्रासमान फलनों की संख्या C(10, 2) = 45 है।"
    }
  },
  "Q282": {
    "correctOption": 3,
    "explanation": {
      "en": "By stars and bars, non-decreasing maps from 3 elements to 9 elements equal C(9+3−1, 3) = C(11, 3) = 165.",
      "hi": "स्टार्स-एंड-बार्स से अ-ह्रासमान फलनों की संख्या C(11, 3) = 165 है।"
    }
  },
  "Q283": {
    "correctOption": 0,
    "explanation": {
      "en": "By stars and bars, non-decreasing maps from 4 elements to 9 elements equal C(9+4−1, 4) = C(12, 4) = 495.",
      "hi": "स्टार्स-एंड-बार्स से अ-ह्रासमान फलनों की संख्या C(12, 4) = 495 है।"
    }
  },
  "Q284": {
    "correctOption": 1,
    "explanation": {
      "en": "By stars and bars, non-decreasing maps from 5 elements to 9 elements equal C(9+5−1, 5) = C(13, 5) = 1287.",
      "hi": "स्टार्स-एंड-बार्स से अ-ह्रासमान फलनों की संख्या C(13, 5) = 1287 है।"
    }
  },
  "Q285": {
    "correctOption": 2,
    "explanation": {
      "en": "By stars and bars, non-decreasing maps from 6 elements to 9 elements equal C(9+6−1, 6) = C(14, 6) = 3003.",
      "hi": "स्टार्स-एंड-बार्स से अ-ह्रासमान फलनों की संख्या C(14, 6) = 3003 है।"
    }
  },
  "Q286": {
    "correctOption": 3,
    "explanation": {
      "en": "Using cube roots of unity (1 + ω^j), the exact count of subsets of {1,...,7} with sum ≡ 0 (mod 3) is 44.",
      "hi": "इकाई के घनमूलों द्वारा {1,...,7} के 3 से विभाज्य योग वाले उपसमुच्चयों की सटीक संख्या 44 है।"
    }
  },
  "Q287": {
    "correctOption": 0,
    "explanation": {
      "en": "Using cube roots of unity (1 + ω^j), the exact count of subsets of {1,...,8} with sum ≡ 0 (mod 3) is 88.",
      "hi": "इकाई के घनमूलों द्वारा {1,...,8} के 3 से विभाज्य योग वाले उपसमुच्चयों की सटीक संख्या 88 है।"
    }
  },
  "Q288": {
    "correctOption": 1,
    "explanation": {
      "en": "Using cube roots of unity (1 + ω^j), the exact count of subsets of {1,...,9} with sum ≡ 0 (mod 3) is 176.",
      "hi": "इकाई के घनमूलों द्वारा {1,...,9} के 3 से विभाज्य योग वाले उपसमुच्चयों की सटीक संख्या 176 है।"
    }
  },
  "Q289": {
    "correctOption": 0,
    "explanation": {
      "en": "Since 1 is included, 2 is excluded. From {3,4,5}, choose a subset with no consecutive elements: ∅,{3},{4},{5},{3,5}, giving 5.",
      "hi": "1 शामिल है, इसलिए 2 नहीं होगा। {3,4,5} से क्रमागत अवयवों के बिना उपसमुच्चय हैं: ∅,{3},{4},{5},{3,5}; कुल 5।"
    }
  },
  "Q290": {
    "correctOption": 2,
    "explanation": {
      "en": "Using cube roots of unity (1 + ω^j), the exact count of subsets of {1,...,10} with sum ≡ 0 (mod 3) is 344.",
      "hi": "इकाई के घनमूलों द्वारा {1,...,10} के 3 से विभाज्य योग वाले उपसमुच्चयों की सटीक संख्या 344 है।"
    }
  },
  "Q291": {
    "correctOption": 3,
    "explanation": {
      "en": "Using cube roots of unity (1 + ω^j), the exact count of subsets of {1,...,11} with sum ≡ 0 (mod 3) is 688.",
      "hi": "इकाई के घनमूलों द्वारा {1,...,11} के 3 से विभाज्य योग वाले उपसमुच्चयों की सटीक संख्या 688 है।"
    }
  },
  "Q292": {
    "correctOption": 0,
    "explanation": {
      "en": "Using cube roots of unity (1 + ω^j), the exact count of subsets of {1,...,12} with sum ≡ 0 (mod 3) is 1376.",
      "hi": "इकाई के घनमूलों द्वारा {1,...,12} के 3 से विभाज्य योग वाले उपसमुच्चयों की सटीक संख्या 1376 है।"
    }
  },
  "Q293": {
    "correctOption": 1,
    "explanation": {
      "en": "Using cube roots of unity (1 + ω^j), the exact count of subsets of {1,...,13} with sum ≡ 0 (mod 3) is 2736.",
      "hi": "इकाई के घनमूलों द्वारा {1,...,13} के 3 से विभाज्य योग वाले उपसमुच्चयों की सटीक संख्या 2736 है।"
    }
  },
  "Q294": {
    "correctOption": 2,
    "explanation": {
      "en": "Using cube roots of unity (1 + ω^j), the exact count of subsets of {1,...,14} with sum ≡ 0 (mod 3) is 5472.",
      "hi": "इकाई के घनमूलों द्वारा {1,...,14} के 3 से विभाज्य योग वाले उपसमुच्चयों की सटीक संख्या 5472 है।"
    }
  },
  "Q295": {
    "correctOption": 3,
    "explanation": {
      "en": "Using cube roots of unity (1 + ω^j), the exact count of subsets of {1,...,15} with sum ≡ 0 (mod 3) is 10944.",
      "hi": "इकाई के घनमूलों द्वारा {1,...,15} के 3 से विभाज्य योग वाले उपसमुच्चयों की सटीक संख्या 10944 है।"
    }
  },
  "Q296": {
    "correctOption": 0,
    "explanation": {
      "en": "Using cube roots of unity (1 + ω^j), the exact count of subsets of {1,...,16} with sum ≡ 0 (mod 3) is 21856.",
      "hi": "इकाई के घनमूलों द्वारा {1,...,16} के 3 से विभाज्य योग वाले उपसमुच्चयों की सटीक संख्या 21856 है।"
    }
  },
  "Q297": {
    "correctOption": 1,
    "explanation": {
      "en": "An irreflexive symmetric relation chooses any non-empty subset of the 15 unordered distinct pairs: 2^15 − 1 = 32767.",
      "hi": "6 अवयवों में 15 असंबंधित युग्म होते हैं; अरिक्त सममित व अस्वतुल्य संबंध = 2^15 − 1 = 32767।"
    }
  },
  "Q298": {
    "correctOption": 2,
    "explanation": {
      "en": "An irreflexive symmetric relation chooses any non-empty subset of the 21 unordered distinct pairs: 2^21 − 1 = 2097151.",
      "hi": "7 अवयवों में 21 असंबंधित युग्म होते हैं; अरिक्त सममित व अस्वतुल्य संबंध = 2^21 − 1 = 2097151।"
    }
  },
  "Q299": {
    "correctOption": 3,
    "explanation": {
      "en": "An irreflexive symmetric relation chooses any non-empty subset of the 28 unordered distinct pairs: 2^28 − 1 = 268435455.",
      "hi": "8 अवयवों में 28 असंबंधित युग्म होते हैं; अरिक्त सममित व अस्वतुल्य संबंध = 2^28 − 1 = 268435455।"
    }
  },
  "Q300": {
    "correctOption": 0,
    "explanation": {
      "en": "An irreflexive symmetric relation chooses any non-empty subset of the 36 unordered distinct pairs: 2^36 − 1 = 68719476735.",
      "hi": "9 अवयवों में 36 असंबंधित युग्म होते हैं; अरिक्त सममित व अस्वतुल्य संबंध = 2^36 − 1 = 68719476735।"
    }
  },
  "Q501": {
    "correctOption": 0,
    "explanation": {
      "en": "For disjoint sets, |A∪B|=|A|+|B|=9.",
      "hi": "असंयुक्त समुच्चयों के लिए |A∪B|=|A|+|B|=9।"
    }
  },
  "Q502": {
    "correctOption": 0,
    "explanation": {
      "en": "There are 2⁷=128 subsets; excluding the set itself leaves 127.",
      "hi": "कुल 2⁷=128 उपसमुच्चय हैं; स्वयं समुच्चय हटाने पर 127 उचित उपसमुच्चय हैं।"
    }
  },
  "Q503": {
    "correctOption": 0,
    "explanation": {
      "en": "Every element of A is in B, hence A∩B=A.",
      "hi": "A का प्रत्येक अवयव B में है, इसलिए A∩B=A।"
    }
  },
  "Q504": {
    "correctOption": 0,
    "explanation": {
      "en": "By inclusion-exclusion, 16=12+9−n(A∩B), so the answer is 5.",
      "hi": "समावेशन-वर्जन से 16=12+9−n(A∩B), अतः उत्तर 5 है।"
    }
  },
  "Q505": {
    "correctOption": 0,
    "explanation": {
      "en": "The Cartesian product has 6 pairs; its subsets number 2⁶=64.",
      "hi": "कार्तीय गुणनफल में 6 युग्म हैं; इसके उपसमुच्चयों की संख्या 2⁶=64 है।"
    }
  },
  "Q506": {
    "correctOption": 0,
    "explanation": {
      "en": "The 3 diagonal pairs are fixed; the other 6 pairs are optional, giving 2⁶=64.",
      "hi": "3 विकर्ण युग्म निश्चित हैं; शेष 6 युग्म वैकल्पिक हैं, अतः 2⁶=64।"
    }
  },
  "Q507": {
    "correctOption": 0,
    "explanation": {
      "en": "Equivalence relations correspond to partitions; the Bell number B₃ is 5.",
      "hi": "तुल्यता संबंध समुच्चय के विभाजनों के अनुरूप हैं; बेल संख्या B₃=5 है।"
    }
  },
  "Q508": {
    "correctOption": 0,
    "explanation": {
      "en": "The four residue classes modulo 4 are represented by 0,1,2,3.",
      "hi": "modulo 4 के चार अवशेष वर्ग 0,1,2,3 से दर्शाए जाते हैं।"
    }
  },
  "Q509": {
    "correctOption": 0,
    "explanation": {
      "en": "Each of 3 inputs has 2 choices, so 2³=8.",
      "hi": "3 आगतों में प्रत्येक के 2 विकल्प हैं, इसलिए 2³=8।"
    }
  },
  "Q510": {
    "correctOption": 0,
    "explanation": {
      "en": "Choose distinct images in order: 4×3×2=24.",
      "hi": "क्रम से अलग-अलग प्रतिबिम्ब चुनें: 4×3×2=24।"
    }
  },
  "Q511": {
    "correctOption": 0,
    "explanation": {
      "en": "Each element is outside Y, in Y\\X, or in X; hence 3⁵ pairs.",
      "hi": "प्रत्येक अवयव Y से बाहर, Y\\X में, या X में हो सकता है; अतः 3⁵ युग्म।"
    }
  },
  "Q512": {
    "correctOption": 0,
    "explanation": {
      "en": "There are 4 diagonal pairs and 6 unordered off-diagonal pairs, each independently chosen: 2¹⁰.",
      "hi": "4 विकर्ण युग्म और 6 अव्यवस्थित गैर-विकर्ण युग्म स्वतंत्र हैं: 2¹⁰।"
    }
  },
  "Q513": {
    "correctOption": 0,
    "explanation": {
      "en": "The count is C(8,3)=56.",
      "hi": "संख्या C(8,3)=56 है।"
    }
  },
  "Q514": {
    "correctOption": 0,
    "explanation": {
      "en": "Each ordered pair is formed by one choice from A and one from B, giving mn.",
      "hi": "प्रत्येक क्रमित युग्म A से एक और B से एक अवयव लेकर बनता है, इसलिए mn।"
    }
  },
  "Q515": {
    "correctOption": 0,
    "explanation": {
      "en": "For each of the C(4,2)=6 distinct unordered pairs, choose neither direction or exactly one direction: 3⁶.",
      "hi": "C(4,2)=6 प्रत्येक अव्यवस्थित जोड़े के लिए कोई दिशा या केवल एक दिशा चुनें: 3⁶।"
    }
  },
  "Q301": {
    "correctOption": 0,
    "explanation": {
      "en": "Sperner's theorem gives max C(10,⌊10/2⌋)=C(10,5)=252.",
      "hi": "स्पर्नर प्रमेय से अधिकतम C(10,5)=252 होता है।"
    }
  },
  "Q302": {
    "correctOption": 0,
    "explanation": {
      "en": "Possible block-size patterns are 6, 4+2, 3+3 and 2+2+2. Counts: 1+15+10+15=41.",
      "hi": "संभव आकार 6, 4+2, 3+3, 2+2+2 हैं। गणना 1+15+10+15=41।"
    }
  },
  "Q303": {
    "correctOption": 0,
    "explanation": {
      "en": "There are 10 multiples of 3 and 20 nonmultiples. Product divisible by 3 requires at least one multiple of 3. Sum divisible by 3 is counted by residue classes: total 1360 such triples, minus triples with no residue-0 element (240), giving 1120.",
      "hi": "गुणनफल के 3 से विभाज्य होने के लिए कम-से-कम एक 3 का गुणज चाहिए। अवशेष वर्गों से कुल 3-विभाज्य योग वाले त्रिक 1360 हैं; इनमें बिना 3 के गुणज वाले 240 हटाने पर 1120।"
    }
  },
  "Q304": {
    "correctOption": 0,
    "explanation": {
      "en": "Each equivalence class has at most c members, while P(ℝ) has 2ᶜ members. Since c<2ᶜ, the quotient has cardinality 2ᶜ.",
      "hi": "प्रत्येक तुल्यता वर्ग में अधिकतम c सदस्य हैं, जबकि P(ℝ) में 2ᶜ सदस्य हैं। c<2ᶜ होने से भागफल की गणन-शक्ति 2ᶜ है।"
    }
  },
  "Q305": {
    "correctOption": 0,
    "explanation": {
      "en": "Every strict total order is a linear arrangement of the 5 elements, so the count is 5!=120.",
      "hi": "प्रत्येक सख्त पूर्ण क्रम 5 अवयवों की एक रैखिक व्यवस्था है, इसलिए संख्या 5!=120 है।"
    }
  },
  "Q306": {
    "correctOption": 0,
    "explanation": {
      "en": "The number of k-element subsets with no consecutive elements is C(8−k+1,k). Summing k=0 to 4 gives 1+8+21+20+5=55.",
      "hi": "बिना क्रमागत अवयव वाले k-अवयवी उपसमुच्चय C(9−k,k) हैं। k=0 से 4 तक योग 1+8+21+20+5=55 है।"
    }
  },
  "Q307": {
    "correctOption": 0,
    "explanation": {
      "en": "Equivalence relations correspond exactly to set partitions. The Bell number B₇=877.",
      "hi": "तुल्यता संबंध समुच्चय के विभाजनों के बराबर हैं। बेल संख्या B₇=877 है।"
    }
  },
  "Q308": {
    "correctOption": 0,
    "explanation": {
      "en": "A fixed-point-free involution pairs all 12 elements: 12!/(2⁶·6!)=10395.",
      "hi": "स्थिर बिंदु रहित इन्वोल्यूशन 12 अवयवों को 6 जोड़ों में बाँटता है: 12!/(2⁶·6!)=10395।"
    }
  },
  "Q309": {
    "correctOption": 0,
    "explanation": {
      "en": "Checking the 4-subsets by prime-exponent parity gives exactly 9 subsets with square product.",
      "hi": "4-अवयवी उपसमुच्चयों में अभाज्य घातों की सम-विषमता जाँचने पर ठीक 9 पूर्ण-वर्ग गुणनफल मिलते हैं।"
    }
  },
  "Q310": {
    "correctOption": 1,
    "explanation": {
      "en": "Squares modulo 5 are 0, 1 and 4. Their pairwise sums attain all residues 0, 1, 2, 3 and 4 modulo 5; hence there are 5 equivalence classes.",
      "hi": "modulo 5 में वर्गों के अवशेष 0, 1 और 4 हैं। इनके युग्मों के योग से 0, 1, 2, 3 और 4 सभी अवशेष मिलते हैं; अतः 5 तुल्यता कक्षाएँ हैं।"
    }
  },
  "Q311": {
    "correctOption": 0,
    "explanation": {
      "en": "By inclusion-exclusion, |A∩B|=8+6−12=2.",
      "hi": "समावेशन-वर्जन से |A∩B|=8+6−12=2।"
    }
  },
  "Q312": {
    "correctOption": 0,
    "explanation": {
      "en": "By inclusion-exclusion, |A∩B|=9+7−13=3.",
      "hi": "समावेशन-वर्जन से |A∩B|=9+7−13=3।"
    }
  },
  "Q313": {
    "correctOption": 0,
    "explanation": {
      "en": "By inclusion-exclusion, |A∩B|=10+8−14=4.",
      "hi": "समावेशन-वर्जन से |A∩B|=10+8−14=4।"
    }
  },
  "Q314": {
    "correctOption": 0,
    "explanation": {
      "en": "By inclusion-exclusion, |A∩B|=11+9−15=5.",
      "hi": "समावेशन-वर्जन से |A∩B|=11+9−15=5।"
    }
  },
  "Q315": {
    "correctOption": 0,
    "explanation": {
      "en": "By inclusion-exclusion, |A∩B|=12+10−16=6.",
      "hi": "समावेशन-वर्जन से |A∩B|=12+10−16=6।"
    }
  },
  "Q316": {
    "correctOption": 0,
    "explanation": {
      "en": "By inclusion-exclusion, |A∩B|=13+11−22=2.",
      "hi": "समावेशन-वर्जन से |A∩B|=13+11−22=2।"
    }
  },
  "Q317": {
    "correctOption": 0,
    "explanation": {
      "en": "By inclusion-exclusion, |A∩B|=14+12−23=3.",
      "hi": "समावेशन-वर्जन से |A∩B|=14+12−23=3।"
    }
  },
  "Q318": {
    "correctOption": 0,
    "explanation": {
      "en": "By inclusion-exclusion, |A∩B|=15+6−17=4.",
      "hi": "समावेशन-वर्जन से |A∩B|=15+6−17=4।"
    }
  },
  "Q319": {
    "correctOption": 0,
    "explanation": {
      "en": "By inclusion-exclusion, |A∩B|=16+7−18=5.",
      "hi": "समावेशन-वर्जन से |A∩B|=16+7−18=5।"
    }
  },
  "Q320": {
    "correctOption": 0,
    "explanation": {
      "en": "By inclusion-exclusion, |A∩B|=17+8−19=6.",
      "hi": "समावेशन-वर्जन से |A∩B|=17+8−19=6।"
    }
  },
  "Q321": {
    "correctOption": 0,
    "explanation": {
      "en": "By inclusion-exclusion, |A∩B|=18+9−25=2.",
      "hi": "समावेशन-वर्जन से |A∩B|=18+9−25=2।"
    }
  },
  "Q322": {
    "correctOption": 0,
    "explanation": {
      "en": "By inclusion-exclusion, |A∩B|=19+10−26=3.",
      "hi": "समावेशन-वर्जन से |A∩B|=19+10−26=3।"
    }
  },
  "Q323": {
    "correctOption": 0,
    "explanation": {
      "en": "By inclusion-exclusion, |A∩B|=20+11−27=4.",
      "hi": "समावेशन-वर्जन से |A∩B|=20+11−27=4।"
    }
  },
  "Q324": {
    "correctOption": 0,
    "explanation": {
      "en": "By inclusion-exclusion, |A∩B|=21+12−28=5.",
      "hi": "समावेशन-वर्जन से |A∩B|=21+12−28=5।"
    }
  },
  "Q325": {
    "correctOption": 0,
    "explanation": {
      "en": "By inclusion-exclusion, |A∩B|=22+6−22=6.",
      "hi": "समावेशन-वर्जन से |A∩B|=22+6−22=6।"
    }
  },
  "Q326": {
    "correctOption": 0,
    "explanation": {
      "en": "By inclusion-exclusion, |A∩B|=23+7−28=2.",
      "hi": "समावेशन-वर्जन से |A∩B|=23+7−28=2।"
    }
  },
  "Q327": {
    "correctOption": 0,
    "explanation": {
      "en": "By inclusion-exclusion, |A∩B|=24+8−29=3.",
      "hi": "समावेशन-वर्जन से |A∩B|=24+8−29=3।"
    }
  },
  "Q328": {
    "correctOption": 0,
    "explanation": {
      "en": "By inclusion-exclusion, |A∩B|=25+9−30=4.",
      "hi": "समावेशन-वर्जन से |A∩B|=25+9−30=4।"
    }
  },
  "Q329": {
    "correctOption": 0,
    "explanation": {
      "en": "By inclusion-exclusion, |A∩B|=26+10−31=5.",
      "hi": "समावेशन-वर्जन से |A∩B|=26+10−31=5।"
    }
  },
  "Q330": {
    "correctOption": 0,
    "explanation": {
      "en": "A set with n elements has 2ⁿ subsets; 2^4=16.",
      "hi": "n अवयवों के 2ⁿ उपसमुच्चय होते हैं; 2^4=16।"
    }
  },
  "Q331": {
    "correctOption": 0,
    "explanation": {
      "en": "A set with n elements has 2ⁿ subsets; 2^5=32.",
      "hi": "n अवयवों के 2ⁿ उपसमुच्चय होते हैं; 2^5=32।"
    }
  },
  "Q332": {
    "correctOption": 0,
    "explanation": {
      "en": "A set with n elements has 2ⁿ subsets; 2^6=64.",
      "hi": "n अवयवों के 2ⁿ उपसमुच्चय होते हैं; 2^6=64।"
    }
  },
  "Q333": {
    "correctOption": 0,
    "explanation": {
      "en": "A set with n elements has 2ⁿ subsets; 2^7=128.",
      "hi": "n अवयवों के 2ⁿ उपसमुच्चय होते हैं; 2^7=128।"
    }
  },
  "Q334": {
    "correctOption": 0,
    "explanation": {
      "en": "A set with n elements has 2ⁿ subsets; 2^8=256.",
      "hi": "n अवयवों के 2ⁿ उपसमुच्चय होते हैं; 2^8=256।"
    }
  },
  "Q335": {
    "correctOption": 0,
    "explanation": {
      "en": "A set with n elements has 2ⁿ subsets; 2^9=512.",
      "hi": "n अवयवों के 2ⁿ उपसमुच्चय होते हैं; 2^9=512।"
    }
  },
  "Q336": {
    "correctOption": 0,
    "explanation": {
      "en": "A set with n elements has 2ⁿ subsets; 2^10=1024.",
      "hi": "n अवयवों के 2ⁿ उपसमुच्चय होते हैं; 2^10=1024।"
    }
  },
  "Q337": {
    "correctOption": 0,
    "explanation": {
      "en": "A set with n elements has 2ⁿ subsets; 2^11=2048.",
      "hi": "n अवयवों के 2ⁿ उपसमुच्चय होते हैं; 2^11=2048।"
    }
  },
  "Q338": {
    "correctOption": 0,
    "explanation": {
      "en": "A set with n elements has 2ⁿ subsets; 2^12=4096.",
      "hi": "n अवयवों के 2ⁿ उपसमुच्चय होते हैं; 2^12=4096।"
    }
  },
  "Q339": {
    "correctOption": 0,
    "explanation": {
      "en": "A set with n elements has 2ⁿ subsets; 2^13=8192.",
      "hi": "n अवयवों के 2ⁿ उपसमुच्चय होते हैं; 2^13=8192।"
    }
  },
  "Q340": {
    "correctOption": 0,
    "explanation": {
      "en": "A set with n elements has 2ⁿ subsets; 2^14=16384.",
      "hi": "n अवयवों के 2ⁿ उपसमुच्चय होते हैं; 2^14=16384।"
    }
  },
  "Q341": {
    "correctOption": 0,
    "explanation": {
      "en": "A set with n elements has 2ⁿ subsets; 2^15=32768.",
      "hi": "n अवयवों के 2ⁿ उपसमुच्चय होते हैं; 2^15=32768।"
    }
  },
  "Q342": {
    "correctOption": 0,
    "explanation": {
      "en": "A set with n elements has 2ⁿ subsets; 2^16=65536.",
      "hi": "n अवयवों के 2ⁿ उपसमुच्चय होते हैं; 2^16=65536।"
    }
  },
  "Q343": {
    "correctOption": 0,
    "explanation": {
      "en": "A set with n elements has 2ⁿ subsets; 2^17=131072.",
      "hi": "n अवयवों के 2ⁿ उपसमुच्चय होते हैं; 2^17=131072।"
    }
  },
  "Q344": {
    "correctOption": 0,
    "explanation": {
      "en": "A set with n elements has 2ⁿ subsets; 2^18=262144.",
      "hi": "n अवयवों के 2ⁿ उपसमुच्चय होते हैं; 2^18=262144।"
    }
  },
  "Q345": {
    "correctOption": 0,
    "explanation": {
      "en": "A set with n elements has 2ⁿ subsets; 2^19=524288.",
      "hi": "n अवयवों के 2ⁿ उपसमुच्चय होते हैं; 2^19=524288।"
    }
  },
  "Q346": {
    "correctOption": 0,
    "explanation": {
      "en": "A set with n elements has 2ⁿ subsets; 2^20=1048576.",
      "hi": "n अवयवों के 2ⁿ उपसमुच्चय होते हैं; 2^20=1048576।"
    }
  },
  "Q347": {
    "correctOption": 0,
    "explanation": {
      "en": "A set with n elements has 2ⁿ subsets; 2^21=2097152.",
      "hi": "n अवयवों के 2ⁿ उपसमुच्चय होते हैं; 2^21=2097152।"
    }
  },
  "Q348": {
    "correctOption": 0,
    "explanation": {
      "en": "A set with n elements has 2ⁿ subsets; 2^22=4194304.",
      "hi": "n अवयवों के 2ⁿ उपसमुच्चय होते हैं; 2^22=4194304।"
    }
  },
  "Q349": {
    "correctOption": 0,
    "explanation": {
      "en": "The 2 diagonal pairs are compulsory; the other 2 ordered pairs are optional, giving 2^2=4.",
      "hi": " 2 विकर्ण युग्म अनिवार्य हैं; शेष 2 युग्म वैकल्पिक हैं, इसलिए 2^2=4।"
    }
  },
  "Q350": {
    "correctOption": 0,
    "explanation": {
      "en": "The 3 diagonal pairs are compulsory; the other 6 ordered pairs are optional, giving 2^6=64.",
      "hi": " 3 विकर्ण युग्म अनिवार्य हैं; शेष 6 युग्म वैकल्पिक हैं, इसलिए 2^6=64।"
    }
  },
  "Q351": {
    "correctOption": 0,
    "explanation": {
      "en": "The 4 diagonal pairs are compulsory; the other 12 ordered pairs are optional, giving 2^12=4096.",
      "hi": " 4 विकर्ण युग्म अनिवार्य हैं; शेष 12 युग्म वैकल्पिक हैं, इसलिए 2^12=4096।"
    }
  },
  "Q352": {
    "correctOption": 0,
    "explanation": {
      "en": "The 5 diagonal pairs are compulsory; the other 20 ordered pairs are optional, giving 2^20=1048576.",
      "hi": " 5 विकर्ण युग्म अनिवार्य हैं; शेष 20 युग्म वैकल्पिक हैं, इसलिए 2^20=1048576।"
    }
  },
  "Q353": {
    "correctOption": 0,
    "explanation": {
      "en": "The 6 diagonal pairs are compulsory; the other 30 ordered pairs are optional, giving 2^30=1073741824.",
      "hi": " 6 विकर्ण युग्म अनिवार्य हैं; शेष 30 युग्म वैकल्पिक हैं, इसलिए 2^30=1073741824।"
    }
  },
  "Q354": {
    "correctOption": 0,
    "explanation": {
      "en": "The 7 diagonal pairs are compulsory; the other 42 ordered pairs are optional, giving 2^42=4398046511104.",
      "hi": " 7 विकर्ण युग्म अनिवार्य हैं; शेष 42 युग्म वैकल्पिक हैं, इसलिए 2^42=4398046511104।"
    }
  },
  "Q355": {
    "correctOption": 0,
    "explanation": {
      "en": "The 8 diagonal pairs are compulsory; the other 56 ordered pairs are optional, giving 2^56=72057594037927940.",
      "hi": " 8 विकर्ण युग्म अनिवार्य हैं; शेष 56 युग्म वैकल्पिक हैं, इसलिए 2^56=72057594037927940।"
    }
  },
  "Q356": {
    "correctOption": 1,
    "explanation": {
      "en": "An irreflexive symmetric relation chooses any non-empty subset of the 45 unordered distinct pairs: 2^45 − 1 = 35184372088831.",
      "hi": "10 अवयवों में 45 असंबंधित युग्म होते हैं; अरिक्त सममित व अस्वतुल्य संबंध = 2^45 − 1 = 35184372088831।"
    }
  },
  "Q357": {
    "correctOption": 2,
    "explanation": {
      "en": "An irreflexive symmetric relation chooses any non-empty subset of the 55 unordered distinct pairs: 2^55 − 1 = 36028797018963970.",
      "hi": "11 अवयवों में 55 असंबंधित युग्म होते हैं; अरिक्त सममित व अस्वतुल्य संबंध = 2^55 − 1 = 36028797018963970।"
    }
  },
  "Q358": {
    "correctOption": 3,
    "explanation": {
      "en": "An irreflexive symmetric relation chooses any non-empty subset of the 66 unordered distinct pairs: 2^66 − 1 = 73786976294838210000.",
      "hi": "12 अवयवों में 66 असंबंधित युग्म होते हैं; अरिक्त सममित व अस्वतुल्य संबंध = 2^66 − 1 = 73786976294838210000।"
    }
  },
  "Q359": {
    "correctOption": 0,
    "explanation": {
      "en": "All 4 diagonal pairs (a,a) are fixed; among 6 off-diagonal unordered pairs each can be included or excluded: 2^6 = 64.",
      "hi": "सभी 4 विकर्ण युग्म आवश्यक हैं तथा 6 अविकर्ण युग्मों से 2^6 = 64 संबंध बनते हैं।"
    }
  },
  "Q360": {
    "correctOption": 1,
    "explanation": {
      "en": "All 5 diagonal pairs (a,a) are fixed; among 10 off-diagonal unordered pairs each can be included or excluded: 2^10 = 1024.",
      "hi": "सभी 5 विकर्ण युग्म आवश्यक हैं तथा 10 अविकर्ण युग्मों से 2^10 = 1024 संबंध बनते हैं।"
    }
  },
  "Q361": {
    "correctOption": 2,
    "explanation": {
      "en": "All 6 diagonal pairs (a,a) are fixed; among 15 off-diagonal unordered pairs each can be included or excluded: 2^15 = 32768.",
      "hi": "सभी 6 विकर्ण युग्म आवश्यक हैं तथा 15 अविकर्ण युग्मों से 2^15 = 32768 संबंध बनते हैं।"
    }
  },
  "Q362": {
    "correctOption": 3,
    "explanation": {
      "en": "All 7 diagonal pairs (a,a) are fixed; among 21 off-diagonal unordered pairs each can be included or excluded: 2^21 = 2097152.",
      "hi": "सभी 7 विकर्ण युग्म आवश्यक हैं तथा 21 अविकर्ण युग्मों से 2^21 = 2097152 संबंध बनते हैं।"
    }
  },
  "Q363": {
    "correctOption": 0,
    "explanation": {
      "en": "All 8 diagonal pairs (a,a) are fixed; among 28 off-diagonal unordered pairs each can be included or excluded: 2^28 = 268435456.",
      "hi": "सभी 8 विकर्ण युग्म आवश्यक हैं तथा 28 अविकर्ण युग्मों से 2^28 = 268435456 संबंध बनते हैं।"
    }
  },
  "Q364": {
    "correctOption": 1,
    "explanation": {
      "en": "All 9 diagonal pairs (a,a) are fixed; among 36 off-diagonal unordered pairs each can be included or excluded: 2^36 = 68719476736.",
      "hi": "सभी 9 विकर्ण युग्म आवश्यक हैं तथा 36 अविकर्ण युग्मों से 2^36 = 68719476736 संबंध बनते हैं।"
    }
  },
  "Q365": {
    "correctOption": 2,
    "explanation": {
      "en": "All 10 diagonal pairs (a,a) are fixed; among 45 off-diagonal unordered pairs each can be included or excluded: 2^45 = 35184372088832.",
      "hi": "सभी 10 विकर्ण युग्म आवश्यक हैं तथा 45 अविकर्ण युग्मों से 2^45 = 35184372088832 संबंध बनते हैं।"
    }
  },
  "Q366": {
    "correctOption": 3,
    "explanation": {
      "en": "All 11 diagonal pairs (a,a) are fixed; among 55 off-diagonal unordered pairs each can be included or excluded: 2^55 = 36028797018963970.",
      "hi": "सभी 11 विकर्ण युग्म आवश्यक हैं तथा 55 अविकर्ण युग्मों से 2^55 = 36028797018963970 संबंध बनते हैं।"
    }
  },
  "Q367": {
    "correctOption": 0,
    "explanation": {
      "en": "Each of 2 diagonal pairs has 2 choices, and each of 1 unordered distinct pairs {a,b} has 3 choices (neither, (a,b), or (b,a)): 2^2 × 3^1 = 12.",
      "hi": "2 विकर्ण युग्मों के 2 विकल्प व 1 युग्मों के 3 विकल्प: 2^2 × 3^1 = 12।"
    }
  },
  "Q368": {
    "correctOption": 0,
    "explanation": {
      "en": "Choose each of 2 diagonal pairs and C(2,2) off-diagonal pair-blocks independently: 2^3=8.",
      "hi": " 2 विकर्ण युग्म और C(2,2) गैर-विकर्ण युग्म-समूह स्वतंत्र चुनें: 2^3=8।"
    }
  },
  "Q369": {
    "correctOption": 0,
    "explanation": {
      "en": "Choose each of 3 diagonal pairs and C(3,2) off-diagonal pair-blocks independently: 2^6=64.",
      "hi": " 3 विकर्ण युग्म और C(3,2) गैर-विकर्ण युग्म-समूह स्वतंत्र चुनें: 2^6=64।"
    }
  },
  "Q370": {
    "correctOption": 0,
    "explanation": {
      "en": "Choose each of 4 diagonal pairs and C(4,2) off-diagonal pair-blocks independently: 2^10=1024.",
      "hi": " 4 विकर्ण युग्म और C(4,2) गैर-विकर्ण युग्म-समूह स्वतंत्र चुनें: 2^10=1024।"
    }
  },
  "Q371": {
    "correctOption": 0,
    "explanation": {
      "en": "Choose each of 5 diagonal pairs and C(5,2) off-diagonal pair-blocks independently: 2^15=32768.",
      "hi": " 5 विकर्ण युग्म और C(5,2) गैर-विकर्ण युग्म-समूह स्वतंत्र चुनें: 2^15=32768।"
    }
  },
  "Q372": {
    "correctOption": 0,
    "explanation": {
      "en": "Choose each of 6 diagonal pairs and C(6,2) off-diagonal pair-blocks independently: 2^21=2097152.",
      "hi": " 6 विकर्ण युग्म और C(6,2) गैर-विकर्ण युग्म-समूह स्वतंत्र चुनें: 2^21=2097152।"
    }
  },
  "Q373": {
    "correctOption": 0,
    "explanation": {
      "en": "Choose each of 7 diagonal pairs and C(7,2) off-diagonal pair-blocks independently: 2^28=268435456.",
      "hi": " 7 विकर्ण युग्म और C(7,2) गैर-विकर्ण युग्म-समूह स्वतंत्र चुनें: 2^28=268435456।"
    }
  },
  "Q374": {
    "correctOption": 0,
    "explanation": {
      "en": "Choose each of 8 diagonal pairs and C(8,2) off-diagonal pair-blocks independently: 2^36=68719476736.",
      "hi": " 8 विकर्ण युग्म और C(8,2) गैर-विकर्ण युग्म-समूह स्वतंत्र चुनें: 2^36=68719476736।"
    }
  },
  "Q375": {
    "correctOption": 1,
    "explanation": {
      "en": "Each of 3 diagonal pairs has 2 choices, and each of 3 unordered distinct pairs {a,b} has 3 choices (neither, (a,b), or (b,a)): 2^3 × 3^3 = 216.",
      "hi": "3 विकर्ण युग्मों के 2 विकल्प व 3 युग्मों के 3 विकल्प: 2^3 × 3^3 = 216।"
    }
  },
  "Q376": {
    "correctOption": 2,
    "explanation": {
      "en": "Each of 4 diagonal pairs has 2 choices, and each of 6 unordered distinct pairs {a,b} has 3 choices (neither, (a,b), or (b,a)): 2^4 × 3^6 = 11664.",
      "hi": "4 विकर्ण युग्मों के 2 विकल्प व 6 युग्मों के 3 विकल्प: 2^4 × 3^6 = 11664।"
    }
  },
  "Q377": {
    "correctOption": 3,
    "explanation": {
      "en": "Each of 5 diagonal pairs has 2 choices, and each of 10 unordered distinct pairs {a,b} has 3 choices (neither, (a,b), or (b,a)): 2^5 × 3^10 = 1889568.",
      "hi": "5 विकर्ण युग्मों के 2 विकल्प व 10 युग्मों के 3 विकल्प: 2^5 × 3^10 = 1889568।"
    }
  },
  "Q378": {
    "correctOption": 0,
    "explanation": {
      "en": "Each of 6 diagonal pairs has 2 choices, and each of 15 unordered distinct pairs {a,b} has 3 choices (neither, (a,b), or (b,a)): 2^6 × 3^15 = 918330048.",
      "hi": "6 विकर्ण युग्मों के 2 विकल्प व 15 युग्मों के 3 विकल्प: 2^6 × 3^15 = 918330048।"
    }
  },
  "Q379": {
    "correctOption": 1,
    "explanation": {
      "en": "By inclusion-exclusion, onto functions = Σ_{k=0}^2 (−1)^k C(2,k)(2−k)^4 = 14.",
      "hi": "सम्मिलन-अपवर्जन सिद्धांत से आच्छादक फलनों की संख्या 14 है।"
    }
  },
  "Q380": {
    "correctOption": 2,
    "explanation": {
      "en": "By inclusion-exclusion, onto functions = Σ_{k=0}^3 (−1)^k C(3,k)(3−k)^4 = 36.",
      "hi": "सम्मिलन-अपवर्जन सिद्धांत से आच्छादक फलनों की संख्या 36 है।"
    }
  },
  "Q381": {
    "correctOption": 3,
    "explanation": {
      "en": "By inclusion-exclusion, onto functions = Σ_{k=0}^4 (−1)^k C(4,k)(4−k)^4 = 24.",
      "hi": "सम्मिलन-अपवर्जन सिद्धांत से आच्छादक फलनों की संख्या 24 है।"
    }
  },
  "Q382": {
    "correctOption": 0,
    "explanation": {
      "en": "By inclusion-exclusion, onto functions = Σ_{k=0}^2 (−1)^k C(2,k)(2−k)^5 = 30.",
      "hi": "सम्मिलन-अपवर्जन सिद्धांत से आच्छादक फलनों की संख्या 30 है।"
    }
  },
  "Q383": {
    "correctOption": 1,
    "explanation": {
      "en": "By inclusion-exclusion, onto functions = Σ_{k=0}^3 (−1)^k C(3,k)(3−k)^5 = 150.",
      "hi": "सम्मिलन-अपवर्जन सिद्धांत से आच्छादक फलनों की संख्या 150 है।"
    }
  },
  "Q384": {
    "correctOption": 2,
    "explanation": {
      "en": "By inclusion-exclusion, onto functions = Σ_{k=0}^4 (−1)^k C(4,k)(4−k)^5 = 240.",
      "hi": "सम्मिलन-अपवर्जन सिद्धांत से आच्छादक फलनों की संख्या 240 है।"
    }
  },
  "Q385": {
    "correctOption": 3,
    "explanation": {
      "en": "By inclusion-exclusion, onto functions = Σ_{k=0}^2 (−1)^k C(2,k)(2−k)^6 = 62.",
      "hi": "सम्मिलन-अपवर्जन सिद्धांत से आच्छादक फलनों की संख्या 62 है।"
    }
  },
  "Q386": {
    "correctOption": 0,
    "explanation": {
      "en": "By inclusion-exclusion, onto functions = Σ_{k=0}^3 (−1)^k C(3,k)(3−k)^6 = 540.",
      "hi": "सम्मिलन-अपवर्जन सिद्धांत से आच्छादक फलनों की संख्या 540 है।"
    }
  },
  "Q387": {
    "correctOption": 0,
    "explanation": {
      "en": "A×B has 2 ordered pairs; its subsets number 2^2=4.",
      "hi": "A×B में 2 क्रमित युग्म हैं; इसके उपसमुच्चय 2^2=4 हैं।"
    }
  },
  "Q388": {
    "correctOption": 0,
    "explanation": {
      "en": "A×B has 6 ordered pairs; its subsets number 2^6=64.",
      "hi": "A×B में 6 क्रमित युग्म हैं; इसके उपसमुच्चय 2^6=64 हैं।"
    }
  },
  "Q389": {
    "correctOption": 0,
    "explanation": {
      "en": "A×B has 12 ordered pairs; its subsets number 2^12=4096.",
      "hi": "A×B में 12 क्रमित युग्म हैं; इसके उपसमुच्चय 2^12=4096 हैं।"
    }
  },
  "Q390": {
    "correctOption": 0,
    "explanation": {
      "en": "A×B has 20 ordered pairs; its subsets number 2^20=1048576.",
      "hi": "A×B में 20 क्रमित युग्म हैं; इसके उपसमुच्चय 2^20=1048576 हैं।"
    }
  },
  "Q391": {
    "correctOption": 0,
    "explanation": {
      "en": "A×B has 6 ordered pairs; its subsets number 2^6=64.",
      "hi": "A×B में 6 क्रमित युग्म हैं; इसके उपसमुच्चय 2^6=64 हैं।"
    }
  },
  "Q392": {
    "correctOption": 0,
    "explanation": {
      "en": "A×B has 14 ordered pairs; its subsets number 2^14=16384.",
      "hi": "A×B में 14 क्रमित युग्म हैं; इसके उपसमुच्चय 2^14=16384 हैं।"
    }
  },
  "Q393": {
    "correctOption": 0,
    "explanation": {
      "en": "A×B has 6 ordered pairs; its subsets number 2^6=64.",
      "hi": "A×B में 6 क्रमित युग्म हैं; इसके उपसमुच्चय 2^6=64 हैं।"
    }
  },
  "Q394": {
    "correctOption": 0,
    "explanation": {
      "en": "A×B has 12 ordered pairs; its subsets number 2^12=4096.",
      "hi": "A×B में 12 क्रमित युग्म हैं; इसके उपसमुच्चय 2^12=4096 हैं।"
    }
  },
  "Q395": {
    "correctOption": 0,
    "explanation": {
      "en": "A×B has 4 ordered pairs; its subsets number 2^4=16.",
      "hi": "A×B में 4 क्रमित युग्म हैं; इसके उपसमुच्चय 2^4=16 हैं।"
    }
  },
  "Q396": {
    "correctOption": 0,
    "explanation": {
      "en": "A×B has 10 ordered pairs; its subsets number 2^10=1024.",
      "hi": "A×B में 10 क्रमित युग्म हैं; इसके उपसमुच्चय 2^10=1024 हैं।"
    }
  },
  "Q397": {
    "correctOption": 0,
    "explanation": {
      "en": "A×B has 18 ordered pairs; its subsets number 2^18=262144.",
      "hi": "A×B में 18 क्रमित युग्म हैं; इसके उपसमुच्चय 2^18=262144 हैं।"
    }
  },
  "Q398": {
    "correctOption": 0,
    "explanation": {
      "en": "A×B has 28 ordered pairs; its subsets number 2^28=268435456.",
      "hi": "A×B में 28 क्रमित युग्म हैं; इसके उपसमुच्चय 2^28=268435456 हैं।"
    }
  },
  "Q399": {
    "correctOption": 1,
    "explanation": {
      "en": "By inclusion-exclusion, onto functions = Σ_{k=0}^4 (−1)^k C(4,k)(4−k)^6 = 1560.",
      "hi": "सम्मिलन-अपवर्जन सिद्धांत से आच्छादक फलनों की संख्या 1560 है।"
    }
  },
  "Q400": {
    "correctOption": 2,
    "explanation": {
      "en": "By inclusion-exclusion, onto functions = Σ_{k=0}^2 (−1)^k C(2,k)(2−k)^7 = 126.",
      "hi": "सम्मिलन-अपवर्जन सिद्धांत से आच्छादक फलनों की संख्या 126 है।"
    }
  },
  "Q401": {
    "correctOption": 3,
    "explanation": {
      "en": "By inclusion-exclusion, onto functions = Σ_{k=0}^3 (−1)^k C(3,k)(3−k)^7 = 1806.",
      "hi": "सम्मिलन-अपवर्जन सिद्धांत से आच्छादक फलनों की संख्या 1806 है।"
    }
  },
  "Q402": {
    "correctOption": 0,
    "explanation": {
      "en": "By inclusion-exclusion, onto functions = Σ_{k=0}^4 (−1)^k C(4,k)(4−k)^7 = 8400.",
      "hi": "सम्मिलन-अपवर्जन सिद्धांत से आच्छादक फलनों की संख्या 8400 है।"
    }
  },
  "Q403": {
    "correctOption": 1,
    "explanation": {
      "en": "n(A∪B∪C) = n(A)+n(B)+n(C)−n(A∩B)−n(B∩C)−n(C∩A)+n(A∩B∩C) = 79.",
      "hi": "तीन समुच्चयों के सम्मिलन सूत्र से n(A∪B∪C) = 79।"
    }
  },
  "Q404": {
    "correctOption": 2,
    "explanation": {
      "en": "n(A∪B∪C) = n(A)+n(B)+n(C)−n(A∩B)−n(B∩C)−n(C∩A)+n(A∩B∩C) = 82.",
      "hi": "तीन समुच्चयों के सम्मिलन सूत्र से n(A∪B∪C) = 82।"
    }
  },
  "Q405": {
    "correctOption": 3,
    "explanation": {
      "en": "n(A∪B∪C) = n(A)+n(B)+n(C)−n(A∩B)−n(B∩C)−n(C∩A)+n(A∩B∩C) = 85.",
      "hi": "तीन समुच्चयों के सम्मिलन सूत्र से n(A∪B∪C) = 85।"
    }
  },
  "Q406": {
    "correctOption": 0,
    "explanation": {
      "en": "Choose distinct images successively: 3×2=6.",
      "hi": "क्रमशः अलग-अलग प्रतिबिम्ब चुनें: 3×2=6।"
    }
  },
  "Q407": {
    "correctOption": 0,
    "explanation": {
      "en": "Choose distinct images successively: 5×4×3=60.",
      "hi": "क्रमशः अलग-अलग प्रतिबिम्ब चुनें: 5×4×3=60।"
    }
  },
  "Q408": {
    "correctOption": 0,
    "explanation": {
      "en": "Choose distinct images successively: 7×6×5×4=840.",
      "hi": "क्रमशः अलग-अलग प्रतिबिम्ब चुनें: 7×6×5×4=840।"
    }
  },
  "Q409": {
    "correctOption": 0,
    "explanation": {
      "en": "Choose distinct images successively: 6×5×4×3×2=720.",
      "hi": "क्रमशः अलग-अलग प्रतिबिम्ब चुनें: 6×5×4×3×2=720।"
    }
  },
  "Q410": {
    "correctOption": 0,
    "explanation": {
      "en": "Choose distinct images successively: 8×7×6×5×4×3=20160.",
      "hi": "क्रमशः अलग-अलग प्रतिबिम्ब चुनें: 8×7×6×5×4×3=20160।"
    }
  },
  "Q411": {
    "correctOption": 0,
    "explanation": {
      "en": "Choose distinct images successively: 5×4=20.",
      "hi": "क्रमशः अलग-अलग प्रतिबिम्ब चुनें: 5×4=20।"
    }
  },
  "Q412": {
    "correctOption": 0,
    "explanation": {
      "en": "Choose distinct images successively: 4×3×2=24.",
      "hi": "क्रमशः अलग-अलग प्रतिबिम्ब चुनें: 4×3×2=24।"
    }
  },
  "Q413": {
    "correctOption": 0,
    "explanation": {
      "en": "Choose distinct images successively: 6×5×4×3=360.",
      "hi": "क्रमशः अलग-अलग प्रतिबिम्ब चुनें: 6×5×4×3=360।"
    }
  },
  "Q414": {
    "correctOption": 0,
    "explanation": {
      "en": "Choose distinct images successively: 8×7×6×5×4=6720.",
      "hi": "क्रमशः अलग-अलग प्रतिबिम्ब चुनें: 8×7×6×5×4=6720।"
    }
  },
  "Q415": {
    "correctOption": 0,
    "explanation": {
      "en": "Choose distinct images successively: 7×6×5×4×3×2=5040.",
      "hi": "क्रमशः अलग-अलग प्रतिबिम्ब चुनें: 7×6×5×4×3×2=5040।"
    }
  },
  "Q416": {
    "correctOption": 0,
    "explanation": {
      "en": "Choose distinct images successively: 4×3=12.",
      "hi": "क्रमशः अलग-अलग प्रतिबिम्ब चुनें: 4×3=12।"
    }
  },
  "Q417": {
    "correctOption": 0,
    "explanation": {
      "en": "Choose distinct images successively: 6×5×4=120.",
      "hi": "क्रमशः अलग-अलग प्रतिबिम्ब चुनें: 6×5×4=120।"
    }
  },
  "Q418": {
    "correctOption": 0,
    "explanation": {
      "en": "Choose distinct images successively: 5×4×3×2=120.",
      "hi": "क्रमशः अलग-अलग प्रतिबिम्ब चुनें: 5×4×3×2=120।"
    }
  },
  "Q419": {
    "correctOption": 0,
    "explanation": {
      "en": "Choose distinct images successively: 7×6×5×4×3=2520.",
      "hi": "क्रमशः अलग-अलग प्रतिबिम्ब चुनें: 7×6×5×4×3=2520।"
    }
  },
  "Q420": {
    "correctOption": 0,
    "explanation": {
      "en": "Choose distinct images successively: 9×8×7×6×5×4=60480.",
      "hi": "क्रमशः अलग-अलग प्रतिबिम्ब चुनें: 9×8×7×6×5×4=60480।"
    }
  },
  "Q421": {
    "correctOption": 0,
    "explanation": {
      "en": "n(A∪B∪C) = n(A)+n(B)+n(C)−n(A∩B)−n(B∩C)−n(C∩A)+n(A∩B∩C) = 88.",
      "hi": "तीन समुच्चयों के सम्मिलन सूत्र से n(A∪B∪C) = 88।"
    }
  },
  "Q422": {
    "correctOption": 1,
    "explanation": {
      "en": "n(A∪B∪C) = n(A)+n(B)+n(C)−n(A∩B)−n(B∩C)−n(C∩A)+n(A∩B∩C) = 95.",
      "hi": "तीन समुच्चयों के सम्मिलन सूत्र से n(A∪B∪C) = 95।"
    }
  },
  "Q423": {
    "correctOption": 2,
    "explanation": {
      "en": "n(A∪B∪C) = n(A)+n(B)+n(C)−n(A∩B)−n(B∩C)−n(C∩A)+n(A∩B∩C) = 103.",
      "hi": "तीन समुच्चयों के सम्मिलन सूत्र से n(A∪B∪C) = 103।"
    }
  },
  "Q424": {
    "correctOption": 3,
    "explanation": {
      "en": "n(A∪B∪C) = n(A)+n(B)+n(C)−n(A∩B)−n(B∩C)−n(C∩A)+n(A∩B∩C) = 106.",
      "hi": "तीन समुच्चयों के सम्मिलन सूत्र से n(A∪B∪C) = 106।"
    }
  },
  "Q425": {
    "correctOption": 0,
    "explanation": {
      "en": "There are exactly 2 residue classes modulo 2.",
      "hi": "modulo 2 के ठीक 2 अवशेष वर्ग हैं।"
    }
  },
  "Q426": {
    "correctOption": 0,
    "explanation": {
      "en": "There are exactly 3 residue classes modulo 3.",
      "hi": "modulo 3 के ठीक 3 अवशेष वर्ग हैं।"
    }
  },
  "Q427": {
    "correctOption": 0,
    "explanation": {
      "en": "There are exactly 4 residue classes modulo 4.",
      "hi": "modulo 4 के ठीक 4 अवशेष वर्ग हैं।"
    }
  },
  "Q428": {
    "correctOption": 0,
    "explanation": {
      "en": "There are exactly 5 residue classes modulo 5.",
      "hi": "modulo 5 के ठीक 5 अवशेष वर्ग हैं।"
    }
  },
  "Q429": {
    "correctOption": 0,
    "explanation": {
      "en": "There are exactly 6 residue classes modulo 6.",
      "hi": "modulo 6 के ठीक 6 अवशेष वर्ग हैं।"
    }
  },
  "Q430": {
    "correctOption": 0,
    "explanation": {
      "en": "There are exactly 7 residue classes modulo 7.",
      "hi": "modulo 7 के ठीक 7 अवशेष वर्ग हैं।"
    }
  },
  "Q431": {
    "correctOption": 0,
    "explanation": {
      "en": "There are exactly 8 residue classes modulo 8.",
      "hi": "modulo 8 के ठीक 8 अवशेष वर्ग हैं।"
    }
  },
  "Q432": {
    "correctOption": 0,
    "explanation": {
      "en": "There are exactly 9 residue classes modulo 9.",
      "hi": "modulo 9 के ठीक 9 अवशेष वर्ग हैं।"
    }
  },
  "Q433": {
    "correctOption": 0,
    "explanation": {
      "en": "There are exactly 10 residue classes modulo 10.",
      "hi": "modulo 10 के ठीक 10 अवशेष वर्ग हैं।"
    }
  },
  "Q434": {
    "correctOption": 0,
    "explanation": {
      "en": "There are exactly 11 residue classes modulo 11.",
      "hi": "modulo 11 के ठीक 11 अवशेष वर्ग हैं।"
    }
  },
  "Q435": {
    "correctOption": 0,
    "explanation": {
      "en": "There are exactly 12 residue classes modulo 12.",
      "hi": "modulo 12 के ठीक 12 अवशेष वर्ग हैं।"
    }
  },
  "Q436": {
    "correctOption": 0,
    "explanation": {
      "en": "There are exactly 13 residue classes modulo 13.",
      "hi": "modulo 13 के ठीक 13 अवशेष वर्ग हैं।"
    }
  },
  "Q437": {
    "correctOption": 0,
    "explanation": {
      "en": "There are exactly 14 residue classes modulo 14.",
      "hi": "modulo 14 के ठीक 14 अवशेष वर्ग हैं।"
    }
  },
  "Q438": {
    "correctOption": 0,
    "explanation": {
      "en": "There are exactly 15 residue classes modulo 15.",
      "hi": "modulo 15 के ठीक 15 अवशेष वर्ग हैं।"
    }
  },
  "Q439": {
    "correctOption": 0,
    "explanation": {
      "en": "There are exactly 16 residue classes modulo 16.",
      "hi": "modulo 16 के ठीक 16 अवशेष वर्ग हैं।"
    }
  },
  "Q440": {
    "correctOption": 0,
    "explanation": {
      "en": "There are exactly 17 residue classes modulo 17.",
      "hi": "modulo 17 के ठीक 17 अवशेष वर्ग हैं।"
    }
  },
  "Q441": {
    "correctOption": 0,
    "explanation": {
      "en": "There are exactly 18 residue classes modulo 18.",
      "hi": "modulo 18 के ठीक 18 अवशेष वर्ग हैं।"
    }
  },
  "Q442": {
    "correctOption": 0,
    "explanation": {
      "en": "There are exactly 19 residue classes modulo 19.",
      "hi": "modulo 19 के ठीक 19 अवशेष वर्ग हैं।"
    }
  },
  "Q443": {
    "correctOption": 0,
    "explanation": {
      "en": "There are exactly 20 residue classes modulo 20.",
      "hi": "modulo 20 के ठीक 20 अवशेष वर्ग हैं।"
    }
  },
  "Q444": {
    "correctOption": 0,
    "explanation": {
      "en": "The count satisfies f(n)=f(n−1)+f(n−2), with f(1)=2, f(2)=3; hence f(3)=8.",
      "hi": "संख्या f(n)=f(n−1)+f(n−2), f(1)=2, f(2)=3 का पालन करती है; अतः f(3)=8।"
    }
  },
  "Q445": {
    "correctOption": 0,
    "explanation": {
      "en": "The count satisfies f(n)=f(n−1)+f(n−2), with f(1)=2, f(2)=3; hence f(4)=13.",
      "hi": "संख्या f(n)=f(n−1)+f(n−2), f(1)=2, f(2)=3 का पालन करती है; अतः f(4)=13।"
    }
  },
  "Q446": {
    "correctOption": 0,
    "explanation": {
      "en": "The count satisfies f(n)=f(n−1)+f(n−2), with f(1)=2, f(2)=3; hence f(5)=21.",
      "hi": "संख्या f(n)=f(n−1)+f(n−2), f(1)=2, f(2)=3 का पालन करती है; अतः f(5)=21।"
    }
  },
  "Q447": {
    "correctOption": 0,
    "explanation": {
      "en": "The count satisfies f(n)=f(n−1)+f(n−2), with f(1)=2, f(2)=3; hence f(6)=34.",
      "hi": "संख्या f(n)=f(n−1)+f(n−2), f(1)=2, f(2)=3 का पालन करती है; अतः f(6)=34।"
    }
  },
  "Q448": {
    "correctOption": 0,
    "explanation": {
      "en": "The count satisfies f(n)=f(n−1)+f(n−2), with f(1)=2, f(2)=3; hence f(7)=55.",
      "hi": "संख्या f(n)=f(n−1)+f(n−2), f(1)=2, f(2)=3 का पालन करती है; अतः f(7)=55।"
    }
  },
  "Q449": {
    "correctOption": 0,
    "explanation": {
      "en": "n(A∪B∪C) = n(A)+n(B)+n(C)−n(A∩B)−n(B∩C)−n(C∩A)+n(A∩B∩C) = 109.",
      "hi": "तीन समुच्चयों के सम्मिलन सूत्र से n(A∪B∪C) = 109।"
    }
  },
  "Q450": {
    "correctOption": 0,
    "explanation": {
      "en": "The count satisfies f(n)=f(n−1)+f(n−2), with f(1)=2, f(2)=3; hence f(9)=144.",
      "hi": "संख्या f(n)=f(n−1)+f(n−2), f(1)=2, f(2)=3 का पालन करती है; अतः f(9)=144।"
    }
  },
  "Q451": {
    "correctOption": 0,
    "explanation": {
      "en": "The count satisfies f(n)=f(n−1)+f(n−2), with f(1)=2, f(2)=3; hence f(10)=233.",
      "hi": "संख्या f(n)=f(n−1)+f(n−2), f(1)=2, f(2)=3 का पालन करती है; अतः f(10)=233।"
    }
  },
  "Q452": {
    "correctOption": 0,
    "explanation": {
      "en": "The count satisfies f(n)=f(n−1)+f(n−2), with f(1)=2, f(2)=3; hence f(11)=377.",
      "hi": "संख्या f(n)=f(n−1)+f(n−2), f(1)=2, f(2)=3 का पालन करती है; अतः f(11)=377।"
    }
  },
  "Q453": {
    "correctOption": 0,
    "explanation": {
      "en": "The count satisfies f(n)=f(n−1)+f(n−2), with f(1)=2, f(2)=3; hence f(12)=610.",
      "hi": "संख्या f(n)=f(n−1)+f(n−2), f(1)=2, f(2)=3 का पालन करती है; अतः f(12)=610।"
    }
  },
  "Q454": {
    "correctOption": 0,
    "explanation": {
      "en": "The count satisfies f(n)=f(n−1)+f(n−2), with f(1)=2, f(2)=3; hence f(13)=987.",
      "hi": "संख्या f(n)=f(n−1)+f(n−2), f(1)=2, f(2)=3 का पालन करती है; अतः f(13)=987।"
    }
  },
  "Q455": {
    "correctOption": 0,
    "explanation": {
      "en": "The count satisfies f(n)=f(n−1)+f(n−2), with f(1)=2, f(2)=3; hence f(14)=1597.",
      "hi": "संख्या f(n)=f(n−1)+f(n−2), f(1)=2, f(2)=3 का पालन करती है; अतः f(14)=1597।"
    }
  },
  "Q456": {
    "correctOption": 0,
    "explanation": {
      "en": "The count satisfies f(n)=f(n−1)+f(n−2), with f(1)=2, f(2)=3; hence f(15)=2584.",
      "hi": "संख्या f(n)=f(n−1)+f(n−2), f(1)=2, f(2)=3 का पालन करती है; अतः f(15)=2584।"
    }
  },
  "Q457": {
    "correctOption": 0,
    "explanation": {
      "en": "The count satisfies f(n)=f(n−1)+f(n−2), with f(1)=2, f(2)=3; hence f(16)=4181.",
      "hi": "संख्या f(n)=f(n−1)+f(n−2), f(1)=2, f(2)=3 का पालन करती है; अतः f(16)=4181।"
    }
  },
  "Q458": {
    "correctOption": 0,
    "explanation": {
      "en": "The count satisfies f(n)=f(n−1)+f(n−2), with f(1)=2, f(2)=3; hence f(17)=6765.",
      "hi": "संख्या f(n)=f(n−1)+f(n−2), f(1)=2, f(2)=3 का पालन करती है; अतः f(17)=6765।"
    }
  },
  "Q459": {
    "correctOption": 0,
    "explanation": {
      "en": "The count satisfies f(n)=f(n−1)+f(n−2), with f(1)=2, f(2)=3; hence f(18)=10946.",
      "hi": "संख्या f(n)=f(n−1)+f(n−2), f(1)=2, f(2)=3 का पालन करती है; अतः f(18)=10946।"
    }
  },
  "Q460": {
    "correctOption": 0,
    "explanation": {
      "en": "The count satisfies f(n)=f(n−1)+f(n−2), with f(1)=2, f(2)=3; hence f(19)=17711.",
      "hi": "संख्या f(n)=f(n−1)+f(n−2), f(1)=2, f(2)=3 का पालन करती है; अतः f(19)=17711।"
    }
  },
  "Q461": {
    "correctOption": 0,
    "explanation": {
      "en": "The count satisfies f(n)=f(n−1)+f(n−2), with f(1)=2, f(2)=3; hence f(20)=28657.",
      "hi": "संख्या f(n)=f(n−1)+f(n−2), f(1)=2, f(2)=3 का पालन करती है; अतः f(20)=28657।"
    }
  },
  "Q462": {
    "correctOption": 0,
    "explanation": {
      "en": "The count satisfies f(n)=f(n−1)+f(n−2), with f(1)=2, f(2)=3; hence f(21)=46368.",
      "hi": "संख्या f(n)=f(n−1)+f(n−2), f(1)=2, f(2)=3 का पालन करती है; अतः f(21)=46368।"
    }
  },
  "Q463": {
    "correctOption": 0,
    "explanation": {
      "en": "Choose the union in C(7,2) ways and assign each element to A or B: C(7,2)·2^2=84.",
      "hi": "संघ C(7,2) तरीकों से चुनें और प्रत्येक अवयव A या B में रखें: C(7,2)·2^2=84।"
    }
  },
  "Q464": {
    "correctOption": 0,
    "explanation": {
      "en": "Choose the union in C(8,3) ways and assign each element to A or B: C(8,3)·2^3=448.",
      "hi": "संघ C(8,3) तरीकों से चुनें और प्रत्येक अवयव A या B में रखें: C(8,3)·2^3=448।"
    }
  },
  "Q465": {
    "correctOption": 0,
    "explanation": {
      "en": "Choose the union in C(9,4) ways and assign each element to A or B: C(9,4)·2^4=2016.",
      "hi": "संघ C(9,4) तरीकों से चुनें और प्रत्येक अवयव A या B में रखें: C(9,4)·2^4=2016।"
    }
  },
  "Q466": {
    "correctOption": 0,
    "explanation": {
      "en": "Choose the union in C(10,5) ways and assign each element to A or B: C(10,5)·2^5=8064.",
      "hi": "संघ C(10,5) तरीकों से चुनें और प्रत्येक अवयव A या B में रखें: C(10,5)·2^5=8064।"
    }
  },
  "Q467": {
    "correctOption": 0,
    "explanation": {
      "en": "Choose the union in C(11,6) ways and assign each element to A or B: C(11,6)·2^6=29568.",
      "hi": "संघ C(11,6) तरीकों से चुनें और प्रत्येक अवयव A या B में रखें: C(11,6)·2^6=29568।"
    }
  },
  "Q468": {
    "correctOption": 0,
    "explanation": {
      "en": "Choose the union in C(12,2) ways and assign each element to A or B: C(12,2)·2^2=264.",
      "hi": "संघ C(12,2) तरीकों से चुनें और प्रत्येक अवयव A या B में रखें: C(12,2)·2^2=264।"
    }
  },
  "Q469": {
    "correctOption": 0,
    "explanation": {
      "en": "Choose the union in C(13,3) ways and assign each element to A or B: C(13,3)·2^3=2288.",
      "hi": "संघ C(13,3) तरीकों से चुनें और प्रत्येक अवयव A या B में रखें: C(13,3)·2^3=2288।"
    }
  },
  "Q470": {
    "correctOption": 0,
    "explanation": {
      "en": "Choose the union in C(14,4) ways and assign each element to A or B: C(14,4)·2^4=16016.",
      "hi": "संघ C(14,4) तरीकों से चुनें और प्रत्येक अवयव A या B में रखें: C(14,4)·2^4=16016।"
    }
  },
  "Q471": {
    "correctOption": 0,
    "explanation": {
      "en": "Choose the union in C(7,5) ways and assign each element to A or B: C(7,5)·2^5=672.",
      "hi": "संघ C(7,5) तरीकों से चुनें और प्रत्येक अवयव A या B में रखें: C(7,5)·2^5=672।"
    }
  },
  "Q472": {
    "correctOption": 0,
    "explanation": {
      "en": "Choose the union in C(8,6) ways and assign each element to A or B: C(8,6)·2^6=1792.",
      "hi": "संघ C(8,6) तरीकों से चुनें और प्रत्येक अवयव A या B में रखें: C(8,6)·2^6=1792।"
    }
  },
  "Q473": {
    "correctOption": 0,
    "explanation": {
      "en": "Choose the union in C(9,2) ways and assign each element to A or B: C(9,2)·2^2=144.",
      "hi": "संघ C(9,2) तरीकों से चुनें और प्रत्येक अवयव A या B में रखें: C(9,2)·2^2=144।"
    }
  },
  "Q474": {
    "correctOption": 0,
    "explanation": {
      "en": "Choose the union in C(10,3) ways and assign each element to A or B: C(10,3)·2^3=960.",
      "hi": "संघ C(10,3) तरीकों से चुनें और प्रत्येक अवयव A या B में रखें: C(10,3)·2^3=960।"
    }
  },
  "Q475": {
    "correctOption": 0,
    "explanation": {
      "en": "Choose the union in C(11,4) ways and assign each element to A or B: C(11,4)·2^4=5280.",
      "hi": "संघ C(11,4) तरीकों से चुनें और प्रत्येक अवयव A या B में रखें: C(11,4)·2^4=5280।"
    }
  },
  "Q476": {
    "correctOption": 0,
    "explanation": {
      "en": "Choose the union in C(12,5) ways and assign each element to A or B: C(12,5)·2^5=25344.",
      "hi": "संघ C(12,5) तरीकों से चुनें और प्रत्येक अवयव A या B में रखें: C(12,5)·2^5=25344।"
    }
  },
  "Q477": {
    "correctOption": 0,
    "explanation": {
      "en": "Choose the union in C(13,6) ways and assign each element to A or B: C(13,6)·2^6=109824.",
      "hi": "संघ C(13,6) तरीकों से चुनें और प्रत्येक अवयव A या B में रखें: C(13,6)·2^6=109824।"
    }
  },
  "Q478": {
    "correctOption": 0,
    "explanation": {
      "en": "Choose the union in C(14,2) ways and assign each element to A or B: C(14,2)·2^2=364.",
      "hi": "संघ C(14,2) तरीकों से चुनें और प्रत्येक अवयव A या B में रखें: C(14,2)·2^2=364।"
    }
  },
  "Q479": {
    "correctOption": 0,
    "explanation": {
      "en": "Choose the union in C(7,3) ways and assign each element to A or B: C(7,3)·2^3=280.",
      "hi": "संघ C(7,3) तरीकों से चुनें और प्रत्येक अवयव A या B में रखें: C(7,3)·2^3=280।"
    }
  },
  "Q480": {
    "correctOption": 0,
    "explanation": {
      "en": "Choose the union in C(8,4) ways and assign each element to A or B: C(8,4)·2^4=1120.",
      "hi": "संघ C(8,4) तरीकों से चुनें और प्रत्येक अवयव A या B में रखें: C(8,4)·2^4=1120।"
    }
  },
  "Q481": {
    "correctOption": 0,
    "explanation": {
      "en": "Choose the union in C(9,5) ways and assign each element to A or B: C(9,5)·2^5=4032.",
      "hi": "संघ C(9,5) तरीकों से चुनें और प्रत्येक अवयव A या B में रखें: C(9,5)·2^5=4032।"
    }
  },
  "Q482": {
    "correctOption": 0,
    "explanation": {
      "en": "A two-block partition is a nonempty proper subset paired with its complement; divide 2^3−2 by 2 to get 3.",
      "hi": "दो खंडों वाला विभाजन एक गैर-रिक्त उचित उपसमुच्चय और उसके पूरक से बनता है; (2^3−2)/2=3।"
    }
  },
  "Q483": {
    "correctOption": 0,
    "explanation": {
      "en": "A two-block partition is a nonempty proper subset paired with its complement; divide 2^4−2 by 2 to get 7.",
      "hi": "दो खंडों वाला विभाजन एक गैर-रिक्त उचित उपसमुच्चय और उसके पूरक से बनता है; (2^4−2)/2=7।"
    }
  },
  "Q484": {
    "correctOption": 0,
    "explanation": {
      "en": "A two-block partition is a nonempty proper subset paired with its complement; divide 2^5−2 by 2 to get 15.",
      "hi": "दो खंडों वाला विभाजन एक गैर-रिक्त उचित उपसमुच्चय और उसके पूरक से बनता है; (2^5−2)/2=15।"
    }
  },
  "Q485": {
    "correctOption": 0,
    "explanation": {
      "en": "A two-block partition is a nonempty proper subset paired with its complement; divide 2^6−2 by 2 to get 31.",
      "hi": "दो खंडों वाला विभाजन एक गैर-रिक्त उचित उपसमुच्चय और उसके पूरक से बनता है; (2^6−2)/2=31।"
    }
  },
  "Q486": {
    "correctOption": 0,
    "explanation": {
      "en": "A two-block partition is a nonempty proper subset paired with its complement; divide 2^7−2 by 2 to get 63.",
      "hi": "दो खंडों वाला विभाजन एक गैर-रिक्त उचित उपसमुच्चय और उसके पूरक से बनता है; (2^7−2)/2=63।"
    }
  },
  "Q487": {
    "correctOption": 0,
    "explanation": {
      "en": "A two-block partition is a nonempty proper subset paired with its complement; divide 2^8−2 by 2 to get 127.",
      "hi": "दो खंडों वाला विभाजन एक गैर-रिक्त उचित उपसमुच्चय और उसके पूरक से बनता है; (2^8−2)/2=127।"
    }
  },
  "Q488": {
    "correctOption": 0,
    "explanation": {
      "en": "A two-block partition is a nonempty proper subset paired with its complement; divide 2^9−2 by 2 to get 255.",
      "hi": "दो खंडों वाला विभाजन एक गैर-रिक्त उचित उपसमुच्चय और उसके पूरक से बनता है; (2^9−2)/2=255।"
    }
  },
  "Q489": {
    "correctOption": 0,
    "explanation": {
      "en": "A two-block partition is a nonempty proper subset paired with its complement; divide 2^10−2 by 2 to get 511.",
      "hi": "दो खंडों वाला विभाजन एक गैर-रिक्त उचित उपसमुच्चय और उसके पूरक से बनता है; (2^10−2)/2=511।"
    }
  },
  "Q490": {
    "correctOption": 0,
    "explanation": {
      "en": "A two-block partition is a nonempty proper subset paired with its complement; divide 2^11−2 by 2 to get 1023.",
      "hi": "दो खंडों वाला विभाजन एक गैर-रिक्त उचित उपसमुच्चय और उसके पूरक से बनता है; (2^11−2)/2=1023।"
    }
  },
  "Q491": {
    "correctOption": 0,
    "explanation": {
      "en": "A two-block partition is a nonempty proper subset paired with its complement; divide 2^12−2 by 2 to get 2047.",
      "hi": "दो खंडों वाला विभाजन एक गैर-रिक्त उचित उपसमुच्चय और उसके पूरक से बनता है; (2^12−2)/2=2047।"
    }
  },
  "Q492": {
    "correctOption": 0,
    "explanation": {
      "en": "A two-block partition is a nonempty proper subset paired with its complement; divide 2^13−2 by 2 to get 4095.",
      "hi": "दो खंडों वाला विभाजन एक गैर-रिक्त उचित उपसमुच्चय और उसके पूरक से बनता है; (2^13−2)/2=4095।"
    }
  },
  "Q493": {
    "correctOption": 0,
    "explanation": {
      "en": "A two-block partition is a nonempty proper subset paired with its complement; divide 2^14−2 by 2 to get 8191.",
      "hi": "दो खंडों वाला विभाजन एक गैर-रिक्त उचित उपसमुच्चय और उसके पूरक से बनता है; (2^14−2)/2=8191।"
    }
  },
  "Q494": {
    "correctOption": 0,
    "explanation": {
      "en": "A two-block partition is a nonempty proper subset paired with its complement; divide 2^15−2 by 2 to get 16383.",
      "hi": "दो खंडों वाला विभाजन एक गैर-रिक्त उचित उपसमुच्चय और उसके पूरक से बनता है; (2^15−2)/2=16383।"
    }
  },
  "Q495": {
    "correctOption": 0,
    "explanation": {
      "en": "A two-block partition is a nonempty proper subset paired with its complement; divide 2^16−2 by 2 to get 32767.",
      "hi": "दो खंडों वाला विभाजन एक गैर-रिक्त उचित उपसमुच्चय और उसके पूरक से बनता है; (2^16−2)/2=32767।"
    }
  },
  "Q496": {
    "correctOption": 0,
    "explanation": {
      "en": "A two-block partition is a nonempty proper subset paired with its complement; divide 2^17−2 by 2 to get 65535.",
      "hi": "दो खंडों वाला विभाजन एक गैर-रिक्त उचित उपसमुच्चय और उसके पूरक से बनता है; (2^17−2)/2=65535।"
    }
  },
  "Q497": {
    "correctOption": 0,
    "explanation": {
      "en": "A two-block partition is a nonempty proper subset paired with its complement; divide 2^18−2 by 2 to get 131071.",
      "hi": "दो खंडों वाला विभाजन एक गैर-रिक्त उचित उपसमुच्चय और उसके पूरक से बनता है; (2^18−2)/2=131071।"
    }
  },
  "Q498": {
    "correctOption": 0,
    "explanation": {
      "en": "A two-block partition is a nonempty proper subset paired with its complement; divide 2^19−2 by 2 to get 262143.",
      "hi": "दो खंडों वाला विभाजन एक गैर-रिक्त उचित उपसमुच्चय और उसके पूरक से बनता है; (2^19−2)/2=262143।"
    }
  },
  "Q499": {
    "correctOption": 0,
    "explanation": {
      "en": "A two-block partition is a nonempty proper subset paired with its complement; divide 2^20−2 by 2 to get 524287.",
      "hi": "दो खंडों वाला विभाजन एक गैर-रिक्त उचित उपसमुच्चय और उसके पूरक से बनता है; (2^20−2)/2=524287।"
    }
  },
  "Q500": {
    "correctOption": 0,
    "explanation": {
      "en": "A two-block partition is a nonempty proper subset paired with its complement; divide 2^21−2 by 2 to get 1048575.",
      "hi": "दो खंडों वाला विभाजन एक गैर-रिक्त उचित उपसमुच्चय और उसके पूरक से बनता है; (2^21−2)/2=1048575।"
    }
  }
};if(typeof module!=="undefined"&&module.exports)module.exports=keys;root.VenuJEEAnswerKeys=keys;})(typeof globalThis!=="undefined"?globalThis:this);
