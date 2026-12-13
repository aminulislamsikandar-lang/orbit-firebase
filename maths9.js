// SEBA Class 9 Mathematics (English medium). Built so far: Chapter 1 Number Systems (Ex 1.1-1.6), Chapter 2 Polynomials (Ex 2.1-2.5), Chapter 3 Coordinate Geometry (Ex 3.1-3.3), Chapter 4 Linear Equations in Two Variables (Ex 4.1-4.4), Chapter 5 Introduction to Euclid's Geometry (Ex 5.1-5.2), Chapter 6 Lines and Angles (Ex 6.1-6.3), Chapter 9 Areas of Parallelograms and Triangles (Ex 9.1-9.4), Chapter 11 Heron's Formula (Ex 12.1-12.2), Chapter 12 Surface Areas and Volumes (Ex 13.1-13.9) , Chapter 7 Triangles (Ex 7.1-7.5), Chapter 8 Quadrilaterals (Ex 8.1-8.2), Chapter 10 Circles (Ex 10.1-10.6), Chapter 13 Statistics (Ex 14.1-14.4), Chapter 15 Constructions (Ex 11.1-11.2) and an extra Chapter 14 Probability (Ex 15.1). Every other chapter is locked ("Coming soon") until its questions are added.
// English names follow the Assamese-medium list in maths9as.js; VERIFY them against the textbook before adding questions.
// Question ids for this course start with mt9en<chapter>- so they never clash with other courses. `context` is hidden from students and only sent to the AI (chapter notes and the answer key).
const course = {
  id: "c9-maths",
  subject: "Mathematics",
  class: 9,
  medium: "English",
  chapters: [
    {
      "no": 1,
      "title": "Number Systems",
      "kind": "Number System",
      "context": "Chapter 1: Number Systems (Class 9 Mathematics, SEBA, English medium). Exercises 1.1 to 1.6. Answer in simple English and show every step. Where a question refers to a figure, the figure is described in square brackets; the textbook figure is the final reference.\nKinds of numbers: Natural numbers N = 1, 2, 3, ... Whole numbers W = 0, 1, 2, ... Integers Z = ..., -2, -1, 0, 1, 2, ... Rational numbers Q: a number r is rational if it can be written as p/q with p, q integers and q ≠ 0. So every natural number, whole number and integer is rational (for example -25 = -25/1). A rational number has many equivalent forms (1/2 = 2/4 = 10/20); we choose the form where p and q have no common factor other than 1 (co-prime). There are infinitely many rational numbers between any two rational numbers: use (r + s)/2 repeatedly, or write both numbers with denominator n + 1 to get n numbers in one step.\nIrrational numbers: a number s is irrational if it cannot be written as p/q (p, q integers, q ≠ 0). Examples: √2, √3, √15, π, 0.10110111011110... The Pythagoreans discovered them (around 400 BC). Rational and irrational numbers together make the real numbers R. Every real number is a unique point on the number line and every point on the number line is a unique real number (Cantor and Dedekind). The square root of a positive integer is irrational unless the integer is a perfect square (√4 = 2 is rational). To locate √2: draw a unit square OABC, OB = √2 (Pythagoras), arc with centre O and radius OB cuts the number line. Then a perpendicular of 1 unit at B gives OD = √3, and so on (square root spiral).\nDecimal expansions: a rational number p/q has either a terminating expansion (remainder becomes 0, like 7/8 = 0.875) or a non-terminating recurring expansion (a block repeats, like 1/7 = 0.142857 repeating, and the block length is less than the divisor). A number with a terminating or non-terminating recurring expansion is rational. An irrational number has a non-terminating non-recurring expansion, and any such number is irrational. A fraction in lowest terms p/q has a terminating expansion only if q = 2^m x 5^n.\nConverting a recurring decimal to p/q: let x = the number. If one digit repeats multiply by 10, if two digits repeat multiply by 100, if three digits repeat multiply by 1000. Subtract x so that the repeating part cancels, then solve for x. Example: x = 0.333...; 10x = 3.333...; 9x = 3; x = 1/3. If some digits do not repeat (like 0.2353535...) multiply first so that the repeating block starts right after the decimal point.\nSuccessive magnification: to locate a decimal like 2.665 on the number line, find the two whole numbers it lies between, divide that gap into 10 equal parts, pick the correct part, divide again into 10, and continue until all the decimal places are used. A recurring decimal is located in the same way up to the required number of places.\nOperations on real numbers: rational + irrational, rational - irrational, non-zero rational x irrational and non-zero rational / irrational are all irrational. Sum, difference, product or quotient of two irrationals may be rational or irrational (for example (√6)(√6) = 6 and (2 + √3) + (2 - √3) = 4 are rational). Identities for positive reals a, b: √(ab) = √a √b; √(a/b) = √a / √b; (√a + √b)(√a - √b) = a - b; (a + √b)(a - √b) = a² - b; (√a + √b)² = a + 2√(ab) + b. To rationalise a denominator, multiply the top and bottom by its conjugate: 1/(√a + √b) x (√a - √b)/(√a - √b) = (√a - √b)/(a - b). For √x geometrically: mark AB = x units and BC = 1 unit on a line, find the mid-point O of AC, draw a semicircle with centre O and radius OC, draw a perpendicular at B meeting the semicircle at D, then BD = √x.\nLaws of exponents (a > 0, p and q rational): a^p x a^q = a^(p+q); (a^p)^q = a^(pq); a^p / a^q = a^(p-q); a^p x b^p = (ab)^p; a^0 = 1; a^(-n) = 1/a^n; a^(1/n) = nth root of a; a^(m/n) = (nth root of a)^m = nth root of (a^m). Tip: take the root first, then the power, because the numbers stay small.\nAnswer key. Ex 1.1: Q1 Yes. 0 = 0/1 (also 0/2, 0/3, ...), where p = 0 and q = 1 ≠ 0. | Q2 Write 3 = 21/7 and 4 = 28/7. Six rational numbers between them are 22/7, 23/7, 24/7, 25/7, 26/7, 27/7. (Other answers are fine, for example 7/2, 13/4, ...) | Q3 Write 3/5 = 18/30 and 4/5 = 24/30. Five rational numbers are 19/30, 20/30, 21/30, 22/30, 23/30 (that is 19/30, 2/3, 7/10, 11/15, 23/30). | Q4 (i) True: the natural numbers 1, 2, 3, ... are all in the whole numbers 0, 1, 2, 3, .... (ii) False: negative integers such as -1 are not whole numbers. (iii) False: 1/2 is rational but not a whole number.\nEx 1.2: Q1 (i) True: real numbers are made of the rational and the irrational numbers, so every irrational number is real. (ii) False: points like -1, 0 and 1/2 on the number line are not of the form √m for a natural number m. (iii) False: 2 is a real number but it is rational, not irrational. | Q2 No. √4 = 2, √9 = 3 and √25 = 5 are rational. (√2, √3, √5 are irrational.) | Q3 Draw a number line with O at 0. Mark A at 2 so OA = 2. At A draw a perpendicular AB = 1 unit. Join OB. By Pythagoras OB = √(2² + 1²) = √5. With centre O and radius OB draw an arc cutting the number line at P. P represents √5. (You can also reach it from the spiral: OP4 = √4 = 2, then one more unit at right angles gives OP5 = √5.) | Q4 OP1 = 1. In right triangle OP1P2, OP2 = √(1² + 1²) = √2. In right triangle OP2P3, OP3 = √(2 + 1) = √3. Next OP4 = √4 = 2, OP5 = √5, and so on. In general OPn = √n. Joining the points gives the square root spiral.\nEx 1.3: Q1 (i) 36/100 = 0.36, terminating. (ii) 1/11 = 0.090909... = 0.09 (bar over 09), non-terminating recurring. (iii) 4 1/8 = 33/8 = 4.125, terminating. (iv) 3/13 = 0.230769230769... = 0.230769 (bar over 230769), non-terminating recurring. (v) 2/11 = 0.181818... = 0.18 (bar over 18), non-terminating recurring. (vi) 329/400 = 0.8225, terminating. | Q2 1/7 = 0.142857 repeating. While dividing 1 by 7 the remainders are 3, 2, 6, 4, 5, 1. In 2/7 the first remainder is 2 (already in the list), so the same digits appear starting from the position of remainder 2. So 2/7 = 0.285714 repeating, 3/7 = 0.428571 repeating, 4/7 = 0.571428 repeating, 5/7 = 0.714285 repeating, 6/7 = 0.857142 repeating. The same block 142857 is shifted. | Q3 (i) x = 0.666...; 10x = 6.666...; 10x - x = 6; 9x = 6; x = 2/3. (ii) x = 0.4777...; 10x = 4.777...; 100x = 47.777...; 100x - 10x = 43; 90x = 43; x = 43/90. (iii) x = 0.001001...; 1000x = 1.001001...; 1000x - x = 1; 999x = 1; x = 1/999. | Q4 x = 0.9999...; 10x = 9.9999...; 10x - x = 9; 9x = 9; x = 1. So 0.9999... = 1. It makes sense because 0.9999... is as close to 1 as we like: the difference from 1 gets smaller than any number we name, so they are the same number (for example 1/3 = 0.3333..., so 3 x 1/3 = 0.9999... = 1). | Q5 The repeating block can have at most 16 digits (one less than the divisor 17). Division gives 1/17 = 0.0588235294117647 repeating, a block of exactly 16 digits. | Q6 The denominator q (in lowest terms) has only 2 and 5 as prime factors, that is q = 2^m x 5^n for whole numbers m, n. Examples: 1/2 = 0.5, 3/8 = 0.375, 7/20 = 0.35. | Q7 Any three with a pattern that never repeats, for example 0.1010010001..., 0.2020020002..., 0.3030030003.... | Q8 5/7 = 0.714285 repeating and 9/11 = 0.81 repeating (0.8181...). Three irrationals between them: 0.7575575557..., 0.7676676667..., 0.8080080008... (the number of repeated digits keeps increasing, so they are non-terminating non-recurring). | Q9 (i) √23: 23 is not a perfect square, so irrational. (ii) √225 = 15, rational. (iii) 0.3796 terminates, rational. (iv) 7.478478... recurring (block 478), rational. (v) 1.101001000100001... non-terminating non-recurring, irrational.\nEx 1.4: Q1 3.765 lies between 3 and 4. Divide 3 to 4 into 10 equal parts: it lies between 3.7 and 3.8. Divide 3.7 to 3.8 into 10 parts: it lies between 3.76 and 3.77. Divide 3.76 to 3.77 into 10 parts: the marks are 3.761, 3.762, ... and 3.765 is the 5th mark (the middle one). | Q2 4.2626... lies between 4 and 5, then between 4.2 and 4.3, then between 4.26 and 4.27 (it is 4.2626...). Divide 4.26 to 4.27 into 10 parts: it lies between 4.262 and 4.263. Divide again: it lies between 4.2626 and 4.2627, very close to 4.2626. So up to 4 decimal places the point is at 4.2626.\nEx 1.5: Q1 (i) 2 - √5: rational minus irrational, so irrational. (ii) (3 + √23) - √23 = 3, rational. (iii) 2√7 / 7√7 = 2/7, rational. (iv) 1/√2 = √2/2, irrational. (v) 2π: non-zero rational times irrational, so irrational. | Q2 (i) (3 + √3)(2 + √2) = 6 + 3√2 + 2√3 + √6. (ii) (3 + √3)(3 - √3) = 9 - 3 = 6. (iii) (√5 + √2)² = 5 + 2√10 + 2 = 7 + 2√10. (iv) (√5 - √2)(√5 + √2) = 5 - 2 = 3. | Q3 There is no contradiction. When we measure c and d with a scale we only get approximate values, so c/d looks rational. Actually either c or d (or both) is irrational, so c/d = π is irrational. (22/7 is only an approximation of π.) | Q4 On a line mark AB = 9.3 units and BC = 1 unit (so AC = 10.3). Find the mid-point O of AC. With centre O and radius OC = 5.15 draw a semicircle. At B draw a perpendicular to AC meeting the semicircle at D. Then BD = √9.3. Treat BC as the number line with B at 0 and C at 1. Draw an arc with centre B and radius BD meeting the line at E. E represents √9.3. | Q5 (i) 1/√7 = √7/7. (ii) 1/(√7 - √6) x (√7 + √6)/(√7 + √6) = (√7 + √6)/(7 - 6) = √7 + √6. (iii) 1/(√5 + √2) x (√5 - √2)/(√5 - √2) = (√5 - √2)/(5 - 2) = (√5 - √2)/3. (iv) 1/(√7 - 2) x (√7 + 2)/(√7 + 2) = (√7 + 2)/(7 - 4) = (√7 + 2)/3.\nEx 1.6: Q1 (i) 64^(1/2) = √64 = 8. (ii) 32^(1/5) = 2 because 2^5 = 32. (iii) 125^(1/3) = 5 because 5^3 = 125. | Q2 (i) 9^(3/2) = (√9)^3 = 3^3 = 27. (ii) 32^(2/5) = (32^(1/5))^2 = 2^2 = 4. (iii) 16^(3/4) = (16^(1/4))^3 = 2^3 = 8. (iv) 125^(-1/3) = 1/125^(1/3) = 1/5. | Q3 (i) 2^(2/3) x 2^(1/5) = 2^(2/3 + 1/5) = 2^(13/15). (ii) (1/3^3)^7 = (3^(-3))^7 = 3^(-21) = 1/3^21. (iii) 11^(1/2) / 11^(1/4) = 11^(1/2 - 1/4) = 11^(1/4). (iv) 7^(1/2) x 8^(1/2) = 56^(1/2) = √56 = 2√14.\nFigures (the redrawn book figure is shown under each of these questions): Ex 1.2 Q4: Fig. 1.9: the square root spiral. Start at O. OP1 = 1 unit. Each next segment of 1 unit is drawn at right angles to the line from O to the last point.",
      "sections": [
        {
          "title": "Exercise 1.1",
          "questions": [
            {
              "video": "rational numbers class 9 maths",
              "id": "mt9en1-11-1",
              "no": 1,
              "text": "Is zero a rational number? Can you write it in the form p/q, where p and q are integers and q ≠ 0?"
            },
            {
              "video": "rational numbers class 9 maths",
              "id": "mt9en1-11-2",
              "no": 2,
              "text": "Find six rational numbers between 3 and 4."
            },
            {
              "video": "rational numbers class 9 maths",
              "id": "mt9en1-11-3",
              "no": 3,
              "text": "Find five rational numbers between 3/5 and 4/5."
            },
            {
              "video": "rational numbers class 9 maths",
              "id": "mt9en1-11-4",
              "no": 4,
              "text": "State whether the following statements are true or false. Give reasons for your answers. (i) Every natural number is a whole number. (ii) Every integer is a whole number. (iii) Every rational number is a whole number."
            }
          ]
        },
        {
          "title": "Exercise 1.2",
          "questions": [
            {
              "video": "irrational numbers class 9 maths",
              "id": "mt9en1-12-1",
              "no": 1,
              "text": "State whether the following statements are true or false. Justify your answers. (i) Every irrational number is a real number. (ii) Every point on the number line is of the form √m, where m is a natural number. (iii) Every real number is an irrational number."
            },
            {
              "video": "irrational numbers class 9 maths",
              "id": "mt9en1-12-2",
              "no": 2,
              "text": "Are the square roots of all positive integers irrational? If not, give an example of the square root of a number that is a rational number."
            },
            {
              "video": "irrational numbers class 9 maths",
              "id": "mt9en1-12-3",
              "no": 3,
              "text": "Show how √5 can be represented on the number line."
            },
            {
              "video": "irrational numbers class 9 maths",
              "id": "mt9en1-12-4",
              "no": 4,
              "text": "Classroom activity (Constructing the \"square root spiral\"): Take a large sheet of paper and construct the \"square root spiral\" in the following fashion. Start with a point O and draw a line segment OP1 of unit length. Draw a line segment P1P2 perpendicular to OP1 of unit length (see Fig. 1.9). Now draw a line segment P2P3 perpendicular to OP2 of unit length. Then draw a line segment P3P4 perpendicular to OP3 of unit length. Continuing in this manner, you can get the line segment Pn-1Pn by drawing a line segment of unit length perpendicular to OPn-1. In this manner, you will have created the points P2, P3, ..., Pn, ... and joined them to create a beautiful spiral depicting √2, √3, √4, ..."
            }
          ]
        },
        {
          "title": "Exercise 1.3",
          "questions": [
            {
              "video": "decimal expansion of real numbers class 9 maths",
              "id": "mt9en1-13-1",
              "no": 1,
              "text": "Write the following in decimal form and say what kind of decimal expansion each has: (i) 36/100 (ii) 1/11 (iii) 4 1/8 (iv) 3/13 (v) 2/11 (vi) 329/400"
            },
            {
              "video": "decimal expansion of real numbers class 9 maths",
              "id": "mt9en1-13-2",
              "no": 2,
              "text": "You know that 1/7 = 0.142857 (the block 142857 repeats). Can you predict what the decimal expansions of 2/7, 3/7, 4/7, 5/7, 6/7 are, without actually doing the long division? If so, how? [Hint: Study the remainders while finding the value of 1/7 carefully.]"
            },
            {
              "video": "decimal expansion of real numbers class 9 maths",
              "id": "mt9en1-13-3",
              "no": 3,
              "text": "Express the following in the form p/q, where p and q are integers and q ≠ 0. (i) 0.666... (0.6 with a bar over 6) (ii) 0.4777... (0.4 followed by 7 repeating) (iii) 0.001001001... (the block 001 repeats)"
            },
            {
              "video": "decimal expansion of real numbers class 9 maths",
              "id": "mt9en1-13-4",
              "no": 4,
              "text": "Express 0.99999... in the form p/q. Are you surprised by your answer? With your teacher and classmates discuss why the answer makes sense."
            },
            {
              "video": "decimal expansion of real numbers class 9 maths",
              "id": "mt9en1-13-5",
              "no": 5,
              "text": "What can the maximum number of digits be in the repeating block of digits in the decimal expansion of 1/17? Perform the division to check your answer."
            },
            {
              "video": "decimal expansion of real numbers class 9 maths",
              "id": "mt9en1-13-6",
              "no": 6,
              "text": "Look at several examples of rational numbers in the form p/q (q ≠ 0), where p and q are integers with no common factors other than 1 and having terminating decimal representations (expansions). Can you guess what property q must satisfy?"
            },
            {
              "video": "decimal expansion of real numbers class 9 maths",
              "id": "mt9en1-13-7",
              "no": 7,
              "text": "Write three numbers whose decimal expansions are non-terminating non-recurring."
            },
            {
              "video": "decimal expansion of real numbers class 9 maths",
              "id": "mt9en1-13-8",
              "no": 8,
              "text": "Find three different irrational numbers between the rational numbers 5/7 and 9/11."
            },
            {
              "video": "decimal expansion of real numbers class 9 maths",
              "id": "mt9en1-13-9",
              "no": 9,
              "text": "Classify the following numbers as rational or irrational: (i) √23 (ii) √225 (iii) 0.3796 (iv) 7.478478... (v) 1.101001000100001..."
            }
          ]
        },
        {
          "title": "Exercise 1.4",
          "questions": [
            {
              "video": "representing real numbers on number line class 9 maths",
              "id": "mt9en1-14-1",
              "no": 1,
              "text": "Visualise 3.765 on the number line, using successive magnification."
            },
            {
              "video": "representing real numbers on number line class 9 maths",
              "id": "mt9en1-14-2",
              "no": 2,
              "text": "Visualise 4.2626... (4.26 with a bar over 26) on the number line, up to 4 decimal places."
            }
          ]
        },
        {
          "title": "Exercise 1.5",
          "questions": [
            {
              "video": "rationalising the denominator class 9 maths",
              "id": "mt9en1-15-1",
              "no": 1,
              "text": "Classify the following numbers as rational or irrational: (i) 2 − √5 (ii) (3 + √23) − √23 (iii) 2√7 / 7√7 (iv) 1/√2 (v) 2π"
            },
            {
              "video": "rationalising the denominator class 9 maths",
              "id": "mt9en1-15-2",
              "no": 2,
              "text": "Simplify each of the following expressions: (i) (3 + √3)(2 + √2) (ii) (3 + √3)(3 − √3) (iii) (√5 + √2)² (iv) (√5 − √2)(√5 + √2)"
            },
            {
              "video": "rationalising the denominator class 9 maths",
              "id": "mt9en1-15-3",
              "no": 3,
              "text": "Recall, π is defined as the ratio of the circumference (say c) of a circle to its diameter (say d). That is, π = c/d. This seems to contradict the fact that π is irrational. How will you resolve this contradiction?"
            },
            {
              "video": "rationalising the denominator class 9 maths",
              "id": "mt9en1-15-4",
              "no": 4,
              "text": "Represent √9.3 on the number line."
            },
            {
              "video": "rationalising the denominator class 9 maths",
              "id": "mt9en1-15-5",
              "no": 5,
              "text": "Rationalise the denominators of the following: (i) 1/√7 (ii) 1/(√7 − √6) (iii) 1/(√5 + √2) (iv) 1/(√7 − 2)"
            }
          ]
        },
        {
          "title": "Exercise 1.6",
          "questions": [
            {
              "video": "laws of exponents class 9 maths",
              "id": "mt9en1-16-1",
              "no": 1,
              "text": "Find: (i) 64^(1/2) (ii) 32^(1/5) (iii) 125^(1/3)"
            },
            {
              "video": "laws of exponents class 9 maths",
              "id": "mt9en1-16-2",
              "no": 2,
              "text": "Find: (i) 9^(3/2) (ii) 32^(2/5) (iii) 16^(3/4) (iv) 125^(-1/3)"
            },
            {
              "video": "laws of exponents class 9 maths",
              "id": "mt9en1-16-3",
              "no": 3,
              "text": "Simplify: (i) 2^(2/3) · 2^(1/5) (ii) (1/3^3)^7 (iii) 11^(1/2) / 11^(1/4) (iv) 7^(1/2) · 8^(1/2)"
            }
          ]
        }
      ]
    },
    {
      "no": 2,
      "title": "Polynomials",
      "kind": "Algebra",
      "context": "Chapter 2: Polynomials (Class 9 Mathematics, SEBA, English medium). Exercises 2.1 to 2.5. Answer in simple English and show every step. Where a question refers to a figure, the figure is described in square brackets; the textbook figure is the final reference.\nPolynomial in one variable: an expression a_n x^n + a_(n-1) x^(n-1) + ... + a_1 x + a_0 where a_0, a_1, ..., a_n are constants and a_n ≠ 0. Every exponent of the variable must be a whole number. So x + 1/x (exponent -1) and √x + 3 (exponent 1/2) are NOT polynomials. A polynomial is written p(x), q(y), r(t) and so on. The parts joined by + or - are its terms and the number multiplying a power of the variable is its coefficient (the constant term is the coefficient of x^0). A constant such as 2 is a constant polynomial; the constant polynomial 0 is the zero polynomial and its degree is not defined.\nTypes: by number of terms: monomial (1 term), binomial (2 terms), trinomial (3 terms). Degree = highest power of the variable. The degree of a non-zero constant polynomial is 0. By degree: linear (degree 1, form ax + b, a ≠ 0, at most 2 terms), quadratic (degree 2, form ax² + bx + c, a ≠ 0, at most 3 terms), cubic (degree 3, form ax³ + bx² + cx + d, a ≠ 0, at most 4 terms). Polynomials can have more than one variable, for example x² + y² + xyz.\nZeroes: the value of p(x) at x = c is p(c) (replace x by c everywhere). A zero of p(x) is a number c with p(c) = 0; it is also a root of the equation p(x) = 0. To find the zero of a polynomial, put it equal to 0 and solve. A zero need not be 0, and 0 may be a zero. A linear polynomial ax + b has exactly one zero, -b/a. A non-zero constant polynomial has no zero. Every real number is a zero of the zero polynomial. A polynomial can have more than one zero (x² - 2x has zeroes 0 and 2).\nDivision: dividend = (divisor x quotient) + remainder, where the remainder is 0 or has degree less than the divisor. Write both polynomials in descending powers before long division. Remainder Theorem: if p(x) has degree ≥ 1 and is divided by x - a, the remainder is p(a). For a divisor like ax + b, use its zero -b/a. Factor Theorem: x - a is a factor of p(x) if p(a) = 0, and if x - a is a factor then p(a) = 0.\nFactorising: (1) quadratics ax² + bx + c by splitting the middle term: find two numbers whose sum is b and whose product is ac, then group. (2) Cubics: find one factor by trial, using factors of the constant term (try ±1, ±2, ±3, ...), such that p(a) = 0; then x - a is a factor; divide (or regroup) to get a quadratic and factorise it. Always check by expanding.\nAlgebraic identities (true for all values of the variables): I (x + y)² = x² + 2xy + y². II (x - y)² = x² - 2xy + y². III x² - y² = (x + y)(x - y). IV (x + a)(x + b) = x² + (a + b)x + ab. V (x + y + z)² = x² + y² + z² + 2xy + 2yz + 2zx. VI (x + y)³ = x³ + y³ + 3xy(x + y) = x³ + 3x²y + 3xy² + y³. VII (x - y)³ = x³ - y³ - 3xy(x - y) = x³ - 3x²y + 3xy² - y³. VIII x³ + y³ + z³ - 3xyz = (x + y + z)(x² + y² + z² - xy - yz - zx). Special results: x³ + y³ = (x + y)(x² - xy + y²) and x³ - y³ = (x - y)(x² + xy + y²). If x + y + z = 0 then x³ + y³ + z³ = 3xyz. Tip: for products like 103 x 107 write the numbers as (100 + 3)(100 + 7) and use identity IV; for cubes like 99³ write (100 - 1)³.\nAnswer key. Ex 2.1: Q1 (i) Polynomial in x. (ii) Polynomial in y (√2 is a constant). (iii) Not a polynomial: 3√t = 3t^(1/2), and 1/2 is not a whole number. (iv) Not a polynomial: y + 2/y = y + 2y^(-1), exponent -1 is not a whole number. (v) Not a polynomial in one variable: it has three variables x, y, t. | Q2 (i) 1 (ii) -1 (iii) π/2 (iv) 0 (there is no x² term). | Q3 Binomial of degree 35: x³⁵ + 1 (any two-term polynomial of degree 35). Monomial of degree 100: x¹⁰⁰ (or 7x¹⁰⁰). | Q4 (i) 3 (ii) 2 (iii) 1 (iv) 0. | Q5 (i) quadratic (ii) cubic (iii) quadratic (iv) linear (v) linear (vi) quadratic (vii) cubic.\nEx 2.2: Q1 (i) At x = 0: 0 - 0 + 3 = 3. (ii) At x = -1: -5 - 4 + 3 = -6. (iii) At x = 2: 10 - 16 + 3 = -3. | Q2 (i) p(0) = 1, p(1) = 1 - 1 + 1 = 1, p(2) = 4 - 2 + 1 = 3. (ii) p(0) = 2, p(1) = 2 + 1 + 2 - 1 = 4, p(2) = 2 + 2 + 8 - 8 = 4. (iii) p(0) = 0, p(1) = 1, p(2) = 8. (iv) p(0) = -1, p(1) = 0, p(2) = 3. | Q3 (i) p(-1/3) = -1 + 1 = 0, so yes it is a zero. (ii) p(4/5) = 4 - π ≠ 0, not a zero. (iii) p(1) = 0 and p(-1) = 0, both are zeroes. (iv) p(-1) = 0 and p(2) = 0, both are zeroes. (v) p(0) = 0, yes. (vi) p(-m/l) = -m + m = 0, yes (l ≠ 0). (vii) p(-1/√3) = 3(1/3) - 1 = 0, so -1/√3 is a zero; p(2/√3) = 3(4/3) - 1 = 3 ≠ 0, so 2/√3 is not a zero. (viii) p(1/2) = 1 + 1 = 2 ≠ 0, not a zero. | Q4 (i) -5 (ii) 5 (iii) -5/2 (iv) 2/3 (v) 0 (vi) 0 (vii) -d/c.\nEx 2.3: Q1 Let p(x) = x³ + 3x² + 3x + 1 = (x + 1)³. (i) p(-1) = 0. (ii) p(1/2) = (3/2)³ = 27/8. (iii) p(0) = 1. (iv) p(-π) = (1 - π)³ = 1 - 3π + 3π² - π³. (v) zero of 5 + 2x is -5/2; p(-5/2) = (1 - 5/2)³ = (-3/2)³ = -27/8. | Q2 p(a) = a³ - a³ + 6a - a = 5a, so the remainder is 5a. | Q3 Zero of 7 + 3x is -7/3. p(-7/3) = 3(-343/27) + 7(-7/3) = -343/9 - 147/9 = -490/9 ≠ 0. So 7 + 3x is not a factor of 3x³ + 7x.\nEx 2.4: Q1 Put x = -1 (zero of x + 1). (i) p(-1) = -1 + 1 - 1 + 1 = 0, so x + 1 is a factor. (ii) p(-1) = 1 - 1 + 1 - 1 + 1 = 1 ≠ 0, not a factor. (iii) p(-1) = 1 - 3 + 3 - 1 + 1 = 1 ≠ 0, not a factor. (iv) p(-1) = -1 - 1 + (2 + √2) + √2 = 2√2 ≠ 0, not a factor. | Q2 (i) p(-1) = -2 + 1 + 2 - 1 = 0, so g(x) is a factor. (ii) p(-2) = -8 + 12 - 6 + 1 = -1 ≠ 0, not a factor. (iii) p(3) = 27 - 36 + 3 + 6 = 0, so g(x) is a factor. | Q3 Put p(1) = 0. (i) 1 + 1 + k = 0, k = -2. (ii) 2 + k + √2 = 0, k = -(2 + √2). (iii) k - √2 + 1 = 0, k = √2 - 1. (iv) k - 3 + k = 0, 2k = 3, k = 3/2. | Q4 (i) 12x² - 7x + 1 = 12x² - 4x - 3x + 1 = 4x(3x - 1) - 1(3x - 1) = (3x - 1)(4x - 1). (ii) 2x² + 7x + 3 = 2x² + 6x + x + 3 = 2x(x + 3) + 1(x + 3) = (x + 3)(2x + 1). (iii) 6x² + 5x - 6 = 6x² + 9x - 4x - 6 = 3x(2x + 3) - 2(2x + 3) = (2x + 3)(3x - 2). (iv) 3x² - x - 4 = 3x² - 4x + 3x - 4 = x(3x - 4) + 1(3x - 4) = (3x - 4)(x + 1). | Q5 (i) p(1) = 1 - 2 - 1 + 2 = 0, so x - 1 is a factor. x³ - 2x² - x + 2 = (x - 1)(x² - x - 2) = (x - 1)(x - 2)(x + 1). (ii) p(-1) = -1 - 3 + 9 - 5 = 0, so x + 1 is a factor. x³ - 3x² - 9x - 5 = (x + 1)(x² - 4x - 5) = (x + 1)(x - 5)(x + 1) = (x + 1)²(x - 5). (iii) p(-1) = -1 + 13 - 32 + 20 = 0. x³ + 13x² + 32x + 20 = (x + 1)(x² + 12x + 20) = (x + 1)(x + 2)(x + 10). (iv) p(1) = 2 + 1 - 2 - 1 = 0. 2y³ + y² - 2y - 1 = (y - 1)(2y² + 3y + 1) = (y - 1)(2y + 1)(y + 1).\nEx 2.5: Q1 (i) x² + 14x + 40. (ii) x² - 2x - 80. (iii) (3x)² + (4 - 5)(3x) - 20 = 9x² - 3x - 20. (iv) y⁴ - 9/4. (v) 9 - 4x². | Q2 (i) (100 + 3)(100 + 7) = 10000 + 1000 + 21 = 11021. (ii) (100 - 5)(100 - 4) = 10000 - 900 + 20 = 9120. (iii) (100 + 4)(100 - 4) = 10000 - 16 = 9984. | Q3 (i) (3x + y)². (ii) (2y - 1)². (iii) x² - (y/10)² = (x - y/10)(x + y/10). | Q4 (i) x² + 4y² + 16z² + 4xy + 16yz + 8xz. (ii) 4x² + y² + z² - 4xy - 2yz + 4xz. (iii) 4x² + 9y² + 4z² - 12xy + 12yz - 8xz. (iv) 9a² + 49b² + c² - 42ab + 14bc - 6ac. (v) 4x² + 25y² + 9z² - 20xy - 30yz + 12xz. (vi) a²/16 + b²/4 + 1 - ab/4 - b + a/2. | Q5 (i) (2x)² + (3y)² + (-4z)² + 2(2x)(3y) + 2(3y)(-4z) + 2(2x)(-4z) = (2x + 3y - 4z)². (ii) (-√2 x)² + y² + (2√2 z)² + 2(-√2 x)(y) + 2(y)(2√2 z) + 2(-√2 x)(2√2 z) = (-√2 x + y + 2√2 z)². | Q6 (i) 8x³ + 12x² + 6x + 1. (ii) 8a³ - 36a²b + 54ab² - 27b³. (iii) 27x³/8 + 27x²/4 + 9x/2 + 1. (iv) x³ - 2x²y + (4/3)xy² - 8y³/27. | Q7 (i) (100 - 1)³ = 1000000 - 1 - 3(100)(1)(99) = 1000000 - 1 - 29700 = 970299. (ii) (100 + 2)³ = 1000000 + 8 + 3(100)(2)(102) = 1000000 + 8 + 61200 = 1061208. (iii) (1000 - 2)³ = 1000000000 - 8 - 3(1000)(2)(998) = 1000000000 - 8 - 5988000 = 994011992.\nEx 2.5 (continued): Q8 (i) (2a + b)³. (ii) (2a - b)³. (iii) (3 - 5a)³. (iv) (4a - 3b)³. (v) (3p - 1/6)³. | Q9 (i) RHS = (x + y)(x² - xy + y²) = x³ - x²y + xy² + x²y - xy² + y³ = x³ + y³ = LHS. (ii) RHS = (x - y)(x² + xy + y²) = x³ + x²y + xy² - x²y - xy² - y³ = x³ - y³ = LHS. | Q10 (i) 27y³ + 125z³ = (3y)³ + (5z)³ = (3y + 5z)(9y² - 15yz + 25z²). (ii) 64m³ - 343n³ = (4m)³ - (7n)³ = (4m - 7n)(16m² + 28mn + 49n²). | Q11 27x³ + y³ + z³ - 9xyz = (3x)³ + y³ + z³ - 3(3x)(y)(z) = (3x + y + z)(9x² + y² + z² - 3xy - yz - 3xz). | Q12 (x - y)² + (y - z)² + (z - x)² = 2(x² + y² + z² - xy - yz - zx). So ½(x + y + z) x 2(x² + y² + z² - xy - yz - zx) = (x + y + z)(x² + y² + z² - xy - yz - zx) = x³ + y³ + z³ - 3xyz by Identity VIII. | Q13 x³ + y³ + z³ - 3xyz = (x + y + z)(x² + y² + z² - xy - yz - zx). If x + y + z = 0 the right side is 0, so x³ + y³ + z³ = 3xyz. | Q14 (i) -12 + 7 + 5 = 0, so the sum of cubes = 3(-12)(7)(5) = -1260. (ii) 28 - 15 - 13 = 0, so the sum of cubes = 3(28)(-15)(-13) = 16380. | Q15 (i) 25a² - 35a + 12 = 25a² - 20a - 15a + 12 = 5a(5a - 4) - 3(5a - 4) = (5a - 3)(5a - 4). So length and breadth are 5a - 3 and 5a - 4. (ii) 35y² + 13y - 12 = 35y² + 28y - 15y - 12 = 7y(5y + 4) - 3(5y + 4) = (5y + 4)(7y - 3). So length and breadth are 5y + 4 and 7y - 3. | Q16 (i) 3x² - 12x = 3x(x - 4). Possible dimensions: 3, x and x - 4. (ii) 12ky² + 8ky - 20k = 4k(3y² + 2y - 5) = 4k(3y + 5)(y - 1). Possible dimensions: 4k, 3y + 5 and y - 1. (Other groupings of the same factors are also correct.)\nFigures (the redrawn book figure is shown under each of these questions): Ex 2.5 Q15: Two rectangles are shown in the textbook, each labelled with its area. | Ex 2.5 Q16: Two cuboids are shown in the textbook, each labelled with its volume.",
      "sections": [
        {
          "title": "Exercise 2.1",
          "questions": [
            {
              "video": "polynomials class 9 maths",
              "id": "mt9en2-21-1",
              "no": 1,
              "text": "Which of the following expressions are polynomials in one variable and which are not? State reasons for your answer. (i) 4x² − 3x + 7 (ii) y² + √2 (iii) 3√t + t√2 (iv) y + 2/y (v) x¹⁰ + y³ + t⁵⁰"
            },
            {
              "video": "polynomials class 9 maths",
              "id": "mt9en2-21-2",
              "no": 2,
              "text": "Write the coefficients of x² in each of the following: (i) 2 + x² + x (ii) 2 − x² + x³ (iii) (π/2)x² + x (iv) √2 x − 1"
            },
            {
              "video": "polynomials class 9 maths",
              "id": "mt9en2-21-3",
              "no": 3,
              "text": "Give one example each of a binomial of degree 35, and of a monomial of degree 100."
            },
            {
              "video": "polynomials class 9 maths",
              "id": "mt9en2-21-4",
              "no": 4,
              "text": "Write the degree of each of the following polynomials: (i) 5x³ + 4x² + 7x (ii) 4 − y² (iii) 5t − √7 (iv) 3"
            },
            {
              "video": "polynomials class 9 maths",
              "id": "mt9en2-21-5",
              "no": 5,
              "text": "Classify the following as linear, quadratic and cubic polynomials: (i) x² + x (ii) x − x³ (iii) y + y² + 4 (iv) 1 + x (v) 3t (vi) r² (vii) 7x³"
            }
          ]
        },
        {
          "title": "Exercise 2.2",
          "questions": [
            {
              "video": "zeroes of a polynomial class 9 maths",
              "id": "mt9en2-22-1",
              "no": 1,
              "text": "Find the value of the polynomial 5x − 4x² + 3 at (i) x = 0 (ii) x = −1 (iii) x = 2"
            },
            {
              "video": "zeroes of a polynomial class 9 maths",
              "id": "mt9en2-22-2",
              "no": 2,
              "text": "Find p(0), p(1) and p(2) for each of the following polynomials: (i) p(y) = y² − y + 1 (ii) p(t) = 2 + t + 2t² − t³ (iii) p(x) = x³ (iv) p(x) = (x − 1)(x + 1)"
            },
            {
              "video": "zeroes of a polynomial class 9 maths",
              "id": "mt9en2-22-3",
              "no": 3,
              "text": "Verify whether the following are zeroes of the polynomial, indicated against them. (i) p(x) = 3x + 1, x = −1/3 (ii) p(x) = 5x − π, x = 4/5 (iii) p(x) = x² − 1, x = 1, −1 (iv) p(x) = (x + 1)(x − 2), x = −1, 2 (v) p(x) = x², x = 0 (vi) p(x) = lx + m, x = −m/l (vii) p(x) = 3x² − 1, x = −1/√3, 2/√3 (viii) p(x) = 2x + 1, x = 1/2"
            },
            {
              "video": "zeroes of a polynomial class 9 maths",
              "id": "mt9en2-22-4",
              "no": 4,
              "text": "Find the zero of the polynomial in each of the following cases: (i) p(x) = x + 5 (ii) p(x) = x − 5 (iii) p(x) = 2x + 5 (iv) p(x) = 3x − 2 (v) p(x) = 3x (vi) p(x) = ax, a ≠ 0 (vii) p(x) = cx + d, c ≠ 0, c and d are real numbers."
            }
          ]
        },
        {
          "title": "Exercise 2.3",
          "questions": [
            {
              "video": "remainder theorem class 9 maths",
              "id": "mt9en2-23-1",
              "no": 1,
              "text": "Find the remainder when x³ + 3x² + 3x + 1 is divided by (i) x + 1 (ii) x − 1/2 (iii) x (iv) x + π (v) 5 + 2x"
            },
            {
              "video": "remainder theorem class 9 maths",
              "id": "mt9en2-23-2",
              "no": 2,
              "text": "Find the remainder when x³ − ax² + 6x − a is divided by x − a."
            },
            {
              "video": "remainder theorem class 9 maths",
              "id": "mt9en2-23-3",
              "no": 3,
              "text": "Check whether 7 + 3x is a factor of 3x³ + 7x."
            }
          ]
        },
        {
          "title": "Exercise 2.4",
          "questions": [
            {
              "video": "factor theorem class 9 maths factorisation",
              "id": "mt9en2-24-1",
              "no": 1,
              "text": "Determine which of the following polynomials has (x + 1) a factor: (i) x³ + x² + x + 1 (ii) x⁴ + x³ + x² + x + 1 (iii) x⁴ + 3x³ + 3x² + x + 1 (iv) x³ − x² − (2 + √2)x + √2"
            },
            {
              "video": "factor theorem class 9 maths factorisation",
              "id": "mt9en2-24-2",
              "no": 2,
              "text": "Use the Factor Theorem to determine whether g(x) is a factor of p(x) in each of the following cases: (i) p(x) = 2x³ + x² − 2x − 1, g(x) = x + 1 (ii) p(x) = x³ + 3x² + 3x + 1, g(x) = x + 2 (iii) p(x) = x³ − 4x² + x + 6, g(x) = x − 3"
            },
            {
              "video": "factor theorem class 9 maths factorisation",
              "id": "mt9en2-24-3",
              "no": 3,
              "text": "Find the value of k, if x − 1 is a factor of p(x) in each of the following cases: (i) p(x) = x² + x + k (ii) p(x) = 2x² + kx + √2 (iii) p(x) = kx² − √2 x + 1 (iv) p(x) = kx² − 3x + k"
            },
            {
              "video": "factor theorem class 9 maths factorisation",
              "id": "mt9en2-24-4",
              "no": 4,
              "text": "Factorise: (i) 12x² − 7x + 1 (ii) 2x² + 7x + 3 (iii) 6x² + 5x − 6 (iv) 3x² − x − 4"
            },
            {
              "video": "factor theorem class 9 maths factorisation",
              "id": "mt9en2-24-5",
              "no": 5,
              "text": "Factorise: (i) x³ − 2x² − x + 2 (ii) x³ − 3x² − 9x − 5 (iii) x³ + 13x² + 32x + 20 (iv) 2y³ + y² − 2y − 1"
            }
          ]
        },
        {
          "title": "Exercise 2.5",
          "questions": [
            {
              "video": "algebraic identities class 9 maths",
              "id": "mt9en2-25-1",
              "no": 1,
              "text": "Use suitable identities to find the following products: (i) (x + 4)(x + 10) (ii) (x + 8)(x − 10) (iii) (3x + 4)(3x − 5) (iv) (y² + 3/2)(y² − 3/2) (v) (3 − 2x)(3 + 2x)"
            },
            {
              "video": "algebraic identities class 9 maths",
              "id": "mt9en2-25-2",
              "no": 2,
              "text": "Evaluate the following products without multiplying directly: (i) 103 × 107 (ii) 95 × 96 (iii) 104 × 96"
            },
            {
              "video": "algebraic identities class 9 maths",
              "id": "mt9en2-25-3",
              "no": 3,
              "text": "Factorise the following using appropriate identities: (i) 9x² + 6xy + y² (ii) 4y² − 4y + 1 (iii) x² − y²/100"
            },
            {
              "video": "algebraic identities class 9 maths",
              "id": "mt9en2-25-4",
              "no": 4,
              "text": "Expand each of the following, using suitable identities: (i) (x + 2y + 4z)² (ii) (2x − y + z)² (iii) (−2x + 3y + 2z)² (iv) (3a − 7b − c)² (v) (−2x + 5y − 3z)² (vi) ((1/4)a − (1/2)b + 1)²"
            },
            {
              "video": "algebraic identities class 9 maths",
              "id": "mt9en2-25-5",
              "no": 5,
              "text": "Factorise: (i) 4x² + 9y² + 16z² + 12xy − 24yz − 16xz (ii) 2x² + y² + 8z² − 2√2 xy + 4√2 yz − 8xz"
            },
            {
              "video": "algebraic identities class 9 maths",
              "id": "mt9en2-25-6",
              "no": 6,
              "text": "Write the following cubes in expanded form: (i) (2x + 1)³ (ii) (2a − 3b)³ (iii) ((3/2)x + 1)³ (iv) (x − (2/3)y)³"
            },
            {
              "video": "algebraic identities class 9 maths",
              "id": "mt9en2-25-7",
              "no": 7,
              "text": "Evaluate the following using suitable identities: (i) (99)³ (ii) (102)³ (iii) (998)³"
            },
            {
              "video": "algebraic identities class 9 maths",
              "id": "mt9en2-25-8",
              "no": 8,
              "text": "Factorise each of the following: (i) 8a³ + b³ + 12a²b + 6ab² (ii) 8a³ − b³ − 12a²b + 6ab² (iii) 27 − 125a³ − 135a + 225a² (iv) 64a³ − 27b³ − 144a²b + 108ab² (v) 27p³ − 1/216 − (9/2)p² + (1/4)p"
            },
            {
              "video": "algebraic identities class 9 maths",
              "id": "mt9en2-25-9",
              "no": 9,
              "text": "Verify: (i) x³ + y³ = (x + y)(x² − xy + y²) (ii) x³ − y³ = (x − y)(x² + xy + y²)"
            },
            {
              "video": "algebraic identities class 9 maths",
              "id": "mt9en2-25-10",
              "no": 10,
              "text": "Factorise each of the following: (i) 27y³ + 125z³ (ii) 64m³ − 343n³ [Hint: See Question 9.]"
            },
            {
              "video": "algebraic identities class 9 maths",
              "id": "mt9en2-25-11",
              "no": 11,
              "text": "Factorise: 27x³ + y³ + z³ − 9xyz"
            },
            {
              "video": "algebraic identities class 9 maths",
              "id": "mt9en2-25-12",
              "no": 12,
              "text": "Verify that x³ + y³ + z³ − 3xyz = ½ (x + y + z)[(x − y)² + (y − z)² + (z − x)²]."
            },
            {
              "video": "algebraic identities class 9 maths",
              "id": "mt9en2-25-13",
              "no": 13,
              "text": "If x + y + z = 0, show that x³ + y³ + z³ = 3xyz."
            },
            {
              "video": "algebraic identities class 9 maths",
              "id": "mt9en2-25-14",
              "no": 14,
              "text": "Without actually calculating the cubes, find the value of each of the following: (i) (−12)³ + (7)³ + (5)³ (ii) (28)³ + (−15)³ + (−13)³"
            },
            {
              "video": "algebraic identities class 9 maths",
              "id": "mt9en2-25-15",
              "no": 15,
              "text": "Give possible expressions for the length and breadth of each of the following rectangles, in which their areas are given: (i) Area: 25a² − 35a + 12 (ii) Area: 35y² + 13y − 12"
            },
            {
              "video": "algebraic identities class 9 maths",
              "id": "mt9en2-25-16",
              "no": 16,
              "text": "What are the possible expressions for the dimensions of the cuboids whose volumes are given below? (i) Volume: 3x² − 12x (ii) Volume: 12ky² + 8ky − 20k"
            }
          ]
        }
      ]
    },
    {
      "no": 3,
      "title": "Coordinate Geometry",
      "kind": "Geometry",
      "context": "Chapter 3: Coordinate Geometry (Class 9 Mathematics, SEBA, English medium). Exercises 3.1, 3.2 and 3.3. Answer in simple English and show every step. For plotting or drawing questions, say how to draw it step by step (scale, axes, points), because the student draws it on graph paper. Where a question refers to a figure, the figure is described in square brackets; the textbook figure is the final reference.\nIdea: the position of a point in a plane needs two independent pieces of information, for example the street number and the house number, or the distance from the left edge and from the bottom edge of a paper, or the column and the row of a desk in a class (seating plan: column first, then row, so (5, 3) is not the same as (3, 5)). Two perpendicular lines are used. This is the Cartesian system, named after the French mathematician René Descartes (1596-1650); the branch is called Coordinate Geometry.\nCartesian plane: two number lines cross at their zeros at right angles. The horizontal line X′X is the x-axis and the vertical line Y′Y is the y-axis. Their meeting point is the origin O (0, 0). OX and OY are the positive directions and OX′ and OY′ are the negative directions. The axes divide the plane into four quadrants, numbered I, II, III, IV anticlockwise starting from OX. The plane is called the Cartesian plane, coordinate plane or xy-plane, and the axes are the coordinate axes.\nCoordinates: the x-coordinate (abscissa) of a point is its perpendicular distance from the y-axis, measured along the x-axis (positive on the right of the y-axis, negative on the left). The y-coordinate (ordinate) is its perpendicular distance from the x-axis, measured along the y-axis (positive above, negative below). The point is written (x, y), abscissa first and ordinate second. For P with PN = 4 and PM = 3, P = (4, 3). A point on the x-axis has the form (x, 0); a point on the y-axis has the form (0, y); the origin is (0, 0). Signs of the coordinates: quadrant I (+, +), quadrant II (−, +), quadrant III (−, −), quadrant IV (+, −). (x, y) is an ordered pair: if x ≠ y then (x, y) and (y, x) are different points; they are the same only when x = y.\nPlotting a point: draw the axes and choose a scale (for example 1 cm = 1 unit). To plot (3, 5): start at O, count 3 units along the positive x-axis to A, then move 5 units up (parallel to the y-axis) and mark P. To plot (5, −4): go 5 units to the right, then 4 units down; it lies in quadrant IV. If a coordinate is zero, the point lies on an axis. If numbers are big (like 8 or 7) or fractions (like −1.25), choose the scale so that all the points fit on the page.\nAnswer key. Ex 3.1: Q1 Two pieces of information are needed. Take two edges of the table that meet at a right angle (for example the left edge and the front edge) as reference lines. Measure the distance of the lamp from each edge. For example: \"The lamp is 15 cm from the left edge and 25 cm from the front edge.\" If the left edge is taken as the y-axis and the front edge as the x-axis, the lamp is at (15, 25). | Q2 Draw 5 lines running North-South and 5 lines running East-West, each pair of neighbouring lines 1 cm apart (1 cm = 200 m), so that they make a grid. Number the North-South streets 1 to 5 and the East-West streets 1 to 5. (i) (4, 3) means the 4th North-South street meets the 3rd East-West street. Two such lines meet at exactly one point, so only one cross-street can be referred to as (4, 3). (ii) In the same way only one cross-street can be referred to as (3, 4). Note that (4, 3) and (3, 4) are two different cross-streets.\nEx 3.2: Q1 (i) The horizontal line is the x-axis and the vertical line is the y-axis. (ii) Each part is called a quadrant. (iii) The point where the two lines intersect is called the origin. | Q2 Read each point from Fig. 3.14 (distance from the y-axis first, then from the x-axis): B = (−5, 2), C = (5, −5), D = (6, 2), E = (−3, −5), G = (2, −4), H = (−5, −3), L = (0, 5), M = (−3, 0). (i) The coordinates of B are (−5, 2). (ii) The coordinates of C are (5, −5). (iii) The point identified by (−3, −5) is E. (iv) The point identified by (2, −4) is G. (v) The abscissa of D is 6. (vi) The ordinate of H is −3. (vii) The coordinates of L are (0, 5). (viii) The coordinates of M are (−3, 0).\nEx 3.3: Q1 (−2, 4): x is negative and y is positive, so it lies in quadrant II. (3, −1): (+, −), quadrant IV. (−1, 0): y = 0, so it lies on the negative x-axis. (1, 2): (+, +), quadrant I. (−3, −5): (−, −), quadrant III. To verify, plot each point: go left or right by the x value from O, then up or down by the y value. | Q2 The points are (−2, 8), (−1, 7), (0, −1.25), (1, 3) and (3, −1). Draw the axes on graph paper with 1 cm = 1 unit on the x-axis (from −3 to 4) and 1 cm = 1 unit on the y-axis (from −2 to 9). Plot: (−2, 8) in quadrant II; (−1, 7) in quadrant II; (0, −1.25) on the negative y-axis, a little more than 1 unit below O; (1, 3) in quadrant I; (3, −1) in quadrant IV.\nFigures (the redrawn book figure is shown under each of these questions): Ex 3.2 Q2: Fig. 3.14: a coordinate plane with X′X and Y′Y axes, 1 unit per small division. Eight points B, C, D, E, G, H, L and M are marked, and dashed lines are drawn from some of them to the axes.",
      "sections": [
        {
          "title": "Exercise 3.1",
          "questions": [
            {
              "video": "cartesian system class 9 maths coordinate geometry",
              "id": "mt9en3-31-1",
              "no": 1,
              "text": "How will you describe the position of a table lamp on your study table to another person?"
            },
            {
              "video": "cartesian system class 9 maths coordinate geometry",
              "id": "mt9en3-31-2",
              "no": 2,
              "text": "Street Plan: A city has two main roads which cross each other at the centre of the city. These two roads are along the North-South direction and East-West direction. All the other streets of the city run parallel to these roads and are 200 m apart. There are 5 streets in each direction. Using 1 cm = 200 m, draw a model of the city on your notebook. Represent the roads/streets by single lines.\nThere are many cross-streets in your model. A particular cross-street is made by two streets, one running in the North-South direction and another in the East-West direction. Each cross-street is referred to in the following manner: If the 2nd street running in the North-South direction and 5th in the East-West direction meet at some crossing, then we will call this cross-street (2, 5). Using this convention, find: (i) how many cross-streets can be referred to as (4, 3). (ii) how many cross-streets can be referred to as (3, 4)."
            }
          ]
        },
        {
          "title": "Exercise 3.2",
          "questions": [
            {
              "video": "axes quadrants and coordinates of a point class 9 maths",
              "id": "mt9en3-32-1",
              "no": 1,
              "text": "Write the answer of each of the following questions: (i) What is the name of horizontal and the vertical lines drawn to determine the position of any point in the Cartesian plane? (ii) What is the name of each part of the plane formed by these two lines? (iii) Write the name of the point where these two lines intersect."
            },
            {
              "video": "axes quadrants and coordinates of a point class 9 maths",
              "id": "mt9en3-32-2",
              "no": 2,
              "text": "See Fig. 3.14, and write the following: (i) The coordinates of B. (ii) The coordinates of C. (iii) The point identified by the coordinates (−3, −5). (iv) The point identified by the coordinates (2, −4). (v) The abscissa of the point D. (vi) The ordinate of the point H. (vii) The coordinates of the point L. (viii) The coordinates of the point M."
            }
          ]
        },
        {
          "title": "Exercise 3.3",
          "questions": [
            {
              "video": "plotting a point in the plane class 9 maths coordinate geometry",
              "id": "mt9en3-33-1",
              "no": 1,
              "text": "In which quadrant or on which axis do each of the points (−2, 4), (3, −1), (−1, 0), (1, 2) and (−3, −5) lie? Verify your answer by locating them on the Cartesian plane."
            },
            {
              "video": "plotting a point in the plane class 9 maths coordinate geometry",
              "id": "mt9en3-33-2",
              "no": 2,
              "text": "Plot the points (x, y) given in the following table on the plane, choosing suitable units of distance on the axes.",
              "table": {
                "head": [
                  "x",
                  "−2",
                  "−1",
                  "0",
                  "1",
                  "3"
                ],
                "rows": [
                  [
                    "y",
                    "8",
                    "7",
                    "−1.25",
                    "3",
                    "−1"
                  ]
                ]
              }
            }
          ]
        }
      ]
    },
    {
      "no": 4,
      "title": "Linear Equations in Two Variables",
      "kind": "Algebra",
      "context": "Chapter 4: Linear Equations in Two Variables (Class 9 Mathematics, SEBA, English medium). Exercises 4.1, 4.2, 4.3 and 4.4. Answer in simple English and show every step. For \"draw the graph\" questions, give a table of solutions, the scale, the points to plot and what the line looks like, because the student draws it on graph paper. Where a question refers to a figure, the figure is described in square brackets; the textbook figure is the final reference.\nRecall: a linear equation in one variable (like 2x + 5 = 0) has exactly one solution (x = −5/2), shown as one point on the number line. Adding or subtracting the same number on both sides, or multiplying or dividing both sides by the same non-zero number, does not change the solution.\nLinear equation in two variables: any equation that can be put in the form ax + by + c = 0, where a, b, c are real numbers and a, b are not both zero. Letters other than x and y may be used. Equations like ax + b = 0 also count, written ax + 0·y + b = 0. Examples: x = −5 is 1·x + 0·y + 5 = 0; y = 2 is 0·x + 1·y − 2 = 0; 2x = y is 2x − y + 0 = 0 (a = 2, b = −1, c = 0). To find a, b, c, move everything to the left side, so that the right side is 0, and read the coefficient of x, of y and the constant term (with its sign).\nSolution: a pair of values (x, y), written as an ordered pair with x first, that makes the equation true. For 2x + 3y = 12, (3, 2) and (0, 4) are solutions, but (1, 4) is not (2 + 12 = 14 ≠ 12), and (4, 0) is not a solution although (0, 4) is, so the order matters. A linear equation in two variables has infinitely many solutions: choose any value of x, then solve the one-variable equation for y. An easy way: put x = 0 to get y, and put y = 0 to get x. In an equation like 3y + 4 = 0 (that is 0·x + 3y + 4 = 0), y = −4/3 for every value of x, so (0, −4/3) and (1, −4/3) are solutions.\nGraph: every solution (a, b) is a point on a straight line, and every point on that line is a solution; points off the line are not solutions. So the graph of a linear equation in two variables is a straight line. Two solutions are enough to draw it, but plot a third point as a check. The graph of y = kx always passes through the origin. y = 0 is the equation of the x-axis and x = 0 is the equation of the y-axis. The graph of x = a is a line parallel to the y-axis at distance |a| (to the right if a > 0, to the left if a < 0); the graph of y = a is a line parallel to the x-axis at distance |a| (above if a > 0, below if a < 0). As an equation in one variable, x = a is a single point on the number line; as an equation in two variables, it is a line in the Cartesian plane.\nAnswer key. Ex 4.1: Q1 x = 2y, that is x − 2y = 0. | Q2 (i) 2x + 3y − 9.35 = 0: a = 2, b = 3, c = −9.35 (the digit 5 in 9.35 repeats, so c = −9.3555…). (ii) x − (1/5)y − 10 = 0: a = 1, b = −1/5, c = −10. (iii) −2x + 3y − 6 = 0: a = −2, b = 3, c = −6. (iv) x − 3y + 0 = 0: a = 1, b = −3, c = 0. (v) 2x + 5y + 0 = 0: a = 2, b = 5, c = 0. (vi) 3x + 0·y + 2 = 0: a = 3, b = 0, c = 2. (vii) 0·x + 1·y − 2 = 0: a = 0, b = 1, c = −2. (viii) 2x + 0·y − 5 = 0 (from 5 = 2x): a = 2, b = 0, c = −5.\nEx 4.2: Q1 (iii) infinitely many solutions. For every value chosen for x we get a value y = 3x + 5, so there is no end to the solutions (the graph is a line with infinitely many points). | Q2 (i) 2x + y = 7, so y = 7 − 2x: (0, 7), (1, 5), (2, 3), (3, 1). (ii) πx + y = 9, so y = 9 − πx: (0, 9), (1, 9 − π), (2, 9 − 2π), (9/π, 0). (iii) x = 4y: (0, 0), (4, 1), (8, 2), (−4, −1). Any four correct pairs are fine. | Q3 Put each point in x − 2y: (i) (0, 2): 0 − 4 = −4 ≠ 4, not a solution. (ii) (2, 0): 2 ≠ 4, not a solution. (iii) (4, 0): 4 − 0 = 4, a solution. (iv) (√2, 4√2): √2 − 8√2 = −7√2 ≠ 4, not a solution. (v) (1, 1): 1 − 2 = −1 ≠ 4, not a solution. | Q4 2(2) + 3(1) = k, so k = 7.\nEx 4.3: Q1 (i) x + y = 4: (0, 4), (4, 0), (2, 2), (1, 3). (ii) x − y = 2: (0, −2), (2, 0), (4, 2), (1, −1). (iii) y = 3x: (0, 0), (1, 3), (2, 6), (−1, −3); the line passes through the origin. (iv) 3 = 2x + y, so y = 3 − 2x: (0, 3), (1, 1), (2, −1), (3/2, 0). Plot the points and join them with a straight line (extend it in both directions with arrows). | Q2 Lines through (2, 14): y = 7x (7 × 2 = 14) and x + y = 16 (2 + 14 = 16); also y − x = 12. There are infinitely many more, because infinitely many lines pass through one point, and each has its own linear equation. | Q3 (i) Put x = 3, y = 4: 12 = 3a + 7, so a = 5/3. (ii) Put y = 4: 4p + 4 = 16, so p = 3. (iii) Put x = 1, y = 2: 4 = a − 4, so a = 8. (iv) 2(2k − 3) + 3(k + 2) + 15 = 0, so 4k − 6 + 3k + 6 + 15 = 0, 7k = −15, k = −15/7. (v) 3(1) − 2(−2) = 3 + 4 = 7, so the point (1, −2) lies on the graph. (vi) 4(−3) + 7(2) = −12 + 14 = 2 ≠ 9, so (−3, 2) does not lie on the graph. (vii) Put (0, 0): c = 0. So the graph passes through the origin when c = 0.\nQ4 The first km costs Rs 8 and each of the remaining (x − 1) km costs Rs 5, so y = 8 + 5(x − 1), that is y = 5x + 3 (or 5x − y + 3 = 0), for x ≥ 1. Points: (1, 8), (2, 13), (3, 18); (0, 3) also satisfies the equation. Draw the line through these points (the graph is meaningful for x ≥ 1). | Q5 Fig 4.6 shows a line through (−1, 1), (0, 0) and (1, −1): y = −x, that is (ii) x + y = 0. Fig 4.7 shows a line through (−1, 3), (0, 2) and (2, 0): y = −x + 2, that is (iii). Check: (2, 0) → 0 = −2 + 2, and (−1, 3) → 3 = 1 + 2. | Q6 Work done y, distance x, force 5 units: y = 5x. Points: (0, 0), (1, 5), (2, 10). From the graph: (i) distance 2 units gives work 10 units; (ii) distance 0 gives work 0 units.\nQ7 (i) x + y = 100. Points: (0, 100), (50, 50), (100, 0). (ii) After 10 years son is x + 10 and father is y + 10, and y + 10 = 2(x + 10), so y = 2x + 10 (that is 2x − y + 10 = 0). Points: (0, 10), (5, 20), (10, 30). (iii) 5y = 8x + 150, that is 8x − 5y + 150 = 0. Points: (0, 30), (5, 38), (10, 46). (iv) (x + 7)/(y − 1) = 3/2, so 2x + 14 = 3y − 3, that is 2x − 3y + 17 = 0. Points: (−7, 1), (−1, 5), (2, 7), (5, 9). (v) 2(x + y) = 66, so x + y = 33.\nQ8 F = (9/5)C + 32, C on the x-axis, F on the y-axis. Points: (0, 32), (5, 41), (10, 50), (−40, −40). (ii) C = 30: F = (9/5)(30) + 32 = 54 + 32 = 86°F. (iii) F = 95: 95 = (9/5)C + 32, so (9/5)C = 63, C = 35°C. (iv) 0°C = 32°F. For 0°F: 0 = (9/5)C + 32, so C = −160/9 ≈ −17.8°C. (v) Put F = C: C = (9/5)C + 32, so −(4/5)C = 32, C = −40. Yes, −40° is the same in both scales.\nEx 4.4: Q1 y = 3. (i) In one variable it is a single point on the number line, the point 3. (ii) In two variables, y = 3 is 0·x + y − 3 = 0: a straight line parallel to the x-axis, 3 units above it, through points such as (0, 3), (2, 3), (−1, 3). | Q2 2x + 9 = 0, so x = −9/2. (i) In one variable it is a single point on the number line, −4.5 (half way between −4 and −5). (ii) In two variables, 2x + 0·y + 9 = 0: a straight line parallel to the y-axis, 4.5 units to the left of it, through points such as (−4.5, 0), (−4.5, 2), (−4.5, −3).\nFigures (the redrawn book figure is shown under each of these questions): Ex 4.3 Q5: Fig. 4.6 and Fig. 4.7: two coordinate planes, each with a straight line drawn through marked points.",
      "sections": [
        {
          "title": "Exercise 4.1",
          "questions": [
            {
              "video": "linear equations in two variables class 9 maths",
              "id": "mt9en4-41-1",
              "no": 1,
              "text": "The cost of a notebook is twice the cost of a pen. Write a linear equation in two variables to represent this statement. (Take the cost of a notebook to be Rs x and that of a pen to be Rs y.)"
            },
            {
              "video": "linear equations in two variables class 9 maths",
              "id": "mt9en4-41-2",
              "no": 2,
              "text": "Express the following linear equations in the form ax + by + c = 0 and indicate the values of a, b and c in each case: (i) 2x + 3y = 9.35̅ (ii) x − y/5 − 10 = 0 (iii) −2x + 3y = 6 (iv) x = 3y (v) 2x = −5y (vi) 3x + 2 = 0 (vii) y − 2 = 0 (viii) 5 = 2x"
            }
          ]
        },
        {
          "title": "Exercise 4.2",
          "questions": [
            {
              "video": "solution of a linear equation in two variables class 9",
              "id": "mt9en4-42-1",
              "no": 1,
              "text": "Which one of the following options is true, and why? y = 3x + 5 has (i) a unique solution, (ii) only two solutions, (iii) infinitely many solutions."
            },
            {
              "video": "solution of a linear equation in two variables class 9",
              "id": "mt9en4-42-2",
              "no": 2,
              "text": "Write four solutions for each of the following equations: (i) 2x + y = 7 (ii) πx + y = 9 (iii) x = 4y"
            },
            {
              "video": "solution of a linear equation in two variables class 9",
              "id": "mt9en4-42-3",
              "no": 3,
              "text": "Check which of the following are solutions of the equation x − 2y = 4 and which are not: (i) (0, 2) (ii) (2, 0) (iii) (4, 0) (iv) (√2, 4√2) (v) (1, 1)"
            },
            {
              "video": "solution of a linear equation in two variables class 9",
              "id": "mt9en4-42-4",
              "no": 4,
              "text": "Find the value of k, if x = 2, y = 1 is a solution of the equation 2x + 3y = k."
            }
          ]
        },
        {
          "title": "Exercise 4.3",
          "questions": [
            {
              "video": "graph of a linear equation in two variables class 9 maths",
              "id": "mt9en4-43-1",
              "no": 1,
              "text": "Draw the graph of each of the following linear equations in two variables: (i) x + y = 4 (ii) x − y = 2 (iii) y = 3x (iv) 3 = 2x + y"
            },
            {
              "video": "graph of a linear equation in two variables class 9 maths",
              "id": "mt9en4-43-2",
              "no": 2,
              "text": "Give the equations of two lines passing through (2, 14). How many more such lines are there, and why?"
            },
            {
              "video": "graph of a linear equation in two variables class 9 maths",
              "id": "mt9en4-43-3",
              "no": 3,
              "text": "(i) If the point (3, 4) lies on the graph of the equation 3y = ax + 7, find the value of a. (ii) If the point (p, 4) lies on the graph of the equation 4x + y = 16, then find the value of p. (iii) If the graph of the equation 2y = ax − 4 passes through the point (1, 2) then find the value of a. (iv) If the point (2k − 3, k + 2) lies on the graph of the equation 2x + 3y + 15 = 0 then find k. (v) Examine whether the point (1, −2) lies on the graph of the equation 3x − 2y = 7. (vi) Check whether the point (−3, 2) lies on the graph of the equation 4x + 7y = 9. (vii) Write the condition under which the graph of ax + by + c = 0 passes through the origin."
            },
            {
              "video": "graph of a linear equation in two variables class 9 maths",
              "id": "mt9en4-43-4",
              "no": 4,
              "text": "The taxi fare in a city is as follows: For the first kilometre, the fare is Rs 8 and for the subsequent distance it is Rs 5 per km. Taking the distance covered as x km and total fare as Rs y, write a linear equation for this information, and draw its graph."
            },
            {
              "video": "graph of a linear equation in two variables class 9 maths",
              "id": "mt9en4-43-5",
              "no": 5,
              "text": "From the choices given below, choose the equation whose graphs are given in Fig. 4.6 and Fig. 4.7.\nFor Fig. 4.6: (i) y = x (ii) x + y = 0 (iii) y = 2x (iv) 2 + 3y = 7x\nFor Fig. 4.7: (i) y = x + 2 (ii) y = x − 2 (iii) y = −x + 2 (iv) x + 2y = 6"
            },
            {
              "video": "graph of a linear equation in two variables class 9 maths",
              "id": "mt9en4-43-6",
              "no": 6,
              "text": "If the work done by a body on application of a constant force is directly proportional to the distance travelled by the body, express this in the form of an equation in two variables and draw the graph of the same by taking the constant force as 5 units. Also read from the graph the work done when the distance travelled by the body is (i) 2 units (ii) 0 unit."
            },
            {
              "video": "graph of a linear equation in two variables class 9 maths",
              "id": "mt9en4-43-7",
              "no": 7,
              "text": "(i) Yamini and Fatima, two students of Class IX of a school, together contributed Rs 100 towards the Prime Minister’s Relief Fund to help the earthquake victims. Write a linear equation which satisfies this data. (You may take their contributions as Rs x and Rs y.) Draw the graph of the same. (ii) If present ages of son and father are represented by x and y respectively and after 10 years father will be twice as old as his son, write a linear equation of the information and draw the graph. (iii) If the cost of 5 tables exceeds the cost of 8 chairs by Rs 150.00, then by taking the cost of a chair as Rs x and that of a table as Rs y, form a linear equation and draw its graph. (iv) If the numerator of a fraction is increased by 7 and the denominator is decreased by 1, then the fraction becomes 3/2. Taking the numerator as x and the denominator as y, form the linear equation and represent it graphically. (v) The perimeter of a rectangular plot of land is 66 m. Taking its length as x m and breadth as y m, write a linear equation of the information."
            },
            {
              "video": "graph of a linear equation in two variables class 9 maths",
              "id": "mt9en4-43-8",
              "no": 8,
              "text": "In countries like USA and Canada, temperature is measured in Fahrenheit, whereas in countries like India, it is measured in Celsius. Here is a linear equation that converts Celsius to Fahrenheit: F = (9/5)C + 32. (i) Draw the graph of the linear equation above using Celsius for the x-axis and Fahrenheit for the y-axis. (ii) If the temperature is 30°C, what is the temperature in Fahrenheit? (iii) If the temperature is 95°F, what is the temperature in Celsius? (iv) If the temperature is 0°C, what is the temperature in Fahrenheit, and if the temperature is 0°F, what is the temperature in Celsius? (v) Is there a temperature which is numerically the same in both Fahrenheit and Celsius? If yes, find it."
            }
          ]
        },
        {
          "title": "Exercise 4.4",
          "questions": [
            {
              "video": "equations of lines parallel to x axis and y axis class 9",
              "id": "mt9en4-44-1",
              "no": 1,
              "text": "Give the geometric representations of y = 3 as an equation (i) in one variable (ii) in two variables."
            },
            {
              "video": "equations of lines parallel to x axis and y axis class 9",
              "id": "mt9en4-44-2",
              "no": 2,
              "text": "Give the geometric representations of 2x + 9 = 0 as an equation (i) in one variable (ii) in two variables."
            }
          ]
        }
      ]
    },
    {
      "no": 5,
      "title": "Introduction to Euclid's Geometry",
      "kind": "Geometry",
      "context": "Chapter 5: Introduction to Euclid's Geometry (Class 9 Mathematics, SEBA, English medium). This chapter has Exercise 5.1 and Exercise 5.2. Answer in simple English and give a reason from an axiom or postulate for every step. Where a question refers to a figure, the figure is described in square brackets; the textbook figure is the final reference.\nHistory: 'geometry' comes from the Greek geo (earth) and metrein (to measure). It began from the need to measure land (for example redrawing field boundaries after the Nile floods). The Indus Valley Civilisation (about 3000 BC) used geometry (bricks in the ratio length : breadth : thickness = 4 : 2 : 1). In India the Sulbasutras (800 BC to 500 BC) gave rules for constructing altars. Egyptians and Babylonians used geometry for practical purposes; the Greeks stressed reasoning (deductive proofs). Thales gave the first known proof (a circle is bisected by its diameter). Euclid (about 300 BC, Alexandria) collected the known results in his 'Elements', 13 books.\nDefinitions: Euclid began with 23 definitions, for example: a point is that which has no part; a line is breadthless length; the ends of a line are points; a surface is that which has length and breadth only; the edges of a surface are lines. A solid has 3 dimensions, a surface 2, a line 1 and a point 0. Some of the words in these definitions (part, breadth, length) are themselves not defined, so in modern geometry point, line and plane are taken as undefined terms and are explained with physical models.\nAxioms (common notions) are assumptions used throughout mathematics: (1) Things which are equal to the same thing are equal to one another. (2) If equals are added to equals, the wholes are equal. (3) If equals are subtracted from equals, the remainders are equal. (4) Things which coincide with one another are equal to one another. (5) The whole is greater than the part. (6) Things which are double of the same things are equal to one another. (7) Things which are halves of the same things are equal to one another. Only magnitudes of the same kind can be compared or added.\nEuclid's five postulates (assumptions specific to geometry): P1 A straight line may be drawn from any one point to any other point. P2 A terminated line (today a line segment) can be produced indefinitely. P3 A circle can be drawn with any centre and any radius. P4 All right angles are equal to one another. P5 If a straight line falling on two straight lines makes the interior angles on the same side of it taken together less than two right angles, then the two straight lines, if produced indefinitely, meet on that side on which the sum of the angles is less than two right angles. Axiom 5.1: given two distinct points, there is a unique line that passes through them. Today the words axiom and postulate are used in the same sense. A system of axioms is consistent if no statement that contradicts an axiom or an already proved statement can be deduced from it.\nTheorems: statements that are proved using definitions, axioms, postulates and earlier theorems by deductive reasoning. Theorem 5.1: two distinct lines cannot have more than one point in common. Proof by contradiction: if two lines had two common points P and Q, then two different lines would pass through P and Q, which contradicts Axiom 5.1. Example 1: if B lies between A and C then AB + BC = AC, because AC coincides with AB + BC (Axiom 4). Example 2: an equilateral triangle can be drawn on any segment AB by drawing two circles (centre A radius AB, centre B radius BA) meeting at C; AC = AB and BC = AB (radii of the same circle), so AB = BC = AC by Axiom 1.\nEquivalent versions of the fifth postulate: Playfair's axiom: for every line l and every point P not on l there is a unique line m through P parallel to l. Also: two distinct intersecting lines cannot be parallel to the same line. If the sum of the interior angles on one side is exactly 180 degrees, the lines do not meet on that side. All attempts to prove the fifth postulate from the first four failed, but they led to non-Euclidean geometries (for example spherical geometry, where lines are great circles). Euclidean geometry is valid only for figures in a plane. Two lines that are everywhere equidistant follow from the existence of the unique parallel through P (Example 3).\nAnswer key. Ex 5.1: Q1 (i) False. Many (infinitely many) lines can pass through a single point. (ii) False. Only one line passes through two distinct points (Axiom 5.1). (iii) True. By Postulate 2 a terminated line can be produced indefinitely on both sides. (iv) True. Two equal circles coincide when one is placed on the other, so their radii coincide and are equal (Axiom 4). (v) True. AB = PQ and PQ = XY. Things equal to the same thing are equal to one another (Axiom 1), so AB = XY. | Q2 Point, line and plane are the basic undefined terms, so every definition below depends on them. (i) Parallel lines: two lines in the same plane that never meet, however far they are produced. Needs: line, plane, point (to say 'meet'). (ii) Perpendicular lines: two lines that meet and make a right angle (90 degrees) with each other. Needs: line, angle, right angle. (iii) Line segment: the part of a line between two points, including both end points. Needs: point, line. (iv) Radius of a circle: the distance (or segment) from the centre of the circle to any point on the circle. Needs: circle, centre, point, distance. (v) Square: a quadrilateral with four equal sides and four right angles. Needs: quadrilateral, side, angle, right angle, line segment.\nEx 5.1 (continued): Q3 Yes, they contain undefined terms: point, line and 'in between' are not defined. They are consistent because they talk about different situations: (i) says that between two points A and B there is another point C, and (ii) says that outside a given line there is some point. Neither contradicts the other or any of Euclid's postulates. They do not follow directly from Euclid's postulates. (They are, however, supported by Axiom 5.1 and are used by Euclid without saying so.) | Q4 [Figure: A, C, B on a line with C between A and B.] Given AC = BC. Add AC to both sides (Axiom 2): AC + AC = BC + AC. Now BC + AC coincides with AB, so BC + AC = AB (Axiom 4). So 2 AC = AB. Things which are halves of the same thing are equal (Axiom 7), so AC = ½ AB. | Q5 Suppose a segment AB has two different mid-points C and D. Then AC = ½ AB and AD = ½ AB (by Q4). So AC = AD (Axiom 1: things equal to the same thing are equal). But C and D lie on the same line AB at the same distance from A, so they coincide, which contradicts the assumption that they are different. Hence a line segment has one and only one mid-point. | Q6 From the figure AC = AB + BC and BD = BC + CD (Axiom 4). Given AC = BD, so AB + BC = BC + CD. Subtract BC from both sides (Axiom 3): AB = CD. | Q7 Axiom 5 says the whole is greater than the part. It is a universal truth because it is true for every kind of quantity, not only geometry: a whole length is longer than a part of it, a whole number or area is larger than a part of it, a full cake is more than one slice. No one needs a proof to accept it, and it holds in every branch of mathematics and in daily life.\nEx 5.2: Q1 Easier form: if a straight line l falls on two straight lines m and n so that the two interior angles on one side of l add up to less than 180 degrees, then m and n, if extended far enough, will meet on that side of l. An even simpler equivalent (Playfair's axiom): through a point not on a given line, exactly one line can be drawn parallel to the given line. | Q2 Yes. If the line falling on the two lines makes interior angles on one side whose sum is exactly 180 degrees, then the sum is also 180 degrees on the other side, so by the fifth postulate the lines do not meet on either side. Such lines never meet, that is they are parallel. (In Playfair's form it directly says that for a line l and a point P not on l there is a unique parallel line through P.)\nFigures (the redrawn book figure is shown under each of these questions): Ex 5.1 Q1: Fig. 5.9: three separate line segments of the same slope and length: AB, PQ and XY. | Ex 5.1 Q6: Fig. 5.10: four points A, B, C, D in this order on one line. AC runs from A to C and BD runs from B to D, so the two segments overlap in BC.",
      "sections": [
        {
          "title": "Exercise 5.1",
          "questions": [
            {
              "video": "euclid's definitions axioms and postulates class 9 maths",
              "id": "mt9en5-51-1",
              "no": 1,
              "text": "Which of the following statements are true and which are false? Give reasons for your answers. (i) Only one line can pass through a single point. (ii) There are an infinite number of lines which pass through two distinct points. (iii) A terminated line can be produced indefinitely on both the sides. (iv) If two circles are equal, then their radii are equal. (v) In Fig. 5.9, if AB = PQ and PQ = XY, then AB = XY."
            },
            {
              "video": "euclid's definitions axioms and postulates class 9 maths",
              "id": "mt9en5-51-2",
              "no": 2,
              "text": "Give a definition for each of the following terms. Are there other terms that need to be defined first? What are they, and how might you define them? (i) parallel lines (ii) perpendicular lines (iii) line segment (iv) radius of a circle (v) square"
            },
            {
              "video": "euclid's definitions axioms and postulates class 9 maths",
              "id": "mt9en5-51-3",
              "no": 3,
              "text": "Consider two \"postulates\" given below: (i) Given any two distinct points A and B, there exists a third point C which is in between A and B. (ii) There exist at least three points that are not on the same line. Do these postulates contain any undefined terms? Are these postulates consistent? Do they follow from Euclid's postulates? Explain."
            },
            {
              "video": "euclid's definitions axioms and postulates class 9 maths",
              "id": "mt9en5-51-4",
              "no": 4,
              "text": "If a point C lies between two points A and B such that AC = BC, then prove that AC = ½ AB. Explain by drawing the figure."
            },
            {
              "video": "euclid's definitions axioms and postulates class 9 maths",
              "id": "mt9en5-51-5",
              "no": 5,
              "text": "In Question 4, point C is called a mid-point of line segment AB. Prove that every line segment has one and only one mid-point."
            },
            {
              "video": "euclid's definitions axioms and postulates class 9 maths",
              "id": "mt9en5-51-6",
              "no": 6,
              "text": "In Fig. 5.10, if AC = BD, then prove that AB = CD."
            },
            {
              "video": "euclid's definitions axioms and postulates class 9 maths",
              "id": "mt9en5-51-7",
              "no": 7,
              "text": "Why is Axiom 5, in the list of Euclid's axioms, considered a \"universal truth\"? (Note that the question is not about the fifth postulate.)"
            }
          ]
        },
        {
          "title": "Exercise 5.2",
          "questions": [
            {
              "video": "euclid's fifth postulate class 9 maths",
              "id": "mt9en5-52-1",
              "no": 1,
              "text": "How would you rewrite Euclid's fifth postulate so that it would be easier to understand?"
            },
            {
              "video": "euclid's fifth postulate class 9 maths",
              "id": "mt9en5-52-2",
              "no": 2,
              "text": "Does Euclid's fifth postulate imply the existence of parallel lines? Explain."
            }
          ]
        }
      ]
    },
    {
      "no": 6,
      "title": "Lines and Angles",
      "kind": "Geometry",
      "context": "Chapter 6: Lines and Angles (Class 9 Mathematics, SEBA, English medium). Exercises 6.1, 6.2 and 6.3. Answer in simple English, show every step and give the reason in brackets after each step (for example Linear pair axiom, Vertically opposite angles, Alternate interior angles). Where a question refers to a figure, the figure is described in square brackets; the textbook figure is the final reference.\nBasic terms: a line segment has two end points; a ray has one end point; three or more points on one line are collinear. An angle is formed by two rays from one point (the vertex); the rays are its arms. Acute: between 0 and 90 degrees. Right: 90. Obtuse: between 90 and 180. Straight: 180. Reflex: between 180 and 360. Complementary angles add up to 90 degrees; supplementary angles add up to 180 degrees. Adjacent angles have a common vertex, a common arm and non-common arms on different sides of the common arm. A linear pair is two adjacent angles whose non-common arms form a line. Vertically opposite angles are formed when two lines cross (two pairs). The distance between two parallel lines is the length of a common perpendicular.\nLinear Pair Axiom: Axiom 6.1: if a ray stands on a line, the sum of the two adjacent angles formed is 180 degrees. Axiom 6.2 (converse): if the sum of two adjacent angles is 180 degrees, their non-common arms form a line. Theorem 6.1: if two lines intersect, the vertically opposite angles are equal. Proof idea: ray OA stands on line CD, so angle AOC + angle AOD = 180; ray OD stands on line AB, so angle AOD + angle BOD = 180; so angle AOC = angle BOD. Around a point the angles add up to 360 degrees.\nParallel lines and a transversal: a transversal is a line that cuts two or more lines at distinct points. Pairs of angles: corresponding angles, alternate interior angles, alternate exterior angles, and interior angles on the same side of the transversal (co-interior or allied angles). Axiom 6.3: if a transversal cuts two parallel lines, each pair of corresponding angles is equal. Axiom 6.4 (converse): if a pair of corresponding angles is equal, the lines are parallel. Theorem 6.2: for parallel lines, each pair of alternate interior angles is equal. Theorem 6.3: if a pair of alternate interior angles is equal, the lines are parallel. Theorem 6.4: for parallel lines, interior angles on the same side of the transversal are supplementary. Theorem 6.5: if interior angles on the same side are supplementary, the lines are parallel. Theorem 6.6: lines parallel to the same line are parallel to each other. Tip: when no transversal helps, draw a helper line through a point parallel to a given line.\nTriangles: Theorem 6.7 (angle sum property): the sum of the three angles of a triangle is 180 degrees (proof: draw a line through one vertex parallel to the opposite side and use alternate angles). Theorem 6.8: if a side of a triangle is produced, the exterior angle equals the sum of the two interior opposite angles, so an exterior angle is greater than either interior opposite angle. If a triangle has angle bisectors, each bisected angle is half of the original angle.\nAnswer key. Ex 6.1: Q1 Angle AOC = angle BOD = 40 degrees (vertically opposite angles). Given angle AOC + angle BOE = 70 degrees, so angle BOE = 70 - 40 = 30 degrees. Angles on the line AB at O: angle AOC + angle COE + angle BOE = 180 degrees, so angle COE = 180 - 40 - 30 = 110 degrees. Reflex angle COE = 360 - 110 = 250 degrees. | Q2 Angle POY = 90 degrees, so a + b = 90 degrees. With a : b = 2 : 3, a = 2/5 x 90 = 36 degrees and b = 3/5 x 90 = 54 degrees. Lines XY and MN meet at O, and angle XOM + angle XON = 180 degrees (linear pair, MON is a line), so b + c = 180 degrees and c = 180 - 54 = 126 degrees. | Q3 SQR is a line, so angle PQS + angle PQR = 180 degrees (linear pair). QRT is a line, so angle PRT + angle PRQ = 180 degrees (linear pair). Since angle PQR = angle PRQ (given), angle PQS = 180 - angle PQR = 180 - angle PRQ = angle PRT. | Q4 The angles around O add up to 360 degrees, so x + y + z + w = 360 degrees. Given x + y = w + z, so 2(x + y) = 360 degrees and x + y = 180 degrees. Now x = angle BOC and y = angle COA are adjacent angles with common arm OC and their sum is 180 degrees. By the converse of the linear pair axiom (Axiom 6.2), the non-common arms OA and OB form a line, so AOB is a line. | Q5 Since OR is perpendicular to PQ, angle POR = angle ROQ = 90 degrees. Angle QOS = angle QOR + angle ROS = 90 + angle ROS. Angle POS = angle POR - angle ROS = 90 - angle ROS. Subtracting, angle QOS - angle POS = 2 angle ROS. So angle ROS = 1/2 (angle QOS - angle POS). | Q6 Draw line XYP with Y between X and P and mark Z off the line so that angle XYZ = 64 degrees. Angle ZYP = 180 - 64 = 116 degrees (linear pair). YQ bisects angle ZYP, so angle ZYQ = angle QYP = 58 degrees. Angle XYQ = angle XYZ + angle ZYQ = 64 + 58 = 122 degrees. Reflex angle QYP = 360 - 58 = 302 degrees.\nEx 6.2: Q1 x + 50 = 180 degrees (linear pair), so x = 130 degrees. y = 130 degrees (vertically opposite to the 130 degree angle). So x = y = 130 degrees. These are alternate interior angles formed by the transversal with AB and CD and they are equal, so AB is parallel to CD (converse of the alternate angles theorem). | Q2 AB is parallel to CD and CD is parallel to EF. Angles y and z are interior angles on the same side of the transversal for the parallel lines CD and EF (y is vertically opposite to the angle below CD), so y + z = 180 degrees. With y : z = 3 : 7, y = 3/10 x 180 = 54 degrees and z = 126 degrees. For parallel lines AB and CD, x + y = 180 degrees (interior angles on the same side), so x = 180 - 54 = 126 degrees. | Q3 AB is parallel to CD and GE is a transversal, so angle AGE = angle GED = 126 degrees (alternate interior angles). Angle GEF = angle GED - angle FED = 126 - 90 = 36 degrees (EF is perpendicular to CD). Since EF is perpendicular to CD and AB is parallel to CD, angle GFE = 90 degrees. In triangle GFE, angle FGE = 180 - 90 - 36 = 54 degrees. (Check: angle FGE = 180 - angle AGE = 54 degrees by linear pair.) | Q4 Draw a line RX through R parallel to ST. Then RX is parallel to PQ too (lines parallel to the same line). Take X on the left of R. Angle PQR + angle QRX = 180 degrees (interior angles on the same side, PQ parallel to RX), so angle QRX = 180 - 110 = 70 degrees. Take Y on the right of R. Angle RST + angle SRY = 180 degrees (RY parallel to ST), so angle SRY = 180 - 130 = 50 degrees. X, R, Y lie on a line, so angle QRS = 180 - 70 - 50 = 60 degrees. | Q5 AB is parallel to CD and PQ is a transversal, so x = angle APQ = 50 degrees (alternate interior angles). Angle PRD is the exterior angle of triangle PQR at R, so angle PRD = x + y, so 127 = 50 + y and y = 77 degrees. | Q6 Draw BE perpendicular to PQ and CF perpendicular to RS. Since PQ is parallel to RS, BE is parallel to CF. Angle of incidence = angle of reflection (law of reflection), so angle ABE = angle EBC and angle BCF = angle FCD. BE parallel to CF with transversal BC gives angle EBC = angle BCF (alternate interior angles). Therefore angle ABC = 2 angle EBC = 2 angle BCF = angle BCD. Angles ABC and BCD are alternate interior angles for lines AB and CD with transversal BC, and they are equal, so AB is parallel to CD.\nEx 6.3: Q1 QR is produced to T so angle PQT = 110 degrees and angle PQR = 180 - 110 = 70 degrees (linear pair). Angle SPR = 135 degrees is the exterior angle of triangle PQR at P, so angle SPR = angle PQR + angle PRQ. Hence 135 = 70 + angle PRQ and angle PRQ = 65 degrees. | Q2 In triangle XYZ, angle XZY = 180 - 62 - 54 = 64 degrees. ZO bisects angle XZY, so angle OZY = 32 degrees. YO bisects angle XYZ, so angle OYZ = 27 degrees. In triangle YOZ, angle YOZ = 180 - 27 - 32 = 121 degrees. | Q3 AB is parallel to DE and AE is a transversal, so angle AED = angle BAC = 35 degrees (alternate interior angles). In triangle CDE, angle DCE = 180 - 53 - 35 = 92 degrees. | Q4 In triangle PRT, angle PTR = 180 - 40 - 95 = 45 degrees. Angle QTS = angle PTR = 45 degrees (vertically opposite angles). In triangle TSQ, angle SQT = 180 - 45 - 75 = 60 degrees. | Q5 PQ is parallel to SR and QR is a transversal, so angle PQR + angle QRS = 180 degrees. Also angle QRS + angle QRT = 180 degrees (linear pair). So angle PQR = angle QRT = 65 degrees. Then x = angle PQS = angle PQR - angle SQR = 65 - 28 = 37 degrees. In triangle PQS, angle P = 90 degrees, so y = angle PSQ = 180 - 90 - 37 = 53 degrees. | Q6 Let angle PQR = 2a and angle PRS = 2b (QT and RT are bisectors, so angle TQR = a and angle TRS = b). Angle PRS is the exterior angle of triangle PQR, so 2b = angle QPR + 2a, which gives angle QPR = 2b - 2a. In triangle TQR, the exterior angle TRS = angle TQR + angle QTR, so b = a + angle QTR and angle QTR = b - a. Therefore angle QTR = 1/2 (2b - 2a) = 1/2 angle QPR.\nFigures (the redrawn book figure is shown under each of these questions): Ex 6.1 Q1: Fig. 6.13: line AB is horizontal with A on the left and B on the right. Line CD crosses it at O with C above-left and D below-right. Ray OE lies above OB on the right side. | Ex 6.1 Q2: Fig. 6.14: line XY is horizontal. OP is perpendicular to XY pointing up. Line MN crosses XY at O with M above-left and N below-right. a = ∠POM, b = ∠MOX, c = ∠XON. | Ex 6.1 Q3: Fig. 6.15: triangle PQR with base QR. The points S, Q, R, T lie on one line in this order. The angles ∠PQR and ∠PRQ are marked equal. | Ex 6.1 Q4: Fig. 6.16: four rays OA, OB, OC and OD from the point O. x = ∠BOC, y = ∠COA, z = ∠AOD and w = ∠DOB. Together they make a full turn around O. | Ex 6.1 Q5: Fig. 6.17: line POQ is horizontal with P on the left and Q on the right. OR is perpendicular to it pointing up. OS lies between OP and OR. | Ex 6.2 Q1: Fig. 6.28: a transversal cuts AB (top) and CD (bottom). At AB, the angle above AB on the left of the transversal is 50° and x is the angle below AB on the left of the transversal. At CD, the angle below CD on the left of the transversal is 130° and y is the angle above CD on the right of the transversal. | Ex 6.2 Q2: Fig. 6.29: a transversal crosses three parallel lines AB, CD and EF (top to bottom). x is the angle below AB on the left of the transversal. y is the angle above CD on the left of the transversal. z is the angle above EF on the right of the transversal. | Ex 6.2 Q3: Fig. 6.30: AB (top) and CD (bottom) are parallel. E is a point on CD. EF is perpendicular to CD and meets AB at F. G is a point on AB to the left of F, and GE is joined. A is to the left of G, and D is to the right of E. | Ex 6.2 Q4: Fig. 6.31: PQ is a line on the left and ST a parallel line on the right, a little higher. R is a point below them. RQ goes up-left to Q and RS goes up-right to S. ∠PQR = 110° is marked at Q on the left of QR and ∠RST = 130° at S on the right of SR, with P to the left of Q and T to the right of S. | Ex 6.2 Q5: Fig. 6.32: AB (top) and CD (bottom) are parallel. P is on AB. Q and R are on CD with Q on the left of R, and PQ and PR are joined. ∠APQ = 50° at P on the left of PQ. y = ∠QPR, x = ∠PQR, and ∠PRD = 127° at R on the right of PR. | Ex 6.2 Q6: Fig. 6.33: PQ is the top mirror and RS the bottom mirror, parallel to each other. Ray AB comes from the lower left to B on PQ, goes down to C on RS and then goes up to D. | Ex 6.3 Q1: Fig. 6.39: triangle PQR with base QR. QP is produced beyond P to S, and RQ is produced beyond Q to T. | Ex 6.3 Q2: Fig. 6.40: triangle XYZ with X at the top. YO and ZO are drawn inside the triangle and meet at O. | Ex 6.3 Q3: Fig. 6.41: AB (top) is parallel to DE (bottom). A, C and E lie on one straight line. D is joined to C. ∠BAC = 35° is at A and ∠CDE = 53° is at D. | Ex 6.3 Q4: Fig. 6.42: R, T, S lie on one horizontal line with T in the middle. P is above and Q is below, and P, T, Q lie on one line. Triangles PRT and TSQ are formed. | Ex 6.3 Q5: Fig. 6.43: PQ is the top side and PS the left side, at a right angle at P. S, R, T lie on one line at the bottom, parallel to PQ, with T beyond R. QS and QR are joined. x = ∠PQS, y = ∠PSQ, ∠SQR = 28° and ∠QRT = 65°. | Ex 6.3 Q6: Fig. 6.44: triangle PQR with QR produced to S. The bisector of ∠PQR and the bisector of ∠PRS meet at T above the line.",
      "sections": [
        {
          "title": "Exercise 6.1",
          "questions": [
            {
              "video": "linear pair axiom and vertically opposite angles class 9 maths",
              "id": "mt9en6-61-1",
              "no": 1,
              "text": "In Fig. 6.13, lines AB and CD intersect at O. If ∠AOC + ∠BOE = 70° and ∠BOD = 40°, find ∠BOE and reflex ∠COE."
            },
            {
              "video": "linear pair axiom and vertically opposite angles class 9 maths",
              "id": "mt9en6-61-2",
              "no": 2,
              "text": "In Fig. 6.14, lines XY and MN intersect at O. If ∠POY = 90° and a : b = 2 : 3, find c."
            },
            {
              "video": "linear pair axiom and vertically opposite angles class 9 maths",
              "id": "mt9en6-61-3",
              "no": 3,
              "text": "In Fig. 6.15, ∠PQR = ∠PRQ, then prove that ∠PQS = ∠PRT."
            },
            {
              "video": "linear pair axiom and vertically opposite angles class 9 maths",
              "id": "mt9en6-61-4",
              "no": 4,
              "text": "In Fig. 6.16, if x + y = w + z, then prove that AOB is a line."
            },
            {
              "video": "linear pair axiom and vertically opposite angles class 9 maths",
              "id": "mt9en6-61-5",
              "no": 5,
              "text": "In Fig. 6.17, POQ is a line. Ray OR is perpendicular to line PQ. OS is another ray lying between rays OP and OR. Prove that ∠ROS = ½ (∠QOS − ∠POS)."
            },
            {
              "video": "linear pair axiom and vertically opposite angles class 9 maths",
              "id": "mt9en6-61-6",
              "no": 6,
              "text": "It is given that ∠XYZ = 64° and XY is produced to point P. Draw a figure from the given information. If ray YQ bisects ∠ZYP, find ∠XYQ and reflex ∠QYP."
            }
          ]
        },
        {
          "title": "Exercise 6.2",
          "questions": [
            {
              "video": "parallel lines and a transversal class 9 maths",
              "id": "mt9en6-62-1",
              "no": 1,
              "text": "In Fig. 6.28, find the values of x and y and then show that AB ∥ CD."
            },
            {
              "video": "parallel lines and a transversal class 9 maths",
              "id": "mt9en6-62-2",
              "no": 2,
              "text": "In Fig. 6.29, if AB ∥ CD, CD ∥ EF and y : z = 3 : 7, find x."
            },
            {
              "video": "parallel lines and a transversal class 9 maths",
              "id": "mt9en6-62-3",
              "no": 3,
              "text": "In Fig. 6.30, if AB ∥ CD, EF ⊥ CD and ∠GED = 126°, find ∠AGE, ∠GEF and ∠FGE."
            },
            {
              "video": "parallel lines and a transversal class 9 maths",
              "id": "mt9en6-62-4",
              "no": 4,
              "text": "In Fig. 6.31, if PQ ∥ ST, ∠PQR = 110° and ∠RST = 130°, find ∠QRS. [Hint: Draw a line parallel to ST through point R.]"
            },
            {
              "video": "parallel lines and a transversal class 9 maths",
              "id": "mt9en6-62-5",
              "no": 5,
              "text": "In Fig. 6.32, if AB ∥ CD, ∠APQ = 50° and ∠PRD = 127°, find x and y."
            },
            {
              "video": "parallel lines and a transversal class 9 maths",
              "id": "mt9en6-62-6",
              "no": 6,
              "text": "In Fig. 6.33, PQ and RS are two mirrors placed parallel to each other. An incident ray AB strikes the mirror PQ at B, the reflected ray moves along the path BC and strikes the mirror RS at C and again reflects back along CD. Prove that AB ∥ CD."
            }
          ]
        },
        {
          "title": "Exercise 6.3",
          "questions": [
            {
              "video": "angle sum property of a triangle class 9 maths",
              "id": "mt9en6-63-1",
              "no": 1,
              "text": "In Fig. 6.39, sides QP and RQ of ∆PQR are produced to points S and T respectively. If ∠SPR = 135° and ∠PQT = 110°, find ∠PRQ."
            },
            {
              "video": "angle sum property of a triangle class 9 maths",
              "id": "mt9en6-63-2",
              "no": 2,
              "text": "In Fig. 6.40, ∠X = 62°, ∠XYZ = 54°. If YO and ZO are the bisectors of ∠XYZ and ∠XZY respectively of ∆XYZ, find ∠OZY and ∠YOZ."
            },
            {
              "video": "angle sum property of a triangle class 9 maths",
              "id": "mt9en6-63-3",
              "no": 3,
              "text": "In Fig. 6.41, if AB ∥ DE, ∠BAC = 35° and ∠CDE = 53°, find ∠DCE."
            },
            {
              "video": "angle sum property of a triangle class 9 maths",
              "id": "mt9en6-63-4",
              "no": 4,
              "text": "In Fig. 6.42, if lines PQ and RS intersect at point T, such that ∠PRT = 40°, ∠RPT = 95° and ∠TSQ = 75°, find ∠SQT."
            },
            {
              "video": "angle sum property of a triangle class 9 maths",
              "id": "mt9en6-63-5",
              "no": 5,
              "text": "In Fig. 6.43, if PQ ⊥ PS, PQ ∥ SR, ∠SQR = 28° and ∠QRT = 65°, then find the values of x and y."
            },
            {
              "video": "angle sum property of a triangle class 9 maths",
              "id": "mt9en6-63-6",
              "no": 6,
              "text": "In Fig. 6.44, the side QR of ∆PQR is produced to a point S. If the bisectors of ∠PQR and ∠PRS meet at point T, then prove that ∠QTR = ½ ∠QPR."
            }
          ]
        }
      ]
    },
    {
      "no": 7,
      "title": "Triangles",
      "kind": "Geometry",
      "context": "Chapter 7: Triangles (Class 9 Mathematics, SEBA, English medium; NCERT chapter 7). Exercises 7.1 to 7.4 and the optional Exercise 7.5 (the book says 7.5 is not from the examination point of view). These are proof questions on congruence of triangles, isosceles triangles and inequalities in a triangle. Answer with Given / To prove / Proof in numbered steps, and write the reason in brackets after each step (for example \"(SAS)\", \"(CPCT)\", \"(common)\"). Where a question refers to a figure, the figure is described in square brackets; the textbook figure is the final reference.\nFacts used. Congruence rules: SAS (two sides and the included angle), ASA (two angles and the included side), AAS (two angles and any side), SSS (three sides), RHS (right angle, hypotenuse and one side). CPCT = corresponding parts of congruent triangles are equal. Theorem 7.2: angles opposite to equal sides of a triangle are equal; Theorem 7.3: the sides opposite to equal angles of a triangle are equal (converse). Each angle of an equilateral triangle is 60°. Theorem 7.6: if two sides of a triangle are unequal, the angle opposite the longer side is larger; Theorem 7.7: in any triangle the side opposite the larger angle is longer. Theorem 7.8: the sum of any two sides of a triangle is greater than the third side. Angle sum of a triangle is 180°; an exterior angle equals the sum of the two interior opposite angles; vertically opposite angles are equal; alternate angles on parallel lines are equal. A point on the angle bisector is equidistant from the arms of the angle; a point on the perpendicular bisector of a segment is equidistant from its ends.\nAnswer key, Ex 7.1: Q1 In ΔABC and ΔABD: AC = AD (given), ∠CAB = ∠DAB (AB bisects ∠A), AB = AB (common). So ΔABC ≅ ΔABD (SAS). BC = BD (CPCT). | Q2 (i) In ΔABD and ΔBAC: AD = BC (given), ∠DAB = ∠CBA (given), AB = BA (common). So ΔABD ≅ ΔBAC (SAS). (ii) BD = AC (CPCT). (iii) ∠ABD = ∠BAC (CPCT). | Q3 Let AB and CD meet at O. In ΔBOC and ΔAOD: ∠OBC = ∠OAD = 90° (given), ∠BOC = ∠AOD (vertically opposite angles), BC = AD (given). So ΔBOC ≅ ΔAOD (AAS) and OB = OA (CPCT). So O is the mid-point of AB, that is CD bisects AB. | Q4 In ΔABC and ΔCDA: AC = CA (common). Since p ∥ q with transversal AC, ∠BAC = ∠DCA (alternate angles). Since l ∥ m with transversal AC, ∠BCA = ∠DAC (alternate angles). So ΔABC ≅ ΔCDA (ASA). | Q5 (i) In ΔAPB and ΔAQB: ∠APB = ∠AQB = 90° (given), ∠PAB = ∠QAB (l bisects ∠A), AB = AB (common). So ΔAPB ≅ ΔAQB (AAS). (ii) BP = BQ (CPCT), that is B is equidistant from the arms of ∠A.\nQ6 ∠BAD = ∠EAC. Adding ∠DAC to both sides: ∠BAD + ∠DAC = ∠EAC + ∠DAC, that is ∠BAC = ∠DAE. In ΔABC and ΔADE: AB = AD (given), ∠BAC = ∠DAE (shown), AC = AE (given). So ΔABC ≅ ΔADE (SAS) and BC = DE (CPCT). | Q7 P is the mid-point of AB, so AP = BP. ∠EPA = ∠DPB; adding ∠EPD to both sides: ∠EPA + ∠EPD = ∠DPB + ∠EPD, that is ∠DPA = ∠EPB. (i) In ΔDAP and ΔEBP: ∠DAP = ∠EBP (given ∠BAD = ∠ABE), AP = BP, ∠DPA = ∠EPB. So ΔDAP ≅ ΔEBP (ASA). (ii) AD = BE (CPCT). | Q8 (i) In ΔAMC and ΔBMD: AM = BM (M is the mid-point of AB), ∠AMC = ∠BMD (vertically opposite angles), CM = DM (given). So ΔAMC ≅ ΔBMD (SAS). (ii) ∠ACM = ∠BDM (CPCT); these are alternate angles for lines AC and BD with transversal CD, so AC ∥ BD. With transversal BC: ∠DBC + ∠ACB = 180° (co-interior angles); ∠ACB = 90°, so ∠DBC = 90°. (iii) In ΔDBC and ΔACB: DB = AC (CPCT from (i)), ∠DBC = ∠ACB = 90°, BC = CB (common). So ΔDBC ≅ ΔACB (SAS). (iv) DC = AB (CPCT from (iii)). Since M is the mid-point of CD (CM = DM), CM = ½ DC = ½ AB.\nEx 7.2: Q1 AB = AC, so ∠B = ∠C (angles opposite equal sides). OB and OC bisect ∠B and ∠C, so ∠OBC = ½∠B = ½∠C = ∠OCB. (i) In ΔOBC, ∠OBC = ∠OCB, so OB = OC (sides opposite equal angles). (ii) In ΔABO and ΔACO: AB = AC (given), BO = CO (shown), AO = AO (common). So ΔABO ≅ ΔACO (SSS) and ∠BAO = ∠CAO (CPCT), that is AO bisects ∠A. | Q2 In ΔADB and ΔADC: BD = CD (D is the mid-point of BC), ∠ADB = ∠ADC = 90° (AD ⊥ BC), AD = AD (common). So ΔADB ≅ ΔADC (SAS) and AB = AC (CPCT). So ΔABC is isosceles. | Q3 AB = AC so ∠B = ∠C. In ΔBEC and ΔCFB: ∠BEC = ∠CFB = 90°, ∠C = ∠B, BC = CB (common). So ΔBEC ≅ ΔCFB (AAS) and BE = CF (CPCT). | Q4 (i) In ΔABE and ΔACF: ∠AEB = ∠AFC = 90°, ∠A = ∠A (common), BE = CF (given). So ΔABE ≅ ΔACF (AAS). (ii) AB = AC (CPCT), so ΔABC is isosceles.\nQ5 ABC and DBC are isosceles with AB = AC and DB = DC. In ΔABC, AB = AC so ∠ABC = ∠ACB. In ΔDBC, DB = DC so ∠DBC = ∠DCB. Adding: ∠ABC + ∠DBC = ∠ACB + ∠DCB, that is ∠ABD = ∠ACD. | Q6 AB = AC and AD = AB, so AD = AC. In ΔABC, ∠ABC = ∠ACB = x (AB = AC). In ΔACD, AC = AD so ∠ACD = ∠ADC = y. Then ∠BCD = ∠BCA + ∠ACD = x + y. In ΔBCD: ∠CBD + ∠BCD + ∠CDB = 180°, that is x + (x + y) + y = 180°, so 2(x + y) = 180° and x + y = 90°. So ∠BCD = 90°. | Q7 AB = AC so ∠B = ∠C. ∠A + ∠B + ∠C = 180°, so 90° + 2∠B = 180°, ∠B = 45°. So ∠B = ∠C = 45°. | Q8 In an equilateral triangle ABC: AB = BC gives ∠C = ∠A, and BC = CA gives ∠A = ∠B. So ∠A = ∠B = ∠C, and ∠A + ∠B + ∠C = 180° gives 3∠A = 180°, so each angle is 60°.\nEx 7.3: Q1 (i) In ΔABD and ΔACD: AB = AC (ΔABC is isosceles), DB = DC (ΔDBC is isosceles), AD = AD (common). So ΔABD ≅ ΔACD (SSS). (ii) ∠BAD = ∠CAD (CPCT), that is ∠BAP = ∠CAP. In ΔABP and ΔACP: AB = AC, ∠BAP = ∠CAP, AP = AP. So ΔABP ≅ ΔACP (SAS). (iii) From (i) ∠BAD = ∠CAD, so AP bisects ∠A. In ΔBDP and ΔCDP: BD = CD, BP = CP (from (ii) CPCT), DP = DP (common). So ΔBDP ≅ ΔCDP (SSS), ∠BDP = ∠CDP, so AP bisects ∠D. (iv) From (ii) BP = CP and ∠APB = ∠APC (CPCT); these form a linear pair, so each is 90°. So AP ⊥ BC and P is the mid-point of BC, that is AP is the perpendicular bisector of BC. | Q2 (i) In right triangles ADB and ADC: AB = AC (hypotenuses, given), AD = AD (common), ∠ADB = ∠ADC = 90°. So ΔADB ≅ ΔADC (RHS) and BD = CD (CPCT): AD bisects BC. (ii) ∠BAD = ∠CAD (CPCT): AD bisects ∠A.\nQ3 (i) BM = ½BC and QN = ½QR; BC = QR so BM = QN. In ΔABM and ΔPQN: AB = PQ (given), BM = QN (shown), AM = PN (given medians). So ΔABM ≅ ΔPQN (SSS). (ii) ∠B = ∠Q (CPCT). In ΔABC and ΔPQR: AB = PQ, ∠B = ∠Q, BC = QR (given). So ΔABC ≅ ΔPQR (SAS). | Q4 In right triangles BEC and CFB: ∠BEC = ∠CFB = 90°, hypotenuse BC = CB (common), BE = CF (given). So ΔBEC ≅ ΔCFB (RHS) and ∠BCE = ∠CBF (CPCT), that is ∠C = ∠B. So AB = AC (sides opposite equal angles) and ΔABC is isosceles. | Q5 In right triangles APB and APC: ∠APB = ∠APC = 90°, AB = AC (given), AP = AP (common). So ΔAPB ≅ ΔAPC (RHS) and ∠B = ∠C (CPCT).\nEx 7.4: Q1 Let ∠B = 90° in ΔABC. The other two angles sum to 90°, so ∠A and ∠C are acute (each less than 90°), and ∠B is the largest angle. The side opposite the largest angle is the longest, so AC (the hypotenuse, opposite ∠B) is the longest side. | Q2 ∠PBC < ∠QCB. ∠ABC = 180° − ∠PBC and ∠ACB = 180° − ∠QCB (linear pairs), so ∠ABC > ∠ACB. The side opposite the larger angle is longer, so AC > AB (AC is opposite ∠ABC). | Q3 In ΔAOB, ∠B < ∠A, so OA < OB (side opposite the smaller angle is smaller). In ΔCOD, ∠C < ∠D, so OD < OC. Adding: OA + OD < OB + OC, that is AD < BC. | Q4 Join AC. In ΔABC, AB is the smallest side, so BC > AB and ∠BAC > ∠BCA (1). In ΔADC, CD is the longest side, so CD > AD and ∠DAC > ∠DCA (2). Adding (1) and (2): ∠BAC + ∠DAC > ∠BCA + ∠DCA, that is ∠A > ∠C. Now join BD. In ΔABD, AD > AB so ∠ABD > ∠ADB (3). In ΔBCD, CD > BC so ∠CBD > ∠CDB (4). Adding (3) and (4): ∠B > ∠D. | Q5 PR > PQ so ∠PQR > ∠PRQ (angle opposite the longer side). ∠QPS = ∠RPS (PS bisects ∠QPR). ∠PSR is an exterior angle of ΔPQS, so ∠PSR = ∠PQS + ∠QPS = ∠PQR + ∠QPS. ∠PSQ is an exterior angle of ΔPSR, so ∠PSQ = ∠PRS + ∠RPS = ∠PRQ + ∠RPS. Since ∠PQR > ∠PRQ and ∠QPS = ∠RPS, we get ∠PSR > ∠PSQ. | Q6 Let PM be the perpendicular from P to the line l and PN any other line segment from P to l (N a different point on l). In ΔPMN, ∠M = 90°, so ∠N is acute, that is ∠N < ∠M. The side opposite the smaller angle is shorter: PM < PN. So the perpendicular is the shortest.\nEx 7.5 (Optional): Q1 Draw the perpendicular bisectors of two sides, say AB and BC. They meet at a point O inside the triangle (for an acute triangle). A point on the perpendicular bisector of AB satisfies OA = OB and one on the bisector of BC satisfies OB = OC, so OA = OB = OC. O is the circumcentre. (For a right triangle it is the mid-point of the hypotenuse; for an obtuse triangle it lies outside, so it cannot be inside.) | Q2 Draw the bisectors of any two angles of the triangle, say ∠A and ∠B; they meet at a point I inside the triangle. A point on the bisector of an angle is equidistant from the arms, so I is equidistant from AB and AC and also from AB and BC, hence from all three sides. I is the incentre. | Q3 The parlour should be equidistant from A, B and C, so it should be at the circumcentre of ΔABC: join AB and BC, draw their perpendicular bisectors, and their point of intersection is the place for the ice-cream parlour. | Q4 (i) The regular hexagon of side 5 cm is made of 6 equilateral triangles of side 5 cm. A triangle of side 5 cm contains 5² = 25 triangles of side 1 cm, so the hexagon has 6 × 25 = 150 triangles. (ii) The star is the hexagon plus 6 equilateral triangles of side 5 cm on its sides, so it has 150 + 6 × 25 = 300 triangles of side 1 cm. The star has more (300 against 150).\nFigures (the redrawn book figure is shown under each of these questions): Ex 7.1 Q1: Fig. 7.16: quadrilateral ACBD with the diagonal AB; AC = AD are marked equal and the angle at A is shown bisected by AB. | Ex 7.1 Q2: Fig. 7.17: quadrilateral ABCD with diagonals BD and AC; AD and BC are marked equal; ∠DAB and ∠CBA are marked equal. | Ex 7.1 Q3: Fig. 7.18: segment AB drawn vertically with BC and AD perpendicular to it on opposite sides; CD crosses AB at O. | Ex 7.1 Q4: Fig. 7.19: horizontal parallel lines l and m, and slanting parallel lines p and q forming the parallelogram ABCD; the diagonal AC is drawn. | Ex 7.1 Q5: Fig. 7.20: angle A with arms AP and AQ; the bisector l passes through B; BP and BQ are perpendiculars to the two arms. | Ex 7.1 Q6: Fig. 7.21: points B, D, C on a line; A above it; E on the right; AB = AD and AC = AE are marked and the angle at A between AB and AD is marked. | Ex 7.1 Q7: Fig. 7.22: segment AB with mid-point P; D and E above it; AD, BE, PD and PE are drawn. | Ex 7.1 Q8: Fig. 7.23: right triangle ABC with the right angle at C; AB and CD cross at M; D is joined to B. | Ex 7.2 Q2: Fig. 7.30: triangle ABC with D on BC and AD perpendicular to BC. | Ex 7.2 Q3: Fig. 7.31: isosceles triangle ABC with AB = AC; BE ⊥ AC and CF ⊥ AB. | Ex 7.2 Q4: Fig. 7.32: triangle ABC with the altitudes BE (on AC) and CF (on AB). | Ex 7.2 Q5: Fig. 7.33: A above BC and D below BC; AB = AC and DB = DC are marked. | Ex 7.2 Q6: Fig. 7.34: triangle ABC; BA is extended to D so that A is the mid-point of BD; DC is joined. | Ex 7.3 Q1: Fig. 7.39: A and D above BC with AB = AC and DB = DC marked; AD extended meets BC at P. | Ex 7.3 Q3: Fig. 7.40: triangles ABC and PQR drawn side by side with medians AM and PN; AB = PQ, BC = QR and AM = PN are marked. | Ex 7.4 Q2: Fig. 7.48: triangle ABC with AB extended to P beyond B and AC extended to Q beyond C. | Ex 7.4 Q3: Fig. 7.49: segments BC and AD cross at O; AB and DC are the vertical sides; the angles at B, A, D and C are marked. | Ex 7.4 Q4: Fig. 7.50: a quadrilateral ABCD. | Ex 7.4 Q5: Fig. 7.51: triangle PQR with S on QR; PS (dashed) bisects ∠QPR. | Ex 7.5 (Optional) Q3: Fig. 7.52: three points A, B and C marked in a park. | Ex 7.5 (Optional) Q4: Fig. 7.53: (i) a regular hexagon with every side 5 cm; (ii) a six-pointed star made of two equilateral triangles; every side of the star marked 5 cm.",
      "sections": [
        {
          "title": "Exercise 7.1",
          "questions": [
            {
              "video": "congruence of triangles SAS ASA class 9 maths",
              "id": "mt9en7-71-1",
              "no": 1,
              "text": "In quadrilateral ACBD, AC = AD and AB bisects ∠A (see Fig. 7.16). Show that ΔABC ≅ ΔABD. What can you say about BC and BD?"
            },
            {
              "video": "congruence of triangles SAS ASA class 9 maths",
              "id": "mt9en7-71-2",
              "no": 2,
              "text": "ABCD is a quadrilateral in which AD = BC and ∠DAB = ∠CBA (see Fig. 7.17). Prove that (i) ΔABD ≅ ΔBAC (ii) BD = AC (iii) ∠ABD = ∠BAC."
            },
            {
              "video": "congruence of triangles SAS ASA class 9 maths",
              "id": "mt9en7-71-3",
              "no": 3,
              "text": "AD and BC are equal perpendiculars to a line segment AB (see Fig. 7.18). Show that CD bisects AB."
            },
            {
              "video": "congruence of triangles SAS ASA class 9 maths",
              "id": "mt9en7-71-4",
              "no": 4,
              "text": "l and m are two parallel lines intersected by another pair of parallel lines p and q (see Fig. 7.19). Show that ΔABC ≅ ΔCDA."
            },
            {
              "video": "congruence of triangles SAS ASA class 9 maths",
              "id": "mt9en7-71-5",
              "no": 5,
              "text": "Line l is the bisector of an angle ∠A and B is any point on l. BP and BQ are perpendiculars from B to the arms of ∠A (see Fig. 7.20). Show that: (i) ΔAPB ≅ ΔAQB (ii) BP = BQ or B is equidistant from the arms of ∠A."
            },
            {
              "video": "congruence of triangles SAS ASA class 9 maths",
              "id": "mt9en7-71-6",
              "no": 6,
              "text": "In Fig. 7.21, AC = AE, AB = AD and ∠BAD = ∠EAC. Show that BC = DE."
            },
            {
              "video": "congruence of triangles SAS ASA class 9 maths",
              "id": "mt9en7-71-7",
              "no": 7,
              "text": "AB is a line segment and P is its mid-point. D and E are points on the same side of AB such that ∠BAD = ∠ABE and ∠EPA = ∠DPB (see Fig. 7.22). Show that (i) ΔDAP ≅ ΔEBP (ii) AD = BE."
            },
            {
              "video": "congruence of triangles SAS ASA class 9 maths",
              "id": "mt9en7-71-8",
              "no": 8,
              "text": "In right triangle ABC, right angled at C, M is the mid-point of hypotenuse AB. C is joined to M and produced to a point D such that DM = CM. Point D is joined to point B (see Fig. 7.23). Show that: (i) ΔAMC ≅ ΔBMD (ii) ∠DBC is a right angle. (iii) ΔDBC ≅ ΔACB (iv) CM = ½ AB"
            }
          ]
        },
        {
          "title": "Exercise 7.2",
          "questions": [
            {
              "video": "isosceles triangle properties class 9 maths",
              "id": "mt9en7-72-1",
              "no": 1,
              "text": "In an isosceles triangle ABC, with AB = AC, the bisectors of ∠B and ∠C intersect each other at O. Join A to O. Show that: (i) OB = OC (ii) AO bisects ∠A"
            },
            {
              "video": "isosceles triangle properties class 9 maths",
              "id": "mt9en7-72-2",
              "no": 2,
              "text": "In ΔABC, AD is the perpendicular bisector of BC (see Fig. 7.30). Show that ΔABC is an isosceles triangle in which AB = AC."
            },
            {
              "video": "isosceles triangle properties class 9 maths",
              "id": "mt9en7-72-3",
              "no": 3,
              "text": "ABC is an isosceles triangle in which altitudes BE and CF are drawn to equal sides AC and AB respectively (see Fig. 7.31). Show that these altitudes are equal."
            },
            {
              "video": "isosceles triangle properties class 9 maths",
              "id": "mt9en7-72-4",
              "no": 4,
              "text": "ABC is a triangle in which altitudes BE and CF to sides AC and AB are equal (see Fig. 7.32). Show that (i) ΔABE ≅ ΔACF (ii) AB = AC, i.e., ABC is an isosceles triangle."
            },
            {
              "video": "isosceles triangle properties class 9 maths",
              "id": "mt9en7-72-5",
              "no": 5,
              "text": "ABC and DBC are two isosceles triangles on the same base BC (see Fig. 7.33). Show that ∠ABD = ∠ACD."
            },
            {
              "video": "isosceles triangle properties class 9 maths",
              "id": "mt9en7-72-6",
              "no": 6,
              "text": "ΔABC is an isosceles triangle in which AB = AC. Side BA is produced to D such that AD = AB (see Fig. 7.34). Show that ∠BCD is a right angle."
            },
            {
              "video": "isosceles triangle properties class 9 maths",
              "id": "mt9en7-72-7",
              "no": 7,
              "text": "ABC is a right angled triangle in which ∠A = 90° and AB = AC. Find ∠B and ∠C."
            },
            {
              "video": "isosceles triangle properties class 9 maths",
              "id": "mt9en7-72-8",
              "no": 8,
              "text": "Show that the angles of an equilateral triangle are 60° each."
            }
          ]
        },
        {
          "title": "Exercise 7.3",
          "questions": [
            {
              "video": "congruence RHS SSS isosceles class 9 maths",
              "id": "mt9en7-73-1",
              "no": 1,
              "text": "ΔABC and ΔDBC are two isosceles triangles on the same base BC and vertices A and D are on the same side of BC (see Fig. 7.39). If AD is extended to intersect BC at P, show that (i) ΔABD ≅ ΔACD (ii) ΔABP ≅ ΔACP (iii) AP bisects ∠A as well as ∠D. (iv) AP is the perpendicular bisector of BC."
            },
            {
              "video": "congruence RHS SSS isosceles class 9 maths",
              "id": "mt9en7-73-2",
              "no": 2,
              "text": "AD is an altitude of an isosceles triangle ABC in which AB = AC. Show that (i) AD bisects BC (ii) AD bisects ∠A."
            },
            {
              "video": "congruence RHS SSS isosceles class 9 maths",
              "id": "mt9en7-73-3",
              "no": 3,
              "text": "Two sides AB and BC and median AM of one triangle ABC are respectively equal to sides PQ and QR and median PN of ΔPQR (see Fig. 7.40). Show that: (i) ΔABM ≅ ΔPQN (ii) ΔABC ≅ ΔPQR"
            },
            {
              "video": "congruence RHS SSS isosceles class 9 maths",
              "id": "mt9en7-73-4",
              "no": 4,
              "text": "BE and CF are two equal altitudes of a triangle ABC. Using RHS congruence rule, prove that the triangle ABC is isosceles."
            },
            {
              "video": "congruence RHS SSS isosceles class 9 maths",
              "id": "mt9en7-73-5",
              "no": 5,
              "text": "ABC is an isosceles triangle with AB = AC. Draw AP ⊥ BC to show that ∠B = ∠C."
            }
          ]
        },
        {
          "title": "Exercise 7.4",
          "questions": [
            {
              "video": "inequalities in a triangle class 9 maths",
              "id": "mt9en7-74-1",
              "no": 1,
              "text": "Show that in a right angled triangle, the hypotenuse is the longest side."
            },
            {
              "video": "inequalities in a triangle class 9 maths",
              "id": "mt9en7-74-2",
              "no": 2,
              "text": "In Fig. 7.48, sides AB and AC of ΔABC are extended to points P and Q respectively. Also, ∠PBC < ∠QCB. Show that AC > AB."
            },
            {
              "video": "inequalities in a triangle class 9 maths",
              "id": "mt9en7-74-3",
              "no": 3,
              "text": "In Fig. 7.49, ∠B < ∠A and ∠C < ∠D. Show that AD < BC."
            },
            {
              "video": "inequalities in a triangle class 9 maths",
              "id": "mt9en7-74-4",
              "no": 4,
              "text": "AB and CD are respectively the smallest and longest sides of a quadrilateral ABCD (see Fig. 7.50). Show that ∠A > ∠C and ∠B > ∠D."
            },
            {
              "video": "inequalities in a triangle class 9 maths",
              "id": "mt9en7-74-5",
              "no": 5,
              "text": "In Fig 7.51, PR > PQ and PS bisects ∠QPR. Prove that ∠PSR > ∠PSQ."
            },
            {
              "video": "inequalities in a triangle class 9 maths",
              "id": "mt9en7-74-6",
              "no": 6,
              "text": "Show that of all line segments drawn from a given point not on it, the perpendicular line segment is the shortest."
            }
          ]
        },
        {
          "title": "Exercise 7.5 (Optional)",
          "questions": [
            {
              "video": "circumcentre incentre triangle class 9 maths",
              "id": "mt9en7-75-1",
              "no": 1,
              "text": "ABC is a triangle. Locate a point in the interior of ΔABC which is equidistant from all the vertices of ΔABC."
            },
            {
              "video": "circumcentre incentre triangle class 9 maths",
              "id": "mt9en7-75-2",
              "no": 2,
              "text": "In a triangle locate a point in its interior which is equidistant from all the sides of the triangle."
            },
            {
              "video": "circumcentre incentre triangle class 9 maths",
              "id": "mt9en7-75-3",
              "no": 3,
              "text": "In a huge park, people are concentrated at three points (see Fig. 7.52): A: where there are different slides and swings for children, B: near which a man-made lake is situated, C: which is near to a large parking and exit. Where should an icecream parlour be set up so that maximum number of persons can approach it? (Hint: The parlour should be equidistant from A, B and C)"
            },
            {
              "video": "circumcentre incentre triangle class 9 maths",
              "id": "mt9en7-75-4",
              "no": 4,
              "text": "Complete the hexagonal and star shaped Rangolies [see Fig. 7.53 (i) and (ii)] by filling them with as many equilateral triangles of side 1 cm as you can. Count the number of triangles in each case. Which has more triangles?"
            }
          ]
        }
      ]
    },
    {
      "no": 8,
      "title": "Quadrilaterals",
      "kind": "Geometry",
      "context": "Chapter 8: Quadrilaterals (Class 9 Mathematics, SEBA, English medium; NCERT chapter 8). Exercises 8.1 and 8.2. These are proof questions (plus one angle calculation): the student must show a result. Answer with a clear proof in numbered steps: Given / To prove / Proof, and give a reason in brackets after each step (for example \"(SSS)\", \"(CPCT)\", \"(diagonals of a parallelogram bisect each other)\"). Where a question refers to a figure, the figure is described in square brackets; the textbook figure is the final reference. Do not use facts that come later in the chapter than the question needs.\nFacts and theorems of the chapter. Angle sum of a quadrilateral = 360°. Types: trapezium (one pair of opposite sides parallel), parallelogram (both pairs parallel), rectangle (parallelogram with one right angle), rhombus (parallelogram with all sides equal), square (rectangle and rhombus), kite (two pairs of adjacent sides equal). Theorem 8.1 A diagonal of a parallelogram divides it into two congruent triangles. 8.2 In a parallelogram opposite sides are equal; 8.3 converse: if each pair of opposite sides is equal, it is a parallelogram. 8.4 In a parallelogram opposite angles are equal; 8.5 converse: if each pair of opposite angles is equal it is a parallelogram. 8.6 The diagonals of a parallelogram bisect each other; 8.7 converse: if the diagonals of a quadrilateral bisect each other it is a parallelogram. 8.8 A quadrilateral is a parallelogram if a pair of opposite sides is equal and parallel. 8.9 Mid-point theorem: the line segment joining the mid-points of two sides of a triangle is parallel to the third side and is half of it. 8.10 A line through the mid-point of one side of a triangle, parallel to another side, bisects the third side. Also: diagonals of a rectangle bisect each other and are equal (and conversely); diagonals of a rhombus bisect each other at right angles (and conversely); diagonals of a square bisect each other at right angles and are equal (and conversely); the quadrilateral formed by joining the mid-points of the sides of a quadrilateral in order is a parallelogram. Other results used: each angle of a rectangle is 90°; a rhombus is a parallelogram with equal sides.\nAnswer key, Ex 8.1: Q1 Let the angles be 3x, 5x, 9x, 13x. Their sum is 360°, so 30x = 360°, x = 12°. The angles are 36°, 60°, 108° and 156°. | Q2 Let ABCD be a parallelogram with AC = BD. In ΔABC and ΔBAD: AB = BA (common), BC = AD (opposite sides of a parallelogram), AC = BD (given). So ΔABC ≅ ΔBAD (SSS) and ∠ABC = ∠BAD (CPCT). Since AD ∥ BC, ∠A + ∠B = 180° (interior angles on the same side), so 2∠A = 180° and ∠A = 90°. A parallelogram with one right angle is a rectangle. | Q3 Let diagonals AC and BD of quadrilateral ABCD bisect each other at O at right angles. Since the diagonals bisect each other, ABCD is a parallelogram (Theorem 8.7), so AB = CD, BC = AD. In ΔAOB and ΔAOD: OB = OD, ∠AOB = ∠AOD = 90°, OA common, so ΔAOB ≅ ΔAOD (SAS) and AB = AD. Hence AB = BC = CD = DA, so ABCD is a rhombus. | Q4 Let ABCD be a square with diagonals AC and BD meeting at O. In ΔABC and ΔBAD: AB = BA, BC = AD, ∠ABC = ∠BAD = 90°, so ΔABC ≅ ΔBAD (SAS) and AC = BD. A square is a parallelogram, so OA = OC and OB = OD. In ΔAOB and ΔAOD: OB = OD, AB = AD, OA common, so ΔAOB ≅ ΔAOD (SSS), ∠AOB = ∠AOD, and these form a linear pair, so each is 90°. Thus AC ⊥ BD. | Q5 Let the diagonals AC and BD of ABCD be equal and bisect each other at right angles at O. Since they bisect each other, ABCD is a parallelogram, and since AC = BD it is a rectangle (Q2); since the diagonals are perpendicular it is a rhombus (Q3). A quadrilateral that is both a rectangle and a rhombus is a square. (Or directly: OA = OB = OC = OD and the four triangles AOB, BOC, COD, DOA are congruent by SAS, so all sides are equal and all angles are 90°.)\nQ6 (i) ABCD is a parallelogram, so AB ∥ DC with transversal AC: ∠DCA = ∠BAC (alternate angles). Also AD ∥ BC: ∠DAC = ∠BCA. AC bisects ∠A, so ∠DAC = ∠BAC. Hence ∠DCA = ∠BCA and AC bisects ∠C too. (ii) From ∠DAC = ∠DCA, in ΔADC the sides opposite equal angles are equal: DC = AD. As AB = DC and AD = BC, all four sides are equal, so ABCD is a rhombus. | Q7 ABCD is a rhombus, so AB = BC = CD = DA. In ΔABC, AB = BC, so ∠BAC = ∠BCA. Since AB ∥ DC, ∠BAC = ∠DCA (alternate angles); so ∠DCA = ∠BCA, hence AC bisects ∠C. Also AD ∥ BC gives ∠DAC = ∠BCA = ∠BAC, so AC bisects ∠A. In the same way, using ΔABD with AB = AD (∠ABD = ∠ADB) and the parallel lines, diagonal BD bisects ∠B and ∠D. | Q8 (i) In rectangle ABCD, AC bisects ∠A: ∠DAC = ∠BAC. Since AB ∥ DC, ∠BAC = ∠DCA (alternate angles), so ∠DAC = ∠DCA and DC = AD (sides opposite equal angles in ΔADC). A rectangle with two adjacent sides equal has all sides equal, so ABCD is a square. (ii) A square is a rhombus, so by Q7 its diagonal BD bisects ∠B and ∠D (each of 90°, so 45° each).\nQ9 Parallelogram ABCD, DP = BQ. (i) In ΔAPD and ΔCQB: AD = CB (opposite sides), DP = BQ (given), ∠ADP = ∠CBQ (alternate angles, AD ∥ BC with transversal BD). So ΔAPD ≅ ΔCQB (SAS). (ii) AP = CQ (CPCT). (iii) In ΔAQB and ΔCPD: AB = CD, BQ = DP, ∠ABQ = ∠CDP (alternate angles, AB ∥ DC with transversal BD). So ΔAQB ≅ ΔCPD (SAS). (iv) AQ = CP (CPCT). (v) In quadrilateral APCQ both pairs of opposite sides are equal (AP = CQ and AQ = CP), so it is a parallelogram (Theorem 8.3). | Q10 (i) In ΔAPB and ΔCQD: ∠APB = ∠CQD = 90°, AB = CD (opposite sides), ∠ABP = ∠CDQ (alternate angles, AB ∥ CD with transversal BD). So ΔAPB ≅ ΔCQD (AAS). (ii) AP = CQ (CPCT). | Q11 (i) AB = DE and AB ∥ DE, so ABED is a parallelogram (a pair of opposite sides equal and parallel, Theorem 8.8). (ii) BC = EF and BC ∥ EF, so BEFC is a parallelogram. (iii) From (i) AD ∥ BE and AD = BE; from (ii) CF ∥ BE and CF = BE. So AD ∥ CF and AD = CF. (iv) AD and CF are equal and parallel, so ACFD is a parallelogram. (v) Opposite sides of the parallelogram ACFD are equal: AC = DF. (vi) In ΔABC and ΔDEF: AB = DE, BC = EF, AC = DF, so ΔABC ≅ ΔDEF (SSS).',\n  '\nQ12 Trapezium ABCD with AB ∥ CD and AD = BC. Extend AB and draw CE ∥ DA meeting AB produced at E. Then AECD is a parallelogram (AE ∥ DC and CE ∥ DA), so CE = AD, and AD = BC is given, so CE = BC. (i) In ΔBCE, CE = BC, so ∠CBE = ∠CEB. Since AD ∥ EC with transversal AE, ∠A + ∠CEB = 180° (interior angles on the same side). Also ∠B + ∠CBE = 180° (linear pair on line AE). As ∠CEB = ∠CBE, ∠A = ∠B. (ii) AB ∥ CD, so ∠A + ∠D = 180° and ∠B + ∠C = 180° (co-interior angles); with ∠A = ∠B this gives ∠C = ∠D. (iii) In ΔABC and ΔBAD: AB = BA (common), BC = AD (given), ∠ABC = ∠BAD (from (i)), so ΔABC ≅ ΔBAD (SAS). (iv) AC = BD (CPCT).\nEx 8.2: Q1 (i) In ΔACD, S and R are the mid-points of AD and CD, so SR ∥ AC and SR = ½AC (mid-point theorem). (ii) In ΔABC, P and Q are the mid-points of AB and BC, so PQ ∥ AC and PQ = ½AC. Hence PQ = SR. (iii) PQ ∥ AC ∥ SR, so PQ ∥ SR, and PQ = SR; a quadrilateral with one pair of opposite sides equal and parallel is a parallelogram (Theorem 8.8), so PQRS is a parallelogram. | Q2 In rhombus ABCD, PQRS is a parallelogram (Q1). The diagonals of a rhombus are perpendicular: AC ⊥ BD. By the mid-point theorem PQ ∥ AC (in ΔABC) and QR ∥ BD (in ΔBCD). So the angle between PQ and QR equals the angle between AC and BD, i.e. ∠PQR = 90°. A parallelogram with one right angle is a rectangle. | Q3 In rectangle ABCD the diagonals are equal: AC = BD. By the mid-point theorem PQ = ½AC (ΔABC) and QR = ½BD (ΔBCD), so PQ = QR. PQRS is a parallelogram (Q1) with two adjacent sides equal, so all its sides are equal (opposite sides are equal) and PQRS is a rhombus. | Q4 Let BD meet EF at G. In ΔABD, E is the mid-point of AD and EG ∥ AB, so G is the mid-point of BD (Theorem 8.10). In ΔBCD, G is the mid-point of BD and GF ∥ DC (since EF ∥ AB ∥ DC), so F is the mid-point of BC (Theorem 8.10).\nQ5 AE ∥ FC (AB ∥ DC) and AE = ½AB = ½CD = FC, so AECF is a parallelogram and AF ∥ EC. In ΔDQC, F is the mid-point of DC and FP ∥ CQ, so P is the mid-point of DQ: DP = PQ. In ΔAPB, E is the mid-point of AB and EQ ∥ AP, so Q is the mid-point of PB: PQ = QB. Hence DP = PQ = QB, so AF and EC trisect BD. | Q6 Let P, Q, R, S be the mid-points of AB, BC, CD, DA of quadrilateral ABCD. PQRS is a parallelogram (as in Ex 8.2 Q1: PQ ∥ AC ∥ SR and PQ = SR = ½AC). The segments joining mid-points of opposite sides, PR and QS, are the diagonals of this parallelogram, and the diagonals of a parallelogram bisect each other. | Q7 (i) In ΔABC, M is the mid-point of AB and MD ∥ BC, so D is the mid-point of AC (Theorem 8.10). (ii) MD ∥ BC and AC is a transversal, so ∠ADM = ∠ACB = 90° (corresponding angles), i.e. MD ⊥ AC. (iii) In ΔADM and ΔCDM: AD = CD (D is the mid-point), ∠ADM = ∠CDM = 90°, DM common, so ΔADM ≅ ΔCDM (SAS) and MA = MC. As M is the mid-point of AB, MA = ½AB. So CM = MA = ½AB.\nFigures (the redrawn book figure is shown under each of these questions): Ex 8.1 Q6: Fig. 8.19: parallelogram ABCD with diagonal AC drawn; the angle at A between AB and AC is marked equal to the angle between AC and AD. | Ex 8.1 Q9: Fig. 8.20: parallelogram ABCD with A top left, D top right, B bottom left, C bottom right; diagonal BD has Q near B and P near D; A and C are joined to both P and Q. | Ex 8.1 Q10: Fig. 8.21: parallelogram ABCD with diagonal DB; P and Q are on DB, AP is perpendicular to DB (dashed) and CQ is perpendicular to DB (dashed). | Ex 8.1 Q11: Fig. 8.22: triangle ABC and triangle DEF placed apart; dashed lines AD, BE and CF join the vertices. | Ex 8.1 Q12: Fig. 8.23: trapezium with AB on top and DC at the bottom; AB is extended to the right as a ray, and a dashed line from C meets it at E. | Ex 8.2 Q1: Fig. 8.29: quadrilateral ABCD with the mid-points P, Q, R, S joined in order; the diagonal AC is dashed. | Ex 8.2 Q4: Fig. 8.30: trapezium with AB at the bottom and DC on top, diagonal BD, and a line through E on AD and F on BC parallel to AB. | Ex 8.2 Q5: Fig. 8.31: parallelogram ABCD with E on AB and F on DC; AF and EC are drawn and meet the diagonal BD at P and Q.",
      "sections": [
        {
          "title": "Exercise 8.1",
          "questions": [
            {
              "video": "quadrilaterals parallelogram properties class 9 maths",
              "id": "mt9en8-81-1",
              "no": 1,
              "text": "The angles of quadrilateral are in the ratio 3 : 5 : 9 : 13. Find all the angles of the quadrilateral."
            },
            {
              "video": "quadrilaterals parallelogram properties class 9 maths",
              "id": "mt9en8-81-2",
              "no": 2,
              "text": "If the diagonals of a parallelogram are equal, then show that it is a rectangle."
            },
            {
              "video": "quadrilaterals parallelogram properties class 9 maths",
              "id": "mt9en8-81-3",
              "no": 3,
              "text": "Show that if the diagonals of a quadrilateral bisect each other at right angles, then it is a rhombus."
            },
            {
              "video": "quadrilaterals parallelogram properties class 9 maths",
              "id": "mt9en8-81-4",
              "no": 4,
              "text": "Show that the diagonals of a square are equal and bisect each other at right angles."
            },
            {
              "video": "quadrilaterals parallelogram properties class 9 maths",
              "id": "mt9en8-81-5",
              "no": 5,
              "text": "Show that if the diagonals of a quadrilateral are equal and bisect each other at right angles, then it is a square."
            },
            {
              "video": "quadrilaterals parallelogram properties class 9 maths",
              "id": "mt9en8-81-6",
              "no": 6,
              "text": "Diagonal AC of a parallelogram ABCD bisects ∠A (see Fig. 8.19). Show that (i) it bisects ∠C also, (ii) ABCD is a rhombus."
            },
            {
              "video": "quadrilaterals parallelogram properties class 9 maths",
              "id": "mt9en8-81-7",
              "no": 7,
              "text": "ABCD is a rhombus. Show that diagonal AC bisects ∠A as well as ∠C and diagonal BD bisects ∠B as well as ∠D."
            },
            {
              "video": "quadrilaterals parallelogram properties class 9 maths",
              "id": "mt9en8-81-8",
              "no": 8,
              "text": "ABCD is a rectangle in which diagonal AC bisects ∠A as well as ∠C. Show that: (i) ABCD is a square (ii) diagonal BD bisects ∠B as well as ∠D."
            },
            {
              "video": "quadrilaterals parallelogram properties class 9 maths",
              "id": "mt9en8-81-9",
              "no": 9,
              "text": "In parallelogram ABCD, two points P and Q are taken on diagonal BD such that DP = BQ (see Fig. 8.20). Show that: (i) ΔAPD ≅ ΔCQB (ii) AP = CQ (iii) ΔAQB ≅ ΔCPD (iv) AQ = CP (v) APCQ is a parallelogram"
            },
            {
              "video": "quadrilaterals parallelogram properties class 9 maths",
              "id": "mt9en8-81-10",
              "no": 10,
              "text": "ABCD is a parallelogram and AP and CQ are perpendiculars from vertices A and C on diagonal BD (see Fig. 8.21). Show that (i) ΔAPB ≅ ΔCQD (ii) AP = CQ"
            },
            {
              "video": "quadrilaterals parallelogram properties class 9 maths",
              "id": "mt9en8-81-11",
              "no": 11,
              "text": "In ΔABC and ΔDEF, AB = DE, AB ∥ DE, BC = EF and BC ∥ EF. Vertices A, B and C are joined to vertices D, E and F respectively (see Fig. 8.22). Show that (i) quadrilateral ABED is a parallelogram (ii) quadrilateral BEFC is a parallelogram (iii) AD ∥ CF and AD = CF (iv) quadrilateral ACFD is a parallelogram (v) AC = DF (vi) ΔABC ≅ ΔDEF."
            },
            {
              "video": "quadrilaterals parallelogram properties class 9 maths",
              "id": "mt9en8-81-12",
              "no": 12,
              "text": "ABCD is a trapezium in which AB ∥ CD and AD = BC (see Fig. 8.23). Show that (i) ∠A = ∠B (ii) ∠C = ∠D (iii) ΔABC ≅ ΔBAD (iv) diagonal AC = diagonal BD. [Hint: Extend AB and draw a line through C parallel to DA intersecting AB produced at E.]"
            }
          ]
        },
        {
          "title": "Exercise 8.2",
          "questions": [
            {
              "video": "mid point theorem class 9 maths",
              "id": "mt9en8-82-1",
              "no": 1,
              "text": "ABCD is a quadrilateral in which P, Q, R and S are mid-points of the sides AB, BC, CD and DA (see Fig 8.29). AC is a diagonal. Show that: (i) SR ∥ AC and SR = ½ AC (ii) PQ = SR (iii) PQRS is a parallelogram."
            },
            {
              "video": "mid point theorem class 9 maths",
              "id": "mt9en8-82-2",
              "no": 2,
              "text": "ABCD is a rhombus and P, Q, R and S are the mid-points of the sides AB, BC, CD and DA respectively. Show that the quadrilateral PQRS is a rectangle."
            },
            {
              "video": "mid point theorem class 9 maths",
              "id": "mt9en8-82-3",
              "no": 3,
              "text": "ABCD is a rectangle and P, Q, R and S are mid-points of the sides AB, BC, CD and DA respectively. Show that the quadrilateral PQRS is a rhombus."
            },
            {
              "video": "mid point theorem class 9 maths",
              "id": "mt9en8-82-4",
              "no": 4,
              "text": "ABCD is a trapezium in which AB ∥ DC, BD is a diagonal and E is the mid-point of AD. A line is drawn through E parallel to AB intersecting BC at F (see Fig. 8.30). Show that F is the mid-point of BC."
            },
            {
              "video": "mid point theorem class 9 maths",
              "id": "mt9en8-82-5",
              "no": 5,
              "text": "In a parallelogram ABCD, E and F are the mid-points of sides AB and CD respectively (see Fig. 8.31). Show that the line segments AF and EC trisect the diagonal BD."
            },
            {
              "video": "mid point theorem class 9 maths",
              "id": "mt9en8-82-6",
              "no": 6,
              "text": "Show that the line segments joining the mid-points of the opposite sides of a quadrilateral bisect each other."
            },
            {
              "video": "mid point theorem class 9 maths",
              "id": "mt9en8-82-7",
              "no": 7,
              "text": "ABC is a triangle right angled at C. A line through the mid-point M of hypotenuse AB and parallel to BC intersects AC at D. Show that (i) D is the mid-point of AC (ii) MD ⊥ AC (iii) CM = MA = ½ AB"
            }
          ]
        }
      ]
    },
    {
      "no": 9,
      "title": "Areas of Parallelograms and Triangles",
      "kind": "Geometry",
      "context": "Chapter 9: Areas of Parallelograms and Triangles (Class 9 Mathematics, SEBA, English medium). Exercises 9.1, 9.2, 9.3 and 9.4 (Optional; the book says 9.4 is not from the examination point of view). Answer in simple English. For \"show that / prove\" questions write a proper proof with a reason for every step. Where a question refers to a figure, the figure is described in square brackets; the textbook figure is the final reference.\nBasic ideas: area of a figure is a number (in some unit) for the part of the plane inside it, written ar(figure). (1) Congruent figures have equal areas (the converse is not true: two figures of equal area need not be congruent). (2) If a region is made of two non-overlapping regions P and Q, then ar(T) = ar(P) + ar(Q). Two figures are on the same base and between the same parallels if they have a common base (side) and the vertices opposite to the base lie on a line parallel to the base; one of the two parallels must be the line that contains the common base. Example: a trapezium ABCD and a triangle PDC with P on AB lie on the same base DC between the parallels AB and DC.\nTheorem 9.1: parallelograms on the same base (or equal bases) and between the same parallels are equal in area. (Proof idea: triangles ADE and BCF are congruent by ASA; add the same trapezium EDCB.) Area of a parallelogram = base × corresponding height. Converse: parallelograms on the same base and with equal areas lie between the same parallels. Theorem 9.2: triangles on the same base (or equal bases) and between the same parallels are equal in area. Area of a triangle = 1/2 × base × corresponding altitude. If a triangle and a parallelogram are on the same base and between the same parallels, ar(triangle) = 1/2 ar(parallelogram). Theorem 9.3 (converse of 9.2): two triangles on the same base (or equal bases) and having equal areas lie between the same parallels. A median of a triangle divides it into two triangles of equal area. A diagonal of a parallelogram divides it into two triangles of equal area.\nMethod hints: to show two triangles have equal area, look for a common base with the apexes on a line parallel to it (Theorem 9.2), or equal bases with the same height (median). To show two lines are parallel, show two triangles on the same base have equal areas and lie on the same side of it (Theorem 9.3). To show areas add up, use ar(whole) = ar(part) + ar(part), or subtract the same area from both sides of an equality.\nAnswer key, Ex 9.1: Q1 Check each picture for a common base and the opposite vertices on a line parallel to the base. (i) Yes: trapezium ABCD and triangle PDC, common base DC, parallels AB and DC. (ii) No: parallelogram PQRS and trapezium MNRS have the common base SR, but the vertices M, N are on the line MN and P, Q are on the line PQ, which are different lines, so they are not between the same parallels. (iii) Yes: parallelogram PQRS and triangle TQR, common base QR, parallels PS and QR (T lies on PS). (iv) No: the triangle RPQ has its base PQ on the side BC, which is only a part of the parallelogram’s side; the two figures have no common base. (v) No: the triangle DQC is on the base DC, but its vertex Q does not lie on the line AB, so it is not between AB and DC. (vi) No: the two parallelograms have no common side as a base (DC is only a part of SR, and AB a part of PQ); they lie between the same parallels PQ and SR but not on the same base. So (i) and (iii) are the answers.\nEx 9.2: Q1 ar(ABCD) = AB × AE = 16 × 8 = 128 cm². Also ar(ABCD) = AD × CF = AD × 10. So AD = 128/10 = 12.8 cm. | Q2 Join HF. H and F are mid-points of the opposite sides AD and BC, so AH ∥ BF and AH = BF, so ABFH is a parallelogram and HF ∥ AB. Triangle EFH and parallelogram ABFH are on the same base HF and between the parallels HF and AB, so ar(EFH) = 1/2 ar(ABFH). In the same way ar(GHF) = 1/2 ar(HFCD). Adding, ar(EFGH) = 1/2 [ar(ABFH) + ar(HFCD)] = 1/2 ar(ABCD). | Q3 Triangle APB and parallelogram ABCD are on the same base AB and between the parallels AB and DC, so ar(APB) = 1/2 ar(ABCD). Triangle BQC and the parallelogram are on the same base BC and between the parallels BC and AD, so ar(BQC) = 1/2 ar(ABCD). Hence ar(APB) = ar(BQC).\nQ4 (i) Through P draw EF ∥ AB, with E on AD and F on BC. Then ABFE and EFCD are parallelograms. Triangle APB and parallelogram ABFE are on the base AB between the parallels AB and EF, so ar(APB) = 1/2 ar(ABFE). Similarly ar(PCD) = 1/2 ar(EFCD). Add: ar(APB) + ar(PCD) = 1/2 ar(ABCD). (ii) In the same way, drawing a line through P parallel to AD gives ar(APD) + ar(PBC) = 1/2 ar(ABCD). So both sums are equal to 1/2 ar(ABCD) and ar(APD) + ar(PBC) = ar(APB) + ar(PCD). | Q5 (i) PQRS and ABRS are on the same base RS and between the parallels PB and SR, so ar(PQRS) = ar(ABRS) (Theorem 9.1). (ii) Triangle AXS and parallelogram ABRS are on the same base AS and between the parallels AS and BR, so ar(AXS) = 1/2 ar(ABRS) = 1/2 ar(PQRS). | Q6 Joining A to P and Q divides the field into 3 triangles: Δ PSA, Δ APQ and Δ QRA. Δ APQ and the parallelogram PQRS are on the same base PQ and between the parallels PQ and RS, so ar(APQ) = 1/2 ar(PQRS). Hence ar(PSA) + ar(QRA) = 1/2 ar(PQRS) too. She should sow wheat in Δ APQ and pulses in the other two triangles together (or the other way round).\nEx 9.3: Q1 AD is a median of Δ ABC, so ar(ABD) = ar(ACD). ED is a median of Δ EBC (D is the mid-point of BC), so ar(EBD) = ar(ECD). Subtract: ar(ABD) − ar(EBD) = ar(ACD) − ar(ECD), that is ar(ABE) = ar(ACE). | Q2 BE is a median of Δ ABD (E is the mid-point of AD), so ar(BED) = 1/2 ar(ABD). AD is a median of Δ ABC, so ar(ABD) = 1/2 ar(ABC). So ar(BED) = 1/4 ar(ABC). | Q3 Let the diagonals AC and BD of the parallelogram ABCD meet at O; O is the mid-point of both. In Δ ABC, BO is a median, so ar(AOB) = ar(BOC). In Δ BCD, CO is a median, so ar(BOC) = ar(COD). In Δ ACD, DO is a median, so ar(COD) = ar(AOD). So ar(AOB) = ar(BOC) = ar(COD) = ar(AOD). | Q4 O is the mid-point of CD. In Δ ACD, AO is a median, so ar(ACO) = ar(ADO). In Δ BCD, BO is a median, so ar(BCO) = ar(BDO). Adding, ar(ACO) + ar(BCO) = ar(ADO) + ar(BDO), that is ar(ABC) = ar(ABD).\nQ5 (i) In Δ ABC, E and F are mid-points of CA and AB, so EF ∥ BC and EF = 1/2 BC = BD. Similarly DE ∥ AB, so DE ∥ BF. Hence BDEF is a parallelogram (EF ∥ BD and DE ∥ BF). (ii) In the same way AFDE and DCEF are parallelograms. A diagonal divides a parallelogram into two congruent triangles, so ar(DEF) = ar(BDF) (BDEF), ar(DEF) = ar(DCE) (DCEF), and ar(DEF) = ar(AFE) (AFDE). So Δ ABC is made of four triangles of equal area and ar(DEF) = 1/4 ar(ABC). (iii) ar(BDEF) = ar(DEF) + ar(BDF) = 2 × 1/4 ar(ABC) = 1/2 ar(ABC). | Q6 (i) Draw DM ⊥ AC and BN ⊥ AC. In Δ DMO and Δ BNO: ∠DMO = ∠BNO = 90°, ∠DOM = ∠BON (vertically opposite), OD = OB. So they are congruent (AAS) and DM = BN. In right triangles DMC and BNA: DM = BN and hypotenuse DC = BA, so Δ DMC ≅ Δ BNA (RHS), hence ar(DMC) = ar(BNA). Then ar(DOC) = ar(DMC) − ar(DMO) = ar(BNA) − ar(BNO) = ar(AOB). (ii) Adding ar(BOC) to both sides of ar(DOC) = ar(AOB): ar(DCB) = ar(ACB). (iii) Δ DCB and Δ ACB are on the same base CB and have equal areas, so they lie between the same parallels, so DA ∥ CB. Also Δ DMC ≅ Δ BNA gives ∠DCA = ∠BAC, which are alternate angles, so DC ∥ AB. Both pairs of opposite sides are parallel, so ABCD is a parallelogram.\nQ7 Δ DBC and Δ EBC are on the same base BC and have equal areas, and D and E are on the same side of BC. By Theorem 9.3 they lie between the same parallels, so DE ∥ BC. | Q8 BE ∥ AC, so Δ ABE and Δ CBE are on the same base BE and between the parallels BE and AC: ar(ABE) = ar(CBE). XY ∥ BC, so Δ CBE and Δ BCF are on the same base BC and between the parallels BC and EF: ar(CBE) = ar(BCF). CF ∥ AB, so Δ BCF and Δ ACF are on the same base CF and between the parallels CF and AB: ar(BCF) = ar(ACF). Hence ar(ABE) = ar(ACF). | Q9 AQ ∥ CP, so Δ ACQ and Δ APQ are on the same base AQ and between the parallels AQ and CP: ar(ACQ) = ar(APQ). Subtract ar(ABQ) from both sides: ar(ACQ) − ar(ABQ) = ar(APQ) − ar(ABQ), so ar(ABC) = ar(QBP). The diagonal AC divides ABCD into two equal triangles, so ar(ABCD) = 2 ar(ABC). Similarly ar(PBQR) = 2 ar(QBP). Hence ar(ABCD) = ar(PBQR). | Q10 Δ ADC and Δ BDC are on the same base DC and between the parallels AB and DC, so ar(ADC) = ar(BDC). Subtract ar(DOC) from both sides: ar(AOD) = ar(BOC).\nQ11 (i) Δ ACB and Δ ACF are on the same base AC and between the parallels AC and BF, so ar(ACB) = ar(ACF). (ii) Add ar(AEDC) to both sides: ar(AEDC) + ar(ACB) = ar(AEDC) + ar(ACF), that is ar(ABCDE) = ar(AEDF). | Q12 Let the plot be ABCD and let the Panchayat take the corner part Δ ABC (cut off by the diagonal AC). Through B draw BE ∥ AC, meeting DC produced at E. Δ ABC and Δ AEC are on the same base AC and between the parallels AC and BE, so ar(ABC) = ar(AEC). Indra is given Δ AEC next to his remaining plot Δ ADC. His new plot is the triangle ADE, and ar(ADE) = ar(ADC) + ar(AEC) = ar(ADC) + ar(ABC) = ar(ABCD), the same as before. | Q13 Join CX. Δ ADX and Δ ACX are on the same base AX and between the parallels AB and DC, so ar(ADX) = ar(ACX). Δ ACX and Δ ACY are on the same base AC and between the parallels AC and XY, so ar(ACX) = ar(ACY). Hence ar(ADX) = ar(ACY).\nQ14 Δ BQC and Δ BQR are on the same base BQ and between the parallels BQ and CR: ar(BQC) = ar(BQR) (1). Δ ABQ and Δ PBQ are on the same base BQ and between the parallels AP and BQ: ar(ABQ) = ar(PBQ) (2). Adding (1) and (2): ar(ABQ) + ar(BQC) = ar(PBQ) + ar(BQR), that is ar(AQC) = ar(PBR). | Q15 ar(AOD) = ar(BOC). Add ar(DOC) to both sides: ar(ADC) = ar(BDC). Δ ADC and Δ BDC are on the same base DC and have equal areas, so they lie between the same parallels: AB ∥ DC. So ABCD is a trapezium. | Q16 ar(DRC) = ar(DPC), same base DC, equal areas, so DC ∥ RP and DCPR is a trapezium. ar(BDP) = ar(ARC); subtract the equal areas ar(DPC) and ar(DRC): ar(BDP) − ar(DPC) = ar(ARC) − ar(DRC), so ar(BDC) = ar(ADC). Δ BDC and Δ ADC are on the same base DC with equal areas, so AB ∥ DC and ABCD is a trapezium.\nEx 9.4 (Optional): Q1 The parallelogram and the rectangle are on the same base AB and have equal areas, so they have the same height, that is AF = distance between the parallels. In the parallelogram the slanting side AD is longer than the perpendicular AF (a hypotenuse is longer than a side), and likewise BC > BE. So perimeter of ABCD = 2(AB + AD) > 2(AB + AF) = perimeter of ABEF. | Q2 Δ ABD, Δ ADE and Δ AEC have equal bases BD = DE = EC and the same altitude from A, so ar(ABD) = ar(ADE) = ar(AEC). Yes: if the side BC of Madhu’s triangular field is divided into three equal parts and the points joined to the opposite vertex, the field is divided into three parts of equal area. | Q3 ABCD, DCFE and ABFE are parallelograms, so AD = BC (ABCD), DE = CF (DCFE) and AE = BF (ABFE). So Δ ADE ≅ Δ BCF by SSS and ar(ADE) = ar(BCF). | Q4 AD ∥ BC means AD ∥ CQ, and AD = CQ, so ADQC is a parallelogram. Its diagonals AQ and DC bisect each other at P: AP = PQ, DP = PC. Δ APC ≅ Δ QPD (SAS, vertically opposite angles at P), so ar(APC) = ar(DPQ). Δ BPC and Δ APC are on the same base PC and between the parallels PC and AB (AB ∥ DC), so ar(BPC) = ar(APC). Hence ar(BPC) = ar(DPQ).\nQ5 Let each side of Δ ABC be a; then BD = a/2. (Use BE ∥ AC and DE ∥ AB, because ∠EBD = ∠ACB = 60° and ∠EDB = ∠ABC = 60° are alternate angles.) (i) The areas of equilateral triangles are proportional to the squares of their sides, so ar(BDE) = (1/2)² ar(ABC) = 1/4 ar(ABC). (ii) DE ∥ AB, so Δ ABE and Δ ABD are on the same base AB between the parallels AB and DE: ar(ABE) = ar(ABD) = 1/2 ar(ABC) (AD is a median). So ar(BDE) = 1/4 ar(ABC) = 1/2 ar(BAE). (iii) BE ∥ AC, so Δ BEC and Δ BEA are on the same base BE between BE and AC: ar(BEC) = ar(BEA) = 1/2 ar(ABC), so ar(ABC) = 2 ar(BEC). (iv) From (ii) ar(ABE) = ar(ABD). Subtract ar(ABF) from both sides: ar(BFE) = ar(AFD). (v) DE ∥ AB, so Δ FDE ~ Δ FBA, so FD : FB = DE : AB = 1 : 2, that is BF = 2 FD. Δ BFE and Δ FED have the same altitude from E, so ar(BFE) = 2 ar(FED). (vi) ar(BDE) = ar(BFE) + ar(FED) = 3 ar(FED). ar(ADC) = 1/2 ar(ABC) = 2 ar(BDE) = 6 ar(FED). ar(AFD) = ar(BFE) = 2 ar(FED). So ar(AFC) = ar(AFD) + ar(ADC) = 8 ar(FED), that is ar(FED) = 1/8 ar(AFC). (Check with side 2: ar(ABC) = √3, ar(BDE) = √3/4, ar(BAE) = √3/2, ar(BEC) = √3/2, ar(FED) = √3/24, ar(AFC) = √3/3.)\nQ6 Draw AM ⊥ BD and CN ⊥ BD. Then ar(APB) = 1/2 × BP × AM and ar(APD) = 1/2 × PD × AM, so ar(APB)/ar(APD) = BP/PD (1). Also ar(BPC) = 1/2 × BP × CN and ar(CPD) = 1/2 × PD × CN, so ar(BPC)/ar(CPD) = BP/PD (2). From (1) and (2): ar(APB)/ar(APD) = ar(BPC)/ar(CPD), so ar(APB) × ar(CPD) = ar(APD) × ar(BPC). | Q7 Let ar(ABC) = T. Q is the mid-point of BC and P the mid-point of AB, so ar(ABQ) = T/2 (AQ is a median) and ar(APQ) = ar(PBQ) = T/4 (QP is a median of Δ ABQ). R is the mid-point of AP, so QR is a median of Δ APQ: ar(PRQ) = ar(ARQ) = 1/2 × T/4 = T/8. CP is a median of Δ ABC, so ar(APC) = T/2, and CR is a median of Δ APC: ar(ARC) = T/4. (i) ar(PRQ) = T/8 = 1/2 × T/4 = 1/2 ar(ARC). (ii) ar(PBC) = T/2 and Q is the mid-point of BC, so ar(PQC) = T/4. The quadrilateral RPQC has diagonals RQ and PC: ar(RPQ) + ar(RQC) = ar(RPC) + ar(PQC). ar(RPC) = 1/2 ar(APC) = T/4. So T/8 + ar(RQC) = T/4 + T/4, giving ar(RQC) = T/2 − T/8 = 3T/8 = 3/8 ar(ABC). (iii) ar(PBQ) = T/4 = ar(ARC).\nQ8 (i) ∠MBC = ∠MBA + ∠ABC = 90° + ∠ABC and ∠ABD = ∠DBC + ∠ABC = 90° + ∠ABC, so ∠MBC = ∠ABD. MB = AB (sides of the square ABMN) and BC = BD (sides of the square BCED). So Δ MBC ≅ Δ ABD by SAS. (ii) Rectangle BYXD and Δ ABD are on the same base BD and between the parallels BD and AX, so ar(BYXD) = 2 ar(ABD) = 2 ar(MBC). (iii) Square ABMN and Δ MBC are on the same base MB and between the parallels MB and NC (N, A, C are in a line because ∠NAB + ∠BAC = 90° + 90° = 180°), so ar(MBC) = 1/2 ar(ABMN). Hence ar(BYXD) = 2 × 1/2 ar(ABMN) = ar(ABMN). (iv) ∠FCB = ∠FCA + ∠ACB = 90° + ∠ACB and ∠ACE = ∠BCE + ∠ACB = 90° + ∠ACB; FC = AC and CB = CE, so Δ FCB ≅ Δ ACE (SAS). (v) Rectangle CYXE and Δ ACE are on the base CE between the parallels CE and AX, so ar(CYXE) = 2 ar(ACE) = 2 ar(FCB). (vi) Square ACFG and Δ FCB are on the base FC and between the parallels FC and BG (B, A, G are in a line), so ar(FCB) = 1/2 ar(ACFG), and ar(CYXE) = ar(ACFG). (vii) ar(BCED) = ar(BYXD) + ar(CYXE) = ar(ABMN) + ar(ACFG). This is the Theorem of Pythagoras: BC² = AB² + AC².\nFigures (the redrawn book figure is shown under each of these questions): Ex 9.1 Q1: Fig. 9.8: six small figures. (i) a trapezium ABCD (AB parallel to DC) with a point P on AB, joined to D and C. (ii) a parallelogram PQRS with a trapezium MNRS inside it, M and N below the side PQ. (iii) a parallelogram PQRS with a point T on the side PS, joined to Q and R. (iv) a parallelogram ABCD with a point R on AD joined to two points P and Q on BC. (v) a parallelogram ABCD with a point P on BC joined to A, and a point Q below DC joined to D and C. (vi) two parallel lines PQ and SR with four slanting parallel segments PS, AD, BC and QR between them. | Ex 9.2 Q1: Fig. 9.15: parallelogram ABCD with AB at the top and DC at the bottom. AE is drawn from A down to E on DC, and CF is drawn from C to F on AD; both have right-angle marks. | Ex 9.2 Q4: Fig. 9.16: parallelogram ABCD with a point P inside it, joined to A, B, C and D. | Ex 9.2 Q5: Fig. 9.17: the points P, A, Q, B lie on one line in this order, and S, R lie on a parallel line below it. PQRS and ABRS are parallelograms. X is a point on BR, joined to A and S. | Ex 9.3 Q1: Fig. 9.23: triangle ABC with D on BC. AD is the median. E is a point on AD, joined to B and C. | Ex 9.3 Q4: Fig. 9.24: AB is a horizontal segment. C is above AB and D is below it. CD crosses AB at O, and the two halves CO and OD have equal-length marks. C and D are joined to A and B. | Ex 9.3 Q6: Fig. 9.25: quadrilateral ABCD with its diagonals AC and BD meeting at O. The parts OD and OB carry equal-length marks. | Ex 9.3 Q9: Fig. 9.26: parallelogram ABCD with the side AB extended to P and CB extended to Q. AQ is drawn parallel to CP. Parallelogram PBQR is completed below AB. | Ex 9.3 Q11: Fig. 9.27: pentagon ABCDE with the diagonal AC drawn. The line DC is extended beyond C to F, and BF is drawn parallel to AC. | Ex 9.3 Q14: Fig. 9.28: three parallel horizontal segments AP, BQ and CR, with A, B, C on one slanting line and P, Q, R on another. The segments AQ, PB, BR and CQ are drawn. | Ex 9.3 Q16: Fig. 9.29: three parallel horizontal segments AB, DC and RP, with A, D, R on one slanting line and B, C, P on another. The segments AC, BD, DP and RC are drawn. | Ex 9.4 (Optional) Q2: Fig. 9.30: triangle ABC with two points D and E on BC, so that BD, DE and EC carry equal-length marks. AD and AE are drawn. | Ex 9.4 (Optional) Q3: Fig. 9.31: parallelogram ABCD at the top and parallelogram DCFE below it sharing the side DC. The parallelogram ABFE is also drawn, with the segments AE and BF. | Ex 9.4 (Optional) Q4: Fig. 9.32: parallelogram ABCD with BC extended to Q below C. AQ cuts DC at P. The segments BP and DQ are drawn. | Ex 9.4 (Optional) Q5: Fig. 9.33: equilateral triangle ABC with D the mid-point of BC. The equilateral triangle BDE is drawn below BC on BD. AE is drawn and meets BC at F, which lies between B and D. | Ex 9.4 (Optional) Q8: Fig. 9.34: right triangle ABC with the right angle at A. Squares BCED (below BC), ACFG (on AC) and ABMN (on AB) are drawn outwards. AX is drawn perpendicular to DE, meeting BC at Y and DE at X. The dashed segments are AD, AE, MC and BF.",
      "sections": [
        {
          "title": "Exercise 9.1",
          "questions": [
            {
              "video": "figures on the same base and between the same parallels class 9",
              "id": "mt9en9-91-1",
              "no": 1,
              "text": "Which of the following figures lie on the same base and between the same parallels. In such a case, write the common base and the two parallels."
            }
          ]
        },
        {
          "title": "Exercise 9.2",
          "questions": [
            {
              "video": "area of parallelogram and triangle same base same parallels class 9",
              "id": "mt9en9-92-1",
              "no": 1,
              "text": "In Fig. 9.15, ABCD is a parallelogram, AE ⊥ DC and CF ⊥ AD. If AB = 16 cm, AE = 8 cm and CF = 10 cm, find AD."
            },
            {
              "video": "area of parallelogram and triangle same base same parallels class 9",
              "id": "mt9en9-92-2",
              "no": 2,
              "text": "If E, F, G and H are respectively the mid-points of the sides of a parallelogram ABCD, show that ar (EFGH) = 1/2 ar (ABCD)."
            },
            {
              "video": "area of parallelogram and triangle same base same parallels class 9",
              "id": "mt9en9-92-3",
              "no": 3,
              "text": "P and Q are any two points lying on the sides DC and AD respectively of a parallelogram ABCD. Show that ar (APB) = ar (BQC)."
            },
            {
              "video": "area of parallelogram and triangle same base same parallels class 9",
              "id": "mt9en9-92-4",
              "no": 4,
              "text": "In Fig. 9.16, P is a point in the interior of a parallelogram ABCD. Show that (i) ar (APB) + ar (PCD) = 1/2 ar (ABCD) (ii) ar (APD) + ar (PBC) = ar (APB) + ar (PCD). [Hint: Through P, draw a line parallel to AB.]"
            },
            {
              "video": "area of parallelogram and triangle same base same parallels class 9",
              "id": "mt9en9-92-5",
              "no": 5,
              "text": "In Fig. 9.17, PQRS and ABRS are parallelograms and X is any point on side BR. Show that (i) ar (PQRS) = ar (ABRS) (ii) ar (AXS) = 1/2 ar (PQRS)."
            },
            {
              "video": "area of parallelogram and triangle same base same parallels class 9",
              "id": "mt9en9-92-6",
              "no": 6,
              "text": "A farmer was having a field in the form of a parallelogram PQRS. She took any point A on RS and joined it to points P and Q. In how many parts the field is divided? What are the shapes of these parts? The farmer wants to sow wheat and pulses in equal portions of the field separately. How should she do it?"
            }
          ]
        },
        {
          "title": "Exercise 9.3",
          "questions": [
            {
              "video": "triangles on the same base and between the same parallels class 9",
              "id": "mt9en9-93-1",
              "no": 1,
              "text": "In Fig. 9.23, E is any point on median AD of a Δ ABC. Show that ar (ABE) = ar (ACE)."
            },
            {
              "video": "triangles on the same base and between the same parallels class 9",
              "id": "mt9en9-93-2",
              "no": 2,
              "text": "In a triangle ABC, E is the mid-point of median AD. Show that ar (BED) = 1/4 ar (ABC)."
            },
            {
              "video": "triangles on the same base and between the same parallels class 9",
              "id": "mt9en9-93-3",
              "no": 3,
              "text": "Show that the diagonals of a parallelogram divide it into four triangles of equal area."
            },
            {
              "video": "triangles on the same base and between the same parallels class 9",
              "id": "mt9en9-93-4",
              "no": 4,
              "text": "In Fig. 9.24, ABC and ABD are two triangles on the same base AB. If line-segment CD is bisected by AB at O, show that ar (ABC) = ar (ABD)."
            },
            {
              "video": "triangles on the same base and between the same parallels class 9",
              "id": "mt9en9-93-5",
              "no": 5,
              "text": "D, E and F are respectively the mid-points of the sides BC, CA and AB of a Δ ABC. Show that (i) BDEF is a parallelogram. (ii) ar (DEF) = 1/4 ar (ABC) (iii) ar (BDEF) = 1/2 ar (ABC)"
            },
            {
              "video": "triangles on the same base and between the same parallels class 9",
              "id": "mt9en9-93-6",
              "no": 6,
              "text": "In Fig. 9.25, diagonals AC and BD of quadrilateral ABCD intersect at O such that OB = OD. If AB = CD, then show that: (i) ar (DOC) = ar (AOB) (ii) ar (DCB) = ar (ACB) (iii) DA ∥ CB or ABCD is a parallelogram. [Hint: From D and B, draw perpendiculars to AC.]"
            },
            {
              "video": "triangles on the same base and between the same parallels class 9",
              "id": "mt9en9-93-7",
              "no": 7,
              "text": "D and E are points on sides AB and AC respectively of Δ ABC such that ar (DBC) = ar (EBC). Prove that DE ∥ BC."
            },
            {
              "video": "triangles on the same base and between the same parallels class 9",
              "id": "mt9en9-93-8",
              "no": 8,
              "text": "XY is a line parallel to side BC of a triangle ABC. If BE ∥ AC and CF ∥ AB meet XY at E and F respectively, show that ar (ABE) = ar (ACF)."
            },
            {
              "video": "triangles on the same base and between the same parallels class 9",
              "id": "mt9en9-93-9",
              "no": 9,
              "text": "The side AB of a parallelogram ABCD is produced to any point P. A line through A and parallel to CP meets CB produced at Q and then parallelogram PBQR is completed (see Fig. 9.26). Show that ar (ABCD) = ar (PBQR). [Hint: Join AC and PQ. Now compare ar (ACQ) and ar (APQ).]"
            },
            {
              "video": "triangles on the same base and between the same parallels class 9",
              "id": "mt9en9-93-10",
              "no": 10,
              "text": "Diagonals AC and BD of a trapezium ABCD with AB ∥ DC intersect each other at O. Prove that ar (AOD) = ar (BOC)."
            },
            {
              "video": "triangles on the same base and between the same parallels class 9",
              "id": "mt9en9-93-11",
              "no": 11,
              "text": "In Fig. 9.27, ABCDE is a pentagon. A line through B parallel to AC meets DC produced at F. Show that (i) ar (ACB) = ar (ACF) (ii) ar (AEDF) = ar (ABCDE)"
            },
            {
              "video": "triangles on the same base and between the same parallels class 9",
              "id": "mt9en9-93-12",
              "no": 12,
              "text": "A villager Indra has a plot of land of the shape of a quadrilateral. The Gram Panchayat of the village decided to take over some portion of his plot from one of the corners to construct a Health Centre. Indra agrees to the above proposal with the condition that he should be given equal amount of land in lieu of his land adjoining his plot so as to form a triangular plot. Explain how this proposal will be implemented."
            },
            {
              "video": "triangles on the same base and between the same parallels class 9",
              "id": "mt9en9-93-13",
              "no": 13,
              "text": "ABCD is a trapezium with AB ∥ DC. A line parallel to AC intersects AB at X and BC at Y. Prove that ar (ADX) = ar (ACY). [Hint: Join CX.]"
            },
            {
              "video": "triangles on the same base and between the same parallels class 9",
              "id": "mt9en9-93-14",
              "no": 14,
              "text": "In Fig. 9.28, AP ∥ BQ ∥ CR. Prove that ar (AQC) = ar (PBR)."
            },
            {
              "video": "triangles on the same base and between the same parallels class 9",
              "id": "mt9en9-93-15",
              "no": 15,
              "text": "Diagonals AC and BD of a quadrilateral ABCD intersect at O in such a way that ar (AOD) = ar (BOC). Prove that ABCD is a trapezium."
            },
            {
              "video": "triangles on the same base and between the same parallels class 9",
              "id": "mt9en9-93-16",
              "no": 16,
              "text": "In Fig. 9.29, ar (DRC) = ar (DPC) and ar (BDP) = ar (ARC). Show that both the quadrilaterals ABCD and DCPR are trapeziums."
            }
          ]
        },
        {
          "title": "Exercise 9.4 (Optional)",
          "questions": [
            {
              "video": "areas of parallelograms and triangles class 9 problems",
              "id": "mt9en9-94-1",
              "no": 1,
              "text": "Parallelogram ABCD and rectangle ABEF are on the same base AB and have equal areas. Show that the perimeter of the parallelogram is greater than that of the rectangle."
            },
            {
              "video": "areas of parallelograms and triangles class 9 problems",
              "id": "mt9en9-94-2",
              "no": 2,
              "text": "In Fig. 9.30, D and E are two points on BC such that BD = DE = EC. Show that ar (ABD) = ar (ADE) = ar (AEC). Can you now answer the question that you have left in the ‘Introduction’ of this chapter, whether the field of Madhu has been actually divided into three parts of equal area?"
            },
            {
              "video": "areas of parallelograms and triangles class 9 problems",
              "id": "mt9en9-94-3",
              "no": 3,
              "text": "In Fig. 9.31, ABCD, DCFE and ABFE are parallelograms. Show that ar (ADE) = ar (BCF)."
            },
            {
              "video": "areas of parallelograms and triangles class 9 problems",
              "id": "mt9en9-94-4",
              "no": 4,
              "text": "In Fig. 9.32, ABCD is a parallelogram and BC is produced to a point Q such that AD = CQ. If AQ intersect DC at P, show that ar (BPC) = ar (DPQ). [Hint: Join AC.]"
            },
            {
              "video": "areas of parallelograms and triangles class 9 problems",
              "id": "mt9en9-94-5",
              "no": 5,
              "text": "In Fig. 9.33, ABC and BDE are two equilateral triangles such that D is the mid-point of BC. If AE intersects BC at F, show that (i) ar (BDE) = 1/4 ar (ABC) (ii) ar (BDE) = 1/2 ar (BAE) (iii) ar (ABC) = 2 ar (BEC) (iv) ar (BFE) = ar (AFD) (v) ar (BFE) = 2 ar (FED) (vi) ar (FED) = 1/8 ar (AFC) [Hint: Join EC and AD. Show that BE ∥ AC and DE ∥ AB, etc.]"
            },
            {
              "video": "areas of parallelograms and triangles class 9 problems",
              "id": "mt9en9-94-6",
              "no": 6,
              "text": "Diagonals AC and BD of a quadrilateral ABCD intersect each other at P. Show that ar (APB) × ar (CPD) = ar (APD) × ar (BPC). [Hint: From A and C, draw perpendiculars to BD.]"
            },
            {
              "video": "areas of parallelograms and triangles class 9 problems",
              "id": "mt9en9-94-7",
              "no": 7,
              "text": "P and Q are respectively the mid-points of sides AB and BC of a triangle ABC and R is the mid-point of AP, show that (i) ar (PRQ) = 1/2 ar (ARC) (ii) ar (RQC) = 3/8 ar (ABC) (iii) ar (PBQ) = ar (ARC)"
            },
            {
              "video": "areas of parallelograms and triangles class 9 problems",
              "id": "mt9en9-94-8",
              "no": 8,
              "text": "In Fig. 9.34, ABC is a right triangle right angled at A. BCED, ACFG and ABMN are squares on the sides BC, CA and AB respectively. Line segment AX ⊥ DE meets BC at Y. Show that: (i) Δ MBC ≅ Δ ABD (ii) ar (BYXD) = 2 ar (MBC) (iii) ar (BYXD) = ar (ABMN) (iv) Δ FCB ≅ Δ ACE (v) ar (CYXE) = 2 ar (FCB) (vi) ar (CYXE) = ar (ACFG) (vii) ar (BCED) = ar (ABMN) + ar (ACFG)"
            }
          ]
        }
      ]
    },
    {
      "no": 10,
      "title": "Circles",
      "kind": "Geometry",
      "context": "Chapter 10: Circles (Class 9 Mathematics, SEBA, English medium; NCERT chapter 10). Exercises 10.1 to 10.5 and the optional Exercise 10.6 (the book says 10.6 is not from the examination point of view). Most questions are proofs or angle calculations. For a proof write Given / To prove / Proof with a reason in brackets after each step; for a calculation show each step with the theorem used. Where a question refers to a figure, the figure is described in square brackets; the textbook figure is the final reference.\nTerms and theorems. Circle = all points of a plane at a fixed distance (radius) from a fixed point (centre). Chord, diameter (longest chord = 2 × radius), arc (minor, major, semicircle), segment, sector, interior/exterior. Theorem 10.1 Equal chords of a circle subtend equal angles at the centre (SSS). 10.2 Converse: chords subtending equal angles at the centre are equal (SAS). 10.3 The perpendicular from the centre to a chord bisects the chord. 10.4 The line from the centre to the mid-point of a chord is perpendicular to the chord. 10.5 Exactly one circle passes through three non-collinear points (centre = intersection of the perpendicular bisectors). 10.6 Equal chords are equidistant from the centre; 10.7 chords equidistant from the centre are equal. Equal chords cut off congruent arcs, and congruent arcs subtend equal angles at the centre. 10.8 The angle subtended by an arc at the centre is double the angle at any point on the remaining part of the circle. 10.9 Angles in the same segment of a circle are equal; an angle in a semicircle is a right angle (and the converse: a point from which a segment subtends 90° lies on the circle with that segment as diameter). 10.10 If a line segment subtends equal angles at two points on the same side of it, the four points are concyclic. Cyclic quadrilateral: 10.11 opposite angles are supplementary (sum 180°); 10.12 converse: if a pair of opposite angles of a quadrilateral is supplementary, it is cyclic; the exterior angle of a cyclic quadrilateral equals the interior opposite angle. Pythagoras: for a chord of length 2x at distance d from the centre of a circle of radius r, r² = d² + x².\nAnswer key, Ex 10.1: Q1 (i) interior (ii) exterior (iii) diameter (iv) semicircle (v) chord (vi) three. | Q2 (i) True: every point on the circle is at the same distance (the radius) from the centre. (ii) False: a circle has infinitely many equal chords (rotate one chord about the centre). (iii) False: each of the three equal arcs is smaller than a semicircle (120° each), so each is a minor arc. (iv) True: the chord through the centre has length 2 × radius, so it passes through the centre and is a diameter. (v) False: a sector is the region between an arc and the two radii joining its end points to the centre (the region between a chord and an arc is a segment). (vi) True: a circle lies in a plane.\nEx 10.2: Q1 Let two congruent circles (same radius r) have centres O and O′ and equal chords AB and CD. In ΔAOB and ΔCO′D: OA = O′C = r, OB = O′D = r, AB = CD (given). So ΔAOB ≅ ΔCO′D (SSS) and ∠AOB = ∠CO′D (CPCT). | Q2 With the same figure, ∠AOB = ∠CO′D (given), OA = O′C, OB = O′D (radii of congruent circles). So ΔAOB ≅ ΔCO′D (SAS) and AB = CD (CPCT).\nEx 10.3: Q1 Two circles can have 0 common points (separate, or one inside the other), 1 common point (touching), or 2 common points (intersecting). The maximum number of common points is 2 (if they had three common points they would be the same circle, by Theorem 10.5). | Q2 Draw two non-parallel chords AB and CD of the circle. Draw the perpendicular bisector of each (arcs from the end points with radius more than half the chord). Both pass through the centre (Theorem 10.4), so their point of intersection is the centre. | Q3 Let circles with centres O and O′ intersect at A and B, so AB is the common chord. OA = OB (radii of one circle), so O lies on the perpendicular bisector of AB. O′A = O′B (radii of the other circle), so O′ also lies on the perpendicular bisector of AB. Hence both centres lie on the perpendicular bisector of the common chord.\nEx 10.4: Q1 Let the circles have centres O (radius 5 cm) and O′ (radius 3 cm), OO′ = 4 cm, common chord AB. Since 3² + 4² = 5², in triangle OAO′ (OA = 5, O′A = 3, OO′ = 4) the angle at O′ is 90°, so AO′ ⊥ OO′. The common chord AB is perpendicular to OO′ and is bisected by it at M. Area of ΔOAO′ = ½ × 3 × 4 = 6 = ½ × 5 × AM, so AM = 12/5 = 2.4 cm and AB = 2 × 2.4 = 4.8 cm. | Q2 Let equal chords AB and CD of a circle with centre O intersect at E. Draw OM ⊥ AB and ON ⊥ CD. Equal chords are equidistant from the centre, so OM = ON. In right triangles OME and ONE: OM = ON, OE common, ∠OME = ∠ONE = 90°, so ΔOME ≅ ΔONE (RHS) and ME = NE. Also AM = MB = ½AB and CN = ND = ½CD, so AM = CN. Hence AE = AM + ME = CN + NE = CE, and then EB = AB − AE = CD − CE = ED. So the segments of one chord are equal to the corresponding segments of the other chord. | Q3 In the same figure ΔOME ≅ ΔONE (shown above), so ∠OEM = ∠OEN (CPCT). That is, OE makes equal angles with the chords AB and CD. | Q4 Draw OM ⊥ the line (M on the line). For the outer circle the chord is AD, so AM = MD; for the inner circle the chord is BC, so BM = MC (perpendicular from the centre bisects a chord). Subtracting: AM − BM = MD − MC, that is AB = CD. | Q5 Let R (Rejia), M (Mary), N (Nilakshi) be on a circle of radius 5 m with RM = MN = 6 m. Let the line from M through the centre O meet RN at P and the circle again at Q. Since MR = MN and OR = ON, MQ is the perpendicular bisector of RN. MQ = 10 m (diameter), and in the right triangle MRQ (angle in a semicircle) MR² = MP × MQ, so 36 = MP × 10 and MP = 3.6 m. Then RP = √(36 − 12.96) = √23.04 = 4.8 m, so RN = 2 × 4.8 = 9.6 m. | Q6 Ankur, Syed and David sit at the vertices of an equilateral triangle inscribed in the circle of radius 20 m. For an equilateral triangle the circumradius R = side/√3, so the side = 20√3 = 34.64 m (about 34.6 m). Check: the centre is at distance 10 m from each side (the foot is the mid-point), half the side = √(400 − 100) = √300 = 10√3 m, so the side = 20√3 m. This is the length of the string of each phone.\nEx 10.5: Q1 ∠AOC = ∠AOB + ∠BOC = 60° + 30° = 90°. The angle subtended by arc ABC at the centre is double the angle at D on the remaining part of the circle, so ∠ADC = ½ × 90° = 45°. | Q2 The chord equals the radius, so with the centre O the triangle OAB is equilateral and the angle at the centre is 60°. At a point on the major arc the angle is half of 60° = 30°. At a point on the minor arc the angle is half of the reflex angle 360° − 60° = 300°, that is 150° (or 180° − 30°, since the quadrilateral is cyclic). | Q3 ∠PQR = 100° lies on the major arc side, so the reflex angle ∠POR = 2 × 100° = 200° and ∠POR (the angle in the triangle) = 360° − 200° = 160°. OP = OR (radii), so ∠OPR = ∠ORP = (180° − 160°)/2 = 10°. | Q4 ∠BAC = 180° − 69° − 31° = 80° (angle sum of ΔABC). ∠BDC and ∠BAC are angles in the same segment on chord BC, so ∠BDC = ∠BAC = 80°. | Q5 ∠DEC = 180° − ∠BEC = 180° − 130° = 50° (linear pair). In ΔDEC: ∠EDC = 180° − 50° − 20° = 110°, so ∠BDC = 110°. ∠BAC = ∠BDC (angles in the same segment) = 110°.\nQ6 ∠BDC = ∠BAC = 30° (same segment on BC). In ΔBCD: ∠BCD = 180° − ∠DBC − ∠BDC = 180° − 70° − 30° = 80°. If AB = BC, then in ΔABC ∠BCA = ∠BAC = 30° (angles opposite equal sides), so ∠ECD = ∠BCD − ∠BCE = 80° − 30° = 50°. | Q7 In a cyclic quadrilateral ABCD the diagonals AC and BD are diameters. Each angle is an angle in a semicircle (for example ∠ABC stands on diameter AC), so ∠A = ∠B = ∠C = ∠D = 90°. A quadrilateral with all angles 90° is a rectangle. | Q8 Let ABCD be a trapezium with AB ∥ DC and AD = BC. Draw AE ⊥ DC and BF ⊥ DC. AE = BF (distance between parallel lines). In right triangles AED and BFC: AD = BC, AE = BF, so ΔAED ≅ ΔBFC (RHS) and ∠D = ∠C. Since AB ∥ DC, ∠A + ∠D = 180° and ∠B + ∠C = 180°, so ∠A = ∠B. Then ∠B + ∠D = ∠B + ∠C = 180°, so the opposite angles B and D are supplementary and ABCD is cyclic (Theorem 10.12). | Q9 The points A, B, C, P lie on the first circle: ∠ACP = ∠ABP (angles in the same segment on chord AP). ∠ABP = ∠DBQ (vertically opposite angles, ABD and PBQ are straight lines). The points B, C, D, Q lie on the second circle: ∠DBQ = ∠DCQ (same segment, chord DQ). So ∠ACP = ∠ABP = ∠DBQ = ∠QCD, that is ∠ACP = ∠QCD.\nQ10 Let the circles on AB and AC (two sides of ΔABC) as diameters meet again at D. ∠ADB = 90° (angle in a semicircle) and ∠ADC = 90° (angle in a semicircle). So ∠ADB + ∠ADC = 180° and BDC is a straight line, that is D lies on the third side BC. | Q11 ABC and ADC are right triangles with right angles at B and D and the common hypotenuse AC. The angle in a semicircle is 90°, and conversely B and D lie on the circle with AC as diameter, so A, B, C, D are concyclic. Then ∠CAD and ∠CBD are angles in the same segment on chord CD, so ∠CAD = ∠CBD. | Q12 Let ABCD be a cyclic parallelogram. Opposite angles of a parallelogram are equal, so ∠A = ∠C; opposite angles of a cyclic quadrilateral are supplementary, so ∠A + ∠C = 180°. So 2∠A = 180° and ∠A = 90°. A parallelogram with one right angle is a rectangle.\nEx 10.6 (Optional): Q1 Let circles with centres O and O′ intersect at A and B. In ΔAOO′ and ΔBOO′: OA = OB (radii), O′A = O′B (radii), OO′ common. So ΔAOO′ ≅ ΔBOO′ (SSS) and ∠OAO′ = ∠OBO′ (CPCT): the line of centres subtends equal angles at the two points of intersection. | Q2 Let the radius be r, the centre O, and the distances of the chords AB (5 cm) and CD (11 cm) from O be x and 6 − x (they are on opposite sides). Then r² = x² + (5/2)² = (6 − x)² + (11/2)². So x² + 6.25 = 36 − 12x + x² + 30.25, which gives 12x = 60 and x = 5. Hence r² = 25 + 6.25 = 31.25 and r = √31.25 = 5√5/2 ≈ 5.59 cm. | Q3 The smaller chord is 6 cm at 4 cm from the centre: r² = 4² + 3² = 25, so r = 5 cm. For the chord of 8 cm: d² = 5² − 4² = 9, so d = 3 cm. The other chord is 3 cm from the centre.\nQ4 Let the sides BA and BC meet the circle at D, A and E, C, with AD = CE (equal chords) and centre O. Join AE. The angle AEC at the circumference subtends arc AC, so ∠AEC = ½∠AOC; ∠DAE = ½∠DOE (chord DE). ∠AEC is the exterior angle of ΔABE at E, so ∠AEC = ∠ABC + ∠BAE, and ∠BAE = ∠DAE (D lies on BA). Therefore ∠ABC = ∠AEC − ∠DAE = ½∠AOC − ½∠DOE = ½(∠AOC − ∠DOE). | Q5 Let ABCD be a rhombus with diagonals meeting at O. The diagonals of a rhombus are perpendicular, so ∠AOB = 90°. A point from which AB subtends 90° lies on the circle with AB as diameter (converse of the angle in a semicircle), so O lies on the circle drawn on AB as diameter. | Q6 The circle through A, B, C meets line CD at E, so ABCE is cyclic and AB ∥ CE. ∠ABC + ∠AEC = 180° (cyclic), and ∠ABC + ∠BCE = 180° (co-interior angles, AB ∥ CE), so ∠AEC = ∠BCE. Draw AP ⊥ CE and BQ ⊥ CE: AP = BQ and ΔAPE ≅ ΔBQC (AAS), so AE = BC. In the parallelogram AD = BC, hence AE = AD. | Q7 Let AC and BD intersect at P and bisect each other. If P were not the centre O, then OP, joining the centre to the mid-point of the chord AC, would be perpendicular to AC, and also perpendicular to BD (the mid-point of BD is also P). Then AC and BD would both be perpendicular to OP at P, so they would be the same line, which is not so. Hence P = O: (i) AC and BD pass through the centre, they are diameters. (ii) The diagonals AC and BD bisect each other and are equal (both diameters), so ABCD is a parallelogram with equal diagonals, a rectangle (also each angle is an angle in a semicircle, 90°). | Q8 D, E, F are the second points where the bisectors of ∠A, ∠B, ∠C meet the circumcircle. ∠EDF = ∠EDA + ∠ADF. ∠EDA = ∠EBA = ½∠B (same segment, chord EA) and ∠ADF = ∠ACF = ½∠C (same segment, chord AF). So ∠EDF = ½(∠B + ∠C) = ½(180° − ∠A) = 90° − ½∠A. In the same way ∠DEF = 90° − ½∠B and ∠DFE = 90° − ½∠C.\nQ9 Let the congruent circles intersect at A and B, and PAQ be a line with P on the first circle and Q on the second. AB is a common chord of both circles, so it is an equal chord in congruent circles and subtends equal angles on the circumference: ∠APB = ∠AQB. In ΔBPQ, ∠BPQ = ∠BQP, so BP = BQ (sides opposite equal angles). | Q10 Let the bisector of ∠A meet the circumcircle of ΔABC at D. ∠BAD = ∠DAC, so the chords BD and DC subtend equal angles at the circumference and are equal: BD = DC. A point equidistant from B and C lies on the perpendicular bisector of BC, so D lies on the perpendicular bisector of BC. The angle bisector and the perpendicular bisector (different lines unless AB = AC) meet in exactly one point, and D lies on both, so they intersect at D, which is on the circumcircle.\nFigures (the redrawn book figure is shown under each of these questions): Ex 10.4 Q4: Fig. 10.25: two concentric circles with centre O; a line cuts the outer circle at A and D and the inner circle at B and C, in the order A, B, C, D. | Ex 10.5 Q1: Fig. 10.36: circle with centre O; OA, OB, OC are drawn with ∠AOB = 60° and ∠BOC = 30°; D is on the lower part of the circle and AD and CD are joined. | Ex 10.5 Q3: Fig. 10.37: circle with centre O; triangle PQR with P on the left, Q at the top, R on the right; PR and OR are drawn; ∠PQR = 100°. | Ex 10.5 Q4: Fig. 10.38: circle through A, B, C, D with D and A on the same arc above chord BC; AB, AC, BD, CD are joined; ∠ABC = 69° and ∠ACB = 31°. | Ex 10.5 Q5: Fig. 10.39: circle with chord BC; A and D lie on the upper arc; AC and BD cross at E; ∠BEC = 130° and ∠ECD = 20°. | Ex 10.5 Q9: Fig. 10.40: two intersecting circles meeting at B and C; the line ABD cuts the left circle at A and the right circle at D, the line PBQ cuts the left circle at P and the right circle at Q; C is joined to A, P, D and Q.",
      "sections": [
        {
          "title": "Exercise 10.1",
          "questions": [
            {
              "video": "circles chords arcs basic terms class 9 maths",
              "id": "mt9en10-101-1",
              "no": 1,
              "text": "Fill in the blanks: (i) The centre of a circle lies in ______ of the circle. (exterior/interior) (ii) A point, whose distance from the centre of a circle is greater than its radius lies in ______ of the circle. (exterior/interior) (iii) The longest chord of a circle is a ______ of the circle. (iv) An arc is a ______ when its ends are the ends of a diameter. (v) Segment of a circle is the region between an arc and ______ of the circle. (vi) A circle divides the plane, on which it lies, in ______ parts."
            },
            {
              "video": "circles chords arcs basic terms class 9 maths",
              "id": "mt9en10-101-2",
              "no": 2,
              "text": "Write True or False: Give reasons for your answers. (i) Line segment joining the centre to any point on the circle is a radius of the circle. (ii) A circle has only finite number of equal chords. (iii) If a circle is divided into three equal arcs, each is a major arc. (iv) A chord of a circle, which is twice as long as its radius, is a diameter of the circle. (v) Sector is the region between the chord and its corresponding arc. (vi) A circle is a plane figure."
            }
          ]
        },
        {
          "title": "Exercise 10.2",
          "questions": [
            {
              "video": "equal chords subtend equal angles at centre class 9",
              "id": "mt9en10-102-1",
              "no": 1,
              "text": "Recall that two circles are congruent if they have the same radii. Prove that equal chords of congruent circles subtend equal angles at their centres."
            },
            {
              "video": "equal chords subtend equal angles at centre class 9",
              "id": "mt9en10-102-2",
              "no": 2,
              "text": "Prove that if chords of congruent circles subtend equal angles at their centres, then the chords are equal."
            }
          ]
        },
        {
          "title": "Exercise 10.3",
          "questions": [
            {
              "video": "circle through three points perpendicular bisector class 9",
              "id": "mt9en10-103-1",
              "no": 1,
              "text": "Draw different pairs of circles. How many points does each pair have in common? What is the maximum number of common points?"
            },
            {
              "video": "circle through three points perpendicular bisector class 9",
              "id": "mt9en10-103-2",
              "no": 2,
              "text": "Suppose you are given a circle. Give a construction to find its centre."
            },
            {
              "video": "circle through three points perpendicular bisector class 9",
              "id": "mt9en10-103-3",
              "no": 3,
              "text": "If two circles intersect at two points, prove that their centres lie on the perpendicular bisector of the common chord."
            }
          ]
        },
        {
          "title": "Exercise 10.4",
          "questions": [
            {
              "video": "equal chords distance from centre class 9 maths",
              "id": "mt9en10-104-1",
              "no": 1,
              "text": "Two circles of radii 5 cm and 3 cm intersect at two points and the distance between their centres is 4 cm. Find the length of the common chord."
            },
            {
              "video": "equal chords distance from centre class 9 maths",
              "id": "mt9en10-104-2",
              "no": 2,
              "text": "If two equal chords of a circle intersect within the circle, prove that the segments of one chord are equal to corresponding segments of the other chord."
            },
            {
              "video": "equal chords distance from centre class 9 maths",
              "id": "mt9en10-104-3",
              "no": 3,
              "text": "If two equal chords of a circle intersect within the circle, prove that the line joining the point of intersection to the centre makes equal angles with the chords."
            },
            {
              "video": "equal chords distance from centre class 9 maths",
              "id": "mt9en10-104-4",
              "no": 4,
              "text": "If a line intersects two concentric circles (circles with the same centre) with centre O at A, B, C and D, prove that AB = CD (see Fig. 10.25)."
            },
            {
              "video": "equal chords distance from centre class 9 maths",
              "id": "mt9en10-104-5",
              "no": 5,
              "text": "Three girls Rejia, Mary and Nilakshi are playing a game by standing on a circle of radius 5 m drawn in a park. Rejia throws a ball to Mary, Mary to Nilakshi, Nilakshi to Rejia. If the distance between Rejia and Mary and between Mary and Nilakshi is 6 m each, what is the distance between Rejia and Nilakshi?"
            },
            {
              "video": "equal chords distance from centre class 9 maths",
              "id": "mt9en10-104-6",
              "no": 6,
              "text": "A circular park of radius 20 m is situated in a colony. Three boys Ankur, Syed and David are sitting at equal distance on its boundary each having a toy telephone in his hands to talk each other. Find the length of the string of each phone."
            }
          ]
        },
        {
          "title": "Exercise 10.5",
          "questions": [
            {
              "video": "angle subtended by arc cyclic quadrilateral class 9 maths",
              "id": "mt9en10-105-1",
              "no": 1,
              "text": "In Fig. 10.36, A, B and C are three points on a circle with centre O such that ∠BOC = 30° and ∠AOB = 60°. If D is a point on the circle other than the arc ABC, find ∠ADC."
            },
            {
              "video": "angle subtended by arc cyclic quadrilateral class 9 maths",
              "id": "mt9en10-105-2",
              "no": 2,
              "text": "A chord of a circle is equal to the radius of the circle. Find the angle subtended by the chord at a point on the minor arc and also at a point on the major arc."
            },
            {
              "video": "angle subtended by arc cyclic quadrilateral class 9 maths",
              "id": "mt9en10-105-3",
              "no": 3,
              "text": "In Fig. 10.37, ∠PQR = 100°, where P, Q and R are points on a circle with centre O. Find ∠OPR."
            },
            {
              "video": "angle subtended by arc cyclic quadrilateral class 9 maths",
              "id": "mt9en10-105-4",
              "no": 4,
              "text": "In Fig. 10.38, ∠ABC = 69°, ∠ACB = 31°, find ∠BDC."
            },
            {
              "video": "angle subtended by arc cyclic quadrilateral class 9 maths",
              "id": "mt9en10-105-5",
              "no": 5,
              "text": "In Fig. 10.39, A, B, C and D are four points on a circle. AC and BD intersect at a point E such that ∠BEC = 130° and ∠ECD = 20°. Find ∠BAC."
            },
            {
              "video": "angle subtended by arc cyclic quadrilateral class 9 maths",
              "id": "mt9en10-105-6",
              "no": 6,
              "text": "ABCD is a cyclic quadrilateral whose diagonals intersect at a point E. If ∠DBC = 70°, ∠BAC is 30°, find ∠BCD. Further, if AB = BC, find ∠ECD."
            },
            {
              "video": "angle subtended by arc cyclic quadrilateral class 9 maths",
              "id": "mt9en10-105-7",
              "no": 7,
              "text": "If diagonals of a cyclic quadrilateral are diameters of the circle through the vertices of the quadrilateral, prove that it is a rectangle."
            },
            {
              "video": "angle subtended by arc cyclic quadrilateral class 9 maths",
              "id": "mt9en10-105-8",
              "no": 8,
              "text": "If the non-parallel sides of a trapezium are equal, prove that it is cyclic."
            },
            {
              "video": "angle subtended by arc cyclic quadrilateral class 9 maths",
              "id": "mt9en10-105-9",
              "no": 9,
              "text": "Two circles intersect at two points B and C. Through B, two line segments ABD and PBQ are drawn to intersect the circles at A, D and P, Q respectively (see Fig. 10.40). Prove that ∠ACP = ∠QCD."
            },
            {
              "video": "angle subtended by arc cyclic quadrilateral class 9 maths",
              "id": "mt9en10-105-10",
              "no": 10,
              "text": "If circles are drawn taking two sides of a triangle as diameters, prove that the point of intersection of these circles lie on the third side."
            },
            {
              "video": "angle subtended by arc cyclic quadrilateral class 9 maths",
              "id": "mt9en10-105-11",
              "no": 11,
              "text": "ABC and ADC are two right triangles with common hypotenuse AC. Prove that ∠CAD = ∠CBD."
            },
            {
              "video": "angle subtended by arc cyclic quadrilateral class 9 maths",
              "id": "mt9en10-105-12",
              "no": 12,
              "text": "Prove that a cyclic parallelogram is a rectangle."
            }
          ]
        },
        {
          "title": "Exercise 10.6 (Optional)",
          "questions": [
            {
              "video": "circles proofs class 9 maths",
              "id": "mt9en10-106-1",
              "no": 1,
              "text": "Prove that the line of centres of two intersecting circles subtends equal angles at the two points of intersection."
            },
            {
              "video": "circles proofs class 9 maths",
              "id": "mt9en10-106-2",
              "no": 2,
              "text": "Two chords AB and CD of lengths 5 cm and 11 cm respectively of a circle are parallel to each other and are on opposite sides of its centre. If the distance between AB and CD is 6 cm, find the radius of the circle."
            },
            {
              "video": "circles proofs class 9 maths",
              "id": "mt9en10-106-3",
              "no": 3,
              "text": "The lengths of two parallel chords of a circle are 6 cm and 8 cm. If the smaller chord is at distance 4 cm from the centre, what is the distance of the other chord from the centre?"
            },
            {
              "video": "circles proofs class 9 maths",
              "id": "mt9en10-106-4",
              "no": 4,
              "text": "Let the vertex of an angle ABC be located outside a circle and let the sides of the angle intersect equal chords AD and CE with the circle. Prove that ∠ABC is equal to half the difference of the angles subtended by the chords AC and DE at the centre."
            },
            {
              "video": "circles proofs class 9 maths",
              "id": "mt9en10-106-5",
              "no": 5,
              "text": "Prove that the circle drawn with any side of a rhombus as diameter, passes through the point of intersection of its diagonals."
            },
            {
              "video": "circles proofs class 9 maths",
              "id": "mt9en10-106-6",
              "no": 6,
              "text": "ABCD is a parallelogram. The circle through A, B and C intersect CD (produced if necessary) at E. Prove that AE = AD."
            },
            {
              "video": "circles proofs class 9 maths",
              "id": "mt9en10-106-7",
              "no": 7,
              "text": "AC and BD are chords of a circle which bisect each other. Prove that (i) AC and BD are diameters, (ii) ABCD is a rectangle."
            },
            {
              "video": "circles proofs class 9 maths",
              "id": "mt9en10-106-8",
              "no": 8,
              "text": "Bisectors of angles A, B and C of a triangle ABC intersect its circumcircle at D, E and F respectively. Prove that the angles of the triangle DEF are 90° – ½A, 90° – ½B and 90° – ½C."
            },
            {
              "video": "circles proofs class 9 maths",
              "id": "mt9en10-106-9",
              "no": 9,
              "text": "Two congruent circles intersect each other at points A and B. Through A any line segment PAQ is drawn so that P, Q lie on the two circles. Prove that BP = BQ."
            },
            {
              "video": "circles proofs class 9 maths",
              "id": "mt9en10-106-10",
              "no": 10,
              "text": "In any triangle ABC, if the angle bisector of ∠A and perpendicular bisector of BC intersect, prove that they intersect on the circumcircle of the triangle ABC."
            }
          ]
        }
      ]
    },
    {
      "no": 11,
      "title": "Heron's Formula",
      "kind": "Geometry",
      "context": "Chapter 11: Heron’s Formula (Class 9 Mathematics, SEBA, English medium; NCERT chapter 12). Exercises 12.1 and 12.2 (the book calls them Exercise 12.1 and 12.2). Answer in simple English and show every step, including s, (s − a), (s − b), (s − c) and the final square root. Give the answer in simplest surd form and also as a decimal when it is needed (use √2 = 1.414, √3 = 1.732, √5 = 2.236, √6 = 2.449, √11 = 3.317, √15 = 3.873, √35 = 5.916). Where a question refers to a figure, the figure is described in square brackets; the textbook figure is the final reference.\nIdeas and formulas. Area of a triangle = 1/2 × base × height. For a right triangle use the two sides about the right angle. For an equilateral triangle of side a, height = (√3/2) a and area = (√3/4) a². For an isosceles triangle with equal sides a and base b, the height is √(a² − b²/4). When the three sides are known but the height is not, use Heron’s formula: area = √[ s (s − a)(s − b)(s − c) ], where a, b, c are the sides and s = (a + b + c)/2 is the semi-perimeter (Heron lived about 10 AD in Alexandria; the formula is also called Hero’s formula). Check: a right triangle with sides 32 m, 24 m, 40 m: s = 48 and the area = √(48 × 8 × 24 × 16) = 384 m², which equals 1/2 × 32 × 24.\nUseful steps: (1) write the three sides in the same unit; (2) find s; (3) find s − a, s − b, s − c; (4) multiply the four numbers and simplify the root by taking out perfect squares. If the perimeter and two sides are given, the third side = perimeter − (sum of the two sides). If sides are in a ratio p : q : r and the perimeter is P, then the sides are p x, q x, r x with x = P/(p + q + r). Quadrilaterals: split a quadrilateral by a diagonal into two triangles (when the sides and one diagonal are known, or when a diagonal can be found by Pythagoras theorem) and add the two areas. A parallelogram or a rhombus is split into two congruent triangles by a diagonal. Area of a parallelogram = base × height. Area of a trapezium = 1/2 × (sum of parallel sides) × height. 1 hectare = 10000 m².\nAnswer key, Ex 12.1: Q1 Equilateral triangle of side a: s = 3a/2, so s − a = a/2 (three times). Area = √(3a/2 × a/2 × a/2 × a/2) = (√3/4) a². Perimeter 180 cm gives a = 60 cm, so area = (√3/4) × 3600 = 900√3 cm² ≈ 1558.8 cm². | Q2 Sides 122, 22 and 120 m: s = 264/2 = 132. s − a = 10, s − b = 110, s − c = 12. Area = √(132 × 10 × 110 × 12) = √1742400 = 1320 m². (Check: 22 and 120 are the sides about a right angle: 1/2 × 22 × 120 = 1320.) Earning for one wall = Rs 5000 per m² per year, so for 3 months (1/4 year) rent = 1320 × 5000 × 3/12 = Rs 16,50,000. | Q3 Sides 15, 11, 6 m: s = 16; s − a = 1, s − b = 5, s − c = 10. Area = √(16 × 1 × 5 × 10) = √800 = 20√2 ≈ 28.28 m².\nQ4 Third side = 42 − (18 + 10) = 14 cm. s = 21; s − a = 3, s − b = 11, s − c = 7. Area = √(21 × 3 × 11 × 7) = √4851 = 21√11 ≈ 69.65 cm². | Q5 12 + 17 + 25 = 54 and 540/54 = 10, so the sides are 120, 170 and 250 cm. s = 270; s − a = 150, s − b = 100, s − c = 20. Area = √(270 × 150 × 100 × 20) = √81000000 = 9000 cm². | Q6 Equal sides 12 and 12, so the base = 30 − 24 = 6 cm. s = 15; s − a = 3, s − b = 3, s − c = 9. Area = √(15 × 3 × 3 × 9) = 9√15 ≈ 34.86 cm². | Q7 Perimeter 24 so side = 8 cm. Area = (√3/4) × 8² = 16√3 ≈ 27.71 cm². (By Heron: s = 12, √(12 × 4 × 4 × 4) = 16√3.) | Q8 The third side = √(13² − 5²) = 12 cm. Area = 1/2 × 5 × 12 = 30 cm². (By Heron: s = 15, √(15 × 2 × 10 × 3) = 30.)\nEx 12.2: Q1 Join BD. In the right triangle BCD (∠C = 90°): BD = √(12² + 5²) = 13 m and ar(BCD) = 1/2 × 12 × 5 = 30 m². Triangle ABD has sides 9, 8, 13 m: s = 15; s − a = 6, s − b = 7, s − c = 2; area = √(15 × 6 × 7 × 2) = √1260 = 6√35 ≈ 35.50 m². Area of the park = 30 + 35.50 ≈ 65.5 m². | Q2 Triangle ABC has sides 3, 4, 5 (right-angled at B), area = 1/2 × 3 × 4 = 6 cm². Triangle ACD has sides 5, 4, 5: s = 7; area = √(7 × 2 × 3 × 2) = √84 = 2√21 ≈ 9.17 cm². Total ≈ 15.17 cm² (about 15.2 cm²).\nQ3 Read the figure as: I is an isosceles triangle with sides 5 cm, 5 cm and 1 cm; II is a rectangle 6.5 cm × 1 cm; III is an isosceles trapezium with parallel sides 1 cm and 2 cm and slanting sides 1 cm; IV and V are two equal triangles, each with a base of 6 cm and a height of 1.5 cm. Area of I: s = 5.5, √(5.5 × 0.5 × 0.5 × 4.5) = √6.1875 ≈ 2.49 cm². Area of II = 6.5 × 1 = 6.5 cm². Area of III: the trapezium splits into an equilateral triangle of side 1 cm and a parallelogram with base 1 cm; its height is √3/2 cm, so area = 1/2 × (1 + 2) × √3/2 = 3√3/4 ≈ 1.30 cm². Area of IV = area of V = 1/2 × 6 × 1.5 = 4.5 cm² each. Total = 2.49 + 6.5 + 1.30 + 4.5 + 4.5 ≈ 19.29 cm². (The textbook’s figure is the final reference for the measurements: the wing figures above follow the 6 cm and 1.5 cm marks in it.)\nQ4 Triangle with sides 26, 28, 30 cm: s = 42; s − a = 16, s − b = 14, s − c = 12. Area = √(42 × 16 × 14 × 12) = √112896 = 336 cm². The parallelogram has the same area and base 28 cm, so 28 × h = 336 and h = 12 cm. | Q5 The diagonals of a rhombus bisect each other at right angles, but here use the triangle method: the longer diagonal 48 m divides the rhombus into two triangles with sides 30, 30 and 48 m. s = 54; s − a = 24, s − b = 24, s − c = 6. Area of one triangle = √(54 × 24 × 24 × 6) = √186624 = 432 m². Area of the field = 2 × 432 = 864 m². Each cow gets 864/18 = 48 m². | Q6 Each piece (20, 50, 50): s = 60; s − a = 40, s − b = 10, s − c = 10. Area = √(60 × 40 × 10 × 10) = √240000 = 200√6 ≈ 489.9 cm². There are 10 pieces in two colours, so 5 of each: 5 × 200√6 = 1000√6 ≈ 2449.5 cm² of cloth of each colour.\nQ7 The square has diagonal 32 cm, so its area = 1/2 × 32 × 32 = 512 cm² (the same as (diagonal)²/2). The diagonal divides it into two congruent triangles I and II, so shade I = 256 cm² and shade II = 256 cm². Triangle III has sides 6, 6, 8 cm: s = 10; area = √(10 × 4 × 4 × 2) = √320 = 8√5 ≈ 17.89 cm². So shades I, II and III need 256 cm², 256 cm² and about 17.89 cm². | Q8 Each tile has sides 9, 28, 35 cm: s = 36; s − a = 27, s − b = 8, s − c = 1. Area = √(36 × 27 × 8 × 1) = √7776 = 36√6 ≈ 88.18 cm². For 16 tiles: 16 × 88.18 ≈ 1410.9 cm². Cost at 50 paise (Rs 0.50) per cm² = 1410.9 × 0.5 ≈ Rs 705.45. | Q9 Draw a line through one end of the shorter parallel side parallel to the non-parallel side of 14 m. It cuts the trapezium into a parallelogram and a triangle. The triangle has sides 13 m, 14 m and 25 − 10 = 15 m: s = 21; area = √(21 × 8 × 7 × 6) = 84 m². Its height on the 15 m base is h = 2 × 84/15 = 11.2 m, which is also the height of the trapezium. Area of the trapezium = 1/2 × (25 + 10) × 11.2 = 196 m².\nFigures (the redrawn book figure is shown under each of these questions): Ex 12.1 Q2: Fig. 12.9: the triangular side wall of the flyover, with sides 122 m (the slanting side), 22 m (the vertical side) and 120 m (the base). | Ex 12.1 Q3: Fig. 12.10: the triangular side wall of the slide, with the sides 15 m (bottom), 11 m (the long slanting side) and 6 m (the short slanting side). | Ex 12.2 Q3: Fig. 12.15: an aeroplane made of five pieces. I is a triangle at the top (the nose) of height 5 cm, with its base 1 cm wide. II is a rectangle 6.5 cm long and 1 cm wide. III is a trapezium at the bottom with parallel sides 1 cm and 2 cm and slanting sides 1 cm each. IV and V are two equal triangular wings: each wing has a horizontal side of 6 cm along the top of the rectangle and a vertical side of 1.5 cm at the rectangle. | Ex 12.2 Q6: Fig. 12.16: an umbrella whose canopy is made of 10 triangular pieces in two alternating colours. One piece shows its sides: 50 cm for each slanting side and 20 cm for the base. | Ex 12.2 Q7: Fig. 12.17: a kite. The square has a horizontal diagonal that cuts it into two triangles, I (upper) and II (lower), and a vertical line from the top to the bottom corner. A small isosceles triangle III is attached at the bottom corner, with its base 8 cm. | Ex 12.2 Q8: Fig. 12.18: a star-shaped floral design made of 16 triangular tiles around a centre point. Each tile has sides 28 cm, 9 cm and 35 cm.",
      "sections": [
        {
          "title": "Exercise 12.1",
          "questions": [
            {
              "video": "heron formula area of triangle class 9 maths",
              "id": "mt9en11-121-1",
              "no": 1,
              "text": "A traffic signal board, indicating ‘SCHOOL AHEAD’, is an equilateral triangle with side ‘a’. Find the area of the signal board, using Heron’s formula. If its perimeter is 180 cm, what will be the area of the signal board?"
            },
            {
              "video": "heron formula area of triangle class 9 maths",
              "id": "mt9en11-121-2",
              "no": 2,
              "text": "The triangular side walls of a flyover have been used for advertisements. The sides of the walls are 122 m, 22 m and 120 m (see Fig. 12.9). The advertisements yield an earning of Rs 5000 per m² per year. A company hired one of its walls for 3 months. How much rent did it pay?"
            },
            {
              "video": "heron formula area of triangle class 9 maths",
              "id": "mt9en11-121-3",
              "no": 3,
              "text": "There is a slide in a park. One of its side walls has been painted in some colour with a message “KEEP THE PARK GREEN AND CLEAN” (see Fig. 12.10). If the sides of the wall are 15 m, 11 m and 6 m, find the area painted in colour."
            },
            {
              "video": "heron formula area of triangle class 9 maths",
              "id": "mt9en11-121-4",
              "no": 4,
              "text": "Find the area of a triangle two sides of which are 18 cm and 10 cm and the perimeter is 42 cm."
            },
            {
              "video": "heron formula area of triangle class 9 maths",
              "id": "mt9en11-121-5",
              "no": 5,
              "text": "Sides of a triangle are in the ratio of 12 : 17 : 25 and its perimeter is 540 cm. Find its area."
            },
            {
              "video": "heron formula area of triangle class 9 maths",
              "id": "mt9en11-121-6",
              "no": 6,
              "text": "An isosceles triangle has perimeter 30 cm and each of the equal sides is 12 cm. Find the area of the triangle."
            },
            {
              "video": "heron formula area of triangle class 9 maths",
              "id": "mt9en11-121-7",
              "no": 7,
              "text": "Find the area of an equilateral triangle whose perimeter is 24 cm."
            },
            {
              "video": "heron formula area of triangle class 9 maths",
              "id": "mt9en11-121-8",
              "no": 8,
              "text": "The length of hypotenuse of a right angled triangle is 13 and the length of another side is 5 cm. Find its area."
            }
          ]
        },
        {
          "title": "Exercise 12.2",
          "questions": [
            {
              "video": "area of quadrilateral using heron formula class 9",
              "id": "mt9en11-122-1",
              "no": 1,
              "text": "A park, in the shape of a quadrilateral ABCD, has ∠C = 90°, AB = 9 m, BC = 12 m, CD = 5 m and AD = 8 m. How much area does it occupy?"
            },
            {
              "video": "area of quadrilateral using heron formula class 9",
              "id": "mt9en11-122-2",
              "no": 2,
              "text": "Find the area of a quadrilateral ABCD in which AB = 3 cm, BC = 4 cm, CD = 4 cm, DA = 5 cm and AC = 5 cm."
            },
            {
              "video": "area of quadrilateral using heron formula class 9",
              "id": "mt9en11-122-3",
              "no": 3,
              "text": "Radha made a picture of an aeroplane with coloured paper as shown in Fig. 12.15. Find the total area of the paper used."
            },
            {
              "video": "area of quadrilateral using heron formula class 9",
              "id": "mt9en11-122-4",
              "no": 4,
              "text": "A triangle and a parallelogram have the same base and the same area. If the sides of the triangle are 26 cm, 28 cm and 30 cm, and the parallelogram stands on the base 28 cm, find the height of the parallelogram."
            },
            {
              "video": "area of quadrilateral using heron formula class 9",
              "id": "mt9en11-122-5",
              "no": 5,
              "text": "A rhombus shaped field has green grass for 18 cows to graze. If each side of the rhombus is 30 m and its longer diagonal is 48 m, how much area of grass field will each cow be getting?"
            },
            {
              "video": "area of quadrilateral using heron formula class 9",
              "id": "mt9en11-122-6",
              "no": 6,
              "text": "An umbrella is made by stitching 10 triangular pieces of cloth of two different colours (see Fig. 12.16), each piece measuring 20 cm, 50 cm and 50 cm. How much cloth of each colour is required for the umbrella?"
            },
            {
              "video": "area of quadrilateral using heron formula class 9",
              "id": "mt9en11-122-7",
              "no": 7,
              "text": "A kite in the shape of a square with a diagonal 32 cm and an isosceles triangle of base 8 cm and sides 6 cm each is to be made of three different shades as shown in Fig. 12.17. How much paper of each shade has been used in it?"
            },
            {
              "video": "area of quadrilateral using heron formula class 9",
              "id": "mt9en11-122-8",
              "no": 8,
              "text": "A floral design on a floor is made up of 16 tiles which are triangular, the sides of the triangle being 9 cm, 28 cm and 35 cm (see Fig. 12.18). Find the cost of polishing the tiles at the rate of 50p per cm²."
            },
            {
              "video": "area of quadrilateral using heron formula class 9",
              "id": "mt9en11-122-9",
              "no": 9,
              "text": "A field is in the shape of a trapezium whose parallel sides are 25 m and 10 m. The non-parallel sides are 14 m and 13 m. Find the area of the field."
            }
          ]
        }
      ]
    },
    {
      "no": 12,
      "title": "Surface Areas and Volumes",
      "kind": "Mensuration",
      "context": "Chapter 12: Surface Areas and Volumes (Class 9 Mathematics, SEBA, English medium; NCERT chapter 13). Exercises 13.1 to 13.8 and the optional Exercise 13.9 (the book says 13.9 is not from the examination point of view). Answer in simple English and show every step: write the formula, put the numbers in, and give the answer with its unit. Use π = 22/7 unless the question gives another value (3.14 in a few questions). Where a question refers to a figure, the figure is described in square brackets; the textbook figure is the final reference.\nFormulas (l, b, h = length, breadth, height; a = edge; r = radius; l = slant height of a cone). Cuboid: lateral surface area = 2h(l + b); total surface area = 2(lb + bh + hl); volume = l × b × h; diagonal = √(l² + b² + h²). Cube: lateral surface area = 4a²; total surface area = 6a²; volume = a³. Right circular cylinder: curved surface area = 2πrh; total surface area = 2πr(r + h); volume = πr²h. Right circular cone: slant height l = √(r² + h²); curved surface area = πrl; total surface area = πr(l + r); volume = 1/3 πr²h. Sphere: surface area = 4πr²; volume = 4/3 πr³. Hemisphere: curved surface area = 2πr²; total surface area = 3πr²; volume = 2/3 πr³.\nUseful reminders: the lateral (or curved) surface area is the area of the sides only, the total surface area also includes the top and bottom. A box open at the top has area lb + 2h(l + b). Volume of a solid = space it occupies; capacity of a container = volume of what it can hold. 1 m³ = 1000 litres, 1 cm³ = 1 ml, 1000 cm³ = 1 litre, 1 m³ = 1 kilolitre = 1000000 cm³. Cost = area (or volume) × rate. Mass = volume × density. Number of small solids that fit or can be made from a big one = volume of big ÷ volume of small. Moving a solid by rolling: area covered in one turn = curved surface area of the roller. A change of diameter or radius by a ratio k changes the surface area by k² and the volume by k³.\nAnswer key, Ex 13.1: Q1 Box open at top (l = 1.5, b = 1.25, h = 0.65 m): (i) area = lb + 2h(l + b) = 1.875 + 2 × 0.65 × 2.75 = 1.875 + 3.575 = 5.45 m². (ii) cost = 5.45 × 20 = Rs 109. | Q2 Walls: 2h(l + b) = 2 × 3 × 9 = 54 m². Ceiling: 5 × 4 = 20 m². Total 74 m². Cost = 74 × 7.50 = Rs 555. | Q3 Cost of painting walls = Rs 15000 at Rs 10 per m², so lateral surface area = 1500 m². Perimeter of floor = 250 m, so 250 × h = 1500 and h = 6 m. | Q4 Surface area of one brick = 2(22.5 × 10 + 10 × 7.5 + 7.5 × 22.5) = 2(225 + 75 + 168.75) = 937.5 cm². Paint covers 9.375 m² = 93750 cm². Number of bricks = 93750 ÷ 937.5 = 100.\nQ5 Cube (edge 10 cm): lateral surface area = 4 × 100 = 400 cm²; total = 600 cm². Cuboid (12.5, 10, 8 cm): lateral = 2 × 8 × (12.5 + 10) = 360 cm²; total = 2(125 + 80 + 100) = 610 cm². (i) The cube has the greater lateral surface area, by 400 − 360 = 40 cm². (ii) The cube has the smaller total surface area, by 610 − 600 = 10 cm². | Q6 (i) All six faces: 2(30 × 25 + 25 × 25 + 25 × 30) = 2(750 + 625 + 750) = 4250 cm². (ii) Tape for the 12 edges = 4(30 + 25 + 25) = 320 cm. | Q7 Bigger box: 2(25 × 20 + 20 × 5 + 5 × 25) = 2(500 + 100 + 125) = 1450 cm²; with 5% extra = 1522.5 cm². Smaller box: 2(15 × 12 + 12 × 5 + 5 × 15) = 2(180 + 60 + 75) = 630 cm²; with 5% extra = 661.5 cm². For 250 of each: 250 × (1522.5 + 661.5) = 546000 cm². Cost = 546000 ÷ 1000 × 4 = Rs 2184. | Q8 Four sides + top = 2 × 2.5 × (4 + 3) + 4 × 3 = 35 + 12 = 47 m² of tarpaulin.\nEx 13.2: Q1 2πrh = 88 with h = 14: 2 × 22/7 × r × 14 = 88, so 88r = 88, r = 1 cm and diameter = 2 cm. | Q2 r = 0.7 m, h = 1 m. Closed tank: 2πr(r + h) = 2 × 22/7 × 0.7 × 1.7 = 4.4 × 1.7 = 7.48 m². | Q3 Length 77 cm, inner radius 2 cm, outer radius 2.2 cm. (i) Inner curved surface area = 2π × 2 × 77 = 968 cm². (ii) Outer curved surface area = 2π × 2.2 × 77 = 1064.8 cm². (iii) The two circular ring-shaped ends have area 2 × π(2.2² − 2²) = 2 × 22/7 × 0.84 = 5.28 cm². Total surface area = 968 + 1064.8 + 5.28 = 2038.08 cm². | Q4 r = 42 cm, length 120 cm. One turn covers 2π × 42 × 120 = 31680 cm². 500 turns cover 15840000 cm² = 1584 m². | Q5 r = 0.25 m, h = 3.5 m. CSA = 2 × 22/7 × 0.25 × 3.5 = 5.5 m². Cost = 5.5 × 12.50 = Rs 68.75. | Q6 2 × 22/7 × 0.7 × h = 4.4, so 4.4h = 4.4 and h = 1 m.\nQ7 r = 1.75 m, h = 10 m. (i) CSA = 2 × 22/7 × 1.75 × 10 = 110 m². (ii) Cost = 110 × 40 = Rs 4400. | Q8 r = 2.5 cm = 0.025 m, length 28 m. Radiating surface = 2 × 22/7 × 0.025 × 28 = 4.4 m². | Q9 r = 2.1 m, h = 4.5 m. (i) CSA = 2 × 22/7 × 2.1 × 4.5 = 59.4 m². (ii) Total surface area of the closed tank = 2πr(r + h) = 2 × 22/7 × 2.1 × 6.6 = 87.12 m². This is 11/12 of the steel used (1/12 was wasted), so steel actually used = 87.12 × 12/11 = 95.04 m². | Q10 The cloth covers only the curved surface, with a margin of 2.5 cm at the top and at the bottom, so its height = 30 + 2.5 + 2.5 = 35 cm. r = 10 cm. Area = 2 × 22/7 × 10 × 35 = 2200 cm². | Q11 A penholder is a cylinder with a base (open at the top): area = 2πrh + πr² = 2 × 22/7 × 3 × 10.5 + 22/7 × 9 = 198 + 28.29 = 226.29 cm² (= 1584/7). For 35 penholders = 7920 cm² of cardboard.\nEx 13.3: Q1 r = 5.25 cm, l = 10 cm. CSA = πrl = 22/7 × 5.25 × 10 = 165 cm². | Q2 r = 12 m, l = 21 m. TSA = πr(l + r) = 22/7 × 12 × 33 = 1244.57 m² (= 8712/7). | Q3 (i) πrl = 308 with l = 14: 22/7 × r × 14 = 308, 44r = 308, r = 7 cm. (ii) TSA = πr(l + r) = 22/7 × 7 × 21 = 462 cm². | Q4 h = 10 m, r = 24 m. (i) l = √(h² + r²) = √(100 + 576) = √676 = 26 m. (ii) CSA = 22/7 × 24 × 26 = 1961.14 m². Cost = 1961.14 × 70 = Rs 137280. | Q5 h = 8 m, r = 6 m, so l = √(64 + 36) = 10 m. Area of tarpaulin = πrl = 3.14 × 6 × 10 = 188.4 m². Length of 3 m wide tarpaulin = 188.4 ÷ 3 = 62.8 m. With 20 cm extra, length = 62.8 + 0.2 = 63 m. | Q6 r = 7 m, l = 25 m. CSA = 22/7 × 7 × 25 = 550 m². Rate Rs 210 per 100 m² = Rs 2.10 per m². Cost = 550 × 2.10 = Rs 1155. | Q7 l = √(7² + 24²) = 25 cm. CSA of one cap = 22/7 × 7 × 25 = 550 cm². For 10 caps = 5500 cm². | Q8 r = 20 cm = 0.2 m, h = 1 m, l = √(h² + r²) = √(1 + 0.04) = √1.04 = 1.02 m. CSA of one cone = 3.14 × 0.2 × 1.02 = 0.64056 m². For 50 cones = 32.028 m². Cost = 32.028 × 12 = Rs 384.34 (about Rs 384.34).\nEx 13.4: Q1 4πr²: (i) r = 10.5: 4 × 22/7 × 110.25 = 1386 cm². (ii) r = 5.6: 4 × 22/7 × 31.36 = 394.24 cm². (iii) r = 14: 4 × 22/7 × 196 = 2464 cm². | Q2 (i) r = 7: 4 × 22/7 × 49 = 616 cm². (ii) r = 10.5: 1386 cm². (iii) r = 1.75 m: 4 × 22/7 × 3.0625 = 38.5 m². | Q3 Total surface area of a hemisphere = 3πr² = 3 × 3.14 × 100 = 942 cm². | Q4 Ratio = 4π(7)² : 4π(14)² = 49 : 196 = 1 : 4. | Q5 Inner curved surface = 2πr² with r = 5.25 cm: 2 × 22/7 × 27.5625 = 173.25 cm². Cost = 173.25 × 16/100 = Rs 27.72. | Q6 4πr² = 154, so r² = 154 × 7/(4 × 22) = 12.25 and r = 3.5 cm. | Q7 Radius of moon : radius of earth = 1 : 4, so ratio of surface areas = 1² : 4² = 1 : 16. | Q8 Outer radius = 5 + 0.25 = 5.25 cm. Outer CSA = 2πr² = 2 × 22/7 × 27.5625 = 173.25 cm². | Q9 The sphere touches the cylinder, so the cylinder has radius r and height 2r. (i) Surface area of the sphere = 4πr². (ii) CSA of the cylinder = 2πr × 2r = 4πr². (iii) The ratio is 4πr² : 4πr² = 1 : 1.\nEx 13.5: Q1 One box = 4 × 2.5 × 1.5 = 15 cm³. Packet of 12 boxes = 180 cm³. | Q2 Volume = 6 × 5 × 4.5 = 135 m³ = 135 × 1000 = 135000 litres. | Q3 l × b × h = 380: 10 × 8 × h = 380, so h = 4.75 m. | Q4 Volume = 8 × 6 × 3 = 144 m³. Cost = 144 × 30 = Rs 4320. | Q5 50000 litres = 50 m³. 2.5 × b × 10 = 50, so b = 2 m. | Q6 Tank volume = 20 × 15 × 6 = 1800 m³ = 1800000 litres. Water needed per day = 4000 × 150 = 600000 litres. Days = 1800000 ÷ 600000 = 3 days. | Q7 Volume of godown = 40 × 25 × 15 = 15000 m³. One crate = 1.5 × 1.25 × 0.5 = 0.9375 m³. Number of crates = 15000 ÷ 0.9375 = 16000. | Q8 Volume of the big cube = 12³ = 1728 cm³. Each of the eight cubes has volume 1728 ÷ 8 = 216 cm³, so its side = 6 cm. Surface area of the big cube = 6 × 144 = 864 cm²; of a small cube = 6 × 36 = 216 cm². Ratio of the surface areas = 864 : 216 = 4 : 1. | Q9 Speed = 2 km per hour = 2000 m per 60 min = 100/3 m per minute. Water in one minute = 3 × 40 × 100/3 = 4000 m³.\nEx 13.6: Q1 2πr = 132, so r = 132 × 7/(2 × 22) = 21 cm. Volume = 22/7 × 21 × 21 × 25 = 34650 cm³ = 34.65 litres. | Q2 R = 14 cm, r = 12 cm, length 35 cm. Volume of wood = π(R² − r²) × 35 = 22/7 × (196 − 144) × 35 = 22/7 × 52 × 35 = 5720 cm³. Mass = 5720 × 0.6 = 3432 g = 3.432 kg. | Q3 Tin can: 5 × 4 × 15 = 300 cm³. Plastic cylinder: r = 3.5 cm, h = 10 cm: 22/7 × 12.25 × 10 = 385 cm³. The plastic cylinder has the greater capacity, by 385 − 300 = 85 cm³. | Q4 (i) 2πrh = 94.2: 2 × 3.14 × r × 5 = 94.2, so 31.4 r = 94.2 and r = 3 cm. (ii) Volume = 3.14 × 9 × 5 = 141.3 cm³. | Q5 (i) Area = cost ÷ rate = 2200 ÷ 20 = 110 m². (ii) 2πr × 10 = 110, so r = 110 × 7/(2 × 22 × 10) = 1.75 m. (iii) Capacity = 22/7 × 1.75² × 10 = 96.25 m³ = 96250 litres. | Q6 15.4 litres = 0.0154 m³. πr² × 1 = 0.0154, so r² = 0.0154 × 7/22 = 0.0049 and r = 0.07 m. Metal sheet = 2πr(r + h) = 2 × 22/7 × 0.07 × 1.07 = 0.4708 m². | Q7 Length = 14 cm = 140 mm. Graphite: radius 0.5 mm, volume = 22/7 × 0.25 × 140 = 110 mm³ = 0.11 cm³. Whole pencil: radius 3.5 mm, volume = 22/7 × 12.25 × 140 = 5390 mm³. Wood = 5390 − 110 = 5280 mm³ = 5.28 cm³. | Q8 Volume of soup per patient = 22/7 × 3.5² × 4 = 154 cm³. For 250 patients = 38500 cm³ = 38.5 litres.\nEx 13.7: Q1 (i) 1/3 × 22/7 × 36 × 7 = 264 cm³. (ii) 1/3 × 22/7 × 12.25 × 12 = 154 cm³. | Q2 (i) r = 7 cm, l = 25 cm, so h = √(625 − 49) = 24 cm. Volume = 1/3 × 22/7 × 49 × 24 = 1232 cm³ = 1.232 litres. (ii) h = 12 cm, l = 13 cm, so r = √(169 − 144) = 5 cm. Volume = 1/3 × 22/7 × 25 × 12 = 2200/7 = 314.29 cm³ = 0.314 litre. | Q3 1/3 × 3.14 × r² × 15 = 1570, so 15.7 r² = 1570, r² = 100 and r = 10 cm. | Q4 1/3 × π × r² × 9 = 48π, so 3r² = 48, r² = 16, r = 4 cm and diameter = 8 cm. | Q5 r = 1.75 m, h = 12 m. Volume = 1/3 × 22/7 × 3.0625 × 12 = 38.5 m³ = 38.5 kilolitres. | Q6 r = 14 cm. (i) 1/3 × 22/7 × 196 × h = 9856, so h = 9856 × 3 ÷ 616 = 48 cm. (ii) l = √(48² + 14²) = √2500 = 50 cm. (iii) CSA = 22/7 × 14 × 50 = 2200 cm².\nQ7 Revolving about the side 12 cm gives a cone with h = 12 cm, r = 5 cm (slant height 13 cm). Volume = 1/3 × 22/7 × 25 × 12 = 2200/7 ≈ 314.29 cm³ (= 100π cm³). | Q8 Revolving about the side 5 cm gives a cone with h = 5 cm, r = 12 cm. Volume = 1/3 × 22/7 × 144 × 5 = 5280/7 ≈ 754.29 cm³ (= 240π cm³). Ratio of the volumes (Q7 : Q8) = 100π : 240π = 5 : 12. | Q9 r = 5.25 m, h = 3 m. Volume = 1/3 × 22/7 × 5.25² × 3 = 86.625 m³. Slant height l = √(5.25² + 3²) = √36.5625 ≈ 6.05 m. Canvas = CSA = πrl = 22/7 × 5.25 × 6.05 ≈ 99.8 m² (about 99.77 m²).\nEx 13.8: Q1 4/3 πr³: (i) r = 7: 4/3 × 22/7 × 343 = 1437.33 cm³ (= 4312/3). (ii) r = 0.63 m: 4/3 × 22/7 × 0.250047 = 1.048 m³ (about 1.0478 m³). | Q2 (i) d = 28, r = 14 cm: 4/3 × 22/7 × 2744 = 11498.67 cm³. (ii) d = 0.21 m, r = 0.105 m: 4/3 × 22/7 × 0.001157625 = 0.004851 m³. | Q3 r = 2.1 cm. Volume = 4/3 × 22/7 × 9.261 = 38.808 cm³. Mass = 8.9 × 38.808 = 345.39 g (about 345.4 g). | Q4 Radius of moon : radius of earth = 1 : 4, so volume of moon : volume of earth = 1³ : 4³ = 1 : 64. The moon’s volume is 1/64 of the earth’s. | Q5 r = 5.25 cm. Volume = 2/3 × 22/7 × 5.25³ = 303.19 cm³ = 0.303 litre (about 0.3 litre). | Q6 Outer radius = 1 + 0.01 = 1.01 m (1 cm = 0.01 m). Volume of iron = 2/3 π(1.01³ − 1³) = 2/3 × 22/7 × 0.030301 = 0.0635 m³ (about 0.06349 m³). | Q7 4πr² = 154 gives r = 3.5 cm. Volume = 4/3 × 22/7 × 42.875 = 179.67 cm³ (= 539/3). | Q8 (i) Inside area = 498.96 ÷ 2 = 249.48 m². (ii) 2πr² = 249.48, so r² = 249.48 × 7/44 = 39.69 and r = 6.3 m. Volume of air = 2/3 × 22/7 × 6.3³ = 523.9 m³ (523.908 m³). | Q9 27 spheres have total volume 27 × 4/3 πr³ = 4/3 πr′³, so r′³ = 27r³. (i) r′ = 3r. (ii) S : S′ = 4πr² : 4π(3r)² = 1 : 9. | Q10 r = 1.75 mm. Volume = 4/3 × 22/7 × 1.75³ = 22.46 mm³ (about 22.46 mm³).\nEx 13.9 (Optional): Q1 Each opening of the shelf is 30 cm high and 75 cm wide (110 = 3 × 30 + 4 × 5 and 85 = 75 + 2 × 5); the inside depth is 25 − 5 = 20 cm. Polishing: total external surface = 2(85 × 110 + 85 × 25 + 110 × 25) = 28450 cm²; subtract the 3 front openings, 3 × (75 × 30) = 6750 cm²: area polished = 21700 cm². Cost at 20 paise (Rs 0.20) = Rs 4340. Painting: each compartment is a box 75 × 20 × 30 cm open at the front: its inner area = 2(75 × 30 + 75 × 20 + 20 × 30) − 75 × 30 = 8700 − 2250 = 6450 cm². Three compartments = 19350 cm². Cost at 10 paise = Rs 1935. Total expense = 4340 + 1935 = Rs 6275. (This is the usual textbook solution; the figure is the final reference for the shape.) | Q2 Each sphere: r = 10.5 cm, area 4πr² = 1386 cm²; the part where the support touches it (a circle of radius 1.5 cm, π × 2.25 = 7.07 cm²) is not painted: 1386 − 7.07 = 1378.93 cm². For 8 spheres = 11031.43 cm². Silver paint cost = 11031.43 × 0.25 = Rs 2757.86. Each support (cylinder r = 1.5, h = 7): CSA = 2 × 22/7 × 1.5 × 7 = 66 cm². For 8 supports = 528 cm². Black paint cost = 528 × 0.05 = Rs 26.40. Total = 2757.86 + 26.40 = Rs 2784.26. | Q3 Let the diameter be d; the new diameter is 0.75d. The surface area is proportional to the square of the diameter, so the new area = (0.75)² = 0.5625 of the old area. Decrease = 1 − 0.5625 = 0.4375 = 43.75%.\nFigures (the redrawn book figure is shown under each of these questions): Ex 13.2 Q3: Fig. 13.11: a hollow metal pipe drawn as a tall cylinder. | Ex 13.2 Q10: Fig. 13.12: the frame of a lampshade, a cylinder drawn with two extra rings round it. | Ex 13.4 Q9: Fig. 13.22: a sphere of radius r inside a cylinder; the sphere touches the curved side and both circular faces of the cylinder. | Ex 13.9 (Optional) Q1: Fig. 13.31: a wooden bookshelf with three open compartments, drawn with its breadth 85 cm along the top, its height 110 cm on the right side and its depth 25 cm at the bottom right. | Ex 13.9 (Optional) Q2: Fig. 13.32: two wooden spheres, each resting on a thin cylindrical support standing on a brick wall.",
      "sections": [
        {
          "title": "Exercise 13.1",
          "questions": [
            {
              "video": "surface area of cuboid and cube class 9 maths",
              "id": "mt9en12-131-1",
              "no": 1,
              "text": "A plastic box 1.5 m long, 1.25 m wide and 65 cm deep is to be made. It is opened at the top. Ignoring the thickness of the plastic sheet, determine: (i) The area of the sheet required for making the box. (ii) The cost of sheet for it, if a sheet measuring 1 m² costs Rs 20."
            },
            {
              "video": "surface area of cuboid and cube class 9 maths",
              "id": "mt9en12-131-2",
              "no": 2,
              "text": "The length, breadth and height of a room are 5 m, 4 m and 3 m respectively. Find the cost of white washing the walls of the room and the ceiling at the rate of Rs 7.50 per m²."
            },
            {
              "video": "surface area of cuboid and cube class 9 maths",
              "id": "mt9en12-131-3",
              "no": 3,
              "text": "The floor of a rectangular hall has a perimeter 250 m. If the cost of painting the four walls at the rate of Rs 10 per m² is Rs 15000, find the height of the hall. [Hint: Area of the four walls = Lateral surface area.]"
            },
            {
              "video": "surface area of cuboid and cube class 9 maths",
              "id": "mt9en12-131-4",
              "no": 4,
              "text": "The paint in a certain container is sufficient to paint an area equal to 9.375 m². How many bricks of dimensions 22.5 cm × 10 cm × 7.5 cm can be painted out of this container?"
            },
            {
              "video": "surface area of cuboid and cube class 9 maths",
              "id": "mt9en12-131-5",
              "no": 5,
              "text": "A cubical box has each edge 10 cm and another cuboidal box is 12.5 cm long, 10 cm wide and 8 cm high. (i) Which box has the greater lateral surface area and by how much? (ii) Which box has the smaller total surface area and by how much?"
            },
            {
              "video": "surface area of cuboid and cube class 9 maths",
              "id": "mt9en12-131-6",
              "no": 6,
              "text": "A small indoor greenhouse (herbarium) is made entirely of glass panes (including base) held together with tape. It is 30 cm long, 25 cm wide and 25 cm high. (i) What is the area of the glass? (ii) How much of tape is needed for all the 12 edges?"
            },
            {
              "video": "surface area of cuboid and cube class 9 maths",
              "id": "mt9en12-131-7",
              "no": 7,
              "text": "Shanti Sweets Stall was placing an order for making cardboard boxes for packing their sweets. Two sizes of boxes were required. The bigger of dimensions 25 cm × 20 cm × 5 cm and the smaller of dimensions 15 cm × 12 cm × 5 cm. For all the overlaps, 5% of the total surface area is required extra. If the cost of the cardboard is Rs 4 for 1000 cm², find the cost of cardboard required for supplying 250 boxes of each kind."
            },
            {
              "video": "surface area of cuboid and cube class 9 maths",
              "id": "mt9en12-131-8",
              "no": 8,
              "text": "Parveen wanted to make a temporary shelter for her car, by making a box-like structure with tarpaulin that covers all the four sides and the top of the car (with the front face as a flap which can be rolled up). Assuming that the stitching margins are very small, and therefore negligible, how much tarpaulin would be required to make the shelter of height 2.5 m, with base dimensions 4 m × 3 m?"
            }
          ]
        },
        {
          "title": "Exercise 13.2",
          "questions": [
            {
              "video": "curved surface area and total surface area of cylinder class 9",
              "id": "mt9en12-132-1",
              "no": 1,
              "text": "The curved surface area of a right circular cylinder of height 14 cm is 88 cm². Find the diameter of the base of the cylinder. (Assume π = 22/7.)"
            },
            {
              "video": "curved surface area and total surface area of cylinder class 9",
              "id": "mt9en12-132-2",
              "no": 2,
              "text": "It is required to make a closed cylindrical tank of height 1 m and base diameter 140 cm from a metal sheet. How many square metres of the sheet are required for the same?"
            },
            {
              "video": "curved surface area and total surface area of cylinder class 9",
              "id": "mt9en12-132-3",
              "no": 3,
              "text": "A metal pipe is 77 cm long. The inner diameter of a cross section is 4 cm, the outer diameter being 4.4 cm (see Fig. 13.11). Find its (i) inner curved surface area, (ii) outer curved surface area, (iii) total surface area."
            },
            {
              "video": "curved surface area and total surface area of cylinder class 9",
              "id": "mt9en12-132-4",
              "no": 4,
              "text": "The diameter of a roller is 84 cm and its length is 120 cm. It takes 500 complete revolutions to move once over to level a playground. Find the area of the playground in m²."
            },
            {
              "video": "curved surface area and total surface area of cylinder class 9",
              "id": "mt9en12-132-5",
              "no": 5,
              "text": "A cylindrical pillar is 50 cm in diameter and 3.5 m in height. Find the cost of painting the curved surface of the pillar at the rate of Rs 12.50 per m²."
            },
            {
              "video": "curved surface area and total surface area of cylinder class 9",
              "id": "mt9en12-132-6",
              "no": 6,
              "text": "Curved surface area of a right circular cylinder is 4.4 m². If the radius of the base of the cylinder is 0.7 m, find its height."
            },
            {
              "video": "curved surface area and total surface area of cylinder class 9",
              "id": "mt9en12-132-7",
              "no": 7,
              "text": "The inner diameter of a circular well is 3.5 m. It is 10 m deep. Find (i) its inner curved surface area, (ii) the cost of plastering this curved surface at the rate of Rs 40 per m²."
            },
            {
              "video": "curved surface area and total surface area of cylinder class 9",
              "id": "mt9en12-132-8",
              "no": 8,
              "text": "In a hot water heating system, there is a cylindrical pipe of length 28 m and diameter 5 cm. Find the total radiating surface in the system."
            },
            {
              "video": "curved surface area and total surface area of cylinder class 9",
              "id": "mt9en12-132-9",
              "no": 9,
              "text": "Find (i) the lateral or curved surface area of a closed cylindrical petrol storage tank that is 4.2 m in diameter and 4.5 m high. (ii) how much steel was actually used, if 1/12 of the steel actually used was wasted in making the tank."
            },
            {
              "video": "curved surface area and total surface area of cylinder class 9",
              "id": "mt9en12-132-10",
              "no": 10,
              "text": "In Fig. 13.12, you see the frame of a lampshade. It is to be covered with a decorative cloth. The frame has a base diameter of 20 cm and height of 30 cm. A margin of 2.5 cm is to be given for folding it over the top and bottom of the frame. Find how much cloth is required for covering the lampshade."
            },
            {
              "video": "curved surface area and total surface area of cylinder class 9",
              "id": "mt9en12-132-11",
              "no": 11,
              "text": "The students of a Vidyalaya were asked to participate in a competition for making and decorating penholders in the shape of a cylinder with a base, using cardboard. Each penholder was to be of radius 3 cm and height 10.5 cm. The Vidyalaya was to supply the competitors with cardboard. If there were 35 competitors, how much cardboard was required to be bought for the competition?"
            }
          ]
        },
        {
          "title": "Exercise 13.3",
          "questions": [
            {
              "video": "surface area of a right circular cone class 9 maths",
              "id": "mt9en12-133-1",
              "no": 1,
              "text": "Diameter of the base of a cone is 10.5 cm and its slant height is 10 cm. Find its curved surface area."
            },
            {
              "video": "surface area of a right circular cone class 9 maths",
              "id": "mt9en12-133-2",
              "no": 2,
              "text": "Find the total surface area of a cone, if its slant height is 21 m and diameter of its base is 24 m."
            },
            {
              "video": "surface area of a right circular cone class 9 maths",
              "id": "mt9en12-133-3",
              "no": 3,
              "text": "Curved surface area of a cone is 308 cm² and its slant height is 14 cm. Find (i) radius of the base and (ii) total surface area of the cone."
            },
            {
              "video": "surface area of a right circular cone class 9 maths",
              "id": "mt9en12-133-4",
              "no": 4,
              "text": "A conical tent is 10 m high and the radius of its base is 24 m. Find (i) slant height of the tent. (ii) cost of the canvas required to make the tent, if the cost of 1 m² canvas is Rs 70."
            },
            {
              "video": "surface area of a right circular cone class 9 maths",
              "id": "mt9en12-133-5",
              "no": 5,
              "text": "What length of tarpaulin 3 m wide will be required to make conical tent of height 8 m and base radius 6 m? Assume that the extra length of material that will be required for stitching margins and wastage in cutting is approximately 20 cm (Use π = 3.14)."
            },
            {
              "video": "surface area of a right circular cone class 9 maths",
              "id": "mt9en12-133-6",
              "no": 6,
              "text": "The slant height and base diameter of a conical tomb are 25 m and 14 m respectively. Find the cost of white-washing its curved surface at the rate of Rs 210 per 100 m²."
            },
            {
              "video": "surface area of a right circular cone class 9 maths",
              "id": "mt9en12-133-7",
              "no": 7,
              "text": "A joker’s cap is in the form of a right circular cone of base radius 7 cm and height 24 cm. Find the area of the sheet required to make 10 such caps."
            },
            {
              "video": "surface area of a right circular cone class 9 maths",
              "id": "mt9en12-133-8",
              "no": 8,
              "text": "A bus stop is barricaded from the remaining part of the road, by using 50 hollow cones made of recycled cardboard. Each cone has a base diameter of 40 cm and height 1 m. If the outer side of each of the cones is to be painted and the cost of painting is Rs 12 per m², what will be the cost of painting all these cones? (Use π = 3.14 and take √1.04 = 1.02)"
            }
          ]
        },
        {
          "title": "Exercise 13.4",
          "questions": [
            {
              "video": "surface area of a sphere and hemisphere class 9 maths",
              "id": "mt9en12-134-1",
              "no": 1,
              "text": "Find the surface area of a sphere of radius: (i) 10.5 cm (ii) 5.6 cm (iii) 14 cm"
            },
            {
              "video": "surface area of a sphere and hemisphere class 9 maths",
              "id": "mt9en12-134-2",
              "no": 2,
              "text": "Find the surface area of a sphere of diameter: (i) 14 cm (ii) 21 cm (iii) 3.5 m"
            },
            {
              "video": "surface area of a sphere and hemisphere class 9 maths",
              "id": "mt9en12-134-3",
              "no": 3,
              "text": "Find the total surface area of a hemisphere of radius 10 cm. (Use π = 3.14)"
            },
            {
              "video": "surface area of a sphere and hemisphere class 9 maths",
              "id": "mt9en12-134-4",
              "no": 4,
              "text": "The radius of a spherical balloon increases from 7 cm to 14 cm as air is being pumped into it. Find the ratio of surface areas of the balloon in the two cases."
            },
            {
              "video": "surface area of a sphere and hemisphere class 9 maths",
              "id": "mt9en12-134-5",
              "no": 5,
              "text": "A hemispherical bowl made of brass has inner diameter 10.5 cm. Find the cost of tin-plating it on the inside at the rate of Rs 16 per 100 cm²."
            },
            {
              "video": "surface area of a sphere and hemisphere class 9 maths",
              "id": "mt9en12-134-6",
              "no": 6,
              "text": "Find the radius of a sphere whose surface area is 154 cm²."
            },
            {
              "video": "surface area of a sphere and hemisphere class 9 maths",
              "id": "mt9en12-134-7",
              "no": 7,
              "text": "The diameter of the moon is approximately one fourth of the diameter of the earth. Find the ratio of their surface areas."
            },
            {
              "video": "surface area of a sphere and hemisphere class 9 maths",
              "id": "mt9en12-134-8",
              "no": 8,
              "text": "A hemispherical bowl is made of steel, 0.25 cm thick. The inner radius of the bowl is 5 cm. Find the outer curved surface area of the bowl."
            },
            {
              "video": "surface area of a sphere and hemisphere class 9 maths",
              "id": "mt9en12-134-9",
              "no": 9,
              "text": "A right circular cylinder just encloses a sphere of radius r (see Fig. 13.22). Find (i) surface area of the sphere, (ii) curved surface area of the cylinder, (iii) ratio of the areas obtained in (i) and (ii)."
            }
          ]
        },
        {
          "title": "Exercise 13.5",
          "questions": [
            {
              "video": "volume of a cuboid and cube class 9 maths",
              "id": "mt9en12-135-1",
              "no": 1,
              "text": "A matchbox measures 4 cm × 2.5 cm × 1.5 cm. What will be the volume of a packet containing 12 such boxes?"
            },
            {
              "video": "volume of a cuboid and cube class 9 maths",
              "id": "mt9en12-135-2",
              "no": 2,
              "text": "A cuboidal water tank is 6 m long, 5 m wide and 4.5 m deep. How many litres of water can it hold? (1 m³ = 1000 l)"
            },
            {
              "video": "volume of a cuboid and cube class 9 maths",
              "id": "mt9en12-135-3",
              "no": 3,
              "text": "A cuboidal vessel is 10 m long and 8 m wide. How high must it be made to hold 380 cubic metres of a liquid?"
            },
            {
              "video": "volume of a cuboid and cube class 9 maths",
              "id": "mt9en12-135-4",
              "no": 4,
              "text": "Find the cost of digging a cuboidal pit 8 m long, 6 m broad and 3 m deep at the rate of Rs 30 per m³."
            },
            {
              "video": "volume of a cuboid and cube class 9 maths",
              "id": "mt9en12-135-5",
              "no": 5,
              "text": "The capacity of a cuboidal tank is 50000 litres of water. Find the breadth of the tank, if its length and depth are respectively 2.5 m and 10 m."
            },
            {
              "video": "volume of a cuboid and cube class 9 maths",
              "id": "mt9en12-135-6",
              "no": 6,
              "text": "A village, having a population of 4000, requires 150 litres of water per head per day. It has a tank measuring 20 m × 15 m × 6 m. For how many days will the water of this tank last?"
            },
            {
              "video": "volume of a cuboid and cube class 9 maths",
              "id": "mt9en12-135-7",
              "no": 7,
              "text": "A godown measures 40 m × 25 m × 15 m. Find the maximum number of wooden crates each measuring 1.5 m × 1.25 m × 0.5 m that can be stored in the godown."
            },
            {
              "video": "volume of a cuboid and cube class 9 maths",
              "id": "mt9en12-135-8",
              "no": 8,
              "text": "A solid cube of side 12 cm is cut into eight cubes of equal volume. What will be the side of the new cube? Also, find the ratio between their surface areas."
            },
            {
              "video": "volume of a cuboid and cube class 9 maths",
              "id": "mt9en12-135-9",
              "no": 9,
              "text": "A river 3 m deep and 40 m wide is flowing at the rate of 2 km per hour. How much water will fall into the sea in a minute?"
            }
          ]
        },
        {
          "title": "Exercise 13.6",
          "questions": [
            {
              "video": "volume of a cylinder class 9 maths",
              "id": "mt9en12-136-1",
              "no": 1,
              "text": "The circumference of the base of a cylindrical vessel is 132 cm and its height is 25 cm. How many litres of water can it hold? (1000 cm³ = 1 l) (Assume π = 22/7.)"
            },
            {
              "video": "volume of a cylinder class 9 maths",
              "id": "mt9en12-136-2",
              "no": 2,
              "text": "The inner diameter of a cylindrical wooden pipe is 24 cm and its outer diameter is 28 cm. The length of the pipe is 35 cm. Find the mass of the pipe, if 1 cm³ of wood has a mass of 0.6 g."
            },
            {
              "video": "volume of a cylinder class 9 maths",
              "id": "mt9en12-136-3",
              "no": 3,
              "text": "A soft drink is available in two packs – (i) a tin can with a rectangular base of length 5 cm and width 4 cm, having a height of 15 cm and (ii) a plastic cylinder with circular base of diameter 7 cm and height 10 cm. Which container has greater capacity and by how much?"
            },
            {
              "video": "volume of a cylinder class 9 maths",
              "id": "mt9en12-136-4",
              "no": 4,
              "text": "If the lateral surface of a cylinder is 94.2 cm² and its height is 5 cm, then find (i) radius of its base (ii) its volume. (Use π = 3.14)"
            },
            {
              "video": "volume of a cylinder class 9 maths",
              "id": "mt9en12-136-5",
              "no": 5,
              "text": "It costs Rs 2200 to paint the inner curved surface of a cylindrical vessel 10 m deep. If the cost of painting is at the rate of Rs 20 per m², find (i) inner curved surface area of the vessel, (ii) radius of the base, (iii) capacity of the vessel."
            },
            {
              "video": "volume of a cylinder class 9 maths",
              "id": "mt9en12-136-6",
              "no": 6,
              "text": "The capacity of a closed cylindrical vessel of height 1 m is 15.4 litres. How many square metres of metal sheet would be needed to make it?"
            },
            {
              "video": "volume of a cylinder class 9 maths",
              "id": "mt9en12-136-7",
              "no": 7,
              "text": "A lead pencil consists of a cylinder of wood with a solid cylinder of graphite filled in the interior. The diameter of the pencil is 7 mm and the diameter of the graphite is 1 mm. If the length of the pencil is 14 cm, find the volume of the wood and that of the graphite."
            },
            {
              "video": "volume of a cylinder class 9 maths",
              "id": "mt9en12-136-8",
              "no": 8,
              "text": "A patient in a hospital is given soup daily in a cylindrical bowl of diameter 7 cm. If the bowl is filled with soup to a height of 4 cm, how much soup the hospital has to prepare daily to serve 250 patients?"
            }
          ]
        },
        {
          "title": "Exercise 13.7",
          "questions": [
            {
              "video": "volume of a right circular cone class 9 maths",
              "id": "mt9en12-137-1",
              "no": 1,
              "text": "Find the volume of the right circular cone with (i) radius 6 cm, height 7 cm (ii) radius 3.5 cm, height 12 cm"
            },
            {
              "video": "volume of a right circular cone class 9 maths",
              "id": "mt9en12-137-2",
              "no": 2,
              "text": "Find the capacity in litres of a conical vessel with (i) radius 7 cm, slant height 25 cm (ii) height 12 cm, slant height 13 cm"
            },
            {
              "video": "volume of a right circular cone class 9 maths",
              "id": "mt9en12-137-3",
              "no": 3,
              "text": "The height of a cone is 15 cm. If its volume is 1570 cm³, find the radius of the base. (Use π = 3.14)"
            },
            {
              "video": "volume of a right circular cone class 9 maths",
              "id": "mt9en12-137-4",
              "no": 4,
              "text": "If the volume of a right circular cone of height 9 cm is 48π cm³, find the diameter of its base."
            },
            {
              "video": "volume of a right circular cone class 9 maths",
              "id": "mt9en12-137-5",
              "no": 5,
              "text": "A conical pit of top diameter 3.5 m is 12 m deep. What is its capacity in kilolitres?"
            },
            {
              "video": "volume of a right circular cone class 9 maths",
              "id": "mt9en12-137-6",
              "no": 6,
              "text": "The volume of a right circular cone is 9856 cm³. If the diameter of the base is 28 cm, find (i) height of the cone (ii) slant height of the cone (iii) curved surface area of the cone"
            },
            {
              "video": "volume of a right circular cone class 9 maths",
              "id": "mt9en12-137-7",
              "no": 7,
              "text": "A right triangle ABC with sides 5 cm, 12 cm and 13 cm is revolved about the side 12 cm. Find the volume of the solid so obtained."
            },
            {
              "video": "volume of a right circular cone class 9 maths",
              "id": "mt9en12-137-8",
              "no": 8,
              "text": "If the triangle ABC in the Question 7 above is revolved about the side 5 cm, then find the volume of the solid so obtained. Find also the ratio of the volumes of the two solids obtained in Questions 7 and 8."
            },
            {
              "video": "volume of a right circular cone class 9 maths",
              "id": "mt9en12-137-9",
              "no": 9,
              "text": "A heap of wheat is in the form of a cone whose diameter is 10.5 m and height is 3 m. Find its volume. The heap is to be covered by canvas to protect it from rain. Find the area of the canvas required."
            }
          ]
        },
        {
          "title": "Exercise 13.8",
          "questions": [
            {
              "video": "volume of a sphere and hemisphere class 9 maths",
              "id": "mt9en12-138-1",
              "no": 1,
              "text": "Find the volume of a sphere whose radius is (i) 7 cm (ii) 0.63 m"
            },
            {
              "video": "volume of a sphere and hemisphere class 9 maths",
              "id": "mt9en12-138-2",
              "no": 2,
              "text": "Find the amount of water displaced by a solid spherical ball of diameter (i) 28 cm (ii) 0.21 m"
            },
            {
              "video": "volume of a sphere and hemisphere class 9 maths",
              "id": "mt9en12-138-3",
              "no": 3,
              "text": "The diameter of a metallic ball is 4.2 cm. What is the mass of the ball, if the density of the metal is 8.9 g per cm³?"
            },
            {
              "video": "volume of a sphere and hemisphere class 9 maths",
              "id": "mt9en12-138-4",
              "no": 4,
              "text": "The diameter of the moon is approximately one-fourth of the diameter of the earth. What fraction of the volume of the earth is the volume of the moon?"
            },
            {
              "video": "volume of a sphere and hemisphere class 9 maths",
              "id": "mt9en12-138-5",
              "no": 5,
              "text": "How many litres of milk can a hemispherical bowl of diameter 10.5 cm hold?"
            },
            {
              "video": "volume of a sphere and hemisphere class 9 maths",
              "id": "mt9en12-138-6",
              "no": 6,
              "text": "A hemispherical tank is made up of an iron sheet 1 cm thick. If the inner radius is 1 m, then find the volume of the iron used to make the tank."
            },
            {
              "video": "volume of a sphere and hemisphere class 9 maths",
              "id": "mt9en12-138-7",
              "no": 7,
              "text": "Find the volume of a sphere whose surface area is 154 cm²."
            },
            {
              "video": "volume of a sphere and hemisphere class 9 maths",
              "id": "mt9en12-138-8",
              "no": 8,
              "text": "A dome of a building is in the form of a hemisphere. From inside, it was white-washed at the cost of Rs 498.96. If the cost of white-washing is Rs 2.00 per square metre, find the (i) inside surface area of the dome, (ii) volume of the air inside the dome."
            },
            {
              "video": "volume of a sphere and hemisphere class 9 maths",
              "id": "mt9en12-138-9",
              "no": 9,
              "text": "Twenty seven solid iron spheres, each of radius r and surface area S are melted to form a sphere with surface area S′. Find the (i) radius r′ of the new sphere, (ii) ratio of S and S′."
            },
            {
              "video": "volume of a sphere and hemisphere class 9 maths",
              "id": "mt9en12-138-10",
              "no": 10,
              "text": "A capsule of medicine is in the shape of a sphere of diameter 3.5 mm. How much medicine (in mm³) is needed to fill this capsule?"
            }
          ]
        },
        {
          "title": "Exercise 13.9 (Optional)",
          "questions": [
            {
              "video": "surface area and volume word problems class 9 maths",
              "id": "mt9en12-139-1",
              "no": 1,
              "text": "A wooden bookshelf has external dimensions as follows: Height = 110 cm, Depth = 25 cm, Breadth = 85 cm (see Fig. 13.31). The thickness of the plank is 5 cm everywhere. The external faces are to be polished and the inner faces are to be painted. If the rate of polishing is 20 paise per cm² and the rate of painting is 10 paise per cm², find the total expenses required for polishing and painting the surface of the bookshelf."
            },
            {
              "video": "surface area and volume word problems class 9 maths",
              "id": "mt9en12-139-2",
              "no": 2,
              "text": "The front compound wall of a house is decorated by wooden spheres of diameter 21 cm, placed on small supports as shown in Fig. 13.32. Eight such spheres are used for this purpose, and are to be painted silver. Each support is a cylinder of radius 1.5 cm and height 7 cm and is to be painted black. Find the cost of paint required if silver paint costs 25 paise per cm² and black paint costs 5 paise per cm²."
            },
            {
              "video": "surface area and volume word problems class 9 maths",
              "id": "mt9en12-139-3",
              "no": 3,
              "text": "The diameter of a sphere is decreased by 25%. By what per cent does its curved surface area decrease?"
            }
          ]
        }
      ]
    },
    {
      "no": 13,
      "title": "Statistics",
      "kind": "Statistics",
      "context": "Chapter 13: Statistics (Class 9 Mathematics, SEBA, English medium; NCERT chapter 14). Exercises 14.1 to 14.4. Answer in simple English with every step shown. For the graph-drawing questions the AI cannot draw: give the exact values the student must plot (axes, scale, heights or class boundaries) and then the conclusion the question asks for. The book has no figures for the exercise questions; the data is given in the tables and lists in the questions. For counting questions, count carefully and check that the frequencies add up to the total number of observations.\nKey ideas. Data = facts or figures collected for a purpose; primary data is collected by the investigator herself/himself, secondary data comes from a source that already has it. Raw data is arranged in ascending or descending order; range = highest value − lowest value. Frequency = how many times an observation occurs; a frequency distribution table lists observations (or class intervals) with frequencies; tally marks help counting. Grouped data: class intervals of equal size; the lower limit of a class is included and the upper limit is not (for example 160 - 165 contains 160 but not 165, which goes into 165 - 170). Class size = upper limit − lower limit. Class-mark (mid-point) = (lower limit + upper limit)/2. Bar graph: bars of equal width and equal gaps, height = value. Histogram: for continuous classes, rectangles with no gaps; the area of each rectangle is proportional to the frequency; if class intervals are not continuous (for example 118 - 126, 127 - 135) first make them continuous by subtracting half the gap (0.5) from each lower limit and adding it to each upper limit (117.5 - 126.5, 126.5 - 135.5 and so on). When class widths are different, the height of each rectangle is the adjusted frequency = (minimum class size / class width) × frequency, because otherwise the picture is misleading. Frequency polygon: plot the class-marks against the frequencies, join the points by line segments and also join to the class-marks of an imaginary class with zero frequency at each end, so the polygon is closed; it is useful to compare two data sets on the same graph.\nMeasures of central tendency. Mean = (sum of all observations) / (number of observations); for a frequency table mean = Σfx / Σf. Median = middle value of the data arranged in ascending (or descending) order: if the number of observations n is odd the median is the ((n + 1)/2)th observation; if n is even the median is the average of the (n/2)th and the (n/2 + 1)th observations. Mode = the observation that occurs most often (highest frequency); a data set can have more than one mode. The mean is affected by extreme values, so for data with a few very large or small values the median is a better measure.\nAnswer key, Ex 14.1: Q1 Any five, for example: marks of students of the class in a test; heights of the students; number of members in each family of the class; the daily temperature of the city in a week; number of books read by classmates in a month; the money saved by each classmate. | Q2 Data that you collected yourself by asking or measuring (heights of classmates, family sizes) is primary data. Data taken from a record that already exists (school register marks, a newspaper table of temperatures, a census report) is secondary data. State for each of your five examples which kind it is.\nEx 14.2: Q1 Counts (30 students): A = 9, B = 6, AB = 3, O = 12 (9 + 6 + 3 + 12 = 30). The most common blood group is O (12 students) and the rarest is AB (3 students). | Q2 Classes of size 5: 0 - 5: 5 engineers; 5 - 10: 11; 10 - 15: 11; 15 - 20: 9; 20 - 25: 1; 25 - 30: 1; 30 - 35: 2 (total 40). Features: most engineers (22 of 40) live 5 to 15 km from work; 36 of the 40 live less than 20 km away; only 4 live 20 km or more away, and only 2 live more than 30 km away. | Q3 (i) 84 - 86: 1; 86 - 88: 1; 88 - 90: 2; 90 - 92: 2; 92 - 94: 7; 94 - 96: 6; 96 - 98: 7; 98 - 100: 4 (total 30). (ii) Humidity is very high (84% to 99%), which is typical of the rainy (monsoon) season, for example July or August. (iii) Range = highest − lowest = 99.2 − 84.9 = 14.3.\nQ4 (i) 150 - 155: 12; 155 - 160: 9; 160 - 165: 14; 165 - 170: 10; 170 - 175: 5 (total 50). (ii) 35 of the 50 students (12 + 9 + 14 = 35, that is 70%) are shorter than 165 cm; only 15 students are 165 cm or taller; the largest group, 14 students, is 160 - 165 cm. | Q5 (i) 0.00 - 0.04: 4 days; 0.04 - 0.08: 9; 0.08 - 0.12: 9; 0.12 - 0.16: 2; 0.16 - 0.20: 4; 0.20 - 0.24: 2 (total 30). (ii) Concentration more than 0.11 ppm: the values 0.12, 0.13, 0.16, 0.17, 0.18, 0.18, 0.20, 0.22, so 8 days. | Q6 Number of heads: 0 occurs 6 times, 1 occurs 10 times, 2 occurs 9 times, 3 occurs 5 times (6 + 10 + 9 + 5 = 30). | Q7 Digits after the decimal point (50 digits): 0 → 2, 1 → 5, 2 → 5, 3 → 8, 4 → 4, 5 → 5, 6 → 4, 7 → 4, 8 → 5, 9 → 8 (total 50). Most frequent digits: 3 and 9 (8 times each); least frequent digit: 0 (2 times).\nQ8 (i) 0 - 5: 10 children; 5 - 10: 13; 10 - 15: 5; 15 - 20: 2 (total 30). (ii) 15 or more hours: 15 and 17, so 2 children. | Q9 Class intervals of size 0.5: 2 - 2.5: 2 batteries; 2.5 - 3: 6; 3 - 3.5: 14; 3.5 - 4: 11; 4 - 4.5: 4; 4.5 - 5: 3 (total 40). (A value equal to the upper limit goes to the next class, for example 3.5 goes in 3.5 - 4 and 4.5 goes in 4.5 - 5.)\nEx 14.3: Q1 (i) A bar graph with 6 bars of equal width: Reproductive health conditions 31.8, Neuropsychiatric conditions 25.4, Injuries 12.4, Cardiovascular conditions 4.3, Respiratory conditions 4.1, Other causes 22.0 (vertical axis: fatality rate in %, for example 1 cm = 5%). (ii) Reproductive health conditions (31.8%). (iii) Open answer; for example lack of awareness and medical care, early marriage and poverty or poor nutrition. | Q2 (i) A bar graph with 7 bars: SC 940, ST 970, Non SC/ST 920, Backward districts 950, Non-backward districts 920, Rural 930, Urban 910 (vertical axis: girls per thousand boys; start the scale at 900 or use a break). (ii) In every section there are fewer than 1000 girls per 1000 boys; the number is highest for Scheduled Tribes (970) and lowest in urban areas (910); backward districts (950) are better than non-backward (920) and rural (930) is better than urban (910). | Q3 (i) A bar graph: A 75, B 55, C 37, D 29, E 10, F 37. (ii) Party A won the maximum number of seats (75).\nQ4 (i) Make the classes continuous: 117.5 - 126.5, 126.5 - 135.5, 135.5 - 144.5, 144.5 - 153.5, 153.5 - 162.5, 162.5 - 171.5, 171.5 - 180.5, with heights 3, 5, 9, 12, 5, 4, 2 (class size 9 for all, so the heights are the frequencies). (ii) Yes, a frequency polygon (join the class-marks 122, 131, 140, 149, 158, 167, 176 with frequencies, closing at 113 and 185 with frequency 0). (iii) No. The maximum number of leaves (12) lie in the class 144.5 - 153.5, that is the length is between 144.5 mm and 153.5 mm; it does not mean that 12 leaves are exactly 153 mm long. | Q5 (i) Histogram with 7 rectangles of width 100 (300 - 400 up to 900 - 1000) and heights 14, 56, 60, 86, 74, 62, 48 (total 400). (ii) Lamps with life time more than 700 hours: 74 + 62 + 48 = 184.\nQ6 Class-marks 5, 15, 25, 35, 45. Section A points: (5, 3), (15, 9), (25, 17), (35, 12), (45, 9); Section B points: (5, 5), (15, 19), (25, 15), (35, 10), (45, 1). Close each polygon with (−5, 0) and (55, 0). Comparison: both sections have 50 students. Section B has more students in the low classes (24 students below 20 marks against 12 in A) and its peak is at 10 - 20, while A peaks at 20 - 30; A has 21 students with 30 marks or more against 11 in B. So Section A performed better. | Q7 Make the classes continuous: 0.5 - 6.5, 6.5 - 12.5, 12.5 - 18.5, 18.5 - 24.5, 24.5 - 30.5, 30.5 - 36.5, 36.5 - 42.5, 42.5 - 48.5, 48.5 - 54.5, 54.5 - 60.5 (class-marks 3.5, 9.5, 15.5, 21.5, 27.5, 33.5, 39.5, 45.5, 51.5, 57.5). Team A frequencies 2, 1, 8, 9, 4, 5, 6, 10, 6, 2; Team B frequencies 5, 6, 2, 10, 5, 6, 3, 4, 8, 10. Plot both polygons on the same axes and close them at class-marks −2.5 and 63.5 with frequency 0.\nQ8 The class sizes are different, so use adjusted frequencies with the minimum class size 1: (1 - 2) 5 ÷ 1 × 1 = 5; (2 - 3) 3; (3 - 5) width 2: 6 ÷ 2 = 3; (5 - 7) width 2: 12 ÷ 2 = 6; (7 - 10) width 3: 9 ÷ 3 = 3; (10 - 15) width 5: 10 ÷ 5 = 2; (15 - 17) width 2: 4 ÷ 2 = 2. Draw rectangles on these class intervals with heights 5, 3, 3, 6, 3, 2, 2. | Q9 Minimum class size = 2. Adjusted heights: (1 - 4) width 3: 6 × 2/3 = 4; (4 - 6) 30; (6 - 8) 44; (8 - 12) width 4: 16 × 2/4 = 8; (12 - 20) width 8: 4 × 2/8 = 1. Draw rectangles with heights 4, 30, 44, 8, 1. (ii) The class 6 - 8 has the maximum number of surnames (44).\nEx 14.4: Q1 Sum = 2 + 3 + 4 + 5 + 0 + 1 + 3 + 3 + 4 + 3 = 28, mean = 28/10 = 2.8. Ascending order: 0, 1, 2, 3, 3, 3, 3, 4, 4, 5; n = 10 (even), median = average of the 5th and 6th = (3 + 3)/2 = 3. Mode = 3 (it occurs 4 times). | Q2 Sum of marks = 822, mean = 822/15 = 54.8. Ascending order: 39, 40, 40, 41, 42, 46, 48, 52, 52, 52, 54, 60, 62, 96, 98; n = 15 (odd), median = 8th observation = 52. Mode = 52 (occurs 3 times). | Q3 There are 10 observations, so the median is the average of the 5th and 6th: (x + (x + 2))/2 = 63, so 2x + 2 = 126, x = 62. | Q4 14 occurs 4 times, 18 occurs 3 times, the others once or twice, so the mode is 14. | Q5 Σfx = 3000×16 + 4000×12 + 5000×10 + 6000×8 + 7000×6 + 8000×4 + 9000×3 + 10000×1 = 48000 + 48000 + 50000 + 48000 + 42000 + 32000 + 27000 + 10000 = 305000. Mean = 305000/60 = Rs 5083.33 (about Rs 5083). | Q6 (i) The mean is suitable when the values are close to each other, for example the average marks of a class in a test, or the average daily temperature. (ii) The median is better when there are a few very large or very small values, for example the monthly income of the people of a village where one person earns far more than the rest, or the salaries in a small factory with one very high-paid manager.",
      "sections": [
        {
          "title": "Exercise 14.1",
          "questions": [
            {
              "video": "collection of data primary secondary class 9 maths",
              "id": "mt9en13-141-1",
              "no": 1,
              "text": "Give five examples of data that you can collect from your day-to-day life."
            },
            {
              "video": "collection of data primary secondary class 9 maths",
              "id": "mt9en13-141-2",
              "no": 2,
              "text": "Classify the data in Q.1 above as primary or secondary data."
            }
          ]
        },
        {
          "title": "Exercise 14.2",
          "questions": [
            {
              "video": "frequency distribution table grouped data class 9 maths",
              "id": "mt9en13-142-1",
              "no": 1,
              "text": "The blood groups of 30 students of Class VIII are recorded as follows:\nA, B, O, O, AB, O, A, O, B, A, O, B, A, O, O,\nA, AB, O, A, A, O, O, AB, B, A, O, B, A, B, O.\nRepresent this data in the form of a frequency distribution table. Which is the most common, and which is the rarest, blood group among these students?"
            },
            {
              "video": "frequency distribution table grouped data class 9 maths",
              "id": "mt9en13-142-2",
              "no": 2,
              "text": "The distance (in km) of 40 engineers from their residence to their place of work were found as follows:\n5, 3, 10, 20, 25, 11, 13, 7, 12, 31,\n19, 10, 12, 17, 18, 11, 32, 17, 16, 2,\n7, 9, 7, 8, 3, 5, 12, 15, 18, 3,\n12, 14, 2, 9, 6, 15, 15, 7, 6, 12\nConstruct a grouped frequency distribution table with class size 5 for the data given above taking the first interval as 0 - 5 (5 not included). What main features do you observe from this tabular representation?"
            },
            {
              "video": "frequency distribution table grouped data class 9 maths",
              "id": "mt9en13-142-3",
              "no": 3,
              "text": "The relative humidity (in %) of a certain city for a month of 30 days was as follows:\n98.1, 98.6, 99.2, 90.3, 86.5, 95.3, 92.9, 96.3, 94.2, 95.1,\n89.2, 92.3, 97.1, 93.5, 92.7, 95.1, 97.2, 93.3, 95.2, 97.3,\n96.2, 92.1, 84.9, 90.2, 95.7, 98.3, 97.3, 96.1, 92.1, 89\n(i) Construct a grouped frequency distribution table with classes 84 - 86, 86 - 88, etc.\n(ii) Which month or season do you think this data is about?\n(iii) What is the range of this data?"
            },
            {
              "video": "frequency distribution table grouped data class 9 maths",
              "id": "mt9en13-142-4",
              "no": 4,
              "text": "The heights of 50 students, measured to the nearest centimetres, have been found to be as follows:\n161, 150, 154, 165, 168, 161, 154, 162, 150, 151,\n162, 164, 171, 165, 158, 154, 156, 172, 160, 170,\n153, 159, 161, 170, 162, 165, 166, 168, 165, 164,\n154, 152, 153, 156, 158, 162, 160, 161, 173, 166,\n161, 159, 162, 167, 168, 159, 158, 153, 154, 159\n(i) Represent the data given above by a grouped frequency distribution table, taking the class intervals as 160 - 165, 165 - 170, etc.\n(ii) What can you conclude about their heights from the table?"
            },
            {
              "video": "frequency distribution table grouped data class 9 maths",
              "id": "mt9en13-142-5",
              "no": 5,
              "text": "A study was conducted to find out the concentration of sulphur dioxide in the air in parts per million (ppm) of a certain city. The data obtained for 30 days is as follows:\n0.03, 0.08, 0.08, 0.09, 0.04, 0.17,\n0.16, 0.05, 0.02, 0.06, 0.18, 0.20,\n0.11, 0.08, 0.12, 0.13, 0.22, 0.07,\n0.08, 0.01, 0.10, 0.06, 0.09, 0.18,\n0.11, 0.07, 0.05, 0.07, 0.01, 0.04\n(i) Make a grouped frequency distribution table for this data with class intervals as 0.00 - 0.04, 0.04 - 0.08, and so on.\n(ii) For how many days, was the concentration of sulphur dioxide more than 0.11 parts per million?"
            },
            {
              "video": "frequency distribution table grouped data class 9 maths",
              "id": "mt9en13-142-6",
              "no": 6,
              "text": "Three coins were tossed 30 times simultaneously. Each time the number of heads occurring was noted down as follows:\n0, 1, 2, 2, 1, 2, 3, 1, 3, 0,\n1, 3, 1, 1, 2, 2, 0, 1, 2, 1,\n3, 0, 0, 1, 1, 2, 3, 2, 2, 0\nPrepare a frequency distribution table for the data given above."
            },
            {
              "video": "frequency distribution table grouped data class 9 maths",
              "id": "mt9en13-142-7",
              "no": 7,
              "text": "The value of π up to 50 decimal places is given below:\n3.14159265358979323846264338327950288419716939937510\n(i) Make a frequency distribution of the digits from 0 to 9 after the decimal point.\n(ii) What are the most and the least frequently occurring digits?"
            },
            {
              "video": "frequency distribution table grouped data class 9 maths",
              "id": "mt9en13-142-8",
              "no": 8,
              "text": "Thirty children were asked about the number of hours they watched TV programmes in the previous week. The results were found as follows:\n1, 6, 2, 3, 5, 12, 5, 8, 4, 8,\n10, 3, 4, 12, 2, 8, 15, 1, 17, 6,\n3, 2, 8, 5, 9, 6, 8, 7, 14, 12\n(i) Make a grouped frequency distribution table for this data, taking class width 5 and one of the class intervals as 5 - 10.\n(ii) How many children watched television for 15 or more hours a week?"
            },
            {
              "video": "frequency distribution table grouped data class 9 maths",
              "id": "mt9en13-142-9",
              "no": 9,
              "text": "A company manufactures car batteries of a particular type. The lives (in years) of 40 such batteries were recorded as follows:\n2.6, 3.0, 3.7, 3.2, 2.2, 4.1, 3.5, 4.5,\n3.5, 2.3, 3.2, 3.4, 3.8, 3.2, 4.6, 3.7,\n2.5, 4.4, 3.4, 3.3, 2.9, 3.0, 4.3, 2.8,\n3.5, 3.2, 3.9, 3.2, 3.2, 3.1, 3.7, 3.4,\n4.6, 3.8, 3.2, 2.6, 3.5, 4.2, 2.9, 3.6\nConstruct a grouped frequency distribution table for this data, using class intervals of size 0.5 starting from the interval 2 - 2.5."
            }
          ]
        },
        {
          "title": "Exercise 14.3",
          "questions": [
            {
              "video": "bar graph histogram frequency polygon class 9 maths",
              "id": "mt9en13-143-1",
              "no": 1,
              "text": "A survey conducted by an organisation for the cause of illness and death among the women between the ages 15 - 44 (in years) worldwide, found the following figures (in %):\n(i) Represent the information given above graphically.\n(ii) Which condition is the major cause of women’s ill health and death worldwide?\n(iii) Try to find out, with the help of your teacher, any two factors which play a major role in the cause in (ii) above being the major cause.",
              "table": {
                "head": [
                  "S.No.",
                  "Causes",
                  "Female fatality rate (%)"
                ],
                "rows": [
                  [
                    "1",
                    "Reproductive health conditions",
                    "31.8"
                  ],
                  [
                    "2",
                    "Neuropsychiatric conditions",
                    "25.4"
                  ],
                  [
                    "3",
                    "Injuries",
                    "12.4"
                  ],
                  [
                    "4",
                    "Cardiovascular conditions",
                    "4.3"
                  ],
                  [
                    "5",
                    "Respiratory conditions",
                    "4.1"
                  ],
                  [
                    "6",
                    "Other causes",
                    "22.0"
                  ]
                ]
              }
            },
            {
              "video": "bar graph histogram frequency polygon class 9 maths",
              "id": "mt9en13-143-2",
              "no": 2,
              "text": "The following data on the number of girls (to the nearest ten) per thousand boys in different sections of Indian society is given below.\n(i) Represent the information above by a bar graph.\n(ii) In the classroom discuss what conclusions can be arrived at from the graph.",
              "table": {
                "head": [
                  "Section",
                  "Number of girls per thousand boys"
                ],
                "rows": [
                  [
                    "Scheduled Caste (SC)",
                    "940"
                  ],
                  [
                    "Scheduled Tribe (ST)",
                    "970"
                  ],
                  [
                    "Non SC/ST",
                    "920"
                  ],
                  [
                    "Backward districts",
                    "950"
                  ],
                  [
                    "Non-backward districts",
                    "920"
                  ],
                  [
                    "Rural",
                    "930"
                  ],
                  [
                    "Urban",
                    "910"
                  ]
                ]
              }
            },
            {
              "video": "bar graph histogram frequency polygon class 9 maths",
              "id": "mt9en13-143-3",
              "no": 3,
              "text": "Given below are the seats won by different political parties in the polling outcome of a state assembly elections:\n(i) Draw a bar graph to represent the polling results.\n(ii) Which political party won the maximum number of seats?",
              "table": {
                "head": [
                  "Political Party",
                  "A",
                  "B",
                  "C",
                  "D",
                  "E",
                  "F"
                ],
                "rows": [
                  [
                    "Seats Won",
                    "75",
                    "55",
                    "37",
                    "29",
                    "10",
                    "37"
                  ]
                ]
              }
            },
            {
              "video": "bar graph histogram frequency polygon class 9 maths",
              "id": "mt9en13-143-4",
              "no": 4,
              "text": "The length of 40 leaves of a plant are measured correct to one millimetre, and the obtained data is represented in the following table:\n(i) Draw a histogram to represent the given data. [Hint: First make the class intervals continuous]\n(ii) Is there any other suitable graphical representation for the same data?\n(iii) Is it correct to conclude that the maximum number of leaves are 153 mm long? Why?",
              "table": {
                "head": [
                  "Length (in mm)",
                  "Number of leaves"
                ],
                "rows": [
                  [
                    "118 - 126",
                    "3"
                  ],
                  [
                    "127 - 135",
                    "5"
                  ],
                  [
                    "136 - 144",
                    "9"
                  ],
                  [
                    "145 - 153",
                    "12"
                  ],
                  [
                    "154 - 162",
                    "5"
                  ],
                  [
                    "163 - 171",
                    "4"
                  ],
                  [
                    "172 - 180",
                    "2"
                  ]
                ]
              }
            },
            {
              "video": "bar graph histogram frequency polygon class 9 maths",
              "id": "mt9en13-143-5",
              "no": 5,
              "text": "The following table gives the life times of 400 neon lamps:\n(i) Represent the given information with the help of a histogram.\n(ii) How many lamps have a life time of more than 700 hours?",
              "table": {
                "head": [
                  "Life time (in hours)",
                  "Number of lamps"
                ],
                "rows": [
                  [
                    "300 - 400",
                    "14"
                  ],
                  [
                    "400 - 500",
                    "56"
                  ],
                  [
                    "500 - 600",
                    "60"
                  ],
                  [
                    "600 - 700",
                    "86"
                  ],
                  [
                    "700 - 800",
                    "74"
                  ],
                  [
                    "800 - 900",
                    "62"
                  ],
                  [
                    "900 - 1000",
                    "48"
                  ]
                ]
              }
            },
            {
              "video": "bar graph histogram frequency polygon class 9 maths",
              "id": "mt9en13-143-6",
              "no": 6,
              "text": "The following table gives the distribution of students of two sections according to the marks obtained by them:\nRepresent the marks of the students of both the sections on the same graph by two frequency polygons. From the two polygons compare the performance of the two sections.",
              "table": {
                "head": [
                  "Marks (Section A)",
                  "Frequency (Section A)",
                  "Marks (Section B)",
                  "Frequency (Section B)"
                ],
                "rows": [
                  [
                    "0 - 10",
                    "3",
                    "0 - 10",
                    "5"
                  ],
                  [
                    "10 - 20",
                    "9",
                    "10 - 20",
                    "19"
                  ],
                  [
                    "20 - 30",
                    "17",
                    "20 - 30",
                    "15"
                  ],
                  [
                    "30 - 40",
                    "12",
                    "30 - 40",
                    "10"
                  ],
                  [
                    "40 - 50",
                    "9",
                    "40 - 50",
                    "1"
                  ]
                ]
              }
            },
            {
              "video": "bar graph histogram frequency polygon class 9 maths",
              "id": "mt9en13-143-7",
              "no": 7,
              "text": "The runs scored by two teams A and B on the first 60 balls in a cricket match are given below:\nRepresent the data of both the teams on the same graph by frequency polygons. [Hint: First make the class intervals continuous.]",
              "table": {
                "head": [
                  "Number of balls",
                  "Team A",
                  "Team B"
                ],
                "rows": [
                  [
                    "1 - 6",
                    "2",
                    "5"
                  ],
                  [
                    "7 - 12",
                    "1",
                    "6"
                  ],
                  [
                    "13 - 18",
                    "8",
                    "2"
                  ],
                  [
                    "19 - 24",
                    "9",
                    "10"
                  ],
                  [
                    "25 - 30",
                    "4",
                    "5"
                  ],
                  [
                    "31 - 36",
                    "5",
                    "6"
                  ],
                  [
                    "37 - 42",
                    "6",
                    "3"
                  ],
                  [
                    "43 - 48",
                    "10",
                    "4"
                  ],
                  [
                    "49 - 54",
                    "6",
                    "8"
                  ],
                  [
                    "55 - 60",
                    "2",
                    "10"
                  ]
                ]
              }
            },
            {
              "video": "bar graph histogram frequency polygon class 9 maths",
              "id": "mt9en13-143-8",
              "no": 8,
              "text": "A random survey of the number of children of various age groups playing in a park was found as follows:\nDraw a histogram to represent the data above.",
              "table": {
                "head": [
                  "Age (in years)",
                  "Number of children"
                ],
                "rows": [
                  [
                    "1 - 2",
                    "5"
                  ],
                  [
                    "2 - 3",
                    "3"
                  ],
                  [
                    "3 - 5",
                    "6"
                  ],
                  [
                    "5 - 7",
                    "12"
                  ],
                  [
                    "7 - 10",
                    "9"
                  ],
                  [
                    "10 - 15",
                    "10"
                  ],
                  [
                    "15 - 17",
                    "4"
                  ]
                ]
              }
            },
            {
              "video": "bar graph histogram frequency polygon class 9 maths",
              "id": "mt9en13-143-9",
              "no": 9,
              "text": "100 surnames were randomly picked up from a local telephone directory and a frequency distribution of the number of letters in the English alphabet in the surnames was found as follows:\n(i) Draw a histogram to depict the given information.\n(ii) Write the class interval in which the maximum number of surnames lie.",
              "table": {
                "head": [
                  "Number of letters",
                  "Number of surnames"
                ],
                "rows": [
                  [
                    "1 - 4",
                    "6"
                  ],
                  [
                    "4 - 6",
                    "30"
                  ],
                  [
                    "6 - 8",
                    "44"
                  ],
                  [
                    "8 - 12",
                    "16"
                  ],
                  [
                    "12 - 20",
                    "4"
                  ]
                ]
              }
            }
          ]
        },
        {
          "title": "Exercise 14.4",
          "questions": [
            {
              "video": "mean median mode ungrouped data class 9 maths",
              "id": "mt9en13-144-1",
              "no": 1,
              "text": "The following number of goals were scored by a team in a series of 10 matches:\n2, 3, 4, 5, 0, 1, 3, 3, 4, 3\nFind the mean, median and mode of these scores."
            },
            {
              "video": "mean median mode ungrouped data class 9 maths",
              "id": "mt9en13-144-2",
              "no": 2,
              "text": "In a mathematics test given to 15 students, the following marks (out of 100) are recorded:\n41, 39, 48, 52, 46, 62, 54, 40, 96, 52, 98, 40, 42, 52, 60\nFind the mean, median and mode of this data."
            },
            {
              "video": "mean median mode ungrouped data class 9 maths",
              "id": "mt9en13-144-3",
              "no": 3,
              "text": "The following observations have been arranged in ascending order. If the median of the data is 63, find the value of x.\n29, 32, 48, 50, x, x + 2, 72, 78, 84, 95"
            },
            {
              "video": "mean median mode ungrouped data class 9 maths",
              "id": "mt9en13-144-4",
              "no": 4,
              "text": "Find the mode of 14, 25, 14, 28, 18, 17, 18, 14, 23, 22, 14, 18."
            },
            {
              "video": "mean median mode ungrouped data class 9 maths",
              "id": "mt9en13-144-5",
              "no": 5,
              "text": "Find the mean salary of 60 workers of a factory from the following table:",
              "table": {
                "head": [
                  "Salary (in Rs)",
                  "Number of workers"
                ],
                "rows": [
                  [
                    "3000",
                    "16"
                  ],
                  [
                    "4000",
                    "12"
                  ],
                  [
                    "5000",
                    "10"
                  ],
                  [
                    "6000",
                    "8"
                  ],
                  [
                    "7000",
                    "6"
                  ],
                  [
                    "8000",
                    "4"
                  ],
                  [
                    "9000",
                    "3"
                  ],
                  [
                    "10000",
                    "1"
                  ],
                  [
                    "Total",
                    "60"
                  ]
                ]
              }
            },
            {
              "video": "mean median mode ungrouped data class 9 maths",
              "id": "mt9en13-144-6",
              "no": 6,
              "text": "Give one example of a situation in which (i) the mean is an appropriate measure of central tendency. (ii) the mean is not an appropriate measure of central tendency but the median is an appropriate measure of central tendency."
            }
          ]
        }
      ]
    },
    {
      "no": 14,
      "title": "Probability",
      "kind": "Probability",
      "context": "Chapter: Probability (Class 9 Mathematics, English medium). This is NCERT chapter 15, added as an extra chapter 14 because the course list has no Probability chapter; the book calls the exercise Exercise 15.1. Answer in simple English and show every step. Questions 3, 6, 8, 12 and 13 use data from the Statistics chapter (Example 5 of Section 14.4, Table 14.7, Q.2, Q.5 and Q.1 of Exercise 14.2) that is not stored here. For those, do not guess the numbers: explain the method, and ask the student to give the table from the textbook, then solve it.\nIdea: words like \"probably\", \"chances\", \"doubt\" show uncertainty, and probability measures it with a number. Here we study experimental (empirical) probability, found from what actually happens in trials. A trial is an action that gives one or several outcomes (tossing a coin, throwing a die, tossing two coins together). An event is a collection of some outcomes of the experiment (for example getting an even number on a die is the event {2, 4, 6}).\nFormula: P(E) = (number of trials in which the event happened) / (total number of trials). Empirical probability depends on the number of trials and the outcomes obtained; as the number of trials grows, the value settles (a coin gives about 0.5 for a head, a die about 1/6 for each number). Facts: the probability of an event lies between 0 and 1, both included. An event that cannot happen has probability 0 (an impossible event) and an event that is sure to happen has probability 1. The probabilities of all the outcomes of a trial add up to 1, and P(event) + P(event does not happen) = 1. So the probability of \"not E\" is 1 − P(E).\nAnswer key (Exercise 15.1). Q1 Boundaries 6 out of 30, so she did not hit a boundary in 30 − 6 = 24 balls: P = 24/30 = 4/5 = 0.8. | Q2 Total 1500. (i) P(2 girls) = 475/1500 = 19/60 ≈ 0.317. (ii) P(1 girl) = 814/1500 = 407/750 ≈ 0.543. (iii) P(no girl) = 211/1500 ≈ 0.141. Sum = (475 + 814 + 211)/1500 = 1500/1500 = 1, so yes, the sum is 1. | Q3 From Fig. 14.1 of the Statistics chapter (Example 5; 40 students) 6 students were born in August. P(born in August) = 6/40 = 3/20 = 0.15. | Q4 Total trials 23 + 72 + 77 + 28 = 200. P(2 heads) = 72/200 = 9/25 = 0.36.\nQ5 Total 2400 families. (i) Income 10000 – 13000 and exactly 2 vehicles: 29, P = 29/2400. (ii) Income 16000 or more and exactly 1 vehicle: 579, P = 579/2400 = 193/800 ≈ 0.241. (iii) Income less than 7000 and no vehicle: 10, P = 10/2400 = 1/240. (iv) Income 13000 – 16000 and more than 2 vehicles: 25, P = 25/2400 = 1/96. (v) Owning not more than 1 vehicle means 0 or 1 vehicle. Column 0: 10 + 0 + 1 + 2 + 1 = 14. Column 1: 160 + 305 + 535 + 469 + 579 = 2048. Total 2062, so P = 2062/2400 = 1031/1200 ≈ 0.859. | Q6 Table 14.7 (marks of 90 students): 0 - 20: 7, 20 - 30: 10, 30 - 40: 10, 40 - 50: 20, 50 - 60: 20, 60 - 70: 15, 70 - above: 8. (i) P(less than 20%) = 7/90. (ii) P(60 or above) = (15 + 8)/90 = 23/90.\nQ7 P(like) = 135/200 = 27/40 = 0.675. P(dislike) = 65/200 = 13/40 = 0.325. (The two add to 1.) | Q8 Using the 40 distances of Q.2, Exercise 14.2: (i) 9 engineers live less than 7 km away, P = 9/40. (ii) 31 engineers live 7 km or more away, P = 31/40 (= 1 − 9/40). (iii) No engineer lives within 1/2 km (the smallest distance is 2 km), so P = 0/40 = 0.\nQ9 (activity) Count the two-wheelers, three-wheelers and four-wheelers that pass the school gate in some fixed time, for example 10 minutes. P(two-wheeler) = (number of two-wheelers) / (total vehicles counted). For example, if 60 two-wheelers, 15 three-wheelers and 25 four-wheelers pass, P = 60/100 = 0.6. The answer depends on the student’s own counts. | Q10 (activity) Each student writes a 3-digit number. A number is divisible by 3 when the sum of its digits is divisible by 3. Count the students whose numbers are divisible by 3. P = (number of such students) / (total number of students in the class). For example, 12 out of 40 gives 12/40 = 0.3. The answer depends on the numbers actually written.\nQ11 Total bags 11. Weights more than 5 kg: 5.05, 5.08, 5.03, 5.06, 5.08, 5.04, 5.07, that is 7 bags (4.97, 4.98 are less than 5, and the two 5.00 bags are exactly 5 kg, not more). P = 7/11 ≈ 0.636. | Q12 In the frequency table of Q.5, Exercise 14.2 the class 0.12 - 0.16 has 2 days (0.12 and 0.13). P = 2/30 = 1/15. | Q13 In the frequency table of Q.1, Exercise 14.2: A = 9, B = 6, AB = 3, O = 12 (total 30). P(AB) = 3/30 = 1/10.",
      "sections": [
        {
          "title": "Exercise 15.1",
          "questions": [
            {
              "video": "empirical probability class 9 maths",
              "id": "mt9en14-151-1",
              "no": 1,
              "text": "In a cricket match, a batswoman hits a boundary 6 times out of 30 balls she plays. Find the probability that she did not hit a boundary."
            },
            {
              "video": "empirical probability class 9 maths",
              "id": "mt9en14-151-2",
              "no": 2,
              "text": "1500 families with 2 children were selected randomly, and the following data were recorded. Compute the probability of a family, chosen at random, having (i) 2 girls (ii) 1 girl (iii) No girl. Also check whether the sum of these probabilities is 1.",
              "table": {
                "head": [
                  "Number of girls in a family",
                  "2",
                  "1",
                  "0"
                ],
                "rows": [
                  [
                    "Number of families",
                    "475",
                    "814",
                    "211"
                  ]
                ]
              }
            },
            {
              "video": "empirical probability class 9 maths",
              "id": "mt9en14-151-3",
              "no": 3,
              "text": "Refer to Example 5, Section 14.4, Chapter 14 (Statistics). Find the probability that a student of the class was born in August."
            },
            {
              "video": "empirical probability class 9 maths",
              "id": "mt9en14-151-4",
              "no": 4,
              "text": "Three coins are tossed simultaneously 200 times with the following frequencies of different outcomes. If the three coins are simultaneously tossed again, compute the probability of 2 heads coming up.",
              "table": {
                "head": [
                  "Outcome",
                  "3 heads",
                  "2 heads",
                  "1 head",
                  "No head"
                ],
                "rows": [
                  [
                    "Frequency",
                    "23",
                    "72",
                    "77",
                    "28"
                  ]
                ]
              }
            },
            {
              "video": "empirical probability class 9 maths",
              "id": "mt9en14-151-5",
              "no": 5,
              "text": "An organisation selected 2400 families at random and surveyed them to determine a relationship between income level and the number of vehicles in a family. The information gathered is listed in the table below (columns: number of vehicles per family). Suppose a family is chosen. Find the probability that the family chosen is (i) earning Rs 10000 – 13000 per month and owning exactly 2 vehicles. (ii) earning Rs 16000 or more per month and owning exactly 1 vehicle. (iii) earning less than Rs 7000 per month and does not own any vehicle. (iv) earning Rs 13000 – 16000 per month and owning more than 2 vehicles. (v) owning not more than 1 vehicle.",
              "table": {
                "head": [
                  "Monthly income (in Rs)",
                  "0 vehicles",
                  "1 vehicle",
                  "2 vehicles",
                  "Above 2"
                ],
                "rows": [
                  [
                    "Less than 7000",
                    "10",
                    "160",
                    "25",
                    "0"
                  ],
                  [
                    "7000 – 10000",
                    "0",
                    "305",
                    "27",
                    "2"
                  ],
                  [
                    "10000 – 13000",
                    "1",
                    "535",
                    "29",
                    "1"
                  ],
                  [
                    "13000 – 16000",
                    "2",
                    "469",
                    "59",
                    "25"
                  ],
                  [
                    "16000 or more",
                    "1",
                    "579",
                    "82",
                    "88"
                  ]
                ]
              }
            },
            {
              "video": "empirical probability class 9 maths",
              "id": "mt9en14-151-6",
              "no": 6,
              "text": "Refer to Table 14.7, Chapter 14 (Statistics). (i) Find the probability that a student obtained less than 20% in the mathematics test. (ii) Find the probability that a student obtained marks 60 or above."
            },
            {
              "video": "empirical probability class 9 maths",
              "id": "mt9en14-151-7",
              "no": 7,
              "text": "To know the opinion of the students about the subject statistics, a survey of 200 students was conducted. The data is recorded in the following table. Find the probability that a student chosen at random (i) likes statistics, (ii) does not like it.",
              "table": {
                "head": [
                  "Opinion",
                  "Number of students"
                ],
                "rows": [
                  [
                    "like",
                    "135"
                  ],
                  [
                    "dislike",
                    "65"
                  ]
                ]
              }
            },
            {
              "video": "empirical probability class 9 maths",
              "id": "mt9en14-151-8",
              "no": 8,
              "text": "Refer to Q.2, Exercise 14.2 (Statistics). What is the empirical probability that an engineer lives: (i) less than 7 km from her place of work? (ii) more than or equal to 7 km from her place of work? (iii) within 1/2 km from her place of work?"
            },
            {
              "video": "empirical probability class 9 maths",
              "id": "mt9en14-151-9",
              "no": 9,
              "text": "Activity: Note the frequency of two-wheelers, three-wheelers and four-wheelers going past during a time interval, in front of your school gate. Find the probability that any one vehicle out of the total vehicles you have observed is a two-wheeler."
            },
            {
              "video": "empirical probability class 9 maths",
              "id": "mt9en14-151-10",
              "no": 10,
              "text": "Activity: Ask all the students in your class to write a 3-digit number. Choose any student from the room at random. What is the probability that the number written by her/him is divisible by 3? Remember that a number is divisible by 3, if the sum of its digits is divisible by 3."
            },
            {
              "video": "empirical probability class 9 maths",
              "id": "mt9en14-151-11",
              "no": 11,
              "text": "Eleven bags of wheat flour, each marked 5 kg, actually contained the following weights of flour (in kg): 4.97, 5.05, 5.08, 5.03, 5.00, 5.06, 5.08, 4.98, 5.04, 5.07, 5.00. Find the probability that any of these bags chosen at random contains more than 5 kg of flour."
            },
            {
              "video": "empirical probability class 9 maths",
              "id": "mt9en14-151-12",
              "no": 12,
              "text": "In Q.5, Exercise 14.2 (Statistics), you were asked to prepare a frequency distribution table, regarding the concentration of sulphur dioxide in the air in parts per million of a certain city for 30 days. Using this table, find the probability of the concentration of sulphur dioxide in the interval 0.12 – 0.16 on any of these days."
            },
            {
              "video": "empirical probability class 9 maths",
              "id": "mt9en14-151-13",
              "no": 13,
              "text": "In Q.1, Exercise 14.2 (Statistics), you were asked to prepare a frequency distribution table regarding the blood groups of 30 students of a class. Use this table to determine the probability that a student of this class, selected at random, has blood group AB."
            }
          ]
        }
      ]
    },
    {
      "no": 15,
      "title": "Constructions",
      "kind": "Geometry",
      "context": "Chapter: Constructions (Class 9 Mathematics, English medium). This is NCERT chapter 11, added as an extra chapter 15 because the course list has no Constructions chapter; the book numbers the exercises 11.1 and 11.2. These are drawing questions: the student draws with a ruler and compass (a graduated scale and protractor only where measuring is needed). The AI cannot draw, so answer by giving the numbered steps of construction in simple English, then a short justification (why it is correct). The book has no figures for these exercise questions. Never invent measurements that are not given.\nBasic constructions with justification. (1) Bisector of an angle ABC: with B as centre and any radius draw an arc cutting BA at E and BC at D; with D and E as centres and radius more than half of DE draw arcs meeting at F; join BF. Justification: triangles BEF and BDF are congruent by SSS (BE = BD, EF = DF, BF common), so angle EBF = angle DBF (CPCT). (2) Perpendicular bisector of AB: with A and B as centres and radius more than half of AB draw arcs on both sides meeting at P and Q; join PQ, cutting AB at M. Justification: triangles PAQ and PBQ are congruent (SSS), so angle APM = angle BPM; then triangles PMA and PMB are congruent (SAS), so AM = BM and angle PMA = angle PMB = 90° (linear pair). (3) Angle of 60° at A on ray AB: with A as centre and any radius draw an arc cutting AB at D; with D as centre and the same radius draw an arc cutting the first arc at E; draw ray AE. Justification: AE = AD = DE, so triangle EAD is equilateral and angle EAD = 60°.\nTriangle constructions. (4) Given base BC, a base angle B and the sum AB + AC: draw BC; at B make angle XBC equal to the given angle; cut BD = AB + AC on ray BX; join DC; make angle DCY = angle BDC (or draw the perpendicular bisector of CD); the point A where it meets BD gives triangle ABC. Justification: in triangle ACD, angle ACD = angle ADC so AC = AD, hence AB + AC = AB + AD = BD. It is not possible if AB + AC is not greater than BC. (5) Given base BC, a base angle B and the difference of the other two sides. Case AB > AC: cut BD = AB − AC on ray BX; join DC; draw the perpendicular bisector of DC meeting BX at A; join AC. Justification: A is on the perpendicular bisector of DC so AD = AC and BD = AB − AD = AB − AC. Case AB < AC: the same, but cut BD = AC − AB on the ray opposite to BX (extended backwards through B); the perpendicular bisector of DC meets the ray BX at A. It is not possible if the difference is not less than BC. (6) Given the perimeter AB + BC + CA and the two base angles B and C: draw PQ equal to the perimeter; at P make angle B and at Q make angle C; bisect both angles to meet at A; draw the perpendicular bisector of AP meeting PQ at B and of AQ meeting PQ at C; join AB and AC. Justification: B is on the perpendicular bisector of AP so BA = BP, similarly CA = CQ, so PQ = BP + BC + CQ = AB + BC + CA. Also PA bisects the angle at P, so angle APB is half of the given angle; as BA = BP, angle BAP = angle APB, and the exterior angle ABC = angle BAP + angle APB = the given angle at P. In the same way angle ACB equals the given angle at Q.\nAnswer key. Ex 11.1: Q1 90° (with the 60° construction): with A as centre and any radius draw an arc cutting ray AB at D; with D as centre and the same radius cut the arc at E (angle EAB = 60°); with E as centre and the same radius cut the arc at F (angle FAB = 120°); bisect angle EAF to get ray AG, so angle GAB = 90°. Justification: angle EAB = 60°, angle FAE = 60°, the bisector makes 30° more, so 60° + 30° = 90°. | Q2 45°: construct 90° as above and bisect it; each half is 45°, justification by the angle bisector construction (SSS). | Q3 (i) 30°: construct 60° and bisect it. (ii) 22½°: construct 90°, bisect to get 45°, bisect again to get 22½°. (iii) 15°: construct 60°, bisect to get 30°, bisect again to get 15°. | Q4 (i) 75° = 60° + 15°: construct 60° and 90° on the same ray and bisect the angle between them (the arc points of 60° and 90°) to get 75°. (ii) 105° = 90° + 15°: construct 90° and 120° (60° arcs cut twice) and bisect the angle between them to get 105°. (iii) 135° = 90° + 45°: construct 90° and 180° (the straight line) and bisect the angle between them to get 135°. Then measure each with a protractor to check. | Q5 Equilateral triangle of side a: draw BC = a; with B and C as centres and radius a draw arcs meeting at A; join AB and AC. Justification: AB = BC = AC = a, so all sides are equal; each angle is 60°.\nEx 11.2 (give the steps; a rough check by calculation is shown): Q1 Draw BC = 7 cm; at B make angle 75° and draw ray BX; cut BD = 13 cm on BX; join DC; draw the perpendicular bisector of DC meeting BD at A; join AC. Triangle ABC has AB + AC = BD = 13 cm. | Q2 Draw BC = 8 cm; at B make angle 45° and ray BX; cut BD = 3.5 cm on BX (AB > AC, so D is on the same ray, between B and A); join DC; draw the perpendicular bisector of DC meeting BX at A; join AC. Then AB − AC = BD = 3.5 cm. | Q3 Draw QR = 6 cm; at Q make angle 60° and ray QX. Here PR > PQ, so AC − AB is given: extend XQ backwards (the ray opposite to QX) and cut QD = 2 cm on it; join DR; draw the perpendicular bisector of DR meeting QX at P; join PR. Then PD = PR and PR − PQ = PD − PQ = QD = 2 cm. (Check: the triangle exists because 2 cm is less than QR = 6 cm.) | Q4 Perimeter 11 cm, angles Y = 30°, Z = 90°, so X = 60°. Draw a line segment PQ = 11 cm; at P make 30° and at Q make 90°; bisect both angles to meet at X; draw the perpendicular bisectors of XP and XQ, meeting PQ at Y and Z; join XY and XZ. Calculation check: a 30°-60°-90° triangle has sides in the ratio 1 : √3 : 2, so with the side opposite 30° equal to s the perimeter is s(3 + √3) = 11, so s ≈ 2.32 cm; XZ ≈ 2.32 cm, YZ ≈ 4.03 cm, XY ≈ 4.65 cm. | Q5 Right triangle with base 12 cm and (hypotenuse + other side) = 18 cm: draw base BC = 12 cm; the right angle is at B, so draw the perpendicular BX at B (this is the direction of the other side AB); cut BD = 18 cm on BX; join DC; draw the perpendicular bisector of DC meeting BD at A; join AC. Then AD = AC (the hypotenuse), AB + AC = 18. Calculation check: if the other side is a and the hypotenuse c, c + a = 18 and c² = 144 + a², so (18 − a)² = 144 + a², 324 − 36a = 144, a = 5 cm and c = 13 cm (a 5-12-13 triangle).",
      "sections": [
        {
          "title": "Exercise 11.1",
          "questions": [
            {
              "video": "basic constructions angles class 9 maths",
              "id": "mt9en15-111-1",
              "no": 1,
              "text": "Construct an angle of 90° at the initial point of a given ray and justify the construction."
            },
            {
              "video": "basic constructions angles class 9 maths",
              "id": "mt9en15-111-2",
              "no": 2,
              "text": "Construct an angle of 45° at the initial point of a given ray and justify the construction."
            },
            {
              "video": "basic constructions angles class 9 maths",
              "id": "mt9en15-111-3",
              "no": 3,
              "text": "Construct the angles of the following measurements: (i) 30° (ii) 22½° (iii) 15°"
            },
            {
              "video": "basic constructions angles class 9 maths",
              "id": "mt9en15-111-4",
              "no": 4,
              "text": "Construct the following angles and verify by measuring them by a protractor: (i) 75° (ii) 105° (iii) 135°"
            },
            {
              "video": "basic constructions angles class 9 maths",
              "id": "mt9en15-111-5",
              "no": 5,
              "text": "Construct an equilateral triangle, given its side and justify the construction."
            }
          ]
        },
        {
          "title": "Exercise 11.2",
          "questions": [
            {
              "video": "construction of triangle given base base angle and sum or difference of sides class 9",
              "id": "mt9en15-112-1",
              "no": 1,
              "text": "Construct a triangle ABC in which BC = 7 cm, ∠B = 75° and AB + AC = 13 cm."
            },
            {
              "video": "construction of triangle given base base angle and sum or difference of sides class 9",
              "id": "mt9en15-112-2",
              "no": 2,
              "text": "Construct a triangle ABC in which BC = 8 cm, ∠B = 45° and AB – AC = 3.5 cm."
            },
            {
              "video": "construction of triangle given base base angle and sum or difference of sides class 9",
              "id": "mt9en15-112-3",
              "no": 3,
              "text": "Construct a triangle PQR in which QR = 6 cm, ∠Q = 60° and PR – PQ = 2 cm."
            },
            {
              "video": "construction of triangle given base base angle and sum or difference of sides class 9",
              "id": "mt9en15-112-4",
              "no": 4,
              "text": "Construct a triangle XYZ in which ∠Y = 30°, ∠Z = 90° and XY + YZ + ZX = 11 cm."
            },
            {
              "video": "construction of triangle given base base angle and sum or difference of sides class 9",
              "id": "mt9en15-112-5",
              "no": 5,
              "text": "Construct a right triangle whose base is 12 cm and sum of its hypotenuse and other side is 18 cm."
            }
          ]
        }
      ]
    }
  ]
};

// attach the redrawn book figures (see maths9-figs.js): `fig` = one SVG string, `figs` = one SVG per item of `parts`
const FIGS = require('./maths9-figs.js');
for (const ch of course.chapters) for (const sc of ch.sections || []) for (const q of sc.questions) {
  const g = FIGS[q.id];
  if (Array.isArray(g)) q.figs = g; else if (g) q.fig = g;
}
module.exports = course;
