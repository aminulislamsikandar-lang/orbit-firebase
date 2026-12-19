// Class 10 Mathematics, SEBA, English medium. Question ids start with m10en<chapter>- so they never clash with c10-maths (Assamese medium, m10c).
// Chapter 0 is the Assam Revision chapter (Exercises R-1 to R-5), then Chapters 1-14. `context` is hidden from students and only sent to the AI (chapter notes and the answer key).
// No `medium` field: a course without one is English medium.
const course = {
  id: 'c10-maths-en',
  subject: 'Mathematics',
  class: 10,
  chapters: [
    {
      "no": 0,
      "title": "Revision",
      "kind": "Algebra",
      "context": "Revision chapter (Class 10 Mathematics, SEBA, English medium, added by the Assam board). It has Exercises R-1 to R-5 and covers Class 9 topics needed for Class 10: square and square root, cube and cube root, indices and powers, factorisation, and congruence of triangles. Answer in simple English and show every step.\nSquares and square roots: a natural number m is a perfect square if m = n² for a natural number n. A square number ends only in 0, 1, 4, 5, 6 or 9, and has an even number of zeros at the end. Every perfect square has two square roots (positive and negative); the symbol √ means the positive one. Between n² and (n+1)² there are 2n natural numbers. To make a number a perfect square, prime-factorise it and multiply (or divide) by the primes that occur an odd number of times.\nCubes and cube roots: a³ = a × a × a. A number is a perfect cube if every prime factor occurs a multiple of three times in its prime factorisation. The symbol ∛ means cube root (if b³ = a then ∛a = b). The unit digit of a cube depends on the unit digit of the number: 1→1, 2→8, 3→7, 4→4, 5→5, 6→6, 7→3, 8→2, 9→9, 0→0.\nIndices: aᵐ × aⁿ = aᵐ⁺ⁿ; aᵐ ÷ aⁿ = aᵐ⁻ⁿ; (aᵐ)ⁿ = aᵐⁿ; aᵐ × bᵐ = (ab)ᵐ; aᵐ ÷ bᵐ = (a/b)ᵐ; a⁰ = 1; a⁻¹ = 1/a; (a/b)⁻¹ = b/a; (−1)ⁿ = 1 if n is even and −1 if n is odd. Standard form is K × 10ᵐ with 1 ≤ K < 10 and m an integer.\nFactorisation: take out the common factor, or group the terms; use the identities a² + 2ab + b² = (a+b)², a² − 2ab + b² = (a−b)², a² − b² = (a+b)(a−b), and x² + (a+b)x + ab = (x+a)(x+b) (find two numbers whose sum is the coefficient of x and whose product is the constant term). Congruence rules: SAS, ASA, AAS, SSS and RHS (AAA and SSA are not congruence rules); CPCT means corresponding parts of congruent triangles are equal.\nAnswer key. Ex R-1: Q1 (i) 4 (ii) 1 (iii) 0 (iv) 9 (the unit digit of the square depends only on the unit digit of the number: 2²=4, 9²=81, 0²=0, 7²=49). | Q2 (i) ends in 7 (ii) ends in 8 (iii) ends in 2, and no square ends in 2, 3, 7 or 8 (iv) 640 has one zero at the end, but a square has an even number of zeros. | Q3 (i) 19² = 361 (ii) 37² = 1369 (iii) 53² = 2809 (iv) 78² = 6084. | Q4 (i) 42 (ii) 96 (iii) 88 (iv) 99 (by prime factorisation or long division). | Q5 (i) 1525 = 5² × 61, multiply by 61 (ii) 1008 = 2⁴ × 3² × 7, multiply by 7 (iii) 2028 = 2² × 3 × 13², multiply by 3 (iv) 768 = 2⁸ × 3, multiply by 3. | Q6 (i) 468 = 2² × 3² × 13, divide by 13 (ii) 1584 = 2⁴ × 3² × 11, divide by 11 (iii) 2645 = 5 × 23², divide by 5 (iv) 1620 = 2² × 3⁴ × 5, divide by 5. | Q7 (i) 3.5 (ii) 4.9 (iii) 12.1 (iv) 10.1. | Q8 (a) 169 = 13² (b) 19² = 361 ends in 1 (c) 2 × 18 = 36 (d) 572 (e) √20.25 = √2025 ÷ 10 = 4.5.\nEx R-2: Q1 (i) 3757 and (iii) 3332 are not perfect cubes (3375 = 15³, 4096 = 16³). | Q2 (i) 6859 (ii) 9261 (iii) 12167 (iv) 19683. | Q3 (i) 4 (ii) 2 (iii) 7 (iv) 3. | Q4 (i) 5324 = 2² × 11³, multiply by 2 (ii) 3087 = 3² × 7³, multiply by 3 (iii) 3125 = 5⁵, multiply by 5 (iv) 648 = 2³ × 3⁴, multiply by 9. | Q5 (i) 10368 = 2⁷ × 3⁴, divide by 2 × 3 = 6 (ii) 2187 = 3⁷, divide by 3 (iii) 5000 = 2³ × 5⁴, divide by 5 (iv) 8192 = 2¹³, divide by 2. | Q6 (i) 11 (ii) 12 (iii) 13 (iv) 14. | Q7 (a) 7 (23³ = 12167) (b) 343 = 7³ (c) 10 (d) n = m³ (e) 2 + 3 + 4 = 9.\nEx R-3: Q1 (i) 1331 (ii) 2000 (iii) (1/2)⁻⁵ = 2⁵ = 32 (iv) (−4)⁻² = 1/16. | Q2 (i) 3⁶ (ii) 5⁵ (3125 = 5 × 5 × 5 × 5 × 5) (iii) 2⁴ × 3² × 5² (iv) 108 × 192 = (2² × 3³) × (2⁶ × 3) = 2⁸ × 3⁴. | Q3 (i) 9 × 25 = 225 (ii) (2⁴)⁴ = 2¹⁶ = 65536 (iii) 1 × 1 × 1 = 1 (iv) (8/5)⁷ × (8/5)⁻⁴ = (8/5)³ = 512/125. | Q4 (i) 2⁸ = 256 and 8² = 64, so 2⁸ > 8² (ii) 2.7 × 10¹² > 1.5 × 10⁸ (the power of 10 is larger). | Q5 (i) 2⁻³ × (−7)⁻³ = (−14)⁻³ = 1/(−14)³ (ii) (−3)⁻⁴ × (3/5)⁴ = (1/81) × (81/625) = 1/5⁴. | Q6 (i) 3.43 × 10⁶ (ii) 7.004 × 10¹⁰ (iii) 1.5 × 10⁻⁷ (iv) 1.436 × 10⁻⁵. | Q7 (i) 1,000,100,000 (ii) 0.00000302. | Q8 (m+1) + 5 = 7, so m = 1. | Q9 (a) (iii) 1/3³ (b) (iii) (3/2)⁻² (c) (ii) 16/81 (d) (iv) 6.4 × 10⁻⁵ (e) (ii) 0.0000203.\nEx R-4: Q1 (i) 14pq (ii) 4x (iii) 10 (iv) x²y². | Q2 (i) 4a²(1 + 2a) (ii) 7xy(x − 3y) (iii) abc(a + b + c) (iv) a²(a − b²). | Q3 (i) x(x + y) + 6(x + y) = (x + y)(x + 6) (ii) xy + x + y + 1 = x(y + 1) + 1(y + 1) = (x + 1)(y + 1) (iii) 6x(4xy + 2x − 2y − 1) = 6x(2x − 1)(2y + 1) (iv) z − 7 + 7xy − xyz = (z − 7) − xy(z − 7) = (z − 7)(1 − xy). | Q4 (i) (2x + 3)² (ii) (5m + 3)² (iii) (x − 5)² (iv) (11b − 4c)² (v) (3p + 4q)(3p − 4q) (vi) 4lm (vii) (x − 15)(x + 2) (viii) (y − 9)(y + 4) (ix) (4y − 3)(y + 7) (x) 3x²(x⁴ − 2y − 15y²).\nEx R-5: Q1 (c) Q2 (c) SAS Q3 (b) SAS Q4 (b) ASA Q5 (c) hypotenuse and one corresponding side Q6 (a) Q7 (c): AB lies between the equal angles A and B, so the rule is ASA (the printed key says AAS) Q8 (b) SSS Q9 (b) congruency Q10 (d) all of these.",
      "sections": [
        {
          "title": "Exercise R-1",
          "questions": [
            {
              "video": "square and square root class 10 revision maths",
              "id": "m10en0-r1-1",
              "no": 1,
              "text": "What will be the digits in the unit place of the squares of the following numbers?",
              "parts": [
                "(i) 272",
                "(ii) 79",
                "(iii) 400",
                "(iv) 2637"
              ]
            },
            {
              "video": "square and square root class 10 revision maths",
              "id": "m10en0-r1-2",
              "no": 2,
              "text": "Why are the following numbers not perfect squares?",
              "parts": [
                "(i) 1057",
                "(ii) 7928",
                "(iii) 222",
                "(iv) 640"
              ]
            },
            {
              "video": "square and square root class 10 revision maths",
              "id": "m10en0-r1-3",
              "no": 3,
              "text": "What are the squares of the following numbers?",
              "parts": [
                "(i) 19",
                "(ii) 37",
                "(iii) 53",
                "(iv) 78"
              ]
            },
            {
              "video": "square and square root class 10 revision maths",
              "id": "m10en0-r1-4",
              "no": 4,
              "text": "Find the square roots of the following numbers.",
              "parts": [
                "(i) 1764",
                "(ii) 9216",
                "(iii) 7744",
                "(iv) 9801"
              ]
            },
            {
              "video": "square and square root class 10 revision maths",
              "id": "m10en0-r1-5",
              "no": 5,
              "text": "Find the least numbers (integer) with which the following numbers are to be multiplied so that they become perfect squares.",
              "parts": [
                "(i) 1525",
                "(ii) 1008",
                "(iii) 2028",
                "(iv) 768"
              ]
            },
            {
              "video": "square and square root class 10 revision maths",
              "id": "m10en0-r1-6",
              "no": 6,
              "text": "With what least numbers (integer) are the following numbers to be divided so that they become perfect squares?",
              "parts": [
                "(i) 468",
                "(ii) 1584",
                "(iii) 2645",
                "(iv) 1620"
              ]
            },
            {
              "video": "square and square root class 10 revision maths",
              "id": "m10en0-r1-7",
              "no": 7,
              "text": "Find the square root of the following decimal numbers.",
              "parts": [
                "(i) 12.25",
                "(ii) 24.01",
                "(iii) 146.41",
                "(iv) 102.01"
              ]
            },
            {
              "video": "square and square root class 10 revision maths",
              "id": "m10en0-r1-8",
              "no": 8,
              "text": "Four options are given for each of the following. Find the correct option.",
              "parts": [
                "(a) Which of the following is a square of an odd natural number? (i) 256 (ii) 169 (iii) 546 (iv) 754",
                "(b) Which of the following will have 1 (one) in the unit place? (i) 19² (ii) 34² (iii) 18² (iv) 20²",
                "(c) Between 18² and 19² how many natural numbers are there? (i) 38 (ii) 36 (iii) 42 (iv) 40",
                "(d) Which of the following is not a perfect square? (i) 441 (ii) 572 (iii) 576 (iv) 729",
                "(e) If √2025 = 45 then √20.25 is equal to (i) 45 (ii) 4.5 (iii) 0.45 (iv) 0.045"
              ]
            }
          ]
        },
        {
          "title": "Exercise R-2",
          "questions": [
            {
              "video": "cube and cube root class 10 revision maths",
              "id": "m10en0-r2-1",
              "no": 1,
              "text": "Which of the following is not a perfect cube? (i) 3757 (ii) 3375 (iii) 3332 (iv) 4096"
            },
            {
              "video": "cube and cube root class 10 revision maths",
              "id": "m10en0-r2-2",
              "no": 2,
              "text": "Find the cubes of the following numbers.",
              "parts": [
                "(i) 19",
                "(ii) 21",
                "(iii) 23",
                "(iv) 27"
              ]
            },
            {
              "video": "cube and cube root class 10 revision maths",
              "id": "m10en0-r2-3",
              "no": 3,
              "text": "Write the digit in the unit place of the cubes of the following numbers.",
              "parts": [
                "(i) 14",
                "(ii) 18",
                "(iii) 13",
                "(iv) 27"
              ]
            },
            {
              "video": "cube and cube root class 10 revision maths",
              "id": "m10en0-r2-4",
              "no": 4,
              "text": "Find the smallest integers with which the following numbers are to be multiplied so that they become perfect cubes.",
              "parts": [
                "(i) 5324",
                "(ii) 3087",
                "(iii) 3125",
                "(iv) 648"
              ]
            },
            {
              "video": "cube and cube root class 10 revision maths",
              "id": "m10en0-r2-5",
              "no": 5,
              "text": "Find the smallest numbers with which the following numbers are to be divided so that they become perfect cubes.",
              "parts": [
                "(i) 10,368",
                "(ii) 2187",
                "(iii) 5000",
                "(iv) 8192"
              ]
            },
            {
              "video": "cube and cube root class 10 revision maths",
              "id": "m10en0-r2-6",
              "no": 6,
              "text": "Find the cube roots of the following numbers.",
              "parts": [
                "(i) 1331",
                "(ii) 1728",
                "(iii) 2197",
                "(iv) 2744"
              ]
            },
            {
              "video": "cube and cube root class 10 revision maths",
              "id": "m10en0-r2-7",
              "no": 7,
              "text": "Choose the correct option.",
              "parts": [
                "(a) The digit in the unit place in the cube of 23 is (i) 6 (ii) 7 (iii) 8 (iv) 9",
                "(b) Which of the following is a perfect cube? (i) 652 (ii) 933 (iii) 343 (iv) 1002",
                "(c) The value of ∛1000 is (i) 30 (ii) 100 (iii) 10 (iv) 1000",
                "(d) If m is the cube root of n then the value of n is (i) √m (ii) ∛m (iii) m³ (iv) m²",
                "(e) The value of ∛8 + ∛27 + ∛64 is (i) 6 (ii) 7 (iii) 8 (iv) 9"
              ]
            }
          ]
        },
        {
          "title": "Exercise R-3",
          "questions": [
            {
              "video": "laws of exponents class 10 revision maths",
              "id": "m10en0-r3-1",
              "no": 1,
              "text": "Find the value of:",
              "parts": [
                "(i) 11³",
                "(ii) 2×10³",
                "(iii) (1/2)⁻⁵",
                "(iv) (−4)⁻²"
              ]
            },
            {
              "video": "laws of exponents class 10 revision maths",
              "id": "m10en0-r3-2",
              "no": 2,
              "text": "Express the following numbers in terms of powers of their prime factors.",
              "parts": [
                "(i) 729",
                "(ii) 3125",
                "(iii) 3600",
                "(iv) 108 × 192"
              ]
            },
            {
              "video": "laws of exponents class 10 revision maths",
              "id": "m10en0-r3-3",
              "no": 3,
              "text": "Simplify:",
              "parts": [
                "(i) (−3)² × (−5)²",
                "(ii) (2³ × 2)⁴",
                "(iii) 2⁰ × 3⁰ × 4⁰",
                "(iv) (5/8)⁻⁷ × (8/5)⁻⁴"
              ]
            },
            {
              "video": "laws of exponents class 10 revision maths",
              "id": "m10en0-r3-4",
              "no": 4,
              "text": "Compare the following numbers:",
              "parts": [
                "(i) 2⁸, 8²",
                "(ii) 2.7 × 10¹², 1.5 × 10⁸"
              ]
            },
            {
              "video": "laws of exponents class 10 revision maths",
              "id": "m10en0-r3-5",
              "no": 5,
              "text": "Express the following with the help of positive powers.",
              "parts": [
                "(i) 2⁻³ × (−7)⁻³",
                "(ii) (−3)⁻⁴ × (5/3)⁻⁴"
              ]
            },
            {
              "video": "laws of exponents class 10 revision maths",
              "id": "m10en0-r3-6",
              "no": 6,
              "text": "Express the following numbers in standard form.",
              "parts": [
                "(i) 3,430,000",
                "(ii) 70,040,000,000",
                "(iii) 0.00000015",
                "(iv) 0.00001436"
              ]
            },
            {
              "video": "laws of exponents class 10 revision maths",
              "id": "m10en0-r3-7",
              "no": 7,
              "text": "Express the following in general form.",
              "parts": [
                "(i) 1.0001 × 10⁹",
                "(ii) 3.02 × 10⁻⁶"
              ]
            },
            {
              "video": "laws of exponents class 10 revision maths",
              "id": "m10en0-r3-8",
              "no": 8,
              "text": "Find the value of m such that (−3)^(m+1) × (−3)⁵ = (−3)⁷."
            },
            {
              "video": "laws of exponents class 10 revision maths",
              "id": "m10en0-r3-9",
              "no": 9,
              "text": "Find the correct option of the following:",
              "parts": [
                "(a) The value of 3⁻³ is: (i) 3³ (ii) 3^(1/3) (iii) 1/3³ (iv) 3×3",
                "(b) The value of (2/3)² is: (i) 1/(2×3)² (ii) (2×3)⁻² (iii) (3/2)⁻² (iv) (3/2)²",
                "(c) The value of (−2/3)⁴ is: (i) 8/12 (ii) 16/81 (iii) −16/81 (iv) −8/12",
                "(d) The standard form of 0.000064 is: (i) 64×10⁴ (ii) 64×10⁻⁴ (iii) 6.4×10⁵ (iv) 6.4×10⁻⁵",
                "(e) The value of 2.03×10⁻⁵ is: (i) 0.203 (ii) 0.0000203 (iii) 203000 (iv) 0.00203"
              ]
            }
          ]
        },
        {
          "title": "Exercise R-4",
          "questions": [
            {
              "video": "factorisation class 10 revision maths",
              "id": "m10en0-r4-1",
              "no": 1,
              "text": "Find common factors of the following:",
              "parts": [
                "(i) 14pq, 28p²q²",
                "(ii) 16x³, −4x², 32x",
                "(iii) 20pq, 30qr, 40rp",
                "(iv) 3x²y³, 10x³y², 6x²y²z"
              ]
            },
            {
              "video": "factorisation class 10 revision maths",
              "id": "m10en0-r4-2",
              "no": 2,
              "text": "Factorise:",
              "parts": [
                "(i) 4a² + 8a³",
                "(ii) 7x²y − 21xy²",
                "(iii) a²bc + ab²c + abc²",
                "(iv) a³ − a²b²"
              ]
            },
            {
              "video": "factorisation class 10 revision maths",
              "id": "m10en0-r4-3",
              "no": 3,
              "text": "Factorise:",
              "parts": [
                "(i) x² + xy + 6x + 6y",
                "(ii) xy + x + y + 1",
                "(iii) 24x²y + 12x² − 12xy − 6x",
                "(iv) z − 7 + 7xy − xyz"
              ]
            },
            {
              "video": "factorisation class 10 revision maths",
              "id": "m10en0-r4-4",
              "no": 4,
              "text": "Express in factors:",
              "parts": [
                "(i) 4x² + 12x + 9",
                "(ii) 25m² + 30m + 9",
                "(iii) x² − 10x + 25",
                "(iv) 121b² − 88bc + 16c²",
                "(v) 9p² − 16q²",
                "(vi) (l + m)² − (l − m)²",
                "(vii) x² − 13x − 30",
                "(viii) y² − 5y − 36",
                "(ix) 4y² + 25y − 21",
                "(x) 3x⁶ − 6x²y − 45x²y²"
              ]
            }
          ]
        },
        {
          "title": "Exercise R-5",
          "questions": [
            {
              "video": "congruence of triangles class 10 revision maths",
              "id": "m10en0-r5-1",
              "no": 1,
              "text": "Two triangles are congruent if:\n(a) Their areas are equal (b) Their shapes are the same but sizes may differ (c) All corresponding sides and angles are equal (d) Only their perimeters are equal"
            },
            {
              "video": "congruence of triangles class 10 revision maths",
              "id": "m10en0-r5-2",
              "no": 2,
              "text": "Which of the following is a valid congruency rule?\n(a) AAA (b) SSA (c) SAS (d) ASS"
            },
            {
              "video": "congruence of triangles class 10 revision maths",
              "id": "m10en0-r5-3",
              "no": 3,
              "text": "If two sides and the included angle of one triangle are equal to two sides and the included angle of another triangle, the triangles are congruent by:\n(a) ASA (b) SAS (c) AAS (d) RHS"
            },
            {
              "video": "congruence of triangles class 10 revision maths",
              "id": "m10en0-r5-4",
              "no": 4,
              "text": "Which congruence rule is used when two angles and the included side are equal?\n(a) AAS (b) ASA (c) SAS (d) RHS"
            },
            {
              "video": "congruence of triangles class 10 revision maths",
              "id": "m10en0-r5-5",
              "no": 5,
              "text": "Right-angled triangles are congruent by RHS if they have equal:\n(a) Hypotenuse and one acute angle (b) Two acute angles (c) Hypotenuse and one corresponding side (d) All sides"
            },
            {
              "video": "congruence of triangles class 10 revision maths",
              "id": "m10en0-r5-6",
              "no": 6,
              "text": "AAS congruence rule means:\n(a) Two angles and a side not included between them (b) Two sides and an angle (c) Three angles (d) One side and one angle"
            },
            {
              "video": "congruence of triangles class 10 revision maths",
              "id": "m10en0-r5-7",
              "no": 7,
              "text": "If ∠A = ∠D, ∠B = ∠E and AB = DE, then ΔABC ≅ ΔDEF by:\n(a) SAS (b) AAS (c) ASA (d) RHS"
            },
            {
              "video": "congruence of triangles class 10 revision maths",
              "id": "m10en0-r5-8",
              "no": 8,
              "text": "In ΔABC and ΔPQR, if AB = PQ, BC = QR and AC = PR, the triangles are congruent by:\n(a) ASA (b) SSS (c) SAS (d) RHS"
            },
            {
              "video": "congruence of triangles class 10 revision maths",
              "id": "m10en0-r5-9",
              "no": 9,
              "text": "The symbol \"≅\" represents:\n(a) Similarity (b) Congruency (c) Parallel (d) Perpendicular"
            },
            {
              "video": "congruence of triangles class 10 revision maths",
              "id": "m10en0-r5-10",
              "no": 10,
              "text": "Congruent triangles have:\n(a) Equal corresponding sides (b) Equal corresponding angles (c) Same shape and same size (d) All of these"
            }
          ]
        }
      ]
    },
    {
      "no": 1,
      "title": "Real Numbers",
      "kind": "Number System",
      "context": "Chapter 1: Real Numbers (Class 10 Mathematics, SEBA, English medium). This chapter has Exercises 1.1 and 1.2 (the Assam edition adds MCQ, match-the-column, assertion-reason and case-study items inside the exercises). Answer in simple English and show every step. Where a question refers to a figure, the figure is described in square brackets; the textbook figure is the final reference.\nFundamental Theorem of Arithmetic (Theorem 1.1): every composite number can be expressed as a product of primes, and this factorisation is unique apart from the order of the primes. Write primes in ascending order and combine repeats as powers, e.g. 32760 = 2³ × 3² × 5 × 7 × 13. Because the factorisation is unique, 4^n or 6^n can never end in 0 unless the prime 5 appears in its factorisation (4^n has only the prime 2; 6^n has only 2 and 3).\nHCF and LCM by prime factorisation: HCF = product of the smallest power of each COMMON prime; LCM = product of the greatest power of EVERY prime that occurs. For two positive integers a and b, HCF(a,b) × LCM(a,b) = a × b, so LCM = (a × b)/HCF. This is not true for three numbers: HCF × LCM is not the product of the three numbers. HCF is used for 'greatest/maximum' sharing or cutting problems; LCM is used for 'meet again / ring together / least number' problems. Co-prime numbers have HCF 1; consecutive natural numbers are co-prime. 1 is neither prime nor composite; 2 is the only even prime.\nIrrational numbers: Theorem 1.2: if a prime p divides a², then p divides a. Using it and proof by contradiction we prove that √2, √3, √5 and in general √p (p prime) are irrational: assume √p = a/b with a, b co-prime, square to get p b² = a², so p divides a, write a = p c, then b² = p c², so p divides b, which contradicts a and b being co-prime. The sum or difference of a rational and an irrational number is irrational; the product and quotient of a non-zero rational and an irrational number is irrational. To prove such a number irrational, assume it equals a/b, rearrange to make a known irrational (like √5) equal to a rational, and state the contradiction.\nTips: in a proof always write 'let us assume to the contrary', then the contradiction, then 'so our assumption is wrong'. Surds are 'like' if they are multiples of the same surd (√2 and √8 = 2√2). For assertion-reason questions check A and R separately, then decide whether R explains A. Three-number formulas from the note: LCM(p,q,r) = p·q·r·HCF(p,q,r)/(HCF(p,q)·HCF(q,r)·HCF(p,r)).\nAnswer key. Ex 1.1: Q1 (i) 140 = 2×70 = 2×2×35 = 2² × 5 × 7. (ii) 156 = 2×78 = 2²×39 = 2² × 3 × 13. (iii) 3825 = 5×765 = 5²×153 = 3² × 5² × 17 (3825 = 9 × 25 × 17). (iv) 5005 = 5 × 1001 = 5 × 7 × 11 × 13. (v) 7429 = 17 × 437 = 17 × 19 × 23. | Q2 (i) 26 = 2×13, 91 = 7×13, so HCF = 13, LCM = 2×7×13 = 182; check 13 × 182 = 2366 = 26 × 91. (ii) 510 = 2×3×5×17, 92 = 2²×23, HCF = 2, LCM = 2²×3×5×17×23 = 23460; check 2 × 23460 = 46920 = 510 × 92. (iii) 336 = 2⁴×3×7, 54 = 2×3³, HCF = 2×3 = 6, LCM = 2⁴×3³×7 = 3024; check 6 × 3024 = 18144 = 336 × 54. | Q3 (i) 12 = 2²×3, 15 = 3×5, 21 = 3×7: HCF = 3, LCM = 2²×3×5×7 = 420. (ii) 17, 23, 29 are all primes: HCF = 1, LCM = 17×23×29 = 11339. (iii) 8 = 2³, 9 = 3², 25 = 5²: HCF = 1, LCM = 8×9×25 = 1800. | Q4 LCM = (306 × 657)/HCF = (306 × 657)/9 = 34 × 657 = 22338. | Q5 6^n = (2×3)^n = 2^n × 3^n. A number ending in 0 must be divisible by 5, but the prime 5 does not occur in 2^n × 3^n, and by uniqueness no other prime can occur. So 6^n never ends with 0. | Q6 7×11×13 + 13 = 13 × (7×11 + 1) = 13 × 78, a product of two numbers greater than 1, so it is composite. 7×6×5×4×3×2×1 + 5 = 5 × (7×6×4×3×2×1 + 1) = 5 × 1009, again a product of two numbers greater than 1, so it is composite. | Q7 They meet again at the starting point after LCM(18, 12) minutes. 18 = 2×3², 12 = 2²×3, LCM = 2²×3² = 36. Answer: 36 minutes. | Q8 (i) LCM(15, 20, 25): 15 = 3×5, 20 = 2²×5, 25 = 5², LCM = 2²×3×5² = 300 soldiers. (ii) LCM(18, 60): 18 = 2×3², 60 = 2²×3×5, LCM = 2²×3²×5 = 180 seconds. (iii) Same day every LCM(2, 3) = 6 days; in 30 days 30/6 = 5 times. (iv) Maximum number of columns = HCF(616, 32): 616 = 2³×7×11, 32 = 2⁵, HCF = 2³ = 8 columns. (v) Greatest number of groups = HCF(625, 325): 625 = 5⁴, 325 = 5²×13, HCF = 25, so 25 groups (each with 25 Indian and 13 International stamps). (vi) Maximum length = HCF(64, 80): 64 = 2⁶, 80 = 2⁴×5, HCF = 2⁴ = 16 cm. | Q9 LCM(18, 24, 36): 18 = 2×3², 24 = 2³×3, 36 = 2²×3², LCM = 2³×3² = 72. Greatest 4-digit number is 9999; 9999 ÷ 72 gives quotient 138 and remainder 63, so the number is 9999 - 63 = 9936 (= 72 × 138). | Q10 If 1245 divides p and q then it divides p + q, p - q and p × q (p = 1245m, q = 1245n). But p ÷ q = m/n need not be an integer multiple of 1245. So (i), (ii), (iii) only: option (C). | Q11 P: 1 is neither prime nor composite, so P → 4. Q: only even prime is 2, so Q → 3. R: HCF(12, 15, 21) = 3, so R → 2. S: LCM(2, 9) = 18, so S → 1. Sequence 4, 3, 2, 1: option (A). | Q12 Consecutive natural numbers n and n+1 have HCF 1, so P is true; co-prime numbers have HCF 1 by definition, so Q is true. Option (C). | Q13 P = ab², Q = a²b. LCM takes the greatest power of each prime: a² and b², so LCM = a²b². Option (B). | Q14 119 = 7×17 (2 prime factors); 462 = 2×3×7×11 (4); 105 = 3×5×7 (3); 2310 = 2×3×5×7×11 (5). Increasing order: P (2), R (3), Q (4), S (5). Option (B). | Q15 3 and 10 have no common factor except 1, so A is true; R is the definition of co-prime numbers, so R is true and explains A. Option (A). | Q16 From the tree: 85 = 5 × z so z = 17; 425 = y × 85 so y = 5; 1275 = 3 × 425; x = 3 × 1275 = 3825. (i) (b) 3825 (ii) (a) 5 (iii) (b) 17 (iv) x + y + z = 3825 + 5 + 17 = 3847, option (b). | Q17 60 = 2²×3×5, 84 = 2²×3×7, 108 = 2²×3³. (i) Maximum number per room = HCF = 2²×3 = 12. (ii) Rooms = 60/12 + 84/12 + 108/12 = 5 + 7 + 9 = 21 rooms. (iii) LCM = 2²×3³×5×7 = 3780. (iv) HCF × LCM = 12 × 3780 = 45360.\nEx 1.2: Q1 Assume √5 is rational, so √5 = a/b with a, b co-prime integers, b ≠ 0. Then a² = 5b², so 5 divides a², hence 5 divides a (Theorem 1.2). Write a = 5c: 25c² = 5b², so b² = 5c², so 5 divides b. Then 5 is a common factor of a and b, contradicting that they are co-prime. So √5 is irrational. | Q2 Assume 3 + 2√5 is rational = a/b (a, b co-prime, b ≠ 0). Then 2√5 = a/b - 3 = (a - 3b)/b, so √5 = (a - 3b)/(2b), which is rational because a, b are integers. This contradicts the fact that √5 is irrational. So 3 + 2√5 is irrational. | Q3 (i) Assume 1/√2 = a/b is rational (a ≠ 0). Then √2 = b/a, which is rational, contradicting that √2 is irrational. So 1/√2 is irrational. (ii) Assume 7√5 = a/b is rational. Then √5 = a/(7b), rational, contradicting that √5 is irrational. So 7√5 is irrational. (iii) Assume 6 + √2 = a/b is rational. Then √2 = a/b - 6 = (a - 6b)/b, rational, a contradiction since √2 is irrational. So 6 + √2 is irrational. | Q4 The product of a non-zero rational and an irrational number is always irrational. Option (A). | Q5 √5 + √3 is irrational (sum of two different prime square roots), and adding the rational number 2 keeps it irrational. Option (D). | Q6 √2 + √5 is irrational, so A is true. R is the general statement that √p + √q is irrational for primes p, q, which is true and explains A. Option (A). | Q7 √a is irrational for a prime a, so A is true; R says the square root of any prime is irrational, which is true and is exactly why A holds. Option (A). | Q8 Like irrationals (like surds) are multiples of the same surd. √8 = 2√2, so √2 and √8 are like surds. Option (C).",
      "sections": [
        {
          "title": "Exercise 1.1",
          "questions": [
            {
              "video": "prime factorisation HCF LCM class 10 maths",
              "id": "m10en1-11-1",
              "no": 1,
              "text": "Express each number as a product of its prime factors:",
              "parts": [
                "(i) 140",
                "(ii) 156",
                "(iii) 3825",
                "(iv) 5005",
                "(v) 7429"
              ]
            },
            {
              "video": "prime factorisation HCF LCM class 10 maths",
              "id": "m10en1-11-2",
              "no": 2,
              "text": "Find the LCM and HCF of the following pairs of integers and verify that LCM × HCF = product of the two numbers.",
              "parts": [
                "(i) 26 and 91",
                "(ii) 510 and 92",
                "(iii) 336 and 54"
              ]
            },
            {
              "video": "prime factorisation HCF LCM class 10 maths",
              "id": "m10en1-11-3",
              "no": 3,
              "text": "Find the LCM and HCF of the following integers by applying the prime factorisation method.",
              "parts": [
                "(i) 12, 15 and 21",
                "(ii) 17, 23 and 29",
                "(iii) 8, 9 and 25"
              ]
            },
            {
              "video": "prime factorisation HCF LCM class 10 maths",
              "id": "m10en1-11-4",
              "no": 4,
              "text": "Given that HCF (306, 657) = 9, find LCM (306, 657)."
            },
            {
              "video": "prime factorisation HCF LCM class 10 maths",
              "id": "m10en1-11-5",
              "no": 5,
              "text": "Check whether 6^n can end with the digit 0 for any natural number n."
            },
            {
              "video": "prime factorisation HCF LCM class 10 maths",
              "id": "m10en1-11-6",
              "no": 6,
              "text": "Explain why 7 × 11 × 13 + 13 and 7 × 6 × 5 × 4 × 3 × 2 × 1 + 5 are composite numbers."
            },
            {
              "video": "prime factorisation HCF LCM class 10 maths",
              "id": "m10en1-11-7",
              "no": 7,
              "text": "There is a circular path around a sports field. Sonia takes 18 minutes to drive one round of the field, while Ravi takes 12 minutes for the same. Suppose they both start at the same point and at the same time, and go in the same direction. After how many minutes will they meet again at the starting point?"
            },
            {
              "video": "prime factorisation HCF LCM class 10 maths",
              "id": "m10en1-11-8",
              "no": 8,
              "text": "Solve each of the following.",
              "parts": [
                "(i) The soldiers in a regiment can be stood in some rows consisting of 15, 20 or 25 numbers of soldiers. Find the least number of soldiers in the regiment.",
                "(ii) A bell rings at every 18 seconds, another bell rings at every 60 seconds. If these two bells ring simultaneously at an instant, then find after how many seconds will the bells ring simultaneously again.",
                "(iii) A radio station plays 'Assam Sangeet' once every two days. Another radio station plays the same song once every three days. How many times in 30 days will both the radio stations play the same song on the same day?",
                "(iv) An army contingent of 616 members is to march behind an army band of 32 members in a parade. The two groups are to march in the same number of columns. What is the maximum number of columns in which they can march?",
                "(v) Himadri has a collection of 625 Indian postal stamps and 325 International postal stamps. She wants to display them in identical groups of Indian and International stamps with no stamp left out. What is the greatest number of groups Himadri can display the stamps?",
                "(vi) Two ropes are of length 64 cm and 80 cm. Both are to be cut into pieces of equal length. What should be the maximum length of the pieces?"
              ]
            },
            {
              "video": "prime factorisation HCF LCM class 10 maths",
              "id": "m10en1-11-9",
              "no": 9,
              "text": "Find the greatest number of 4 digits which is exactly divisible by 18, 24 and 36."
            },
            {
              "video": "prime factorisation HCF LCM class 10 maths",
              "id": "m10en1-11-10",
              "no": 10,
              "text": "1245 is a factor of the numbers p and q. Which of the following will have 1245 as a factor? (i) p + q (ii) p - q (iii) p × q (iv) p ÷ q. Choose the correct option: (A) only (iii) (B) only (i) and (ii) (C) only (i), (ii) and (iii) (D) All (i), (ii), (iii) and (iv)"
            },
            {
              "video": "prime factorisation HCF LCM class 10 maths",
              "id": "m10en1-11-11",
              "no": 11,
              "text": "Match the columns.\nColumn I: P) Number which is neither prime nor composite is; Q) Only even prime number is; R) HCF of 12, 15, 21 is; S) LCM of 2 and 9 is.\nColumn II: 1) 18; 2) 3; 3) 2; 4) 1.\nChoose the correct option (P, Q, R, S): (A) 4, 3, 2, 1 (B) 3, 2, 1, 4 (C) 2, 4, 3, 1 (D) 1, 2, 3, 4"
            },
            {
              "video": "prime factorisation HCF LCM class 10 maths",
              "id": "m10en1-11-12",
              "no": 12,
              "text": "Which of the following statements is true or false? Statement (P): HCF of two consecutive natural numbers is 1. Statement (Q): HCF of two co-prime numbers is 1. Choose the correct option: (A) P is true, Q is false (B) P is false, Q is true (C) Both P and Q are true (D) Both P and Q are false"
            },
            {
              "video": "prime factorisation HCF LCM class 10 maths",
              "id": "m10en1-11-13",
              "no": 13,
              "text": "Two positive integers P and Q can be expressed as P = ab² and Q = a²b, where a and b are prime numbers. The LCM of P and Q is (A) a²b (B) a²b² (C) ab (D) ab²"
            },
            {
              "video": "prime factorisation HCF LCM class 10 maths",
              "id": "m10en1-11-14",
              "no": 14,
              "text": "For the numbers P = 119; Q = 462; R = 105; S = 2310, choose the option that represents the correct increasing sequence of number of prime factors: (A) P, Q, R, S (B) P, R, Q, S (C) Q, P, S, R (D) R, S, P, Q"
            },
            {
              "video": "prime factorisation HCF LCM class 10 maths",
              "id": "m10en1-11-15",
              "no": 15,
              "text": "Assertion (A): 3 and 10 are co-prime numbers.\nReason (R): a and b are co-prime numbers if they have no common factors other than 1.\n(A) Both (A) and (R) are true and Reason (R) is the correct explanation of Assertion (A). (B) Both (A) and (R) are true but Reason (R) is not the correct explanation of Assertion (A). (C) Assertion (A) is true but Reason (R) is false. (D) Assertion (A) is false but Reason (R) is true."
            },
            {
              "video": "prime factorisation HCF LCM class 10 maths",
              "id": "m10en1-11-16",
              "no": 16,
              "text": "Observe the factor tree and answer the questions. [Factor tree: x splits into 3 and 1275; 1275 splits into 3 and 425; 425 splits into y and 85; 85 splits into 5 and z.]",
              "parts": [
                "(i) The value of x is (a) 8325 (b) 3825 (c) 835 (d) 3325",
                "(ii) The value of y is (a) 5 (b) 25 (c) 17 (d) 3",
                "(iii) The value of z is (a) 3 (b) 17 (c) 5 (d) 13",
                "(iv) The value of x + y + z is (a) 3842 (b) 3847 (c) 3825 (d) 3874"
              ]
            },
            {
              "video": "prime factorisation HCF LCM class 10 maths",
              "id": "m10en1-11-17",
              "no": 17,
              "text": "An inter-school seminar is being conducted by an NGO related to education, where the participants will be educators of different subjects. The number of participants in Science, English and Mathematics are 60, 84 and 108 respectively.",
              "parts": [
                "(i) In each room the same number of participants are to be seated and all of them being from the same subject. Find the maximum number of participants that can be accommodated in each room.",
                "(ii) What is the minimum number of rooms required for the event?",
                "(iii) Find the LCM of 60, 84 and 108.",
                "(iv) Find the product of HCF and LCM of 60, 84 and 108."
              ]
            }
          ]
        },
        {
          "title": "Exercise 1.2",
          "questions": [
            {
              "video": "irrational numbers proof class 10 maths",
              "id": "m10en1-12-1",
              "no": 1,
              "text": "Prove that √5 is irrational."
            },
            {
              "video": "irrational numbers proof class 10 maths",
              "id": "m10en1-12-2",
              "no": 2,
              "text": "Prove that 3 + 2√5 is irrational."
            },
            {
              "video": "irrational numbers proof class 10 maths",
              "id": "m10en1-12-3",
              "no": 3,
              "text": "Prove that the following are irrationals:",
              "parts": [
                "(i) 1/√2",
                "(ii) 7√5",
                "(iii) 6 + √2"
              ]
            },
            {
              "video": "irrational numbers proof class 10 maths",
              "id": "m10en1-12-4",
              "no": 4,
              "text": "The product of a non-zero rational number and an irrational number is (A) always irrational (B) always rational (C) always an integer (D) rational or irrational"
            },
            {
              "video": "irrational numbers proof class 10 maths",
              "id": "m10en1-12-5",
              "no": 5,
              "text": "√5 + √3 + 2 is (A) a natural number (B) an integer (C) a rational number (D) an irrational number"
            },
            {
              "video": "irrational numbers proof class 10 maths",
              "id": "m10en1-12-6",
              "no": 6,
              "text": "Assertion (A): √2 + √5 is an irrational number.\nReason (R): If p and q are prime positive integers, then √p + √q is an irrational number.\n(A) Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation for (A). (B) Both (A) and (R) are true, but (R) is not the correct explanation for (A). (C) Assertion (A) is true but Reason (R) is false. (D) Assertion (A) is false but Reason (R) is true."
            },
            {
              "video": "irrational numbers proof class 10 maths",
              "id": "m10en1-12-7",
              "no": 7,
              "text": "Assertion (A): √a is an irrational number, when a is a prime number.\nReason (R): Square root of any prime number is an irrational number.\n(A) Both (A) and (R) are true and (R) is the correct explanation for (A). (B) Both (A) and (R) are true and (R) is not the correct explanation for (A). (C) Assertion (A) is true but Reason (R) is false. (D) Assertion (A) is false but Reason (R) is true."
            },
            {
              "video": "irrational numbers proof class 10 maths",
              "id": "m10en1-12-8",
              "no": 8,
              "text": "√2, √3, √5, √6, √7, √8, √10 are all irrationals. Which pair among them is like irrationals (like surds)? (A) √3, √6 (B) √8, √10 (C) √2, √8 (D) √7, √8"
            }
          ]
        }
      ]
    },
    {
      "no": 2,
      "title": "Polynomials",
      "kind": "Algebra",
      "context": "Chapter 2: Polynomials (Class 10 Mathematics, SEBA, English medium). This chapter has Exercises 2.1 and 2.2 (the Assam edition adds MCQ, assertion-reason, match-the-column and case-study items inside Exercise 2.2). Answer in simple English and show every step. Where a question refers to a figure, the figure is described in square brackets; the textbook figure is the final reference.\nBasics: the degree of a polynomial in one variable is its highest power. Degree 1 is linear (ax + b, a not 0), degree 2 is quadratic (ax² + bx + c, a not 0), degree 3 is cubic (ax³ + bx² + cx + d, a not 0). A real number k is a zero of p(x) if p(k) = 0. The zero of the linear polynomial ax + b is -b/a. Expressions with a variable in a denominator or under a root are not polynomials.\nGeometrical meaning: the zeroes of p(x) are exactly the x-coordinates of the points where the graph of y = p(x) cuts the x-axis. The graph of a linear polynomial is a straight line cutting the x-axis at one point. The graph of a quadratic is a parabola (opening upwards if a > 0, downwards if a < 0); it can cut the x-axis at two points, touch it at one point (two equal zeroes) or not meet it (no real zero). A polynomial of degree n has at most n zeroes. To count zeroes from a graph, count the points where the curve meets the x-axis (touching counts as one point).\nQuadratic relations: if α and β are the zeroes of ax² + bx + c, then α + β = -b/a and αβ = c/a. Conversely a quadratic polynomial with sum S and product P of zeroes is k(x² - Sx + P), k a non-zero real number. Useful identities: α² + β² = (α+β)² - 2αβ; (α-β)² = (α+β)² - 4αβ; 1/α + 1/β = (α+β)/αβ. If a + b + c = 0, then 1 is a zero of ax² + bx + c; if a + c = b, then -1 is a zero.\nCubic relations: if α, β, γ are the zeroes of ax³ + bx² + cx + d, then α + β + γ = -b/a, αβ + βγ + γα = c/a and αβγ = -d/a. A cubic with sum S, sum of pair-products Q and product P of zeroes is x³ - Sx² + Qx - P. To find zeroes of a quadratic, split the middle term and factorise, then check sum and product against -b/a and c/a.\nAnswer key. Ex 2.1: Q1 Count the points where each graph meets the x-axis. (i) The graph is a line parallel to the x-axis above it, so it never meets the x-axis: 0 zeroes. (ii) It cuts the x-axis at 1 point: 1 zero. (iii) It cuts the x-axis at 3 points: 3 zeroes. (iv) It cuts the x-axis at 2 points: 2 zeroes. (v) It cuts the x-axis at 4 points: 4 zeroes. (vi) It cuts the x-axis at 3 points: 3 zeroes.\nEx 2.2: Q1 (i) x² - 2x - 8 = (x - 4)(x + 2), zeroes 4 and -2. Sum = 2 = -(-2)/1; product = -8 = -8/1. (ii) 4s² - 4s + 1 = (2s - 1)², zeroes 1/2 and 1/2. Sum = 1 = -(-4)/4; product = 1/4 = 1/4. (iii) 6x² - 7x - 3 = (3x + 1)(2x - 3), zeroes -1/3 and 3/2. Sum = 7/6 = -(-7)/6; product = -1/2 = -3/6. (iv) 4u² + 8u = 4u(u + 2), zeroes 0 and -2. Sum = -2 = -8/4; product = 0 = 0/4. (v) t² - 15 = (t - √15)(t + √15), zeroes √15 and -√15. Sum = 0 = -0/1; product = -15 = -15/1. (vi) 3x² - x - 4 = (3x - 4)(x + 1), zeroes 4/3 and -1. Sum = 1/3 = -(-1)/3; product = -4/3 = -4/3. (vii) x² + 7x + 12 = (x + 3)(x + 4), zeroes -3 and -4. Sum = -7 = -7/1; product = 12 = 12/1. (viii) x² - 4x + 3 = (x - 1)(x - 3), zeroes 1 and 3. Sum = 4 = -(-4)/1; product = 3. (ix) x² - 6x - 7 = (x - 7)(x + 1), zeroes 7 and -1. Sum = 6 = -(-6)/1; product = -7. (x) 2x² - 5x - 7 = (2x - 7)(x + 1), zeroes 7/2 and -1. Sum = 5/2 = -(-5)/2; product = -7/2 = -7/2. | Q2 Use x² - (sum)x + (product), then clear fractions. (i) x² - x/4 - 1, i.e. 4x² - x - 4. (ii) x² - √2x + 1/3, i.e. 3x² - 3√2x + 1. (iii) x² - 0x + √5 = x² + √5. (iv) x² - x + 1. (v) x² + x/4 + 1/4, i.e. 4x² + x + 1. (vi) x² - 4x + 1. | Q3 (i) Sum = -4 + 3/2 = -5/2, product = -4 × 3/2 = -6; x² + (5/2)x - 6, i.e. 2x² + 5x - 12. (ii) Sum = 7, product = 10; x² - 7x + 10. (iii) Sum = 1/3 - 1 = -2/3, product = -1/3; x² + (2/3)x - 1/3, i.e. 3x² + 2x - 1. (iv) Sum = 3/2 - 2 = -1/2, product = -3; x² + (1/2)x - 3, i.e. 2x² + x - 6. (Any non-zero multiple is also correct.) | Q4 x² - p(x+1) + c = x² - px + (c - p), so α + β = p and αβ = c - p. (α+1)(β+1) = αβ + α + β + 1 = c - p + p + 1 = c + 1 = 0, so c = -1. Option (c). | Q5 Sum of zeroes = (a - b) + a + (a + b) = 3a = -(-3)/1 = 3, so a = 1. Product = (a - b)·a·(a + b) = a(a² - b²) = -8/1 = -8, so 1 - b² = -8, b² = 9, b = ±3. So (i) and (ii) are correct: option (b). | Q6 α + β = 6 and αβ = p. (α+β)² - 2αβ = 36 - 2p = 40, so p = -2, not -1. A is false. R is true (standard formulas). Option (d). | Q7 (A) x² - 7x + 12: sum 7, product 12 gives Q. (B) x² + 7x + 12: sum -7, product 12 gives R. (C) x² - 7x - 12: sum 7, product -12 gives P. So A→Q, B→R, C→P: option (b). | Q8 The graph of a linear polynomial ax + b is a straight line, so (i) is true. A polynomial cannot have a variable in a denominator, so (ii) is true. Option (a). | Q9 p² = 32/50 = 16/25, so p = ±4/5. This is a rational number (so (ii) true) and a real number (so (iv) true), not an integer ((i) false) and not irrational ((iii) false). Option (a). | Q10 Since -1 is a zero, p(-1) = -1 + a - b + c = 0, so c = 1 - a + b. For the cubic x³ + ax² + bx + c the product of all three zeroes = -c, so (-1) × (product of other two) = -c, giving product of other two = c = b - a + 1. Option (a). | Q11 α + β = 6 and 3α + 2β = 20. Then 3α + 2(6 - α) = 20 gives α + 12 = 20, α = 8, β = -2. a = αβ = -16. Option (d). | Q12 α + β = 5/2, αβ = 7/2. New sum = (2α+3β) + (3α+2β) = 5(α+β) = 25/2. New product = (2α+3β)(3α+2β) = 6α² + 13αβ + 6β² = 6(α+β)² + αβ = 6 × 25/4 + 7/2 = 75/2 + 7/2 = 41. Polynomial: x² - (25/2)x + 41, i.e. 2x² - 25x + 82. | Q13 α + β = -b/a, αβ = c/a. (i) α² + β² = (α+β)² - 2αβ = b²/a² - 2c/a = (b² - 2ac)/a². (ii) α² + αβ + β² = (α+β)² - αβ = b²/a² - c/a = (b² - ac)/a². (iii) α²β + αβ² = αβ(α+β) = (c/a)(-b/a) = -bc/a². (iv) α - β = ±√((α+β)² - 4αβ) = ±√(b² - 4ac)/a. (v) α² + β² - αβ = (α+β)² - 3αβ = b²/a² - 3c/a = (b² - 3ac)/a². | Q14 For kx² + 2x + 3k: sum = -2/k, product = 3k/k = 3. Equal: -2/k = 3, so k = -2/3. | Q15 α + β = 5, αβ = 4. 1/α + 1/β - 2αβ = (α+β)/αβ - 2αβ = 5/4 - 8 = -27/4. | Q16 Cubic = x³ - (sum)x² + (sum of pair products)x - (product) = x³ - 2x² - 7x + 14. | Q17 (i) The hanging wire is a parabola: (C). (ii) A quadratic polynomial y = ax² + bx + c: (b). (iii) The number of zeroes equals the number of points where the graph intersects the x-axis: (a). (iv) x² - (sum)x + product = x² - (-3)x + 5 = x² + 3x + 5: (d). (v) The graph of a quadratic polynomial is a parabola: (c).",
      "sections": [
        {
          "title": "Exercise 2.1",
          "questions": [
            {
              "video": "graph of polynomial number of zeroes class 10 maths",
              "id": "m10en2-21-1",
              "no": 1,
              "text": "The graphs of y = p(x) are given in Fig. 2.10 below, for some polynomials p(x). Find the number of zeroes of p(x), in each case.\n[Fig. 2.10: six graphs (i)-(vi) of y = p(x) drawn on x-y axes. (i) a horizontal straight line above the x-axis. (ii) a curve that dips below the x-axis and rises, cutting the x-axis once on the right. (iii) a wavy curve that cuts the x-axis three times. (iv) a U-shaped curve cutting the x-axis at two points. (v) a wavy curve (up-down-up-down) cutting the x-axis at four points. (vi) a wavy curve cutting the x-axis at three points.]"
            }
          ]
        },
        {
          "title": "Exercise 2.2",
          "questions": [
            {
              "video": "relation between zeroes and coefficients class 10 maths",
              "id": "m10en2-22-1",
              "no": 1,
              "text": "Find the zeroes of the following quadratic polynomials and verify the relationship between the zeroes and the coefficients.",
              "parts": [
                "(i) x² - 2x - 8",
                "(ii) 4s² - 4s + 1",
                "(iii) 6x² - 3 - 7x",
                "(iv) 4u² + 8u",
                "(v) t² - 15",
                "(vi) 3x² - x - 4",
                "(vii) x² + 7x + 12",
                "(viii) x² - 4x + 3",
                "(ix) x² - 6x - 7",
                "(x) 2x² - 5x - 7"
              ]
            },
            {
              "video": "relation between zeroes and coefficients class 10 maths",
              "id": "m10en2-22-2",
              "no": 2,
              "text": "Find a quadratic polynomial each with the given numbers as the sum and product of its zeroes respectively.",
              "parts": [
                "(i) 1/4, -1",
                "(ii) √2, 1/3",
                "(iii) 0, √5",
                "(iv) 1, 1",
                "(v) -1/4, 1/4",
                "(vi) 4, 1"
              ]
            },
            {
              "video": "relation between zeroes and coefficients class 10 maths",
              "id": "m10en2-22-3",
              "no": 3,
              "text": "Find the quadratic polynomials whose zeroes are:",
              "parts": [
                "(i) -4 and 3/2",
                "(ii) 5 and 2",
                "(iii) 1/3 and -1",
                "(iv) 3/2 and -2"
              ]
            },
            {
              "video": "relation between zeroes and coefficients class 10 maths",
              "id": "m10en2-22-4",
              "no": 4,
              "text": "If α and β are the two zeroes of the polynomial x² - p(x + 1) + c such that (α + 1)(β + 1) = 0, then the value of c is (a) 1 (b) 2 (c) -1 (d) -2"
            },
            {
              "video": "relation between zeroes and coefficients class 10 maths",
              "id": "m10en2-22-5",
              "no": 5,
              "text": "If a - b, a and a + b are the zeroes of the polynomial p(x) = x³ - 3x² - 6x + 8, then the values of a and b are: (i) a = 1 (ii) b = ±3 (iii) a = -1 (iv) b = a. Choose the correct answer: (a) (i) and (iv) (b) (i) and (ii) (c) (iii) and (ii) (d) (iii) and (iv)"
            },
            {
              "video": "relation between zeroes and coefficients class 10 maths",
              "id": "m10en2-22-6",
              "no": 6,
              "text": "Assertion (A): If α and β are the zeroes of the polynomial x² - 6x + p such that (α + β)² - 2αβ = 40, then the value of p is -1.\nReason (R): The sum and the product of the zeroes of the quadratic polynomial ax² + bx + c are -b/a and c/a respectively.\n(a) Both (A) and (R) are true and (R) is the correct explanation of (A). (b) Both (A) and (R) are true but (R) is not the correct explanation of (A). (c) Assertion (A) is true but reason (R) is false. (d) Assertion (A) is false but reason (R) is true."
            },
            {
              "video": "relation between zeroes and coefficients class 10 maths",
              "id": "m10en2-22-7",
              "no": 7,
              "text": "Match the polynomial in column I with the sum and product of its zeroes in column II.\nColumn I: (A) x² - 7x + 12; (B) x² + 7x + 12; (C) x² - 7x - 12.\nColumn II: (P) 7, -12; (Q) 7, 12; (R) -7, 12.\nChoose the correct answer: (a) A→Q, B→P, C→R (b) A→Q, B→R, C→P (c) A→P, B→Q, C→R (d) A→P, B→R, C→Q"
            },
            {
              "video": "relation between zeroes and coefficients class 10 maths",
              "id": "m10en2-22-8",
              "no": 8,
              "text": "Two statements are given below. Statement (i): The graph of a linear polynomial is a straight line. Statement (ii): A polynomial cannot have a variable in the denominator. Choose the correct alternative: (a) Both (i) and (ii) are true (b) Both (i) and (ii) are false (c) (i) is true but (ii) is false (d) (i) is false but (ii) is true"
            },
            {
              "video": "relation between zeroes and coefficients class 10 maths",
              "id": "m10en2-22-9",
              "no": 9,
              "text": "If p² = 32/50, then the value of p is: (i) An integer (ii) A rational number (iii) An irrational number (iv) A real number. Choose the correct option: (a) Both (ii) and (iv) are true (b) Both (i) and (iv) are true (c) (i) is true but (ii) is false (d) (ii) is false but (iii) is true"
            },
            {
              "video": "relation between zeroes and coefficients class 10 maths",
              "id": "m10en2-22-10",
              "no": 10,
              "text": "If one of the zeroes of the polynomial x³ + ax² + bx + c is -1, then the product of the other two zeroes is (a) b - a + 1 (b) b - a - 1 (c) a - b + 1 (d) a - b - 1"
            },
            {
              "video": "relation between zeroes and coefficients class 10 maths",
              "id": "m10en2-22-11",
              "no": 11,
              "text": "α and β are the zeroes of the quadratic polynomial x² - 6x + a. If 3α + 2β = 20, then the value of a is (a) 5 (b) -7 (c) 12 (d) -16"
            },
            {
              "video": "relation between zeroes and coefficients class 10 maths",
              "id": "m10en2-22-12",
              "no": 12,
              "text": "If α and β are the zeroes of the polynomial 2x² - 5x + 7, then find another polynomial whose zeroes are 2α + 3β and 3α + 2β."
            },
            {
              "video": "relation between zeroes and coefficients class 10 maths",
              "id": "m10en2-22-13",
              "no": 13,
              "text": "If α and β are the zeroes of the polynomial ax² + bx + c, then find the values of the following:",
              "parts": [
                "(i) α² + β²",
                "(ii) α² + αβ + β²",
                "(iii) α²β + αβ²",
                "(iv) α - β",
                "(v) α² + β² - αβ"
              ]
            },
            {
              "video": "relation between zeroes and coefficients class 10 maths",
              "id": "m10en2-22-14",
              "no": 14,
              "text": "If the sum and product of the two zeroes of the polynomial kx² + 2x + 3k are equal, then find the value of k."
            },
            {
              "video": "relation between zeroes and coefficients class 10 maths",
              "id": "m10en2-22-15",
              "no": 15,
              "text": "If α and β are the zeroes of the quadratic polynomial f(x) = x² - 5x + 4, then find the value of 1/α + 1/β - 2αβ."
            },
            {
              "video": "relation between zeroes and coefficients class 10 maths",
              "id": "m10en2-22-16",
              "no": 16,
              "text": "Find the cubic polynomial with the sum of the zeroes, sum of the products of its zeroes taken two at a time, and product of its zeroes as 2, -7, -14 respectively."
            },
            {
              "video": "relation between zeroes and coefficients class 10 maths",
              "id": "m10en2-22-17",
              "no": 17,
              "text": "The figure shows a mathematical shape of a bridge with hanging wires. [Figure: a suspension bridge with two towers, the main cable hanging between them in a curve; the span is labelled 4,210 Feet.] Answer the following questions.",
              "parts": [
                "(i) Name the shape of the hanging wire. (A) Linear (B) Spiral (C) Parabola (D) Ellipse",
                "(ii) What will be the expression of the polynomial representing the figure? (a) y = ax + b (b) y = ax² + bx + c (c) y = ax³ + bx² + cx + d (d) y = ax⁴ + cx + d",
                "(iii) Zeroes of the polynomial can be expressed graphically. The number of zeroes of the polynomial is equal to the number of points where the graph of the polynomial (a) Intersects x-axis (b) Intersects y-axis (c) Intersects y-axis and x-axis (d) None of the above",
                "(iv) The representation of the hanging wire on the bridge whose sum of the zeroes is -3 and product of zeroes is 5 is (a) x³ - 3x - 5 (b) x² - 3x + 5 (c) x² + 3x - 5 (d) x² + 3x + 5",
                "(v) Graph of a quadratic polynomial is (a) Straight line (b) Circle (c) Parabola (d) Any curve"
              ]
            }
          ]
        }
      ]
    },
    {
      "no": 3,
      "title": "Pair of Linear Equations in Two Variables",
      "kind": "Algebra",
      "context": "Chapter 3: Pair of Linear Equations in Two Variables (Class 10 Mathematics, SEBA, English medium). This chapter has Exercises 3.1, 3.2 and 3.3 (the Assam edition also prints some MCQ, match-the-column and assertion-reason items inside the exercises). Answer in simple English and show every step. Where a question needs a graph, describe the points to plot and read the intersection.\nBasics: A pair of linear equations is a1x + b1y + c1 = 0 and a2x + b2y + c2 = 0. A solution is a pair (x, y) satisfying both. Graphically each equation is a straight line. Three cases: (i) lines intersect at one point, a unique solution, consistent pair, when a1/a2 is not equal to b1/b2; (ii) lines coincide, infinitely many solutions, dependent and consistent pair, when a1/a2 = b1/b2 = c1/c2; (iii) lines are parallel, no solution, inconsistent pair, when a1/a2 = b1/b2 but not equal to c1/c2.\nGraphical method: for each equation find at least two (better three) points, plot them on graph paper with a suitable scale, draw the lines, and read the common point. To find where a line cuts the x-axis put y = 0; for the y-axis put x = 0. The graphical method is not convenient when the solution is not a whole-number point, so we use algebraic methods.\nSubstitution method: (1) write one variable in terms of the other from one equation; (2) substitute in the other equation to get one equation in one variable and solve it; (3) put the value back to get the other variable. If you get a true statement with no variable (like 18 = 18) there are infinitely many solutions; if false (like 0 = 9) there is no solution.\nElimination method: multiply the equations by suitable non-zero numbers so that the coefficients of one variable become numerically equal, add or subtract to eliminate it, solve for the other, and substitute back. For equations like 2/x + 3/y = 2, put a = 1/x and b = 1/y, solve the linear pair in a and b, then take reciprocals. In word problems: define variables, form two equations, solve, check, and state the answer in words. For a two-digit number with tens digit x and units digit y, the number is 10x + y and the reversed number is 10y + x.\nAnswer key. Ex 3.1: Q1 (i) Let girls = x, boys = y: x + y = 10, x – y = 4. Lines meet at (7, 3). So 7 girls and 3 boys. (ii) Let pencil = Rs x, pen = Rs y: 5x + 7y = 50, 7x + 5y = 46. Lines meet at (3, 5). Pencil Rs 3, pen Rs 5. | Q2 (i) a1/a2 = 5/7, b1/b2 = –4/6 = –2/3; 5/7 is not equal to –2/3, so the lines intersect at a point. (ii) 9/18 = 3/6 = 12/24 = 1/2, so the lines are coincident. (iii) 6/2 = 3, –3/–1 = 3, 10/9; first two are equal but c1/c2 = 10/9 is different, so the lines are parallel. | Q3 (i) 3/2 is not equal to 2/–3: unique solution, consistent. (ii) 2/4 = –3/–6 = 1/2 but 8/9 differs: inconsistent. (iii) a1/a2 = (3/2)/9 = 1/6, b1/b2 = (5/3)/(–10) = –1/6: not equal, consistent. (iv) 5/–10 = –3/6 = 11/–22 = –1/2: coincident, consistent (infinitely many solutions). (v) (4/3)/2 = 2/3, 2/3, 8/12 = 2/3: all equal, coincident, consistent. | Q4 (i) 1/2 = 1/2 = 5/10, coincident, consistent, infinitely many solutions (every point of x + y = 5, e.g. (0,5), (5,0), (2,3)). (ii) 1/3 = –1/–3 but 8/16 differs, parallel, inconsistent. (iii) 2/4 is not equal to 1/–2, so consistent. Lines 2x + y = 6 and 2x – y = 2 (from 4x – 2y = 4) meet at (2, 2). (iv) 2/4 = –2/–4 = 1/2 but –2/–5 = 2/5, parallel, inconsistent. | Q5 Let width = x m, length = x + 4. Half perimeter: x + (x + 4) = 36, so x = 16. Width 16 m, length 20 m. (As a pair: l + b = 36 and l – b = 4; the lines meet at (20, 16).) | Q6 Any equation works if it has the right ratios. (i) intersecting: 3x + 2y – 7 = 0 (a1/a2 = 2/3 is not 3/2). (ii) parallel: 2x + 3y – 12 = 0 (ratios 1 : 1 but c differs from –8). (iii) coincident: 4x + 6y – 16 = 0 (twice the given equation). | Q7 x – y + 1 = 0 meets the x-axis at (–1, 0); 3x + 2y – 12 = 0 meets it at (4, 0). Solving x – y + 1 = 0 and 3x + 2y = 12: y = x + 1, so 3x + 2x + 2 = 12, x = 2, y = 3. Vertices (–1, 0), (4, 0), (2, 3). | Q8 Unique solution needs 4/2 not equal to P/2, i.e. P is not 4. Answer (b). | Q9 (a): 4x + 6y – 12 = 0 is 2 times 2x + 3y – 6 = 0, so the lines coincide: infinitely many solutions. Answer (a). In the others the ratios of coefficients differ. | Q10 2x – 3y = 0 is a line, and every point on it is a solution, so A is true; R is true and is the reason for A. Answer (a).\nEx 3.2: Q1 (i) x + y = 14, x – y = 4: x = y + 4, so 2y + 4 = 14, y = 5, x = 9. (ii) s – t = 3, s/3 + t/2 = 6: s = t + 3; (t + 3)/3 + t/2 = 6, so 2t + 6 + 3t = 36, t = 6, s = 9. (iii) 3x – y = 3 gives y = 3x – 3; put in 9x – 3y = 9: 9x – 9x + 9 = 9, true for all x. Infinitely many solutions (y = 3x – 3). (iv) Multiply by 10: 2x + 3y = 13, 4x + 5y = 23. x = (13 – 3y)/2, so 2(13 – 3y) + 5y = 23, 26 – y = 23, y = 3, x = 2. (v) x = –(√3/√2)y; put in √3x – √8y = 0: –(3/√2)y – 2√2 y = 0, so y(–3/√2 – 2√2) = 0, giving y = 0, x = 0. (vi) Multiply first by 6: 9x – 10y = –12; second by 6: 2x + 3y = 13. x = (13 – 3y)/2, so 9(13 – 3y)/2 – 10y = –12, 117 – 27y – 20y = –24, 47y = 141, y = 3, x = 2. | Q2 Subtract: (2x + 3y) – (2x – 4y) = 11 + 24, 7y = 35, y = 5; 2x + 15 = 11, x = –2. Put (x, y) = (–2, 5) in y = mx + 3: 5 = –2m + 3, so m = –1. | Q3 (i) x – y = 26, x = 3y: 3y – y = 26, y = 13, x = 39. Numbers 39 and 13. (ii) x – y = 18, x + y = 180: x = y + 18, 2y + 18 = 180, y = 81, x = 99. Angles 99 degrees and 81 degrees. (iii) 7x + 6y = 3800, 3x + 5y = 1750. From the second x = (1750 – 5y)/3; 7(1750 – 5y)/3 + 6y = 3800, 12250 – 35y + 18y = 11400, 17y = 850, y = 50, x = 500. Bat Rs 500, ball Rs 50. (iv) Fixed charge x, per km y: x + 10y = 105, x + 15y = 155. Subtract: 5y = 50, y = 10, x = 5. Fixed Rs 5, Rs 10 per km. For 25 km: 5 + 25 × 10 = Rs 255. (v) Fraction x/y: (x + 2)/(y + 2) = 9/11 gives 11x – 9y + 4 = 0; (x + 3)/(y + 3) = 5/6 gives 6x – 5y + 3 = 0. From the second x = (5y – 3)/6; 11(5y – 3)/6 – 9y + 4 = 0, 55y – 33 – 54y + 24 = 0, y = 9, x = 7. Fraction 7/9. (vi) Jacob x, son y: x + 5 = 3(y + 5) so x – 3y = 10; x – 5 = 7(y – 5) so x – 7y = –30. x = 3y + 10; 3y + 10 – 7y = –30, y = 10, x = 40. Jacob 40 years, son 10 years. | Q4 x + 3 is a factor so p(–3) = 0: –27 + 9a + 3b + 6 = 0, 9a + 3b = 21, 3a + b = 7. With a + b = 7, subtract: 2a = 0, a = 0, b = 7. | Q5 Lines 2x – y = 0 and –5x + 2y – 3 = 0: a1/a2 = 2/–5, b1/b2 = –1/2, i.e. –2/5 is not equal to –1/2. So they intersect at a point, unique solution: (i) and (iv) true. Answer (d). | Q6 A is a linear equation in two variables (ii). B: 2/1 is not equal to –3/–1, so unique solution (i). C: 1/4 = 2/8 = 6/24, coincide, infinitely many (iv). D: 2/4 = 3/6 but 6/10 differs, no solution (iii). Answer (a). | Q7 3x + 4 = 19, 3x = 15, x = 5. Answer (b). | Q8 For infinitely many solutions 2/K = 4/8 = 10/20 = 1/2, so K = 4. Answer (a).\nEx 3.3: Q1 (i) x + y = 5, 2x – 3y = 4. Multiply first by 3: 3x + 3y = 15; add: 5x = 19, x = 19/5; y = 5 – 19/5 = 6/5. (ii) 3x + 4y = 10, 2x – 2y = 2 (x – y = 1). Multiply x – y = 1 by 4 and add to first: 7x = 14, x = 2, y = 1. (iii) 3x – 5y = 4, 9x – 2y = 7. Multiply first by 3: 9x – 15y = 12; subtract from second: 13y = –5, y = –5/13; 3x = 4 + 5y = 4 – 25/13 = 27/13, x = 9/13. (iv) Multiply first by 6: 3x + 4y = –6; second by 3: 3x – y = 9. Subtract: 5y = –15, y = –3, x = 2. (v) Multiply first by 6: 9y – 10x = –12; multiply second by 3: x + y = 13/2 (taking the right side as 13/6). Put y = 13/2 – x in 9y – 10x = –12: 117/2 – 9x – 10x = –12, 19x = 141/2, x = 141/38, y = 13/2 – 141/38 = 53/19. (vi) x – y = 3, 2x + 3y = 36 (multiplying second by 6). Multiply first by 3: 3x – 3y = 9; add: 5x = 45, x = 9, y = 6. | Q2 (i) Fraction x/y: (x + 1)/(y – 1) = 1 so x – y + 2 = 0; x/(y + 1) = 1/2 so 2x – y – 1 = 0. Subtract: x – 3 = 0, x = 3, y = 5. Fraction 3/5. (ii) Nur x, Sonu y: x – 5 = 3(y – 5) so x – 3y + 10 = 0; x + 10 = 2(y + 10) so x – 2y – 10 = 0. Subtract: y – 20 = 0, y = 20, x = 50. Nur 50, Sonu 20. (iii) Tens x, units y: x + y = 9; 9(10x + y) = 2(10y + x) gives 88x – 11y = 0, i.e. 8x = y. So 9x = 9, x = 1, y = 8. Number 18. (iv) Rs 50 notes x, Rs 100 notes y: x + y = 25, 50x + 100y = 2000 i.e. x + 2y = 40. Subtract: y = 15, x = 10. 10 notes of Rs 50 and 15 notes of Rs 100. (v) Fixed charge x (first 3 days), extra charge y per day: 7 days: x + 4y = 27; 5 days: x + 2y = 21. Subtract: 2y = 6, y = 3, x = 15. Fixed Rs 15, Rs 3 per extra day. | Q3 Incomes 9x, 7x; expenses 4y, 3y: 9x – 4y = 1600, 7x – 3y = 1600. Multiply first by 3, second by 4: 27x – 12y = 4800, 28x – 12y = 6400. Subtract: x = 1600. Incomes Rs 14400 and Rs 11200. | Q4 Rows r, students per row s, total rs. (s + 3)(r – 1) = rs gives 3r – s = 3. (s – 3)(r + 2) = rs gives 2s – 3r = 6. Add: s = 9, then r = 4. Students = 9 × 4 = 36. | Q5 A has x, B has y: x + 30 = 2(y – 30) so x – 2y = –90; y + 10 = 3(x – 10) so 3x – y = 40. From second y = 3x – 40; x – 6x + 80 = –90, 5x = 170, x = 34, y = 62. A has 34 and B has 62 mangoes. | Q6 Infinitely many solutions: 1/a = a/1 = b/1. So a² = 1 and b = a: (a, b) = (1, 1) or (–1, –1). (i) and (ii) true, answer (c). | Q7 Need k/12 = 3/k = (k – 3)/k. From k/12 = 3/k, k² = 36, k = 6 or –6. From 3/k = (k – 3)/k, k – 3 = 3, k = 6. So k = 6, answer (d). | Q8 The order is represent unknowns, form equations, solve, interpret: (i) → (iii) → (ii) → (iv). Answer (b). | Q9 (i) Let u = 1/x, v = 1/y: 2u + 3v = 2, 4u – 9v = –1. Multiply first by 3: 6u + 9v = 6; add: 10u = 5, u = 1/2, v = 1/3. So x = 2, y = 3. (ii) u = 1/x, v = 1/y: u/2 + v/3 = 2 gives 3u + 2v = 12; u/3 + v/2 = 13/6 gives 2u + 3v = 13. Add: 5u + 5v = 25, subtract: u – v = –1, so u + v = 5 and v – u = 1: u = 2, v = 3. So x = 1/2, y = 1/3. (iii) p = 1/(x – 1), q = 1/(y – 2): 5p + q = 2, 6p – 3q = 1. Multiply first by 3 and add: 21p = 7, p = 1/3, q = 1/3. So x – 1 = 3, x = 4; y – 2 = 3, y = 5. | Q10 x + y = 9; (10y + x) – (10x + y) = 9 gives y – x = 1. Add: 2y = 10, y = 5, x = 4. Number 45. | Q11 x + y = 15; (10x + y) – (10y + x) = 27 gives x – y = 3. Add: 2x = 18, x = 9, y = 6. Number 96. | Q12 Numbers x (larger), y (smaller): x – y = 4, 2y + 3x = 82. x = y + 4: 2y + 3y + 12 = 82, y = 14, x = 18. Numbers 14 and 18.",
      "sections": [
        {
          "title": "Exercise 3.1",
          "questions": [
            {
              "video": "pair of linear equations graphical method class 10 maths",
              "id": "m10en3-31-1",
              "no": 1,
              "text": "Form the pair of linear equations in the following problems, and find their solutions graphically.",
              "parts": [
                "(i) 10 students of Class X took part in a Mathematics quiz. If the number of girls is 4 more than the number of boys, find the number of boys and girls who took part in the quiz.",
                "(ii) 5 pencils and 7 pens together cost Rs 50, whereas 7 pencils and 5 pens together cost Rs 46. Find the cost of one pencil and that of one pen."
              ]
            },
            {
              "video": "pair of linear equations graphical method class 10 maths",
              "id": "m10en3-31-2",
              "no": 2,
              "text": "On comparing the ratios a1/a2, b1/b2 and c1/c2, find out whether the lines representing the following pairs of linear equations intersect at a point, are parallel or coincident:",
              "parts": [
                "(i) 5x – 4y + 8 = 0 ; 7x + 6y – 9 = 0",
                "(ii) 9x + 3y + 12 = 0 ; 18x + 6y + 24 = 0",
                "(iii) 6x – 3y + 10 = 0 ; 2x – y + 9 = 0"
              ]
            },
            {
              "video": "pair of linear equations graphical method class 10 maths",
              "id": "m10en3-31-3",
              "no": 3,
              "text": "On comparing the ratios a1/a2, b1/b2 and c1/c2, find out whether the following pair of linear equations are consistent, or inconsistent.",
              "parts": [
                "(i) 3x + 2y = 5 ; 2x – 3y = 7",
                "(ii) 2x – 3y = 8 ; 4x – 6y = 9",
                "(iii) (3/2)x + (5/3)y = 7 ; 9x – 10y = 14",
                "(iv) 5x – 3y = 11 ; –10x + 6y = –22",
                "(v) (4/3)x + 2y = 8 ; 2x + 3y = 12"
              ]
            },
            {
              "video": "pair of linear equations graphical method class 10 maths",
              "id": "m10en3-31-4",
              "no": 4,
              "text": "Which of the following pairs of linear equations are consistent/inconsistent? If consistent, obtain the solution graphically:",
              "parts": [
                "(i) x + y = 5, 2x + 2y = 10",
                "(ii) x – y = 8, 3x – 3y = 16",
                "(iii) 2x + y – 6 = 0, 4x – 2y – 4 = 0",
                "(iv) 2x – 2y – 2 = 0, 4x – 4y – 5 = 0"
              ]
            },
            {
              "video": "pair of linear equations graphical method class 10 maths",
              "id": "m10en3-31-5",
              "no": 5,
              "text": "Half the perimeter of a rectangular garden, whose length is 4 m more than its width, is 36 m. Find the dimensions of the garden."
            },
            {
              "video": "pair of linear equations graphical method class 10 maths",
              "id": "m10en3-31-6",
              "no": 6,
              "text": "Given the linear equation 2x + 3y – 8 = 0, write another linear equation in two variables such that the geometrical representation of the pair so formed is:",
              "parts": [
                "(i) intersecting lines",
                "(ii) parallel lines",
                "(iii) coincident lines"
              ]
            },
            {
              "video": "pair of linear equations graphical method class 10 maths",
              "id": "m10en3-31-7",
              "no": 7,
              "text": "Draw the graphs of the equations x – y + 1 = 0 and 3x + 2y – 12 = 0. Determine the coordinates of the vertices of the triangle formed by these lines and the x-axis, and shade the triangular region."
            },
            {
              "video": "pair of linear equations graphical method class 10 maths",
              "id": "m10en3-31-8",
              "no": 8,
              "text": "For what value of P does the pair of equations given below has unique solution? 4x + Py + 8 = 0 ; 2x + 2y + 2 = 0",
              "parts": [
                "(a) when P = 4",
                "(b) when P ≠ 4",
                "(c) when P = –4",
                "(d) P ≠ –4"
              ]
            },
            {
              "video": "pair of linear equations graphical method class 10 maths",
              "id": "m10en3-31-9",
              "no": 9,
              "text": "Which of the following has infinitely many solutions?",
              "parts": [
                "(a) 2x + 3y = 6 and 4x + 6y – 12 = 0",
                "(b) x + y = 4 and x – y – 2 = 0",
                "(c) x – y = 3 and x + y = 7",
                "(d) x + y = 5 and 2x – y = 3"
              ]
            },
            {
              "video": "pair of linear equations graphical method class 10 maths",
              "id": "m10en3-31-10",
              "no": 10,
              "text": "In the following question a statement of assertion (A) is followed by a statement of reason (R). Assertion (A): The equation 2x – 3y = 0 has an infinite number of solutions. Reason (R): A linear equation in two variables represents a straight line on the co-ordinate plane. Choose the correct option from the given alternatives.",
              "parts": [
                "(a) Both assertion (A) and reason (R) are true and reason (R) is correct explanation of assertion (A)",
                "(b) Both assertion (A) and reason (R) are true and reason (R) is not correct explanation of assertion (A)",
                "(c) Assertion (A) is true, but reason (R) is false",
                "(d) Assertion (A) is false, but reason (R) is true."
              ]
            }
          ]
        },
        {
          "title": "Exercise 3.2",
          "questions": [
            {
              "video": "substitution method linear equations class 10 maths",
              "id": "m10en3-32-1",
              "no": 1,
              "text": "Solve the following pair of linear equations by the substitution method.",
              "parts": [
                "(i) x + y = 14 ; x – y = 4",
                "(ii) s – t = 3 ; s/3 + t/2 = 6",
                "(iii) 3x – y = 3 ; 9x – 3y = 9",
                "(iv) 0.2x + 0.3y = 1.3 ; 0.4x + 0.5y = 2.3",
                "(v) √2x + √3y = 0 ; √3x – √8y = 0",
                "(vi) (3x)/2 – (5y)/3 = –2 ; x/3 + y/2 = 13/6"
              ]
            },
            {
              "video": "substitution method linear equations class 10 maths",
              "id": "m10en3-32-2",
              "no": 2,
              "text": "Solve 2x + 3y = 11 and 2x – 4y = –24 and hence find the value of 'm' for which y = mx + 3."
            },
            {
              "video": "substitution method linear equations class 10 maths",
              "id": "m10en3-32-3",
              "no": 3,
              "text": "Form the pair of linear equations for the following problems and find their solution by substitution method.",
              "parts": [
                "(i) The difference between two numbers is 26 and one number is three times the other. Find them.",
                "(ii) The larger of two supplementary angles exceeds the smaller by 18 degrees. Find them.",
                "(iii) The coach of a cricket team buys 7 bats and 6 balls for Rs 3800. Later, she buys 3 bats and 5 balls for Rs 1750. Find the cost of each bat and each ball.",
                "(iv) The taxi charges in a city consist of a fixed charge together with the charge for the distance covered. For a distance of 10 km, the charge paid is Rs 105 and for a journey of 15 km, the charge paid is Rs 155. What are the fixed charges and the charge per km? How much does a person have to pay for travelling a distance of 25 km?",
                "(v) A fraction becomes 9/11, if 2 is added to both the numerator and the denominator. If 3 is added to both the numerator and the denominator it becomes 5/6. Find the fraction.",
                "(vi) Five years hence, the age of Jacob will be three times that of his son. Five years ago, Jacob's age was seven times that of his son. What are their present ages?"
              ]
            },
            {
              "video": "substitution method linear equations class 10 maths",
              "id": "m10en3-32-4",
              "no": 4,
              "text": "If x + 3 is a factor of x³ + ax² – bx + 6 and a + b = 7, find the values of a and b."
            },
            {
              "video": "substitution method linear equations class 10 maths",
              "id": "m10en3-32-5",
              "no": 5,
              "text": "Consider the following pair of linear equation of two variables, then choose the correct option from the given alternatives. 2x = y and –5x + 2y – 3 = 0. (i) The graphs of the equations intersect at a point. (ii) The graphs of the equations are parallel to each other. (iii) The graphs of the equations coincide. (iv) The equations have a unique solution.",
              "parts": [
                "(a) Both (i) and (ii) are true",
                "(b) Both (i) and (iii) are true",
                "(c) Both (ii) and (iii) are true",
                "(d) Both (i) and (iv) are true"
              ]
            },
            {
              "video": "substitution method linear equations class 10 maths",
              "id": "m10en3-32-6",
              "no": 6,
              "text": "Match the items of column I with column II and then choose the correct option. Column I: A. x – y = 0 ; B. 2x – 3y = 5 and x – y = 1 ; C. x + 2y = 6 and 4x + 8y = 24 ; D. 2x + 3y = 6 and 4x + 6y = 10. Column II: (i) unique solution ; (ii) linear equation in two variables ; (iii) No solution ; (iv) Infinitely many solutions and lines coincide.",
              "parts": [
                "(a) A→(ii), B→(i), C→(iv), D→(iii)",
                "(b) A→(ii), B→(iv), C→(i), D→(iii)",
                "(c) A→(iv), B→(i), C→(ii), D→(iii)",
                "(d) A→(iv), B→(ii), C→(i), D→(iii)"
              ]
            },
            {
              "video": "substitution method linear equations class 10 maths",
              "id": "m10en3-32-7",
              "no": 7,
              "text": "The value of x for which the pair (x, 4) satisfies the equation 3x + y = 19 is:",
              "parts": [
                "(a) 6",
                "(b) 5",
                "(c) 3",
                "(d) 4"
              ]
            },
            {
              "video": "substitution method linear equations class 10 maths",
              "id": "m10en3-32-8",
              "no": 8,
              "text": "Two equations are given as 2x + 4y = 10 and Kx + 8y = 20. For which value of K will the system has infinitely many solutions?",
              "parts": [
                "(a) 4",
                "(b) 3",
                "(c) 2",
                "(d) 1"
              ]
            }
          ]
        },
        {
          "title": "Exercise 3.3",
          "questions": [
            {
              "video": "elimination method linear equations class 10 maths",
              "id": "m10en3-33-1",
              "no": 1,
              "text": "Solve the following pair of linear equations by the elimination method and the substitution method:",
              "parts": [
                "(i) x + y = 5 and 2x – 3y = 4",
                "(ii) 3x + 4y = 10 and 2x – 2y = 2",
                "(iii) 3x – 5y – 4 = 0 and 9x = 2y + 7",
                "(iv) x/2 + (2y)/3 = –1 and x – y/3 = 3",
                "(v) (3y)/2 – (5x)/3 = –2 and y/3 + x/3 = 13/6",
                "(vi) x – y = 3 and x/3 + y/2 = 6"
              ]
            },
            {
              "video": "elimination method linear equations class 10 maths",
              "id": "m10en3-33-2",
              "no": 2,
              "text": "Form the pair of linear equations in the following problems, and find their solutions (if they exist) by the elimination method:",
              "parts": [
                "(i) If we add 1 to the numerator and subtract 1 from the denominator, a fraction reduces to 1. It becomes 1/2 if we only add 1 to the denominator. What is the fraction?",
                "(ii) Five years ago, Nur was thrice as old as Sonu. Ten years later, Nur will be twice as old as Sonu. How old are Nur and Sonu?",
                "(iii) The sum of the digits of a two-digit number is 9. Also, nine times this number is twice the number obtained by reversing the order of the digits. Find the number.",
                "(iv) Meena went to a bank to withdraw Rs 2000. She asked the cashier to give her Rs 50 and Rs 100 notes only. Meena got 25 notes in all. Find how many notes of Rs 50 and Rs 100 she received.",
                "(v) A lending library has a fixed charge for the first three days and an additional charge for each day thereafter. Saritha paid Rs 27 for a book kept for seven days, while Susy paid Rs 21 for the book she kept for five days. Find the fixed charge and the charge for each extra day."
              ]
            },
            {
              "video": "elimination method linear equations class 10 maths",
              "id": "m10en3-33-3",
              "no": 3,
              "text": "The monthly incomes of A and B are in the ratio of 9 : 7 and their monthly expenditures are in the ratio of 4 : 3. If each saves Rs 1600 per month, find the monthly income of each."
            },
            {
              "video": "elimination method linear equations class 10 maths",
              "id": "m10en3-33-4",
              "no": 4,
              "text": "The students of a class are made to stand in rows. If 3 students are extra in a row, there would be 1 row less. If 3 students are less in a row, there would be 2 rows more. Find the number of students in the class."
            },
            {
              "video": "elimination method linear equations class 10 maths",
              "id": "m10en3-33-5",
              "no": 5,
              "text": "A and B each have certain numbers of mangoes. A says to B, 'If you give me 30 of your mangoes, I will have twice as many as left with you.' B replies, 'If you give me 10, I will have thrice as many as left with you.' How many mangoes does each have?"
            },
            {
              "video": "elimination method linear equations class 10 maths",
              "id": "m10en3-33-6",
              "no": 6,
              "text": "If the pair of equations x + ay = b and ax + y = 1 has infinitely many solutions, then choose the correct option from the given alternatives. (i) a = 1, b = 1 (ii) a = –1, b = –1 (iii) a = 1, b = –1 (iv) a = –1, b = 1",
              "parts": [
                "(a) Both (i) and (iii) are true",
                "(b) Both (ii) and (iv) are true",
                "(c) Both (i) and (ii) are true",
                "(d) Both (iii) and (iv) are true"
              ]
            },
            {
              "video": "elimination method linear equations class 10 maths",
              "id": "m10en3-33-7",
              "no": 7,
              "text": "For what value of K, the following pair of linear equations has infinite number of solutions? kx + 3y – (k – 3) = 0 ; 12x + ky – k = 0",
              "parts": [
                "(a) k = –6",
                "(b) k = 4",
                "(c) k = –4",
                "(d) k = 6"
              ]
            },
            {
              "video": "elimination method linear equations class 10 maths",
              "id": "m10en3-33-8",
              "no": 8,
              "text": "Following are the steps of solving a word problem of the linear equation in two variables. Choose the correct sequence from the given options. (i) Represent the unknowns using variables. (ii) Solve the equations. (iii) Form the required equations. (iv) Interpret the result.",
              "parts": [
                "(a) (i) → (ii) → (iii) → (iv)",
                "(b) (i) → (iii) → (ii) → (iv)",
                "(c) (iv) → (iii) → (ii) → (i)",
                "(d) (ii) → (i) → (iii) → (iv)"
              ]
            },
            {
              "video": "elimination method linear equations class 10 maths",
              "id": "m10en3-33-9",
              "no": 9,
              "text": "Solve the following pair of linear equations.",
              "parts": [
                "(i) 2/x + 3/y = 2 ; 4/x – 9/y = –1",
                "(ii) 1/(2x) + 1/(3y) = 2 ; 1/(3x) + 1/(2y) = 13/6",
                "(iii) 5/(x – 1) + 1/(y – 2) = 2 ; 6/(x – 1) – 3/(y – 2) = 1"
              ]
            },
            {
              "video": "elimination method linear equations class 10 maths",
              "id": "m10en3-33-10",
              "no": 10,
              "text": "In a two digit number, the sum of the digit is 9. If the digits are reversed, the number is increased by 9. Find the number."
            },
            {
              "video": "elimination method linear equations class 10 maths",
              "id": "m10en3-33-11",
              "no": 11,
              "text": "The sum of the digits of a two digit number is 15. The number decreased by 27 if the digits are reversed. Find the number."
            },
            {
              "video": "elimination method linear equations class 10 maths",
              "id": "m10en3-33-12",
              "no": 12,
              "text": "The difference between two numbers is 4. Twice the smaller number added to three times the larger number gives 82. Find the two numbers."
            }
          ]
        }
      ]
    },
    {
      "no": 4,
      "title": "Quadratic Equations",
      "kind": "Algebra",
      "context": "Chapter 4: Quadratic Equations (Class 10 Mathematics, SEBA, English medium). This chapter has Exercises 4.1, 4.2, 4.3 and 4.4 (the Assam edition also prints some MCQ, match-the-column and assertion-reason items inside the exercises). Answer in simple English and show every step.\nStandard form: a quadratic equation in x is ax² + bx + c = 0 with a, b, c real and a not equal to 0. To check whether an equation is quadratic, expand and simplify first; if the x² term remains (and the x³ terms cancel) it is quadratic, otherwise not. A root (solution) is a value of x that satisfies the equation; the roots of the equation are the zeroes of the polynomial ax² + bx + c. A quadratic equation has at most two roots. Sum of roots = –b/a and product of roots = c/a.\nFactorisation method: split the middle term bx into two terms whose product is ac and whose sum is b, factorise, then put each factor equal to zero (for example 2x² – 5x + 3 = 2x² – 2x – 3x + 3 = (2x – 3)(x – 1), roots 3/2 and 1). For word problems form the equation, solve, and reject roots that are not possible (negative lengths, ages, counts).\nQuadratic formula: if b² – 4ac is at least 0, x = (–b ± √(b² – 4ac)) / 2a. Equations like x + 1/x = 3 or fractions with x in the denominator are first multiplied by the common denominator to get a quadratic (remembering the values x cannot take).\nDiscriminant D = b² – 4ac: D > 0 gives two distinct real roots; D = 0 gives two equal real roots (both –b/2a); D < 0 gives no real roots. A situation in a word problem is possible only if D is at least 0. For equal roots put D = 0 and solve for k. Reciprocal roots need a = c.\nAnswer key. Ex 4.1: Q1 Expand and simplify each. (i) x² + 2x + 1 = 2x – 6 gives x² + 7 = 0: quadratic, Yes. (ii) x² – 2x = –6 + 2x gives x² – 4x + 6 = 0: Yes. (iii) x² – x – 2 = x² + 2x – 3 gives –3x + 1 = 0: linear, No. (iv) 2x² – 5x – 3 = x² + 5x gives x² – 10x – 3 = 0: Yes. (v) 2x² – 7x + 3 = x² + 4x – 5 gives x² – 11x + 8 = 0: Yes. (vi) x² + 3x + 1 = x² – 4x + 4 gives 7x – 3 = 0: No. (vii) x³ + 6x² + 12x + 8 = 2x³ – 2x gives –x³ + 6x² + 14x + 8 = 0: cubic, No. (viii) x³ – 4x² – x + 1 = x³ – 6x² + 12x – 8 gives 2x² – 13x + 9 = 0: Yes. | Q2 (i) Breadth x m, length 2x + 1: x(2x + 1) = 528, so 2x² + x – 528 = 0. (ii) Smaller integer x: x(x + 1) = 306, x² + x – 306 = 0. (iii) Ram's age x, mother x + 26; after 3 years (x + 3)(x + 29) = 360, x² + 32x + 87 = 360, x² + 32x – 273 = 0. (iv) Speed u km/h: 480/(u – 8) – 480/u = 3, so 480u – 480(u – 8) = 3u(u – 8), 3840 = 3u² – 24u, u² – 8u – 1280 = 0. | Q3 The equation is not quadratic when the coefficient of x² is zero: p – 2 = 0, p = 2. Answer (b). | Q4 (i) x² + 2x + 1 = 2x – 8 gives x² + 9 = 0: quadratic. (ii) x² – 2x – 3 = x² – x – 6 gives x = –3: not. (iii) x² – 4x + 5 = 2x – 4 gives x² – 6x + 9 = 0: quadratic. (iv) x² + 3x + 7 = x² – 4 gives 3x + 11 = 0: not. So (i) and (iii): answer (c).\nEx 4.2: Q1 (i) x² – 3x – 10 = x² – 5x + 2x – 10 = (x – 5)(x + 2): roots 5, –2. (ii) 2x² + x – 6 = 2x² + 4x – 3x – 6 = (x + 2)(2x – 3): roots –2, 3/2. (iii) √2x² + 7x + 5√2 = √2x² + 2x + 5x + 5√2 = (√2x + 5)(x + √2): roots –5/√2 and –√2. (iv) Multiply by 8: 16x² – 8x + 1 = (4x – 1)² = 0: roots 1/4, 1/4. (v) (10x – 1)² = 0: roots 1/10, 1/10. (vi) 2x² – 7x + 6 = (2x – 3)(x – 2): roots 3/2, 2. (vii) x² – 10x – 96 = (x – 16)(x + 6): roots 16, –6. (viii) √3x² + 10x + 7√3 = √3x² + 3x + 7x + 7√3 = (√3x + 7)(x + √3): roots –7/√3, –√3. (ix) x² + 2√2x + 2 = (x + √2)²: roots –√2, –√2. (x) 3x² – 14x – 5 = 3x² – 15x + x – 5 = (3x + 1)(x – 5): roots 5, –1/3. | Q2 (i) Let John have x marbles, Jayanti 45 – x: (x – 5)(40 – x) = 124, x² – 45x + 324 = 0, (x – 36)(x – 9) = 0, x = 36 or 9. They had 36 and 9 marbles. (ii) x(55 – x) = 750, x² – 55x + 750 = 0, (x – 25)(x – 30) = 0. The number of toys is 25 or 30 (both possible). | Q3 x(27 – x) = 182, x² – 27x + 182 = 0, (x – 13)(x – 14) = 0. The numbers are 13 and 14. | Q4 x² + (x + 1)² = 365, 2x² + 2x – 364 = 0, x² + x – 182 = 0, (x + 14)(x – 13) = 0, x = 13. Integers 13 and 14. | Q5 Base x, altitude x – 7: x² + (x – 7)² = 169, 2x² – 14x – 120 = 0, x² – 7x – 60 = 0, (x – 12)(x + 5) = 0, x = 12. Base 12 cm, altitude 5 cm. | Q6 Articles x, cost each 2x + 3: x(2x + 3) = 90, 2x² + 3x – 90 = 0, (2x + 15)(x – 6) = 0, x = 6. 6 articles, each costing Rs 15. | Q7 x² – 2px + p² = (x – p)² = 0 so x = p and p/x = 1. Answer (c). | Q8 Step 2 is wrong: –5x – 2x = –7x, not –3x (the middle term should be split as –5x + 2x). So the first mistake is in step 2, answer (a). | Q9 For 2x² – 9x + 4 = 0: sum = –b/a = 9/2, product = c/a = 4/2 = 2. | Q10 Put x = 2: 8 + 2k – 6 = 0, k = –1. Equation 2x² – x – 6 = 0; product of roots = –3, so other root = –3/2. | Q11 (i) Whole rectangle is (12 + 2x) by (10 + 2x): (12 + 2x)(10 + 2x) = 360, 4x² + 44x + 120 = 360, x² + 11x – 60 = 0. (ii) (x + 15)(x – 4) = 0, x = 4 (reject –15). Width 4 m. (iii) Area of walkway = 12000/50 = 240 m² (check: 360 – 12 × 10 = 240). (iv) Perimeter of lawn = 2(12 + 10) = 44 m.\nEx 4.3: Q1 (i) a = 2, b = –7, c = 3: D = 49 – 24 = 25, x = (7 ± 5)/4 = 3 or 1/2. (ii) D = 1 + 32 = 33, x = (–1 ± √33)/4. (iii) D = 48 – 48 = 0, x = –4√3/8 = –√3/2 (twice). (iv) D = 75 – 48 = 27, x = (–5√3 ± 3√3)/4 = –√3/2 or –2√3. (v) D = 16 – 4 = 12, x = (–4 ± 2√3)/2 = –2 ± √3. (vi) D = 1 + 48 = 49, x = (–1 ± 7)/8 = 3/4 or –1. (vii) D = (b² – ac)² + 4ab²c = (b² + ac)², x = (–(b² – ac) ± (b² + ac))/2ab gives x = c/b or –b/a. (viii) D = 4a² – 4(a² – b²) = 4b², x = (2a ± 2b)/2 = a + b or a – b. (ix) ax² – (a² + 1)x + a = 0: D = (a² + 1)² – 4a² = (a² – 1)², x = ((a² + 1) ± (a² – 1))/2a = a or 1/a. (x) 16x² – 8x + 1 = 0: D = 64 – 64 = 0, x = 1/4 (twice). | Q2 Multiply by 3(x – 3)(x – 5): 3[(x – 2)(x – 5) + (x – 4)(x – 3)] = 10(x – 3)(x – 5). Left: 3[2x² – 14x + 22] = 6x² – 42x + 66; right: 10x² – 80x + 150. So 4x² – 38x + 84 = 0, i.e. 2x² – 19x + 42 = 0. D = 361 – 336 = 25, x = (19 ± 5)/4 = 6 or 7/2. | Q3 (i) x² – 3x – 1 = 0, x = (3 ± √13)/2. (ii) –11/((x + 4)(x – 7)) = 11/30, so (x + 4)(x – 7) = –30, x² – 3x + 2 = 0, x = 1 or 2. (iii) 2x² – x – 3 = 0, (2x – 3)(x + 1) = 0, x = 3/2 or –1. (iv) 4x² – 4x + 1 = 0, (2x – 1)² = 0, x = 1/2 (twice). (v) x² – 2x + 1 = 0, x = 1 (twice). (vi) (5x – 6)(3x + 2) = (2x + 3)(4x – 1): 15x² – 8x – 12 = 8x² + 10x – 3, 7x² – 18x – 9 = 0, D = 324 + 252 = 576, x = (18 ± 24)/14 = 3 or –3/7. | Q4 Present age x: 1/(x – 3) + 1/(x + 5) = 1/3. 3(2x + 2) = (x – 3)(x + 5), 6x + 6 = x² + 2x – 15, x² – 4x – 21 = 0, (x – 7)(x + 3) = 0, x = 7. Present age 7 years. | Q5 Mathematics x, English 30 – x: (x + 2)(27 – x) = 210, –x² + 25x + 54 = 210, x² – 25x + 156 = 0, (x – 12)(x – 13) = 0. Marks: Mathematics 12 and English 18, or Mathematics 13 and English 17. | Q6 Shorter side x, longer x + 30, diagonal x + 60: x² + (x + 30)² = (x + 60)², x² – 60x – 2700 = 0, (x – 90)(x + 30) = 0, x = 90. Sides 90 m and 120 m. | Q7 Larger a, smaller b: a² – b² = 180, b² = 8a. So a² – 8a – 180 = 0, (a – 18)(a + 10) = 0. a = 18 (a = –10 gives b² = –80, impossible). b² = 144, b = 12 (or –12). Numbers 18 and 12 (or 18 and –12). | Q8 1/α + 1/β = (α + β)/(αβ) = (–8/3)/(2/3) = –4. Answer (b).\nEx 4.4: Q1 (i) D = 9 – 40 = –31 < 0: no real roots. (ii) D = 48 – 48 = 0: equal roots, x = 4√3/6 = 2/√3 (twice). (iii) D = 36 – 24 = 12 > 0: two distinct real roots, x = (6 ± 2√3)/4 = (3 ± √3)/2. (iv) D = 36 – 36 = 0: equal roots, x = 6/18 = 1/3 (twice). (v) D = 25 – 144 = –119 < 0: no real roots. (vi) D = 1 – 4 = –3 < 0: no real roots. (vii) D = 12 + 36 = 48 > 0: real, distinct, x = (2√3 ± 4√3)/2 = 3√3 or –√3. (viii) D = 27 – 24 = 3 > 0: real, distinct, x = (3√3 ± √3)/4 = √3 or √3/2. | Q2 Put D = 0. (i) k² – 24 = 0, k = ±2√6. (ii) kx² – 2kx + 6 = 0: 4k² – 24k = 0, k(k – 6) = 0, k = 6 (k = 0 is not allowed). (iii) (k + 4)² – 4(2k + 5) = k² – 4 = 0, k = ±2. (iv) 64 + 8k³ = 0, k³ = –8, k = –2. (v) 36 – 36(k – 2) = 0, k – 2 = 1, k = 3. (vi) 4(k – 12)² – 8(k – 12) = 4(k – 12)(k – 14) = 0, k = 14 (k = 12 is not allowed since the equation would not be quadratic). | Q3 Breadth x, length 2x: 2x² = 800, x² = 400, x = 20. Possible: breadth 20 m, length 40 m (as a quadratic 2x² – 800 = 0, D = 6400 > 0). | Q4 Ages x and 20 – x; four years ago (x – 4)(16 – x) = 48: –x² + 20x – 64 = 48, x² – 20x + 112 = 0. D = 400 – 448 = –48 < 0. Not possible. | Q5 Length + breadth = 40, so with breadth x: x(40 – x) = 400, x² – 40x + 400 = 0, D = 1600 – 1600 = 0, x = 20. Possible: it is a square 20 m by 20 m. | Q6 D = 36 + 72 = 108 > 0: two distinct real roots. Answer (c). | Q7 P: D = 4 – 12 < 0, not real (iii). Q: D = 4 – 4 = 0, equal (iv). R: D = 16 – 12 = 4 > 0, real and unequal (ii) (roots 1, 3). S: D = 1 + 32 = 33 > 0, not a perfect square, real and irrational (i). Answer (b). | Q8 Roots reciprocal means product = 1: 3/(k – 1) = 1, k = 4, so A is true. R: product c/a = 1 exactly when a = c, so R is true and it explains A. (Check: k = 4 gives 3x² – 10x + 3 = 0, a = c = 3.) Answer (a).",
      "sections": [
        {
          "title": "Exercise 4.1",
          "questions": [
            {
              "video": "quadratic equations class 10 maths",
              "id": "m10en4-41-1",
              "no": 1,
              "text": "Check whether the following are quadratic equations:",
              "parts": [
                "(i) (x + 1)² = 2(x – 3)",
                "(ii) x² – 2x = (–2)(3 – x)",
                "(iii) (x – 2)(x + 1) = (x – 1)(x + 3)",
                "(iv) (x – 3)(2x + 1) = x(x + 5)",
                "(v) (2x – 1)(x – 3) = (x + 5)(x – 1)",
                "(vi) x² + 3x + 1 = (x – 2)²",
                "(vii) (x + 2)³ = 2x(x² – 1)",
                "(viii) x³ – 4x² – x + 1 = (x – 2)³"
              ]
            },
            {
              "video": "quadratic equations class 10 maths",
              "id": "m10en4-41-2",
              "no": 2,
              "text": "Represent the following situations in the form of quadratic equations:",
              "parts": [
                "(i) The area of a rectangular plot is 528 m². The length of the plot (in metres) is one more than twice its breadth. We need to find the length and breadth of the plot.",
                "(ii) The product of two consecutive positive integers is 306. We need to find the integers.",
                "(iii) Ram's mother is 26 years older than him. The product of their ages (in years) 3 years from now will be 360. We would like to find Ram's present age.",
                "(iv) A train travels a distance of 480 km at a uniform speed. If the speed had been 8 km/h less, then it would have taken 3 hours more to cover the same distance. We need to find the speed of the train."
              ]
            },
            {
              "video": "quadratic equations class 10 maths",
              "id": "m10en4-41-3",
              "no": 3,
              "text": "For what value of p the equation (p – 2)x² + 3x + 5 = 0 can not be quadratic?",
              "parts": [
                "(a) 1",
                "(b) 2",
                "(c) –2",
                "(d) 0"
              ]
            },
            {
              "video": "quadratic equations class 10 maths",
              "id": "m10en4-41-4",
              "no": 4,
              "text": "Which of the following are quadratic equations? (i) (x + 1)² = 2(x – 4) (ii) (x – 3)(x + 1) = (x + 2)(x – 3) (iii) (x – 2)² + 1 = 2x – 4 (iv) x(x + 3) + 7 = (x + 2)(x – 2). Choose the correct option.",
              "parts": [
                "(a) (i) and (iv)",
                "(b) (i) and (ii)",
                "(c) (i) and (iii)",
                "(d) (ii) and (iv)"
              ]
            }
          ]
        },
        {
          "title": "Exercise 4.2",
          "questions": [
            {
              "video": "solving quadratic equations by factorisation class 10",
              "id": "m10en4-42-1",
              "no": 1,
              "text": "Find the roots of the following quadratic equations by factorisation:",
              "parts": [
                "(i) x² – 3x – 10 = 0",
                "(ii) 2x² + x – 6 = 0",
                "(iii) √2x² + 7x + 5√2 = 0",
                "(iv) 2x² – x + 1/8 = 0",
                "(v) 100x² – 20x + 1 = 0",
                "(vi) 2x² – 7x + 6 = 0",
                "(vii) x² – 10x – 96 = 0",
                "(viii) √3x² + 10x + 7√3 = 0",
                "(ix) x² + 2√2x + 2 = 0",
                "(x) 14x + 5 – 3x² = 0"
              ]
            },
            {
              "video": "solving quadratic equations by factorisation class 10",
              "id": "m10en4-42-2",
              "no": 2,
              "text": "Solve the problems given in Example 1. [Example 1 (i): John and Jayanti together have 45 marbles. Both of them lost 5 marbles each, and the product of the number of marbles they now have is 124. Find how many marbles they had to start with. (ii): A cottage industry produces a certain number of toys in a day. The cost of production of each toy (in rupees) was found to be 55 minus the number of toys produced in a day. On a particular day, the total cost of production was Rs 750. Find the number of toys produced on that day.]"
            },
            {
              "video": "solving quadratic equations by factorisation class 10",
              "id": "m10en4-42-3",
              "no": 3,
              "text": "Find two numbers whose sum is 27 and product is 182."
            },
            {
              "video": "solving quadratic equations by factorisation class 10",
              "id": "m10en4-42-4",
              "no": 4,
              "text": "Find two consecutive positive integers, sum of whose squares is 365."
            },
            {
              "video": "solving quadratic equations by factorisation class 10",
              "id": "m10en4-42-5",
              "no": 5,
              "text": "The altitude of a right triangle is 7 cm less than its base. If the hypotenuse is 13 cm, find the other two sides."
            },
            {
              "video": "solving quadratic equations by factorisation class 10",
              "id": "m10en4-42-6",
              "no": 6,
              "text": "A cottage industry produces a certain number of pottery articles in a day. It was observed on a particular day that the cost of production of each article (in rupees) was 3 more than twice the number of articles produced on that day. If the total cost of production on that day was Rs 90, find the number of articles produced and the cost of each article."
            },
            {
              "video": "solving quadratic equations by factorisation class 10",
              "id": "m10en4-42-7",
              "no": 7,
              "text": "If x² – 2px + p² = 0 then the value of p/x is",
              "parts": [
                "(a) 0",
                "(b) –1",
                "(c) 1",
                "(d) 2"
              ]
            },
            {
              "video": "solving quadratic equations by factorisation class 10",
              "id": "m10en4-42-8",
              "no": 8,
              "text": "A student has done through the following steps to find the roots of the equation x² – 3x – 10 = 0 by factorization method. Step 1: x² – 3x – 10 = 0. Step 2: x² – 5x – 2x – 10 = 0. Step 3: x(x – 5) – 2(x – 5) = 0. Step 4: (x – 5)(x – 2) = 0. Step 5: x = 5 and x = 2. In which step did the student make the first mistake?",
              "parts": [
                "(a) step : 2",
                "(b) step : 3",
                "(d) step : 4",
                "(d) step : 5"
              ]
            },
            {
              "video": "solving quadratic equations by factorisation class 10",
              "id": "m10en4-42-9",
              "no": 9,
              "text": "Find the sum and product of the roots of the quadratic equation 2x² – 9x + 4 = 0"
            },
            {
              "video": "solving quadratic equations by factorisation class 10",
              "id": "m10en4-42-10",
              "no": 10,
              "text": "If one root of the quadratic equation 2x² + kx – 6 = 0 is 2 then find the value of k. Also find the other root."
            },
            {
              "video": "solving quadratic equations by factorisation class 10",
              "id": "m10en4-42-11",
              "no": 11,
              "text": "A garden designer is planning a rectangular lawn that is to be surrounded by a uniform walkway, shown in the figure. [Figure: a rectangular lawn, 12 m long and 10 m wide, with a walkway of uniform width x m all around it.] The total area of the lawn and the walkway is 360 square metres. The width of the walkway is same on all sides. The dimensions of the lawn itself are 12 metres by 10 metres. Based on the information given above, answer the following questions:",
              "parts": [
                "(i) Formulate the quadratic equation representing the total area of the lawn and the walkway, taking width of walkway = x m.",
                "(ii) Solve the quadratic equation to find the width of the walkway 'x'.",
                "(iii) If the cost of paving the walkway at the rate of Rs 50 per square metre is Rs 12,000, calculate the area of the walkway.",
                "(iv) Find the perimeter of the lawn."
              ]
            }
          ]
        },
        {
          "title": "Exercise 4.3",
          "questions": [
            {
              "video": "quadratic formula class 10 maths",
              "id": "m10en4-43-1",
              "no": 1,
              "text": "Find the roots of the following quadratic equation applying quadratic formula.",
              "parts": [
                "(i) 2x² – 7x + 3 = 0",
                "(ii) 2x² + x – 4 = 0",
                "(iii) 4x² + 4√3x + 3 = 0",
                "(iv) 2x² + 5√3x + 6 = 0",
                "(v) x² + 4x + 1 = 0",
                "(vi) 4x² + x – 3 = 0",
                "(vii) abx² + (b² – ac)x – bc = 0",
                "(viii) x² – 2ax + (a² – b²) = 0",
                "(ix) a(x² + 1) = x(a² + 1)",
                "(x) 8x(2x – 1) + 1 = 0"
              ]
            },
            {
              "video": "quadratic formula class 10 maths",
              "id": "m10en4-43-2",
              "no": 2,
              "text": "Express the equation (x – 2)/(x – 3) + (x – 4)/(x – 5) = 10/3, x ≠ 3, x ≠ 5 as a quadratic equation in standard form. Hence find the roots of the equation so formed."
            },
            {
              "video": "quadratic formula class 10 maths",
              "id": "m10en4-43-3",
              "no": 3,
              "text": "Find the roots of the following equations:",
              "parts": [
                "(i) x – 1/x = 3, x ≠ 0",
                "(ii) 1/(x + 4) – 1/(x – 7) = 11/30, x ≠ –4, 7",
                "(iii) (2/3)x² – (1/3)x – 1 = 0",
                "(iv) 2x² + 1/2 = 2x",
                "(v) x + 1/x = 2",
                "(vi) (5x – 6)/(4x – 1) = (2x + 3)/(3x + 2)"
              ]
            },
            {
              "video": "quadratic formula class 10 maths",
              "id": "m10en4-43-4",
              "no": 4,
              "text": "The sum of the reciprocals of Rehman's ages (in years) 3 years ago and 5 years from now is 1/3. Find his present age."
            },
            {
              "video": "quadratic formula class 10 maths",
              "id": "m10en4-43-5",
              "no": 5,
              "text": "In a class test, the sum of Shewalee's marks in Mathematics and English is 30. Had she got 2 marks more in Mathematics and 3 marks less in English, the product of their marks would have been 210. Find her marks in the two subjects."
            },
            {
              "video": "quadratic formula class 10 maths",
              "id": "m10en4-43-6",
              "no": 6,
              "text": "The diagonal of a rectangular field is 60 metres more than the shorter side. If the longer side is 30 metres more than the shorter side, find the sides of the field."
            },
            {
              "video": "quadratic formula class 10 maths",
              "id": "m10en4-43-7",
              "no": 7,
              "text": "The difference of squares of two numbers is 180. The square of the smaller number is 8 times the larger number. Find the two numbers."
            },
            {
              "video": "quadratic formula class 10 maths",
              "id": "m10en4-43-8",
              "no": 8,
              "text": "If α and β are the roots of the equation 3x² + 8x + 2 = 0 then the value of 1/α + 1/β is",
              "parts": [
                "(a) 4",
                "(b) –4",
                "(c) 2/3",
                "(d) –3/8"
              ]
            }
          ]
        },
        {
          "title": "Exercise 4.4",
          "questions": [
            {
              "video": "nature of roots discriminant class 10 maths",
              "id": "m10en4-44-1",
              "no": 1,
              "text": "Find the nature of the roots of the following quadratic equations. If the real roots exist, find them:",
              "parts": [
                "(i) 2x² – 3x + 5 = 0",
                "(ii) 3x² – 4√3x + 4 = 0",
                "(iii) 2x² – 6x + 3 = 0",
                "(iv) 9x² – 6x + 1 = 0",
                "(v) 3x² – 5x + 12 = 0",
                "(vi) x² + x + 1 = 0",
                "(vii) x² – 2√3x – 9 = 0",
                "(viii) 2x² – 3√3x + 3 = 0"
              ]
            },
            {
              "video": "nature of roots discriminant class 10 maths",
              "id": "m10en4-44-2",
              "no": 2,
              "text": "Find the values of k for each of the following quadratic equations, so that they have two equal roots.",
              "parts": [
                "(i) 2x² + kx + 3 = 0",
                "(ii) kx(x – 2) + 6 = 0",
                "(iii) x² – (k + 4)x + 2k + 5 = 0",
                "(iv) 2x² + 8x – k³ = 0",
                "(v) (k – 2)x² + 6x + 9 = 0",
                "(vi) (k – 12)x² + 2(k – 12)x + 2 = 0"
              ]
            },
            {
              "video": "nature of roots discriminant class 10 maths",
              "id": "m10en4-44-3",
              "no": 3,
              "text": "Is it possible to design a rectangular mango grove whose length is twice its breadth, and the area is 800 m²? If so, find its length and breadth."
            },
            {
              "video": "nature of roots discriminant class 10 maths",
              "id": "m10en4-44-4",
              "no": 4,
              "text": "Is the following situation possible? If so, determine their present ages. The sum of the ages of two friends is 20 years. Four years ago, the product of their ages in years was 48."
            },
            {
              "video": "nature of roots discriminant class 10 maths",
              "id": "m10en4-44-5",
              "no": 5,
              "text": "Is it possible to design a rectangular park of perimeter 80 m and area 400 m²? If so, find its length and breadth."
            },
            {
              "video": "nature of roots discriminant class 10 maths",
              "id": "m10en4-44-6",
              "no": 6,
              "text": "The equation 9x² – 6x – 2 = 0 has",
              "parts": [
                "(a) no real root",
                "(b) two equal roots",
                "(c) two distinct roots",
                "(d) more than two real roots"
              ]
            },
            {
              "video": "nature of roots discriminant class 10 maths",
              "id": "m10en4-44-7",
              "no": 7,
              "text": "Match column I with the nature of the roots given in column II. Column I: P. x² – 2x + 3 = 0 ; Q. 3x² – 2x + 1/3 = 0 ; R. x² – 4x + 3 = 0 ; S. 2x² – x – 4 = 0. Column II: (i) Roots are real and irrational ; (ii) Roots are real and unequal ; (iii) Roots are not real ; (iv) Roots are real and equal. Choose the correct alternatives:",
              "parts": [
                "(a) P→(iii), Q→(ii), R→(iv), S→(i)",
                "(b) P→(iii), Q→(iv), R→(ii), S→(i)",
                "(c) P→(iv), Q→(iii), R→(i), S→(ii)",
                "(d) P→(ii), Q→(iv), R→(i), S→(iii)"
              ]
            },
            {
              "video": "nature of roots discriminant class 10 maths",
              "id": "m10en4-44-8",
              "no": 8,
              "text": "Assertion (A): If one root of the quadratic equation (k – 1)x² – 10x + 3 = 0 is reciprocal to the other root then k = 4. Reason (R): One root of the quadratic equation ax² + bx + c = 0, (a ≠ 0) is reciprocal to the other only when a = c. Choose the correct alternatives.",
              "parts": [
                "(a) Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of the Assertion (A).",
                "(b) Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of the Assertion (A)",
                "(c) Assertion (A) is true but Reason (R) is false.",
                "(d) Assertion (A) is false but Reason (R) is true."
              ]
            }
          ]
        }
      ]
    },
    {
      "no": 5,
      "title": "Arithmetic Progressions",
      "kind": "Algebra",
      "context": "Chapter 5: Arithmetic Progressions (Class 10 Mathematics, SEBA, English medium). This chapter has Exercises 5.1, 5.2 and 5.3 (the Assam edition also prints some MCQ, match-the-column and true/false items inside the exercises). Answer in simple English and show every step.\nDefinition: an arithmetic progression (AP) is a list of numbers in which each term is obtained by adding a fixed number d (the common difference) to the preceding term. General form: a, a + d, a + 2d, a + 3d, ... where a is the first term. d can be positive, negative or zero. To test an AP, check that a2 – a1 = a3 – a2 = a4 – a3 = ...; subtract each term from the one after it (even if the next term is smaller). Lists like 1, 3, 9, 27 (multiplying) or 1, 4, 9 (squares) are not APs. A finite AP has a last term; an infinite AP does not.\nnth term: a_n = a + (n – 1)d. To find which term equals a given number, put a_n = that number and solve for n; n must be a positive whole number, otherwise the number is not a term. The kth term from the end of a finite AP with last term l is l – (k – 1)d, or reverse the AP (first term l, difference –d). Also a_p – a_q = (p – q)d. If a, b, c are in AP then 2b = a + c. Counting multiples: list the first and last multiples and use a_n = a + (n – 1)d to find n.\nSum of first n terms: S_n = (n/2)[2a + (n – 1)d]. If the last term l is known: S_n = (n/2)(a + l). Also a_n = S_n – S_(n–1). Sum of first n positive integers = n(n + 1)/2; sum of first n odd numbers = n²; sum of first n even numbers = n(n + 1). If S_n, a, d and n are related, any one can be found from the other three; when a quadratic in n results, reject negative or fractional values of n.\nWord problems: write the list of amounts or counts, check that the difference is constant, find a and d, then use a_n or S_n. Check the answer fits the story (number of terms, rows, years must be whole numbers).\nAnswer key. Ex 5.1: Q1 (i) Yes. Fares 15, 23, 31, ... each term is 8 more than the previous (d = 8). (ii) No. Air left is V, 3V/4, (3/4)²V, ... each term is multiplied by 3/4; the differences are not equal. (iii) Yes. Costs 150, 200, 250, ... d = 50. (iv) No. Amounts 10000(1 + 8/100), 10000(1 + 8/100)², ... each term is multiplied by 1.08; differences not equal. | Q2 (i) 10, 20, 30, 40. (ii) –2, –2, –2, –2. (iii) 4, 1, –2, –5. (iv) –1, –1/2, 0, 1/2. (v) –1.25, –1.50, –1.75, –2.00. | Q3 (i) a = 3, d = 1 – 3 = –2. (ii) a = –5, d = –1 – (–5) = 4. (iii) a = 1/3, d = 5/3 – 1/3 = 4/3. (iv) a = 0.6, d = 1.7 – 0.6 = 1.1. | Q4 (i) 4 – 2 = 2, 8 – 4 = 4: not an AP. (ii) d = 5/2 – 2 = 1/2 each time: AP; next terms 4, 9/2, 5. (iii) d = –2: AP; next –9.2, –11.2, –13.2. (iv) d = 4: AP; next 6, 10, 14. (v) d = √2: AP; next 3 + 4√2, 3 + 5√2, 3 + 6√2. (vi) 0.22 – 0.2 = 0.02, 0.222 – 0.22 = 0.002: not an AP. (vii) d = –4: AP; next –16, –20, –24. (viii) d = 0: AP; next –1/2, –1/2, –1/2. (ix) 3 – 1 = 2, 9 – 3 = 6: not an AP. (x) d = a: AP; next 5a, 6a, 7a. (xi) a² – a and a³ – a² are not equal in general: not an AP. (xii) The terms are √2, 2√2, 3√2, 4√2: AP, d = √2; next 5√2 (= √50), 6√2 (= √72), 7√2 (= √98). (xiii) √6 – √3, √9 – √6 = 3 – √6 are different: not an AP. (xiv) 1, 9, 25, 49: differences 8, 16, 24: not an AP. (xv) 1, 25, 49, 73: d = 24: AP; next 97, 121, 145. | Q5 (ii) 2, 4, 8, 16 has differences 2, 4, 8, so it is not an AP. Answer (B). | Q6 Common differences: P: 5/2 – 2 = 1/2; Q: 3.2 – 1.2 = 2; R: 10.5 – 7 = 3.5; S: 1/12 – 1/15 = 1/60. Increasing order: S (1/60), P (1/2), Q (2), R (3.5). Answer (C). | Q7 In an AP the middle term is the average: 2(2p – 1) = p + (2p + 1), 4p – 2 = 3p + 1, p = 3. Answer (C). | Q8 Second minus first = a – (a – b) = b; third minus second = (a + b) – a = b. The differences are equal, so a – b, a, a + b form an AP with d = b.\nEx 5.2: Q1 (i) a_8 = 7 + 7 × 3 = 28. (ii) 0 = –18 + 9d, d = 2. (iii) –5 = a + 17(–3), a = 46. (iv) 3.6 = –18.9 + (n – 1)2.5, 22.5 = (n – 1)2.5, n = 10. (v) every term is 3.5 since d = 0, so a_105 = 3.5. | Q2 (i) a = 10, d = –3: a_30 = 10 + 29(–3) = –77. Answer (C). (ii) a = –3, d = –1/2 + 3 = 5/2: a_11 = –3 + 10 × 5/2 = 22. Answer (B). | Q3 (i) 2, 14, 26 (d = 12). (ii) a_2 = 13, a_4 = 3 so 2d = –10, d = –5: 18, 13, 8, 3. (iii) 9.5 = 5 + 3d, d = 3/2: 5, 6.5, 8, 9.5 (missing 6.5 and 8). (iv) 6 = –4 + 5d, d = 2: –4, –2, 0, 2, 4, 6. (v) a_2 = 38, a_6 = –22: 4d = –60, d = –15: 53, 38, 23, 8, –7, –22. | Q4 3 + (n – 1)5 = 78, n – 1 = 15, n = 16. The 16th term. | Q5 (i) 7 + (n – 1)6 = 205, n – 1 = 33, n = 34. (ii) d = –5/2: 18 + (n – 1)(–5/2) = –47, (n – 1)(5/2) = 65, n – 1 = 26, n = 27. | Q6 a = 11, d = –3: 11 – 3(n – 1) = –150, 3(n – 1) = 161, n – 1 = 161/3, not a whole number. So –150 is not a term. | Q7 a + 10d = 38, a + 15d = 73. Subtract: 5d = 35, d = 7, a = –32. a_31 = –32 + 30 × 7 = 178. | Q8 a + 2d = 12, a + 49d = 106. Subtract: 47d = 94, d = 2, a = 8. a_29 = 8 + 28 × 2 = 64. | Q9 a + 2d = 4, a + 8d = –8: 6d = –12, d = –2, a = 8. Zero: 8 + (n – 1)(–2) = 0, n = 5. The 5th term. | Q10 a_17 – a_10 = 7d = 7, so d = 1. | Q11 d = 12. a_n = a_54 + 132 means (n – 54)d = 132, n – 54 = 11, n = 65. The 65th term. | Q12 Let the first terms be a and a'. a_100 – a'_100 = (a – a') = 100 (the d parts cancel). So a_1000 – a'_1000 = a – a' = 100 again. | Q13 Three-digit multiples of 7: 105, 112, ..., 994. 994 = 105 + (n – 1)7, n – 1 = 127, n = 128. | Q14 Multiples of 4 between 10 and 250: 12, 16, ..., 248. 248 = 12 + (n – 1)4, n – 1 = 59, n = 60. | Q15 63 + (n – 1)2 = 3 + (n – 1)7, 61 + 2n = 7n – 4, 5n = 65, n = 13. | Q16 a + 2d = 16 and a_7 – a_5 = 2d = 12, so d = 6, a = 4. AP: 4, 10, 16, 22, ... | Q17 Number of terms: 253 = 3 + (n – 1)5, n = 51. The 20th from the end is the (51 – 20 + 1) = 32nd term: 3 + 31 × 5 = 158. | Q18 a_4 + a_8 = 2a + 10d = 24 and a_6 + a_10 = 2a + 14d = 44. Subtract: 4d = 20, d = 5; 2a = 24 – 50, a = –13. AP: –13, –8, –3, ... | Q19 Salary list 5000, 5200, ... 5000 + (n – 1)200 = 7000, n – 1 = 10, n = 11: the 11th year, i.e. 1995 + 10 = 2005. | Q20 5 + (n – 1)1.75 = 20.75, (n – 1)1.75 = 15.75, n – 1 = 9, n = 10. | Q21 P: a_5 of 2, 4, 6, 8, ... = 10 (3). Q: d = –3.2 + 1.2 = –2 (1). R: first term 3 (4). S: a_4 – a_3 = d = –4 (2). So P3, Q1, R4, S2. Answer (B). | Q22 P is true (definition). Q is true: a_p – a_q = (p – q)d. R is true. All true. Answer (C). | Q23 Correct order: a_n = 95 (iii), –1 + (n – 1)4 = 95 (iv), –1 + 4n – 4 = 95 (i), n = 25 (ii). Answer (C). | Q24 2c = b + 2b = 3b (middle term is the average), so b : c = 2 : 3. | Q25 Digits a – d, a, a + d with sum 3a = 15, a = 5. Number = 100(5 – d) + 50 + (5 + d) = 555 – 99d, reversed = 555 + 99d. Original – reversed = –198d = 594, d = –3. Digits 8, 5, 2. Number 852.\nEx 5.3: Q1 (i) a = 2, d = 5, n = 10: S = 5[4 + 45] = 245. (ii) a = –37, d = 4, n = 12: S = 6[–74 + 44] = –180. (iii) a = 0.6, d = 1.1, n = 100: S = 50[1.2 + 108.9] = 5505. (iv) a = 1/15, d = 1/12 – 1/15 = 1/60, n = 11: S = (11/2)[2/15 + 10/60] = (11/2)(18/60) = 33/20. | Q2 (i) a = 7, d = 7/2, last 84: 84 = 7 + (n – 1)7/2, n = 23; S = (23/2)(7 + 84) = 23 × 91/2 = 1046.5. (ii) d = –2, 10 = 34 – 2(n – 1), n = 13; S = (13/2)(34 + 10) = 286. (iii) d = –3, –230 = –5 – 3(n – 1), n = 76; S = 38(–5 – 230) = –8930. | Q3 (i) 50 = 5 + (n – 1)3, n = 16; S = 8(5 + 50) = 440. (ii) 35 = 7 + 12d, d = 7/3; S_13 = (13/2)(7 + 35) = 273. (iii) a + 11 × 3 = 37, a = 4; S_12 = 6(4 + 37) = 246. (iv) a + 2d = 15; S_10 = 5(2a + 9d) = 125 so 2a + 9d = 25. a = 15 – 2d: 30 – 4d + 9d = 25, d = –1, a = 17; a_10 = 17 – 9 = 8. (v) S_9 = (9/2)(2a + 40) = 75, 2a + 40 = 50/3, a = –35/3; a_9 = –35/3 + 40 = 85/3. (vi) (n/2)[4 + 8(n – 1)] = 90, 4n² – 2n = 90, 2n² – n – 45 = 0, (2n + 9)(n – 5) = 0, n = 5; a_5 = 2 + 32 = 34. (vii) (n/2)(8 + 62) = 210, n = 6; 62 = 8 + 5d, d = 54/5. (viii) a = 4 – 2(n – 1) = 6 – 2n; S = (n/2)(a + 4) = n(5 – n) = –14, n² – 5n – 14 = 0, (n – 7)(n + 2) = 0, n = 7 (reject –2); a = –8. (ix) 192 = 4(6 + 7d), 6 + 7d = 48, d = 6. (x) 144 = (9/2)(a + 28), a + 28 = 32, a = 4. | Q4 (n/2)[18 + 8(n – 1)] = 636, n(4n + 5) = 636, 4n² + 5n – 636 = 0, n = (–5 ± 101)/8 = 12 (reject –53/4). 12 terms. | Q5 400 = (n/2)(5 + 45), n = 16; 45 = 5 + 15d, d = 8/3. | Q6 350 = 17 + (n – 1)9, n – 1 = 37, n = 38; S = 19(17 + 350) = 6973. | Q7 a + 21 × 7 = 149, a = 2; S_22 = 11(2 + 149) = 1661. | Q8 d = 18 – 14 = 4, a = 10; S_51 = (51/2)(20 + 200) = 51 × 110 = 5610. | Q9 S_7 = (7/2)(2a + 6d) = 49 gives a + 3d = 7; S_17 = (17/2)(2a + 16d) = 289 gives a + 8d = 17. So d = 2, a = 1. S_n = (n/2)[2 + 2(n – 1)] = n². | Q10 (i) a_n = 3 + 4n: a_(n+1) – a_n = 4 constant, so AP with a = 7, d = 4; S_15 = (15/2)(14 + 56) = 525. (ii) a_n = 9 – 5n: difference –5, a = 4, d = –5; S_15 = (15/2)(8 – 70) = –465. | Q11 S_1 = 4 – 1 = 3 = first term. S_2 = 8 – 4 = 4, so a_2 = 4 – 3 = 1. S_3 = 12 – 9 = 3, a_3 = S_3 – S_2 = –1. S_10 = 40 – 100 = –60, S_9 = 36 – 81 = –45, a_10 = –15. a_n = S_n – S_(n–1) = (4n – n²) – (4(n – 1) – (n – 1)²) = 5 – 2n. | Q12 6, 12, ..., 240: S = (40/2)(6 + 240) = 4920. | Q13 8, 16, ..., 120: S = (15/2)(8 + 120) = 960. | Q14 Odd numbers 1, 3, ..., 49: n = 25, S = (25/2)(1 + 49) = 625. | Q15 a = 200, d = 50, n = 30: S = 15[400 + 29 × 50] = 15 × 1850 = Rs 27750. | Q16 Prizes a, a – 20, ...: (7/2)(2a – 120) = 700, 2a – 120 = 200, a = 160. Prizes Rs 160, 140, 120, 100, 80, 60, 40. | Q17 Trees per class = 3 × class number: 3(1 + 2 + ... + 12) = 3 × 78 = 234 trees. | Q18 Semicircle lengths are π r = π(0.5), π(1.0), ..., π(6.5): an AP with a = 0.5π, d = 0.5π, n = 13. Total = (13/2)(0.5π + 6.5π) = (13/2)(7π) = 45.5 × 22/7 = 143 cm. | Q19 20 + 19 + ... = 200: (n/2)[40 – (n – 1)] = 200, n(41 – n) = 400, n² – 41n + 400 = 0, (n – 16)(n – 25) = 0. n = 25 would give top row 20 – 24 = –4 logs, impossible, so n = 16 rows; top row = 20 – 15 = 5 logs. | Q20 Distances to fetch the potatoes: 2 × 5, 2 × 8, ..., 2 × 32: twice the AP 5, 8, ..., 32 (10 terms, d = 3). Sum = 2 × (10/2)(5 + 32) = 2 × 185 = 370 m. | Q21 S = (n/2)(1 + 11) = 6n = 36, n = 6. Answer (B). | Q22 P (sum of first n natural numbers) = n(n + 1)/2 (3). Q = (n/2){2a + (n – 1)d} (4). R (first n odd numbers) = n² (1). S (first n even numbers) = n(n + 1) (2). So P3, Q4, R1, S2.",
      "sections": [
        {
          "title": "Exercise 5.1",
          "questions": [
            {
              "video": "arithmetic progression class 10 maths",
              "id": "m10en5-51-1",
              "no": 1,
              "text": "In which of the following situations, does the list of numbers involved make an arithmetic progression, and why?",
              "parts": [
                "(i) The taxi fare after each km when the fare is Rs 15 for the first km and Rs 8 for each additional km.",
                "(ii) The amount of air present in a cylinder when a vacuum pump removes 1/4 of the air remaining in the cylinder at a time.",
                "(iii) The cost of digging a well after every metre of digging, when it costs Rs 150 for the first metre and rises by Rs 50 for each subsequent metre.",
                "(iv) The amount of money in the account every year, when Rs 10000 is deposited at compound interest at 8% per annum."
              ]
            },
            {
              "video": "arithmetic progression class 10 maths",
              "id": "m10en5-51-2",
              "no": 2,
              "text": "Write first four terms of the AP, when the first term a and the common difference d are given as follows:",
              "parts": [
                "(i) a = 10, d = 10",
                "(ii) a = –2, d = 0",
                "(iii) a = 4, d = –3",
                "(iv) a = –1, d = 1/2",
                "(v) a = –1.25, d = –0.25"
              ]
            },
            {
              "video": "arithmetic progression class 10 maths",
              "id": "m10en5-51-3",
              "no": 3,
              "text": "For the following APs, write the first term and the common difference:",
              "parts": [
                "(i) 3, 1, –1, –3, …",
                "(ii) –5, –1, 3, 7, …",
                "(iii) 1/3, 5/3, 9/3, 13/3, …",
                "(iv) 0.6, 1.7, 2.8, 3.9, …"
              ]
            },
            {
              "video": "arithmetic progression class 10 maths",
              "id": "m10en5-51-4",
              "no": 4,
              "text": "Which of the following are APs? If they form an AP, find the common difference d and write three more terms.",
              "parts": [
                "(i) 2, 4, 8, 16, …",
                "(ii) 2, 5/2, 3, 7/2, …",
                "(iii) –1.2, –3.2, –5.2, –7.2, …",
                "(iv) –10, –6, –2, 2, …",
                "(v) 3, 3 + √2, 3 + 2√2, 3 + 3√2, …",
                "(vi) 0.2, 0.22, 0.222, 0.2222, …",
                "(vii) 0, –4, –8, –12, …",
                "(viii) –1/2, –1/2, –1/2, –1/2, …",
                "(ix) 1, 3, 9, 27, …",
                "(x) a, 2a, 3a, 4a, …",
                "(xi) a, a², a³, a⁴, …",
                "(xii) √2, √8, √18, √32, …",
                "(xiii) √3, √6, √9, √12, …",
                "(xiv) 1², 3², 5², 7², …",
                "(xv) 1², 5², 7², 73, …"
              ]
            },
            {
              "video": "arithmetic progression class 10 maths",
              "id": "m10en5-51-5",
              "no": 5,
              "text": "Which of the following list of numbers does not form an A.P.?",
              "parts": [
                "(A) (i) 2, 4, 6, 8, 10, …",
                "(B) (ii) 2, 4, 8, 16, …",
                "(C) (iii) 1, –2, –5, –8, …",
                "(D) (iv) 1.8, 2.0, 2.2, 2.4, …"
              ]
            },
            {
              "video": "arithmetic progression class 10 maths",
              "id": "m10en5-51-6",
              "no": 6,
              "text": "Consider the statements P to S. They form jumbled links of common difference in A.P. Choose the option that represents the correct increasing sequence of common difference of the A.P. P: 2, 5/2, 3, 7/2, … ; Q: 1.2, 3.2, 5.2, 7.2, … ; R: 7, 10 1/2, 14, 17 1/2, … ; S: 1/15, 1/12, 1/10, 7/60, …",
              "parts": [
                "A) S, Q, R, P",
                "B) R, P, Q, S",
                "C) S, P, Q, R",
                "D) P, Q, S, R"
              ]
            },
            {
              "video": "arithmetic progression class 10 maths",
              "id": "m10en5-51-7",
              "no": 7,
              "text": "If p, 2p – 1 and 2p + 1 are three consecutive terms of an A.P., the value of p is",
              "parts": [
                "(A) –3",
                "(B) –2",
                "(C) 3",
                "(D) 6"
              ]
            },
            {
              "video": "arithmetic progression class 10 maths",
              "id": "m10en5-51-8",
              "no": 8,
              "text": "Show that a – b, a, a + b form consecutive terms of an A.P."
            }
          ]
        },
        {
          "title": "Exercise 5.2",
          "questions": [
            {
              "video": "nth term of an AP class 10 maths",
              "id": "m10en5-52-1",
              "no": 1,
              "text": "Fill in the blanks in the following table, given that a is the first term, d the common difference and a_n the nth term of the AP: [Table with columns a, d, n, a_n]",
              "parts": [
                "(i) a = 7, d = 3, n = 8, a_n = ?",
                "(ii) a = –18, d = ?, n = 10, a_n = 0",
                "(iii) a = ?, d = –3, n = 18, a_n = –5",
                "(iv) a = –18.9, d = 2.5, n = ?, a_n = 3.6",
                "(v) a = 3.5, d = 0, n = 105, a_n = ?"
              ]
            },
            {
              "video": "nth term of an AP class 10 maths",
              "id": "m10en5-52-2",
              "no": 2,
              "text": "Choose the correct choice in the following and justify:",
              "parts": [
                "(i) 30th term of the AP: 10, 7, 4, …, is (A) 97 (B) 77 (C) –77 (D) –87",
                "(ii) 11th term of the AP: –3, –1/2, 2, …, is (A) 28 (B) 22 (C) –38 (D) –48 1/2"
              ]
            },
            {
              "video": "nth term of an AP class 10 maths",
              "id": "m10en5-52-3",
              "no": 3,
              "text": "In the following APs, find the missing terms in the boxes: [each AP is written with empty boxes for the missing terms]",
              "parts": [
                "(i) 2, □, 26",
                "(ii) □, 13, □, 3",
                "(iii) 5, □, □, 9 1/2",
                "(iv) –4, □, □, □, □, 6",
                "(v) □, 38, □, □, □, –22"
              ]
            },
            {
              "video": "nth term of an AP class 10 maths",
              "id": "m10en5-52-4",
              "no": 4,
              "text": "Which term of the AP: 3, 8, 13, 18, …, is 78?"
            },
            {
              "video": "nth term of an AP class 10 maths",
              "id": "m10en5-52-5",
              "no": 5,
              "text": "Find the number of terms in each of the following APs:",
              "parts": [
                "(i) 7, 13, 19, …, 205",
                "(ii) 18, 15 1/2, 13, …, –47"
              ]
            },
            {
              "video": "nth term of an AP class 10 maths",
              "id": "m10en5-52-6",
              "no": 6,
              "text": "Check whether –150 is a term of the AP: 11, 8, 5, 2, …"
            },
            {
              "video": "nth term of an AP class 10 maths",
              "id": "m10en5-52-7",
              "no": 7,
              "text": "Find the 31st term of an AP whose 11th term is 38 and the 16th term is 73."
            },
            {
              "video": "nth term of an AP class 10 maths",
              "id": "m10en5-52-8",
              "no": 8,
              "text": "An AP consists of 50 terms of which 3rd term is 12 and the last term is 106. Find the 29th term."
            },
            {
              "video": "nth term of an AP class 10 maths",
              "id": "m10en5-52-9",
              "no": 9,
              "text": "If the 3rd and the 9th terms of an AP are 4 and –8 respectively, which term of this AP is zero?"
            },
            {
              "video": "nth term of an AP class 10 maths",
              "id": "m10en5-52-10",
              "no": 10,
              "text": "The 17th term of an AP exceeds its 10th term by 7. Find the common difference."
            },
            {
              "video": "nth term of an AP class 10 maths",
              "id": "m10en5-52-11",
              "no": 11,
              "text": "Which term of the AP: 3, 15, 27, 39, … will be 132 more than its 54th term?"
            },
            {
              "video": "nth term of an AP class 10 maths",
              "id": "m10en5-52-12",
              "no": 12,
              "text": "Two APs have the same common difference. The difference between their 100th terms is 100, what is the difference between their 1000th terms?"
            },
            {
              "video": "nth term of an AP class 10 maths",
              "id": "m10en5-52-13",
              "no": 13,
              "text": "How many three-digit numbers are divisible by 7?"
            },
            {
              "video": "nth term of an AP class 10 maths",
              "id": "m10en5-52-14",
              "no": 14,
              "text": "How many multiples of 4 lie between 10 and 250?"
            },
            {
              "video": "nth term of an AP class 10 maths",
              "id": "m10en5-52-15",
              "no": 15,
              "text": "For what value of n, are the nth terms of two APs: 63, 65, 67, … and 3, 10, 17, … equal?"
            },
            {
              "video": "nth term of an AP class 10 maths",
              "id": "m10en5-52-16",
              "no": 16,
              "text": "Determine the AP whose third term is 16 and the 7th term exceeds the 5th term by 12."
            },
            {
              "video": "nth term of an AP class 10 maths",
              "id": "m10en5-52-17",
              "no": 17,
              "text": "Find the 20th term from the last term of the AP: 3, 8, 13, …, 253."
            },
            {
              "video": "nth term of an AP class 10 maths",
              "id": "m10en5-52-18",
              "no": 18,
              "text": "The sum of the 4th and 8th terms of an AP is 24 and the sum of the 6th and 10th terms is 44. Find the first three terms of the AP."
            },
            {
              "video": "nth term of an AP class 10 maths",
              "id": "m10en5-52-19",
              "no": 19,
              "text": "Chandana started work in 1995 at an annual salary of Rs 5000 and received an increment of Rs 200 each year. In which year did her income reach Rs 7000?"
            },
            {
              "video": "nth term of an AP class 10 maths",
              "id": "m10en5-52-20",
              "no": 20,
              "text": "Ramcharan saved Rs 5 in the first week of a year and then increased his weekly savings by Rs 1.75. If in the nth week, his weekly savings become Rs 20.75, find n."
            },
            {
              "video": "nth term of an AP class 10 maths",
              "id": "m10en5-52-21",
              "no": 21,
              "text": "Match the column. Column I: P) a_5 of the AP 2, 4, 6, 8, … ; Q) Common difference (d) of the AP –1.2, –3.2, –5.2, –7.2, … ; R) First term (a) of the AP 3, 6, 9, 12, … ; S) a_4 – a_3 of the AP 0, –4, –8, –12, … . Column II: 1) –2 ; 2) –4 ; 3) 10 ; 4) 3. Choose the correct match (P, Q, R, S):",
              "parts": [
                "A) 1, 4, 3, 2",
                "B) 3, 1, 4, 2",
                "C) 2, 1, 4, 3",
                "D) 4, 3, 2, 1"
              ]
            },
            {
              "video": "nth term of an AP class 10 maths",
              "id": "m10en5-52-22",
              "no": 22,
              "text": "Which of the following statements is true or false? P) A sequence a1, a2, a3, …, an, … is an AP if a_(n+1) – a_n is independent of n. Q) If a1, a2, a3, a4, …, an, … is an AP with common difference 'd' then a_p – a_q = (p – q)d. R) The nth term a_n of an AP with first term 'a' and common difference 'd' is given by a_n = a + (n – 1)d.",
              "parts": [
                "A) P is false, Q and R are true",
                "B) P and Q are true, R is false",
                "C) All of P, Q and R are true",
                "D) All of P, Q and R are false"
              ]
            },
            {
              "video": "nth term of an AP class 10 maths",
              "id": "m10en5-52-23",
              "no": 23,
              "text": "The steps used to find the total numbers of terms in the AP –1, 3, 7, 11, …, 95 are jumbled below: (i) –1 + 4n – 4 = 95 (ii) n = 25 (iii) a_n = 95 (iv) –1 + (n – 1)4 = 95. Choose the correct option:",
              "parts": [
                "(A) (i) → (iii) → (ii) → (iv)",
                "(B) (iii) → (i) → (ii) → (iv)",
                "(C) (iii) → (iv) → (i) → (ii)",
                "(D) (iii) → (iv) → (ii) → (i)"
              ]
            },
            {
              "video": "nth term of an AP class 10 maths",
              "id": "m10en5-52-24",
              "no": 24,
              "text": "If the first three terms of an AP are b, c and 2b, then find the ratio of b and c."
            },
            {
              "video": "nth term of an AP class 10 maths",
              "id": "m10en5-52-25",
              "no": 25,
              "text": "The digit of a positive number of three digits are in AP and their sum is 15. The number obtained by reversing the digits is 594 less than the original number. Find the number."
            }
          ]
        },
        {
          "title": "Exercise 5.3",
          "questions": [
            {
              "video": "sum of n terms of an AP class 10 maths",
              "id": "m10en5-53-1",
              "no": 1,
              "text": "Find the sum of the following APs:",
              "parts": [
                "(i) 2, 7, 12, …, to 10 terms.",
                "(ii) –37, –33, –29, …, to 12 terms.",
                "(iii) 0.6, 1.7, 2.8, …, to 100 terms.",
                "(iv) 1/15, 1/12, 1/10, …, to 11 terms."
              ]
            },
            {
              "video": "sum of n terms of an AP class 10 maths",
              "id": "m10en5-53-2",
              "no": 2,
              "text": "Find the sums given below:",
              "parts": [
                "(i) 7 + 10 1/2 + 14 + … + 84",
                "(ii) 34 + 32 + 30 + … + 10",
                "(iii) –5 + (–8) + (–11) + … + (–230)"
              ]
            },
            {
              "video": "sum of n terms of an AP class 10 maths",
              "id": "m10en5-53-3",
              "no": 3,
              "text": "In an AP:",
              "parts": [
                "(i) given a = 5, d = 3, a_n = 50, find n and S_n.",
                "(ii) given a = 7, a_13 = 35, find d and S_13.",
                "(iii) given a_12 = 37, d = 3, find a and S_12.",
                "(iv) given a_3 = 15, S_10 = 125, find d and a_10.",
                "(v) given d = 5, S_9 = 75, find a and a_9.",
                "(vi) given a = 2, d = 8, S_n = 90, find n and a_n.",
                "(vii) given a = 8, a_n = 62, S_n = 210, find n and d.",
                "(viii) given a_n = 4, d = 2, S_n = –14, find n and a.",
                "(ix) given a = 3, n = 8, S = 192, find d.",
                "(x) given l = 28, S = 144, and there are total 9 terms. Find a."
              ]
            },
            {
              "video": "sum of n terms of an AP class 10 maths",
              "id": "m10en5-53-4",
              "no": 4,
              "text": "How many terms of the AP: 9, 17, 25, … must be taken to give a sum of 636?"
            },
            {
              "video": "sum of n terms of an AP class 10 maths",
              "id": "m10en5-53-5",
              "no": 5,
              "text": "The first term of an AP is 5, the last term is 45 and the sum is 400. Find the number of terms and the common difference."
            },
            {
              "video": "sum of n terms of an AP class 10 maths",
              "id": "m10en5-53-6",
              "no": 6,
              "text": "The first and the last terms of an AP are 17 and 350 respectively. If the common difference is 9, how many terms are there and what is their sum?"
            },
            {
              "video": "sum of n terms of an AP class 10 maths",
              "id": "m10en5-53-7",
              "no": 7,
              "text": "Find the sum of first 22 terms of an AP in which d = 7 and 22nd term is 149."
            },
            {
              "video": "sum of n terms of an AP class 10 maths",
              "id": "m10en5-53-8",
              "no": 8,
              "text": "Find the sum of first 51 terms of an AP whose second and third terms are 14 and 18 respectively."
            },
            {
              "video": "sum of n terms of an AP class 10 maths",
              "id": "m10en5-53-9",
              "no": 9,
              "text": "If the sum of first 7 terms of an AP is 49 and that of 17 terms is 289, find the sum of first n terms."
            },
            {
              "video": "sum of n terms of an AP class 10 maths",
              "id": "m10en5-53-10",
              "no": 10,
              "text": "Show that a1, a2, …, an, … form an AP where a_n is defined as below. Also find the sum of the first 15 terms in each case.",
              "parts": [
                "(i) a_n = 3 + 4n",
                "(ii) a_n = 9 – 5n"
              ]
            },
            {
              "video": "sum of n terms of an AP class 10 maths",
              "id": "m10en5-53-11",
              "no": 11,
              "text": "If the sum of the first n terms of an AP is 4n – n², what is the first term (that is S_1)? What is the sum of first two terms? What is the second term? Similarly, find the 3rd, the 10th and the nth terms."
            },
            {
              "video": "sum of n terms of an AP class 10 maths",
              "id": "m10en5-53-12",
              "no": 12,
              "text": "Find the sum of the first 40 positive integers divisible by 6."
            },
            {
              "video": "sum of n terms of an AP class 10 maths",
              "id": "m10en5-53-13",
              "no": 13,
              "text": "Find the sum of the first 15 multiples of 8."
            },
            {
              "video": "sum of n terms of an AP class 10 maths",
              "id": "m10en5-53-14",
              "no": 14,
              "text": "Find the sum of the odd numbers between 0 and 50."
            },
            {
              "video": "sum of n terms of an AP class 10 maths",
              "id": "m10en5-53-15",
              "no": 15,
              "text": "A contract on construction job specifies a penalty for delay of completion beyond a certain date as follows: Rs 200 for the first day, Rs 250 for the second day, Rs 300 for the third day, etc., the penalty for each succeeding day being Rs 50 more than for the preceding day. How much money the contractor has to pay as penalty, if he has delayed the work by 30 days?"
            },
            {
              "video": "sum of n terms of an AP class 10 maths",
              "id": "m10en5-53-16",
              "no": 16,
              "text": "A sum of Rs 700 is to be used to give seven cash prizes to students of a school for their overall academic performance. If each prize is Rs 20 less than its preceding prize, find the value of each of the prizes."
            },
            {
              "video": "sum of n terms of an AP class 10 maths",
              "id": "m10en5-53-17",
              "no": 17,
              "text": "In a school, students thought of planting trees in and around the school to reduce air pollution. It was decided that the number of trees, that each section of each class will plant, will be the same as the class, in which they are studying, e.g., a section of Class I will plant 1 tree, a section of Class II will plant 2 trees and so on till Class XII. There are three sections of each class. How many trees will be planted by the students?"
            },
            {
              "video": "sum of n terms of an AP class 10 maths",
              "id": "m10en5-53-18",
              "no": 18,
              "text": "A spiral is made up of successive semicircles, with centres alternately at A and B, starting with centre at A, of radii 0.5 cm, 1.0 cm, 1.5 cm, 2.0 cm, … as shown in Fig. 5.4. What is the total length of such a spiral made up of thirteen consecutive semicircles? (Take π = 22/7) [Fig. 5.4: a spiral of semicircles with centres alternately at A and B. Hint: Length of successive semicircles is l1, l2, l3, l4, … with centres at A, B, A, B, …, respectively.]"
            },
            {
              "video": "sum of n terms of an AP class 10 maths",
              "id": "m10en5-53-19",
              "no": 19,
              "text": "200 logs are stacked in the following manner: 20 logs in the bottom row, 19 in the next row, 18 in the row next to it and so on (see Fig. 5.5). In how many rows are the 200 logs placed and how many logs are in the top row? [Fig. 5.5: logs stacked in rows, each row one log shorter than the row below.]"
            },
            {
              "video": "sum of n terms of an AP class 10 maths",
              "id": "m10en5-53-20",
              "no": 20,
              "text": "In a potato race, a bucket is placed at the starting point, which is 5 m from the first potato, and the other potatoes are placed 3 m apart in a straight line. There are ten potatoes in the line (see Fig. 5.6). [Fig. 5.6: a bucket, then the first potato 5 m away, then potatoes each 3 m apart along a line.] A competitor starts from the bucket, picks up the nearest potato, runs back with it, drops it in the bucket, runs back to pick up the next potato, runs to the bucket to drop it in, and she continues in the same way until all the potatoes are in the bucket. What is the total distance the competitor has to run? [Hint: To pick up the first potato and the second potato, the total distance (in metres) run by a competitor is 2 × 5 + 2 × (5 + 3)]"
            },
            {
              "video": "sum of n terms of an AP class 10 maths",
              "id": "m10en5-53-21",
              "no": 21,
              "text": "The first and the last terms of an AP are 1 and 11 respectively. If the sum of its terms is 36, then the number of terms will be",
              "parts": [
                "(A) 5",
                "(B) 6",
                "(C) 7",
                "(D) 8"
              ]
            },
            {
              "video": "sum of n terms of an AP class 10 maths",
              "id": "m10en5-53-22",
              "no": 22,
              "text": "Match the column. Column I: P) The sum of first n natural number is ; Q) With first term 'a', common difference 'd' the sum upto n terms of the AP is ; R) The sum of first n odd natural number is ; S) The sum of first n even natural number is. Column II: 1) n² ; 2) n(n + 1) ; 3) n(n + 1)/2 ; 4) (n/2){2a + (n – 1)d}. Match P, Q, R, S with the items of Column II."
            }
          ]
        }
      ]
    },
    {
      "no": 6,
      "title": "Triangles",
      "kind": "Geometry",
      "context": "Chapter 6: Triangles (Class 10 Mathematics, SEBA, English medium). This chapter has only Exercises 6.1, 6.2 and 6.3 (no in-text question boxes). Answer in simple English and show every step. Where a question refers to a figure, the figure is described in square brackets; the textbook figure is the final reference.\nSimilar figures: Two figures with the same shape but not necessarily the same size are similar; all congruent figures are similar but similar figures need not be congruent. Two polygons with the same number of sides are similar if corresponding angles are equal AND corresponding sides are in the same ratio. Both conditions are needed (a square and a rhombus have proportional sides but unequal angles). All circles are similar, all squares are similar, all equilateral triangles are similar.\nBasic Proportionality Theorem (Thales): Theorem 6.1: a line drawn parallel to one side of a triangle, cutting the other two sides, divides them in the same ratio. Theorem 6.2 (converse): if a line divides two sides of a triangle in the same ratio, it is parallel to the third side. Uses: the line through the mid-point of one side parallel to another bisects the third side; the mid-point theorem; the trapezium diagonal result AO/BO = CO/DO.\nCriteria for similarity of triangles: AAA (or AA): two equal angles make the triangles similar. SSS: all three pairs of sides in the same ratio. SAS: one angle equal and the sides including it in the same ratio. RHS note: in right triangles, the hypotenuse and one side proportional also gives similarity. Write the similarity in the correct vertex order, since the order shows which vertices correspond.\nUseful results and tips: Corresponding sides of similar triangles are proportional, and medians of similar triangles are in the same ratio as the sides (AB/PQ = AD/PM). If angle ADC = angle BAC (common angle C), then CA squared = CB x CD. Shadow problems: objects and their shadows at the same time form similar triangles, so heights are proportional to shadow lengths. In proofs, first state which two criteria angles or sides you use, then name the similarity, then write the proportional sides.\nAnswer key. Ex 6.1: Q1 (i) similar (ii) similar (iii) equilateral (iv) (a) equal (b) proportional | Q2 (i) Similar: two circles of different radii; two squares of different side lengths (also any two equilateral triangles, or two maps of the same place on different scales). (ii) Non-similar: a square and a rectangle that is not a square; a triangle and a quadrilateral (also an equilateral triangle and a right-angled triangle). | Q3 Not similar. The corresponding sides are proportional (3 : 1.5 = 2 : 1), but the corresponding angles are not equal: every angle of the square is 90 degrees, while the angles of PQRS are not 90 degrees. Both conditions are needed for similarity. | Q4 (C). Any two regular pentagons are similar, because all their angles are equal (108 degrees each) and their sides are in the same ratio. Two rhombuses, two right triangles or two isosceles triangles need not be similar. | Q5 (A). Statement (i) is the SSS congruence criterion, which is correct. Statement (ii) is false: equal angles only make triangles similar (AAA), not congruent.\nEx 6.2: Q1 By the Basic Proportionality Theorem, AD/DB = AE/EC. (i) 1.5/3 = 1/EC, so EC = 3/1.5 = 2 cm. (ii) AD/7.2 = 1.8/5.4, so AD = 7.2 x 1.8 / 5.4 = 2.4 cm. | Q2 Check whether PE/EQ = PF/FR (converse of the theorem). (i) PE/EQ = 3.9/3 = 1.3 and PF/FR = 3.6/2.4 = 1.5. Not equal, so EF is not parallel to QR. (ii) PE/QE = 4/4.5 = 8/9 and PF/RF = 8/9. Equal, so EF ∥ QR. (iii) EQ = 1.28 - 0.18 = 1.10 and FR = 2.56 - 0.36 = 2.20. PE/EQ = 0.18/1.10 = 9/55 and PF/FR = 0.36/2.20 = 9/55. Equal, so EF ∥ QR. | Q3 In triangle ABC, LM ∥ CB, so AM/AB = AL/AC (Theorem 6.1) ...(1). In triangle ADC, LN ∥ CD, so AN/AD = AL/AC ...(2). From (1) and (2), AM/AB = AN/AD. | Q4 In triangle BAC (with DE ∥ AC): BD/DA = BE/EC ...(1). In triangle BAE (with DF ∥ AE): BD/DA = BF/FE ...(2). From (1) and (2), BF/FE = BE/EC. | Q5 In triangle POQ, DE ∥ OQ, so PE/EQ = PD/DO ...(1). In triangle POR, DF ∥ OR, so PF/FR = PD/DO ...(2). From (1) and (2), PE/EQ = PF/FR. By the converse of Theorem 6.1 (Theorem 6.2), EF ∥ QR. | Q6 In triangle OPQ, AB ∥ PQ, so OA/AP = OB/BQ ...(1). In triangle OPR, AC ∥ PR, so OA/AP = OC/CR ...(2). From (1) and (2), OB/BQ = OC/CR. In triangle OQR, by the converse of Theorem 6.1, BC ∥ QR. | Q7 In triangle ABC let D be the mid-point of AB, and let the line through D parallel to BC meet AC at E. By Theorem 6.1, AD/DB = AE/EC. Since AD = DB, AD/DB = 1, so AE/EC = 1, which gives AE = EC. So E is the mid-point of AC, i.e. the line bisects the third side. | Q8 In triangle ABC let D and E be the mid-points of AB and AC. Then AD/DB = 1 and AE/EC = 1, so AD/DB = AE/EC. By Theorem 6.2 (converse of the Basic Proportionality Theorem), DE ∥ BC. | Q9 Through O draw OE ∥ AB, meeting AD at E. Since AB ∥ DC, OE ∥ DC also. In triangle ADC, OE ∥ DC, so AE/ED = AO/OC ...(1). In triangle ABD, OE ∥ AB, so DE/EA = DO/OB, i.e. AE/ED = BO/OD ...(2). From (1) and (2), AO/OC = BO/OD, which gives AO/BO = CO/DO. | Q10 Given AO/BO = CO/DO, so AO/CO = BO/DO ...(1). Through O draw OE ∥ AB, meeting AD at E. In triangle DAB, OE ∥ AB, so DE/EA = DO/OB ...(2). From (1) and (2), DE/EA = CO/AO, so AE/ED = AO/OC. In triangle ADC this means EO ∥ DC (converse of Theorem 6.1). Now OE ∥ AB and OE ∥ DC, so AB ∥ DC. Hence ABCD is a trapezium. | Q11 (A). By the Basic Proportionality Theorem AD/DB = AE/EC; adding 1 to both sides gives AB/DB = AC/EC, so AD/AB = AE/AC. Both A and R are true and R is the correct explanation. | Q12 (D). Lines l, m, n are parallel, so the transversal PC is cut in the same ratio as the transversal AC: PQ/QR = PO/OC, so (i) is true; and PQ/QR = AB/BC, so (iii) is true. (ii) is false because PO and OB are not parts of one transversal cut by the parallels. | Q13 (C). DE ∥ BC, so AD/BD = AE/CE, i.e. x/(x−2) = (x+2)/(x−1). Cross-multiplying: x(x−1) = (x+2)(x−2), so x² − x = x² − 4 and x = 4.\nEx 6.3: Q1 (i) Similar by AAA (AA) criterion: triangle ABC ~ triangle PQR. (ii) AB/QR = 2/4, BC/RP = 2.5/5, CA/PQ = 3/6, all equal 1/2. Similar by SSS: triangle ABC ~ triangle QRP. (iii) MP/DE = 1/2 and LP/DF = 1/2 but LM/EF = 2.7/5 which is not 1/2. Sides are not proportional, so not similar. (iv) NM/PQ = 2.5/5 = 1/2, ML/QR = 5/10 = 1/2 and angle M = angle Q = 70 degrees. Similar by SAS: triangle NML ~ triangle PQR. (v) The 80 degree angle in triangle ABC is between AB and AC, but the given sides AB and BC do not include it, so SAS cannot be used. Not enough information, so not similar. (vi) In triangle DEF, F = 180 - 70 - 80 = 30 degrees; in triangle PQR, P = 180 - 80 - 30 = 70 degrees. Similar by AA: triangle DEF ~ triangle PQR. | Q2 D, O, B are in a straight line, so angle DOC + angle BOC = 180 degrees, giving angle DOC = 180 - 125 = 55 degrees. In triangle ODC, angle DCO = 180 - 70 - 55 = 55 degrees. Since triangle ODC ~ triangle OBA, angle OAB = angle OCD = 55 degrees. | Q3 In triangles AOB and COD: angle AOB = angle COD (vertically opposite angles); angle OAB = angle OCD (alternate angles, AB ∥ DC, transversal AC). So triangle AOB ~ triangle COD by AA. Therefore OA/OC = OB/OD. | Q4 Since angle 1 = angle 2, in triangle PQR the sides opposite them are equal: PR = PQ. Given QR/QS = QT/PR = QT/PQ, so QS/QR = PQ/QT. In triangles PQS and TQR, angle PQS = angle TQR (common angle Q) and QS/QR = PQ/QT. By SAS, triangle PQS ~ triangle TQR. | Q5 In triangles RPQ and RTS: angle RPQ = angle RTS (given) and angle R is common. By AA similarity, triangle RPQ ~ triangle RTS. | Q6 Since triangle ABE is congruent to triangle ACD, AB = AC and AE = AD (CPCT). So AD/AB = AE/AC. In triangles ADE and ABC, angle A is common and AD/AB = AE/AC. By SAS, triangle ADE ~ triangle ABC. | Q7 (i) In triangles AEP and CDP: angle AEP = angle CDP = 90 degrees and angle APE = angle CPD (vertically opposite). By AA, triangle AEP ~ triangle CDP. (ii) In triangles ABD and CBE: angle ADB = angle CEB = 90 degrees and angle B is common. By AA, triangle ABD ~ triangle CBE. (iii) In triangles AEP and ADB: angle AEP = angle ADB = 90 degrees and angle PAE = angle DAB (common). By AA, triangle AEP ~ triangle ADB. (iv) In triangles PDC and BEC: angle PDC = angle BEC = 90 degrees and angle C is common. By AA, triangle PDC ~ triangle BEC. | Q8 In triangles ABE and CFB: angle A = angle C (opposite angles of a parallelogram). Since AE ∥ BC (AD ∥ BC), angle AEB = angle CBF (alternate angles, transversal BE). By AA, triangle ABE ~ triangle CFB. | Q9 (i) In triangles ABC and AMP: angle ABC = angle AMP = 90 degrees and angle A is common. By AA, triangle ABC ~ triangle AMP. (ii) Corresponding sides of similar triangles are proportional, so CA/PA = BC/MP. | Q10 Since triangle ABC ~ triangle FEG: angle A = angle F, angle B = angle E, angle ACB = angle FGE. CD and GH bisect these equal angles, so angle ACD = angle DCB = angle FGH = angle HGE. (ii) In triangles DCB and HGE: angle B = angle E and angle DCB = angle HGE. By AA, triangle DCB ~ triangle HGE. (iii) In triangles DCA and HGF: angle A = angle F and angle DCA = angle HGF. By AA, triangle DCA ~ triangle HGF. (i) From (iii), corresponding sides are proportional: CD/GH = CA/GF. | Q11 Since AB = AC, angle ABD = angle ACB (angles opposite equal sides). Also angle ECF = angle ACB (E lies on CB produced). So angle ABD = angle ECF. In triangles ABD and ECF: angle ABD = angle ECF and angle ADB = angle EFC = 90 degrees. By AA, triangle ABD ~ triangle ECF. | Q12 Given AB/PQ = BC/QR = AD/PM. D and M are mid-points, so BD = BC/2 and QM = QR/2. Therefore BC/QR = BD/QM, so AB/PQ = BD/QM = AD/PM. By SSS, triangle ABD ~ triangle PQM, so angle B = angle Q. Now in triangles ABC and PQR: AB/PQ = BC/QR and angle B = angle Q. By SAS, triangle ABC ~ triangle PQR. | Q13 In triangles ADC and BAC: angle ADC = angle BAC (given) and angle C is common. By AA, triangle ADC ~ triangle BAC. So CA/CB = CD/CA, which gives CA squared = CB x CD. | Q14 Given AB/PQ = AC/PR = AD/PM. Produce AD to E so that AD = DE, and join BE and CE. The diagonals of ABEC bisect each other, so ABEC is a parallelogram: BE = AC and CE = AB. Similarly produce PM to N so that PM = MN and join QN and RN; PQNR is a parallelogram with QN = PR and RN = PQ. Then AB/PQ = BE/QN = AE/PN (because AC/PR = BE/QN and AE/PN = 2AD/2PM = AD/PM). By SSS, triangle ABE ~ triangle PQN, so angle BAE = angle QPN ...(1). In the same way triangle AEC ~ triangle PNR, so angle CAE = angle RPN ...(2). Adding (1) and (2): angle BAC = angle QPR. Now AB/PQ = AC/PR and angle A = angle P, so by SAS, triangle ABC ~ triangle PQR. | Q15 At the same time the sun's rays make the same angle, so the triangles formed by the pole and its shadow and by the tower and its shadow are similar (AA). So height of tower / 28 = 6 / 4. Height = 28 x 6 / 4 = 42 m. | Q16 Since triangle ABC ~ triangle PQR: AB/PQ = BC/QR and angle B = angle Q. D and M are mid-points, so BD = BC/2 and QM = QR/2, hence BC/QR = BD/QM. So AB/PQ = BD/QM. In triangles ABD and PQM: angle B = angle Q and AB/PQ = BD/QM. By SAS, triangle ABD ~ triangle PQM. Therefore AB/PQ = AD/PM. | Q17 (A). In triangles RSQ and RTP, angle R is common and angle RQS = angle RPT, so the two triangles are similar by AA, which is the AAA similarity criterion. | Q18 (A). Congruent triangles have the same shape and size, so they are similar; R states exactly this and explains A. | Q19 (C). From AB/PQ = AC/PR (hypotenuse and one side proportional) the right triangles are similar, so angle B = angle Q: A is true. R is false because this is the RHS similarity criterion, not SAS. | Q20 (C): P4, Q1, R2, S3. ABC ~ DEF gives A = D; ABC ~ EFD gives C = D; ABC ~ FDE gives A = F; ABC ~ DFE gives B = F. | Q21 (i) (C) 3 cm, since A′B′ = 2 × 1.5. (ii) (D) 17 cm, since the perimeter of ABCD = 1.5 + 2.5 + 2.4 + 2.1 = 8.5 cm and the shadow is twice as big. (iii) (B) 100°, since similar figures have equal angles. (iv) (C) 175°, since A′ + C′ = 105° + 70°.",
      "sections": [
        {
          "title": "Exercise 6.1",
          "questions": [
            {
              "video": "similarity of triangles class 10 maths",
              "id": "m10en6-61-1",
              "no": 1,
              "text": "Fill in the blanks using the correct word given in brackets: (i) All circles are ____. (congruent, similar) (ii) All squares are ____. (similar, congruent) (iii) All ____ triangles are similar. (isosceles, equilateral) (iv) Two polygons of the same number of sides are similar, if (a) their corresponding angles are ____ and (b) their corresponding sides are ____. (equal, proportional)"
            },
            {
              "video": "similarity of triangles class 10 maths",
              "id": "m10en6-61-2",
              "no": 2,
              "text": "Give two different examples of pair of (i) similar figures (ii) non-similar figures."
            },
            {
              "video": "similarity of triangles class 10 maths",
              "id": "m10en6-61-3",
              "no": 3,
              "text": "State whether the following quadrilaterals are similar or not.\n[Fig. 6.8: quadrilateral PQRS is a rhombus-like parallelogram with all sides 1.5 cm (angles not right angles); ABCD is a square with all sides 3 cm.]"
            },
            {
              "video": "similarity of triangles class 10 maths",
              "id": "m10en6-61-4",
              "no": 4,
              "text": "Which of the following are definitely similar to each other?\n(A) Any two rhombuses (B) Any two right angled triangles (C) Any two regular pentagons (D) Any two isosceles triangles"
            },
            {
              "video": "similarity of triangles class 10 maths",
              "id": "m10en6-61-5",
              "no": 5,
              "text": "Consider the following statements:\nStatement (i): If three sides of a triangle are equal to three sides of another triangle, then the triangles are congruent.\nStatement (ii): If three angles of a triangle are respectively equal to three angles of another triangle, then the two triangles are congruent.\nChoose the correct option:\nA) (i) is correct, (ii) is false B) Both (i) and (ii) are false C) Both (i) and (ii) are correct D) (i) is false, (ii) is correct"
            }
          ]
        },
        {
          "title": "Exercise 6.2",
          "questions": [
            {
              "video": "similarity of triangles class 10 maths",
              "id": "m10en6-62-1",
              "no": 1,
              "text": "In Fig. 6.17 (i) and (ii), DE ∥ BC. Find EC in (i) and AD in (ii).\n[Fig. 6.17 (i): AD = 1.5 cm, DB = 3 cm, AE = 1 cm, EC = ?. Fig. 6.17 (ii): DB = 7.2 cm, AE = 1.8 cm, EC = 5.4 cm, AD = ?.]"
            },
            {
              "video": "similarity of triangles class 10 maths",
              "id": "m10en6-62-2",
              "no": 2,
              "text": "E and F are points on the sides PQ and PR respectively of a triangle PQR. For each of the following cases, state whether EF ∥ QR: (i) PE = 3.9 cm, EQ = 3 cm, PF = 3.6 cm and FR = 2.4 cm (ii) PE = 4 cm, QE = 4.5 cm, PF = 8 cm and RF = 9 cm (iii) PQ = 1.28 cm, PR = 2.56 cm, PE = 0.18 cm and PF = 0.36 cm"
            },
            {
              "video": "similarity of triangles class 10 maths",
              "id": "m10en6-62-3",
              "no": 3,
              "text": "In Fig. 6.18, if LM ∥ CB and LN ∥ CD, prove that AM/AB = AN/AD.\n[Fig. 6.18: ABCD is a quadrilateral with diagonal AC. L is on AC, M is on AB, N is on AD.]"
            },
            {
              "video": "similarity of triangles class 10 maths",
              "id": "m10en6-62-4",
              "no": 4,
              "text": "In Fig. 6.19, DE ∥ AC and DF ∥ AE. Prove that BF/FE = BE/EC.\n[Fig. 6.19: triangle ABC with D on AB, E on BC, F on BE. DE is drawn parallel to AC and DF parallel to AE.]"
            },
            {
              "video": "similarity of triangles class 10 maths",
              "id": "m10en6-62-5",
              "no": 5,
              "text": "In Fig. 6.20, DE ∥ OQ and DF ∥ OR. Show that EF ∥ QR.\n[Fig. 6.20: triangle PQR with a point O inside near the base; D is on PO, E is on PQ, F is on PR.]"
            },
            {
              "video": "similarity of triangles class 10 maths",
              "id": "m10en6-62-6",
              "no": 6,
              "text": "In Fig. 6.21, A, B and C are points on OP, OQ and OR respectively such that AB ∥ PQ and AC ∥ PR. Show that BC ∥ QR.\n[Fig. 6.21: O is a point and OP, OQ, OR are three lines from it; A, B, C lie on OP, OQ, OR.]"
            },
            {
              "video": "similarity of triangles class 10 maths",
              "id": "m10en6-62-7",
              "no": 7,
              "text": "Using Theorem 6.1, prove that a line drawn through the mid-point of one side of a triangle parallel to another side bisects the third side."
            },
            {
              "video": "similarity of triangles class 10 maths",
              "id": "m10en6-62-8",
              "no": 8,
              "text": "Using Theorem 6.2, prove that the line joining the mid-points of any two sides of a triangle is parallel to the third side."
            },
            {
              "video": "similarity of triangles class 10 maths",
              "id": "m10en6-62-9",
              "no": 9,
              "text": "ABCD is a trapezium in which AB ∥ DC and its diagonals intersect each other at the point O. Show that AO/BO = CO/DO."
            },
            {
              "video": "similarity of triangles class 10 maths",
              "id": "m10en6-62-10",
              "no": 10,
              "text": "The diagonals of a quadrilateral ABCD intersect each other at the point O such that AO/BO = CO/DO. Show that ABCD is a trapezium."
            },
            {
              "video": "similarity of triangles class 10 maths",
              "id": "m10en6-62-11",
              "no": 11,
              "text": "Assertion (A): If in triangle ABC, D and E are two points on the sides AB and AC respectively such that DE ∥ BC, then AD/AB = AE/AC.\nReason (R): If a line is drawn parallel to one side of a triangle intersecting the two other sides, then it divides the two sides in the same ratio.\n(A) Both (A) and (R) are true and (R) is the correct explanation of A\n(B) Both (A) and (R) are true and (R) is not the correct explanation of A\n(C) A is true but R is false\n(D) A is false but R is true"
            },
            {
              "video": "similarity of triangles class 10 maths",
              "id": "m10en6-62-12",
              "no": 12,
              "text": "Given three statements from the adjacent figure where l ∥ m ∥ n (Fig. 6.24):\n(i) PQ/QR = PO/OC (ii) PO/OB = BC/AB (iii) PQ/QR = AB/BC\nWhich one of the following is true?\nA) Only (i) is true B) (i) and (ii) are true C) Only (iii) is true D) (i) and (iii) are true\n[Fig. 6.24: three parallel lines l, m, n (top to bottom). One transversal meets them at P, Q, R and another at A, B, C. The line PC cuts m at O.]"
            },
            {
              "video": "similarity of triangles class 10 maths",
              "id": "m10en6-62-13",
              "no": 13,
              "text": "In a triangle ABC, D and E are two points on the sides AB and AC respectively such that DE ∥ BC. If AD = x, AE = (x + 2), BD = (x − 2) and CE = (x − 1), the value of x is\n(A) 2 (B) 3 (C) 4 (D) 5"
            }
          ]
        },
        {
          "title": "Exercise 6.3",
          "questions": [
            {
              "video": "similarity of triangles class 10 maths",
              "id": "m10en6-63-1",
              "no": 1,
              "text": "State which pairs of triangles in Fig. 6.34 are similar. Write the similarity criterion used by you for answering the question and also write the pairs of similar triangles in the symbolic form.\n[Fig. 6.34: (i) triangle ABC with A = 60, B = 80, C = 40 degrees; triangle PQR with P = 60, Q = 80, R = 40. (ii) ABC with AB = 2, BC = 2.5, CA = 3; PQR with QR = 4, RP = 5, PQ = 6. (iii) LMP with LM = 2.7, MP = 2, LP = 3; DEF with DE = 4, EF = 5, DF = 6. (iv) MNL with MN = 2.5, ML = 5, angle M = 70; PQR with QP = 5, QR = 10, angle Q = 70. (v) ABC with AB = 2.5, BC = 3, angle A = 80; DEF with DF = 5, EF = 6, angle F = 80. (vi) DEF with D = 70, E = 80; PQR with Q = 80, R = 30.]"
            },
            {
              "video": "similarity of triangles class 10 maths",
              "id": "m10en6-63-2",
              "no": 2,
              "text": "In Fig. 6.35, triangle ODC ~ triangle OBA, angle BOC = 125 degrees and angle CDO = 70 degrees. Find angle DOC, angle DCO and angle OAB.\n[Fig. 6.35: AB and DC are two parallel-looking lines; the lines AC and BD cross at O. Angle CDO = 70 degrees and angle BOC = 125 degrees.]"
            },
            {
              "video": "similarity of triangles class 10 maths",
              "id": "m10en6-63-3",
              "no": 3,
              "text": "Diagonals AC and BD of a trapezium ABCD with AB ∥ DC intersect each other at the point O. Using a similarity criterion for two triangles, show that OA/OC = OB/OD."
            },
            {
              "video": "similarity of triangles class 10 maths",
              "id": "m10en6-63-4",
              "no": 4,
              "text": "In Fig. 6.36, QR/QS = QT/PR and angle 1 = angle 2. Show that triangle PQS ~ triangle TQR.\n[Fig. 6.36: triangle PQR with S on QR; T is on the extension of QP beyond P. Angle 1 is angle PQR (at Q) and angle 2 is angle PRQ (at R).]"
            },
            {
              "video": "similarity of triangles class 10 maths",
              "id": "m10en6-63-5",
              "no": 5,
              "text": "S and T are points on sides PR and QR of triangle PQR such that angle P = angle RTS. Show that triangle RPQ ~ triangle RTS."
            },
            {
              "video": "similarity of triangles class 10 maths",
              "id": "m10en6-63-6",
              "no": 6,
              "text": "In Fig. 6.37, if triangle ABE is congruent to triangle ACD, show that triangle ADE ~ triangle ABC.\n[Fig. 6.37: triangle ABC with D on AB and E on AC, and lines BE and CD drawn.]"
            },
            {
              "video": "similarity of triangles class 10 maths",
              "id": "m10en6-63-7",
              "no": 7,
              "text": "In Fig. 6.38, altitudes AD and CE of triangle ABC intersect each other at the point P. Show that: (i) triangle AEP ~ triangle CDP (ii) triangle ABD ~ triangle CBE (iii) triangle AEP ~ triangle ADB (iv) triangle PDC ~ triangle BEC\n[Fig. 6.38: triangle ABC; AD is perpendicular to BC (D on BC) and CE is perpendicular to AB (E on AB); they meet at P.]"
            },
            {
              "video": "similarity of triangles class 10 maths",
              "id": "m10en6-63-8",
              "no": 8,
              "text": "E is a point on the side AD produced of a parallelogram ABCD and BE intersects CD at F. Show that triangle ABE ~ triangle CFB."
            },
            {
              "video": "similarity of triangles class 10 maths",
              "id": "m10en6-63-9",
              "no": 9,
              "text": "In Fig. 6.39, ABC and AMP are two right triangles, right angled at B and M respectively. Prove that: (i) triangle ABC ~ triangle AMP (ii) CA/PA = BC/MP\n[Fig. 6.39: A and P are on a horizontal line with B between them; BC is perpendicular to AP; M lies on AC and PM is perpendicular to AC.]"
            },
            {
              "video": "similarity of triangles class 10 maths",
              "id": "m10en6-63-10",
              "no": 10,
              "text": "CD and GH are respectively the bisectors of angle ACB and angle EGF such that D and H lie on sides AB and FE of triangle ABC and triangle EFG respectively. If triangle ABC ~ triangle FEG, show that: (i) CD/GH = AC/FG (ii) triangle DCB ~ triangle HGE (iii) triangle DCA ~ triangle HGF"
            },
            {
              "video": "similarity of triangles class 10 maths",
              "id": "m10en6-63-11",
              "no": 11,
              "text": "In Fig. 6.40, E is a point on side CB produced of an isosceles triangle ABC with AB = AC. If AD ⊥ BC and EF ⊥ AC, prove that triangle ABD ~ triangle ECF.\n[Fig. 6.40: isosceles triangle ABC (AB = AC); D is on BC with AD perpendicular to BC; E is on the extension of CB beyond B; EF is perpendicular to AC, F on AC.]"
            },
            {
              "video": "similarity of triangles class 10 maths",
              "id": "m10en6-63-12",
              "no": 12,
              "text": "Sides AB and BC and median AD of a triangle ABC are respectively proportional to sides PQ and QR and median PM of triangle PQR (see Fig. 6.41). Show that triangle ABC ~ triangle PQR."
            },
            {
              "video": "similarity of triangles class 10 maths",
              "id": "m10en6-63-13",
              "no": 13,
              "text": "D is a point on the side BC of a triangle ABC such that angle ADC = angle BAC. Show that CA squared = CB x CD."
            },
            {
              "video": "similarity of triangles class 10 maths",
              "id": "m10en6-63-14",
              "no": 14,
              "text": "Sides AB and AC and median AD of a triangle ABC are respectively proportional to sides PQ and PR and median PM of another triangle PQR. Show that triangle ABC ~ triangle PQR."
            },
            {
              "video": "similarity of triangles class 10 maths",
              "id": "m10en6-63-15",
              "no": 15,
              "text": "A vertical pole of length 6 m casts a shadow 4 m long on the ground and at the same time a tower casts a shadow 28 m long. Find the height of the tower."
            },
            {
              "video": "similarity of triangles class 10 maths",
              "id": "m10en6-63-16",
              "no": 16,
              "text": "If AD and PM are medians of triangles ABC and PQR, respectively, where triangle ABC ~ triangle PQR, prove that AB/PQ = AD/PM."
            },
            {
              "video": "similarity of triangles class 10 maths",
              "id": "m10en6-63-17",
              "no": 17,
              "text": "In the following figure, Q is a point on PR and S is a point on TR. QS is drawn and ∠RPT = ∠RQS (Fig. 6.45). Which of the following criteria can be used to prove ΔRSQ is similar to ΔRTP?\n(A) AAA similarity criterion (B) SAS similarity criterion (C) SSS similarity criterion (D) RHS similarity criterion\n[Fig. 6.45: triangle PTR with Q on PR and S on TR; QS is drawn.]"
            },
            {
              "video": "similarity of triangles class 10 maths",
              "id": "m10en6-63-18",
              "no": 18,
              "text": "Assertion (A): If ΔABC and ΔPQR are congruent triangles, then they are also similar triangles.\nReason (R): All congruent triangles are similar but similar triangles are not necessarily congruent.\n(A) Both A and R are true and R is the correct explanation of A.\n(B) Both A and R are true but R is not the correct explanation of A\n(C) A is true but R is false\n(D) A is false but R is true."
            },
            {
              "video": "similarity of triangles class 10 maths",
              "id": "m10en6-63-19",
              "no": 19,
              "text": "Assertion (A): If ΔABC and ΔPQR are right triangles, right angled at C and R respectively such that AB/PQ = AC/PR, then ∠B = ∠Q.\nReason (R): In two right triangles if hypotenuse and one side of the triangle are proportional to the hypotenuse and one side of the other triangle, then the two triangles are similar by S-A-S similarity criterion.\nA) Both A and R are true and R is the correct explanation of A.\nB) Both A and R are true but R is not the correct explanation of A.\nC) A is true but R is false.\nD) A is false but R is true."
            },
            {
              "video": "similarity of triangles class 10 maths",
              "id": "m10en6-63-20",
              "no": 20,
              "text": "Match the columns.\nColumn I: P) ΔABC ~ ΔDEF  Q) ΔABC ~ ΔEFD  R) ΔABC ~ ΔFDE  S) ΔABC ~ ΔDFE\nColumn II: 1. ∠C = ∠D  2. ∠A = ∠F  3. ∠B = ∠F  4. ∠D = ∠A\nChoose the correct option (P, Q, R, S):\nA) 3, 1, 4, 2  B) 1, 2, 3, 4  C) 4, 1, 2, 3  D) 2, 4, 1, 3"
            },
            {
              "video": "similarity of triangles class 10 maths",
              "id": "m10en6-63-21",
              "no": 21,
              "text": "A bulb is fixed at a point O on the ceiling of a room. A large table is placed just below the bulb as shown in the figure. A cardboard in the form of quadrilateral ABCD is cut and is fixed horizontally between the bulb and the table. When the bulb is switched on, shadow A′B′C′D′ of cardboard ABCD is formed on the top of the table such that the quadrilateral A′B′C′D′ is an enlargement of quadrilateral ABCD with scale factor 1 : 2. If AB = 1.5 cm, BC = 2.5 cm, CD = 2.4 cm, AD = 2.1 cm, ∠A = 105°, ∠B = 100°, ∠C = 70° and ∠D = 85°, answer the following questions. (Fig. 6.46)\n(i) The length of side A′B′ of quadrilateral A′B′C′D′ is: (A) 1.5 cm (B) 2.5 cm (C) 3 cm (D) 5 cm\n(ii) Perimeter of the quadrilateral A′B′C′D′ is: (A) 8.5 cm (B) 5 cm (C) 10 cm (D) 17 cm\n(iii) The measurement of ∠B′ is: (A) 105° (B) 100° (C) 80° (D) 70°\n(iv) The sum of the angles ∠A′ and ∠C′ of quadrilateral A′B′C′D′ is: (A) 205° (B) 185° (C) 175° (D) 155°\n[Fig. 6.46: the bulb O at the top; the cardboard ABCD lies between the bulb and the table, and its larger shadow A′B′C′D′ lies on the table below it.]"
            }
          ]
        }
      ]
    },
    {
      "no": 7,
      "title": "Coordinate Geometry",
      "kind": "Geometry",
      "context": "Chapter 7: Coordinate Geometry (Class 10 Mathematics, SEBA, English medium). This chapter has only Exercises 7.1 and 7.2 (no Exercise 7.3 or 7.4; the area of a triangle is not in the exercises). Answer in simple English and show every step. Where a question refers to a figure, the figure is described in square brackets; the textbook figure is the final reference.\nBasics: the x-coordinate (abscissa) is the distance from the y-axis, the y-coordinate (ordinate) is the distance from the x-axis. A point on the x-axis is (x, 0); a point on the y-axis is (0, y). The distance of P(x, y) from the origin is √(x² + y²). The graph of ax + by + c = 0 is a straight line; y = k is parallel to the x-axis, x = k is parallel to the y-axis, y = mx passes through the origin.\nDistance formula: the distance between P(x₁, y₁) and Q(x₂, y₂) is PQ = √((x₂ − x₁)² + (y₂ − y₁)²). It comes from the Pythagoras theorem and distance is never negative. To show collinear points A, B, C: the largest of AB, BC, CA equals the sum of the other two (or the area is zero). Triangle types: three equal sides equilateral, two equal isosceles, a² + b² = c² right-angled. Quadrilaterals: all sides equal and diagonals equal is a square; all sides equal and diagonals unequal is a rhombus; opposite sides equal and diagonals equal is a rectangle; opposite sides equal and diagonals unequal is a parallelogram.\nEquidistant points: if P(x, y) is equidistant from A and B, write PA² = PB² (squares avoid roots) and simplify; the result is the perpendicular bisector of AB. A point on the x-axis is (x, 0) and a point on the y-axis is (0, y), so put these in before equating.\nSection formula: the point P dividing the join of A(x₁, y₁) and B(x₂, y₂) internally in the ratio m₁ : m₂ is ((m₁x₂ + m₂x₁)/(m₁ + m₂), (m₁y₂ + m₂y₁)/(m₁ + m₂)). Mid-point (ratio 1 : 1): ((x₁ + x₂)/2, (y₁ + y₂)/2). Use the ratio k : 1 when the ratio is unknown; a negative k would mean external division. Points of trisection use ratios 1 : 2 and 2 : 1; four equal parts use 1 : 3, 1 : 1, 3 : 1. The x-axis divides a segment where y = 0, the y-axis where x = 0.\nTips: the diagonals of a parallelogram bisect each other, so the mid-points of the two diagonals are equal. If AB is a diameter with centre O then O is the mid-point of AB. Extra (not in the exercises): area of a triangle = 1/2 |x₁(y₂ − y₃) + x₂(y₃ − y₁) + x₃(y₁ − y₂)|, zero for collinear points. Always check each answer by substituting back.\nAnswer key. Ex 7.1: Q1 (i) √((4−2)² + (1−3)²) = √(4+4) = 2√2 units. (ii) √((−1+5)² + (3−7)²) = √(16+16) = 4√2 units. (iii) √((−a−a)² + (−b−b)²) = √(4a²+4b²) = 2√(a²+b²) units. | Q2 √(36² + 15²) = √(1296+225) = √1521 = 39. So the towns A and B are 39 km apart. | Q3 Let A(1,5), B(2,3), C(−2,−11). AB = √(1+4) = √5, BC = √(16+196) = √212, AC = √(9+256) = √265. √5 + √212 ≈ 16.8 ≠ √265 ≈ 16.28 (no sum of two sides equals the third), so the points are not collinear. | Q4 A(5,−2), B(6,4), C(7,−2): AB = √(1+36) = √37, BC = √(1+36) = √37, AC = 2. AB = BC, so the triangle is isosceles. | Q5 From Fig. 7.9, A(3,4), B(6,7), C(9,4), D(6,1). AB = √(9+9) = 3√2, BC = 3√2, CD = 3√2, DA = 3√2; diagonals AC = 6 and BD = 6. All sides equal and diagonals equal, so ABCD is a square. Champa is correct. | Q6 (i) A(−1,−2), B(1,0), C(−1,2), D(−3,0): AB = BC = CD = DA = √8 = 2√2, diagonals AC = 4 and BD = 4, so it is a square. (ii) A(−3,5), B(3,1), C(0,3), D(−1,−4): AB = √52, BC = √13, CD = √50, DA = √85; no pair of opposite sides is equal, and A, B, C satisfy AC + CB = √13 + √13 = 2√13 = √52 = AB so A, C, B are collinear; no quadrilateral is formed. (iii) A(4,5), B(7,6), C(4,3), D(1,2): AB = √10, BC = √13, CD = √10, DA = √13; opposite sides are equal, diagonals AC = 2 and BD = 8 are unequal, so it is a parallelogram (not a rectangle or rhombus). | Q7 Let the point be (x, 0). Then (x−2)² + 25 = (x+2)² + 81, so −4x + 29 = 4x + 85, i.e. −8x = 56, x = −7. The point is (−7, 0). | Q8 PQ² = 100: (10−2)² + (y+3)² = 100, so (y+3)² = 36, y + 3 = ±6, y = 3 or y = −9. | Q9 QP = QR: QP² = 25 + 16 = 41; QR² = x² + 25. So x² = 16, x = ±4. QR = √41 units. For x = 4, R(4,6): PR = √(1+81) = √82; for x = −4, R(−4,6): PR = √(81+81) = 9√2. | Q10 (x−3)² + (y−6)² = (x+3)² + (y−4)². Expanding: −6x − 12y + 45 = 6x − 8y + 25, so 12x + 4y = 20, i.e. 3x + y = 5. | Q11 A point on the y-axis is (0, y) with |y| = 5: (0, 5) and (0, −5), so (i) and (iii): option (a). | Q12 AB = 3, BC = 3, AC = √(9+9) = 3√2. AB = BC so it is isosceles, and AB² + BC² = 18 = AC² so it is right-angled: (i) and (iii), option (c). | Q13 The line 3x + 2y = 4 meets the y-axis where x = 0: 2y = 4, y = 2, so P(0,2) is correct and A is true. The distance of P(0,2) from the x-axis is its y-coordinate, 2, so R is true. R does not explain why P is on the line: option (b). | Q14 y = 4 is parallel to the x-axis (A→Q), x = −2 is parallel to the y-axis (B→R), y = mx passes through the origin (C→P): option (d). | Q15 Statement (i): sides are √2, √2 and 2, perimeter = 2 + 2√2, not 2 + √2, so (i) is false. Statement (ii) is the mid-point formula, true. Option (d). | Q16 Start with the equation (iii): √((3−x)² + (−2+1)²) = x + 5. Square both sides (iv): 9 − 6x + x² + 1 = x² + 10x + 25. Simplify (i): 9 + 1 − 25 = 16x. So (ii) x = −15/16. Order (iii)→(iv)→(i)→(ii): option (b).\nEx 7.2: Q1 m₁:m₂ = 2:3, A(−1,7), B(4,−3): x = (2·4 + 3·(−1))/5 = 5/5 = 1, y = (2·(−3) + 3·7)/5 = 15/5 = 3. The point is (1, 3). | Q2 The points P, Q divide A(4,−1) B(−2,−3) in the ratios 1:2 and 2:1. P = ((1·(−2) + 2·4)/3, (1·(−3) + 2·(−1))/3) = (2, −5/3). Q = ((2·(−2) + 1·4)/3, (2·(−3) + 1·(−1))/3) = (0, −7/3). The points of trisection are (2, −5/3) and (0, −7/3). | Q3 AD = 100 m, take A as the origin. Green flag: 2nd line, 1/4 × 100 = 25 m, so (2, 25). Red flag: 8th line, 1/5 × 100 = 20 m, so (8, 20). Distance = √((8−2)² + (20−25)²) = √(36+25) = √61 m ≈ 7.81 m. Blue flag at the mid-point ((2+8)/2, (25+20)/2) = (5, 22.5): on the 5th line, 22.5 m from AB along the line. | Q4 Let (−1,6) divide the join in the ratio k:1. x: (6k − 3)/(k+1) = −1, so 6k − 3 = −k − 1, 7k = 2, k = 2/7. Check y: (−8k + 10)/(k+1) = (−16/7 + 10)/(9/7) = (54/7)/(9/7) = 6. Ratio 2 : 7. | Q5 On the x-axis y = 0. Ratio k:1: y = (5k − 5)/(k+1) = 0, so k = 1. Ratio 1 : 1. x = (1·(−4) + 1·1)/2 = −3/2. The point is (−3/2, 0). | Q6 Vertices A(1,2), B(4,y), C(x,6), D(3,5). Diagonals AC and BD bisect each other, so mid-point of AC = mid-point of BD: ((1+x)/2, 4) = ((4+3)/2, (y+5)/2). So (1+x)/2 = 7/2, x = 6; and (2+6)/2 = 4 = (y+5)/2, y = 3. So x = 6, y = 3. | Q7 The centre is the mid-point of AB. Let A(x, y): (x+1)/2 = 2, so x = 3; (y+4)/2 = −3, so y = −10. A = (3, −10). | Q8 AP = 3/7 AB so AP : PB = 3 : 4. P = ((3·2 + 4·(−2))/7, (3·(−4) + 4·(−2))/7) = (−2/7, −20/7). | Q9 A(−2,2), B(2,8). The middle point is the mid-point: (0, 5). The first point is the mid-point of A and (0,5): (−1, 7/2). The third is the mid-point of (0,5) and B: (1, 13/2). Points: (−1, 7/2), (0, 5), (1, 13/2). | Q10 Diagonals: join (3,0) and (−1,4): √(16+16) = 4√2; join (4,5) and (−2,−1): √(36+36) = 6√2. Area = 1/2 × 4√2 × 6√2 = 1/2 × 48 = 24 square units. | Q11 P divides AB in 1:2: x = (1·5 + 2·3)/3 = 11/3, y = (1·1 + 2·2)/3 = 5/3. Put in 3x − 18y + k = 0: 11 − 30 + k = 0, k = 19. Option (c). | Q12 AP/AB = 1/3 means AP : PB = 1 : 2. P = ((1·5 + 2·2)/3, (1·(−8) + 2·1)/3) = (3, −2). Put in 2x − y + k = 0: 6 + 2 + k = 0, k = −8. | Q13 (i) B(−200,0), Q(200,0), BQ = 400 and AQBC is a square, so the side is 400: A(200, 400), C(−200, 400). (ii) Area = 400 × 400 = 160000 square units. (iii) BA = 400√2 ≈ 565.7 units. (iv) The line RP passes through C and P(200,800); slope = (800−400)/(200+200) = 1, so it meets the x-axis at R(−600, 0). C divides RP in k:1: x = (200k − 600)/(k+1) = −200, so 200k − 600 = −200k − 200, 400k = 400, k = 1. Check y: (800k + 0)/(k+1) = 400 ✓. K = 1 (C is the mid-point of RP).",
      "sections": [
        {
          "title": "Exercise 7.1",
          "questions": [
            {
              "video": "distance formula class 10 maths",
              "id": "m10en7-71-1",
              "no": 1,
              "text": "Find the distance between the following pairs of points:",
              "parts": [
                "(i) (2, 3), (4, 1)",
                "(ii) (−5, 7), (−1, 3)",
                "(iii) (a, b), (−a, −b)"
              ]
            },
            {
              "video": "distance formula class 10 maths",
              "id": "m10en7-71-2",
              "no": 2,
              "text": "Find the distance between the points (0, 0) and (36, 15). Can you now find the distance between the two towns A and B discussed in Section 7.2?"
            },
            {
              "video": "collinear points distance formula class 10",
              "id": "m10en7-71-3",
              "no": 3,
              "text": "Determine if the points (1, 5), (2, 3) and (−2, −11) are collinear."
            },
            {
              "video": "isosceles triangle distance formula class 10",
              "id": "m10en7-71-4",
              "no": 4,
              "text": "Check whether (5, −2), (6, 4) and (7, −2) are the vertices of an isosceles triangle."
            },
            {
              "video": "square distance formula class 10 maths",
              "id": "m10en7-71-5",
              "no": 5,
              "text": "In a classroom, 4 friends are seated at the points A, B, C and D as shown in Fig. 7.9. Champa and Chameli walk into the class and after observing for a few minutes Champa asks Chameli, \"Don't you think ABCD is a square?\" Chameli disagrees. Using distance formula, find which of them is correct. [Fig. 7.9: a grid of Rows (vertical, 1 to 10) and Columns (horizontal, 1 to 10). The friends sit at A(column 3, row 4), B(column 6, row 7), C(column 9, row 4) and D(column 6, row 1), taking (column, row) as (x, y).]"
            },
            {
              "video": "quadrilateral using distance formula class 10",
              "id": "m10en7-71-6",
              "no": 6,
              "text": "Name the type of quadrilateral formed, if any, by the following points, and give reasons for your answer:",
              "parts": [
                "(i) (−1, −2), (1, 0), (−1, 2), (−3, 0)",
                "(ii) (−3, 5), (3, 1), (0, 3), (−1, −4)",
                "(iii) (4, 5), (7, 6), (4, 3), (1, 2)"
              ]
            },
            {
              "video": "point equidistant from two points class 10",
              "id": "m10en7-71-7",
              "no": 7,
              "text": "Find the point on the x-axis which is equidistant from (2, −5) and (−2, 9)."
            },
            {
              "video": "distance formula class 10 maths",
              "id": "m10en7-71-8",
              "no": 8,
              "text": "Find the values of y for which the distance between the points P(2, −3) and Q(10, y) is 10 units."
            },
            {
              "video": "point equidistant from two points class 10",
              "id": "m10en7-71-9",
              "no": 9,
              "text": "If Q(0, 1) is equidistant from P(5, −3) and R(x, 6), find the values of x. Also find the distances QR and PR."
            },
            {
              "video": "relation between x and y equidistant class 10",
              "id": "m10en7-71-10",
              "no": 10,
              "text": "Find a relation between x and y such that the point (x, y) is equidistant from the points (3, 6) and (−3, 4)."
            },
            {
              "video": "coordinates on y-axis class 10 maths",
              "id": "m10en7-71-11",
              "no": 11,
              "text": "The coordinates of a point which lies on the y-axis and 5 units away from the origin can be\n(i) (0, 5)   (ii) (5, 0)   (iii) (0, −5)   (iv) (−5, 0)\nChoose the correct alternative:\n(a) (i) and (iii)   (b) (i) and (iv)   (c) (ii) and (iv)   (d) (iii) and (iv)"
            },
            {
              "video": "type of triangle distance formula class 10",
              "id": "m10en7-71-12",
              "no": 12,
              "text": "If the three vertices of a triangle are A(1, 1), B(4, 1) and C(4, 4), then the triangle formed by them is\n(i) right angled triangle   (ii) equilateral triangle   (iii) isosceles triangle   (iv) scalene triangle\nChoose the correct option:\n(a) (ii) and (iv)   (b) (iii) and (iv)   (c) (i) and (iii)   (d) (i) and (iv)"
            },
            {
              "video": "assertion reason coordinate geometry class 10",
              "id": "m10en7-71-13",
              "no": 13,
              "text": "Assertion (A): Point P(0, 2) is the point of intersection of the y-axis with the line 3x + 2y = 4.\nReason (R): The distance of the point P(0, 2) from the x-axis is 2 units.\nChoose the correct option:\n(a) Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).\n(b) Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).\n(c) Assertion (A) is true and Reason (R) is false.\n(d) Assertion (A) is false but Reason (R) is true."
            },
            {
              "video": "equations of lines parallel to axes class 10",
              "id": "m10en7-71-14",
              "no": 14,
              "text": "Match the lines with their equations.\nColumn I (line type): (A) Line parallel to x-axis; (B) Line parallel to y-axis; (C) Line passing through the origin.\nColumn II (equation example): (P) y = mx; (Q) y = 4; (R) x = −2.\nChoose the correct alternative:\n(a) A→P, B→Q, C→R   (b) A→R, B→P, C→Q   (c) A→R, B→Q, C→P   (d) A→Q, B→R, C→P"
            },
            {
              "video": "midpoint formula and perimeter class 10 maths",
              "id": "m10en7-71-15",
              "no": 15,
              "text": "Two statements are given below.\nStatement (i): The perimeter of a triangle whose vertices are (1, 0), (0, 1) and (−1, 0) is 2 + √2.\nStatement (ii): The coordinates of the mid-point of a line segment joining the points A(x₁, y₁) and B(x₂, y₂) are ((x₁ + x₂)/2, (y₁ + y₂)/2).\nChoose the correct alternative:\n(a) Both Statement (i) and Statement (ii) are true\n(b) Both Statement (i) and Statement (ii) are false\n(c) Statement (i) is true but Statement (ii) is false\n(d) Statement (i) is false but Statement (ii) is true"
            },
            {
              "video": "distance formula class 10 maths",
              "id": "m10en7-71-16",
              "no": 16,
              "text": "The distance between the points A(x, −1) and B(3, −2) is x + 5. Find the value of x. The steps for finding the value of x are given below randomly. Arrange the steps in proper order.\n(i) 9 + 1 − 25 = 16x   (ii) x = −15/16\n(iii) √((3 − x)² + {(−2) − (−1)}²) = x + 5   (iv) 9 − 6x + x² + (−1)² = x² + 10x + 25\nChoose the correct option:\n(a) (iii)→(i)→(iv)→(ii)   (b) (iii)→(iv)→(i)→(ii)   (c) (iv)→(iii)→(i)→(ii)   (d) (iv)→(iii)→(ii)→(i)"
            }
          ]
        },
        {
          "title": "Exercise 7.2",
          "questions": [
            {
              "video": "section formula class 10 maths",
              "id": "m10en7-72-1",
              "no": 1,
              "text": "Find the coordinates of the point which divides the join of (−1, 7) and (4, −3) in the ratio 2 : 3."
            },
            {
              "video": "points of trisection class 10 maths",
              "id": "m10en7-72-2",
              "no": 2,
              "text": "Find the coordinates of the points of trisection of the line segment joining (4, −1) and (−2, −3)."
            },
            {
              "video": "sports day flags section formula class 10",
              "id": "m10en7-72-3",
              "no": 3,
              "text": "To conduct Sports Day activities, in your rectangular shaped school ground ABCD, lines have been drawn with chalk powder at a distance of 1 m each. 100 flower pots have been placed at a distance of 1 m from each other along AD, as shown in Fig. 7.14. Niharika runs 1/4 th the distance AD on the 2nd line and posts a green flag. Padma runs 1/5 th the distance AD on the eighth line and posts a red flag. What is the distance between both the flags? If Rashmi has to post a blue flag exactly halfway between the line segment joining the two flags, where should she post her flag? [Fig. 7.14: rectangle ABCD with A at the bottom left, B bottom right, C top right, D top left. Ten vertical chalk lines are drawn 1 m apart (numbered 1 to 10 along AB); flower pots stand 1 m apart along AD. Take A as the origin, AB along the x-axis (line number = x) and AD along the y-axis. Green flag on line 2, red flag on line 8.]"
            },
            {
              "video": "section formula class 10 maths",
              "id": "m10en7-72-4",
              "no": 4,
              "text": "Find the ratio in which the line segment joining the points (−3, 10) and (6, −8) is divided by (−1, 6)."
            },
            {
              "video": "ratio in which x-axis divides line segment class 10",
              "id": "m10en7-72-5",
              "no": 5,
              "text": "Find the ratio in which the line segment joining A(1, −5) and B(−4, 5) is divided by the x-axis. Also find the coordinates of the point of division."
            },
            {
              "video": "parallelogram vertices midpoint class 10 maths",
              "id": "m10en7-72-6",
              "no": 6,
              "text": "If (1, 2), (4, y), (x, 6) and (3, 5) are the vertices of a parallelogram taken in order, find x and y."
            },
            {
              "video": "midpoint formula diameter of circle class 10",
              "id": "m10en7-72-7",
              "no": 7,
              "text": "Find the coordinates of a point A, where AB is the diameter of a circle whose centre is (2, −3) and B is (1, 4)."
            },
            {
              "video": "section formula class 10 maths",
              "id": "m10en7-72-8",
              "no": 8,
              "text": "If A and B are (−2, −2) and (2, −4), respectively, find the coordinates of P such that AP = (3/7) AB and P lies on the line segment AB."
            },
            {
              "video": "points dividing line segment into four equal parts class 10",
              "id": "m10en7-72-9",
              "no": 9,
              "text": "Find the coordinates of the points which divide the line segment joining A(−2, 2) and B(2, 8) into four equal parts."
            },
            {
              "video": "area of rhombus coordinate geometry class 10",
              "id": "m10en7-72-10",
              "no": 10,
              "text": "Find the area of a rhombus if its vertices are (3, 0), (4, 5), (−1, 4) and (−2, −1) taken in order. [Hint: Area of a rhombus = 1/2 (product of its diagonals)]"
            },
            {
              "video": "section formula class 10 maths",
              "id": "m10en7-72-11",
              "no": 11,
              "text": "If the line segment joining the points A(3, 2) and B(5, 1) is divided at a point P in the ratio 1 : 2 and it lies on the line 3x − 18y + k = 0, then the value of k is\n(a) 12   (b) 15   (c) 19   (d) 22"
            },
            {
              "video": "section formula class 10 maths",
              "id": "m10en7-72-12",
              "no": 12,
              "text": "Point P divides the line segment joining the points A(2, 1) and B(5, −8) such that AP/AB = 1/3. If P lies on the line 2x − y + k = 0, find the value of k."
            },
            {
              "video": "coordinate geometry case study class 10 maths",
              "id": "m10en7-72-13",
              "no": 13,
              "text": "Haradhan has a field PQR, which is in the shape of a right angled triangle. He wants to leave a space in the form of a square AQBC inside the field for growing wheat and the remaining for growing vegetables. In the field, there is a pole marked as O. (Fig. 7.15)[Fig. 7.15: on a grid, the x-axis runs through R, B, O, Q from left to right, with the pole O at the origin and the y-axis going up through O. The hypotenuse RP of the right-angled triangle PQR rises from R to P, which is above Q. The square AQBC stands on the base BQ: C is above B on the hypotenuse and A is above Q, with S marked on the vertical through O.]",
              "parts": [
                "(i) Taking O as origin, coordinates of B are (−200, 0) and Q are (200, 0). AQBC being a square, what are the coordinates of A and C?",
                "(ii) What is the area of square AQBC?",
                "(iii) What is the length of diagonal BA of square AQBC?",
                "(iv) If C divides RP in the ratio K : 1, what is the value of K, where point P is (200, 800)?"
              ]
            }
          ]
        }
      ]
    },
    {
      "no": 8,
      "title": "Introduction to Trigonometry",
      "kind": "Trigonometry",
      "context": "Chapter 8: Introduction to Trigonometry (Class 10 Mathematics, SEBA, English medium). This chapter has Exercises 8.1, 8.2, 8.3 and 8.4. Answer in simple English and show every step. Where a question refers to a figure, the figure is described in square brackets; the textbook figure is the final reference.\nTrigonometric ratios: in a right triangle ABC, right-angled at B, for angle A: sin A = opposite/hypotenuse = BC/AC, cos A = adjacent/hypotenuse = AB/AC, tan A = opposite/adjacent = BC/AB, cosec A = 1/sin A, sec A = 1/cos A, cot A = 1/tan A. Also tan A = sin A/cos A and cot A = cos A/sin A. The ratios depend only on the angle, not on the size of the triangle. If one ratio is known, draw a triangle with that ratio, find the third side by Pythagoras, then write the others. sin A and cos A are never more than 1; sec A and cosec A are never less than 1.\nTable of standard angles (0°, 30°, 45°, 60°, 90°): sin = 0, 1/2, 1/√2, √3/2, 1. cos = 1, √3/2, 1/√2, 1/2, 0. tan = 0, 1/√3, 1, √3, not defined. cosec = not defined, 2, √2, 2/√3, 1. sec = 1, 2/√3, √2, 2, not defined. cot = not defined, √3, 1, 1/√3, 0. As A goes from 0° to 90°, sin A increases from 0 to 1 and cos A decreases from 1 to 0. Memory aid: sin 0°, 30°, 45°, 60°, 90° are √0/2, √1/2, √2/2, √3/2, √4/2.\nComplementary angles: sin (90° − A) = cos A, cos (90° − A) = sin A, tan (90° − A) = cot A, cot (90° − A) = tan A, sec (90° − A) = cosec A, cosec (90° − A) = sec A, for 0° ≤ A ≤ 90° where defined. To simplify, change one ratio into its co-ratio of the complement (for example cot 25° = tan 65°). For equations like sin 3A = cos (A − 26°), write sin 3A = cos (90° − 3A) and equate the angles. Products such as tan 35° tan 55° equal 1 because tan 55° = cot 35°.\nIdentities (true for all acute angles): sin² A + cos² A = 1, 1 + tan² A = sec² A, 1 + cot² A = cosec² A. Useful forms: sin² A = 1 − cos² A, sec² A − tan² A = 1, cosec² A − cot² A = 1. Also (sec A − tan A)(sec A + tan A) = 1 and (cosec A − cot A)(cosec A + cot A) = 1.\nTips for proofs: start with the more complicated side, usually the LHS; change everything to sin and cos if you are stuck; multiply numerator and denominator by the conjugate to remove square roots or to use identities; show each line and end with 'LHS = RHS'. For 'solve for θ', use the table to match the value and check that the angle lies between 0° and 90°.\nAnswer key. Ex 8.1: Q1 AC = √(24² + 7²) = √625 = 25 cm. (i) sin A = BC/AC = 7/25, cos A = AB/AC = 24/25. (ii) sin C = AB/AC = 24/25, cos C = BC/AC = 7/25. | Q2 QR = √(13² − 12²) = 5 cm. tan P = QR/PQ = 5/12. cot R = QR/PQ = 5/12 (adjacent to R is QR, opposite is PQ). So tan P − cot R = 0. | Q3 sin A = 3/4 so BC = 3, AC = 4, AB = √(16−9) = √7. cos A = √7/4, tan A = 3/√7. | Q4 cot A = 8/15, so AB = 8, BC = 15, AC = √(64+225) = 17. sin A = 15/17, sec A = 17/8. | Q5 sec θ = 13/12 so hypotenuse 13, adjacent 12, opposite = √(169−144) = 5. sin θ = 5/13, cos θ = 12/13, tan θ = 5/12, cot θ = 12/5, cosec θ = 13/5. | Q6 Draw a right triangle ABC (right angle at C) containing ∠A, and a right triangle PQR (right angle at Q) containing ∠B' = the second angle P, so that cos A = AC/AB and cos P = PQ/PR. Given these are equal, AC/AB = PQ/PR = k. Then BC = AB√(1−k²) and QR = PR√(1−k²), so AC/PQ = AB/PR = BC/QR; the triangles are similar by SSS and the corresponding angles are equal, so ∠A = ∠P (that is, ∠A = ∠B). (Also: cos is strictly decreasing for acute angles, so equal cosines mean equal angles.) | Q7 (i) (1 + sin θ)(1 − sin θ) = 1 − sin²θ = cos²θ and (1 + cos θ)(1 − cos θ) = sin²θ, so the expression = cos²θ/sin²θ = cot²θ = (7/8)² = 49/64. (ii) cot²θ = 49/64. | Q8 3 cot A = 4, tan A = 3/4. LHS = (1 − 9/16)/(1 + 9/16) = (7/16)/(25/16) = 7/25. Hypotenuse = 5, cos A = 4/5, sin A = 3/5, so RHS = 16/25 − 9/25 = 7/25. LHS = RHS: yes, true. | Q9 tan A = 1/√3 so A = 30°, C = 60°. (i) sin 30° cos 60° + cos 30° sin 60° = 1/4 + 3/4 = 1 (this is sin (A + C) = sin 90°). (ii) cos 30° cos 60° − sin 30° sin 60° = √3/4 − √3/4 = 0. | Q10 Let QR = x, PR = 25 − x. PR² = PQ² + QR²: (25 − x)² = 25 + x², so 625 − 50x = 25, x = 12. QR = 12, PR = 13. sin P = QR/PR = 12/13, cos P = PQ/PR = 5/13, tan P = QR/PQ = 12/5. | Q11 (i) False: tan 60° = √3 > 1 (tan A can be any positive value). (ii) True: sec A ≥ 1 and 12/5 > 1 (triangle with hypotenuse 12, side 5 is possible). (iii) False: cos A stands for cosine; cosec is the cosecant. (iv) False: cot A is a single symbol for the cotangent of angle A, not cot × A. (v) False: sin θ is never more than 1 and 4/3 > 1. | Q12 sin A = 3/5, so BC = 3, AC = 5, AB = 4, cos A = 4/5: option (c).\nEx 8.2: Q1 (i) (√3/2)(√3/2) + (1/2)(1/2) = 3/4 + 1/4 = 1. (ii) 2(1)² + (3/4) − (3/4) = 2. (iii) cos 45° = 1/√2; sec 30° + cosec 30° = 2/√3 + 2. So (1/√2)/(2/√3 + 2) = √3/(2√2(1 + √3)) = (3√2 − √6)/8 after rationalising. (iv) Numerator 1/2 + 1 − 2/√3 = 3/2 − 2/√3; denominator 2/√3 + 1/2 + 1 = 3/2 + 2/√3. Multiply both by 2√3: (3√3 − 4)/(3√3 + 4) = (43 − 24√3)/11. (v) 5(1/4) + 4(4/3) − 1 = 5/4 + 16/3 − 1 = 67/12; denominator sin²30° + cos²30° = 1; answer 67/12. (vi) cosec 30° = 2, cosec 60° = 2/√3, cosec 90° = 1; sec 0° = 1, sec 30° = 2/√3, sec 60° = 2. Numerator = 3 + 2/√3 = denominator, so the value is 1. (vii) Numerator 4(1/2) + 1/2 − 4(1/4) = 3/2; denominator 2(1/2)(√3/2) + 1 = (√3 + 2)/2; ratio = 3/(2 + √3) = 3(2 − √3) = 6 − 3√3. | Q2 (i) 2 tan 30°/(1 + tan²30°) = (2/√3)/(4/3) = √3/2 = sin 60°: (A). (ii) (1 − 1)/(1 + 1) = 0: (D). (iii) sin 2A = 2 sin A: for A = 0°, 0 = 0 true; for A = 30°, sin 60° = √3/2 but 2 sin 30° = 1, so it fails: (A) 0°. (iv) 2 tan 30°/(1 − tan²30°) = (2/√3)/(2/3) = √3 = tan 60°: (C). | Q3 (i) tan (A+B) = √3 so A + B = 60°; tan (A−B) = 1/√3 so A − B = 30°. Adding: A = 45°, B = 15°. (ii) sin (x+y) = 1 so x + y = 90°; cos (x−y) = √3/2 so x − y = 30°. Adding: x = 60°, y = 30°. | Q4 (i) False: take A = B = 30°: sin 60° = √3/2 but sin 30° + sin 30° = 1. (ii) True: sin goes from 0 to 1 as θ goes from 0° to 90°. (iii) False: cos θ decreases from 1 to 0. (iv) False: only true for θ = 45°; for example sin 30° = 1/2 but cos 30° = √3/2. (v) True: cot 0° = cos 0°/sin 0° = 1/0 is not defined. | Q5 (i) cos²θ = 1/2, cos θ = 1/√2, θ = 45°. (ii) tan²θ = 1/3, tan θ = 1/√3, θ = 30°. (iii) cos 3θ = 1/2 = cos 60°, so 3θ = 60°, θ = 20°. (iv) sin θ = cos θ, divide by cos θ: tan θ = 1, θ = 45°. | Q6 tan 30° = 1/√3: option (b). | Q7 sin 45° = cos 45° = 1/√2, so A is true. R is false: cos θ = sin θ only at θ = 45° (for 30°, cos = √3/2, sin = 1/2). Option (c). | Q8 tan 60° = √3 ≈ 1.73, sin 60° = √3/2 ≈ 0.87, cos 60° = 1/2: so tan 60° > sin 60° > cos 60°, option (b).\nEx 8.3: Q1 (i) cos 72° = sin 18°, so the value is 1. (ii) cot 64° = tan 26°, value 1. (iii) cos 48° = sin 42°, value 0. (iv) cosec 31° = sec 59°, value 0. (v) sin 55° = cos 35° and cos 55° = sin 35°, so sin35 cos35 − cos35 sin35 = 0. (vi) tan 55° = cot 35° so tan 35° tan 55° = 1; tan 60° tan 30° = √3 × 1/√3 = 1; value 1. (vii) cot 54° = tan 36° so the first term is 1; tan 20° = cot 70° so the second is 1; 1 + 1 − 2 = 0. (viii) sin 23° = cos 67° and sec 47° = cosec 43°, so 3(1) + 4(1) = 7. (ix) tan 85° = cot 5° and tan 65° = cot 25°, so tan5 tan85 = 1, tan25 tan65 = 1, and the value is tan 30° = 1/√3. | Q2 (i) tan 48° = cot 42° and tan 67° = cot 23°, so LHS = cot42 tan42 · cot23 tan23 = 1. (ii) cos 52° = sin 38° and sin 52° = cos 38°, so LHS = cos38 sin38 − sin38 cos38 = 0. | Q3 cot (A − 18°) = tan (90° − (A − 18°)) = tan (108° − A). So 2A = 108° − A, 3A = 108°, A = 36°. | Q4 tan A = cot B = tan (90° − B). Both are acute so A = 90° − B, i.e. A + B = 90°. | Q5 cosec (A − 20°) = sec (90° − (A − 20°)) = sec (110° − A). So 4A = 110° − A, 5A = 110°, A = 22°. | Q6 (i) A + B + C = 180°, so (B + C)/2 = 90° − A/2. sin (90° − A/2) = cos (A/2). (ii) tan (90° − A/2) = cot (A/2). | Q7 sin 67° = sin (90° − 23°) = cos 23°; cos 75° = cos (90° − 15°) = sin 15°. So the expression = cos 23° + sin 15°. | Q8 (i) cosec (θ − 36°) = sec (90° − θ + 36°) = sec (126° − θ). So 5θ = 126° − θ, 6θ = 126°, θ = 21°. (ii) cos 33° = sin 57°, so sin A = sin 57°, A = 57°. (iii) cos (A + 15°) = sin (75° − A), so 2A = 75° − A, 3A = 75°, A = 25°. (iv) cos (x + 24) = sin (66 − x), so 3x + 10 = 66 − x, 4x = 56, x = 14.\nEx 8.4: Q1 cosec²A = 1 + cot²A so sin A = 1/√(1 + cot²A). sec²A = 1 + tan²A = 1 + 1/cot²A, so sec A = √(1 + cot²A)/cot A. tan A = 1/cot A. | Q2 cos A = 1/sec A. sin²A = 1 − cos²A = (sec²A − 1)/sec²A, so sin A = √(sec²A − 1)/sec A. tan A = √(sec²A − 1). cot A = 1/√(sec²A − 1). cosec A = sec A/√(sec²A − 1). | Q3 (i) sin 63° = cos 27°, so numerator = cos²27° + sin²27° = 1; cos 73° = sin 17°, so denominator = cos²17° + sin²17° = 1. Value 1. (ii) cos 65° = sin 25° and sin 65° = cos 25°: sin²25° + cos²25° = 1. | Q4 (i) 9(sec²A − tan²A) = 9(1) = 9: (B). (ii) (1 + tan θ + sec θ)(1 + cot θ − cosec θ) = ((cos+sin+1)/cos)((sin+cos−1)/sin) = ((sin+cos)² − 1)/(sin cos) = 2 sin cos/(sin cos) = 2: (C). (iii) (sec A + tan A)(1 − sin A) = ((1 + sin A)/cos A)(1 − sin A) = cos²A/cos A = cos A: (D). (iv) (1 + tan²A)/(1 + cot²A) = sec²A/cosec²A = sin²A/cos²A = tan²A: (D). | Q5 (i) LHS = (1/sin θ − cos θ/sin θ)² = (1 − cos θ)²/sin²θ = (1 − cos θ)²/((1 − cos θ)(1 + cos θ)) = (1 − cos θ)/(1 + cos θ). (ii) LHS = (cos²A + (1 + sin A)²)/((1 + sin A) cos A) = (2 + 2 sin A)/((1 + sin A) cos A) = 2/cos A = 2 sec A. (iii) tan θ/(1 − cot θ) = sin²θ/(cos θ (sin θ − cos θ)); cot θ/(1 − tan θ) = −cos²θ/(sin θ (sin θ − cos θ)). Sum = (sin³θ − cos³θ)/(sin θ cos θ (sin θ − cos θ)) = (sin²θ + sin θ cos θ + cos²θ)/(sin θ cos θ) = (1 + sin θ cos θ)/(sin θ cos θ) = 1 + sec θ cosec θ. (iv) LHS = (1 + 1/cos A)/(1/cos A) = cos A + 1. RHS = (1 − cos²A)/(1 − cos A) = 1 + cos A. Equal. (v) Divide numerator and denominator by sin A: (cot A − 1 + cosec A)/(cot A + 1 − cosec A). Write numerator cot A + cosec A − (cosec²A − cot²A) = (cosec A + cot A)(1 − cosec A + cot A). Divide by the denominator (cot A + 1 − cosec A): result = cosec A + cot A. (vi) Multiply inside by (1 + sin A): √((1 + sin A)²/(1 − sin²A)) = (1 + sin A)/cos A = sec A + tan A. (vii) Numerator sin θ (1 − 2 sin²θ), denominator cos θ (2 cos²θ − 1); 1 − 2 sin²θ = cos²θ − sin²θ = 2 cos²θ − 1. So ratio = sin θ/cos θ = tan θ. (viii) Expand: sin²A + 2 + cosec²A + cos²A + 2 + sec²A = 1 + 4 + (1 + cot²A) + (1 + tan²A) = 7 + tan²A + cot²A. (ix) LHS = ((1 − sin²A)/sin A)((1 − cos²A)/cos A) = (cos²A sin²A)/(sin A cos A) = sin A cos A. RHS = 1/(sin A/cos A + cos A/sin A) = sin A cos A/(sin²A + cos²A) = sin A cos A. (x) (1 + tan²A)/(1 + cot²A) = sec²A/cosec²A = tan²A. (1 − tan A)/(1 − cot A) = (1 − tan A)/(1 − 1/tan A) = (1 − tan A) tan A/(tan A − 1) = −tan A; squared = tan²A. All three equal tan²A. | Q6 (i) LHS = tan²θ (tan²θ + 1) = tan²θ sec²θ = (sec²θ − 1) sec²θ = sec⁴θ − sec²θ. (ii) cos θ/(1 − tan θ) = cos²θ/(cos θ − sin θ); sin θ/(1 − cot θ) = −sin²θ/(cos θ − sin θ). Sum = (cos²θ − sin²θ)/(cos θ − sin θ) = cos θ + sin θ. (iii) Multiply inside by (sec θ − 1): (sec θ − 1)/√(sec²θ − 1) = (sec θ − 1)/tan θ = (1 − cos θ)/sin θ = cosec θ − cot θ. (iv) cot θ + tan θ = (cos²θ + sin²θ)/(sin θ cos θ) = 1/(sin θ cos θ) = sec θ cosec θ. (v) ((1 − sin θ) + (1 + sin θ))/(1 − sin²θ) = 2/cos²θ = 2 sec²θ. | Q7 (i) sec A (1 − sin A)(sec A + tan A) = (1/cos A)(1 − sin A)((1 + sin A)/cos A) = (1 − sin²A)/cos²A = 1. (ii) Write cot A = cos A/sin A and divide: LHS = (cos A/sin A − cos A)/(cos A/sin A + cos A). Take cos A common: cos A (1/sin A − 1)/(cos A (1/sin A + 1)) = (cosec A − 1)/(cosec A + 1) = RHS. (iii) cos A/(1 − tan A) = cos²A/(cos A − sin A). So LHS = (cos²A − sin²A)/(cos A − sin A) = cos A + sin A. (iv) Multiply numerator and denominator by (cosec θ + cot θ): (cosec θ + cot θ)²/(cosec²θ − cot²θ) = cosec²θ + cot²θ + 2 cosec θ cot θ = (1 + cot²θ) + cot²θ + 2 cosec θ cot θ = 1 + 2 cot²θ + 2 cosec θ cot θ. (v) Multiply inside by (1 + cos β): √((1 + cos β)²/(1 − cos²β)) = (1 + cos β)/sin β = cosec β + cot β. (vi) The terms equal (1 + cos θ)/sin θ and (1 − cos θ)/sin θ; the sum is 2/sin θ = 2 cosec θ. (vii) Multiply inside by (sec θ + 1): (sec θ + 1)/√(sec²θ − 1) = (sec θ + 1)/tan θ = (1 + cos θ)/sin θ = cosec θ + cot θ. (viii) LHS = (sin⁴θ + cos⁴θ)/(sin²θ cos²θ) = ((sin²θ + cos²θ)² − 2 sin²θ cos²θ)/(sin²θ cos²θ) = 1/(sin²θ cos²θ) − 2. (ix) cos (90° − θ) = sin θ and sin (90° − θ) = cos θ, so LHS = sin²θ + cos²θ = 1. (x) 1/(sec θ − tan θ) = (sec θ + tan θ)/(sec²θ − tan²θ) = sec θ + tan θ, so LHS = sec θ + tan θ − sec θ = tan θ. Similarly 1/(sec θ + tan θ) = sec θ − tan θ, so RHS = sec θ − (sec θ − tan θ) = tan θ. Equal. (xi) tan²α + cot²α + 2 = (tan α + cot α)² = (1/(sin α cos α))² = sec²α cosec²α. (xii) LHS = (sin²A cos²B − sin²B cos²A)/(cos²A cos²B). Numerator = sin²A (1 − sin²B) − sin²B (1 − sin²A) = sin²A − sin²B. Hence RHS. | Q8 (i) cos θ + sin θ = √2 cos θ gives sin θ = (√2 − 1) cos θ. Multiply by (√2 + 1): (√2 + 1) sin θ = cos θ. So cos θ − sin θ = (√2 + 1) sin θ − sin θ = √2 sin θ. (ii) sin θ = 1 − sin²θ = cos²θ. Then cos²θ + cos⁴θ = sin θ + sin²θ = 1. | Q9 sin θ = 1/cosec θ (P true); sin θ = 1/√(1 + cot²θ) since 1 + cot²θ = cosec²θ (R true). Q is cos θ and S is sin²θ, not sin θ. Option (c). | Q10 P: 1/cos²θ = sec²θ = 1 + tan²θ → 2. Q: 1 − cos²θ = sin²θ = 1/cosec²θ → 3. R: 1/sin²θ = cosec²θ = 1 + cot²θ → 1. So P2, Q3, R1: option (a).",
      "sections": [
        {
          "title": "Exercise 8.1",
          "questions": [
            {
              "video": "trigonometric ratios class 10 maths",
              "id": "m10en8-81-1",
              "no": 1,
              "text": "In triangle ABC, right-angled at B, AB = 24 cm, BC = 7 cm. Determine:",
              "parts": [
                "(i) sin A, cos A",
                "(ii) sin C, cos C"
              ]
            },
            {
              "video": "trigonometric ratios class 10 maths",
              "id": "m10en8-81-2",
              "no": 2,
              "text": "In Fig. 8.13, find tan P − cot R. [Fig. 8.13: triangle PQR right-angled at Q, with PQ = 12 cm and PR = 13 cm.]"
            },
            {
              "video": "trigonometric ratios class 10 maths",
              "id": "m10en8-81-3",
              "no": 3,
              "text": "If sin A = 3/4, calculate cos A and tan A."
            },
            {
              "video": "trigonometric ratios class 10 maths",
              "id": "m10en8-81-4",
              "no": 4,
              "text": "Given 15 cot A = 8, find sin A and sec A."
            },
            {
              "video": "trigonometric ratios class 10 maths",
              "id": "m10en8-81-5",
              "no": 5,
              "text": "Given sec θ = 13/12, calculate all other trigonometric ratios."
            },
            {
              "video": "trigonometric ratios class 10 maths",
              "id": "m10en8-81-6",
              "no": 6,
              "text": "If ∠A and ∠B are acute angles such that cos A = cos B, then show that ∠A = ∠B."
            },
            {
              "video": "trigonometric ratios class 10 maths",
              "id": "m10en8-81-7",
              "no": 7,
              "text": "If cot θ = 7/8, evaluate:",
              "parts": [
                "(i) ((1 + sin θ)(1 − sin θ)) / ((1 + cos θ)(1 − cos θ))",
                "(ii) cot² θ"
              ]
            },
            {
              "video": "trigonometric ratios class 10 maths",
              "id": "m10en8-81-8",
              "no": 8,
              "text": "If 3 cot A = 4, check whether (1 − tan² A)/(1 + tan² A) = cos² A − sin² A or not."
            },
            {
              "video": "trigonometric ratios class 10 maths",
              "id": "m10en8-81-9",
              "no": 9,
              "text": "In triangle ABC, right-angled at B, if tan A = 1/√3, find the value of:",
              "parts": [
                "(i) sin A cos C + cos A sin C",
                "(ii) cos A cos C − sin A sin C"
              ]
            },
            {
              "video": "trigonometric ratios class 10 maths",
              "id": "m10en8-81-10",
              "no": 10,
              "text": "In triangle PQR, right-angled at Q, PR + QR = 25 cm and PQ = 5 cm. Determine the values of sin P, cos P and tan P."
            },
            {
              "video": "trigonometric ratios class 10 maths",
              "id": "m10en8-81-11",
              "no": 11,
              "text": "State whether the following are true or false. Justify your answer.",
              "parts": [
                "(i) The value of tan A is always less than 1.",
                "(ii) sec A = 12/5 for some value of angle A.",
                "(iii) cos A is the abbreviation used for the cosecant of angle A.",
                "(iv) cot A is the product of cot and A.",
                "(v) sin θ = 4/3 for some angle θ."
              ]
            },
            {
              "video": "trigonometric ratios class 10 maths",
              "id": "m10en8-81-12",
              "no": 12,
              "text": "In a triangle ABC, ∠B = 90°, sin A = 3/5, then the value of cos A is:\n(a) 5/3   (b) 3/5   (c) 4/5   (d) 5/4"
            }
          ]
        },
        {
          "title": "Exercise 8.2",
          "questions": [
            {
              "video": "trigonometric ratios of standard angles class 10",
              "id": "m10en8-82-1",
              "no": 1,
              "text": "Evaluate the following:",
              "parts": [
                "(i) sin 60° cos 30° + sin 30° cos 60°",
                "(ii) 2 tan² 45° + cos² 30° − sin² 60°",
                "(iii) cos 45° / (sec 30° + cosec 30°)",
                "(iv) (sin 30° + tan 45° − cosec 60°) / (sec 30° + cos 60° + cot 45°)",
                "(v) (5 cos² 60° + 4 sec² 30° − tan² 45°) / (sin² 30° + cos² 30°)",
                "(vi) (cosec 30° + cosec 60° + cosec 90°) / (sec 0° + sec 30° + sec 60°)",
                "(vii) (4 sin 30° + cos² 45° − 4 cos² 60°) / (2 sin 30° cos 30° + tan² 45°)"
              ]
            },
            {
              "video": "trigonometric ratios of standard angles class 10",
              "id": "m10en8-82-2",
              "no": 2,
              "text": "Choose the correct option and justify your choice:",
              "parts": [
                "(i) 2 tan 30° / (1 + tan² 30°) =  (A) sin 60°  (B) cos 60°  (C) tan 60°  (D) sin 30°",
                "(ii) (1 − tan² 45°) / (1 + tan² 45°) =  (A) tan 90°  (B) 1  (C) sin 45°  (D) 0",
                "(iii) sin 2A = 2 sin A is true when A =  (A) 0°  (B) 30°  (C) 45°  (D) 60°",
                "(iv) 2 tan 30° / (1 − tan² 30°) =  (A) cos 60°  (B) sin 60°  (C) tan 60°  (D) sin 30°"
              ]
            },
            {
              "video": "trigonometric ratios of standard angles class 10",
              "id": "m10en8-82-3",
              "no": 3,
              "text": "Answer the following.",
              "parts": [
                "(i) If tan (A + B) = √3 and tan (A − B) = 1/√3; 0° < A + B ≤ 90°; A > B, find A and B.",
                "(ii) If sin (x + y) = 1, cos (x − y) = √3/2 and x > y, 0° ≤ x + y ≤ 90°, then find x and y."
              ]
            },
            {
              "video": "trigonometric ratios of standard angles class 10",
              "id": "m10en8-82-4",
              "no": 4,
              "text": "State whether the following are true or false. Justify your answer.",
              "parts": [
                "(i) sin (A + B) = sin A + sin B.",
                "(ii) The value of sin θ increases as θ increases.",
                "(iii) The value of cos θ increases as θ increases.",
                "(iv) sin θ = cos θ for all values of θ.",
                "(v) cot A is not defined for A = 0°."
              ]
            },
            {
              "video": "trigonometric ratios of standard angles class 10",
              "id": "m10en8-82-5",
              "no": 5,
              "text": "Solve for θ, when 0° < θ < 90°:",
              "parts": [
                "(i) 2 cos² θ = 1",
                "(ii) 3 tan² θ − 1 = 0",
                "(iii) 2 cos 3θ = 1",
                "(iv) sin θ − cos θ = 0"
              ]
            },
            {
              "video": "trigonometric ratios of standard angles class 10",
              "id": "m10en8-82-6",
              "no": 6,
              "text": "If tan θ = 1/√3, then angle θ is:\n(a) 60°   (b) 30°   (c) 45°   (d) 90°"
            },
            {
              "video": "trigonometric ratios of standard angles class 10",
              "id": "m10en8-82-7",
              "no": 7,
              "text": "Assertion (A): The value of sin 45° is equal to cos 45°.\nReason (R): Value of cos θ is always equal to sin θ, when 0° < θ < 90°.\nChoose the correct option from the given alternatives.\n(a) Both assertion (A) and reason (R) are true and reason (R) is the correct explanation of assertion (A).\n(b) Both assertion (A) and reason (R) are true but reason (R) is not the correct explanation of assertion (A).\n(c) Assertion (A) is true, but reason (R) is false.\n(d) Assertion (A) is false, but reason (R) is true."
            },
            {
              "video": "trigonometric ratios of standard angles class 10",
              "id": "m10en8-82-8",
              "no": 8,
              "text": "Which is the correct order of decreasing value of trigonometric ratios at 60°?\n(a) sin 60° > cos 60° > tan 60°\n(b) tan 60° > sin 60° > cos 60°\n(c) tan 60° > cos 60° > sin 60°\n(d) sin 60° > tan 60° > cos 60°"
            }
          ]
        },
        {
          "title": "Exercise 8.3",
          "questions": [
            {
              "video": "trigonometric ratios of complementary angles class 10",
              "id": "m10en8-83-1",
              "no": 1,
              "text": "Evaluate:",
              "parts": [
                "(i) sin 18° / cos 72°",
                "(ii) tan 26° / cot 64°",
                "(iii) cos 48° − sin 42°",
                "(iv) cosec 31° − sec 59°",
                "(v) sin 35° sin 55° − cos 35° cos 55°",
                "(vi) tan 35° tan 60° tan 55° tan 30°",
                "(vii) cot 54° / tan 36° + tan 20° / cot 70° − 2",
                "(viii) 3 sin 23° / cos 67° + 4 sec 47° / cosec 43°",
                "(ix) tan 5° tan 25° tan 30° tan 65° tan 85°"
              ]
            },
            {
              "video": "trigonometric ratios of complementary angles class 10",
              "id": "m10en8-83-2",
              "no": 2,
              "text": "Show that:",
              "parts": [
                "(i) tan 48° tan 23° tan 42° tan 67° = 1",
                "(ii) cos 38° cos 52° − sin 38° sin 52° = 0"
              ]
            },
            {
              "video": "trigonometric ratios of complementary angles class 10",
              "id": "m10en8-83-3",
              "no": 3,
              "text": "If tan 2A = cot (A − 18°), where 2A is an acute angle, find the value of A."
            },
            {
              "video": "trigonometric ratios of complementary angles class 10",
              "id": "m10en8-83-4",
              "no": 4,
              "text": "If tan A = cot B, prove that A + B = 90°."
            },
            {
              "video": "trigonometric ratios of complementary angles class 10",
              "id": "m10en8-83-5",
              "no": 5,
              "text": "If sec 4A = cosec (A − 20°), where 4A is an acute angle, find the value of A."
            },
            {
              "video": "trigonometric ratios of complementary angles class 10",
              "id": "m10en8-83-6",
              "no": 6,
              "text": "Answer the following.",
              "parts": [
                "(i) If A, B and C are interior angles of a triangle ABC, then show that sin ((B + C)/2) = cos (A/2).",
                "(ii) If A, B, C are interior angles of triangle ABC, prove that tan ((B + C)/2) = cot (A/2)."
              ]
            },
            {
              "video": "trigonometric ratios of complementary angles class 10",
              "id": "m10en8-83-7",
              "no": 7,
              "text": "Express sin 67° + cos 75° in terms of trigonometric ratios of angles between 0° and 45°."
            },
            {
              "video": "trigonometric ratios of complementary angles class 10",
              "id": "m10en8-83-8",
              "no": 8,
              "text": "Find the required angle in each case.",
              "parts": [
                "(i) If sec 5θ = cosec (θ − 36°) where θ is an acute angle, then find the value of θ.",
                "(ii) If sin A = cos 33°, A < 90°. Find the value of A.",
                "(iii) If sin 2A = cos (A + 15°) where 2A < 90°, find the value of A.",
                "(iv) If sin (3x + 10) = cos (x + 24) then find the value of x."
              ]
            }
          ]
        },
        {
          "title": "Exercise 8.4",
          "questions": [
            {
              "video": "trigonometric identities class 10 maths",
              "id": "m10en8-84-1",
              "no": 1,
              "text": "Express the trigonometric ratios sin A, sec A and tan A in terms of cot A."
            },
            {
              "video": "trigonometric identities class 10 maths",
              "id": "m10en8-84-2",
              "no": 2,
              "text": "Write all the other trigonometric ratios of ∠A in terms of sec A."
            },
            {
              "video": "trigonometric identities class 10 maths",
              "id": "m10en8-84-3",
              "no": 3,
              "text": "Evaluate:",
              "parts": [
                "(i) (sin² 63° + sin² 27°) / (cos² 17° + cos² 73°)",
                "(ii) sin 25° cos 65° + cos 25° sin 65°"
              ]
            },
            {
              "video": "trigonometric identities class 10 maths",
              "id": "m10en8-84-4",
              "no": 4,
              "text": "Choose the correct option. Justify your choice.",
              "parts": [
                "(i) 9 sec² A − 9 tan² A =  (A) 1  (B) 9  (C) 8  (D) 0",
                "(ii) (1 + tan θ + sec θ)(1 + cot θ − cosec θ) =  (A) 0  (B) 1  (C) 2  (D) −1",
                "(iii) (sec A + tan A)(1 − sin A) =  (A) sec A  (B) sin A  (C) cosec A  (D) cos A",
                "(iv) (1 + tan² A)/(1 + cot² A) =  (A) sec² A  (B) −1  (C) cot² A  (D) tan² A"
              ]
            },
            {
              "video": "trigonometric identities class 10 maths",
              "id": "m10en8-84-5",
              "no": 5,
              "text": "Prove the following identities, where the angles involved are acute angles for which the expressions are defined.",
              "parts": [
                "(i) (cosec θ − cot θ)² = (1 − cos θ)/(1 + cos θ)",
                "(ii) cos A/(1 + sin A) + (1 + sin A)/cos A = 2 sec A",
                "(iii) tan θ/(1 − cot θ) + cot θ/(1 − tan θ) = 1 + sec θ cosec θ [Hint: Write the expression in terms of sin θ and cos θ]",
                "(iv) (1 + sec A)/sec A = sin² A/(1 − cos A) [Hint: Simplify LHS and RHS separately]",
                "(v) (cos A − sin A + 1)/(cos A + sin A − 1) = cosec A + cot A, using the identity cosec² A = 1 + cot² A",
                "(vi) √((1 + sin A)/(1 − sin A)) = sec A + tan A",
                "(vii) (sin θ − 2 sin³ θ)/(2 cos³ θ − cos θ) = tan θ",
                "(viii) (sin A + cosec A)² + (cos A + sec A)² = 7 + tan² A + cot² A",
                "(ix) (cosec A − sin A)(sec A − cos A) = 1/(tan A + cot A) [Hint: Simplify LHS and RHS separately]",
                "(x) ((1 + tan² A)/(1 + cot² A)) = ((1 − tan A)/(1 − cot A))² = tan² A"
              ]
            },
            {
              "video": "trigonometric identities class 10 maths",
              "id": "m10en8-84-6",
              "no": 6,
              "text": "Prove that:",
              "parts": [
                "(i) tan⁴ θ + tan² θ = sec⁴ θ − sec² θ",
                "(ii) cos θ/(1 − tan θ) + sin θ/(1 − cot θ) = sin θ + cos θ",
                "(iii) √((sec θ − 1)/(sec θ + 1)) = cosec θ − cot θ",
                "(iv) cot θ + tan θ = sec θ cosec θ",
                "(v) 1/(1 + sin θ) + 1/(1 − sin θ) = 2 sec² θ"
              ]
            },
            {
              "video": "trigonometric identities class 10 maths",
              "id": "m10en8-84-7",
              "no": 7,
              "text": "Prove the following identities, where the angles involved are acute angles for which the expressions are defined.",
              "parts": [
                "(i) sec A (1 − sin A)(sec A + tan A) = 1",
                "(ii) (cot A − cos A)/(cot A + cos A) = (cosec A − 1)/(cosec A + 1)",
                "(iii) cos A/(1 − tan A) − sin² A/(cos A − sin A) = sin A + cos A",
                "(iv) (cosec θ + cot θ)/(cosec θ − cot θ) = 1 + 2 cot² θ + 2 cosec θ cot θ",
                "(v) √((1 + cos β)/(1 − cos β)) = cosec β + cot β",
                "(vi) √((1 + cos θ)/(1 − cos θ)) + √((1 − cos θ)/(1 + cos θ)) = 2 cosec θ",
                "(vii) √((sec θ + 1)/(sec θ − 1)) = cot θ + cosec θ",
                "(viii) sin² θ/cos² θ + cos² θ/sin² θ = 1/(sin² θ cos² θ) − 2",
                "(ix) sin θ cos (90° − θ) + cos θ sin (90° − θ) = 1",
                "(x) 1/(sec θ − tan θ) − 1/cos θ = 1/cos θ − 1/(sec θ + tan θ) [Hint: Simplify LHS and RHS separately]",
                "(xi) sec² α cosec² α = tan² α + cot² α + 2",
                "(xii) tan² A − tan² B = (sin² A − sin² B)/(cos² A cos² B)"
              ]
            },
            {
              "video": "trigonometric identities class 10 maths",
              "id": "m10en8-84-8",
              "no": 8,
              "text": "Answer the following.",
              "parts": [
                "(i) If cos θ + sin θ = √2 cos θ, show that cos θ − sin θ = √2 sin θ.",
                "(ii) If sin θ + sin² θ = 1, prove that cos² θ + cos⁴ θ = 1."
              ]
            },
            {
              "video": "trigonometric identities class 10 maths",
              "id": "m10en8-84-9",
              "no": 9,
              "text": "sin θ can be expressed as\n(P) 1/cosec θ   (Q) 1/√(1 + tan² θ)   (R) 1/√(1 + cot² θ)   (S) 1/(1 + cot² θ)\nChoose the correct option:\n(a) Both P and S are true   (b) Both P and Q are true   (c) Both P and R are true   (d) Both R and S are true"
            },
            {
              "video": "trigonometric identities class 10 maths",
              "id": "m10en8-84-10",
              "no": 10,
              "text": "Match Column I and Column II and then choose the correct option from the given alternatives.\nColumn I: P. 1/cos² θ;  Q. 1 − cos² θ;  R. 1/sin² θ.\nColumn II: 1. 1 + cot² θ;  2. 1 + tan² θ;  3. 1/cosec² θ.\nOptions (P, Q, R):  (a) 2, 3, 1   (b) 3, 2, 1   (c) 2, 1, 3   (d) 3, 1, 2"
            }
          ]
        }
      ]
    },
    {
      "no": 9,
      "title": "Some Applications of Trigonometry",
      "kind": "Trigonometry",
      "context": "Chapter 9: Some Applications of Trigonometry (Class 10 Mathematics, SEBA, English medium). This chapter has one exercise, printed as Exercise 9 (called Exercise 9.1 here). Answer in simple English and show every step. Where a question refers to a figure, the figure is described in square brackets; the textbook figure is the final reference.\nKey terms: the line of sight is the line from the eye of the observer to the object. The angle of elevation is the angle between the line of sight and the horizontal when the object is above the horizontal level (we raise our head). The angle of depression is the angle between the line of sight and the horizontal when the object is below the horizontal level (we lower our head). The angle of depression from the top equals the angle of elevation from the bottom (alternate angles), which is used in many problems.\nMethod: (1) draw a simple neat figure and mark the given lengths and angles; (2) find the right-angled triangle that has the unknown side and a known side or angle; (3) choose the ratio that links them: tan for height and base, sin for height and the slanting line (rope, ladder, string), cos for base and the slanting line; (4) substitute the values from the table and solve. Do not forget to add the height of the observer when the eye level is given (for example 1.5 m).\nStandard values to use: sin 30° = 1/2, cos 30° = √3/2, tan 30° = 1/√3; sin 60° = √3/2, cos 60° = 1/2, tan 60° = √3; sin 45° = cos 45° = 1/√2, tan 45° = 1. Take √3 = 1.732 (or 1.73) and √2 = 1.414 when a decimal answer is wanted, and give the unit (metres).\nTwo-triangle problems: when there are two observation points or two angles, write two equations in the same unknown, such as height h and distance x. Example: tan 60° = h/x and tan 30° = h/(x + d); substitute h = x√3 from the first into the second. For a shadow problem the angle of elevation of the Sun uses tan = height/shadow. For problems on movement (a car, ship or balloon), distance = speed × time, and the distance moved is the difference of two horizontal distances.\nTips: a right triangle with angles 30°, 60°, 90° has sides in the ratio 1 : √3 : 2 and one with 45°, 45°, 90° has sides in the ratio 1 : 1 : √2, which gives quick checks. Rationalise answers such as 1.6/(√3 − 1) = 0.8(√3 + 1). Check that your height is reasonable (a nearer point with a larger angle gives a shorter distance).\nAnswer key. Ex 9.1: Q1 In the right triangle, sin 30° = AB/AC = AB/20, so AB = 20 × 1/2 = 10 m. The height of the pole is 10 m. | Q2 Let the tree break at C, with the top touching the ground at D, BD = 8 m. In right triangle ABD (A is the break point), tan 30° = AB/8, so AB = 8/√3. cos 30° = 8/AD, so AD = 16/√3. Height of the tree = AB + AD = 8/√3 + 16/√3 = 24/√3 = 8√3 m ≈ 13.86 m. | Q3 First slide: sin 30° = 1.5/L, so L = 1.5/(1/2) = 3 m. Second slide: sin 60° = 3/L, so L = 3/(√3/2) = 6/√3 = 2√3 m ≈ 3.46 m. | Q4 tan 30° = h/30, so h = 30/√3 = 10√3 m ≈ 17.32 m. | Q5 sin 60° = 60/L, so L = 60/(√3/2) = 120/√3 = 40√3 m ≈ 69.28 m. | Q6 The building is 30 − 1.5 = 28.5 m above the boy's eye. At 30°: distance d₁ = 28.5/tan 30° = 28.5√3. At 60°: d₂ = 28.5/√3 = 9.5√3. Distance walked = 28.5√3 − 9.5√3 = 19√3 m ≈ 32.9 m. | Q7 Let the building be AB = 20 m and the tower BC = h. At the point P: tan 45° = 20/PA, so PA = 20. tan 60° = (20 + h)/20, so 20 + h = 20√3 and h = 20(√3 − 1) ≈ 14.64 m. | Q8 Let the pedestal be h m. From the point at distance d: tan 45° = h/d, so d = h. tan 60° = (h + 1.6)/d, so h + 1.6 = h√3, h(√3 − 1) = 1.6, h = 1.6/(√3 − 1) = 0.8(√3 + 1) ≈ 2.19 m. | Q9 Let the tower be 50 m and the building h m, with distance d between their feet. tan 60° = 50/d, so d = 50/√3. tan 30° = h/d, so h = 50/√3 × 1/√3 = 50/3 ≈ 16.67 m. | Q10 Let the height be h, the distances from the point be x (pole at 60°) and 80 − x (pole at 30°). tan 60° = h/x gives h = x√3. tan 30° = h/(80 − x) gives h = (80 − x)/√3. So 3x = 80 − x, x = 20. h = 20√3 m ≈ 34.64 m. The point is 20 m from the first pole and 60 m from the second. | Q11 Let the tower be AB = h, BC = x (the width of the canal), CD = 20 m. tan 60° = h/x gives h = x√3. tan 30° = h/(x + 20) gives h√3 = x + 20. Put h = x√3: 3x = x + 20, x = 10. h = 10√3 m ≈ 17.32 m; the width is 10 m. | Q12 The building is 7 m; the foot of the cable tower is seen at 45° depression, so the distance between them = 7/tan 45° = 7 m. From the building top the tower's top is seen at 60° elevation: the extra height = 7 tan 60° = 7√3. Height of the tower = 7 + 7√3 = 7(1 + √3) ≈ 19.12 m. | Q13 With the lighthouse of height 75 m, the nearer ship (45°) is at 75/tan 45° = 75 m and the farther (30°) at 75/tan 30° = 75√3 m. Distance between ships = 75(√3 − 1) ≈ 54.9 m. | Q14 The balloon is 88.2 − 1.2 = 87 m above the girl's eye. First position: horizontal distance = 87/tan 60° = 87/√3 = 29√3. Second: 87/tan 30° = 87√3. Distance travelled = 87√3 − 29√3 = 58√3 m ≈ 100.46 m. | Q15 Let the tower be h. At 30° the car is h√3 from the foot; at 60° it is h/√3 from the foot. Distance covered in 6 s = h√3 − h/√3 = 2h/√3. The remaining distance is h/√3, which is half of that, so the remaining time is 6/2 = 3 seconds. | Q16 Let the tower be h, and the angles be θ (at the point 9 m away) and 90° − θ (at the point 4 m away). tan (90° − θ) = h/4 and tan θ = h/9. Multiply: tan θ × tan (90° − θ) = 1, so (h/9)(h/4) = 1, h² = 36, h = 6 m. | Q17 (i) At Q the angle of depression is 45°, so AQ = AB/tan 45° = 50 m. (ii) ∠PBA = 90° − 30° = 60° and ∠QBA = 90° − 45° = 45° (angle of depression is measured from the horizontal BX, which is perpendicular to AB). (iii) PA = 50/tan 30° = 50√3 m, so PQ = PA − QA = 50√3 − 50 = 50(√3 − 1) ≈ 36.6 m. (iv) QA = 50 m = 0.05 km in 10 minutes = 1/6 hour. Speed = 0.05/(1/6) = 0.3 km/h. | Q18 sin 60° = h/30, h = 30 × √3/2 = 15√3 m: option (d). | Q19 tan θ = 6/(2√3) = √3, so θ = 60°: option (a). | Q20 Let the height be h. At distance a, angle 30°: tan 30° = h/a so a = h√3. At distance b, angle 60°: tan 60° = h/b so b = h/√3. Then ab = h², h = √(ab): option (c). | Q21 Ladder length = √(6² + 8²) = 10 m, so A is true. The angle θ has tan θ = 8/6 = 4/3, which is not tan 60° = √3, so R is false. Option (c). | Q22 Statement (i): tan 30° = h/100, h = 100/√3, not 100√3, so (i) is incorrect. Statement (ii): shadow = height means tan θ = 1, θ = 45°, correct. Option (d).",
      "sections": [
        {
          "title": "Exercise 9.1",
          "questions": [
            {
              "video": "heights and distances class 10 maths",
              "id": "m10en9-91-1",
              "no": 1,
              "text": "A circus artist is climbing a 20 m long rope, which is tightly stretched and tied from the top of a vertical pole to the ground. Find the height of the pole, if the angle made by the rope with the ground level is 30° (see Fig. 9.11). [Fig. 9.11: right triangle ABC, right-angled at B; vertical pole AB, ground BC, rope AC = 20 m, ∠C = 30°.]"
            },
            {
              "video": "heights and distances class 10 maths",
              "id": "m10en9-91-2",
              "no": 2,
              "text": "A tree breaks due to storm and the broken part bends so that the top of the tree touches the ground making an angle 30° with it. The distance between the foot of the tree to the point where the top touches the ground is 8 m. Find the height of the tree."
            },
            {
              "video": "heights and distances class 10 maths",
              "id": "m10en9-91-3",
              "no": 3,
              "text": "A contractor plans to install two slides for the children to play in a park. For the children below the age of 5 years, she prefers to have a slide whose top is at a height of 1.5 m, and is inclined at an angle of 30° to the ground, whereas for elder children, she wants to have a steep slide at a height of 3 m, and inclined at an angle of 60° to the ground. What should be the length of the slide in each case?"
            },
            {
              "video": "heights and distances class 10 maths",
              "id": "m10en9-91-4",
              "no": 4,
              "text": "The angle of elevation of the top of a tower from a point on the ground, which is 30 m away from the foot of the tower, is 30°. Find the height of the tower."
            },
            {
              "video": "heights and distances class 10 maths",
              "id": "m10en9-91-5",
              "no": 5,
              "text": "A kite is flying at a height of 60 m above the ground. The string attached to the kite is temporarily tied to a point on the ground. The inclination of the string with the ground is 60°. Find the length of the string, assuming that there is no slack in the string."
            },
            {
              "video": "heights and distances class 10 maths",
              "id": "m10en9-91-6",
              "no": 6,
              "text": "A 1.5 m tall boy is standing at some distance from a 30 m tall building. The angle of elevation from his eyes to the top of the building increases from 30° to 60° as he walks towards the building. Find the distance he walked towards the building."
            },
            {
              "video": "heights and distances class 10 maths",
              "id": "m10en9-91-7",
              "no": 7,
              "text": "From a point on the ground, the angles of elevation of the bottom and the top of a transmission tower fixed at the top of a 20 m high building are 45° and 60° respectively. Find the height of the tower."
            },
            {
              "video": "heights and distances class 10 maths",
              "id": "m10en9-91-8",
              "no": 8,
              "text": "A statue, 1.6 m tall, stands on the top of a pedestal. From a point on the ground, the angle of elevation of the top of the statue is 60° and from the same point the angle of elevation of the top of the pedestal is 45°. Find the height of the pedestal."
            },
            {
              "video": "heights and distances class 10 maths",
              "id": "m10en9-91-9",
              "no": 9,
              "text": "The angle of elevation of the top of a building from the foot of the tower is 30° and the angle of elevation of the top of the tower from the foot of the building is 60°. If the tower is 50 m high, find the height of the building."
            },
            {
              "video": "heights and distances class 10 maths",
              "id": "m10en9-91-10",
              "no": 10,
              "text": "Two poles of equal heights are standing opposite each other on either side of the road, which is 80 m wide. From a point between them on the road, the angles of elevation of the top of the poles are 60° and 30°, respectively. Find the height of the poles and the distances of the point from the poles."
            },
            {
              "video": "heights and distances class 10 maths",
              "id": "m10en9-91-11",
              "no": 11,
              "text": "A TV tower stands vertically on a bank of a canal. From a point on the other bank directly opposite the tower, the angle of elevation of the top of the tower is 60°. From another point 20 m away from this point on the line joining this point to the foot of the tower, the angle of elevation of the top of the tower is 30° (see Fig. 9.12). Find the height of the tower and the width of the canal. [Fig. 9.12: tower AB stands at B on one bank; points C and D are on the line from B across the canal with CD = 20 m, C nearer to B; angle of elevation of A is 60° from C and 30° from D.]"
            },
            {
              "video": "heights and distances class 10 maths",
              "id": "m10en9-91-12",
              "no": 12,
              "text": "From the top of a 7 m high building, the angle of elevation of the top of a cable tower is 60° and the angle of depression of its foot is 45°. Determine the height of the tower."
            },
            {
              "video": "heights and distances class 10 maths",
              "id": "m10en9-91-13",
              "no": 13,
              "text": "As observed from the top of a 75 m high lighthouse from the sea-level, the angles of depression of two ships are 30° and 45°. If one ship is exactly behind the other on the same side of the lighthouse, find the distance between the two ships."
            },
            {
              "video": "heights and distances class 10 maths",
              "id": "m10en9-91-14",
              "no": 14,
              "text": "A 1.2 m tall girl spots a balloon moving with the wind in a horizontal line at a height of 88.2 m from the ground. The angle of elevation of the balloon from the eyes of the girl at any instant is 60°. After some time, the angle of elevation reduces to 30° (see Fig. 9.13). Find the distance travelled by the balloon during the interval. [Fig. 9.13: girl on the left; balloon at two positions on a horizontal line 88.2 m above the ground, seen at 60° (nearer position) and 30° (farther position).]"
            },
            {
              "video": "heights and distances class 10 maths",
              "id": "m10en9-91-15",
              "no": 15,
              "text": "A straight highway leads to the foot of a tower. A man standing at the top of the tower observes a car at an angle of depression of 30°, which is approaching the foot of the tower with a uniform speed. Six seconds later, the angle of depression of the car is found to be 60°. Find the time taken by the car to reach the foot of the tower from this point."
            },
            {
              "video": "heights and distances class 10 maths",
              "id": "m10en9-91-16",
              "no": 16,
              "text": "The angles of elevation of the top of a tower from two points at a distance of 4 m and 9 m from the base of the tower and in the same straight line with it are complementary. Prove that the height of the tower is 6 m."
            },
            {
              "video": "heights and distances class 10 maths",
              "id": "m10en9-91-17",
              "no": 17,
              "text": "A lighthouse stands tall on a cliff by the sea, watching over ships that pass by. One day a ship is seen approaching the shore and from the top of the lighthouse, the angles of depression of the ship are observed to be 30° and 45° as it moves from point P to point Q. The height of the lighthouse is 50 metres (Fig. 9.14). Based on the information given above, answer the following questions: [Fig. 9.14: lighthouse AB with B at the top and A at the base; ship points P and Q lie on the sea line through A with P farther from A than Q; the angle of depression from B to P is 30° and to Q is 45°, measured from the horizontal BX.]",
              "parts": [
                "(i) Find the distance of the ship from the base of the lighthouse when it is at point Q, where the angle of depression is 45°.",
                "(ii) Find the measures of ∠PBA and ∠QBA.",
                "(iii) Find the distance travelled by the ship between points P and Q.",
                "(iv) If the ship continues moving towards the shore and takes 10 minutes to travel from Q to A, calculate the speed of the ship in km/h from Q to A."
              ]
            },
            {
              "video": "heights and distances class 10 maths",
              "id": "m10en9-91-18",
              "no": 18,
              "text": "A 30 m long rope is tightly stretched and tied from the top of a pole to the ground. If the rope makes an angle of 60° with the ground, the height of the pole is:\n(a) 10√3 m   (b) 30√3 m   (c) 15 m   (d) 15√3 m"
            },
            {
              "video": "heights and distances class 10 maths",
              "id": "m10en9-91-19",
              "no": 19,
              "text": "If a pole 6 m high casts a shadow 2√3 m long on the ground, then the Sun's elevation is\n(a) 60°   (b) 45°   (c) 30°   (d) 90°"
            },
            {
              "video": "heights and distances class 10 maths",
              "id": "m10en9-91-20",
              "no": 20,
              "text": "The angles of elevation of a tower from two points at a distance of a and b (a > b) from its foot and in the same straight line from it are 30° and 60°, then the height of the tower is\n(a) √(a + b)   (b) √(a − b)   (c) √(ab)   (d) √(a/b)"
            },
            {
              "video": "heights and distances class 10 maths",
              "id": "m10en9-91-21",
              "no": 21,
              "text": "Assertion (A): A ladder leaning against a wall stands at a horizontal distance of 6 m from the wall. If the height of the wall up to which the ladder reaches is 8 m, then the length of the ladder is 10 m.\nReason (R): The ladder makes an angle of 60° with the ground.\nChoose the correct option from the given alternatives.\n(a) Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of the Assertion (A).\n(b) Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of the Assertion (A).\n(c) Assertion (A) is true, but Reason (R) is false.\n(d) Assertion (A) is false, but Reason (R) is true."
            },
            {
              "video": "heights and distances class 10 maths",
              "id": "m10en9-91-22",
              "no": 22,
              "text": "Statement (i): If the angle of elevation of the top of a tower from a point on the ground 100 m away from the foot of the tower is 30°, then the height of the tower is 100√3 m.\nStatement (ii): If the length of the shadow of a vertical pole is equal to its height, then the angle of elevation of the Sun's altitude is 45°.\nChoose the correct alternative:\n(a) Both the statements (i) and (ii) are correct.\n(b) Both the statements (i) and (ii) are incorrect.\n(c) Statement (i) is correct but statement (ii) is incorrect.\n(d) Statement (i) is incorrect but statement (ii) is correct."
            }
          ]
        }
      ]
    },
    {
      "no": 10,
      "title": "Circles",
      "kind": "Geometry",
      "context": "Chapter 10: Circles (Class 10 Mathematics, SEBA, English medium). This chapter has Exercises 10.1 and 10.2 (both include extra MCQ, assertion-reason, match-the-column and case-study items). Answer in simple English and show every step. Where a question refers to a figure, the figure is described in square brackets; the textbook figure is the final reference.\nBasic terms: a tangent touches a circle at exactly one point (the point of contact); a secant cuts it in two points. A circle has infinitely many tangents, one at each point of the circle, and at most two parallel tangents (one at each end of a diameter). Number of tangents from a point: none from a point inside the circle, exactly one from a point on the circle, exactly two from a point outside the circle.\nTheorem 10.1: The tangent at any point of a circle is perpendicular to the radius through the point of contact. So if OP is the radius and PQ the tangent, angle OPQ = 90 degrees, and OQ squared = OP squared + PQ squared (Pythagoras). The perpendicular to a tangent at its point of contact passes through the centre.\nTheorem 10.2: The lengths of the two tangents drawn from an external point to a circle are equal (proof: RHS congruence of triangles OQP and ORP, or Pythagoras). Also the centre lies on the bisector of the angle between the two tangents, so angle OPQ = angle OPR, and angle between tangents + angle subtended at centre by the chord of contact = 180 degrees.\nUseful results and tips: length of tangent = square root of (d squared - r squared), where d is the distance of the external point from the centre. For a circle inside a triangle (incircle) the tangent lengths from each vertex are equal (AD = AF, BD = BE, CE = CF), so semi-perimeter s gives AD = s - BC etc. A quadrilateral circumscribing a circle has AB + CD = AD + BC. In concentric circles, a chord of the larger circle touching the smaller one is bisected at the point of contact. In proofs, always join the centre to the point of contact and state 'radius is perpendicular to tangent' first.\nAnswer key. Ex 10.1: Q1 Infinitely many (one at every point of the circle). | Q2 (i) one (ii) secant (iii) two (iv) point of contact. | Q3 (D). OP is perpendicular to PQ, so PQ squared = OQ squared - OP squared = 144 - 25 = 119, PQ = √119 cm. | Q4 Draw a circle with centre O and a given line l. Draw the radius OP perpendicular to l (P on the circle); the line through P parallel to l is perpendicular to OP, so it is a tangent at P. Draw another line parallel to l through a point inside the circle (between O and P); it cuts the circle at two points, so it is a secant. | Q5 (B). AP is perpendicular to OP, so OP squared = 25 squared - 24 squared = 49, radius 7 cm, diameter 14 cm. | Q6 (D). The common chord AB is perpendicular to the line of centres OO', so angle OMA = 90 degrees. | Q7 (A). Radius = 3 cm, OP = 5 cm, angle OTP = 90 degrees, so PT squared = 25 - 9 = 16, PT = 4 cm. A is true and R is true and R explains A. | Q8 (A). Radii to the points of contact of parallel tangents are both perpendicular to the tangents, so they lie on one straight line; the segment joining the points of contact is a diameter. | Q9 (B). The chord and the two radii form an equilateral triangle, so the angle at the centre is 60 degrees. | Q10 Angle OTP = 90 degrees, so angle OPT + angle POT = 180 - 90 = 90 degrees.\nEx 10.2: Q1 (A) 7 cm. Radius squared = 25 squared - 24 squared = 49, so r = 7 cm. | Q2 (B) 70 degrees. In quadrilateral OPTQ angles P and Q are 90 degrees, so angle PTQ = 360 - 90 - 90 - 110 = 70 degrees. | Q3 (A) 50 degrees. Angle OPA = 40 degrees (half of 80, OP bisects the angle) and angle OAP = 90 degrees, so angle POA = 180 - 90 - 40 = 50 degrees. | Q4 Let AB be a diameter with tangents at A and B. Each tangent is perpendicular to the radius through its point of contact, so both are perpendicular to AB. Alternate (interior) angles are 90 degrees each and equal, so the tangents are parallel. | Q5 Let PQ be the tangent at P and suppose the perpendicular to PQ at P does not pass through the centre O. Join OP. OP is also perpendicular to PQ (Theorem 10.1), giving two different perpendiculars to PQ at the same point P, which is impossible. So the perpendicular at P passes through O. | Q6 Tangent is perpendicular to radius: r squared = 5 squared - 4 squared = 9, r = 3 cm. | Q7 Let the chord AB of the larger circle touch the smaller one at P. OP = 3 is perpendicular to AB, so AP squared = 5 squared - 3 squared = 16, AP = 4. P is the midpoint, so AB = 8 cm. | Q8 Tangents from an external point are equal: AP = AS, BP = BQ, CR = CQ, DR = DS. Add: AP + BP + CR + DR = AS + BQ + CQ + DS, i.e. AB + CD = AD + BC. | Q9 Join OA, OB, OC. Triangles OPA and OCA: OP = OC, AP = AC (tangents), OA common, so angle AOP = angle AOC. Similarly angle BOQ = angle BOC. POQ is a diameter, so 2 angle AOC + 2 angle BOC = 180 degrees, giving angle AOB = 90 degrees. | Q10 Let tangents PT and PQ touch the circle at A and B. In quadrilateral OAPB angles at A and B are 90 degrees, so angle APB + angle AOB = 360 - 180 = 180 degrees; they are supplementary. | Q11 In parallelogram ABCD circumscribing a circle, AB + CD = AD + BC. Since AB = CD and AD = BC, 2AB = 2AD, so AB = AD. All four sides are equal, so ABCD is a rhombus. | Q12 Tangents from C are 6, from B are 8; let the tangent from A be x. Sides: AB = x + 8, AC = x + 6, BC = 14, s = x + 14. Area = r s = 4(x + 14). By Heron, area squared = (x + 14)(x)(6)(8) = 48x(x + 14). So 16(x + 14) squared = 48x(x + 14), giving x + 14 = 3x, x = 7. AB = 15 cm, AC = 13 cm. | Q13 Let the tangents from A, B, C, D be equal in pairs, so OA, OB, OC, OD bisect the angles at the vertices. Let the angles at O be 1 to 8 around the point. Then 2(angle 1 + angle 4 + angle 5 + angle 8) = 360, so angle AOB + angle COD = 180 degrees, and similarly angle BOC + angle DOA = 180 degrees. | Q14 Only 2 (one at each end of the diameter). | Q15 PA = PB = 5 and angle APB = 60, so angles PAB = PBA = 60 and triangle PAB is equilateral; AB = 5 cm. | Q16 OT = 12, PT = 16, angle OTP = 90, so OP = √(144 + 256) = 20. OQ = 12 (radius), so PQ = 20 - 12 = 8 cm. | Q17 (B). BC squared = OB squared - OC squared = 225 - 81 = 144, BC = 12. BD = BC = 12, so BC + BD = 24 cm. | Q18 (C). Tangents from an external point are equal so they subtend equal angles at the centre (P true), and OP bisects the angle between them (Q true). | Q19 (B). s = (12 + 8 + 10)/2 = 15. AD = s - BC = 7, BE = s - CA = 5, CF = s - AB = 3. Directly, AD = AF = x, BD = BE = y, CE = CF = z with x + y = 12, y + z = 8, x + z = 10: x = 7, y = 5, z = 3. So P = 7 cm (3), Q = 5 cm (4), R = 3 cm (1). S: area of OAB = (1/2)(12)(r) = 24, r = 4 cm (2). Order P3, Q4, R1, S2. | Q20 (B). PQ = PR, angle P = 30, so angle RQP = angle QRP = 75. Angle ORP = 90. Angle ROQ = 180 - 30 = 150. Angle ORQ = 90 - 75 = 15. Values: P (ORP) = 90, Q (RQP) = 75, R (ORQ) = 15, S (ROQ) = 150. Decreasing order: S, P, Q, R. | Q21 (B). Tangents from P are equal: PQ = PR = 12. By symmetry PA = PB = 8, so AQ = AC = 12 - 8 = 4 and BR = BC = 4; BC = 4 cm. | Q22 (i) AR = AQ = 3 cm (A). (ii) CQ = CP = 8, so AC = AQ + CQ = 3 + 8 = 11 cm (D). (iii) AB = AR + RB = 3 + 6 = 9, BC = 14, AC = 11; perimeter = 34 cm (B). (iv) Area of OBC = (1/2) × BC × r = (1/2)(14)(4) = 28 cm squared (D).",
      "sections": [
        {
          "title": "Exercise 10.1",
          "questions": [
            {
              "video": "tangent to a circle class 10 maths",
              "id": "m10en10-101-1",
              "no": 1,
              "text": "How many tangents can a circle have?"
            },
            {
              "video": "tangent to a circle class 10 maths",
              "id": "m10en10-101-2",
              "no": 2,
              "text": "Fill in the blanks: (i) A tangent to a circle intersects it in ____ point(s). (ii) A line intersecting a circle in two points is called a ____. (iii) A circle can have ____ parallel tangents at the most. (iv) The common point of a tangent to a circle and the circle is called ____."
            },
            {
              "video": "tangent to a circle class 10 maths",
              "id": "m10en10-101-3",
              "no": 3,
              "text": "A tangent PQ at a point P of a circle of radius 5 cm meets a line through the centre O at a point Q so that OQ = 12 cm. Length PQ is: (A) 12 cm (B) 13 cm (C) 8.5 cm (D) √119 cm"
            },
            {
              "video": "tangent to a circle class 10 maths",
              "id": "m10en10-101-4",
              "no": 4,
              "text": "Draw a circle and two lines parallel to a given line such that one is a tangent and the other, a secant to the circle."
            },
            {
              "video": "tangent to a circle class 10 maths",
              "id": "m10en10-101-5",
              "no": 5,
              "text": "In Fig. 10.6, the length of the tangent AP, from an external point A is 24 cm. If the distance of the point A from the centre O of the circle is 25 cm, then the diameter of the circle is: (A) 15 cm (B) 14 cm (C) 7 cm (D) 12 cm\n[Fig. 10.6: circle with centre O; AP is a tangent of length 24 cm touching the circle at P (right angle at P); AO = 25 cm.]"
            },
            {
              "video": "tangent to a circle class 10 maths",
              "id": "m10en10-101-6",
              "no": 6,
              "text": "In Fig. 10.7, two circles with centres O and O' intersect each other at A and B. AB intersects OO' at M, then ∠OMA is: (A) 50° (B) 60° (C) 180° (D) 90°\n[Fig. 10.7: two intersecting circles with centres O and O'; common chord AB meets the line OO' at M.]"
            },
            {
              "video": "tangent to a circle class 10 maths",
              "id": "m10en10-101-7",
              "no": 7,
              "text": "Assertion (A): The length of the diameter of the circle with centre O is 6 cm. PT is a tangent from an external point P to the circle at the point T. Distance of point P from the centre O is 5 cm. Then the length of the tangent PT is 4 cm. (Fig. 10.8)\nReason (R): The radius through the point of contact of a tangent to a circle is perpendicular to the tangent.\n(A) Assertion (A) and Reason (R) both are true, Reason (R) is the correct explanation for Assertion (A)\n(B) Assertion (A) and Reason (R) both are true, Reason (R) is not the correct explanation for Assertion (A)\n(C) Assertion (A) is true but Reason (R) is false\n(D) Assertion (A) is false but Reason (R) is true\n[Fig. 10.8: circle with centre O, external point P, tangent PT touching the circle at T.]"
            },
            {
              "video": "tangent to a circle class 10 maths",
              "id": "m10en10-101-8",
              "no": 8,
              "text": "The line segment joining the points of contact of two parallel tangents to a circle is a/an: (i) radius of the circle (ii) diameter of the circle (iii) secant of the circle (iv) arc of the circle. Which of the above are correct? (A) Only (ii) (B) (i) and (ii) (C) Only (iii) (D) (i), (ii) and (iv)"
            },
            {
              "video": "tangent to a circle class 10 maths",
              "id": "m10en10-101-9",
              "no": 9,
              "text": "If a chord of a circle is equal to its radius then the angle subtended by the chord at the centre of the circle is: (A) 30° (B) 60° (C) 45° (D) 90°"
            },
            {
              "video": "tangent to a circle class 10 maths",
              "id": "m10en10-101-10",
              "no": 10,
              "text": "If PT is a tangent drawn from P to a circle, touching it at T and if O is the centre of the circle, find the sum of the measures of ∠OPT and ∠POT."
            }
          ]
        },
        {
          "title": "Exercise 10.2",
          "questions": [
            {
              "video": "tangents from an external point class 10 maths",
              "id": "m10en10-102-1",
              "no": 1,
              "text": "In Q.1 to 3, choose the correct option and give justification.\nFrom a point Q, the length of the tangent to a circle is 24 cm and the distance of Q from the centre is 25 cm. The radius of the circle is: (A) 7 cm (B) 12 cm (C) 15 cm (D) 24.5 cm"
            },
            {
              "video": "tangents from an external point class 10 maths",
              "id": "m10en10-102-2",
              "no": 2,
              "text": "In Fig. 10.15, if TP and TQ are the two tangents to a circle with centre O so that ∠POQ = 110°, then ∠PTQ is equal to: (A) 60° (B) 70° (C) 80° (D) 90°\n[Fig. 10.15: circle with centre O; tangents TP and TQ touch it at P and Q; ∠POQ = 110°.]"
            },
            {
              "video": "tangents from an external point class 10 maths",
              "id": "m10en10-102-3",
              "no": 3,
              "text": "If tangents PA and PB from a point P to a circle with centre O are inclined to each other at an angle of 80°, then ∠POA is equal to: (A) 50° (B) 60° (C) 70° (D) 80°"
            },
            {
              "video": "tangents from an external point class 10 maths",
              "id": "m10en10-102-4",
              "no": 4,
              "text": "Prove that the tangents drawn at the ends of a diameter of a circle are parallel."
            },
            {
              "video": "tangents from an external point class 10 maths",
              "id": "m10en10-102-5",
              "no": 5,
              "text": "Prove that the perpendicular at the point of contact to the tangent to a circle passes through the centre."
            },
            {
              "video": "tangents from an external point class 10 maths",
              "id": "m10en10-102-6",
              "no": 6,
              "text": "The length of a tangent from a point A at distance 5 cm from the centre of the circle is 4 cm. Find the radius of the circle."
            },
            {
              "video": "tangents from an external point class 10 maths",
              "id": "m10en10-102-7",
              "no": 7,
              "text": "Two concentric circles are of radii 5 cm and 3 cm. Find the length of the chord of the larger circle which touches the smaller circle."
            },
            {
              "video": "tangents from an external point class 10 maths",
              "id": "m10en10-102-8",
              "no": 8,
              "text": "A quadrilateral ABCD is drawn to circumscribe a circle (see Fig. 10.16). Prove that AB + CD = AD + BC.\n[Fig. 10.16: quadrilateral ABCD whose sides AB, BC, CD, DA touch the circle at P, Q, R, S respectively.]"
            },
            {
              "video": "tangents from an external point class 10 maths",
              "id": "m10en10-102-9",
              "no": 9,
              "text": "In Fig. 10.17, XY and X'Y' are two parallel tangents to a circle with centre O and another tangent AB with point of contact C intersecting XY at A and X'Y' at B. Prove that ∠AOB = 90°.\n[Fig. 10.17: XY touches the circle at P and X'Y' at Q (PQ is a diameter through O); tangent AB touches at C, with A on XY and B on X'Y'.]"
            },
            {
              "video": "tangents from an external point class 10 maths",
              "id": "m10en10-102-10",
              "no": 10,
              "text": "Prove that the angle between the two tangents drawn from an external point to a circle is supplementary to the angle subtended by the line-segment joining the points of contact at the centre."
            },
            {
              "video": "tangents from an external point class 10 maths",
              "id": "m10en10-102-11",
              "no": 11,
              "text": "Prove that the parallelogram circumscribing a circle is a rhombus."
            },
            {
              "video": "tangents from an external point class 10 maths",
              "id": "m10en10-102-12",
              "no": 12,
              "text": "A triangle ABC is drawn to circumscribe a circle of radius 4 cm such that the segments BD and DC into which BC is divided by the point of contact D are of lengths 8 cm and 6 cm respectively (see Fig. 10.18). Find the sides AB and AC.\n[Fig. 10.18: triangle ABC with the incircle (centre O, radius 4 cm) touching BC at D; DC = 6 cm, DB = 8 cm.]"
            },
            {
              "video": "tangents from an external point class 10 maths",
              "id": "m10en10-102-13",
              "no": 13,
              "text": "Prove that opposite sides of a quadrilateral circumscribing a circle subtend supplementary angles at the centre of the circle."
            },
            {
              "video": "tangents from an external point class 10 maths",
              "id": "m10en10-102-14",
              "no": 14,
              "text": "What is the maximum number of parallel tangents a circle can have on a diameter?"
            },
            {
              "video": "tangents from an external point class 10 maths",
              "id": "m10en10-102-15",
              "no": 15,
              "text": "In Fig. 10.19, AP and BP are the tangents from an external point P to a circle with centre O such that PA = 5 cm and ∠APB = 60°. Find the length of the chord AB.\n[Fig. 10.19: tangents PA and PB touch the circle at A and B; chord AB is drawn; ∠APB = 60°.]"
            },
            {
              "video": "tangents from an external point class 10 maths",
              "id": "m10en10-102-16",
              "no": 16,
              "text": "In Fig. 10.20, OT is a radius and PT is a tangent to the circle. If OT = 12 cm and PT = 16 cm, find PQ.\n[Fig. 10.20: circle with centre O; PT is a tangent at T; OP cuts the circle at Q.]"
            },
            {
              "video": "tangents from an external point class 10 maths",
              "id": "m10en10-102-17",
              "no": 17,
              "text": "In Fig. 10.21, if OC = 9 cm and OB = 15 cm then BC + BD is equal to: (A) 12 cm (B) 24 cm (C) 27 cm (D) 30 cm\n[Fig. 10.21: B is an external point; BC and BD are tangents touching the circle (centre O) at C and D; OC = 9 cm, OB = 15 cm.]"
            },
            {
              "video": "tangents from an external point class 10 maths",
              "id": "m10en10-102-18",
              "no": 18,
              "text": "Which of the following statements is true or false?\nP) Two tangents drawn from an external point to a circle subtend equal angles at the centre of the circle.\nQ) Two tangents drawn from an external point P to a circle are equally inclined to the segment joining the centre to the point P.\n(A) P is true, Q is false (B) P is false, Q is true (C) Both P and Q are true (D) Both P and Q are false"
            },
            {
              "video": "tangents from an external point class 10 maths",
              "id": "m10en10-102-19",
              "no": 19,
              "text": "From Fig. 10.22, match the columns if the lengths of sides AB, BC, CA are 12 cm, 8 cm and 10 cm respectively.\nColumn (i): P) Length of AD  Q) Length of BE  R) Length of CF  S) If area of ΔOAB = 24 cm², the radius of the circle is\nColumn (ii): 1) 3 cm  2) 4 cm  3) 7 cm  4) 5 cm\nChoose the correct option (P, Q, R, S): (A) 4, 1, 2, 3 (B) 3, 4, 1, 2 (C) 1, 3, 2, 4 (D) 2, 4, 3, 1\n[Fig. 10.22: triangle ABC with its incircle (centre O) touching AB at D, BC at E and CA at F.]"
            },
            {
              "video": "tangents from an external point class 10 maths",
              "id": "m10en10-102-20",
              "no": 20,
              "text": "In Fig. 10.23, angles are jumbled links. Their measures are in the statements P to S.\nP) Measure of ∠ORP  Q) Measure of ∠RQP  R) Measure of ∠ORQ  S) Measure of ∠ROQ\nChoose the option that represents the correct decreasing sequence of measure of the angles: (A) P, Q, R, S (B) S, P, Q, R (C) Q, R, P, S (D) R, S, Q, P\n[Fig. 10.23: circle with centre O; PQ and PR are tangents from P touching at Q and R; ∠QPR = 30°; OQ, OR, RQ and a chord RS are drawn.]"
            },
            {
              "video": "tangents from an external point class 10 maths",
              "id": "m10en10-102-21",
              "no": 21,
              "text": "In Fig. 10.24, PQ and PR are tangents to a circle with centre O. ACB is another tangent touching the circle at C. If PQ = 12 cm and BP = 8 cm then the length of BC is: (A) 2 cm (B) 4 cm (C) 6 cm (D) 8 cm\n[Fig. 10.24: P is an external point; PQ and PR touch the circle at Q and R; tangent AB touches at C, with A on PQ and B on PR; ACB is perpendicular to the line OP and PA = PB.]"
            },
            {
              "video": "tangents from an external point class 10 maths",
              "id": "m10en10-102-22",
              "no": 22,
              "text": "A round clock is fitted inside a triangular glass frame as shown in Fig. 10.25. It is given that BP = 6 cm, CP = 8 cm and AQ = 3 cm.\n(i) The length of AR is: (A) 3 cm (B) 6 cm (C) 8 cm (D) 9 cm\n(ii) The length of AC is: (A) 6 cm (B) 8 cm (C) 9 cm (D) 11 cm\n(iii) The perimeter of the triangle ABC is: (A) 17 cm (B) 34 cm (C) 38 cm (D) 42 cm\n(iv) If the radius of the circle is 4 cm, then the area of ΔOBC is: (A) 12 cm² (B) 18 cm² (C) 24 cm² (D) 28 cm²\n[Fig. 10.25: circular clock (centre O) inscribed in triangle ABC; it touches BC at P, AC at Q and AB at R.]"
            }
          ]
        }
      ]
    },
    {
      "no": 11,
      "title": "Areas Related to Circles",
      "kind": "Mensuration",
      "context": "Chapter 11: Areas Related to Circles (Class 10 Mathematics, SEBA, English medium). This chapter has one exercise, Exercise 11 (printed as 'Exercise 11' with 20 questions, including MCQ, assertion-reason, match-the-column and case-study items). Use pi = 22/7 unless stated otherwise. Answer in simple English and show every step. Where a question refers to a figure, the figure is described in square brackets; the textbook figure is the final reference.\nBasic formulae: circumference of a circle = 2 pi r; area of a circle = pi r squared. A sector is the region between two radii and the arc; a segment is the region between a chord and its arc. Unless stated, 'sector' and 'segment' mean the minor ones. For a sector of angle theta (degrees): length of arc = (theta/360) × 2 pi r; area of sector = (theta/360) × pi r squared; perimeter of sector = arc length + 2r.\nSegments: area of the minor segment = area of the sector - area of the triangle formed by the two radii and the chord. Area of the triangle with two sides r and included angle theta = (1/2) r squared sin theta (for 60 degrees: (√3/4) r squared; for 90 degrees: (1/2) r squared; for 120 degrees: (√3/4) r squared). Area of major sector = pi r squared - area of minor sector; area of major segment = pi r squared - area of minor segment.\nTips: a quadrant is a sector of 90 degrees; a semicircle is 180 degrees. The minute hand turns 6 degrees per minute (5 minutes = 30 degrees). Where a question says 'use pi = 3.14' or 'use √3 = 1.73', use exactly those values. For a segment of a chord subtending 90 degrees in a circle of radius r: area = r squared (pi - 2)/4. Check units (cm squared, m squared).\nAnswer key. Ex 11: Q1 Area = (60/360) × (22/7) × 36 = 132/7 cm squared (about 18.86). | Q2 2 pi r = 22, so r = 7/2. Quadrant area = (1/4)(22/7)(7/2)(7/2) = 77/8 cm squared. | Q3 In 5 minutes the hand turns 30 degrees. Area = (30/360)(22/7)(14)(14) = 154/3 cm squared. | Q4 Sector = (90/360)(3.14)(100) = 78.5. Triangle = (1/2)(10)(10) = 50. (i) Minor segment = 78.5 - 50 = 28.5 cm squared. (ii) Major sector = 3.14 × 100 - 78.5 = 235.5 cm squared. | Q5 (i) Arc = (60/360)(2)(22/7)(21) = 22 cm. (ii) Sector = (60/360)(22/7)(21)(21) = 231 cm squared. (iii) Triangle with 60 degrees at the centre is equilateral with side 21: area = (√3/4)(441) = 441√3/4. Segment = 231 - 441√3/4 cm squared (about 40.04). | Q6 Sector = (60/360)(3.14)(225) = 117.75. Triangle = (√3/4)(225) = (1.73/4)(225) = 97.3125. Minor segment = 117.75 - 97.3125 = 20.4375 cm squared. Major segment = 3.14 × 225 - 20.4375 = 706.5 - 20.4375 = 686.0625 cm squared. | Q7 Sector = (120/360)(3.14)(144) = 150.72. Triangle: height = 12 cos 60 = 6, half-base = 12 sin 60 = 6√3, so area = (1/2)(12√3)(6) = 36√3 = 62.28. Segment = 150.72 - 62.28 = 88.44 cm squared. | Q8 (i) Grazing region is a quadrant of radius 5: (1/4)(3.14)(25) = 19.625 m squared. (ii) With 10 m rope: (1/4)(3.14)(100) = 78.5 m squared. Increase = 78.5 - 19.625 = 58.875 m squared (the book prints cm squared, but the unit is m squared). | Q9 (i) Wire = circumference + 5 diameters = 2(22/7)(17.5) + 5 × 35 = 110 + 175 = 285 mm. (ii) Each sector = (1/10)(22/7)(17.5)(17.5) = 385/4 mm squared (96.25). | Q10 8 equal ribs: each sector angle = 45 degrees. Area = (45/360)(22/7)(45)(45) = 22275/28 cm squared (about 795.5). | Q11 Two wipers, each a sector of 115 degrees and radius 25: total = 2 × (115/360)(22/7)(625) = 158125/126 cm squared (about 1254.96). | Q12 Area = (80/360)(3.14)(16.5)(16.5) = 189.97 km squared. | Q13 Hexagon inscribed in the circle has side 28 cm: area = 6 × (√3/4)(28)(28) = 6 × (1.7/4)(784) = 6 × 333.2 = 1999.2. Circle area = (22/7)(784) = 2464. Designs area = 2464 - 1999.2 = 464.8 cm squared. Cost = 464.8 × 0.35 = Rs 162.68. | Q14 (D). (p/360) pi R squared equals (p/720) × 2 pi R squared. | Q15 (D). (i) Equilateral triangle of side r: (√3/4) r squared, true. (ii) Right triangle with legs r, r: (1/2) r squared, true. (iii) (1/2) r squared sin 120 = (√3/4) r squared, true. All true. | Q16 (C). The shaded part is two quadrants = half the circle = 308, so the circle's area is 616: pi r squared = 616, r squared = 196, r = 14, AC = 28 cm. | Q17 (D). Chord 8 means 2a = 8, a = 4, radius = 4√2. Segment = sector - triangle = 8 pi - 16 = 8(pi - 2). So A (8(pi + 2)) is false. The reason: chord 2a, r squared = 2a squared, segment = (pi a squared)/2 - a squared = (pi - 2) a squared / 2, which is true. | Q18 (C). Both formulas are correct (perimeter of sector = l + 2r). | Q19 (B). P: area of the ring sector = (30/360)(22/7)(42 squared - 14 squared) = (1/12)(22/7)(1568) = 410.67 (3). Q: the area is that of the 120 degree sector, (120/360)(22/7)(196) = 205.33 (4). R: segment with 90 degrees, r = 14: (1/4)(22/7)(196) - (1/2)(196) = 154 - 98 = 56 (1). S: quadrant (1/4)(22/7)(3.5 squared) = 9.625 minus triangle ODB (1/2)(3.5)(2) = 3.5, so 6.125 (2). Order P3, Q4, R1, S2. | Q20 r = 28. (i) Children's area (120 degrees) = (1/3)(22/7)(784) = 2464/3 m squared. (ii) The 120 degree part is split into a triangle (elders' sitting area, area (1/2)(784) sin 120 = 196√3) and the segment (walking zone): walking zone = 2464/3 - 196√3 m squared. (iii) Elders' sitting + exercise zone = 196√3 + (1/4)(22/7)(784) = 196√3 + 616 m squared. (iv) Garden (30 degrees) = (1/12)(22/7)(784) = 616/3; exercise = 616; total = 2464/3 m squared.",
      "sections": [
        {
          "title": "Exercise 11.1",
          "questions": [
            {
              "video": "area of sector and segment class 10 maths",
              "id": "m10en11-111-1",
              "no": 1,
              "text": "Find the area of a sector of a circle with radius 6 cm if angle of the sector is 60°."
            },
            {
              "video": "area of sector and segment class 10 maths",
              "id": "m10en11-111-2",
              "no": 2,
              "text": "Find the area of a quadrant of a circle whose circumference is 22 cm."
            },
            {
              "video": "area of sector and segment class 10 maths",
              "id": "m10en11-111-3",
              "no": 3,
              "text": "The length of the minute hand of a clock is 14 cm. Find the area swept by the minute hand in 5 minutes."
            },
            {
              "video": "area of sector and segment class 10 maths",
              "id": "m10en11-111-4",
              "no": 4,
              "text": "A chord of a circle of radius 10 cm subtends a right angle at the centre. Find the area of the corresponding: (i) minor segment (ii) major sector. (Use π = 3.14)"
            },
            {
              "video": "area of sector and segment class 10 maths",
              "id": "m10en11-111-5",
              "no": 5,
              "text": "In a circle of radius 21 cm, an arc subtends an angle of 60° at the centre. Find: (i) the length of the arc (ii) area of the sector formed by the arc (iii) area of the segment formed by the corresponding chord"
            },
            {
              "video": "area of sector and segment class 10 maths",
              "id": "m10en11-111-6",
              "no": 6,
              "text": "A chord of a circle of radius 15 cm subtends an angle of 60° at the centre. Find the areas of the corresponding minor and major segments of the circle. (Use π = 3.14 and √3 = 1.73)"
            },
            {
              "video": "area of sector and segment class 10 maths",
              "id": "m10en11-111-7",
              "no": 7,
              "text": "A chord of a circle of radius 12 cm subtends an angle of 120° at the centre. Find the area of the corresponding segment of the circle. (Use π = 3.14 and √3 = 1.73)"
            },
            {
              "video": "area of sector and segment class 10 maths",
              "id": "m10en11-111-8",
              "no": 8,
              "text": "A horse is tied to a peg at one corner of a square shaped grass field of side 15 m by means of a 5 m long rope (see Fig. 11.8). Find (i) the area of that part of the field in which the horse can graze. (ii) the increase in the grazing area if the rope were 10 m long instead of 5 m. (Use π = 3.14)\n[Fig. 11.8: square field with a horse tied at one corner.]"
            },
            {
              "video": "area of sector and segment class 10 maths",
              "id": "m10en11-111-9",
              "no": 9,
              "text": "A brooch is made with silver wire in the form of a circle with diameter 35 mm. The wire is also used in making 5 diameters which divide the circle into 10 equal sectors as shown in Fig. 11.9. Find: (i) the total length of the silver wire required. (ii) the area of each sector of the brooch.\n[Fig. 11.9: a circular brooch divided into 10 equal sectors by 5 diameters.]"
            },
            {
              "video": "area of sector and segment class 10 maths",
              "id": "m10en11-111-10",
              "no": 10,
              "text": "An umbrella has 8 ribs which are equally spaced (see Fig. 11.10). Assuming umbrella to be a flat circle of radius 45 cm, find the area between the two consecutive ribs of the umbrella.\n[Fig. 11.10: an umbrella seen from the side and from above with 8 ribs.]"
            },
            {
              "video": "area of sector and segment class 10 maths",
              "id": "m10en11-111-11",
              "no": 11,
              "text": "A car has two wipers which do not overlap. Each wiper has a blade of length 25 cm sweeping through an angle of 115°. Find the total area cleaned at each sweep of the blades."
            },
            {
              "video": "area of sector and segment class 10 maths",
              "id": "m10en11-111-12",
              "no": 12,
              "text": "To warn ships for underwater rocks, a lighthouse spreads a red coloured light over a sector of angle 80° to a distance of 16.5 km. Find the area of the sea over which the ships are warned. (Use π = 3.14)"
            },
            {
              "video": "area of sector and segment class 10 maths",
              "id": "m10en11-111-13",
              "no": 13,
              "text": "A round table cover has six equal designs as shown in Fig. 11.11. If the radius of the cover is 28 cm, find the cost of making the designs at the rate of Rs 0.35 per cm². (Use √3 = 1.7)\n[Fig. 11.11: a circle of radius 28 cm with a regular hexagon inscribed in it; the six segments between the hexagon and the circle are the designs.]"
            },
            {
              "video": "area of sector and segment class 10 maths",
              "id": "m10en11-111-14",
              "no": 14,
              "text": "Tick the correct answer in the following: Area of a sector of angle p (in degrees) of a circle with radius R is: (A) p/180 × 2πR (B) p/180 × πR² (C) p/360 × 2πR (D) p/720 × 2πR²"
            },
            {
              "video": "area of sector and segment class 10 maths",
              "id": "m10en11-111-15",
              "no": 15,
              "text": "OAPB is the sector of a circle with centre O and radius r, as shown in different figures.\n(i) If ∠AOB = 60°, then the area of the equilateral triangle AOB is (√3/4) × r² [Fig. 11.12 (a)]\n(ii) If ∠AOB = 90°, then the area of the right angled triangle AOB is (1/2) r² [Fig. 11.12 (b)]\n(iii) If ∠AOB = 120°, then the area of the isosceles triangle AOB is (√3/4) r² [Fig. 11.12 (c)]\nWhich of the above statements are true? (A) Only (i) is true (B) Only (i) & (ii) are true (C) Only (ii) and (iii) are true (D) All (i), (ii) & (iii) are true."
            },
            {
              "video": "area of sector and segment class 10 maths",
              "id": "m10en11-111-16",
              "no": 16,
              "text": "AC and BD are two perpendicular diameters of a circle ABCD with centre at O. It is given that the area of the shaded portion is 308 cm². What is the measure of length AC? (A) 7 cm (B) 14 cm (C) 28 cm (D) 616 cm\n[Fig. 11.13: circle with perpendicular diameters AC and BD; the two opposite quadrants (the one between A and B, and the one between C and D) are shaded.]"
            },
            {
              "video": "area of sector and segment class 10 maths",
              "id": "m10en11-111-17",
              "no": 17,
              "text": "Assertion (A): The area of a segment of a circle formed by a chord of length 8 cm subtending an angle of 90° at the centre is 8(π + 2) cm².\nReason (R): The area of a segment of a circle formed by a chord of length 2a subtending an angle 90° at the centre is (π − 2) a²/2 sq. unit.\n(A) A and R both are true and R is the correct explanation of A (B) A and R both are true but R is not the correct explanation of A (C) A is true but R is false (D) A is false but R is true"
            },
            {
              "video": "area of sector and segment class 10 maths",
              "id": "m10en11-111-18",
              "no": 18,
              "text": "Which of the following statements is true or false?\nP) Area and perimeter of the sector of a circle with r as the radius, θ as the angle of the sector and l unit as the length of the arc of the sector of angle θ are (θ/360) × πr² and l + 2r.\nQ) Area of a circle is πr² and perimeter or circumference of the same circle is 2πr, where r is the radius of the circle.\n(A) P is true, Q is false (B) P is false, Q is true (C) Both P and Q are true (D) Both P and Q are false."
            },
            {
              "video": "area of sector and segment class 10 maths",
              "id": "m10en11-111-19",
              "no": 19,
              "text": "Match the columns.\nP) AB and CD are arcs of two concentric circles of radii 42 cm and 14 cm with the centre O, as shown in Fig. 11.14 (a). The area of the shaded region is ... [Fig. 11.14 (a): sector of angle 30° with OA = 42 cm and OC = 14 cm; the shaded region is the ring-shaped part between the two arcs.]\nQ) In Fig. 11.14 (b), the area of the shaded region is ... [circle of radius 14 cm, chord AB subtending 120° at the centre O.]\nR) In Fig. 11.14 (c), the area of the segment APB is ... [circle of radius 14 cm, chord AB subtending 90° at O.]\nS) In Fig. 11.14 (d), OACB is a quadrant of a circle with centre O and radius 3.5 cm. If OD = 2 cm, the area of the shaded region is ... [shaded region = quadrant minus triangle ODB.]\nColumn II: 1) 56 cm²  2) 6.125 cm²  3) 410.67 cm²  4) 205.33 cm²\nChoose the correct option (P, Q, R, S): (A) 2, 3, 1, 4 (B) 3, 4, 1, 2 (C) 1, 3, 2, 4 (D) 4, 1, 2, 3"
            },
            {
              "video": "area of sector and segment class 10 maths",
              "id": "m10en11-111-20",
              "no": 20,
              "text": "In Brahmaputra Nilachal Housing Complex, there is a circular health care zone having a flag post at the centre. It is divided into four parts: children playing area, garden area, exercise zone and a fourth part which is divided into elder's sitting arrangement and walking zone. All the four parts have shapes of sectors having angles 120°, 30°, 90° and 120° respectively with radius 28 m (Fig. 11.15).\n(i) What is the area of the children park? (ii) What is the area of the walking zone? (iii) Find the total area of elders sitting area and exercise zone. (iv) Find the total area of garden area and exercise zone.\n[Fig. 11.15: circle of radius 28 m split into sectors: children playing area 120°, garden area 30°, exercise zone 90°, and a 120° sector that is split by its chord into a triangular elder's sitting area and the walking zone (the segment).]"
            }
          ]
        }
      ]
    },
    {
      "no": 12,
      "title": "Surface Areas and Volumes",
      "kind": "Mensuration",
      "context": "Chapter 12: Surface Areas and Volumes (Class 10 Mathematics, SEBA, English medium). This chapter has Exercises 12.1 (surface area of combinations of solids, 14 questions) and 12.2 (volume of combinations of solids, 12 questions); frustum of a cone is not in this edition's syllabus. Use pi = 22/7 unless stated otherwise. Answer in simple English and show every step. Where a question refers to a figure, the figure is described in square brackets; the textbook figure is the final reference.\nFormulae for basic solids: cube of edge a: TSA = 6a squared, volume = a cubed. Cuboid l, b, h: TSA = 2(lb + bh + hl), volume = lbh. Cylinder (r, h): CSA = 2 pi r h, TSA = 2 pi r (r + h), volume = pi r squared h. Cone (r, h, slant height l = √(r squared + h squared)): CSA = pi r l, TSA = pi r (r + l), volume = (1/3) pi r squared h. Sphere: surface area = 4 pi r squared, volume = (4/3) pi r cubed. Hemisphere: CSA = 2 pi r squared, TSA = 3 pi r squared, volume = (2/3) pi r cubed.\nSurface area of a combination: only the exposed surfaces count. When two solids are joined, the joined faces disappear, so TSA of the new solid is NOT the sum of the TSAs. Examples: cylinder with two hemispherical ends = CSA of cylinder + 2 hemispheres' CSA; cone on hemisphere = CSA of cone + CSA of hemisphere; hemisphere on a cube = TSA of cube - base area of hemisphere + CSA of hemisphere. For a hollowed-out (scooped) solid, the cavity surface is added and the removed opening is subtracted.\nVolume of a combination = sum of the volumes of the parts (for a cavity or hole, subtract its volume). When a solid is melted and recast, volume stays the same, so the number of small pieces = volume of the big solid / volume of one small piece. Find unknown heights first: e.g. height of cone part = total height - height of the other parts; slant height l from Pythagoras.\nTips: a cube's surface area becomes 4 times when its edge is doubled and its volume 8 times. A cone and cylinder with equal base and height: volume of cone = one third of the cylinder's. Convert units first (cm, m; 1 cm cubed of iron = 8 g, 1000 g = 1 kg, 1 m cubed = 1000000 cm cubed). Name each piece, write its formula, then add or subtract.\nAnswer key. Ex 12.1: Q1 Edge of each cube = 4 cm. Cuboid is 8 × 4 × 4: TSA = 2(32 + 32 + 16) = 160 cm squared. | Q2 r = 7, cylinder height = 13 - 7 = 6. Inner surface = CSA hemisphere + CSA cylinder = 2(22/7)(49) + 2(22/7)(7)(6) = 308 + 264 = 572 cm squared. | Q3 r = 3.5, cone height = 15.5 - 3.5 = 12, l = √(12 squared + 3.5 squared) = 12.5. TSA = CSA cone + CSA hemisphere = (22/7)(3.5)(12.5) + 2(22/7)(3.5)(3.5) = 137.5 + 77 = 214.5 cm squared. | Q4 Greatest diameter = 7 cm (the side of the cube), r = 3.5. Surface area = 6(49) - pi r squared + 2 pi r squared = 294 + (22/7)(12.25) = 294 + 38.5 = 332.5 cm squared. | Q5 r = l/2. Surface area = 6 l squared - pi (l/2) squared + 2 pi (l/2) squared = 6 l squared + pi l squared/4 = (1/4) l squared (pi + 24). | Q6 r = 2.5 mm, cylinder length = 14 - 5 = 9 mm. Surface = 2 pi r h + 4 pi r squared = 2 pi (2.5)(9) + 4 pi (6.25) = 45 pi + 25 pi = 70 pi = 70 × 22/7 = 220 mm squared. | Q7 Cylinder: r = 2, h = 2.1; CSA = 2 pi r h = 2(22/7)(2)(2.1) = 26.4. Cone: CSA = pi r l = (22/7)(2)(2.8) = 17.6. Canvas = 44 m squared. Cost = 44 × 500 = Rs 22000. | Q8 r = 0.7, h = 2.4, l = √(0.49 + 5.76) = 2.5. Remaining solid surface = CSA cylinder + one base + CSA cone = 2(22/7)(0.7)(2.4) + (22/7)(0.49) + (22/7)(0.7)(2.5) = 10.56 + 1.54 + 5.5 = 17.6, about 18 cm squared. | Q9 r = 3.5, h = 10. Surface = CSA cylinder + 2 × CSA hemisphere = 2(22/7)(3.5)(10) + 2 × 2(22/7)(3.5)(3.5) = 220 + 154 = 374 cm squared. | Q10 (C). CSA of hemisphere = 2 pi r squared; CSA of cone = pi r l. Equal gives l = 2r, so h = √(l squared - r squared) = √3 r and r : h = 1 : √3. | Q11 (C). A is true: the sphere touches the curved sides so its diameter is 2r. R is false: surface area of sphere = 4 pi r squared (2 pi r (r + h) is the TSA of the cylinder). | Q12 (c). Sphere: one curved surface only (iii); cylinder: two flat + one curved (i); cone: one curved + one flat (iv); cube: six flat (ii). | Q13 Cylinder r = 5, h = 13; hemisphere r = 5; cone height = 30 - 13 - 5 = 12, l = 13. Surface = 2 pi r h + 2 pi r squared + pi r l = 2 pi(5)(13) + 2 pi (25) + pi (5)(13) = 130 pi + 50 pi + 65 pi = 245 pi = 770 cm squared. | Q14 Same as Q2: 572 cm squared.\nEx 12.2: Q1 r = 1, cone height = 1. Volume = (2/3) pi r cubed + (1/3) pi r squared h = (2/3) pi + (1/3) pi = pi cm cubed. | Q2 r = 1.5. Cylinder length = 12 - 2 - 2 = 8. Volume = pi r squared (8) + 2 × (1/3) pi r squared (2) = (22/7)(2.25)(8) + (4/3)(22/7)(2.25) = 396/7 + 66/7 = 66 cm cubed. | Q3 r = 1.4, cylinder length = 5 - 2.8 = 2.2. Volume of one = pi r squared (2.2) + (4/3) pi r cubed = (22/7)(1.96)(2.2) + (4/3)(22/7)(2.744) = 13.552 + 11.499 = 25.05. Syrup = 30% of 45 × 25.05 = about 338 cm cubed. | Q4 Cuboid = 15 × 10 × 3.5 = 525. Each cone = (1/3)(22/7)(0.25)(1.4) = 0.3667; four cones = 1.4667. Wood = 525 - 1.4667 = 523.53 cm cubed. | Q5 Cone volume = (1/3) pi (25)(8) = 200 pi/3. One-fourth flows out = 50 pi/3. One shot = (4/3) pi (0.125) = pi/6. Number = (50 pi/3) ÷ (pi/6) = 100. | Q6 Volume = 3.14 × 144 × 220 + 3.14 × 64 × 60 = 99475.2 + 12057.6 = 111532.8 cm cubed. Mass = 111532.8 × 8 g = 892262.4 g = 892.26 kg. | Q7 Water left = volume of cylinder - volume of cone - volume of hemisphere = pi(3600)(180) - (1/3) pi (3600)(120) - (2/3) pi (216000) = pi (648000 - 144000 - 144000) = 360000 pi = 360000 × 22/7 = about 1131428.57 cm cubed = 1.131 m cubed. | Q8 Sphere r = 4.25, cylinder r = 1, h = 8. Volume = (4/3)(3.14)(4.25)^3 + 3.14(1)(8) = 321.39 + 25.12 = 346.51 cm cubed. The child's 345 cm cubed is not correct. | Q9 (B). Volume of cone = (1/3) volume of cylinder (ii true, i false). CSA of cone = pi r l and CSA of cylinder = 2 pi r h; these are not equal (iii false). TSA of cylinder is greater than the cone's (iv true). So (ii) and (iv). | Q10 (A). Edge doubled: 6(2a) squared = 4 × 6 a squared, so (i) is true. Melting and recasting conserves volume, so (ii) is true. | Q11 (B). For equal surface area S, the sphere encloses the largest volume; the cone has the smallest and the cylinder lies between: cone < cylinder < sphere. | Q12 (i) 15 × 10 × 3.5 = 525 cm cubed (C). (ii) r = 0.5, h = 1.4: (1/3)(22/7)(0.25)(1.4) = 11/30 cm cubed (A). (iii) 525 - 4(11/30) = 523.53 cm cubed (B). (iv) 2(150 + 35 + 52.5) = 475 cm squared (D). (v) l = √(0.25 + 1.96) = √2.21 = 1.487; CSA of four cones = 4 × (22/7)(0.5)(1.487) = 9.34, nearest option 9.28 cm squared (B).",
      "sections": [
        {
          "title": "Exercise 12.1",
          "questions": [
            {
              "video": "surface area of combination of solids class 10 maths",
              "id": "m10en12-121-1",
              "no": 1,
              "text": "2 cubes each of volume 64 cm³ are joined end to end. Find the surface area of the resulting cuboid."
            },
            {
              "video": "surface area of combination of solids class 10 maths",
              "id": "m10en12-121-2",
              "no": 2,
              "text": "A vessel is in the form of a hollow hemisphere mounted by a hollow cylinder. The diameter of the hemisphere is 14 cm and the total height of the vessel is 13 cm. Find the inner surface area of the vessel."
            },
            {
              "video": "surface area of combination of solids class 10 maths",
              "id": "m10en12-121-3",
              "no": 3,
              "text": "A toy is in the form of a cone of radius 3.5 cm mounted on a hemisphere of same radius. The total height of the toy is 15.5 cm. Find the total surface area of the toy."
            },
            {
              "video": "surface area of combination of solids class 10 maths",
              "id": "m10en12-121-4",
              "no": 4,
              "text": "A cubical block of side 7 cm is surmounted by a hemisphere. What is the greatest diameter the hemisphere can have? Find the surface area of the solid."
            },
            {
              "video": "surface area of combination of solids class 10 maths",
              "id": "m10en12-121-5",
              "no": 5,
              "text": "A hemispherical depression is cut out from one face of a cubical wooden block such that the diameter l of the hemisphere is equal to the edge of the cube. Determine the surface area of the remaining solid."
            },
            {
              "video": "surface area of combination of solids class 10 maths",
              "id": "m10en12-121-6",
              "no": 6,
              "text": "A medicine capsule is in the shape of a cylinder with two hemispheres stuck to each of its ends (see Fig. 12.10). The length of the entire capsule is 14 mm and the diameter of the capsule is 5 mm. Find its surface area.\n[Fig. 12.10: capsule, total length 14 mm, diameter 5 mm.]"
            },
            {
              "video": "surface area of combination of solids class 10 maths",
              "id": "m10en12-121-7",
              "no": 7,
              "text": "A tent is in the shape of a cylinder surmounted by a conical top. If the height and diameter of the cylindrical part are 2.1 m and 4 m respectively, and the slant height of the top is 2.8 m, find the area of the canvas used for making the tent. Also, find the cost of the canvas of the tent at the rate of Rs 500 per m². (Note that the base of the tent will not be covered with canvas.)"
            },
            {
              "video": "surface area of combination of solids class 10 maths",
              "id": "m10en12-121-8",
              "no": 8,
              "text": "From a solid cylinder whose height is 2.4 cm and diameter 1.4 cm, a conical cavity of the same height and same diameter is hollowed out. Find the total surface area of the remaining solid to the nearest cm²."
            },
            {
              "video": "surface area of combination of solids class 10 maths",
              "id": "m10en12-121-9",
              "no": 9,
              "text": "A wooden article was made by scooping out a hemisphere from each end of a solid cylinder, as shown in Fig. 12.11. If the height of the cylinder is 10 cm, and its base is of radius 3.5 cm, find the total surface area of the article.\n[Fig. 12.11: a cylinder with a hemispherical hollow scooped out of its top and of its bottom.]"
            },
            {
              "video": "surface area of combination of solids class 10 maths",
              "id": "m10en12-121-10",
              "no": 10,
              "text": "A solid is hemispherical at the bottom and the top is conical. If the surface areas of the two parts are equal, then the ratio of its radius to the height of its conical part is: a) 1 : √2 b) √2 : 1 c) 1 : √3 d) √3 : 1"
            },
            {
              "video": "surface area of combination of solids class 10 maths",
              "id": "m10en12-121-11",
              "no": 11,
              "text": "Two statements are given, one labelled as Assertion (A) and the other labelled as Reason (R).\nAssertion (A): If a right circular cylinder of radius r and height h (h > 2r) just encloses a sphere, then the diameter of the sphere is 2r.\nReason (R): The surface area of the sphere is 2πr(r + h).\nChoose the correct alternative: a) Both A and R are true and R is the correct explanation of A b) Both A and R are true but R is not the correct explanation of A c) A is true but R is false d) A is false but R is true"
            },
            {
              "video": "surface area of combination of solids class 10 maths",
              "id": "m10en12-121-12",
              "no": 12,
              "text": "Match solids with their number of faces/curved surfaces:\nColumn-I (solids): P) Sphere  Q) Cylinder  R) Cone  S) Cube\nColumn-II: i) Two flat + one curved face  ii) Six flat surfaces  iii) One curved surface only  iv) One curved + one flat surface\nSelect the correct option: (a) P→(iii), Q→(iv), R→(i), S→(ii) b) P→(i), Q→(ii), R→(iii), S→(iv) c) P→(iii), Q→(i), R→(iv), S→(ii) d) P→(iii), Q→(i), R→(ii), S→(iv)"
            },
            {
              "video": "surface area of combination of solids class 10 maths",
              "id": "m10en12-121-13",
              "no": 13,
              "text": "A toy is in the shape of a right circular cylinder with a hemisphere on one end and a cone on the other. The radius and height of the cylindrical part are 5 cm and 13 cm respectively. The radii of the hemispherical and conical parts are the same as that of the cylindrical part. Find the surface area of the toy if the total height of the toy is 30 cm."
            },
            {
              "video": "surface area of combination of solids class 10 maths",
              "id": "m10en12-121-14",
              "no": 14,
              "text": "A vessel in the form of a hollow hemisphere mounted by a hollow cylinder. The diameter of the hemisphere is 14 cm and the total height of the vessel is 13 cm. Find the inner surface area of the vessel."
            }
          ]
        },
        {
          "title": "Exercise 12.2",
          "questions": [
            {
              "video": "volume of combination of solids class 10 maths",
              "id": "m10en12-122-1",
              "no": 1,
              "text": "A solid is in the shape of a cone standing on a hemisphere with both their radii being equal to 1 cm and the height of the cone is equal to its radius. Find the volume of the solid in terms of π."
            },
            {
              "video": "volume of combination of solids class 10 maths",
              "id": "m10en12-122-2",
              "no": 2,
              "text": "Rachel, an engineering student, was asked to make a model shaped like a cylinder with two cones attached at its two ends by using a thin aluminium sheet. The diameter of the model is 3 cm and its length is 12 cm. If each cone has a height of 2 cm, find the volume of air contained in the model that Rachel made. (Assume the outer and inner dimensions of the model to be nearly the same.)"
            },
            {
              "video": "volume of combination of solids class 10 maths",
              "id": "m10en12-122-3",
              "no": 3,
              "text": "A gulab jamun contains sugar syrup up to about 30% of its volume. Find approximately how much syrup would be found in 45 gulab jamuns, each shaped like a cylinder with two hemispherical ends with length 5 cm and diameter 2.8 cm (see Fig. 12.15).\n[Fig. 12.15: gulab jamuns in a bowl; each is a cylinder with hemispherical ends, total length 5 cm.]"
            },
            {
              "video": "volume of combination of solids class 10 maths",
              "id": "m10en12-122-4",
              "no": 4,
              "text": "A pen stand made of wood is in the shape of a cuboid with four conical depressions to hold pens. The dimensions of the cuboid are 15 cm by 10 cm by 3.5 cm. The radius of each of the depressions is 0.5 cm and the depth is 1.4 cm. Find the volume of wood in the entire stand (see Fig. 12.16).\n[Fig. 12.16: cuboid with four conical holes in a row, with four pens.]"
            },
            {
              "video": "volume of combination of solids class 10 maths",
              "id": "m10en12-122-5",
              "no": 5,
              "text": "A vessel is in the form of an inverted cone. Its height is 8 cm and the radius of its top, which is open, is 5 cm. It is filled with water up to the brim. When lead shots, each of which is a sphere of radius 0.5 cm, are dropped into the vessel, one-fourth of the water flows out. Find the number of lead shots dropped in the vessel."
            },
            {
              "video": "volume of combination of solids class 10 maths",
              "id": "m10en12-122-6",
              "no": 6,
              "text": "A solid iron pole consists of a cylinder of height 220 cm and base diameter 24 cm, which is surmounted by another cylinder of height 60 cm and radius 8 cm. Find the mass of the pole, given that 1 cm³ of iron has approximately 8 g mass. (Use π = 3.14)"
            },
            {
              "video": "volume of combination of solids class 10 maths",
              "id": "m10en12-122-7",
              "no": 7,
              "text": "A solid consisting of a right circular cone of height 120 cm and radius 60 cm standing on a hemisphere of radius 60 cm is placed upright in a right circular cylinder full of water such that it touches the bottom. Find the volume of water left in the cylinder, if the radius of the cylinder is 60 cm and its height is 180 cm."
            },
            {
              "video": "volume of combination of solids class 10 maths",
              "id": "m10en12-122-8",
              "no": 8,
              "text": "A spherical glass vessel has a cylindrical neck 8 cm long, 2 cm in diameter; the diameter of the spherical part is 8.5 cm. By measuring the amount of water it holds, a child finds its volume to be 345 cm³. Check whether she is correct, taking the above as the inside measurements, and π = 3.14."
            },
            {
              "video": "volume of combination of solids class 10 maths",
              "id": "m10en12-122-9",
              "no": 9,
              "text": "A cylinder and a cone have equal radii and equal heights. Which of the following are true?\ni) Volume of cone = volume of cylinder\nii) Volume of cone = 1/3 × volume of cylinder\niii) Curved surface area of cone = curved surface area of cylinder\niv) Total surface area of cylinder > Total surface area of cone.\nChoose the correct option: a) (i) and (ii) b) (ii) and (iv) c) (ii) and (iii) d) (iii) and (iv)"
            },
            {
              "video": "volume of combination of solids class 10 maths",
              "id": "m10en12-122-10",
              "no": 10,
              "text": "Two statements are given below.\nStatement (i): The surface area of a cube increases four times when its edge is doubled.\nStatement (ii): Volume is conserved when a solid is melted and reshaped into a different solid.\nChoose the correct alternative: a) Both st (i) and st (ii) are true b) Both st (i) and st (ii) are false c) St (i) is true but st (ii) is false d) St (i) is false but st (ii) is true."
            },
            {
              "video": "volume of combination of solids class 10 maths",
              "id": "m10en12-122-11",
              "no": 11,
              "text": "Surface areas of a cone, cylinder and sphere are found to be numerically equal. Which of the following is the correct increasing order of their volumes? a) sphere < cone < cylinder b) cone < cylinder < sphere c) cylinder < sphere < cone d) cone < sphere < cylinder"
            },
            {
              "video": "volume of combination of solids class 10 maths",
              "id": "m10en12-122-12",
              "no": 12,
              "text": "A pen stand made of wood is in the shape of a cuboid with four conical depressions to hold pens. The dimensions of the cuboid are 15 cm by 10 cm by 3.5 cm. The diameter of each of the conical depressions is 1 cm and the depth is 1.4 cm (Fig. 12.17). Based on the above information answer the following questions:\n(i) The volume of the cuboid is: (A) 225 cm³ (B) 550 cm³ (C) 525 cm³ (D) 625 cm³\n(ii) The volume of each conical depression is: (A) 11/30 cm³ (B) 11/15 cm³ (C) 11/60 cm³ (D) 30/11 cm³\n(iii) The volume of the wood in the stand is: (A) 525 cm³ (B) 523.53 cm³ (C) 532.53 cm³ (D) 523.5 cm³\n(iv) The surface area of the cuboid is: (A) 450 cm² (B) 575 cm² (C) 457 cm² (D) 475 cm²\n(v) The surface area of four conical cavities is: (A) 8.28 cm² (B) 9.28 cm² (C) 9.82 cm² (D) 9.18 cm²\n[Fig. 12.17: cuboid pen stand with four conical depressions and four pens.]"
            }
          ]
        }
      ]
    },
    {
      "no": 13,
      "title": "Statistics",
      "kind": "Statistics",
      "context": "Chapter 13: Statistics (Class 10 Mathematics, SEBA, English medium). This chapter has Exercises 13.1 (mean), 13.2 (mode) and 13.3 (median), each ending with a few multiple-choice and assertion-type items. Answer in simple English and show every step. Frequency tables are written as rows separated by ' / ' with cells separated by ' | '.\nMean of grouped data: first find the class mark x = (upper limit + lower limit)/2 of each class and assume the frequency of a class is centred at its class mark. Direct method: mean = Σfx / Σf. Assumed mean method: choose a class mark a near the middle, deviation d = x − a, mean = a + Σfd / Σf. Step-deviation method: when all deviations share a common factor h (the class size), u = (x − a)/h and mean = a + (Σfu / Σf) × h. All three give the same answer; use direct when x and f are small, step-deviation when x values are large and equally spaced. If every observation is increased by a, the mean increases by a; total of observations = mean × number of observations.\nMode of grouped data: the modal class is the class with the highest frequency. Mode = l + ((f1 − f0) / (2f1 − f0 − f2)) × h, where l = lower limit of the modal class, h = class size, f1 = frequency of the modal class, f0 = frequency of the class before it, f2 = frequency of the class after it. The mode shows the most common value, the mean shows the average.\nMedian of grouped data: find the cumulative frequency (cf) column, n = Σf. The median class is the class whose cf is the first to be greater than or equal to n/2. Median = l + ((n/2 − cf) / f) × h, where l = lower limit of the median class, cf = cumulative frequency of the class before it, f = frequency of the median class, h = class size. If classes are not continuous (e.g. 118-126, 127-135) first convert them to continuous classes by subtracting 0.5 from each lower limit and adding 0.5 to each upper limit. For a 'less than' table, subtract successive values to get the class frequencies.\nCumulative frequency and relations: the cumulative frequency of a class is the sum of the frequencies of that class and all classes before it ('less than' type) ; a 'more than' table is built the other way. The plot of cumulative frequency against class limits is an ogive; the x-coordinate of the point where the 'less than' and 'more than' ogives cut is the median. Empirical relation: 3 Median = Mode + 2 Mean, so Mode = 3 Median − 2 Mean. Range = highest value − lowest value.\nAnswer key. Ex 13.1: Q1 Class marks 1,3,5,7,9,11,13 with f = 1,2,1,5,6,2,3 (Σf = 20); Σfx = 1+6+5+35+54+22+39 = 162; mean = 162/20 = 8.1 plants per house. Direct method, because the x and f values are small. | Q2 Class marks 110,130,150,170,190 with f = 12,14,8,6,10 (Σf = 50); Σfx = 1320+1820+1200+1020+1900 = 7260; mean = 7260/50 = Rs 145.20. | Q3 Class marks 12,14,16,18,20,22,24. Σf = 44 + f. Σfx = 84+84+144+234+20f+110+96 = 752 + 20f. Mean = 18, so 752 + 20f = 18(44 + f) = 792 + 18f, so 2f = 40 and f = 20. | Q4 Class marks 66.5,69.5,72.5,75.5,78.5,81.5,84.5 with f = 2,4,3,8,7,4,2 (Σf = 30). Take a = 75.5, h = 3: u = −3,−2,−1,0,1,2,3, fu = −6,−8,−3,0,7,8,6, Σfu = 4. Mean = 75.5 + (4/30) × 3 = 75.5 + 0.4 = 75.9 beats per minute (step-deviation method). | Q5 The classes are not continuous, so make them 49.5-52.5, 52.5-55.5, 55.5-58.5, 58.5-61.5, 61.5-64.5 (class marks 51,54,57,60,63), f = 15,110,135,115,25 (Σf = 400). Take a = 57, h = 3: u = −2,−1,0,1,2, fu = −30,−110,0,115,50, Σfu = 25. Mean = 57 + (25/400) × 3 = 57.1875, about 57.19 mangoes. Step-deviation (or assumed mean) method as the numbers are large. | Q6 Class marks 125,175,225,275,325 with f = 4,5,12,2,2 (Σf = 25). Take a = 225, h = 50: u = −2,−1,0,1,2, fu = −8,−5,0,2,4, Σfu = −7. Mean = 225 + (−7/25) × 50 = 225 − 14 = Rs 211. | Q7 Class marks 0.02,0.06,0.10,0.14,0.18,0.22 with f = 4,9,9,2,4,2 (Σf = 30). Σfx = 0.08+0.54+0.90+0.28+0.72+0.44 = 2.96; mean = 2.96/30 = 0.0987, about 0.099 ppm. | Q8 Class marks 3,8,12,17,24,33,39 with f = 11,10,7,4,4,3,1 (Σf = 40). Σfx = 33+80+84+68+96+99+39 = 499; mean = 499/40 = 12.475, about 12.48 days. | Q9 Class marks 50,60,70,80,90 with f = 3,10,11,8,3 (Σf = 35). Σfx = 150+600+770+640+270 = 2430; mean = 2430/35 = 69.43 %. | Q10 Total of 10 observations = 25. Delete 2.5: 22.5 left for 9 observations, so new mean = 22.5/9 = 2.5. | Q11 Total of 5 marks = 5 × 33 = 165. Total of first four = 4 × 32.5 = 130. Fifth student = 165 − 130 = 35. | Q12 Wrong total = 25 × 78.4 = 1960. Correct total = 1960 − 69 + 96 = 1987 (the error was reading 96 as 69, so add 27). Correct mean = 1987/25 = 79.48. | Q13 Let the missing frequency be f. Class marks 15,25,35,45,55,65,75. Σf = 33 + f. Σfx = 75+75+140+45f+110+390+975 = 1765 + 45f. Mean 52: 1765 + 45f = 52(33 + f) = 1716 + 52f, so 7f = 49 and f = 7. | Q14 Each observation is increased by a, so the mean also increases by a: answer (d) mean x + a. | Q15 Mean = (5x + 30)/5 = x + 6 = 10, so x = 4: answer (b).\nEx 13.2: Q1 Modal class 35-45 (f1 = 23, f0 = 21, f2 = 14, l = 35, h = 10). Mode = 35 + (23−21)/(46−21−14) × 10 = 35 + 20/11 = 36.82 years. Mean: class marks 10,20,30,40,50,60 with f = 6,11,21,23,14,5 (Σf = 80), Σfx = 60+220+630+920+700+300 = 2830, mean = 2830/80 = 35.38 years. Interpretation: most patients are about 36.8 years old, while the average age of a patient is about 35.4 years. | Q2 Modal class 60-80 (f1 = 61, f0 = 52, f2 = 38, l = 60, h = 20). Mode = 60 + (61−52)/(122−52−38) × 20 = 60 + 180/32 = 65.625 hours. | Q3 Modal class 1500-2000 (f1 = 40, f0 = 24, f2 = 33, l = 1500, h = 500). Mode = 1500 + (40−24)/(80−24−33) × 500 = 1500 + 8000/23 = Rs 1847.83. Mean: class marks 1250,1750,2250,2750,3250,3750,4250,4750 with f = 24,40,33,28,30,22,16,7 (Σf = 200); Σfx = 1250×24+1750×40+2250×33+2750×28+3250×30+3750×22+4250×16+4750×7 = 532500, so mean = 532500/200 = Rs 2662.50. | Q4 Modal class 30-35 (f1 = 10, f0 = 9, f2 = 3, l = 30, h = 5). Mode = 30 + (10−9)/(20−9−3) × 5 = 30 + 5/8 = 30.6. Mean: class marks 17.5,22.5,27.5,32.5,37.5,42.5,47.5,52.5, f = 3,8,9,10,3,0,0,2 (Σf = 35); Σfx = 52.5+180+247.5+325+112.5+0+0+105 = 1022.5, mean = 29.2. Most states/U.T. have about 30.6 students per teacher; on average the ratio is 29.2. | Q5 Modal class 4000-5000 (f1 = 18, f0 = 4, f2 = 9, l = 4000, h = 1000). Mode = 4000 + (18−4)/(36−4−9) × 1000 = 4000 + 14000/23 = 4608.7 runs. | Q6 Modal class 40-50 (f1 = 20, f0 = 12, f2 = 11, l = 40, h = 10). Mode = 40 + (20−12)/(40−12−11) × 10 = 40 + 80/17 = 44.7 cars. | Q7 Highest frequency is 21 in class 15-20, so the upper limit of the modal class is 20: answer (c). | Q8 The modal class is the class with the highest frequency, not the smallest class interval: answer (c). | Q9 Assertion is true (mode = most frequent value). Reason is false (the middle observation is the median): answer (c). | Q10 Locate class with highest frequency (iv), identify modal class (i), find l, h, f1, f0, f2 (ii), apply the formula (iii): answer (d).\nEx 13.3: Q1 n = 68, cf = 4,9,22,42,56,64,68. n/2 = 34, median class 125-145 (l = 125, cf = 22, f = 20, h = 20): median = 125 + (34−22)/20 × 20 = 137 units. Mode: modal class 125-145, f1 = 20, f0 = 13, f2 = 14: 125 + (7/13) × 20 = 135.76 units. Mean: class marks 75,95,...,195; take a = 135, h = 20: u = −3,−2,−1,0,1,2,3, fu = −12,−10,−13,0,14,16,12, Σfu = 7; mean = 135 + (7/68) × 20 = 137.06 units. The three measures are nearly equal. | Q2 Σf = 60: 5 + x + 20 + 15 + y + 5 = 60, so x + y = 15. Median 28.5 lies in 20-30, cf = 5 + x, f = 20: 28.5 = 20 + ((30 − 5 − x)/20) × 10, so (25 − x)/2 = 8.5, x = 8 and y = 15 − 8 = 7. | Q3 Convert to class frequencies (18-20 to 55-60): 2,4,18,21,33,11,3,6,2 with cf = 2,6,24,45,78,89,92,98,100. n/2 = 50, median class 35-40 (cf = 45, f = 33, h = 5): median = 35 + (5/33) × 5 = 35.76 years. | Q4 Continuous classes 117.5-126.5 ... 171.5-180.5; f = 3,5,9,12,5,4,2; cf = 3,8,17,29,34,38,40. n/2 = 20, median class 144.5-153.5 (cf = 17, f = 12, h = 9): median = 144.5 + (3/12) × 9 = 146.75 mm. | Q5 f = 14,56,60,86,74,62,48; cf = 14,70,130,216,290,352,400. n/2 = 200, median class 3000-3500 (cf = 130, f = 86, h = 500): median = 3000 + (70/86) × 500 = 3406.98 hours. | Q6 f = 6,30,40,16,4,4, cf = 6,36,76,92,96,100. n/2 = 50, median class 7-10 (cf = 36, f = 40, h = 3): median = 7 + (14/40) × 3 = 8.05. Mean: class marks 2.5,5.5,8.5,11.5,14.5,17.5, Σfx = 15+165+340+184+58+70 = 832, mean = 8.32. Mode: modal class 7-10, f1 = 40, f0 = 30, f2 = 16: 7 + (10/34) × 3 = 7.88. | Q7 f = 2,3,8,6,6,3,2, cf = 2,5,13,19,25,28,30. n/2 = 15, median class 55-60 (cf = 13, f = 6, h = 5): median = 55 + (2/6) × 5 = 56.67 kg. | Q8 Class frequencies: 0-10: 5, 10-20: 10, 20-30: 83, 30-40: 144, 40-50: 125, 50-60: 38, 60-70: 20, 70-80: 13, 80-90: 1 (cf as given). n = 439, n/2 = 219.5, median class 30-40 (cf = 98, f = 144, h = 10): median = 30 + (121.5/144) × 10 = 38.44. | Q9 Class frequencies: 38-40: 3, 40-42: 2, 42-44: 4, 44-46: 5, 46-48: 14, 48-50: 4, 50-52: 3 (n = 35). n/2 = 17.5, median class 46-48 (cf = 14, f = 14, h = 2): median = 46 + (3.5/14) × 2 = 46.5 kg. | Q10 Statements (i), (ii) and (iv) are true; (iii) is false because data can be qualitative: answer (b). | Q11 Cumulative frequency up to Rs 9000 = 6 + 10 + 22 + 10 = 48: answer (c). | Q12 Σfx/Σf is the mean (iii), the formula with n/2 − c.f. is the median (i), the formula with f1, f0, f2 is the mode (ii), highest − lowest is the range (iv): answer (a). | Q13 n = 60, n/2 = 30; cf = 2,6,16,27,42,...; the first cf ≥ 30 is 42, so the median class is 40-50: answer (a). | Q14 Mode = 3 Median − 2 Mean = 3 × 18 − 2 × 20 = 54 − 40 = 14: answer (c). | Q15 (i) The highest frequency is 13 in class 20-40, so the lower limit is 20: (d). (ii) Class marks 10,30,50,70,90, Σfx = 60+390+500+210+720 = 1880, Σf = 40, mean = 47: (b). (iii) A cumulative frequency table is built to find the median: (c). (iv) 1 minute = 60 s, so 6 + 13 + 10 = 29 students: (d).",
      "sections": [
        {
          "title": "Exercise 13.1",
          "questions": [
            {
              "video": "mean of grouped data class 10 maths",
              "id": "m10en13-131-1",
              "no": 1,
              "text": "A survey was conducted by a group of students as a part of their environment awareness programme, in which they collected the following data regarding the number of plants in 20 houses in a locality. Find the mean number of plants per house.\nNumber of plants | 0-2 | 2-4 | 4-6 | 6-8 | 8-10 | 10-12 | 12-14 / Number of houses | 1 | 2 | 1 | 5 | 6 | 2 | 3\nWhich method did you use for finding the mean, and why?"
            },
            {
              "video": "mean of grouped data class 10 maths",
              "id": "m10en13-131-2",
              "no": 2,
              "text": "Consider the following distribution of daily wages of 50 workers of a factory.\nDaily wages (in Rs) | 100-120 | 120-140 | 140-160 | 160-180 | 180-200 / Number of workers | 12 | 14 | 8 | 6 | 10\nFind the mean daily wages of the workers of the factory by using an appropriate method."
            },
            {
              "video": "mean of grouped data class 10 maths",
              "id": "m10en13-131-3",
              "no": 3,
              "text": "The following distribution shows the daily pocket allowance of children of a locality. The mean pocket allowance is Rs 18. Find the missing frequency f.\nDaily pocket allowance (in Rs) | 11-13 | 13-15 | 15-17 | 17-19 | 19-21 | 21-23 | 23-25 / Number of children | 7 | 6 | 9 | 13 | f | 5 | 4"
            },
            {
              "video": "mean of grouped data class 10 maths",
              "id": "m10en13-131-4",
              "no": 4,
              "text": "Thirty women were examined in a hospital by a doctor and the number of heart beats per minute were recorded and summarised as follows. Find the mean heart beats per minute for these women, choosing a suitable method.\nNumber of heart beats per minute | 65-68 | 68-71 | 71-74 | 74-77 | 77-80 | 80-83 | 83-86 / Number of women | 2 | 4 | 3 | 8 | 7 | 4 | 2"
            },
            {
              "video": "mean of grouped data class 10 maths",
              "id": "m10en13-131-5",
              "no": 5,
              "text": "In a retail market, fruit vendors were selling mangoes kept in packing boxes. These boxes contained varying number of mangoes. The following was the distribution of mangoes according to the number of boxes.\nNumber of mangoes | 50-52 | 53-55 | 56-58 | 59-61 | 62-64 / Number of boxes | 15 | 110 | 135 | 115 | 25\nFind the mean number of mangoes kept in a packing box. Which method of finding the mean did you choose?"
            },
            {
              "video": "mean of grouped data class 10 maths",
              "id": "m10en13-131-6",
              "no": 6,
              "text": "The table below shows the daily expenditure on food of 25 households in a locality.\nDaily expenditure (in Rs) | 100-150 | 150-200 | 200-250 | 250-300 | 300-350 / Number of households | 4 | 5 | 12 | 2 | 2\nFind the mean daily expenditure on food by a suitable method."
            },
            {
              "video": "mean of grouped data class 10 maths",
              "id": "m10en13-131-7",
              "no": 7,
              "text": "To find out the concentration of SO2 in the air (in parts per million, i.e., ppm), the data was collected for 30 localities in a certain city and is presented below:\nConcentration of SO2 (in ppm) | 0.00-0.04 | 0.04-0.08 | 0.08-0.12 | 0.12-0.16 | 0.16-0.20 | 0.20-0.24 / Frequency | 4 | 9 | 9 | 2 | 4 | 2\nFind the mean concentration of SO2 in the air."
            },
            {
              "video": "mean of grouped data class 10 maths",
              "id": "m10en13-131-8",
              "no": 8,
              "text": "A class teacher has the following absentee record of 40 students of a class for the whole term. Find the mean number of days a student was absent.\nNumber of days | 0-6 | 6-10 | 10-14 | 14-20 | 20-28 | 28-38 | 38-40 / Number of students | 11 | 10 | 7 | 4 | 4 | 3 | 1"
            },
            {
              "video": "mean of grouped data class 10 maths",
              "id": "m10en13-131-9",
              "no": 9,
              "text": "The following table gives the literacy rate (in percentage) of 35 cities. Find the mean literacy rate.\nLiteracy rate (in %) | 45-55 | 55-65 | 65-75 | 75-85 | 85-95 / Number of cities | 3 | 10 | 11 | 8 | 3"
            },
            {
              "video": "mean of observations class 10 maths",
              "id": "m10en13-131-10",
              "no": 10,
              "text": "Mean of 10 observations is 2.5. If one observation, namely 2.5 is deleted, determine the new mean."
            },
            {
              "video": "mean of observations class 10 maths",
              "id": "m10en13-131-11",
              "no": 11,
              "text": "If the mean of marks of five students is 33 and mean of the marks of first four of them is 32.5, then find the marks obtained by the 5th student."
            },
            {
              "video": "mean of observations class 10 maths",
              "id": "m10en13-131-12",
              "no": 12,
              "text": "Mean of 25 observations was found to be 78.4. But later on it was discovered that 96 was misread as 69. Find the correct mean."
            },
            {
              "video": "mean of grouped data class 10 maths",
              "id": "m10en13-131-13",
              "no": 13,
              "text": "In the following frequency distribution, the frequency of the class interval (40-50) is missing. It is known that the mean of the distribution is 52. Find the missing frequency.\nWages (in Rs) | 10-20 | 20-30 | 30-40 | 40-50 | 50-60 | 60-70 | 70-80 / No. of workers | 5 | 3 | 4 | - | 2 | 6 | 13"
            },
            {
              "video": "mean of grouped data class 10 maths",
              "id": "m10en13-131-14",
              "no": 14,
              "text": "If mean x̄ be the mean of x1, x2, ..., xn, then the mean of x1 + a, x2 + a, ..., xn + a is",
              "parts": [
                "(a) mean x",
                "(b) mean x − a",
                "(c) mean x + na",
                "(d) mean x + a"
              ]
            },
            {
              "video": "mean of grouped data class 10 maths",
              "id": "m10en13-131-15",
              "no": 15,
              "text": "If the mean of x, x+3, x+6, x+9 and x+12 is 10, then the value of x is",
              "parts": [
                "(a) 5",
                "(b) 4",
                "(c) 9",
                "(d) 8"
              ]
            }
          ]
        },
        {
          "title": "Exercise 13.2",
          "questions": [
            {
              "video": "mode of grouped data class 10 maths",
              "id": "m10en13-132-1",
              "no": 1,
              "text": "The following table shows the ages of the patients admitted in a hospital during a year:\nAge (in years) | 5-15 | 15-25 | 25-35 | 35-45 | 45-55 | 55-65 / Number of patients | 6 | 11 | 21 | 23 | 14 | 5\nFind the mode and the mean of the data given above. Compare and interpret the two measures of central tendency."
            },
            {
              "video": "mode of grouped data class 10 maths",
              "id": "m10en13-132-2",
              "no": 2,
              "text": "The following data gives the information on the observed lifetimes (in hours) of 225 electrical components:\nLifetimes (in hours) | 0-20 | 20-40 | 40-60 | 60-80 | 80-100 | 100-120 / Frequency | 10 | 35 | 52 | 61 | 38 | 29\nDetermine the modal lifetimes of the components."
            },
            {
              "video": "mode of grouped data class 10 maths",
              "id": "m10en13-132-3",
              "no": 3,
              "text": "The following data gives the distribution of total monthly household expenditure of 200 families of a village. Find the modal monthly expenditure of the families. Also, find the mean monthly expenditure:\nExpenditure (in Rs) | 1000-1500 | 1500-2000 | 2000-2500 | 2500-3000 | 3000-3500 | 3500-4000 | 4000-4500 | 4500-5000 / Number of families | 24 | 40 | 33 | 28 | 30 | 22 | 16 | 7"
            },
            {
              "video": "mode of grouped data class 10 maths",
              "id": "m10en13-132-4",
              "no": 4,
              "text": "The following distribution gives the state-wise teacher-student ratio in higher secondary schools of India. Find the mode and mean of this data. Interpret the two measures.\nNumber of students per teacher | 15-20 | 20-25 | 25-30 | 30-35 | 35-40 | 40-45 | 45-50 | 50-55 / Number of states / U.T. | 3 | 8 | 9 | 10 | 3 | 0 | 0 | 2"
            },
            {
              "video": "mode of grouped data class 10 maths",
              "id": "m10en13-132-5",
              "no": 5,
              "text": "The given distribution shows the number of runs scored by some top batsmen of the world in one-day international cricket matches.\nRuns scored | 3000-4000 | 4000-5000 | 5000-6000 | 6000-7000 | 7000-8000 | 8000-9000 | 9000-10000 | 10000-11000 / Number of batsmen | 4 | 18 | 9 | 7 | 6 | 3 | 1 | 1\nFind the mode of the data."
            },
            {
              "video": "mode of grouped data class 10 maths",
              "id": "m10en13-132-6",
              "no": 6,
              "text": "A student noted the number of cars passing through a spot on a road for 100 periods each of 3 minutes and summarised it in the table given below. Find the mode of the data:\nNumber of cars | 0-10 | 10-20 | 20-30 | 30-40 | 40-50 | 50-60 | 60-70 | 70-80 / Frequency | 7 | 14 | 13 | 12 | 20 | 11 | 15 | 8"
            },
            {
              "video": "mode of grouped data class 10 maths",
              "id": "m10en13-132-7",
              "no": 7,
              "text": "For the following distribution the upper limit of modal class is:\nClass | 0-5 | 5-10 | 10-15 | 15-20 | 20-25 / Frequency | 11 | 15 | 20 | 21 | 9",
              "parts": [
                "(a) 10",
                "(b) 15",
                "(c) 20",
                "(d) 25"
              ]
            },
            {
              "video": "mode of grouped data class 10 maths",
              "id": "m10en13-132-8",
              "no": 8,
              "text": "Which of the following is incorrect about modal class in grouped data?",
              "parts": [
                "(a) Class with highest frequency",
                "(b) Used to calculate mode",
                "(c) Has the smallest class interval",
                "(d) May not always be unique"
              ]
            },
            {
              "video": "mode of grouped data class 10 maths",
              "id": "m10en13-132-9",
              "no": 9,
              "text": "In the following questions a statement of assertion (A) is followed by a statement of reason (R).\nAssertion (A): Mode is the value that occurs most frequently in a data set.\nReason (R): Mode is the middle most observation of data when arranged in order.\nChoose the correct option.",
              "parts": [
                "(a) Both assertion (A) and reason (R) are true and reason (R) is correct explanation of assertion (A).",
                "(b) Both assertion (A) and reason (R) are true and reason (R) is not correct explanation of assertion (A).",
                "(c) Assertion (A) is true, but reason (R) is false.",
                "(d) Assertion (A) is false, but reason (R) is true."
              ]
            },
            {
              "video": "mode of grouped data class 10 maths",
              "id": "m10en13-132-10",
              "no": 10,
              "text": "Arrange the steps in order to calculate the mode of grouped data and then choose the correct option from the given alternatives.\n(i) Identify modal class\n(ii) Find l, h, f1, f0 and f2\n(iii) Apply mode formula\n(iv) Locate class with highest frequency",
              "parts": [
                "(a) (i) → (iv) → (ii) → (iii)",
                "(b) (iv) → (ii) → (iii) → (i)",
                "(c) (i) → (ii) → (iii) → (iv)",
                "(d) (iv) → (i) → (ii) → (iii)"
              ]
            }
          ]
        },
        {
          "title": "Exercise 13.3",
          "questions": [
            {
              "video": "median of grouped data class 10 maths",
              "id": "m10en13-133-1",
              "no": 1,
              "text": "The following frequency distribution gives the monthly consumption of electricity of 68 consumers of a locality. Find the median, mean and mode of the data and compare them.\nMonthly consumption (in units) | 65-85 | 85-105 | 105-125 | 125-145 | 145-165 | 165-185 | 185-205 / Number of consumers | 4 | 5 | 13 | 20 | 14 | 8 | 4"
            },
            {
              "video": "median of grouped data class 10 maths",
              "id": "m10en13-133-2",
              "no": 2,
              "text": "If the median of the distribution given below is 28.5, find the values of x and y.\nClass interval | 0-10 | 10-20 | 20-30 | 30-40 | 40-50 | 50-60 | Total / Frequency | 5 | x | 20 | 15 | y | 5 | 60"
            },
            {
              "video": "median of grouped data class 10 maths",
              "id": "m10en13-133-3",
              "no": 3,
              "text": "A life insurance agent found the following data for distribution of ages of 100 policy holders. Calculate the median age, if policies are given only to persons having age 18 years onwards but less than 60 year.\nAge (in years) | Below 20 | Below 25 | Below 30 | Below 35 | Below 40 | Below 45 | Below 50 | Below 55 | Below 60 / Number of policy holders | 2 | 6 | 24 | 45 | 78 | 89 | 92 | 98 | 100"
            },
            {
              "video": "median of grouped data class 10 maths",
              "id": "m10en13-133-4",
              "no": 4,
              "text": "The lengths of 40 leaves of a plant are measured correct to the nearest millimetre, and the data obtained is represented in the following table:\nLength (in mm) | 118-126 | 127-135 | 136-144 | 145-153 | 154-162 | 163-171 | 172-180 / Number of leaves | 3 | 5 | 9 | 12 | 5 | 4 | 2\nFind the median length of the leaves.\n(Hint: The data needs to be converted to continuous classes for finding the median, since the formula assumes continuous classes. The classes then change to 117.5-126.5, 126.5-135.5, ..., 171.5-180.5.)"
            },
            {
              "video": "median of grouped data class 10 maths",
              "id": "m10en13-133-5",
              "no": 5,
              "text": "The following table gives the distribution of the life time of 400 neon lamps:\nLife time (in hours) | 1500-2000 | 2000-2500 | 2500-3000 | 3000-3500 | 3500-4000 | 4000-4500 | 4500-5000 / Number of lamps | 14 | 56 | 60 | 86 | 74 | 62 | 48\nFind the median life time of a lamp."
            },
            {
              "video": "median of grouped data class 10 maths",
              "id": "m10en13-133-6",
              "no": 6,
              "text": "100 surnames were randomly picked up from a local telephone directory and the frequency distribution of the number of letters in the English alphabets in the surnames was obtained as follows:\nNumber of letters | 1-4 | 4-7 | 7-10 | 10-13 | 13-16 | 16-19 / Number of surnames | 6 | 30 | 40 | 16 | 4 | 4\nDetermine the median number of letters in the surnames. Find the mean number of letters in the surnames. Also, find the modal size of the surnames."
            },
            {
              "video": "median of grouped data class 10 maths",
              "id": "m10en13-133-7",
              "no": 7,
              "text": "The distribution below gives the weights of 30 students of a class. Find the median weight of the students.\nWeight (in kg) | 40-45 | 45-50 | 50-55 | 55-60 | 60-65 | 65-70 | 70-75 / Number of students | 2 | 3 | 8 | 6 | 6 | 3 | 2"
            },
            {
              "video": "cumulative frequency median class 10 statistics",
              "id": "m10en13-133-8",
              "no": 8,
              "text": "Determine the value of median for the following data:\nMarks | Less than 10 | Less than 20 | Less than 30 | Less than 40 | Less than 50 | Less than 60 | Less than 70 | Less than 80 | Less than 90 / No. of students | 5 | 15 | 98 | 242 | 367 | 405 | 425 | 438 | 439"
            },
            {
              "video": "cumulative frequency median class 10 statistics",
              "id": "m10en13-133-9",
              "no": 9,
              "text": "During the medical check-up of 35 students of a class, their weights were recorded as follows:\nWeight (in kg) | Less than 38 | Less than 40 | Less than 42 | Less than 44 | Less than 46 | Less than 48 | Less than 50 | Less than 52 / No. of students | 0 | 3 | 5 | 9 | 14 | 28 | 32 | 35\nCalculate the median weight from the data."
            },
            {
              "video": "median of grouped data class 10 maths",
              "id": "m10en13-133-10",
              "no": 10,
              "text": "Which of the following statements about statistics are true?\n(i) Statistics involves data collection\n(ii) Statistics helps in drawing conclusions\n(iii) All data must be quantitative\n(iv) Statistics can be misleading if misused\nChoose correct option.",
              "parts": [
                "(a) (i) and (ii) are true",
                "(b) (i), (ii) and (iv) are true",
                "(c) (iii) and (iv) are true",
                "(d) (i), (ii) and (iii) are true"
              ]
            },
            {
              "video": "cumulative frequency median class 10 statistics",
              "id": "m10en13-133-11",
              "no": 11,
              "text": "Below is the data for weekly earnings (in Rs.) of workers in a factory.\nEarnings (in Rs.) | 5000-6000 | 6000-7000 | 7000-8000 | 8000-9000 | 9000-10000 / No. of workers | 6 | 10 | 22 | 10 | 2\nWhat is the cumulative frequency up to income Rs. 9000?",
              "parts": [
                "(a) 16",
                "(b) 38",
                "(c) 48",
                "(d) 50"
              ]
            },
            {
              "video": "median of grouped data class 10 maths",
              "id": "m10en13-133-12",
              "no": 12,
              "text": "Match the formulas with the measure given in list (I) and list (II), then choose the correct option from the given alternatives.\nList-(I): P. Σfx / Σf ; Q. l + ((n/2 − c.f.) / f) × h ; R. l + ((f1 − f0) / (2f1 − f0 − f2)) × h ; S. Highest value − Lowest value\nList-(II): (i) Median ; (ii) Mode ; (iii) Mean ; (iv) Range",
              "parts": [
                "(a) P → (iii), Q → (i), R → (ii), S → (iv)",
                "(b) P → (i), Q → (ii), R → (iii), S → (iv)",
                "(c) P → (iii), Q → (ii), R → (iv), S → (i)",
                "(d) P → (iii), Q → (iv), R → (i), S → (ii)"
              ]
            },
            {
              "video": "median of grouped data class 10 maths",
              "id": "m10en13-133-13",
              "no": 13,
              "text": "The following table shows the marks obtained by 60 students in a mathematics test:\nClass interval (Marks) | 0-10 | 10-20 | 20-30 | 30-40 | 40-50 | 50-60 | 60-70 | 70-80 | 80-90 | 90-100 / Number of students (frequency) | 2 | 4 | 10 | 11 | 15 | 10 | 3 | 2 | 2 | 1\nWhich is the median class of the above frequency table?",
              "parts": [
                "(a) 40-50",
                "(b) 50-60",
                "(c) 60-70",
                "(d) 30-40"
              ]
            },
            {
              "video": "median of grouped data class 10 maths",
              "id": "m10en13-133-14",
              "no": 14,
              "text": "If the mean is 20 and the median is 18, then the mode is",
              "parts": [
                "(a) 18",
                "(b) 22",
                "(c) 14",
                "(d) 26"
              ]
            },
            {
              "video": "median of grouped data class 10 maths",
              "id": "m10en13-133-15",
              "no": 15,
              "text": "In annual sports meet of a school, a 100 m race was organized. A table shown below describes the time in which the race was completed by the number of students.\nTime (in sec) | 0-20 | 20-40 | 40-60 | 60-80 | 80-100 / No. of students | 6 | 13 | 10 | 3 | 8\nBased on the above data answer the following questions:",
              "parts": [
                "(i) The lower limit of the modal class is: (a) 30 (b) 40 (c) 60 (d) 20",
                "(ii) The average time taken by the student to finish the race is: (a) 40 (b) 47 (c) 50 (d) 30",
                "(iii) The cumulative frequency table is constructed to determine: (a) Mean (b) Mode (c) Median (d) All of above",
                "(iv) How many students finished the race within 1 minute? (a) 30 (b) 40 (c) 19 (d) 29"
              ]
            }
          ]
        }
      ]
    },
    {
      "no": 14,
      "title": "Probability",
      "kind": "Probability",
      "context": "Chapter 14: Probability (Class 10 Mathematics, SEBA, English medium). This chapter has one exercise, Exercise 14.1 (printed as Exercise 14 in the book), 34 questions including multiple-choice, matching and pie-chart items. Answer in simple English and show every step.\nDefinition: the theoretical (classical) probability of an event E is P(E) = (number of outcomes favourable to E) / (number of all possible outcomes of the experiment), assuming the outcomes are equally likely. A trial is one performance of the experiment (tossing a coin, throwing a die, drawing a card); an elementary event has only one outcome, and the sum of the probabilities of all elementary events is 1. Tossing a coin gives two equally likely outcomes, head and tail, so P(H) = P(T) = 1/2.\nSure and impossible events: the probability of a sure (certain) event is 1 and of an impossible event is 0. For any event, 0 ≤ P(E) ≤ 1, so a probability can never be negative or greater than 1. Complementary events: the event 'not E' is the complement of E and P(E) + P(not E) = 1, so P(not E) = 1 − P(E).\nEqually likely outcomes: outcomes are equally likely when each has the same chance. 'Car starts or does not start' or 'a shot is made or missed' are not equally likely, but 'right or wrong in a true-false question', 'boy or girl' and head or tail are. Two coins tossed together have 4 outcomes HH, HT, TH, TT (not 3); three coins have 8 outcomes. A die has 6 outcomes 1 to 6 (primes 2, 3, 5; one even prime, 2); two dice have 36 outcomes.\nCards and dice: a pack has 52 cards in 4 suits (spades, clubs black; hearts, diamonds red) of 13 cards each; 12 face cards (J, Q, K in each suit), 4 aces, 4 kings, 26 red cards. Sums of two dice: 2:1, 3:2, 4:3, 5:4, 6:5, 7:6, 8:5, 9:4, 10:3, 11:2, 12:1 ways out of 36. When an item is drawn and not replaced, the number of outcomes decreases by one.\nAnswer key. Ex 14.1: Q1 (i) 1 (ii) 0, an impossible event (iii) 1, a sure (certain) event (iv) 1 (v) 0 and 1. | Q2 (iii) and (iv) have equally likely outcomes (right/wrong and boy/girl are equally likely); in (i) and (ii) the two results are not equally likely. | Q3 A coin has two equally likely outcomes, head and tail, so each team has the same chance, and the result of an individual toss is unpredictable. | Q4 A probability lies between 0 and 1, so −1.5 cannot be a probability: (B). | Q5 P(not E) = 1 − 0.05 = 0.95. | Q6 (i) 0 (no orange candy; impossible event) (ii) 1 (sure event). | Q7 P(same birthday) = 1 − 0.992 = 0.008. | Q8 Total 8 balls. (i) P(red) = 3/8 (ii) P(not red) = 5/8. | Q9 Total 5 + 8 + 4 = 17. (i) 5/17 (ii) 8/17 (iii) not green = 13/17. | Q10 Total coins = 100 + 50 + 20 + 10 = 180. (i) 100/180 = 5/9 (ii) not a Rs 5 coin = 170/180 = 17/18. | Q11 Total fish 13, males 5, so P = 5/13. | Q12 8 equally likely outcomes. (i) 1/8 (ii) odd numbers 1,3,5,7: 4/8 = 1/2 (iii) numbers greater than 2 are 3 to 8: 6/8 = 3/4 (iv) all 8 numbers are less than 9: 8/8 = 1. | Q13 6 outcomes. (i) primes 2,3,5: 3/6 = 1/2 (ii) between 2 and 6: 3,4,5: 3/6 = 1/2 (iii) odd 1,3,5: 3/6 = 1/2. | Q14 52 cards. (i) 2 red kings: 2/52 = 1/26 (ii) 12 face cards: 12/52 = 3/13 (iii) 6 red face cards: 6/52 = 3/26 (iv) 1/52 (v) 13 spades: 13/52 = 1/4 (vi) 1/52. | Q15 (i) 1 queen out of 5 cards: 1/5. (ii) After the queen is put aside 4 cards remain: (a) ace: 1/4 (b) queen: 0. | Q16 Total pens 12 + 132 = 144, good 132: P = 132/144 = 11/12. | Q17 (i) 4/20 = 1/5. (ii) 19 bulbs remain, all 4 defective ones are still there, so 15 are not defective: 15/19. | Q18 Total 90. (i) two-digit numbers 10 to 90 = 81: 81/90 = 9/10 (ii) perfect squares 1,4,9,...,81 = 9: 9/90 = 1/10 (iii) multiples of 5 = 18: 18/90 = 1/5. | Q19 6 faces, A appears twice, D once. (i) P(A) = 2/6 = 1/3 (ii) P(D) = 1/6. | Q20 Total 144, good pens 144 − 20 = 124. (i) 124/144 = 31/36 (ii) 20/144 = 5/36. | Q21 (i) Out of 36 outcomes: 2: 1/36, 3: 2/36 = 1/18, 4: 3/36 = 1/12, 5: 4/36 = 1/9, 6: 5/36, 7: 6/36 = 1/6, 8: 5/36, 9: 4/36 = 1/9, 10: 3/36 = 1/12, 11: 2/36 = 1/18, 12: 1/36. (ii) No. The 11 sums are not equally likely (7 can occur in 6 ways, 2 only in 1 way), so each does not have probability 1/11. | Q22 8 outcomes; Hanif wins with HHH or TTT (2 outcomes), so P(win) = 2/8 = 1/4 and P(lose) = 1 − 1/4 = 3/4. | Q23 36 outcomes. (i) 5 does not come up either time: 5 × 5 = 25 outcomes, 25/36. (ii) at least one 5: 1 − 25/36 = 11/36. | Q24 (i) Not correct: the three outcomes are not equally likely; the outcomes HH, HT, TH, TT give P(2 heads) = 1/4, P(2 tails) = 1/4, P(one of each) = 2/4 = 1/2. (ii) Correct: odd (1,3,5) and even (2,4,6) are equally likely, so P(odd) = 3/6 = 1/2. | Q25 8 outcomes HHH, HHT, HTH, THH, HTT, THT, TTH, TTT. (i) one head: 3/8 (ii) two heads: 3/8 (iii) at least two heads (2 or 3): 4/8 = 1/2 (iv) at most two heads (all except HHH): 7/8. | Q26 Green marbles = 2/3 × 24 = 16, so blue marbles = 24 − 16 = 8. | Q27 P(green) = 1 − 1/5 − 1/4 = 11/20. If total is N, 11N/20 = 22, so N = 40 balls. | Q28 36 outcomes. (i) sum 2,3,5,7,11: 1 + 2 + 4 + 6 + 2 = 15, so 15/36 = 5/12 (ii) sum 3,6,9,12: 2 + 5 + 4 + 1 = 12, so 12/36 = 1/3 (iii) (2,2), (4,4), (6,6): 3/36 = 1/12 (iv) even sum: 18/36 = 1/2. | Q29 Angles: car 177, bus 36, ship 33, so train + aeroplane = 360 − 246 = 114 degrees. (i) (36 + 33)/360 = 69/360 = 23/120. (ii) Car is the favourite: 177/360 × 120 = 59 people. (iii) P(train) = 1 − 4/5 = 1/5, so 1/5 × 120 = 24 people used train. (iv) Aeroplane users = 7/60 × 120 = 14; revenue = 14 × 5000 = Rs 70000. | Q30 Multiples of 8 up to 100: 8,16,...,96 = 12, so 12/100 = 3/25: (a). | Q31 Perfect-square sums are 4 (3 ways) and 9 (4 ways) = 7 outcomes, so non-perfect-square = 36 − 7 = 29: P = 29/36: (b). | Q32 Statement (i) is false (two dice have 36 outcomes). Statement (ii) is true (only 2 is an even prime, so 1/6): (d). | Q33 Outcomes HH, HT, TH, TT. P(at least one head) = 3/4 (ii); P(at most two heads) = 4/4 = 1 (iii); P(at least two heads) = 1/4 (i): P → (ii), Q → (iii), R → (i): (c). | Q34 Face cards of spades removed: 3, so 49 cards remain and face cards left = 12 − 3 = 9: P = 9/49: (a).",
      "sections": [
        {
          "title": "Exercise 14.1",
          "questions": [
            {
              "video": "probability class 10 maths",
              "id": "m10en14-141-1",
              "no": 1,
              "text": "Complete the following statements:",
              "parts": [
                "(i) Probability of an event E + Probability of the event 'not E' = ______.",
                "(ii) The probability of an event that cannot happen is ______. Such an event is called ______.",
                "(iii) The probability of an event that is certain to happen is ______. Such an event is called ______.",
                "(iv) The sum of the probabilities of all the elementary events of an experiment is ______.",
                "(v) The probability of an event is greater than or equal to ______ and less than or equal to ______."
              ]
            },
            {
              "video": "probability class 10 maths",
              "id": "m10en14-141-2",
              "no": 2,
              "text": "Which of the following experiments have equally likely outcomes? Explain.",
              "parts": [
                "(i) A driver attempts to start a car. The car starts or does not start.",
                "(ii) A player attempts to shoot a basketball. She/he shoots or misses the shot.",
                "(iii) A trial is made to answer a true-false question. The answer is right or wrong.",
                "(iv) A baby is born. It is a boy or a girl."
              ]
            },
            {
              "video": "probability class 10 maths",
              "id": "m10en14-141-3",
              "no": 3,
              "text": "Why is tossing a coin considered to be a fair way of deciding which team should get the ball at the beginning of a football game?"
            },
            {
              "video": "probability class 10 maths",
              "id": "m10en14-141-4",
              "no": 4,
              "text": "Which of the following cannot be the probability of an event?",
              "parts": [
                "(A) 2/3",
                "(B) −1.5",
                "(C) 15%",
                "(D) 0.7"
              ]
            },
            {
              "video": "probability class 10 maths",
              "id": "m10en14-141-5",
              "no": 5,
              "text": "If P(E) = 0.05, what is the probability of 'not E'?"
            },
            {
              "video": "probability class 10 maths",
              "id": "m10en14-141-6",
              "no": 6,
              "text": "A bag contains lemon flavoured candies only. Malini takes out one candy without looking into the bag. What is the probability that she takes out",
              "parts": [
                "(i) an orange flavoured candy?",
                "(ii) a lemon flavoured candy?"
              ]
            },
            {
              "video": "probability class 10 maths",
              "id": "m10en14-141-7",
              "no": 7,
              "text": "It is given that in a group of 3 students, the probability of 2 students not having the same birthday is 0.992. What is the probability that the 2 students have the same birthday?"
            },
            {
              "video": "probability class 10 maths",
              "id": "m10en14-141-8",
              "no": 8,
              "text": "A bag contains 3 red balls and 5 black balls. A ball is drawn at random from the bag. What is the probability that the ball drawn is (i) red? (ii) not red?"
            },
            {
              "video": "probability class 10 maths",
              "id": "m10en14-141-9",
              "no": 9,
              "text": "A box contains 5 red marbles, 8 white marbles and 4 green marbles. One marble is taken out of the box at random. What is the probability that the marble taken out will be (i) red? (ii) white? (iii) not green?"
            },
            {
              "video": "probability class 10 maths",
              "id": "m10en14-141-10",
              "no": 10,
              "text": "A piggy bank contains hundred 50p coins, fifty Re 1 coins, twenty Rs 2 coins and ten Rs 5 coins. If it is equally likely that one of the coins will fall out when the bank is turned upside down, what is the probability that the coin (i) will be a 50p coin? (ii) will not be a Rs 5 coin?"
            },
            {
              "video": "probability class 10 maths",
              "id": "m10en14-141-11",
              "no": 11,
              "text": "Gopi buys a fish from a shop for his aquarium. The shopkeeper takes out one fish at random from a tank containing 5 male fish and 8 female fish (see Fig. 14.2). What is the probability that the fish taken out is a male fish?"
            },
            {
              "video": "probability class 10 maths",
              "id": "m10en14-141-12",
              "no": 12,
              "text": "A game of chance consists of spinning an arrow which comes to rest pointing at one of the numbers 1, 2, 3, 4, 5, 6, 7, 8 (see Fig. 14.3, a circular spinner divided into 8 equal sectors numbered 1 to 8), and these are equally likely outcomes. What is the probability that it will point at",
              "parts": [
                "(i) 8?",
                "(ii) an odd number?",
                "(iii) a number greater than 2?",
                "(iv) a number less than 9?"
              ]
            },
            {
              "video": "probability class 10 maths",
              "id": "m10en14-141-13",
              "no": 13,
              "text": "A die is thrown once. Find the probability of getting",
              "parts": [
                "(i) a prime number;",
                "(ii) a number lying between 2 and 6;",
                "(iii) an odd number."
              ]
            },
            {
              "video": "probability class 10 maths",
              "id": "m10en14-141-14",
              "no": 14,
              "text": "One card is drawn from a well-shuffled deck of 52 cards. Find the probability of getting",
              "parts": [
                "(i) a king of red colour",
                "(ii) a face card",
                "(iii) a red face card",
                "(iv) the jack of hearts",
                "(v) a spade",
                "(vi) the queen of diamonds"
              ]
            },
            {
              "video": "probability class 10 maths",
              "id": "m10en14-141-15",
              "no": 15,
              "text": "Five cards - the ten, jack, queen, king and ace of diamonds, are well-shuffled with their face downwards. One card is then picked up at random.",
              "parts": [
                "(i) What is the probability that the card is the queen?",
                "(ii) If the queen is drawn and put aside, what is the probability that the second card picked up is (a) an ace? (b) a queen?"
              ]
            },
            {
              "video": "probability class 10 maths",
              "id": "m10en14-141-16",
              "no": 16,
              "text": "12 defective pens are accidentally mixed with 132 good ones. It is not possible to just look at a pen and tell whether or not it is defective. One pen is taken out at random from this lot. Determine the probability that the pen taken out is a good one."
            },
            {
              "video": "probability class 10 maths",
              "id": "m10en14-141-17",
              "no": 17,
              "text": "Answer the following.",
              "parts": [
                "(i) A lot of 20 bulbs contain 4 defective ones. One bulb is drawn at random from the lot. What is the probability that this bulb is defective?",
                "(ii) Suppose the bulb drawn in (i) is not defective and is not replaced. Now one bulb is drawn at random from the rest. What is the probability that this bulb is not defective?"
              ]
            },
            {
              "video": "probability class 10 maths",
              "id": "m10en14-141-18",
              "no": 18,
              "text": "A box contains 90 discs which are numbered from 1 to 90. If one disc is drawn at random from the box, find the probability that it bears (i) a two-digit number (ii) a perfect square number (iii) a number divisible by 5."
            },
            {
              "video": "probability class 10 maths",
              "id": "m10en14-141-19",
              "no": 19,
              "text": "A child has a die whose six faces show the letters as given below: A, B, C, D, E, A. The die is thrown once. What is the probability of getting (i) A? (ii) D?"
            },
            {
              "video": "probability class 10 maths",
              "id": "m10en14-141-20",
              "no": 20,
              "text": "A lot consists of 144 ball pens of which 20 are defective and the others are good. Nuri will buy a pen if it is good, but will not buy if it is defective. The shopkeeper draws one pen at random and gives it to her. What is the probability that",
              "parts": [
                "(i) She will buy it?",
                "(ii) She will not buy it?"
              ]
            },
            {
              "video": "probability class 10 maths",
              "id": "m10en14-141-21",
              "no": 21,
              "text": "Refer to Example 11 (two dice thrown together and the sum of the numbers noted).\n(i) Complete the following table:\nEvent: 'Sum on 2 dice' | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 / Probability | 1/36 | | | | | | 5/36 | | | | 1/36\n(ii) A student argues that 'there are 11 possible outcomes 2, 3, 4, 5, 6, 7, 8, 9, 10, 11 and 12. Therefore, each of them has a probability 1/11.' Do you agree with this argument? Justify your answer."
            },
            {
              "video": "probability class 10 maths",
              "id": "m10en14-141-22",
              "no": 22,
              "text": "A game consists of tossing a one rupee coin 3 times and noting its outcome each time. Hanif wins if all the tosses give the same result i.e., three heads or three tails, and loses otherwise. Calculate the probability that Hanif will lose the game."
            },
            {
              "video": "probability class 10 maths",
              "id": "m10en14-141-23",
              "no": 23,
              "text": "A die is thrown twice. What is the probability that (i) 5 will not come up either time? (ii) 5 will come up at least once?\n[Hint: Throwing a die twice and throwing two dice simultaneously are treated as the same experiment]"
            },
            {
              "video": "probability class 10 maths",
              "id": "m10en14-141-24",
              "no": 24,
              "text": "Which of the following arguments are correct and which are not correct? Give reasons for your answer.",
              "parts": [
                "(i) If two coins are tossed simultaneously there are three possible outcomes - two heads, two tails or one of each. Therefore, for each of these outcomes, the probability is 1/3.",
                "(ii) If a die is thrown, there are two possible outcomes - an odd number or an even number. Therefore, the probability of getting an odd number is 1/2."
              ]
            },
            {
              "video": "probability class 10 maths",
              "id": "m10en14-141-25",
              "no": 25,
              "text": "Three unbiased coins are tossed together. Find the probability of getting",
              "parts": [
                "(i) one head",
                "(ii) two heads",
                "(iii) at least two heads",
                "(iv) at most two heads"
              ]
            },
            {
              "video": "probability class 10 maths",
              "id": "m10en14-141-26",
              "no": 26,
              "text": "A jar contains 24 marbles, some are green and others are blue. If a marble is drawn at random from the jar, the probability that it is green is 2/3. Find the number of blue marbles in the jar."
            },
            {
              "video": "probability class 10 maths",
              "id": "m10en14-141-27",
              "no": 27,
              "text": "The probability of selecting a red ball at random from a jar that contains only red, blue and green balls is 1/5. The probability of selecting a blue ball at random from the same jar is 1/4. If the jar contains 22 green balls, find the total number of balls in the jar."
            },
            {
              "video": "probability class 10 maths",
              "id": "m10en14-141-28",
              "no": 28,
              "text": "Two dice are thrown simultaneously. Find the probability of getting",
              "parts": [
                "(i) the sum as a prime number",
                "(ii) a multiple of 3 as the sum",
                "(iii) same even number on both dice (or a doublet of even number)",
                "(iv) the sum as an even number"
              ]
            },
            {
              "video": "probability class 10 maths",
              "id": "m10en14-141-29",
              "no": 29,
              "text": "In a survey on holiday, 120 people were asked to state which type of transport they used on their last holiday. The following pie chart shows the results of the survey. [Pie chart: Car 177 degrees, Bus 36 degrees, Ship 33 degrees; Train and Aeroplane are the remaining two sectors.] Observe the pie chart and answer the following questions.",
              "parts": [
                "(i) If one person is selected at random find the probability that he/she travelled by bus or ship.",
                "(ii) Which is the most favourite mode of transport and how many people used it?",
                "(iii) A person is selected at random. If the probability that he did not use train is 4/5, find the number of people who used train.",
                "(iv) The probability that a randomly selected person used aeroplane is 7/60. Find the revenue collected by air company at the rate of Rs. 5000 per person."
              ]
            },
            {
              "video": "probability class 10 maths",
              "id": "m10en14-141-30",
              "no": 30,
              "text": "A number is selected from the first 100 natural numbers. The probability that the number is divisible by 8 is",
              "parts": [
                "(a) 3/25",
                "(b) 8/25",
                "(c) 1/6",
                "(d) 1/100"
              ]
            },
            {
              "video": "probability class 10 maths",
              "id": "m10en14-141-31",
              "no": 31,
              "text": "In a single throw of a pair of dice, the probability of getting the sum as a non-perfect square is",
              "parts": [
                "(a) 7/36",
                "(b) 29/36",
                "(c) 1/12",
                "(d) 1/6"
              ]
            },
            {
              "video": "probability class 10 maths",
              "id": "m10en14-141-32",
              "no": 32,
              "text": "Consider the following statements.\nStatement (i): The number of possible outcomes of throwing two dice simultaneously is 12.\nStatement (ii): A die is thrown once. The probability of getting an even prime number is 1/6.",
              "parts": [
                "(a) both the statement (i) and (ii) are true",
                "(b) both the statement (i) and (ii) are false",
                "(c) statement (i) is true but (ii) is false",
                "(d) statement (i) is false but (ii) true."
              ]
            },
            {
              "video": "probability class 10 maths",
              "id": "m10en14-141-33",
              "no": 33,
              "text": "Two unbiased coins are tossed simultaneously. Match column I with the probabilities given in column II.\nColumn I: P. The probability of getting at least one head; Q. The probability of getting at most two heads; R. The probability of getting at least two heads.\nColumn II: (i) 1/4; (ii) 3/4; (iii) 1.\nChoose the correct option.",
              "parts": [
                "(a) P → (iii), Q → (i), R → (ii)",
                "(b) P → (i), Q → (iii), R → (ii)",
                "(c) P → (ii), Q → (iii), R → (i)",
                "(d) P → (ii), Q → (i), R → (iii)"
              ]
            },
            {
              "video": "probability class 10 maths",
              "id": "m10en14-141-34",
              "no": 34,
              "text": "All face cards of spades are removed from a pack of 52 playing cards and the remaining pack is shuffled well. A card is then drawn at random from the remaining pack. Then the probability of getting a face card is",
              "parts": [
                "(a) 9/49",
                "(b) 9/52",
                "(c) 12/49",
                "(d) 3/52"
              ]
            }
          ]
        }
      ]
    }
  ]
};

// attach the redrawn book figures (see maths10en-figs.js): `fig` = one SVG string
const FIGS = require('./maths10en-figs.js');
for (const ch of course.chapters) for (const sc of ch.sections || []) for (const q of sc.questions) {
  const g = FIGS[q.id];
  if (Array.isArray(g)) q.figs = g; else if (g) q.fig = g;
}
module.exports = course;
