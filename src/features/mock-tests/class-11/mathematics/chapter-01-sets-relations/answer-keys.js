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
  }
};if(typeof module!=='undefined'&&module.exports)module.exports=keys;else root.VenuJEEAnswerKeys=keys;})(typeof globalThis!=='undefined'?globalThis:this);
