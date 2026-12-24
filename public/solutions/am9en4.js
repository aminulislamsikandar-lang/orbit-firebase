// Ready-made English Solutions of one chapter (am9en4: Class 9 Advanced Maths, SEBA English medium, Chapter 4 Special Product and Factorization). solutions.js loads this file on demand, the first time a student opens (or is about to open) a Solution of this chapter.
// Entry format and block types: see the header of /solutions-data.js. Entries with lang: 'en' show English labels. The ids listed in /solutions-data.js must match the ids in this file (tests/solutions.test.js checks it).
window.SOLN_DATA = window.SOLN_DATA || {};
Object.assign(window.SOLN_DATA, {
 "am9en4-42-1": {
  "ex": "Exercise 4.2",
  "no": 1,
  "title": "Exercise 4.2 · Question 1",
  "q": "Prove that: (i) (x+y+z)³ = (y+z−x)³+(z+x−y)³+(x+y−z)³+24xyz (ii) 27(a+b+c)³−(2a+b)³−(2b+c)³−(2c+a)³ = 3(a+2b+3c)(b+2c+3a)(c+2a+3b) (iii) (2a−b−c)³+(2b−c−a)³+(2c−a)³+3(a+b−2c)(2b+c−2a)(c+a−b) = b³ (iv) (a+2b)³+(b+2c)³+(c+2a)³+3(a+3b+2c)(b+3c+2a)(c+3a+2b) = 27(a+b+c)³ (v) (x−2y)³+(2y−3z)³+(3z−x)³ = 3(x−2y)(2y−3z)(3z−x) (vi) 8a³−3(a−b)(a+c)(2a+b−c) = (a+b)³+(a−c)³+(c−b)³ (vii) (2a+b+c)³+(a+2b+c)³+(a+b+2c)³ = 64(a+b+c)³−3(3a+3b+2c)(3a+2b+3c)(2a+3b+3c)",
  "lang": "en",
  "lbl": "Solution:",
  "parts": [
   {
    "h": "(i)",
    "blocks": [
     {
      "t": "p",
      "x": "Formula: (a + b + c)³ = a³ + b³ + c³ + 3(a + b)(b + c)(c + a)"
     },
     {
      "t": "p",
      "x": "Let a = y + z − x, b = z + x − y, c = x + y − z."
     },
     {
      "t": "p",
      "x": "a + b + c = x + y + z; a + b = 2z; b + c = 2x; c + a = 2y"
     },
     {
      "t": "p",
      "x": "So (x + y + z)³ = (y + z − x)³ + (z + x − y)³ + (x + y − z)³ + 3(2z)(2x)(2y)"
     },
     {
      "t": "p",
      "x": "= (y + z − x)³ + (z + x − y)³ + (x + y − z)³ + 24xyz"
     },
     {
      "t": "ans",
      "x": "Ans: Proved."
     }
    ]
   },
   {
    "h": "(ii)",
    "blocks": [
     {
      "t": "p",
      "x": "Formula: (a + b + c)³ = a³ + b³ + c³ + 3(a + b)(b + c)(c + a)"
     },
     {
      "t": "p",
      "x": "Let p = 2a + b, q = 2b + c, r = 2c + a."
     },
     {
      "t": "p",
      "x": "p + q + r = 3a + 3b + 3c = 3(a + b + c)"
     },
     {
      "t": "p",
      "x": "p + q = 2a + 3b + c; q + r = a + 2b + 3c; r + p = 3a + b + 2c"
     },
     {
      "t": "p",
      "x": "(p + q + r)³ = p³ + q³ + r³ + 3(p + q)(q + r)(r + p)"
     },
     {
      "t": "p",
      "x": "27(a + b + c)³ = (2a + b)³ + (2b + c)³ + (2c + a)³ + 3(c + 2a + 3b)(a + 2b + 3c)(b + 2c + 3a)"
     },
     {
      "t": "p",
      "x": "27(a + b + c)³ − (2a + b)³ − (2b + c)³ − (2c + a)³ = 3(a + 2b + 3c)(b + 2c + 3a)(c + 2a + 3b)"
     },
     {
      "t": "ans",
      "x": "Ans: Proved."
     }
    ]
   },
   {
    "h": "(iii)",
    "blocks": [
     {
      "t": "p",
      "x": "Formula: (a + b + c)³ = a³ + b³ + c³ + 3(a + b)(b + c)(c + a)"
     },
     {
      "t": "p",
      "x": "Let p = 2a − b − c, q = 2b − c − a, r = 2c − a."
     },
     {
      "t": "p",
      "x": "p + q + r = 2a − b − c + 2b − c − a + 2c − a = b"
     },
     {
      "t": "p",
      "x": "p + q = a + b − 2c; q + r = 2b + c − 2a; r + p = c + a − b"
     },
     {
      "t": "p",
      "x": "(p + q + r)³ = p³ + q³ + r³ + 3(p + q)(q + r)(r + p)"
     },
     {
      "t": "p",
      "x": "b³ = (2a − b − c)³ + (2b − c − a)³ + (2c − a)³ + 3(a + b − 2c)(2b + c − 2a)(c + a − b)"
     },
     {
      "t": "ans",
      "x": "Ans: Proved."
     }
    ]
   },
   {
    "h": "(iv)",
    "blocks": [
     {
      "t": "p",
      "x": "Formula: (a + b + c)³ = a³ + b³ + c³ + 3(a + b)(b + c)(c + a)"
     },
     {
      "t": "p",
      "x": "Let p = a + 2b, q = b + 2c, r = c + 2a."
     },
     {
      "t": "p",
      "x": "p + q + r = 3(a + b + c)"
     },
     {
      "t": "p",
      "x": "p + q = a + 3b + 2c; q + r = 2a + b + 3c = b + 3c + 2a; r + p = 3a + 2b + c = c + 3a + 2b"
     },
     {
      "t": "p",
      "x": "(p + q + r)³ = p³ + q³ + r³ + 3(p + q)(q + r)(r + p)"
     },
     {
      "t": "p",
      "x": "27(a + b + c)³ = (a + 2b)³ + (b + 2c)³ + (c + 2a)³ + 3(a + 3b + 2c)(b + 3c + 2a)(c + 3a + 2b)"
     },
     {
      "t": "ans",
      "x": "Ans: Proved."
     }
    ]
   },
   {
    "h": "(v)",
    "blocks": [
     {
      "t": "p",
      "x": "Let p = x − 2y, q = 2y − 3z, r = 3z − x."
     },
     {
      "t": "p",
      "x": "p + q + r = 0"
     },
     {
      "t": "p",
      "x": "If p + q + r = 0 then p³ + q³ + r³ = 3pqr (Formula 4, corollary)."
     },
     {
      "t": "p",
      "x": "(x − 2y)³ + (2y − 3z)³ + (3z − x)³ = 3(x − 2y)(2y − 3z)(3z − x)"
     },
     {
      "t": "ans",
      "x": "Ans: Proved."
     }
    ]
   },
   {
    "h": "(vi)",
    "blocks": [
     {
      "t": "p",
      "x": "Formula: (a + b + c)³ = a³ + b³ + c³ + 3(a + b)(b + c)(c + a)"
     },
     {
      "t": "p",
      "x": "Let p = a + b, q = a − c, r = c − b."
     },
     {
      "t": "p",
      "x": "p + q + r = 2a; p + q = 2a + b − c; q + r = a − b; r + p = a + c"
     },
     {
      "t": "p",
      "x": "(2a)³ = (a + b)³ + (a − c)³ + (c − b)³ + 3(2a + b − c)(a − b)(a + c)"
     },
     {
      "t": "p",
      "x": "8a³ − 3(a − b)(a + c)(2a + b − c) = (a + b)³ + (a − c)³ + (c − b)³"
     },
     {
      "t": "ans",
      "x": "Ans: Proved."
     }
    ]
   },
   {
    "h": "(vii)",
    "blocks": [
     {
      "t": "p",
      "x": "Formula: (a + b + c)³ = a³ + b³ + c³ + 3(a + b)(b + c)(c + a)"
     },
     {
      "t": "p",
      "x": "Let p = 2a + b + c, q = a + 2b + c, r = a + b + 2c."
     },
     {
      "t": "p",
      "x": "p + q + r = 4(a + b + c); p + q = 3a + 3b + 2c; q + r = 2a + 3b + 3c; r + p = 3a + 2b + 3c"
     },
     {
      "t": "p",
      "x": "64(a + b + c)³ = p³ + q³ + r³ + 3(3a + 3b + 2c)(2a + 3b + 3c)(3a + 2b + 3c)"
     },
     {
      "t": "p",
      "x": "(2a + b + c)³ + (a + 2b + c)³ + (a + b + 2c)³ = 64(a + b + c)³ − 3(3a + 3b + 2c)(3a + 2b + 3c)(2a + 3b + 3c)"
     },
     {
      "t": "ans",
      "x": "Ans: Proved."
     }
    ]
   }
  ]
 },
 "am9en4-42-2": {
  "ex": "Exercise 4.2",
  "no": 2,
  "title": "Exercise 4.2 · Question 2",
  "q": "Find the product of: (i) (x+a)(x+3a)(x+5a) (ii) (x+1)(x+2)(x+3) (iii) (x−c)(x−d)(x+k) (iv) (a+b+1)(a²+b²+1−ab−b−a) (v) (a+b−c)(a²+b²+c²−ab+bc+ca) (vi) (x+2y+3z)(x²+4y²+9z²−2xy−6yz−3zx) (vii) (3a−5b−2)(9a²+25b²+15ab+6a−10b+4)",
  "lang": "en",
  "lbl": "Solution:",
  "parts": [
   {
    "h": "(i) (x + a)(x + 3a)(x + 5a)",
    "blocks": [
     {
      "t": "p",
      "x": "Formula: (x + a)(x + b)(x + c) = x³ + (a + b + c)x² + (ab + bc + ca)x + abc"
     },
     {
      "t": "p",
      "x": "Here the three numbers are a, 3a, 5a: sum = 9a; ab + bc + ca = 3a² + 15a² + 5a² = 23a²; product = 15a³"
     },
     {
      "t": "p",
      "x": "= x³ + 9ax² + 23a²x + 15a³"
     },
     {
      "t": "ans",
      "x": "Ans: x³ + 9ax² + 23a²x + 15a³"
     }
    ]
   },
   {
    "h": "(ii) (x + 1)(x + 2)(x + 3)",
    "blocks": [
     {
      "t": "p",
      "x": "Numbers 1, 2, 3: sum = 6; 1·2 + 2·3 + 3·1 = 11; product = 6"
     },
     {
      "t": "p",
      "x": "= x³ + 6x² + 11x + 6"
     },
     {
      "t": "ans",
      "x": "Ans: x³ + 6x² + 11x + 6"
     }
    ]
   },
   {
    "h": "(iii) (x − c)(x − d)(x + k)",
    "blocks": [
     {
      "t": "p",
      "x": "Numbers −c, −d, k: sum = −c − d + k; (−c)(−d) + (−d)(k) + (k)(−c) = cd − dk − ck; product = (−c)(−d)(k) = cdk"
     },
     {
      "t": "p",
      "x": "(x − c)(x − d)(x + k) = x³ + (k − c − d)x² + (cd − dk − ck)x + cdk"
     },
     {
      "t": "ans",
      "x": "Ans: x³ + (k − c − d)x² + (cd − ck − dk)x + cdk"
     }
    ]
   },
   {
    "h": "(iv) (a + b + 1)(a² + b² + 1 − ab − b − a)",
    "blocks": [
     {
      "t": "p",
      "x": "Use (A + B + C)(A² + B² + C² − AB − BC − CA) = A³ + B³ + C³ − 3ABC with A = a, B = b, C = 1."
     },
     {
      "t": "p",
      "x": "A² + B² + C² − AB − BC − CA = a² + b² + 1 − ab − b − a ✓"
     },
     {
      "t": "p",
      "x": "= a³ + b³ + 1 − 3ab"
     },
     {
      "t": "ans",
      "x": "Ans: a³ + b³ + 1 − 3ab"
     }
    ]
   },
   {
    "h": "(v) (a + b − c)(a² + b² + c² − ab + bc + ca)",
    "blocks": [
     {
      "t": "p",
      "x": "Take A = a, B = b, C = −c."
     },
     {
      "t": "p",
      "x": "A² + B² + C² − AB − BC − CA = a² + b² + c² − ab + bc + ca ✓"
     },
     {
      "t": "p",
      "x": "A³ + B³ + C³ − 3ABC = a³ + b³ − c³ − 3(a)(b)(−c) = a³ + b³ − c³ + 3abc"
     },
     {
      "t": "ans",
      "x": "Ans: a³ + b³ − c³ + 3abc"
     }
    ]
   },
   {
    "h": "(vi) (x + 2y + 3z)(x² + 4y² + 9z² − 2xy − 6yz − 3zx)",
    "blocks": [
     {
      "t": "p",
      "x": "Take A = x, B = 2y, C = 3z. Then AB = 2xy, BC = 6yz, CA = 3zx ✓"
     },
     {
      "t": "p",
      "x": "= A³ + B³ + C³ − 3ABC = x³ + 8y³ + 27z³ − 3(x)(2y)(3z)"
     },
     {
      "t": "ans",
      "x": "Ans: x³ + 8y³ + 27z³ − 18xyz"
     }
    ]
   },
   {
    "h": "(vii) (3a − 5b − 2)(9a² + 25b² + 15ab + 6a − 10b + 4)",
    "blocks": [
     {
      "t": "p",
      "x": "Take A = 3a, B = −5b, C = −2."
     },
     {
      "t": "p",
      "x": "A² + B² + C² − AB − BC − CA = 9a² + 25b² + 4 + 15ab − 10b + 6a ✓"
     },
     {
      "t": "p",
      "x": "= A³ + B³ + C³ − 3ABC = 27a³ − 125b³ − 8 − 3(3a)(−5b)(−2)"
     },
     {
      "t": "p",
      "x": "= 27a³ − 125b³ − 8 − 90ab"
     },
     {
      "t": "ans",
      "x": "Ans: 27a³ − 125b³ − 8 − 90ab"
     }
    ]
   }
  ]
 },
 "am9en4-42-3": {
  "ex": "Exercise 4.2",
  "no": 3,
  "title": "Exercise 4.2 · Question 3",
  "q": "Divide: (i) x³+8y³−27z³+18xyz by x²+4y²+9z²+3xz+6yz−2xy (ii) (x−y)³+(y−z)³+(z−x)³ by (x−y)(y−z)(z−x) (iii) x²(3z−2y)+4y²(x+3z)+9z²(x−2y)−12xyz by (x−2y)(3z−2y)(3z+x) (iv) x³+y³+1−3xy by x+y+1 (v) (b+c)²(2a+b+c)+(c+a)²(a+2b+c)+(a+b)²(a+b+2c)+3(b+c)(c+a)(a+b) by a+b+c (vi) a³+b³+c³+a²(b+c)+b²(c+a)+c²(a+b) by a²+b²+c²",
  "lang": "en",
  "lbl": "Solution:",
  "parts": [
   {
    "h": "(i) (x³ + 8y³ − 27z³ + 18xyz) ÷ (x² + 4y² + 9z² + 3xz + 6yz − 2xy)",
    "blocks": [
     {
      "t": "p",
      "x": "Take A = x, B = 2y, C = −3z. Then x³ + 8y³ − 27z³ + 18xyz = A³ + B³ + C³ − 3ABC (−3ABC = −3(x)(2y)(−3z) = 18xyz ✓)"
     },
     {
      "t": "p",
      "x": "= (A + B + C)(A² + B² + C² − AB − BC − CA) = (x + 2y − 3z)(x² + 4y² + 9z² − 2xy + 6yz + 3zx)"
     },
     {
      "t": "p",
      "x": "The second factor is the divisor."
     },
     {
      "t": "ans",
      "x": "Ans: Quotient = x + 2y − 3z"
     }
    ]
   },
   {
    "h": "(ii) [(x − y)³ + (y − z)³ + (z − x)³] ÷ (x − y)(y − z)(z − x)",
    "blocks": [
     {
      "t": "p",
      "x": "Let p = x − y, q = y − z, r = z − x. Then p + q + r = 0, so p³ + q³ + r³ = 3pqr."
     },
     {
      "t": "p",
      "x": "Numerator = 3(x − y)(y − z)(z − x)"
     },
     {
      "t": "ans",
      "x": "Ans: Quotient = 3"
     }
    ]
   },
   {
    "h": "(iii) [x²(3z − 2y) + 4y²(x + 3z) + 9z²(x − 2y) − 12xyz] ÷ (x − 2y)(3z − 2y)(3z + x)",
    "blocks": [
     {
      "t": "p",
      "x": "Take a = x, b = −2y, c = 3z."
     },
     {
      "t": "p",
      "x": "a²(b + c) = x²(3z − 2y); b²(c + a) = 4y²(3z + x); c²(a + b) = 9z²(x − 2y); 2abc = −12xyz"
     },
     {
      "t": "p",
      "x": "Numerator = a²(b + c) + b²(c + a) + c²(a + b) + 2abc = (a + b)(b + c)(c + a)"
     },
     {
      "t": "p",
      "x": "= (x − 2y)(3z − 2y)(3z + x)"
     },
     {
      "t": "ans",
      "x": "Ans: Quotient = 1"
     }
    ]
   },
   {
    "h": "(iv) (x³ + y³ + 1 − 3xy) ÷ (x + y + 1)",
    "blocks": [
     {
      "t": "p",
      "x": "x³ + y³ + 1 − 3xy = A³ + B³ + C³ − 3ABC with A = x, B = y, C = 1"
     },
     {
      "t": "p",
      "x": "= (x + y + 1)(x² + y² + 1 − xy − y − x)"
     },
     {
      "t": "ans",
      "x": "Ans: Quotient = x² + y² − xy − x − y + 1"
     }
    ]
   },
   {
    "h": "(v) [(b + c)²(2a + b + c) + (c + a)²(a + 2b + c) + (a + b)²(a + b + 2c) + 3(b + c)(c + a)(a + b)] ÷ (a + b + c)",
    "blocks": [
     {
      "t": "p",
      "x": "Let p = b + c, q = c + a, r = a + b. Then 2a + b + c = q + r, a + 2b + c = r + p, a + b + 2c = p + q."
     },
     {
      "t": "p",
      "x": "Numerator = p²(q + r) + q²(r + p) + r²(p + q) + 3pqr = (p + q + r)(pq + qr + rp)  (Formula 8)"
     },
     {
      "t": "p",
      "x": "p + q + r = 2(a + b + c)"
     },
     {
      "t": "p",
      "x": "pq + qr + rp = (b + c)(c + a) + (c + a)(a + b) + (a + b)(b + c) = a² + b² + c² + 3(ab + bc + ca)"
     },
     {
      "t": "p",
      "x": "Numerator = 2(a + b + c)(a² + b² + c² + 3ab + 3bc + 3ca)"
     },
     {
      "t": "ans",
      "x": "Ans: Quotient = 2(a² + b² + c² + 3ab + 3bc + 3ca)"
     }
    ]
   },
   {
    "h": "(vi) [a³ + b³ + c³ + a²(b + c) + b²(c + a) + c²(a + b)] ÷ (a² + b² + c²)",
    "blocks": [
     {
      "t": "p",
      "x": "(a + b + c)(a² + b² + c²) = a³ + ab² + ac² + a²b + b³ + bc² + a²c + b²c + c³"
     },
     {
      "t": "p",
      "x": "= a³ + b³ + c³ + a²(b + c) + b²(c + a) + c²(a + b) = the numerator"
     },
     {
      "t": "ans",
      "x": "Ans: Quotient = a + b + c"
     }
    ]
   }
  ]
 },
 "am9en4-42-4": {
  "ex": "Exercise 4.2",
  "no": 4,
  "title": "Exercise 4.2 · Question 4",
  "q": "Factorise: (i) 8x³−(x−y)³−(y−z)³−(z+x)³ (ii) x⁶+5x³+8 (iii) 8(x+y+z)³−(y+z)³−(z+x)³−(x+y)³ (iv) x³−(a+b+c)x²+x(ab+bc+ca)−abc (v) t³+(a+b−c)t²−(bc+ca−ab)t−abc (vi) (x+3y+12z)(12yz+4zx+xy)−12xyz (vii) a²(3c−2b)+4b²(a+3c)+9c²(a−2b)−12abc (viii) 2x²y²z²+x²y²(x²+y²)+y²z²(y²+z²)+z²x²(z²+x²) (ix) a(b−c)²+b(c−a)²+c(a−b)²+8abc (x) x(y²+z²)−y(z²+x²)−z(x²+y²)+3xyz (xi) 3xy(y−3x)+2yz(y−2z)+6xz(3x+2z)−18xyz (xii) a(b+c)²+b(c+a)²+c(a+b)²−4abc (xiii) (y+z)²(2x+y+z)+(z+x)²(x+2y+z)+(x+y)²(x+y+2z)+3(x+y)(y+z)(z+x) (xiv) (x+y)²(x²+y²+x−y)+(x−y)²(x²+y²+x+y)+2x(x²+y²)²+3(x⁴−y⁴) (xv) 2(a²b+b²c+c²a)+4(ab²+bc²+ca²)+9abc (xvi) (a+b)(ab+c²)+c(a²+b²)+3abc (xvii) x(y−z)²+y(z−x)²+z(x−y)²+8xyz (xviii) (x²−yz)³+(y²−xz)³+(z²−xy)³−3(x²−yz)(y²−zx)(z²−xy) (xix) (5l−2m)³+(m−2n)³+(m+2n−5l)³ (xx) 9x²y+90zx²+10y²z+3xy²+300z²x+100yz²+90xyz (xxi) ab(a+b−x)+bc(b+c−x)+ca(c+a−x)+3abc",
  "lang": "en",
  "lbl": "Solution:",
  "parts": [
   {
    "h": "(i) 8x³ − (x − y)³ − (y − z)³ − (z + x)³",
    "blocks": [
     {
      "t": "p",
      "x": "Let p = x − y, q = y − z, r = z + x. p + q + r = 2x, so (p + q + r)³ = 8x³."
     },
     {
      "t": "p",
      "x": "8x³ = p³ + q³ + r³ + 3(p + q)(q + r)(r + p), where p + q = x − z, q + r = x + y, r + p = 2x − y + z"
     },
     {
      "t": "p",
      "x": "8x³ − p³ − q³ − r³ = 3(x − z)(x + y)(2x − y + z)"
     },
     {
      "t": "ans",
      "x": "Ans: 3(x + y)(x − z)(2x − y + z)"
     }
    ]
   },
   {
    "h": "(ii) x⁶ + 5x³ + 8",
    "blocks": [
     {
      "t": "p",
      "x": "Take A = x², B = 2, C = −x. A³ + B³ + C³ − 3ABC = x⁶ + 8 − x³ + 6x³ = x⁶ + 5x³ + 8 ✓"
     },
     {
      "t": "p",
      "x": "= (A + B + C)(A² + B² + C² − AB − BC − CA) = (x² + 2 − x)(x⁴ + 4 + x² − 2x² + 2x + x³)"
     },
     {
      "t": "ans",
      "x": "Ans: (x² − x + 2)(x⁴ + x³ − x² + 2x + 4)"
     }
    ]
   },
   {
    "h": "(iii) 8(x + y + z)³ − (y + z)³ − (z + x)³ − (x + y)³",
    "blocks": [
     {
      "t": "p",
      "x": "Let p = y + z, q = z + x, r = x + y. p + q + r = 2(x + y + z), so (p + q + r)³ = 8(x + y + z)³"
     },
     {
      "t": "p",
      "x": "8(x + y + z)³ − p³ − q³ − r³ = 3(p + q)(q + r)(r + p), p + q = x + y + 2z, q + r = 2x + y + z, r + p = x + 2y + z"
     },
     {
      "t": "ans",
      "x": "Ans: 3(2x + y + z)(x + 2y + z)(x + y + 2z)"
     }
    ]
   },
   {
    "h": "(iv) x³ − (a + b + c)x² + x(ab + bc + ca) − abc",
    "blocks": [
     {
      "t": "p",
      "x": "By the corollary of Formula 2: (x − a)(x − b)(x − c) = x³ − (a + b + c)x² + (ab + bc + ca)x − abc"
     },
     {
      "t": "ans",
      "x": "Ans: (x − a)(x − b)(x − c)"
     }
    ]
   },
   {
    "h": "(v) t³ + (a + b − c)t² − (bc + ca − ab)t − abc",
    "blocks": [
     {
      "t": "p",
      "x": "Compare with (t + a)(t + b)(t − c) = t³ + (a + b − c)t² + (ab − bc − ca)t − abc (Formula 2 with numbers a, b, −c)"
     },
     {
      "t": "p",
      "x": "Here ab − bc − ca = −(bc + ca − ab) ✓"
     },
     {
      "t": "ans",
      "x": "Ans: (t + a)(t + b)(t − c)"
     }
    ]
   },
   {
    "h": "(vi) (x + 3y + 12z)(12yz + 4zx + xy) − 12xyz",
    "blocks": [
     {
      "t": "p",
      "x": "Let a = x, b = 3y, c = 12z. Then ab + bc + ca = 3xy + 36yz + 12zx = 3(xy + 12yz + 4zx) and abc = 36xyz."
     },
     {
      "t": "p",
      "x": "Expression = (1/3)[(a + b + c)(ab + bc + ca) − abc] = (1/3)(a + b)(b + c)(c + a)"
     },
     {
      "t": "p",
      "x": "= (1/3)(x + 3y)(3y + 12z)(12z + x) = (x + 3y)(y + 4z)(x + 12z)"
     },
     {
      "t": "ans",
      "x": "Ans: (x + 3y)(y + 4z)(x + 12z)"
     }
    ]
   },
   {
    "h": "(vii) a²(3c − 2b) + 4b²(a + 3c) + 9c²(a − 2b) − 12abc",
    "blocks": [
     {
      "t": "p",
      "x": "Let p = a, q = −2b, r = 3c. Then p²(q + r) = a²(3c − 2b), q²(r + p) = 4b²(3c + a), r²(p + q) = 9c²(a − 2b), 2pqr = −12abc."
     },
     {
      "t": "p",
      "x": "Expression = p²(q + r) + q²(r + p) + r²(p + q) + 2pqr = (p + q)(q + r)(r + p)"
     },
     {
      "t": "ans",
      "x": "Ans: (a − 2b)(3c − 2b)(3c + a)"
     }
    ]
   },
   {
    "h": "(viii) 2x²y²z² + x²y²(x² + y²) + y²z²(y² + z²) + z²x²(z² + x²)",
    "blocks": [
     {
      "t": "p",
      "x": "Let a = x², b = y², c = z²."
     },
     {
      "t": "p",
      "x": "Expression = ab(a + b) + bc(b + c) + ca(c + a) + 2abc = (a + b)(b + c)(c + a)"
     },
     {
      "t": "ans",
      "x": "Ans: (x² + y²)(y² + z²)(z² + x²)"
     }
    ]
   },
   {
    "h": "(ix) a(b − c)² + b(c − a)² + c(a − b)² + 8abc",
    "blocks": [
     {
      "t": "p",
      "x": "a(b − c)² = a(b² + c²) − 2abc; similarly for the others."
     },
     {
      "t": "p",
      "x": "Sum = a(b² + c²) + b(c² + a²) + c(a² + b²) − 6abc + 8abc = a(b² + c²) + b(c² + a²) + c(a² + b²) + 2abc"
     },
     {
      "t": "p",
      "x": "= (a + b)(b + c)(c + a)  (Formula 7)"
     },
     {
      "t": "ans",
      "x": "Ans: (a + b)(b + c)(c + a)"
     }
    ]
   },
   {
    "h": "(x) x(y² + z²) − y(z² + x²) − z(x² + y²) + 3xyz",
    "blocks": [
     {
      "t": "p",
      "x": "Let a = x, b = −y, c = −z. Then a(b² + c²) = x(y² + z²), b(c² + a²) = −y(z² + x²), c(a² + b²) = −z(x² + y²), 3abc = 3xyz."
     },
     {
      "t": "p",
      "x": "Expression = a(b² + c²) + b(c² + a²) + c(a² + b²) + 3abc = (a + b + c)(ab + bc + ca)  (Formula 10)"
     },
     {
      "t": "p",
      "x": "= (x − y − z)(−xy + yz − zx)"
     },
     {
      "t": "ans",
      "x": "Ans: (x − y − z)(yz − zx − xy)"
     }
    ]
   },
   {
    "h": "(xi) 3xy(y − 3x) + 2yz(y − 2z) + 6xz(3x + 2z) − 18xyz",
    "blocks": [
     {
      "t": "p",
      "x": "Let a = 3x, b = −y, c = 2z. Then ab(a + b) = 3xy(y − 3x) (since ab = −3xy and a + b = 3x − y), bc(b + c) = 2yz(y − 2z), ca(c + a) = 6xz(2z + 3x), 3abc = −18xyz."
     },
     {
      "t": "p",
      "x": "Expression = ab(a + b) + bc(b + c) + ca(c + a) + 3abc = (a + b + c)(ab + bc + ca)  (Formula 9)"
     },
     {
      "t": "p",
      "x": "= (3x − y + 2z)(−3xy − 2yz + 6xz)"
     },
     {
      "t": "ans",
      "x": "Ans: (3x − y + 2z)(6xz − 3xy − 2yz)"
     }
    ]
   },
   {
    "h": "(xii) a(b + c)² + b(c + a)² + c(a + b)² − 4abc",
    "blocks": [
     {
      "t": "p",
      "x": "a(b + c)² = a(b² + c²) + 2abc, so the sum of the first three terms = a(b² + c²) + b(c² + a²) + c(a² + b²) + 6abc"
     },
     {
      "t": "p",
      "x": "Expression = a(b² + c²) + b(c² + a²) + c(a² + b²) + 2abc = (a + b)(b + c)(c + a)"
     },
     {
      "t": "ans",
      "x": "Ans: (a + b)(b + c)(c + a)"
     }
    ]
   },
   {
    "h": "(xiii) (y + z)²(2x + y + z) + (z + x)²(x + 2y + z) + (x + y)²(x + y + 2z) + 3(x + y)(y + z)(z + x)",
    "blocks": [
     {
      "t": "p",
      "x": "Let p = y + z, q = z + x, r = x + y. Then 2x + y + z = q + r, x + 2y + z = r + p, x + y + 2z = p + q."
     },
     {
      "t": "p",
      "x": "Expression = p²(q + r) + q²(r + p) + r²(p + q) + 3pqr = (p + q + r)(pq + qr + rp)"
     },
     {
      "t": "p",
      "x": "p + q + r = 2(x + y + z); pq + qr + rp = x² + y² + z² + 3(xy + yz + zx)"
     },
     {
      "t": "ans",
      "x": "Ans: 2(x + y + z)(x² + y² + z² + 3xy + 3yz + 3zx)"
     }
    ]
   },
   {
    "h": "(xiv) (x + y)²(x² + y² + x − y) + (x − y)²(x² + y² + x + y) + 2x(x² + y²)² + 3(x⁴ − y⁴)",
    "blocks": [
     {
      "t": "p",
      "x": "Let s = x² + y². Then (x + y)² = s + 2xy and (x − y)² = s − 2xy."
     },
     {
      "t": "p",
      "x": "First two terms = (s + 2xy)(s + x − y) + (s − 2xy)(s + x + y) = 2s² + 2sx − 4xy²"
     },
     {
      "t": "p",
      "x": "Third term = 2xs²; fourth term = 3(x² − y²)s"
     },
     {
      "t": "p",
      "x": "Total = 2s² + 2sx − 4xy² + 2xs² + 3(x² − y²)s"
     },
     {
      "t": "p",
      "x": "Group: = (s + 2x)(2xs + x² − y²) — multiplying out (s + 2x)(2xs + x² − y²) = 2xs² + s(x² − y²) + 4x²s + 2x(x² − y²) gives the same polynomial."
     },
     {
      "t": "p",
      "x": "With s = x² + y²: s + 2x = x² + 2x + y² and 2xs + x² − y² = 2x³ + x² + 2xy² − y²"
     },
     {
      "t": "ans",
      "x": "Ans: (x² + 2x + y²)(2x³ + x² + 2xy² − y²)"
     }
    ]
   },
   {
    "h": "(xv) 2(a²b + b²c + c²a) + 4(ab² + bc² + ca²) + 9abc",
    "blocks": [
     {
      "t": "p",
      "x": "Multiply out (a + 2b)(b + 2c)(c + 2a): (a + 2b)(b + 2c) = ab + 2ac + 2b² + 4bc"
     },
     {
      "t": "p",
      "x": "× (c + 2a) = abc + 2a²b + 2ac² + 4a²c + 2b²c + 4ab² + 4bc² + 8abc"
     },
     {
      "t": "p",
      "x": "= 2a²b + 2b²c + 2c²a + 4ab² + 4bc² + 4ca² + 9abc ✓ (equal to the given expression)"
     },
     {
      "t": "ans",
      "x": "Ans: (a + 2b)(b + 2c)(c + 2a)"
     }
    ]
   },
   {
    "h": "(xvi) (a + b)(ab + c²) + c(a² + b²) + 3abc",
    "blocks": [
     {
      "t": "p",
      "x": "(a + b)(ab + c²) = a²b + ab² + ac² + bc²"
     },
     {
      "t": "p",
      "x": "Expression = a²b + ab² + ac² + bc² + a²c + b²c + 3abc = a²(b + c) + b²(c + a) + c²(a + b) + 3abc"
     },
     {
      "t": "p",
      "x": "= (a + b + c)(ab + bc + ca)  (Formula 8)"
     },
     {
      "t": "ans",
      "x": "Ans: (a + b + c)(ab + bc + ca)"
     }
    ]
   },
   {
    "h": "(xvii) x(y − z)² + y(z − x)² + z(x − y)² + 8xyz",
    "blocks": [
     {
      "t": "p",
      "x": "As in (ix): x(y − z)² + y(z − x)² + z(x − y)² = x(y² + z²) + y(z² + x²) + z(x² + y²) − 6xyz"
     },
     {
      "t": "p",
      "x": "Expression = x(y² + z²) + y(z² + x²) + z(x² + y²) + 2xyz = (x + y)(y + z)(z + x)"
     },
     {
      "t": "ans",
      "x": "Ans: (x + y)(y + z)(z + x)"
     }
    ]
   },
   {
    "h": "(xviii) (x² − yz)³ + (y² − xz)³ + (z² − xy)³ − 3(x² − yz)(y² − zx)(z² − xy)",
    "blocks": [
     {
      "t": "p",
      "x": "Let A = x² − yz, B = y² − zx, C = z² − xy. Expression = A³ + B³ + C³ − 3ABC = (A + B + C)(A² + B² + C² − AB − BC − CA)"
     },
     {
      "t": "p",
      "x": "A + B + C = x² + y² + z² − xy − yz − zx = Q"
     },
     {
      "t": "p",
      "x": "A − B = x² − y² − yz + zx = (x − y)(x + y + z); similarly B − C = (y − z)(x + y + z), C − A = (z − x)(x + y + z)"
     },
     {
      "t": "p",
      "x": "A² + B² + C² − AB − BC − CA = ½[(A − B)² + (B − C)² + (C − A)²] = ½(x + y + z)²[(x − y)² + (y − z)² + (z − x)²] = (x + y + z)² Q"
     },
     {
      "t": "p",
      "x": "Expression = Q × (x + y + z)² Q = [(x + y + z)Q]² = (x³ + y³ + z³ − 3xyz)²"
     },
     {
      "t": "ans",
      "x": "Ans: (x³ + y³ + z³ − 3xyz)²"
     }
    ]
   },
   {
    "h": "(xix) (5l − 2m)³ + (m − 2n)³ + (m + 2n − 5l)³",
    "blocks": [
     {
      "t": "p",
      "x": "Let p = 5l − 2m, q = m − 2n, r = m + 2n − 5l. p + q + r = 0, so p³ + q³ + r³ = 3pqr"
     },
     {
      "t": "ans",
      "x": "Ans: 3(5l − 2m)(m − 2n)(m + 2n − 5l)"
     }
    ]
   },
   {
    "h": "(xx) 9x²y + 90zx² + 10y²z + 3xy² + 300z²x + 100yz² + 90xyz",
    "blocks": [
     {
      "t": "p",
      "x": "Let a = 3x, b = y, c = 10z. Then a²b = 9x²y, a²c = 90x²z, b²c = 10y²z, b²a = 3xy², c²a = 300xz², c²b = 100yz², 3abc = 90xyz."
     },
     {
      "t": "p",
      "x": "Expression = a²(b + c) + b²(c + a) + c²(a + b) + 3abc = (a + b + c)(ab + bc + ca)"
     },
     {
      "t": "p",
      "x": "ab + bc + ca = 3xy + 10yz + 30zx"
     },
     {
      "t": "ans",
      "x": "Ans: (3x + y + 10z)(3xy + 10yz + 30zx)"
     }
    ]
   },
   {
    "h": "(xxi) ab(a + b − x) + bc(b + c − x) + ca(c + a − x) + 3abc",
    "blocks": [
     {
      "t": "p",
      "x": "= [ab(a + b) + bc(b + c) + ca(c + a) + 3abc] − x(ab + bc + ca)"
     },
     {
      "t": "p",
      "x": "= (a + b + c)(ab + bc + ca) − x(ab + bc + ca)  (Formula 9)"
     },
     {
      "t": "p",
      "x": "= (a + b + c − x)(ab + bc + ca)"
     },
     {
      "t": "ans",
      "x": "Ans: (a + b + c − x)(ab + bc + ca)"
     }
    ]
   }
  ],
  "tail": [
   {
    "t": "note",
    "x": "The book's printed answer to (vii) has (3c − a); the correct factor is (3c + a)."
   }
  ]
 },
 "am9en4-42-5": {
  "ex": "Exercise 4.2",
  "no": 5,
  "title": "Exercise 4.2 · Question 5",
  "q": "(i) If a+2b = 4c, show a³+8b³−64c³+24abc = 0. (ii) If 3s = 2(a+b+c), show (s−b−c)³+(s−c−a)³+(s−a−b)³+3(b+c−s)(c+a−s)(a+b−s) = 0. (iii) If 2x−y = 5, show 8x³−y³−30xy+27 = 152. (iv) If a = y+z, b = z+x, c = x+y, show a²+b²+c²−bc−ca−ab = x²+y²+z²−yz−zx−xy. (v) If a+b+c = p, prove (p−3a)³+(p−3b)³+(p−3c)³−3(p−3a)(p−3b)(p−3c) = 0. (vi) If p = x²−y², q = 2xy, r = x²+y², show p⁶+q⁶−r⁶+3p²q²r² = 0. (vii) Prove x²{x⁴−(y²−z²)²}+y²{y⁴−(z²−x²)²}+z²{z⁴−(x²−y²)²}+(x²+y²−z²)(y²+z²−x²)(z²+x²−y²) = 4x²y²z². (viii) If x+y+z = 3m/4, prove 3(m−4x)(m−4y)(m−4z) = (m−4x)³+(m−4y)³+(m−4z)³. (ix) If p = x+y−z, q = y+z−x, r = z+x−y, prove p³+q³+r³−4(x³+y³+z³) = 3(pqr−4xyz). (x) If 1/a+1/b+1/c = 1/(a+b+c), show 1/a³+1/b³+1/c³ = 1/(a³+b³+c³).",
  "lang": "en",
  "lbl": "Solution:",
  "parts": [
   {
    "h": "(i) If a + 2b = 4c, show a³ + 8b³ − 64c³ + 24abc = 0",
    "blocks": [
     {
      "t": "p",
      "x": "a + 2b − 4c = 0. Take p = a, q = 2b, r = −4c: p + q + r = 0, so p³ + q³ + r³ = 3pqr."
     },
     {
      "t": "p",
      "x": "a³ + 8b³ − 64c³ = 3(a)(2b)(−4c) = −24abc"
     },
     {
      "t": "p",
      "x": "So a³ + 8b³ − 64c³ + 24abc = 0"
     },
     {
      "t": "ans",
      "x": "Ans: Proved."
     }
    ]
   },
   {
    "h": "(ii) If 3s = 2(a + b + c) show (s − b − c)³ + (s − c − a)³ + (s − a − b)³ + 3(b + c − s)(c + a − s)(a + b − s) = 0",
    "blocks": [
     {
      "t": "p",
      "x": "Let p = s − b − c, q = s − c − a, r = s − a − b. p + q + r = 3s − 2(a + b + c) = 0, so p³ + q³ + r³ = 3pqr."
     },
     {
      "t": "p",
      "x": "Also b + c − s = −p, c + a − s = −q, a + b − s = −r, so 3(b + c − s)(c + a − s)(a + b − s) = −3pqr"
     },
     {
      "t": "p",
      "x": "Sum = 3pqr − 3pqr = 0"
     },
     {
      "t": "ans",
      "x": "Ans: Proved."
     }
    ]
   },
   {
    "h": "(iii) If 2x − y = 5 show 8x³ − y³ − 30xy + 27 = 152",
    "blocks": [
     {
      "t": "p",
      "x": "(2x − y)³ = 8x³ − y³ − 3(2x)(y)(2x − y) = 8x³ − y³ − 6xy(2x − y)"
     },
     {
      "t": "p",
      "x": "5³ = 8x³ − y³ − 6xy × 5 ⇒ 125 = 8x³ − y³ − 30xy"
     },
     {
      "t": "p",
      "x": "8x³ − y³ − 30xy + 27 = 125 + 27 = 152"
     },
     {
      "t": "ans",
      "x": "Ans: Proved."
     }
    ]
   },
   {
    "h": "(iv) If a = y + z, b = z + x, c = x + y show a² + b² + c² − bc − ca − ab = x² + y² + z² − yz − zx − xy",
    "blocks": [
     {
      "t": "p",
      "x": "a² + b² + c² − bc − ca − ab = ½[(a − b)² + (b − c)² + (c − a)²]"
     },
     {
      "t": "p",
      "x": "a − b = y − x, b − c = z − y, c − a = x − z"
     },
     {
      "t": "p",
      "x": "= ½[(x − y)² + (y − z)² + (z − x)²] = x² + y² + z² − xy − yz − zx"
     },
     {
      "t": "ans",
      "x": "Ans: Proved."
     }
    ]
   },
   {
    "h": "(v) If a + b + c = p show (p − 3a)³ + (p − 3b)³ + (p − 3c)³ − 3(p − 3a)(p − 3b)(p − 3c) = 0",
    "blocks": [
     {
      "t": "p",
      "x": "Let P = p − 3a, Q = p − 3b, R = p − 3c. P + Q + R = 3p − 3(a + b + c) = 3p − 3p = 0"
     },
     {
      "t": "p",
      "x": "P³ + Q³ + R³ − 3PQR = (P + Q + R)(P² + Q² + R² − PQ − QR − RP) = 0"
     },
     {
      "t": "ans",
      "x": "Ans: Proved."
     }
    ]
   },
   {
    "h": "(vi) If p = x² − y², q = 2xy, r = x² + y² show p⁶ + q⁶ − r⁶ + 3p²q²r² = 0",
    "blocks": [
     {
      "t": "p",
      "x": "p² + q² = (x² − y²)² + 4x²y² = (x² + y²)² = r²"
     },
     {
      "t": "p",
      "x": "Take u = p², v = q², w = −r². u + v + w = 0, so u³ + v³ + w³ = 3uvw"
     },
     {
      "t": "p",
      "x": "p⁶ + q⁶ − r⁶ = 3p²q²(−r²) = −3p²q²r²"
     },
     {
      "t": "p",
      "x": "p⁶ + q⁶ − r⁶ + 3p²q²r² = 0"
     },
     {
      "t": "ans",
      "x": "Ans: Proved."
     }
    ]
   },
   {
    "h": "(vii) x²{x⁴ − (y² − z²)²} + y²{y⁴ − (z² − x²)²} + z²{z⁴ − (x² − y²)²} + (x² + y² − z²)(y² + z² − x²)(z² + x² − y²) = 4x²y²z²",
    "blocks": [
     {
      "t": "p",
      "x": "Let A = x², B = y², C = z². Then x⁴ − (y² − z²)² = A² − (B − C)² and A³ − A(B − C)² etc."
     },
     {
      "t": "p",
      "x": "Sum of the first three terms = (A³ + B³ + C³) − [A(B − C)² + B(C − A)² + C(A − B)²] = (A³ + B³ + C³) − [A(B² + C²) + B(C² + A²) + C(A² + B²) − 6ABC]"
     },
     {
      "t": "p",
      "x": "(A + B − C)(B + C − A)(C + A − B) = −(A³ + B³ + C³) + [A(B² + C²) + B(C² + A²) + C(A² + B²)] − 2ABC"
     },
     {
      "t": "p",
      "x": "Adding: the cubes and the A(B² + C²) terms cancel; 6ABC − 2ABC = 4ABC"
     },
     {
      "t": "p",
      "x": "= 4x²y²z²"
     },
     {
      "t": "ans",
      "x": "Ans: Proved."
     }
    ]
   },
   {
    "h": "(viii) If x + y + z = 3m/4 show 3(m − 4x)(m − 4y)(m − 4z) = (m − 4x)³ + (m − 4y)³ + (m − 4z)³",
    "blocks": [
     {
      "t": "p",
      "x": "Let P = m − 4x, Q = m − 4y, R = m − 4z. P + Q + R = 3m − 4(x + y + z) = 3m − 3m = 0"
     },
     {
      "t": "p",
      "x": "So P³ + Q³ + R³ = 3PQR"
     },
     {
      "t": "ans",
      "x": "Ans: Proved."
     }
    ]
   },
   {
    "h": "(ix) If p = x + y − z, q = y + z − x, r = z + x − y show p³ + q³ + r³ − 4(x³ + y³ + z³) = 3(pqr − 4xyz)",
    "blocks": [
     {
      "t": "p",
      "x": "p + q + r = x + y + z; p − q = 2(x − z), q − r = 2(y − x), r − p = 2(z − y)"
     },
     {
      "t": "p",
      "x": "p² + q² + r² − pq − qr − rp = ½[(p − q)² + (q − r)² + (r − p)²] = 2[(x − z)² + (y − x)² + (z − y)²] = 4(x² + y² + z² − xy − yz − zx)"
     },
     {
      "t": "p",
      "x": "p³ + q³ + r³ − 3pqr = (p + q + r)(p² + q² + r² − pq − qr − rp) = 4(x + y + z)(x² + y² + z² − xy − yz − zx) = 4(x³ + y³ + z³ − 3xyz)"
     },
     {
      "t": "p",
      "x": "p³ + q³ + r³ − 4(x³ + y³ + z³) = 3pqr − 12xyz = 3(pqr − 4xyz)"
     },
     {
      "t": "ans",
      "x": "Ans: Proved."
     }
    ]
   },
   {
    "h": "(x) If 1/a + 1/b + 1/c = 1/(a + b + c) show 1/a³ + 1/b³ + 1/c³ = 1/(a³ + b³ + c³)",
    "blocks": [
     {
      "t": "p",
      "x": "(ab + bc + ca)/abc = 1/(a + b + c) ⇒ (a + b + c)(ab + bc + ca) = abc"
     },
     {
      "t": "p",
      "x": "So (a + b + c)(ab + bc + ca) − abc = 0, i.e. (a + b)(b + c)(c + a) = 0 (Formula 3)."
     },
     {
      "t": "p",
      "x": "So a + b = 0 or b + c = 0 or c + a = 0. Take a + b = 0, i.e. b = −a (the other cases are the same)."
     },
     {
      "t": "p",
      "x": "1/a³ + 1/b³ + 1/c³ = 1/a³ − 1/a³ + 1/c³ = 1/c³ and a³ + b³ + c³ = a³ − a³ + c³ = c³"
     },
     {
      "t": "p",
      "x": "So 1/a³ + 1/b³ + 1/c³ = 1/c³ = 1/(a³ + b³ + c³)"
     },
     {
      "t": "ans",
      "x": "Ans: Proved."
     }
    ]
   }
  ]
 },
 "am9en4-42-6": {
  "ex": "Exercise 4.2",
  "no": 6,
  "title": "Exercise 4.2 · Question 6",
  "q": "(i) If x+y+z = 6 and x²+y²+z² = 14, find x³+y³+z³−3xyz. (ii) If x = p+1, y = p+2, z = p+3, find x³+y³+z³−3xyz. (iii) If a+b+c = 10, bc+ca+ab = 15, abc = 25, find a²(b+c)+b²(c+a)+c²(a+b). (iv) If a+b+c = 15, a²+b²+c² = 83, a³+b³+c³ = 495, find abc and ab+bc+ca. (v) If a+b+c = 12, a²+b²+c² = 9, a³+b³+c³ = 6, find abc and ab+bc+ca.",
  "lang": "en",
  "lbl": "Solution:",
  "parts": [
   {
    "h": "(i) x + y + z = 6, x² + y² + z² = 14. Find x³ + y³ + z³ − 3xyz",
    "blocks": [
     {
      "t": "p",
      "x": "(x + y + z)² = x² + y² + z² + 2(xy + yz + zx) ⇒ 36 = 14 + 2(xy + yz + zx) ⇒ xy + yz + zx = 11"
     },
     {
      "t": "p",
      "x": "x³ + y³ + z³ − 3xyz = (x + y + z)(x² + y² + z² − xy − yz − zx) = 6(14 − 11) = 18"
     },
     {
      "t": "ans",
      "x": "Ans: 18"
     }
    ]
   },
   {
    "h": "(ii) x = p + 1, y = p + 2, z = p + 3. Find x³ + y³ + z³ − 3xyz",
    "blocks": [
     {
      "t": "p",
      "x": "x + y + z = 3p + 6 = 3(p + 2)"
     },
     {
      "t": "p",
      "x": "x² + y² + z² − xy − yz − zx = ½[(x − y)² + (y − z)² + (z − x)²] = ½[1 + 1 + 4] = 3"
     },
     {
      "t": "p",
      "x": "x³ + y³ + z³ − 3xyz = 3(p + 2) × 3 = 9(p + 2)"
     },
     {
      "t": "ans",
      "x": "Ans: 9(p + 2)"
     }
    ]
   },
   {
    "h": "(iii) a + b + c = 10, ab + bc + ca = 15, abc = 25. Find a²(b + c) + b²(c + a) + c²(a + b)",
    "blocks": [
     {
      "t": "p",
      "x": "By Formula 8: a²(b + c) + b²(c + a) + c²(a + b) + 3abc = (a + b + c)(ab + bc + ca)"
     },
     {
      "t": "p",
      "x": "= 10 × 15 = 150, so the required value = 150 − 3 × 25 = 150 − 75 = 75"
     },
     {
      "t": "ans",
      "x": "Ans: 75"
     }
    ]
   },
   {
    "h": "(iv) a + b + c = 15, a² + b² + c² = 83, a³ + b³ + c³ = 495. Find abc and ab + bc + ca",
    "blocks": [
     {
      "t": "p",
      "x": "225 = 83 + 2(ab + bc + ca) ⇒ ab + bc + ca = 71"
     },
     {
      "t": "p",
      "x": "a³ + b³ + c³ − 3abc = 15(83 − 71) = 180 ⇒ 495 − 3abc = 180 ⇒ abc = 105"
     },
     {
      "t": "ans",
      "x": "Ans: abc = 105, ab + bc + ca = 71"
     }
    ]
   },
   {
    "h": "(v) a + b + c = 12, a² + b² + c² = 9, a³ + b³ + c³ = 6. Find abc and ab + bc + ca",
    "blocks": [
     {
      "t": "p",
      "x": "144 = 9 + 2(ab + bc + ca) ⇒ ab + bc + ca = 135/2 = 67.5"
     },
     {
      "t": "p",
      "x": "a³ + b³ + c³ − 3abc = 12(9 − 67.5) = −702 ⇒ 6 − 3abc = −702 ⇒ abc = 236"
     },
     {
      "t": "ans",
      "x": "Ans: abc = 236 and ab + bc + ca = 67.5 (the book's printed answer 254 and 69 is not correct)"
     }
    ]
   }
  ]
 },
 "am9en4-42-7": {
  "ex": "Exercise 4.2",
  "no": 7,
  "title": "Exercise 4.2 · Question 7",
  "q": "If (x²−yz)/p, (y²−zx)/q and (z²−xy)/r are equal, show that (p+q+r)(x+y+z) = px+qy+rz.",
  "lang": "en",
  "lbl": "Solution:",
  "blocks": [
   {
    "t": "p",
    "x": "Let (x² − yz)/p = (y² − zx)/q = (z² − xy)/r = k."
   },
   {
    "t": "p",
    "x": "Then x² − yz = kp, y² − zx = kq, z² − xy = kr. Adding: x² + y² + z² − xy − yz − zx = k(p + q + r)  ...(i)"
   },
   {
    "t": "p",
    "x": "px + qy + rz = (1/k)[x(x² − yz) + y(y² − zx) + z(z² − xy)] = (1/k)(x³ + y³ + z³ − 3xyz)"
   },
   {
    "t": "p",
    "x": "= (1/k)(x + y + z)(x² + y² + z² − xy − yz − zx) = (1/k)(x + y + z) · k(p + q + r)  (by (i))"
   },
   {
    "t": "p",
    "x": "= (x + y + z)(p + q + r)"
   },
   {
    "t": "ans",
    "x": "Hence (p + q + r)(x + y + z) = px + qy + rz. (Proved)"
   }
  ]
 },
 "am9en4-42-8": {
  "ex": "Exercise 4.2",
  "no": 8,
  "title": "Exercise 4.2 · Question 8",
  "q": "If (x+a)(x+b)(x+c) = 0 is the same as x³+5x²+8x−11 = 0, find a²(b+c)+b²(c+a)+c²(a+b).",
  "lang": "en",
  "lbl": "Solution:",
  "blocks": [
   {
    "t": "p",
    "x": "(x + a)(x + b)(x + c) = x³ + (a + b + c)x² + (ab + bc + ca)x + abc"
   },
   {
    "t": "p",
    "x": "Comparing with x³ + 5x² + 8x − 11: a + b + c = 5, ab + bc + ca = 8, abc = −11."
   },
   {
    "t": "p",
    "x": "a²(b + c) + b²(c + a) + c²(a + b) + 3abc = (a + b + c)(ab + bc + ca) (Formula 8)"
   },
   {
    "t": "p",
    "x": "a²(b + c) + b²(c + a) + c²(a + b) = 5 × 8 − 3(−11) = 40 + 33 = 73"
   },
   {
    "t": "ans",
    "x": "Ans: 73"
   }
  ]
 },
 "am9en4-42-9": {
  "ex": "Exercise 4.2",
  "no": 9,
  "title": "Exercise 4.2 · Question 9",
  "q": "If (x+a)(x+b)(x+c) = 0 is the same as x³−9x²+5x−13 = 0, find bc(b+c)+ca(c+a)+ab(a+b).",
  "lang": "en",
  "lbl": "Solution:",
  "blocks": [
   {
    "t": "p",
    "x": "(x + a)(x + b)(x + c) = x³ + (a + b + c)x² + (ab + bc + ca)x + abc"
   },
   {
    "t": "p",
    "x": "Comparing with x³ − 9x² + 5x − 13: a + b + c = −9, ab + bc + ca = 5, abc = −13."
   },
   {
    "t": "p",
    "x": "bc(b + c) + ca(c + a) + ab(a + b) + 3abc = (a + b + c)(ab + bc + ca) (Formula 9)"
   },
   {
    "t": "p",
    "x": "bc(b + c) + ca(c + a) + ab(a + b) = (−9)(5) − 3(−13) = −45 + 39 = −6"
   },
   {
    "t": "ans",
    "x": "Ans: −6"
   }
  ]
 },
 "am9en4-42-10": {
  "ex": "Exercise 4.2",
  "no": 10,
  "title": "Exercise 4.2 · Question 10",
  "q": "If a+b+c = 2p, show that 8p³ = a³+b³+c³+3(2p−a)(2p−b)(2p−c).",
  "lang": "en",
  "lbl": "Solution:",
  "blocks": [
   {
    "t": "p",
    "x": "a + b + c = 2p, so 2p − a = b + c, 2p − b = c + a, 2p − c = a + b."
   },
   {
    "t": "p",
    "x": "RHS = a³ + b³ + c³ + 3(b + c)(c + a)(a + b)"
   },
   {
    "t": "p",
    "x": "By Formula 1: (a + b + c)³ = a³ + b³ + c³ + 3(a + b)(b + c)(c + a)"
   },
   {
    "t": "p",
    "x": "So RHS = (a + b + c)³ = (2p)³ = 8p³ = LHS"
   },
   {
    "t": "ans",
    "x": "Hence 8p³ = a³ + b³ + c³ + 3(2p − a)(2p − b)(2p − c). (Proved)"
   }
  ]
 },
 "am9en4-42-11": {
  "ex": "Exercise 4.2",
  "no": 11,
  "title": "Exercise 4.2 · Question 11",
  "q": "Simplify: (i) 2a(b+c−a)²+2b(c+a−b)²+2c(a+b−c)²+2(a+b+c)[{a²−(b−c)²}+{b²−(c−a)²}+{c²−(a−b)²}] (ii) x(x−y+z)(x+y−z)+y(y−z+x)(y+z−x)+z(z−x+y)(z+x−y)+(x+y−z)(y+z−x)(z+x−y) (iii) (x−y)²(y−x)+(y−z)²(z−y)+(z−x)²(x−z)+3(x−y)(y−z)(z−x) (iv) a²/((b−a)(c−a))+b²/((c−b)(a−b))+c²/((a−c)(b−c)) (v) (1/b+1/c)(b+c−a)+(1/c+1/a)(c+a−b)+(1/a+1/b)(a+b−c)",
  "lang": "en",
  "lbl": "Solution:",
  "parts": [
   {
    "h": "(i) 2a(b + c − a)² + 2b(c + a − b)² + 2c(a + b − c)² + 2(a + b + c)[{a² − (b − c)²} + {b² − (c − a)²} + {c² − (a − b)²}]",
    "blocks": [
     {
      "t": "p",
      "x": "Write S₁ = a³ + b³ + c³ and S₂ = a²(b + c) + b²(c + a) + c²(a + b)."
     },
     {
      "t": "p",
      "x": "a(b + c − a)² = a(b² + c² + 2bc) − 2a²(b + c) + a³; summing: Σa(b + c − a)² = (S₂ + 6abc) − 2S₂ + S₁ = S₁ − S₂ + 6abc"
     },
     {
      "t": "p",
      "x": "So the first part = 2(S₁ − S₂ + 6abc)"
     },
     {
      "t": "p",
      "x": "The bracket = (a² + b² + c²) − [(b − c)² + (c − a)² + (a − b)²] = 2(ab + bc + ca) − (a² + b² + c²)"
     },
     {
      "t": "p",
      "x": "(a + b + c)(ab + bc + ca) = S₂ + 3abc and (a + b + c)(a² + b² + c²) = S₁ + S₂"
     },
     {
      "t": "p",
      "x": "Second part = 2[2(S₂ + 3abc) − (S₁ + S₂)] = 2(S₂ − S₁ + 6abc)"
     },
     {
      "t": "p",
      "x": "Total = 2(S₁ − S₂ + 6abc) + 2(S₂ − S₁ + 6abc) = 24abc"
     },
     {
      "t": "ans",
      "x": "Ans: 24abc"
     }
    ]
   },
   {
    "h": "(ii) x(x − y + z)(x + y − z) + y(y − z + x)(y + z − x) + z(z − x + y)(z + x − y) + (x + y − z)(y + z − x)(z + x − y)",
    "blocks": [
     {
      "t": "p",
      "x": "x(x − y + z)(x + y − z) = x[x² − (y − z)²] = x³ − x(y − z)²"
     },
     {
      "t": "p",
      "x": "Sum of the first three terms = (x³ + y³ + z³) − [x(y − z)² + y(z − x)² + z(x − y)²] = (x³ + y³ + z³) − [x(y² + z²) + y(z² + x²) + z(x² + y²) − 6xyz]"
     },
     {
      "t": "p",
      "x": "(x + y − z)(y + z − x)(z + x − y) = −(x³ + y³ + z³) + [x(y² + z²) + y(z² + x²) + z(x² + y²)] − 2xyz"
     },
     {
      "t": "p",
      "x": "Adding all: 6xyz − 2xyz = 4xyz"
     },
     {
      "t": "ans",
      "x": "Ans: 4xyz"
     }
    ]
   },
   {
    "h": "(iii) (x − y)²(y − x) + (y − z)²(z − y) + (z − x)²(x − z) + 3(x − y)(y − z)(z − x)",
    "blocks": [
     {
      "t": "p",
      "x": "Let p = x − y, q = y − z, r = z − x. p + q + r = 0, so p³ + q³ + r³ = 3pqr."
     },
     {
      "t": "p",
      "x": "(x − y)²(y − x) = −p³ etc., so the expression = −(p³ + q³ + r³) + 3pqr = −3pqr + 3pqr = 0"
     },
     {
      "t": "ans",
      "x": "Ans: 0"
     }
    ]
   },
   {
    "h": "(iv) a²/((b − a)(c − a)) + b²/((c − b)(a − b)) + c²/((a − c)(b − c))",
    "blocks": [
     {
      "t": "p",
      "x": "(b − a)(c − a) = (a − b)(a − c), (c − b)(a − b) = (b − c)(b − a), (a − c)(b − c) = (c − a)(c − b)"
     },
     {
      "t": "p",
      "x": "With D = (a − b)(b − c)(c − a): 1/((a − b)(a − c)) = −(b − c)/D, 1/((b − c)(b − a)) = −(c − a)/D, 1/((c − a)(c − b)) = −(a − b)/D"
     },
     {
      "t": "p",
      "x": "Sum = −[a²(b − c) + b²(c − a) + c²(a − b)]/D"
     },
     {
      "t": "p",
      "x": "By Formula 11, a²(b − c) + b²(c − a) + c²(a − b) = −(a − b)(b − c)(c − a) = −D"
     },
     {
      "t": "p",
      "x": "Sum = −(−D)/D = 1"
     },
     {
      "t": "ans",
      "x": "Ans: 1"
     }
    ]
   },
   {
    "h": "(v) (1/b + 1/c)(b + c − a) + (1/c + 1/a)(c + a − b) + (1/a + 1/b)(a + b − c)",
    "blocks": [
     {
      "t": "p",
      "x": "Let s = a + b + c. Then b + c − a = s − 2a, etc."
     },
     {
      "t": "p",
      "x": "Expression = Σ(1/b + 1/c)(s − 2a) = s × 2(1/a + 1/b + 1/c) − 2Σ a(1/b + 1/c)"
     },
     {
      "t": "p",
      "x": "s(1/a + 1/b + 1/c) = 3 + T, where T = a/b + a/c + b/c + b/a + c/a + c/b = Σ a(1/b + 1/c)"
     },
     {
      "t": "p",
      "x": "Expression = 2(3 + T) − 2T = 6"
     },
     {
      "t": "ans",
      "x": "Ans: 6"
     }
    ]
   }
  ]
 },
 "am9en4-43-1": {
  "ex": "Exercise 4.3",
  "no": 1,
  "title": "Exercise 4.3 · Question 1",
  "q": "If P = x²(y+z)+y²(z+x)+z²(x+y), Q = xy(x+y)+yz(y+z)+zx(z+x), R = x(y²+z²)+y(z²+x²)+z(x²+y²), show that P = Q = R.",
  "lang": "en",
  "lbl": "Solution:",
  "blocks": [
   {
    "t": "p",
    "x": "P = x²(y + z) + y²(z + x) + z²(x + y) = x²y + x²z + y²z + y²x + z²x + z²y"
   },
   {
    "t": "p",
    "x": "Q = xy(x + y) + yz(y + z) + zx(z + x) = x²y + xy² + y²z + yz² + z²x + zx²"
   },
   {
    "t": "p",
    "x": "R = x(y² + z²) + y(z² + x²) + z(x² + y²) = xy² + xz² + yz² + yx² + zx² + zy²"
   },
   {
    "t": "p",
    "x": "Each of P, Q, R is the sum of the same six terms x²y, x²z, y²x, y²z, z²x, z²y (only the order is different)."
   },
   {
    "t": "ans",
    "x": "Hence P = Q = R. (Proved)"
   }
  ]
 },
 "am9en4-43-2": {
  "ex": "Exercise 4.3",
  "no": 2,
  "title": "Exercise 4.3 · Question 2",
  "q": "Factorise: (i) a⁴(b²−c²)+b⁴(c²−a²)+c⁴(a²−b²) (ii) a⁴(b−c)+b⁴(c−a)+c⁴(a−b) (iii) a⁴b⁴(a²−b²)+b⁴c⁴(b²−c²)+c⁴a⁴(c²−a²) (iv) (y−z)²(y+z−2x)+(z−x)²(z+x−2y)+(x−y)²(x+y−2z) (v) x(y−z)²+y(z−x)²+z(x−y)²+8xyz (vi) x³y³(x−y)+y³z³(y−z)+z³x³(z−x) (vii) x³(y²−z²)+y³(z²−x²)+z³(x²−y²) (viii) x²(y−z)³+y²(z−x)³+z²(x−y)³ (ix) (p−a)²(b−c)+(p−b)²(c−a)+(p−c)²(a−b) (x) (a²−b²)(a+b)+(b²−c²)(b+c)+(c²−a²)(c+a)",
  "lang": "en",
  "lbl": "Solution:",
  "parts": [
   {
    "h": "(i) a⁴(b² − c²) + b⁴(c² − a²) + c⁴(a² − b²)",
    "blocks": [
     {
      "t": "p",
      "x": "Let x = a², y = b², z = c². The expression = x²(y − z) + y²(z − x) + z²(x − y)"
     },
     {
      "t": "p",
      "x": "Formula 11: a²(b − c) + b²(c − a) + c²(a − b) = −(b − c)(c − a)(a − b) (with x, y, z in place of a, b, c)"
     },
     {
      "t": "p",
      "x": "= −(y − z)(z − x)(x − y) = −(b² − c²)(c² − a²)(a² − b²)"
     },
     {
      "t": "ans",
      "x": "Ans: −(b − c)(b + c)(c − a)(c + a)(a − b)(a + b)"
     }
    ]
   },
   {
    "h": "(ii) a⁴(b − c) + b⁴(c − a) + c⁴(a − b)",
    "blocks": [
     {
      "t": "p",
      "x": "b⁴(c − a) + c⁴(a − b) = b⁴c − ab⁴ + ac⁴ − bc⁴ = bc(b³ − c³) − a(b⁴ − c⁴)"
     },
     {
      "t": "p",
      "x": "Expression = a⁴(b − c) − a(b⁴ − c⁴) + bc(b³ − c³) = (b − c)[a⁴ − a(b + c)(b² + c²) + bc(b² + bc + c²)]"
     },
     {
      "t": "p",
      "x": "The bracket becomes 0 when a = b and also when a = c (substitute and check), so (a − b)(a − c) is a factor of it."
     },
     {
      "t": "p",
      "x": "Dividing: bracket = (a − b)(a − c)(a² + b² + c² + ab + bc + ca)"
     },
     {
      "t": "p",
      "x": "Expression = (b − c)(a − b)(a − c)(a² + b² + c² + ab + bc + ca), and (a − c) = −(c − a)"
     },
     {
      "t": "ans",
      "x": "Ans: −(b − c)(c − a)(a − b)(a² + b² + c² + ab + bc + ca)"
     }
    ]
   },
   {
    "h": "(iii) a⁴b⁴(a² − b²) + b⁴c⁴(b² − c²) + c⁴a⁴(c² − a²)",
    "blocks": [
     {
      "t": "p",
      "x": "Let A = a², B = b², C = c². Expression = A²B²(A − B) + B²C²(B − C) + C²A²(C − A)"
     },
     {
      "t": "p",
      "x": "Let P = BC, Q = CA, R = AB. Then A − B = (Q − P)/C, so A²B²(A − B) = R²(Q − P)/C = R³(Q − P)/(ABC) (because 1/C = R/(ABC)). Similarly B²C²(B − C) = P³(R − Q)/(ABC) and C²A²(C − A) = Q³(P − R)/(ABC)."
     },
     {
      "t": "p",
      "x": "Expression = [P³(R − Q) + Q³(P − R) + R³(Q − P)]/(ABC) = −[P³(Q − R) + Q³(R − P) + R³(P − Q)]/(ABC)"
     },
     {
      "t": "p",
      "x": "By Formula 13 (with P, Q, R) = (Q − R)(R − P)(P − Q)(P + Q + R)/(ABC)"
     },
     {
      "t": "p",
      "x": "Q − R = A(C − B), R − P = B(A − C), P − Q = C(B − A), so the product = ABC(C − B)(A − C)(B − A)(P + Q + R)/(ABC)"
     },
     {
      "t": "p",
      "x": "= (C − B)(A − C)(B − A)(AB + BC + CA) = −(B − C)(C − A)(A − B)(AB + BC + CA)"
     },
     {
      "t": "ans",
      "x": "Ans: −(b − c)(b + c)(c − a)(c + a)(a − b)(a + b)(a²b² + b²c² + c²a²)"
     }
    ]
   },
   {
    "h": "(iv) (y − z)²(y + z − 2x) + (z − x)²(z + x − 2y) + (x − y)²(x + y − 2z)",
    "blocks": [
     {
      "t": "p",
      "x": "Let u = x − y, v = y − z, w = z − x (u + v + w = 0)."
     },
     {
      "t": "p",
      "x": "y + z − 2x = w − u, z + x − 2y = u − v, x + y − 2z = v − w"
     },
     {
      "t": "p",
      "x": "Expression = v²(w − u) + w²(u − v) + u²(v − w) = u²(v − w) + v²(w − u) + w²(u − v)"
     },
     {
      "t": "p",
      "x": "Formula 11: a²(b − c) + b²(c − a) + c²(a − b) = −(b − c)(c − a)(a − b) (with u, v, w)"
     },
     {
      "t": "p",
      "x": "= −(v − w)(w − u)(u − v)"
     },
     {
      "t": "p",
      "x": "v − w = x + y − 2z, w − u = y + z − 2x, u − v = z + x − 2y"
     },
     {
      "t": "ans",
      "x": "Ans: −(x + y − 2z)(y + z − 2x)(z + x − 2y)"
     }
    ]
   },
   {
    "h": "(v) x(y − z)² + y(z − x)² + z(x − y)² + 8xyz",
    "blocks": [
     {
      "t": "p",
      "x": "x(y − z)² = x(y² + z²) − 2xyz, and similarly for the others, so the first three terms = x(y² + z²) + y(z² + x²) + z(x² + y²) − 6xyz"
     },
     {
      "t": "p",
      "x": "Expression = x(y² + z²) + y(z² + x²) + z(x² + y²) + 2xyz = (x + y)(y + z)(z + x)  (Formula 7)"
     },
     {
      "t": "ans",
      "x": "Ans: (x + y)(y + z)(z + x)"
     }
    ]
   },
   {
    "h": "(vi) x³y³(x − y) + y³z³(y − z) + z³x³(z − x)",
    "blocks": [
     {
      "t": "p",
      "x": "y³z³(y − z) + z³x³(z − x) = z³[y⁴ − y³z + x³z − x⁴] = z³[(y⁴ − x⁴) − z(y³ − x³)] = −z³(x − y)[(x + y)(x² + y²) − z(x² + xy + y²)]"
     },
     {
      "t": "p",
      "x": "Expression = (x − y)[x³y³ − z³(x + y)(x² + y²) + z⁴(x² + xy + y²)] = (x − y)G"
     },
     {
      "t": "p",
      "x": "G = 0 when z = x and when z = y (substitute and check), so (z − x)(z − y) = (x − z)(y − z) is a factor of G."
     },
     {
      "t": "p",
      "x": "Dividing: G = (x − z)(y − z)(x²y² + y²z² + z²x² + xyz(x + y + z))"
     },
     {
      "t": "p",
      "x": "Expression = (x − y)(x − z)(y − z)(x²y² + y²z² + z²x² + xyz(x + y + z)), and (x − y)(x − z)(y − z) = −(x − y)(y − z)(z − x)"
     },
     {
      "t": "ans",
      "x": "Ans: −(x − y)(y − z)(z − x)(x²y² + y²z² + z²x² + x²yz + xy²z + xyz²)"
     }
    ]
   },
   {
    "h": "(vii) x³(y² − z²) + y³(z² − x²) + z³(x² − y²)",
    "blocks": [
     {
      "t": "p",
      "x": "Formula 14: a³(b² − c²) + b³(c² − a²) + c³(a² − b²) = −(b − c)(c − a)(a − b)(bc + ca + ab) (with x, y, z)"
     },
     {
      "t": "ans",
      "x": "Ans: −(y − z)(z − x)(x − y)(xy + yz + zx)"
     }
    ]
   },
   {
    "h": "(viii) x²(y − z)³ + y²(z − x)³ + z²(x − y)³",
    "blocks": [
     {
      "t": "p",
      "x": "The expression is 0 when x = y (check), when y = z and when z = x, so (x − y)(y − z)(z − x) is a factor."
     },
     {
      "t": "p",
      "x": "The expression has degree 5, so the other factor has degree 2 and is symmetric: k(x² + y² + z²) + m(xy + yz + zx)."
     },
     {
      "t": "p",
      "x": "Put z = 0: the expression = x²y³ − y²x³ = x²y²(y − x), and (x − y)(y − z)(z − x) = −xy(x − y) = xy(y − x). So the other factor at z = 0 is xy."
     },
     {
      "t": "p",
      "x": "k(x² + y²) + mxy = xy ⇒ k = 0, m = 1"
     },
     {
      "t": "ans",
      "x": "Ans: (x − y)(y − z)(z − x)(xy + yz + zx)"
     }
    ]
   },
   {
    "h": "(ix) (p − a)²(b − c) + (p − b)²(c − a) + (p − c)²(a − b)",
    "blocks": [
     {
      "t": "p",
      "x": "Expand (p − a)² = p² − 2pa + a²: the expression = p²[(b − c) + (c − a) + (a − b)] − 2p[a(b − c) + b(c − a) + c(a − b)] + [a²(b − c) + b²(c − a) + c²(a − b)]"
     },
     {
      "t": "p",
      "x": "(b − c) + (c − a) + (a − b) = 0 and a(b − c) + b(c − a) + c(a − b) = 0"
     },
     {
      "t": "p",
      "x": "Expression = a²(b − c) + b²(c − a) + c²(a − b) = −(b − c)(c − a)(a − b)  (Formula 11)"
     },
     {
      "t": "ans",
      "x": "Ans: −(a − b)(b − c)(c − a)"
     }
    ]
   },
   {
    "h": "(x) (a² − b²)(a + b) + (b² − c²)(b + c) + (c² − a²)(c + a)",
    "blocks": [
     {
      "t": "p",
      "x": "(a² − b²)(a + b) = (a − b)(a + b)² = a³ + a²b − ab² − b³ and similarly for the others."
     },
     {
      "t": "p",
      "x": "Sum = (a³ − b³) + (b³ − c³) + (c³ − a³) + (a²b − ab²) + (b²c − bc²) + (c²a − ca²) = 0 + [ab(a − b) + bc(b − c) + ca(c − a)]"
     },
     {
      "t": "p",
      "x": "= −(b − c)(c − a)(a − b)  (Formula 12)"
     },
     {
      "t": "ans",
      "x": "Ans: −(a − b)(b − c)(c − a)"
     }
    ]
   }
  ],
  "tail": [
   {
    "t": "note",
    "x": "The book's printed answers to (iii) and (vi) are not correct: for (iii) the expression equals −(a − b)(b − c)(c − a)(a + b)(b + c)(c + a)(a²b² + b²c² + c²a²); (vi) has the extra factor shown above. Test: a = 2, b = 1, c = 0 in (iii) gives 48, and the minus sign is needed."
   }
  ]
 },
 "am9en4-43-3": {
  "ex": "Exercise 4.3",
  "no": 3,
  "title": "Exercise 4.3 · Question 3",
  "q": "Show that: (i) ab/((b−c)(c−a)) + bc/((a−b)(c−a)) + ca/((a−b)(b−c)) = −1 (ii) (c²−ab)/((b−c)(c−a)) + (a²−bc)/((a−b)(c−a)) + (b²−ca)/((a−b)(b−c)) = 0",
  "lang": "en",
  "lbl": "Solution:",
  "parts": [
   {
    "h": "(i)",
    "blocks": [
     {
      "t": "p",
      "x": "Let D = (a − b)(b − c)(c − a). Then 1/((b − c)(c − a)) = (a − b)/D, 1/((a − b)(c − a)) = (b − c)/D, 1/((a − b)(b − c)) = (c − a)/D"
     },
     {
      "t": "p",
      "x": "LHS = [ab(a − b) + bc(b − c) + ca(c − a)]/D"
     },
     {
      "t": "p",
      "x": "Numerator = −(b − c)(c − a)(a − b) = −D  (Formula 12)"
     },
     {
      "t": "p",
      "x": "LHS = −D/D = −1"
     },
     {
      "t": "ans",
      "x": "Ans: −1. (Proved)"
     }
    ]
   },
   {
    "h": "(ii)",
    "blocks": [
     {
      "t": "p",
      "x": "With D = (a − b)(b − c)(c − a): LHS = [(c² − ab)(a − b) + (a² − bc)(b − c) + (b² − ca)(c − a)]/D"
     },
     {
      "t": "p",
      "x": "(c² − ab)(a − b) = ac² − bc² − a²b + ab²"
     },
     {
      "t": "p",
      "x": "(a² − bc)(b − c) = a²b − a²c − b²c + bc²"
     },
     {
      "t": "p",
      "x": "(b² − ca)(c − a) = b²c − ab² − ac² + a²c"
     },
     {
      "t": "p",
      "x": "Adding: all the terms cancel, so the numerator = 0"
     },
     {
      "t": "ans",
      "x": "Ans: LHS = 0. (Proved)"
     }
    ]
   }
  ]
 },
 "am9en4-43-4": {
  "ex": "Exercise 4.3",
  "no": 4,
  "title": "Exercise 4.3 · Question 4",
  "q": "(i) If a^(1/3)+b^(1/3)+c^(1/3) = 0, show (a+b+c)³ = 27abc. (ii) If a+c = b, show a³+c³+3abc = b³. (iii) If a+b+c = 0, show (a²+b²+c²)² = 4(a²b²+b²c²+c²a²).",
  "lang": "en",
  "lbl": "Solution:",
  "parts": [
   {
    "h": "(i) If a^(1/3) + b^(1/3) + c^(1/3) = 0 show (a + b + c)³ = 27abc",
    "blocks": [
     {
      "t": "p",
      "x": "Let p = a^(1/3), q = b^(1/3), r = c^(1/3). p + q + r = 0, so p³ + q³ + r³ = 3pqr"
     },
     {
      "t": "p",
      "x": "a + b + c = 3(abc)^(1/3)"
     },
     {
      "t": "p",
      "x": "Cubing both sides: (a + b + c)³ = 27abc"
     },
     {
      "t": "ans",
      "x": "Ans: Proved."
     }
    ]
   },
   {
    "h": "(ii) If a + c = b show a³ + c³ + 3abc = b³",
    "blocks": [
     {
      "t": "p",
      "x": "b³ = (a + c)³ = a³ + c³ + 3ac(a + c) = a³ + c³ + 3ac × b"
     },
     {
      "t": "p",
      "x": "So b³ = a³ + c³ + 3abc"
     },
     {
      "t": "ans",
      "x": "Ans: Proved."
     }
    ]
   },
   {
    "h": "(iii) If a + b + c = 0 show (a² + b² + c²)² = 4(a²b² + b²c² + c²a²)",
    "blocks": [
     {
      "t": "p",
      "x": "(a + b + c)² = 0 ⇒ a² + b² + c² = −2(ab + bc + ca)"
     },
     {
      "t": "p",
      "x": "(a² + b² + c²)² = 4(ab + bc + ca)² = 4[a²b² + b²c² + c²a² + 2abc(a + b + c)]"
     },
     {
      "t": "p",
      "x": "= 4(a²b² + b²c² + c²a²) (since a + b + c = 0)"
     },
     {
      "t": "ans",
      "x": "Ans: Proved."
     }
    ]
   }
  ]
 },
 "am9en4-43-5": {
  "ex": "Exercise 4.3",
  "no": 5,
  "title": "Exercise 4.3 · Question 5",
  "q": "If a+b+c = 0, prove: (i) a²/(a²−(b²+c²)) + b²/(b²−(c²+a²)) + c²/(c²−(a²+b²)) = 3/2 (ii) a³+b³+c³ = 3a(c+a)(a+b) = 3b(b+c)(b+a) = 3c(b+c)(c+a)",
  "lang": "en",
  "lbl": "Solution:",
  "parts": [
   {
    "h": "(i) a²/(a² − (b² + c²)) + b²/(b² − (c² + a²)) + c²/(c² − (a² + b²)) = 3/2",
    "blocks": [
     {
      "t": "p",
      "x": "Since a + b + c = 0, b + c = −a, so b² + c² = (b + c)² − 2bc = a² − 2bc"
     },
     {
      "t": "p",
      "x": "a² − (b² + c²) = 2bc; similarly b² − (c² + a²) = 2ca and c² − (a² + b²) = 2ab"
     },
     {
      "t": "p",
      "x": "LHS = a²/(2bc) + b²/(2ca) + c²/(2ab) = (a³ + b³ + c³)/(2abc)"
     },
     {
      "t": "p",
      "x": "a + b + c = 0 ⇒ a³ + b³ + c³ = 3abc, so LHS = 3abc/(2abc) = 3/2"
     },
     {
      "t": "ans",
      "x": "Ans: Proved."
     }
    ]
   },
   {
    "h": "(ii) a³ + b³ + c³ = 3a(c + a)(a + b) = 3b(b + c)(b + a) = 3c(b + c)(c + a)",
    "blocks": [
     {
      "t": "p",
      "x": "a + b + c = 0 ⇒ a³ + b³ + c³ = 3abc"
     },
     {
      "t": "p",
      "x": "c + a = −b and a + b = −c, so 3a(c + a)(a + b) = 3a(−b)(−c) = 3abc"
     },
     {
      "t": "p",
      "x": "b + c = −a and b + a = −c, so 3b(b + c)(b + a) = 3b(−a)(−c) = 3abc"
     },
     {
      "t": "p",
      "x": "b + c = −a and c + a = −b, so 3c(b + c)(c + a) = 3c(−a)(−b) = 3abc"
     },
     {
      "t": "p",
      "x": "All four are equal to 3abc."
     },
     {
      "t": "ans",
      "x": "Ans: Proved."
     }
    ]
   }
  ]
 },
 "am9en4-43-6": {
  "ex": "Exercise 4.3",
  "no": 6,
  "title": "Exercise 4.3 · Question 6",
  "q": "Prove that: (i) bc(b³−c³)+ca(c³−a³)+ab(a³−b³) = −(b−c)(c−a)(a−b)(a²+b²+c²+ab+bc+ca) (ii) b²c²(b−c)+c²a²(c−a)+a²b²(a−b) = (a−c)(b−c)(a−b)(ab+bc+ca) (iii) a²(b³−c³)+b²(c³−a³)+c²(a³−b³) = (a−b)(b−c)(c−a)(ab+bc+ca) (iv) a(b⁴−c⁴)+b(c⁴−a⁴)+c(a⁴−b⁴) = (b−c)(c−a)(a−b)(a²+b²+c²+ab+bc+ca) (v) a(b−c)³+b(c−a)³+c(a−b)³ = (b−c)(c−a)(a−b)(a+b+c)",
  "lang": "en",
  "lbl": "Solution:",
  "parts": [
   {
    "h": "(i) bc(b³ − c³) + ca(c³ − a³) + ab(a³ − b³)",
    "blocks": [
     {
      "t": "p",
      "x": "Expanding: b⁴c − bc⁴ + c⁴a − ca⁴ + a⁴b − ab⁴ = a⁴(b − c) + b⁴(c − a) + c⁴(a − b)"
     },
     {
      "t": "p",
      "x": "By 2(ii) this = −(b − c)(c − a)(a − b)(a² + b² + c² + ab + bc + ca)"
     },
     {
      "t": "ans",
      "x": "Ans: Proved."
     }
    ]
   },
   {
    "h": "(ii) b²c²(b − c) + c²a²(c − a) + a²b²(a − b) = (a − c)(b − c)(a − b)(ab + bc + ca)",
    "blocks": [
     {
      "t": "p",
      "x": "Let P = bc, Q = ca, R = ab. b − c = (R − Q)/a, c − a = (P − R)/b, a − b = (Q − P)/c"
     },
     {
      "t": "p",
      "x": "b²c²(b − c) = P²(R − Q)/a = P³(R − Q)/(abc); similarly c²a²(c − a) = Q³(P − R)/(abc), a²b²(a − b) = R³(Q − P)/(abc)"
     },
     {
      "t": "p",
      "x": "LHS = [P³(R − Q) + Q³(P − R) + R³(Q − P)]/(abc) = −[P³(Q − R) + Q³(R − P) + R³(P − Q)]/(abc) = (Q − R)(R − P)(P − Q)(P + Q + R)/(abc)  (Formula 13)"
     },
     {
      "t": "p",
      "x": "Q − R = a(c − b), R − P = b(a − c), P − Q = c(b − a)"
     },
     {
      "t": "p",
      "x": "LHS = (c − b)(a − c)(b − a)(ab + bc + ca) = −(b − c)(c − a)(a − b)(ab + bc + ca) = (a − c)(b − c)(a − b)(ab + bc + ca)"
     },
     {
      "t": "ans",
      "x": "Ans: Proved."
     }
    ]
   },
   {
    "h": "(iii) a²(b³ − c³) + b²(c³ − a³) + c²(a³ − b³) = (a − b)(b − c)(c − a)(ab + bc + ca)",
    "blocks": [
     {
      "t": "p",
      "x": "LHS = a²b³ − a²c³ + b²c³ − b²a³ + c²a³ − c²b³ = −[a³(b² − c²) + b³(c² − a²) + c³(a² − b²)]"
     },
     {
      "t": "p",
      "x": "By Formula 14: a³(b² − c²) + b³(c² − a²) + c³(a² − b²) = −(b − c)(c − a)(a − b)(bc + ca + ab)"
     },
     {
      "t": "p",
      "x": "LHS = (b − c)(c − a)(a − b)(ab + bc + ca)"
     },
     {
      "t": "ans",
      "x": "Ans: Proved."
     }
    ]
   },
   {
    "h": "(iv) a(b⁴ − c⁴) + b(c⁴ − a⁴) + c(a⁴ − b⁴)",
    "blocks": [
     {
      "t": "p",
      "x": "LHS = ab⁴ − ac⁴ + bc⁴ − ba⁴ + ca⁴ − cb⁴ = −[a⁴(b − c) + b⁴(c − a) + c⁴(a − b)]"
     },
     {
      "t": "p",
      "x": "= −[−(b − c)(c − a)(a − b)(a² + b² + c² + ab + bc + ca)]  (by 2(ii))"
     },
     {
      "t": "p",
      "x": "= (b − c)(c − a)(a − b)(a² + b² + c² + ab + bc + ca)"
     },
     {
      "t": "ans",
      "x": "Ans: Proved."
     }
    ]
   },
   {
    "h": "(v) a(b − c)³ + b(c − a)³ + c(a − b)³ = (b − c)(c − a)(a − b)(a + b + c)",
    "blocks": [
     {
      "t": "p",
      "x": "Expand each cube: a(b − c)³ = ab³ − 3ab²c + 3abc² − ac³, b(c − a)³ = bc³ − 3abc² + 3a²bc − a³b, c(a − b)³ = a³c − 3a²bc + 3ab²c − b³c"
     },
     {
      "t": "p",
      "x": "Adding, the terms with abc cancel: LHS = ab³ − ac³ + bc³ − a³b + a³c − b³c = a³(c − b) + b³(a − c) + c³(b − a)"
     },
     {
      "t": "p",
      "x": "= −[a³(b − c) + b³(c − a) + c³(a − b)] = (b − c)(c − a)(a − b)(a + b + c)  (Formula 13)"
     },
     {
      "t": "ans",
      "x": "Ans: Proved."
     }
    ]
   }
  ]
 },
 "am9en4-43-7": {
  "ex": "Exercise 4.3",
  "no": 7,
  "title": "Exercise 4.3 · Question 7",
  "q": "Factorise: (i) (y+z−2x)³+(z+x−2y)³+(x+y−2z)³ (ii) (x+z−y)²(x−z)+(y+x−z)²(y−x)+(z+y−x)²(z−y) (iii) (x+y+z)³−(x+y−z)³−(y+z−x)³−(z+x−y)³ (iv) (x²+3x+9)(y−z)+(y²+3y+9)(z−x)+(z²+3z+9)(x−y) (v) (a+1)(a²−a+1)(b−c)+(b+1)(b²−b+1)(c−a)+(c+1)(c²−c+1)(a−b) (vi) (a²+2)(b⁴−c⁴)+(b²+2)(c⁴−a⁴)+(c²+2)(a⁴−b⁴) (vii) (a⁶−p⁶)(b²−c²)+(b⁶−p⁶)(c²−a²)+(c⁶−p⁶)(a²−b²) (viii) (a³+a²+bc)(b−c)+(b³+b²+ca)(c−a)+(c³+c²+ab)(a−b) (ix) 2{(b+c)²(c+a)²+(c+a)²(a+b)²+(a+b)²(b+c)²}−{(b+c)⁴+(c+a)⁴+(a+b)⁴} (x) 3y(16z²+x²)+4z(x²+9y²)+x(9y²+16z²)+24xyz",
  "lang": "en",
  "lbl": "Solution:",
  "parts": [
   {
    "h": "(i) (y + z − 2x)³ + (z + x − 2y)³ + (x + y − 2z)³",
    "blocks": [
     {
      "t": "p",
      "x": "Let p = y + z − 2x, q = z + x − 2y, r = x + y − 2z. p + q + r = 0, so p³ + q³ + r³ = 3pqr"
     },
     {
      "t": "ans",
      "x": "Ans: 3(y + z − 2x)(z + x − 2y)(x + y − 2z)"
     }
    ]
   },
   {
    "h": "(ii) (x + z − y)²(x − z) + (y + x − z)²(y − x) + (z + y − x)²(z − y)",
    "blocks": [
     {
      "t": "p",
      "x": "Let s = x + y + z. Then x + z − y = s − 2y, y + x − z = s − 2z, z + y − x = s − 2x."
     },
     {
      "t": "p",
      "x": "Expression = (s − 2y)²(x − z) + (s − 2z)²(y − x) + (s − 2x)²(z − y)"
     },
     {
      "t": "p",
      "x": "s² terms: s²[(x − z) + (y − x) + (z − y)] = 0"
     },
     {
      "t": "p",
      "x": "−4s terms: −4s[y(x − z) + z(y − x) + x(z − y)] = −4s × 0 = 0"
     },
     {
      "t": "p",
      "x": "4 terms: 4[y²(x − z) + z²(y − x) + x²(z − y)] = −4[x²(y − z) + y²(z − x) + z²(x − y)] = −4 × (−(y − z)(z − x)(x − y))  (Formula 11)"
     },
     {
      "t": "ans",
      "x": "Ans: 4(x − y)(y − z)(z − x)"
     }
    ]
   },
   {
    "h": "(iii) (x + y + z)³ − (x + y − z)³ − (y + z − x)³ − (z + x − y)³",
    "blocks": [
     {
      "t": "p",
      "x": "Let p = x + y − z, q = y + z − x, r = z + x − y. p + q + r = x + y + z"
     },
     {
      "t": "p",
      "x": "(p + q + r)³ = p³ + q³ + r³ + 3(p + q)(q + r)(r + p) with p + q = 2y, q + r = 2z, r + p = 2x"
     },
     {
      "t": "p",
      "x": "(x + y + z)³ − p³ − q³ − r³ = 3(2y)(2z)(2x) = 24xyz"
     },
     {
      "t": "ans",
      "x": "Ans: 24xyz"
     }
    ]
   },
   {
    "h": "(iv) (x² + 3x + 9)(y − z) + (y² + 3y + 9)(z − x) + (z² + 3z + 9)(x − y)",
    "blocks": [
     {
      "t": "p",
      "x": "Expression = [x²(y − z) + y²(z − x) + z²(x − y)] + 3[x(y − z) + y(z − x) + z(x − y)] + 9[(y − z) + (z − x) + (x − y)]"
     },
     {
      "t": "p",
      "x": "The second and third brackets are 0. The first = −(y − z)(z − x)(x − y)  (Formula 11)"
     },
     {
      "t": "ans",
      "x": "Ans: −(x − y)(y − z)(z − x)"
     }
    ]
   },
   {
    "h": "(v) (a + 1)(a² − a + 1)(b − c) + (b + 1)(b² − b + 1)(c − a) + (c + 1)(c² − c + 1)(a − b)",
    "blocks": [
     {
      "t": "p",
      "x": "(a + 1)(a² − a + 1) = a³ + 1"
     },
     {
      "t": "p",
      "x": "Expression = a³(b − c) + b³(c − a) + c³(a − b) + [(b − c) + (c − a) + (a − b)] = a³(b − c) + b³(c − a) + c³(a − b) + 0"
     },
     {
      "t": "p",
      "x": "= −(b − c)(c − a)(a − b)(a + b + c)  (Formula 13)"
     },
     {
      "t": "ans",
      "x": "Ans: −(b − c)(c − a)(a − b)(a + b + c)"
     }
    ]
   },
   {
    "h": "(vi) (a² + 2)(b⁴ − c⁴) + (b² + 2)(c⁴ − a⁴) + (c² + 2)(a⁴ − b⁴)",
    "blocks": [
     {
      "t": "p",
      "x": "= [a²(b⁴ − c⁴) + b²(c⁴ − a⁴) + c²(a⁴ − b⁴)] + 2[(b⁴ − c⁴) + (c⁴ − a⁴) + (a⁴ − b⁴)] and the second bracket is 0"
     },
     {
      "t": "p",
      "x": "Let x = a², y = b², z = c². The first bracket = x(y² − z²) + y(z² − x²) + z(x² − y²) = (y − z)(z − x)(x − y)  (Formula 15)"
     },
     {
      "t": "p",
      "x": "= (b² − c²)(c² − a²)(a² − b²)"
     },
     {
      "t": "ans",
      "x": "Ans: (a − b)(a + b)(b − c)(b + c)(c − a)(c + a)"
     }
    ]
   },
   {
    "h": "(vii) (a⁶ − p⁶)(b² − c²) + (b⁶ − p⁶)(c² − a²) + (c⁶ − p⁶)(a² − b²)",
    "blocks": [
     {
      "t": "p",
      "x": "The p⁶ terms: −p⁶[(b² − c²) + (c² − a²) + (a² − b²)] = 0"
     },
     {
      "t": "p",
      "x": "Let x = a², y = b², z = c². Remaining = x³(y − z) + y³(z − x) + z³(x − y) = −(y − z)(z − x)(x − y)(x + y + z)  (Formula 13)"
     },
     {
      "t": "p",
      "x": "= −(b² − c²)(c² − a²)(a² − b²)(a² + b² + c²)"
     },
     {
      "t": "ans",
      "x": "Ans: −(b − c)(b + c)(c − a)(c + a)(a − b)(a + b)(a² + b² + c²)"
     }
    ]
   },
   {
    "h": "(viii) (a³ + a² + bc)(b − c) + (b³ + b² + ca)(c − a) + (c³ + c² + ab)(a − b)",
    "blocks": [
     {
      "t": "p",
      "x": "Expression = Σa³(b − c) + Σa²(b − c) + Σbc(b − c)"
     },
     {
      "t": "p",
      "x": "Σa³(b − c) = −(b − c)(c − a)(a − b)(a + b + c)  (Formula 13)"
     },
     {
      "t": "p",
      "x": "Σa²(b − c) = −(b − c)(c − a)(a − b)  (Formula 11)"
     },
     {
      "t": "p",
      "x": "Σbc(b − c) = −(b − c)(c − a)(a − b)  (Formula 12)"
     },
     {
      "t": "ans",
      "x": "Ans: −(b − c)(c − a)(a − b)(a + b + c + 2)"
     }
    ]
   },
   {
    "h": "(ix) 2{(b + c)²(c + a)² + (c + a)²(a + b)² + (a + b)²(b + c)²} − {(b + c)⁴ + (c + a)⁴ + (a + b)⁴}",
    "blocks": [
     {
      "t": "p",
      "x": "Formula 16: 2(B²C² + C²A² + A²B²) − (A⁴ + B⁴ + C⁴) = (A + B + C)(B + C − A)(C + A − B)(A + B − C)"
     },
     {
      "t": "p",
      "x": "Take A = b + c, B = c + a, C = a + b: A + B + C = 2(a + b + c); B + C − A = 2a; C + A − B = 2b; A + B − C = 2c"
     },
     {
      "t": "ans",
      "x": "Ans: 16abc(a + b + c)"
     }
    ]
   },
   {
    "h": "(x) 3y(16z² + x²) + 4z(x² + 9y²) + x(9y² + 16z²) + 24xyz",
    "blocks": [
     {
      "t": "p",
      "x": "Let a = x, b = 3y, c = 4z. Then b(c² + a²) = 3y(16z² + x²), c(a² + b²) = 4z(x² + 9y²), a(b² + c²) = x(9y² + 16z²), 2abc = 24xyz"
     },
     {
      "t": "p",
      "x": "Expression = a(b² + c²) + b(c² + a²) + c(a² + b²) + 2abc = (a + b)(b + c)(c + a)  (Formula 7)"
     },
     {
      "t": "ans",
      "x": "Ans: (x + 3y)(3y + 4z)(4z + x)"
     }
    ]
   }
  ]
 },
 "am9en4-43-8": {
  "ex": "Exercise 4.3",
  "no": 8,
  "title": "Exercise 4.3 · Question 8",
  "q": "If 2s = a+b+c, show: (i) (s−a)³+(s−b)³+(s−c)³−3(s−a)(s−b)(s−c) = ½(a³+b³+c³−3abc) (ii) a(s−b)(s−c)+b(s−c)(s−a)+c(s−a)(s−b)+2(s−a)(s−b)(s−c) = abc",
  "lang": "en",
  "lbl": "Solution:",
  "parts": [
   {
    "h": "(i) (s − a)³ + (s − b)³ + (s − c)³ − 3(s − a)(s − b)(s − c) = ½(a³ + b³ + c³ − 3abc)",
    "blocks": [
     {
      "t": "p",
      "x": "Let p = s − a, q = s − b, r = s − c. p + q + r = 3s − (a + b + c) = 3s − 2s = s"
     },
     {
      "t": "p",
      "x": "LHS = p³ + q³ + r³ − 3pqr = (p + q + r)(p² + q² + r² − pq − qr − rp) = s × ½[(p − q)² + (q − r)² + (r − p)²]"
     },
     {
      "t": "p",
      "x": "p − q = b − a, q − r = c − b, r − p = a − c, so ½[…] = a² + b² + c² − ab − bc − ca"
     },
     {
      "t": "p",
      "x": "LHS = s(a² + b² + c² − ab − bc − ca) = ½(a + b + c)(a² + b² + c² − ab − bc − ca) = ½(a³ + b³ + c³ − 3abc)"
     },
     {
      "t": "ans",
      "x": "Ans: Proved."
     }
    ]
   },
   {
    "h": "(ii) a(s − b)(s − c) + b(s − c)(s − a) + c(s − a)(s − b) + 2(s − a)(s − b)(s − c) = abc",
    "blocks": [
     {
      "t": "p",
      "x": "Let p = s − a, q = s − b, r = s − c. Then q + r = 2s − b − c = a, r + p = b, p + q = c."
     },
     {
      "t": "p",
      "x": "LHS = (q + r)qr + (r + p)rp + (p + q)pq + 2pqr = qr(q + r) + rp(r + p) + pq(p + q) + 2pqr"
     },
     {
      "t": "p",
      "x": "= (p + q)(q + r)(r + p)  (Formula 6) = c × a × b = abc"
     },
     {
      "t": "ans",
      "x": "Ans: Proved."
     }
    ]
   }
  ]
 },
 "am9en4-43-9": {
  "ex": "Exercise 4.3",
  "no": 9,
  "title": "Exercise 4.3 · Question 9",
  "q": "Prove that: (i) a/(bc(a−b)(a−c)) + b/(ca(b−c)(b−a)) + c/(ab(c−a)(c−b)) = 1/(abc) (ii) bc(b+c)/((a−b)(a−c)) + ca(c+a)/((b−a)(b−c)) + ab(a+b)/((c−a)(c−b)) = a+b+c",
  "lang": "en",
  "lbl": "Solution:",
  "parts": [
   {
    "h": "(i) a/(bc(a − b)(a − c)) + b/(ca(b − c)(b − a)) + c/(ab(c − a)(c − b)) = 1/(abc)",
    "blocks": [
     {
      "t": "p",
      "x": "Multiply every term by abc: a²/((a − b)(a − c)) + b²/((b − c)(b − a)) + c²/((c − a)(c − b))"
     },
     {
      "t": "p",
      "x": "With D = (a − b)(b − c)(c − a): 1/((a − b)(a − c)) = −(b − c)/D, 1/((b − c)(b − a)) = −(c − a)/D, 1/((c − a)(c − b)) = −(a − b)/D"
     },
     {
      "t": "p",
      "x": "Sum = −[a²(b − c) + b²(c − a) + c²(a − b)]/D = −[−D]/D = 1  (Formula 11)"
     },
     {
      "t": "p",
      "x": "So abc × LHS = 1, i.e. LHS = 1/(abc)"
     },
     {
      "t": "ans",
      "x": "Ans: Proved."
     }
    ]
   },
   {
    "h": "(ii) bc(b + c)/((a − b)(a − c)) + ca(c + a)/((b − a)(b − c)) + ab(a + b)/((c − a)(c − b)) = a + b + c",
    "blocks": [
     {
      "t": "p",
      "x": "With D = (a − b)(b − c)(c − a): 1/((a − b)(a − c)) = −(b − c)/D, 1/((b − a)(b − c)) = −(c − a)/D, 1/((c − a)(c − b)) = −(a − b)/D"
     },
     {
      "t": "p",
      "x": "LHS = −[bc(b + c)(b − c) + ca(c + a)(c − a) + ab(a + b)(a − b)]/D = −[bc(b² − c²) + ca(c² − a²) + ab(a² − b²)]/D"
     },
     {
      "t": "p",
      "x": "bc(b² − c²) + ca(c² − a²) + ab(a² − b²) = b³c − bc³ + c³a − ca³ + a³b − ab³ = a³(b − c) + b³(c − a) + c³(a − b) = −D(a + b + c)  (Formula 13)"
     },
     {
      "t": "p",
      "x": "LHS = −[−D(a + b + c)]/D = a + b + c"
     },
     {
      "t": "ans",
      "x": "Ans: Proved."
     }
    ]
   }
  ]
 },
 "am9en4-43-10": {
  "ex": "Exercise 4.3",
  "no": 10,
  "title": "Exercise 4.3 · Question 10",
  "q": "Show that (b+c)²/((a−b)(a−c)) + (c+a)²/((b−c)(b−a)) + (a+b)²/((c−a)(c−b)) = 1. Also find the value of (x+a)²/((a−b)(a−c)) + (x+b)²/((b−c)(b−a)) + (x+c)²/((c−a)(c−b)).",
  "lang": "en",
  "lbl": "Solution:",
  "blocks": [
   {
    "t": "p",
    "x": "Let D = (a − b)(b − c)(c − a). Then 1/((a − b)(a − c)) = −(b − c)/D, 1/((b − c)(b − a)) = −(c − a)/D, 1/((c − a)(c − b)) = −(a − b)/D."
   },
   {
    "t": "p",
    "x": "LHS = −[(b + c)²(b − c) + (c + a)²(c − a) + (a + b)²(a − b)]/D"
   },
   {
    "t": "p",
    "x": "(b + c)²(b − c) = (b² − c²)(b + c), so the bracket = (b² − c²)(b + c) + (c² − a²)(c + a) + (a² − b²)(a + b) = −(a − b)(b − c)(c − a) = −D  (Q2(x))"
   },
   {
    "t": "p",
    "x": "LHS = −(−D)/D = 1"
   },
   {
    "t": "p",
    "x": "Second part: with x added: the numerator becomes (x + a)²(b − c) + (x + b)²(c − a) + (x + c)²(a − b) = x²[(b − c) + (c − a) + (a − b)] + 2x[a(b − c) + b(c − a) + c(a − b)] + [a²(b − c) + b²(c − a) + c²(a − b)]"
   },
   {
    "t": "p",
    "x": "The first two brackets are 0 and the third = −D (Formula 11), so the sum = −(−D)/D = 1."
   },
   {
    "t": "ans",
    "x": "Ans: The first sum = 1 (Proved). The value of (x + a)²/((a − b)(a − c)) + (x + b)²/((b − c)(b − a)) + (x + c)²/((c − a)(c − b)) is 1, whatever x is."
   }
  ]
 }
});
