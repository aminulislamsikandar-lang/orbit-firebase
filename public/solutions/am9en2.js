// Ready-made English Solutions of one chapter (am9en2: Class 9 Advanced Maths, SEBA English medium, Chapter 2 Sets). solutions.js loads this file on demand, the first time a student opens (or is about to open) a Solution of this chapter.
// Entry format and block types: see the header of /solutions-data.js. Entries with lang: 'en' show English labels. The ids listed in /solutions-data.js must match the ids in this file (tests/solutions.test.js checks it).
window.SOLN_DATA = window.SOLN_DATA || {};
Object.assign(window.SOLN_DATA, {
 "am9en2-21-1": {
  "ex": "Exercise 2.1",
  "no": 1,
  "title": "Exercise 2.1 · Question 1",
  "q": "Fill up the truth tables (T = true, F = false) for p and q taking the values TT, TF, FT, FF: (a) the columns p∨q, p∧q, ~(p∨q), ~p∧~q, ~p∨~q (b) the columns ~p, ~q, p∧~q, ~(p→q), ~p→~q (c) the columns p→q, p∧(p→q), [p∧(p→q)]→q",
  "lang": "en",
  "lbl": "Solution:",
  "parts": [
   {
    "h": "(a)",
    "blocks": [
     {
      "t": "p",
      "x": "T means true and F means false. Columns are in the order p, q, p∨q, p∧q, ~(p∨q), ~p∧~q, ~p∨~q."
     },
     {
      "t": "p",
      "x": "p | q | p∨q | p∧q | ~(p∨q) | ~p∧~q | ~p∨~q"
     },
     {
      "t": "p",
      "x": "T | T | T | T | F | F | F"
     },
     {
      "t": "p",
      "x": "T | F | T | F | F | F | T"
     },
     {
      "t": "p",
      "x": "F | T | T | F | F | F | T"
     },
     {
      "t": "p",
      "x": "F | F | F | F | T | T | T"
     },
     {
      "t": "p",
      "x": "Observe: the columns ~(p∨q) and ~p∧~q are the same, so ~(p∨q) ≡ ~p∧~q (De Morgan's law)."
     },
     {
      "t": "ans",
      "x": "Ans: the table above."
     }
    ]
   },
   {
    "h": "(b)",
    "blocks": [
     {
      "t": "p",
      "x": "Columns: p, q, ~p, ~q, p∧~q, ~(p→q), ~p→~q."
     },
     {
      "t": "p",
      "x": "p | q | ~p | ~q | p∧~q | ~(p→q) | ~p→~q"
     },
     {
      "t": "p",
      "x": "T | T | F | F | F | F | T"
     },
     {
      "t": "p",
      "x": "T | F | F | T | T | T | T"
     },
     {
      "t": "p",
      "x": "F | T | T | F | F | F | F"
     },
     {
      "t": "p",
      "x": "F | F | T | T | F | F | T"
     },
     {
      "t": "p",
      "x": "Observe: the columns p∧~q and ~(p→q) are the same, so ~(p→q) ≡ p∧~q."
     },
     {
      "t": "ans",
      "x": "Ans: the table above."
     }
    ]
   },
   {
    "h": "(c)",
    "blocks": [
     {
      "t": "p",
      "x": "Columns: p, q, p→q, p∧(p→q), [p∧(p→q)]→q."
     },
     {
      "t": "p",
      "x": "p | q | p→q | p∧(p→q) | [p∧(p→q)]→q"
     },
     {
      "t": "p",
      "x": "T | T | T | T | T"
     },
     {
      "t": "p",
      "x": "T | F | F | F | T"
     },
     {
      "t": "p",
      "x": "F | T | T | F | T"
     },
     {
      "t": "p",
      "x": "F | F | T | F | T"
     },
     {
      "t": "p",
      "x": "The last column is T in every row, so [p∧(p→q)]→q is a tautology."
     },
     {
      "t": "ans",
      "x": "Ans: the table above."
     }
    ]
   }
  ],
  "tail": [
   {
    "t": "note",
    "x": "p→q is false only when p is true and q is false. ~p means 'not p', p∧q means 'p and q', p∨q means 'p or q'."
   }
  ]
 },
 "am9en2-21-2": {
  "ex": "Exercise 2.1",
  "no": 2,
  "title": "Exercise 2.1 · Question 2",
  "q": "Prove all the algebraic properties (laws) of statements with the help of truth tables.",
  "lang": "en",
  "lbl": "Solution:",
  "parts": [
   {
    "h": "Idempotent law (a): p∧p ≡ p",
    "blocks": [
     {
      "t": "p",
      "x": "p | p∧p | p"
     },
     {
      "t": "p",
      "x": "T | T | T"
     },
     {
      "t": "p",
      "x": "F | F | F"
     },
     {
      "t": "p",
      "x": "The two columns are identical in every row, so p∧p ≡ p."
     },
     {
      "t": "ans",
      "x": "Ans: Proved."
     }
    ]
   },
   {
    "h": "Idempotent law (b): p∨p ≡ p",
    "blocks": [
     {
      "t": "p",
      "x": "p | p∨p | p"
     },
     {
      "t": "p",
      "x": "T | T | T"
     },
     {
      "t": "p",
      "x": "F | F | F"
     },
     {
      "t": "p",
      "x": "The two columns are identical in every row, so p∨p ≡ p."
     },
     {
      "t": "ans",
      "x": "Ans: Proved."
     }
    ]
   },
   {
    "h": "Commutative law (a): p∧q ≡ q∧p",
    "blocks": [
     {
      "t": "p",
      "x": "p | q | p∧q | q∧p"
     },
     {
      "t": "p",
      "x": "T | T | T | T"
     },
     {
      "t": "p",
      "x": "T | F | F | F"
     },
     {
      "t": "p",
      "x": "F | T | F | F"
     },
     {
      "t": "p",
      "x": "F | F | F | F"
     },
     {
      "t": "p",
      "x": "The two columns are identical in every row, so p∧q ≡ q∧p."
     },
     {
      "t": "ans",
      "x": "Ans: Proved."
     }
    ]
   },
   {
    "h": "Commutative law (b): p∨q ≡ q∨p",
    "blocks": [
     {
      "t": "p",
      "x": "p | q | p∨q | q∨p"
     },
     {
      "t": "p",
      "x": "T | T | T | T"
     },
     {
      "t": "p",
      "x": "T | F | T | T"
     },
     {
      "t": "p",
      "x": "F | T | T | T"
     },
     {
      "t": "p",
      "x": "F | F | F | F"
     },
     {
      "t": "p",
      "x": "The two columns are identical in every row, so p∨q ≡ q∨p."
     },
     {
      "t": "ans",
      "x": "Ans: Proved."
     }
    ]
   },
   {
    "h": "Associative law (a): (p∧q)∧r ≡ p∧(q∧r)",
    "blocks": [
     {
      "t": "p",
      "x": "p | q | r | (p∧q)∧r | p∧(q∧r)"
     },
     {
      "t": "p",
      "x": "T | T | T | T | T"
     },
     {
      "t": "p",
      "x": "T | T | F | F | F"
     },
     {
      "t": "p",
      "x": "T | F | T | F | F"
     },
     {
      "t": "p",
      "x": "T | F | F | F | F"
     },
     {
      "t": "p",
      "x": "F | T | T | F | F"
     },
     {
      "t": "p",
      "x": "F | T | F | F | F"
     },
     {
      "t": "p",
      "x": "F | F | T | F | F"
     },
     {
      "t": "p",
      "x": "F | F | F | F | F"
     },
     {
      "t": "p",
      "x": "The two columns are identical in every row, so (p∧q)∧r ≡ p∧(q∧r)."
     },
     {
      "t": "ans",
      "x": "Ans: Proved."
     }
    ]
   },
   {
    "h": "Associative law (b): (p∨q)∨r ≡ p∨(q∨r)",
    "blocks": [
     {
      "t": "p",
      "x": "p | q | r | (p∨q)∨r | p∨(q∨r)"
     },
     {
      "t": "p",
      "x": "T | T | T | T | T"
     },
     {
      "t": "p",
      "x": "T | T | F | T | T"
     },
     {
      "t": "p",
      "x": "T | F | T | T | T"
     },
     {
      "t": "p",
      "x": "T | F | F | T | T"
     },
     {
      "t": "p",
      "x": "F | T | T | T | T"
     },
     {
      "t": "p",
      "x": "F | T | F | T | T"
     },
     {
      "t": "p",
      "x": "F | F | T | T | T"
     },
     {
      "t": "p",
      "x": "F | F | F | F | F"
     },
     {
      "t": "p",
      "x": "The two columns are identical in every row, so (p∨q)∨r ≡ p∨(q∨r)."
     },
     {
      "t": "ans",
      "x": "Ans: Proved."
     }
    ]
   },
   {
    "h": "Distributive law (a): p∧(q∨r) ≡ (p∧q)∨(p∧r)",
    "blocks": [
     {
      "t": "p",
      "x": "p | q | r | p∧(q∨r) | (p∧q)∨(p∧r)"
     },
     {
      "t": "p",
      "x": "T | T | T | T | T"
     },
     {
      "t": "p",
      "x": "T | T | F | T | T"
     },
     {
      "t": "p",
      "x": "T | F | T | T | T"
     },
     {
      "t": "p",
      "x": "T | F | F | F | F"
     },
     {
      "t": "p",
      "x": "F | T | T | F | F"
     },
     {
      "t": "p",
      "x": "F | T | F | F | F"
     },
     {
      "t": "p",
      "x": "F | F | T | F | F"
     },
     {
      "t": "p",
      "x": "F | F | F | F | F"
     },
     {
      "t": "p",
      "x": "The two columns are identical in every row, so p∧(q∨r) ≡ (p∧q)∨(p∧r)."
     },
     {
      "t": "ans",
      "x": "Ans: Proved."
     }
    ]
   },
   {
    "h": "Distributive law (b): p∨(q∧r) ≡ (p∨q)∧(p∨r)",
    "blocks": [
     {
      "t": "p",
      "x": "p | q | r | p∨(q∧r) | (p∨q)∧(p∨r)"
     },
     {
      "t": "p",
      "x": "T | T | T | T | T"
     },
     {
      "t": "p",
      "x": "T | T | F | T | T"
     },
     {
      "t": "p",
      "x": "T | F | T | T | T"
     },
     {
      "t": "p",
      "x": "T | F | F | T | T"
     },
     {
      "t": "p",
      "x": "F | T | T | T | T"
     },
     {
      "t": "p",
      "x": "F | T | F | F | F"
     },
     {
      "t": "p",
      "x": "F | F | T | F | F"
     },
     {
      "t": "p",
      "x": "F | F | F | F | F"
     },
     {
      "t": "p",
      "x": "The two columns are identical in every row, so p∨(q∧r) ≡ (p∨q)∧(p∨r)."
     },
     {
      "t": "ans",
      "x": "Ans: Proved."
     }
    ]
   },
   {
    "h": "Double negation: ~(~p) ≡ p",
    "blocks": [
     {
      "t": "p",
      "x": "p | ~(~p) | p"
     },
     {
      "t": "p",
      "x": "T | T | T"
     },
     {
      "t": "p",
      "x": "F | F | F"
     },
     {
      "t": "p",
      "x": "The two columns are identical in every row, so ~(~p) ≡ p."
     },
     {
      "t": "ans",
      "x": "Ans: Proved."
     }
    ]
   },
   {
    "h": "De Morgan's law (a): ~(p∨q) ≡ ~p∧~q",
    "blocks": [
     {
      "t": "p",
      "x": "p | q | ~(p∨q) | ~p∧~q"
     },
     {
      "t": "p",
      "x": "T | T | F | F"
     },
     {
      "t": "p",
      "x": "T | F | F | F"
     },
     {
      "t": "p",
      "x": "F | T | F | F"
     },
     {
      "t": "p",
      "x": "F | F | T | T"
     },
     {
      "t": "p",
      "x": "The two columns are identical in every row, so ~(p∨q) ≡ ~p∧~q."
     },
     {
      "t": "ans",
      "x": "Ans: Proved."
     }
    ]
   },
   {
    "h": "De Morgan's law (b): ~(p∧q) ≡ ~p∨~q",
    "blocks": [
     {
      "t": "p",
      "x": "p | q | ~(p∧q) | ~p∨~q"
     },
     {
      "t": "p",
      "x": "T | T | F | F"
     },
     {
      "t": "p",
      "x": "T | F | T | T"
     },
     {
      "t": "p",
      "x": "F | T | T | T"
     },
     {
      "t": "p",
      "x": "F | F | T | T"
     },
     {
      "t": "p",
      "x": "The two columns are identical in every row, so ~(p∧q) ≡ ~p∨~q."
     },
     {
      "t": "ans",
      "x": "Ans: Proved."
     }
    ]
   },
   {
    "h": "Complement laws: p∨~p is always true (tautology) and p∧~p is always false (contradiction)",
    "blocks": [
     {
      "t": "p",
      "x": "p | ~p | p∨~p | p∧~p"
     },
     {
      "t": "p",
      "x": "T | F | T | F"
     },
     {
      "t": "p",
      "x": "F | T | T | F"
     },
     {
      "t": "p",
      "x": "p∨~p is T in every row and p∧~p is F in every row."
     },
     {
      "t": "ans",
      "x": "Ans: Proved."
     }
    ]
   },
   {
    "h": "Identity laws (t = a statement that is always true, c = a statement that is always false): p∧t ≡ p, p∨c ≡ p, p∨t ≡ t, p∧c ≡ c",
    "blocks": [
     {
      "t": "p",
      "x": "Take t as T and c as F. Then:"
     },
     {
      "t": "p",
      "x": "p | p∧T | p∨F | p∨T | p∧F"
     },
     {
      "t": "p",
      "x": "T | T | T | T | F"
     },
     {
      "t": "p",
      "x": "F | F | F | T | F"
     },
     {
      "t": "p",
      "x": "Columns 1 and 2 are the same as p; column 3 is always T; column 4 is always F."
     },
     {
      "t": "ans",
      "x": "Ans: Proved."
     }
    ]
   }
  ]
 },
 "am9en2-21-3": {
  "ex": "Exercise 2.1",
  "no": 3,
  "title": "Exercise 2.1 · Question 3",
  "q": "Prove that if a, b, c are any statements, then (a) a∧b → a∨b (b) [(a→b)∧(b→c)] → (a→c) are two statements that are both formulas (tautologies).",
  "lang": "en",
  "lbl": "Solution:",
  "parts": [
   {
    "h": "(a) a∧b → a∨b",
    "blocks": [
     {
      "t": "p",
      "x": "a | b | a∧b | a∨b | a∧b → a∨b"
     },
     {
      "t": "p",
      "x": "T | T | T | T | T"
     },
     {
      "t": "p",
      "x": "T | F | F | T | T"
     },
     {
      "t": "p",
      "x": "F | T | F | T | T"
     },
     {
      "t": "p",
      "x": "F | F | F | F | T"
     },
     {
      "t": "p",
      "x": "The last column is T in every row."
     },
     {
      "t": "ans",
      "x": "Ans: a∧b → a∨b is a tautology (formula)."
     }
    ]
   },
   {
    "h": "(b) [(a→b)∧(b→c)] → (a→c)",
    "blocks": [
     {
      "t": "p",
      "x": "a | b | c | a→b | b→c | (a→b)∧(b→c) | a→c | [(a→b)∧(b→c)]→(a→c)"
     },
     {
      "t": "p",
      "x": "T | T | T | T | T | T | T | T"
     },
     {
      "t": "p",
      "x": "T | T | F | T | F | F | F | T"
     },
     {
      "t": "p",
      "x": "T | F | T | F | T | F | T | T"
     },
     {
      "t": "p",
      "x": "T | F | F | F | T | F | F | T"
     },
     {
      "t": "p",
      "x": "F | T | T | T | T | T | T | T"
     },
     {
      "t": "p",
      "x": "F | T | F | T | F | F | T | T"
     },
     {
      "t": "p",
      "x": "F | F | T | T | T | T | T | T"
     },
     {
      "t": "p",
      "x": "F | F | F | T | T | T | T | T"
     },
     {
      "t": "p",
      "x": "The last column is T in every row."
     },
     {
      "t": "ans",
      "x": "Ans: [(a→b)∧(b→c)] → (a→c) is a tautology (formula)."
     }
    ]
   }
  ]
 },
 "am9en2-21-4": {
  "ex": "Exercise 2.1",
  "no": 4,
  "title": "Exercise 2.1 · Question 4",
  "q": "Prove that: (a) ~(~p∧~q) ≡ p∨q (b) ~(~p→~q) ≡ ~p∧q",
  "lang": "en",
  "lbl": "Solution:",
  "parts": [
   {
    "h": "(a) ~(~p∧~q) ≡ p∨q",
    "blocks": [
     {
      "t": "p",
      "x": "p | q | ~p | ~q | ~p∧~q | ~(~p∧~q) | p∨q"
     },
     {
      "t": "p",
      "x": "T | T | F | F | F | T | T"
     },
     {
      "t": "p",
      "x": "T | F | F | T | F | T | T"
     },
     {
      "t": "p",
      "x": "F | T | T | F | F | T | T"
     },
     {
      "t": "p",
      "x": "F | F | T | T | T | F | F"
     },
     {
      "t": "p",
      "x": "The columns ~(~p∧~q) and p∨q are identical in every row."
     },
     {
      "t": "ans",
      "x": "Ans: Proved."
     }
    ]
   },
   {
    "h": "(b) ~(~p→~q) ≡ ~p∧q",
    "blocks": [
     {
      "t": "p",
      "x": "p | q | ~p | ~q | ~p→~q | ~(~p→~q) | ~p∧q"
     },
     {
      "t": "p",
      "x": "T | T | F | F | T | F | F"
     },
     {
      "t": "p",
      "x": "T | F | F | T | T | F | F"
     },
     {
      "t": "p",
      "x": "F | T | T | F | F | T | T"
     },
     {
      "t": "p",
      "x": "F | F | T | T | T | F | F"
     },
     {
      "t": "p",
      "x": "The columns ~(~p→~q) and ~p∧q are identical in every row."
     },
     {
      "t": "ans",
      "x": "Ans: Proved."
     }
    ]
   }
  ]
 },
 "am9en2-21-5": {
  "ex": "Exercise 2.1",
  "no": 5,
  "title": "Exercise 2.1 · Question 5",
  "q": "Test if correct or incorrect: (a) p→q ≡ ~p→~q (b) ~(p→q) ≡ p→~q (c) ~(p→q) ≡ (p→~q) ∨ (q∧~p)",
  "lang": "en",
  "lbl": "Solution:",
  "parts": [
   {
    "h": "(a) p→q ≡ ~p→~q",
    "blocks": [
     {
      "t": "p",
      "x": "p | q | p→q | ~p | ~q | ~p→~q"
     },
     {
      "t": "p",
      "x": "T | T | T | F | F | T"
     },
     {
      "t": "p",
      "x": "T | F | F | F | T | T"
     },
     {
      "t": "p",
      "x": "F | T | T | T | F | F"
     },
     {
      "t": "p",
      "x": "F | F | T | T | T | T"
     },
     {
      "t": "p",
      "x": "In the third row (p = F, q = T) the column p→q is T but ~p→~q is F. The columns are not identical."
     },
     {
      "t": "ans",
      "x": "Ans: Incorrect."
     }
    ]
   },
   {
    "h": "(b) ~(p→q) ≡ p→~q",
    "blocks": [
     {
      "t": "p",
      "x": "p | q | p→q | ~(p→q) | ~q | p→~q"
     },
     {
      "t": "p",
      "x": "T | T | T | F | F | F"
     },
     {
      "t": "p",
      "x": "T | F | F | T | T | T"
     },
     {
      "t": "p",
      "x": "F | T | T | F | F | T"
     },
     {
      "t": "p",
      "x": "F | F | T | F | T | T"
     },
     {
      "t": "p",
      "x": "In the third row (p = F, q = T) ~(p→q) is F but p→~q is T. The columns are not identical."
     },
     {
      "t": "ans",
      "x": "Ans: Incorrect."
     }
    ]
   },
   {
    "h": "(c) ~(p→q) ≡ (p→~q) ∨ (q∧~p)",
    "blocks": [
     {
      "t": "p",
      "x": "p | q | ~(p→q) | p→~q | q∧~p | (p→~q)∨(q∧~p)"
     },
     {
      "t": "p",
      "x": "T | T | F | F | F | F"
     },
     {
      "t": "p",
      "x": "T | F | T | T | F | T"
     },
     {
      "t": "p",
      "x": "F | T | F | T | T | T"
     },
     {
      "t": "p",
      "x": "F | F | F | T | F | T"
     },
     {
      "t": "p",
      "x": "In the third row (p = F, q = T) the first column is F but the last column is T. The columns are not identical."
     },
     {
      "t": "ans",
      "x": "Ans: Incorrect."
     }
    ]
   }
  ]
 },
 "am9en2-22-1": {
  "ex": "Exercise 2.2",
  "no": 1,
  "title": "Exercise 2.2 · Question 1",
  "q": "Express in both roster and rule form: (a) Set of even prime numbers. (b) Set of odd numbers lying between 4 and 20. (c) Set of the positive real roots of x³ – 2x² – x + 2 = 0. (d) Set of all natural numbers which are multiples of 5. (e) Set of all integers whose square is less than 64.",
  "lang": "en",
  "lbl": "Solution:",
  "parts": [
   {
    "h": "(a) Set of even prime numbers",
    "blocks": [
     {
      "t": "p",
      "x": "The only even prime number is 2."
     },
     {
      "t": "p",
      "x": "Roster form: {2}"
     },
     {
      "t": "p",
      "x": "Rule form: {x | x is an even prime number}"
     },
     {
      "t": "ans",
      "x": "Ans: {2} ; {x | x is an even prime number}"
     }
    ]
   },
   {
    "h": "(b) Set of odd numbers lying between 4 and 20",
    "blocks": [
     {
      "t": "p",
      "x": "Odd numbers between 4 and 20 are 5, 7, 9, 11, 13, 15, 17, 19."
     },
     {
      "t": "p",
      "x": "Roster form: {5, 7, 9, 11, 13, 15, 17, 19}"
     },
     {
      "t": "p",
      "x": "Rule form: {x | x is an odd natural number, 4 < x < 20}"
     },
     {
      "t": "ans",
      "x": "Ans: {5, 7, 9, 11, 13, 15, 17, 19} ; {x | x is odd, 4 < x < 20}"
     }
    ]
   },
   {
    "h": "(c) Set of the positive real roots of x³ − 2x² − x + 2 = 0",
    "blocks": [
     {
      "t": "p",
      "x": "x³ − 2x² − x + 2 = x²(x − 2) − 1(x − 2) = (x − 2)(x² − 1) = (x − 2)(x − 1)(x + 1)"
     },
     {
      "t": "p",
      "x": "The roots are 2, 1 and −1. The positive roots are 1 and 2."
     },
     {
      "t": "p",
      "x": "Roster form: {1, 2}"
     },
     {
      "t": "p",
      "x": "Rule form: {x | x ∈ R, x > 0, x³ − 2x² − x + 2 = 0}"
     },
     {
      "t": "ans",
      "x": "Ans: {1, 2} ; {x | x ∈ R, x > 0, x³ − 2x² − x + 2 = 0}"
     }
    ]
   },
   {
    "h": "(d) Set of all multiples of 5 which are natural numbers",
    "blocks": [
     {
      "t": "p",
      "x": "Roster form: {5, 10, 15, 20, …}"
     },
     {
      "t": "p",
      "x": "Rule form: {x | x = 5n, n ∈ N}"
     },
     {
      "t": "ans",
      "x": "Ans: {5, 10, 15, …} ; {x | x = 5n, n ∈ N}"
     }
    ]
   },
   {
    "h": "(e) Set of all integers whose square is less than 64",
    "blocks": [
     {
      "t": "p",
      "x": "x² < 64 means −8 < x < 8, so the integers are −7, −6, …, 6, 7."
     },
     {
      "t": "p",
      "x": "Roster form: {−7, −6, −5, −4, −3, −2, −1, 0, 1, 2, 3, 4, 5, 6, 7}"
     },
     {
      "t": "p",
      "x": "Rule form: {x | x ∈ Z, x² < 64}"
     },
     {
      "t": "ans",
      "x": "Ans: {−7, −6, …, 0, …, 6, 7} ; {x | x ∈ Z, x² < 64}"
     }
    ]
   }
  ]
 },
 "am9en2-22-2": {
  "ex": "Exercise 2.2",
  "no": 2,
  "title": "Exercise 2.2 · Question 2",
  "q": "If A = {a, b, c, d, e}, write true or false: (i) {a} ∉ A (ii) {a, b} ∈ A (iii) {c, d, e} ⊂ A (iv) φ ∈ A (v) φ ⊂ A (vi) A ∈ A (vii) {e} ⊂ A (viii) A = {A} (ix) {0, a} ⊂ A (x) {0, a} = {a} (xi) {b, c, d} = {c, d, b} (xii) φ ⊂ {a} (xiii) {a, d, c} = { {a}, {d}, {c} } (xiv) φ ⊂ A (xv) φ ⊂ {φ} (xvi) If A ⊂ B then A′ ⊂ B′",
  "lang": "en",
  "lbl": "Solution:",
  "parts": [
   {
    "h": "(i) {a} ∉ A",
    "blocks": [
     {
      "t": "p",
      "x": "{a} is a set, not an element of A. The elements of A are a, b, c, d, e."
     },
     {
      "t": "ans",
      "x": "Ans: True"
     }
    ]
   },
   {
    "h": "(ii) {a, b} ∈ A",
    "blocks": [
     {
      "t": "p",
      "x": "{a, b} is not an element of A. It is a subset of A: {a, b} ⊂ A."
     },
     {
      "t": "ans",
      "x": "Ans: False"
     }
    ]
   },
   {
    "h": "(iii) {c, d, e} ⊂ A",
    "blocks": [
     {
      "t": "p",
      "x": "c, d and e all belong to A."
     },
     {
      "t": "ans",
      "x": "Ans: True"
     }
    ]
   },
   {
    "h": "(iv) φ ∈ A",
    "blocks": [
     {
      "t": "p",
      "x": "φ is not an element of A."
     },
     {
      "t": "ans",
      "x": "Ans: False"
     }
    ]
   },
   {
    "h": "(v) φ ⊂ A",
    "blocks": [
     {
      "t": "p",
      "x": "The empty set is a subset of every set."
     },
     {
      "t": "ans",
      "x": "Ans: True"
     }
    ]
   },
   {
    "h": "(vi) A ∈ A",
    "blocks": [
     {
      "t": "p",
      "x": "A set is not an element of itself."
     },
     {
      "t": "ans",
      "x": "Ans: False"
     }
    ]
   },
   {
    "h": "(vii) {e} ⊂ A",
    "blocks": [
     {
      "t": "p",
      "x": "e ∈ A."
     },
     {
      "t": "ans",
      "x": "Ans: True"
     }
    ]
   },
   {
    "h": "(viii) A = {A}",
    "blocks": [
     {
      "t": "p",
      "x": "A has five elements but {A} has only one element, namely A."
     },
     {
      "t": "ans",
      "x": "Ans: False"
     }
    ]
   },
   {
    "h": "(ix) {0, a} ⊂ A",
    "blocks": [
     {
      "t": "p",
      "x": "0 does not belong to A."
     },
     {
      "t": "ans",
      "x": "Ans: False"
     }
    ]
   },
   {
    "h": "(x) {0, a} = {a}",
    "blocks": [
     {
      "t": "p",
      "x": "0 belongs to the first set but not to the second."
     },
     {
      "t": "ans",
      "x": "Ans: False"
     }
    ]
   },
   {
    "h": "(xi) {b, c, d} = {c, d, b}",
    "blocks": [
     {
      "t": "p",
      "x": "The order of the elements does not matter."
     },
     {
      "t": "ans",
      "x": "Ans: True"
     }
    ]
   },
   {
    "h": "(xii) φ ⊂ {a}",
    "blocks": [
     {
      "t": "p",
      "x": "The empty set is a subset of every set."
     },
     {
      "t": "ans",
      "x": "Ans: True"
     }
    ]
   },
   {
    "h": "(xiii) {a, d, c} = { {a}, {d}, {c} }",
    "blocks": [
     {
      "t": "p",
      "x": "The elements of the left set are a, d, c; the elements of the right set are the sets {a}, {d}, {c}."
     },
     {
      "t": "ans",
      "x": "Ans: False"
     }
    ]
   },
   {
    "h": "(xiv) φ ⊂ A",
    "blocks": [
     {
      "t": "p",
      "x": "The empty set is a subset of every set."
     },
     {
      "t": "ans",
      "x": "Ans: True"
     }
    ]
   },
   {
    "h": "(xv) φ ⊂ {φ}",
    "blocks": [
     {
      "t": "p",
      "x": "The empty set is a subset of every set (φ is also an element of {φ})."
     },
     {
      "t": "ans",
      "x": "Ans: True"
     }
    ]
   },
   {
    "h": "(xvi) If A ⊂ B then A′ ⊂ B′",
    "blocks": [
     {
      "t": "p",
      "x": "If A ⊂ B then B′ ⊂ A′ (the complement reverses the inclusion). Example: U = {1, 2, 3}, A = {1}, B = {1, 2}: A′ = {2, 3} is not a subset of B′ = {3}."
     },
     {
      "t": "ans",
      "x": "Ans: False"
     }
    ]
   }
  ]
 },
 "am9en2-22-3": {
  "ex": "Exercise 2.2",
  "no": 3,
  "title": "Exercise 2.2 · Question 3",
  "q": "If A ⊂ B and B ⊂ C, show that A ⊂ C.",
  "lang": "en",
  "lbl": "Solution:",
  "blocks": [
   {
    "t": "p",
    "x": "Given: A ⊂ B and B ⊂ C."
   },
   {
    "t": "p",
    "x": "To show: A ⊂ C."
   },
   {
    "t": "p",
    "x": "Proof: Let x be any element of A."
   },
   {
    "t": "p",
    "x": "Since A ⊂ B, x ∈ A ⇒ x ∈ B."
   },
   {
    "t": "p",
    "x": "Since B ⊂ C, x ∈ B ⇒ x ∈ C."
   },
   {
    "t": "p",
    "x": "So every element x of A is also an element of C, i.e. x ∈ A ⇒ x ∈ C."
   },
   {
    "t": "ans",
    "x": "Hence A ⊂ C. (Proved)"
   }
  ]
 },
 "am9en2-22-4": {
  "ex": "Exercise 2.2",
  "no": 4,
  "title": "Exercise 2.2 · Question 4",
  "q": "If A = {a, b, c, d}, what are P(A) and n(P(A))?",
  "lang": "en",
  "lbl": "Solution:",
  "blocks": [
   {
    "t": "p",
    "x": "A = {a, b, c, d}, n(A) = 4."
   },
   {
    "t": "p",
    "x": "P(A) is the set of all subsets of A."
   },
   {
    "t": "p",
    "x": "Subsets with 0 elements: φ"
   },
   {
    "t": "p",
    "x": "Subsets with 1 element: {a}, {b}, {c}, {d}"
   },
   {
    "t": "p",
    "x": "Subsets with 2 elements: {a, b}, {a, c}, {a, d}, {b, c}, {b, d}, {c, d}"
   },
   {
    "t": "p",
    "x": "Subsets with 3 elements: {a, b, c}, {a, b, d}, {a, c, d}, {b, c, d}"
   },
   {
    "t": "p",
    "x": "Subsets with 4 elements: {a, b, c, d}"
   },
   {
    "t": "p",
    "x": "P(A) = {φ, {a}, {b}, {c}, {d}, {a, b}, {a, c}, {a, d}, {b, c}, {b, d}, {c, d}, {a, b, c}, {a, b, d}, {a, c, d}, {b, c, d}, {a, b, c, d} }"
   },
   {
    "t": "p",
    "x": "n(P(A)) = 2ⁿ = 2⁴ = 16 (1 + 4 + 6 + 4 + 1 = 16)."
   },
   {
    "t": "ans",
    "x": "Ans: P(A) is the set of the 16 subsets listed above and n(P(A)) = 16."
   }
  ]
 },
 "am9en2-22-5": {
  "ex": "Exercise 2.2",
  "no": 5,
  "title": "Exercise 2.2 · Question 5",
  "q": "Write all the subsets of the sets {a} and φ.",
  "lang": "en",
  "lbl": "Solution:",
  "parts": [
   {
    "h": "Subsets of {a}",
    "blocks": [
     {
      "t": "p",
      "x": "The set {a} has 1 element, so it has 2¹ = 2 subsets."
     },
     {
      "t": "p",
      "x": "Subsets: φ and {a}."
     },
     {
      "t": "ans",
      "x": "Ans: φ, {a}"
     }
    ]
   },
   {
    "h": "Subsets of φ",
    "blocks": [
     {
      "t": "p",
      "x": "The empty set has 0 elements, so it has 2⁰ = 1 subset."
     },
     {
      "t": "p",
      "x": "The only subset is φ itself."
     },
     {
      "t": "ans",
      "x": "Ans: φ"
     }
    ]
   }
  ]
 },
 "am9en2-22-6": {
  "ex": "Exercise 2.2",
  "no": 6,
  "title": "Exercise 2.2 · Question 6",
  "q": "Represent in the same Venn diagram: U = {1, 2, 3, …, 8}, A = {1}, B = {1, 4, 7} and C = {2, 4, 5, 8}.",
  "lang": "en",
  "lbl": "Solution:",
  "blocks": [
   {
    "t": "p",
    "x": "U = {1, 2, 3, 4, 5, 6, 7, 8}, A = {1}, B = {1, 4, 7}, C = {2, 4, 5, 8}."
   },
   {
    "t": "p",
    "x": "Relations: A ⊂ B (1 is in both). B ∩ C = {4}. A ∩ C = φ."
   },
   {
    "t": "p",
    "x": "Draw a rectangle for U. Inside it draw two overlapping circles B and C. Draw a small circle A inside B, away from the overlap."
   },
   {
    "t": "p",
    "x": "Region by region:"
   },
   {
    "t": "p",
    "x": "In A (and also in B): 1"
   },
   {
    "t": "p",
    "x": "In B only (not in A, not in C): 7"
   },
   {
    "t": "p",
    "x": "In both B and C: 4"
   },
   {
    "t": "p",
    "x": "In C only: 2, 5, 8"
   },
   {
    "t": "p",
    "x": "In U but outside B and C: 3, 6"
   },
   {
    "t": "ans",
    "x": "Ans: The Venn diagram is drawn with these regions."
   }
  ]
 },
 "am9en2-23-1": {
  "ex": "Exercise 2.3",
  "no": 1,
  "title": "Exercise 2.3 · Question 1",
  "q": "A = {1, 3, 5, 6}, B = {3, 4, 6}, C = {3, 7, 9}, U = {1, 2, …, 10}. Find: (a) (A ∪ B) ∩ C (b) (C – A)′ ∪ B (c) (A – B) ∪ (B – A) (d) (A ∪ B) – C",
  "lang": "en",
  "lbl": "Solution:",
  "parts": [
   {
    "h": "(a) (A ∪ B) ∩ C",
    "blocks": [
     {
      "t": "p",
      "x": "A ∪ B = {1, 3, 4, 5, 6}"
     },
     {
      "t": "p",
      "x": "(A ∪ B) ∩ C = {1, 3, 4, 5, 6} ∩ {3, 7, 9} = {3}"
     },
     {
      "t": "ans",
      "x": "Ans: {3}"
     }
    ]
   },
   {
    "h": "(b) (C − A)′ ∪ B",
    "blocks": [
     {
      "t": "p",
      "x": "C − A = {7, 9}"
     },
     {
      "t": "p",
      "x": "(C − A)′ = U − (C − A) = {1, 2, 3, 4, 5, 6, 8, 10}"
     },
     {
      "t": "p",
      "x": "(C − A)′ ∪ B = {1, 2, 3, 4, 5, 6, 8, 10} ∪ {3, 4, 6} = {1, 2, 3, 4, 5, 6, 8, 10}"
     },
     {
      "t": "ans",
      "x": "Ans: {1, 2, 3, 4, 5, 6, 8, 10}"
     }
    ]
   },
   {
    "h": "(c) (A − B) ∪ (B − A)",
    "blocks": [
     {
      "t": "p",
      "x": "A − B = {1, 5}, B − A = {4}"
     },
     {
      "t": "p",
      "x": "(A − B) ∪ (B − A) = {1, 4, 5}"
     },
     {
      "t": "ans",
      "x": "Ans: {1, 4, 5}"
     }
    ]
   },
   {
    "h": "(d) (A ∪ B) − C",
    "blocks": [
     {
      "t": "p",
      "x": "A ∪ B = {1, 3, 4, 5, 6}, C = {3, 7, 9}"
     },
     {
      "t": "p",
      "x": "(A ∪ B) − C = {1, 4, 5, 6}"
     },
     {
      "t": "ans",
      "x": "Ans: {1, 4, 5, 6}"
     }
    ]
   }
  ],
  "tail": [
   {
    "t": "note",
    "x": "Here A = {1, 3, 5, 6}, B = {3, 4, 6}, C = {3, 7, 9} and U = {1, 2, 3, …, 10}."
   }
  ]
 },
 "am9en2-23-2": {
  "ex": "Exercise 2.3",
  "no": 2,
  "title": "Exercise 2.3 · Question 2",
  "q": "U = {1, 2, …, 10}, A = {x : x is an integer, 1 ≤ x < 6}, B = {x : x is an even integer, 4 ≤ x ≤ 9}, C = {x : x is an integer, 1 ≤ x² ≤ 16}. Find: (i) (A ∪ B) ∩ C (ii) (A – C) ∩ B′ (iii) (A – B)′ ∪ C (iv) (A ∩ B) ∪ C′",
  "lang": "en",
  "lbl": "Solution:",
  "blocks": [
   {
    "t": "p",
    "x": "U = {1, 2, 3, …, 10}"
   },
   {
    "t": "p",
    "x": "A = {x : x is an integer, 1 ≤ x < 6} = {1, 2, 3, 4, 5}"
   },
   {
    "t": "p",
    "x": "B = {x : x is an even integer, 4 ≤ x ≤ 9} = {4, 6, 8}"
   },
   {
    "t": "p",
    "x": "C = {x : x is an integer, 1 ≤ x² ≤ 16}: x² ≤ 16 gives x ≤ 4 (in U), so C = {1, 2, 3, 4}"
   },
   {
    "t": "p",
    "x": "(i) (A ∪ B) ∩ C: A ∪ B = {1, 2, 3, 4, 5, 6, 8}, so (A ∪ B) ∩ C = {1, 2, 3, 4}"
   },
   {
    "t": "p",
    "x": "(ii) (A − C) ∩ Bᶜ: A − C = {5}, Bᶜ = {1, 2, 3, 5, 7, 9, 10}, so (A − C) ∩ Bᶜ = {5}"
   },
   {
    "t": "p",
    "x": "(iii) (A − B)′ ∪ C: A − B = {1, 2, 3, 5}, (A − B)′ = {4, 6, 7, 8, 9, 10}, so (A − B)′ ∪ C = {1, 2, 3, 4, 6, 7, 8, 9, 10}"
   },
   {
    "t": "p",
    "x": "(iv) (A ∩ B) ∪ C′: A ∩ B = {4}, C′ = {5, 6, 7, 8, 9, 10}, so (A ∩ B) ∪ C′ = {4, 5, 6, 7, 8, 9, 10}"
   },
   {
    "t": "ans",
    "x": "Ans: (i) {1, 2, 3, 4} (ii) {5} (iii) {1, 2, 3, 4, 6, 7, 8, 9, 10} (iv) {4, 5, 6, 7, 8, 9, 10}"
   }
  ]
 },
 "am9en2-23-3": {
  "ex": "Exercise 2.3",
  "no": 3,
  "title": "Exercise 2.3 · Question 3",
  "q": "If Aᵢ = {i + 1, (i + 1)², (i + 1)³}, where i = 1, 2, 3, 4, 5, write the sets A₁, A₂, A₃. Examine whether they are mutually disjoint.",
  "lang": "en",
  "lbl": "Solution:",
  "blocks": [
   {
    "t": "p",
    "x": "Aᵢ = {i + 1, (i + 1)², (i + 1)³}"
   },
   {
    "t": "p",
    "x": "A₁ = {2, 2², 2³} = {2, 4, 8}"
   },
   {
    "t": "p",
    "x": "A₂ = {3, 3², 3³} = {3, 9, 27}"
   },
   {
    "t": "p",
    "x": "A₃ = {4, 4², 4³} = {4, 16, 64}"
   },
   {
    "t": "p",
    "x": "A₁ ∩ A₂ = φ"
   },
   {
    "t": "p",
    "x": "A₂ ∩ A₃ = φ"
   },
   {
    "t": "p",
    "x": "A₁ ∩ A₃ = {4} (the number 4 is common)"
   },
   {
    "t": "p",
    "x": "The sets are mutually disjoint only if every pair has no common element. Here A₁ ∩ A₃ ≠ φ."
   },
   {
    "t": "ans",
    "x": "Ans: A₁ = {2, 4, 8}, A₂ = {3, 9, 27}, A₃ = {4, 16, 64}. They are NOT mutually disjoint, because A₁ ∩ A₃ = {4}."
   }
  ]
 },
 "am9en2-23-4": {
  "ex": "Exercise 2.3",
  "no": 4,
  "title": "Exercise 2.3 · Question 4",
  "q": "A = {x | x ∈ N, 1 ≤ x < 6}, B = {x | x ∈ Z, 3 ≤ x < 6}, C = {1, 3, 5}, U = {x | x ∈ Z, 0 ≤ x < 6}. Show that: (i) (A ∪ B)′ = A′ ∩ B′ (ii) (A ∩ B)′ = A′ ∪ B′ (iii) A ∪ A′ = U (iv) A ∩ A′ = φ (v) A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C)",
  "lang": "en",
  "lbl": "Solution:",
  "blocks": [
   {
    "t": "p",
    "x": "A = {1, 2, 3, 4, 5}, B = {3, 4, 5}, C = {1, 3, 5}, U = {0, 1, 2, 3, 4, 5}"
   },
   {
    "t": "p",
    "x": "A′ = {0}, B′ = {0, 1, 2}"
   },
   {
    "t": "p",
    "x": "(i) A ∪ B = {1, 2, 3, 4, 5}, so (A ∪ B)′ = {0}. A′ ∩ B′ = {0} ∩ {0, 1, 2} = {0}. Both are equal. ✓"
   },
   {
    "t": "p",
    "x": "(ii) A ∩ B = {3, 4, 5}, so (A ∩ B)′ = {0, 1, 2}. A′ ∪ B′ = {0} ∪ {0, 1, 2} = {0, 1, 2}. Both are equal. ✓"
   },
   {
    "t": "p",
    "x": "(iii) A ∪ A′ = {1, 2, 3, 4, 5} ∪ {0} = {0, 1, 2, 3, 4, 5} = U ✓"
   },
   {
    "t": "p",
    "x": "(iv) A ∩ A′ = {1, 2, 3, 4, 5} ∩ {0} = φ ✓"
   },
   {
    "t": "p",
    "x": "(v) B ∪ C = {1, 3, 4, 5}, so A ∩ (B ∪ C) = {1, 3, 4, 5}. A ∩ B = {3, 4, 5}, A ∩ C = {1, 3, 5}, so (A ∩ B) ∪ (A ∩ C) = {1, 3, 4, 5}. Both are equal. ✓"
   },
   {
    "t": "ans",
    "x": "Ans: All five results are verified."
   }
  ]
 },
 "am9en2-23-5": {
  "ex": "Exercise 2.3",
  "no": 5,
  "title": "Exercise 2.3 · Question 5",
  "q": "N is the set of natural numbers, a ∈ N and aN = {ax | x ∈ N, x ≤ 10}. (i) Find N ∩ 2N and 3N ∪ 5N. (ii) Show that 2N ∪ 3N ≠ 5N. (iii) Which is true? (a) 2N ⊂ N (b) N ⊂ 2N (c) 2N = N",
  "lang": "en",
  "lbl": "Solution:",
  "parts": [
   {
    "h": "(i) N ∩ 2N and 3N ∪ 5N",
    "blocks": [
     {
      "t": "p",
      "x": "2N = {2x | x ∈ N, x ≤ 10} = {2, 4, 6, …, 20}. Every element of 2N is a natural number, so 2N ⊂ N."
     },
     {
      "t": "p",
      "x": "N ∩ 2N = 2N = {2, 4, 6, …, 20}"
     },
     {
      "t": "p",
      "x": "3N = {3, 6, 9, 12, 15, 18, 21, 24, 27, 30}"
     },
     {
      "t": "p",
      "x": "5N = {5, 10, 15, 20, 25, 30, 35, 40, 45, 50}"
     },
     {
      "t": "p",
      "x": "3N ∪ 5N = {3, 5, 6, 9, 10, 12, 15, 18, 20, 21, 24, 25, 27, 30, 35, 40, 45, 50}"
     },
     {
      "t": "ans",
      "x": "Ans: N ∩ 2N = 2N = {2, 4, 6, …, 20}; 3N ∪ 5N = {3, 5, 6, 9, 10, 12, 15, 18, 20, 21, 24, 25, 27, 30, 35, 40, 45, 50}"
     }
    ]
   },
   {
    "h": "(ii) 2N ∪ 3N ≠ 5N",
    "blocks": [
     {
      "t": "p",
      "x": "2 ∈ 2N, so 2 ∈ 2N ∪ 3N. But 2 ∉ 5N, because every element of 5N is a multiple of 5."
     },
     {
      "t": "p",
      "x": "So 2N ∪ 3N has an element that 5N does not have."
     },
     {
      "t": "ans",
      "x": "Ans: 2N ∪ 3N ≠ 5N. (Proved)"
     }
    ]
   },
   {
    "h": "(iii) Which is true?",
    "blocks": [
     {
      "t": "p",
      "x": "(a) 2N ⊂ N: every element of 2N is a natural number, so this is true."
     },
     {
      "t": "p",
      "x": "(b) N ⊂ 2N: 1 ∈ N but 1 ∉ 2N, so this is false."
     },
     {
      "t": "p",
      "x": "(c) 2N = N: false, because N ⊂ 2N is false."
     },
     {
      "t": "ans",
      "x": "Ans: (a) 2N ⊂ N is true."
     }
    ]
   }
  ]
 },
 "am9en2-24-1": {
  "ex": "Exercise 2.4",
  "no": 1,
  "title": "Exercise 2.4 · Question 1",
  "q": "Using algebraic properties of set operations, show that: (a) If A′ ∪ B = U then A ⊆ B (b) If A ⊆ B then B′ ⊆ A′ (c) A – B = φ if and only if A ⊆ B (d) A – B = A if and only if A ∩ B = φ (e) A ∪ B = A if and only if B ⊆ A (f) A ∩ B = A if and only if A ⊆ B",
  "lang": "en",
  "lbl": "Solution:",
  "parts": [
   {
    "h": "(a) If A′ ∪ B = U then A ⊆ B",
    "blocks": [
     {
      "t": "p",
      "x": "Given: A′ ∪ B = U. To show: A ⊆ B."
     },
     {
      "t": "p",
      "x": "A = A ∩ U"
     },
     {
      "t": "p",
      "x": "= A ∩ (A′ ∪ B) (given)"
     },
     {
      "t": "p",
      "x": "= (A ∩ A′) ∪ (A ∩ B) (distributive law)"
     },
     {
      "t": "p",
      "x": "= φ ∪ (A ∩ B) (A ∩ A′ = φ)"
     },
     {
      "t": "p",
      "x": "= A ∩ B"
     },
     {
      "t": "p",
      "x": "So A = A ∩ B, which means every element of A is in B."
     },
     {
      "t": "ans",
      "x": "Ans: A ⊆ B. (Proved)"
     }
    ]
   },
   {
    "h": "(b) If A ⊆ B then B′ ⊆ A′",
    "blocks": [
     {
      "t": "p",
      "x": "Given: A ⊆ B, so A ∪ B = B."
     },
     {
      "t": "p",
      "x": "B′ = (A ∪ B)′"
     },
     {
      "t": "p",
      "x": "= A′ ∩ B′ (De Morgan's law)"
     },
     {
      "t": "p",
      "x": "The intersection A′ ∩ B′ is a subset of A′, so B′ ⊆ A′."
     },
     {
      "t": "ans",
      "x": "Ans: B′ ⊆ A′. (Proved)"
     }
    ]
   },
   {
    "h": "(c) A − B = φ if and only if A ⊆ B",
    "blocks": [
     {
      "t": "p",
      "x": "We know A − B = A ∩ B′."
     },
     {
      "t": "p",
      "x": "(i) Let A ⊆ B. Then A = A ∩ B, so A ∩ B′ = (A ∩ B) ∩ B′ = A ∩ (B ∩ B′) = A ∩ φ = φ. So A − B = φ."
     },
     {
      "t": "p",
      "x": "(ii) Conversely let A − B = φ, i.e. A ∩ B′ = φ. Then A = A ∩ U = A ∩ (B ∪ B′) = (A ∩ B) ∪ (A ∩ B′) = (A ∩ B) ∪ φ = A ∩ B. Hence A ⊆ B."
     },
     {
      "t": "ans",
      "x": "Ans: Proved by (i) and (ii)."
     }
    ]
   },
   {
    "h": "(d) A − B = A if and only if A ∩ B = φ",
    "blocks": [
     {
      "t": "p",
      "x": "(i) Let A ∩ B = φ. Then A = A ∩ U = A ∩ (B ∪ B′) = (A ∩ B) ∪ (A ∩ B′) = φ ∪ (A ∩ B′) = A ∩ B′ = A − B."
     },
     {
      "t": "p",
      "x": "(ii) Conversely let A − B = A, i.e. A ∩ B′ = A. Then A ∩ B = (A ∩ B′) ∩ B = A ∩ (B′ ∩ B) = A ∩ φ = φ."
     },
     {
      "t": "ans",
      "x": "Ans: Proved by (i) and (ii)."
     }
    ]
   },
   {
    "h": "(e) If A ∪ B = A then B ⊆ A, and conversely",
    "blocks": [
     {
      "t": "p",
      "x": "(i) Let A ∪ B = A. Every element of B is in A ∪ B, that is, in A. So B ⊆ A."
     },
     {
      "t": "p",
      "x": "(ii) Conversely let B ⊆ A. Take x ∈ A ∪ B. Then x ∈ A or x ∈ B. If x ∈ B then x ∈ A (as B ⊆ A). So in both cases x ∈ A, hence A ∪ B ⊆ A. Also A ⊆ A ∪ B. Therefore A ∪ B = A."
     },
     {
      "t": "ans",
      "x": "Ans: Proved by (i) and (ii)."
     }
    ]
   },
   {
    "h": "(f) If A ∩ B = A then A ⊆ B, and conversely",
    "blocks": [
     {
      "t": "p",
      "x": "(i) Let A ∩ B = A. Then A = A ∩ B ⊆ B. So A ⊆ B."
     },
     {
      "t": "p",
      "x": "(ii) Conversely let A ⊆ B. If x ∈ A then x ∈ B, so x ∈ A ∩ B. Hence A ⊆ A ∩ B. Also A ∩ B ⊆ A always. Therefore A ∩ B = A."
     },
     {
      "t": "ans",
      "x": "Ans: Proved by (i) and (ii)."
     }
    ]
   }
  ]
 },
 "am9en2-24-2": {
  "ex": "Exercise 2.4",
  "no": 2,
  "title": "Exercise 2.4 · Question 2",
  "q": "Using algebraic properties, show that: (a) (A ∪ B) – A = B – A (b) A – B = B′ – A′ (c) A ∩ (B – C) = (A ∩ B) – (A ∩ C) (d) A – (B – C) = (A – B) ∪ (A ∩ C) (e) (A – B) – C = A – (B ∪ C)",
  "lang": "en",
  "lbl": "Solution:",
  "parts": [
   {
    "h": "(a) (A ∪ B) − A = B − A",
    "blocks": [
     {
      "t": "p",
      "x": "LHS = (A ∪ B) ∩ A′ (P − Q = P ∩ Q′)"
     },
     {
      "t": "p",
      "x": "= (A ∩ A′) ∪ (B ∩ A′) (distributive law)"
     },
     {
      "t": "p",
      "x": "= φ ∪ (B ∩ A′)"
     },
     {
      "t": "p",
      "x": "= B ∩ A′ = B − A = RHS"
     },
     {
      "t": "ans",
      "x": "Ans: (A ∪ B) − A = B − A. (Proved)"
     }
    ]
   },
   {
    "h": "(b) A − B = B′ − A′",
    "blocks": [
     {
      "t": "p",
      "x": "RHS = B′ − A′ = B′ ∩ (A′)′ (P − Q = P ∩ Q′)"
     },
     {
      "t": "p",
      "x": "= B′ ∩ A ((A′)′ = A)"
     },
     {
      "t": "p",
      "x": "= A ∩ B′"
     },
     {
      "t": "p",
      "x": "= A − B = LHS"
     },
     {
      "t": "ans",
      "x": "Ans: A − B = B′ − A′. (Proved)"
     }
    ]
   },
   {
    "h": "(c) A ∩ (B − C) = (A ∩ B) − (A ∩ C)",
    "blocks": [
     {
      "t": "p",
      "x": "LHS = A ∩ (B ∩ C′) = A ∩ B ∩ C′"
     },
     {
      "t": "p",
      "x": "RHS = (A ∩ B) ∩ (A ∩ C)′"
     },
     {
      "t": "p",
      "x": "= (A ∩ B) ∩ (A′ ∪ C′) (De Morgan's law)"
     },
     {
      "t": "p",
      "x": "= (A ∩ B ∩ A′) ∪ (A ∩ B ∩ C′) (distributive law)"
     },
     {
      "t": "p",
      "x": "= φ ∪ (A ∩ B ∩ C′) (A ∩ A′ = φ)"
     },
     {
      "t": "p",
      "x": "= A ∩ B ∩ C′ = LHS"
     },
     {
      "t": "ans",
      "x": "Ans: Proved."
     }
    ]
   },
   {
    "h": "(d) A − (B − C) = (A − B) ∪ (A ∩ C)",
    "blocks": [
     {
      "t": "p",
      "x": "LHS = A ∩ (B ∩ C′)′"
     },
     {
      "t": "p",
      "x": "= A ∩ (B′ ∪ C) (De Morgan's law, (C′)′ = C)"
     },
     {
      "t": "p",
      "x": "= (A ∩ B′) ∪ (A ∩ C) (distributive law)"
     },
     {
      "t": "p",
      "x": "= (A − B) ∪ (A ∩ C) = RHS"
     },
     {
      "t": "ans",
      "x": "Ans: Proved."
     }
    ]
   },
   {
    "h": "(e) (A − B) − C = A − (B ∪ C)",
    "blocks": [
     {
      "t": "p",
      "x": "LHS = (A ∩ B′) ∩ C′"
     },
     {
      "t": "p",
      "x": "= A ∩ (B′ ∩ C′) (associative law)"
     },
     {
      "t": "p",
      "x": "= A ∩ (B ∪ C)′ (De Morgan's law)"
     },
     {
      "t": "p",
      "x": "= A − (B ∪ C) = RHS"
     },
     {
      "t": "ans",
      "x": "Ans: Proved."
     }
    ]
   }
  ]
 },
 "am9en2-24-3": {
  "ex": "Exercise 2.4",
  "no": 3,
  "title": "Exercise 2.4 · Question 3",
  "q": "Using definitions of set operations, show that: (a) A ⊆ A ∪ B (b) A ∩ B ⊆ A (c) A′ ⊆ B′ if and only if B ⊆ A (d) (A ∩ B) ∩ C = A ∩ (B ∩ C) (e) A ∪ (B ∩ C) = (A ∪ B) ∩ (A ∪ C) (f) (A ∩ B)′ = A′ ∪ B′",
  "lang": "en",
  "lbl": "Solution:",
  "parts": [
   {
    "h": "(a) A ⊆ A ∪ B",
    "blocks": [
     {
      "t": "p",
      "x": "Let x ∈ A."
     },
     {
      "t": "p",
      "x": "Then x ∈ A or x ∈ B, so x ∈ A ∪ B."
     },
     {
      "t": "p",
      "x": "Every element of A is in A ∪ B."
     },
     {
      "t": "ans",
      "x": "Ans: A ⊆ A ∪ B. (Proved)"
     }
    ]
   },
   {
    "h": "(b) A ∩ B ⊆ A",
    "blocks": [
     {
      "t": "p",
      "x": "Let x ∈ A ∩ B."
     },
     {
      "t": "p",
      "x": "Then x ∈ A and x ∈ B, so in particular x ∈ A."
     },
     {
      "t": "ans",
      "x": "Ans: A ∩ B ⊆ A. (Proved)"
     }
    ]
   },
   {
    "h": "(c) A′ ⊆ B′ if and only if B ⊆ A",
    "blocks": [
     {
      "t": "p",
      "x": "(i) Let A′ ⊆ B′. Take x ∈ B. If x ∉ A, then x ∈ A′, so x ∈ B′, i.e. x ∉ B, which contradicts x ∈ B. So x ∈ A. Hence B ⊆ A."
     },
     {
      "t": "p",
      "x": "(ii) Conversely let B ⊆ A. Take x ∈ A′. Then x ∉ A. Since B ⊆ A, x ∉ B, i.e. x ∈ B′. Hence A′ ⊆ B′."
     },
     {
      "t": "ans",
      "x": "Ans: Proved by (i) and (ii)."
     }
    ]
   },
   {
    "h": "(d) (A ∩ B) ∩ C = A ∩ (B ∩ C)",
    "blocks": [
     {
      "t": "p",
      "x": "x ∈ (A ∩ B) ∩ C"
     },
     {
      "t": "p",
      "x": "⇔ (x ∈ A and x ∈ B) and x ∈ C"
     },
     {
      "t": "p",
      "x": "⇔ x ∈ A and (x ∈ B and x ∈ C)"
     },
     {
      "t": "p",
      "x": "⇔ x ∈ A ∩ (B ∩ C)"
     },
     {
      "t": "ans",
      "x": "Ans: (A ∩ B) ∩ C = A ∩ (B ∩ C). (Proved)"
     }
    ]
   },
   {
    "h": "(e) A ∪ (B ∩ C) = (A ∪ B) ∩ (A ∪ C)",
    "blocks": [
     {
      "t": "p",
      "x": "x ∈ A ∪ (B ∩ C)"
     },
     {
      "t": "p",
      "x": "⇔ x ∈ A or (x ∈ B and x ∈ C)"
     },
     {
      "t": "p",
      "x": "⇔ (x ∈ A or x ∈ B) and (x ∈ A or x ∈ C) (distributive law of statements)"
     },
     {
      "t": "p",
      "x": "⇔ x ∈ (A ∪ B) and x ∈ (A ∪ C)"
     },
     {
      "t": "p",
      "x": "⇔ x ∈ (A ∪ B) ∩ (A ∪ C)"
     },
     {
      "t": "ans",
      "x": "Ans: Proved."
     }
    ]
   },
   {
    "h": "(f) (A ∩ B)′ = A′ ∪ B′",
    "blocks": [
     {
      "t": "p",
      "x": "x ∈ (A ∩ B)′"
     },
     {
      "t": "p",
      "x": "⇔ x ∉ A ∩ B"
     },
     {
      "t": "p",
      "x": "⇔ x ∉ A or x ∉ B"
     },
     {
      "t": "p",
      "x": "⇔ x ∈ A′ or x ∈ B′"
     },
     {
      "t": "p",
      "x": "⇔ x ∈ A′ ∪ B′"
     },
     {
      "t": "ans",
      "x": "Ans: (A ∩ B)′ = A′ ∪ B′. (Proved)"
     }
    ]
   }
  ]
 },
 "am9en2-24-4": {
  "ex": "Exercise 2.4",
  "no": 4,
  "title": "Exercise 2.4 · Question 4",
  "q": "Prove that: (a) B ∩ (A – B) = φ (b) A ∪ (A ∩ B) = A (c) (A ∩ B) ∪ (A ∩ B′) = A (d) A – (A ∩ B) = A – B (e) A – (B ∩ C) = (A – B) ∪ (A – C) (f) (A – C) ∩ (B – C) = (A ∩ B) – C",
  "lang": "en",
  "lbl": "Solution:",
  "parts": [
   {
    "h": "(a) B ∩ (A − B) = φ",
    "blocks": [
     {
      "t": "p",
      "x": "B ∩ (A − B) = B ∩ (A ∩ B′)"
     },
     {
      "t": "p",
      "x": "= A ∩ (B ∩ B′) (commutative and associative laws)"
     },
     {
      "t": "p",
      "x": "= A ∩ φ = φ"
     },
     {
      "t": "ans",
      "x": "Ans: Proved."
     }
    ]
   },
   {
    "h": "(b) A ∪ (A ∩ B) = A",
    "blocks": [
     {
      "t": "p",
      "x": "A ∪ (A ∩ B) = (A ∩ U) ∪ (A ∩ B)"
     },
     {
      "t": "p",
      "x": "= A ∩ (U ∪ B) (distributive law)"
     },
     {
      "t": "p",
      "x": "= A ∩ U = A"
     },
     {
      "t": "ans",
      "x": "Ans: Proved."
     }
    ]
   },
   {
    "h": "(c) (A ∩ B) ∪ (A ∩ B′) = A",
    "blocks": [
     {
      "t": "p",
      "x": "(A ∩ B) ∪ (A ∩ B′) = A ∩ (B ∪ B′) (distributive law)"
     },
     {
      "t": "p",
      "x": "= A ∩ U = A"
     },
     {
      "t": "ans",
      "x": "Ans: Proved."
     }
    ]
   },
   {
    "h": "(d) A − (A ∩ B) = A − B",
    "blocks": [
     {
      "t": "p",
      "x": "A − (A ∩ B) = A ∩ (A ∩ B)′"
     },
     {
      "t": "p",
      "x": "= A ∩ (A′ ∪ B′) (De Morgan's law)"
     },
     {
      "t": "p",
      "x": "= (A ∩ A′) ∪ (A ∩ B′) (distributive law)"
     },
     {
      "t": "p",
      "x": "= φ ∪ (A ∩ B′) = A ∩ B′ = A − B"
     },
     {
      "t": "ans",
      "x": "Ans: Proved."
     }
    ]
   },
   {
    "h": "(e) A − (B ∩ C) = (A − B) ∪ (A − C)",
    "blocks": [
     {
      "t": "p",
      "x": "A − (B ∩ C) = A ∩ (B ∩ C)′"
     },
     {
      "t": "p",
      "x": "= A ∩ (B′ ∪ C′) (De Morgan's law)"
     },
     {
      "t": "p",
      "x": "= (A ∩ B′) ∪ (A ∩ C′) (distributive law)"
     },
     {
      "t": "p",
      "x": "= (A − B) ∪ (A − C)"
     },
     {
      "t": "ans",
      "x": "Ans: Proved."
     }
    ]
   },
   {
    "h": "(f) (A − C) ∩ (B − C) = (A ∩ B) − C",
    "blocks": [
     {
      "t": "p",
      "x": "LHS = (A ∩ C′) ∩ (B ∩ C′)"
     },
     {
      "t": "p",
      "x": "= (A ∩ B) ∩ (C′ ∩ C′) (commutative and associative laws)"
     },
     {
      "t": "p",
      "x": "= (A ∩ B) ∩ C′ (C′ ∩ C′ = C′)"
     },
     {
      "t": "p",
      "x": "= (A ∩ B) − C = RHS"
     },
     {
      "t": "ans",
      "x": "Ans: Proved."
     }
    ]
   }
  ]
 },
 "am9en2-24-5": {
  "ex": "Exercise 2.4",
  "no": 5,
  "title": "Exercise 2.4 · Question 5",
  "q": "Show that A ∪ B = A ∩ B if and only if A = B.",
  "lang": "en",
  "lbl": "Solution:",
  "blocks": [
   {
    "t": "p",
    "x": "To show: A ∪ B = A ∩ B if and only if A = B."
   },
   {
    "t": "p",
    "x": "(i) Let A = B. Then A ∪ B = A ∪ A = A and A ∩ B = A ∩ A = A. So A ∪ B = A ∩ B."
   },
   {
    "t": "p",
    "x": "(ii) Conversely let A ∪ B = A ∩ B."
   },
   {
    "t": "p",
    "x": "A ⊆ A ∪ B = A ∩ B, and A ∩ B ⊆ B. So A ⊆ B."
   },
   {
    "t": "p",
    "x": "B ⊆ A ∪ B = A ∩ B, and A ∩ B ⊆ A. So B ⊆ A."
   },
   {
    "t": "p",
    "x": "A ⊆ B and B ⊆ A, hence A = B."
   },
   {
    "t": "ans",
    "x": "Ans: A ∪ B = A ∩ B if and only if A = B. (Proved)"
   }
  ]
 },
 "am9en2-24-6": {
  "ex": "Exercise 2.4",
  "no": 6,
  "title": "Exercise 2.4 · Question 6",
  "q": "Using a Venn diagram, verify (A – B) ∪ (A – C) = A – (B ∩ C).",
  "lang": "en",
  "lbl": "Solution:",
  "blocks": [
   {
    "t": "p",
    "x": "To verify: (A − B) ∪ (A − C) = A − (B ∩ C)."
   },
   {
    "t": "p",
    "x": "Draw a rectangle for U and three circles A, B, C which overlap each other. The eight regions are:"
   },
   {
    "t": "p",
    "x": "1 = only A; 2 = A ∩ B but not C; 3 = A ∩ C but not B; 4 = A ∩ B ∩ C; 5 = only B; 6 = B ∩ C but not A; 7 = only C; 8 = outside all three circles."
   },
   {
    "t": "p",
    "x": "A − B = regions 1 and 3 (the part of A outside B)."
   },
   {
    "t": "p",
    "x": "A − C = regions 1 and 2 (the part of A outside C)."
   },
   {
    "t": "p",
    "x": "(A − B) ∪ (A − C) = regions 1, 2 and 3. Shade these."
   },
   {
    "t": "p",
    "x": "B ∩ C = regions 4 and 6."
   },
   {
    "t": "p",
    "x": "A − (B ∩ C) = the part of A (regions 1, 2, 3, 4) that is not in regions 4 and 6 = regions 1, 2 and 3. Shade these in another diagram."
   },
   {
    "t": "p",
    "x": "Both diagrams have the same shaded regions 1, 2 and 3."
   },
   {
    "t": "ans",
    "x": "Ans: (A − B) ∪ (A − C) = A − (B ∩ C). (Verified)"
   }
  ]
 },
 "am9en2-24-7": {
  "ex": "Exercise 2.4",
  "no": 7,
  "title": "Exercise 2.4 · Question 7",
  "q": "P(A) is the power set of A. Show that (i) P(A ∩ B) = P(A) ∩ P(B) is always true, but (ii) P(A ∪ B) = P(A) ∪ P(B) may not always be true.",
  "lang": "en",
  "lbl": "Solution:",
  "parts": [
   {
    "h": "(i) P(A ∩ B) = P(A) ∩ P(B) is always true",
    "blocks": [
     {
      "t": "p",
      "x": "Let X be any set. X ∈ P(A ∩ B)"
     },
     {
      "t": "p",
      "x": "⇔ X ⊆ A ∩ B"
     },
     {
      "t": "p",
      "x": "⇔ X ⊆ A and X ⊆ B"
     },
     {
      "t": "p",
      "x": "⇔ X ∈ P(A) and X ∈ P(B)"
     },
     {
      "t": "p",
      "x": "⇔ X ∈ P(A) ∩ P(B)"
     },
     {
      "t": "ans",
      "x": "Ans: P(A ∩ B) = P(A) ∩ P(B) for all sets A, B. (Proved)"
     }
    ]
   },
   {
    "h": "(ii) P(A ∪ B) = P(A) ∪ P(B) may not be true",
    "blocks": [
     {
      "t": "p",
      "x": "If X ∈ P(A) ∪ P(B) then X ⊆ A or X ⊆ B, so X ⊆ A ∪ B, i.e. X ∈ P(A ∪ B). So P(A) ∪ P(B) ⊆ P(A ∪ B) always."
     },
     {
      "t": "p",
      "x": "But the reverse need not hold. Example: A = {1}, B = {2}. Then A ∪ B = {1, 2} and P(A ∪ B) = {φ, {1}, {2}, {1, 2} }."
     },
     {
      "t": "p",
      "x": "P(A) = {φ, {1} }, P(B) = {φ, {2} }, so P(A) ∪ P(B) = {φ, {1}, {2} }."
     },
     {
      "t": "p",
      "x": "The set {1, 2} is in P(A ∪ B) but not in P(A) ∪ P(B). So the two sets are not equal."
     },
     {
      "t": "ans",
      "x": "Ans: P(A ∪ B) = P(A) ∪ P(B) is not always true. (Shown by the example)"
     }
    ]
   }
  ]
 }
});
