(function(w){
  w.VENU_CHAPTER_MOCK_BANKS = w.VENU_CHAPTER_MOCK_BANKS || {};
  w.VENU_CHAPTER_MOCK_BANKS["maths-differential-equations"] = {
  "questions": [
    {
      "id": "maths-differential-equations_Q001",
      "difficulty": "Moderate",
      "question": {
        "en": "Determine the order and degree of the differential equation: d²y/dx² + 3(dy/dx)⁴ + y = 0.",
        "hi": "अवकल समीकरण d²y/dx² + 3(dy/dx)⁴ + y = 0 की कोटि (Order) और घात (Degree) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "Order 2, Degree 4",
          "hi": "कोटि 2, घात 4"
        },
        {
          "en": "Order 1, Degree 4",
          "hi": "कोटि 1, घात 4"
        },
        {
          "en": "Order 4, Degree 2",
          "hi": "कोटि 4, घात 2"
        },
        {
          "en": "Order 2, Degree 1",
          "hi": "कोटि 2, घात 1"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q002",
      "difficulty": "Moderate",
      "question": {
        "en": "Find the integrating factor (IF) of the first-order linear differential equation: dy/dx + (2/x)y = x².",
        "hi": "प्रथम कोटि के रैखिक अवकल समीकरण dy/dx + (2/x)y = x² का समाकलन गुणांक (IF) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "x²",
          "hi": "x²"
        },
        {
          "en": "2 ln x",
          "hi": "2 ln x"
        },
        {
          "en": "e^(2x)",
          "hi": "e^(2x)"
        },
        {
          "en": "1/x²",
          "hi": "1/x²"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q003",
      "difficulty": "Easy",
      "topic": "Order and Degree",
      "subtopic": "Degree Definition",
      "question": {
        "en": "When is the degree of an ordinary differential equation NOT defined?",
        "hi": "किसी साधारण अवकल समीकरण की घात (degree) कब परिभाषित नहीं होती है?"
      },
      "options": [
        {
          "en": "Whenever the order exceeds 2",
          "hi": "जब कोटि 2 से अधिक हो"
        },
        {
          "en": "When the equation cannot be expressed as a polynomial in its derivatives",
          "hi": "जब समीकरण को उसके अवकलजों में बहुपद के रूप में व्यक्त न किया जा सके"
        },
        {
          "en": "Whenever the equation is non-homogeneous",
          "hi": "जब समीकरण असमांगी हो"
        },
        {
          "en": "Whenever the constant term is zero",
          "hi": "जब अचर पद शून्य हो"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q004",
      "difficulty": "Easy",
      "topic": "General vs Particular Solution",
      "subtopic": "Arbitrary Constants",
      "question": {
        "en": "How many independent arbitrary constants appear in the general solution of an nth-order ODE?",
        "hi": "n-वीं कोटि के साधारण अवकल समीकरण के व्यापक हल में कितने स्वतंत्र स्वेच्छ अचर होते हैं?"
      },
      "options": [
        {
          "en": "n",
          "hi": "n"
        },
        {
          "en": "n − 1",
          "hi": "n − 1"
        },
        {
          "en": "n + 1",
          "hi": "n + 1"
        },
        {
          "en": "2n",
          "hi": "2n"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q005",
      "difficulty": "Medium",
      "topic": "Linear First-Order ODE",
      "subtopic": "Integrating Factor",
      "question": {
        "en": "For the linear first-order differential equation dy/dx + P(x)y = Q(x), what is the integrating factor?",
        "hi": "रैखिक प्रथम-कोटि अवकल समीकरण dy/dx + P(x)y = Q(x) का समाकलन गुणक (IF) क्या होता है?"
      },
      "options": [
        {
          "en": "∫ P(x) dx",
          "hi": "∫ P(x) dx"
        },
        {
          "en": "e^(−∫ Q(x) dx)",
          "hi": "e^(−∫ Q(x) dx)"
        },
        {
          "en": "e^(∫ P(x) dx)",
          "hi": "e^(∫ P(x) dx)"
        },
        {
          "en": "1 / P(x)",
          "hi": "1 / P(x)"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q006",
      "difficulty": "Medium",
      "topic": "Homogeneous ODE",
      "subtopic": "Substitution Method",
      "question": {
        "en": "Which substitution reduces a homogeneous first-order ODE dy/dx = f(y/x) to a separable equation?",
        "hi": "कौन सा प्रतिस्थापन समघातीय प्रथम-कोटि अवकल समीकरण dy/dx = f(y/x) को पृथक्करणीय रूप में बदलता है?"
      },
      "options": [
        {
          "en": "y = x + v",
          "hi": "y = x + v"
        },
        {
          "en": "y = vx",
          "hi": "y = vx"
        },
        {
          "en": "y = v / x",
          "hi": "y = v / x"
        },
        {
          "en": "x = e^y",
          "hi": "x = e^y"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q007",
      "difficulty": "Hard",
      "topic": "Bernoulli Equation",
      "subtopic": "Linearization Transform",
      "question": {
        "en": "To linearize Bernoulli's differential equation dy/dx + P(x)y = Q(x)y^n (n ≠ 0, 1), which substitution is used?",
        "hi": "बर्नौली अवकल समीकरण dy/dx + P(x)y = Q(x)y^n (n ≠ 0, 1) को रैखिक बनाने हेतु कौन सा प्रतिस्थापन प्रयुक्त होता है?"
      },
      "options": [
        {
          "en": "v = y^n",
          "hi": "v = y^n"
        },
        {
          "en": "v = y^(n + 1)",
          "hi": "v = y^(n + 1)"
        },
        {
          "en": "v = y^(1 − n)",
          "hi": "v = y^(1 − n)"
        },
        {
          "en": "v = ln y",
          "hi": "v = ln y"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q008",
      "difficulty": "Pro Max",
      "topic": "Exact Differential Equations",
      "subtopic": "Exactness Criterion",
      "question": {
        "en": "When is the first-order differential equation M(x, y)dx + N(x, y)dy = 0 exact on a simply connected domain?",
        "hi": "प्रथम-कोटि अवकल समीकरण M(x, y)dx + N(x, y)dy = 0 एक सरलतः संबद्ध प्रांत में यथार्थ (exact) कब होता है?"
      },
      "options": [
        {
          "en": "∂M/∂y = ∂N/∂x",
          "hi": "∂M/∂y = ∂N/∂x"
        },
        {
          "en": "∂M/∂x = ∂N/∂y",
          "hi": "∂M/∂x = ∂N/∂y"
        },
        {
          "en": "M + N = 0",
          "hi": "M + N = 0"
        },
        {
          "en": "∂M/∂y + ∂N/∂x = 0",
          "hi": "∂M/∂y + ∂N/∂x = 0"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q009",
      "difficulty": "Easy",
      "topic": "Order and Degree",
      "subtopic": "Polynomial ODE Classification",
      "question": {
        "en": "State the order and degree of (d^2y/dx^2)^1 + 3(dy/dx)^3 + y = 0 in an algebraic exercise.",
        "hi": "एक बीजगणितीय अभ्यास में अवकल समीकरण (d^2y/dx^2)^1 + 3(dy/dx)^3 + y = 0 की कोटि और घात बताइए।"
      },
      "options": [
        {
          "en": "Order = 2, Degree = 1",
          "hi": "कोटि = 2, घात = 1"
        },
        {
          "en": "Order = 1, Degree = 2",
          "hi": "कोटि = 1, घात = 2"
        },
        {
          "en": "Order = 2, Degree = 2",
          "hi": "कोटि = 2, घात = 2"
        },
        {
          "en": "Order = 3, Degree = 1",
          "hi": "कोटि = 3, घात = 1"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q010",
      "difficulty": "Easy",
      "topic": "Order and Degree",
      "subtopic": "Non-Polynomial ODE",
      "question": {
        "en": "Determine the order and degree of 2(dy/dx) + sin(dy/dx) = 5 in an algebraic exercise.",
        "hi": "एक बीजगणितीय अभ्यास में अवकल समीकरण 2(dy/dx) + sin(dy/dx) = 5 की कोटि और घात ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "Order = 1, Degree = 1",
          "hi": "कोटि = 1, घात = 1"
        },
        {
          "en": "Order = 1, Degree = 2",
          "hi": "कोटि = 1, घात = 2"
        },
        {
          "en": "Order = 2, Degree = Not defined",
          "hi": "कोटि = 2, घात = अपरिभाषित"
        },
        {
          "en": "Order = 1, Degree = Not defined",
          "hi": "कोटि = 1, घात = अपरिभाषित"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q011",
      "difficulty": "Easy",
      "topic": "Separable ODE",
      "subtopic": "Initial Value Evaluation",
      "question": {
        "en": "If dy/dx = 4x^1 with y(0) = 3 in an algebraic exercise, find y(1).",
        "hi": "एक बीजगणितीय अभ्यास में यदि dy/dx = 4x^1 तथा y(0) = 3 है, तो y(1) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "5",
          "hi": "5"
        },
        {
          "en": "7",
          "hi": "7"
        },
        {
          "en": "2",
          "hi": "2"
        },
        {
          "en": "3",
          "hi": "3"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q012",
      "difficulty": "Medium",
      "topic": "Linear First-Order ODE",
      "subtopic": "Power-Law Integrating Factor",
      "question": {
        "en": "Find the integrating factor (for x > 0) of dy/dx + (2/x)y = x^1 in an algebraic exercise.",
        "hi": "एक बीजगणितीय अभ्यास में (x > 0 के लिए) अवकल समीकरण dy/dx + (2/x)y = x^1 का समाकलन गुणक ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "e^(x^2)",
          "hi": "e^(x^2)"
        },
        {
          "en": "2x",
          "hi": "2x"
        },
        {
          "en": "x^2",
          "hi": "x^2"
        },
        {
          "en": "x^(−2)",
          "hi": "x^(−2)"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q013",
      "difficulty": "Easy",
      "topic": "Linear First-Order ODE",
      "subtopic": "Constant-Coefficient IF",
      "question": {
        "en": "What is the integrating factor of dy/dx + 2y = e^(1x) in an algebraic exercise?",
        "hi": "एक बीजगणितीय अभ्यास में अवकल समीकरण dy/dx + 2y = e^(1x) का समाकलन गुणक क्या है?"
      },
      "options": [
        {
          "en": "e^(2x)",
          "hi": "e^(2x)"
        },
        {
          "en": "e^(−2x)",
          "hi": "e^(−2x)"
        },
        {
          "en": "e^(1x)",
          "hi": "e^(1x)"
        },
        {
          "en": "2e^x",
          "hi": "2e^x"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q014",
      "difficulty": "Medium",
      "topic": "Growth & Decay",
      "subtopic": "First-Order Exponential Law",
      "question": {
        "en": "A quantity satisfies dy/dt = ky in an algebraic exercise with y(0) = 10 and y(2) = 20. Find y(4).",
        "hi": "एक बीजगणितीय अभ्यास में कोई राशि dy/dt = ky का पालन करती है जहाँ y(0) = 10 और y(2) = 20 है। y(4) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "40",
          "hi": "40"
        },
        {
          "en": "80",
          "hi": "80"
        },
        {
          "en": "50",
          "hi": "50"
        },
        {
          "en": "20",
          "hi": "20"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q015",
      "difficulty": "Medium",
      "topic": "Exact ODEs",
      "subtopic": "Exactness Parameter",
      "question": {
        "en": "For what value of k is (2x + 4y)dx + (kx + 3y²)dy = 0 an exact differential equation in an algebraic exercise?",
        "hi": "एक बीजगणितीय अभ्यास में k के किस मान के लिए (2x + 4y)dx + (kx + 3y²)dy = 0 एक यथार्थ अवकल समीकरण होगा?"
      },
      "options": [
        {
          "en": "-4",
          "hi": "-4"
        },
        {
          "en": "6",
          "hi": "6"
        },
        {
          "en": "4",
          "hi": "4"
        },
        {
          "en": "0",
          "hi": "0"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q016",
      "difficulty": "Easy",
      "topic": "Formation of ODEs",
      "subtopic": "Order from Curve Family",
      "question": {
        "en": "What is the order of the ODE formed by eliminating 2 independent arbitrary constants from y = ∑_{j=1}^{2} C_j e^(jx) in an algebraic exercise?",
        "hi": "एक बीजगणितीय अभ्यास में y = ∑_{j=1}^{2} C_j e^(jx) से 2 स्वतंत्र स्वेच्छ अचरों को विलोपित करने पर बने अवकल समीकरण की कोटि क्या होगी?"
      },
      "options": [
        {
          "en": "2",
          "hi": "2"
        },
        {
          "en": "3",
          "hi": "3"
        },
        {
          "en": "1",
          "hi": "1"
        },
        {
          "en": "4",
          "hi": "4"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q017",
      "difficulty": "Hard",
      "topic": "Linear ODE in x",
      "subtopic": "Inverse-Tangent Integrating Factor",
      "question": {
        "en": "Find the integrating factor of (1 + y²)dx/dy + 2x = e^(tan⁻¹y) in an algebraic exercise.",
        "hi": "एक बीजगणितीय अभ्यास में अवकल समीकरण (1 + y²)dx/dy + 2x = e^(tan⁻¹y) का समाकलन गुणक ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "e^(−2 tan⁻¹y)",
          "hi": "e^(−2 tan⁻¹y)"
        },
        {
          "en": "e^(2 tan⁻¹y)",
          "hi": "e^(2 tan⁻¹y)"
        },
        {
          "en": "(1 + y²)^2",
          "hi": "(1 + y²)^2"
        },
        {
          "en": "2 tan⁻¹y",
          "hi": "2 tan⁻¹y"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q018",
      "difficulty": "Hard",
      "topic": "Orthogonal Trajectories",
      "subtopic": "Power-Law Family",
      "question": {
        "en": "Determine the orthogonal trajectories of the family of curves y = c·x^2 in an algebraic exercise.",
        "hi": "एक बीजगणितीय अभ्यास में वक्र कुल y = c·x^2 के लंबकोणीय संछेदी (orthogonal trajectories) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "x² + 2y² = C",
          "hi": "x² + 2y² = C"
        },
        {
          "en": "2x² + y² = C",
          "hi": "2x² + y² = C"
        },
        {
          "en": "x² − 2y² = C",
          "hi": "x² − 2y² = C"
        },
        {
          "en": "y = C x^(−2)",
          "hi": "y = C x^(−2)"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q019",
      "difficulty": "Hard",
      "topic": "Homogeneous ODE",
      "subtopic": "Logarithmic Solution Evaluation",
      "question": {
        "en": "Solve dy/dx = (x + y)/x with y(1) = 1 in an algebraic exercise, and find y(e).",
        "hi": "एक बीजगणितीय अभ्यास में y(1) = 1 के साथ dy/dx = (x + y)/x को हल करके y(e) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "1e",
          "hi": "1e"
        },
        {
          "en": "3e",
          "hi": "3e"
        },
        {
          "en": "1",
          "hi": "1"
        },
        {
          "en": "2e",
          "hi": "2e"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q020",
      "difficulty": "Pro Max",
      "topic": "Linear First-Order ODE",
      "subtopic": "Exact Product-Rule IVP",
      "question": {
        "en": "Given x(dy/dx) + y = 3x² with y(1) = 3 in an algebraic exercise, compute y(2).",
        "hi": "एक बीजगणितीय अभ्यास में यदि x(dy/dx) + y = 3x² और y(1) = 3 है, तो y(2) का मान ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "6",
          "hi": "6"
        },
        {
          "en": "3",
          "hi": "3"
        },
        {
          "en": "5",
          "hi": "5"
        },
        {
          "en": "8",
          "hi": "8"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q021",
      "difficulty": "Easy",
      "topic": "Order and Degree",
      "subtopic": "Polynomial ODE Classification",
      "question": {
        "en": "State the order and degree of (d^3y/dx^3)^1 + 3(dy/dx)^3 + y = 0 for a coordinate geometry problem.",
        "hi": "निर्देशांक ज्यामिति के एक प्रश्न में अवकल समीकरण (d^3y/dx^3)^1 + 3(dy/dx)^3 + y = 0 की कोटि और घात बताइए।"
      },
      "options": [
        {
          "en": "Order = 3, Degree = 1",
          "hi": "कोटि = 3, घात = 1"
        },
        {
          "en": "Order = 1, Degree = 3",
          "hi": "कोटि = 1, घात = 3"
        },
        {
          "en": "Order = 3, Degree = 2",
          "hi": "कोटि = 3, घात = 2"
        },
        {
          "en": "Order = 4, Degree = 1",
          "hi": "कोटि = 4, घात = 1"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q022",
      "difficulty": "Easy",
      "topic": "Order and Degree",
      "subtopic": "Non-Polynomial ODE",
      "question": {
        "en": "Determine the order and degree of 3(dy/dx) + cos(d²y/dx²) = 6 for a coordinate geometry problem.",
        "hi": "निर्देशांक ज्यामिति के एक प्रश्न में अवकल समीकरण 3(dy/dx) + cos(d²y/dx²) = 6 की कोटि और घात ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "Order = 2, Degree = 1",
          "hi": "कोटि = 2, घात = 1"
        },
        {
          "en": "Order = 2, Degree = 3",
          "hi": "कोटि = 2, घात = 3"
        },
        {
          "en": "Order = 2, Degree = Not defined",
          "hi": "कोटि = 2, घात = अपरिभाषित"
        },
        {
          "en": "Order = 3, Degree = Not defined",
          "hi": "कोटि = 3, घात = अपरिभाषित"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q023",
      "difficulty": "Easy",
      "topic": "Separable ODE",
      "subtopic": "Initial Value Evaluation",
      "question": {
        "en": "If dy/dx = 6x^1 with y(0) = 4 for a coordinate geometry problem, find y(1).",
        "hi": "निर्देशांक ज्यामिति के एक प्रश्न में यदि dy/dx = 6x^1 तथा y(0) = 4 है, तो y(1) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "7",
          "hi": "7"
        },
        {
          "en": "10",
          "hi": "10"
        },
        {
          "en": "3",
          "hi": "3"
        },
        {
          "en": "9",
          "hi": "9"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q024",
      "difficulty": "Medium",
      "topic": "Linear First-Order ODE",
      "subtopic": "Power-Law Integrating Factor",
      "question": {
        "en": "Find the integrating factor (for x > 0) of dy/dx + (3/x)y = x^1 for a coordinate geometry problem.",
        "hi": "निर्देशांक ज्यामिति के एक प्रश्न में (x > 0 के लिए) अवकल समीकरण dy/dx + (3/x)y = x^1 का समाकलन गुणक ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "e^(x^3)",
          "hi": "e^(x^3)"
        },
        {
          "en": "x^3",
          "hi": "x^3"
        },
        {
          "en": "3x",
          "hi": "3x"
        },
        {
          "en": "x^(−3)",
          "hi": "x^(−3)"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q025",
      "difficulty": "Medium",
      "topic": "Growth & Decay",
      "subtopic": "First-Order Exponential Law",
      "question": {
        "en": "A quantity satisfies dy/dt = ky for a coordinate geometry problem with y(0) = 20 and y(2) = 60. Find y(4).",
        "hi": "निर्देशांक ज्यामिति के एक प्रश्न में कोई राशि dy/dt = ky का पालन करती है जहाँ y(0) = 20 और y(2) = 60 है। y(4) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "180",
          "hi": "180"
        },
        {
          "en": "120",
          "hi": "120"
        },
        {
          "en": "540",
          "hi": "540"
        },
        {
          "en": "200",
          "hi": "200"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q026",
      "difficulty": "Medium",
      "topic": "Exact ODEs",
      "subtopic": "Exactness Parameter",
      "question": {
        "en": "For what value of k is (2x + 6y)dx + (kx + 3y²)dy = 0 an exact differential equation for a coordinate geometry problem?",
        "hi": "निर्देशांक ज्यामिति के एक प्रश्न में k के किस मान के लिए (2x + 6y)dx + (kx + 3y²)dy = 0 एक यथार्थ अवकल समीकरण होगा?"
      },
      "options": [
        {
          "en": "-6",
          "hi": "-6"
        },
        {
          "en": "8",
          "hi": "8"
        },
        {
          "en": "6",
          "hi": "6"
        },
        {
          "en": "0",
          "hi": "0"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q027",
      "difficulty": "Easy",
      "topic": "Formation of ODEs",
      "subtopic": "Order from Curve Family",
      "question": {
        "en": "What is the order of the ODE formed by eliminating 3 independent arbitrary constants from y = ∑_{j=1}^{3} C_j e^(jx) for a coordinate geometry problem?",
        "hi": "निर्देशांक ज्यामिति के एक प्रश्न में y = ∑_{j=1}^{3} C_j e^(jx) से 3 स्वतंत्र स्वेच्छ अचरों को विलोपित करने पर बने अवकल समीकरण की कोटि क्या होगी?"
      },
      "options": [
        {
          "en": "3",
          "hi": "3"
        },
        {
          "en": "4",
          "hi": "4"
        },
        {
          "en": "2",
          "hi": "2"
        },
        {
          "en": "6",
          "hi": "6"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q028",
      "difficulty": "Hard",
      "topic": "Orthogonal Trajectories",
      "subtopic": "Power-Law Family",
      "question": {
        "en": "Determine the orthogonal trajectories of the family of curves y = c·x^3 for a coordinate geometry problem.",
        "hi": "निर्देशांक ज्यामिति के एक प्रश्न में वक्र कुल y = c·x^3 के लंबकोणीय संछेदी (orthogonal trajectories) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "3x² + y² = C",
          "hi": "3x² + y² = C"
        },
        {
          "en": "x² − 3y² = C",
          "hi": "x² − 3y² = C"
        },
        {
          "en": "y = C x^(−3)",
          "hi": "y = C x^(−3)"
        },
        {
          "en": "x² + 3y² = C",
          "hi": "x² + 3y² = C"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q029",
      "difficulty": "Hard",
      "topic": "Homogeneous ODE",
      "subtopic": "Logarithmic Solution Evaluation",
      "question": {
        "en": "Solve dy/dx = (x + y)/x with y(1) = 2 for a coordinate geometry problem, and find y(e).",
        "hi": "निर्देशांक ज्यामिति के एक प्रश्न में y(1) = 2 के साथ dy/dx = (x + y)/x को हल करके y(e) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "3e",
          "hi": "3e"
        },
        {
          "en": "2e",
          "hi": "2e"
        },
        {
          "en": "4e",
          "hi": "4e"
        },
        {
          "en": "2",
          "hi": "2"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q030",
      "difficulty": "Pro Max",
      "topic": "Linear First-Order ODE",
      "subtopic": "Exact Product-Rule IVP",
      "question": {
        "en": "Given x(dy/dx) + y = 6x² with y(1) = 4 for a coordinate geometry problem, compute y(2).",
        "hi": "निर्देशांक ज्यामिति के एक प्रश्न में यदि x(dy/dx) + y = 6x² और y(1) = 4 है, तो y(2) का मान ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "10",
          "hi": "10"
        },
        {
          "en": "9",
          "hi": "9"
        },
        {
          "en": "5",
          "hi": "5"
        },
        {
          "en": "12",
          "hi": "12"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q031",
      "difficulty": "Easy",
      "topic": "Order and Degree",
      "subtopic": "Polynomial ODE Classification",
      "question": {
        "en": "State the order and degree of (d^4y/dx^4)^1 + 3(dy/dx)^3 + y = 0 during an analytical derivation.",
        "hi": "एक विश्लेषणात्मक व्युत्पत्ति के दौरान अवकल समीकरण (d^4y/dx^4)^1 + 3(dy/dx)^3 + y = 0 की कोटि और घात बताइए।"
      },
      "options": [
        {
          "en": "Order = 1, Degree = 4",
          "hi": "कोटि = 1, घात = 4"
        },
        {
          "en": "Order = 4, Degree = 2",
          "hi": "कोटि = 4, घात = 2"
        },
        {
          "en": "Order = 5, Degree = 1",
          "hi": "कोटि = 5, घात = 1"
        },
        {
          "en": "Order = 4, Degree = 1",
          "hi": "कोटि = 4, घात = 1"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q032",
      "difficulty": "Easy",
      "topic": "Separable ODE",
      "subtopic": "Initial Value Evaluation",
      "question": {
        "en": "If dy/dx = 8x^1 with y(0) = 5 during an analytical derivation, find y(1).",
        "hi": "एक विश्लेषणात्मक व्युत्पत्ति के दौरान यदि dy/dx = 8x^1 तथा y(0) = 5 है, तो y(1) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "13",
          "hi": "13"
        },
        {
          "en": "4",
          "hi": "4"
        },
        {
          "en": "9",
          "hi": "9"
        },
        {
          "en": "11",
          "hi": "11"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q033",
      "difficulty": "Medium",
      "topic": "Linear First-Order ODE",
      "subtopic": "Power-Law Integrating Factor",
      "question": {
        "en": "Find the integrating factor (for x > 0) of dy/dx + (4/x)y = x^1 during an analytical derivation.",
        "hi": "एक विश्लेषणात्मक व्युत्पत्ति के दौरान (x > 0 के लिए) अवकल समीकरण dy/dx + (4/x)y = x^1 का समाकलन गुणक ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "x^4",
          "hi": "x^4"
        },
        {
          "en": "e^(x^4)",
          "hi": "e^(x^4)"
        },
        {
          "en": "4x",
          "hi": "4x"
        },
        {
          "en": "x^(−4)",
          "hi": "x^(−4)"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q034",
      "difficulty": "Easy",
      "topic": "Linear First-Order ODE",
      "subtopic": "Constant-Coefficient IF",
      "question": {
        "en": "What is the integrating factor of dy/dx + 4y = e^(1x) during an analytical derivation?",
        "hi": "एक विश्लेषणात्मक व्युत्पत्ति के दौरान अवकल समीकरण dy/dx + 4y = e^(1x) का समाकलन गुणक क्या है?"
      },
      "options": [
        {
          "en": "e^(−4x)",
          "hi": "e^(−4x)"
        },
        {
          "en": "e^(1x)",
          "hi": "e^(1x)"
        },
        {
          "en": "e^(4x)",
          "hi": "e^(4x)"
        },
        {
          "en": "4e^x",
          "hi": "4e^x"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q035",
      "difficulty": "Medium",
      "topic": "Growth & Decay",
      "subtopic": "First-Order Exponential Law",
      "question": {
        "en": "A quantity satisfies dy/dt = ky during an analytical derivation with y(0) = 30 and y(2) = 120. Find y(4).",
        "hi": "एक विश्लेषणात्मक व्युत्पत्ति के दौरान कोई राशि dy/dt = ky का पालन करती है जहाँ y(0) = 30 और y(2) = 120 है। y(4) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "240",
          "hi": "240"
        },
        {
          "en": "1920",
          "hi": "1920"
        },
        {
          "en": "480",
          "hi": "480"
        },
        {
          "en": "510",
          "hi": "510"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q036",
      "difficulty": "Medium",
      "topic": "Exact ODEs",
      "subtopic": "Exactness Parameter",
      "question": {
        "en": "For what value of k is (2x + 8y)dx + (kx + 3y²)dy = 0 an exact differential equation during an analytical derivation?",
        "hi": "एक विश्लेषणात्मक व्युत्पत्ति के दौरान k के किस मान के लिए (2x + 8y)dx + (kx + 3y²)dy = 0 एक यथार्थ अवकल समीकरण होगा?"
      },
      "options": [
        {
          "en": "-8",
          "hi": "-8"
        },
        {
          "en": "10",
          "hi": "10"
        },
        {
          "en": "0",
          "hi": "0"
        },
        {
          "en": "8",
          "hi": "8"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q037",
      "difficulty": "Easy",
      "topic": "Formation of ODEs",
      "subtopic": "Order from Curve Family",
      "question": {
        "en": "What is the order of the ODE formed by eliminating 4 independent arbitrary constants from y = ∑_{j=1}^{4} C_j e^(jx) during an analytical derivation?",
        "hi": "एक विश्लेषणात्मक व्युत्पत्ति के दौरान y = ∑_{j=1}^{4} C_j e^(jx) से 4 स्वतंत्र स्वेच्छ अचरों को विलोपित करने पर बने अवकल समीकरण की कोटि क्या होगी?"
      },
      "options": [
        {
          "en": "5",
          "hi": "5"
        },
        {
          "en": "3",
          "hi": "3"
        },
        {
          "en": "4",
          "hi": "4"
        },
        {
          "en": "8",
          "hi": "8"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q038",
      "difficulty": "Hard",
      "topic": "Orthogonal Trajectories",
      "subtopic": "Power-Law Family",
      "question": {
        "en": "Determine the orthogonal trajectories of the family of curves y = c·x^4 during an analytical derivation.",
        "hi": "एक विश्लेषणात्मक व्युत्पत्ति के दौरान वक्र कुल y = c·x^4 के लंबकोणीय संछेदी (orthogonal trajectories) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "4x² + y² = C",
          "hi": "4x² + y² = C"
        },
        {
          "en": "x² + 4y² = C",
          "hi": "x² + 4y² = C"
        },
        {
          "en": "x² − 4y² = C",
          "hi": "x² − 4y² = C"
        },
        {
          "en": "y = C x^(−4)",
          "hi": "y = C x^(−4)"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q039",
      "difficulty": "Hard",
      "topic": "Homogeneous ODE",
      "subtopic": "Logarithmic Solution Evaluation",
      "question": {
        "en": "Solve dy/dx = (x + y)/x with y(1) = 3 during an analytical derivation, and find y(e).",
        "hi": "एक विश्लेषणात्मक व्युत्पत्ति के दौरान y(1) = 3 के साथ dy/dx = (x + y)/x को हल करके y(e) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "3e",
          "hi": "3e"
        },
        {
          "en": "5e",
          "hi": "5e"
        },
        {
          "en": "4e",
          "hi": "4e"
        },
        {
          "en": "3",
          "hi": "3"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q040",
      "difficulty": "Pro Max",
      "topic": "Linear First-Order ODE",
      "subtopic": "Exact Product-Rule IVP",
      "question": {
        "en": "Given x(dy/dx) + y = 9x² with y(1) = 5 during an analytical derivation, compute y(2).",
        "hi": "एक विश्लेषणात्मक व्युत्पत्ति के दौरान यदि x(dy/dx) + y = 9x² और y(1) = 5 है, तो y(2) का मान ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "13",
          "hi": "13"
        },
        {
          "en": "14",
          "hi": "14"
        },
        {
          "en": "7",
          "hi": "7"
        },
        {
          "en": "16",
          "hi": "16"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q041",
      "difficulty": "Easy",
      "topic": "Order and Degree",
      "subtopic": "Polynomial ODE Classification",
      "question": {
        "en": "State the order and degree of (d^2y/dx^2)^2 + 3(dy/dx)^4 + y = 0 in a standard JEE practice problem.",
        "hi": "एक मानक JEE अभ्यास प्रश्न में अवकल समीकरण (d^2y/dx^2)^2 + 3(dy/dx)^4 + y = 0 की कोटि और घात बताइए।"
      },
      "options": [
        {
          "en": "Order = 2, Degree = 4",
          "hi": "कोटि = 2, घात = 4"
        },
        {
          "en": "Order = 2, Degree = 2",
          "hi": "कोटि = 2, घात = 2"
        },
        {
          "en": "Order = 2, Degree = 3",
          "hi": "कोटि = 2, घात = 3"
        },
        {
          "en": "Order = 3, Degree = 2",
          "hi": "कोटि = 3, घात = 2"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q042",
      "difficulty": "Easy",
      "topic": "Separable ODE",
      "subtopic": "Initial Value Evaluation",
      "question": {
        "en": "If dy/dx = 10x^1 with y(0) = 6 in a standard JEE practice problem, find y(1).",
        "hi": "एक मानक JEE अभ्यास प्रश्न में यदि dy/dx = 10x^1 तथा y(0) = 6 है, तो y(1) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "16",
          "hi": "16"
        },
        {
          "en": "11",
          "hi": "11"
        },
        {
          "en": "5",
          "hi": "5"
        },
        {
          "en": "13",
          "hi": "13"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q043",
      "difficulty": "Medium",
      "topic": "Linear First-Order ODE",
      "subtopic": "Power-Law Integrating Factor",
      "question": {
        "en": "Find the integrating factor (for x > 0) of dy/dx + (5/x)y = x^1 in a standard JEE practice problem.",
        "hi": "एक मानक JEE अभ्यास प्रश्न में (x > 0 के लिए) अवकल समीकरण dy/dx + (5/x)y = x^1 का समाकलन गुणक ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "e^(x^5)",
          "hi": "e^(x^5)"
        },
        {
          "en": "5x",
          "hi": "5x"
        },
        {
          "en": "x^5",
          "hi": "x^5"
        },
        {
          "en": "x^(−5)",
          "hi": "x^(−5)"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q044",
      "difficulty": "Easy",
      "topic": "Linear First-Order ODE",
      "subtopic": "Constant-Coefficient IF",
      "question": {
        "en": "What is the integrating factor of dy/dx + 5y = e^(1x) in a standard JEE practice problem?",
        "hi": "एक मानक JEE अभ्यास प्रश्न में अवकल समीकरण dy/dx + 5y = e^(1x) का समाकलन गुणक क्या है?"
      },
      "options": [
        {
          "en": "e^(−5x)",
          "hi": "e^(−5x)"
        },
        {
          "en": "e^(1x)",
          "hi": "e^(1x)"
        },
        {
          "en": "e^(5x)",
          "hi": "e^(5x)"
        },
        {
          "en": "5e^x",
          "hi": "5e^x"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q045",
      "difficulty": "Medium",
      "topic": "Growth & Decay",
      "subtopic": "First-Order Exponential Law",
      "question": {
        "en": "A quantity satisfies dy/dt = ky in a standard JEE practice problem with y(0) = 40 and y(2) = 200. Find y(4).",
        "hi": "एक मानक JEE अभ्यास प्रश्न में कोई राशि dy/dt = ky का पालन करती है जहाँ y(0) = 40 और y(2) = 200 है। y(4) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "1000",
          "hi": "1000"
        },
        {
          "en": "400",
          "hi": "400"
        },
        {
          "en": "5000",
          "hi": "5000"
        },
        {
          "en": "1040",
          "hi": "1040"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q046",
      "difficulty": "Medium",
      "topic": "Exact ODEs",
      "subtopic": "Exactness Parameter",
      "question": {
        "en": "For what value of k is (2x + 10y)dx + (kx + 3y²)dy = 0 an exact differential equation in a standard JEE practice problem?",
        "hi": "एक मानक JEE अभ्यास प्रश्न में k के किस मान के लिए (2x + 10y)dx + (kx + 3y²)dy = 0 एक यथार्थ अवकल समीकरण होगा?"
      },
      "options": [
        {
          "en": "-10",
          "hi": "-10"
        },
        {
          "en": "12",
          "hi": "12"
        },
        {
          "en": "10",
          "hi": "10"
        },
        {
          "en": "0",
          "hi": "0"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q047",
      "difficulty": "Easy",
      "topic": "Formation of ODEs",
      "subtopic": "Order from Curve Family",
      "question": {
        "en": "What is the order of the ODE formed by eliminating 5 independent arbitrary constants from y = ∑_{j=1}^{5} C_j e^(jx) in a standard JEE practice problem?",
        "hi": "एक मानक JEE अभ्यास प्रश्न में y = ∑_{j=1}^{5} C_j e^(jx) से 5 स्वतंत्र स्वेच्छ अचरों को विलोपित करने पर बने अवकल समीकरण की कोटि क्या होगी?"
      },
      "options": [
        {
          "en": "6",
          "hi": "6"
        },
        {
          "en": "5",
          "hi": "5"
        },
        {
          "en": "4",
          "hi": "4"
        },
        {
          "en": "10",
          "hi": "10"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q048",
      "difficulty": "Hard",
      "topic": "Orthogonal Trajectories",
      "subtopic": "Power-Law Family",
      "question": {
        "en": "Determine the orthogonal trajectories of the family of curves y = c·x^5 in a standard JEE practice problem.",
        "hi": "एक मानक JEE अभ्यास प्रश्न में वक्र कुल y = c·x^5 के लंबकोणीय संछेदी (orthogonal trajectories) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "5x² + y² = C",
          "hi": "5x² + y² = C"
        },
        {
          "en": "x² + 5y² = C",
          "hi": "x² + 5y² = C"
        },
        {
          "en": "x² − 5y² = C",
          "hi": "x² − 5y² = C"
        },
        {
          "en": "y = C x^(−5)",
          "hi": "y = C x^(−5)"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q049",
      "difficulty": "Hard",
      "topic": "Homogeneous ODE",
      "subtopic": "Logarithmic Solution Evaluation",
      "question": {
        "en": "Solve dy/dx = (x + y)/x with y(1) = 4 in a standard JEE practice problem, and find y(e).",
        "hi": "एक मानक JEE अभ्यास प्रश्न में y(1) = 4 के साथ dy/dx = (x + y)/x को हल करके y(e) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "4e",
          "hi": "4e"
        },
        {
          "en": "6e",
          "hi": "6e"
        },
        {
          "en": "4",
          "hi": "4"
        },
        {
          "en": "5e",
          "hi": "5e"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q050",
      "difficulty": "Pro Max",
      "topic": "Linear First-Order ODE",
      "subtopic": "Exact Product-Rule IVP",
      "question": {
        "en": "Given x(dy/dx) + y = 12x² with y(1) = 6 in a standard JEE practice problem, compute y(2).",
        "hi": "एक मानक JEE अभ्यास प्रश्न में यदि x(dy/dx) + y = 12x² और y(1) = 6 है, तो y(2) का मान ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "18",
          "hi": "18"
        },
        {
          "en": "9",
          "hi": "9"
        },
        {
          "en": "17",
          "hi": "17"
        },
        {
          "en": "20",
          "hi": "20"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q051",
      "difficulty": "Easy",
      "topic": "Order and Degree",
      "subtopic": "Polynomial ODE Classification",
      "question": {
        "en": "State the order and degree of (d^3y/dx^3)^2 + 3(dy/dx)^4 + y = 0 within a discrete mathematical model.",
        "hi": "एक विविक्त गणितीय मॉडल में अवकल समीकरण (d^3y/dx^3)^2 + 3(dy/dx)^4 + y = 0 की कोटि और घात बताइए।"
      },
      "options": [
        {
          "en": "Order = 2, Degree = 3",
          "hi": "कोटि = 2, घात = 3"
        },
        {
          "en": "Order = 3, Degree = 2",
          "hi": "कोटि = 3, घात = 2"
        },
        {
          "en": "Order = 3, Degree = 3",
          "hi": "कोटि = 3, घात = 3"
        },
        {
          "en": "Order = 4, Degree = 2",
          "hi": "कोटि = 4, घात = 2"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q052",
      "difficulty": "Easy",
      "topic": "Order and Degree",
      "subtopic": "Non-Polynomial ODE",
      "question": {
        "en": "Determine the order and degree of 6(dy/dx) + sin(dy/dx) = 9 within a discrete mathematical model.",
        "hi": "एक विविक्त गणितीय मॉडल में अवकल समीकरण 6(dy/dx) + sin(dy/dx) = 9 की कोटि और घात ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "Order = 1, Degree = 1",
          "hi": "कोटि = 1, घात = 1"
        },
        {
          "en": "Order = 1, Degree = 6",
          "hi": "कोटि = 1, घात = 6"
        },
        {
          "en": "Order = 2, Degree = Not defined",
          "hi": "कोटि = 2, घात = अपरिभाषित"
        },
        {
          "en": "Order = 1, Degree = Not defined",
          "hi": "कोटि = 1, घात = अपरिभाषित"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q053",
      "difficulty": "Easy",
      "topic": "Separable ODE",
      "subtopic": "Initial Value Evaluation",
      "question": {
        "en": "If dy/dx = 12x^1 with y(0) = 3 within a discrete mathematical model, find y(1).",
        "hi": "एक विविक्त गणितीय मॉडल में यदि dy/dx = 12x^1 तथा y(0) = 3 है, तो y(1) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "15",
          "hi": "15"
        },
        {
          "en": "6",
          "hi": "6"
        },
        {
          "en": "11",
          "hi": "11"
        },
        {
          "en": "9",
          "hi": "9"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q054",
      "difficulty": "Medium",
      "topic": "Linear First-Order ODE",
      "subtopic": "Power-Law Integrating Factor",
      "question": {
        "en": "Find the integrating factor (for x > 0) of dy/dx + (6/x)y = x^1 within a discrete mathematical model.",
        "hi": "एक विविक्त गणितीय मॉडल में (x > 0 के लिए) अवकल समीकरण dy/dx + (6/x)y = x^1 का समाकलन गुणक ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "e^(x^6)",
          "hi": "e^(x^6)"
        },
        {
          "en": "6x",
          "hi": "6x"
        },
        {
          "en": "x^6",
          "hi": "x^6"
        },
        {
          "en": "x^(−6)",
          "hi": "x^(−6)"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q055",
      "difficulty": "Easy",
      "topic": "Linear First-Order ODE",
      "subtopic": "Constant-Coefficient IF",
      "question": {
        "en": "What is the integrating factor of dy/dx + 6y = e^(1x) within a discrete mathematical model?",
        "hi": "एक विविक्त गणितीय मॉडल में अवकल समीकरण dy/dx + 6y = e^(1x) का समाकलन गुणक क्या है?"
      },
      "options": [
        {
          "en": "e^(−6x)",
          "hi": "e^(−6x)"
        },
        {
          "en": "e^(1x)",
          "hi": "e^(1x)"
        },
        {
          "en": "e^(6x)",
          "hi": "e^(6x)"
        },
        {
          "en": "6e^x",
          "hi": "6e^x"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q056",
      "difficulty": "Medium",
      "topic": "Growth & Decay",
      "subtopic": "First-Order Exponential Law",
      "question": {
        "en": "A quantity satisfies dy/dt = ky within a discrete mathematical model with y(0) = 50 and y(2) = 100. Find y(4).",
        "hi": "एक विविक्त गणितीय मॉडल में कोई राशि dy/dt = ky का पालन करती है जहाँ y(0) = 50 और y(2) = 100 है। y(4) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "400",
          "hi": "400"
        },
        {
          "en": "200",
          "hi": "200"
        },
        {
          "en": "250",
          "hi": "250"
        },
        {
          "en": "100",
          "hi": "100"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q057",
      "difficulty": "Medium",
      "topic": "Exact ODEs",
      "subtopic": "Exactness Parameter",
      "question": {
        "en": "For what value of k is (2x + 12y)dx + (kx + 3y²)dy = 0 an exact differential equation within a discrete mathematical model?",
        "hi": "एक विविक्त गणितीय मॉडल में k के किस मान के लिए (2x + 12y)dx + (kx + 3y²)dy = 0 एक यथार्थ अवकल समीकरण होगा?"
      },
      "options": [
        {
          "en": "-12",
          "hi": "-12"
        },
        {
          "en": "14",
          "hi": "14"
        },
        {
          "en": "0",
          "hi": "0"
        },
        {
          "en": "12",
          "hi": "12"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q058",
      "difficulty": "Easy",
      "topic": "Formation of ODEs",
      "subtopic": "Order from Curve Family",
      "question": {
        "en": "What is the order of the ODE formed by eliminating 2 independent arbitrary constants from y = ∑_{j=1}^{2} C_j e^(jx) within a discrete mathematical model?",
        "hi": "एक विविक्त गणितीय मॉडल में y = ∑_{j=1}^{2} C_j e^(jx) से 2 स्वतंत्र स्वेच्छ अचरों को विलोपित करने पर बने अवकल समीकरण की कोटि क्या होगी?"
      },
      "options": [
        {
          "en": "3",
          "hi": "3"
        },
        {
          "en": "1",
          "hi": "1"
        },
        {
          "en": "2",
          "hi": "2"
        },
        {
          "en": "4",
          "hi": "4"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q059",
      "difficulty": "Hard",
      "topic": "Orthogonal Trajectories",
      "subtopic": "Power-Law Family",
      "question": {
        "en": "Determine the orthogonal trajectories of the family of curves y = c·x^6 within a discrete mathematical model.",
        "hi": "एक विविक्त गणितीय मॉडल में वक्र कुल y = c·x^6 के लंबकोणीय संछेदी (orthogonal trajectories) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "6x² + y² = C",
          "hi": "6x² + y² = C"
        },
        {
          "en": "x² + 6y² = C",
          "hi": "x² + 6y² = C"
        },
        {
          "en": "x² − 6y² = C",
          "hi": "x² − 6y² = C"
        },
        {
          "en": "y = C x^(−6)",
          "hi": "y = C x^(−6)"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q060",
      "difficulty": "Hard",
      "topic": "Homogeneous ODE",
      "subtopic": "Logarithmic Solution Evaluation",
      "question": {
        "en": "Solve dy/dx = (x + y)/x with y(1) = 5 within a discrete mathematical model, and find y(e).",
        "hi": "एक विविक्त गणितीय मॉडल में y(1) = 5 के साथ dy/dx = (x + y)/x को हल करके y(e) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "5e",
          "hi": "5e"
        },
        {
          "en": "6e",
          "hi": "6e"
        },
        {
          "en": "7e",
          "hi": "7e"
        },
        {
          "en": "5",
          "hi": "5"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q061",
      "difficulty": "Pro Max",
      "topic": "Linear First-Order ODE",
      "subtopic": "Exact Product-Rule IVP",
      "question": {
        "en": "Given x(dy/dx) + y = 15x² with y(1) = 7 within a discrete mathematical model, compute y(2).",
        "hi": "एक विविक्त गणितीय मॉडल में यदि x(dy/dx) + y = 15x² और y(1) = 7 है, तो y(2) का मान ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "22",
          "hi": "22"
        },
        {
          "en": "21",
          "hi": "21"
        },
        {
          "en": "11",
          "hi": "11"
        },
        {
          "en": "24",
          "hi": "24"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q062",
      "difficulty": "Easy",
      "topic": "Order and Degree",
      "subtopic": "Polynomial ODE Classification",
      "question": {
        "en": "State the order and degree of (d^4y/dx^4)^2 + 3(dy/dx)^4 + y = 0 for a competitive exam test item.",
        "hi": "एक प्रतियोगी परीक्षा प्रश्न में अवकल समीकरण (d^4y/dx^4)^2 + 3(dy/dx)^4 + y = 0 की कोटि और घात बताइए।"
      },
      "options": [
        {
          "en": "Order = 2, Degree = 4",
          "hi": "कोटि = 2, घात = 4"
        },
        {
          "en": "Order = 4, Degree = 3",
          "hi": "कोटि = 4, घात = 3"
        },
        {
          "en": "Order = 5, Degree = 2",
          "hi": "कोटि = 5, घात = 2"
        },
        {
          "en": "Order = 4, Degree = 2",
          "hi": "कोटि = 4, घात = 2"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q063",
      "difficulty": "Easy",
      "topic": "Order and Degree",
      "subtopic": "Non-Polynomial ODE",
      "question": {
        "en": "Determine the order and degree of 2(dy/dx) + cos(d²y/dx²) = 10 for a competitive exam test item.",
        "hi": "एक प्रतियोगी परीक्षा प्रश्न में अवकल समीकरण 2(dy/dx) + cos(d²y/dx²) = 10 की कोटि और घात ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "Order = 2, Degree = 1",
          "hi": "कोटि = 2, घात = 1"
        },
        {
          "en": "Order = 2, Degree = Not defined",
          "hi": "कोटि = 2, घात = अपरिभाषित"
        },
        {
          "en": "Order = 2, Degree = 2",
          "hi": "कोटि = 2, घात = 2"
        },
        {
          "en": "Order = 3, Degree = Not defined",
          "hi": "कोटि = 3, घात = अपरिभाषित"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q064",
      "difficulty": "Easy",
      "topic": "Separable ODE",
      "subtopic": "Initial Value Evaluation",
      "question": {
        "en": "If dy/dx = 6x^2 with y(0) = 4 for a competitive exam test item, find y(1).",
        "hi": "एक प्रतियोगी परीक्षा प्रश्न में यदि dy/dx = 6x^2 तथा y(0) = 4 है, तो y(1) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "10",
          "hi": "10"
        },
        {
          "en": "2",
          "hi": "2"
        },
        {
          "en": "6",
          "hi": "6"
        },
        {
          "en": "8",
          "hi": "8"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q065",
      "difficulty": "Medium",
      "topic": "Linear First-Order ODE",
      "subtopic": "Power-Law Integrating Factor",
      "question": {
        "en": "Find the integrating factor (for x > 0) of dy/dx + (7/x)y = x^1 for a competitive exam test item.",
        "hi": "एक प्रतियोगी परीक्षा प्रश्न में (x > 0 के लिए) अवकल समीकरण dy/dx + (7/x)y = x^1 का समाकलन गुणक ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "x^7",
          "hi": "x^7"
        },
        {
          "en": "e^(x^7)",
          "hi": "e^(x^7)"
        },
        {
          "en": "7x",
          "hi": "7x"
        },
        {
          "en": "x^(−7)",
          "hi": "x^(−7)"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q066",
      "difficulty": "Medium",
      "topic": "Growth & Decay",
      "subtopic": "First-Order Exponential Law",
      "question": {
        "en": "A quantity satisfies dy/dt = ky for a competitive exam test item with y(0) = 60 and y(2) = 180. Find y(4).",
        "hi": "एक प्रतियोगी परीक्षा प्रश्न में कोई राशि dy/dt = ky का पालन करती है जहाँ y(0) = 60 और y(2) = 180 है। y(4) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "360",
          "hi": "360"
        },
        {
          "en": "1620",
          "hi": "1620"
        },
        {
          "en": "540",
          "hi": "540"
        },
        {
          "en": "600",
          "hi": "600"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q067",
      "difficulty": "Medium",
      "topic": "Exact ODEs",
      "subtopic": "Exactness Parameter",
      "question": {
        "en": "For what value of k is (2x + 14y)dx + (kx + 3y²)dy = 0 an exact differential equation for a competitive exam test item?",
        "hi": "एक प्रतियोगी परीक्षा प्रश्न में k के किस मान के लिए (2x + 14y)dx + (kx + 3y²)dy = 0 एक यथार्थ अवकल समीकरण होगा?"
      },
      "options": [
        {
          "en": "14",
          "hi": "14"
        },
        {
          "en": "-14",
          "hi": "-14"
        },
        {
          "en": "16",
          "hi": "16"
        },
        {
          "en": "0",
          "hi": "0"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q068",
      "difficulty": "Easy",
      "topic": "Formation of ODEs",
      "subtopic": "Order from Curve Family",
      "question": {
        "en": "What is the order of the ODE formed by eliminating 3 independent arbitrary constants from y = ∑_{j=1}^{3} C_j e^(jx) for a competitive exam test item?",
        "hi": "एक प्रतियोगी परीक्षा प्रश्न में y = ∑_{j=1}^{3} C_j e^(jx) से 3 स्वतंत्र स्वेच्छ अचरों को विलोपित करने पर बने अवकल समीकरण की कोटि क्या होगी?"
      },
      "options": [
        {
          "en": "3",
          "hi": "3"
        },
        {
          "en": "4",
          "hi": "4"
        },
        {
          "en": "2",
          "hi": "2"
        },
        {
          "en": "6",
          "hi": "6"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q069",
      "difficulty": "Hard",
      "topic": "Orthogonal Trajectories",
      "subtopic": "Power-Law Family",
      "question": {
        "en": "Determine the orthogonal trajectories of the family of curves y = c·x^7 for a competitive exam test item.",
        "hi": "एक प्रतियोगी परीक्षा प्रश्न में वक्र कुल y = c·x^7 के लंबकोणीय संछेदी (orthogonal trajectories) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "x² + 7y² = C",
          "hi": "x² + 7y² = C"
        },
        {
          "en": "7x² + y² = C",
          "hi": "7x² + y² = C"
        },
        {
          "en": "x² − 7y² = C",
          "hi": "x² − 7y² = C"
        },
        {
          "en": "y = C x^(−7)",
          "hi": "y = C x^(−7)"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q070",
      "difficulty": "Pro Max",
      "topic": "Linear First-Order ODE",
      "subtopic": "Exact Product-Rule IVP",
      "question": {
        "en": "Given x(dy/dx) + y = 3x² with y(1) = 3 for a competitive exam test item, compute y(2).",
        "hi": "एक प्रतियोगी परीक्षा प्रश्न में यदि x(dy/dx) + y = 3x² और y(1) = 3 है, तो y(2) का मान ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "6",
          "hi": "6"
        },
        {
          "en": "3",
          "hi": "3"
        },
        {
          "en": "8",
          "hi": "8"
        },
        {
          "en": "5",
          "hi": "5"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q071",
      "difficulty": "Easy",
      "topic": "Order and Degree",
      "subtopic": "Polynomial ODE Classification",
      "question": {
        "en": "State the order and degree of (d^2y/dx^2)^3 + 3(dy/dx)^5 + y = 0 in a geometric vector configuration.",
        "hi": "एक ज्यामितीय सदिश विन्यास में अवकल समीकरण (d^2y/dx^2)^3 + 3(dy/dx)^5 + y = 0 की कोटि और घात बताइए।"
      },
      "options": [
        {
          "en": "Order = 3, Degree = 2",
          "hi": "कोटि = 3, घात = 2"
        },
        {
          "en": "Order = 2, Degree = 4",
          "hi": "कोटि = 2, घात = 4"
        },
        {
          "en": "Order = 2, Degree = 3",
          "hi": "कोटि = 2, घात = 3"
        },
        {
          "en": "Order = 3, Degree = 3",
          "hi": "कोटि = 3, घात = 3"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q072",
      "difficulty": "Easy",
      "topic": "Separable ODE",
      "subtopic": "Initial Value Evaluation",
      "question": {
        "en": "If dy/dx = 9x^2 with y(0) = 5 in a geometric vector configuration, find y(1).",
        "hi": "एक ज्यामितीय सदिश विन्यास में यदि dy/dx = 9x^2 तथा y(0) = 5 है, तो y(1) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "14",
          "hi": "14"
        },
        {
          "en": "3",
          "hi": "3"
        },
        {
          "en": "10",
          "hi": "10"
        },
        {
          "en": "8",
          "hi": "8"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q073",
      "difficulty": "Medium",
      "topic": "Linear First-Order ODE",
      "subtopic": "Power-Law Integrating Factor",
      "question": {
        "en": "Find the integrating factor (for x > 0) of dy/dx + (2/x)y = x^2 in a geometric vector configuration.",
        "hi": "एक ज्यामितीय सदिश विन्यास में (x > 0 के लिए) अवकल समीकरण dy/dx + (2/x)y = x^2 का समाकलन गुणक ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "x^2",
          "hi": "x^2"
        },
        {
          "en": "e^(x^2)",
          "hi": "e^(x^2)"
        },
        {
          "en": "2x",
          "hi": "2x"
        },
        {
          "en": "x^(−2)",
          "hi": "x^(−2)"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q074",
      "difficulty": "Easy",
      "topic": "Linear First-Order ODE",
      "subtopic": "Constant-Coefficient IF",
      "question": {
        "en": "What is the integrating factor of dy/dx + 8y = e^(1x) in a geometric vector configuration?",
        "hi": "एक ज्यामितीय सदिश विन्यास में अवकल समीकरण dy/dx + 8y = e^(1x) का समाकलन गुणक क्या है?"
      },
      "options": [
        {
          "en": "e^(−8x)",
          "hi": "e^(−8x)"
        },
        {
          "en": "e^(8x)",
          "hi": "e^(8x)"
        },
        {
          "en": "e^(1x)",
          "hi": "e^(1x)"
        },
        {
          "en": "8e^x",
          "hi": "8e^x"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q075",
      "difficulty": "Medium",
      "topic": "Growth & Decay",
      "subtopic": "First-Order Exponential Law",
      "question": {
        "en": "A quantity satisfies dy/dt = ky in a geometric vector configuration with y(0) = 10 and y(2) = 40. Find y(4).",
        "hi": "एक ज्यामितीय सदिश विन्यास में कोई राशि dy/dt = ky का पालन करती है जहाँ y(0) = 10 और y(2) = 40 है। y(4) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "160",
          "hi": "160"
        },
        {
          "en": "80",
          "hi": "80"
        },
        {
          "en": "640",
          "hi": "640"
        },
        {
          "en": "170",
          "hi": "170"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q076",
      "difficulty": "Hard",
      "question": {
        "en": "Solve the initial value problem dy/dx = 2xy with y(0) = 2, and find y(1).",
        "hi": "प्रारंभिक मान समस्या dy/dx = 2xy, y(0) = 2 को हल कीजिए और y(1) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "2",
          "hi": "2"
        },
        {
          "en": "2e",
          "hi": "2e"
        },
        {
          "en": "e^2",
          "hi": "e^2"
        },
        {
          "en": "2e²",
          "hi": "2e²"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q077",
      "difficulty": "Hard",
      "question": {
        "en": "Find the orthogonal trajectories of the family of rectangular hyperbolas xy = c.",
        "hi": "rectangular hyperbolas xy = c के कुल का लांबिक संछेदी (Orthogonal trajectories) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "x² − y² = k",
          "hi": "x² − y² = k"
        },
        {
          "en": "y = kx",
          "hi": "y = kx"
        },
        {
          "en": "y² = kx",
          "hi": "y² = kx"
        },
        {
          "en": "x² + y² = k",
          "hi": "x² + y² = k"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q078",
      "difficulty": "Medium",
      "topic": "Exact ODEs",
      "subtopic": "Exactness Parameter",
      "question": {
        "en": "For what value of k is (2x + 16y)dx + (kx + 3y²)dy = 0 an exact differential equation in a geometric vector configuration?",
        "hi": "एक ज्यामितीय सदिश विन्यास में k के किस मान के लिए (2x + 16y)dx + (kx + 3y²)dy = 0 एक यथार्थ अवकल समीकरण होगा?"
      },
      "options": [
        {
          "en": "-16",
          "hi": "-16"
        },
        {
          "en": "18",
          "hi": "18"
        },
        {
          "en": "0",
          "hi": "0"
        },
        {
          "en": "16",
          "hi": "16"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q079",
      "difficulty": "Hard",
      "question": {
        "en": "Find the orthogonal trajectories of the family of circles x² + y² = c².",
        "hi": "circles x² + y² = c² के कुल का लांबिक संछेदी (Orthogonal trajectories) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "x² − y² = k",
          "hi": "x² − y² = k"
        },
        {
          "en": "y = kx (lines through origin)",
          "hi": "y = kx (मूल बिंदु से जाने वाली रेखाएँ)"
        },
        {
          "en": "y = x + k",
          "hi": "y = x + k"
        },
        {
          "en": "xy = k",
          "hi": "xy = k"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q080",
      "difficulty": "Easy",
      "topic": "Formation of ODEs",
      "subtopic": "Order from Curve Family",
      "question": {
        "en": "What is the order of the ODE formed by eliminating 4 independent arbitrary constants from y = ∑_{j=1}^{4} C_j e^(jx) in a geometric vector configuration?",
        "hi": "एक ज्यामितीय सदिश विन्यास में y = ∑_{j=1}^{4} C_j e^(jx) से 4 स्वतंत्र स्वेच्छ अचरों को विलोपित करने पर बने अवकल समीकरण की कोटि क्या होगी?"
      },
      "options": [
        {
          "en": "5",
          "hi": "5"
        },
        {
          "en": "4",
          "hi": "4"
        },
        {
          "en": "3",
          "hi": "3"
        },
        {
          "en": "8",
          "hi": "8"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q081",
      "difficulty": "Hard",
      "question": {
        "en": "Find the orthogonal trajectories of the family of parabolas y² = 4ax.",
        "hi": "parabolas y² = 4ax के कुल का लांबिक संछेदी (Orthogonal trajectories) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "2x² + y² = k (ellipses)",
          "hi": "2x² + y² = k (दीर्घवृत्त)"
        },
        {
          "en": "xy = k",
          "hi": "xy = k"
        },
        {
          "en": "x² − 2y² = k",
          "hi": "x² − 2y² = k"
        },
        {
          "en": "x² + y² = k",
          "hi": "x² + y² = k"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q082",
      "difficulty": "Hard",
      "topic": "Orthogonal Trajectories",
      "subtopic": "Power-Law Family",
      "question": {
        "en": "Determine the orthogonal trajectories of the family of curves y = c·x^2 in a geometric vector configuration.",
        "hi": "एक ज्यामितीय सदिश विन्यास में वक्र कुल y = c·x^2 के लंबकोणीय संछेदी (orthogonal trajectories) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "x² + 2y² = C",
          "hi": "x² + 2y² = C"
        },
        {
          "en": "2x² + y² = C",
          "hi": "2x² + y² = C"
        },
        {
          "en": "x² − 2y² = C",
          "hi": "x² − 2y² = C"
        },
        {
          "en": "y = C x^(−2)",
          "hi": "y = C x^(−2)"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q083",
      "difficulty": "Hard",
      "topic": "Homogeneous ODE",
      "subtopic": "Logarithmic Solution Evaluation",
      "question": {
        "en": "Solve dy/dx = (x + y)/x with y(1) = 7 in a geometric vector configuration, and find y(e).",
        "hi": "एक ज्यामितीय सदिश विन्यास में y(1) = 7 के साथ dy/dx = (x + y)/x को हल करके y(e) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "7e",
          "hi": "7e"
        },
        {
          "en": "9e",
          "hi": "9e"
        },
        {
          "en": "8e",
          "hi": "8e"
        },
        {
          "en": "7",
          "hi": "7"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q084",
      "difficulty": "Pro Max",
      "topic": "Linear First-Order ODE",
      "subtopic": "Exact Product-Rule IVP",
      "question": {
        "en": "Given x(dy/dx) + y = 6x² with y(1) = 4 in a geometric vector configuration, compute y(2).",
        "hi": "एक ज्यामितीय सदिश विन्यास में यदि x(dy/dx) + y = 6x² और y(1) = 4 है, तो y(2) का मान ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "10",
          "hi": "10"
        },
        {
          "en": "5",
          "hi": "5"
        },
        {
          "en": "12",
          "hi": "12"
        },
        {
          "en": "9",
          "hi": "9"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q085",
      "difficulty": "Easy",
      "topic": "Order and Degree",
      "subtopic": "Polynomial ODE Classification",
      "question": {
        "en": "State the order and degree of (d^3y/dx^3)^3 + 3(dy/dx)^5 + y = 0 during a calculus boundary analysis.",
        "hi": "एक कलन सीमा विश्लेषण के दौरान अवकल समीकरण (d^3y/dx^3)^3 + 3(dy/dx)^5 + y = 0 की कोटि और घात बताइए।"
      },
      "options": [
        {
          "en": "Order = 3, Degree = 5",
          "hi": "कोटि = 3, घात = 5"
        },
        {
          "en": "Order = 3, Degree = 3",
          "hi": "कोटि = 3, घात = 3"
        },
        {
          "en": "Order = 3, Degree = 4",
          "hi": "कोटि = 3, घात = 4"
        },
        {
          "en": "Order = 4, Degree = 3",
          "hi": "कोटि = 4, घात = 3"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q086",
      "difficulty": "Easy",
      "topic": "Separable ODE",
      "subtopic": "Initial Value Evaluation",
      "question": {
        "en": "If dy/dx = 12x^2 with y(0) = 6 during a calculus boundary analysis, find y(1).",
        "hi": "एक कलन सीमा विश्लेषण के दौरान यदि dy/dx = 12x^2 तथा y(0) = 6 है, तो y(1) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "18",
          "hi": "18"
        },
        {
          "en": "4",
          "hi": "4"
        },
        {
          "en": "10",
          "hi": "10"
        },
        {
          "en": "12",
          "hi": "12"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q087",
      "difficulty": "Medium",
      "topic": "Linear First-Order ODE",
      "subtopic": "Power-Law Integrating Factor",
      "question": {
        "en": "Find the integrating factor (for x > 0) of dy/dx + (3/x)y = x^2 during a calculus boundary analysis.",
        "hi": "एक कलन सीमा विश्लेषण के दौरान (x > 0 के लिए) अवकल समीकरण dy/dx + (3/x)y = x^2 का समाकलन गुणक ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "e^(x^3)",
          "hi": "e^(x^3)"
        },
        {
          "en": "3x",
          "hi": "3x"
        },
        {
          "en": "x^(−3)",
          "hi": "x^(−3)"
        },
        {
          "en": "x^3",
          "hi": "x^3"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q088",
      "difficulty": "Easy",
      "topic": "Linear First-Order ODE",
      "subtopic": "Constant-Coefficient IF",
      "question": {
        "en": "What is the integrating factor of dy/dx + 2y = e^(2x) during a calculus boundary analysis?",
        "hi": "एक कलन सीमा विश्लेषण के दौरान अवकल समीकरण dy/dx + 2y = e^(2x) का समाकलन गुणक क्या है?"
      },
      "options": [
        {
          "en": "e^(−2x)",
          "hi": "e^(−2x)"
        },
        {
          "en": "e^(2x)",
          "hi": "e^(2x)"
        },
        {
          "en": "2e^x",
          "hi": "2e^x"
        },
        {
          "en": "1",
          "hi": "1"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q089",
      "difficulty": "Medium",
      "topic": "Growth & Decay",
      "subtopic": "First-Order Exponential Law",
      "question": {
        "en": "A quantity satisfies dy/dt = ky during a calculus boundary analysis with y(0) = 20 and y(2) = 100. Find y(4).",
        "hi": "एक कलन सीमा विश्लेषण के दौरान कोई राशि dy/dt = ky का पालन करती है जहाँ y(0) = 20 और y(2) = 100 है। y(4) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "200",
          "hi": "200"
        },
        {
          "en": "500",
          "hi": "500"
        },
        {
          "en": "2500",
          "hi": "2500"
        },
        {
          "en": "520",
          "hi": "520"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q090",
      "difficulty": "Medium",
      "topic": "Exact ODEs",
      "subtopic": "Exactness Parameter",
      "question": {
        "en": "For what value of k is (2x + 18y)dx + (kx + 3y²)dy = 0 an exact differential equation during a calculus boundary analysis?",
        "hi": "एक कलन सीमा विश्लेषण के दौरान k के किस मान के लिए (2x + 18y)dx + (kx + 3y²)dy = 0 एक यथार्थ अवकल समीकरण होगा?"
      },
      "options": [
        {
          "en": "18",
          "hi": "18"
        },
        {
          "en": "-18",
          "hi": "-18"
        },
        {
          "en": "20",
          "hi": "20"
        },
        {
          "en": "0",
          "hi": "0"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q091",
      "difficulty": "Easy",
      "topic": "Formation of ODEs",
      "subtopic": "Order from Curve Family",
      "question": {
        "en": "What is the order of the ODE formed by eliminating 5 independent arbitrary constants from y = ∑_{j=1}^{5} C_j e^(jx) during a calculus boundary analysis?",
        "hi": "एक कलन सीमा विश्लेषण के दौरान y = ∑_{j=1}^{5} C_j e^(jx) से 5 स्वतंत्र स्वेच्छ अचरों को विलोपित करने पर बने अवकल समीकरण की कोटि क्या होगी?"
      },
      "options": [
        {
          "en": "6",
          "hi": "6"
        },
        {
          "en": "4",
          "hi": "4"
        },
        {
          "en": "10",
          "hi": "10"
        },
        {
          "en": "5",
          "hi": "5"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q092",
      "difficulty": "Hard",
      "topic": "Orthogonal Trajectories",
      "subtopic": "Power-Law Family",
      "question": {
        "en": "Determine the orthogonal trajectories of the family of curves y = c·x^3 during a calculus boundary analysis.",
        "hi": "एक कलन सीमा विश्लेषण के दौरान वक्र कुल y = c·x^3 के लंबकोणीय संछेदी (orthogonal trajectories) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "3x² + y² = C",
          "hi": "3x² + y² = C"
        },
        {
          "en": "x² − 3y² = C",
          "hi": "x² − 3y² = C"
        },
        {
          "en": "y = C x^(−3)",
          "hi": "y = C x^(−3)"
        },
        {
          "en": "x² + 3y² = C",
          "hi": "x² + 3y² = C"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q093",
      "difficulty": "Hard",
      "topic": "Homogeneous ODE",
      "subtopic": "Logarithmic Solution Evaluation",
      "question": {
        "en": "Solve dy/dx = (x + y)/x with y(1) = 8 during a calculus boundary analysis, and find y(e).",
        "hi": "एक कलन सीमा विश्लेषण के दौरान y(1) = 8 के साथ dy/dx = (x + y)/x को हल करके y(e) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "8e",
          "hi": "8e"
        },
        {
          "en": "9e",
          "hi": "9e"
        },
        {
          "en": "10e",
          "hi": "10e"
        },
        {
          "en": "8",
          "hi": "8"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q094",
      "difficulty": "Pro Max",
      "topic": "Linear First-Order ODE",
      "subtopic": "Exact Product-Rule IVP",
      "question": {
        "en": "Given x(dy/dx) + y = 9x² with y(1) = 5 during a calculus boundary analysis, compute y(2).",
        "hi": "एक कलन सीमा विश्लेषण के दौरान यदि x(dy/dx) + y = 9x² और y(1) = 5 है, तो y(2) का मान ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "14",
          "hi": "14"
        },
        {
          "en": "7",
          "hi": "7"
        },
        {
          "en": "16",
          "hi": "16"
        },
        {
          "en": "13",
          "hi": "13"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q095",
      "difficulty": "Easy",
      "topic": "Order and Degree",
      "subtopic": "Polynomial ODE Classification",
      "question": {
        "en": "State the order and degree of (d^4y/dx^4)^3 + 3(dy/dx)^5 + y = 0 in a combinatorics counting task.",
        "hi": "एक क्रमचय-संचय गणना कार्य में अवकल समीकरण (d^4y/dx^4)^3 + 3(dy/dx)^5 + y = 0 की कोटि और घात बताइए।"
      },
      "options": [
        {
          "en": "Order = 3, Degree = 4",
          "hi": "कोटि = 3, घात = 4"
        },
        {
          "en": "Order = 4, Degree = 4",
          "hi": "कोटि = 4, घात = 4"
        },
        {
          "en": "Order = 4, Degree = 3",
          "hi": "कोटि = 4, घात = 3"
        },
        {
          "en": "Order = 5, Degree = 3",
          "hi": "कोटि = 5, घात = 3"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q096",
      "difficulty": "Easy",
      "topic": "Order and Degree",
      "subtopic": "Non-Polynomial ODE",
      "question": {
        "en": "Determine the order and degree of 5(dy/dx) + sin(dy/dx) = 13 in a combinatorics counting task.",
        "hi": "एक क्रमचय-संचय गणना कार्य में अवकल समीकरण 5(dy/dx) + sin(dy/dx) = 13 की कोटि और घात ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "Order = 1, Degree = 1",
          "hi": "कोटि = 1, घात = 1"
        },
        {
          "en": "Order = 1, Degree = 5",
          "hi": "कोटि = 1, घात = 5"
        },
        {
          "en": "Order = 1, Degree = Not defined",
          "hi": "कोटि = 1, घात = अपरिभाषित"
        },
        {
          "en": "Order = 2, Degree = Not defined",
          "hi": "कोटि = 2, घात = अपरिभाषित"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q097",
      "difficulty": "Easy",
      "topic": "Separable ODE",
      "subtopic": "Initial Value Evaluation",
      "question": {
        "en": "If dy/dx = 15x^2 with y(0) = 3 in a combinatorics counting task, find y(1).",
        "hi": "एक क्रमचय-संचय गणना कार्य में यदि dy/dx = 15x^2 तथा y(0) = 3 है, तो y(1) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "18",
          "hi": "18"
        },
        {
          "en": "8",
          "hi": "8"
        },
        {
          "en": "5",
          "hi": "5"
        },
        {
          "en": "10",
          "hi": "10"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q098",
      "difficulty": "Medium",
      "topic": "Linear First-Order ODE",
      "subtopic": "Power-Law Integrating Factor",
      "question": {
        "en": "Find the integrating factor (for x > 0) of dy/dx + (4/x)y = x^2 in a combinatorics counting task.",
        "hi": "एक क्रमचय-संचय गणना कार्य में (x > 0 के लिए) अवकल समीकरण dy/dx + (4/x)y = x^2 का समाकलन गुणक ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "e^(x^4)",
          "hi": "e^(x^4)"
        },
        {
          "en": "x^4",
          "hi": "x^4"
        },
        {
          "en": "4x",
          "hi": "4x"
        },
        {
          "en": "x^(−4)",
          "hi": "x^(−4)"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q099",
      "difficulty": "Easy",
      "topic": "Linear First-Order ODE",
      "subtopic": "Constant-Coefficient IF",
      "question": {
        "en": "What is the integrating factor of dy/dx + 3y = e^(2x) in a combinatorics counting task?",
        "hi": "एक क्रमचय-संचय गणना कार्य में अवकल समीकरण dy/dx + 3y = e^(2x) का समाकलन गुणक क्या है?"
      },
      "options": [
        {
          "en": "e^(−3x)",
          "hi": "e^(−3x)"
        },
        {
          "en": "e^(2x)",
          "hi": "e^(2x)"
        },
        {
          "en": "3e^x",
          "hi": "3e^x"
        },
        {
          "en": "e^(3x)",
          "hi": "e^(3x)"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q100",
      "difficulty": "Medium",
      "topic": "Growth & Decay",
      "subtopic": "First-Order Exponential Law",
      "question": {
        "en": "A quantity satisfies dy/dt = ky in a combinatorics counting task with y(0) = 30 and y(2) = 60. Find y(4).",
        "hi": "एक क्रमचय-संचय गणना कार्य में कोई राशि dy/dt = ky का पालन करती है जहाँ y(0) = 30 और y(2) = 60 है। y(4) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "240",
          "hi": "240"
        },
        {
          "en": "120",
          "hi": "120"
        },
        {
          "en": "150",
          "hi": "150"
        },
        {
          "en": "60",
          "hi": "60"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q101",
      "difficulty": "Medium",
      "topic": "Exact ODEs",
      "subtopic": "Exactness Parameter",
      "question": {
        "en": "For what value of k is (2x + 20y)dx + (kx + 3y²)dy = 0 an exact differential equation in a combinatorics counting task?",
        "hi": "एक क्रमचय-संचय गणना कार्य में k के किस मान के लिए (2x + 20y)dx + (kx + 3y²)dy = 0 एक यथार्थ अवकल समीकरण होगा?"
      },
      "options": [
        {
          "en": "-20",
          "hi": "-20"
        },
        {
          "en": "22",
          "hi": "22"
        },
        {
          "en": "20",
          "hi": "20"
        },
        {
          "en": "0",
          "hi": "0"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q102",
      "difficulty": "Easy",
      "topic": "Formation of ODEs",
      "subtopic": "Order from Curve Family",
      "question": {
        "en": "What is the order of the ODE formed by eliminating 2 independent arbitrary constants from y = ∑_{j=1}^{2} C_j e^(jx) in a combinatorics counting task?",
        "hi": "एक क्रमचय-संचय गणना कार्य में y = ∑_{j=1}^{2} C_j e^(jx) से 2 स्वतंत्र स्वेच्छ अचरों को विलोपित करने पर बने अवकल समीकरण की कोटि क्या होगी?"
      },
      "options": [
        {
          "en": "3",
          "hi": "3"
        },
        {
          "en": "1",
          "hi": "1"
        },
        {
          "en": "4",
          "hi": "4"
        },
        {
          "en": "2",
          "hi": "2"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q103",
      "difficulty": "Hard",
      "topic": "Orthogonal Trajectories",
      "subtopic": "Power-Law Family",
      "question": {
        "en": "Determine the orthogonal trajectories of the family of curves y = c·x^4 in a combinatorics counting task.",
        "hi": "एक क्रमचय-संचय गणना कार्य में वक्र कुल y = c·x^4 के लंबकोणीय संछेदी (orthogonal trajectories) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "4x² + y² = C",
          "hi": "4x² + y² = C"
        },
        {
          "en": "x² − 4y² = C",
          "hi": "x² − 4y² = C"
        },
        {
          "en": "x² + 4y² = C",
          "hi": "x² + 4y² = C"
        },
        {
          "en": "y = C x^(−4)",
          "hi": "y = C x^(−4)"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q104",
      "difficulty": "Hard",
      "topic": "Homogeneous ODE",
      "subtopic": "Logarithmic Solution Evaluation",
      "question": {
        "en": "Solve dy/dx = (x + y)/x with y(1) = 1 in a combinatorics counting task, and find y(e).",
        "hi": "एक क्रमचय-संचय गणना कार्य में y(1) = 1 के साथ dy/dx = (x + y)/x को हल करके y(e) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "1e",
          "hi": "1e"
        },
        {
          "en": "2e",
          "hi": "2e"
        },
        {
          "en": "3e",
          "hi": "3e"
        },
        {
          "en": "1",
          "hi": "1"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q105",
      "difficulty": "Pro Max",
      "topic": "Linear First-Order ODE",
      "subtopic": "Exact Product-Rule IVP",
      "question": {
        "en": "Given x(dy/dx) + y = 12x² with y(1) = 6 in a combinatorics counting task, compute y(2).",
        "hi": "एक क्रमचय-संचय गणना कार्य में यदि x(dy/dx) + y = 12x² और y(1) = 6 है, तो y(2) का मान ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "18",
          "hi": "18"
        },
        {
          "en": "17",
          "hi": "17"
        },
        {
          "en": "9",
          "hi": "9"
        },
        {
          "en": "20",
          "hi": "20"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q106",
      "difficulty": "Easy",
      "topic": "Order and Degree",
      "subtopic": "Polynomial ODE Classification",
      "question": {
        "en": "State the order and degree of (d^2y/dx^2)^4 + 3(dy/dx)^6 + y = 0 for a probability experiment.",
        "hi": "एक प्रायिकता प्रयोग के लिए अवकल समीकरण (d^2y/dx^2)^4 + 3(dy/dx)^6 + y = 0 की कोटि और घात बताइए।"
      },
      "options": [
        {
          "en": "Order = 2, Degree = 4",
          "hi": "कोटि = 2, घात = 4"
        },
        {
          "en": "Order = 4, Degree = 2",
          "hi": "कोटि = 4, घात = 2"
        },
        {
          "en": "Order = 2, Degree = 5",
          "hi": "कोटि = 2, घात = 5"
        },
        {
          "en": "Order = 3, Degree = 4",
          "hi": "कोटि = 3, घात = 4"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q107",
      "difficulty": "Easy",
      "topic": "Order and Degree",
      "subtopic": "Non-Polynomial ODE",
      "question": {
        "en": "Determine the order and degree of 6(dy/dx) + cos(d²y/dx²) = 14 for a probability experiment.",
        "hi": "एक प्रायिकता प्रयोग के लिए अवकल समीकरण 6(dy/dx) + cos(d²y/dx²) = 14 की कोटि और घात ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "Order = 2, Degree = Not defined",
          "hi": "कोटि = 2, घात = अपरिभाषित"
        },
        {
          "en": "Order = 2, Degree = 1",
          "hi": "कोटि = 2, घात = 1"
        },
        {
          "en": "Order = 2, Degree = 6",
          "hi": "कोटि = 2, घात = 6"
        },
        {
          "en": "Order = 3, Degree = Not defined",
          "hi": "कोटि = 3, घात = अपरिभाषित"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q108",
      "difficulty": "Easy",
      "topic": "Separable ODE",
      "subtopic": "Initial Value Evaluation",
      "question": {
        "en": "If dy/dx = 18x^2 with y(0) = 4 for a probability experiment, find y(1).",
        "hi": "एक प्रायिकता प्रयोग के लिए यदि dy/dx = 18x^2 तथा y(0) = 4 है, तो y(1) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "22",
          "hi": "22"
        },
        {
          "en": "6",
          "hi": "6"
        },
        {
          "en": "12",
          "hi": "12"
        },
        {
          "en": "10",
          "hi": "10"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q109",
      "difficulty": "Medium",
      "topic": "Linear First-Order ODE",
      "subtopic": "Power-Law Integrating Factor",
      "question": {
        "en": "Find the integrating factor (for x > 0) of dy/dx + (5/x)y = x^2 for a probability experiment.",
        "hi": "एक प्रायिकता प्रयोग के लिए (x > 0 के लिए) अवकल समीकरण dy/dx + (5/x)y = x^2 का समाकलन गुणक ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "x^5",
          "hi": "x^5"
        },
        {
          "en": "e^(x^5)",
          "hi": "e^(x^5)"
        },
        {
          "en": "5x",
          "hi": "5x"
        },
        {
          "en": "x^(−5)",
          "hi": "x^(−5)"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q110",
      "difficulty": "Easy",
      "topic": "Linear First-Order ODE",
      "subtopic": "Constant-Coefficient IF",
      "question": {
        "en": "What is the integrating factor of dy/dx + 4y = e^(2x) for a probability experiment?",
        "hi": "एक प्रायिकता प्रयोग के लिए अवकल समीकरण dy/dx + 4y = e^(2x) का समाकलन गुणक क्या है?"
      },
      "options": [
        {
          "en": "e^(4x)",
          "hi": "e^(4x)"
        },
        {
          "en": "e^(−4x)",
          "hi": "e^(−4x)"
        },
        {
          "en": "e^(2x)",
          "hi": "e^(2x)"
        },
        {
          "en": "4e^x",
          "hi": "4e^x"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q111",
      "difficulty": "Medium",
      "topic": "Growth & Decay",
      "subtopic": "First-Order Exponential Law",
      "question": {
        "en": "A quantity satisfies dy/dt = ky for a probability experiment with y(0) = 40 and y(2) = 120. Find y(4).",
        "hi": "एक प्रायिकता प्रयोग के लिए कोई राशि dy/dt = ky का पालन करती है जहाँ y(0) = 40 और y(2) = 120 है। y(4) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "240",
          "hi": "240"
        },
        {
          "en": "1080",
          "hi": "1080"
        },
        {
          "en": "360",
          "hi": "360"
        },
        {
          "en": "400",
          "hi": "400"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q112",
      "difficulty": "Medium",
      "topic": "Exact ODEs",
      "subtopic": "Exactness Parameter",
      "question": {
        "en": "For what value of k is (2x + 22y)dx + (kx + 3y²)dy = 0 an exact differential equation for a probability experiment?",
        "hi": "एक प्रायिकता प्रयोग के लिए k के किस मान के लिए (2x + 22y)dx + (kx + 3y²)dy = 0 एक यथार्थ अवकल समीकरण होगा?"
      },
      "options": [
        {
          "en": "-22",
          "hi": "-22"
        },
        {
          "en": "22",
          "hi": "22"
        },
        {
          "en": "24",
          "hi": "24"
        },
        {
          "en": "0",
          "hi": "0"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q113",
      "difficulty": "Easy",
      "topic": "Formation of ODEs",
      "subtopic": "Order from Curve Family",
      "question": {
        "en": "What is the order of the ODE formed by eliminating 3 independent arbitrary constants from y = ∑_{j=1}^{3} C_j e^(jx) for a probability experiment?",
        "hi": "एक प्रायिकता प्रयोग के लिए y = ∑_{j=1}^{3} C_j e^(jx) से 3 स्वतंत्र स्वेच्छ अचरों को विलोपित करने पर बने अवकल समीकरण की कोटि क्या होगी?"
      },
      "options": [
        {
          "en": "4",
          "hi": "4"
        },
        {
          "en": "3",
          "hi": "3"
        },
        {
          "en": "2",
          "hi": "2"
        },
        {
          "en": "6",
          "hi": "6"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q114",
      "difficulty": "Hard",
      "topic": "Orthogonal Trajectories",
      "subtopic": "Power-Law Family",
      "question": {
        "en": "Determine the orthogonal trajectories of the family of curves y = c·x^5 for a probability experiment.",
        "hi": "एक प्रायिकता प्रयोग के लिए वक्र कुल y = c·x^5 के लंबकोणीय संछेदी (orthogonal trajectories) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "5x² + y² = C",
          "hi": "5x² + y² = C"
        },
        {
          "en": "x² + 5y² = C",
          "hi": "x² + 5y² = C"
        },
        {
          "en": "x² − 5y² = C",
          "hi": "x² − 5y² = C"
        },
        {
          "en": "y = C x^(−5)",
          "hi": "y = C x^(−5)"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q115",
      "difficulty": "Hard",
      "topic": "Homogeneous ODE",
      "subtopic": "Logarithmic Solution Evaluation",
      "question": {
        "en": "Solve dy/dx = (x + y)/x with y(1) = 2 for a probability experiment, and find y(e).",
        "hi": "एक प्रायिकता प्रयोग के लिए y(1) = 2 के साथ dy/dx = (x + y)/x को हल करके y(e) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "2e",
          "hi": "2e"
        },
        {
          "en": "3e",
          "hi": "3e"
        },
        {
          "en": "4e",
          "hi": "4e"
        },
        {
          "en": "2",
          "hi": "2"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q116",
      "difficulty": "Pro Max",
      "topic": "Linear First-Order ODE",
      "subtopic": "Exact Product-Rule IVP",
      "question": {
        "en": "Given x(dy/dx) + y = 15x² with y(1) = 7 for a probability experiment, compute y(2).",
        "hi": "एक प्रायिकता प्रयोग के लिए यदि x(dy/dx) + y = 15x² और y(1) = 7 है, तो y(2) का मान ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "21",
          "hi": "21"
        },
        {
          "en": "22",
          "hi": "22"
        },
        {
          "en": "11",
          "hi": "11"
        },
        {
          "en": "24",
          "hi": "24"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q117",
      "difficulty": "Easy",
      "topic": "Order and Degree",
      "subtopic": "Polynomial ODE Classification",
      "question": {
        "en": "State the order and degree of (d^3y/dx^3)^4 + 3(dy/dx)^6 + y = 0 in an Olympiad warm-up question.",
        "hi": "एक ओलंपियाड अभ्यास प्रश्न में अवकल समीकरण (d^3y/dx^3)^4 + 3(dy/dx)^6 + y = 0 की कोटि और घात बताइए।"
      },
      "options": [
        {
          "en": "Order = 3, Degree = 4",
          "hi": "कोटि = 3, घात = 4"
        },
        {
          "en": "Order = 4, Degree = 3",
          "hi": "कोटि = 4, घात = 3"
        },
        {
          "en": "Order = 3, Degree = 5",
          "hi": "कोटि = 3, घात = 5"
        },
        {
          "en": "Order = 4, Degree = 4",
          "hi": "कोटि = 4, घात = 4"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q118",
      "difficulty": "Easy",
      "topic": "Separable ODE",
      "subtopic": "Initial Value Evaluation",
      "question": {
        "en": "If dy/dx = 8x^3 with y(0) = 5 in an Olympiad warm-up question, find y(1).",
        "hi": "एक ओलंपियाड अभ्यास प्रश्न में यदि dy/dx = 8x^3 तथा y(0) = 5 है, तो y(1) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "13",
          "hi": "13"
        },
        {
          "en": "7",
          "hi": "7"
        },
        {
          "en": "2",
          "hi": "2"
        },
        {
          "en": "9",
          "hi": "9"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q119",
      "difficulty": "Medium",
      "topic": "Linear First-Order ODE",
      "subtopic": "Power-Law Integrating Factor",
      "question": {
        "en": "Find the integrating factor (for x > 0) of dy/dx + (6/x)y = x^2 in an Olympiad warm-up question.",
        "hi": "एक ओलंपियाड अभ्यास प्रश्न में (x > 0 के लिए) अवकल समीकरण dy/dx + (6/x)y = x^2 का समाकलन गुणक ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "e^(x^6)",
          "hi": "e^(x^6)"
        },
        {
          "en": "x^6",
          "hi": "x^6"
        },
        {
          "en": "6x",
          "hi": "6x"
        },
        {
          "en": "x^(−6)",
          "hi": "x^(−6)"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q120",
      "difficulty": "Easy",
      "topic": "Linear First-Order ODE",
      "subtopic": "Constant-Coefficient IF",
      "question": {
        "en": "What is the integrating factor of dy/dx + 5y = e^(2x) in an Olympiad warm-up question?",
        "hi": "एक ओलंपियाड अभ्यास प्रश्न में अवकल समीकरण dy/dx + 5y = e^(2x) का समाकलन गुणक क्या है?"
      },
      "options": [
        {
          "en": "e^(−5x)",
          "hi": "e^(−5x)"
        },
        {
          "en": "e^(2x)",
          "hi": "e^(2x)"
        },
        {
          "en": "e^(5x)",
          "hi": "e^(5x)"
        },
        {
          "en": "5e^x",
          "hi": "5e^x"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q121",
      "difficulty": "Medium",
      "topic": "Growth & Decay",
      "subtopic": "First-Order Exponential Law",
      "question": {
        "en": "A quantity satisfies dy/dt = ky in an Olympiad warm-up question with y(0) = 50 and y(2) = 200. Find y(4).",
        "hi": "एक ओलंपियाड अभ्यास प्रश्न में कोई राशि dy/dt = ky का पालन करती है जहाँ y(0) = 50 और y(2) = 200 है। y(4) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "400",
          "hi": "400"
        },
        {
          "en": "3200",
          "hi": "3200"
        },
        {
          "en": "800",
          "hi": "800"
        },
        {
          "en": "850",
          "hi": "850"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q122",
      "difficulty": "Medium",
      "topic": "Exact ODEs",
      "subtopic": "Exactness Parameter",
      "question": {
        "en": "For what value of k is (2x + 24y)dx + (kx + 3y²)dy = 0 an exact differential equation in an Olympiad warm-up question?",
        "hi": "एक ओलंपियाड अभ्यास प्रश्न में k के किस मान के लिए (2x + 24y)dx + (kx + 3y²)dy = 0 एक यथार्थ अवकल समीकरण होगा?"
      },
      "options": [
        {
          "en": "-24",
          "hi": "-24"
        },
        {
          "en": "26",
          "hi": "26"
        },
        {
          "en": "0",
          "hi": "0"
        },
        {
          "en": "24",
          "hi": "24"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q123",
      "difficulty": "Easy",
      "topic": "Formation of ODEs",
      "subtopic": "Order from Curve Family",
      "question": {
        "en": "What is the order of the ODE formed by eliminating 4 independent arbitrary constants from y = ∑_{j=1}^{4} C_j e^(jx) in an Olympiad warm-up question?",
        "hi": "एक ओलंपियाड अभ्यास प्रश्न में y = ∑_{j=1}^{4} C_j e^(jx) से 4 स्वतंत्र स्वेच्छ अचरों को विलोपित करने पर बने अवकल समीकरण की कोटि क्या होगी?"
      },
      "options": [
        {
          "en": "5",
          "hi": "5"
        },
        {
          "en": "4",
          "hi": "4"
        },
        {
          "en": "3",
          "hi": "3"
        },
        {
          "en": "8",
          "hi": "8"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q124",
      "difficulty": "Hard",
      "topic": "Orthogonal Trajectories",
      "subtopic": "Power-Law Family",
      "question": {
        "en": "Determine the orthogonal trajectories of the family of curves y = c·x^6 in an Olympiad warm-up question.",
        "hi": "एक ओलंपियाड अभ्यास प्रश्न में वक्र कुल y = c·x^6 के लंबकोणीय संछेदी (orthogonal trajectories) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "x² + 6y² = C",
          "hi": "x² + 6y² = C"
        },
        {
          "en": "6x² + y² = C",
          "hi": "6x² + y² = C"
        },
        {
          "en": "x² − 6y² = C",
          "hi": "x² − 6y² = C"
        },
        {
          "en": "y = C x^(−6)",
          "hi": "y = C x^(−6)"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q125",
      "difficulty": "Hard",
      "topic": "Homogeneous ODE",
      "subtopic": "Logarithmic Solution Evaluation",
      "question": {
        "en": "Solve dy/dx = (x + y)/x with y(1) = 3 in an Olympiad warm-up question, and find y(e).",
        "hi": "एक ओलंपियाड अभ्यास प्रश्न में y(1) = 3 के साथ dy/dx = (x + y)/x को हल करके y(e) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "3e",
          "hi": "3e"
        },
        {
          "en": "5e",
          "hi": "5e"
        },
        {
          "en": "4e",
          "hi": "4e"
        },
        {
          "en": "3",
          "hi": "3"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q126",
      "difficulty": "Pro Max",
      "topic": "Linear First-Order ODE",
      "subtopic": "Exact Product-Rule IVP",
      "question": {
        "en": "Given x(dy/dx) + y = 3x² with y(1) = 3 in an Olympiad warm-up question, compute y(2).",
        "hi": "एक ओलंपियाड अभ्यास प्रश्न में यदि x(dy/dx) + y = 3x² और y(1) = 3 है, तो y(2) का मान ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "6",
          "hi": "6"
        },
        {
          "en": "3",
          "hi": "3"
        },
        {
          "en": "5",
          "hi": "5"
        },
        {
          "en": "8",
          "hi": "8"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q127",
      "difficulty": "Easy",
      "topic": "Order and Degree",
      "subtopic": "Polynomial ODE Classification",
      "question": {
        "en": "State the order and degree of (d^4y/dx^4)^4 + 3(dy/dx)^6 + y = 0 within a linear transformation study.",
        "hi": "एक रैखिक रूपांतरण अध्ययन में अवकल समीकरण (d^4y/dx^4)^4 + 3(dy/dx)^6 + y = 0 की कोटि और घात बताइए।"
      },
      "options": [
        {
          "en": "Order = 4, Degree = 6",
          "hi": "कोटि = 4, घात = 6"
        },
        {
          "en": "Order = 4, Degree = 4",
          "hi": "कोटि = 4, घात = 4"
        },
        {
          "en": "Order = 4, Degree = 5",
          "hi": "कोटि = 4, घात = 5"
        },
        {
          "en": "Order = 5, Degree = 4",
          "hi": "कोटि = 5, घात = 4"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q128",
      "difficulty": "Easy",
      "topic": "Separable ODE",
      "subtopic": "Initial Value Evaluation",
      "question": {
        "en": "If dy/dx = 12x^3 with y(0) = 6 within a linear transformation study, find y(1).",
        "hi": "एक रैखिक रूपांतरण अध्ययन में यदि dy/dx = 12x^3 तथा y(0) = 6 है, तो y(1) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "18",
          "hi": "18"
        },
        {
          "en": "9",
          "hi": "9"
        },
        {
          "en": "3",
          "hi": "3"
        },
        {
          "en": "11",
          "hi": "11"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q129",
      "difficulty": "Medium",
      "topic": "Linear First-Order ODE",
      "subtopic": "Power-Law Integrating Factor",
      "question": {
        "en": "Find the integrating factor (for x > 0) of dy/dx + (7/x)y = x^2 within a linear transformation study.",
        "hi": "एक रैखिक रूपांतरण अध्ययन में (x > 0 के लिए) अवकल समीकरण dy/dx + (7/x)y = x^2 का समाकलन गुणक ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "x^7",
          "hi": "x^7"
        },
        {
          "en": "e^(x^7)",
          "hi": "e^(x^7)"
        },
        {
          "en": "7x",
          "hi": "7x"
        },
        {
          "en": "x^(−7)",
          "hi": "x^(−7)"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q130",
      "difficulty": "Easy",
      "topic": "Linear First-Order ODE",
      "subtopic": "Constant-Coefficient IF",
      "question": {
        "en": "What is the integrating factor of dy/dx + 6y = e^(2x) within a linear transformation study?",
        "hi": "एक रैखिक रूपांतरण अध्ययन में अवकल समीकरण dy/dx + 6y = e^(2x) का समाकलन गुणक क्या है?"
      },
      "options": [
        {
          "en": "e^(−6x)",
          "hi": "e^(−6x)"
        },
        {
          "en": "e^(6x)",
          "hi": "e^(6x)"
        },
        {
          "en": "e^(2x)",
          "hi": "e^(2x)"
        },
        {
          "en": "6e^x",
          "hi": "6e^x"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q131",
      "difficulty": "Medium",
      "topic": "Growth & Decay",
      "subtopic": "First-Order Exponential Law",
      "question": {
        "en": "A quantity satisfies dy/dt = ky within a linear transformation study with y(0) = 60 and y(2) = 300. Find y(4).",
        "hi": "एक रैखिक रूपांतरण अध्ययन में कोई राशि dy/dt = ky का पालन करती है जहाँ y(0) = 60 और y(2) = 300 है। y(4) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "600",
          "hi": "600"
        },
        {
          "en": "1500",
          "hi": "1500"
        },
        {
          "en": "7500",
          "hi": "7500"
        },
        {
          "en": "1560",
          "hi": "1560"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q132",
      "difficulty": "Medium",
      "topic": "Exact ODEs",
      "subtopic": "Exactness Parameter",
      "question": {
        "en": "For what value of k is (2x + 26y)dx + (kx + 3y²)dy = 0 an exact differential equation within a linear transformation study?",
        "hi": "एक रैखिक रूपांतरण अध्ययन में k के किस मान के लिए (2x + 26y)dx + (kx + 3y²)dy = 0 एक यथार्थ अवकल समीकरण होगा?"
      },
      "options": [
        {
          "en": "26",
          "hi": "26"
        },
        {
          "en": "-26",
          "hi": "-26"
        },
        {
          "en": "28",
          "hi": "28"
        },
        {
          "en": "0",
          "hi": "0"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q133",
      "difficulty": "Easy",
      "topic": "Formation of ODEs",
      "subtopic": "Order from Curve Family",
      "question": {
        "en": "What is the order of the ODE formed by eliminating 5 independent arbitrary constants from y = ∑_{j=1}^{5} C_j e^(jx) within a linear transformation study?",
        "hi": "एक रैखिक रूपांतरण अध्ययन में y = ∑_{j=1}^{5} C_j e^(jx) से 5 स्वतंत्र स्वेच्छ अचरों को विलोपित करने पर बने अवकल समीकरण की कोटि क्या होगी?"
      },
      "options": [
        {
          "en": "6",
          "hi": "6"
        },
        {
          "en": "4",
          "hi": "4"
        },
        {
          "en": "10",
          "hi": "10"
        },
        {
          "en": "5",
          "hi": "5"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q134",
      "difficulty": "Hard",
      "topic": "Orthogonal Trajectories",
      "subtopic": "Power-Law Family",
      "question": {
        "en": "Determine the orthogonal trajectories of the family of curves y = c·x^7 within a linear transformation study.",
        "hi": "एक रैखिक रूपांतरण अध्ययन में वक्र कुल y = c·x^7 के लंबकोणीय संछेदी (orthogonal trajectories) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "7x² + y² = C",
          "hi": "7x² + y² = C"
        },
        {
          "en": "x² + 7y² = C",
          "hi": "x² + 7y² = C"
        },
        {
          "en": "x² − 7y² = C",
          "hi": "x² − 7y² = C"
        },
        {
          "en": "y = C x^(−7)",
          "hi": "y = C x^(−7)"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q135",
      "difficulty": "Hard",
      "topic": "Homogeneous ODE",
      "subtopic": "Logarithmic Solution Evaluation",
      "question": {
        "en": "Solve dy/dx = (x + y)/x with y(1) = 4 within a linear transformation study, and find y(e).",
        "hi": "एक रैखिक रूपांतरण अध्ययन में y(1) = 4 के साथ dy/dx = (x + y)/x को हल करके y(e) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "4e",
          "hi": "4e"
        },
        {
          "en": "6e",
          "hi": "6e"
        },
        {
          "en": "5e",
          "hi": "5e"
        },
        {
          "en": "4",
          "hi": "4"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q136",
      "difficulty": "Pro Max",
      "topic": "Linear First-Order ODE",
      "subtopic": "Exact Product-Rule IVP",
      "question": {
        "en": "Given x(dy/dx) + y = 6x² with y(1) = 4 within a linear transformation study, compute y(2).",
        "hi": "एक रैखिक रूपांतरण अध्ययन में यदि x(dy/dx) + y = 6x² और y(1) = 4 है, तो y(2) का मान ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "10",
          "hi": "10"
        },
        {
          "en": "5",
          "hi": "5"
        },
        {
          "en": "9",
          "hi": "9"
        },
        {
          "en": "12",
          "hi": "12"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q137",
      "difficulty": "Easy",
      "topic": "Order and Degree",
      "subtopic": "Polynomial ODE Classification",
      "question": {
        "en": "State the order and degree of (d^2y/dx^2)^1 + 3(dy/dx)^3 + y = 0 for a real-valued function domain.",
        "hi": "एक वास्तविक फलन प्रांत के लिए अवकल समीकरण (d^2y/dx^2)^1 + 3(dy/dx)^3 + y = 0 की कोटि और घात बताइए।"
      },
      "options": [
        {
          "en": "Order = 1, Degree = 2",
          "hi": "कोटि = 1, घात = 2"
        },
        {
          "en": "Order = 2, Degree = 2",
          "hi": "कोटि = 2, घात = 2"
        },
        {
          "en": "Order = 3, Degree = 1",
          "hi": "कोटि = 3, घात = 1"
        },
        {
          "en": "Order = 2, Degree = 1",
          "hi": "कोटि = 2, घात = 1"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q138",
      "difficulty": "Easy",
      "topic": "Order and Degree",
      "subtopic": "Non-Polynomial ODE",
      "question": {
        "en": "Determine the order and degree of 4(dy/dx) + sin(dy/dx) = 17 for a real-valued function domain.",
        "hi": "एक वास्तविक फलन प्रांत के लिए अवकल समीकरण 4(dy/dx) + sin(dy/dx) = 17 की कोटि और घात ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "Order = 1, Degree = Not defined",
          "hi": "कोटि = 1, घात = अपरिभाषित"
        },
        {
          "en": "Order = 1, Degree = 1",
          "hi": "कोटि = 1, घात = 1"
        },
        {
          "en": "Order = 1, Degree = 4",
          "hi": "कोटि = 1, घात = 4"
        },
        {
          "en": "Order = 2, Degree = Not defined",
          "hi": "कोटि = 2, घात = अपरिभाषित"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q139",
      "difficulty": "Easy",
      "topic": "Separable ODE",
      "subtopic": "Initial Value Evaluation",
      "question": {
        "en": "If dy/dx = 16x^3 with y(0) = 3 for a real-valued function domain, find y(1).",
        "hi": "एक वास्तविक फलन प्रांत के लिए यदि dy/dx = 16x^3 तथा y(0) = 3 है, तो y(1) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "7",
          "hi": "7"
        },
        {
          "en": "19",
          "hi": "19"
        },
        {
          "en": "4",
          "hi": "4"
        },
        {
          "en": "9",
          "hi": "9"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q140",
      "difficulty": "Medium",
      "topic": "Linear First-Order ODE",
      "subtopic": "Power-Law Integrating Factor",
      "question": {
        "en": "Find the integrating factor (for x > 0) of dy/dx + (2/x)y = x^3 for a real-valued function domain.",
        "hi": "एक वास्तविक फलन प्रांत के लिए (x > 0 के लिए) अवकल समीकरण dy/dx + (2/x)y = x^3 का समाकलन गुणक ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "e^(x^2)",
          "hi": "e^(x^2)"
        },
        {
          "en": "x^2",
          "hi": "x^2"
        },
        {
          "en": "2x",
          "hi": "2x"
        },
        {
          "en": "x^(−2)",
          "hi": "x^(−2)"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q141",
      "difficulty": "Medium",
      "topic": "Growth & Decay",
      "subtopic": "First-Order Exponential Law",
      "question": {
        "en": "A quantity satisfies dy/dt = ky for a real-valued function domain with y(0) = 10 and y(2) = 20. Find y(4).",
        "hi": "एक वास्तविक फलन प्रांत के लिए कोई राशि dy/dt = ky का पालन करती है जहाँ y(0) = 10 और y(2) = 20 है। y(4) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "80",
          "hi": "80"
        },
        {
          "en": "50",
          "hi": "50"
        },
        {
          "en": "20",
          "hi": "20"
        },
        {
          "en": "40",
          "hi": "40"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q142",
      "difficulty": "Medium",
      "topic": "Exact ODEs",
      "subtopic": "Exactness Parameter",
      "question": {
        "en": "For what value of k is (2x + 28y)dx + (kx + 3y²)dy = 0 an exact differential equation for a real-valued function domain?",
        "hi": "एक वास्तविक फलन प्रांत के लिए k के किस मान के लिए (2x + 28y)dx + (kx + 3y²)dy = 0 एक यथार्थ अवकल समीकरण होगा?"
      },
      "options": [
        {
          "en": "28",
          "hi": "28"
        },
        {
          "en": "-28",
          "hi": "-28"
        },
        {
          "en": "30",
          "hi": "30"
        },
        {
          "en": "0",
          "hi": "0"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q143",
      "difficulty": "Easy",
      "topic": "Formation of ODEs",
      "subtopic": "Order from Curve Family",
      "question": {
        "en": "What is the order of the ODE formed by eliminating 2 independent arbitrary constants from y = ∑_{j=1}^{2} C_j e^(jx) for a real-valued function domain?",
        "hi": "एक वास्तविक फलन प्रांत के लिए y = ∑_{j=1}^{2} C_j e^(jx) से 2 स्वतंत्र स्वेच्छ अचरों को विलोपित करने पर बने अवकल समीकरण की कोटि क्या होगी?"
      },
      "options": [
        {
          "en": "2",
          "hi": "2"
        },
        {
          "en": "3",
          "hi": "3"
        },
        {
          "en": "1",
          "hi": "1"
        },
        {
          "en": "4",
          "hi": "4"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q144",
      "difficulty": "Hard",
      "topic": "Orthogonal Trajectories",
      "subtopic": "Power-Law Family",
      "question": {
        "en": "Determine the orthogonal trajectories of the family of curves y = c·x^2 for a real-valued function domain.",
        "hi": "एक वास्तविक फलन प्रांत के लिए वक्र कुल y = c·x^2 के लंबकोणीय संछेदी (orthogonal trajectories) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "2x² + y² = C",
          "hi": "2x² + y² = C"
        },
        {
          "en": "x² − 2y² = C",
          "hi": "x² − 2y² = C"
        },
        {
          "en": "y = C x^(−2)",
          "hi": "y = C x^(−2)"
        },
        {
          "en": "x² + 2y² = C",
          "hi": "x² + 2y² = C"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q145",
      "difficulty": "Hard",
      "topic": "Homogeneous ODE",
      "subtopic": "Logarithmic Solution Evaluation",
      "question": {
        "en": "Solve dy/dx = (x + y)/x with y(1) = 5 for a real-valued function domain, and find y(e).",
        "hi": "एक वास्तविक फलन प्रांत के लिए y(1) = 5 के साथ dy/dx = (x + y)/x को हल करके y(e) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "5e",
          "hi": "5e"
        },
        {
          "en": "7e",
          "hi": "7e"
        },
        {
          "en": "5",
          "hi": "5"
        },
        {
          "en": "6e",
          "hi": "6e"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q146",
      "difficulty": "Pro Max",
      "topic": "Linear First-Order ODE",
      "subtopic": "Exact Product-Rule IVP",
      "question": {
        "en": "Given x(dy/dx) + y = 9x² with y(1) = 5 for a real-valued function domain, compute y(2).",
        "hi": "एक वास्तविक फलन प्रांत के लिए यदि x(dy/dx) + y = 9x² और y(1) = 5 है, तो y(2) का मान ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "14",
          "hi": "14"
        },
        {
          "en": "7",
          "hi": "7"
        },
        {
          "en": "16",
          "hi": "16"
        },
        {
          "en": "13",
          "hi": "13"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q147",
      "difficulty": "Easy",
      "topic": "Order and Degree",
      "subtopic": "Polynomial ODE Classification",
      "question": {
        "en": "State the order and degree of (d^3y/dx^3)^1 + 3(dy/dx)^3 + y = 0 during a sequence convergence check.",
        "hi": "एक अनुक्रम अभिसरण जाँच के दौरान अवकल समीकरण (d^3y/dx^3)^1 + 3(dy/dx)^3 + y = 0 की कोटि और घात बताइए।"
      },
      "options": [
        {
          "en": "Order = 1, Degree = 3",
          "hi": "कोटि = 1, घात = 3"
        },
        {
          "en": "Order = 3, Degree = 1",
          "hi": "कोटि = 3, घात = 1"
        },
        {
          "en": "Order = 3, Degree = 2",
          "hi": "कोटि = 3, घात = 2"
        },
        {
          "en": "Order = 4, Degree = 1",
          "hi": "कोटि = 4, घात = 1"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q148",
      "difficulty": "Easy",
      "topic": "Order and Degree",
      "subtopic": "Non-Polynomial ODE",
      "question": {
        "en": "Determine the order and degree of 5(dy/dx) + cos(d²y/dx²) = 18 during a sequence convergence check.",
        "hi": "एक अनुक्रम अभिसरण जाँच के दौरान अवकल समीकरण 5(dy/dx) + cos(d²y/dx²) = 18 की कोटि और घात ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "Order = 2, Degree = Not defined",
          "hi": "कोटि = 2, घात = अपरिभाषित"
        },
        {
          "en": "Order = 2, Degree = 1",
          "hi": "कोटि = 2, घात = 1"
        },
        {
          "en": "Order = 2, Degree = 5",
          "hi": "कोटि = 2, घात = 5"
        },
        {
          "en": "Order = 3, Degree = Not defined",
          "hi": "कोटि = 3, घात = अपरिभाषित"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q149",
      "difficulty": "Easy",
      "topic": "Separable ODE",
      "subtopic": "Initial Value Evaluation",
      "question": {
        "en": "If dy/dx = 20x^3 with y(0) = 4 during a sequence convergence check, find y(1).",
        "hi": "एक अनुक्रम अभिसरण जाँच के दौरान यदि dy/dx = 20x^3 तथा y(0) = 4 है, तो y(1) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "24",
          "hi": "24"
        },
        {
          "en": "5",
          "hi": "5"
        },
        {
          "en": "9",
          "hi": "9"
        },
        {
          "en": "11",
          "hi": "11"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q150",
      "difficulty": "Medium",
      "topic": "Linear First-Order ODE",
      "subtopic": "Power-Law Integrating Factor",
      "question": {
        "en": "Find the integrating factor (for x > 0) of dy/dx + (3/x)y = x^3 during a sequence convergence check.",
        "hi": "एक अनुक्रम अभिसरण जाँच के दौरान (x > 0 के लिए) अवकल समीकरण dy/dx + (3/x)y = x^3 का समाकलन गुणक ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "e^(x^3)",
          "hi": "e^(x^3)"
        },
        {
          "en": "x^3",
          "hi": "x^3"
        },
        {
          "en": "3x",
          "hi": "3x"
        },
        {
          "en": "x^(−3)",
          "hi": "x^(−3)"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q151",
      "difficulty": "Very Hard",
      "question": {
        "en": "If y(x) satisfies the differential equation x(dy/dx) − y = x² with y(1) = 1, find y(2).",
        "hi": "यदि y(x) अवकल समीकरण x(dy/dx) − y = x², y(1) = 1 को संतुष्ट करता है, तो y(2) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "4",
          "hi": "4"
        },
        {
          "en": "6",
          "hi": "6"
        },
        {
          "en": "3",
          "hi": "3"
        },
        {
          "en": "2",
          "hi": "2"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q152",
      "difficulty": "Very Hard",
      "question": {
        "en": "Solve the second-order ODE y'' − 5y' + 6y = 0 with initial conditions y(0) = 1 and y'(0) = 2.",
        "hi": "द्वितीय कोटि अवकल समीकरण y'' − 5y' + 6y = 0 को y(0) = 1, y'(0) = 2 के लिए हल कीजिए।"
      },
      "options": [
        {
          "en": "y = e^{2x} + e^{3x}",
          "hi": "y = e^{2x} + e^{3x}"
        },
        {
          "en": "y = 2e^{2x} − e^{3x}",
          "hi": "y = 2e^{2x} − e^{3x}"
        },
        {
          "en": "y = e^{3x}",
          "hi": "y = e^{3x}"
        },
        {
          "en": "y = e^{2x}",
          "hi": "y = e^{2x}"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q153",
      "difficulty": "Easy",
      "topic": "Linear First-Order ODE",
      "subtopic": "Constant-Coefficient IF",
      "question": {
        "en": "What is the integrating factor of dy/dx + 8y = e^(2x) during a sequence convergence check?",
        "hi": "एक अनुक्रम अभिसरण जाँच के दौरान अवकल समीकरण dy/dx + 8y = e^(2x) का समाकलन गुणक क्या है?"
      },
      "options": [
        {
          "en": "e^(−8x)",
          "hi": "e^(−8x)"
        },
        {
          "en": "e^(8x)",
          "hi": "e^(8x)"
        },
        {
          "en": "e^(2x)",
          "hi": "e^(2x)"
        },
        {
          "en": "8e^x",
          "hi": "8e^x"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q154",
      "difficulty": "Medium",
      "topic": "Growth & Decay",
      "subtopic": "First-Order Exponential Law",
      "question": {
        "en": "A quantity satisfies dy/dt = ky during a sequence convergence check with y(0) = 20 and y(2) = 60. Find y(4).",
        "hi": "एक अनुक्रम अभिसरण जाँच के दौरान कोई राशि dy/dt = ky का पालन करती है जहाँ y(0) = 20 और y(2) = 60 है। y(4) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "120",
          "hi": "120"
        },
        {
          "en": "180",
          "hi": "180"
        },
        {
          "en": "540",
          "hi": "540"
        },
        {
          "en": "200",
          "hi": "200"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q155",
      "difficulty": "Medium",
      "topic": "Exact ODEs",
      "subtopic": "Exactness Parameter",
      "question": {
        "en": "For what value of k is (2x + 30y)dx + (kx + 3y²)dy = 0 an exact differential equation during a sequence convergence check?",
        "hi": "एक अनुक्रम अभिसरण जाँच के दौरान k के किस मान के लिए (2x + 30y)dx + (kx + 3y²)dy = 0 एक यथार्थ अवकल समीकरण होगा?"
      },
      "options": [
        {
          "en": "-30",
          "hi": "-30"
        },
        {
          "en": "32",
          "hi": "32"
        },
        {
          "en": "0",
          "hi": "0"
        },
        {
          "en": "30",
          "hi": "30"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q156",
      "difficulty": "Easy",
      "topic": "Formation of ODEs",
      "subtopic": "Order from Curve Family",
      "question": {
        "en": "What is the order of the ODE formed by eliminating 3 independent arbitrary constants from y = ∑_{j=1}^{3} C_j e^(jx) during a sequence convergence check?",
        "hi": "एक अनुक्रम अभिसरण जाँच के दौरान y = ∑_{j=1}^{3} C_j e^(jx) से 3 स्वतंत्र स्वेच्छ अचरों को विलोपित करने पर बने अवकल समीकरण की कोटि क्या होगी?"
      },
      "options": [
        {
          "en": "4",
          "hi": "4"
        },
        {
          "en": "2",
          "hi": "2"
        },
        {
          "en": "3",
          "hi": "3"
        },
        {
          "en": "6",
          "hi": "6"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q157",
      "difficulty": "Hard",
      "topic": "Orthogonal Trajectories",
      "subtopic": "Power-Law Family",
      "question": {
        "en": "Determine the orthogonal trajectories of the family of curves y = c·x^3 during a sequence convergence check.",
        "hi": "एक अनुक्रम अभिसरण जाँच के दौरान वक्र कुल y = c·x^3 के लंबकोणीय संछेदी (orthogonal trajectories) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "x² + 3y² = C",
          "hi": "x² + 3y² = C"
        },
        {
          "en": "3x² + y² = C",
          "hi": "3x² + y² = C"
        },
        {
          "en": "x² − 3y² = C",
          "hi": "x² − 3y² = C"
        },
        {
          "en": "y = C x^(−3)",
          "hi": "y = C x^(−3)"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q158",
      "difficulty": "Hard",
      "topic": "Homogeneous ODE",
      "subtopic": "Logarithmic Solution Evaluation",
      "question": {
        "en": "Solve dy/dx = (x + y)/x with y(1) = 6 during a sequence convergence check, and find y(e).",
        "hi": "एक अनुक्रम अभिसरण जाँच के दौरान y(1) = 6 के साथ dy/dx = (x + y)/x को हल करके y(e) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "7e",
          "hi": "7e"
        },
        {
          "en": "6e",
          "hi": "6e"
        },
        {
          "en": "8e",
          "hi": "8e"
        },
        {
          "en": "6",
          "hi": "6"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q159",
      "difficulty": "Pro Max",
      "topic": "Linear First-Order ODE",
      "subtopic": "Exact Product-Rule IVP",
      "question": {
        "en": "Given x(dy/dx) + y = 12x² with y(1) = 6 during a sequence convergence check, compute y(2).",
        "hi": "एक अनुक्रम अभिसरण जाँच के दौरान यदि x(dy/dx) + y = 12x² और y(1) = 6 है, तो y(2) का मान ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "18",
          "hi": "18"
        },
        {
          "en": "9",
          "hi": "9"
        },
        {
          "en": "20",
          "hi": "20"
        },
        {
          "en": "17",
          "hi": "17"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q160",
      "difficulty": "Easy",
      "topic": "Order and Degree",
      "subtopic": "Polynomial ODE Classification",
      "question": {
        "en": "State the order and degree of (d^4y/dx^4)^1 + 3(dy/dx)^3 + y = 0 in a planar locus investigation.",
        "hi": "एक समतलीय बिंदुपथ जाँच में अवकल समीकरण (d^4y/dx^4)^1 + 3(dy/dx)^3 + y = 0 की कोटि और घात बताइए।"
      },
      "options": [
        {
          "en": "Order = 1, Degree = 4",
          "hi": "कोटि = 1, घात = 4"
        },
        {
          "en": "Order = 4, Degree = 1",
          "hi": "कोटि = 4, घात = 1"
        },
        {
          "en": "Order = 4, Degree = 2",
          "hi": "कोटि = 4, घात = 2"
        },
        {
          "en": "Order = 5, Degree = 1",
          "hi": "कोटि = 5, घात = 1"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q161",
      "difficulty": "Easy",
      "topic": "Separable ODE",
      "subtopic": "Initial Value Evaluation",
      "question": {
        "en": "If dy/dx = 24x^3 with y(0) = 5 in a planar locus investigation, find y(1).",
        "hi": "एक समतलीय बिंदुपथ जाँच में यदि dy/dx = 24x^3 तथा y(0) = 5 है, तो y(1) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "11",
          "hi": "11"
        },
        {
          "en": "29",
          "hi": "29"
        },
        {
          "en": "6",
          "hi": "6"
        },
        {
          "en": "13",
          "hi": "13"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q162",
      "difficulty": "Medium",
      "topic": "Linear First-Order ODE",
      "subtopic": "Power-Law Integrating Factor",
      "question": {
        "en": "Find the integrating factor (for x > 0) of dy/dx + (4/x)y = x^3 in a planar locus investigation.",
        "hi": "एक समतलीय बिंदुपथ जाँच में (x > 0 के लिए) अवकल समीकरण dy/dx + (4/x)y = x^3 का समाकलन गुणक ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "e^(x^4)",
          "hi": "e^(x^4)"
        },
        {
          "en": "4x",
          "hi": "4x"
        },
        {
          "en": "x^(−4)",
          "hi": "x^(−4)"
        },
        {
          "en": "x^4",
          "hi": "x^4"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q163",
      "difficulty": "Easy",
      "topic": "Linear First-Order ODE",
      "subtopic": "Constant-Coefficient IF",
      "question": {
        "en": "What is the integrating factor of dy/dx + 2y = e^(3x) in a planar locus investigation?",
        "hi": "एक समतलीय बिंदुपथ जाँच में अवकल समीकरण dy/dx + 2y = e^(3x) का समाकलन गुणक क्या है?"
      },
      "options": [
        {
          "en": "e^(2x)",
          "hi": "e^(2x)"
        },
        {
          "en": "e^(−2x)",
          "hi": "e^(−2x)"
        },
        {
          "en": "e^(3x)",
          "hi": "e^(3x)"
        },
        {
          "en": "2e^x",
          "hi": "2e^x"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q164",
      "difficulty": "Medium",
      "topic": "Growth & Decay",
      "subtopic": "First-Order Exponential Law",
      "question": {
        "en": "A quantity satisfies dy/dt = ky in a planar locus investigation with y(0) = 30 and y(2) = 120. Find y(4).",
        "hi": "एक समतलीय बिंदुपथ जाँच में कोई राशि dy/dt = ky का पालन करती है जहाँ y(0) = 30 और y(2) = 120 है। y(4) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "240",
          "hi": "240"
        },
        {
          "en": "480",
          "hi": "480"
        },
        {
          "en": "1920",
          "hi": "1920"
        },
        {
          "en": "510",
          "hi": "510"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q165",
      "difficulty": "Medium",
      "topic": "Exact ODEs",
      "subtopic": "Exactness Parameter",
      "question": {
        "en": "For what value of k is (2x + 32y)dx + (kx + 3y²)dy = 0 an exact differential equation in a planar locus investigation?",
        "hi": "एक समतलीय बिंदुपथ जाँच में k के किस मान के लिए (2x + 32y)dx + (kx + 3y²)dy = 0 एक यथार्थ अवकल समीकरण होगा?"
      },
      "options": [
        {
          "en": "32",
          "hi": "32"
        },
        {
          "en": "-32",
          "hi": "-32"
        },
        {
          "en": "34",
          "hi": "34"
        },
        {
          "en": "0",
          "hi": "0"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q166",
      "difficulty": "Easy",
      "topic": "Formation of ODEs",
      "subtopic": "Order from Curve Family",
      "question": {
        "en": "What is the order of the ODE formed by eliminating 4 independent arbitrary constants from y = ∑_{j=1}^{4} C_j e^(jx) in a planar locus investigation?",
        "hi": "एक समतलीय बिंदुपथ जाँच में y = ∑_{j=1}^{4} C_j e^(jx) से 4 स्वतंत्र स्वेच्छ अचरों को विलोपित करने पर बने अवकल समीकरण की कोटि क्या होगी?"
      },
      "options": [
        {
          "en": "5",
          "hi": "5"
        },
        {
          "en": "3",
          "hi": "3"
        },
        {
          "en": "4",
          "hi": "4"
        },
        {
          "en": "8",
          "hi": "8"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q167",
      "difficulty": "Hard",
      "topic": "Orthogonal Trajectories",
      "subtopic": "Power-Law Family",
      "question": {
        "en": "Determine the orthogonal trajectories of the family of curves y = c·x^4 in a planar locus investigation.",
        "hi": "एक समतलीय बिंदुपथ जाँच में वक्र कुल y = c·x^4 के लंबकोणीय संछेदी (orthogonal trajectories) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "4x² + y² = C",
          "hi": "4x² + y² = C"
        },
        {
          "en": "x² + 4y² = C",
          "hi": "x² + 4y² = C"
        },
        {
          "en": "x² − 4y² = C",
          "hi": "x² − 4y² = C"
        },
        {
          "en": "y = C x^(−4)",
          "hi": "y = C x^(−4)"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q168",
      "difficulty": "Hard",
      "topic": "Homogeneous ODE",
      "subtopic": "Logarithmic Solution Evaluation",
      "question": {
        "en": "Solve dy/dx = (x + y)/x with y(1) = 7 in a planar locus investigation, and find y(e).",
        "hi": "एक समतलीय बिंदुपथ जाँच में y(1) = 7 के साथ dy/dx = (x + y)/x को हल करके y(e) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "7e",
          "hi": "7e"
        },
        {
          "en": "9e",
          "hi": "9e"
        },
        {
          "en": "7",
          "hi": "7"
        },
        {
          "en": "8e",
          "hi": "8e"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q169",
      "difficulty": "Pro Max",
      "topic": "Linear First-Order ODE",
      "subtopic": "Exact Product-Rule IVP",
      "question": {
        "en": "Given x(dy/dx) + y = 15x² with y(1) = 7 in a planar locus investigation, compute y(2).",
        "hi": "एक समतलीय बिंदुपथ जाँच में यदि x(dy/dx) + y = 15x² और y(1) = 7 है, तो y(2) का मान ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "22",
          "hi": "22"
        },
        {
          "en": "21",
          "hi": "21"
        },
        {
          "en": "11",
          "hi": "11"
        },
        {
          "en": "24",
          "hi": "24"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q170",
      "difficulty": "Easy",
      "topic": "Order and Degree",
      "subtopic": "Polynomial ODE Classification",
      "question": {
        "en": "State the order and degree of (d^2y/dx^2)^2 + 3(dy/dx)^4 + y = 0 for an initial-value differential system.",
        "hi": "एक प्रारंभिक-मान अवकल निकाय के लिए अवकल समीकरण (d^2y/dx^2)^2 + 3(dy/dx)^4 + y = 0 की कोटि और घात बताइए।"
      },
      "options": [
        {
          "en": "Order = 2, Degree = 4",
          "hi": "कोटि = 2, घात = 4"
        },
        {
          "en": "Order = 2, Degree = 3",
          "hi": "कोटि = 2, घात = 3"
        },
        {
          "en": "Order = 2, Degree = 2",
          "hi": "कोटि = 2, घात = 2"
        },
        {
          "en": "Order = 3, Degree = 2",
          "hi": "कोटि = 3, घात = 2"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q171",
      "difficulty": "Easy",
      "topic": "Separable ODE",
      "subtopic": "Initial Value Evaluation",
      "question": {
        "en": "If dy/dx = 4x^1 with y(0) = 6 for an initial-value differential system, find y(1).",
        "hi": "एक प्रारंभिक-मान अवकल निकाय के लिए यदि dy/dx = 4x^1 तथा y(0) = 6 है, तो y(1) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "10",
          "hi": "10"
        },
        {
          "en": "8",
          "hi": "8"
        },
        {
          "en": "2",
          "hi": "2"
        },
        {
          "en": "6",
          "hi": "6"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q172",
      "difficulty": "Medium",
      "topic": "Linear First-Order ODE",
      "subtopic": "Power-Law Integrating Factor",
      "question": {
        "en": "Find the integrating factor (for x > 0) of dy/dx + (5/x)y = x^3 for an initial-value differential system.",
        "hi": "एक प्रारंभिक-मान अवकल निकाय के लिए (x > 0 के लिए) अवकल समीकरण dy/dx + (5/x)y = x^3 का समाकलन गुणक ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "x^5",
          "hi": "x^5"
        },
        {
          "en": "e^(x^5)",
          "hi": "e^(x^5)"
        },
        {
          "en": "5x",
          "hi": "5x"
        },
        {
          "en": "x^(−5)",
          "hi": "x^(−5)"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q173",
      "difficulty": "Medium",
      "topic": "Growth & Decay",
      "subtopic": "First-Order Exponential Law",
      "question": {
        "en": "A quantity satisfies dy/dt = ky for an initial-value differential system with y(0) = 40 and y(2) = 200. Find y(4).",
        "hi": "एक प्रारंभिक-मान अवकल निकाय के लिए कोई राशि dy/dt = ky का पालन करती है जहाँ y(0) = 40 और y(2) = 200 है। y(4) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "400",
          "hi": "400"
        },
        {
          "en": "1000",
          "hi": "1000"
        },
        {
          "en": "5000",
          "hi": "5000"
        },
        {
          "en": "1040",
          "hi": "1040"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q174",
      "difficulty": "Medium",
      "topic": "Exact ODEs",
      "subtopic": "Exactness Parameter",
      "question": {
        "en": "For what value of k is (2x + 34y)dx + (kx + 3y²)dy = 0 an exact differential equation for an initial-value differential system?",
        "hi": "एक प्रारंभिक-मान अवकल निकाय के लिए k के किस मान के लिए (2x + 34y)dx + (kx + 3y²)dy = 0 एक यथार्थ अवकल समीकरण होगा?"
      },
      "options": [
        {
          "en": "-34",
          "hi": "-34"
        },
        {
          "en": "36",
          "hi": "36"
        },
        {
          "en": "0",
          "hi": "0"
        },
        {
          "en": "34",
          "hi": "34"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q175",
      "difficulty": "Easy",
      "topic": "Formation of ODEs",
      "subtopic": "Order from Curve Family",
      "question": {
        "en": "What is the order of the ODE formed by eliminating 5 independent arbitrary constants from y = ∑_{j=1}^{5} C_j e^(jx) for an initial-value differential system?",
        "hi": "एक प्रारंभिक-मान अवकल निकाय के लिए y = ∑_{j=1}^{5} C_j e^(jx) से 5 स्वतंत्र स्वेच्छ अचरों को विलोपित करने पर बने अवकल समीकरण की कोटि क्या होगी?"
      },
      "options": [
        {
          "en": "6",
          "hi": "6"
        },
        {
          "en": "4",
          "hi": "4"
        },
        {
          "en": "10",
          "hi": "10"
        },
        {
          "en": "5",
          "hi": "5"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q176",
      "difficulty": "Hard",
      "topic": "Orthogonal Trajectories",
      "subtopic": "Power-Law Family",
      "question": {
        "en": "Determine the orthogonal trajectories of the family of curves y = c·x^5 for an initial-value differential system.",
        "hi": "एक प्रारंभिक-मान अवकल निकाय के लिए वक्र कुल y = c·x^5 के लंबकोणीय संछेदी (orthogonal trajectories) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "5x² + y² = C",
          "hi": "5x² + y² = C"
        },
        {
          "en": "x² − 5y² = C",
          "hi": "x² − 5y² = C"
        },
        {
          "en": "x² + 5y² = C",
          "hi": "x² + 5y² = C"
        },
        {
          "en": "y = C x^(−5)",
          "hi": "y = C x^(−5)"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q177",
      "difficulty": "Pro Max",
      "topic": "Linear First-Order ODE",
      "subtopic": "Exact Product-Rule IVP",
      "question": {
        "en": "Given x(dy/dx) + y = 3x² with y(1) = 3 for an initial-value differential system, compute y(2).",
        "hi": "एक प्रारंभिक-मान अवकल निकाय के लिए यदि x(dy/dx) + y = 3x² और y(1) = 3 है, तो y(2) का मान ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "5",
          "hi": "5"
        },
        {
          "en": "6",
          "hi": "6"
        },
        {
          "en": "3",
          "hi": "3"
        },
        {
          "en": "8",
          "hi": "8"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q178",
      "difficulty": "Easy",
      "topic": "Order and Degree",
      "subtopic": "Polynomial ODE Classification",
      "question": {
        "en": "State the order and degree of (d^3y/dx^3)^2 + 3(dy/dx)^4 + y = 0 within a symmetric algebraic identity.",
        "hi": "एक सममित बीजगणितीय सर्वसमिका में अवकल समीकरण (d^3y/dx^3)^2 + 3(dy/dx)^4 + y = 0 की कोटि और घात बताइए।"
      },
      "options": [
        {
          "en": "Order = 2, Degree = 3",
          "hi": "कोटि = 2, घात = 3"
        },
        {
          "en": "Order = 3, Degree = 3",
          "hi": "कोटि = 3, घात = 3"
        },
        {
          "en": "Order = 3, Degree = 2",
          "hi": "कोटि = 3, घात = 2"
        },
        {
          "en": "Order = 4, Degree = 2",
          "hi": "कोटि = 4, घात = 2"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q179",
      "difficulty": "Easy",
      "topic": "Order and Degree",
      "subtopic": "Non-Polynomial ODE",
      "question": {
        "en": "Determine the order and degree of 3(dy/dx) + sin(dy/dx) = 21 within a symmetric algebraic identity.",
        "hi": "एक सममित बीजगणितीय सर्वसमिका में अवकल समीकरण 3(dy/dx) + sin(dy/dx) = 21 की कोटि और घात ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "Order = 1, Degree = 1",
          "hi": "कोटि = 1, घात = 1"
        },
        {
          "en": "Order = 1, Degree = Not defined",
          "hi": "कोटि = 1, घात = अपरिभाषित"
        },
        {
          "en": "Order = 1, Degree = 3",
          "hi": "कोटि = 1, घात = 3"
        },
        {
          "en": "Order = 2, Degree = Not defined",
          "hi": "कोटि = 2, घात = अपरिभाषित"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q180",
      "difficulty": "Easy",
      "topic": "Separable ODE",
      "subtopic": "Initial Value Evaluation",
      "question": {
        "en": "If dy/dx = 6x^1 with y(0) = 3 within a symmetric algebraic identity, find y(1).",
        "hi": "एक सममित बीजगणितीय सर्वसमिका में यदि dy/dx = 6x^1 तथा y(0) = 3 है, तो y(1) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "9",
          "hi": "9"
        },
        {
          "en": "6",
          "hi": "6"
        },
        {
          "en": "3",
          "hi": "3"
        },
        {
          "en": "8",
          "hi": "8"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q181",
      "difficulty": "Medium",
      "topic": "Linear First-Order ODE",
      "subtopic": "Power-Law Integrating Factor",
      "question": {
        "en": "Find the integrating factor (for x > 0) of dy/dx + (6/x)y = x^3 within a symmetric algebraic identity.",
        "hi": "एक सममित बीजगणितीय सर्वसमिका में (x > 0 के लिए) अवकल समीकरण dy/dx + (6/x)y = x^3 का समाकलन गुणक ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "x^6",
          "hi": "x^6"
        },
        {
          "en": "e^(x^6)",
          "hi": "e^(x^6)"
        },
        {
          "en": "6x",
          "hi": "6x"
        },
        {
          "en": "x^(−6)",
          "hi": "x^(−6)"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q182",
      "difficulty": "Easy",
      "topic": "Linear First-Order ODE",
      "subtopic": "Constant-Coefficient IF",
      "question": {
        "en": "What is the integrating factor of dy/dx + 4y = e^(3x) within a symmetric algebraic identity?",
        "hi": "एक सममित बीजगणितीय सर्वसमिका में अवकल समीकरण dy/dx + 4y = e^(3x) का समाकलन गुणक क्या है?"
      },
      "options": [
        {
          "en": "e^(4x)",
          "hi": "e^(4x)"
        },
        {
          "en": "e^(−4x)",
          "hi": "e^(−4x)"
        },
        {
          "en": "e^(3x)",
          "hi": "e^(3x)"
        },
        {
          "en": "4e^x",
          "hi": "4e^x"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q183",
      "difficulty": "Medium",
      "topic": "Growth & Decay",
      "subtopic": "First-Order Exponential Law",
      "question": {
        "en": "A quantity satisfies dy/dt = ky within a symmetric algebraic identity with y(0) = 50 and y(2) = 100. Find y(4).",
        "hi": "एक सममित बीजगणितीय सर्वसमिका में कोई राशि dy/dt = ky का पालन करती है जहाँ y(0) = 50 और y(2) = 100 है। y(4) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "400",
          "hi": "400"
        },
        {
          "en": "200",
          "hi": "200"
        },
        {
          "en": "250",
          "hi": "250"
        },
        {
          "en": "100",
          "hi": "100"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q184",
      "difficulty": "Medium",
      "topic": "Exact ODEs",
      "subtopic": "Exactness Parameter",
      "question": {
        "en": "For what value of k is (2x + 36y)dx + (kx + 3y²)dy = 0 an exact differential equation within a symmetric algebraic identity?",
        "hi": "एक सममित बीजगणितीय सर्वसमिका में k के किस मान के लिए (2x + 36y)dx + (kx + 3y²)dy = 0 एक यथार्थ अवकल समीकरण होगा?"
      },
      "options": [
        {
          "en": "36",
          "hi": "36"
        },
        {
          "en": "-36",
          "hi": "-36"
        },
        {
          "en": "38",
          "hi": "38"
        },
        {
          "en": "0",
          "hi": "0"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q185",
      "difficulty": "Easy",
      "topic": "Formation of ODEs",
      "subtopic": "Order from Curve Family",
      "question": {
        "en": "What is the order of the ODE formed by eliminating 2 independent arbitrary constants from y = ∑_{j=1}^{2} C_j e^(jx) within a symmetric algebraic identity?",
        "hi": "एक सममित बीजगणितीय सर्वसमिका में y = ∑_{j=1}^{2} C_j e^(jx) से 2 स्वतंत्र स्वेच्छ अचरों को विलोपित करने पर बने अवकल समीकरण की कोटि क्या होगी?"
      },
      "options": [
        {
          "en": "3",
          "hi": "3"
        },
        {
          "en": "1",
          "hi": "1"
        },
        {
          "en": "4",
          "hi": "4"
        },
        {
          "en": "2",
          "hi": "2"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q186",
      "difficulty": "Hard",
      "topic": "Orthogonal Trajectories",
      "subtopic": "Power-Law Family",
      "question": {
        "en": "Determine the orthogonal trajectories of the family of curves y = c·x^6 within a symmetric algebraic identity.",
        "hi": "एक सममित बीजगणितीय सर्वसमिका में वक्र कुल y = c·x^6 के लंबकोणीय संछेदी (orthogonal trajectories) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "6x² + y² = C",
          "hi": "6x² + y² = C"
        },
        {
          "en": "x² + 6y² = C",
          "hi": "x² + 6y² = C"
        },
        {
          "en": "x² − 6y² = C",
          "hi": "x² − 6y² = C"
        },
        {
          "en": "y = C x^(−6)",
          "hi": "y = C x^(−6)"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q187",
      "difficulty": "Hard",
      "topic": "Homogeneous ODE",
      "subtopic": "Logarithmic Solution Evaluation",
      "question": {
        "en": "Solve dy/dx = (x + y)/x with y(1) = 1 within a symmetric algebraic identity, and find y(e).",
        "hi": "एक सममित बीजगणितीय सर्वसमिका में y(1) = 1 के साथ dy/dx = (x + y)/x को हल करके y(e) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "1e",
          "hi": "1e"
        },
        {
          "en": "3e",
          "hi": "3e"
        },
        {
          "en": "1",
          "hi": "1"
        },
        {
          "en": "2e",
          "hi": "2e"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q188",
      "difficulty": "Pro Max",
      "topic": "Linear First-Order ODE",
      "subtopic": "Exact Product-Rule IVP",
      "question": {
        "en": "Given x(dy/dx) + y = 6x² with y(1) = 4 within a symmetric algebraic identity, compute y(2).",
        "hi": "एक सममित बीजगणितीय सर्वसमिका में यदि x(dy/dx) + y = 6x² और y(1) = 4 है, तो y(2) का मान ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "10",
          "hi": "10"
        },
        {
          "en": "5",
          "hi": "5"
        },
        {
          "en": "12",
          "hi": "12"
        },
        {
          "en": "9",
          "hi": "9"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q189",
      "difficulty": "Easy",
      "topic": "Order and Degree",
      "subtopic": "Polynomial ODE Classification",
      "question": {
        "en": "State the order and degree of (d^4y/dx^4)^2 + 3(dy/dx)^4 + y = 0 during a quantitative reasoning drill.",
        "hi": "एक मात्रात्मक तर्क अभ्यास के दौरान अवकल समीकरण (d^4y/dx^4)^2 + 3(dy/dx)^4 + y = 0 की कोटि और घात बताइए।"
      },
      "options": [
        {
          "en": "Order = 4, Degree = 2",
          "hi": "कोटि = 4, घात = 2"
        },
        {
          "en": "Order = 2, Degree = 4",
          "hi": "कोटि = 2, घात = 4"
        },
        {
          "en": "Order = 4, Degree = 3",
          "hi": "कोटि = 4, घात = 3"
        },
        {
          "en": "Order = 5, Degree = 2",
          "hi": "कोटि = 5, घात = 2"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q190",
      "difficulty": "Easy",
      "topic": "Order and Degree",
      "subtopic": "Non-Polynomial ODE",
      "question": {
        "en": "Determine the order and degree of 4(dy/dx) + cos(d²y/dx²) = 22 during a quantitative reasoning drill.",
        "hi": "एक मात्रात्मक तर्क अभ्यास के दौरान अवकल समीकरण 4(dy/dx) + cos(d²y/dx²) = 22 की कोटि और घात ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "Order = 2, Degree = Not defined",
          "hi": "कोटि = 2, घात = अपरिभाषित"
        },
        {
          "en": "Order = 2, Degree = 1",
          "hi": "कोटि = 2, घात = 1"
        },
        {
          "en": "Order = 2, Degree = 4",
          "hi": "कोटि = 2, घात = 4"
        },
        {
          "en": "Order = 3, Degree = Not defined",
          "hi": "कोटि = 3, घात = अपरिभाषित"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q191",
      "difficulty": "Easy",
      "topic": "Separable ODE",
      "subtopic": "Initial Value Evaluation",
      "question": {
        "en": "If dy/dx = 8x^1 with y(0) = 4 during a quantitative reasoning drill, find y(1).",
        "hi": "एक मात्रात्मक तर्क अभ्यास के दौरान यदि dy/dx = 8x^1 तथा y(0) = 4 है, तो y(1) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "12",
          "hi": "12"
        },
        {
          "en": "4",
          "hi": "4"
        },
        {
          "en": "10",
          "hi": "10"
        },
        {
          "en": "8",
          "hi": "8"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q192",
      "difficulty": "Medium",
      "topic": "Linear First-Order ODE",
      "subtopic": "Power-Law Integrating Factor",
      "question": {
        "en": "Find the integrating factor (for x > 0) of dy/dx + (7/x)y = x^3 during a quantitative reasoning drill.",
        "hi": "एक मात्रात्मक तर्क अभ्यास के दौरान (x > 0 के लिए) अवकल समीकरण dy/dx + (7/x)y = x^3 का समाकलन गुणक ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "e^(x^7)",
          "hi": "e^(x^7)"
        },
        {
          "en": "x^7",
          "hi": "x^7"
        },
        {
          "en": "7x",
          "hi": "7x"
        },
        {
          "en": "x^(−7)",
          "hi": "x^(−7)"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q193",
      "difficulty": "Easy",
      "topic": "Linear First-Order ODE",
      "subtopic": "Constant-Coefficient IF",
      "question": {
        "en": "What is the integrating factor of dy/dx + 5y = e^(3x) during a quantitative reasoning drill?",
        "hi": "एक मात्रात्मक तर्क अभ्यास के दौरान अवकल समीकरण dy/dx + 5y = e^(3x) का समाकलन गुणक क्या है?"
      },
      "options": [
        {
          "en": "e^(−5x)",
          "hi": "e^(−5x)"
        },
        {
          "en": "e^(5x)",
          "hi": "e^(5x)"
        },
        {
          "en": "e^(3x)",
          "hi": "e^(3x)"
        },
        {
          "en": "5e^x",
          "hi": "5e^x"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q194",
      "difficulty": "Medium",
      "topic": "Growth & Decay",
      "subtopic": "First-Order Exponential Law",
      "question": {
        "en": "A quantity satisfies dy/dt = ky during a quantitative reasoning drill with y(0) = 60 and y(2) = 180. Find y(4).",
        "hi": "एक मात्रात्मक तर्क अभ्यास के दौरान कोई राशि dy/dt = ky का पालन करती है जहाँ y(0) = 60 और y(2) = 180 है। y(4) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "360",
          "hi": "360"
        },
        {
          "en": "1620",
          "hi": "1620"
        },
        {
          "en": "540",
          "hi": "540"
        },
        {
          "en": "600",
          "hi": "600"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q195",
      "difficulty": "Medium",
      "topic": "Exact ODEs",
      "subtopic": "Exactness Parameter",
      "question": {
        "en": "For what value of k is (2x + 38y)dx + (kx + 3y²)dy = 0 an exact differential equation during a quantitative reasoning drill?",
        "hi": "एक मात्रात्मक तर्क अभ्यास के दौरान k के किस मान के लिए (2x + 38y)dx + (kx + 3y²)dy = 0 एक यथार्थ अवकल समीकरण होगा?"
      },
      "options": [
        {
          "en": "-38",
          "hi": "-38"
        },
        {
          "en": "40",
          "hi": "40"
        },
        {
          "en": "0",
          "hi": "0"
        },
        {
          "en": "38",
          "hi": "38"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q196",
      "difficulty": "Easy",
      "topic": "Formation of ODEs",
      "subtopic": "Order from Curve Family",
      "question": {
        "en": "What is the order of the ODE formed by eliminating 3 independent arbitrary constants from y = ∑_{j=1}^{3} C_j e^(jx) during a quantitative reasoning drill?",
        "hi": "एक मात्रात्मक तर्क अभ्यास के दौरान y = ∑_{j=1}^{3} C_j e^(jx) से 3 स्वतंत्र स्वेच्छ अचरों को विलोपित करने पर बने अवकल समीकरण की कोटि क्या होगी?"
      },
      "options": [
        {
          "en": "4",
          "hi": "4"
        },
        {
          "en": "2",
          "hi": "2"
        },
        {
          "en": "6",
          "hi": "6"
        },
        {
          "en": "3",
          "hi": "3"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q197",
      "difficulty": "Hard",
      "topic": "Orthogonal Trajectories",
      "subtopic": "Power-Law Family",
      "question": {
        "en": "Determine the orthogonal trajectories of the family of curves y = c·x^7 during a quantitative reasoning drill.",
        "hi": "एक मात्रात्मक तर्क अभ्यास के दौरान वक्र कुल y = c·x^7 के लंबकोणीय संछेदी (orthogonal trajectories) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "x² + 7y² = C",
          "hi": "x² + 7y² = C"
        },
        {
          "en": "7x² + y² = C",
          "hi": "7x² + y² = C"
        },
        {
          "en": "x² − 7y² = C",
          "hi": "x² − 7y² = C"
        },
        {
          "en": "y = C x^(−7)",
          "hi": "y = C x^(−7)"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q198",
      "difficulty": "Hard",
      "topic": "Homogeneous ODE",
      "subtopic": "Logarithmic Solution Evaluation",
      "question": {
        "en": "Solve dy/dx = (x + y)/x with y(1) = 2 during a quantitative reasoning drill, and find y(e).",
        "hi": "एक मात्रात्मक तर्क अभ्यास के दौरान y(1) = 2 के साथ dy/dx = (x + y)/x को हल करके y(e) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "2e",
          "hi": "2e"
        },
        {
          "en": "4e",
          "hi": "4e"
        },
        {
          "en": "2",
          "hi": "2"
        },
        {
          "en": "3e",
          "hi": "3e"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q199",
      "difficulty": "Pro Max",
      "topic": "Linear First-Order ODE",
      "subtopic": "Exact Product-Rule IVP",
      "question": {
        "en": "Given x(dy/dx) + y = 9x² with y(1) = 5 during a quantitative reasoning drill, compute y(2).",
        "hi": "एक मात्रात्मक तर्क अभ्यास के दौरान यदि x(dy/dx) + y = 9x² और y(1) = 5 है, तो y(2) का मान ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "14",
          "hi": "14"
        },
        {
          "en": "7",
          "hi": "7"
        },
        {
          "en": "16",
          "hi": "16"
        },
        {
          "en": "13",
          "hi": "13"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q200",
      "difficulty": "Easy",
      "topic": "Order and Degree",
      "subtopic": "Polynomial ODE Classification",
      "question": {
        "en": "State the order and degree of (d^2y/dx^2)^3 + 3(dy/dx)^5 + y = 0 in an Euclidean plane construction.",
        "hi": "एक यूक्लिडीय समतल रचना में अवकल समीकरण (d^2y/dx^2)^3 + 3(dy/dx)^5 + y = 0 की कोटि और घात बताइए।"
      },
      "options": [
        {
          "en": "Order = 2, Degree = 3",
          "hi": "कोटि = 2, घात = 3"
        },
        {
          "en": "Order = 3, Degree = 2",
          "hi": "कोटि = 3, घात = 2"
        },
        {
          "en": "Order = 2, Degree = 4",
          "hi": "कोटि = 2, घात = 4"
        },
        {
          "en": "Order = 3, Degree = 3",
          "hi": "कोटि = 3, घात = 3"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q201",
      "difficulty": "Easy",
      "topic": "Separable ODE",
      "subtopic": "Initial Value Evaluation",
      "question": {
        "en": "If dy/dx = 10x^1 with y(0) = 5 in an Euclidean plane construction, find y(1).",
        "hi": "एक यूक्लिडीय समतल रचना में यदि dy/dx = 10x^1 तथा y(0) = 5 है, तो y(1) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "15",
          "hi": "15"
        },
        {
          "en": "5",
          "hi": "5"
        },
        {
          "en": "12",
          "hi": "12"
        },
        {
          "en": "10",
          "hi": "10"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q202",
      "difficulty": "Medium",
      "topic": "Linear First-Order ODE",
      "subtopic": "Power-Law Integrating Factor",
      "question": {
        "en": "Find the integrating factor (for x > 0) of dy/dx + (2/x)y = x^4 in an Euclidean plane construction.",
        "hi": "एक यूक्लिडीय समतल रचना में (x > 0 के लिए) अवकल समीकरण dy/dx + (2/x)y = x^4 का समाकलन गुणक ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "e^(x^2)",
          "hi": "e^(x^2)"
        },
        {
          "en": "2x",
          "hi": "2x"
        },
        {
          "en": "x^(−2)",
          "hi": "x^(−2)"
        },
        {
          "en": "x^2",
          "hi": "x^2"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q203",
      "difficulty": "Easy",
      "topic": "Linear First-Order ODE",
      "subtopic": "Constant-Coefficient IF",
      "question": {
        "en": "What is the integrating factor of dy/dx + 6y = e^(3x) in an Euclidean plane construction?",
        "hi": "एक यूक्लिडीय समतल रचना में अवकल समीकरण dy/dx + 6y = e^(3x) का समाकलन गुणक क्या है?"
      },
      "options": [
        {
          "en": "e^(−6x)",
          "hi": "e^(−6x)"
        },
        {
          "en": "e^(6x)",
          "hi": "e^(6x)"
        },
        {
          "en": "e^(3x)",
          "hi": "e^(3x)"
        },
        {
          "en": "6e^x",
          "hi": "6e^x"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q204",
      "difficulty": "Medium",
      "topic": "Growth & Decay",
      "subtopic": "First-Order Exponential Law",
      "question": {
        "en": "A quantity satisfies dy/dt = ky in an Euclidean plane construction with y(0) = 10 and y(2) = 40. Find y(4).",
        "hi": "एक यूक्लिडीय समतल रचना में कोई राशि dy/dt = ky का पालन करती है जहाँ y(0) = 10 और y(2) = 40 है। y(4) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "160",
          "hi": "160"
        },
        {
          "en": "80",
          "hi": "80"
        },
        {
          "en": "640",
          "hi": "640"
        },
        {
          "en": "170",
          "hi": "170"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q205",
      "difficulty": "Medium",
      "topic": "Exact ODEs",
      "subtopic": "Exactness Parameter",
      "question": {
        "en": "For what value of k is (2x + 40y)dx + (kx + 3y²)dy = 0 an exact differential equation in an Euclidean plane construction?",
        "hi": "एक यूक्लिडीय समतल रचना में k के किस मान के लिए (2x + 40y)dx + (kx + 3y²)dy = 0 एक यथार्थ अवकल समीकरण होगा?"
      },
      "options": [
        {
          "en": "40",
          "hi": "40"
        },
        {
          "en": "-40",
          "hi": "-40"
        },
        {
          "en": "42",
          "hi": "42"
        },
        {
          "en": "0",
          "hi": "0"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q206",
      "difficulty": "Easy",
      "topic": "Formation of ODEs",
      "subtopic": "Order from Curve Family",
      "question": {
        "en": "What is the order of the ODE formed by eliminating 4 independent arbitrary constants from y = ∑_{j=1}^{4} C_j e^(jx) in an Euclidean plane construction?",
        "hi": "एक यूक्लिडीय समतल रचना में y = ∑_{j=1}^{4} C_j e^(jx) से 4 स्वतंत्र स्वेच्छ अचरों को विलोपित करने पर बने अवकल समीकरण की कोटि क्या होगी?"
      },
      "options": [
        {
          "en": "4",
          "hi": "4"
        },
        {
          "en": "5",
          "hi": "5"
        },
        {
          "en": "3",
          "hi": "3"
        },
        {
          "en": "8",
          "hi": "8"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q207",
      "difficulty": "Hard",
      "topic": "Orthogonal Trajectories",
      "subtopic": "Power-Law Family",
      "question": {
        "en": "Determine the orthogonal trajectories of the family of curves y = c·x^2 in an Euclidean plane construction.",
        "hi": "एक यूक्लिडीय समतल रचना में वक्र कुल y = c·x^2 के लंबकोणीय संछेदी (orthogonal trajectories) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "x² + 2y² = C",
          "hi": "x² + 2y² = C"
        },
        {
          "en": "2x² + y² = C",
          "hi": "2x² + y² = C"
        },
        {
          "en": "x² − 2y² = C",
          "hi": "x² − 2y² = C"
        },
        {
          "en": "y = C x^(−2)",
          "hi": "y = C x^(−2)"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q208",
      "difficulty": "Hard",
      "topic": "Homogeneous ODE",
      "subtopic": "Logarithmic Solution Evaluation",
      "question": {
        "en": "Solve dy/dx = (x + y)/x with y(1) = 3 in an Euclidean plane construction, and find y(e).",
        "hi": "एक यूक्लिडीय समतल रचना में y(1) = 3 के साथ dy/dx = (x + y)/x को हल करके y(e) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "3e",
          "hi": "3e"
        },
        {
          "en": "5e",
          "hi": "5e"
        },
        {
          "en": "3",
          "hi": "3"
        },
        {
          "en": "4e",
          "hi": "4e"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q209",
      "difficulty": "Pro Max",
      "topic": "Linear First-Order ODE",
      "subtopic": "Exact Product-Rule IVP",
      "question": {
        "en": "Given x(dy/dx) + y = 12x² with y(1) = 6 in an Euclidean plane construction, compute y(2).",
        "hi": "एक यूक्लिडीय समतल रचना में यदि x(dy/dx) + y = 12x² और y(1) = 6 है, तो y(2) का मान ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "18",
          "hi": "18"
        },
        {
          "en": "9",
          "hi": "9"
        },
        {
          "en": "20",
          "hi": "20"
        },
        {
          "en": "17",
          "hi": "17"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q210",
      "difficulty": "Easy",
      "topic": "Order and Degree",
      "subtopic": "Polynomial ODE Classification",
      "question": {
        "en": "State the order and degree of (d^3y/dx^3)^3 + 3(dy/dx)^5 + y = 0 for a stochastic trial evaluation.",
        "hi": "एक यादृच्छिक परीक्षण मूल्यांकन में अवकल समीकरण (d^3y/dx^3)^3 + 3(dy/dx)^5 + y = 0 की कोटि और घात बताइए।"
      },
      "options": [
        {
          "en": "Order = 3, Degree = 5",
          "hi": "कोटि = 3, घात = 5"
        },
        {
          "en": "Order = 3, Degree = 3",
          "hi": "कोटि = 3, घात = 3"
        },
        {
          "en": "Order = 3, Degree = 4",
          "hi": "कोटि = 3, घात = 4"
        },
        {
          "en": "Order = 4, Degree = 3",
          "hi": "कोटि = 4, घात = 3"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q211",
      "difficulty": "Easy",
      "topic": "Separable ODE",
      "subtopic": "Initial Value Evaluation",
      "question": {
        "en": "If dy/dx = 12x^1 with y(0) = 6 for a stochastic trial evaluation, find y(1).",
        "hi": "एक यादृच्छिक परीक्षण मूल्यांकन में यदि dy/dx = 12x^1 तथा y(0) = 6 है, तो y(1) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "12",
          "hi": "12"
        },
        {
          "en": "18",
          "hi": "18"
        },
        {
          "en": "6",
          "hi": "6"
        },
        {
          "en": "14",
          "hi": "14"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q212",
      "difficulty": "Medium",
      "topic": "Linear First-Order ODE",
      "subtopic": "Power-Law Integrating Factor",
      "question": {
        "en": "Find the integrating factor (for x > 0) of dy/dx + (3/x)y = x^4 for a stochastic trial evaluation.",
        "hi": "एक यादृच्छिक परीक्षण मूल्यांकन में (x > 0 के लिए) अवकल समीकरण dy/dx + (3/x)y = x^4 का समाकलन गुणक ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "e^(x^3)",
          "hi": "e^(x^3)"
        },
        {
          "en": "3x",
          "hi": "3x"
        },
        {
          "en": "x^(−3)",
          "hi": "x^(−3)"
        },
        {
          "en": "x^3",
          "hi": "x^3"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q213",
      "difficulty": "Medium",
      "topic": "Growth & Decay",
      "subtopic": "First-Order Exponential Law",
      "question": {
        "en": "A quantity satisfies dy/dt = ky for a stochastic trial evaluation with y(0) = 20 and y(2) = 100. Find y(4).",
        "hi": "एक यादृच्छिक परीक्षण मूल्यांकन में कोई राशि dy/dt = ky का पालन करती है जहाँ y(0) = 20 और y(2) = 100 है। y(4) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "500",
          "hi": "500"
        },
        {
          "en": "200",
          "hi": "200"
        },
        {
          "en": "2500",
          "hi": "2500"
        },
        {
          "en": "520",
          "hi": "520"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q214",
      "difficulty": "Medium",
      "topic": "Exact ODEs",
      "subtopic": "Exactness Parameter",
      "question": {
        "en": "For what value of k is (2x + 42y)dx + (kx + 3y²)dy = 0 an exact differential equation for a stochastic trial evaluation?",
        "hi": "एक यादृच्छिक परीक्षण मूल्यांकन में k के किस मान के लिए (2x + 42y)dx + (kx + 3y²)dy = 0 एक यथार्थ अवकल समीकरण होगा?"
      },
      "options": [
        {
          "en": "42",
          "hi": "42"
        },
        {
          "en": "-42",
          "hi": "-42"
        },
        {
          "en": "44",
          "hi": "44"
        },
        {
          "en": "0",
          "hi": "0"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q215",
      "difficulty": "Easy",
      "topic": "Formation of ODEs",
      "subtopic": "Order from Curve Family",
      "question": {
        "en": "What is the order of the ODE formed by eliminating 5 independent arbitrary constants from y = ∑_{j=1}^{5} C_j e^(jx) for a stochastic trial evaluation?",
        "hi": "एक यादृच्छिक परीक्षण मूल्यांकन में y = ∑_{j=1}^{5} C_j e^(jx) से 5 स्वतंत्र स्वेच्छ अचरों को विलोपित करने पर बने अवकल समीकरण की कोटि क्या होगी?"
      },
      "options": [
        {
          "en": "6",
          "hi": "6"
        },
        {
          "en": "5",
          "hi": "5"
        },
        {
          "en": "4",
          "hi": "4"
        },
        {
          "en": "10",
          "hi": "10"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q216",
      "difficulty": "Hard",
      "topic": "Orthogonal Trajectories",
      "subtopic": "Power-Law Family",
      "question": {
        "en": "Determine the orthogonal trajectories of the family of curves y = c·x^3 for a stochastic trial evaluation.",
        "hi": "एक यादृच्छिक परीक्षण मूल्यांकन में वक्र कुल y = c·x^3 के लंबकोणीय संछेदी (orthogonal trajectories) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "3x² + y² = C",
          "hi": "3x² + y² = C"
        },
        {
          "en": "x² − 3y² = C",
          "hi": "x² − 3y² = C"
        },
        {
          "en": "y = C x^(−3)",
          "hi": "y = C x^(−3)"
        },
        {
          "en": "x² + 3y² = C",
          "hi": "x² + 3y² = C"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q217",
      "difficulty": "Hard",
      "topic": "Homogeneous ODE",
      "subtopic": "Logarithmic Solution Evaluation",
      "question": {
        "en": "Solve dy/dx = (x + y)/x with y(1) = 4 for a stochastic trial evaluation, and find y(e).",
        "hi": "एक यादृच्छिक परीक्षण मूल्यांकन में y(1) = 4 के साथ dy/dx = (x + y)/x को हल करके y(e) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "4e",
          "hi": "4e"
        },
        {
          "en": "6e",
          "hi": "6e"
        },
        {
          "en": "4",
          "hi": "4"
        },
        {
          "en": "5e",
          "hi": "5e"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q218",
      "difficulty": "Pro Max",
      "topic": "Linear First-Order ODE",
      "subtopic": "Exact Product-Rule IVP",
      "question": {
        "en": "Given x(dy/dx) + y = 15x² with y(1) = 7 for a stochastic trial evaluation, compute y(2).",
        "hi": "एक यादृच्छिक परीक्षण मूल्यांकन में यदि x(dy/dx) + y = 15x² और y(1) = 7 है, तो y(2) का मान ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "22",
          "hi": "22"
        },
        {
          "en": "11",
          "hi": "11"
        },
        {
          "en": "24",
          "hi": "24"
        },
        {
          "en": "21",
          "hi": "21"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q219",
      "difficulty": "Easy",
      "topic": "Order and Degree",
      "subtopic": "Polynomial ODE Classification",
      "question": {
        "en": "State the order and degree of (d^4y/dx^4)^3 + 3(dy/dx)^5 + y = 0 within a finite series summation.",
        "hi": "एक परिमित श्रेणी योगफल में अवकल समीकरण (d^4y/dx^4)^3 + 3(dy/dx)^5 + y = 0 की कोटि और घात बताइए।"
      },
      "options": [
        {
          "en": "Order = 3, Degree = 4",
          "hi": "कोटि = 3, घात = 4"
        },
        {
          "en": "Order = 4, Degree = 3",
          "hi": "कोटि = 4, घात = 3"
        },
        {
          "en": "Order = 4, Degree = 4",
          "hi": "कोटि = 4, घात = 4"
        },
        {
          "en": "Order = 5, Degree = 3",
          "hi": "कोटि = 5, घात = 3"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q220",
      "difficulty": "Easy",
      "topic": "Order and Degree",
      "subtopic": "Non-Polynomial ODE",
      "question": {
        "en": "Determine the order and degree of 2(dy/dx) + sin(dy/dx) = 25 within a finite series summation.",
        "hi": "एक परिमित श्रेणी योगफल में अवकल समीकरण 2(dy/dx) + sin(dy/dx) = 25 की कोटि और घात ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "Order = 1, Degree = 1",
          "hi": "कोटि = 1, घात = 1"
        },
        {
          "en": "Order = 1, Degree = 2",
          "hi": "कोटि = 1, घात = 2"
        },
        {
          "en": "Order = 2, Degree = Not defined",
          "hi": "कोटि = 2, घात = अपरिभाषित"
        },
        {
          "en": "Order = 1, Degree = Not defined",
          "hi": "कोटि = 1, घात = अपरिभाषित"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q221",
      "difficulty": "Easy",
      "topic": "Separable ODE",
      "subtopic": "Initial Value Evaluation",
      "question": {
        "en": "If dy/dx = 6x^2 with y(0) = 3 within a finite series summation, find y(1).",
        "hi": "एक परिमित श्रेणी योगफल में यदि dy/dx = 6x^2 तथा y(0) = 3 है, तो y(1) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "5",
          "hi": "5"
        },
        {
          "en": "9",
          "hi": "9"
        },
        {
          "en": "2",
          "hi": "2"
        },
        {
          "en": "7",
          "hi": "7"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q222",
      "difficulty": "Medium",
      "topic": "Linear First-Order ODE",
      "subtopic": "Power-Law Integrating Factor",
      "question": {
        "en": "Find the integrating factor (for x > 0) of dy/dx + (4/x)y = x^4 within a finite series summation.",
        "hi": "एक परिमित श्रेणी योगफल में (x > 0 के लिए) अवकल समीकरण dy/dx + (4/x)y = x^4 का समाकलन गुणक ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "e^(x^4)",
          "hi": "e^(x^4)"
        },
        {
          "en": "4x",
          "hi": "4x"
        },
        {
          "en": "x^(−4)",
          "hi": "x^(−4)"
        },
        {
          "en": "x^4",
          "hi": "x^4"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q223",
      "difficulty": "Easy",
      "topic": "Linear First-Order ODE",
      "subtopic": "Constant-Coefficient IF",
      "question": {
        "en": "What is the integrating factor of dy/dx + 8y = e^(3x) within a finite series summation?",
        "hi": "एक परिमित श्रेणी योगफल में अवकल समीकरण dy/dx + 8y = e^(3x) का समाकलन गुणक क्या है?"
      },
      "options": [
        {
          "en": "e^(−8x)",
          "hi": "e^(−8x)"
        },
        {
          "en": "e^(3x)",
          "hi": "e^(3x)"
        },
        {
          "en": "e^(8x)",
          "hi": "e^(8x)"
        },
        {
          "en": "8e^x",
          "hi": "8e^x"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q224",
      "difficulty": "Medium",
      "topic": "Growth & Decay",
      "subtopic": "First-Order Exponential Law",
      "question": {
        "en": "A quantity satisfies dy/dt = ky within a finite series summation with y(0) = 30 and y(2) = 60. Find y(4).",
        "hi": "एक परिमित श्रेणी योगफल में कोई राशि dy/dt = ky का पालन करती है जहाँ y(0) = 30 और y(2) = 60 है। y(4) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "240",
          "hi": "240"
        },
        {
          "en": "150",
          "hi": "150"
        },
        {
          "en": "120",
          "hi": "120"
        },
        {
          "en": "60",
          "hi": "60"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q225",
      "difficulty": "Medium",
      "topic": "Exact ODEs",
      "subtopic": "Exactness Parameter",
      "question": {
        "en": "For what value of k is (2x + 44y)dx + (kx + 3y²)dy = 0 an exact differential equation within a finite series summation?",
        "hi": "एक परिमित श्रेणी योगफल में k के किस मान के लिए (2x + 44y)dx + (kx + 3y²)dy = 0 एक यथार्थ अवकल समीकरण होगा?"
      },
      "options": [
        {
          "en": "-44",
          "hi": "-44"
        },
        {
          "en": "44",
          "hi": "44"
        },
        {
          "en": "46",
          "hi": "46"
        },
        {
          "en": "0",
          "hi": "0"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q226",
      "difficulty": "Extreme",
      "question": {
        "en": "Olympiad-level (Clairaut's Equation & Envelopes): Find the singular solution (envelope) of the Clairaut differential equation y = x(dy/dx) + 2/(dy/dx).",
        "hi": "ओलंपियाड स्तर (क्लेरो समीकरण): अवकल समीकरण y = x(dy/dx) + 2/(dy/dx) का विचित्र हल (अन्वालोप) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "xy = 2",
          "hi": "xy = 2"
        },
        {
          "en": "y² = 2x",
          "hi": "y² = 2x"
        },
        {
          "en": "y² = 8x",
          "hi": "y² = 8x"
        },
        {
          "en": "x² = 8y",
          "hi": "x² = 8y"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q227",
      "difficulty": "Extreme",
      "question": {
        "en": "Olympiad-level (Non-local delay/reflection ODE): Suppose y(x) is twice differentiable and satisfies y'(x) = y(1 − x) for all x ∈ ℝ with y(0) = 1. Which differential equation does y(x) satisfy?",
        "hi": "ओलंपियाड स्तर: यदि y(x) सभी x ∈ ℝ के लिए y'(x) = y(1 − x) और y(0) = 1 को संतुष्ट करता है, तो y(x) किस अवकल समीकरण को संतुष्ट करेगा?"
      },
      "options": [
        {
          "en": "y''(x) + 2y(x) = 0",
          "hi": "y''(x) + 2y(x) = 0"
        },
        {
          "en": "y''(x) + y(x) = 0",
          "hi": "y''(x) + y(x) = 0"
        },
        {
          "en": "y''(x) − y(x) = 0",
          "hi": "y''(x) − y(x) = 0"
        },
        {
          "en": "y''(x) + y'(x) = 0",
          "hi": "y''(x) + y'(x) = 0"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q228",
      "difficulty": "Easy",
      "topic": "Formation of ODEs",
      "subtopic": "Order from Curve Family",
      "question": {
        "en": "What is the order of the ODE formed by eliminating 2 independent arbitrary constants from y = ∑_{j=1}^{2} C_j e^(jx) within a finite series summation?",
        "hi": "एक परिमित श्रेणी योगफल में y = ∑_{j=1}^{2} C_j e^(jx) से 2 स्वतंत्र स्वेच्छ अचरों को विलोपित करने पर बने अवकल समीकरण की कोटि क्या होगी?"
      },
      "options": [
        {
          "en": "3",
          "hi": "3"
        },
        {
          "en": "1",
          "hi": "1"
        },
        {
          "en": "2",
          "hi": "2"
        },
        {
          "en": "4",
          "hi": "4"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q229",
      "difficulty": "Hard",
      "topic": "Orthogonal Trajectories",
      "subtopic": "Power-Law Family",
      "question": {
        "en": "Determine the orthogonal trajectories of the family of curves y = c·x^4 within a finite series summation.",
        "hi": "एक परिमित श्रेणी योगफल में वक्र कुल y = c·x^4 के लंबकोणीय संछेदी (orthogonal trajectories) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "4x² + y² = C",
          "hi": "4x² + y² = C"
        },
        {
          "en": "x² − 4y² = C",
          "hi": "x² − 4y² = C"
        },
        {
          "en": "x² + 4y² = C",
          "hi": "x² + 4y² = C"
        },
        {
          "en": "y = C x^(−4)",
          "hi": "y = C x^(−4)"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q230",
      "difficulty": "Hard",
      "topic": "Homogeneous ODE",
      "subtopic": "Logarithmic Solution Evaluation",
      "question": {
        "en": "Solve dy/dx = (x + y)/x with y(1) = 5 within a finite series summation, and find y(e).",
        "hi": "एक परिमित श्रेणी योगफल में y(1) = 5 के साथ dy/dx = (x + y)/x को हल करके y(e) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "5e",
          "hi": "5e"
        },
        {
          "en": "7e",
          "hi": "7e"
        },
        {
          "en": "6e",
          "hi": "6e"
        },
        {
          "en": "5",
          "hi": "5"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q231",
      "difficulty": "Pro Max",
      "topic": "Linear First-Order ODE",
      "subtopic": "Exact Product-Rule IVP",
      "question": {
        "en": "Given x(dy/dx) + y = 3x² with y(1) = 3 within a finite series summation, compute y(2).",
        "hi": "एक परिमित श्रेणी योगफल में यदि x(dy/dx) + y = 3x² और y(1) = 3 है, तो y(2) का मान ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "6",
          "hi": "6"
        },
        {
          "en": "5",
          "hi": "5"
        },
        {
          "en": "3",
          "hi": "3"
        },
        {
          "en": "8",
          "hi": "8"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q232",
      "difficulty": "Easy",
      "topic": "Order and Degree",
      "subtopic": "Polynomial ODE Classification",
      "question": {
        "en": "State the order and degree of (d^2y/dx^2)^4 + 3(dy/dx)^6 + y = 0 during an optimization problem.",
        "hi": "एक इष्टतमीकरण प्रश्न के दौरान अवकल समीकरण (d^2y/dx^2)^4 + 3(dy/dx)^6 + y = 0 की कोटि और घात बताइए।"
      },
      "options": [
        {
          "en": "Order = 4, Degree = 2",
          "hi": "कोटि = 4, घात = 2"
        },
        {
          "en": "Order = 2, Degree = 5",
          "hi": "कोटि = 2, घात = 5"
        },
        {
          "en": "Order = 2, Degree = 4",
          "hi": "कोटि = 2, घात = 4"
        },
        {
          "en": "Order = 3, Degree = 4",
          "hi": "कोटि = 3, घात = 4"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q233",
      "difficulty": "Easy",
      "topic": "Order and Degree",
      "subtopic": "Non-Polynomial ODE",
      "question": {
        "en": "Determine the order and degree of 3(dy/dx) + cos(d²y/dx²) = 26 during an optimization problem.",
        "hi": "एक इष्टतमीकरण प्रश्न के दौरान अवकल समीकरण 3(dy/dx) + cos(d²y/dx²) = 26 की कोटि और घात ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "Order = 2, Degree = Not defined",
          "hi": "कोटि = 2, घात = अपरिभाषित"
        },
        {
          "en": "Order = 2, Degree = 1",
          "hi": "कोटि = 2, घात = 1"
        },
        {
          "en": "Order = 2, Degree = 3",
          "hi": "कोटि = 2, घात = 3"
        },
        {
          "en": "Order = 3, Degree = Not defined",
          "hi": "कोटि = 3, घात = अपरिभाषित"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q234",
      "difficulty": "Easy",
      "topic": "Separable ODE",
      "subtopic": "Initial Value Evaluation",
      "question": {
        "en": "If dy/dx = 9x^2 with y(0) = 4 during an optimization problem, find y(1).",
        "hi": "एक इष्टतमीकरण प्रश्न के दौरान यदि dy/dx = 9x^2 तथा y(0) = 4 है, तो y(1) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "13",
          "hi": "13"
        },
        {
          "en": "3",
          "hi": "3"
        },
        {
          "en": "7",
          "hi": "7"
        },
        {
          "en": "9",
          "hi": "9"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q235",
      "difficulty": "Medium",
      "topic": "Linear First-Order ODE",
      "subtopic": "Power-Law Integrating Factor",
      "question": {
        "en": "Find the integrating factor (for x > 0) of dy/dx + (5/x)y = x^4 during an optimization problem.",
        "hi": "एक इष्टतमीकरण प्रश्न के दौरान (x > 0 के लिए) अवकल समीकरण dy/dx + (5/x)y = x^4 का समाकलन गुणक ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "x^5",
          "hi": "x^5"
        },
        {
          "en": "e^(x^5)",
          "hi": "e^(x^5)"
        },
        {
          "en": "5x",
          "hi": "5x"
        },
        {
          "en": "x^(−5)",
          "hi": "x^(−5)"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q236",
      "difficulty": "Easy",
      "topic": "Linear First-Order ODE",
      "subtopic": "Constant-Coefficient IF",
      "question": {
        "en": "What is the integrating factor of dy/dx + 2y = e^(4x) during an optimization problem?",
        "hi": "एक इष्टतमीकरण प्रश्न के दौरान अवकल समीकरण dy/dx + 2y = e^(4x) का समाकलन गुणक क्या है?"
      },
      "options": [
        {
          "en": "e^(−2x)",
          "hi": "e^(−2x)"
        },
        {
          "en": "e^(4x)",
          "hi": "e^(4x)"
        },
        {
          "en": "e^(2x)",
          "hi": "e^(2x)"
        },
        {
          "en": "2e^x",
          "hi": "2e^x"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q237",
      "difficulty": "Medium",
      "topic": "Growth & Decay",
      "subtopic": "First-Order Exponential Law",
      "question": {
        "en": "A quantity satisfies dy/dt = ky during an optimization problem with y(0) = 40 and y(2) = 120. Find y(4).",
        "hi": "एक इष्टतमीकरण प्रश्न के दौरान कोई राशि dy/dt = ky का पालन करती है जहाँ y(0) = 40 और y(2) = 120 है। y(4) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "240",
          "hi": "240"
        },
        {
          "en": "360",
          "hi": "360"
        },
        {
          "en": "1080",
          "hi": "1080"
        },
        {
          "en": "400",
          "hi": "400"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q238",
      "difficulty": "Medium",
      "topic": "Exact ODEs",
      "subtopic": "Exactness Parameter",
      "question": {
        "en": "For what value of k is (2x + 46y)dx + (kx + 3y²)dy = 0 an exact differential equation during an optimization problem?",
        "hi": "एक इष्टतमीकरण प्रश्न के दौरान k के किस मान के लिए (2x + 46y)dx + (kx + 3y²)dy = 0 एक यथार्थ अवकल समीकरण होगा?"
      },
      "options": [
        {
          "en": "46",
          "hi": "46"
        },
        {
          "en": "-46",
          "hi": "-46"
        },
        {
          "en": "48",
          "hi": "48"
        },
        {
          "en": "0",
          "hi": "0"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q239",
      "difficulty": "Easy",
      "topic": "Formation of ODEs",
      "subtopic": "Order from Curve Family",
      "question": {
        "en": "What is the order of the ODE formed by eliminating 3 independent arbitrary constants from y = ∑_{j=1}^{3} C_j e^(jx) during an optimization problem?",
        "hi": "एक इष्टतमीकरण प्रश्न के दौरान y = ∑_{j=1}^{3} C_j e^(jx) से 3 स्वतंत्र स्वेच्छ अचरों को विलोपित करने पर बने अवकल समीकरण की कोटि क्या होगी?"
      },
      "options": [
        {
          "en": "3",
          "hi": "3"
        },
        {
          "en": "4",
          "hi": "4"
        },
        {
          "en": "2",
          "hi": "2"
        },
        {
          "en": "6",
          "hi": "6"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q240",
      "difficulty": "Hard",
      "topic": "Orthogonal Trajectories",
      "subtopic": "Power-Law Family",
      "question": {
        "en": "Determine the orthogonal trajectories of the family of curves y = c·x^5 during an optimization problem.",
        "hi": "एक इष्टतमीकरण प्रश्न के दौरान वक्र कुल y = c·x^5 के लंबकोणीय संछेदी (orthogonal trajectories) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "5x² + y² = C",
          "hi": "5x² + y² = C"
        },
        {
          "en": "x² − 5y² = C",
          "hi": "x² − 5y² = C"
        },
        {
          "en": "x² + 5y² = C",
          "hi": "x² + 5y² = C"
        },
        {
          "en": "y = C x^(−5)",
          "hi": "y = C x^(−5)"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q241",
      "difficulty": "Hard",
      "topic": "Homogeneous ODE",
      "subtopic": "Logarithmic Solution Evaluation",
      "question": {
        "en": "Solve dy/dx = (x + y)/x with y(1) = 6 during an optimization problem, and find y(e).",
        "hi": "एक इष्टतमीकरण प्रश्न के दौरान y(1) = 6 के साथ dy/dx = (x + y)/x को हल करके y(e) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "6e",
          "hi": "6e"
        },
        {
          "en": "7e",
          "hi": "7e"
        },
        {
          "en": "8e",
          "hi": "8e"
        },
        {
          "en": "6",
          "hi": "6"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q242",
      "difficulty": "Pro Max",
      "topic": "Linear First-Order ODE",
      "subtopic": "Exact Product-Rule IVP",
      "question": {
        "en": "Given x(dy/dx) + y = 6x² with y(1) = 4 during an optimization problem, compute y(2).",
        "hi": "एक इष्टतमीकरण प्रश्न के दौरान यदि x(dy/dx) + y = 6x² और y(1) = 4 है, तो y(2) का मान ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "10",
          "hi": "10"
        },
        {
          "en": "5",
          "hi": "5"
        },
        {
          "en": "12",
          "hi": "12"
        },
        {
          "en": "9",
          "hi": "9"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q243",
      "difficulty": "Easy",
      "topic": "Order and Degree",
      "subtopic": "Polynomial ODE Classification",
      "question": {
        "en": "State the order and degree of (d^3y/dx^3)^4 + 3(dy/dx)^6 + y = 0 in a vector space projection.",
        "hi": "एक सदिश समष्टि प्रक्षेप में अवकल समीकरण (d^3y/dx^3)^4 + 3(dy/dx)^6 + y = 0 की कोटि और घात बताइए।"
      },
      "options": [
        {
          "en": "Order = 4, Degree = 3",
          "hi": "कोटि = 4, घात = 3"
        },
        {
          "en": "Order = 3, Degree = 5",
          "hi": "कोटि = 3, घात = 5"
        },
        {
          "en": "Order = 4, Degree = 4",
          "hi": "कोटि = 4, घात = 4"
        },
        {
          "en": "Order = 3, Degree = 4",
          "hi": "कोटि = 3, घात = 4"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q244",
      "difficulty": "Easy",
      "topic": "Separable ODE",
      "subtopic": "Initial Value Evaluation",
      "question": {
        "en": "If dy/dx = 12x^2 with y(0) = 5 in a vector space projection, find y(1).",
        "hi": "एक सदिश समष्टि प्रक्षेप में यदि dy/dx = 12x^2 तथा y(0) = 5 है, तो y(1) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "9",
          "hi": "9"
        },
        {
          "en": "17",
          "hi": "17"
        },
        {
          "en": "4",
          "hi": "4"
        },
        {
          "en": "11",
          "hi": "11"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q245",
      "difficulty": "Medium",
      "topic": "Linear First-Order ODE",
      "subtopic": "Power-Law Integrating Factor",
      "question": {
        "en": "Find the integrating factor (for x > 0) of dy/dx + (6/x)y = x^4 in a vector space projection.",
        "hi": "एक सदिश समष्टि प्रक्षेप में (x > 0 के लिए) अवकल समीकरण dy/dx + (6/x)y = x^4 का समाकलन गुणक ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "e^(x^6)",
          "hi": "e^(x^6)"
        },
        {
          "en": "6x",
          "hi": "6x"
        },
        {
          "en": "x^(−6)",
          "hi": "x^(−6)"
        },
        {
          "en": "x^6",
          "hi": "x^6"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q246",
      "difficulty": "Easy",
      "topic": "Linear First-Order ODE",
      "subtopic": "Constant-Coefficient IF",
      "question": {
        "en": "What is the integrating factor of dy/dx + 3y = e^(4x) in a vector space projection?",
        "hi": "एक सदिश समष्टि प्रक्षेप में अवकल समीकरण dy/dx + 3y = e^(4x) का समाकलन गुणक क्या है?"
      },
      "options": [
        {
          "en": "e^(3x)",
          "hi": "e^(3x)"
        },
        {
          "en": "e^(−3x)",
          "hi": "e^(−3x)"
        },
        {
          "en": "e^(4x)",
          "hi": "e^(4x)"
        },
        {
          "en": "3e^x",
          "hi": "3e^x"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q247",
      "difficulty": "Medium",
      "topic": "Growth & Decay",
      "subtopic": "First-Order Exponential Law",
      "question": {
        "en": "A quantity satisfies dy/dt = ky in a vector space projection with y(0) = 50 and y(2) = 200. Find y(4).",
        "hi": "एक सदिश समष्टि प्रक्षेप में कोई राशि dy/dt = ky का पालन करती है जहाँ y(0) = 50 और y(2) = 200 है। y(4) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "400",
          "hi": "400"
        },
        {
          "en": "800",
          "hi": "800"
        },
        {
          "en": "3200",
          "hi": "3200"
        },
        {
          "en": "850",
          "hi": "850"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q248",
      "difficulty": "Medium",
      "topic": "Exact ODEs",
      "subtopic": "Exactness Parameter",
      "question": {
        "en": "For what value of k is (2x + 48y)dx + (kx + 3y²)dy = 0 an exact differential equation in a vector space projection?",
        "hi": "एक सदिश समष्टि प्रक्षेप में k के किस मान के लिए (2x + 48y)dx + (kx + 3y²)dy = 0 एक यथार्थ अवकल समीकरण होगा?"
      },
      "options": [
        {
          "en": "-48",
          "hi": "-48"
        },
        {
          "en": "50",
          "hi": "50"
        },
        {
          "en": "0",
          "hi": "0"
        },
        {
          "en": "48",
          "hi": "48"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q249",
      "difficulty": "Easy",
      "topic": "Formation of ODEs",
      "subtopic": "Order from Curve Family",
      "question": {
        "en": "What is the order of the ODE formed by eliminating 4 independent arbitrary constants from y = ∑_{j=1}^{4} C_j e^(jx) in a vector space projection?",
        "hi": "एक सदिश समष्टि प्रक्षेप में y = ∑_{j=1}^{4} C_j e^(jx) से 4 स्वतंत्र स्वेच्छ अचरों को विलोपित करने पर बने अवकल समीकरण की कोटि क्या होगी?"
      },
      "options": [
        {
          "en": "5",
          "hi": "5"
        },
        {
          "en": "3",
          "hi": "3"
        },
        {
          "en": "8",
          "hi": "8"
        },
        {
          "en": "4",
          "hi": "4"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q250",
      "difficulty": "Hard",
      "topic": "Orthogonal Trajectories",
      "subtopic": "Power-Law Family",
      "question": {
        "en": "Determine the orthogonal trajectories of the family of curves y = c·x^6 in a vector space projection.",
        "hi": "एक सदिश समष्टि प्रक्षेप में वक्र कुल y = c·x^6 के लंबकोणीय संछेदी (orthogonal trajectories) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "x² + 6y² = C",
          "hi": "x² + 6y² = C"
        },
        {
          "en": "6x² + y² = C",
          "hi": "6x² + y² = C"
        },
        {
          "en": "x² − 6y² = C",
          "hi": "x² − 6y² = C"
        },
        {
          "en": "y = C x^(−6)",
          "hi": "y = C x^(−6)"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q251",
      "difficulty": "Hard",
      "topic": "Homogeneous ODE",
      "subtopic": "Logarithmic Solution Evaluation",
      "question": {
        "en": "Solve dy/dx = (x + y)/x with y(1) = 7 in a vector space projection, and find y(e).",
        "hi": "एक सदिश समष्टि प्रक्षेप में y(1) = 7 के साथ dy/dx = (x + y)/x को हल करके y(e) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "7e",
          "hi": "7e"
        },
        {
          "en": "8e",
          "hi": "8e"
        },
        {
          "en": "9e",
          "hi": "9e"
        },
        {
          "en": "7",
          "hi": "7"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q252",
      "difficulty": "Pro Max",
      "topic": "Linear First-Order ODE",
      "subtopic": "Exact Product-Rule IVP",
      "question": {
        "en": "Given x(dy/dx) + y = 9x² with y(1) = 5 in a vector space projection, compute y(2).",
        "hi": "एक सदिश समष्टि प्रक्षेप में यदि x(dy/dx) + y = 9x² और y(1) = 5 है, तो y(2) का मान ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "14",
          "hi": "14"
        },
        {
          "en": "7",
          "hi": "7"
        },
        {
          "en": "13",
          "hi": "13"
        },
        {
          "en": "16",
          "hi": "16"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q253",
      "difficulty": "Easy",
      "topic": "Order and Degree",
      "subtopic": "Polynomial ODE Classification",
      "question": {
        "en": "State the order and degree of (d^4y/dx^4)^4 + 3(dy/dx)^6 + y = 0 for a differential family curve.",
        "hi": "एक अवकल वक्र कुल के लिए अवकल समीकरण (d^4y/dx^4)^4 + 3(dy/dx)^6 + y = 0 की कोटि और घात बताइए।"
      },
      "options": [
        {
          "en": "Order = 4, Degree = 6",
          "hi": "कोटि = 4, घात = 6"
        },
        {
          "en": "Order = 4, Degree = 4",
          "hi": "कोटि = 4, घात = 4"
        },
        {
          "en": "Order = 4, Degree = 5",
          "hi": "कोटि = 4, घात = 5"
        },
        {
          "en": "Order = 5, Degree = 4",
          "hi": "कोटि = 5, घात = 4"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q254",
      "difficulty": "Easy",
      "topic": "Separable ODE",
      "subtopic": "Initial Value Evaluation",
      "question": {
        "en": "If dy/dx = 15x^2 with y(0) = 6 for a differential family curve, find y(1).",
        "hi": "एक अवकल वक्र कुल के लिए यदि dy/dx = 15x^2 तथा y(0) = 6 है, तो y(1) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "21",
          "hi": "21"
        },
        {
          "en": "5",
          "hi": "5"
        },
        {
          "en": "11",
          "hi": "11"
        },
        {
          "en": "13",
          "hi": "13"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q255",
      "difficulty": "Medium",
      "topic": "Linear First-Order ODE",
      "subtopic": "Power-Law Integrating Factor",
      "question": {
        "en": "Find the integrating factor (for x > 0) of dy/dx + (7/x)y = x^4 for a differential family curve.",
        "hi": "एक अवकल वक्र कुल के लिए (x > 0 के लिए) अवकल समीकरण dy/dx + (7/x)y = x^4 का समाकलन गुणक ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "e^(x^7)",
          "hi": "e^(x^7)"
        },
        {
          "en": "7x",
          "hi": "7x"
        },
        {
          "en": "x^7",
          "hi": "x^7"
        },
        {
          "en": "x^(−7)",
          "hi": "x^(−7)"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q256",
      "difficulty": "Medium",
      "topic": "Growth & Decay",
      "subtopic": "First-Order Exponential Law",
      "question": {
        "en": "A quantity satisfies dy/dt = ky for a differential family curve with y(0) = 60 and y(2) = 300. Find y(4).",
        "hi": "एक अवकल वक्र कुल के लिए कोई राशि dy/dt = ky का पालन करती है जहाँ y(0) = 60 और y(2) = 300 है। y(4) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "600",
          "hi": "600"
        },
        {
          "en": "7500",
          "hi": "7500"
        },
        {
          "en": "1560",
          "hi": "1560"
        },
        {
          "en": "1500",
          "hi": "1500"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q257",
      "difficulty": "Medium",
      "topic": "Exact ODEs",
      "subtopic": "Exactness Parameter",
      "question": {
        "en": "For what value of k is (2x + 50y)dx + (kx + 3y²)dy = 0 an exact differential equation for a differential family curve?",
        "hi": "एक अवकल वक्र कुल के लिए k के किस मान के लिए (2x + 50y)dx + (kx + 3y²)dy = 0 एक यथार्थ अवकल समीकरण होगा?"
      },
      "options": [
        {
          "en": "50",
          "hi": "50"
        },
        {
          "en": "-50",
          "hi": "-50"
        },
        {
          "en": "52",
          "hi": "52"
        },
        {
          "en": "0",
          "hi": "0"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q258",
      "difficulty": "Easy",
      "topic": "Formation of ODEs",
      "subtopic": "Order from Curve Family",
      "question": {
        "en": "What is the order of the ODE formed by eliminating 5 independent arbitrary constants from y = ∑_{j=1}^{5} C_j e^(jx) for a differential family curve?",
        "hi": "एक अवकल वक्र कुल के लिए y = ∑_{j=1}^{5} C_j e^(jx) से 5 स्वतंत्र स्वेच्छ अचरों को विलोपित करने पर बने अवकल समीकरण की कोटि क्या होगी?"
      },
      "options": [
        {
          "en": "6",
          "hi": "6"
        },
        {
          "en": "5",
          "hi": "5"
        },
        {
          "en": "4",
          "hi": "4"
        },
        {
          "en": "10",
          "hi": "10"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q259",
      "difficulty": "Hard",
      "topic": "Orthogonal Trajectories",
      "subtopic": "Power-Law Family",
      "question": {
        "en": "Determine the orthogonal trajectories of the family of curves y = c·x^7 for a differential family curve.",
        "hi": "एक अवकल वक्र कुल के लिए वक्र कुल y = c·x^7 के लंबकोणीय संछेदी (orthogonal trajectories) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "7x² + y² = C",
          "hi": "7x² + y² = C"
        },
        {
          "en": "x² − 7y² = C",
          "hi": "x² − 7y² = C"
        },
        {
          "en": "y = C x^(−7)",
          "hi": "y = C x^(−7)"
        },
        {
          "en": "x² + 7y² = C",
          "hi": "x² + 7y² = C"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q260",
      "difficulty": "Hard",
      "topic": "Homogeneous ODE",
      "subtopic": "Logarithmic Solution Evaluation",
      "question": {
        "en": "Solve dy/dx = (x + y)/x with y(1) = 8 for a differential family curve, and find y(e).",
        "hi": "एक अवकल वक्र कुल के लिए y(1) = 8 के साथ dy/dx = (x + y)/x को हल करके y(e) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "9e",
          "hi": "9e"
        },
        {
          "en": "8e",
          "hi": "8e"
        },
        {
          "en": "10e",
          "hi": "10e"
        },
        {
          "en": "8",
          "hi": "8"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q261",
      "difficulty": "Pro Max",
      "topic": "Linear First-Order ODE",
      "subtopic": "Exact Product-Rule IVP",
      "question": {
        "en": "Given x(dy/dx) + y = 12x² with y(1) = 6 for a differential family curve, compute y(2).",
        "hi": "एक अवकल वक्र कुल के लिए यदि x(dy/dx) + y = 12x² और y(1) = 6 है, तो y(2) का मान ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "18",
          "hi": "18"
        },
        {
          "en": "9",
          "hi": "9"
        },
        {
          "en": "17",
          "hi": "17"
        },
        {
          "en": "20",
          "hi": "20"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q262",
      "difficulty": "Medium",
      "topic": "Separable ODE",
      "subtopic": "Circular Integral Curve",
      "question": {
        "en": "A curve satisfying dy/dx = −x/y passes through (3, 4) in an algebraic exercise. Find its positive y-intercept y(0).",
        "hi": "एक बीजगणितीय अभ्यास में अवकल समीकरण dy/dx = −x/y को संतुष्ट करने वाला वक्र (3, 4) से गुजरता है। इसका धनात्मक y-अंतःखंड y(0) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "7",
          "hi": "7"
        },
        {
          "en": "1",
          "hi": "1"
        },
        {
          "en": "10",
          "hi": "10"
        },
        {
          "en": "5",
          "hi": "5"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q263",
      "difficulty": "Easy",
      "topic": "Separable ODE",
      "subtopic": "Hyperbolic Integral Curve",
      "question": {
        "en": "A solution curve of x(dy/dx) + y = 0 passes through (2, 3) in an algebraic exercise. Find y(1).",
        "hi": "एक बीजगणितीय अभ्यास में अवकल समीकरण x(dy/dx) + y = 0 का हल वक्र (2, 3) से गुजरता है। y(1) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "8",
          "hi": "8"
        },
        {
          "en": "6",
          "hi": "6"
        },
        {
          "en": "5",
          "hi": "5"
        },
        {
          "en": "12",
          "hi": "12"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q264",
      "difficulty": "Medium",
      "topic": "Second-Order Linear ODE",
      "subtopic": "Characteristic Equation",
      "question": {
        "en": "Write the general real solution of d²y/dx² − 4y = 0 in an algebraic exercise.",
        "hi": "एक बीजगणितीय अभ्यास में अवकल समीकरण d²y/dx² − 4y = 0 का व्यापक वास्तविक हल लिखिए।"
      },
      "options": [
        {
          "en": "y = C₁cos(2x) + C₂sin(2x)",
          "hi": "y = C₁cos(2x) + C₂sin(2x)"
        },
        {
          "en": "y = C₁e^(2x) + C₂e^(−2x)",
          "hi": "y = C₁e^(2x) + C₂e^(−2x)"
        },
        {
          "en": "y = (C₁ + C₂x)e^(2x)",
          "hi": "y = (C₁ + C₂x)e^(2x)"
        },
        {
          "en": "y = C₁e^(4x) + C₂",
          "hi": "y = C₁e^(4x) + C₂"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q265",
      "difficulty": "Medium",
      "topic": "Separable ODE",
      "subtopic": "Circular Integral Curve",
      "question": {
        "en": "A curve satisfying dy/dx = −x/y passes through (5, 12) for a coordinate geometry problem. Find its positive y-intercept y(0).",
        "hi": "निर्देशांक ज्यामिति के एक प्रश्न में अवकल समीकरण dy/dx = −x/y को संतुष्ट करने वाला वक्र (5, 12) से गुजरता है। इसका धनात्मक y-अंतःखंड y(0) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "17",
          "hi": "17"
        },
        {
          "en": "15",
          "hi": "15"
        },
        {
          "en": "7",
          "hi": "7"
        },
        {
          "en": "13",
          "hi": "13"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q266",
      "difficulty": "Medium",
      "topic": "Second-Order Linear ODE",
      "subtopic": "Characteristic Equation",
      "question": {
        "en": "Write the general real solution of d²y/dx² − 9y = 0 for a coordinate geometry problem.",
        "hi": "निर्देशांक ज्यामिति के एक प्रश्न में अवकल समीकरण d²y/dx² − 9y = 0 का व्यापक वास्तविक हल लिखिए।"
      },
      "options": [
        {
          "en": "y = C₁e^(3x) + C₂e^(−3x)",
          "hi": "y = C₁e^(3x) + C₂e^(−3x)"
        },
        {
          "en": "y = C₁cos(3x) + C₂sin(3x)",
          "hi": "y = C₁cos(3x) + C₂sin(3x)"
        },
        {
          "en": "y = (C₁ + C₂x)e^(3x)",
          "hi": "y = (C₁ + C₂x)e^(3x)"
        },
        {
          "en": "y = C₁e^(9x) + C₂",
          "hi": "y = C₁e^(9x) + C₂"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q267",
      "difficulty": "Medium",
      "topic": "Separable ODE",
      "subtopic": "Circular Integral Curve",
      "question": {
        "en": "A curve satisfying dy/dx = −x/y passes through (8, 15) during an analytical derivation. Find its positive y-intercept y(0).",
        "hi": "एक विश्लेषणात्मक व्युत्पत्ति के दौरान अवकल समीकरण dy/dx = −x/y को संतुष्ट करने वाला वक्र (8, 15) से गुजरता है। इसका धनात्मक y-अंतःखंड y(0) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "23",
          "hi": "23"
        },
        {
          "en": "17",
          "hi": "17"
        },
        {
          "en": "19",
          "hi": "19"
        },
        {
          "en": "7",
          "hi": "7"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q268",
      "difficulty": "Easy",
      "topic": "Separable ODE",
      "subtopic": "Hyperbolic Integral Curve",
      "question": {
        "en": "A solution curve of x(dy/dx) + y = 0 passes through (4, 3) during an analytical derivation. Find y(3).",
        "hi": "एक विश्लेषणात्मक व्युत्पत्ति के दौरान अवकल समीकरण x(dy/dx) + y = 0 का हल वक्र (4, 3) से गुजरता है। y(3) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "6",
          "hi": "6"
        },
        {
          "en": "3",
          "hi": "3"
        },
        {
          "en": "4",
          "hi": "4"
        },
        {
          "en": "12",
          "hi": "12"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q269",
      "difficulty": "Medium",
      "topic": "Second-Order Linear ODE",
      "subtopic": "Characteristic Equation",
      "question": {
        "en": "Write the general real solution of d²y/dx² − 16y = 0 during an analytical derivation.",
        "hi": "एक विश्लेषणात्मक व्युत्पत्ति के दौरान अवकल समीकरण d²y/dx² − 16y = 0 का व्यापक वास्तविक हल लिखिए।"
      },
      "options": [
        {
          "en": "y = C₁cos(4x) + C₂sin(4x)",
          "hi": "y = C₁cos(4x) + C₂sin(4x)"
        },
        {
          "en": "y = (C₁ + C₂x)e^(4x)",
          "hi": "y = (C₁ + C₂x)e^(4x)"
        },
        {
          "en": "y = C₁e^(16x) + C₂",
          "hi": "y = C₁e^(16x) + C₂"
        },
        {
          "en": "y = C₁e^(4x) + C₂e^(−4x)",
          "hi": "y = C₁e^(4x) + C₂e^(−4x)"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q270",
      "difficulty": "Medium",
      "topic": "Separable ODE",
      "subtopic": "Circular Integral Curve",
      "question": {
        "en": "A curve satisfying dy/dx = −x/y passes through (6, 8) in a standard JEE practice problem. Find its positive y-intercept y(0).",
        "hi": "एक मानक JEE अभ्यास प्रश्न में अवकल समीकरण dy/dx = −x/y को संतुष्ट करने वाला वक्र (6, 8) से गुजरता है। इसका धनात्मक y-अंतःखंड y(0) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "10",
          "hi": "10"
        },
        {
          "en": "14",
          "hi": "14"
        },
        {
          "en": "12",
          "hi": "12"
        },
        {
          "en": "2",
          "hi": "2"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q271",
      "difficulty": "Easy",
      "topic": "Separable ODE",
      "subtopic": "Hyperbolic Integral Curve",
      "question": {
        "en": "A solution curve of x(dy/dx) + y = 0 passes through (5, 3) in a standard JEE practice problem. Find y(1).",
        "hi": "एक मानक JEE अभ्यास प्रश्न में अवकल समीकरण x(dy/dx) + y = 0 का हल वक्र (5, 3) से गुजरता है। y(1) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "15",
          "hi": "15"
        },
        {
          "en": "17",
          "hi": "17"
        },
        {
          "en": "14",
          "hi": "14"
        },
        {
          "en": "30",
          "hi": "30"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q272",
      "difficulty": "Medium",
      "topic": "Second-Order Linear ODE",
      "subtopic": "Characteristic Equation",
      "question": {
        "en": "Write the general real solution of d²y/dx² − 25y = 0 in a standard JEE practice problem.",
        "hi": "एक मानक JEE अभ्यास प्रश्न में अवकल समीकरण d²y/dx² − 25y = 0 का व्यापक वास्तविक हल लिखिए।"
      },
      "options": [
        {
          "en": "y = C₁cos(5x) + C₂sin(5x)",
          "hi": "y = C₁cos(5x) + C₂sin(5x)"
        },
        {
          "en": "y = (C₁ + C₂x)e^(5x)",
          "hi": "y = (C₁ + C₂x)e^(5x)"
        },
        {
          "en": "y = C₁e^(25x) + C₂",
          "hi": "y = C₁e^(25x) + C₂"
        },
        {
          "en": "y = C₁e^(5x) + C₂e^(−5x)",
          "hi": "y = C₁e^(5x) + C₂e^(−5x)"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q273",
      "difficulty": "Medium",
      "topic": "Separable ODE",
      "subtopic": "Circular Integral Curve",
      "question": {
        "en": "A curve satisfying dy/dx = −x/y passes through (6, 8) within a discrete mathematical model. Find its positive y-intercept y(0).",
        "hi": "एक विविक्त गणितीय मॉडल में अवकल समीकरण dy/dx = −x/y को संतुष्ट करने वाला वक्र (6, 8) से गुजरता है। इसका धनात्मक y-अंतःखंड y(0) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "14",
          "hi": "14"
        },
        {
          "en": "12",
          "hi": "12"
        },
        {
          "en": "10",
          "hi": "10"
        },
        {
          "en": "2",
          "hi": "2"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q274",
      "difficulty": "Easy",
      "topic": "Separable ODE",
      "subtopic": "Hyperbolic Integral Curve",
      "question": {
        "en": "A solution curve of x(dy/dx) + y = 0 passes through (6, 3) within a discrete mathematical model. Find y(2).",
        "hi": "एक विविक्त गणितीय मॉडल में अवकल समीकरण x(dy/dx) + y = 0 का हल वक्र (6, 3) से गुजरता है। y(2) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "9",
          "hi": "9"
        },
        {
          "en": "11",
          "hi": "11"
        },
        {
          "en": "8",
          "hi": "8"
        },
        {
          "en": "18",
          "hi": "18"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q275",
      "difficulty": "Medium",
      "topic": "Second-Order Linear ODE",
      "subtopic": "Characteristic Equation",
      "question": {
        "en": "Write the general real solution of d²y/dx² − 36y = 0 within a discrete mathematical model.",
        "hi": "एक विविक्त गणितीय मॉडल में अवकल समीकरण d²y/dx² − 36y = 0 का व्यापक वास्तविक हल लिखिए।"
      },
      "options": [
        {
          "en": "y = C₁cos(6x) + C₂sin(6x)",
          "hi": "y = C₁cos(6x) + C₂sin(6x)"
        },
        {
          "en": "y = C₁e^(6x) + C₂e^(−6x)",
          "hi": "y = C₁e^(6x) + C₂e^(−6x)"
        },
        {
          "en": "y = (C₁ + C₂x)e^(6x)",
          "hi": "y = (C₁ + C₂x)e^(6x)"
        },
        {
          "en": "y = C₁e^(36x) + C₂",
          "hi": "y = C₁e^(36x) + C₂"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q276",
      "difficulty": "Medium",
      "topic": "Separable ODE",
      "subtopic": "Circular Integral Curve",
      "question": {
        "en": "A curve satisfying dy/dx = −x/y passes through (10, 24) for a competitive exam test item. Find its positive y-intercept y(0).",
        "hi": "एक प्रतियोगी परीक्षा प्रश्न में अवकल समीकरण dy/dx = −x/y को संतुष्ट करने वाला वक्र (10, 24) से गुजरता है। इसका धनात्मक y-अंतःखंड y(0) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "34",
          "hi": "34"
        },
        {
          "en": "28",
          "hi": "28"
        },
        {
          "en": "26",
          "hi": "26"
        },
        {
          "en": "14",
          "hi": "14"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q277",
      "difficulty": "Easy",
      "topic": "Separable ODE",
      "subtopic": "Hyperbolic Integral Curve",
      "question": {
        "en": "A solution curve of x(dy/dx) + y = 0 passes through (7, 3) for a competitive exam test item. Find y(3).",
        "hi": "एक प्रतियोगी परीक्षा प्रश्न में अवकल समीकरण x(dy/dx) + y = 0 का हल वक्र (7, 3) से गुजरता है। y(3) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "9",
          "hi": "9"
        },
        {
          "en": "6",
          "hi": "6"
        },
        {
          "en": "7",
          "hi": "7"
        },
        {
          "en": "21",
          "hi": "21"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q278",
      "difficulty": "Medium",
      "topic": "Second-Order Linear ODE",
      "subtopic": "Characteristic Equation",
      "question": {
        "en": "Write the general real solution of d²y/dx² − 49y = 0 for a competitive exam test item.",
        "hi": "एक प्रतियोगी परीक्षा प्रश्न में अवकल समीकरण d²y/dx² − 49y = 0 का व्यापक वास्तविक हल लिखिए।"
      },
      "options": [
        {
          "en": "y = C₁e^(7x) + C₂e^(−7x)",
          "hi": "y = C₁e^(7x) + C₂e^(−7x)"
        },
        {
          "en": "y = C₁cos(7x) + C₂sin(7x)",
          "hi": "y = C₁cos(7x) + C₂sin(7x)"
        },
        {
          "en": "y = (C₁ + C₂x)e^(7x)",
          "hi": "y = (C₁ + C₂x)e^(7x)"
        },
        {
          "en": "y = C₁e^(49x) + C₂",
          "hi": "y = C₁e^(49x) + C₂"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q279",
      "difficulty": "Medium",
      "topic": "Separable ODE",
      "subtopic": "Circular Integral Curve",
      "question": {
        "en": "A curve satisfying dy/dx = −x/y passes through (16, 30) in a geometric vector configuration. Find its positive y-intercept y(0).",
        "hi": "एक ज्यामितीय सदिश विन्यास में अवकल समीकरण dy/dx = −x/y को संतुष्ट करने वाला वक्र (16, 30) से गुजरता है। इसका धनात्मक y-अंतःखंड y(0) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "46",
          "hi": "46"
        },
        {
          "en": "34",
          "hi": "34"
        },
        {
          "en": "36",
          "hi": "36"
        },
        {
          "en": "14",
          "hi": "14"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q280",
      "difficulty": "Easy",
      "topic": "Separable ODE",
      "subtopic": "Hyperbolic Integral Curve",
      "question": {
        "en": "A solution curve of x(dy/dx) + y = 0 passes through (2, 4) in a geometric vector configuration. Find y(1).",
        "hi": "एक ज्यामितीय सदिश विन्यास में अवकल समीकरण x(dy/dx) + y = 0 का हल वक्र (2, 4) से गुजरता है। y(1) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "10",
          "hi": "10"
        },
        {
          "en": "7",
          "hi": "7"
        },
        {
          "en": "16",
          "hi": "16"
        },
        {
          "en": "8",
          "hi": "8"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q281",
      "difficulty": "Medium",
      "topic": "Second-Order Linear ODE",
      "subtopic": "Characteristic Equation",
      "question": {
        "en": "Write the general real solution of d²y/dx² − 64y = 0 in a geometric vector configuration.",
        "hi": "एक ज्यामितीय सदिश विन्यास में अवकल समीकरण d²y/dx² − 64y = 0 का व्यापक वास्तविक हल लिखिए।"
      },
      "options": [
        {
          "en": "y = C₁cos(8x) + C₂sin(8x)",
          "hi": "y = C₁cos(8x) + C₂sin(8x)"
        },
        {
          "en": "y = (C₁ + C₂x)e^(8x)",
          "hi": "y = (C₁ + C₂x)e^(8x)"
        },
        {
          "en": "y = C₁e^(8x) + C₂e^(−8x)",
          "hi": "y = C₁e^(8x) + C₂e^(−8x)"
        },
        {
          "en": "y = C₁e^(64x) + C₂",
          "hi": "y = C₁e^(64x) + C₂"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q282",
      "difficulty": "Medium",
      "topic": "Separable ODE",
      "subtopic": "Circular Integral Curve",
      "question": {
        "en": "A curve satisfying dy/dx = −x/y passes through (12, 16) during a calculus boundary analysis. Find its positive y-intercept y(0).",
        "hi": "एक कलन सीमा विश्लेषण के दौरान अवकल समीकरण dy/dx = −x/y को संतुष्ट करने वाला वक्र (12, 16) से गुजरता है। इसका धनात्मक y-अंतःखंड y(0) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "28",
          "hi": "28"
        },
        {
          "en": "22",
          "hi": "22"
        },
        {
          "en": "4",
          "hi": "4"
        },
        {
          "en": "20",
          "hi": "20"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q283",
      "difficulty": "Easy",
      "topic": "Separable ODE",
      "subtopic": "Hyperbolic Integral Curve",
      "question": {
        "en": "A solution curve of x(dy/dx) + y = 0 passes through (3, 4) during a calculus boundary analysis. Find y(2).",
        "hi": "एक कलन सीमा विश्लेषण के दौरान अवकल समीकरण x(dy/dx) + y = 0 का हल वक्र (3, 4) से गुजरता है। y(2) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "8",
          "hi": "8"
        },
        {
          "en": "5",
          "hi": "5"
        },
        {
          "en": "12",
          "hi": "12"
        },
        {
          "en": "6",
          "hi": "6"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q284",
      "difficulty": "Medium",
      "topic": "Second-Order Linear ODE",
      "subtopic": "Characteristic Equation",
      "question": {
        "en": "Write the general real solution of d²y/dx² − 81y = 0 during a calculus boundary analysis.",
        "hi": "एक कलन सीमा विश्लेषण के दौरान अवकल समीकरण d²y/dx² − 81y = 0 का व्यापक वास्तविक हल लिखिए।"
      },
      "options": [
        {
          "en": "y = C₁e^(9x) + C₂e^(−9x)",
          "hi": "y = C₁e^(9x) + C₂e^(−9x)"
        },
        {
          "en": "y = C₁cos(9x) + C₂sin(9x)",
          "hi": "y = C₁cos(9x) + C₂sin(9x)"
        },
        {
          "en": "y = (C₁ + C₂x)e^(9x)",
          "hi": "y = (C₁ + C₂x)e^(9x)"
        },
        {
          "en": "y = C₁e^(81x) + C₂",
          "hi": "y = C₁e^(81x) + C₂"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q285",
      "difficulty": "Medium",
      "topic": "Separable ODE",
      "subtopic": "Circular Integral Curve",
      "question": {
        "en": "A curve satisfying dy/dx = −x/y passes through (9, 12) in a combinatorics counting task. Find its positive y-intercept y(0).",
        "hi": "एक क्रमचय-संचय गणना कार्य में अवकल समीकरण dy/dx = −x/y को संतुष्ट करने वाला वक्र (9, 12) से गुजरता है। इसका धनात्मक y-अंतःखंड y(0) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "21",
          "hi": "21"
        },
        {
          "en": "17",
          "hi": "17"
        },
        {
          "en": "15",
          "hi": "15"
        },
        {
          "en": "3",
          "hi": "3"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q286",
      "difficulty": "Medium",
      "topic": "Second-Order Linear ODE",
      "subtopic": "Characteristic Equation",
      "question": {
        "en": "Write the general real solution of d²y/dx² − 4y = 0 in a combinatorics counting task.",
        "hi": "एक क्रमचय-संचय गणना कार्य में अवकल समीकरण d²y/dx² − 4y = 0 का व्यापक वास्तविक हल लिखिए।"
      },
      "options": [
        {
          "en": "y = C₁cos(2x) + C₂sin(2x)",
          "hi": "y = C₁cos(2x) + C₂sin(2x)"
        },
        {
          "en": "y = (C₁ + C₂x)e^(2x)",
          "hi": "y = (C₁ + C₂x)e^(2x)"
        },
        {
          "en": "y = C₁e^(4x) + C₂",
          "hi": "y = C₁e^(4x) + C₂"
        },
        {
          "en": "y = C₁e^(2x) + C₂e^(−2x)",
          "hi": "y = C₁e^(2x) + C₂e^(−2x)"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q287",
      "difficulty": "Medium",
      "topic": "Separable ODE",
      "subtopic": "Circular Integral Curve",
      "question": {
        "en": "A curve satisfying dy/dx = −x/y passes through (15, 36) for a probability experiment. Find its positive y-intercept y(0).",
        "hi": "एक प्रायिकता प्रयोग के लिए अवकल समीकरण dy/dx = −x/y को संतुष्ट करने वाला वक्र (15, 36) से गुजरता है। इसका धनात्मक y-अंतःखंड y(0) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "51",
          "hi": "51"
        },
        {
          "en": "41",
          "hi": "41"
        },
        {
          "en": "21",
          "hi": "21"
        },
        {
          "en": "39",
          "hi": "39"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q288",
      "difficulty": "Easy",
      "topic": "Separable ODE",
      "subtopic": "Hyperbolic Integral Curve",
      "question": {
        "en": "A solution curve of x(dy/dx) + y = 0 passes through (5, 4) for a probability experiment. Find y(1).",
        "hi": "एक प्रायिकता प्रयोग के लिए अवकल समीकरण x(dy/dx) + y = 0 का हल वक्र (5, 4) से गुजरता है। y(1) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "22",
          "hi": "22"
        },
        {
          "en": "19",
          "hi": "19"
        },
        {
          "en": "40",
          "hi": "40"
        },
        {
          "en": "20",
          "hi": "20"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q289",
      "difficulty": "Medium",
      "topic": "Second-Order Linear ODE",
      "subtopic": "Characteristic Equation",
      "question": {
        "en": "Write the general real solution of d²y/dx² − 9y = 0 for a probability experiment.",
        "hi": "एक प्रायिकता प्रयोग के लिए अवकल समीकरण d²y/dx² − 9y = 0 का व्यापक वास्तविक हल लिखिए।"
      },
      "options": [
        {
          "en": "y = C₁cos(3x) + C₂sin(3x)",
          "hi": "y = C₁cos(3x) + C₂sin(3x)"
        },
        {
          "en": "y = C₁e^(3x) + C₂e^(−3x)",
          "hi": "y = C₁e^(3x) + C₂e^(−3x)"
        },
        {
          "en": "y = (C₁ + C₂x)e^(3x)",
          "hi": "y = (C₁ + C₂x)e^(3x)"
        },
        {
          "en": "y = C₁e^(9x) + C₂",
          "hi": "y = C₁e^(9x) + C₂"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q290",
      "difficulty": "Medium",
      "topic": "Separable ODE",
      "subtopic": "Circular Integral Curve",
      "question": {
        "en": "A curve satisfying dy/dx = −x/y passes through (24, 45) in an Olympiad warm-up question. Find its positive y-intercept y(0).",
        "hi": "एक ओलंपियाड अभ्यास प्रश्न में अवकल समीकरण dy/dx = −x/y को संतुष्ट करने वाला वक्र (24, 45) से गुजरता है। इसका धनात्मक y-अंतःखंड y(0) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "51",
          "hi": "51"
        },
        {
          "en": "69",
          "hi": "69"
        },
        {
          "en": "53",
          "hi": "53"
        },
        {
          "en": "21",
          "hi": "21"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q291",
      "difficulty": "Easy",
      "topic": "Separable ODE",
      "subtopic": "Hyperbolic Integral Curve",
      "question": {
        "en": "A solution curve of x(dy/dx) + y = 0 passes through (6, 4) in an Olympiad warm-up question. Find y(2).",
        "hi": "एक ओलंपियाड अभ्यास प्रश्न में अवकल समीकरण x(dy/dx) + y = 0 का हल वक्र (6, 4) से गुजरता है। y(2) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "14",
          "hi": "14"
        },
        {
          "en": "12",
          "hi": "12"
        },
        {
          "en": "11",
          "hi": "11"
        },
        {
          "en": "24",
          "hi": "24"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q292",
      "difficulty": "Medium",
      "topic": "Second-Order Linear ODE",
      "subtopic": "Characteristic Equation",
      "question": {
        "en": "Write the general real solution of d²y/dx² − 16y = 0 in an Olympiad warm-up question.",
        "hi": "एक ओलंपियाड अभ्यास प्रश्न में अवकल समीकरण d²y/dx² − 16y = 0 का व्यापक वास्तविक हल लिखिए।"
      },
      "options": [
        {
          "en": "y = C₁e^(4x) + C₂e^(−4x)",
          "hi": "y = C₁e^(4x) + C₂e^(−4x)"
        },
        {
          "en": "y = C₁cos(4x) + C₂sin(4x)",
          "hi": "y = C₁cos(4x) + C₂sin(4x)"
        },
        {
          "en": "y = (C₁ + C₂x)e^(4x)",
          "hi": "y = (C₁ + C₂x)e^(4x)"
        },
        {
          "en": "y = C₁e^(16x) + C₂",
          "hi": "y = C₁e^(16x) + C₂"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q293",
      "difficulty": "Medium",
      "topic": "Separable ODE",
      "subtopic": "Circular Integral Curve",
      "question": {
        "en": "A curve satisfying dy/dx = −x/y passes through (18, 24) within a linear transformation study. Find its positive y-intercept y(0).",
        "hi": "एक रैखिक रूपांतरण अध्ययन में अवकल समीकरण dy/dx = −x/y को संतुष्ट करने वाला वक्र (18, 24) से गुजरता है। इसका धनात्मक y-अंतःखंड y(0) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "42",
          "hi": "42"
        },
        {
          "en": "32",
          "hi": "32"
        },
        {
          "en": "30",
          "hi": "30"
        },
        {
          "en": "6",
          "hi": "6"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q294",
      "difficulty": "Medium",
      "topic": "Second-Order Linear ODE",
      "subtopic": "Characteristic Equation",
      "question": {
        "en": "Write the general real solution of d²y/dx² − 25y = 0 within a linear transformation study.",
        "hi": "एक रैखिक रूपांतरण अध्ययन में अवकल समीकरण d²y/dx² − 25y = 0 का व्यापक वास्तविक हल लिखिए।"
      },
      "options": [
        {
          "en": "y = C₁cos(5x) + C₂sin(5x)",
          "hi": "y = C₁cos(5x) + C₂sin(5x)"
        },
        {
          "en": "y = C₁e^(5x) + C₂e^(−5x)",
          "hi": "y = C₁e^(5x) + C₂e^(−5x)"
        },
        {
          "en": "y = (C₁ + C₂x)e^(5x)",
          "hi": "y = (C₁ + C₂x)e^(5x)"
        },
        {
          "en": "y = C₁e^(25x) + C₂",
          "hi": "y = C₁e^(25x) + C₂"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q295",
      "difficulty": "Medium",
      "topic": "Separable ODE",
      "subtopic": "Circular Integral Curve",
      "question": {
        "en": "A curve satisfying dy/dx = −x/y passes through (12, 16) for a real-valued function domain. Find its positive y-intercept y(0).",
        "hi": "एक वास्तविक फलन प्रांत के लिए अवकल समीकरण dy/dx = −x/y को संतुष्ट करने वाला वक्र (12, 16) से गुजरता है। इसका धनात्मक y-अंतःखंड y(0) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "20",
          "hi": "20"
        },
        {
          "en": "28",
          "hi": "28"
        },
        {
          "en": "22",
          "hi": "22"
        },
        {
          "en": "4",
          "hi": "4"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q296",
      "difficulty": "Easy",
      "topic": "Separable ODE",
      "subtopic": "Hyperbolic Integral Curve",
      "question": {
        "en": "A solution curve of x(dy/dx) + y = 0 passes through (2, 5) for a real-valued function domain. Find y(1).",
        "hi": "एक वास्तविक फलन प्रांत के लिए अवकल समीकरण x(dy/dx) + y = 0 का हल वक्र (2, 5) से गुजरता है। y(1) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "12",
          "hi": "12"
        },
        {
          "en": "9",
          "hi": "9"
        },
        {
          "en": "10",
          "hi": "10"
        },
        {
          "en": "20",
          "hi": "20"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q297",
      "difficulty": "Medium",
      "topic": "Second-Order Linear ODE",
      "subtopic": "Characteristic Equation",
      "question": {
        "en": "Write the general real solution of d²y/dx² − 36y = 0 for a real-valued function domain.",
        "hi": "एक वास्तविक फलन प्रांत के लिए अवकल समीकरण d²y/dx² − 36y = 0 का व्यापक वास्तविक हल लिखिए।"
      },
      "options": [
        {
          "en": "y = C₁e^(6x) + C₂e^(−6x)",
          "hi": "y = C₁e^(6x) + C₂e^(−6x)"
        },
        {
          "en": "y = C₁cos(6x) + C₂sin(6x)",
          "hi": "y = C₁cos(6x) + C₂sin(6x)"
        },
        {
          "en": "y = (C₁ + C₂x)e^(6x)",
          "hi": "y = (C₁ + C₂x)e^(6x)"
        },
        {
          "en": "y = C₁e^(36x) + C₂",
          "hi": "y = C₁e^(36x) + C₂"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q298",
      "difficulty": "Medium",
      "topic": "Separable ODE",
      "subtopic": "Circular Integral Curve",
      "question": {
        "en": "A curve satisfying dy/dx = −x/y passes through (20, 48) during a sequence convergence check. Find its positive y-intercept y(0).",
        "hi": "एक अनुक्रम अभिसरण जाँच के दौरान अवकल समीकरण dy/dx = −x/y को संतुष्ट करने वाला वक्र (20, 48) से गुजरता है। इसका धनात्मक y-अंतःखंड y(0) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "52",
          "hi": "52"
        },
        {
          "en": "68",
          "hi": "68"
        },
        {
          "en": "54",
          "hi": "54"
        },
        {
          "en": "28",
          "hi": "28"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q299",
      "difficulty": "Medium",
      "topic": "Second-Order Linear ODE",
      "subtopic": "Characteristic Equation",
      "question": {
        "en": "Write the general real solution of d²y/dx² − 49y = 0 during a sequence convergence check.",
        "hi": "एक अनुक्रम अभिसरण जाँच के दौरान अवकल समीकरण d²y/dx² − 49y = 0 का व्यापक वास्तविक हल लिखिए।"
      },
      "options": [
        {
          "en": "y = C₁cos(7x) + C₂sin(7x)",
          "hi": "y = C₁cos(7x) + C₂sin(7x)"
        },
        {
          "en": "y = (C₁ + C₂x)e^(7x)",
          "hi": "y = (C₁ + C₂x)e^(7x)"
        },
        {
          "en": "y = C₁e^(49x) + C₂",
          "hi": "y = C₁e^(49x) + C₂"
        },
        {
          "en": "y = C₁e^(7x) + C₂e^(−7x)",
          "hi": "y = C₁e^(7x) + C₂e^(−7x)"
        }
      ]
    },
    {
      "id": "maths-differential-equations_Q300",
      "difficulty": "Medium",
      "topic": "Separable ODE",
      "subtopic": "Circular Integral Curve",
      "question": {
        "en": "A curve satisfying dy/dx = −x/y passes through (32, 60) in a planar locus investigation. Find its positive y-intercept y(0).",
        "hi": "एक समतलीय बिंदुपथ जाँच में अवकल समीकरण dy/dx = −x/y को संतुष्ट करने वाला वक्र (32, 60) से गुजरता है। इसका धनात्मक y-अंतःखंड y(0) ज्ञात कीजिए।"
      },
      "options": [
        {
          "en": "92",
          "hi": "92"
        },
        {
          "en": "68",
          "hi": "68"
        },
        {
          "en": "70",
          "hi": "70"
        },
        {
          "en": "28",
          "hi": "28"
        }
      ]
    }
  ],
  "answerKeys": {
    "maths-differential-equations_Q001": {
      "correctOption": 3,
      "explanation": {
        "en": "Clearing any radicals in derivatives, the highest derivative order and its exponent give Order 2, Degree 1.",
        "hi": "अवकलजों को करणी-मुक्त करने पर कोटि और घात Order 2, Degree 1 प्राप्त होते हैं।"
      },
      "steps": {
        "en": [
          "Clear fractional powers of derivatives.",
          "Identify highest order and its power ⇒ Order 2, Degree 1."
        ],
        "hi": [
          "करणी हटाकर उच्चतम कोटि व घात पहचानें।",
          "उत्तर: Order 2, Degree 1।"
        ]
      }
    },
    "maths-differential-equations_Q002": {
      "correctOption": 0,
      "explanation": {
        "en": "IF = exp(∫ P(x) dx), which evaluates to x².",
        "hi": "समाकलन गुणांक IF = exp(∫ P(x) dx) = x²।"
      },
      "steps": {
        "en": [
          "Identify P(x) in dy/dx + P(x)y = Q(x).",
          "Compute exp(∫ P(x) dx) = x²."
        ],
        "hi": [
          "P(x) पहचानें और exp(∫ P(x) dx) निकालें।",
          "IF = x²।"
        ]
      }
    },
    "maths-differential-equations_Q003": {
      "correctOption": 1,
      "explanation": {
        "en": "Degree is the highest power of the highest-order derivative after clearing radicals/fractions, provided the ODE is polynomial in derivatives (e.g., not sin(y')).",
        "hi": "अवकल समीकरण की घात तभी परिभाषित होती है जब वह अवकलजों में बहुपद हो (जैसे sin(y') में अपरिभाषित)।"
      },
      "steps": {
        "en": [
          "Degree is the highest power of the highest-order derivative after clearing radicals/fractions, provided the ODE is polynomial in derivatives (e.g., not sin(y'))."
        ],
        "hi": [
          "अवकल समीकरण की घात तभी परिभाषित होती है जब वह अवकलजों में बहुपद हो (जैसे sin(y') में अपरिभाषित)।"
        ]
      }
    },
    "maths-differential-equations_Q004": {
      "correctOption": 0,
      "explanation": {
        "en": "Integrating an nth-order differential equation n times introduces n independent arbitrary constants.",
        "hi": "n-वीं कोटि के अवकल समीकरण का n बार समाकलन करने पर n स्वतंत्र स्वेच्छ अचर प्राप्त होते हैं।"
      },
      "steps": {
        "en": [
          "Integrating an nth-order differential equation n times introduces n independent arbitrary constants."
        ],
        "hi": [
          "n-वीं कोटि के अवकल समीकरण का n बार समाकलन करने पर n स्वतंत्र स्वेच्छ अचर प्राप्त होते हैं।"
        ]
      }
    },
    "maths-differential-equations_Q005": {
      "correctOption": 2,
      "explanation": {
        "en": "Multiplying by μ(x) = e^(∫ P(x) dx) turns the left-hand side into the exact derivative d(μy)/dx.",
        "hi": "μ(x) = e^(∫ P(x) dx) से गुणा करने पर बायाँ पक्ष d(μy)/dx बन जाता है।"
      },
      "steps": {
        "en": [
          "Multiplying by μ(x) = e^(∫ P(x) dx) turns the left-hand side into the exact derivative d(μy)/dx."
        ],
        "hi": [
          "μ(x) = e^(∫ P(x) dx) से गुणा करने पर बायाँ पक्ष d(μy)/dx बन जाता है।"
        ]
      }
    },
    "maths-differential-equations_Q006": {
      "correctOption": 1,
      "explanation": {
        "en": "Setting y = vx gives dy/dx = v + x(dv/dx) = f(v), separating variables as dv/(f(v) − v) = dx/x.",
        "hi": "y = vx रखने पर v + x(dv/dx) = f(v) मिलता है, जिससे चर पृथक हो जाते हैं।"
      },
      "steps": {
        "en": [
          "Setting y = vx gives dy/dx = v + x(dv/dx) = f(v), separating variables as dv/(f(v) − v) = dx/x."
        ],
        "hi": [
          "y = vx रखने पर v + x(dv/dx) = f(v) मिलता है, जिससे चर पृथक हो जाते हैं।"
        ]
      }
    },
    "maths-differential-equations_Q007": {
      "correctOption": 2,
      "explanation": {
        "en": "Dividing by y^n and substituting v = y^(1−n) yields dv/dx + (1−n)P(x)v = (1−n)Q(x), which is linear.",
        "hi": "y^n से भाग देकर v = y^(1−n) रखने पर समीकरण v में रैखिक बन जाता है।"
      },
      "steps": {
        "en": [
          "Dividing by y^n and substituting v = y^(1−n) yields dv/dx + (1−n)P(x)v = (1−n)Q(x), which is linear."
        ],
        "hi": [
          "y^n से भाग देकर v = y^(1−n) रखने पर समीकरण v में रैखिक बन जाता है।"
        ]
      }
    },
    "maths-differential-equations_Q008": {
      "correctOption": 0,
      "explanation": {
        "en": "Equality of mixed partial derivatives of a potential F(x, y) requires ∂M/∂y = ∂²F/∂y∂x = ∂N/∂x.",
        "hi": "मिश्रित आंशिक अवकलजों की समानता हेतु ∂M/∂y = ∂N/∂x होना आवश्यक और पर्याप्त है।"
      },
      "steps": {
        "en": [
          "Equality of mixed partial derivatives of a potential F(x, y) requires ∂M/∂y = ∂²F/∂y∂x = ∂N/∂x."
        ],
        "hi": [
          "मिश्रित आंशिक अवकलजों की समानता हेतु ∂M/∂y = ∂N/∂x होना आवश्यक और पर्याप्त है।"
        ]
      }
    },
    "maths-differential-equations_Q009": {
      "correctOption": 0,
      "explanation": {
        "en": "The highest derivative is order 2, and its highest power is 1.",
        "hi": "उच्चतम अवकलज की कोटि 2 और उसकी घात 1 है।"
      },
      "steps": {
        "en": [
          "The highest derivative is order 2, and its highest power is 1."
        ],
        "hi": [
          "उच्चतम अवकलज की कोटि 2 और उसकी घात 1 है।"
        ]
      }
    },
    "maths-differential-equations_Q010": {
      "correctOption": 3,
      "explanation": {
        "en": "Highest derivative order is 1, and sin(dy/dx) makes the ODE non-polynomial in derivatives, so degree is not defined.",
        "hi": "उच्चतम कोटि 1 है, तथा sin(dy/dx) के कारण समीकरण अवकलजों में बहुपद नहीं है अतः घात अपरिभाषित है।"
      },
      "steps": {
        "en": [
          "Highest derivative order is 1, and sin(dy/dx) makes the ODE non-polynomial in derivatives, so degree is not defined."
        ],
        "hi": [
          "उच्चतम कोटि 1 है, तथा sin(dy/dx) के कारण समीकरण अवकलजों में बहुपद नहीं है अतः घात अपरिभाषित है।"
        ]
      }
    },
    "maths-differential-equations_Q011": {
      "correctOption": 0,
      "explanation": {
        "en": "Integrating gives y(x) = 2x^2 + 3; thus y(1) = 2 + 3 = 5.",
        "hi": "समाकलन करने पर y(x) = 2x^2 + 3, अतः y(1) = 5।"
      },
      "steps": {
        "en": [
          "Integrating gives y(x) = 2x^2 + 3; thus y(1) = 2 + 3 = 5."
        ],
        "hi": [
          "समाकलन करने पर y(x) = 2x^2 + 3, अतः y(1) = 5।"
        ]
      }
    },
    "maths-differential-equations_Q012": {
      "correctOption": 2,
      "explanation": {
        "en": "IF = exp(∫(2/x)dx) = exp(2 ln x) = x^2.",
        "hi": "समाकलन गुणक IF = e^(∫(2/x)dx) = e^(2 ln x) = x^2।"
      },
      "steps": {
        "en": [
          "IF = exp(∫(2/x)dx) = exp(2 ln x) = x^2."
        ],
        "hi": [
          "समाकलन गुणक IF = e^(∫(2/x)dx) = e^(2 ln x) = x^2।"
        ]
      }
    },
    "maths-differential-equations_Q013": {
      "correctOption": 0,
      "explanation": {
        "en": "Integrating factor IF = exp(∫2 dx) = e^(2x).",
        "hi": "समाकलन गुणक IF = e^(∫2 dx) = e^(2x)।"
      },
      "steps": {
        "en": [
          "Integrating factor IF = exp(∫2 dx) = e^(2x)."
        ],
        "hi": [
          "समाकलन गुणक IF = e^(∫2 dx) = e^(2x)।"
        ]
      }
    },
    "maths-differential-equations_Q014": {
      "correctOption": 0,
      "explanation": {
        "en": "Since y(t) = y₀e^(kt), equal time steps multiply by the same factor 2: y(4) = 20 × 2 = 40.",
        "hi": "चरघातांकी नियम से समान समय अंतराल में मान 2 गुना होता है: y(4) = 40।"
      },
      "steps": {
        "en": [
          "Since y(t) = y₀e^(kt), equal time steps multiply by the same factor 2: y(4) = 20 × 2 = 40."
        ],
        "hi": [
          "चरघातांकी नियम से समान समय अंतराल में मान 2 गुना होता है: y(4) = 40।"
        ]
      }
    },
    "maths-differential-equations_Q015": {
      "correctOption": 2,
      "explanation": {
        "en": "Exactness requires ∂M/∂y = ∂N/∂x ⇒ 4 = k.",
        "hi": "यथार्थता शर्त ∂M/∂y = ∂N/∂x से k = 4।"
      },
      "steps": {
        "en": [
          "Exactness requires ∂M/∂y = ∂N/∂x ⇒ 4 = k."
        ],
        "hi": [
          "यथार्थता शर्त ∂M/∂y = ∂N/∂x से k = 4।"
        ]
      }
    },
    "maths-differential-equations_Q016": {
      "correctOption": 0,
      "explanation": {
        "en": "Eliminating 2 independent arbitrary constants requires 2 differentiations, yielding order 2.",
        "hi": "2 स्वतंत्र अचरों को हटाने हेतु 2 बार अवकलन आवश्यक है, अतः कोटि 2 होगी।"
      },
      "steps": {
        "en": [
          "Eliminating 2 independent arbitrary constants requires 2 differentiations, yielding order 2."
        ],
        "hi": [
          "2 स्वतंत्र अचरों को हटाने हेतु 2 बार अवकलन आवश्यक है, अतः कोटि 2 होगी।"
        ]
      }
    },
    "maths-differential-equations_Q017": {
      "correctOption": 1,
      "explanation": {
        "en": "Dividing by (1+y²) gives dx/dy + [2/(1+y²)]x = ..., so IF = exp(∫2/(1+y²) dy) = e^(2 tan⁻¹y).",
        "hi": "(1+y²) से भाग देने पर IF = exp(∫2/(1+y²) dy) = e^(2 tan⁻¹y) प्राप्त होता है।"
      },
      "steps": {
        "en": [
          "Dividing by (1+y²) gives dx/dy + [2/(1+y²)]x = ..., so IF = exp(∫2/(1+y²) dy) = e^(2 tan⁻¹y)."
        ],
        "hi": [
          "(1+y²) से भाग देने पर IF = exp(∫2/(1+y²) dy) = e^(2 tan⁻¹y) प्राप्त होता है।"
        ]
      }
    },
    "maths-differential-equations_Q018": {
      "correctOption": 0,
      "explanation": {
        "en": "Slope of family is dy/dx = 2y/x; replacing by −dx/dy gives dy/dx = −x/(2y) ⇒ x² + 2y² = C.",
        "hi": "दिए कुल की ढाल 2y/x है; −dx/dy रखने पर x dx + 2y dy = 0 ⇒ x² + 2y² = C।"
      },
      "steps": {
        "en": [
          "Slope of family is dy/dx = 2y/x; replacing by −dx/dy gives dy/dx = −x/(2y) ⇒ x² + 2y² = C."
        ],
        "hi": [
          "दिए कुल की ढाल 2y/x है; −dx/dy रखने पर x dx + 2y dy = 0 ⇒ x² + 2y² = C।"
        ]
      }
    },
    "maths-differential-equations_Q019": {
      "correctOption": 3,
      "explanation": {
        "en": "Setting y = vx gives x(dv/dx) = 1 ⇒ v = ln x + C; y(1) = 1 ⇒ C = 1, so y(e) = e(1 + 1) = 2e.",
        "hi": "y = vx रखने पर y = x(ln x + 1) मिलता है, अतः y(e) = 2e।"
      },
      "steps": {
        "en": [
          "Setting y = vx gives x(dv/dx) = 1 ⇒ v = ln x + C; y(1) = 1 ⇒ C = 1, so y(e) = e(1 + 1) = 2e."
        ],
        "hi": [
          "y = vx रखने पर y = x(ln x + 1) मिलता है, अतः y(e) = 2e।"
        ]
      }
    },
    "maths-differential-equations_Q020": {
      "correctOption": 2,
      "explanation": {
        "en": "Recognizing d(xy)/dx = 3x² gives xy = 1x³ + C; y(1) = 3 ⇒ C = 2, hence 2y(2) = 8 + 2 ⇒ y(2) = 5.",
        "hi": "d(xy)/dx = 3x² से xy = 1x³ + 2 मिलता है, अतः y(2) = 5।"
      },
      "steps": {
        "en": [
          "Recognizing d(xy)/dx = 3x² gives xy = 1x³ + C; y(1) = 3 ⇒ C = 2, hence 2y(2) = 8 + 2 ⇒ y(2) = 5."
        ],
        "hi": [
          "d(xy)/dx = 3x² से xy = 1x³ + 2 मिलता है, अतः y(2) = 5।"
        ]
      }
    },
    "maths-differential-equations_Q021": {
      "correctOption": 0,
      "explanation": {
        "en": "The highest derivative is order 3, and its highest power is 1.",
        "hi": "उच्चतम अवकलज की कोटि 3 और उसकी घात 1 है।"
      },
      "steps": {
        "en": [
          "The highest derivative is order 3, and its highest power is 1."
        ],
        "hi": [
          "उच्चतम अवकलज की कोटि 3 और उसकी घात 1 है।"
        ]
      }
    },
    "maths-differential-equations_Q022": {
      "correctOption": 2,
      "explanation": {
        "en": "Highest derivative order is 2, and cos(d²y/dx²) makes the ODE non-polynomial in derivatives, so degree is not defined.",
        "hi": "उच्चतम कोटि 2 है, तथा cos(d²y/dx²) के कारण समीकरण अवकलजों में बहुपद नहीं है अतः घात अपरिभाषित है।"
      },
      "steps": {
        "en": [
          "Highest derivative order is 2, and cos(d²y/dx²) makes the ODE non-polynomial in derivatives, so degree is not defined."
        ],
        "hi": [
          "उच्चतम कोटि 2 है, तथा cos(d²y/dx²) के कारण समीकरण अवकलजों में बहुपद नहीं है अतः घात अपरिभाषित है।"
        ]
      }
    },
    "maths-differential-equations_Q023": {
      "correctOption": 0,
      "explanation": {
        "en": "Integrating gives y(x) = 3x^2 + 4; thus y(1) = 3 + 4 = 7.",
        "hi": "समाकलन करने पर y(x) = 3x^2 + 4, अतः y(1) = 7।"
      },
      "steps": {
        "en": [
          "Integrating gives y(x) = 3x^2 + 4; thus y(1) = 3 + 4 = 7."
        ],
        "hi": [
          "समाकलन करने पर y(x) = 3x^2 + 4, अतः y(1) = 7।"
        ]
      }
    },
    "maths-differential-equations_Q024": {
      "correctOption": 1,
      "explanation": {
        "en": "IF = exp(∫(3/x)dx) = exp(3 ln x) = x^3.",
        "hi": "समाकलन गुणक IF = e^(∫(3/x)dx) = e^(3 ln x) = x^3।"
      },
      "steps": {
        "en": [
          "IF = exp(∫(3/x)dx) = exp(3 ln x) = x^3."
        ],
        "hi": [
          "समाकलन गुणक IF = e^(∫(3/x)dx) = e^(3 ln x) = x^3।"
        ]
      }
    },
    "maths-differential-equations_Q025": {
      "correctOption": 0,
      "explanation": {
        "en": "Since y(t) = y₀e^(kt), equal time steps multiply by the same factor 3: y(4) = 60 × 3 = 180.",
        "hi": "चरघातांकी नियम से समान समय अंतराल में मान 3 गुना होता है: y(4) = 180।"
      },
      "steps": {
        "en": [
          "Since y(t) = y₀e^(kt), equal time steps multiply by the same factor 3: y(4) = 60 × 3 = 180."
        ],
        "hi": [
          "चरघातांकी नियम से समान समय अंतराल में मान 3 गुना होता है: y(4) = 180।"
        ]
      }
    },
    "maths-differential-equations_Q026": {
      "correctOption": 2,
      "explanation": {
        "en": "Exactness requires ∂M/∂y = ∂N/∂x ⇒ 6 = k.",
        "hi": "यथार्थता शर्त ∂M/∂y = ∂N/∂x से k = 6।"
      },
      "steps": {
        "en": [
          "Exactness requires ∂M/∂y = ∂N/∂x ⇒ 6 = k."
        ],
        "hi": [
          "यथार्थता शर्त ∂M/∂y = ∂N/∂x से k = 6।"
        ]
      }
    },
    "maths-differential-equations_Q027": {
      "correctOption": 0,
      "explanation": {
        "en": "Eliminating 3 independent arbitrary constants requires 3 differentiations, yielding order 3.",
        "hi": "3 स्वतंत्र अचरों को हटाने हेतु 3 बार अवकलन आवश्यक है, अतः कोटि 3 होगी।"
      },
      "steps": {
        "en": [
          "Eliminating 3 independent arbitrary constants requires 3 differentiations, yielding order 3."
        ],
        "hi": [
          "3 स्वतंत्र अचरों को हटाने हेतु 3 बार अवकलन आवश्यक है, अतः कोटि 3 होगी।"
        ]
      }
    },
    "maths-differential-equations_Q028": {
      "correctOption": 3,
      "explanation": {
        "en": "Slope of family is dy/dx = 3y/x; replacing by −dx/dy gives dy/dx = −x/(3y) ⇒ x² + 3y² = C.",
        "hi": "दिए कुल की ढाल 3y/x है; −dx/dy रखने पर x dx + 3y dy = 0 ⇒ x² + 3y² = C।"
      },
      "steps": {
        "en": [
          "Slope of family is dy/dx = 3y/x; replacing by −dx/dy gives dy/dx = −x/(3y) ⇒ x² + 3y² = C."
        ],
        "hi": [
          "दिए कुल की ढाल 3y/x है; −dx/dy रखने पर x dx + 3y dy = 0 ⇒ x² + 3y² = C।"
        ]
      }
    },
    "maths-differential-equations_Q029": {
      "correctOption": 0,
      "explanation": {
        "en": "Setting y = vx gives x(dv/dx) = 1 ⇒ v = ln x + C; y(1) = 2 ⇒ C = 2, so y(e) = e(1 + 2) = 3e.",
        "hi": "y = vx रखने पर y = x(ln x + 2) मिलता है, अतः y(e) = 3e।"
      },
      "steps": {
        "en": [
          "Setting y = vx gives x(dv/dx) = 1 ⇒ v = ln x + C; y(1) = 2 ⇒ C = 2, so y(e) = e(1 + 2) = 3e."
        ],
        "hi": [
          "y = vx रखने पर y = x(ln x + 2) मिलता है, अतः y(e) = 3e।"
        ]
      }
    },
    "maths-differential-equations_Q030": {
      "correctOption": 1,
      "explanation": {
        "en": "Recognizing d(xy)/dx = 6x² gives xy = 2x³ + C; y(1) = 4 ⇒ C = 2, hence 2y(2) = 16 + 2 ⇒ y(2) = 9.",
        "hi": "d(xy)/dx = 6x² से xy = 2x³ + 2 मिलता है, अतः y(2) = 9।"
      },
      "steps": {
        "en": [
          "Recognizing d(xy)/dx = 6x² gives xy = 2x³ + C; y(1) = 4 ⇒ C = 2, hence 2y(2) = 16 + 2 ⇒ y(2) = 9."
        ],
        "hi": [
          "d(xy)/dx = 6x² से xy = 2x³ + 2 मिलता है, अतः y(2) = 9।"
        ]
      }
    },
    "maths-differential-equations_Q031": {
      "correctOption": 3,
      "explanation": {
        "en": "The highest derivative is order 4, and its highest power is 1.",
        "hi": "उच्चतम अवकलज की कोटि 4 और उसकी घात 1 है।"
      },
      "steps": {
        "en": [
          "The highest derivative is order 4, and its highest power is 1."
        ],
        "hi": [
          "उच्चतम अवकलज की कोटि 4 और उसकी घात 1 है।"
        ]
      }
    },
    "maths-differential-equations_Q032": {
      "correctOption": 2,
      "explanation": {
        "en": "Integrating gives y(x) = 4x^2 + 5; thus y(1) = 4 + 5 = 9.",
        "hi": "समाकलन करने पर y(x) = 4x^2 + 5, अतः y(1) = 9।"
      },
      "steps": {
        "en": [
          "Integrating gives y(x) = 4x^2 + 5; thus y(1) = 4 + 5 = 9."
        ],
        "hi": [
          "समाकलन करने पर y(x) = 4x^2 + 5, अतः y(1) = 9।"
        ]
      }
    },
    "maths-differential-equations_Q033": {
      "correctOption": 0,
      "explanation": {
        "en": "IF = exp(∫(4/x)dx) = exp(4 ln x) = x^4.",
        "hi": "समाकलन गुणक IF = e^(∫(4/x)dx) = e^(4 ln x) = x^4।"
      },
      "steps": {
        "en": [
          "IF = exp(∫(4/x)dx) = exp(4 ln x) = x^4."
        ],
        "hi": [
          "समाकलन गुणक IF = e^(∫(4/x)dx) = e^(4 ln x) = x^4।"
        ]
      }
    },
    "maths-differential-equations_Q034": {
      "correctOption": 2,
      "explanation": {
        "en": "Integrating factor IF = exp(∫4 dx) = e^(4x).",
        "hi": "समाकलन गुणक IF = e^(∫4 dx) = e^(4x)।"
      },
      "steps": {
        "en": [
          "Integrating factor IF = exp(∫4 dx) = e^(4x)."
        ],
        "hi": [
          "समाकलन गुणक IF = e^(∫4 dx) = e^(4x)।"
        ]
      }
    },
    "maths-differential-equations_Q035": {
      "correctOption": 2,
      "explanation": {
        "en": "Since y(t) = y₀e^(kt), equal time steps multiply by the same factor 4: y(4) = 120 × 4 = 480.",
        "hi": "चरघातांकी नियम से समान समय अंतराल में मान 4 गुना होता है: y(4) = 480।"
      },
      "steps": {
        "en": [
          "Since y(t) = y₀e^(kt), equal time steps multiply by the same factor 4: y(4) = 120 × 4 = 480."
        ],
        "hi": [
          "चरघातांकी नियम से समान समय अंतराल में मान 4 गुना होता है: y(4) = 480।"
        ]
      }
    },
    "maths-differential-equations_Q036": {
      "correctOption": 3,
      "explanation": {
        "en": "Exactness requires ∂M/∂y = ∂N/∂x ⇒ 8 = k.",
        "hi": "यथार्थता शर्त ∂M/∂y = ∂N/∂x से k = 8।"
      },
      "steps": {
        "en": [
          "Exactness requires ∂M/∂y = ∂N/∂x ⇒ 8 = k."
        ],
        "hi": [
          "यथार्थता शर्त ∂M/∂y = ∂N/∂x से k = 8।"
        ]
      }
    },
    "maths-differential-equations_Q037": {
      "correctOption": 2,
      "explanation": {
        "en": "Eliminating 4 independent arbitrary constants requires 4 differentiations, yielding order 4.",
        "hi": "4 स्वतंत्र अचरों को हटाने हेतु 4 बार अवकलन आवश्यक है, अतः कोटि 4 होगी।"
      },
      "steps": {
        "en": [
          "Eliminating 4 independent arbitrary constants requires 4 differentiations, yielding order 4."
        ],
        "hi": [
          "4 स्वतंत्र अचरों को हटाने हेतु 4 बार अवकलन आवश्यक है, अतः कोटि 4 होगी।"
        ]
      }
    },
    "maths-differential-equations_Q038": {
      "correctOption": 1,
      "explanation": {
        "en": "Slope of family is dy/dx = 4y/x; replacing by −dx/dy gives dy/dx = −x/(4y) ⇒ x² + 4y² = C.",
        "hi": "दिए कुल की ढाल 4y/x है; −dx/dy रखने पर x dx + 4y dy = 0 ⇒ x² + 4y² = C।"
      },
      "steps": {
        "en": [
          "Slope of family is dy/dx = 4y/x; replacing by −dx/dy gives dy/dx = −x/(4y) ⇒ x² + 4y² = C."
        ],
        "hi": [
          "दिए कुल की ढाल 4y/x है; −dx/dy रखने पर x dx + 4y dy = 0 ⇒ x² + 4y² = C।"
        ]
      }
    },
    "maths-differential-equations_Q039": {
      "correctOption": 2,
      "explanation": {
        "en": "Setting y = vx gives x(dv/dx) = 1 ⇒ v = ln x + C; y(1) = 3 ⇒ C = 3, so y(e) = e(1 + 3) = 4e.",
        "hi": "y = vx रखने पर y = x(ln x + 3) मिलता है, अतः y(e) = 4e।"
      },
      "steps": {
        "en": [
          "Setting y = vx gives x(dv/dx) = 1 ⇒ v = ln x + C; y(1) = 3 ⇒ C = 3, so y(e) = e(1 + 3) = 4e."
        ],
        "hi": [
          "y = vx रखने पर y = x(ln x + 3) मिलता है, अतः y(e) = 4e।"
        ]
      }
    },
    "maths-differential-equations_Q040": {
      "correctOption": 0,
      "explanation": {
        "en": "Recognizing d(xy)/dx = 9x² gives xy = 3x³ + C; y(1) = 5 ⇒ C = 2, hence 2y(2) = 24 + 2 ⇒ y(2) = 13.",
        "hi": "d(xy)/dx = 9x² से xy = 3x³ + 2 मिलता है, अतः y(2) = 13।"
      },
      "steps": {
        "en": [
          "Recognizing d(xy)/dx = 9x² gives xy = 3x³ + C; y(1) = 5 ⇒ C = 2, hence 2y(2) = 24 + 2 ⇒ y(2) = 13."
        ],
        "hi": [
          "d(xy)/dx = 9x² से xy = 3x³ + 2 मिलता है, अतः y(2) = 13।"
        ]
      }
    },
    "maths-differential-equations_Q041": {
      "correctOption": 1,
      "explanation": {
        "en": "The highest derivative is order 2, and its highest power is 2.",
        "hi": "उच्चतम अवकलज की कोटि 2 और उसकी घात 2 है।"
      },
      "steps": {
        "en": [
          "The highest derivative is order 2, and its highest power is 2."
        ],
        "hi": [
          "उच्चतम अवकलज की कोटि 2 और उसकी घात 2 है।"
        ]
      }
    },
    "maths-differential-equations_Q042": {
      "correctOption": 1,
      "explanation": {
        "en": "Integrating gives y(x) = 5x^2 + 6; thus y(1) = 5 + 6 = 11.",
        "hi": "समाकलन करने पर y(x) = 5x^2 + 6, अतः y(1) = 11।"
      },
      "steps": {
        "en": [
          "Integrating gives y(x) = 5x^2 + 6; thus y(1) = 5 + 6 = 11."
        ],
        "hi": [
          "समाकलन करने पर y(x) = 5x^2 + 6, अतः y(1) = 11।"
        ]
      }
    },
    "maths-differential-equations_Q043": {
      "correctOption": 2,
      "explanation": {
        "en": "IF = exp(∫(5/x)dx) = exp(5 ln x) = x^5.",
        "hi": "समाकलन गुणक IF = e^(∫(5/x)dx) = e^(5 ln x) = x^5।"
      },
      "steps": {
        "en": [
          "IF = exp(∫(5/x)dx) = exp(5 ln x) = x^5."
        ],
        "hi": [
          "समाकलन गुणक IF = e^(∫(5/x)dx) = e^(5 ln x) = x^5।"
        ]
      }
    },
    "maths-differential-equations_Q044": {
      "correctOption": 2,
      "explanation": {
        "en": "Integrating factor IF = exp(∫5 dx) = e^(5x).",
        "hi": "समाकलन गुणक IF = e^(∫5 dx) = e^(5x)।"
      },
      "steps": {
        "en": [
          "Integrating factor IF = exp(∫5 dx) = e^(5x)."
        ],
        "hi": [
          "समाकलन गुणक IF = e^(∫5 dx) = e^(5x)।"
        ]
      }
    },
    "maths-differential-equations_Q045": {
      "correctOption": 0,
      "explanation": {
        "en": "Since y(t) = y₀e^(kt), equal time steps multiply by the same factor 5: y(4) = 200 × 5 = 1000.",
        "hi": "चरघातांकी नियम से समान समय अंतराल में मान 5 गुना होता है: y(4) = 1000।"
      },
      "steps": {
        "en": [
          "Since y(t) = y₀e^(kt), equal time steps multiply by the same factor 5: y(4) = 200 × 5 = 1000."
        ],
        "hi": [
          "चरघातांकी नियम से समान समय अंतराल में मान 5 गुना होता है: y(4) = 1000।"
        ]
      }
    },
    "maths-differential-equations_Q046": {
      "correctOption": 2,
      "explanation": {
        "en": "Exactness requires ∂M/∂y = ∂N/∂x ⇒ 10 = k.",
        "hi": "यथार्थता शर्त ∂M/∂y = ∂N/∂x से k = 10।"
      },
      "steps": {
        "en": [
          "Exactness requires ∂M/∂y = ∂N/∂x ⇒ 10 = k."
        ],
        "hi": [
          "यथार्थता शर्त ∂M/∂y = ∂N/∂x से k = 10।"
        ]
      }
    },
    "maths-differential-equations_Q047": {
      "correctOption": 1,
      "explanation": {
        "en": "Eliminating 5 independent arbitrary constants requires 5 differentiations, yielding order 5.",
        "hi": "5 स्वतंत्र अचरों को हटाने हेतु 5 बार अवकलन आवश्यक है, अतः कोटि 5 होगी।"
      },
      "steps": {
        "en": [
          "Eliminating 5 independent arbitrary constants requires 5 differentiations, yielding order 5."
        ],
        "hi": [
          "5 स्वतंत्र अचरों को हटाने हेतु 5 बार अवकलन आवश्यक है, अतः कोटि 5 होगी।"
        ]
      }
    },
    "maths-differential-equations_Q048": {
      "correctOption": 1,
      "explanation": {
        "en": "Slope of family is dy/dx = 5y/x; replacing by −dx/dy gives dy/dx = −x/(5y) ⇒ x² + 5y² = C.",
        "hi": "दिए कुल की ढाल 5y/x है; −dx/dy रखने पर x dx + 5y dy = 0 ⇒ x² + 5y² = C।"
      },
      "steps": {
        "en": [
          "Slope of family is dy/dx = 5y/x; replacing by −dx/dy gives dy/dx = −x/(5y) ⇒ x² + 5y² = C."
        ],
        "hi": [
          "दिए कुल की ढाल 5y/x है; −dx/dy रखने पर x dx + 5y dy = 0 ⇒ x² + 5y² = C।"
        ]
      }
    },
    "maths-differential-equations_Q049": {
      "correctOption": 3,
      "explanation": {
        "en": "Setting y = vx gives x(dv/dx) = 1 ⇒ v = ln x + C; y(1) = 4 ⇒ C = 4, so y(e) = e(1 + 4) = 5e.",
        "hi": "y = vx रखने पर y = x(ln x + 4) मिलता है, अतः y(e) = 5e।"
      },
      "steps": {
        "en": [
          "Setting y = vx gives x(dv/dx) = 1 ⇒ v = ln x + C; y(1) = 4 ⇒ C = 4, so y(e) = e(1 + 4) = 5e."
        ],
        "hi": [
          "y = vx रखने पर y = x(ln x + 4) मिलता है, अतः y(e) = 5e।"
        ]
      }
    },
    "maths-differential-equations_Q050": {
      "correctOption": 2,
      "explanation": {
        "en": "Recognizing d(xy)/dx = 12x² gives xy = 4x³ + C; y(1) = 6 ⇒ C = 2, hence 2y(2) = 32 + 2 ⇒ y(2) = 17.",
        "hi": "d(xy)/dx = 12x² से xy = 4x³ + 2 मिलता है, अतः y(2) = 17।"
      },
      "steps": {
        "en": [
          "Recognizing d(xy)/dx = 12x² gives xy = 4x³ + C; y(1) = 6 ⇒ C = 2, hence 2y(2) = 32 + 2 ⇒ y(2) = 17."
        ],
        "hi": [
          "d(xy)/dx = 12x² से xy = 4x³ + 2 मिलता है, अतः y(2) = 17।"
        ]
      }
    },
    "maths-differential-equations_Q051": {
      "correctOption": 1,
      "explanation": {
        "en": "The highest derivative is order 3, and its highest power is 2.",
        "hi": "उच्चतम अवकलज की कोटि 3 और उसकी घात 2 है।"
      },
      "steps": {
        "en": [
          "The highest derivative is order 3, and its highest power is 2."
        ],
        "hi": [
          "उच्चतम अवकलज की कोटि 3 और उसकी घात 2 है।"
        ]
      }
    },
    "maths-differential-equations_Q052": {
      "correctOption": 3,
      "explanation": {
        "en": "Highest derivative order is 1, and sin(dy/dx) makes the ODE non-polynomial in derivatives, so degree is not defined.",
        "hi": "उच्चतम कोटि 1 है, तथा sin(dy/dx) के कारण समीकरण अवकलजों में बहुपद नहीं है अतः घात अपरिभाषित है।"
      },
      "steps": {
        "en": [
          "Highest derivative order is 1, and sin(dy/dx) makes the ODE non-polynomial in derivatives, so degree is not defined."
        ],
        "hi": [
          "उच्चतम कोटि 1 है, तथा sin(dy/dx) के कारण समीकरण अवकलजों में बहुपद नहीं है अतः घात अपरिभाषित है।"
        ]
      }
    },
    "maths-differential-equations_Q053": {
      "correctOption": 3,
      "explanation": {
        "en": "Integrating gives y(x) = 6x^2 + 3; thus y(1) = 6 + 3 = 9.",
        "hi": "समाकलन करने पर y(x) = 6x^2 + 3, अतः y(1) = 9।"
      },
      "steps": {
        "en": [
          "Integrating gives y(x) = 6x^2 + 3; thus y(1) = 6 + 3 = 9."
        ],
        "hi": [
          "समाकलन करने पर y(x) = 6x^2 + 3, अतः y(1) = 9।"
        ]
      }
    },
    "maths-differential-equations_Q054": {
      "correctOption": 2,
      "explanation": {
        "en": "IF = exp(∫(6/x)dx) = exp(6 ln x) = x^6.",
        "hi": "समाकलन गुणक IF = e^(∫(6/x)dx) = e^(6 ln x) = x^6।"
      },
      "steps": {
        "en": [
          "IF = exp(∫(6/x)dx) = exp(6 ln x) = x^6."
        ],
        "hi": [
          "समाकलन गुणक IF = e^(∫(6/x)dx) = e^(6 ln x) = x^6।"
        ]
      }
    },
    "maths-differential-equations_Q055": {
      "correctOption": 2,
      "explanation": {
        "en": "Integrating factor IF = exp(∫6 dx) = e^(6x).",
        "hi": "समाकलन गुणक IF = e^(∫6 dx) = e^(6x)।"
      },
      "steps": {
        "en": [
          "Integrating factor IF = exp(∫6 dx) = e^(6x)."
        ],
        "hi": [
          "समाकलन गुणक IF = e^(∫6 dx) = e^(6x)।"
        ]
      }
    },
    "maths-differential-equations_Q056": {
      "correctOption": 1,
      "explanation": {
        "en": "Since y(t) = y₀e^(kt), equal time steps multiply by the same factor 2: y(4) = 100 × 2 = 200.",
        "hi": "चरघातांकी नियम से समान समय अंतराल में मान 2 गुना होता है: y(4) = 200।"
      },
      "steps": {
        "en": [
          "Since y(t) = y₀e^(kt), equal time steps multiply by the same factor 2: y(4) = 100 × 2 = 200."
        ],
        "hi": [
          "चरघातांकी नियम से समान समय अंतराल में मान 2 गुना होता है: y(4) = 200।"
        ]
      }
    },
    "maths-differential-equations_Q057": {
      "correctOption": 3,
      "explanation": {
        "en": "Exactness requires ∂M/∂y = ∂N/∂x ⇒ 12 = k.",
        "hi": "यथार्थता शर्त ∂M/∂y = ∂N/∂x से k = 12।"
      },
      "steps": {
        "en": [
          "Exactness requires ∂M/∂y = ∂N/∂x ⇒ 12 = k."
        ],
        "hi": [
          "यथार्थता शर्त ∂M/∂y = ∂N/∂x से k = 12।"
        ]
      }
    },
    "maths-differential-equations_Q058": {
      "correctOption": 2,
      "explanation": {
        "en": "Eliminating 2 independent arbitrary constants requires 2 differentiations, yielding order 2.",
        "hi": "2 स्वतंत्र अचरों को हटाने हेतु 2 बार अवकलन आवश्यक है, अतः कोटि 2 होगी।"
      },
      "steps": {
        "en": [
          "Eliminating 2 independent arbitrary constants requires 2 differentiations, yielding order 2."
        ],
        "hi": [
          "2 स्वतंत्र अचरों को हटाने हेतु 2 बार अवकलन आवश्यक है, अतः कोटि 2 होगी।"
        ]
      }
    },
    "maths-differential-equations_Q059": {
      "correctOption": 1,
      "explanation": {
        "en": "Slope of family is dy/dx = 6y/x; replacing by −dx/dy gives dy/dx = −x/(6y) ⇒ x² + 6y² = C.",
        "hi": "दिए कुल की ढाल 6y/x है; −dx/dy रखने पर x dx + 6y dy = 0 ⇒ x² + 6y² = C।"
      },
      "steps": {
        "en": [
          "Slope of family is dy/dx = 6y/x; replacing by −dx/dy gives dy/dx = −x/(6y) ⇒ x² + 6y² = C."
        ],
        "hi": [
          "दिए कुल की ढाल 6y/x है; −dx/dy रखने पर x dx + 6y dy = 0 ⇒ x² + 6y² = C।"
        ]
      }
    },
    "maths-differential-equations_Q060": {
      "correctOption": 1,
      "explanation": {
        "en": "Setting y = vx gives x(dv/dx) = 1 ⇒ v = ln x + C; y(1) = 5 ⇒ C = 5, so y(e) = e(1 + 5) = 6e.",
        "hi": "y = vx रखने पर y = x(ln x + 5) मिलता है, अतः y(e) = 6e।"
      },
      "steps": {
        "en": [
          "Setting y = vx gives x(dv/dx) = 1 ⇒ v = ln x + C; y(1) = 5 ⇒ C = 5, so y(e) = e(1 + 5) = 6e."
        ],
        "hi": [
          "y = vx रखने पर y = x(ln x + 5) मिलता है, अतः y(e) = 6e।"
        ]
      }
    },
    "maths-differential-equations_Q061": {
      "correctOption": 1,
      "explanation": {
        "en": "Recognizing d(xy)/dx = 15x² gives xy = 5x³ + C; y(1) = 7 ⇒ C = 2, hence 2y(2) = 40 + 2 ⇒ y(2) = 21.",
        "hi": "d(xy)/dx = 15x² से xy = 5x³ + 2 मिलता है, अतः y(2) = 21।"
      },
      "steps": {
        "en": [
          "Recognizing d(xy)/dx = 15x² gives xy = 5x³ + C; y(1) = 7 ⇒ C = 2, hence 2y(2) = 40 + 2 ⇒ y(2) = 21."
        ],
        "hi": [
          "d(xy)/dx = 15x² से xy = 5x³ + 2 मिलता है, अतः y(2) = 21।"
        ]
      }
    },
    "maths-differential-equations_Q062": {
      "correctOption": 3,
      "explanation": {
        "en": "The highest derivative is order 4, and its highest power is 2.",
        "hi": "उच्चतम अवकलज की कोटि 4 और उसकी घात 2 है।"
      },
      "steps": {
        "en": [
          "The highest derivative is order 4, and its highest power is 2."
        ],
        "hi": [
          "उच्चतम अवकलज की कोटि 4 और उसकी घात 2 है।"
        ]
      }
    },
    "maths-differential-equations_Q063": {
      "correctOption": 1,
      "explanation": {
        "en": "Highest derivative order is 2, and cos(d²y/dx²) makes the ODE non-polynomial in derivatives, so degree is not defined.",
        "hi": "उच्चतम कोटि 2 है, तथा cos(d²y/dx²) के कारण समीकरण अवकलजों में बहुपद नहीं है अतः घात अपरिभाषित है।"
      },
      "steps": {
        "en": [
          "Highest derivative order is 2, and cos(d²y/dx²) makes the ODE non-polynomial in derivatives, so degree is not defined."
        ],
        "hi": [
          "उच्चतम कोटि 2 है, तथा cos(d²y/dx²) के कारण समीकरण अवकलजों में बहुपद नहीं है अतः घात अपरिभाषित है।"
        ]
      }
    },
    "maths-differential-equations_Q064": {
      "correctOption": 2,
      "explanation": {
        "en": "Integrating gives y(x) = 2x^3 + 4; thus y(1) = 2 + 4 = 6.",
        "hi": "समाकलन करने पर y(x) = 2x^3 + 4, अतः y(1) = 6।"
      },
      "steps": {
        "en": [
          "Integrating gives y(x) = 2x^3 + 4; thus y(1) = 2 + 4 = 6."
        ],
        "hi": [
          "समाकलन करने पर y(x) = 2x^3 + 4, अतः y(1) = 6।"
        ]
      }
    },
    "maths-differential-equations_Q065": {
      "correctOption": 0,
      "explanation": {
        "en": "IF = exp(∫(7/x)dx) = exp(7 ln x) = x^7.",
        "hi": "समाकलन गुणक IF = e^(∫(7/x)dx) = e^(7 ln x) = x^7।"
      },
      "steps": {
        "en": [
          "IF = exp(∫(7/x)dx) = exp(7 ln x) = x^7."
        ],
        "hi": [
          "समाकलन गुणक IF = e^(∫(7/x)dx) = e^(7 ln x) = x^7।"
        ]
      }
    },
    "maths-differential-equations_Q066": {
      "correctOption": 2,
      "explanation": {
        "en": "Since y(t) = y₀e^(kt), equal time steps multiply by the same factor 3: y(4) = 180 × 3 = 540.",
        "hi": "चरघातांकी नियम से समान समय अंतराल में मान 3 गुना होता है: y(4) = 540।"
      },
      "steps": {
        "en": [
          "Since y(t) = y₀e^(kt), equal time steps multiply by the same factor 3: y(4) = 180 × 3 = 540."
        ],
        "hi": [
          "चरघातांकी नियम से समान समय अंतराल में मान 3 गुना होता है: y(4) = 540।"
        ]
      }
    },
    "maths-differential-equations_Q067": {
      "correctOption": 0,
      "explanation": {
        "en": "Exactness requires ∂M/∂y = ∂N/∂x ⇒ 14 = k.",
        "hi": "यथार्थता शर्त ∂M/∂y = ∂N/∂x से k = 14।"
      },
      "steps": {
        "en": [
          "Exactness requires ∂M/∂y = ∂N/∂x ⇒ 14 = k."
        ],
        "hi": [
          "यथार्थता शर्त ∂M/∂y = ∂N/∂x से k = 14।"
        ]
      }
    },
    "maths-differential-equations_Q068": {
      "correctOption": 0,
      "explanation": {
        "en": "Eliminating 3 independent arbitrary constants requires 3 differentiations, yielding order 3.",
        "hi": "3 स्वतंत्र अचरों को हटाने हेतु 3 बार अवकलन आवश्यक है, अतः कोटि 3 होगी।"
      },
      "steps": {
        "en": [
          "Eliminating 3 independent arbitrary constants requires 3 differentiations, yielding order 3."
        ],
        "hi": [
          "3 स्वतंत्र अचरों को हटाने हेतु 3 बार अवकलन आवश्यक है, अतः कोटि 3 होगी।"
        ]
      }
    },
    "maths-differential-equations_Q069": {
      "correctOption": 0,
      "explanation": {
        "en": "Slope of family is dy/dx = 7y/x; replacing by −dx/dy gives dy/dx = −x/(7y) ⇒ x² + 7y² = C.",
        "hi": "दिए कुल की ढाल 7y/x है; −dx/dy रखने पर x dx + 7y dy = 0 ⇒ x² + 7y² = C।"
      },
      "steps": {
        "en": [
          "Slope of family is dy/dx = 7y/x; replacing by −dx/dy gives dy/dx = −x/(7y) ⇒ x² + 7y² = C."
        ],
        "hi": [
          "दिए कुल की ढाल 7y/x है; −dx/dy रखने पर x dx + 7y dy = 0 ⇒ x² + 7y² = C।"
        ]
      }
    },
    "maths-differential-equations_Q070": {
      "correctOption": 3,
      "explanation": {
        "en": "Recognizing d(xy)/dx = 3x² gives xy = 1x³ + C; y(1) = 3 ⇒ C = 2, hence 2y(2) = 8 + 2 ⇒ y(2) = 5.",
        "hi": "d(xy)/dx = 3x² से xy = 1x³ + 2 मिलता है, अतः y(2) = 5।"
      },
      "steps": {
        "en": [
          "Recognizing d(xy)/dx = 3x² gives xy = 1x³ + C; y(1) = 3 ⇒ C = 2, hence 2y(2) = 8 + 2 ⇒ y(2) = 5."
        ],
        "hi": [
          "d(xy)/dx = 3x² से xy = 1x³ + 2 मिलता है, अतः y(2) = 5।"
        ]
      }
    },
    "maths-differential-equations_Q071": {
      "correctOption": 2,
      "explanation": {
        "en": "The highest derivative is order 2, and its highest power is 3.",
        "hi": "उच्चतम अवकलज की कोटि 2 और उसकी घात 3 है।"
      },
      "steps": {
        "en": [
          "The highest derivative is order 2, and its highest power is 3."
        ],
        "hi": [
          "उच्चतम अवकलज की कोटि 2 और उसकी घात 3 है।"
        ]
      }
    },
    "maths-differential-equations_Q072": {
      "correctOption": 3,
      "explanation": {
        "en": "Integrating gives y(x) = 3x^3 + 5; thus y(1) = 3 + 5 = 8.",
        "hi": "समाकलन करने पर y(x) = 3x^3 + 5, अतः y(1) = 8।"
      },
      "steps": {
        "en": [
          "Integrating gives y(x) = 3x^3 + 5; thus y(1) = 3 + 5 = 8."
        ],
        "hi": [
          "समाकलन करने पर y(x) = 3x^3 + 5, अतः y(1) = 8।"
        ]
      }
    },
    "maths-differential-equations_Q073": {
      "correctOption": 0,
      "explanation": {
        "en": "IF = exp(∫(2/x)dx) = exp(2 ln x) = x^2.",
        "hi": "समाकलन गुणक IF = e^(∫(2/x)dx) = e^(2 ln x) = x^2।"
      },
      "steps": {
        "en": [
          "IF = exp(∫(2/x)dx) = exp(2 ln x) = x^2."
        ],
        "hi": [
          "समाकलन गुणक IF = e^(∫(2/x)dx) = e^(2 ln x) = x^2।"
        ]
      }
    },
    "maths-differential-equations_Q074": {
      "correctOption": 1,
      "explanation": {
        "en": "Integrating factor IF = exp(∫8 dx) = e^(8x).",
        "hi": "समाकलन गुणक IF = e^(∫8 dx) = e^(8x)।"
      },
      "steps": {
        "en": [
          "Integrating factor IF = exp(∫8 dx) = e^(8x)."
        ],
        "hi": [
          "समाकलन गुणक IF = e^(∫8 dx) = e^(8x)।"
        ]
      }
    },
    "maths-differential-equations_Q075": {
      "correctOption": 0,
      "explanation": {
        "en": "Since y(t) = y₀e^(kt), equal time steps multiply by the same factor 4: y(4) = 40 × 4 = 160.",
        "hi": "चरघातांकी नियम से समान समय अंतराल में मान 4 गुना होता है: y(4) = 160।"
      },
      "steps": {
        "en": [
          "Since y(t) = y₀e^(kt), equal time steps multiply by the same factor 4: y(4) = 40 × 4 = 160."
        ],
        "hi": [
          "चरघातांकी नियम से समान समय अंतराल में मान 4 गुना होता है: y(4) = 160।"
        ]
      }
    },
    "maths-differential-equations_Q076": {
      "correctOption": 1,
      "explanation": {
        "en": "Separating variables: dy/y = 2x dx ⇒ ln|y| = x² + C ⇒ y = 2e^{x²}. At x = 1, y(1) = 2e.",
        "hi": "चर पृथक्करण से y = 2e^{x²}। x = 1 पर y(1) = 2e।"
      },
      "steps": {
        "en": [
          "Separate variables: dy/y = 2x dx.",
          "Use y(0) = 2 ⇒ y(1) = 2e."
        ],
        "hi": [
          "चर पृथक कर समाकलन करें।",
          "y(1) = 2e।"
        ]
      }
    },
    "maths-differential-equations_Q077": {
      "correctOption": 0,
      "explanation": {
        "en": "Eliminating the parameter to find dy/dx and replacing dy/dx with −dx/dy yields x² − y² = k.",
        "hi": "प्राचल विलोपित कर dy/dx के स्थान पर −dx/dy रखने पर x² − y² = k प्राप्त होता है।"
      },
      "steps": {
        "en": [
          "Obtain ODE of family, then replace y' with −1/y'.",
          "Integrate ⇒ x² − y² = k."
        ],
        "hi": [
          "dy/dx को −dx/dy से बदलकर समाकलन करें।",
          "उत्तर: x² − y² = k।"
        ]
      }
    },
    "maths-differential-equations_Q078": {
      "correctOption": 3,
      "explanation": {
        "en": "Exactness requires ∂M/∂y = ∂N/∂x ⇒ 16 = k.",
        "hi": "यथार्थता शर्त ∂M/∂y = ∂N/∂x से k = 16।"
      },
      "steps": {
        "en": [
          "Exactness requires ∂M/∂y = ∂N/∂x ⇒ 16 = k."
        ],
        "hi": [
          "यथार्थता शर्त ∂M/∂y = ∂N/∂x से k = 16।"
        ]
      }
    },
    "maths-differential-equations_Q079": {
      "correctOption": 1,
      "explanation": {
        "en": "Eliminating the parameter to find dy/dx and replacing dy/dx with −dx/dy yields y = kx (lines through origin).",
        "hi": "प्राचल विलोपित कर dy/dx के स्थान पर −dx/dy रखने पर y = kx (lines through origin) प्राप्त होता है।"
      },
      "steps": {
        "en": [
          "Obtain ODE of family, then replace y' with −1/y'.",
          "Integrate ⇒ y = kx (lines through origin)."
        ],
        "hi": [
          "dy/dx को −dx/dy से बदलकर समाकलन करें।",
          "उत्तर: y = kx (lines through origin)।"
        ]
      }
    },
    "maths-differential-equations_Q080": {
      "correctOption": 1,
      "explanation": {
        "en": "Eliminating 4 independent arbitrary constants requires 4 differentiations, yielding order 4.",
        "hi": "4 स्वतंत्र अचरों को हटाने हेतु 4 बार अवकलन आवश्यक है, अतः कोटि 4 होगी।"
      },
      "steps": {
        "en": [
          "Eliminating 4 independent arbitrary constants requires 4 differentiations, yielding order 4."
        ],
        "hi": [
          "4 स्वतंत्र अचरों को हटाने हेतु 4 बार अवकलन आवश्यक है, अतः कोटि 4 होगी।"
        ]
      }
    },
    "maths-differential-equations_Q081": {
      "correctOption": 0,
      "explanation": {
        "en": "Eliminating the parameter to find dy/dx and replacing dy/dx with −dx/dy yields 2x² + y² = k (ellipses).",
        "hi": "प्राचल विलोपित कर dy/dx के स्थान पर −dx/dy रखने पर 2x² + y² = k (ellipses) प्राप्त होता है।"
      },
      "steps": {
        "en": [
          "Obtain ODE of family, then replace y' with −1/y'.",
          "Integrate ⇒ 2x² + y² = k (ellipses)."
        ],
        "hi": [
          "dy/dx को −dx/dy से बदलकर समाकलन करें।",
          "उत्तर: 2x² + y² = k (ellipses)।"
        ]
      }
    },
    "maths-differential-equations_Q082": {
      "correctOption": 0,
      "explanation": {
        "en": "Slope of family is dy/dx = 2y/x; replacing by −dx/dy gives dy/dx = −x/(2y) ⇒ x² + 2y² = C.",
        "hi": "दिए कुल की ढाल 2y/x है; −dx/dy रखने पर x dx + 2y dy = 0 ⇒ x² + 2y² = C।"
      },
      "steps": {
        "en": [
          "Slope of family is dy/dx = 2y/x; replacing by −dx/dy gives dy/dx = −x/(2y) ⇒ x² + 2y² = C."
        ],
        "hi": [
          "दिए कुल की ढाल 2y/x है; −dx/dy रखने पर x dx + 2y dy = 0 ⇒ x² + 2y² = C।"
        ]
      }
    },
    "maths-differential-equations_Q083": {
      "correctOption": 2,
      "explanation": {
        "en": "Setting y = vx gives x(dv/dx) = 1 ⇒ v = ln x + C; y(1) = 7 ⇒ C = 7, so y(e) = e(1 + 7) = 8e.",
        "hi": "y = vx रखने पर y = x(ln x + 7) मिलता है, अतः y(e) = 8e।"
      },
      "steps": {
        "en": [
          "Setting y = vx gives x(dv/dx) = 1 ⇒ v = ln x + C; y(1) = 7 ⇒ C = 7, so y(e) = e(1 + 7) = 8e."
        ],
        "hi": [
          "y = vx रखने पर y = x(ln x + 7) मिलता है, अतः y(e) = 8e।"
        ]
      }
    },
    "maths-differential-equations_Q084": {
      "correctOption": 3,
      "explanation": {
        "en": "Recognizing d(xy)/dx = 6x² gives xy = 2x³ + C; y(1) = 4 ⇒ C = 2, hence 2y(2) = 16 + 2 ⇒ y(2) = 9.",
        "hi": "d(xy)/dx = 6x² से xy = 2x³ + 2 मिलता है, अतः y(2) = 9।"
      },
      "steps": {
        "en": [
          "Recognizing d(xy)/dx = 6x² gives xy = 2x³ + C; y(1) = 4 ⇒ C = 2, hence 2y(2) = 16 + 2 ⇒ y(2) = 9."
        ],
        "hi": [
          "d(xy)/dx = 6x² से xy = 2x³ + 2 मिलता है, अतः y(2) = 9।"
        ]
      }
    },
    "maths-differential-equations_Q085": {
      "correctOption": 1,
      "explanation": {
        "en": "The highest derivative is order 3, and its highest power is 3.",
        "hi": "उच्चतम अवकलज की कोटि 3 और उसकी घात 3 है।"
      },
      "steps": {
        "en": [
          "The highest derivative is order 3, and its highest power is 3."
        ],
        "hi": [
          "उच्चतम अवकलज की कोटि 3 और उसकी घात 3 है।"
        ]
      }
    },
    "maths-differential-equations_Q086": {
      "correctOption": 2,
      "explanation": {
        "en": "Integrating gives y(x) = 4x^3 + 6; thus y(1) = 4 + 6 = 10.",
        "hi": "समाकलन करने पर y(x) = 4x^3 + 6, अतः y(1) = 10।"
      },
      "steps": {
        "en": [
          "Integrating gives y(x) = 4x^3 + 6; thus y(1) = 4 + 6 = 10."
        ],
        "hi": [
          "समाकलन करने पर y(x) = 4x^3 + 6, अतः y(1) = 10।"
        ]
      }
    },
    "maths-differential-equations_Q087": {
      "correctOption": 3,
      "explanation": {
        "en": "IF = exp(∫(3/x)dx) = exp(3 ln x) = x^3.",
        "hi": "समाकलन गुणक IF = e^(∫(3/x)dx) = e^(3 ln x) = x^3।"
      },
      "steps": {
        "en": [
          "IF = exp(∫(3/x)dx) = exp(3 ln x) = x^3."
        ],
        "hi": [
          "समाकलन गुणक IF = e^(∫(3/x)dx) = e^(3 ln x) = x^3।"
        ]
      }
    },
    "maths-differential-equations_Q088": {
      "correctOption": 1,
      "explanation": {
        "en": "Integrating factor IF = exp(∫2 dx) = e^(2x).",
        "hi": "समाकलन गुणक IF = e^(∫2 dx) = e^(2x)।"
      },
      "steps": {
        "en": [
          "Integrating factor IF = exp(∫2 dx) = e^(2x)."
        ],
        "hi": [
          "समाकलन गुणक IF = e^(∫2 dx) = e^(2x)।"
        ]
      }
    },
    "maths-differential-equations_Q089": {
      "correctOption": 1,
      "explanation": {
        "en": "Since y(t) = y₀e^(kt), equal time steps multiply by the same factor 5: y(4) = 100 × 5 = 500.",
        "hi": "चरघातांकी नियम से समान समय अंतराल में मान 5 गुना होता है: y(4) = 500।"
      },
      "steps": {
        "en": [
          "Since y(t) = y₀e^(kt), equal time steps multiply by the same factor 5: y(4) = 100 × 5 = 500."
        ],
        "hi": [
          "चरघातांकी नियम से समान समय अंतराल में मान 5 गुना होता है: y(4) = 500।"
        ]
      }
    },
    "maths-differential-equations_Q090": {
      "correctOption": 0,
      "explanation": {
        "en": "Exactness requires ∂M/∂y = ∂N/∂x ⇒ 18 = k.",
        "hi": "यथार्थता शर्त ∂M/∂y = ∂N/∂x से k = 18।"
      },
      "steps": {
        "en": [
          "Exactness requires ∂M/∂y = ∂N/∂x ⇒ 18 = k."
        ],
        "hi": [
          "यथार्थता शर्त ∂M/∂y = ∂N/∂x से k = 18।"
        ]
      }
    },
    "maths-differential-equations_Q091": {
      "correctOption": 3,
      "explanation": {
        "en": "Eliminating 5 independent arbitrary constants requires 5 differentiations, yielding order 5.",
        "hi": "5 स्वतंत्र अचरों को हटाने हेतु 5 बार अवकलन आवश्यक है, अतः कोटि 5 होगी।"
      },
      "steps": {
        "en": [
          "Eliminating 5 independent arbitrary constants requires 5 differentiations, yielding order 5."
        ],
        "hi": [
          "5 स्वतंत्र अचरों को हटाने हेतु 5 बार अवकलन आवश्यक है, अतः कोटि 5 होगी।"
        ]
      }
    },
    "maths-differential-equations_Q092": {
      "correctOption": 3,
      "explanation": {
        "en": "Slope of family is dy/dx = 3y/x; replacing by −dx/dy gives dy/dx = −x/(3y) ⇒ x² + 3y² = C.",
        "hi": "दिए कुल की ढाल 3y/x है; −dx/dy रखने पर x dx + 3y dy = 0 ⇒ x² + 3y² = C।"
      },
      "steps": {
        "en": [
          "Slope of family is dy/dx = 3y/x; replacing by −dx/dy gives dy/dx = −x/(3y) ⇒ x² + 3y² = C."
        ],
        "hi": [
          "दिए कुल की ढाल 3y/x है; −dx/dy रखने पर x dx + 3y dy = 0 ⇒ x² + 3y² = C।"
        ]
      }
    },
    "maths-differential-equations_Q093": {
      "correctOption": 1,
      "explanation": {
        "en": "Setting y = vx gives x(dv/dx) = 1 ⇒ v = ln x + C; y(1) = 8 ⇒ C = 8, so y(e) = e(1 + 8) = 9e.",
        "hi": "y = vx रखने पर y = x(ln x + 8) मिलता है, अतः y(e) = 9e।"
      },
      "steps": {
        "en": [
          "Setting y = vx gives x(dv/dx) = 1 ⇒ v = ln x + C; y(1) = 8 ⇒ C = 8, so y(e) = e(1 + 8) = 9e."
        ],
        "hi": [
          "y = vx रखने पर y = x(ln x + 8) मिलता है, अतः y(e) = 9e।"
        ]
      }
    },
    "maths-differential-equations_Q094": {
      "correctOption": 3,
      "explanation": {
        "en": "Recognizing d(xy)/dx = 9x² gives xy = 3x³ + C; y(1) = 5 ⇒ C = 2, hence 2y(2) = 24 + 2 ⇒ y(2) = 13.",
        "hi": "d(xy)/dx = 9x² से xy = 3x³ + 2 मिलता है, अतः y(2) = 13।"
      },
      "steps": {
        "en": [
          "Recognizing d(xy)/dx = 9x² gives xy = 3x³ + C; y(1) = 5 ⇒ C = 2, hence 2y(2) = 24 + 2 ⇒ y(2) = 13."
        ],
        "hi": [
          "d(xy)/dx = 9x² से xy = 3x³ + 2 मिलता है, अतः y(2) = 13।"
        ]
      }
    },
    "maths-differential-equations_Q095": {
      "correctOption": 2,
      "explanation": {
        "en": "The highest derivative is order 4, and its highest power is 3.",
        "hi": "उच्चतम अवकलज की कोटि 4 और उसकी घात 3 है।"
      },
      "steps": {
        "en": [
          "The highest derivative is order 4, and its highest power is 3."
        ],
        "hi": [
          "उच्चतम अवकलज की कोटि 4 और उसकी घात 3 है।"
        ]
      }
    },
    "maths-differential-equations_Q096": {
      "correctOption": 2,
      "explanation": {
        "en": "Highest derivative order is 1, and sin(dy/dx) makes the ODE non-polynomial in derivatives, so degree is not defined.",
        "hi": "उच्चतम कोटि 1 है, तथा sin(dy/dx) के कारण समीकरण अवकलजों में बहुपद नहीं है अतः घात अपरिभाषित है।"
      },
      "steps": {
        "en": [
          "Highest derivative order is 1, and sin(dy/dx) makes the ODE non-polynomial in derivatives, so degree is not defined."
        ],
        "hi": [
          "उच्चतम कोटि 1 है, तथा sin(dy/dx) के कारण समीकरण अवकलजों में बहुपद नहीं है अतः घात अपरिभाषित है।"
        ]
      }
    },
    "maths-differential-equations_Q097": {
      "correctOption": 1,
      "explanation": {
        "en": "Integrating gives y(x) = 5x^3 + 3; thus y(1) = 5 + 3 = 8.",
        "hi": "समाकलन करने पर y(x) = 5x^3 + 3, अतः y(1) = 8।"
      },
      "steps": {
        "en": [
          "Integrating gives y(x) = 5x^3 + 3; thus y(1) = 5 + 3 = 8."
        ],
        "hi": [
          "समाकलन करने पर y(x) = 5x^3 + 3, अतः y(1) = 8।"
        ]
      }
    },
    "maths-differential-equations_Q098": {
      "correctOption": 1,
      "explanation": {
        "en": "IF = exp(∫(4/x)dx) = exp(4 ln x) = x^4.",
        "hi": "समाकलन गुणक IF = e^(∫(4/x)dx) = e^(4 ln x) = x^4।"
      },
      "steps": {
        "en": [
          "IF = exp(∫(4/x)dx) = exp(4 ln x) = x^4."
        ],
        "hi": [
          "समाकलन गुणक IF = e^(∫(4/x)dx) = e^(4 ln x) = x^4।"
        ]
      }
    },
    "maths-differential-equations_Q099": {
      "correctOption": 3,
      "explanation": {
        "en": "Integrating factor IF = exp(∫3 dx) = e^(3x).",
        "hi": "समाकलन गुणक IF = e^(∫3 dx) = e^(3x)।"
      },
      "steps": {
        "en": [
          "Integrating factor IF = exp(∫3 dx) = e^(3x)."
        ],
        "hi": [
          "समाकलन गुणक IF = e^(∫3 dx) = e^(3x)।"
        ]
      }
    },
    "maths-differential-equations_Q100": {
      "correctOption": 1,
      "explanation": {
        "en": "Since y(t) = y₀e^(kt), equal time steps multiply by the same factor 2: y(4) = 60 × 2 = 120.",
        "hi": "चरघातांकी नियम से समान समय अंतराल में मान 2 गुना होता है: y(4) = 120।"
      },
      "steps": {
        "en": [
          "Since y(t) = y₀e^(kt), equal time steps multiply by the same factor 2: y(4) = 60 × 2 = 120."
        ],
        "hi": [
          "चरघातांकी नियम से समान समय अंतराल में मान 2 गुना होता है: y(4) = 120।"
        ]
      }
    },
    "maths-differential-equations_Q101": {
      "correctOption": 2,
      "explanation": {
        "en": "Exactness requires ∂M/∂y = ∂N/∂x ⇒ 20 = k.",
        "hi": "यथार्थता शर्त ∂M/∂y = ∂N/∂x से k = 20।"
      },
      "steps": {
        "en": [
          "Exactness requires ∂M/∂y = ∂N/∂x ⇒ 20 = k."
        ],
        "hi": [
          "यथार्थता शर्त ∂M/∂y = ∂N/∂x से k = 20।"
        ]
      }
    },
    "maths-differential-equations_Q102": {
      "correctOption": 3,
      "explanation": {
        "en": "Eliminating 2 independent arbitrary constants requires 2 differentiations, yielding order 2.",
        "hi": "2 स्वतंत्र अचरों को हटाने हेतु 2 बार अवकलन आवश्यक है, अतः कोटि 2 होगी।"
      },
      "steps": {
        "en": [
          "Eliminating 2 independent arbitrary constants requires 2 differentiations, yielding order 2."
        ],
        "hi": [
          "2 स्वतंत्र अचरों को हटाने हेतु 2 बार अवकलन आवश्यक है, अतः कोटि 2 होगी।"
        ]
      }
    },
    "maths-differential-equations_Q103": {
      "correctOption": 2,
      "explanation": {
        "en": "Slope of family is dy/dx = 4y/x; replacing by −dx/dy gives dy/dx = −x/(4y) ⇒ x² + 4y² = C.",
        "hi": "दिए कुल की ढाल 4y/x है; −dx/dy रखने पर x dx + 4y dy = 0 ⇒ x² + 4y² = C।"
      },
      "steps": {
        "en": [
          "Slope of family is dy/dx = 4y/x; replacing by −dx/dy gives dy/dx = −x/(4y) ⇒ x² + 4y² = C."
        ],
        "hi": [
          "दिए कुल की ढाल 4y/x है; −dx/dy रखने पर x dx + 4y dy = 0 ⇒ x² + 4y² = C।"
        ]
      }
    },
    "maths-differential-equations_Q104": {
      "correctOption": 1,
      "explanation": {
        "en": "Setting y = vx gives x(dv/dx) = 1 ⇒ v = ln x + C; y(1) = 1 ⇒ C = 1, so y(e) = e(1 + 1) = 2e.",
        "hi": "y = vx रखने पर y = x(ln x + 1) मिलता है, अतः y(e) = 2e।"
      },
      "steps": {
        "en": [
          "Setting y = vx gives x(dv/dx) = 1 ⇒ v = ln x + C; y(1) = 1 ⇒ C = 1, so y(e) = e(1 + 1) = 2e."
        ],
        "hi": [
          "y = vx रखने पर y = x(ln x + 1) मिलता है, अतः y(e) = 2e।"
        ]
      }
    },
    "maths-differential-equations_Q105": {
      "correctOption": 1,
      "explanation": {
        "en": "Recognizing d(xy)/dx = 12x² gives xy = 4x³ + C; y(1) = 6 ⇒ C = 2, hence 2y(2) = 32 + 2 ⇒ y(2) = 17.",
        "hi": "d(xy)/dx = 12x² से xy = 4x³ + 2 मिलता है, अतः y(2) = 17।"
      },
      "steps": {
        "en": [
          "Recognizing d(xy)/dx = 12x² gives xy = 4x³ + C; y(1) = 6 ⇒ C = 2, hence 2y(2) = 32 + 2 ⇒ y(2) = 17."
        ],
        "hi": [
          "d(xy)/dx = 12x² से xy = 4x³ + 2 मिलता है, अतः y(2) = 17।"
        ]
      }
    },
    "maths-differential-equations_Q106": {
      "correctOption": 0,
      "explanation": {
        "en": "The highest derivative is order 2, and its highest power is 4.",
        "hi": "उच्चतम अवकलज की कोटि 2 और उसकी घात 4 है।"
      },
      "steps": {
        "en": [
          "The highest derivative is order 2, and its highest power is 4."
        ],
        "hi": [
          "उच्चतम अवकलज की कोटि 2 और उसकी घात 4 है।"
        ]
      }
    },
    "maths-differential-equations_Q107": {
      "correctOption": 0,
      "explanation": {
        "en": "Highest derivative order is 2, and cos(d²y/dx²) makes the ODE non-polynomial in derivatives, so degree is not defined.",
        "hi": "उच्चतम कोटि 2 है, तथा cos(d²y/dx²) के कारण समीकरण अवकलजों में बहुपद नहीं है अतः घात अपरिभाषित है।"
      },
      "steps": {
        "en": [
          "Highest derivative order is 2, and cos(d²y/dx²) makes the ODE non-polynomial in derivatives, so degree is not defined."
        ],
        "hi": [
          "उच्चतम कोटि 2 है, तथा cos(d²y/dx²) के कारण समीकरण अवकलजों में बहुपद नहीं है अतः घात अपरिभाषित है।"
        ]
      }
    },
    "maths-differential-equations_Q108": {
      "correctOption": 3,
      "explanation": {
        "en": "Integrating gives y(x) = 6x^3 + 4; thus y(1) = 6 + 4 = 10.",
        "hi": "समाकलन करने पर y(x) = 6x^3 + 4, अतः y(1) = 10।"
      },
      "steps": {
        "en": [
          "Integrating gives y(x) = 6x^3 + 4; thus y(1) = 6 + 4 = 10."
        ],
        "hi": [
          "समाकलन करने पर y(x) = 6x^3 + 4, अतः y(1) = 10।"
        ]
      }
    },
    "maths-differential-equations_Q109": {
      "correctOption": 0,
      "explanation": {
        "en": "IF = exp(∫(5/x)dx) = exp(5 ln x) = x^5.",
        "hi": "समाकलन गुणक IF = e^(∫(5/x)dx) = e^(5 ln x) = x^5।"
      },
      "steps": {
        "en": [
          "IF = exp(∫(5/x)dx) = exp(5 ln x) = x^5."
        ],
        "hi": [
          "समाकलन गुणक IF = e^(∫(5/x)dx) = e^(5 ln x) = x^5।"
        ]
      }
    },
    "maths-differential-equations_Q110": {
      "correctOption": 0,
      "explanation": {
        "en": "Integrating factor IF = exp(∫4 dx) = e^(4x).",
        "hi": "समाकलन गुणक IF = e^(∫4 dx) = e^(4x)।"
      },
      "steps": {
        "en": [
          "Integrating factor IF = exp(∫4 dx) = e^(4x)."
        ],
        "hi": [
          "समाकलन गुणक IF = e^(∫4 dx) = e^(4x)।"
        ]
      }
    },
    "maths-differential-equations_Q111": {
      "correctOption": 2,
      "explanation": {
        "en": "Since y(t) = y₀e^(kt), equal time steps multiply by the same factor 3: y(4) = 120 × 3 = 360.",
        "hi": "चरघातांकी नियम से समान समय अंतराल में मान 3 गुना होता है: y(4) = 360।"
      },
      "steps": {
        "en": [
          "Since y(t) = y₀e^(kt), equal time steps multiply by the same factor 3: y(4) = 120 × 3 = 360."
        ],
        "hi": [
          "चरघातांकी नियम से समान समय अंतराल में मान 3 गुना होता है: y(4) = 360।"
        ]
      }
    },
    "maths-differential-equations_Q112": {
      "correctOption": 1,
      "explanation": {
        "en": "Exactness requires ∂M/∂y = ∂N/∂x ⇒ 22 = k.",
        "hi": "यथार्थता शर्त ∂M/∂y = ∂N/∂x से k = 22।"
      },
      "steps": {
        "en": [
          "Exactness requires ∂M/∂y = ∂N/∂x ⇒ 22 = k."
        ],
        "hi": [
          "यथार्थता शर्त ∂M/∂y = ∂N/∂x से k = 22।"
        ]
      }
    },
    "maths-differential-equations_Q113": {
      "correctOption": 1,
      "explanation": {
        "en": "Eliminating 3 independent arbitrary constants requires 3 differentiations, yielding order 3.",
        "hi": "3 स्वतंत्र अचरों को हटाने हेतु 3 बार अवकलन आवश्यक है, अतः कोटि 3 होगी।"
      },
      "steps": {
        "en": [
          "Eliminating 3 independent arbitrary constants requires 3 differentiations, yielding order 3."
        ],
        "hi": [
          "3 स्वतंत्र अचरों को हटाने हेतु 3 बार अवकलन आवश्यक है, अतः कोटि 3 होगी।"
        ]
      }
    },
    "maths-differential-equations_Q114": {
      "correctOption": 1,
      "explanation": {
        "en": "Slope of family is dy/dx = 5y/x; replacing by −dx/dy gives dy/dx = −x/(5y) ⇒ x² + 5y² = C.",
        "hi": "दिए कुल की ढाल 5y/x है; −dx/dy रखने पर x dx + 5y dy = 0 ⇒ x² + 5y² = C।"
      },
      "steps": {
        "en": [
          "Slope of family is dy/dx = 5y/x; replacing by −dx/dy gives dy/dx = −x/(5y) ⇒ x² + 5y² = C."
        ],
        "hi": [
          "दिए कुल की ढाल 5y/x है; −dx/dy रखने पर x dx + 5y dy = 0 ⇒ x² + 5y² = C।"
        ]
      }
    },
    "maths-differential-equations_Q115": {
      "correctOption": 1,
      "explanation": {
        "en": "Setting y = vx gives x(dv/dx) = 1 ⇒ v = ln x + C; y(1) = 2 ⇒ C = 2, so y(e) = e(1 + 2) = 3e.",
        "hi": "y = vx रखने पर y = x(ln x + 2) मिलता है, अतः y(e) = 3e।"
      },
      "steps": {
        "en": [
          "Setting y = vx gives x(dv/dx) = 1 ⇒ v = ln x + C; y(1) = 2 ⇒ C = 2, so y(e) = e(1 + 2) = 3e."
        ],
        "hi": [
          "y = vx रखने पर y = x(ln x + 2) मिलता है, अतः y(e) = 3e।"
        ]
      }
    },
    "maths-differential-equations_Q116": {
      "correctOption": 0,
      "explanation": {
        "en": "Recognizing d(xy)/dx = 15x² gives xy = 5x³ + C; y(1) = 7 ⇒ C = 2, hence 2y(2) = 40 + 2 ⇒ y(2) = 21.",
        "hi": "d(xy)/dx = 15x² से xy = 5x³ + 2 मिलता है, अतः y(2) = 21।"
      },
      "steps": {
        "en": [
          "Recognizing d(xy)/dx = 15x² gives xy = 5x³ + C; y(1) = 7 ⇒ C = 2, hence 2y(2) = 40 + 2 ⇒ y(2) = 21."
        ],
        "hi": [
          "d(xy)/dx = 15x² से xy = 5x³ + 2 मिलता है, अतः y(2) = 21।"
        ]
      }
    },
    "maths-differential-equations_Q117": {
      "correctOption": 0,
      "explanation": {
        "en": "The highest derivative is order 3, and its highest power is 4.",
        "hi": "उच्चतम अवकलज की कोटि 3 और उसकी घात 4 है।"
      },
      "steps": {
        "en": [
          "The highest derivative is order 3, and its highest power is 4."
        ],
        "hi": [
          "उच्चतम अवकलज की कोटि 3 और उसकी घात 4 है।"
        ]
      }
    },
    "maths-differential-equations_Q118": {
      "correctOption": 1,
      "explanation": {
        "en": "Integrating gives y(x) = 2x^4 + 5; thus y(1) = 2 + 5 = 7.",
        "hi": "समाकलन करने पर y(x) = 2x^4 + 5, अतः y(1) = 7।"
      },
      "steps": {
        "en": [
          "Integrating gives y(x) = 2x^4 + 5; thus y(1) = 2 + 5 = 7."
        ],
        "hi": [
          "समाकलन करने पर y(x) = 2x^4 + 5, अतः y(1) = 7।"
        ]
      }
    },
    "maths-differential-equations_Q119": {
      "correctOption": 1,
      "explanation": {
        "en": "IF = exp(∫(6/x)dx) = exp(6 ln x) = x^6.",
        "hi": "समाकलन गुणक IF = e^(∫(6/x)dx) = e^(6 ln x) = x^6।"
      },
      "steps": {
        "en": [
          "IF = exp(∫(6/x)dx) = exp(6 ln x) = x^6."
        ],
        "hi": [
          "समाकलन गुणक IF = e^(∫(6/x)dx) = e^(6 ln x) = x^6।"
        ]
      }
    },
    "maths-differential-equations_Q120": {
      "correctOption": 2,
      "explanation": {
        "en": "Integrating factor IF = exp(∫5 dx) = e^(5x).",
        "hi": "समाकलन गुणक IF = e^(∫5 dx) = e^(5x)।"
      },
      "steps": {
        "en": [
          "Integrating factor IF = exp(∫5 dx) = e^(5x)."
        ],
        "hi": [
          "समाकलन गुणक IF = e^(∫5 dx) = e^(5x)।"
        ]
      }
    },
    "maths-differential-equations_Q121": {
      "correctOption": 2,
      "explanation": {
        "en": "Since y(t) = y₀e^(kt), equal time steps multiply by the same factor 4: y(4) = 200 × 4 = 800.",
        "hi": "चरघातांकी नियम से समान समय अंतराल में मान 4 गुना होता है: y(4) = 800।"
      },
      "steps": {
        "en": [
          "Since y(t) = y₀e^(kt), equal time steps multiply by the same factor 4: y(4) = 200 × 4 = 800."
        ],
        "hi": [
          "चरघातांकी नियम से समान समय अंतराल में मान 4 गुना होता है: y(4) = 800।"
        ]
      }
    },
    "maths-differential-equations_Q122": {
      "correctOption": 3,
      "explanation": {
        "en": "Exactness requires ∂M/∂y = ∂N/∂x ⇒ 24 = k.",
        "hi": "यथार्थता शर्त ∂M/∂y = ∂N/∂x से k = 24।"
      },
      "steps": {
        "en": [
          "Exactness requires ∂M/∂y = ∂N/∂x ⇒ 24 = k."
        ],
        "hi": [
          "यथार्थता शर्त ∂M/∂y = ∂N/∂x से k = 24।"
        ]
      }
    },
    "maths-differential-equations_Q123": {
      "correctOption": 1,
      "explanation": {
        "en": "Eliminating 4 independent arbitrary constants requires 4 differentiations, yielding order 4.",
        "hi": "4 स्वतंत्र अचरों को हटाने हेतु 4 बार अवकलन आवश्यक है, अतः कोटि 4 होगी।"
      },
      "steps": {
        "en": [
          "Eliminating 4 independent arbitrary constants requires 4 differentiations, yielding order 4."
        ],
        "hi": [
          "4 स्वतंत्र अचरों को हटाने हेतु 4 बार अवकलन आवश्यक है, अतः कोटि 4 होगी।"
        ]
      }
    },
    "maths-differential-equations_Q124": {
      "correctOption": 0,
      "explanation": {
        "en": "Slope of family is dy/dx = 6y/x; replacing by −dx/dy gives dy/dx = −x/(6y) ⇒ x² + 6y² = C.",
        "hi": "दिए कुल की ढाल 6y/x है; −dx/dy रखने पर x dx + 6y dy = 0 ⇒ x² + 6y² = C।"
      },
      "steps": {
        "en": [
          "Slope of family is dy/dx = 6y/x; replacing by −dx/dy gives dy/dx = −x/(6y) ⇒ x² + 6y² = C."
        ],
        "hi": [
          "दिए कुल की ढाल 6y/x है; −dx/dy रखने पर x dx + 6y dy = 0 ⇒ x² + 6y² = C।"
        ]
      }
    },
    "maths-differential-equations_Q125": {
      "correctOption": 2,
      "explanation": {
        "en": "Setting y = vx gives x(dv/dx) = 1 ⇒ v = ln x + C; y(1) = 3 ⇒ C = 3, so y(e) = e(1 + 3) = 4e.",
        "hi": "y = vx रखने पर y = x(ln x + 3) मिलता है, अतः y(e) = 4e।"
      },
      "steps": {
        "en": [
          "Setting y = vx gives x(dv/dx) = 1 ⇒ v = ln x + C; y(1) = 3 ⇒ C = 3, so y(e) = e(1 + 3) = 4e."
        ],
        "hi": [
          "y = vx रखने पर y = x(ln x + 3) मिलता है, अतः y(e) = 4e।"
        ]
      }
    },
    "maths-differential-equations_Q126": {
      "correctOption": 2,
      "explanation": {
        "en": "Recognizing d(xy)/dx = 3x² gives xy = 1x³ + C; y(1) = 3 ⇒ C = 2, hence 2y(2) = 8 + 2 ⇒ y(2) = 5.",
        "hi": "d(xy)/dx = 3x² से xy = 1x³ + 2 मिलता है, अतः y(2) = 5।"
      },
      "steps": {
        "en": [
          "Recognizing d(xy)/dx = 3x² gives xy = 1x³ + C; y(1) = 3 ⇒ C = 2, hence 2y(2) = 8 + 2 ⇒ y(2) = 5."
        ],
        "hi": [
          "d(xy)/dx = 3x² से xy = 1x³ + 2 मिलता है, अतः y(2) = 5।"
        ]
      }
    },
    "maths-differential-equations_Q127": {
      "correctOption": 1,
      "explanation": {
        "en": "The highest derivative is order 4, and its highest power is 4.",
        "hi": "उच्चतम अवकलज की कोटि 4 और उसकी घात 4 है।"
      },
      "steps": {
        "en": [
          "The highest derivative is order 4, and its highest power is 4."
        ],
        "hi": [
          "उच्चतम अवकलज की कोटि 4 और उसकी घात 4 है।"
        ]
      }
    },
    "maths-differential-equations_Q128": {
      "correctOption": 1,
      "explanation": {
        "en": "Integrating gives y(x) = 3x^4 + 6; thus y(1) = 3 + 6 = 9.",
        "hi": "समाकलन करने पर y(x) = 3x^4 + 6, अतः y(1) = 9।"
      },
      "steps": {
        "en": [
          "Integrating gives y(x) = 3x^4 + 6; thus y(1) = 3 + 6 = 9."
        ],
        "hi": [
          "समाकलन करने पर y(x) = 3x^4 + 6, अतः y(1) = 9।"
        ]
      }
    },
    "maths-differential-equations_Q129": {
      "correctOption": 0,
      "explanation": {
        "en": "IF = exp(∫(7/x)dx) = exp(7 ln x) = x^7.",
        "hi": "समाकलन गुणक IF = e^(∫(7/x)dx) = e^(7 ln x) = x^7।"
      },
      "steps": {
        "en": [
          "IF = exp(∫(7/x)dx) = exp(7 ln x) = x^7."
        ],
        "hi": [
          "समाकलन गुणक IF = e^(∫(7/x)dx) = e^(7 ln x) = x^7।"
        ]
      }
    },
    "maths-differential-equations_Q130": {
      "correctOption": 1,
      "explanation": {
        "en": "Integrating factor IF = exp(∫6 dx) = e^(6x).",
        "hi": "समाकलन गुणक IF = e^(∫6 dx) = e^(6x)।"
      },
      "steps": {
        "en": [
          "Integrating factor IF = exp(∫6 dx) = e^(6x)."
        ],
        "hi": [
          "समाकलन गुणक IF = e^(∫6 dx) = e^(6x)।"
        ]
      }
    },
    "maths-differential-equations_Q131": {
      "correctOption": 1,
      "explanation": {
        "en": "Since y(t) = y₀e^(kt), equal time steps multiply by the same factor 5: y(4) = 300 × 5 = 1500.",
        "hi": "चरघातांकी नियम से समान समय अंतराल में मान 5 गुना होता है: y(4) = 1500।"
      },
      "steps": {
        "en": [
          "Since y(t) = y₀e^(kt), equal time steps multiply by the same factor 5: y(4) = 300 × 5 = 1500."
        ],
        "hi": [
          "चरघातांकी नियम से समान समय अंतराल में मान 5 गुना होता है: y(4) = 1500।"
        ]
      }
    },
    "maths-differential-equations_Q132": {
      "correctOption": 0,
      "explanation": {
        "en": "Exactness requires ∂M/∂y = ∂N/∂x ⇒ 26 = k.",
        "hi": "यथार्थता शर्त ∂M/∂y = ∂N/∂x से k = 26।"
      },
      "steps": {
        "en": [
          "Exactness requires ∂M/∂y = ∂N/∂x ⇒ 26 = k."
        ],
        "hi": [
          "यथार्थता शर्त ∂M/∂y = ∂N/∂x से k = 26।"
        ]
      }
    },
    "maths-differential-equations_Q133": {
      "correctOption": 3,
      "explanation": {
        "en": "Eliminating 5 independent arbitrary constants requires 5 differentiations, yielding order 5.",
        "hi": "5 स्वतंत्र अचरों को हटाने हेतु 5 बार अवकलन आवश्यक है, अतः कोटि 5 होगी।"
      },
      "steps": {
        "en": [
          "Eliminating 5 independent arbitrary constants requires 5 differentiations, yielding order 5."
        ],
        "hi": [
          "5 स्वतंत्र अचरों को हटाने हेतु 5 बार अवकलन आवश्यक है, अतः कोटि 5 होगी।"
        ]
      }
    },
    "maths-differential-equations_Q134": {
      "correctOption": 1,
      "explanation": {
        "en": "Slope of family is dy/dx = 7y/x; replacing by −dx/dy gives dy/dx = −x/(7y) ⇒ x² + 7y² = C.",
        "hi": "दिए कुल की ढाल 7y/x है; −dx/dy रखने पर x dx + 7y dy = 0 ⇒ x² + 7y² = C।"
      },
      "steps": {
        "en": [
          "Slope of family is dy/dx = 7y/x; replacing by −dx/dy gives dy/dx = −x/(7y) ⇒ x² + 7y² = C."
        ],
        "hi": [
          "दिए कुल की ढाल 7y/x है; −dx/dy रखने पर x dx + 7y dy = 0 ⇒ x² + 7y² = C।"
        ]
      }
    },
    "maths-differential-equations_Q135": {
      "correctOption": 2,
      "explanation": {
        "en": "Setting y = vx gives x(dv/dx) = 1 ⇒ v = ln x + C; y(1) = 4 ⇒ C = 4, so y(e) = e(1 + 4) = 5e.",
        "hi": "y = vx रखने पर y = x(ln x + 4) मिलता है, अतः y(e) = 5e।"
      },
      "steps": {
        "en": [
          "Setting y = vx gives x(dv/dx) = 1 ⇒ v = ln x + C; y(1) = 4 ⇒ C = 4, so y(e) = e(1 + 4) = 5e."
        ],
        "hi": [
          "y = vx रखने पर y = x(ln x + 4) मिलता है, अतः y(e) = 5e।"
        ]
      }
    },
    "maths-differential-equations_Q136": {
      "correctOption": 2,
      "explanation": {
        "en": "Recognizing d(xy)/dx = 6x² gives xy = 2x³ + C; y(1) = 4 ⇒ C = 2, hence 2y(2) = 16 + 2 ⇒ y(2) = 9.",
        "hi": "d(xy)/dx = 6x² से xy = 2x³ + 2 मिलता है, अतः y(2) = 9।"
      },
      "steps": {
        "en": [
          "Recognizing d(xy)/dx = 6x² gives xy = 2x³ + C; y(1) = 4 ⇒ C = 2, hence 2y(2) = 16 + 2 ⇒ y(2) = 9."
        ],
        "hi": [
          "d(xy)/dx = 6x² से xy = 2x³ + 2 मिलता है, अतः y(2) = 9।"
        ]
      }
    },
    "maths-differential-equations_Q137": {
      "correctOption": 3,
      "explanation": {
        "en": "The highest derivative is order 2, and its highest power is 1.",
        "hi": "उच्चतम अवकलज की कोटि 2 और उसकी घात 1 है।"
      },
      "steps": {
        "en": [
          "The highest derivative is order 2, and its highest power is 1."
        ],
        "hi": [
          "उच्चतम अवकलज की कोटि 2 और उसकी घात 1 है।"
        ]
      }
    },
    "maths-differential-equations_Q138": {
      "correctOption": 0,
      "explanation": {
        "en": "Highest derivative order is 1, and sin(dy/dx) makes the ODE non-polynomial in derivatives, so degree is not defined.",
        "hi": "उच्चतम कोटि 1 है, तथा sin(dy/dx) के कारण समीकरण अवकलजों में बहुपद नहीं है अतः घात अपरिभाषित है।"
      },
      "steps": {
        "en": [
          "Highest derivative order is 1, and sin(dy/dx) makes the ODE non-polynomial in derivatives, so degree is not defined."
        ],
        "hi": [
          "उच्चतम कोटि 1 है, तथा sin(dy/dx) के कारण समीकरण अवकलजों में बहुपद नहीं है अतः घात अपरिभाषित है।"
        ]
      }
    },
    "maths-differential-equations_Q139": {
      "correctOption": 0,
      "explanation": {
        "en": "Integrating gives y(x) = 4x^4 + 3; thus y(1) = 4 + 3 = 7.",
        "hi": "समाकलन करने पर y(x) = 4x^4 + 3, अतः y(1) = 7।"
      },
      "steps": {
        "en": [
          "Integrating gives y(x) = 4x^4 + 3; thus y(1) = 4 + 3 = 7."
        ],
        "hi": [
          "समाकलन करने पर y(x) = 4x^4 + 3, अतः y(1) = 7।"
        ]
      }
    },
    "maths-differential-equations_Q140": {
      "correctOption": 1,
      "explanation": {
        "en": "IF = exp(∫(2/x)dx) = exp(2 ln x) = x^2.",
        "hi": "समाकलन गुणक IF = e^(∫(2/x)dx) = e^(2 ln x) = x^2।"
      },
      "steps": {
        "en": [
          "IF = exp(∫(2/x)dx) = exp(2 ln x) = x^2."
        ],
        "hi": [
          "समाकलन गुणक IF = e^(∫(2/x)dx) = e^(2 ln x) = x^2।"
        ]
      }
    },
    "maths-differential-equations_Q141": {
      "correctOption": 3,
      "explanation": {
        "en": "Since y(t) = y₀e^(kt), equal time steps multiply by the same factor 2: y(4) = 20 × 2 = 40.",
        "hi": "चरघातांकी नियम से समान समय अंतराल में मान 2 गुना होता है: y(4) = 40।"
      },
      "steps": {
        "en": [
          "Since y(t) = y₀e^(kt), equal time steps multiply by the same factor 2: y(4) = 20 × 2 = 40."
        ],
        "hi": [
          "चरघातांकी नियम से समान समय अंतराल में मान 2 गुना होता है: y(4) = 40।"
        ]
      }
    },
    "maths-differential-equations_Q142": {
      "correctOption": 0,
      "explanation": {
        "en": "Exactness requires ∂M/∂y = ∂N/∂x ⇒ 28 = k.",
        "hi": "यथार्थता शर्त ∂M/∂y = ∂N/∂x से k = 28।"
      },
      "steps": {
        "en": [
          "Exactness requires ∂M/∂y = ∂N/∂x ⇒ 28 = k."
        ],
        "hi": [
          "यथार्थता शर्त ∂M/∂y = ∂N/∂x से k = 28।"
        ]
      }
    },
    "maths-differential-equations_Q143": {
      "correctOption": 0,
      "explanation": {
        "en": "Eliminating 2 independent arbitrary constants requires 2 differentiations, yielding order 2.",
        "hi": "2 स्वतंत्र अचरों को हटाने हेतु 2 बार अवकलन आवश्यक है, अतः कोटि 2 होगी।"
      },
      "steps": {
        "en": [
          "Eliminating 2 independent arbitrary constants requires 2 differentiations, yielding order 2."
        ],
        "hi": [
          "2 स्वतंत्र अचरों को हटाने हेतु 2 बार अवकलन आवश्यक है, अतः कोटि 2 होगी।"
        ]
      }
    },
    "maths-differential-equations_Q144": {
      "correctOption": 3,
      "explanation": {
        "en": "Slope of family is dy/dx = 2y/x; replacing by −dx/dy gives dy/dx = −x/(2y) ⇒ x² + 2y² = C.",
        "hi": "दिए कुल की ढाल 2y/x है; −dx/dy रखने पर x dx + 2y dy = 0 ⇒ x² + 2y² = C।"
      },
      "steps": {
        "en": [
          "Slope of family is dy/dx = 2y/x; replacing by −dx/dy gives dy/dx = −x/(2y) ⇒ x² + 2y² = C."
        ],
        "hi": [
          "दिए कुल की ढाल 2y/x है; −dx/dy रखने पर x dx + 2y dy = 0 ⇒ x² + 2y² = C।"
        ]
      }
    },
    "maths-differential-equations_Q145": {
      "correctOption": 3,
      "explanation": {
        "en": "Setting y = vx gives x(dv/dx) = 1 ⇒ v = ln x + C; y(1) = 5 ⇒ C = 5, so y(e) = e(1 + 5) = 6e.",
        "hi": "y = vx रखने पर y = x(ln x + 5) मिलता है, अतः y(e) = 6e।"
      },
      "steps": {
        "en": [
          "Setting y = vx gives x(dv/dx) = 1 ⇒ v = ln x + C; y(1) = 5 ⇒ C = 5, so y(e) = e(1 + 5) = 6e."
        ],
        "hi": [
          "y = vx रखने पर y = x(ln x + 5) मिलता है, अतः y(e) = 6e।"
        ]
      }
    },
    "maths-differential-equations_Q146": {
      "correctOption": 3,
      "explanation": {
        "en": "Recognizing d(xy)/dx = 9x² gives xy = 3x³ + C; y(1) = 5 ⇒ C = 2, hence 2y(2) = 24 + 2 ⇒ y(2) = 13.",
        "hi": "d(xy)/dx = 9x² से xy = 3x³ + 2 मिलता है, अतः y(2) = 13।"
      },
      "steps": {
        "en": [
          "Recognizing d(xy)/dx = 9x² gives xy = 3x³ + C; y(1) = 5 ⇒ C = 2, hence 2y(2) = 24 + 2 ⇒ y(2) = 13."
        ],
        "hi": [
          "d(xy)/dx = 9x² से xy = 3x³ + 2 मिलता है, अतः y(2) = 13।"
        ]
      }
    },
    "maths-differential-equations_Q147": {
      "correctOption": 1,
      "explanation": {
        "en": "The highest derivative is order 3, and its highest power is 1.",
        "hi": "उच्चतम अवकलज की कोटि 3 और उसकी घात 1 है।"
      },
      "steps": {
        "en": [
          "The highest derivative is order 3, and its highest power is 1."
        ],
        "hi": [
          "उच्चतम अवकलज की कोटि 3 और उसकी घात 1 है।"
        ]
      }
    },
    "maths-differential-equations_Q148": {
      "correctOption": 0,
      "explanation": {
        "en": "Highest derivative order is 2, and cos(d²y/dx²) makes the ODE non-polynomial in derivatives, so degree is not defined.",
        "hi": "उच्चतम कोटि 2 है, तथा cos(d²y/dx²) के कारण समीकरण अवकलजों में बहुपद नहीं है अतः घात अपरिभाषित है।"
      },
      "steps": {
        "en": [
          "Highest derivative order is 2, and cos(d²y/dx²) makes the ODE non-polynomial in derivatives, so degree is not defined."
        ],
        "hi": [
          "उच्चतम कोटि 2 है, तथा cos(d²y/dx²) के कारण समीकरण अवकलजों में बहुपद नहीं है अतः घात अपरिभाषित है।"
        ]
      }
    },
    "maths-differential-equations_Q149": {
      "correctOption": 2,
      "explanation": {
        "en": "Integrating gives y(x) = 5x^4 + 4; thus y(1) = 5 + 4 = 9.",
        "hi": "समाकलन करने पर y(x) = 5x^4 + 4, अतः y(1) = 9।"
      },
      "steps": {
        "en": [
          "Integrating gives y(x) = 5x^4 + 4; thus y(1) = 5 + 4 = 9."
        ],
        "hi": [
          "समाकलन करने पर y(x) = 5x^4 + 4, अतः y(1) = 9।"
        ]
      }
    },
    "maths-differential-equations_Q150": {
      "correctOption": 1,
      "explanation": {
        "en": "IF = exp(∫(3/x)dx) = exp(3 ln x) = x^3.",
        "hi": "समाकलन गुणक IF = e^(∫(3/x)dx) = e^(3 ln x) = x^3।"
      },
      "steps": {
        "en": [
          "IF = exp(∫(3/x)dx) = exp(3 ln x) = x^3."
        ],
        "hi": [
          "समाकलन गुणक IF = e^(∫(3/x)dx) = e^(3 ln x) = x^3।"
        ]
      }
    },
    "maths-differential-equations_Q151": {
      "correctOption": 0,
      "explanation": {
        "en": "Divide by x²: d(y/x)/dx = 1 ⇒ y/x = x + C. Using y(1) = 1 gives C = 0, so y(x) = x² + 0x ⇒ y(2) = 4 + 2(0) = 4.",
        "hi": "x² से भाग देने पर d(y/x)/dx = 1 ⇒ y = x² + 0x ⇒ y(2) = 4।"
      },
      "steps": {
        "en": [
          "Recognize exact differential (x dy − y dx)/x² = d(y/x).",
          "Integrate and apply y(1) = 1 ⇒ y(2) = 4."
        ],
        "hi": [
          "यथार्थ अवकल d(y/x) पहचानें।",
          "y(2) = 4।"
        ]
      }
    },
    "maths-differential-equations_Q152": {
      "correctOption": 3,
      "explanation": {
        "en": "Characteristic roots are r = 2, 3 ⇒ y = C₁e^{2x} + C₂e^{3x}. From y(0) = C₁+C₂ = 1 and y'(0) = 2C₁+3C₂ = 2, we get C₁ = 1, C₂ = 0.",
        "hi": "अभिलाक्षणिक मूल r = 2, 3 हैं ⇒ y = C₁e^{2x} + C₂e^{3x}। प्रारंभिक शर्तों से C₁ = 1, C₂ = 0 ⇒ y = e^{2x}।"
      },
      "steps": {
        "en": [
          "Solve r² − 5r + 6 = 0 ⇒ r = 2, 3.",
          "Match y(0) = 1, y'(0) = 2 ⇒ y = e^{2x}."
        ],
        "hi": [
          "अभिलाक्षणिक समीकरण हल करें।",
          "हल: y = e^{2x}।"
        ]
      }
    },
    "maths-differential-equations_Q153": {
      "correctOption": 1,
      "explanation": {
        "en": "Integrating factor IF = exp(∫8 dx) = e^(8x).",
        "hi": "समाकलन गुणक IF = e^(∫8 dx) = e^(8x)।"
      },
      "steps": {
        "en": [
          "Integrating factor IF = exp(∫8 dx) = e^(8x)."
        ],
        "hi": [
          "समाकलन गुणक IF = e^(∫8 dx) = e^(8x)।"
        ]
      }
    },
    "maths-differential-equations_Q154": {
      "correctOption": 1,
      "explanation": {
        "en": "Since y(t) = y₀e^(kt), equal time steps multiply by the same factor 3: y(4) = 60 × 3 = 180.",
        "hi": "चरघातांकी नियम से समान समय अंतराल में मान 3 गुना होता है: y(4) = 180।"
      },
      "steps": {
        "en": [
          "Since y(t) = y₀e^(kt), equal time steps multiply by the same factor 3: y(4) = 60 × 3 = 180."
        ],
        "hi": [
          "चरघातांकी नियम से समान समय अंतराल में मान 3 गुना होता है: y(4) = 180।"
        ]
      }
    },
    "maths-differential-equations_Q155": {
      "correctOption": 3,
      "explanation": {
        "en": "Exactness requires ∂M/∂y = ∂N/∂x ⇒ 30 = k.",
        "hi": "यथार्थता शर्त ∂M/∂y = ∂N/∂x से k = 30।"
      },
      "steps": {
        "en": [
          "Exactness requires ∂M/∂y = ∂N/∂x ⇒ 30 = k."
        ],
        "hi": [
          "यथार्थता शर्त ∂M/∂y = ∂N/∂x से k = 30।"
        ]
      }
    },
    "maths-differential-equations_Q156": {
      "correctOption": 2,
      "explanation": {
        "en": "Eliminating 3 independent arbitrary constants requires 3 differentiations, yielding order 3.",
        "hi": "3 स्वतंत्र अचरों को हटाने हेतु 3 बार अवकलन आवश्यक है, अतः कोटि 3 होगी।"
      },
      "steps": {
        "en": [
          "Eliminating 3 independent arbitrary constants requires 3 differentiations, yielding order 3."
        ],
        "hi": [
          "3 स्वतंत्र अचरों को हटाने हेतु 3 बार अवकलन आवश्यक है, अतः कोटि 3 होगी।"
        ]
      }
    },
    "maths-differential-equations_Q157": {
      "correctOption": 0,
      "explanation": {
        "en": "Slope of family is dy/dx = 3y/x; replacing by −dx/dy gives dy/dx = −x/(3y) ⇒ x² + 3y² = C.",
        "hi": "दिए कुल की ढाल 3y/x है; −dx/dy रखने पर x dx + 3y dy = 0 ⇒ x² + 3y² = C।"
      },
      "steps": {
        "en": [
          "Slope of family is dy/dx = 3y/x; replacing by −dx/dy gives dy/dx = −x/(3y) ⇒ x² + 3y² = C."
        ],
        "hi": [
          "दिए कुल की ढाल 3y/x है; −dx/dy रखने पर x dx + 3y dy = 0 ⇒ x² + 3y² = C।"
        ]
      }
    },
    "maths-differential-equations_Q158": {
      "correctOption": 0,
      "explanation": {
        "en": "Setting y = vx gives x(dv/dx) = 1 ⇒ v = ln x + C; y(1) = 6 ⇒ C = 6, so y(e) = e(1 + 6) = 7e.",
        "hi": "y = vx रखने पर y = x(ln x + 6) मिलता है, अतः y(e) = 7e।"
      },
      "steps": {
        "en": [
          "Setting y = vx gives x(dv/dx) = 1 ⇒ v = ln x + C; y(1) = 6 ⇒ C = 6, so y(e) = e(1 + 6) = 7e."
        ],
        "hi": [
          "y = vx रखने पर y = x(ln x + 6) मिलता है, अतः y(e) = 7e।"
        ]
      }
    },
    "maths-differential-equations_Q159": {
      "correctOption": 3,
      "explanation": {
        "en": "Recognizing d(xy)/dx = 12x² gives xy = 4x³ + C; y(1) = 6 ⇒ C = 2, hence 2y(2) = 32 + 2 ⇒ y(2) = 17.",
        "hi": "d(xy)/dx = 12x² से xy = 4x³ + 2 मिलता है, अतः y(2) = 17।"
      },
      "steps": {
        "en": [
          "Recognizing d(xy)/dx = 12x² gives xy = 4x³ + C; y(1) = 6 ⇒ C = 2, hence 2y(2) = 32 + 2 ⇒ y(2) = 17."
        ],
        "hi": [
          "d(xy)/dx = 12x² से xy = 4x³ + 2 मिलता है, अतः y(2) = 17।"
        ]
      }
    },
    "maths-differential-equations_Q160": {
      "correctOption": 1,
      "explanation": {
        "en": "The highest derivative is order 4, and its highest power is 1.",
        "hi": "उच्चतम अवकलज की कोटि 4 और उसकी घात 1 है।"
      },
      "steps": {
        "en": [
          "The highest derivative is order 4, and its highest power is 1."
        ],
        "hi": [
          "उच्चतम अवकलज की कोटि 4 और उसकी घात 1 है।"
        ]
      }
    },
    "maths-differential-equations_Q161": {
      "correctOption": 0,
      "explanation": {
        "en": "Integrating gives y(x) = 6x^4 + 5; thus y(1) = 6 + 5 = 11.",
        "hi": "समाकलन करने पर y(x) = 6x^4 + 5, अतः y(1) = 11।"
      },
      "steps": {
        "en": [
          "Integrating gives y(x) = 6x^4 + 5; thus y(1) = 6 + 5 = 11."
        ],
        "hi": [
          "समाकलन करने पर y(x) = 6x^4 + 5, अतः y(1) = 11।"
        ]
      }
    },
    "maths-differential-equations_Q162": {
      "correctOption": 3,
      "explanation": {
        "en": "IF = exp(∫(4/x)dx) = exp(4 ln x) = x^4.",
        "hi": "समाकलन गुणक IF = e^(∫(4/x)dx) = e^(4 ln x) = x^4।"
      },
      "steps": {
        "en": [
          "IF = exp(∫(4/x)dx) = exp(4 ln x) = x^4."
        ],
        "hi": [
          "समाकलन गुणक IF = e^(∫(4/x)dx) = e^(4 ln x) = x^4।"
        ]
      }
    },
    "maths-differential-equations_Q163": {
      "correctOption": 0,
      "explanation": {
        "en": "Integrating factor IF = exp(∫2 dx) = e^(2x).",
        "hi": "समाकलन गुणक IF = e^(∫2 dx) = e^(2x)।"
      },
      "steps": {
        "en": [
          "Integrating factor IF = exp(∫2 dx) = e^(2x)."
        ],
        "hi": [
          "समाकलन गुणक IF = e^(∫2 dx) = e^(2x)।"
        ]
      }
    },
    "maths-differential-equations_Q164": {
      "correctOption": 1,
      "explanation": {
        "en": "Since y(t) = y₀e^(kt), equal time steps multiply by the same factor 4: y(4) = 120 × 4 = 480.",
        "hi": "चरघातांकी नियम से समान समय अंतराल में मान 4 गुना होता है: y(4) = 480।"
      },
      "steps": {
        "en": [
          "Since y(t) = y₀e^(kt), equal time steps multiply by the same factor 4: y(4) = 120 × 4 = 480."
        ],
        "hi": [
          "चरघातांकी नियम से समान समय अंतराल में मान 4 गुना होता है: y(4) = 480।"
        ]
      }
    },
    "maths-differential-equations_Q165": {
      "correctOption": 0,
      "explanation": {
        "en": "Exactness requires ∂M/∂y = ∂N/∂x ⇒ 32 = k.",
        "hi": "यथार्थता शर्त ∂M/∂y = ∂N/∂x से k = 32।"
      },
      "steps": {
        "en": [
          "Exactness requires ∂M/∂y = ∂N/∂x ⇒ 32 = k."
        ],
        "hi": [
          "यथार्थता शर्त ∂M/∂y = ∂N/∂x से k = 32।"
        ]
      }
    },
    "maths-differential-equations_Q166": {
      "correctOption": 2,
      "explanation": {
        "en": "Eliminating 4 independent arbitrary constants requires 4 differentiations, yielding order 4.",
        "hi": "4 स्वतंत्र अचरों को हटाने हेतु 4 बार अवकलन आवश्यक है, अतः कोटि 4 होगी।"
      },
      "steps": {
        "en": [
          "Eliminating 4 independent arbitrary constants requires 4 differentiations, yielding order 4."
        ],
        "hi": [
          "4 स्वतंत्र अचरों को हटाने हेतु 4 बार अवकलन आवश्यक है, अतः कोटि 4 होगी।"
        ]
      }
    },
    "maths-differential-equations_Q167": {
      "correctOption": 1,
      "explanation": {
        "en": "Slope of family is dy/dx = 4y/x; replacing by −dx/dy gives dy/dx = −x/(4y) ⇒ x² + 4y² = C.",
        "hi": "दिए कुल की ढाल 4y/x है; −dx/dy रखने पर x dx + 4y dy = 0 ⇒ x² + 4y² = C।"
      },
      "steps": {
        "en": [
          "Slope of family is dy/dx = 4y/x; replacing by −dx/dy gives dy/dx = −x/(4y) ⇒ x² + 4y² = C."
        ],
        "hi": [
          "दिए कुल की ढाल 4y/x है; −dx/dy रखने पर x dx + 4y dy = 0 ⇒ x² + 4y² = C।"
        ]
      }
    },
    "maths-differential-equations_Q168": {
      "correctOption": 3,
      "explanation": {
        "en": "Setting y = vx gives x(dv/dx) = 1 ⇒ v = ln x + C; y(1) = 7 ⇒ C = 7, so y(e) = e(1 + 7) = 8e.",
        "hi": "y = vx रखने पर y = x(ln x + 7) मिलता है, अतः y(e) = 8e।"
      },
      "steps": {
        "en": [
          "Setting y = vx gives x(dv/dx) = 1 ⇒ v = ln x + C; y(1) = 7 ⇒ C = 7, so y(e) = e(1 + 7) = 8e."
        ],
        "hi": [
          "y = vx रखने पर y = x(ln x + 7) मिलता है, अतः y(e) = 8e।"
        ]
      }
    },
    "maths-differential-equations_Q169": {
      "correctOption": 1,
      "explanation": {
        "en": "Recognizing d(xy)/dx = 15x² gives xy = 5x³ + C; y(1) = 7 ⇒ C = 2, hence 2y(2) = 40 + 2 ⇒ y(2) = 21.",
        "hi": "d(xy)/dx = 15x² से xy = 5x³ + 2 मिलता है, अतः y(2) = 21।"
      },
      "steps": {
        "en": [
          "Recognizing d(xy)/dx = 15x² gives xy = 5x³ + C; y(1) = 7 ⇒ C = 2, hence 2y(2) = 40 + 2 ⇒ y(2) = 21."
        ],
        "hi": [
          "d(xy)/dx = 15x² से xy = 5x³ + 2 मिलता है, अतः y(2) = 21।"
        ]
      }
    },
    "maths-differential-equations_Q170": {
      "correctOption": 2,
      "explanation": {
        "en": "The highest derivative is order 2, and its highest power is 2.",
        "hi": "उच्चतम अवकलज की कोटि 2 और उसकी घात 2 है।"
      },
      "steps": {
        "en": [
          "The highest derivative is order 2, and its highest power is 2."
        ],
        "hi": [
          "उच्चतम अवकलज की कोटि 2 और उसकी घात 2 है।"
        ]
      }
    },
    "maths-differential-equations_Q171": {
      "correctOption": 1,
      "explanation": {
        "en": "Integrating gives y(x) = 2x^2 + 6; thus y(1) = 2 + 6 = 8.",
        "hi": "समाकलन करने पर y(x) = 2x^2 + 6, अतः y(1) = 8।"
      },
      "steps": {
        "en": [
          "Integrating gives y(x) = 2x^2 + 6; thus y(1) = 2 + 6 = 8."
        ],
        "hi": [
          "समाकलन करने पर y(x) = 2x^2 + 6, अतः y(1) = 8।"
        ]
      }
    },
    "maths-differential-equations_Q172": {
      "correctOption": 0,
      "explanation": {
        "en": "IF = exp(∫(5/x)dx) = exp(5 ln x) = x^5.",
        "hi": "समाकलन गुणक IF = e^(∫(5/x)dx) = e^(5 ln x) = x^5।"
      },
      "steps": {
        "en": [
          "IF = exp(∫(5/x)dx) = exp(5 ln x) = x^5."
        ],
        "hi": [
          "समाकलन गुणक IF = e^(∫(5/x)dx) = e^(5 ln x) = x^5।"
        ]
      }
    },
    "maths-differential-equations_Q173": {
      "correctOption": 1,
      "explanation": {
        "en": "Since y(t) = y₀e^(kt), equal time steps multiply by the same factor 5: y(4) = 200 × 5 = 1000.",
        "hi": "चरघातांकी नियम से समान समय अंतराल में मान 5 गुना होता है: y(4) = 1000।"
      },
      "steps": {
        "en": [
          "Since y(t) = y₀e^(kt), equal time steps multiply by the same factor 5: y(4) = 200 × 5 = 1000."
        ],
        "hi": [
          "चरघातांकी नियम से समान समय अंतराल में मान 5 गुना होता है: y(4) = 1000।"
        ]
      }
    },
    "maths-differential-equations_Q174": {
      "correctOption": 3,
      "explanation": {
        "en": "Exactness requires ∂M/∂y = ∂N/∂x ⇒ 34 = k.",
        "hi": "यथार्थता शर्त ∂M/∂y = ∂N/∂x से k = 34।"
      },
      "steps": {
        "en": [
          "Exactness requires ∂M/∂y = ∂N/∂x ⇒ 34 = k."
        ],
        "hi": [
          "यथार्थता शर्त ∂M/∂y = ∂N/∂x से k = 34।"
        ]
      }
    },
    "maths-differential-equations_Q175": {
      "correctOption": 3,
      "explanation": {
        "en": "Eliminating 5 independent arbitrary constants requires 5 differentiations, yielding order 5.",
        "hi": "5 स्वतंत्र अचरों को हटाने हेतु 5 बार अवकलन आवश्यक है, अतः कोटि 5 होगी।"
      },
      "steps": {
        "en": [
          "Eliminating 5 independent arbitrary constants requires 5 differentiations, yielding order 5."
        ],
        "hi": [
          "5 स्वतंत्र अचरों को हटाने हेतु 5 बार अवकलन आवश्यक है, अतः कोटि 5 होगी।"
        ]
      }
    },
    "maths-differential-equations_Q176": {
      "correctOption": 2,
      "explanation": {
        "en": "Slope of family is dy/dx = 5y/x; replacing by −dx/dy gives dy/dx = −x/(5y) ⇒ x² + 5y² = C.",
        "hi": "दिए कुल की ढाल 5y/x है; −dx/dy रखने पर x dx + 5y dy = 0 ⇒ x² + 5y² = C।"
      },
      "steps": {
        "en": [
          "Slope of family is dy/dx = 5y/x; replacing by −dx/dy gives dy/dx = −x/(5y) ⇒ x² + 5y² = C."
        ],
        "hi": [
          "दिए कुल की ढाल 5y/x है; −dx/dy रखने पर x dx + 5y dy = 0 ⇒ x² + 5y² = C।"
        ]
      }
    },
    "maths-differential-equations_Q177": {
      "correctOption": 0,
      "explanation": {
        "en": "Recognizing d(xy)/dx = 3x² gives xy = 1x³ + C; y(1) = 3 ⇒ C = 2, hence 2y(2) = 8 + 2 ⇒ y(2) = 5.",
        "hi": "d(xy)/dx = 3x² से xy = 1x³ + 2 मिलता है, अतः y(2) = 5।"
      },
      "steps": {
        "en": [
          "Recognizing d(xy)/dx = 3x² gives xy = 1x³ + C; y(1) = 3 ⇒ C = 2, hence 2y(2) = 8 + 2 ⇒ y(2) = 5."
        ],
        "hi": [
          "d(xy)/dx = 3x² से xy = 1x³ + 2 मिलता है, अतः y(2) = 5।"
        ]
      }
    },
    "maths-differential-equations_Q178": {
      "correctOption": 2,
      "explanation": {
        "en": "The highest derivative is order 3, and its highest power is 2.",
        "hi": "उच्चतम अवकलज की कोटि 3 और उसकी घात 2 है।"
      },
      "steps": {
        "en": [
          "The highest derivative is order 3, and its highest power is 2."
        ],
        "hi": [
          "उच्चतम अवकलज की कोटि 3 और उसकी घात 2 है।"
        ]
      }
    },
    "maths-differential-equations_Q179": {
      "correctOption": 1,
      "explanation": {
        "en": "Highest derivative order is 1, and sin(dy/dx) makes the ODE non-polynomial in derivatives, so degree is not defined.",
        "hi": "उच्चतम कोटि 1 है, तथा sin(dy/dx) के कारण समीकरण अवकलजों में बहुपद नहीं है अतः घात अपरिभाषित है।"
      },
      "steps": {
        "en": [
          "Highest derivative order is 1, and sin(dy/dx) makes the ODE non-polynomial in derivatives, so degree is not defined."
        ],
        "hi": [
          "उच्चतम कोटि 1 है, तथा sin(dy/dx) के कारण समीकरण अवकलजों में बहुपद नहीं है अतः घात अपरिभाषित है।"
        ]
      }
    },
    "maths-differential-equations_Q180": {
      "correctOption": 1,
      "explanation": {
        "en": "Integrating gives y(x) = 3x^2 + 3; thus y(1) = 3 + 3 = 6.",
        "hi": "समाकलन करने पर y(x) = 3x^2 + 3, अतः y(1) = 6।"
      },
      "steps": {
        "en": [
          "Integrating gives y(x) = 3x^2 + 3; thus y(1) = 3 + 3 = 6."
        ],
        "hi": [
          "समाकलन करने पर y(x) = 3x^2 + 3, अतः y(1) = 6।"
        ]
      }
    },
    "maths-differential-equations_Q181": {
      "correctOption": 0,
      "explanation": {
        "en": "IF = exp(∫(6/x)dx) = exp(6 ln x) = x^6.",
        "hi": "समाकलन गुणक IF = e^(∫(6/x)dx) = e^(6 ln x) = x^6।"
      },
      "steps": {
        "en": [
          "IF = exp(∫(6/x)dx) = exp(6 ln x) = x^6."
        ],
        "hi": [
          "समाकलन गुणक IF = e^(∫(6/x)dx) = e^(6 ln x) = x^6।"
        ]
      }
    },
    "maths-differential-equations_Q182": {
      "correctOption": 0,
      "explanation": {
        "en": "Integrating factor IF = exp(∫4 dx) = e^(4x).",
        "hi": "समाकलन गुणक IF = e^(∫4 dx) = e^(4x)।"
      },
      "steps": {
        "en": [
          "Integrating factor IF = exp(∫4 dx) = e^(4x)."
        ],
        "hi": [
          "समाकलन गुणक IF = e^(∫4 dx) = e^(4x)।"
        ]
      }
    },
    "maths-differential-equations_Q183": {
      "correctOption": 1,
      "explanation": {
        "en": "Since y(t) = y₀e^(kt), equal time steps multiply by the same factor 2: y(4) = 100 × 2 = 200.",
        "hi": "चरघातांकी नियम से समान समय अंतराल में मान 2 गुना होता है: y(4) = 200।"
      },
      "steps": {
        "en": [
          "Since y(t) = y₀e^(kt), equal time steps multiply by the same factor 2: y(4) = 100 × 2 = 200."
        ],
        "hi": [
          "चरघातांकी नियम से समान समय अंतराल में मान 2 गुना होता है: y(4) = 200।"
        ]
      }
    },
    "maths-differential-equations_Q184": {
      "correctOption": 0,
      "explanation": {
        "en": "Exactness requires ∂M/∂y = ∂N/∂x ⇒ 36 = k.",
        "hi": "यथार्थता शर्त ∂M/∂y = ∂N/∂x से k = 36।"
      },
      "steps": {
        "en": [
          "Exactness requires ∂M/∂y = ∂N/∂x ⇒ 36 = k."
        ],
        "hi": [
          "यथार्थता शर्त ∂M/∂y = ∂N/∂x से k = 36।"
        ]
      }
    },
    "maths-differential-equations_Q185": {
      "correctOption": 3,
      "explanation": {
        "en": "Eliminating 2 independent arbitrary constants requires 2 differentiations, yielding order 2.",
        "hi": "2 स्वतंत्र अचरों को हटाने हेतु 2 बार अवकलन आवश्यक है, अतः कोटि 2 होगी।"
      },
      "steps": {
        "en": [
          "Eliminating 2 independent arbitrary constants requires 2 differentiations, yielding order 2."
        ],
        "hi": [
          "2 स्वतंत्र अचरों को हटाने हेतु 2 बार अवकलन आवश्यक है, अतः कोटि 2 होगी।"
        ]
      }
    },
    "maths-differential-equations_Q186": {
      "correctOption": 1,
      "explanation": {
        "en": "Slope of family is dy/dx = 6y/x; replacing by −dx/dy gives dy/dx = −x/(6y) ⇒ x² + 6y² = C.",
        "hi": "दिए कुल की ढाल 6y/x है; −dx/dy रखने पर x dx + 6y dy = 0 ⇒ x² + 6y² = C।"
      },
      "steps": {
        "en": [
          "Slope of family is dy/dx = 6y/x; replacing by −dx/dy gives dy/dx = −x/(6y) ⇒ x² + 6y² = C."
        ],
        "hi": [
          "दिए कुल की ढाल 6y/x है; −dx/dy रखने पर x dx + 6y dy = 0 ⇒ x² + 6y² = C।"
        ]
      }
    },
    "maths-differential-equations_Q187": {
      "correctOption": 3,
      "explanation": {
        "en": "Setting y = vx gives x(dv/dx) = 1 ⇒ v = ln x + C; y(1) = 1 ⇒ C = 1, so y(e) = e(1 + 1) = 2e.",
        "hi": "y = vx रखने पर y = x(ln x + 1) मिलता है, अतः y(e) = 2e।"
      },
      "steps": {
        "en": [
          "Setting y = vx gives x(dv/dx) = 1 ⇒ v = ln x + C; y(1) = 1 ⇒ C = 1, so y(e) = e(1 + 1) = 2e."
        ],
        "hi": [
          "y = vx रखने पर y = x(ln x + 1) मिलता है, अतः y(e) = 2e।"
        ]
      }
    },
    "maths-differential-equations_Q188": {
      "correctOption": 3,
      "explanation": {
        "en": "Recognizing d(xy)/dx = 6x² gives xy = 2x³ + C; y(1) = 4 ⇒ C = 2, hence 2y(2) = 16 + 2 ⇒ y(2) = 9.",
        "hi": "d(xy)/dx = 6x² से xy = 2x³ + 2 मिलता है, अतः y(2) = 9।"
      },
      "steps": {
        "en": [
          "Recognizing d(xy)/dx = 6x² gives xy = 2x³ + C; y(1) = 4 ⇒ C = 2, hence 2y(2) = 16 + 2 ⇒ y(2) = 9."
        ],
        "hi": [
          "d(xy)/dx = 6x² से xy = 2x³ + 2 मिलता है, अतः y(2) = 9।"
        ]
      }
    },
    "maths-differential-equations_Q189": {
      "correctOption": 0,
      "explanation": {
        "en": "The highest derivative is order 4, and its highest power is 2.",
        "hi": "उच्चतम अवकलज की कोटि 4 और उसकी घात 2 है।"
      },
      "steps": {
        "en": [
          "The highest derivative is order 4, and its highest power is 2."
        ],
        "hi": [
          "उच्चतम अवकलज की कोटि 4 और उसकी घात 2 है।"
        ]
      }
    },
    "maths-differential-equations_Q190": {
      "correctOption": 0,
      "explanation": {
        "en": "Highest derivative order is 2, and cos(d²y/dx²) makes the ODE non-polynomial in derivatives, so degree is not defined.",
        "hi": "उच्चतम कोटि 2 है, तथा cos(d²y/dx²) के कारण समीकरण अवकलजों में बहुपद नहीं है अतः घात अपरिभाषित है।"
      },
      "steps": {
        "en": [
          "Highest derivative order is 2, and cos(d²y/dx²) makes the ODE non-polynomial in derivatives, so degree is not defined."
        ],
        "hi": [
          "उच्चतम कोटि 2 है, तथा cos(d²y/dx²) के कारण समीकरण अवकलजों में बहुपद नहीं है अतः घात अपरिभाषित है।"
        ]
      }
    },
    "maths-differential-equations_Q191": {
      "correctOption": 3,
      "explanation": {
        "en": "Integrating gives y(x) = 4x^2 + 4; thus y(1) = 4 + 4 = 8.",
        "hi": "समाकलन करने पर y(x) = 4x^2 + 4, अतः y(1) = 8।"
      },
      "steps": {
        "en": [
          "Integrating gives y(x) = 4x^2 + 4; thus y(1) = 4 + 4 = 8."
        ],
        "hi": [
          "समाकलन करने पर y(x) = 4x^2 + 4, अतः y(1) = 8।"
        ]
      }
    },
    "maths-differential-equations_Q192": {
      "correctOption": 1,
      "explanation": {
        "en": "IF = exp(∫(7/x)dx) = exp(7 ln x) = x^7.",
        "hi": "समाकलन गुणक IF = e^(∫(7/x)dx) = e^(7 ln x) = x^7।"
      },
      "steps": {
        "en": [
          "IF = exp(∫(7/x)dx) = exp(7 ln x) = x^7."
        ],
        "hi": [
          "समाकलन गुणक IF = e^(∫(7/x)dx) = e^(7 ln x) = x^7।"
        ]
      }
    },
    "maths-differential-equations_Q193": {
      "correctOption": 1,
      "explanation": {
        "en": "Integrating factor IF = exp(∫5 dx) = e^(5x).",
        "hi": "समाकलन गुणक IF = e^(∫5 dx) = e^(5x)।"
      },
      "steps": {
        "en": [
          "Integrating factor IF = exp(∫5 dx) = e^(5x)."
        ],
        "hi": [
          "समाकलन गुणक IF = e^(∫5 dx) = e^(5x)।"
        ]
      }
    },
    "maths-differential-equations_Q194": {
      "correctOption": 2,
      "explanation": {
        "en": "Since y(t) = y₀e^(kt), equal time steps multiply by the same factor 3: y(4) = 180 × 3 = 540.",
        "hi": "चरघातांकी नियम से समान समय अंतराल में मान 3 गुना होता है: y(4) = 540।"
      },
      "steps": {
        "en": [
          "Since y(t) = y₀e^(kt), equal time steps multiply by the same factor 3: y(4) = 180 × 3 = 540."
        ],
        "hi": [
          "चरघातांकी नियम से समान समय अंतराल में मान 3 गुना होता है: y(4) = 540।"
        ]
      }
    },
    "maths-differential-equations_Q195": {
      "correctOption": 3,
      "explanation": {
        "en": "Exactness requires ∂M/∂y = ∂N/∂x ⇒ 38 = k.",
        "hi": "यथार्थता शर्त ∂M/∂y = ∂N/∂x से k = 38।"
      },
      "steps": {
        "en": [
          "Exactness requires ∂M/∂y = ∂N/∂x ⇒ 38 = k."
        ],
        "hi": [
          "यथार्थता शर्त ∂M/∂y = ∂N/∂x से k = 38।"
        ]
      }
    },
    "maths-differential-equations_Q196": {
      "correctOption": 3,
      "explanation": {
        "en": "Eliminating 3 independent arbitrary constants requires 3 differentiations, yielding order 3.",
        "hi": "3 स्वतंत्र अचरों को हटाने हेतु 3 बार अवकलन आवश्यक है, अतः कोटि 3 होगी।"
      },
      "steps": {
        "en": [
          "Eliminating 3 independent arbitrary constants requires 3 differentiations, yielding order 3."
        ],
        "hi": [
          "3 स्वतंत्र अचरों को हटाने हेतु 3 बार अवकलन आवश्यक है, अतः कोटि 3 होगी।"
        ]
      }
    },
    "maths-differential-equations_Q197": {
      "correctOption": 0,
      "explanation": {
        "en": "Slope of family is dy/dx = 7y/x; replacing by −dx/dy gives dy/dx = −x/(7y) ⇒ x² + 7y² = C.",
        "hi": "दिए कुल की ढाल 7y/x है; −dx/dy रखने पर x dx + 7y dy = 0 ⇒ x² + 7y² = C।"
      },
      "steps": {
        "en": [
          "Slope of family is dy/dx = 7y/x; replacing by −dx/dy gives dy/dx = −x/(7y) ⇒ x² + 7y² = C."
        ],
        "hi": [
          "दिए कुल की ढाल 7y/x है; −dx/dy रखने पर x dx + 7y dy = 0 ⇒ x² + 7y² = C।"
        ]
      }
    },
    "maths-differential-equations_Q198": {
      "correctOption": 3,
      "explanation": {
        "en": "Setting y = vx gives x(dv/dx) = 1 ⇒ v = ln x + C; y(1) = 2 ⇒ C = 2, so y(e) = e(1 + 2) = 3e.",
        "hi": "y = vx रखने पर y = x(ln x + 2) मिलता है, अतः y(e) = 3e।"
      },
      "steps": {
        "en": [
          "Setting y = vx gives x(dv/dx) = 1 ⇒ v = ln x + C; y(1) = 2 ⇒ C = 2, so y(e) = e(1 + 2) = 3e."
        ],
        "hi": [
          "y = vx रखने पर y = x(ln x + 2) मिलता है, अतः y(e) = 3e।"
        ]
      }
    },
    "maths-differential-equations_Q199": {
      "correctOption": 3,
      "explanation": {
        "en": "Recognizing d(xy)/dx = 9x² gives xy = 3x³ + C; y(1) = 5 ⇒ C = 2, hence 2y(2) = 24 + 2 ⇒ y(2) = 13.",
        "hi": "d(xy)/dx = 9x² से xy = 3x³ + 2 मिलता है, अतः y(2) = 13।"
      },
      "steps": {
        "en": [
          "Recognizing d(xy)/dx = 9x² gives xy = 3x³ + C; y(1) = 5 ⇒ C = 2, hence 2y(2) = 24 + 2 ⇒ y(2) = 13."
        ],
        "hi": [
          "d(xy)/dx = 9x² से xy = 3x³ + 2 मिलता है, अतः y(2) = 13।"
        ]
      }
    },
    "maths-differential-equations_Q200": {
      "correctOption": 0,
      "explanation": {
        "en": "The highest derivative is order 2, and its highest power is 3.",
        "hi": "उच्चतम अवकलज की कोटि 2 और उसकी घात 3 है।"
      },
      "steps": {
        "en": [
          "The highest derivative is order 2, and its highest power is 3."
        ],
        "hi": [
          "उच्चतम अवकलज की कोटि 2 और उसकी घात 3 है।"
        ]
      }
    },
    "maths-differential-equations_Q201": {
      "correctOption": 3,
      "explanation": {
        "en": "Integrating gives y(x) = 5x^2 + 5; thus y(1) = 5 + 5 = 10.",
        "hi": "समाकलन करने पर y(x) = 5x^2 + 5, अतः y(1) = 10।"
      },
      "steps": {
        "en": [
          "Integrating gives y(x) = 5x^2 + 5; thus y(1) = 5 + 5 = 10."
        ],
        "hi": [
          "समाकलन करने पर y(x) = 5x^2 + 5, अतः y(1) = 10।"
        ]
      }
    },
    "maths-differential-equations_Q202": {
      "correctOption": 3,
      "explanation": {
        "en": "IF = exp(∫(2/x)dx) = exp(2 ln x) = x^2.",
        "hi": "समाकलन गुणक IF = e^(∫(2/x)dx) = e^(2 ln x) = x^2।"
      },
      "steps": {
        "en": [
          "IF = exp(∫(2/x)dx) = exp(2 ln x) = x^2."
        ],
        "hi": [
          "समाकलन गुणक IF = e^(∫(2/x)dx) = e^(2 ln x) = x^2।"
        ]
      }
    },
    "maths-differential-equations_Q203": {
      "correctOption": 1,
      "explanation": {
        "en": "Integrating factor IF = exp(∫6 dx) = e^(6x).",
        "hi": "समाकलन गुणक IF = e^(∫6 dx) = e^(6x)।"
      },
      "steps": {
        "en": [
          "Integrating factor IF = exp(∫6 dx) = e^(6x)."
        ],
        "hi": [
          "समाकलन गुणक IF = e^(∫6 dx) = e^(6x)।"
        ]
      }
    },
    "maths-differential-equations_Q204": {
      "correctOption": 0,
      "explanation": {
        "en": "Since y(t) = y₀e^(kt), equal time steps multiply by the same factor 4: y(4) = 40 × 4 = 160.",
        "hi": "चरघातांकी नियम से समान समय अंतराल में मान 4 गुना होता है: y(4) = 160।"
      },
      "steps": {
        "en": [
          "Since y(t) = y₀e^(kt), equal time steps multiply by the same factor 4: y(4) = 40 × 4 = 160."
        ],
        "hi": [
          "चरघातांकी नियम से समान समय अंतराल में मान 4 गुना होता है: y(4) = 160।"
        ]
      }
    },
    "maths-differential-equations_Q205": {
      "correctOption": 0,
      "explanation": {
        "en": "Exactness requires ∂M/∂y = ∂N/∂x ⇒ 40 = k.",
        "hi": "यथार्थता शर्त ∂M/∂y = ∂N/∂x से k = 40।"
      },
      "steps": {
        "en": [
          "Exactness requires ∂M/∂y = ∂N/∂x ⇒ 40 = k."
        ],
        "hi": [
          "यथार्थता शर्त ∂M/∂y = ∂N/∂x से k = 40।"
        ]
      }
    },
    "maths-differential-equations_Q206": {
      "correctOption": 0,
      "explanation": {
        "en": "Eliminating 4 independent arbitrary constants requires 4 differentiations, yielding order 4.",
        "hi": "4 स्वतंत्र अचरों को हटाने हेतु 4 बार अवकलन आवश्यक है, अतः कोटि 4 होगी।"
      },
      "steps": {
        "en": [
          "Eliminating 4 independent arbitrary constants requires 4 differentiations, yielding order 4."
        ],
        "hi": [
          "4 स्वतंत्र अचरों को हटाने हेतु 4 बार अवकलन आवश्यक है, अतः कोटि 4 होगी।"
        ]
      }
    },
    "maths-differential-equations_Q207": {
      "correctOption": 0,
      "explanation": {
        "en": "Slope of family is dy/dx = 2y/x; replacing by −dx/dy gives dy/dx = −x/(2y) ⇒ x² + 2y² = C.",
        "hi": "दिए कुल की ढाल 2y/x है; −dx/dy रखने पर x dx + 2y dy = 0 ⇒ x² + 2y² = C।"
      },
      "steps": {
        "en": [
          "Slope of family is dy/dx = 2y/x; replacing by −dx/dy gives dy/dx = −x/(2y) ⇒ x² + 2y² = C."
        ],
        "hi": [
          "दिए कुल की ढाल 2y/x है; −dx/dy रखने पर x dx + 2y dy = 0 ⇒ x² + 2y² = C।"
        ]
      }
    },
    "maths-differential-equations_Q208": {
      "correctOption": 3,
      "explanation": {
        "en": "Setting y = vx gives x(dv/dx) = 1 ⇒ v = ln x + C; y(1) = 3 ⇒ C = 3, so y(e) = e(1 + 3) = 4e.",
        "hi": "y = vx रखने पर y = x(ln x + 3) मिलता है, अतः y(e) = 4e।"
      },
      "steps": {
        "en": [
          "Setting y = vx gives x(dv/dx) = 1 ⇒ v = ln x + C; y(1) = 3 ⇒ C = 3, so y(e) = e(1 + 3) = 4e."
        ],
        "hi": [
          "y = vx रखने पर y = x(ln x + 3) मिलता है, अतः y(e) = 4e।"
        ]
      }
    },
    "maths-differential-equations_Q209": {
      "correctOption": 3,
      "explanation": {
        "en": "Recognizing d(xy)/dx = 12x² gives xy = 4x³ + C; y(1) = 6 ⇒ C = 2, hence 2y(2) = 32 + 2 ⇒ y(2) = 17.",
        "hi": "d(xy)/dx = 12x² से xy = 4x³ + 2 मिलता है, अतः y(2) = 17।"
      },
      "steps": {
        "en": [
          "Recognizing d(xy)/dx = 12x² gives xy = 4x³ + C; y(1) = 6 ⇒ C = 2, hence 2y(2) = 32 + 2 ⇒ y(2) = 17."
        ],
        "hi": [
          "d(xy)/dx = 12x² से xy = 4x³ + 2 मिलता है, अतः y(2) = 17।"
        ]
      }
    },
    "maths-differential-equations_Q210": {
      "correctOption": 1,
      "explanation": {
        "en": "The highest derivative is order 3, and its highest power is 3.",
        "hi": "उच्चतम अवकलज की कोटि 3 और उसकी घात 3 है।"
      },
      "steps": {
        "en": [
          "The highest derivative is order 3, and its highest power is 3."
        ],
        "hi": [
          "उच्चतम अवकलज की कोटि 3 और उसकी घात 3 है।"
        ]
      }
    },
    "maths-differential-equations_Q211": {
      "correctOption": 0,
      "explanation": {
        "en": "Integrating gives y(x) = 6x^2 + 6; thus y(1) = 6 + 6 = 12.",
        "hi": "समाकलन करने पर y(x) = 6x^2 + 6, अतः y(1) = 12।"
      },
      "steps": {
        "en": [
          "Integrating gives y(x) = 6x^2 + 6; thus y(1) = 6 + 6 = 12."
        ],
        "hi": [
          "समाकलन करने पर y(x) = 6x^2 + 6, अतः y(1) = 12।"
        ]
      }
    },
    "maths-differential-equations_Q212": {
      "correctOption": 3,
      "explanation": {
        "en": "IF = exp(∫(3/x)dx) = exp(3 ln x) = x^3.",
        "hi": "समाकलन गुणक IF = e^(∫(3/x)dx) = e^(3 ln x) = x^3।"
      },
      "steps": {
        "en": [
          "IF = exp(∫(3/x)dx) = exp(3 ln x) = x^3."
        ],
        "hi": [
          "समाकलन गुणक IF = e^(∫(3/x)dx) = e^(3 ln x) = x^3।"
        ]
      }
    },
    "maths-differential-equations_Q213": {
      "correctOption": 0,
      "explanation": {
        "en": "Since y(t) = y₀e^(kt), equal time steps multiply by the same factor 5: y(4) = 100 × 5 = 500.",
        "hi": "चरघातांकी नियम से समान समय अंतराल में मान 5 गुना होता है: y(4) = 500।"
      },
      "steps": {
        "en": [
          "Since y(t) = y₀e^(kt), equal time steps multiply by the same factor 5: y(4) = 100 × 5 = 500."
        ],
        "hi": [
          "चरघातांकी नियम से समान समय अंतराल में मान 5 गुना होता है: y(4) = 500।"
        ]
      }
    },
    "maths-differential-equations_Q214": {
      "correctOption": 0,
      "explanation": {
        "en": "Exactness requires ∂M/∂y = ∂N/∂x ⇒ 42 = k.",
        "hi": "यथार्थता शर्त ∂M/∂y = ∂N/∂x से k = 42।"
      },
      "steps": {
        "en": [
          "Exactness requires ∂M/∂y = ∂N/∂x ⇒ 42 = k."
        ],
        "hi": [
          "यथार्थता शर्त ∂M/∂y = ∂N/∂x से k = 42।"
        ]
      }
    },
    "maths-differential-equations_Q215": {
      "correctOption": 1,
      "explanation": {
        "en": "Eliminating 5 independent arbitrary constants requires 5 differentiations, yielding order 5.",
        "hi": "5 स्वतंत्र अचरों को हटाने हेतु 5 बार अवकलन आवश्यक है, अतः कोटि 5 होगी।"
      },
      "steps": {
        "en": [
          "Eliminating 5 independent arbitrary constants requires 5 differentiations, yielding order 5."
        ],
        "hi": [
          "5 स्वतंत्र अचरों को हटाने हेतु 5 बार अवकलन आवश्यक है, अतः कोटि 5 होगी।"
        ]
      }
    },
    "maths-differential-equations_Q216": {
      "correctOption": 3,
      "explanation": {
        "en": "Slope of family is dy/dx = 3y/x; replacing by −dx/dy gives dy/dx = −x/(3y) ⇒ x² + 3y² = C.",
        "hi": "दिए कुल की ढाल 3y/x है; −dx/dy रखने पर x dx + 3y dy = 0 ⇒ x² + 3y² = C।"
      },
      "steps": {
        "en": [
          "Slope of family is dy/dx = 3y/x; replacing by −dx/dy gives dy/dx = −x/(3y) ⇒ x² + 3y² = C."
        ],
        "hi": [
          "दिए कुल की ढाल 3y/x है; −dx/dy रखने पर x dx + 3y dy = 0 ⇒ x² + 3y² = C।"
        ]
      }
    },
    "maths-differential-equations_Q217": {
      "correctOption": 3,
      "explanation": {
        "en": "Setting y = vx gives x(dv/dx) = 1 ⇒ v = ln x + C; y(1) = 4 ⇒ C = 4, so y(e) = e(1 + 4) = 5e.",
        "hi": "y = vx रखने पर y = x(ln x + 4) मिलता है, अतः y(e) = 5e।"
      },
      "steps": {
        "en": [
          "Setting y = vx gives x(dv/dx) = 1 ⇒ v = ln x + C; y(1) = 4 ⇒ C = 4, so y(e) = e(1 + 4) = 5e."
        ],
        "hi": [
          "y = vx रखने पर y = x(ln x + 4) मिलता है, अतः y(e) = 5e।"
        ]
      }
    },
    "maths-differential-equations_Q218": {
      "correctOption": 3,
      "explanation": {
        "en": "Recognizing d(xy)/dx = 15x² gives xy = 5x³ + C; y(1) = 7 ⇒ C = 2, hence 2y(2) = 40 + 2 ⇒ y(2) = 21.",
        "hi": "d(xy)/dx = 15x² से xy = 5x³ + 2 मिलता है, अतः y(2) = 21।"
      },
      "steps": {
        "en": [
          "Recognizing d(xy)/dx = 15x² gives xy = 5x³ + C; y(1) = 7 ⇒ C = 2, hence 2y(2) = 40 + 2 ⇒ y(2) = 21."
        ],
        "hi": [
          "d(xy)/dx = 15x² से xy = 5x³ + 2 मिलता है, अतः y(2) = 21।"
        ]
      }
    },
    "maths-differential-equations_Q219": {
      "correctOption": 1,
      "explanation": {
        "en": "The highest derivative is order 4, and its highest power is 3.",
        "hi": "उच्चतम अवकलज की कोटि 4 और उसकी घात 3 है।"
      },
      "steps": {
        "en": [
          "The highest derivative is order 4, and its highest power is 3."
        ],
        "hi": [
          "उच्चतम अवकलज की कोटि 4 और उसकी घात 3 है।"
        ]
      }
    },
    "maths-differential-equations_Q220": {
      "correctOption": 3,
      "explanation": {
        "en": "Highest derivative order is 1, and sin(dy/dx) makes the ODE non-polynomial in derivatives, so degree is not defined.",
        "hi": "उच्चतम कोटि 1 है, तथा sin(dy/dx) के कारण समीकरण अवकलजों में बहुपद नहीं है अतः घात अपरिभाषित है।"
      },
      "steps": {
        "en": [
          "Highest derivative order is 1, and sin(dy/dx) makes the ODE non-polynomial in derivatives, so degree is not defined."
        ],
        "hi": [
          "उच्चतम कोटि 1 है, तथा sin(dy/dx) के कारण समीकरण अवकलजों में बहुपद नहीं है अतः घात अपरिभाषित है।"
        ]
      }
    },
    "maths-differential-equations_Q221": {
      "correctOption": 0,
      "explanation": {
        "en": "Integrating gives y(x) = 2x^3 + 3; thus y(1) = 2 + 3 = 5.",
        "hi": "समाकलन करने पर y(x) = 2x^3 + 3, अतः y(1) = 5।"
      },
      "steps": {
        "en": [
          "Integrating gives y(x) = 2x^3 + 3; thus y(1) = 2 + 3 = 5."
        ],
        "hi": [
          "समाकलन करने पर y(x) = 2x^3 + 3, अतः y(1) = 5।"
        ]
      }
    },
    "maths-differential-equations_Q222": {
      "correctOption": 3,
      "explanation": {
        "en": "IF = exp(∫(4/x)dx) = exp(4 ln x) = x^4.",
        "hi": "समाकलन गुणक IF = e^(∫(4/x)dx) = e^(4 ln x) = x^4।"
      },
      "steps": {
        "en": [
          "IF = exp(∫(4/x)dx) = exp(4 ln x) = x^4."
        ],
        "hi": [
          "समाकलन गुणक IF = e^(∫(4/x)dx) = e^(4 ln x) = x^4।"
        ]
      }
    },
    "maths-differential-equations_Q223": {
      "correctOption": 2,
      "explanation": {
        "en": "Integrating factor IF = exp(∫8 dx) = e^(8x).",
        "hi": "समाकलन गुणक IF = e^(∫8 dx) = e^(8x)।"
      },
      "steps": {
        "en": [
          "Integrating factor IF = exp(∫8 dx) = e^(8x)."
        ],
        "hi": [
          "समाकलन गुणक IF = e^(∫8 dx) = e^(8x)।"
        ]
      }
    },
    "maths-differential-equations_Q224": {
      "correctOption": 2,
      "explanation": {
        "en": "Since y(t) = y₀e^(kt), equal time steps multiply by the same factor 2: y(4) = 60 × 2 = 120.",
        "hi": "चरघातांकी नियम से समान समय अंतराल में मान 2 गुना होता है: y(4) = 120।"
      },
      "steps": {
        "en": [
          "Since y(t) = y₀e^(kt), equal time steps multiply by the same factor 2: y(4) = 60 × 2 = 120."
        ],
        "hi": [
          "चरघातांकी नियम से समान समय अंतराल में मान 2 गुना होता है: y(4) = 120।"
        ]
      }
    },
    "maths-differential-equations_Q225": {
      "correctOption": 1,
      "explanation": {
        "en": "Exactness requires ∂M/∂y = ∂N/∂x ⇒ 44 = k.",
        "hi": "यथार्थता शर्त ∂M/∂y = ∂N/∂x से k = 44।"
      },
      "steps": {
        "en": [
          "Exactness requires ∂M/∂y = ∂N/∂x ⇒ 44 = k."
        ],
        "hi": [
          "यथार्थता शर्त ∂M/∂y = ∂N/∂x से k = 44।"
        ]
      }
    },
    "maths-differential-equations_Q226": {
      "correctOption": 2,
      "explanation": {
        "en": "Differentiating y = xp + 2/p w.r.t. x gives (x − 2/p²)(dp/dx) = 0. Setting x = 2/p² eliminates p to give y = 2√(2x), i.e., y² = 8x.",
        "hi": "x के सापेक्ष अवकलन करने पर (x − 2/p²)(dp/dx) = 0। p को विलोपित करने पर विचित्र हल y² = 8x प्राप्त होता है।"
      },
      "steps": {
        "en": [
          "Set p = y' and differentiate w.r.t. x.",
          "Eliminate p from x − 2/p² = 0 ⇒ y² = 8x."
        ],
        "hi": [
          "p = y' रखकर x के सापेक्ष अवकलन करें।",
          "विचित्र हल: y² = 8x।"
        ]
      }
    },
    "maths-differential-equations_Q227": {
      "correctOption": 1,
      "explanation": {
        "en": "Differentiating y'(x) = y(1 − x) gives y''(x) = −y'(1 − x). Replacing x by 1 − x in the original equation gives y'(1 − x) = y(x), hence y''(x) + y(x) = 0.",
        "hi": "y'(x) = y(1 − x) का अवकलन करने पर y''(x) = −y'(1 − x) = −y(x), अतः y''(x) + y(x) = 0।"
      },
      "steps": {
        "en": [
          "Differentiate y'(x) = y(1 − x) using chain rule.",
          "Substitute y'(1 − x) = y(x) ⇒ y'' + y = 0."
        ],
        "hi": [
          "श्रृंखला नियम से अवकलन करें।",
          "समीकरण: y''(x) + y(x) = 0।"
        ]
      }
    },
    "maths-differential-equations_Q228": {
      "correctOption": 2,
      "explanation": {
        "en": "Eliminating 2 independent arbitrary constants requires 2 differentiations, yielding order 2.",
        "hi": "2 स्वतंत्र अचरों को हटाने हेतु 2 बार अवकलन आवश्यक है, अतः कोटि 2 होगी।"
      },
      "steps": {
        "en": [
          "Eliminating 2 independent arbitrary constants requires 2 differentiations, yielding order 2."
        ],
        "hi": [
          "2 स्वतंत्र अचरों को हटाने हेतु 2 बार अवकलन आवश्यक है, अतः कोटि 2 होगी।"
        ]
      }
    },
    "maths-differential-equations_Q229": {
      "correctOption": 2,
      "explanation": {
        "en": "Slope of family is dy/dx = 4y/x; replacing by −dx/dy gives dy/dx = −x/(4y) ⇒ x² + 4y² = C.",
        "hi": "दिए कुल की ढाल 4y/x है; −dx/dy रखने पर x dx + 4y dy = 0 ⇒ x² + 4y² = C।"
      },
      "steps": {
        "en": [
          "Slope of family is dy/dx = 4y/x; replacing by −dx/dy gives dy/dx = −x/(4y) ⇒ x² + 4y² = C."
        ],
        "hi": [
          "दिए कुल की ढाल 4y/x है; −dx/dy रखने पर x dx + 4y dy = 0 ⇒ x² + 4y² = C।"
        ]
      }
    },
    "maths-differential-equations_Q230": {
      "correctOption": 2,
      "explanation": {
        "en": "Setting y = vx gives x(dv/dx) = 1 ⇒ v = ln x + C; y(1) = 5 ⇒ C = 5, so y(e) = e(1 + 5) = 6e.",
        "hi": "y = vx रखने पर y = x(ln x + 5) मिलता है, अतः y(e) = 6e।"
      },
      "steps": {
        "en": [
          "Setting y = vx gives x(dv/dx) = 1 ⇒ v = ln x + C; y(1) = 5 ⇒ C = 5, so y(e) = e(1 + 5) = 6e."
        ],
        "hi": [
          "y = vx रखने पर y = x(ln x + 5) मिलता है, अतः y(e) = 6e।"
        ]
      }
    },
    "maths-differential-equations_Q231": {
      "correctOption": 1,
      "explanation": {
        "en": "Recognizing d(xy)/dx = 3x² gives xy = 1x³ + C; y(1) = 3 ⇒ C = 2, hence 2y(2) = 8 + 2 ⇒ y(2) = 5.",
        "hi": "d(xy)/dx = 3x² से xy = 1x³ + 2 मिलता है, अतः y(2) = 5।"
      },
      "steps": {
        "en": [
          "Recognizing d(xy)/dx = 3x² gives xy = 1x³ + C; y(1) = 3 ⇒ C = 2, hence 2y(2) = 8 + 2 ⇒ y(2) = 5."
        ],
        "hi": [
          "d(xy)/dx = 3x² से xy = 1x³ + 2 मिलता है, अतः y(2) = 5।"
        ]
      }
    },
    "maths-differential-equations_Q232": {
      "correctOption": 2,
      "explanation": {
        "en": "The highest derivative is order 2, and its highest power is 4.",
        "hi": "उच्चतम अवकलज की कोटि 2 और उसकी घात 4 है।"
      },
      "steps": {
        "en": [
          "The highest derivative is order 2, and its highest power is 4."
        ],
        "hi": [
          "उच्चतम अवकलज की कोटि 2 और उसकी घात 4 है।"
        ]
      }
    },
    "maths-differential-equations_Q233": {
      "correctOption": 0,
      "explanation": {
        "en": "Highest derivative order is 2, and cos(d²y/dx²) makes the ODE non-polynomial in derivatives, so degree is not defined.",
        "hi": "उच्चतम कोटि 2 है, तथा cos(d²y/dx²) के कारण समीकरण अवकलजों में बहुपद नहीं है अतः घात अपरिभाषित है।"
      },
      "steps": {
        "en": [
          "Highest derivative order is 2, and cos(d²y/dx²) makes the ODE non-polynomial in derivatives, so degree is not defined."
        ],
        "hi": [
          "उच्चतम कोटि 2 है, तथा cos(d²y/dx²) के कारण समीकरण अवकलजों में बहुपद नहीं है अतः घात अपरिभाषित है।"
        ]
      }
    },
    "maths-differential-equations_Q234": {
      "correctOption": 2,
      "explanation": {
        "en": "Integrating gives y(x) = 3x^3 + 4; thus y(1) = 3 + 4 = 7.",
        "hi": "समाकलन करने पर y(x) = 3x^3 + 4, अतः y(1) = 7।"
      },
      "steps": {
        "en": [
          "Integrating gives y(x) = 3x^3 + 4; thus y(1) = 3 + 4 = 7."
        ],
        "hi": [
          "समाकलन करने पर y(x) = 3x^3 + 4, अतः y(1) = 7।"
        ]
      }
    },
    "maths-differential-equations_Q235": {
      "correctOption": 0,
      "explanation": {
        "en": "IF = exp(∫(5/x)dx) = exp(5 ln x) = x^5.",
        "hi": "समाकलन गुणक IF = e^(∫(5/x)dx) = e^(5 ln x) = x^5।"
      },
      "steps": {
        "en": [
          "IF = exp(∫(5/x)dx) = exp(5 ln x) = x^5."
        ],
        "hi": [
          "समाकलन गुणक IF = e^(∫(5/x)dx) = e^(5 ln x) = x^5।"
        ]
      }
    },
    "maths-differential-equations_Q236": {
      "correctOption": 2,
      "explanation": {
        "en": "Integrating factor IF = exp(∫2 dx) = e^(2x).",
        "hi": "समाकलन गुणक IF = e^(∫2 dx) = e^(2x)।"
      },
      "steps": {
        "en": [
          "Integrating factor IF = exp(∫2 dx) = e^(2x)."
        ],
        "hi": [
          "समाकलन गुणक IF = e^(∫2 dx) = e^(2x)।"
        ]
      }
    },
    "maths-differential-equations_Q237": {
      "correctOption": 1,
      "explanation": {
        "en": "Since y(t) = y₀e^(kt), equal time steps multiply by the same factor 3: y(4) = 120 × 3 = 360.",
        "hi": "चरघातांकी नियम से समान समय अंतराल में मान 3 गुना होता है: y(4) = 360।"
      },
      "steps": {
        "en": [
          "Since y(t) = y₀e^(kt), equal time steps multiply by the same factor 3: y(4) = 120 × 3 = 360."
        ],
        "hi": [
          "चरघातांकी नियम से समान समय अंतराल में मान 3 गुना होता है: y(4) = 360।"
        ]
      }
    },
    "maths-differential-equations_Q238": {
      "correctOption": 0,
      "explanation": {
        "en": "Exactness requires ∂M/∂y = ∂N/∂x ⇒ 46 = k.",
        "hi": "यथार्थता शर्त ∂M/∂y = ∂N/∂x से k = 46।"
      },
      "steps": {
        "en": [
          "Exactness requires ∂M/∂y = ∂N/∂x ⇒ 46 = k."
        ],
        "hi": [
          "यथार्थता शर्त ∂M/∂y = ∂N/∂x से k = 46।"
        ]
      }
    },
    "maths-differential-equations_Q239": {
      "correctOption": 0,
      "explanation": {
        "en": "Eliminating 3 independent arbitrary constants requires 3 differentiations, yielding order 3.",
        "hi": "3 स्वतंत्र अचरों को हटाने हेतु 3 बार अवकलन आवश्यक है, अतः कोटि 3 होगी।"
      },
      "steps": {
        "en": [
          "Eliminating 3 independent arbitrary constants requires 3 differentiations, yielding order 3."
        ],
        "hi": [
          "3 स्वतंत्र अचरों को हटाने हेतु 3 बार अवकलन आवश्यक है, अतः कोटि 3 होगी।"
        ]
      }
    },
    "maths-differential-equations_Q240": {
      "correctOption": 2,
      "explanation": {
        "en": "Slope of family is dy/dx = 5y/x; replacing by −dx/dy gives dy/dx = −x/(5y) ⇒ x² + 5y² = C.",
        "hi": "दिए कुल की ढाल 5y/x है; −dx/dy रखने पर x dx + 5y dy = 0 ⇒ x² + 5y² = C।"
      },
      "steps": {
        "en": [
          "Slope of family is dy/dx = 5y/x; replacing by −dx/dy gives dy/dx = −x/(5y) ⇒ x² + 5y² = C."
        ],
        "hi": [
          "दिए कुल की ढाल 5y/x है; −dx/dy रखने पर x dx + 5y dy = 0 ⇒ x² + 5y² = C।"
        ]
      }
    },
    "maths-differential-equations_Q241": {
      "correctOption": 1,
      "explanation": {
        "en": "Setting y = vx gives x(dv/dx) = 1 ⇒ v = ln x + C; y(1) = 6 ⇒ C = 6, so y(e) = e(1 + 6) = 7e.",
        "hi": "y = vx रखने पर y = x(ln x + 6) मिलता है, अतः y(e) = 7e।"
      },
      "steps": {
        "en": [
          "Setting y = vx gives x(dv/dx) = 1 ⇒ v = ln x + C; y(1) = 6 ⇒ C = 6, so y(e) = e(1 + 6) = 7e."
        ],
        "hi": [
          "y = vx रखने पर y = x(ln x + 6) मिलता है, अतः y(e) = 7e।"
        ]
      }
    },
    "maths-differential-equations_Q242": {
      "correctOption": 3,
      "explanation": {
        "en": "Recognizing d(xy)/dx = 6x² gives xy = 2x³ + C; y(1) = 4 ⇒ C = 2, hence 2y(2) = 16 + 2 ⇒ y(2) = 9.",
        "hi": "d(xy)/dx = 6x² से xy = 2x³ + 2 मिलता है, अतः y(2) = 9।"
      },
      "steps": {
        "en": [
          "Recognizing d(xy)/dx = 6x² gives xy = 2x³ + C; y(1) = 4 ⇒ C = 2, hence 2y(2) = 16 + 2 ⇒ y(2) = 9."
        ],
        "hi": [
          "d(xy)/dx = 6x² से xy = 2x³ + 2 मिलता है, अतः y(2) = 9।"
        ]
      }
    },
    "maths-differential-equations_Q243": {
      "correctOption": 3,
      "explanation": {
        "en": "The highest derivative is order 3, and its highest power is 4.",
        "hi": "उच्चतम अवकलज की कोटि 3 और उसकी घात 4 है।"
      },
      "steps": {
        "en": [
          "The highest derivative is order 3, and its highest power is 4."
        ],
        "hi": [
          "उच्चतम अवकलज की कोटि 3 और उसकी घात 4 है।"
        ]
      }
    },
    "maths-differential-equations_Q244": {
      "correctOption": 0,
      "explanation": {
        "en": "Integrating gives y(x) = 4x^3 + 5; thus y(1) = 4 + 5 = 9.",
        "hi": "समाकलन करने पर y(x) = 4x^3 + 5, अतः y(1) = 9।"
      },
      "steps": {
        "en": [
          "Integrating gives y(x) = 4x^3 + 5; thus y(1) = 4 + 5 = 9."
        ],
        "hi": [
          "समाकलन करने पर y(x) = 4x^3 + 5, अतः y(1) = 9।"
        ]
      }
    },
    "maths-differential-equations_Q245": {
      "correctOption": 3,
      "explanation": {
        "en": "IF = exp(∫(6/x)dx) = exp(6 ln x) = x^6.",
        "hi": "समाकलन गुणक IF = e^(∫(6/x)dx) = e^(6 ln x) = x^6।"
      },
      "steps": {
        "en": [
          "IF = exp(∫(6/x)dx) = exp(6 ln x) = x^6."
        ],
        "hi": [
          "समाकलन गुणक IF = e^(∫(6/x)dx) = e^(6 ln x) = x^6।"
        ]
      }
    },
    "maths-differential-equations_Q246": {
      "correctOption": 0,
      "explanation": {
        "en": "Integrating factor IF = exp(∫3 dx) = e^(3x).",
        "hi": "समाकलन गुणक IF = e^(∫3 dx) = e^(3x)।"
      },
      "steps": {
        "en": [
          "Integrating factor IF = exp(∫3 dx) = e^(3x)."
        ],
        "hi": [
          "समाकलन गुणक IF = e^(∫3 dx) = e^(3x)।"
        ]
      }
    },
    "maths-differential-equations_Q247": {
      "correctOption": 1,
      "explanation": {
        "en": "Since y(t) = y₀e^(kt), equal time steps multiply by the same factor 4: y(4) = 200 × 4 = 800.",
        "hi": "चरघातांकी नियम से समान समय अंतराल में मान 4 गुना होता है: y(4) = 800।"
      },
      "steps": {
        "en": [
          "Since y(t) = y₀e^(kt), equal time steps multiply by the same factor 4: y(4) = 200 × 4 = 800."
        ],
        "hi": [
          "चरघातांकी नियम से समान समय अंतराल में मान 4 गुना होता है: y(4) = 800।"
        ]
      }
    },
    "maths-differential-equations_Q248": {
      "correctOption": 3,
      "explanation": {
        "en": "Exactness requires ∂M/∂y = ∂N/∂x ⇒ 48 = k.",
        "hi": "यथार्थता शर्त ∂M/∂y = ∂N/∂x से k = 48।"
      },
      "steps": {
        "en": [
          "Exactness requires ∂M/∂y = ∂N/∂x ⇒ 48 = k."
        ],
        "hi": [
          "यथार्थता शर्त ∂M/∂y = ∂N/∂x से k = 48।"
        ]
      }
    },
    "maths-differential-equations_Q249": {
      "correctOption": 3,
      "explanation": {
        "en": "Eliminating 4 independent arbitrary constants requires 4 differentiations, yielding order 4.",
        "hi": "4 स्वतंत्र अचरों को हटाने हेतु 4 बार अवकलन आवश्यक है, अतः कोटि 4 होगी।"
      },
      "steps": {
        "en": [
          "Eliminating 4 independent arbitrary constants requires 4 differentiations, yielding order 4."
        ],
        "hi": [
          "4 स्वतंत्र अचरों को हटाने हेतु 4 बार अवकलन आवश्यक है, अतः कोटि 4 होगी।"
        ]
      }
    },
    "maths-differential-equations_Q250": {
      "correctOption": 0,
      "explanation": {
        "en": "Slope of family is dy/dx = 6y/x; replacing by −dx/dy gives dy/dx = −x/(6y) ⇒ x² + 6y² = C.",
        "hi": "दिए कुल की ढाल 6y/x है; −dx/dy रखने पर x dx + 6y dy = 0 ⇒ x² + 6y² = C।"
      },
      "steps": {
        "en": [
          "Slope of family is dy/dx = 6y/x; replacing by −dx/dy gives dy/dx = −x/(6y) ⇒ x² + 6y² = C."
        ],
        "hi": [
          "दिए कुल की ढाल 6y/x है; −dx/dy रखने पर x dx + 6y dy = 0 ⇒ x² + 6y² = C।"
        ]
      }
    },
    "maths-differential-equations_Q251": {
      "correctOption": 1,
      "explanation": {
        "en": "Setting y = vx gives x(dv/dx) = 1 ⇒ v = ln x + C; y(1) = 7 ⇒ C = 7, so y(e) = e(1 + 7) = 8e.",
        "hi": "y = vx रखने पर y = x(ln x + 7) मिलता है, अतः y(e) = 8e।"
      },
      "steps": {
        "en": [
          "Setting y = vx gives x(dv/dx) = 1 ⇒ v = ln x + C; y(1) = 7 ⇒ C = 7, so y(e) = e(1 + 7) = 8e."
        ],
        "hi": [
          "y = vx रखने पर y = x(ln x + 7) मिलता है, अतः y(e) = 8e।"
        ]
      }
    },
    "maths-differential-equations_Q252": {
      "correctOption": 2,
      "explanation": {
        "en": "Recognizing d(xy)/dx = 9x² gives xy = 3x³ + C; y(1) = 5 ⇒ C = 2, hence 2y(2) = 24 + 2 ⇒ y(2) = 13.",
        "hi": "d(xy)/dx = 9x² से xy = 3x³ + 2 मिलता है, अतः y(2) = 13।"
      },
      "steps": {
        "en": [
          "Recognizing d(xy)/dx = 9x² gives xy = 3x³ + C; y(1) = 5 ⇒ C = 2, hence 2y(2) = 24 + 2 ⇒ y(2) = 13."
        ],
        "hi": [
          "d(xy)/dx = 9x² से xy = 3x³ + 2 मिलता है, अतः y(2) = 13।"
        ]
      }
    },
    "maths-differential-equations_Q253": {
      "correctOption": 1,
      "explanation": {
        "en": "The highest derivative is order 4, and its highest power is 4.",
        "hi": "उच्चतम अवकलज की कोटि 4 और उसकी घात 4 है।"
      },
      "steps": {
        "en": [
          "The highest derivative is order 4, and its highest power is 4."
        ],
        "hi": [
          "उच्चतम अवकलज की कोटि 4 और उसकी घात 4 है।"
        ]
      }
    },
    "maths-differential-equations_Q254": {
      "correctOption": 2,
      "explanation": {
        "en": "Integrating gives y(x) = 5x^3 + 6; thus y(1) = 5 + 6 = 11.",
        "hi": "समाकलन करने पर y(x) = 5x^3 + 6, अतः y(1) = 11।"
      },
      "steps": {
        "en": [
          "Integrating gives y(x) = 5x^3 + 6; thus y(1) = 5 + 6 = 11."
        ],
        "hi": [
          "समाकलन करने पर y(x) = 5x^3 + 6, अतः y(1) = 11।"
        ]
      }
    },
    "maths-differential-equations_Q255": {
      "correctOption": 2,
      "explanation": {
        "en": "IF = exp(∫(7/x)dx) = exp(7 ln x) = x^7.",
        "hi": "समाकलन गुणक IF = e^(∫(7/x)dx) = e^(7 ln x) = x^7।"
      },
      "steps": {
        "en": [
          "IF = exp(∫(7/x)dx) = exp(7 ln x) = x^7."
        ],
        "hi": [
          "समाकलन गुणक IF = e^(∫(7/x)dx) = e^(7 ln x) = x^7।"
        ]
      }
    },
    "maths-differential-equations_Q256": {
      "correctOption": 3,
      "explanation": {
        "en": "Since y(t) = y₀e^(kt), equal time steps multiply by the same factor 5: y(4) = 300 × 5 = 1500.",
        "hi": "चरघातांकी नियम से समान समय अंतराल में मान 5 गुना होता है: y(4) = 1500।"
      },
      "steps": {
        "en": [
          "Since y(t) = y₀e^(kt), equal time steps multiply by the same factor 5: y(4) = 300 × 5 = 1500."
        ],
        "hi": [
          "चरघातांकी नियम से समान समय अंतराल में मान 5 गुना होता है: y(4) = 1500।"
        ]
      }
    },
    "maths-differential-equations_Q257": {
      "correctOption": 0,
      "explanation": {
        "en": "Exactness requires ∂M/∂y = ∂N/∂x ⇒ 50 = k.",
        "hi": "यथार्थता शर्त ∂M/∂y = ∂N/∂x से k = 50।"
      },
      "steps": {
        "en": [
          "Exactness requires ∂M/∂y = ∂N/∂x ⇒ 50 = k."
        ],
        "hi": [
          "यथार्थता शर्त ∂M/∂y = ∂N/∂x से k = 50।"
        ]
      }
    },
    "maths-differential-equations_Q258": {
      "correctOption": 1,
      "explanation": {
        "en": "Eliminating 5 independent arbitrary constants requires 5 differentiations, yielding order 5.",
        "hi": "5 स्वतंत्र अचरों को हटाने हेतु 5 बार अवकलन आवश्यक है, अतः कोटि 5 होगी।"
      },
      "steps": {
        "en": [
          "Eliminating 5 independent arbitrary constants requires 5 differentiations, yielding order 5."
        ],
        "hi": [
          "5 स्वतंत्र अचरों को हटाने हेतु 5 बार अवकलन आवश्यक है, अतः कोटि 5 होगी।"
        ]
      }
    },
    "maths-differential-equations_Q259": {
      "correctOption": 3,
      "explanation": {
        "en": "Slope of family is dy/dx = 7y/x; replacing by −dx/dy gives dy/dx = −x/(7y) ⇒ x² + 7y² = C.",
        "hi": "दिए कुल की ढाल 7y/x है; −dx/dy रखने पर x dx + 7y dy = 0 ⇒ x² + 7y² = C।"
      },
      "steps": {
        "en": [
          "Slope of family is dy/dx = 7y/x; replacing by −dx/dy gives dy/dx = −x/(7y) ⇒ x² + 7y² = C."
        ],
        "hi": [
          "दिए कुल की ढाल 7y/x है; −dx/dy रखने पर x dx + 7y dy = 0 ⇒ x² + 7y² = C।"
        ]
      }
    },
    "maths-differential-equations_Q260": {
      "correctOption": 0,
      "explanation": {
        "en": "Setting y = vx gives x(dv/dx) = 1 ⇒ v = ln x + C; y(1) = 8 ⇒ C = 8, so y(e) = e(1 + 8) = 9e.",
        "hi": "y = vx रखने पर y = x(ln x + 8) मिलता है, अतः y(e) = 9e।"
      },
      "steps": {
        "en": [
          "Setting y = vx gives x(dv/dx) = 1 ⇒ v = ln x + C; y(1) = 8 ⇒ C = 8, so y(e) = e(1 + 8) = 9e."
        ],
        "hi": [
          "y = vx रखने पर y = x(ln x + 8) मिलता है, अतः y(e) = 9e।"
        ]
      }
    },
    "maths-differential-equations_Q261": {
      "correctOption": 2,
      "explanation": {
        "en": "Recognizing d(xy)/dx = 12x² gives xy = 4x³ + C; y(1) = 6 ⇒ C = 2, hence 2y(2) = 32 + 2 ⇒ y(2) = 17.",
        "hi": "d(xy)/dx = 12x² से xy = 4x³ + 2 मिलता है, अतः y(2) = 17।"
      },
      "steps": {
        "en": [
          "Recognizing d(xy)/dx = 12x² gives xy = 4x³ + C; y(1) = 6 ⇒ C = 2, hence 2y(2) = 32 + 2 ⇒ y(2) = 17."
        ],
        "hi": [
          "d(xy)/dx = 12x² से xy = 4x³ + 2 मिलता है, अतः y(2) = 17।"
        ]
      }
    },
    "maths-differential-equations_Q262": {
      "correctOption": 3,
      "explanation": {
        "en": "Separating variables gives x dx + y dy = 0 ⇒ x² + y² = 3² + 4² = 5², so y(0) = 5.",
        "hi": "x dx + y dy = 0 से x² + y² = 5², अतः y(0) = 5।"
      },
      "steps": {
        "en": [
          "Separating variables gives x dx + y dy = 0 ⇒ x² + y² = 3² + 4² = 5², so y(0) = 5."
        ],
        "hi": [
          "x dx + y dy = 0 से x² + y² = 5², अतः y(0) = 5।"
        ]
      }
    },
    "maths-differential-equations_Q263": {
      "correctOption": 1,
      "explanation": {
        "en": "Since d(xy)/dx = 0, xy = 2×3 = 6; thus y(1) = 6/1 = 6.",
        "hi": "d(xy)/dx = 0 से xy = 6, अतः y(1) = 6।"
      },
      "steps": {
        "en": [
          "Since d(xy)/dx = 0, xy = 2×3 = 6; thus y(1) = 6/1 = 6."
        ],
        "hi": [
          "d(xy)/dx = 0 से xy = 6, अतः y(1) = 6।"
        ]
      }
    },
    "maths-differential-equations_Q264": {
      "correctOption": 1,
      "explanation": {
        "en": "Characteristic equation r² − 4 = 0 has roots r = ±2, giving y = C₁e^(2x) + C₂e^(−2x).",
        "hi": "अभिलाक्षणिक समीकरण r² − 4 = 0 के मूल ±2 होने से व्यापक हल y = C₁e^(2x) + C₂e^(−2x) है।"
      },
      "steps": {
        "en": [
          "Characteristic equation r² − 4 = 0 has roots r = ±2, giving y = C₁e^(2x) + C₂e^(−2x)."
        ],
        "hi": [
          "अभिलाक्षणिक समीकरण r² − 4 = 0 के मूल ±2 होने से व्यापक हल y = C₁e^(2x) + C₂e^(−2x) है।"
        ]
      }
    },
    "maths-differential-equations_Q265": {
      "correctOption": 3,
      "explanation": {
        "en": "Separating variables gives x dx + y dy = 0 ⇒ x² + y² = 5² + 12² = 13², so y(0) = 13.",
        "hi": "x dx + y dy = 0 से x² + y² = 13², अतः y(0) = 13।"
      },
      "steps": {
        "en": [
          "Separating variables gives x dx + y dy = 0 ⇒ x² + y² = 5² + 12² = 13², so y(0) = 13."
        ],
        "hi": [
          "x dx + y dy = 0 से x² + y² = 13², अतः y(0) = 13।"
        ]
      }
    },
    "maths-differential-equations_Q266": {
      "correctOption": 0,
      "explanation": {
        "en": "Characteristic equation r² − 9 = 0 has roots r = ±3, giving y = C₁e^(3x) + C₂e^(−3x).",
        "hi": "अभिलाक्षणिक समीकरण r² − 9 = 0 के मूल ±3 होने से व्यापक हल y = C₁e^(3x) + C₂e^(−3x) है।"
      },
      "steps": {
        "en": [
          "Characteristic equation r² − 9 = 0 has roots r = ±3, giving y = C₁e^(3x) + C₂e^(−3x)."
        ],
        "hi": [
          "अभिलाक्षणिक समीकरण r² − 9 = 0 के मूल ±3 होने से व्यापक हल y = C₁e^(3x) + C₂e^(−3x) है।"
        ]
      }
    },
    "maths-differential-equations_Q267": {
      "correctOption": 1,
      "explanation": {
        "en": "Separating variables gives x dx + y dy = 0 ⇒ x² + y² = 8² + 15² = 17², so y(0) = 17.",
        "hi": "x dx + y dy = 0 से x² + y² = 17², अतः y(0) = 17।"
      },
      "steps": {
        "en": [
          "Separating variables gives x dx + y dy = 0 ⇒ x² + y² = 8² + 15² = 17², so y(0) = 17."
        ],
        "hi": [
          "x dx + y dy = 0 से x² + y² = 17², अतः y(0) = 17।"
        ]
      }
    },
    "maths-differential-equations_Q268": {
      "correctOption": 2,
      "explanation": {
        "en": "Since d(xy)/dx = 0, xy = 4×3 = 12; thus y(3) = 12/3 = 4.",
        "hi": "d(xy)/dx = 0 से xy = 12, अतः y(3) = 4।"
      },
      "steps": {
        "en": [
          "Since d(xy)/dx = 0, xy = 4×3 = 12; thus y(3) = 12/3 = 4."
        ],
        "hi": [
          "d(xy)/dx = 0 से xy = 12, अतः y(3) = 4।"
        ]
      }
    },
    "maths-differential-equations_Q269": {
      "correctOption": 3,
      "explanation": {
        "en": "Characteristic equation r² − 16 = 0 has roots r = ±4, giving y = C₁e^(4x) + C₂e^(−4x).",
        "hi": "अभिलाक्षणिक समीकरण r² − 16 = 0 के मूल ±4 होने से व्यापक हल y = C₁e^(4x) + C₂e^(−4x) है।"
      },
      "steps": {
        "en": [
          "Characteristic equation r² − 16 = 0 has roots r = ±4, giving y = C₁e^(4x) + C₂e^(−4x)."
        ],
        "hi": [
          "अभिलाक्षणिक समीकरण r² − 16 = 0 के मूल ±4 होने से व्यापक हल y = C₁e^(4x) + C₂e^(−4x) है।"
        ]
      }
    },
    "maths-differential-equations_Q270": {
      "correctOption": 0,
      "explanation": {
        "en": "Separating variables gives x dx + y dy = 0 ⇒ x² + y² = 6² + 8² = 10², so y(0) = 10.",
        "hi": "x dx + y dy = 0 से x² + y² = 10², अतः y(0) = 10।"
      },
      "steps": {
        "en": [
          "Separating variables gives x dx + y dy = 0 ⇒ x² + y² = 6² + 8² = 10², so y(0) = 10."
        ],
        "hi": [
          "x dx + y dy = 0 से x² + y² = 10², अतः y(0) = 10।"
        ]
      }
    },
    "maths-differential-equations_Q271": {
      "correctOption": 0,
      "explanation": {
        "en": "Since d(xy)/dx = 0, xy = 5×3 = 15; thus y(1) = 15/1 = 15.",
        "hi": "d(xy)/dx = 0 से xy = 15, अतः y(1) = 15।"
      },
      "steps": {
        "en": [
          "Since d(xy)/dx = 0, xy = 5×3 = 15; thus y(1) = 15/1 = 15."
        ],
        "hi": [
          "d(xy)/dx = 0 से xy = 15, अतः y(1) = 15।"
        ]
      }
    },
    "maths-differential-equations_Q272": {
      "correctOption": 3,
      "explanation": {
        "en": "Characteristic equation r² − 25 = 0 has roots r = ±5, giving y = C₁e^(5x) + C₂e^(−5x).",
        "hi": "अभिलाक्षणिक समीकरण r² − 25 = 0 के मूल ±5 होने से व्यापक हल y = C₁e^(5x) + C₂e^(−5x) है।"
      },
      "steps": {
        "en": [
          "Characteristic equation r² − 25 = 0 has roots r = ±5, giving y = C₁e^(5x) + C₂e^(−5x)."
        ],
        "hi": [
          "अभिलाक्षणिक समीकरण r² − 25 = 0 के मूल ±5 होने से व्यापक हल y = C₁e^(5x) + C₂e^(−5x) है।"
        ]
      }
    },
    "maths-differential-equations_Q273": {
      "correctOption": 2,
      "explanation": {
        "en": "Separating variables gives x dx + y dy = 0 ⇒ x² + y² = 6² + 8² = 10², so y(0) = 10.",
        "hi": "x dx + y dy = 0 से x² + y² = 10², अतः y(0) = 10।"
      },
      "steps": {
        "en": [
          "Separating variables gives x dx + y dy = 0 ⇒ x² + y² = 6² + 8² = 10², so y(0) = 10."
        ],
        "hi": [
          "x dx + y dy = 0 से x² + y² = 10², अतः y(0) = 10।"
        ]
      }
    },
    "maths-differential-equations_Q274": {
      "correctOption": 0,
      "explanation": {
        "en": "Since d(xy)/dx = 0, xy = 6×3 = 18; thus y(2) = 18/2 = 9.",
        "hi": "d(xy)/dx = 0 से xy = 18, अतः y(2) = 9।"
      },
      "steps": {
        "en": [
          "Since d(xy)/dx = 0, xy = 6×3 = 18; thus y(2) = 18/2 = 9."
        ],
        "hi": [
          "d(xy)/dx = 0 से xy = 18, अतः y(2) = 9।"
        ]
      }
    },
    "maths-differential-equations_Q275": {
      "correctOption": 1,
      "explanation": {
        "en": "Characteristic equation r² − 36 = 0 has roots r = ±6, giving y = C₁e^(6x) + C₂e^(−6x).",
        "hi": "अभिलाक्षणिक समीकरण r² − 36 = 0 के मूल ±6 होने से व्यापक हल y = C₁e^(6x) + C₂e^(−6x) है।"
      },
      "steps": {
        "en": [
          "Characteristic equation r² − 36 = 0 has roots r = ±6, giving y = C₁e^(6x) + C₂e^(−6x)."
        ],
        "hi": [
          "अभिलाक्षणिक समीकरण r² − 36 = 0 के मूल ±6 होने से व्यापक हल y = C₁e^(6x) + C₂e^(−6x) है।"
        ]
      }
    },
    "maths-differential-equations_Q276": {
      "correctOption": 2,
      "explanation": {
        "en": "Separating variables gives x dx + y dy = 0 ⇒ x² + y² = 10² + 24² = 26², so y(0) = 26.",
        "hi": "x dx + y dy = 0 से x² + y² = 26², अतः y(0) = 26।"
      },
      "steps": {
        "en": [
          "Separating variables gives x dx + y dy = 0 ⇒ x² + y² = 10² + 24² = 26², so y(0) = 26."
        ],
        "hi": [
          "x dx + y dy = 0 से x² + y² = 26², अतः y(0) = 26।"
        ]
      }
    },
    "maths-differential-equations_Q277": {
      "correctOption": 2,
      "explanation": {
        "en": "Since d(xy)/dx = 0, xy = 7×3 = 21; thus y(3) = 21/3 = 7.",
        "hi": "d(xy)/dx = 0 से xy = 21, अतः y(3) = 7।"
      },
      "steps": {
        "en": [
          "Since d(xy)/dx = 0, xy = 7×3 = 21; thus y(3) = 21/3 = 7."
        ],
        "hi": [
          "d(xy)/dx = 0 से xy = 21, अतः y(3) = 7।"
        ]
      }
    },
    "maths-differential-equations_Q278": {
      "correctOption": 0,
      "explanation": {
        "en": "Characteristic equation r² − 49 = 0 has roots r = ±7, giving y = C₁e^(7x) + C₂e^(−7x).",
        "hi": "अभिलाक्षणिक समीकरण r² − 49 = 0 के मूल ±7 होने से व्यापक हल y = C₁e^(7x) + C₂e^(−7x) है।"
      },
      "steps": {
        "en": [
          "Characteristic equation r² − 49 = 0 has roots r = ±7, giving y = C₁e^(7x) + C₂e^(−7x)."
        ],
        "hi": [
          "अभिलाक्षणिक समीकरण r² − 49 = 0 के मूल ±7 होने से व्यापक हल y = C₁e^(7x) + C₂e^(−7x) है।"
        ]
      }
    },
    "maths-differential-equations_Q279": {
      "correctOption": 1,
      "explanation": {
        "en": "Separating variables gives x dx + y dy = 0 ⇒ x² + y² = 16² + 30² = 34², so y(0) = 34.",
        "hi": "x dx + y dy = 0 से x² + y² = 34², अतः y(0) = 34।"
      },
      "steps": {
        "en": [
          "Separating variables gives x dx + y dy = 0 ⇒ x² + y² = 16² + 30² = 34², so y(0) = 34."
        ],
        "hi": [
          "x dx + y dy = 0 से x² + y² = 34², अतः y(0) = 34।"
        ]
      }
    },
    "maths-differential-equations_Q280": {
      "correctOption": 3,
      "explanation": {
        "en": "Since d(xy)/dx = 0, xy = 2×4 = 8; thus y(1) = 8/1 = 8.",
        "hi": "d(xy)/dx = 0 से xy = 8, अतः y(1) = 8।"
      },
      "steps": {
        "en": [
          "Since d(xy)/dx = 0, xy = 2×4 = 8; thus y(1) = 8/1 = 8."
        ],
        "hi": [
          "d(xy)/dx = 0 से xy = 8, अतः y(1) = 8।"
        ]
      }
    },
    "maths-differential-equations_Q281": {
      "correctOption": 2,
      "explanation": {
        "en": "Characteristic equation r² − 64 = 0 has roots r = ±8, giving y = C₁e^(8x) + C₂e^(−8x).",
        "hi": "अभिलाक्षणिक समीकरण r² − 64 = 0 के मूल ±8 होने से व्यापक हल y = C₁e^(8x) + C₂e^(−8x) है।"
      },
      "steps": {
        "en": [
          "Characteristic equation r² − 64 = 0 has roots r = ±8, giving y = C₁e^(8x) + C₂e^(−8x)."
        ],
        "hi": [
          "अभिलाक्षणिक समीकरण r² − 64 = 0 के मूल ±8 होने से व्यापक हल y = C₁e^(8x) + C₂e^(−8x) है।"
        ]
      }
    },
    "maths-differential-equations_Q282": {
      "correctOption": 3,
      "explanation": {
        "en": "Separating variables gives x dx + y dy = 0 ⇒ x² + y² = 12² + 16² = 20², so y(0) = 20.",
        "hi": "x dx + y dy = 0 से x² + y² = 20², अतः y(0) = 20।"
      },
      "steps": {
        "en": [
          "Separating variables gives x dx + y dy = 0 ⇒ x² + y² = 12² + 16² = 20², so y(0) = 20."
        ],
        "hi": [
          "x dx + y dy = 0 से x² + y² = 20², अतः y(0) = 20।"
        ]
      }
    },
    "maths-differential-equations_Q283": {
      "correctOption": 3,
      "explanation": {
        "en": "Since d(xy)/dx = 0, xy = 3×4 = 12; thus y(2) = 12/2 = 6.",
        "hi": "d(xy)/dx = 0 से xy = 12, अतः y(2) = 6।"
      },
      "steps": {
        "en": [
          "Since d(xy)/dx = 0, xy = 3×4 = 12; thus y(2) = 12/2 = 6."
        ],
        "hi": [
          "d(xy)/dx = 0 से xy = 12, अतः y(2) = 6।"
        ]
      }
    },
    "maths-differential-equations_Q284": {
      "correctOption": 0,
      "explanation": {
        "en": "Characteristic equation r² − 81 = 0 has roots r = ±9, giving y = C₁e^(9x) + C₂e^(−9x).",
        "hi": "अभिलाक्षणिक समीकरण r² − 81 = 0 के मूल ±9 होने से व्यापक हल y = C₁e^(9x) + C₂e^(−9x) है।"
      },
      "steps": {
        "en": [
          "Characteristic equation r² − 81 = 0 has roots r = ±9, giving y = C₁e^(9x) + C₂e^(−9x)."
        ],
        "hi": [
          "अभिलाक्षणिक समीकरण r² − 81 = 0 के मूल ±9 होने से व्यापक हल y = C₁e^(9x) + C₂e^(−9x) है।"
        ]
      }
    },
    "maths-differential-equations_Q285": {
      "correctOption": 2,
      "explanation": {
        "en": "Separating variables gives x dx + y dy = 0 ⇒ x² + y² = 9² + 12² = 15², so y(0) = 15.",
        "hi": "x dx + y dy = 0 से x² + y² = 15², अतः y(0) = 15।"
      },
      "steps": {
        "en": [
          "Separating variables gives x dx + y dy = 0 ⇒ x² + y² = 9² + 12² = 15², so y(0) = 15."
        ],
        "hi": [
          "x dx + y dy = 0 से x² + y² = 15², अतः y(0) = 15।"
        ]
      }
    },
    "maths-differential-equations_Q286": {
      "correctOption": 3,
      "explanation": {
        "en": "Characteristic equation r² − 4 = 0 has roots r = ±2, giving y = C₁e^(2x) + C₂e^(−2x).",
        "hi": "अभिलाक्षणिक समीकरण r² − 4 = 0 के मूल ±2 होने से व्यापक हल y = C₁e^(2x) + C₂e^(−2x) है।"
      },
      "steps": {
        "en": [
          "Characteristic equation r² − 4 = 0 has roots r = ±2, giving y = C₁e^(2x) + C₂e^(−2x)."
        ],
        "hi": [
          "अभिलाक्षणिक समीकरण r² − 4 = 0 के मूल ±2 होने से व्यापक हल y = C₁e^(2x) + C₂e^(−2x) है।"
        ]
      }
    },
    "maths-differential-equations_Q287": {
      "correctOption": 3,
      "explanation": {
        "en": "Separating variables gives x dx + y dy = 0 ⇒ x² + y² = 15² + 36² = 39², so y(0) = 39.",
        "hi": "x dx + y dy = 0 से x² + y² = 39², अतः y(0) = 39।"
      },
      "steps": {
        "en": [
          "Separating variables gives x dx + y dy = 0 ⇒ x² + y² = 15² + 36² = 39², so y(0) = 39."
        ],
        "hi": [
          "x dx + y dy = 0 से x² + y² = 39², अतः y(0) = 39।"
        ]
      }
    },
    "maths-differential-equations_Q288": {
      "correctOption": 3,
      "explanation": {
        "en": "Since d(xy)/dx = 0, xy = 5×4 = 20; thus y(1) = 20/1 = 20.",
        "hi": "d(xy)/dx = 0 से xy = 20, अतः y(1) = 20।"
      },
      "steps": {
        "en": [
          "Since d(xy)/dx = 0, xy = 5×4 = 20; thus y(1) = 20/1 = 20."
        ],
        "hi": [
          "d(xy)/dx = 0 से xy = 20, अतः y(1) = 20।"
        ]
      }
    },
    "maths-differential-equations_Q289": {
      "correctOption": 1,
      "explanation": {
        "en": "Characteristic equation r² − 9 = 0 has roots r = ±3, giving y = C₁e^(3x) + C₂e^(−3x).",
        "hi": "अभिलाक्षणिक समीकरण r² − 9 = 0 के मूल ±3 होने से व्यापक हल y = C₁e^(3x) + C₂e^(−3x) है।"
      },
      "steps": {
        "en": [
          "Characteristic equation r² − 9 = 0 has roots r = ±3, giving y = C₁e^(3x) + C₂e^(−3x)."
        ],
        "hi": [
          "अभिलाक्षणिक समीकरण r² − 9 = 0 के मूल ±3 होने से व्यापक हल y = C₁e^(3x) + C₂e^(−3x) है।"
        ]
      }
    },
    "maths-differential-equations_Q290": {
      "correctOption": 0,
      "explanation": {
        "en": "Separating variables gives x dx + y dy = 0 ⇒ x² + y² = 24² + 45² = 51², so y(0) = 51.",
        "hi": "x dx + y dy = 0 से x² + y² = 51², अतः y(0) = 51।"
      },
      "steps": {
        "en": [
          "Separating variables gives x dx + y dy = 0 ⇒ x² + y² = 24² + 45² = 51², so y(0) = 51."
        ],
        "hi": [
          "x dx + y dy = 0 से x² + y² = 51², अतः y(0) = 51।"
        ]
      }
    },
    "maths-differential-equations_Q291": {
      "correctOption": 1,
      "explanation": {
        "en": "Since d(xy)/dx = 0, xy = 6×4 = 24; thus y(2) = 24/2 = 12.",
        "hi": "d(xy)/dx = 0 से xy = 24, अतः y(2) = 12।"
      },
      "steps": {
        "en": [
          "Since d(xy)/dx = 0, xy = 6×4 = 24; thus y(2) = 24/2 = 12."
        ],
        "hi": [
          "d(xy)/dx = 0 से xy = 24, अतः y(2) = 12।"
        ]
      }
    },
    "maths-differential-equations_Q292": {
      "correctOption": 0,
      "explanation": {
        "en": "Characteristic equation r² − 16 = 0 has roots r = ±4, giving y = C₁e^(4x) + C₂e^(−4x).",
        "hi": "अभिलाक्षणिक समीकरण r² − 16 = 0 के मूल ±4 होने से व्यापक हल y = C₁e^(4x) + C₂e^(−4x) है।"
      },
      "steps": {
        "en": [
          "Characteristic equation r² − 16 = 0 has roots r = ±4, giving y = C₁e^(4x) + C₂e^(−4x)."
        ],
        "hi": [
          "अभिलाक्षणिक समीकरण r² − 16 = 0 के मूल ±4 होने से व्यापक हल y = C₁e^(4x) + C₂e^(−4x) है।"
        ]
      }
    },
    "maths-differential-equations_Q293": {
      "correctOption": 2,
      "explanation": {
        "en": "Separating variables gives x dx + y dy = 0 ⇒ x² + y² = 18² + 24² = 30², so y(0) = 30.",
        "hi": "x dx + y dy = 0 से x² + y² = 30², अतः y(0) = 30।"
      },
      "steps": {
        "en": [
          "Separating variables gives x dx + y dy = 0 ⇒ x² + y² = 18² + 24² = 30², so y(0) = 30."
        ],
        "hi": [
          "x dx + y dy = 0 से x² + y² = 30², अतः y(0) = 30।"
        ]
      }
    },
    "maths-differential-equations_Q294": {
      "correctOption": 1,
      "explanation": {
        "en": "Characteristic equation r² − 25 = 0 has roots r = ±5, giving y = C₁e^(5x) + C₂e^(−5x).",
        "hi": "अभिलाक्षणिक समीकरण r² − 25 = 0 के मूल ±5 होने से व्यापक हल y = C₁e^(5x) + C₂e^(−5x) है।"
      },
      "steps": {
        "en": [
          "Characteristic equation r² − 25 = 0 has roots r = ±5, giving y = C₁e^(5x) + C₂e^(−5x)."
        ],
        "hi": [
          "अभिलाक्षणिक समीकरण r² − 25 = 0 के मूल ±5 होने से व्यापक हल y = C₁e^(5x) + C₂e^(−5x) है।"
        ]
      }
    },
    "maths-differential-equations_Q295": {
      "correctOption": 0,
      "explanation": {
        "en": "Separating variables gives x dx + y dy = 0 ⇒ x² + y² = 12² + 16² = 20², so y(0) = 20.",
        "hi": "x dx + y dy = 0 से x² + y² = 20², अतः y(0) = 20।"
      },
      "steps": {
        "en": [
          "Separating variables gives x dx + y dy = 0 ⇒ x² + y² = 12² + 16² = 20², so y(0) = 20."
        ],
        "hi": [
          "x dx + y dy = 0 से x² + y² = 20², अतः y(0) = 20।"
        ]
      }
    },
    "maths-differential-equations_Q296": {
      "correctOption": 2,
      "explanation": {
        "en": "Since d(xy)/dx = 0, xy = 2×5 = 10; thus y(1) = 10/1 = 10.",
        "hi": "d(xy)/dx = 0 से xy = 10, अतः y(1) = 10।"
      },
      "steps": {
        "en": [
          "Since d(xy)/dx = 0, xy = 2×5 = 10; thus y(1) = 10/1 = 10."
        ],
        "hi": [
          "d(xy)/dx = 0 से xy = 10, अतः y(1) = 10।"
        ]
      }
    },
    "maths-differential-equations_Q297": {
      "correctOption": 0,
      "explanation": {
        "en": "Characteristic equation r² − 36 = 0 has roots r = ±6, giving y = C₁e^(6x) + C₂e^(−6x).",
        "hi": "अभिलाक्षणिक समीकरण r² − 36 = 0 के मूल ±6 होने से व्यापक हल y = C₁e^(6x) + C₂e^(−6x) है।"
      },
      "steps": {
        "en": [
          "Characteristic equation r² − 36 = 0 has roots r = ±6, giving y = C₁e^(6x) + C₂e^(−6x)."
        ],
        "hi": [
          "अभिलाक्षणिक समीकरण r² − 36 = 0 के मूल ±6 होने से व्यापक हल y = C₁e^(6x) + C₂e^(−6x) है।"
        ]
      }
    },
    "maths-differential-equations_Q298": {
      "correctOption": 0,
      "explanation": {
        "en": "Separating variables gives x dx + y dy = 0 ⇒ x² + y² = 20² + 48² = 52², so y(0) = 52.",
        "hi": "x dx + y dy = 0 से x² + y² = 52², अतः y(0) = 52।"
      },
      "steps": {
        "en": [
          "Separating variables gives x dx + y dy = 0 ⇒ x² + y² = 20² + 48² = 52², so y(0) = 52."
        ],
        "hi": [
          "x dx + y dy = 0 से x² + y² = 52², अतः y(0) = 52।"
        ]
      }
    },
    "maths-differential-equations_Q299": {
      "correctOption": 3,
      "explanation": {
        "en": "Characteristic equation r² − 49 = 0 has roots r = ±7, giving y = C₁e^(7x) + C₂e^(−7x).",
        "hi": "अभिलाक्षणिक समीकरण r² − 49 = 0 के मूल ±7 होने से व्यापक हल y = C₁e^(7x) + C₂e^(−7x) है।"
      },
      "steps": {
        "en": [
          "Characteristic equation r² − 49 = 0 has roots r = ±7, giving y = C₁e^(7x) + C₂e^(−7x)."
        ],
        "hi": [
          "अभिलाक्षणिक समीकरण r² − 49 = 0 के मूल ±7 होने से व्यापक हल y = C₁e^(7x) + C₂e^(−7x) है।"
        ]
      }
    },
    "maths-differential-equations_Q300": {
      "correctOption": 1,
      "explanation": {
        "en": "Separating variables gives x dx + y dy = 0 ⇒ x² + y² = 32² + 60² = 68², so y(0) = 68.",
        "hi": "x dx + y dy = 0 से x² + y² = 68², अतः y(0) = 68।"
      },
      "steps": {
        "en": [
          "Separating variables gives x dx + y dy = 0 ⇒ x² + y² = 32² + 60² = 68², so y(0) = 68."
        ],
        "hi": [
          "x dx + y dy = 0 से x² + y² = 68², अतः y(0) = 68।"
        ]
      }
    }
  }
};
})(window);
